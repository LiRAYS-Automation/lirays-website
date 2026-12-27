---

layout: ../../../layouts/Guide.astro
title: Other login providers
description: Log in with Okta, Keycloak, Auth0 or any other provider that speaks OpenID Connect.
for: Administrators, with whoever manages the provider
role: "**Users, roles and programs**, which the role Administrator has"
time: 15 minutes
reviewed: 27 December 2026
---

LiRAYS Scada works with any provider that speaks **OpenID Connect**. There can be several at the same time, each with its button. SAML and LDAP are not supported. If your company only has one of them, a provider such as Keycloak can go in the middle.

[Google](/documentation/people/log-in-with-google) and [Microsoft](/documentation/people/log-in-with-microsoft) have pages of their own.

## What the provider asks for

| It calls it                                        | What to write                                                                            |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Type of application                                | **Web application**, with a secret, also called confidential                             |
| Flow                                               | **Authorization code**                                                                   |
| Redirect URI, callback URL or sign-in redirect URI | The **Return address** in **Administration**, **Login providers**. It ends in `/sign-on` |
| Scopes                                             | `openid` and `email`                                                                     |

## What the provider gives you

| In LiRAYS Scada | What it is                                                                                                        |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| Address         | The **issuer** of the provider. With `/.well-known/openid-configuration` behind it, it must open a page with JSON |
| Client ID       | The number or the name of the application                                                                         |
| Secret          | Its secret                                                                                                        |

**To find the address**, open that page of JSON in the browser and copy the value of `issuer`, exactly as it is, also with its `/` at the end if it has one.

| Provider | Its address                                      |
| -------- | ------------------------------------------------ |
| Okta     | `https://your-company.okta.com`                  |
| Keycloak | `https://keycloak.example.com/realms/your-realm` |
| Auth0    | `https://your-company.us.auth0.com/`             |

## Add it

1. Register LiRAYS Scada in the provider with the first table.
2. In **Administration**, **Login providers**, choose **New provider**, and fill it in with the second one. **Name** is what the button says.
3. Choose **Add**.

**Check it.** Open the server in a private window. The login shows the button. Then each person [links their account](/documentation/people/log-in-with-google#6-link-the-people).

### Okta

In the Admin Console, go to **Applications**, **Applications**, and choose **Create App Integration**. Choose **OIDC - OpenID Connect** and **Web Application**. The return address goes in **Sign-in redirect URIs**. The client ID and the secret are in the tab **General**. Do not forget to assign the application to the people or groups who use it. See [the guide of Okta](https://developer.okta.com/docs/guides/sign-into-web-app-redirect/node-express/main/).

### Keycloak

In your realm, create a client of the type OpenID Connect, with client authentication turned on and the standard flow. The return address goes in the valid redirect URIs, and the secret is in the credentials of the client. See [the guide of Keycloak](https://www.keycloak.org/docs/latest/server_admin/index.html#_oidc_clients).

If Keycloak is in the same plant, the login works without the internet. The server must trust its certificate: if it is of an authority of your own, install it in the operating system of the server.

### Auth0

Create an application of the type **Regular Web Application**. The return address goes in the allowed callback URLs of its settings, where the domain, the client ID and the secret are too. See [the guide of Auth0](https://auth0.com/docs/get-started/auth0-overview/create-applications/regular-web-apps).

## Change or remove it

In the menu of the provider. If you change the secret, the people do not have to link anything. If you **remove** the provider, the linked accounts are forgotten, and whoever had no password needs another invitation.

## If it does not work

- **The address is not the issuer.** It must be the same as in its page of JSON.
- **The return address is not exactly the same** in the provider.
- **The server does not reach the provider**, or does not trust its certificate.
- **The clock of the server is wrong.** The answers of the provider last only some minutes.

The reason of each failure is in [Events](/documentation/history/events), under **Access**.

## What is recorded

Who added, changed or removed the provider, without the secret. Each account that is linked or unlinked, and each login, with the provider.

## Related pages

- [Users](/documentation/people/users).
- [Plant settings](/documentation/operation/plant-settings), so that nobody logs in with a password.
