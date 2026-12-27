---

layout: ../../../layouts/Guide.astro
title: Simulator
description: Give made up values to the variables, to build and try a plant before its equipment is connected.
for: Engineers
role: "**Integrations** and **Write** in the folders that it fills"
time: 5 minutes
---

The Simulator gives each variable a signal that you choose. With it you can draw the views, set the alarms and teach the operators while the equipment is not there yet. When it is, you replace it with the real integration, and the views, the alarms and the history stay as they are.

## The signals

![The eight signals, during two periods](../../../guide/images/simulator/signals.svg)

| Signal            | What it does                                               | Good for                                 |
| ----------------- | ---------------------------------------------------------- | ---------------------------------------- |
| Sine wave         | Goes up and down smoothly                                  | Temperatures, levels                     |
| Triangle wave     | Goes up and down in a straight line                        | A tank that fills and empties            |
| Square wave       | Half of the period in the maximum, and half in the minimum | A target with two steps                  |
| Ramp              | Goes up from the minimum to the maximum, and starts again  | A batch that advances                    |
| Random            | Any number between the minimum and the maximum             | A measure with noise                     |
| On and off        | Half of the period on, and half off                        | A pump that starts and stops             |
| Random on and off | On or off by chance                                        | A faulty contact                         |
| Fixed value       | Always the same number                                     | A constant, or a value to raise an alarm |

**On and off** and **Random on and off** are for variables of the type **Yes or no**. The others are for numbers.

## Create it

1. Go to **Administration**, **Integrations**, **New integration**. Choose **Simulator**, write a name such as `Simulated plant`, and choose **Continue**.
2. Choose **Add a point**. Write the path of its variable, such as `/water/raw_water`, and choose its **Signal**.
3. Fill in what that signal asks:

   | Field               | What it is                                                             | At first  |
   | ------------------- | ---------------------------------------------------------------------- | --------- |
   | Minimum, Maximum    | Between which values it goes                                           | 0 and 100 |
   | Period (s)          | How long it takes to start again, from 0.1 seconds to a day            | 60        |
   | Update interval (s) | How often the variable gets another value, from 0.1 seconds to an hour | 1         |
   | Whole numbers       | Without decimals. A variable of the type **Integer** needs it          | Off       |
   | Value               | Only for **Fixed value**                                               |           |

4. Add the other points, and choose **Save**.

**Check it.** In **Variables**, the values move.

## Good to know

- **Two points with the same period go together.** A signal depends only on the time of day, so a flow and a pump with the same period rise and stop at the same time. This helps to make a plant that looks real.
- **Nobody can write these variables from a view and have it last.** The next value of the signal replaces what was written. For a variable that the operators write, such as a target, create it by hand in **Variables**, without the simulator.
- **To raise an alarm when you want**, use a slow signal that passes its limit, or write the value yourself in a variable without simulator.
- **It fills the history like real equipment.** For a trial with many variables, use an update interval of some seconds.

## Change it for the real equipment

1. Open the simulator and remove the point of the variable. The variable stays, with its history, its alarms and its place in the views.
2. Add the same variable to the real integration.

If you do not want to keep the made up values in the history, use new variables for the real equipment instead.

## What is recorded

The same as in any other [integration](/documentation/equipment/integrations#what-is-recorded).

## Related pages

- [First plant](/documentation/first-steps/first-plant), which uses it from beginning to end.
- [Available plugins](/documentation/equipment/available-plugins).
