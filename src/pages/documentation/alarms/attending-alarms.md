---

layout: ../../../layouts/Guide.astro
title: Attending alarms
description: What to do when an alarm appears, how to acknowledge it, how to hide one for a while, and how to take one out of service.
for: Operators and shift supervisors
role: "**Acknowledge** and **Shelve**, which the role Operator has. To take one out of service, **Alarms**, which the role Engineer has"
time: 5 minutes
---

## When an alarm appears

1. **Look at the bar at the top.** It is in every page. It says how many alarms nobody has acknowledged, by priority, and which is the newest. It also sounds.
2. **Touch the alarm**, or go to **Alarms** and choose it. You see its message, its value now, when it began, its last hour, and the **Instructions** that your engineers wrote.
3. **Do what the instructions say.**
4. **Write a comment**, if it helps the next shift, and choose **Acknowledge**.

<video src="/documentation/attend-alarm.mp4" poster="/documentation/attend-alarm.jpg" width="1600" height="900" aria-label="An operator opens an alarm from the list, reads its instructions, writes a comment and acknowledges it" controls muted playsinline preload="none"></video>

**Acknowledge** means **I have seen it and I take care of it**. It does not fix anything, and it changes no value in the plant. It tells the others that somebody is on it, it stops the sound, and it stops the messages that would go to the next person.

## The list

**Alarms** has what needs attention. First are those that nobody has acknowledged, by priority and then by time.

![The list of alarms, with one of them open](../../../guide/images/attending-alarms/list.png)

| State                      | What it means                                | What to do                                  |
| -------------------------- | -------------------------------------------- | ------------------------------------------- |
| Active, not acknowledged   | It happens now and nobody has seen it        | Attend it                                   |
| Active, acknowledged       | It happens now and somebody takes care of it | Look at who, in its detail                  |
| Returned, not acknowledged | It ended by itself before anybody saw it     | Look at why it happened, and acknowledge it |

An alarm leaves the list when its value is fine **and** somebody has acknowledged it. So nothing that happened at night is lost in the morning.

![The states of an alarm](../../../guide/images/attending-alarms/states.svg)

If an alarm that you acknowledged ends and starts again, it has to be acknowledged again. If that happens while you look at it, you are told: **The alarm became active again meanwhile**.

**Folder**, **Priority** and **State** filter the list. To acknowledge several, choose them on the left, and then **Acknowledge**.

## The sound

- **Silence** stops it until there is a new alarm.
- **Turn off the sound** is for that computer only. It stays off until somebody turns it on. Do not use it in the control room.
- **Allow the sound** appears when the browser blocks it. Choose it once.

## Hide an alarm for a while

Sometimes an alarm is right but does not help, for example because the sensor is being cleaned. **Shelve** it:

1. Open the alarm and choose **Shelve**.
2. Choose for how long, up to 8 hours. Your administrator can [change this limit](/documentation/operation/plant-settings).
3. Write the **Reason**. The others will see it.

![Shelving an alarm for one hour, with its reason](../../../guide/images/attending-alarms/shelve.png)

It leaves the list of everybody, and neither sounds nor tells anyone. **It comes back by itself** at its time. If it is still active then, it is told as if it had just begun.

**Shelved and out of service** has the ones that are hidden, with who hid them, why and until when. **Show again** brings one back before its time. **Look at this list at each change of shift.**

## Take an alarm out of service

It is for a repair that takes days. An engineer opens the alarm, chooses **Take out of service**, and writes the reason. It stops watching **until somebody puts it back in service**, so it never comes back by itself.

|                      | Shelve                  | Take out of service         |
| -------------------- | ----------------------- | --------------------------- |
| Who                  | Operators               | Engineers                   |
| How long             | Up to 8 hours           | Until somebody puts it back |
| Is it still watched? | Yes, but it is not told | No                          |

## If there is no connection

A red line says **No connection with the server**, and the list stays as it was. It may have changed. Go to the machine or call who is next to it. It connects again by itself.

## What is recorded

Everything: when each alarm started and ended, with its value, who acknowledged it and the comment, who shelved it or took it out of service, for how long and why, and who was told by email. It is in [Events](/documentation/history/events), under **Alarms**.

## Related pages

- [Working with views](/documentation/views/working-with-views).
- [Reconstruct an incident](/documentation/traceability/reconstruct-an-incident).
- [Defining alarms](/documentation/alarms/defining-alarms), if an alarm comes too often. Tell your engineer: a margin or a delay usually fixes it.
