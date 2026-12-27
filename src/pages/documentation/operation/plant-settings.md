---

layout: ../../../layouts/Guide.astro
title: Plant settings
description: The name and the time zone of the plant, the sessions, the history that is kept, and the limits of the notifications.
for: Administrators
role: "**Settings, notifications and backups**, which the role Administrator has"
time: 5 minutes
---

They are in **Administration**, **Settings**, **Plant**. They count as soon as you save, without a restart. Those of the computer are in [Server settings](/documentation/operation/server-settings).

![The settings of the plant](../../../guide/images/plant-settings/form.png)

## General

| Setting               | At first                    | What it does                                                                                                                 |
| --------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Name of the plant     | The one of the installation | It is at the top of each page and in the emails                                                                              |
| Time zone             | The one of the installation | When the days of the reports begin, and the hours of the emails. In the web app, each person sees the time of their computer |
| Language of the plant | English                     | That of the emails to a fixed address, and of whoever has not chosen theirs                                                  |

## Access

| Setting                                  | At first      | What it does                                                                                                                                                                   |
| ---------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Shortest password                        | 12 characters | For the passwords that are chosen from now on                                                                                                                                  |
| Session without use                      | 12 hours      | After that, one has to log in again                                                                                                                                            |
| Longest session                          | 7 days        | After that, one has to log in again, even while using it                                                                                                                       |
| Automatic release                        | 30 minutes    | When a [control room screen](/documentation/people/control-room-screens) leaves the operator                                                                                   |
| Second factor for logins with a password | No            | [Asks for it from everybody](/documentation/people/second-factor#require-it-from-everybody)                                                                                    |
| Login only with a provider               | No            | Only with [Google](/documentation/people/log-in-with-google), [Microsoft](/documentation/people/log-in-with-microsoft) or another. Administrators can still use their password |

For a computer that several people share, shorten **Session without use**, or better, make it a [control room screen](/documentation/people/control-room-screens).

## Writes

| Setting            | At first       | What it does                                        |
| ------------------ | -------------- | --------------------------------------------------- |
| Writes per account | 10 each second | How many values an account can write without a stop |
| Burst of writes    | 100 values     | How many in one go, such as a recipe                |

They protect the equipment from a program with a mistake. A program that needs more is almost always one that reads a machine, and that is an [External driver](/documentation/equipment/external-driver), which does not have this limit.

## History and events

How long each thing is kept. What is older is deleted by itself.

| Setting           | At first | What it is                                              |
| ----------------- | -------- | ------------------------------------------------------- |
| Each change       | 90 days  | Each value, with its exact moment                       |
| Summary by minute | 1 year   | The average, the lowest and the highest of each minute  |
| Summary by hour   | 5 years  | The same of each hour                                   |
| Alarms and system | 1 year   | The events of the alarms and of the server              |
| Audit             | 1 year   | [Who did what](/documentation/traceability/audit-trail) |

> **To shorten one deletes what is older, and it does not come back.** Download it first if you may need it. If your industry asks for a time, look at it before you change **Audit**.

To know how much disk it takes, see [Requirements](/documentation/first-steps/requirements#how-much-disk).

## Alarms

| Setting              | At first     | What it does                                                                                |
| -------------------- | ------------ | ------------------------------------------------------------------------------------------- |
| Longest shelving     | 8 hours      | The most that an operator can [shelve](/documentation/alarms/attending-alarms) an alarm     |
| Grouping of messages | 1 minute     | The alarms that start in this time go together in one message. With 0, each one has its own |
| Messages per address | 20 each hour | If there are more, the next ones are joined until the next hour                             |

The last two avoid a hundred emails when the power fails. See [Notifications](/documentation/alarms/notifications).

## What is recorded

Each setting that changes, with who did it and what it was before.

## Related pages

- [Server settings](/documentation/operation/server-settings).
- [Security](/documentation/traceability/security).
