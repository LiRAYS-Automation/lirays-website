---

layout: ../../../layouts/Guide.astro
title: Events
description: What happened in the plant and in the server, in one list, with filters and downloads.
for: Everybody
role: "**View** for the alarms and the system in your folders. **View the audit events** for the writes, the changes and the access, which the roles Administrator and Auditor have"
time: 5 minutes
---

**Events** has everything that happened, the newest first: an alarm, a value that somebody wrote, a change of a view, a login, a device that was lost.

![The writes of the last day, with one that the device did not take](../../../guide/images/events/list.png)

## Find something

| Filter                 | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| Period                 | From the last hours to **From… to…**                |
| Content                | What kind of event. See the table below             |
| User                   | What one person, one program or one integration did |
| Folder or variable     | What happened in it and in everything inside        |
| Priority of the alarms | Only the alarms of that priority or more            |

Choose **Refresh** for what happened since you opened the page. The address has the filters, so you can send it or keep it.

| Content | What it has                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------ |
| Alarms  | When each one started and ended, who acknowledged, shelved or took it out of service, and who was told             |
| Writes  | Each value that a person or a program wrote, with the one before, and if the device took it                        |
| Changes | Everything that was created, changed or removed: variables, alarms, integrations, views, users, roles and settings |
| Access  | Logins, failed logins, screens, tokens, downloads and backups                                                      |
| Server  | Starts, integrations and gateways that were connected or lost, and the disk                                        |

**Writes**, **Changes** and **Access** are the [audit trail](/documentation/traceability/audit-trail). Without the permission **View the audit events** you do not see them.

## See the detail

Choose an event:

![The detail of a write, with who, from where, the values and what the device answered](../../../guide/images/events/detail.png)

- **User**, with **See all they did**.
- **Origin**: the web, a control room screen, the command line or a program, with its network address.
- **Before** and **After**. In a change of settings, each thing that changed, such as **Alarm 1: Limit, From 85 to 95**.
- **Result**: what the device answered.
- **See the trend at that time**.
- Its number and its fingerprint in the journal, which prove that nobody changed it. [Audit trail](/documentation/traceability/audit-trail) explains them.

## Download

Choose **Download**, and then **CSV** or **Parquet**. The file has everything that the filters let through, also what does not fit on the screen.

The download itself becomes an event, **Downloaded events**.

## How long they are kept

One year by default. The alarms and the server on one side, and the audit trail on the other, have times of their own in [Plant settings](/documentation/operation/plant-settings). They are never deleted for lack of space.

If you need them for longer, change the time, or keep the [backups](/documentation/operation/backups).

## From the terminal

```bash
lirays events /water --category alarm --from 2026-12-26
```

```bash
lirays events --user ben@example.com --from 2026-12-26
```

See [Command line](/documentation/programs/command-line).

## Related pages

- [Reconstruct an incident](/documentation/traceability/reconstruct-an-incident), with a case from beginning to end.
- [Audit trail](/documentation/traceability/audit-trail).
- [Trends](/documentation/history/trends).
