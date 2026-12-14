// Writes one Sidekick snapshot into Firestore and Google Drive.
// Tokens arrive only through the environment and are never printed.
const fs = require("fs");
const path = require("path");

const project = "sidekick-team-25803";
const driveAccount = "deviprasana.mishra@pdcloudex.com";
const dir = process.argv[2];
const date = path.basename(dir || "");
const firestoreToken = process.env.SIDEKICK_FIRESTORE_TOKEN || "";
const driveToken = process.env.SIDEKICK_DRIVE_TOKEN || "";

function asArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}
function readExport(name) {
  const file = path.join(dir, name);
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").trim();
  if (!raw) return [];
  return asArray(JSON.parse(raw));
}
function textOf(fields, key) {
  const value = fields && fields[key];
  if (!value) return "";
  if (typeof value.stringValue === "string") return value.stringValue;
  if (typeof value.timestampValue === "string") return value.timestampValue;
  return "";
}
function docId(name) {
  return String(name || "").split("/").pop();
}
function fsString(value) {
  return { stringValue: String(value ?? "") };
}
function fsInt(value) {
  return { integerValue: String(value | 0) };
}
function fsMap(fields) {
  return { mapValue: { fields } };
}
function fsArray(values) {
  return values.length ? { arrayValue: { values } } : { arrayValue: {} };
}
function taskRow(doc) {
  const fields = doc.fields || {};
  return {
    id: docId(doc.name),
    date: textOf(fields, "date"),
    monthKey: textOf(fields, "monthKey"),
    teamMember: textOf(fields, "teamMember"),
    module: textOf(fields, "module"),
    ticketId: textOf(fields, "ticketId"),
    description: textOf(fields, "description"),
    workType: textOf(fields, "workType"),
    status: textOf(fields, "status") || "In Progress",
    updatedAt: textOf(fields, "updatedAt"),
    uid: textOf(fields, "uid"),
  };
}
function userRow(doc) {
  const fields = doc.fields || {};
  const role = textOf(fields, "role") === "admin" ? "admin" : "member";
  const status = textOf(fields, "status");
  return {
    id: docId(doc.name),
    name: textOf(fields, "name"),
    email: textOf(fields, "email").toLowerCase(),
    role,
    status: ["pending", "approved", "rejected"].includes(status) ? status : "approved",
  };
}
function rowToFields(row) {
  const fields = {};
  Object.entries(row).forEach(([key, value]) => {
    fields[key] = fsString(value);
  });
  return fsMap(fields);
}

async function firestore(token, url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Goog-User-Project": project,
      ...(options.headers || {}),
    },
  });
  const bodyText = await response.text();
  if (!response.ok) {
    let message = `Firestore ${response.status}`;
    try {
      message = JSON.parse(bodyText).error?.message || message;
    } catch { /* keep status */ }
    throw new Error(message);
  }
  return bodyText ? JSON.parse(bodyText) : {};
}

async function saveSnapshot(tasks, users, driveLink) {
  const fields = {
    createdAt: { timestampValue: new Date().toISOString() },
    taskCount: fsInt(tasks.length),
    userCount: fsInt(users.length),
    driveAccount: fsString(driveAccount),
    tasks: fsArray(tasks.map(rowToFields)),
    users: fsArray(users.map(rowToFields)),
  };
  const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/%28default%29/documents/sidekick_backups/${date}`;
  if (!driveLink) {
    try {
      const existing = await firestore(firestoreToken, url);
      const previous = existing.fields && existing.fields.driveLink && existing.fields.driveLink.stringValue;
      if (previous) driveLink = previous;
    } catch { /* first copy for this date */ }
  }
  if (driveLink) fields.driveLink = fsString(driveLink);
  await firestore(firestoreToken, url, { method: "PATCH", body: JSON.stringify({ fields }) });
}

async function pruneSnapshots() {
  const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/%28default%29/documents/sidekick_backups?pageSize=300`;
  const listed = await firestore(firestoreToken, url);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const old = (listed.documents || []).filter((doc) => {
    const id = docId(doc.name);
    return /^\d{4}-\d{2}-\d{2}$/.test(id) && new Date(`${id}T00:00:00`) < cutoff;
  });
  for (const doc of old) {
    await firestore(firestoreToken, `https://firestore.googleapis.com/v1/${doc.name}`, { method: "DELETE" });
  }
}

async function driveRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${driveToken}`,
      "X-Goog-User-Project": project,
      ...(options.headers || {}),
    },
  });
  const bodyText = await response.text();
  let body = {};
  try { body = bodyText ? JSON.parse(bodyText) : {}; } catch { body = {}; }
  if (!response.ok) {
    throw new Error(body.error?.message || `Drive ${response.status}`);
  }
  return body;
}

async function driveFolder() {
  const q = encodeURIComponent("name = 'Sidekick' and mimeType = 'application/vnd.google-apps.folder' and trashed = false");
  const listed = await driveRequest(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)&pageSize=10`);
  if (listed.files && listed.files[0]) return listed.files[0].id;
  const created = await driveRequest("https://www.googleapis.com/drive/v3/files", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Sidekick", mimeType: "application/vnd.google-apps.folder" }),
  });
  return created.id;
}

async function uploadDrive(tasks, users) {
  const folderId = await driveFolder();
  const filename = `sidekick-${date}.json`;
  const q = encodeURIComponent(`name = '${filename}' and '${folderId}' in parents and trashed = false`);
  const existing = await driveRequest(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id)&pageSize=5`);
  const fileId = existing.files && existing.files[0] ? existing.files[0].id : "";
  const boundary = `sidekick${Date.now()}`;
  const meta = fileId ? { name: filename } : { name: filename, parents: [folderId] };
  const payload = JSON.stringify({ date, driveAccount, tasks, users });
  const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${payload}\r\n--${boundary}--`;
  const target = fileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart&fields=id`
    : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id";
  const saved = await driveRequest(target, {
    method: fileId ? "PATCH" : "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body,
  });
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const oldQuery = encodeURIComponent(`'${folderId}' in parents and name contains 'sidekick-' and trashed = false`);
  const folderFiles = await driveRequest(`https://www.googleapis.com/drive/v3/files?q=${oldQuery}&fields=files(id,name)&pageSize=200`);
  for (const file of folderFiles.files || []) {
    const match = String(file.name || "").match(/^sidekick-(\d{4}-\d{2}-\d{2})\.json$/);
    if (!match) continue;
    if (new Date(`${match[1]}T00:00:00`) < cutoff) {
      await driveRequest(`https://www.googleapis.com/drive/v3/files/${file.id}`, { method: "DELETE" });
    }
  }
  return `https://drive.google.com/file/d/${saved.id}/view`;
}

async function authAdmin(method, body) {
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${project}/${method}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${firestoreToken}`,
      "Content-Type": "application/json",
      "X-Goog-User-Project": project,
    },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  let payload = {};
  try { payload = text ? JSON.parse(text) : {}; } catch { payload = {}; }
  if (!response.ok) {
    const message = payload.error && payload.error.message ? payload.error.message : `Auth ${response.status}`;
    throw new Error(message.includes("@") ? "Could not update a sign-in email." : message);
  }
  return payload;
}

async function syncLoginEmails(users) {
  const adminLogin = "deviprasan25803@gmail.com";
  let updated = 0;
  const list = users.filter((user) => user.id && user.email && user.email.includes("@"));
  for (let i = 0; i < list.length; i += 20) {
    const chunk = list.slice(i, i + 20);
    const looked = await authAdmin("accounts:lookup", { localId: chunk.map((user) => user.id) });
    const current = new Map((looked.users || []).map((user) => [user.localId, String(user.email || "").toLowerCase()]));
    for (const user of chunk) {
      const have = current.get(user.id);
      if (!have || have === user.email) continue;
      if (have === adminLogin && user.email !== adminLogin) continue;
      await authAdmin("accounts:update", { localId: user.id, email: user.email });
      updated += 1;
    }
  }
  return updated;
}

async function main() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Backup folder must be yyyy-MM-dd.");
  if (!firestoreToken) throw new Error("Firestore sign-in is missing.");
  const emailOnly = process.env.SIDEKICK_EMAIL_ONLY === "1";
  const tasks = emailOnly ? [] : readExport("sidekick_tasks.json").map(taskRow).filter((row) => row.id);
  const users = readExport("sidekick_users.json").map(userRow).filter((row) => row.id);
  let driveLink = "";
  let driveError = "";
  let authSynced = 0;
  let authError = "";
  try {
    authSynced = await syncLoginEmails(users);
  } catch (err) {
    authError = err.message || "Could not update a sign-in email.";
  }
  if (emailOnly) {
    process.stdout.write(JSON.stringify({
      tasks: 0,
      users: users.length,
      drive: "checked",
      driveError: "",
      authSynced,
      authError,
    }));
    return;
  }
  if (driveToken) {
    try {
      driveLink = await uploadDrive(tasks, users);
    } catch (err) {
      driveError = err.message || "Drive upload failed.";
    }
  } else {
    driveError = `Google Drive for ${driveAccount} is not connected on this PC.`;
  }
  await saveSnapshot(tasks, users, driveLink);
  await pruneSnapshots();
  process.stdout.write(JSON.stringify({
    tasks: tasks.length,
    users: users.length,
    drive: driveLink ? "saved" : "skipped",
    driveError,
    authSynced,
    authError,
  }));
}

main().catch((err) => {
  process.stderr.write(String(err.message || err));
  process.exit(1);
});
