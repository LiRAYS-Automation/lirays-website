---

layout: ../../../layouts/Guide.astro
title: Traceability
description: Who did what, when, from where, and what it was like before. What LiRAYS Scada records by itself, and what it does not.
for: Everybody, and above all quality, maintenance and those who answer for the plant
role: "**View the audit events**, which the roles Administrator and Auditor have, to see it"
time: 5 minutes
---

When something goes wrong in a plant, there are always the same questions. Who changed that setpoint? Was the alarm active? Did anybody see it? What was the limit before? In many plants the answer is a guess.

LiRAYS Scada answers them because it records everything **from the first day, in every installation, with nothing to turn on**. It cannot be turned off either, not even by an administrator.

## The five questions

| Question                     | How it is answered                                                                                                                                                                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Who?**                     | Everything has an author: a person, a program, an integration or the server itself. There are no shared users that hide it, and in a control room each operator [takes the screen with a PIN](/documentation/people/control-room-screens) |
| **What?**                    | The variable, the alarm, the view or the setting, with its name at that moment                                                                                                                                                            |
| **When?**                    | With the time of the server, and in the order in which things happened                                                                                                                                                                    |
| **From where?**              | The web, a screen, the command line or a program, with its network address                                                                                                                                                                |
| **What was it like before?** | The value before and after. In a change of settings, each thing that changed                                                                                                                                                              |

And one more: **did it really happen?** When somebody writes a value, the first event says that it was asked, and another says if **the device took it or not**, and why.

## What is recorded

|                                | Examples                                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Writes**                     | Each value that a person or a program wrote, and also those that were refused                                                                                                        |
| **Changes**                    | Variables, limits of the alarms, integrations and each of their settings, conversion profiles, views, images and symbols, rules of notification, users, roles, settings of the plant |
| **Access**                     | Logins and failed logins, screens taken and left, second factors, tokens created and removed                                                                                         |
| **What left the server**       | Downloads of history and events, backups, and copies of the whole plant                                                                                                              |
| **Alarms**                     | When each one started and ended, who acknowledged it and the comment, who hid it and why, who was told and if the message left                                                       |
| **The server**                 | Starts, updates, integrations and gateways lost and back, lack of space on the disk                                                                                                  |
| **Work on the machine itself** | What is done with `lirays-server` on the computer, such as creating a user to recover the access. The author is the user of the operating system                                     |

The values of the plant are apart, in the [history](/documentation/history/trends), each one with its time and with its [quality](/documentation/variables/values-and-their-state), which says if it could be trusted.

## What makes it trustworthy

- **Nothing happens without its record.** A change and its event are kept together. If one cannot be stored, the other is not done.
- **It is confirmed when it is on the disk.** When the web says that a value was written, it survives a power cut one second later.
- **It cannot be edited.** There is no button, no command and no permission to change or to delete an event. They only go when their time is over, one year by default.
- **A change on the disk is noticed.** Each event has the fingerprint of the one before. The [audit trail](/documentation/traceability/audit-trail) explains how to check it.
- **Accounts are disabled, never deleted.** So a name in an event of three years ago is still somebody.
- **Moving or renaming breaks nothing.** The history and the events of a variable follow it to its new folder.
- **It travels with the backup.** The copy of a plant has its history and its events.

## What is not recorded

It is better to know it before you need it:

- **Looking.** Opening a view, a chart or a list leaves no event. Logging in and downloading do.
- **What is done outside.** If somebody changes a value on the panel of a machine, the history has the new value, but nobody can say who did it.
- **The reason of a change.** It is asked when an alarm is hidden or taken out of service, but not when somebody writes a value or changes a setting. Write it in your own log until then. See [Standards and regulated industries](/documentation/traceability/standards-and-regulated-industries).
- **Each value that an integration reads** is not an event. It is in the history. The events say who created the integration and who changed it.

## Where to see it

- **Events**, with filters and downloads. See [Events](/documentation/history/events).
- From a variable, an alarm or equipment in a view, with **See its events**.
- In the terminal, with `lirays events` and `lirays audit`.
- From a program, with the [REST API](/documentation/programs/rest-api).

For somebody who only has to check, there is the role **Auditor**: it sees the audit trail, and nothing else. See [Roles](/documentation/people/roles).

## Make it work in your plant

The software records who did it, but only if each person is who they say:

1. **One user for each person.** Never a shared one called `operator`.
2. **Screens with PIN in the control room**, and not a session that stays open all day.
3. **One account for each program**, with only the folders that it needs. See [Program accounts](/documentation/programs/program-accounts).
4. **The clock of the server on time**, with the time service of the operating system.
5. **Somebody who looks.** Once a month, for example, look at **Changes** and **Access**, and [check the audit trail](/documentation/traceability/audit-trail#check-it).
6. **Backups in another place.** See [Backups](/documentation/operation/backups).

## Related pages

- [Audit trail](/documentation/traceability/audit-trail).
- [Reconstruct an incident](/documentation/traceability/reconstruct-an-incident).
- [Security](/documentation/traceability/security).
