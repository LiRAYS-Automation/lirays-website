---

layout: ../../../layouts/Guide.astro
title: First plant
description: Build a small plant that works, with a tank, a pump, an alarm and a view, without connecting any equipment.
for: Engineers and administrators
role: Tenant administrator, which is the role of the account made during the installation
time: 15 minutes
---

You will build a plant with a tank and a pump. The level of the tank moves, the pump starts and stops from a drawing, an alarm warns when the tank is almost full, and everything that happens is recorded. No equipment is needed, because the server makes up the level by itself.

These are the same steps as with real equipment. Only step 2 changes.

**Before you begin**

- LiRAYS Scada is [installed](/documentation/first-steps/installation) and running.
- You have the address of the server, and the email and password of the account made during the installation.

## 1. Log in

1. Open the address of the server in a browser, such as `https://scada.example.com`.
2. Write your **Email** and your **Password**, and choose **Log in**.

The menu at the top has every part of the program. The line below it always shows the alarms, whatever page you are on.

> **The browser says that the connection is not private.** The server made its own certificate, and this computer does not trust it yet. [Certificate](/documentation/operation/certificate) explains how to solve it for good.

<!-- -->

> **There is already an alarm about `/$system/backups/key_saved`.** It asks you to keep the key of the backups somewhere safe. [Backups](/documentation/operation/backups) explains how. You can go on meanwhile.

## 2. Make up the level of the tank

An **integration** is what brings values from the equipment. **Simulator** is one that needs no equipment: it makes the values up.

1. Go to **Administration**, and then to **Integrations**.
2. Choose **New integration**.
3. Choose **Simulator**, write `Simulated plant` in **Name** and choose **Continue**.
4. In **Inputs**, choose **Add a point**. A point joins a variable to a value of the equipment.
5. Fill in the point:

   | Field      | Value               |
   | ---------- | ------------------- |
   | Variable   | `/water/tank/level` |
   | Signal     | Sine wave           |
   | Minimum    | `40`                |
   | Maximum    | `90`                |
   | Period (s) | `120`               |

6. Choose **Save**.

![The point of the level, with its signal, its minimum, its maximum and its period](../../../guide/images/first-plant/1-point.png)

The variable did not exist, so it is created when you save, with its folders `water` and `tank`.

**Check it.** On the right, **State** says **Works**. The level now goes up and down between 40 and 90 once every two minutes.

> The simulator is one of the integrations that exist today, and more will come in the next versions. [Integrations](/documentation/equipment/integrations) has all of them.

## 3. Say what the level is, and when to warn

So far the level is a number. With its unit and its limits, the views and the charts know how to show it. With an alarm, the plant warns by itself.

1. Go to **Variables**.
2. In the tree on the left, open `water` with its arrow, and choose `tank`.
3. Choose `level` in the table. Its value changes every second.
4. Choose **Edit**, and fill in the definition:

   | Field       | Value                             |
   | ----------- | --------------------------------- |
   | Description | `Level of the treated water tank` |
   | Unit        | `%`                               |
   | Minimum     | `0`                               |
   | Maximum     | `100`                             |

5. Choose **Add alarm**, and then **Delays, message and instructions** to see all its fields. Fill in:

   | Field         | Value              | What it does                                                                                         |
   | ------------- | ------------------ | ---------------------------------------------------------------------------------------------------- |
   | Condition     | High               | Warns when the level goes over the limit                                                             |
   | Priority      | High               | Gives the alarm its color, its sound and its place in the list                                       |
   | Limit         | `85`               | Where the alarm begins                                                                               |
   | Return margin | `3`                | The alarm ends below 82, not at 85, so it does not come and go when the level moves around the limit |
   | Message       | `Tank almost full` | What the operator reads                                                                              |
   | Instructions  | `Stop the pump.`   | What the operator has to do                                                                          |

6. Choose **Save changes**.

![The definition of the level, and its alarm](../../../guide/images/first-plant/2-alarm.png)

**Check it.** The panel on the right says **Limits: From 0 to 100 %** and has the alarm **High, more than 85 %**.

From now on, the line at the top shows **Tank almost full** each time that the level goes over 85 %. Leave it there: you will attend it in step 6.

[Defining alarms](/documentation/alarms/defining-alarms) explains the other conditions, the delays, and how to choose a priority.

## 4. Create the pump

The level comes from an integration. The pump will be a variable that people write. With real equipment, that value would go on to the machine.

1. In the tree, choose `water`, and then **New folder**. Name it `pump`.
2. With `pump` open, choose **New variable**.
3. Write `running` in **Name**, choose **Yes or no** in **Type**, and choose **Create variable**.
4. In the panel on the right, choose **No** in **New value**, and then **Write**. The pump begins stopped.

**Check it.** Under the button it says **Written at**, with the time.

## 5. Draw the view

A **view** is a drawing of the plant with its live values and its controls. It is what the operators use.

1. Go to **Views** and choose **New view**.
2. Write `Water plant` in **Name**. In **Size**, choose **Another one**, with a width of `900` and a height of `500`. Choose **Create and edit**.

The widgets are on the left, the drawing is in the middle, and the settings of what you choose are on the right.

3. Drag **Pump or motor** to the left side of the drawing. On the right, choose `/water/pump/running` in **Running**, and write `Pump` in **Name**.
4. Drag **Tank** to the right side. Choose `/water/tank/level` in **Level**. Write `Tank` in **Name** and `1` in **Decimals**.
5. Drag **Switch** below the pump. Choose `/water/pump/running` in **Variable that it writes**. Write `Pump` in **Name**, `Stop` in **Word for No** and `Start` in **Word for Yes**. Leave **Ask before writing** checked.
6. Choose **Pipe**, and then drag in the drawing from the outlet of the pump to the tank. In **Something flows**, choose `/water/pump/running`.
7. Choose **Save**, and then **Close**.

![The view in the editor, with the pipe chosen](../../../guide/images/first-plant/3-editor.png)

**Check it.** The view opens with the pump stopped, and the level of the tank moves.

![The finished view](../../../guide/images/first-plant/4-view.png)

Everything in the editor can be undone with **Undo**, and nobody sees your changes until you save. [View editor](/documentation/views/view-editor) explains the rest, and [Widgets](/documentation/views/widgets) has every widget with its settings.

## 6. Work with the plant

Now do what an operator does.

1. In the view, choose **Start**. The program asks before it writes: choose **Change Pump to Start**. The pump turns and the pipe carries water.
2. If **Tank almost full** is not in the line at the top yet, wait until the level goes over 85 %. It takes less than two minutes. The tank is marked in the view, and the browser sounds.
3. Choose the alarm in that line. You see its value, its instructions and its chart.
4. Choose **Acknowledge**. It tells everybody that somebody is taking care of it, and the sound stops.

<video src="/documentation/start-and-alarm.mp4" poster="/documentation/start-and-alarm.jpg" width="1600" height="900" aria-label="The pump starts, the alarm comes and it is acknowledged" controls muted playsinline preload="none"></video>

Acknowledging does not end an alarm. It ends when the level goes back below 82 %, which here happens by itself, because the simulated level does not depend on the pump.

> **There is no sound.** Browsers do not let a page sound until somebody touches it. Choose **Allow the sound** at the top.

[Attending alarms](/documentation/alarms/attending-alarms) explains each state, and how to shelve an alarm.

## 7. See what happened

Every value was kept from the first moment, without asking for it, and so was everything that you did.

**The values.** Go to **Variables**, choose `level` and then **See its trend**. Choose **15 min** at the top. The dashed line is the limit of the alarm.

![The level during the last 15 minutes, with the limit of its alarm](../../../guide/images/first-plant/5-trend.png)

**The actions.** Go to **Events**. The list has the alarm, who acknowledged it, who started the pump, and each thing that you created on this page. Choose **Wrote a value** to see its detail: who did it, when, from where, and the value before and after.

![The detail of who started the pump](../../../guide/images/first-plant/6-event.png)

The program has no way to change or delete these entries, not even for an administrator, and each one is chained to the one before. **Check the audit trail** says whether somebody touched them outside of the program. [Traceability](/documentation/traceability/traceability) explains what is recorded, and [Audit trail](/documentation/traceability/audit-trail) how the check works and how far it reaches.

## Where to go next

- **Connect your equipment:** [Integrations](/documentation/equipment/integrations). If it is in another network than the server, [Plant gateways](/documentation/equipment/plant-gateways).
- **Create many variables at once:** [Namespace Builder](/documentation/variables/namespace-builder).
- **Tell people about an alarm by email:** [Notifications](/documentation/alarms/notifications).
- **Let your operators in:** [Users](/documentation/people/users) and [Roles](/documentation/people/roles).

## Remove the example

What you made here does not get in the way of the real plant. To remove it:

1. In **Views**, open the menu of `Water plant` and choose **Remove**.
2. In **Administration**, **Integrations**, choose `Simulated plant`, open its menu and choose **Remove**.
3. In **Variables**, choose the folder `water`, open its menu and choose **Remove the folder**.

The events of what you did stay, because the audit trail is never erased by hand.
