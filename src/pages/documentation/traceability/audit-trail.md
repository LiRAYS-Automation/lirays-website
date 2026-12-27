---

layout: ../../../layouts/Guide.astro
title: Audit trail
description: The record of what people and programs did, how it is protected, and how to prove that nobody has changed it.
for: Auditors and administrators
role: "**View the audit events**, which the roles Administrator and Auditor have"
time: 10 minutes
---

The audit trail has what people and programs did: the **Writes**, the **Changes** and the **Access** of [Events](/documentation/history/events). [Traceability](/documentation/traceability/traceability) says what goes in and what does not. This page is about how it is protected and how to check it.

## How it is protected

Each event has a **fingerprint**: a number that is calculated from everything that the event says **and from the fingerprint of the one before**. So all of them make a chain.

![Each event has the fingerprint of the one before, so a change breaks the chain](../../../guide/images/audit-trail/chain.svg)

If somebody opens the files of the server and changes the event 131, its fingerprint is another, and no longer matches the one that the event 132 keeps. If they delete it, there is a hole.

There are two chains, because they can be kept for different times: one is the audit trail, and the other has the alarms and the events of the server.

## Check it

1. Go to **Events** and choose **Check the audit trail**.
2. Wait. It reads all the events, from the first one that is kept.

![The check says that nobody changed anything, and gives the fingerprint of the last event](../../../guide/images/audit-trail/check.png)

| It says                                     | What it means                                           |
| ------------------------------------------- | ------------------------------------------------------- |
| **Nobody changed anything**                 | All the fingerprints match                              |
| **Event … is not the one that was written** | It was changed on the disk                              |
| **Events … to … are missing**               | They were taken out                                     |
| **Events … to … cannot be read**            | A file is damaged. It may be the disk, and not a person |

### Keep the last fingerprint outside

There is one thing that a chain cannot see by itself. A person with full access to the disk, and enough knowledge, could write **the whole chain** again from the beginning. To notice that too:

1. After each check, choose **Copy** in **Fingerprint of the last one**.
2. Keep it **where the administrators of the server cannot change it**: an email to the auditor, a paper that is signed, a document of the quality department.
3. Next time, write it in **Kept fingerprint** and choose **Check again**.

If the chain was made again, that fingerprint is not in it, and the check says so. It is also faster, because it begins from there.

### By itself, every month

With the [command line](/documentation/programs/command-line), in a computer that is not the server:

```bash
lirays audit verify
```

```bash
lirays audit verify --since 175_1125487a37eb…
```

It ends with the code 0 if all is well, and with 4 if something was changed or is missing. So a scheduled task can send a warning. To check the other chain, add `--journal operation`.

## Look at it and take it away

- In the page, with the filters of [Events](/documentation/history/events).
- As a file, with **Download**. It has the number and the fingerprint of each event.
- In the terminal:

```bash
lirays audit --user ben@example.com --from 2026-12-01 --format csv > ben.csv
```

Each download leaves an event.

## How long it is kept

One year by default. Change it in **Administration**, **Settings**, **History and events**, in **Audit**. The change is in the audit trail too. When the oldest events go, the fingerprint of the last one that went is kept, so the chain goes on.

If the rules of your industry ask for more time, change it on the first day: what is deleted does not come back.

## An auditor

Give the role **Auditor** to whoever checks. It sees the audit trail and nothing else: no values, no views, no settings. Whoever checks should not be the one who manages the server.

1. [Create their user](/documentation/people/users) with the role **Auditor**.
2. Ask them to check the trail and to keep the fingerprint.

## Who can change what

|                                            | Can it change or delete events?                                      |
| ------------------------------------------ | -------------------------------------------------------------------- |
| An administrator in the web app            | No                                                                   |
| A program with a token                     | No                                                                   |
| The command line                           | No                                                                   |
| Whoever manages the computer of the server | They can damage its files, as with any program. The check notices it |

For this last case, control who logs in to that computer, and keep the [backups](/documentation/operation/backups) in another place.

## Related pages

- [Traceability](/documentation/traceability/traceability).
- [Standards and regulated industries](/documentation/traceability/standards-and-regulated-industries).
- [Security](/documentation/traceability/security).
