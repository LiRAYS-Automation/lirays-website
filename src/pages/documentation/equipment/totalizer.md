---

layout: ../../../layouts/Guide.astro
title: Totalizer
description: Turn a rate into a total, such as liters from a flow, or kilowatt hours from a power, and reset it by shift or by batch.
for: Engineers
role: "**Integrations**, **View** where it reads and **Write** where it leaves the total"
time: 5 minutes
---

A totalizer works as the water meter of a house. It looks at how fast the water goes by, and adds up how much went by. With a flow of 120 liters per minute, the total grows 2 liters every second.

## Create it

1. Go to **Administration**, **Integrations**, **New integration**. In **Calculations**, choose **Totalizer**. Write a name, such as `Treated volume`, and choose **Continue**.
2. In **Time unit of the rate**, say which time your rate uses. For m³/**h** it is **Hour**, for L/**min** it is **Minute**, and for kW it is **Hour**, which gives kilowatt hours.
3. In **Rate**, choose the variable that it adds up. It must exist.
4. In **Total**, write the path of the result. If it does not exist, it is created.
5. If you want to take it back to zero, choose in **Reset to zero** a variable of the type **Yes or no**.
6. Choose **Save**.

![A totalizer that adds up a flow in cubic meters per hour](../../../guide/images/totalizer/form.png)

**Check it.** With a steady flow of 36 m³/h, the total must grow 0.01 m³ every second, which is 0.6 every minute. If it grows 60 times more or less, the time unit is not the right one.

## Its settings

| Setting               | What it is                                                                                                             | At first      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------- |
| Time unit of the rate | Second, minute, hour or day                                                                                            | You choose it |
| Update interval (s)   | How often the total is published. The calculation has the same accuracy with any interval                              | 1             |
| Maximum gap (s)       | If the server is off for less than this, that time counts with the last rate known. If it is longer, it does not count | 60            |

The total has the unit of the rate without the time: from m³/h, it is m³. The unit of the new variable is yours to write, in **Variables**, **Edit**.

## Take it back to zero

Each time that the variable of **Reset to zero** changes from **No** to **Yes**, the total goes to zero. It does not matter for how long it stays in **Yes**.

- **By an operator:** put in a view a [button](/documentation/views/widgets#button) that writes `Yes` in that variable, and add its confirmation.
- **By the machine:** choose a variable that turns on when a batch or a shift begins.
- **By an engineer:** in the integration, **Start from zero**.

The total before the reset is in the history. To see how much each shift made, look in [Trends](/documentation/history/trends) at the value just before each fall.

## Good to know

- **While the rate is not reliable, nothing is added**, and the total is not reliable either. When the rate is back, it goes on from where it was.
- **A negative rate takes away.** It is what you want in a pipe that can go in both directions. If yours cannot, and the sensor gives a little less than zero when stopped, correct it with a [conversion](/documentation/equipment/conversion-profiles) or in the sensor.
- **The time while it is turned off never counts.**
- **It goes on after a restart** of the server, or after the power fails.
- **Two totals of the same flow**, such as one for the shift and one that is never reset, are two totalizers.

## What is recorded

A reset by an operator is a write, so [Events](/documentation/history/events) has who did it and when. **Start from zero** has its own event: **The integration started from zero**. The changes of its settings are recorded as in [any integration](/documentation/equipment/integrations#what-is-recorded).

## Related pages

- [Integrations](/documentation/equipment/integrations).
- [Raspberry Pi pins](/documentation/equipment/raspberry-pi-pins#pulses-per-second), to read a meter that gives pulses.
