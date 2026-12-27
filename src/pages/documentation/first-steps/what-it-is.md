---

layout: ../../../layouts/Guide.astro
title: What it is
description: What LiRAYS Scada does, its parts, everything that it has today, and the words that this documentation uses.
for: Everybody
role: None in particular
time: 10 minutes
---

LiRAYS Scada shows a plant in the browser, live, and lets people operate it. It reads the equipment, keeps the history, warns when something is wrong, and records who did what.

It is installed in **a computer of yours**, with Linux. The data stays there, and it works without the internet. The operators install nothing: they open a page.

![The parts: the equipment, the server, the plant gateways, and those who use it](../../../guide/images/what-it-is/parts.svg)

## The parts

- **The server** is the center. It reads the equipment, keeps everything and serves the pages. One is enough for a plant.
- **The web app** is what people use, in a computer, a tablet or a phone.
- **A plant gateway** is a small computer in a plant that is far from the server, or in a network that the server does not reach. It is optional. See [Plant gateways](/documentation/equipment/plant-gateways).
- **Your programs** can read, write and give values, with [the SDKs, the command line or the REST API](/documentation/programs/program-accounts).

## Everything that it has

**The plant**

- [Variables](/documentation/variables/folders-and-variables) in a tree of folders, one by one or [thousands at once](/documentation/variables/namespace-builder).
- A [quality](/documentation/variables/values-and-their-state) in each value: it always says whether it can be trusted.

**The equipment**

- [Integrations](/documentation/equipment/integrations) for what each piece of equipment speaks, with the [plugins that exist now](/documentation/equipment/available-plugins). New ones come in the next versions.
- [Conversion profiles](/documentation/equipment/conversion-profiles), which turn a raw reading into a useful one.
- [External drivers](/documentation/equipment/external-driver), to connect today, with a program of your own, what has no plugin yet.
- [Plant gateways](/documentation/equipment/plant-gateways), which keep the values while the connection is down.

**Operation**

- [Views](/documentation/views/working-with-views) with live values and controls, drawn in [an editor](/documentation/views/view-editor) in the browser, and [your own images and symbols](/documentation/views/images-and-symbols).
- [Alarms](/documentation/alarms/defining-alarms) with priorities, delays and instructions, which are acknowledged, shelved and taken out of service.
- [Notifications](/documentation/alarms/notifications) by email and webhook, by groups and by steps: if nobody answers, it tells the next one.
- [Control room screens](/documentation/people/control-room-screens), always on, that each operator takes with a PIN.

**What happened**

- [History](/documentation/history/trends) in charts, and as files of CSV and Parquet.
- [Events](/documentation/history/events): each alarm, each write and each change.
- An [audit trail](/documentation/traceability/audit-trail) that shows if somebody altered it.

**People**

- [Users](/documentation/people/users) and [roles](/documentation/people/roles) by folder.
- [Second factor](/documentation/people/second-factor), and login with [Google](/documentation/people/log-in-with-google), [Microsoft](/documentation/people/log-in-with-microsoft) or [any other of OpenID Connect](/documentation/people/other-login-providers).

**The server**

- [Backups](/documentation/operation/backups) each night, encrypted.
- [Updates](/documentation/operation/updates) with a button, which go back by themselves if they fail.
- [It watches itself](/documentation/operation/health), and can be watched with [Prometheus and Grafana](/documentation/operation/prometheus-and-grafana).
- The web app is in English and in Spanish.

## What it is not

- **It is not a safety system.** What protects people or the machine must be in the machine itself, and must work without LiRAYS Scada.
- **It does not replace the controller.** The fast control stays in it. LiRAYS Scada supervises, gives orders and records.
- **It is not certified** in any standard. [Standards and regulated industries](/documentation/traceability/standards-and-regulated-industries) says what it helps with and what is missing.

## The words

| Word          | What it means here                                               |
| ------------- | ---------------------------------------------------------------- |
| Variable      | A value of the plant with a name, such as `/water/treated_water` |
| Folder        | A place in the tree. Permissions and gateways go by folders      |
| Quality       | Whether a value is good, uncertain or bad                        |
| Integration   | One connection with an equipment or a system, configured         |
| Plugin        | The kind of integration: what it knows how to speak              |
| Point         | Each row of an integration: which reading goes to which variable |
| View          | A drawing of the plant from which it is operated                 |
| Widget        | Each thing that is placed in a view, such as a tank or a button  |
| Alarm         | A condition of a variable that needs the attention of somebody   |
| Acknowledge   | Say that an alarm has been seen, and who takes care of it        |
| Shelve        | Hide an alarm for a while, with a reason                         |
| Event         | Something that happened: an alarm, a write, a change, a login    |
| Audit trail   | The events of who did what                                       |
| Role          | What a person or a program can do, and where                     |
| Plant gateway | The computer that connects a plant that is far away              |
| Token         | The secret with which a program logs in                          |

## Where to begin

1. [What it needs](/documentation/first-steps/requirements).
2. [Install it](/documentation/first-steps/installation), or [in a container](/documentation/first-steps/container).
3. [Build a first plant](/documentation/first-steps/first-plant), in 15 minutes and without equipment.

## Related pages

- [Tested sizes](/documentation/operation/tested-sizes).
- [Traceability](/documentation/traceability/traceability).
- [Security](/documentation/traceability/security).
