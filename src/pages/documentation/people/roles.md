---

layout: ../../../layouts/Guide.astro
title: Roles
description: What each person and each program can see and do, by folder, with the five roles that exist and those that you make.
for: Administrators
role: "**Users, roles and programs**, which the role Administrator has"
time: 10 minutes
---

A role is a list of permissions. Users, programs and screens have one or several.

## The five that exist

|                                             | Viewer | Operator | Engineer | Administrator | Auditor |
| ------------------------------------------- | ------ | -------- | -------- | ------------- | ------- |
| See values, history, alarms and views       | Yes    | Yes      | Yes      | Yes           | No      |
| Write values                                | No     | Yes      | Yes      | Yes           | No      |
| Acknowledge alarms                          | No     | Yes      | Yes      | Yes           | No      |
| Shelve alarms                               | No     | Yes      | Yes      | Yes           | No      |
| Change variables                            | No     | No       | Yes      | Yes           | No      |
| Change alarms, and take them out of service | No     | No       | Yes      | Yes           | No      |
| Change integrations                         | No     | No       | Yes      | Yes           | No      |
| Create and change views                     | No     | No       | Yes      | Yes           | No      |
| Users, roles and programs                   | No     | No       | No       | Yes           | No      |
| Plant gateways                              | No     | No       | No       | Yes           | No      |
| Settings, notifications and backups         | No     | No       | No       | Yes           | No      |
| View the audit events                       | No     | No       | No       | Yes           | Yes     |

They reach the whole plant, and they cannot be changed. If somebody should reach only a part, make a role.

## Make a role

For example, an operator who gives orders in the wells, and only looks at the rest.

1. Go to **Administration**, **Roles**, and choose **New role**. To begin from one that exists, choose **Copy** in its menu.
2. Write its **Name**, such as `Wells operator`.
3. In **Permissions by folder**, choose **Add a folder**, and mark what is allowed in it.
4. Do the same with the other folders. For everything, add **The whole plant**.
5. In **Permissions in the whole plant**, mark what does not depend on a folder.
6. Choose **Save**, and give the role to the [users](/documentation/people/users).

![A role that writes in the wells and only looks at the water plant](../../../guide/images/roles/editor.png)

**Check it.** Log in with a user who has only that role. In **Variables**, they see only their folders. In a view, what they may not see says so, and the controls that they may not use do nothing.

## The permissions by folder

What is allowed in a folder is allowed **in everything inside it**, also in what is created later.

| Permission   | What it allows                                                       |
| ------------ | -------------------------------------------------------------------- |
| View         | See the values, the history, the alarms and the events of the folder |
| Write        | Write values, from a view, from the variable or from a program       |
| Acknowledge  | Say that an alarm has been seen                                      |
| Shelve       | Hide an alarm for a while                                            |
| Variables    | Create, change, move and remove variables and folders                |
| Alarms       | Create, change and remove the alarms, and take them out of service   |
| Integrations | Create, change and remove the integrations that write in the folder  |

## The permissions in the whole plant

| Permission                          | What it allows                                                                                |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| Create and change views             | Views, images and symbols, and the entry view of each role                                    |
| Users, roles and programs           | People, roles, programs, control room screens and login providers                             |
| Plant gateways                      | Add, change and remove gateways                                                               |
| Settings, notifications and backups | The settings of the plant, the rules of notification, the conversion profiles and the backups |
| View the audit events               | The writes, the changes and the access in [Events](/documentation/history/events)             |

## Good to know

- **They only add.** No role forbids. With two roles, a person can do what either of them allows.
- **To give access to one variable**, put it in a folder of its own. There are no permissions for a single variable.
- **What cannot be seen is not mentioned.** Whoever may only see `/north/line1` knows that `/north` exists, and nothing else that is inside.
- **If a folder is moved or renamed**, the permission goes with it. If it is removed, the permission gives nothing. A new folder with the old name does not inherit it.
- **Nobody gives more than they have.** Whoever has **Users, roles and programs** but cannot write in the wells cannot give a role that writes there.
- **Views have no permissions.** Everybody can open them, and each value follows its folder.

## A plan that works

1. Give **Viewer** to whoever only looks.
2. Make one role of operator for each area, if there are areas.
3. Give **Engineer** to few people, and **Administrator** to two: one can be on holiday.
4. Give **Auditor** to somebody who does not manage the server.
5. For each [program](/documentation/programs/program-accounts), make a role with only what it needs.

## Change or remove

Changing a role takes effect at once for everybody who has it. The page says how many they are. Before removing it, take it away from its users.

## What is recorded

**Created**, **Changed** and **Removed** the role, with who, when, and each permission that changed.

## Related pages

- [Users](/documentation/people/users).
- [Folders and variables](/documentation/variables/folders-and-variables), to plan the folders with the permissions in mind.
- [View editor](/documentation/views/view-editor#choose-the-first-view-of-each-role), for what each role sees first.
