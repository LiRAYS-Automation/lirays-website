---

layout: ../../../layouts/Guide.astro
title: Conversion profiles
description: Turn the raw values that a device gives into the units that people use, once for every point that needs it.
for: Engineers and administrators
role: "**Settings, notifications and backups** to create and change them. Whoever edits an integration can use them"
time: 5 minutes
---

Many devices do not give bars or degrees. They give 4 to 20 milliamperes, or a number from 0 to 27,648. A **conversion profile** says how to turn that into the value of the variable. You write it once, and use it in as many points as you want.

![A profile that turns 4 to 20 mA into 0 to 10 bar, tried with 12 mA](../../../guide/images/conversion-profiles/form.png)

## Create a profile

1. Go to **Administration**, **Conversion profiles**, and choose **New profile**.
2. Write a **Name** that says what it does, such as `Pressure 0-10 bar`.
3. In **Add a step**, choose one of the steps below, and fill it in.
4. In **Test**, write a **Raw value**. Beside it you see what it becomes. Try the two ends and one in the middle.
5. Choose **Save**.

### Linear scale

It draws a straight line through two points. It asks for four numbers:

| Field      | What it is                               | Example |
| ---------- | ---------------------------------------- | ------- |
| Raw low    | What the device gives for the low value  | 4       |
| Raw high   | What the device gives for the high value | 20      |
| Low value  | The value for the raw low                | 0       |
| High value | The value for the raw high               | 10      |

![The line of the example](../../../guide/images/conversion-profiles/scale.svg)

The line goes on beyond both points. With 21 mA the pressure would be 10.6 bar. If that is more than the maximum of the variable, the value is shown and marked **Out of limits**, which is what you want: it says that the sensor is outside its range.

It also serves to change units. From Fahrenheit to Celsius: raw `32` and `212`, values `0` and `100`.

### Invert

It turns yes into no and no into yes. It is for a contact that is open when the door is closed, or for a relay module that turns on with a zero.

### Several steps

A profile can have several steps, which are done in order from top to bottom. The menu of each step moves it or removes it.

## Use it

In the point of the [integration](/documentation/equipment/integrations#points), choose the profile in **Conversion**, and save. In rows pasted from a spreadsheet, the column is called **Conversion** and has the name of the profile.

**It also works for writing.** When somebody writes 5 bar in the variable, the device gets 12 mA.

## Change or remove one

- **A change applies to every integration that uses it**, when you save. The page says how many. They stop and start again, in a second or two.
- **Nothing of the past changes.** The history has the values as they were converted then.
- **One in use cannot be removed.** Take it out of its points first.

## What is recorded

**Created**, **Changed** and **Removed the conversion profile**, with each number before and after. A wrong scale changes what everybody sees, so this event is worth looking for when a measure jumps for no reason.

## Related pages

- [Integrations](/documentation/equipment/integrations).
- [Raspberry Pi pins](/documentation/equipment/raspberry-pi-pins), where **Invert** is often needed.
- [Values and their state](/documentation/variables/values-and-their-state).
