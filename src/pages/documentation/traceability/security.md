---

layout: ../../../layouts/Guide.astro
title: Security
description: How LiRAYS Scada protects the plant, what is on from the first moment, and what is left for you to do.
for: Administrators and those who answer for the security of the network
role: None in particular
time: 10 minutes
---

A SCADA system can stop a plant, so its security is not an option that is turned on later. What follows works **from the first start, and most of it cannot be turned off**.

## What is always on

|                               | How                                                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Login**                     | Nothing can be seen or written without logging in. There is no open mode and no default password          |
| **Encryption**                | The web, the programs and the gateways use only HTTPS, with TLS 1.2 or later                              |
| **Permissions on the server** | Each request is checked by the server, and not only hidden in the page                                    |
| **The record**                | Everything that people and programs do goes to the [audit trail](/documentation/traceability/audit-trail) |

## People

- **Passwords** are kept as a hash (Argon2id), from which they cannot be read. Those that are easy to guess are refused: the common ones, rows of the keyboard, and the name or the email of the person.
- **Second factor**, with an authenticator app. It can be [required from everybody](/documentation/people/second-factor).
- **The account of your company**: [Google](/documentation/people/log-in-with-google), [Microsoft](/documentation/people/log-in-with-microsoft) or [another provider](/documentation/people/other-login-providers). If somebody leaves the company, they lose the access.
- **By invitation only.** Having an account of Google or of Microsoft is not enough to get in.
- **Failed logins** make the next one wait, up to one minute, and are recorded. Nobody can lock an operator out by failing on purpose from another place.
- **Sessions end** after 12 hours without use and after 7 days in any case. Both can be changed.
- **Changing somebody's roles, or disabling them,** takes effect at once, also in the pages that they have open.
- **Nobody gives more than they have.** Whoever manages users cannot make themselves administrator.

## Programs and devices

- **Each program has its own account and its own token**, with only the folders that it needs. The token is shown once, only its hash is kept, and removing it closes its connections at once. See [Program accounts](/documentation/programs/program-accounts).
- **Tokens begin with `cky_`**, so the tools that look for secrets in code find them if somebody publishes one.
- **There is a limit of writes** for each account, so that a program with a mistake does not wear out a valve. It is 10 a second, with up to 100 at once.
- **[Plant gateways](/documentation/equipment/plant-gateways)** prove who they are with their own key, which never leaves them. They call the server, so **no port is opened in the plant**. Each one can only write in its folder.
- **[Pages of other sites](/documentation/programs/pages-of-another-site)** cannot talk to the server, unless you allow their exact address.

## Secrets

The passwords of the devices, of the mail server and of the login providers are encrypted with a key that is kept apart from the data. They are never shown again, and they are not in the events or in the logs. In a [backup](/documentation/operation/backups) they go encrypted with the key of the backup.

## Files that people upload

Drawings are cleaned on the server: programs, links and everything from outside are taken out. See [Images and symbols](/documentation/views/images-and-symbols).

## The network of the plant

Which ports are used:

| Port | Where                        | What for                                                                                          |
| ---- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| 443  | The server, to the inside    | The web, the programs and the gateways. It is the only one that others need                       |
| 9464 | The server, only from itself | Health and metrics. See [Prometheus and Grafana](/documentation/operation/prometheus-and-grafana) |

Going out, the server only calls what you configure: the devices, the mail server, the webhooks and the login providers. Once a day it also asks if there is a newer version. That question says nothing about your plant, and it [can be turned off](/documentation/operation/updates).

It works without the internet, and it sends us no data of your plant.

## Your part

What the program cannot do for you:

1. **Do not put the server on the internet** if you can avoid it. To get in from outside, use the VPN of the company.
2. **Keep it in the network of the machines**, or in one of its own, apart from that of the offices.
3. **Install a certificate that the browsers trust**, so that nobody gets used to accepting warnings. See [Certificate](/documentation/operation/certificate).
4. **Require the second factor**, or the login with your company.
5. **Give each person only what they need.** An operator of one area does not need the whole plant. See [Roles](/documentation/people/roles).
6. **Protect the computer**: who logs in to it, its updates, its disk. Whoever controls the computer controls the server.
7. **Save the backup key** in another place, and take the [backups](/documentation/operation/backups) out of the server.
8. **Install the [updates](/documentation/operation/updates).**
9. **Look at the failed logins** now and then, in [Events](/documentation/history/events), under **Access**.

## When somebody leaves

1. In **Administration**, **Users**, [disable their account](/documentation/people/users). Their sessions end at once.
2. Look at the tokens of the programs that they managed, and change those that they knew.
3. Change the passwords of the devices that they knew.

What they did stays, with their name.

## Tell us about a problem of security

If you find one, write to [info@mail.lirays.com](mailto:info@mail.lirays.com) before you publish it, with the steps to repeat it. We answer, and we tell you when it is fixed.

## Related pages

- [Traceability](/documentation/traceability/traceability).
- [Standards and regulated industries](/documentation/traceability/standards-and-regulated-industries).
- [Server settings](/documentation/operation/server-settings).
