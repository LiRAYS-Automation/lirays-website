---

layout: ../../../layouts/Guide.astro
title: Users
description: Give each person their own account, invite them, help them when they cannot log in, and close the access when they leave.
for: Administrators
role: "**Users, roles and programs**, which the role Administrator has"
time: 5 minutes
---

Each person has **their own user**. It is what makes the [audit trail](/documentation/traceability/audit-trail) mean something, so do not create shared ones such as `operator`. For a screen that several people use, there are [control room screens](/documentation/people/control-room-screens). For programs, [program accounts](/documentation/programs/program-accounts).

## Create a user

1. Go to **Administration**, **Users**, and choose **New user**.
2. Write their **Name** and their **Email**. They log in with the email, and get the [notifications](/documentation/alarms/notifications) there.
3. Choose one or several **[Roles](/documentation/people/roles)**. With several, they can do what any of them allows.
4. In **Password**, choose one of the two ways:
   - **They choose it with an invitation.** They get an email with a link that works once, for 7 days.
   - **I set it now.** You write one and give it to them. They have to choose another when they log in.
5. Choose the language of the invitation, and then **Invite** or **Create**.

![A new user with the role Operator, who chooses the password with an invitation](../../../guide/images/users/new.png)

**Check it.** The user is in the list. An invited account becomes active when the person logs in for the first time.

### If the server has no mail server

It cannot send the invitation, so it **shows you the link**. Copy it and give it to the person yourself, in a way that only they can read. It is not shown again.

To send emails, configure the mail server in the [server settings](/documentation/operation/server-settings#email). It is not the notifier of the alarms, although it can be the same mail server.

## What the person does

They open the link and choose how to log in: with a password, or with [Google](/documentation/people/log-in-with-google), [Microsoft](/documentation/people/log-in-with-microsoft) or another provider, if you have one. After that, they have [their profile](/documentation/people/your-profile).

The password needs at least 12 characters, unless you [change it](/documentation/operation/plant-settings). The ones that are easy to guess are refused.

## Change a user

Choose them in the list. You can change the name, the email and the roles, and see how they log in.

![The detail of a user, with their roles and how they log in](../../../guide/images/users/detail.png)

A change of roles takes effect at once, also in the pages that they have open.

## Help somebody who cannot log in

| What happens                             | What to do                                                                                                                                                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| They forgot the password                 | They choose **I forgot my password** in the login, and get a link that works for one hour. Without a mail server, open their user and choose **Set another one**                                            |
| They lost the phone of the second factor | They log in with a [recovery code](/documentation/people/second-factor#recovery-codes). If they do not have them, open their user and choose **Remove** in **Second factor**. Be sure first that it is them |
| The invitation expired                   | **Send another invitation**                                                                                                                                                                                 |
| **Too many attempts**                    | They wait a little and try again                                                                                                                                                                            |
| They forgot the PIN                      | They choose another in [their profile](/documentation/people/your-profile)                                                                                                                                  |

When you set another password, their sessions end, and they have to choose their own when they log in. Their PIN is removed too.

## Close the access

Choose the user and then **Disable**. Their sessions end at once, and they can no longer log in.

Users are **disabled, never deleted**, so that their name stays in what they did. **Show the disabled ones too** brings them back to the list, and **Enable** lets them in again.

If they had programs, look at [who manages each one](/documentation/programs/program-accounts). The programs go on working.

## If no administrator can log in

There is always at least one: the server does not let you disable the last one. If nobody knows the password, whoever controls the computer of the server gives it a new one, in a terminal of that computer. The server has to be stopped for a moment:

```bash
sudo systemctl stop lirays
```

```bash
sudo lirays-server recover-access --email ana@example.com
```

```bash
sudo systemctl start lirays
```

It asks for the new password. If nobody has that email, it creates a new administrator with it. In a container, see [Problems](/documentation/operation/problems).

## What is recorded

Each user that is created, changed, disabled or enabled, with who did it and what changed. Also the invitations, the passwords that somebody sets for another person, the second factors that are removed, and each login and failed login. The passwords are never in the events.

## Related pages

- [Roles](/documentation/people/roles).
- [Second factor](/documentation/people/second-factor).
- [Command line](/documentation/programs/command-line), with `lirays users`, to create many.
