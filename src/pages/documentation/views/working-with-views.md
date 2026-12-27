---

layout: ../../../layouts/Guide.astro
title: Working with views
description: How to read a view, what the colors and the marks mean, how to write a value, and how to go from a drawing to its alarms and its trend.
for: Operators
role: "**View** in the folders of the plant, and **Write** to give orders. The role Operator has both"
time: 5 minutes
---

A **view** is a drawing of the plant with its live values and its controls. When you log in, you see the one that your administrator chose for your role. **All the views** takes you to the others.

![A view of a water plant with three active alarms](../../../guide/images/working-with-views/view.png)

## Read a view

**Everything is gray while everything is fine.** Color is only for what needs your attention, so an alarm stands out at once.

| What you see                                                   | What it means                                                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| A pump or a valve that is **full** and black                   | It is running, or open                                                                                                             |
| The same drawing, **hollow**                                   | It is stopped, or closed                                                                                                           |
| Something that moves, such as the blades or the pipe           | It is running now, or something flows. It stops if the value may be old                                                            |
| A frame with a word, such as **High**                          | It has an active alarm of that priority                                                                                            |
| The frame and the word blink                                   | Nobody has acknowledged it yet                                                                                                     |
| Marks on a tank or on a bar, with a number                     | The limits of its alarms                                                                                                           |
| A number in gray, with a reason below, such as **No new data** | The value is not reliable. It is the last one known. See [Values and their state](/documentation/variables/values-and-their-state) |
| **Not available**, and a drawing of dashes                     | The variable was removed, or your role does not reach it. Its card says it                                                         |

The words say the same as the colors, so nobody depends on telling one color from another.

## Look closer at something

Touch any value or equipment. A card opens with its variable, its value and its folder, and three ways to go on:

- **Alarms**, with those of that variable.
- **[Trend](/documentation/history/trends)**, to see how it has been.
- **[Events](/documentation/history/events)**, to see what happened to it and who wrote in it.

![The card of a tank, with its value and the ways to its alarms, its trend and its events](../../../guide/images/working-with-views/card.png)

## Give an order

There are three kinds of controls:

| Control    | How it is used                                                           |
| ---------- | ------------------------------------------------------------------------ |
| **Button** | Touch it. It writes always the same value, such as stopping a pump       |
| **Switch** | Touch the option that you want. The one that is black is the current one |
| **Field**  | Write the number and choose **Write**. **Now** shows the current value   |

Most of them ask before they write. The question shows the new value, the variable and the current value. **Read the three before you accept.**

![Before writing, the value now and the new one](../../../guide/images/working-with-views/confirm.png)

What can happen next:

- **It works.** The value changes in the drawing. If it goes to a machine, the change is seen when the machine takes it.
- **The device did not take it.** The order reached the server but not the machine. The machine is as it was. Tell maintenance, or try again.
- **It must be from … to …** The value is outside the limits. Nothing was written.
- **Your role cannot write.** The control is there, but your role does not allow it. Ask your administrator.

Each order is recorded with your name, the time, and the value before and after.

## The alarm bar

The bar at the top is in every page. It counts the alarms that nobody has acknowledged, by priority, and shows the newest. Touch it to go to that alarm. **Silence** stops the sound until there is a new one. [Attending alarms](/documentation/alarms/attending-alarms) explains it.

If the browser says **The browser does not allow the sound yet**, choose **Allow the sound** once.

## Full screen, phones and messages

- **Full screen** hides everything but the view and the alarm bar. **Leave full screen** or the key `Esc` brings the rest back.
- **On a phone**, a large view is shown closer, and you move it with your finger. **See it whole** shows all of it.
- **Somebody saved changes in this view** means that an engineer has changed the drawing. You still see the one of before, with live values. Choose **See the new one** when it suits you.
- **A red line, No connection with the server**, means that what you see may have changed. It tries again by itself. Meanwhile, look at the machine.

## Related pages

- [Attending alarms](/documentation/alarms/attending-alarms).
- [Control room screens](/documentation/people/control-room-screens), where several operators share one screen with a PIN.
- [View editor](/documentation/views/view-editor), to make and change views.
