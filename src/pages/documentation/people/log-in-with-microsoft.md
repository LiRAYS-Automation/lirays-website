---

layout: ../../../layouts/Guide.astro
title: Log in with Microsoft
description: Register LiRAYS Scada in Microsoft Entra, so that people log in with their account of Microsoft 365.
for: Administrators, with somebody who can register applications in Microsoft Entra
role: "**Users, roles and programs**, which the role Administrator has"
time: 20 minutes
reviewed: 27 December 2026
---

It works with the accounts of Microsoft 365 and of Microsoft Entra ID, which was called Azure Active Directory. In Microsoft you register LiRAYS Scada and get three things: the **ID of your company**, a **client ID** and a **secret**. Then you write them in LiRAYS Scada.

The server needs to reach the internet, and so do the computers of the people. In a plant without internet, use passwords with a [second factor](/documentation/people/second-factor).

## 1. Copy the return address

1. Open LiRAYS Scada with the name that people use, such as `https://scada.example.com`. It must begin with `https://`.
2. Go to **Administration**, **Login providers**.
3. In **Return address**, choose **Copy**. It is like `https://scada.example.com/sign-on`.

The name does not need to be open to the internet. It is enough that the computers of the plant reach it.

## 2. Register the application

1. Open the [Microsoft Entra admin center](https://entra.microsoft.com) with an account that can register applications. The role **Application Developer** is enough.
2. Go to **Entra ID**, **App registrations**, and choose **New registration**.
3. In **Name**, write `LiRAYS Scada`.
4. In **Supported account types**, choose the one of **a single tenant**, so that only accounts of your company can log in.
5. Choose **Register**.
6. In the page that opens, **Overview**, copy the **Application (client) ID** and the **Directory (tenant) ID**.

## 3. Add the return address

1. In the menu of the application, open **Authentication**.
2. Choose **Add Redirect URI**, and then **Web**.
3. In **Redirect URI**, paste the return address, exactly as it is.
4. Choose **Configure**.

Choose **Web**, and not the kind for pages of a single application. With the other one, the login fails.

## 4. Create the secret

1. Open **Certificates & secrets**, **Client secrets**, and choose **New client secret**.
2. Write a description, such as `Plant server`, and choose how long it lasts. The most is 24 months.
3. Choose **Add**.
4. Copy the **Value**, and not the **Secret ID**. **It is shown only now.**

> **Write the date when it expires in your calendar.** That day, nobody will be able to log in with Microsoft until you put another. See [Change the secret](#change-the-secret-before-it-expires).

## 5. Add it to LiRAYS Scada

1. In **Administration**, **Login providers**, choose **New provider**.
2. Fill it in:

| Field     | What to write                                                                              |
| --------- | ------------------------------------------------------------------------------------------ |
| Name      | `Microsoft`. It is what the button says                                                    |
| Address   | `https://login.microsoftonline.com/` followed by the **Directory (tenant) ID** and `/v2.0` |
| Client ID | The **Application (client) ID**                                                            |
| Secret    | The **Value** of the secret                                                                |

3. Choose **Add**.

![The form of a new provider](../../../guide/images/log-in-with-microsoft/form.png)

The address is like this, with your own number:

```text
https://login.microsoftonline.com/11111111-2222-3333-4444-555555555555/v2.0
```

Do not write `common` or `organizations` in the place of the number.

**Check it.** Open the server in a private window. The login shows **Log in with Microsoft**.

## 6. Link the people

**Having an account of the company does not let anybody in.** Each person links theirs, once:

- **Somebody new**: [create their user](/documentation/people/users) with an invitation. When they open it, they choose Microsoft.
- **Somebody who already logs in with a password**: they choose their name at the top, and **Link** in **Linked accounts**.

The first time, Microsoft may ask the person to accept that the application reads their profile. If your company does not allow it, it asks for an administrator of Microsoft, who can accept it for everybody in **API permissions**, **Grant admin consent**.

## 7. Limit who can use it, if you want

LiRAYS Scada already lets in only those who have a user. To limit it in Microsoft too:

1. In the Entra admin center, go to **Entra ID**, **Enterprise apps**, **All applications**, and choose `LiRAYS Scada`.
2. In **Properties**, set **Assignment required?** to **Yes**, and choose **Save**.
3. In **Users and groups**, choose **Add user/group**, and add the people or the groups.

The second factor and the other rules of access of your company work too, because it is Microsoft who logs the person in.

## 8. Only with Microsoft, if you want

When everybody has linked theirs, go to **Administration**, **Settings**, **Access**, and turn on **Login only with a provider**. The passwords stop working, except those of the administrators, in case Microsoft fails some day.

## Change the secret before it expires

1. In the application, open **Certificates & secrets**, and create another one. Both work meanwhile.
2. In LiRAYS Scada, open the menu of the provider, choose **Change**, and write the new secret.
3. Try to log in, and remove the old one in Microsoft.

The people do not have to link anything again. **If you register another application, they do**, because Microsoft gives each person a different number in each application.

## If it does not work

| What it says                                   | What to do                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| `AADSTS50011`, the redirect URI does not match | The address in Microsoft is not exactly the one that LiRAYS Scada shows |
| `AADSTS7000215`, invalid client secret         | You copied the **Secret ID** and not the **Value**                      |
| `AADSTS7000222`, expired client secret         | Create another one                                                      |
| `AADSTS50105`, the user is not assigned        | Add them in **Users and groups**. See step 7                            |
| `AADSTS50020`                                  | That account is not of your company                                     |
| **That account is not linked to any user**     | The person has to link it first. See step 6                             |

The reason of each failure is in [Events](/documentation/history/events), under **Access**.

## When somebody leaves

If you block their account of Microsoft, they cannot log in again. **[Disable their user](/documentation/people/users#close-the-access) too**, because the session that they had open lasts until it ends.

## What is recorded

Who added, changed or removed the provider, without the secret. Each account that is linked or unlinked, and each login, with the provider.

## The documentation of Microsoft

- [Register an application](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).
- [Add a redirect URI](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri).
- [Add credentials](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-credentials).
- [Restrict an app to a set of users](https://learn.microsoft.com/en-us/entra/identity-platform/howto-restrict-your-app-to-a-set-of-users).

## Related pages

- [Log in with Google](/documentation/people/log-in-with-google).
- [Other login providers](/documentation/people/other-login-providers).
