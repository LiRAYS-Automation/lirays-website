---

layout: ../../../layouts/Guide.astro
title: Images and symbols
description: Use your own photos, plans and logos in the views, and turn the drawing of a machine into a symbol that moves with its values.
for: Engineers
role: "**Create and change views**"
time: 15 minutes
---

- An **image** does not change: a photo, a plan of the site, a logo.
- A **symbol** is a drawing in SVG whose parts do something with the values: they fill up, turn, change color, or write a number. You say it once, and it works in every view.

## Upload an image

1. Go to **Views**, **All the views**, tab **Images and symbols**, and choose **Upload files**.
2. Choose one or several files. They can be SVG, PNG, JPEG or WebP, up to 5 MB each.
3. Read what it says of each one, and choose **Upload**.
4. In the editor of the view, drag the widget **Image** and choose yours.

All the files together can have up to 200 MB.

## Make a symbol

### 1. Name the parts in your drawing program

Draw the machine in any program that saves SVG, such as Inkscape, Illustrator or Figma. Then **give a name to each part that has to change**. A part can be one shape or a group.

| Program     | Where the name goes                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------- |
| Inkscape    | Select the part, menu **Object**, **Object Properties**, field **ID** or **Label**, and choose **Set**                |
| Illustrator | The name of the layer or of the object in the **Layers** panel. When you save, choose object IDs from the layer names |
| Figma       | The name of the layer. When you export as SVG, include the `id` attribute                                             |

Use names that say what it is: `level`, `blades`, `motor`, `reading`. In the file they look like this:

```xml
<rect id="level" x="42" y="82" width="156" height="166"/>
<g id="blades"> … </g>
<text id="reading">0</text>
```

A symbol can have up to 1 MB.

### 2. Upload it

It is uploaded as an image. If it has parts with names, it says **Symbol with 4 named parts.** If it says that none of its parts has a name, go back to the step before.

For safety, the server keeps only the drawing. If the file has programs, links or things from outside, they are taken out, and it tells you how many.

### 3. Say what each part does

1. In **Images and symbols**, choose the symbol. Its editor opens.
2. Choose a part, in the drawing or in the list.
3. Choose what it does, from the table below.
4. In **Datum**, choose which value it uses, or make **A new datum**. A datum is a value that each view will give to the symbol, such as `Level` or `Running`.
5. Move the controls in **Test**, at the bottom, and look at the drawing. They are made up values, and nothing is written in the plant.
6. Choose **Save**.

<video src="/documentation/symbol-parts.mp4" poster="/documentation/symbol-parts.jpg" width="1600" height="900" aria-label="The part level of a mixer is told to fill from 0 to 100, and it is tried with the control below" controls muted playsinline preload="none"></video>

| What it can do       | Good for                          | What it asks                                                                |
| -------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| Color change         | A motor that is full when it runs | A color for each value or range, and the default one                        |
| Fill level           | The content of a tank or a hopper | At which value it is empty and full, and in which direction it fills        |
| Rotation to an angle | The needle of a gauge, a gate     | The value and the angle at each end, and the center if it is not its middle |
| Continuous rotation  | Blades, a wheel, a screw          | When it turns, and to which side                                            |
| Movement             | A lift, a cart, a door            | The value at each end, and how far it goes to the right and down            |
| Visibility           | A flame, a warning                | When it is seen                                                             |
| Value write          | A number on the drawing           | The decimals and the unit. The part must be a text                          |

One part can do several things, with **Add another thing**.

![The editor of a mixer with four parts and two data](../../../guide/images/images-and-symbols/editor.png)

### 4. Put it in a view

In the editor of the view, drag the widget **Symbol**, choose yours, and choose a variable for each datum. A plant with ten mixers has ten widgets and one symbol.

## Colors

**Those of the theme** turns the drawing into the grays of the views, which suit the light and the dark theme, and leave the color for the alarms. **Those of the drawing** keeps the ones that you chose, for a logo or for a color that means something.

The colors of the alarms cannot be used in a symbol. When a variable of the symbol has an alarm, the widget shows it by itself.

## Change the file later

Choose **Change the file**, and the new drawing. Parts with the same name go on doing what they did. If a part is missing in the new one, the page tells you which, before it changes anything.

Whoever has a view open sees the change when they open it again.

## Remove

It is in the menu of each one. The page says which views use it. They stay as they are, and where it was they say **This symbol is not there any more**.

## What is recorded

**Created**, **Changed** and **Removed** the image or the symbol, with who and when.

## Related pages

- [Widgets](/documentation/views/widgets).
- [View editor](/documentation/views/view-editor).
- [Command line](/documentation/programs/command-line), with `lirays graphics export` and `apply`, to take the drawings to another plant.
