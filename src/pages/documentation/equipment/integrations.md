---

layout: ../../../layouts/Guide.astro
title: Integrations
description: How the variables are connected to the equipment, or computed from others, and how to know that each connection works.
for: Engineers
role: "**Integrations** and **Write** in the folders that it fills, and **Variables** where it creates new ones"
time: 10 minutes
---

An **integration** gives values to variables. It is one connection with a device or a system, or one calculation. All of them are made in the same form, and all of them say how they are in the same way.

![The integrations of a plant, with the state and the messages of one](../../../guide/images/integrations/list.png)

There are two kinds:

- **Drivers** talk with something outside: a board, a device, a program of yours.
- **Calculations** compute variables from other variables.

[Available plugins](/documentation/equipment/available-plugins) says which ones exist now.

## Create an integration

1. Go to **Administration**, **Integrations**, and choose **New integration**.
2. Choose what it is, in **Drivers** or in **Calculations**.
3. In **Name and location**, write a **Name** and choose the **Location**: the **Server**, or a [plant gateway](/documentation/equipment/plant-gateways) that is next to the equipment. Choose **Continue**.
4. If it has **Settings**, fill them in. The mark beside each one explains it.
5. Add its points. The next section explains them.
6. Choose **Save**. It starts at once.

**Check it.** Its state is **Works**, and in **Variables** its variables have values.

If something is wrong, nothing is saved. What has to be corrected is marked in red.

## Points

A **point** joins one variable to one thing outside: a pin, a signal, a register. Choose **Add a point** and fill in:

- **Variable.** Choose one that exists, or type the path of a new one, such as `/water/filter/flow`. It is created when you save, with the folders that it needs. This is the usual way to create variables.
- **What is specific to that type of integration**, such as the pin or the signal. Each one has its page.
- **Conversion**, if the device gives raw values. See [Conversion profiles](/documentation/equipment/conversion-profiles).

A variable gets its values from one integration only. If you try to give it to a second one, it is refused.

### Many points from a spreadsheet

1. In your spreadsheet, put a first row with the name of each column, as they are in the form. **Copy an example row** gives you one to begin with.
2. Copy the rows, choose **Paste many** in the integration, and paste them.
3. Look at the result. Each row says whether its variable is new, or what is wrong with it.
4. Choose **Add**. The rows with something wrong stay there for you to correct.

![A row with a word where a number goes is marked, and the others can be added](../../../guide/images/integrations/paste.png)

## Is it working?

**Administration**, **Integrations** shows the state of each one:

| State                | Meaning                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------ |
| Works                | It has its connection, and every point is right                                            |
| Works with failures  | It works, but some points do not. Open it to see which, and why                            |
| Failing              | It has no connection. It tries again by itself, less and less often                        |
| Starting             | It has just been saved or turned on                                                        |
| Gateway disconnected | It runs in a gateway that the server does not hear from. It probably goes on working there |
| Off                  | Somebody turned it off                                                                     |

Choose one to see its detail:

- **Status** says since when, and the cause if it fails.
- **Failing points** lists them with the reason of each one.
- **Messages** is what it has said, live, the last one first.

When an integration stops working, its variables keep their last value and become [not reliable](/documentation/variables/values-and-their-state). So nobody takes an old value for the current one. You can also be told: each integration has its variables in `/$system/integrations`, where you can [define alarms](/documentation/alarms/defining-alarms).

## Writing to the equipment

Some integrations also take values to the device. When somebody writes in the variable, this happens:

1. The value is stored, and it waits its turn.
2. The integration gives it to the device, one at a time.
3. The device says whether it took it. If it did not, the variable is marked **The device did not take it**, and [Events](/documentation/history/events) has the reason.

Two settings protect the equipment:

| Setting      | What it does                                                                                                | At first  |
| ------------ | ----------------------------------------------------------------------------------------------------------- | --------- |
| Write limit  | The most values per second that it sends, so as not to overload a slow device. The rest wait for their turn | No limit  |
| Write expiry | A write that waits longer than this is not sent, because a late order can be dangerous                      | 5 seconds |

In each point that writes, **Write queue** says what to do with values that arrive faster than the device takes them. **Send only the last one** suits a target or a speed. **Send all of them, in order** suits an order that must not be lost, such as start and then stop. The usual one is chosen by the type of the variable.

If the integration has no connection, writing in its variables is **refused at once**. The order is never kept for later.

## Turn off, change and remove

| Action          | What happens                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Change          | It stops and starts again with the new settings, in a second or two                                                        |
| Turn off        | Its variables stop getting values and become not reliable, with the reason **Integration disabled**. Useful in maintenance |
| Turn on         | It starts again                                                                                                            |
| Start from zero | Only for calculations. It forgets what it had computed, such as the total                                                  |
| Remove          | It cannot be undone. Its variables stay, with their history and their last value                                           |

## What is recorded

**Created**, **Changed** and **Removed the integration**, with who did it and each setting before and after. A setting that is secret, such as a password, never appears. The operation events say when it started, stopped or failed. See [Traceability](/documentation/traceability/traceability).

## Related pages

- [Available plugins](/documentation/equipment/available-plugins).
- [Plant gateways](/documentation/equipment/plant-gateways), for equipment that is far from the server.
- [External driver](/documentation/equipment/external-driver), for equipment that no plugin reads.
- [Command line](/documentation/programs/command-line), with `lirays integrations export` and `apply`.
