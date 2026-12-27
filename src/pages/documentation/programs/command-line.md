---

layout: ../../../layouts/Guide.astro
title: Command line
description: The lirays command reads, writes, follows, exports and administers a plant from a terminal or a script.
for: Administrators, engineers and whoever writes scripts
role: Those of your user. The command can do what you can do
time: 10 minutes
---

`lirays` does from a terminal what the web app does. It is useful to repeat something, to put it in a script, to keep the configuration in files, or to work through SSH. The plant does not need it.

## Install it

It works on Linux, macOS and Windows, in any computer that reaches the server. It is open source. The packages of each version are in [its releases](https://github.com/LiRAYS-Automation/lirays-cli/releases), when there are some for your system. With [Rust](https://rustup.rs), this always works:

```bash
cargo install --locked --git https://github.com/LiRAYS-Automation/lirays-cli
```

**Check it.** `lirays --version`

## Log in

```bash
lirays login https://scada.example.com
```

1. If it does not know the certificate of the server, it shows a **fingerprint** and asks whether to trust it. Compare it with the one that the server showed when it was [installed](/documentation/first-steps/installation).
2. It opens the browser. Log in there as always, also with your second factor or with your account of the company.
3. The page says which computer asks. Choose **Allow** only if you have just asked for it.

**Without a browser**, such as through SSH, the command shows an address. Open it in another computer or phone, and write in the terminal the code that it gives you.

**Check it.**

```bash
lirays whoami
```

The session of the command is its own. It ends with `lirays logout`, or after 30 days without use. If you work with several servers, `lirays context list` shows them and `lirays context use <name>` goes to another.

## Values

```bash
lirays values read /water/treated_water /water/flow
```

```bash
lirays values watch /water/treated_water
```

```bash
lirays values write /water/chlorine_target 1.2
```

`watch` goes on until you press Ctrl and C. Yes and no are `true` and `false`.

## History and events

```bash
lirays history /water/treated_water --from 2026-12-01 --every 1h --file december.csv
```

```bash
lirays events /water --category alarm --from 2026-12-01
```

```bash
lirays audit --from 2026-12-01 --file changes.csv
```

```bash
lirays audit verify
```

The last one [checks that nobody changed the audit trail](/documentation/traceability/audit-trail#check-it). Days are those of the plant.

## Alarms

```bash
lirays alarms list /water
```

```bash
lirays alarms acknowledge 9@23480 --comment "On my way"
```

```bash
lirays alarms shelve 12 --for 1h --reason "Cleaning the sensor"
```

The first column of the list is the alarm. The number behind `@` is the time that it became active: if it became active again since then, the acknowledgement is refused, because nobody has seen the new one.

## The configuration in files

What you draw and configure can go to a file of text, and come back. It serves to prepare a plant in the office, to copy it to another server, or to keep each version in Git.

| What                                 | Take it out                       | Put it in                                      |
| ------------------------------------ | --------------------------------- | ---------------------------------------------- |
| Folders, variables and alarms        | `lirays namespace export`         | `lirays namespace apply plant.yaml`            |
| Integrations and conversion profiles | `lirays integrations export`      | `lirays integrations apply plant.yaml`         |
| Views                                | `lirays views export`             | `lirays views apply plant.yaml`                |
| Images and symbols                   | `lirays graphics export <folder>` | `lirays graphics apply <folder>/graphics.yaml` |
| Notifications                        | `lirays notifications export`     | `lirays notifications apply plant.yaml`        |

`apply` creates what is missing and changes what is different. **It never removes.** To see what it would do, without doing it:

```bash
lirays namespace apply plant.yaml --check
```

A file of variables is like this:

```yaml
water:
  treated_water:
    type: float
    unit: "%"
    min: 0
    max: 100
    alarms:
      - high: 85
        priority: high
        message: Treated water too high
```

The easiest way to learn it is to create something in the web app and export it. The secrets are never exported.

To take **everything** from one server to another, with the users and the roles, there is `lirays tenant export`, which writes a file with a password.

## Administration

`lirays users`, `roles`, `service-accounts`, `tokens`, `providers`, `screens`, `gateways`, `backups` and `tenant settings` do the same as [Administration](/documentation/people/users) in the web app. Each one explains itself with `--help`:

```bash
lirays users create --help
```

What removes something asks first. In a script, `--yes` answers.

## In a script

A script does not log in as a person. It uses a [program account](/documentation/programs/program-accounts), in variables of the environment, and keeps nothing in the disk:

| Variable         | What it has                                                                   |
| ---------------- | ----------------------------------------------------------------------------- |
| `LIRAYS_ADDRESS` | The server, such as `https://scada.example.com`                               |
| `LIRAYS_TOKEN`   | The token                                                                     |
| `LIRAYS_KEY`     | The fingerprint of the server, if the computer does not trust its certificate |

For example, a report that a scheduled task writes each day:

```sh
#!/bin/sh
set -eu
. /etc/daily-report.env # LIRAYS_ADDRESS and LIRAYS_TOKEN, exported
lirays history /water/flow /water/treated_water \
  --from "$(date -d yesterday +%F)" --to "$(date +%F)" --every 1h \
  --file "/srv/reports/$(date -d yesterday +%F).csv"
```

With `--output json`, the result is the same JSON as that of the [REST API](/documentation/programs/rest-api). `watch` gives one JSON in each line.

| Code at the end | What it means                                                           |
| --------------- | ----------------------------------------------------------------------- |
| 0               | It is done                                                              |
| 1               | It is not done. The error says why                                      |
| 2               | The command is not well written                                         |
| 3               | A write had no answer: it may be done or not. Look before you repeat it |
| 4               | The audit trail is not whole                                            |

## What is recorded

The same as in the web app. What a script does has the name of its program account.

## Related pages

- [Program accounts](/documentation/programs/program-accounts).
- [Namespace builder](/documentation/variables/namespace-builder), to create many variables in the web app.
- [The code of the command](https://github.com/LiRAYS-Automation/lirays-cli).
