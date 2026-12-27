---

layout: ../../../layouts/Guide.astro
title: Reconstruct an incident
description: From "what happened last night?" to a report with facts, step by step, with a real example.
for: Whoever answers for the plant, quality and maintenance
role: "**View the audit events**, which the roles Administrator and Auditor have, and **View** in the folders of the incident"
time: 10 minutes
---

**The question.** At one in the morning, the tank of treated water was filled above its limit of 85 %. The alarm did not sound, and nobody got a message. In the morning, somebody asks why.

These are the steps that answered it, in a plant of example. They took five minutes.

<video src="/documentation/incident.mp4" poster="/documentation/incident.jpg" width="1600" height="900" aria-label="From the trend of the tank to the event that shows who changed the limit of the alarm" controls muted playsinline preload="none"></video>

## 1. When was it?

Begin with the values, which have no opinion.

1. Go to **[Trends](/documentation/history/trends)** and add the variable, here `/water/treated_water`.
2. Choose the hours of the incident.
3. Add what is related, here the valve of the outlet, `/water/valve_2/open`.

![The level goes above 85, and the outlet valve closes at 01:01](../../../guide/images/reconstruct-an-incident/trend.png)

It shows three facts. The outlet valve closed at **01:01**. The level went above 85 % at **01:03**. And below the chart, the marks say when there was an alarm: there is one each time that the tank was filled, **except the last**.

**Look at whether the values can be trusted.** A part of the chart that is marked, or a gap, means that there was no good reading then. See [Values and their state](/documentation/variables/values-and-their-state).

## 2. What happened with that variable?

1. Go to **[Events](/documentation/history/events)**.
2. In **Folder or variable**, write `/water/treated_water`. In **Period**, choose the same hours.
3. Read from the bottom to the top, which is the order in which it happened.

![The events of the tank: the alarm of 00:43, and then a change of the variable](../../../guide/images/reconstruct-an-incident/events.png)

At 00:43 the alarm started, and Ben acknowledged it. At 01:03 there is **no alarm**. But in between, at **00:50**, there is **Changed the variable**, by Carla.

## 3. What did it change?

Choose the event. It has what there was **before** and **after**.

![The detail of the change: the limit went from 85 to 95](../../../guide/images/reconstruct-an-incident/change.png)

It says who, from where, and what: the limit of the alarm went **from 85 to 95**. The level reached 88 %, so there was nothing to warn about any more.

## 4. Who closed the valve?

Do the same with `/water/valve_2`. The write has its author, its time, from where it was made, and whether the equipment took it.

![The write that closed the valve](../../../guide/images/reconstruct-an-incident/valve.png)

## 5. Who was told?

Look for the notifications in the events of the alarm. Each message has to whom it was sent, by which means, and whether it left. In this case there is none after 00:50, because there was no alarm.

If there was an alarm, look also at whether it was [shelved or out of service](/documentation/alarms/attending-alarms), who did it, and with which reason.

## 6. Write what happened

With the times and the names, without opinions:

| Time  | Fact                                                                | Where it is seen |
| ----- | ------------------------------------------------------------------- | ---------------- |
| 00:43 | The tank goes above 85 %, and the alarm starts. Ben acknowledges it | Events           |
| 00:50 | Carla changes the limit of the alarm from 85 to 95                  | Events, detail   |
| 01:01 | Ben closes the outlet valve                                         | Events, writes   |
| 01:03 | The tank goes above 85 % again. There is no alarm                   | Trends           |

**The events say what was done, and not why.** For that, talk to the people. Perhaps Carla was trying the alarm and did not put it back.

## 7. Keep the evidence

What is older than the time that you keep is deleted. Take it out on the same day:

1. In **Trends**, choose [**Download**](/documentation/history/trends) and keep the values of those hours.
2. In **Events**, choose [**Download**](/documentation/history/events#download) with the same filters.
3. Check that nobody touched the audit trail, and keep the last fingerprint with the report. See [Check it](/documentation/traceability/audit-trail#check-it).

With the [command line](/documentation/programs/command-line), in one go:

```bash
lirays history /water/treated_water /water/valve_2/open --from "2026-12-27T00:30" --to "2026-12-27T01:15" --file values.csv
```

```bash
lirays events /water --from "2026-12-27T00:30" --to "2026-12-27T01:15" --file events.csv
```

```bash
lirays audit verify
```

## 8. That it does not happen again

- **Few people should change alarms.** In [Roles](/documentation/people/roles), **Alarms** is a permission apart from **Write** and **Acknowledge**.
- **Take an alarm out of service in place of changing its limit**, when it bothers during a work. It stays in a list that everybody sees, with a reason. See [Take an alarm out of service](/documentation/alarms/attending-alarms#take-an-alarm-out-of-service).
- **Look at the changes of the alarms once a week**, in Events, with **Changes**.

## Related pages

- [Traceability](/documentation/traceability/traceability).
- [Audit trail](/documentation/traceability/audit-trail).
- [Trends](/documentation/history/trends) and [Events](/documentation/history/events).
