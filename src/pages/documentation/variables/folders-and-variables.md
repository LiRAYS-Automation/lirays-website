---

layout: ../../../layouts/Guide.astro
title: Folders and variables
description: How the data of the plant is arranged, how to create, change, move and remove it, and how to write a value by hand.
for: Engineers
role: "**Variables** in the folder, which the roles Engineer and Administrator have"
time: 10 minutes
---

A **variable** is one datum of the plant: the level of a tank, whether a pump runs, the target of a dosing system. It has a value now, a history, and maybe alarms.

Variables live in **folders**, as files do. Where a variable is, with its name, is its **path**: `/water/pump_1/running` is the variable `running`, in the folder `pump_1`, in the folder `water`. Views, alarms, integrations and programs all use these paths.

![The folder water, with the detail of one of its variables](../../../guide/images/folders-and-variables/list.png)

## Plan the tree first

Two or three levels are enough for most plants: the area, the equipment, and its signals.

```text
/water
  /filter
    pressure
  /pump_1
    running
    temperature
  /pump_2
    running
    temperature
```

- **Give the same names to equal equipment.** If every pump has `running` and `temperature`, a drawing made for one can be [copied for the others](/documentation/views/view-editor#copy-for-other-equipment).
- **Think of who may do what.** Permissions are given by folder. If the operators of the wells must not touch the water treatment, each one needs its own folder. See [Roles](/documentation/people/roles).
- **Think of the plant gateways.** Each one writes in a folder of its own, and two cannot share it. See [Plant gateways](/documentation/equipment/plant-gateways).

Nothing breaks if you change your mind. A folder or a variable that is renamed or moved keeps its history, its alarms, its permissions and its place in the views.

## Create a folder

1. Go to **Variables** and choose in the tree the folder where the new one goes. For one at the top, choose none.
2. Choose **New folder**, write its **Name** and choose **Create folder**.

A name can have up to 64 characters, with spaces and accents. It cannot have `/`, `[`, `]` or `*`, and only the server can begin one with `$`. There can be up to 32 folders one inside another.

## Create a variable

Often you do not need to. When you add a point to an [integration](/documentation/equipment/integrations) with a path that does not exist, the variable is created with it. Create it by hand when nobody else will, such as a target that the operators write.

1. Choose its folder, and then **New variable**.
2. Fill in the form:

   | Field            | What it is                                                                |
   | ---------------- | ------------------------------------------------------------------------- |
   | Name             | The last part of its path, such as `pressure`                             |
   | Description      | What it is, for whoever does not know the plant. Up to 120 characters     |
   | Type             | See the table below. **It cannot be changed later**                       |
   | Unit             | What is written after the value, such as `bar` or `m³/h`                  |
   | Minimum, Maximum | The limits of a number. Nobody can write a value outside them             |
   | History          | What is kept of it. See [What the history keeps](#what-the-history-keeps) |

3. Choose **Create variable**.

**Check it.** Its detail opens on the right, with **No value yet**.

### The types

| Type                 | For                                  | Notes                                                                           |
| -------------------- | ------------------------------------ | ------------------------------------------------------------------------------- |
| Number with decimals | Levels, pressures, temperatures      | The usual one for a measure                                                     |
| Integer              | Counters, codes, set speeds          | Without decimals                                                                |
| Yes or no            | Running, open, in fault              | Each view can show other words, such as Open and Closed                         |
| Text                 | A lot number, the code of a reader   | Up to 256 characters. **Longest** changes it, up to 4,096                       |
| Text from a list     | Auto or manual, the name of a recipe | Only the texts of the list are taken, each on its own line in **Allowed texts** |

To give another type to a variable, create a new one. The old one keeps its history while it exists, and also after you remove it.

### What the history keeps

By default every change is kept, with nothing to set up.

| History       | What is kept                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Every change  | All of it. It is what most variables should have                                                                                                                         |
| Large changes | Only values that are farther than **Smallest change** from the last one kept. With 5, after 100 the next one kept is above 105 or below 95. It suits a signal with noise |
| Not kept      | Nothing from now on. What was kept before stays                                                                                                                          |

This only affects the history. The live value, the alarms and the integrations always see every change.

**Count also the readings equal to the one before** is for when each reading is something that happened. A bar code reader that reads the same code twice saw two boxes. For anything else, leave it off.

## Write a value

Writing needs the permission **Write** in the folder.

1. Choose the variable. Its detail opens on the right.
2. Write in **New value**, and choose **Write**.

**Check it.** Below it says **Written at**, with the time. If an integration takes the variable to a device, the value goes on to it. When the device refuses it, the variable says **The device did not take it**.

> **Writing in a variable that an integration reads.** If its values come from a device that can only be read, what you write lasts until the next reading.

Operators do not write from here. They use the buttons and fields of a [view](/documentation/views/working-with-views).

## Find a variable

- **By its name, in the whole plant:** write in **Find variables**, above the tree. Several words find what has all of them, in the name or in the folders: `pump temp` finds `/water/pump_1/temperature`.
- **Those of a folder that have problems:** in the column **State**, choose **With problems**. It shows those whose value cannot be trusted. [Values and their state](/documentation/variables/values-and-their-state) explains each reason.

The address in the browser has the folder, the filter and the variable, so you can send it to somebody else.

## Change, move and remove

Choose the variable and then **Edit**, **Move** or **Remove**. For a folder, open its menu, to the right of **Namespace Builder**: it has **Rename**, **Move to another folder**, **Export as YAML** and **Remove the folder**.

| If you                        | This happens                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Rename or move it             | The history, the alarms, the views, the integrations and the permissions follow it                                            |
| Change its unit or its limits | It applies from now on. No past value changes, and nothing is converted                                                       |
| Remove it                     | It stops getting values and its alarms go with it. This cannot be undone. Its history stays in the server until it is too old |

Before you remove something, the page says **which views use it**. A view that loses a variable goes on working, and says that it does not exist where its value was.

A folder with a plant gateway cannot be removed until the gateway is.

## The folder $system

The server writes there how it is: its disk, its certificate, its backups, each integration and each gateway. They are variables like any other, so they have history and alarms, and can go in a view. Nobody can write them. [Health](/documentation/operation/health) explains each one.

## What is recorded

| Action                                                  | Event                                                                                                 |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Create, change, rename, move or remove                  | **Created**, **Changed** or **Removed**, with who, when, from where, and what it was before and after |
| Write a value                                           | **Wrote a value**, with the value before and after                                                    |
| A write that is refused, such as one outside the limits | **Write refused**, with the reason                                                                    |
| Export a folder as YAML                                 | **Downloaded the definition of the variables**                                                        |

**See its events**, in the detail of a variable, opens [Events](/documentation/history/events) with only those about it.

## Related pages

- [Namespace Builder](/documentation/variables/namespace-builder), to create hundreds at once.
- [Defining alarms](/documentation/alarms/defining-alarms), which are created in the same form.
- [Integrations](/documentation/equipment/integrations), which give values to the variables.
- [Command line](/documentation/programs/command-line), to do the same from a terminal.
