---

layout: ../../../layouts/Guide.astro
title: Defining alarms
description: Give a variable its alarms, with a limit, a priority, delays that leave out the noise, and instructions that tell the operator what to do.
for: Engineers
role: "**Alarms** in the folder of the variable, which the roles Engineer and Administrator have"
time: 10 minutes
---

An alarm watches **one variable** and tells people when it needs their attention. It is part of the variable, so it moves with it, and it is copied and exported with it.

The server checks every alarm with each value that arrives, before anybody sees the value. It does not depend on a page being open.

## Add an alarm

1. In **Variables**, choose the variable and then **Edit**. For a new one, it is the same form.
2. In **Alarms**, choose **Add alarm**.
3. Choose the **Condition** and write its **Limit**.
4. Choose the **Priority**.
5. Open **Delays, message and instructions**, and fill in at least the message and the instructions.
6. Save the variable.

![An alarm of high pressure, with its margin, its message and its instructions](../../../guide/images/defining-alarms/form.png)

**Check it.** Take the variable over the limit, if you can do it safely. With an [integration of the simulator](/documentation/equipment/simulator) you can try it without the machine. The alarm appears in the bar at the top, and goes into the [events](/documentation/history/events).

A variable can have up to 32 alarms, for example one at 80 to warn and another at 90 to act.

## The conditions

| Condition       | It starts when                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Very high, High | The number goes above the limit                                                                                                |
| Low, Very low   | The number goes below the limit                                                                                                |
| Equals          | The value is exactly the one that you write, such as **Yes** in a fault contact                                                |
| Not reliable    | The value [cannot be trusted](/documentation/variables/values-and-their-state), for example because the communication was lost |

An alarm watches only one variable. For a condition with several, calculate it in the machine or in a program of yours, write the result in a variable of the type Yes or no, and give the alarm to that one.

## Margin and delays

Without them, a value that moves around its limit raises the same alarm once and again, and the operators stop looking at it.

![A limit of 85 with a return margin of 3 and the two delays](../../../guide/images/defining-alarms/limit.svg)

- **Return margin.** How far the value has to go back from the limit for the alarm to end. With a high limit of 85 and a margin of 3, it ends below 82.
- **Delay to start.** How long the condition must last, without a break, before the alarm starts. It leaves out short peaks.
- **Delay to end.** How long the value must be fine, without a break, before the alarm ends.

As a beginning, use a margin of 2 to 5 % of the range, and a delay to start a little longer than the peaks that you see in the [trend](/documentation/history/trends) when everything is fine. For what is about safety, leave the delay in 0 or very short.

If the server starts again while a delay is running, the delay is counted from the beginning.

## Priorities

There are four, the same in the whole plant. They decide the order of the list, the sound, and [who is told](/documentation/alarms/notifications).

| Priority | What it asks for                      | About how many |
| -------- | ------------------------------------- | -------------- |
| Critical | Act now: safety, large damage or loss | 5 %            |
| High     | Act soon                              | 15 %           |
| Medium   | Act during the shift                  | 30 %           |
| Low      | Know it                               | The rest       |

If everything is high, nothing is. In **Administration**, **Notifications**, **Priority of the alarms** shows how yours are spread next to these numbers, which come from the practice of ISA-18.2.

## Message and instructions

- **Message** says **what happens**, in the words of the plant: `Outlet pressure too high`. If you leave it empty, it is written from the limit, such as `Above 6 bar`.
- **Instructions** say **what to do, and what happens if nothing is done**: `Check the valve at the outlet. Stop the pump if it goes above 7 bar.` The operator reads them in the alarm, and they go in the emails.

If you cannot write the instructions, because there is nothing to do, it is probably not an alarm. An [event](/documentation/history/events) or a [trend](/documentation/history/trends) is enough.

## When the value cannot be trusted

If the communication with a device is lost, its values are [not reliable](/documentation/variables/values-and-their-state). Then:

- The limits are **not checked**, and each alarm **stays as it was**. An alarm that was active stays active.
- When the value comes back, the limits are checked again at once.
- What a [plant gateway](/documentation/equipment/plant-gateways) kept during a cut goes to the history, and raises no old alarms.

This is why the loss of communication needs an alarm of its own, and you do not have to create it. **Each integration and each plant gateway brings one** when you create it. A device with a hundred variables raises one alarm, and not a hundred.

Choose the condition **Not reliable** only for the few variables whose loss is a problem in itself.

## Alarms that the server brings

The server watches itself in the folder `/$system`: the disk, the backups, the certificate, the integrations and the gateways. Their alarms work as yours do. [Health](/documentation/operation/health) explains them.

## Many alarms at once

- **The same in several variables.** In **Variables**, choose them and then **Edit**.
- **From a file.** The [namespace builder](/documentation/variables/namespace-builder) writes the alarms with the tree:

```yaml
pressure:
  type: float
  unit: bar
  alarms:
    - high: 6
      deadband: 0.3
      delay_on: 5s
      priority: high
      message: Outlet pressure too high
      response: Check the valve at the outlet.
```

## Change or remove an alarm

When you change its limit, it is checked at once with the new one. When you remove it, it leaves the list, and what already happened stays in the events.

To stop one for a time, during a repair for example, do not remove it: [take it out of service](/documentation/alarms/attending-alarms#take-an-alarm-out-of-service).

## What is recorded

- **Changed the variable**, with who, when, and how the alarm was before and after.
- Each time that an alarm starts, ends or is attended, with the value.

An auditor can see who raised a limit, and from which number to which. See [Traceability](/documentation/traceability/traceability).

## Related pages

- [Attending alarms](/documentation/alarms/attending-alarms).
- [Notifications](/documentation/alarms/notifications), to tell people who are not in front of a screen.
- [Standards and regulated industries](/documentation/traceability/standards-and-regulated-industries), about ISA-18.2.
