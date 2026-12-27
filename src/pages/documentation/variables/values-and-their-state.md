---

layout: ../../../layouts/Guide.astro
title: Values and their state
description: What each value says about itself, why a value can be doubtful or not reliable, and what to do about each reason.
for: Operators and engineers
role: "**View** in the folder"
time: 5 minutes
---

A number on a screen can be right, old or wrong, and it looks the same. LiRAYS Scada never shows a value as current when it is not. Each value carries three things: the datum, **the time at which it was read**, and **its state**.

| State        | Meaning                                                              |
| ------------ | -------------------------------------------------------------------- |
| Good         | It is current. Nothing is shown beside it                            |
| Doubtful     | It can be used with care                                             |
| Not reliable | Do not decide anything with it. What you see is the last value known |

When a value is not good it always says why. The reason is in the column **State** of **Variables**, in the detail of the variable, and in the views.

![The wells while their gateway has no connection: each value stays, and says why it is not reliable](../../../guide/images/values-and-their-state/offline.png)

## Every reason

| What you read              | State                     | What happened                                                                                                                                                              | What to do                                                                                                                            |
| -------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| No value yet               | None                      | Nobody has given it a value since it was created                                                                                                                           | Add it to an [integration](/documentation/equipment/integrations), or write it                                                        |
| No new data                | Not reliable              | The [plant gateway](/documentation/equipment/plant-gateways) that reads it lost its connection with the server                                                             | Look at the network of the plant. The gateway keeps the values meanwhile, and gives them later                                        |
| No communication           | Not reliable              | The integration works, but could not read this point                                                                                                                       | Look at the integration in **Administration**, **Integrations**. It has the list of the points that fail, with the reason of each one |
| Integration offline        | Not reliable              | The integration has no connection with its device, or an [External driver](/documentation/equipment/external-driver) has no program connected                              | Look at the device, its power and its network, or start the program                                                                   |
| Integration disabled       | Not reliable              | Somebody turned the integration off                                                                                                                                        | Turn it on in **Administration**, **Integrations**                                                                                    |
| Without a source           | Not reliable              | The integration that gave it values was removed                                                                                                                            | Add the variable to another integration, or remove it                                                                                 |
| The calculation failed     | Not reliable              | The integration that computes it, such as a [Totalizer](/documentation/equipment/totalizer), failed                                                                        | Look at its messages                                                                                                                  |
| Another type of data       | Not reliable              | The device gave something that does not fit, such as a text for a number. The variable keeps the value that it had                                                         | Correct the point, or its [conversion](/documentation/equipment/conversion-profiles)                                                  |
| Out of limits              | Doubtful                  | The device gave a value outside the minimum and the maximum of the variable. It is shown as it came                                                                        | Look at the sensor. If the value is right, correct the limits                                                                         |
| The device did not take it | Doubtful                  | Somebody wrote it, and the device refused it or did not answer. The machine has not changed                                                                                | Look at the reason in [Events](/documentation/history/events), and write it again                                                     |
| Set by hand                | Doubtful                  | The program that gives the value says that a person typed it                                                                                                               | Nothing, if you expected it                                                                                                           |
| Doubtful time              | Doubtful, or not reliable | The value came with a time that cannot be right, more than one hour ahead of the server or older than what the history keeps. The history stored it at the time it arrived | Correct the clock of the device or of the program                                                                                     |

> **The device did not take it** is the most important one for an operator. The value on the screen is what somebody asked for, not what the machine is doing.

## No connection between your screen and the server

This is another thing: the plant goes on, and it is your screen that no longer hears from it. A red line at the top says **No connection with the server since**, with the time. The values stay on the screen, marked, and nothing can be written. The page tries again by itself every few seconds, and brings everything up to date when it is back.

## A bad value does not look good later

- **A computed value takes the worst state of what it comes from.** If the flow is not reliable, the total that is made from it is not either.
- **The history keeps the state too.** In [Trends](/documentation/history/trends), the time in which a value was not reliable shows as a gap, not as a straight line.
- **An alarm can watch the state itself.** The condition **Not reliable** warns when a critical measure is lost. See [Defining alarms](/documentation/alarms/defining-alarms#when-the-value-cannot-be-trusted).

## Find what is wrong now

1. Go to **Variables** and choose a folder, or search the whole plant.
2. In the column **State**, choose **With problems**.

If many variables of the same equipment have the same reason, the cause is one. Go to [Health](/documentation/operation/health), which shows each integration and gateway that fails.

## Related pages

- [Working with views](/documentation/views/working-with-views), which shows how each state looks in a drawing.
- [Problems](/documentation/operation/problems), by what you see.
- [REST API](/documentation/programs/rest-api#values-and-their-quality), with the names that programs receive.
