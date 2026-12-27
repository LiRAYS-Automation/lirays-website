---

layout: ../../../layouts/Guide.astro
title: Control room screens
description: A screen that always shows the plant, that nobody has to log in to, and where each operator gives orders in their own name with a PIN.
for: Administrators and operators
role: "To register a screen, **Users, roles and programs**. To take it, a PIN and the permissions of the operator"
time: 10 minutes
---

A control room needs a screen that is always on, also at the change of shift. With a normal session, two things go wrong: it closes when it should not, or it stays open and the operator of the night gives orders **in the name of the one of the afternoon**.

A control room screen solves both:

- **Without anybody**, it shows the plant, always, and nothing can be written.
- **An operator takes it** with their PIN. From then on, what they do is in their name.
- **The next one takes it**, and the one before is out, even if they forgot to leave.

## Register a screen

In the computer of the control room:

1. Open the address of the server with `/screen` at the end, such as `https://scada.example.com/screen`. In the login there is also **Use as a control room screen**.
2. It shows a code, which works for 15 minutes.

![The screen shows its code](../../../guide/images/control-room-screens/code.png)

In your computer, as administrator:

3. Go to **Administration**, **Control room screens**, and choose **Register a screen**.
4. Write the **Code on the screen**, and a **Name**, such as `Control room 1`.
5. In **Content without an operator**, choose the roles that say what it shows. It is what anybody who passes by sees. **Viewer** shows everything. It never writes, whatever its role is.
6. In **Automatic release**, write after how long without touching it the operator is out. Empty, it is the time of the [plant settings](/documentation/operation/plant-settings), 30 minutes at first.
7. Choose **Register**.

![Registering the screen with its code](../../../guide/images/control-room-screens/register.png)

**Check it.** The screen opens by itself and shows its view, with its name at the top and the button **Take the screen**.

![The screen without an operator: it shows the plant, and its controls do nothing](../../../guide/images/control-room-screens/free.png)

The first view is that of its role. Choose it in [Entry view](/documentation/views/view-editor#choose-the-first-view-of-each-role). **Full screen** hides the rest.

## Each operator needs a PIN

Each person chooses theirs in [their profile](/documentation/people/your-profile#control-room-pin), **in another computer**, with their password. It has from 4 to 6 digits, and works only in the registered screens.

## Take the screen

1. Choose **Take the screen**.
2. Choose your name, write your PIN, and choose **Take the screen**.

![Taking the screen with a name and a PIN](../../../guide/images/control-room-screens/take.png)

Your name is at the top. Now you can write values, and acknowledge and shelve alarms, as your [role](/documentation/people/roles) allows. A PIN is weaker than a password, so on a screen nobody can change variables, users or settings, not even an administrator.

## At the change of shift

- The one who arrives chooses **Change operator**, and takes it with their PIN.
- The one who leaves can also choose **Leave the screen**.
- If nobody touches it for the time that you chose, it is free again. **It goes on showing the plant.**

## Advice for the computer

- Set the browser to open that address when the computer starts, in full screen. The system calls it kiosk mode.
- Turn off the saver of the screen and the sleep of the computer.
- Allow the sound of the alarms once.
- Install the [certificate](/documentation/operation/certificate), or the browser shows a warning each time.
- If the browser deletes its data when it closes, the screen has to be registered again.

## If something goes wrong

| What happens               | What to do                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| There is no name to choose | Nobody has a PIN yet                                                                       |
| Wrong PIN                  | After five in a row, the PIN of that person is locked for 15 minutes. The others can go on |
| The code expired           | Load the page again. It shows another                                                      |
| It shows the login again   | It was removed from the list, or the browser lost its data. Register it again              |

## Remove a screen

In its menu, choose **Remove**. It stops showing the plant at that moment. Do it before the computer leaves the plant.

## What is recorded

**Took the screen** and **Left the screen**, with who and in which one, and the failed attempts. What the operator does there says their name **and the screen**. Also who registered, changed or removed each screen.

## Related pages

- [Working with views](/documentation/views/working-with-views).
- [Attending alarms](/documentation/alarms/attending-alarms).
- [Traceability](/documentation/traceability/traceability).
