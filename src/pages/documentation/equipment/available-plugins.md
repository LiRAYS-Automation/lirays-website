---

layout: ../../../layouts/Guide.astro
title: Available plugins
description: What LiRAYS Scada can connect to now, what each plugin is for, and what to do when the one you need does not exist yet.
for: Everybody who is deciding or designing
role: None
time: 3 minutes
---

A **plugin** is the part of LiRAYS Scada that knows how to do one thing: talk to one kind of equipment, do one calculation, send one kind of notification. All of them come inside the program. There is nothing to install apart, and nothing to pay for.

> **These are the plugins that exist now.** New ones come in the next versions, in the near future, to connect more equipment and to do more calculations. Each version says which ones it adds, and you get them with a normal [update](/documentation/operation/updates).

## Drivers

They connect variables with something outside.

| Plugin                                                          | What it does                                                                                      | Where it runs                                    |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Raspberry Pi pins](/documentation/equipment/raspberry-pi-pins) | Reads buttons, contacts and pulse meters, and moves relays and lights, with the pins of the board | In a Raspberry Pi, as the server or as a gateway |
| [Simulator](/documentation/equipment/simulator)                 | Makes up values, to try views, alarms and trends without equipment                                | Anywhere                                         |
| [External driver](/documentation/equipment/external-driver)     | Lets a program of yours give and take values, to connect anything else                            | In your program, wherever it is                  |

## Calculations

They compute variables from others.

| Plugin                                          | What it does                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| [Totalizer](/documentation/equipment/totalizer) | Adds up a rate with time: liters from a flow, kilowatt hours from a power |

## Conversions

They turn what a device gives into the value of the variable. They go in [Conversion profiles](/documentation/equipment/conversion-profiles).

| Plugin       | What it does                                                      |
| ------------ | ----------------------------------------------------------------- |
| Linear scale | Turns one range into another, such as 4 to 20 mA into 0 to 10 bar |
| Invert       | Turns on into off and off into on                                 |

## Notifiers

They tell people and programs about the alarms. They go in [Notifications](/documentation/alarms/notifications).

| Plugin                                   | What it does                                                     |
| ---------------------------------------- | ---------------------------------------------------------------- |
| [Email](/documentation/alarms/email)     | Sends emails through your mail server                            |
| [Webhook](/documentation/alarms/webhook) | Calls another program, such as a chat or a system of work orders |

## If the one you need is not here

1. **Write a small program.** An [External driver](/documentation/equipment/external-driver) is a program of yours, in Python, Rust or TypeScript. Many devices have a library already, so the program is short: read, publish, wait. In LiRAYS Scada it looks like any other integration, with its state, its messages and its alarms.
2. **Tell us.** Write to [info@mail.lirays.com](mailto:info@mail.lirays.com) with the equipment, its model and how it communicates. What people ask for decides which plugins come first.

## Related pages

- [Integrations](/documentation/equipment/integrations), which explains how they are used.
- [Program accounts](/documentation/programs/program-accounts), for programs that use the plant and are not a driver.
