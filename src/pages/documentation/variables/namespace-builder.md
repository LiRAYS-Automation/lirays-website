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

It is all or nothing. If one line is wrong, nothing is created, and the page says what to correct. One change can have up to 100,000 folders and variables.

### What can repeat

| In the name       | Creates                                        |
| ----------------- | ---------------------------------------------- |
| `pump[1:50]`      | `pump1` to `pump50`                            |
| `pump[01:50]`     | `pump01` to `pump50`, all with two digits      |
| `pump[1:50:2]`    | `pump1`, `pump3`, `pump5` and so on            |
| `motor[a,b,c]`    | `motora`, `motorb` and `motorc`                |
| `line[1:3]_north` | `line1_north`, `line2_north` and `line3_north` |

Folders and variables can both repeat, also one inside another: `line[1:3]` with `pump[1:10]` inside gives 30 pumps.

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

### Every property of a variable

| Property        | Value                                           | In the form                                     |
| --------------- | ----------------------------------------------- | ----------------------------------------------- |
| `type`          | `float`, `int`, `bool` or `text`. Always needed | Type                                            |
| `unit`          | Text, such as `°C`                              | Unit                                            |
| `description`   | Text                                            | Description                                     |
| `min`, `max`    | Numbers, for `float` and `int`                  | Minimum, Maximum                                |
| `max_chars`     | From 1 to 4096, for `text`                      | Longest                                         |
| `options`       | A list, such as `[auto, manual]`, for `text`    | Allowed texts                                   |
| `history`       | `all`, `off` or `{deadband: 0.5}`               | History                                         |
| `every_reading` | `true` or `false`                               | Count also the readings equal to the one before |
| `alarms`        | A list, each one with a dash                    | Alarms                                          |

### Every property of an alarm

Each alarm has one condition, and only one.

| Property                              | Value                                                       | In the form                    |
| ------------------------------------- | ----------------------------------------------------------- | ------------------------------ |
| `high_high`, `high`, `low`, `low_low` | The limit                                                   | Very high, High, Low, Very low |
| `equals`                              | The value that raises it, such as `true`                    | Equals                         |
| `bad_quality`                         | `true`                                                      | Not reliable                   |
| `priority`                            | `low`, `medium`, `high` or `critical`. A new alarm needs it | Priority                       |
| `deadband`                            | A number, with a limit                                      | Return margin                  |
| `delay_on`, `delay_off`               | A time, such as `10s` or `5m`                               | Delay to start, Delay to end   |
| `message`                             | Text                                                        | Message                        |
| `response`                            | Text                                                        | Instructions                   |

[Defining alarms](/documentation/alarms/defining-alarms) explains what each one does.

## Change what already exists

1. Choose the folder, open **Namespace Builder** and choose **Export this folder**. You get a file with everything that the folder has.
2. Change the file in any text editor.
3. Choose **Open a file**, look at **Variables that change** in **Result**, and choose **Apply all**.

The rules when something is already there:

- **Nothing is ever removed.** A variable that is not in the file stays as it is. To remove one, do it in the tree.
- **What the file does not say stays the same.** A file with only `unit: bar` changes the unit and nothing else.
- **A property without a value is taken away.** `unit:` with nothing after it leaves the variable without a unit.
- **An alarm is known by its condition.** Writing `high: 90` where there was `high: 80` changes the limit of the same alarm. It does not make another one.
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
