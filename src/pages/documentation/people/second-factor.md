---

layout: ../../../layouts/Guide.astro
title: Second factor
description: Ask for a code of the phone besides the password, so that a stolen password is not enough to get in.
for: Everybody. To require it, administrators
role: None, for your own. To require it from everybody, **Settings, notifications and backups**
time: 5 minutes
---

With a second factor, logging in takes two things: the password, which you know, and your phone, which you have. The code changes every 30 seconds.

You need an authenticator app in the phone, such as Google Authenticator, Microsoft Authenticator, 1Password or any other that uses codes of time (TOTP). It works without the internet, both in the phone and in the server.

If you log in with Google, Microsoft or another provider, the second factor is theirs, and this one is not asked.

## Add it to your account

1. Choose your name at the top, and in **Second factor** choose **Add second factor**.
2. In the app of the phone, choose to add an account, and scan the code. If you cannot scan it, write the key that is below.
3. Write your **Current password**.
4. In **Code that the app shows**, write the 6 digits, and choose **Add**.
5. **Keep the recovery codes** that appear, and choose **I kept them**.

![The code to scan with the app of the phone](../../../guide/images/second-factor/add.png)

**Check it.** Log out and log in again. After the password, it asks for the code.

![The login asks for the code](../../../guide/images/second-factor/code.png)

It is asked each time that you log in. No computer is remembered.

## Recovery codes

They are ten codes to log in **if you lose the phone**. Each one works once, and is written in the same place as the code of the app.

- Keep them outside the phone: on paper in a safe place, or in a manager of passwords.
- They are not shown again. If you lose them, choose **New codes** in your profile. The old ones stop working.
- Your profile says how many are left.

## If you change your phone

Before you give the old one away, choose **Remove** in your profile, and add it again with the new one. Many apps can also move their accounts.

## If you lost the phone and the codes

An administrator opens your user in **Administration**, **Users**, and chooses **Remove** in **Second factor**. The password is then enough, until you add another.

> **To administrators:** be sure that it is really that person. Asking for this by phone or by email is a usual trick to get in.

## If the code is not good

- **The time of the phone or of the server is wrong.** The codes depend on it. Set the phone to take the time by itself, and look at the time service of the server.
- **It is the code of another account.** The app shows one for each.
- **Five wrong codes in a row** lock it for 15 minutes.

## Require it from everybody

1. Go to **Administration**, **Settings**, **Access**.
2. Turn on **Second factor for logins with a password**, and save. It says how many people do not have it yet.

Whoever does not have it adds it the next time that they log in, and cannot go on without it. Tell them the day before, so that they have the app.

It does not touch the [programs](/documentation/programs/program-accounts), which log in with a token, or the [PIN of the control room](/documentation/people/control-room-screens).

## What is recorded

**Added a second factor**, **Removed a second factor** and **Asked for new recovery codes**, with who did it. The codes are never recorded.

## Related pages

- [Your profile](/documentation/people/your-profile).
- [Log in with Google](/documentation/people/log-in-with-google) and [with Microsoft](/documentation/people/log-in-with-microsoft).
- [Security](/documentation/traceability/security).
