---

layout: ../../../layouts/Guide.astro
title: Widgets
description: The fifteen widgets and the two connectors, with what each one shows, the variables that it takes and its settings.
for: Engineers
role: "**Create and change views**"
time: 10 minutes, or use it as a reference
---

Every widget is used in the same way: drag it to the drawing, choose its variable, and fill in its settings. The [View editor](/documentation/views/view-editor) explains how.

Some things are the same in all of them:

- **An alarm of its variable** frames the widget, with the priority written on it.
- **A value that is not reliable** turns gray and says why.
- **Touching it** opens a card with its alarms, its trend and its events.
- **Name** is what is written on it. **Decimals** is how many are shown, and it does not change the value.

## Values

### Value

![Value](../../../guide/images/widgets/value.png)

A number or a text, with its unit. It takes any variable.

| Setting             | What it does                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------- |
| Size                | Small, Normal or Large                                                                        |
| Its last hour below | Draws a small line of its last hour. Only for numbers. Make the widget taller to give it room |

### Bar

![Bar](../../../guide/images/widgets/bar.png)

A number inside its range, with the limits of its alarms. Use it when it matters how far the value is from a limit.

| Setting              | What it does                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------- |
| Setpoint             | Another variable, which is marked on the bar: where the value should be                      |
| From, To             | The ends of the bar. Without them, the minimum and the maximum of the variable, or 0 and 100 |
| Limits of its alarms | Shows them. It is on at first                                                                |

### Indicator

![Indicator](../../../guide/images/widgets/indicator.png)

A circle that is full or hollow, with a word. It is for states: running or stopped, open or closed.

| Setting                                      | What it does                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Full when it is                              | The value that fills it. At first, **Yes**. For a contact that works the other way round, choose **No** |
| Word when it is full, Word when it is hollow | Such as `Running` and `Stopped`. Without them, it shows the value                                       |

### Trend

![Trend](../../../guide/images/widgets/trend.png)

A live chart of up to six variables.

| Setting              | What it does                                       |
| -------------------- | -------------------------------------------------- |
| Title                | What is written above                              |
| Time                 | Last 15 minutes, hour, 8 hours, 24 hours or 7 days |
| Limits of the alarms | Draws them as dashed lines                         |

For more time, or to download the data, the operators have [Trends](/documentation/history/trends).

## Equipment

### Tank

![Two shapes of the tank](../../../guide/images/widgets/tank.png)

It fills with its level, and marks the limits of its alarms.

| Setting              | What it does                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| Shape                | Straight, With a cone below, With round ends, or Lying down                                       |
| Empty at, Full at    | The values of an empty and of a full tank. Without them, the limits of the variable, or 0 and 100 |
| Limits of its alarms | Shows them                                                                                        |

### Pump or motor

![A pump with its speed, and a fan](../../../guide/images/widgets/pump.png)

Full and turning when it runs, and hollow when it does not.

| Setting             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| Running             | The variable that says if it runs                      |
| Value below it      | Another variable, such as its speed or its temperature |
| Drawing             | Pump, Fan or Motor                                     |
| Towards             | Right, Left, Up or Down                                |
| Running when it is  | The value that means that it runs                      |
| It turns            | **As fast as its value says**, or **Always the same**  |
| It turns fastest at | The value at which it turns the fastest                |

If the value below is a temperature, choose **Always the same**, or a hot pump will seem faster.

### Valve

![A valve with a motor, and one by hand](../../../guide/images/widgets/valve.png)

| Setting         | What it does                                                                |
| --------------- | --------------------------------------------------------------------------- |
| Open            | The variable that says if it is open                                        |
| How open it is  | For a valve that opens in part. It is enough by itself: with 0 it is closed |
| It is moved     | By hand, By a motor or By air. It changes what is drawn on top              |
| Pipe            | Horizontal or Vertical                                                      |
| Open when it is | The value that means that it is open                                        |

## Controls

They write in the plant. Whoever does not have the permission **Write** in the folder of the variable sees them, but cannot use them.

### Button

![Button](../../../guide/images/widgets/button.png)

It writes always the same value.

| Setting                 | What it does                                                    |
| ----------------------- | --------------------------------------------------------------- |
| Variable that it writes |                                                                 |
| What it says            | Say what it does, such as `Stop pump 1`, and not only `Stop`    |
| Value that it writes    | Such as **No**                                                  |
| Ask before writing      | It is on at first. Leave it for everything that moves a machine |

### Switch

![Switch](../../../guide/images/widgets/switch.png)

It shows every option, and the current one is black. It is for variables of the type **Yes or no** and **Text from a list**.

| Setting                   | What it does                     |
| ------------------------- | -------------------------------- |
| Word for No, Word for Yes | Such as `Manual` and `Automatic` |
| Ask before writing        | It is on at first                |

### Field

![Field](../../../guide/images/widgets/field.png)

It writes the number or the text that the operator types. A number outside the limits of the variable is refused, so **give limits to every variable that is written by hand**.

| Setting            | What it does                                                                   |
| ------------------ | ------------------------------------------------------------------------------ |
| Ask before writing | It is off at first, because the operator has to type and then choose **Write** |

## Drawing

### Text

![Text](../../../guide/images/widgets/text.png)

A title or a note. It has a **Size** (Small, Normal, Large or Title), **Align** and **Bold**.

### Frame

![Frame](../../../guide/images/widgets/frame.png)

A box with a title, to group what goes together. Choose **Lower** to leave it behind the rest.

### Link

![A link that says that the other view has an alarm](../../../guide/images/widgets/link.png)

It opens another view. If there are active alarms in the variables of that view, it says how many and their priority, so the view of the whole plant shows where to look.

| Setting      | What it does                     |
| ------------ | -------------------------------- |
| Target view  | Which one it opens               |
| What it says | Without it, the name of the view |

### Image

![A plan of the site](../../../guide/images/widgets/image.png)

A photo, a plan or a logo. See [Images and symbols](/documentation/views/images-and-symbols).

### Symbol

![A mixer drawn by the customer, which fills and turns](../../../guide/images/widgets/symbol.png)

A drawing of yours whose parts change with the values. In the view you only choose its variables. See [Images and symbols](/documentation/views/images-and-symbols).

## Connectors

### Pipe

![Pipes between a pump, a valve and a tank](../../../guide/images/widgets/pipe.png)

It joins two widgets and follows them when they move.

| Setting         | What it does                                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| Something flows | A variable that says if something goes through it, such as the state of the pump. Without it, it is always full |
| Full when it is | The value that means that it flows                                                                              |
| What flows      | A liquid, or a gas, steam or air                                                                                |
| Width           | Thin, Medium or Wide                                                                                            |

### Line

A thin line, for a signal or a cable. It can be **Dashed**.

## Is something missing?

These are the widgets that exist now, and new ones come in the next versions. For a machine that has no widget, draw it as a [symbol](/documentation/views/images-and-symbols). For a page made by you from beginning to end, see [TypeScript](/documentation/programs/typescript).

## Related pages

- [View editor](/documentation/views/view-editor).
- [Images and symbols](/documentation/views/images-and-symbols).
