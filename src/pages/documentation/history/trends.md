---

layout: ../../../layouts/Guide.astro
title: Trends
description: See how the values were in the last minutes or in the last years, compare variables, see when there were alarms, and download the data.
for: Everybody
role: "**View** in the folders of the variables. All the roles have it, except Auditor"
time: 5 minutes
---

The server keeps the history of every variable, without any setup. **Trends** shows it as charts, and **Download** takes it to a spreadsheet.

![The levels of two tanks and the state of a pump in the last hour, with the alarms below](../../../guide/images/trends/page.png)

## See a chart

1. Go to **Trends**.
2. In **Add a variable**, write part of its name and choose it. Add as many as you want to compare.
3. Choose the time: from the last **15 min** to the last **30 days**, or **From… to…** for the days that you want.

You also get here from a variable, a view, an alarm or an event, with **See its trend** or **See the trend at that time**. The address of the page has what you see, so you can send it to a colleague or keep it as a bookmark.

## Read it

- **Variables with the same unit share a chart**, and the others go below, always with the same time.
- **Yes or no, and texts**, are bars: how long they had each value.
- **Point at any moment** to read all the values at that time.
- **The dashed lines** are the limits of the alarms.
- **The bars of color below** are when each alarm was active. Turn off **Alarms** to leave them out.
- **A break in the line** means that there was no reliable value, such as when the communication was lost. Nothing is invented to fill it.
- **A gray area** means that the server could not keep the history then. It should never happen, and [Health](/documentation/operation/health) explains it.

### In long times, each point is an average

With 24 hours, a point may be the average of 2 minutes. The lighter band goes from the lowest to the highest value, so **a short peak is still seen**. The page says how much each point is. To see every value, choose a shorter time.

## Stop to look

While it says **Live**, the chart moves with the new values. Choose **Stop** to look at it still, and **Back to live** to go on.

## Download the data

1. Choose the variables and the time.
2. Choose **Download**.
3. In **Detail**, choose **Every value that was kept**, or **A summary of each interval**, such as one line for each hour with its average, its minimum and its maximum.
4. Choose the format: **CSV** to open it in Excel, or **Parquet** to analyze it with programs.

![The window to download the history](../../../guide/images/trends/download.png)

**Check it.** Each line of the file has the time, the variable, the value and its quality.

For reports that are made by themselves every day, use a program. [Python](/documentation/programs/python) has an example.

## What is kept, and how long

|                   | What it is                                  | By default |
| ----------------- | ------------------------------------------- | ---------- |
| Each change       | Every value that arrived                    | 90 days    |
| Summary by minute | Average, minimum and maximum of each minute | 1 year     |
| Summary by hour   | The same for each hour                      | 5 years    |

When the times are over, what is older is deleted by itself. An administrator changes them in [Plant settings](/documentation/operation/plant-settings). If the disk is getting full, the oldest is deleted before its time, and there is a warning.

A value is written when it changes. If a tank stays at 50 all night, there is one value, and the chart draws it until the next one. An engineer can keep less of a variable that is noisy, or nothing of one that does not matter. See [What the history keeps](/documentation/variables/folders-and-variables#what-the-history-keeps).

If you rename or move a variable, its history goes with it.

What a [plant gateway](/documentation/equipment/plant-gateways) kept during a cut of the internet arrives later, and goes to the time when it happened. A gap of this morning may be filled this afternoon.

## What is recorded

**Downloaded history**, with who and when. Looking at a chart is not recorded.

## Related pages

- [Events](/documentation/history/events), to know why something changed.
- [Reconstruct an incident](/documentation/traceability/reconstruct-an-incident).
- [Widgets](/documentation/views/widgets#trend), to have a chart inside a view.
