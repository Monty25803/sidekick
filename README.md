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

---

## Log work

After you are signed in, open **Log work**.

| Field | What to enter |
| --- | --- |
| Date | The day you did the work. It defaults to today. |
| Team member | Filled with your registered name. You cannot type over it. |
| Module / area | The product area, such as Inventory, Mobile App, or API. |
| Ticket ID | Optional. Example: `JIRA-1234`. |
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

When you set **Completed**, that status stays **Completed**. It cannot go back to In Progress or any other status.

You can change the status only on tasks logged under your own name. Other people's statuses are labels.

---

## Read the board

The totals across the top count the month you have selected.

| Control | What it does |
| --- | --- |
| Month | Shows that month's tasks on the board. |
| Team member | Keeps one person, or everyone. |
| Status | Keeps one status. **Active** hides completed work. |
| Work type | Keeps one kind of work. |
| Search | Matches the description, module, or ticket. |
| Cards / Table | Switches the layout. |
| A total card | Filters the board to that status. Choose it again to clear. |

---

## Monthly report

1. Choose **Monthly report**.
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

The admin account is the only login that sees **Approvals**, **People**, **Settings**, **Backups**, and the edit and delete actions.

### Approve a teammate

1. Sign in.
2. On the board, open **Approvals**. A waiting person is also marked on **People**.
3. Choose **Approve** or **Reject**.

An approved person can sign in and log work. A rejected person stays out.

### Correct an account

1. Choose **People**.
2. Choose **Edit** on that person.
3. Change the name, the email stored on the account, or access (Pending, Approved, Declined).
4. Choose **Save**.

A new name is written onto that person's existing tasks. They still sign in with the email on their login account.

### Correct a task

Edit and delete are on your login only.

- **Edit** changes the date, module, ticket, type, description, or the person on the task.
- **Delete** removes the task after you confirm.
- If the status is already **Completed**, the status stays **Completed** there too.

### Settings

The gear icon is on your login only. Team members do not see it. The registered name in Settings is locked.

---

## Backups

A copy is saved every night at **11:30 PM**, if this PC is on and signed in.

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
| Change status on their own open tasks | Yes | Yes, on any open task |
| Change a Completed status | No | No |
| Edit or delete a task | No | Yes |
| Change a registered name or account email | No | Yes, from People |
| Approvals, People, Settings, Backups | Hidden | Shown |
| Monthly report | Yes | Yes |

---

## A normal day

1. Open https://monty25803.github.io/sidekick/ and sign in.
2. Add one task for what you finished or what is still open.
3. During the day, move your own tasks between In Progress, Blocked, and Pending Review.
4. Set **Completed** when the work is done, and leave it there.
5. At the end of the month, open **Monthly report**, pick the month, and copy the summary or email.

<div align="center">

Sidekick · Your Team's Work Companion

</div>
