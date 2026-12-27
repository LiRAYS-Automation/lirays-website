---

layout: ../../../layouts/Guide.astro
title: Program accounts
description: Give each program its own account and its own token, with only the permissions that it needs.
for: Administrators, and whoever writes programs for the plant
role: "**Users, roles and programs**, which the role Administrator has"
time: 5 minutes
---

A program does not use the password of a person. It has an account of its own, and logs in with a **token**: a long secret that begins with `cky_`. So the [audit trail](/documentation/traceability/audit-trail) says what each program did, and closing one does not touch the others.

## Which way to connect

| What you want to do                                        | How                                                                                                                                            |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Reports, scripts and administration from a terminal        | [The command line](/documentation/programs/command-line)                                                                                       |
| A program that follows values, writes or reads the history | The SDK for [Python](/documentation/programs/python), [TypeScript](/documentation/programs/typescript) or [Rust](/documentation/programs/rust) |
| Another language, or one request from time to time         | [The REST API](/documentation/programs/rest-api)                                                                                               |
| Show the plant in your own portal                          | [A page of another site](/documentation/programs/pages-of-another-site)                                                                        |
| A program that **reads a machine** and gives its values    | An [External driver](/documentation/equipment/external-driver), which has a token of its own                                                   |

The last one is different. A program account is limited to 10 writes each second, because each one is in the audit trail as an order. An External driver gives thousands of values each second, because they are readings.

## 1. Create a role for it

Give the program **only what it needs**. For a report, a role that views one folder. For a program that gives orders, one that also writes in the folder where it gives them. See [Roles](/documentation/people/roles#make-a-role).

## 2. Create the account

1. Go to **Administration**, **Program accounts**, and choose **New account**.
2. Write its **Name**, such as `Daily report`. It is what the events say.
3. Choose its **Roles**.
4. In **Owner**, choose the person to ask about this program.
5. Create it.

## 3. Create its token

1. Open the account, and choose **New token**.
2. Choose its **Validity**: 90 days, 1 year, 2 years, or until somebody removes it.
3. Choose **Create token**, and copy it. **It is not shown again.**
4. Put it in the program, and choose **I kept it**.

**Check it.** In a terminal with the [`lirays` command](/documentation/programs/command-line):

```bash
LIRAYS_ADDRESS=https://scada.example.com LIRAYS_TOKEN=cky_... lirays whoami
```

It says the name of the account.

## Keep the token safe

- **Do not write it in the code**, and do not put it in a repository. Give it to the program in a variable of the environment, or in a file that only its user can read.
- **One token for each place** where the program runs. If one is lost, you remove only that one.
- **Do not send it by email or by chat.**
- With an end date, write the date down. When it ends, the program stops entering.

## Change it without stopping

An account can have several tokens at the same time.

1. Create the new one.
2. Put it in the program and restart it.
3. Remove the old one with **Remove**. Whatever still uses it stops entering at that moment.

## Close a program

- **Remove** a token: the program that uses it stops entering at once.
- **Disable** the account: all its tokens stop. **Enable** brings them back.

If the owner leaves and their user is disabled, **the program goes on working**. Choose another owner.

## Limits

|                 | Value at first        |
| --------------- | --------------------- |
| Writes in a row | 10 values each second |
| Writes at once  | 100 values            |

They are for each account, and are changed in the [plant settings](/documentation/operation/plant-settings). A request over the limit is refused whole, and says how long to wait.

## What is recorded

Each account and each token that is created, changed, disabled or removed, with who did it, and each value that the program writes, with its name. The token itself is never recorded.

## Related pages

- [Audit trail](/documentation/traceability/audit-trail).
- [External driver](/documentation/equipment/external-driver).
