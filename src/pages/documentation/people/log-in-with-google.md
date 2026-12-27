---

layout: ../../../layouts/Guide.astro
title: Log in with Google
description: Register LiRAYS Scada in Google, so that people log in with the account of the company and not with another password.
for: Administrators, with somebody who can create projects in Google Cloud
role: "**Users, roles and programs**, which the role Administrator has"
time: 20 minutes
reviewed: 27 December 2026
---

It has two parts. In the console of Google you register LiRAYS Scada, and Google gives you a **client ID** and a **secret**. Then you write both in LiRAYS Scada. It costs nothing.

The server needs to reach the internet, and so do the computers of the people. In a plant without internet, use passwords with a [second factor](/documentation/people/second-factor).

## Before you begin: the address of the server

Google sends people back to your server when they log in, and it has rules for that address:

- It begins with `https://`.
- It is a **name**, and not an IP address such as `192.168.1.10`.
- The name is of a real domain, such as `scada.example.com`. Google does not take invented ones, such as `scada.local` or `plant`.

The name **does not need to be open to the internet**. It is enough that the computers of the plant can reach it: ask who manages the domain of your company to create a name that points to the private address of the server.

People must open the server **with that name**. Add it to `tls.names`, or use a certificate that has it. See [Certificate](/documentation/operation/certificate).

## 1. Copy the return address

1. Open LiRAYS Scada with its name, such as `https://scada.example.com`.
2. Go to **Administration**, **Login providers**.
3. In **Return address**, choose **Copy**. It is like `https://scada.example.com/sign-on`.

![The return address that Google asks for](../../../guide/images/log-in-with-google/return.png)

If it does not have the right name, you opened the server with another address.

## 2. Create a project in Google

1. Open the [Google Cloud console](https://console.cloud.google.com) with an account of the company.
2. In the list of projects, at the top, choose the one for this, or create a new one, such as `LiRAYS Scada`.

## 3. Describe the application

Only the first time in each project.

1. Open the [Google Auth Platform](https://console.developers.google.com/auth/overview), and choose **Get started**.
2. In **App Name**, write `LiRAYS Scada`. In **User support email**, choose yours or that of a group.
3. In **Audience**, choose:
   - **Internal**, if your company has Google Workspace. Only people of the company can log in. **It is the best choice.**
   - **External**, if people use personal accounts of Gmail.
4. In **Contact Information**, write an email where Google can write to you.
5. Accept the policy, and create it.

LiRAYS Scada only asks Google who the person is and their email. For that alone, Google does not ask you to verify the application. With **External** it can stay in testing, and people do not have to be in the list of test users.

## 4. Create the client

1. Open [Clients](https://console.developers.google.com/auth/clients), and choose **Create client**.
2. In the type of application, choose **Web application**, and give it a name, such as `Plant server`.
3. In **Authorized redirect URIs**, add the return address that you copied. It must be **exactly the same**, letter by letter.
4. Leave **Authorized JavaScript origins** empty.
5. Choose **Create**.
6. Copy the **client ID** and the **client secret**. **Google shows the whole secret only now.** Do not close that window before the next step.

## 5. Add it to LiRAYS Scada

1. In **Administration**, **Login providers**, choose **New provider**.
2. Fill it in:

| Field     | What to write                                               |
| --------- | ----------------------------------------------------------- |
| Name      | `Google`. It is what the button says                        |
| Address   | `https://accounts.google.com`                               |
| Client ID | The one of Google. It ends in `.apps.googleusercontent.com` |
| Secret    | The one of Google                                           |

3. Choose **Add**.

**Check it.** Open the server in a private window. The login shows **Log in with Google**. A change in Google can take from five minutes to some hours to take effect.

## 6. Link the people

**Having an account of Google does not let anybody in.** Each person links theirs, once:

- **Somebody new**: [create their user](/documentation/people/users) with an invitation. When they open it, they choose Google.
- **Somebody who already logs in with a password**: they choose their name at the top, and **Link** in **Linked accounts**.

The email of Google does not have to be the same as in LiRAYS Scada.

## 7. Only with Google, if you want

When everybody has linked theirs, go to **Administration**, **Settings**, **Access**, and turn on **Login only with a provider**. The passwords stop working, except those of the administrators, in case Google fails some day.

Control room screens go on with their [PIN](/documentation/people/control-room-screens), and programs with their token.

## When somebody leaves

If you close their account of Google, they cannot log in again. **[Disable their user](/documentation/people/users#close-the-access) too**, because the session that they had open lasts until it ends.

## If it does not work

| What it says                               | What to do                                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Google says `redirect_uri_mismatch`        | The address in Google is not exactly the one that LiRAYS Scada shows. Look at the name, and at a `/` at the end |
| Google says `org_internal`                 | The application is **Internal** and that account is not of the company                                          |
| Google does not let you save the address   | It is an IP address, or a name that is not of a real domain                                                     |
| **That account is not linked to any user** | The person has to link it first. See step 6                                                                     |
| The provider did not answer                | The server does not reach `accounts.google.com`, or its clock is wrong                                          |

The reason of each failure is in [Events](/documentation/history/events), under **Access**.

## Change the secret

1. In Google, open the client and choose **Add Secret**. Both work meanwhile.
2. In LiRAYS Scada, open the menu of the provider, choose **Change**, and write the new secret.
3. Try to log in, and then disable the old one in Google.

The people do not have to link anything again.

## What is recorded

Who added, changed or removed the provider, without the secret. Each account that is linked or unlinked, and each login, with the provider.

## The documentation of Google

- [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257).
- [Manage App Audience](https://support.google.com/cloud/answer/15549945).
- [OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect).

## Related pages

- [Log in with Microsoft](/documentation/people/log-in-with-microsoft).
- [Other login providers](/documentation/people/other-login-providers).
- [Certificate](/documentation/operation/certificate).
