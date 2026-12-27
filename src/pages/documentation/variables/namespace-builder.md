---

layout: ../../../layouts/Guide.astro
title: Namespace Builder
description: Create or change hundreds of folders and variables at once, with their alarms, from a tree or from a YAML file.
for: Engineers
role: "**Variables** in the folder, and **Alarms** if you also define alarms"
time: 10 minutes
---

Plants repeat. If you have 50 equal pumps, you define one and say that there are 50. The Namespace Builder shows what will be created, and nothing changes in the plant until you apply it.

## Create repeated equipment

This example makes five pumps, `pump01` to `pump05`, each with its speed, its state and its mode.

1. Go to **Variables**, choose the folder where they go, and then **Namespace Builder**.
2. Choose **Add folder**. Write `pump` in its name. In **Repeats**, choose **A range of numbers**, with `01` in **From** and `05` in **To**.

   The zero in front matters: with `01` you get `pump01`, and with `1` you get `pump1`.

3. In the menu of the folder, choose **Add variable inside**. Name it `speed`, with the type **Number with decimals**, the unit `rpm`, and from `0` to `3000`. Give it an alarm if you want one.
4. Do the same for `running`, of the type **Yes or no**, and `mode`, a **Text from a list** with `auto` and `manual`.
5. Look at **Result**, on the right. It counts the folders and the variables that are new, and those that change, and lists each one.
6. Choose **Apply all**.

![One definition gives five folders with fifteen variables](../../../guide/images/namespace-builder/tree.png)

**Check it.** The tree on the left has `pump01` to `pump05`, each with its three variables.

It is all or nothing. If one line is wrong, nothing is created, and the page says what to correct. One change can have up to 100,000 folders and variables, in a file of up to 32 MiB.

### What can repeat

| In the name       | Creates                                        |
| ----------------- | ---------------------------------------------- |
| `pump[1:50]`      | `pump1` to `pump50`                            |
| `pump[01:50]`     | `pump01` to `pump50`, all with two digits      |
| `pump[1:50:2]`    | `pump1`, `pump3`, `pump5` and so on            |
| `motor[a,b,c]`    | `motora`, `motorb` and `motorc`                |
| `line[1:3]_north` | `line1_north`, `line2_north` and `line3_north` |

Folders and variables can both repeat, also one inside another: `line[1:3]` with `pump[1:10]` inside gives 30 pumps. One name can have several: `pump_[a,b][1:2]` gives `pump_a1`, `pump_a2`, `pump_b1` and `pump_b2`.

A range goes up. The zeros in front go in the first number: `[01:50]`, and not `[1:050]`. No name can come out twice in the same folder.

## The same as YAML

The tab **YAML** has the same definition as text. Both tabs are two ways to write one thing, and you can change from one to the other at any time.

![The same five pumps, written as YAML](../../../guide/images/namespace-builder/yaml.png)

What has a `type` is a variable. Everything else is a folder.

```yaml
pump[01:05]:
  speed:
    type: float
    unit: rpm
    min: 0
    max: 3000
    alarms:
      - high: 2800
        deadband: 50
        priority: high
        delay_on: 10s
        message: Pump too fast
  running:
    type: bool
  mode:
    type: text
    options: [auto, manual]
```

### How it is written

- **What is inside goes further to the right**, with spaces. Tabs are refused.
- **A name with nothing inside is an empty folder:** `spare:`.
- **Yes or no** is written `true` or `false`, and nothing else.
- **A time** is a whole number with one unit: `ms`, `s`, `m`, `h` or `d`. An hour and a half is `90m`, and not `1h30m`.
- **Quotes** are needed when a text begins with a symbol, as in `unit: "%"`, or has a colon and a space inside.
- **Comments** begin with `#`.
- Each name and each property is written once in its place.
- The anchors, the aliases and the tags of YAML are refused, and a file has only one document. To repeat something, use a name such as `pump[1:50]`.

When something is wrong, the page gives the line and the reason, for up to 20 lines at once.

### Every property of a variable

Only `type` is always needed. A property that is not in this table, or that is not for that type, is refused.

| Property        | Value                                                                               | A new variable without it | In the form                                     |
| --------------- | ----------------------------------------------------------------------------------- | ------------------------- | ----------------------------------------------- |
| `type`          | `float`, `int`, `bool` or `text`                                                    | It is not a variable      | Type                                            |
| `unit`          | Up to 16 characters, such as `°C`                                                   | No unit                   | Unit                                            |
| `description`   | Up to 120 characters, in one line                                                   | No description            | Description                                     |
| `min`, `max`    | For `float` and `int`. A whole number for `int`. `min` cannot be above `max`        | No limit                  | Minimum, Maximum                                |
| `max_chars`     | For `text`. From 1 to 4096                                                          | `256`                     | Longest                                         |
| `options`       | For `text`. A list of 1 to 256 different texts, such as `[auto, manual]`            | Any text is taken         | Allowed texts                                   |
| `history`       | `all`, `off` or, only for `float` and `int`, the smallest change: `{deadband: 0.5}` | `all`                     | History                                         |
| `every_reading` | `true` or `false`                                                                   | `false`                   | Count also the readings equal to the one before |
| `alarms`        | A list of up to 32, each one with a dash                                            | No alarms                 | Alarms                                          |

A text has `max_chars` or `options`, never both.

### Every property of an alarm

Each alarm has one condition, and only one. These are the conditions:

| Condition                             | Value                                                                 | For the types         | In the form                    |
| ------------------------------------- | --------------------------------------------------------------------- | --------------------- | ------------------------------ |
| `high_high`, `high`, `low`, `low_low` | The limit, a number                                                   | `float`, `int`        | Very high, High, Low, Very low |
| `equals`                              | The value that raises it: `true` or `false`, a whole number or a text | `bool`, `int`, `text` | Equals                         |
| `bad_quality`                         | `true`                                                                | All                   | Not reliable                   |

And these are the rest:

| Property                | Value                                             | A new alarm without it           | In the form                  |
| ----------------------- | ------------------------------------------------- | -------------------------------- | ---------------------------- |
| `priority`              | `low`, `medium`, `high` or `critical`             | It is refused                    | Priority                     |
| `deadband`              | A number from 0, only with one of the four limits | `0`                              | Return margin                |
| `delay_on`, `delay_off` | A time, such as `10s` or `5m`                     | `0s`                             | Delay to start, Delay to end |
| `message`               | Up to 200 characters, in one line                 | It is written from the condition | Message                      |
| `response`              | Up to 500 characters, in one line                 | No instructions                  | Instructions                 |

[Defining alarms](/documentation/alarms/defining-alarms) explains what each one does.

### An example with everything

This file is valid as it is, and has every property at least once:

```yaml
# Two dosing units, dosing1 and dosing2.
dosing[1:2]:
  flow:
    type: float
    unit: L/h
    description: Flow of chlorine to the outlet
    min: 0
    max: 120
    history: { deadband: 0.5 }
    alarms:
      - high_high: 110
        deadband: 2
        priority: critical
        delay_on: 5s
        delay_off: 30s
        message: Far too much chlorine
        response: Stop the pump and close the valve at the outlet.
      - high: 100
        deadband: 2
        priority: high
      - low: 10
        priority: medium
        delay_on: 1m
      - low_low: 2
        priority: high
      - bad_quality: true
        priority: low
        delay_on: 5m
  starts:
    type: int
    description: Starts of the pump since it was installed
    min: 0
  fault:
    type: bool
    alarms:
      - equals: true
        priority: high
        message: The pump is in fault
  mode:
    type: text
    options: [auto, manual, "off"]
    alarms:
      - equals: manual
        priority: low
        delay_on: 1h
        message: One hour in manual
  lot:
    type: text
    description: Code of the drum, from the reader
    max_chars: 40
    every_reading: true
  internal_counter:
    type: int
    history: off
  spare:
```

## Change what already exists

1. Choose the folder, open **Namespace Builder** and choose **Export this folder**. You get a file with everything that the folder has.
2. Change the file in any text editor.
3. Choose **Open a file**, look at **Variables that change** in **Result**, and choose **Apply all**.

The rules when something is already there:

- **Nothing is ever removed.** A variable that is not in the file stays as it is. To remove one, do it in the tree.
- **What the file does not say stays the same.** To change only the unit, write the `type` and the `unit`. The type is needed also here, because without it the name is taken for a folder:

  ```yaml
  pressure:
    type: float
    unit: bar
  ```

- **Some properties are taken away when they have no value.** `unit:` with nothing after it leaves the variable without a unit. It works with `unit`, `description`, `min` and `max`, and with `message` and `response` in an alarm. The others always need a value: to go back to the usual one, write it, such as `history: all`.
- **An alarm with a limit is known by which limit it is.** Writing `high: 90` where there was `high: 80` changes the same alarm, and its priority and its message stay.
- **An alarm with `equals` is known by its value.** Another value makes another alarm, and the first one stays.
- **Alarms are not removed either.** One that is not in the file stays, also if the file has `alarms:` with nothing. To remove one, [edit the variable](/documentation/alarms/defining-alarms#change-or-remove-an-alarm).
- **The type cannot change.** A file that tries it is refused.

Applying the same file twice changes nothing the second time, so it is safe to repeat.

## From a script

The command does the same, which is useful to keep the definition of the plant in a repository of your own:

```sh
lirays namespace export /water --file water.yaml
lirays namespace apply water.yaml --folder /water --check
lirays namespace apply water.yaml --folder /water
```

`--check` says what it would create and change, without doing it. See [Command line](/documentation/programs/command-line).

## What is recorded

Each folder and each variable that is created or changed has its own event, with who did it and what it was before. An export leaves **Downloaded the definition of the variables**. See [Traceability](/documentation/traceability/traceability).

## Related pages

- [Folders and variables](/documentation/variables/folders-and-variables), which explains each field.
- [Integrations](/documentation/equipment/integrations#many-points-from-a-spreadsheet), to connect many variables from a spreadsheet.
- [View editor](/documentation/views/view-editor#copy-for-other-equipment), to repeat a drawing too.
