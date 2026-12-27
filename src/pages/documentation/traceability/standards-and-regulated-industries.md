---

layout: ../../../layouts/Guide.astro
title: Standards and regulated industries
description: What LiRAYS Scada already gives you towards ISA-18.2, 21 CFR Part 11, EU GMP Annex 11 and IEC 62443, and what is missing.
for: Quality, validation and those who answer to an inspector
role: None in particular
time: 15 minutes
reviewed: 27 December 2026
---

> **LiRAYS Scada is not certified under any of these standards, and this page does not say that it complies with them.** Compliance belongs to your whole system: the software, your procedures, your people and the validation that you do. What follows is what the program gives you today, and what it does not give you yet.

It was designed with these standards in view. That is why the record of who did what, the times, the permissions and the life of an alarm are in its foundations, and not added later.

## ISA-18.2, management of alarms

It is the standard for alarm systems in the process industries, and its international counterpart is IEC 62682.

| What it looks for                                 | What there is                                                                                                                                                    |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Clear states, with acknowledgement                | [Active, acknowledged and returned](/documentation/alarms/attending-alarms), each activation with its own acknowledgement                                        |
| Priorities with a meaning, and few of the highest | Four priorities, and how yours are spread next to the recommended shares                                                                                         |
| Each alarm asks for a response                    | Instructions in each alarm, that the operator sees and that go in the email                                                                                      |
| Leave out the noise                               | [Return margin and delays](/documentation/alarms/defining-alarms#margin-and-delays), and one alarm when the communication is lost, and not one for each variable |
| Hide an alarm under control                       | Shelve with a reason and an end. Taking it out of service is only for engineers, also with a reason                                                              |
| Control the changes                               | Each change of a limit, with who, when, and before and after                                                                                                     |

**What is missing:** reports of performance, such as the alarms for each operator in an hour or the most frequent ones. Meanwhile, they can be calculated from the [download of the events](/documentation/history/events#download). The philosophy of alarms of your plant, and deciding each one of them, are your work.

## 21 CFR Part 11, electronic records and signatures

It is the rule of the FDA of the United States for those who keep their records in a computer.

| Section            | What it asks, in short                                                                    | What there is                                                                                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.10(a)           | Validate the system, and notice records that were altered                                 | The [check of the audit trail](/documentation/traceability/audit-trail#check-it) notices altered or missing events. **The validation is yours**                                                                            |
| 11.10(b)           | Copies that are complete, for people and for machines                                     | Downloads of history and events in CSV and Parquet                                                                                                                                                                         |
| 11.10(c)           | Protect the records during the time that they are kept                                    | Times of your choice, [encrypted backups](/documentation/operation/backups), and events that are not deleted for lack of space                                                                                             |
| 11.10(d)           | Only people with authorization                                                            | Login always, one account for each person, second factor                                                                                                                                                                   |
| 11.10(e)           | Audit trail made by the computer, with the time, that does not hide what was there before | [Audit trail](/documentation/traceability/audit-trail) always on, with before and after. Nobody can edit it                                                                                                                |
| 11.10(f)           | Follow the steps in their order, where it applies                                         | **Missing.** There are no recipes or procedures by steps                                                                                                                                                                   |
| 11.10(g)           | Check the authority of each person                                                        | [Roles by folder](/documentation/people/roles), checked by the server in each request                                                                                                                                      |
| 11.10(h)           | Check where the data come from, where it applies                                          | Registered gateways and tokens for each device, and the quality of each value                                                                                                                                              |
| 11.10(i), (j), (k) | Training, responsibility and control of documents                                         | **Yours**                                                                                                                                                                                                                  |
| 11.30              | More protection if the system is open                                                     | Encryption always on. **Digital signatures are missing**                                                                                                                                                                   |
| 11.50, 11.70       | Signatures with name, time and meaning, joined to their record                            | **Missing.** There is no electronic signature                                                                                                                                                                              |
| 11.100, 11.200     | One signature for each person, with two components                                        | Accounts are personal and never reused. **The signature is missing**                                                                                                                                                       |
| 11.300             | Control of the users and the passwords                                                    | Hashed passwords, failed logins recorded, access that is removed at once. There is no periodic change of the password. If yours must have it, use [the login of your company](/documentation/people/log-in-with-microsoft) |

**What is missing, in short:** the **electronic signature** when somebody writes a value or approves a change, and the **reason of the change**. Today the reason is asked only when an alarm is hidden or taken out of service.

Until they exist, some plants keep the signature on paper or in their quality system, and use the audit trail as evidence. Your quality department has to decide if that is enough in your case.

## EU GMP Annex 11, computerised systems

It is the guide of the European Union for the makers of medicines. These are the clauses of the edition of 2011. The European Commission published a draft of a new one in July 2025, so look at [EudraLex, Volume 4](https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en) for the current text.

| Clause | What it asks, in short                                       | What there is                                                                                                                               |
| ------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 4      | Validation                                                   | **Yours.** This documentation and the [sizes that were tested](/documentation/operation/tested-sizes) help you to write it                  |
| 5      | Checks of the data that are exchanged                        | Types, limits and quality in each value                                                                                                     |
| 6      | A second check of the critical data that are written by hand | Limits, and a question before writing. **The approval by a second person is missing**                                                       |
| 7      | Protect the data, backups, and try to restore them           | Automatic [backups](/documentation/operation/backups) that are checked when they are made. **Trying to restore them is yours**              |
| 8      | Clear copies, that say if something was changed              | Downloads, with before and after                                                                                                            |
| 9      | Audit trail, with the reason of the change, that is reviewed | The audit trail is always on. **The reason of the change is missing.** Reviewing it is yours                                                |
| 10     | Changes under control                                        | Each change is recorded. **The procedure is yours**                                                                                         |
| 12     | Security, and a record of who got access and when            | [Security](/documentation/traceability/security). Each user, role and change of theirs is recorded                                          |
| 13     | Manage the incidents                                         | [Reconstruct an incident](/documentation/traceability/reconstruct-an-incident)                                                              |
| 14     | Electronic signature                                         | **Missing**                                                                                                                                 |
| 15     | Certify and release batches                                  | **It is not for that**                                                                                                                      |
| 16     | Go on if the system fails                                    | [Restore in another computer](/documentation/operation/backups). There is no second server that takes over by itself. **The plan is yours** |
| 17     | Archive, and be able to read it later                        | Open formats, CSV and Parquet, that do not need this program                                                                                |

## IEC 62443, security of industrial control systems

It is a series. It has requirements for those who run the plant, for those who integrate the systems, and for those who make the products. In products, the part 4-1 is about how they are developed, and the 4-2 about what they must have. The part 3-3 is about the whole system.

LiRAYS Scada has no certificate of any part. These are the things that help with the seven foundations of the series:

| Foundation                        | What there is                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------------- |
| Identification and authentication | People, programs, gateways and screens, each with its own account or key. Second factor             |
| Control of use                    | Roles by folder, sessions that end, limit of writes, and a record of everything                     |
| Integrity of the system           | Encrypted connections, chained audit trail, and signed updates                                      |
| Confidentiality of the data       | Encryption in transit, secrets encrypted on the disk, and encrypted backups                         |
| Restricted flow of data           | Gateways that go out and open no port, and that write only in their folder                          |
| Answer to the events in time      | Alarms of the server itself, events, and [metrics](/documentation/operation/prometheus-and-grafana) |
| Availability of the resources     | Backups, limits of memory and disk, and gateways that keep the data in a cut                        |

**What is missing:** the certification, and a second server that takes over. Dividing the network into zones, and the rest of the security of the plant, are yours.

## If you are going to be inspected

1. Decide with your quality department which records count.
2. Set the [times that they are kept](/documentation/operation/plant-settings) before you begin.
3. Follow [Make it work in your plant](/documentation/traceability/traceability#make-it-work-in-your-plant).
4. Try a restore, and write down that you did.
5. Check the audit trail each month, and keep the fingerprint outside.
6. Do not update a validated system without your own test. See [Updates](/documentation/operation/updates).

Tell us what your industry needs: [info@mail.lirays.com](mailto:info@mail.lirays.com). It helps us to decide what comes first.

## The official texts

- [ISA-18 series](https://www.isa.org/standards-and-publications/isa-standards/isa-18-series-of-standards), of the ISA.
- [21 CFR Part 11](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11), of the FDA.
- [EudraLex, Volume 4](https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en), with Annex 11, of the European Commission.
- [ISA/IEC 62443 series](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards), of the ISA.

## Related pages

- [Traceability](/documentation/traceability/traceability).
- [Audit trail](/documentation/traceability/audit-trail).
- [Security](/documentation/traceability/security).
