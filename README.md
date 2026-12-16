<div align="center">

# Sidekick

**Your Team's Work Companion**

[![Open the board](https://img.shields.io/badge/Open%20the%20board-monty25803.github.io%2Fsidekick-312E81?style=for-the-badge)](https://monty25803.github.io/sidekick/)
[![Live](https://img.shields.io/badge/status-live-0D9488?style=flat-square)](https://monty25803.github.io/sidekick/)
[![Sync](https://img.shields.io/badge/sync-Firebase-1E1B4B?style=flat-square)](https://monty25803.github.io/sidekick/)

A few honest lines turn a busy week into something the whole team can see.

</div>

---

## Open the board

Use this address on any computer:

**https://monty25803.github.io/sidekick/**

Sign in with the email and password you registered. There is no install.

```mermaid
flowchart LR
  A[Register] --> B[Admin approves]
  B --> C[Sign in]
  C --> D[Log the day's work]
  D --> E[Update status]
  E --> F[Monthly report]
```

---

## Join the team

1. Open the board.
2. Choose **Register**.
3. Enter your name, email, and a password of at least 6 characters.
4. Choose **Create account**.
5. Stay on **Waiting for approval** until an admin approves you.
6. Sign in again after you are approved.

The name you register is your name on every task. Only an admin can correct it later, so type the name the team should see.

Forgot the password? On the login screen, choose **Forgot password**. A reset mail goes to that email.

After you sign in, this browser keeps you signed in until you choose **Sign out**. Closing the tab does not sign you out.

---

## Log work

The menu has **Dashboard**, **Log task**, **Report**, **Readiness**, and **Notes**. Dashboard is the month in charts: status, work type, and each person. Log task is the form, then the task details. Report is the month. Readiness shows the Stockone knowledge sheet by module and by person, with a link to open it and manage the numbers. Notes lists every change already shipped, newest first. An admin also has **Admin**, for approvals and backups.

After you are signed in, open **Log task**.

| Field | What to enter |
| --- | --- |
| Date | Today or a later day. It defaults to today. An admin can enter an earlier date. |
| Team member | Filled with your registered name. You cannot type over it. |
| Module / area | The product area, such as Inventory, Mobile App, or API. |
| Ticket ID | Optional. Example: `JIRA-1234`. If that ticket is already on a task this month, Sidekick asks before adding it again. |
| Work type | Feature Development, Bug Fix, Support & Maintenance, Testing / Deployment, or Research & Planning. |
| Status | Where the work stands right now. |
| Work description | What you actually did. At least a short sentence. |

Choose **Add Task**. The card appears on the board for everyone who is approved.

The header shows **Logging as** and your name. That label is not a button.

---

## Update a status

On your own tasks, the status is a menu until the work is finished.

| Status | Use it when |
| --- | --- |
| In Progress | You are still on it. |
| Blocked | You cannot move until someone else unblocks you. |
| Pending Review | It is ready for another person to look. |
| Completed | The work is done. |

You can move a task between **In Progress**, **Blocked**, and **Pending Review**.

When you set **Completed**, that status stays **Completed** for you. An admin can open it again. The last status change shows on the card.

You can change the status, description, ticket, module, type, and date on your own tasks until they are **Completed**. The team member name stays yours. Other people's tasks are labels. Delete stays with the admin.

---

## Read the month

**Dashboard** counts the month and draws it as round shares: status, work type, and each person. Hover a slice to see its share. Choose a slice, a person, or a total to open those tasks on **Log task**.

**Log task** has the form, then the task details.

| Control | What it does |
| --- | --- |
| Month | Shows that month on the dashboard and in the task details. The two month menus stay together. |
| Team member | Keeps one person, or everyone. |
| Status | Keeps one status. **Active** hides completed work. |
| Work type | Keeps one kind of work. |
| Search | Matches the description, module, or ticket. |
| Cards / Table | Switches the task details. |
| A total or a slice | Opens Log task with that share. Choose it again to clear. |

---

## Monthly report

1. Choose **Report** in the menu.
2. Set **Report month**. This can be an earlier month. It does not follow the filter on the board.
3. Read the summary, grouped by person.
4. Use the tabs when you need another form of the same month.

| Button | Result |
| --- | --- |
| Summary | The month, on screen. |
| Email | Text you can paste to a manager. |
| CSV | A spreadsheet of that month. |
| Export to CSV | Downloads `sidekick-work-YYYY-MM.csv`. |
| Copy summary | Copies the markdown summary. |
| Copy email | Copies the email text. |

The report is the full month. Board filters do not cut it down.

---

## Admin

The admin account is the only login that sees **Approvals**, **People**, **Settings**, **Backups**, and delete. Teammates can edit their own open tasks. If someone is waiting and the admin is already signed in, Sidekick shows a notice. The waiting person is also listed under **Approvals**.

### Approve a teammate

1. Sign in.
2. Open **Admin**. A waiting person is also marked on **People**.
3. Choose **Approve** or **Reject**.

An approved person can sign in and log work. A rejected person stays out.

### Correct an account

1. Choose **People**.
2. Choose **Edit** on that person.
3. Change the name, the sign-in email, or access (Pending, Approved, Declined).
4. Choose **Save**.

A new name is written onto that person's existing tasks. A new email becomes the address they use to sign in after the next check on the admin PC, the same night or the next time that PC signs in. The admin sign-in email stays as it is.

### Correct a task

- **Edit** changes the date, module, ticket, type, description, status, or the person on the task. You can move a **Completed** task back to another status.
- A teammate can edit their own task until it is **Completed**. They cannot change the name on it, and they cannot pick a past date unless that date was already on the task.
- **Delete** removes the task after you confirm. Only the admin can delete.

### Settings

The gear icon is on your login only. Team members do not see it. The registered name in Settings is locked.

---

## Backups

A copy is saved every night at **11:30 PM**, if this PC is on and signed in. If that night was missed, the copy is filed the next time this PC signs in. **Backups** shows the date of the last Drive copy.

| Copy | Where it goes |
| --- | --- |
| Google Drive | Folder **Sidekick** in the Drive for `deviprasana.mishra@pdcloudex.com` |
| This PC | `D:\SidekickBackup`, one folder per day |
| The board | **Backups**, visible only after the admin signs in |

On **Backups**:

1. Each day lists how many tasks and accounts were saved.
2. **Open in Drive** opens that day's file when the Drive copy succeeded.
3. **Check** compares that day with the live board and tells you what is missing.
4. **Restore missing** puts back only tasks and accounts that are gone. Current work is left as it is.
5. **Back up now** saves today's copy without waiting for 11:30 PM. The Drive file is written by the nightly job.

Local folders older than 30 days are removed. Drive files and the on-screen history are kept for 90 days.

---

## Who can do what

| | Teammate | Admin |
| --- | --- | --- |
| Register and wait | Yes | Already approved |
| Log work under their own name | Yes | Yes |
| Change status on their own open tasks | Yes | Yes, on any task |
| Change a Completed status | No | Yes |
| Edit their own open task | Yes | Yes, on any task |
| Delete a task | No | Yes |
| Log a past date | No | Yes |
| Change a registered name or account email | No | Yes, from People |
| Approvals, People, Settings, Backups | Hidden | Shown |
| Monthly report | Yes | Yes |

---

## A normal day

1. Open https://monty25803.github.io/sidekick/ and sign in.
2. Add one task for what you finished or what is still open.
3. During the day, move your own tasks between In Progress, Blocked, and Pending Review.
4. Set **Completed** when the work is done. Only an admin can open that task again.
5. At the end of the month, open **Report**, pick the month, and copy the summary or email.

<div align="center">

Sidekick · Your Team's Work Companion

</div>
