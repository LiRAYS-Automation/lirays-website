---

layout: ../../../layouts/Guide.astro
title: Notifications
description: Tell the right people about an alarm when they are not in front of a screen, and tell somebody else if nobody answers.
for: Administrators
role: "**Settings, notifications and backups**, which the role Administrator has"
time: 15 minutes
---

Without a rule, an alarm is only on the screen. A **rule** says which alarms are told, to whom, when, and how.

Three things work together, and each one has its tab in **Administration**, **Notifications**:

|              | What it is                     | Example                                                                                  |
| ------------ | ------------------------------ | ---------------------------------------------------------------------------------------- |
| **Notifier** | What sends the message         | The mail server of the company                                                           |
| **Group**    | People who are told together   | The operators of the water plant                                                         |
| **Rule**     | Which alarms, to whom and when | High or more in `/water`: at once to the operators, and after 10 minutes to the managers |

Create them in that order.

## 1. Create a notifier

1. Open the tab **Notifiers** and choose **New notifier**.
2. Choose its kind. Now there are two, and new ones come in the next versions:
   - [**Email**](/documentation/alarms/email), through the mail server of your company or of its provider.
   - [**Webhook**](/documentation/alarms/webhook), which gives the alarm to another program, such as a chat or a system of work orders.
3. Fill in its settings, and save it.
4. In **Send a test**, write a recipient and choose **Send**.

**Check it.** It says **Sent at** with the time. Look also that the message arrived, and that it is not in the spam.

## 2. Create a group

1. Open the tab **Groups** and choose **New group**.
2. Write its name, such as `Operators`, and add the people. They must be [users](/documentation/people/users) of the plant. Their email is that of their account.

A person is told only about the alarms **in the folders that they can see**, and in their language. So one group can be used in several rules. A disabled account is told nothing.

## 3. Create a rule

1. Open the tab **Rules** and choose **New rule**.
2. In **Alarms**, give it a name, and choose which ones: all of the plant, or **Some folders and variables**. A folder includes all that is inside, also what you create later.
3. In **Priority**, choose from which one: All, Medium or more, High or more, or only Critical.
4. In **Recipients and schedule**, fill in the first message: **Wait** in `0` to send it at once, the notifier, and the groups or the users. In **Other addresses**, write those of people who are not users, or the URL of a webhook.
5. Choose **Add a message** for the next step. For example, `10` minutes and the group `Managers`.
6. In **Additional messages**, choose if they are also told of the end of the alarm, and when somebody acknowledges it.
7. Choose **Save**.

![A rule that tells the operators at once, and the managers after ten minutes](../../../guide/images/notifications/rule.png)

**Check it.** The list shows the rule with **At once, Operators. After 10 min, Managers.** and the state **On**. When there is an alarm, [Events](/documentation/history/events) shows **Notification sent**.

### What the second message does

It is sent **only if the alarm is still active and nobody has acknowledged it**. If an operator acknowledges it in time, the manager sleeps. A rule can have up to 10 messages, and the last one can wait up to 7 days.

## What arrives

- **The first message goes out at once.** What comes in the next minute for the same person goes together in one message, so that a power cut does not send fifty.
- **There is a limit for each address**, of 20 messages an hour. Past it, they are joined in one. Critical alarms are never held back.
- **If the mail server does not answer**, it tries again for one hour, waiting longer each time. Then [Events](/documentation/history/events) shows **Notification that could not be sent**, with the reason.
- **After a power cut**, the messages that were pending are sent. One may arrive twice, but none is lost.

The two numbers can be changed in [Plant settings](/documentation/operation/plant-settings).

Each message has the priority, the message of the alarm, the variable, the value, the time in the time zone of the plant, and the instructions.

## Before you trust it

- **Email is not enough for what is about safety.** It may be late, and phones are silent at night. Keep the protections of the machine and a person in charge.
- **Try the whole rule once**, with an alarm that you raise on purpose, and also at night.
- **Watch the notifier.** If it fails, `/$system/notifiers` says so, and its state in the list stops being **Works**.

## Stop or remove

**Turn off** keeps the rule, but it tells nobody. The list shows it as **Off**. To remove a group or a notifier, take it first out of the rules that use it.

A folder, a variable or a user that a rule uses can be renamed or moved, and the rule goes on.

## What is recorded

- **Created**, **Changed** and **Removed** the rule, the group or the notifier, with who, when, and what changed. Passwords are never in the events.
- **Notification sent** and **Notification that could not be sent**, for each alarm, with the rule and the notifier. It does not have the addresses.

## Related pages

- [Email](/documentation/alarms/email) and [Webhook](/documentation/alarms/webhook).
- [Attending alarms](/documentation/alarms/attending-alarms).
- [Command line](/documentation/programs/command-line), with `lirays notifications export` and `apply`, to keep the rules in a file.
