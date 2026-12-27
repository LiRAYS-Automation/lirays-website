---

layout: ../../../layouts/Guide.astro
title: View editor
description: Draw a view, connect it to the variables, repeat it for other equipment, and choose which one each role sees first.
for: Engineers
role: "**Create and change views**, which the roles Engineer and Administrator have"
time: 15 minutes
---

The editor is in the browser. What you draw shows the live values from the first moment, so you see the result while you work. It needs a computer: views are not edited on a phone.

## Create a view

1. Go to **Views**, **All the views**, and choose **New view**.
2. Write its **Name** and choose its **Size**: **Wide screen**, **Tall screen**, **Square**, **Phone**, or **Another one** with the measures that you want. The view grows and shrinks to fit each screen, so what matters most is its shape.
3. In **Initial content**, choose **Empty**, or a copy of a view that you already have.
4. Choose **Create and edit**.

![The editor: the widgets on the left, the drawing in the middle, and what is chosen on the right](../../../guide/images/view-editor/editor.png)

## Draw

1. **Drag a widget** from the left to its place. [Widgets](/documentation/views/widgets) explains each one.
2. **Choose its variable** on the right. Type part of its name and pick it from the list. Only the variables that it can show are offered: a tank takes numbers, and a pump takes yes or no.
3. **Fill in its settings**, such as its name and its decimals.
4. **Connect** two pieces of equipment: choose **Pipe**, and drag from one to the other.
5. Choose **Save**.

<video src="/documentation/draw-a-view.mp4" poster="/documentation/draw-a-view.jpg" width="1600" height="900" aria-label="A tank and a pump are dragged to the drawing, joined to their variables and connected with a pipe" controls muted playsinline preload="none"></video>

**Check it.** It says **Everything is saved**. Choose **Close** to see the view as the operators do.

Nothing that you do in the editor writes in the plant. A button does not work while you edit.

### Move, align and order

| To                                 | Do this                                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| Choose several                     | Drag on an empty place around them, or `Shift` and click                                 |
| Move                               | Drag. With the arrows it moves in steps, and with `Shift` and the arrows, point by point |
| Give an exact place or size        | **Position**, on the right                                                               |
| Align or spread evenly             | Choose several, and use the buttons at the top                                           |
| Put one over another               | **Raise** and **Lower**                                                                  |
| Bend a pipe                        | Choose it, and drag the small squares                                                    |
| Change where a pipe begins or ends | Drag its circles. It follows the equipment that it joins                                 |
| Move around the drawing            | The wheel, or the space bar and drag                                                     |

| Keys                         |                           |
| ---------------------------- | ------------------------- |
| `Ctrl Z`, `Ctrl Y`           | Undo and redo             |
| `Ctrl C`, `Ctrl V`, `Ctrl D` | Copy, paste and duplicate |
| `Ctrl A`                     | Choose all                |
| `Ctrl S`                     | Save                      |
| `Delete`                     | Remove what is chosen     |
| `Esc`                        | Choose nothing            |

On a Mac, use `Cmd` instead of `Ctrl`.

## Copy for other equipment

When the plant has ten equal pumps, draw one. The copies find their variables by themselves.

1. Choose all the widgets of the first one: its drawing, its values, its buttons.
2. On the right, choose **Copy for other equipment**.
3. **Current folder** is the one of its variables, such as `/water/pump_1`. In **Folders of the copies**, write where the others are. `/water/pump_2` is one copy, and `/north/pump[02:06]` are five.
4. Choose if they go in a **Row** or in a **Column**, and the space between them.
5. Read what it says about the variables, and choose **Make copies**.

![A copy of the first pump for the second one](../../../guide/images/view-editor/copy.png)

Each copy uses the variables with the same names in its own folder. This is why [equal equipment should have equal names](/documentation/variables/folders-and-variables#plan-the-tree-first). If some do not exist, it lists them before it copies.

## Choose the first view of each role

1. Go to **Views**, **All the views**, and open the tab **Entry view**.
2. For each role, choose the view that its people see when they log in. **The whole plant** is for the roles without one of their own.
3. Choose **Save**. Each person sees it the next time that they log in.

![The entry view of each role](../../../guide/images/view-editor/entry.png)

A view has no permissions of its own. Anybody can open any view, and each value and each control follows the permissions of its variable. A person without permission in a folder sees that it is there, but not its value.

## Advice for a good view

- **Use the gray that it comes with.** The colors of the alarms work because nothing else has color. A screen where everything is green and red hides the problem.
- **One view for each task**, and not one for everything. Make one of the whole plant, one for each area, and join them with the widget [Link](/documentation/views/widgets#link), which also shows how many alarms are on the other side.
- **Show numbers with their context.** A tank or a bar with its limits says more than a number alone.
- **Few decimals.** A level of `56.2 %` is read faster than one of `56.19 %`, which is what you see if you leave **Decimals** empty.
- **Let what is dangerous ask first.** Buttons and switches do it, unless you change it.

## Two people at the same time

If somebody else saves the view while you edit it, yours is not saved over it. The editor tells you, and you can see theirs, or save yours as another view.

The operators who have the view open go on with the one of before, and they are offered the new one.

## Settings of the view

There you change its name and its size. **Movement of running equipment** makes the blades turn and the pipes flow. Without it, the colors and the words still say the same. If the computer or the person asks for less movement, there is none.

A view can have up to 1,000 widgets, and each side can measure from 100 to 10,000.

## Rename, duplicate and remove

They are in the menu of each view, in **All the views**. Before it removes one, the page says which other views lead to it, and which roles have it as their first view. Removing it cannot be undone.

## What is recorded

**Created**, **Changed** and **Removed the view**, with who and when. The detail has what changed in the drawing. See [Traceability](/documentation/traceability/traceability).

To keep the views in files, for example to take them to another plant, use `lirays views export` and `lirays views apply`. See [Command line](/documentation/programs/command-line).

## Related pages

- [Widgets](/documentation/views/widgets).
- [Images and symbols](/documentation/views/images-and-symbols), to use your own drawings.
- [Working with views](/documentation/views/working-with-views), which is what the operators read.
