---

layout: ../../../layouts/Guide.astro
title: Email
description: Send the alarms by email, through the mail server of your company, Google Workspace, Gmail or Microsoft 365.
for: Administrators, with the help of who manages the email of the company
role: "**Settings, notifications and backups**, which the role Administrator has"
time: 20 minutes
reviewed: 27 December 2026
---

LiRAYS Scada does not send email by itself. It gives each message to a mail server that you already have (SMTP). One notifier is normally enough for the whole company.

It takes a user and a password, or no user at all, for a server that knows yours by its address. Logging in to the mail server with OAuth is not supported yet.

## Create the notifier

1. Have the data of your mail server at hand. Below is how to get them from [Google](#google-workspace) and from [Microsoft](#microsoft-365).
2. Go to **Administration**, **Notifications**, tab **Notifiers**, and choose **New notifier**. Choose the kind **Email**.
3. Fill in the form:

| Field              | What it is                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name               | Such as `Plant mail`                                                                                                                                                      |
| Server             | The name of the server, such as `smtp.example.com`                                                                                                                        |
| Security           | **STARTTLS (usual)**, **TLS from the start**, or **None**. The last one is only for a server in the same machine or in a network that you trust, and it takes no password |
| Port               | Without it: 587 with STARTTLS, 465 with TLS, and 25 without security                                                                                                      |
| User, Password     | Only if the server asks for them                                                                                                                                          |
| From               | The address that the emails come from                                                                                                                                     |
| Name of the sender | What people see, such as `Water plant`                                                                                                                                    |

4. Save it.
5. In **Send a test**, write your own address and choose **Send**.

![The form of the email notifier](../../../guide/images/email/form.png)

**Check it.** It says **Sent at** with the time, and the message is in your inbox. If it is in the spam, see [below](#it-arrives-as-spam).

Then add it to a [rule](/documentation/alarms/notifications#3-create-a-rule), or nobody is told.

Whoever is told gets a message of their own, so nobody sees the addresses of the others. The password is kept encrypted, and is not shown again.

## Google Workspace

There are two ways. The first is better for a server that is always in the same place.

### With the relay of the company

It needs no password. Google knows your server by the public IP address of the plant, which must be fixed. Ask your internet provider if you are not sure.

1. Log in to the [Admin console of Google](https://admin.google.com) with an administrator of the whole organization.
2. Go to **Apps**, **Google Workspace**, **Gmail**, **Routing**.
3. In **SMTP relay service**, choose **Configure**, and give it a name, such as `LiRAYS Scada`.
4. In **Allowed senders**, choose **Only addresses in my domains**.
5. In **Authentication**, choose **Only accept mail from the specified IP addresses**, and add the public address of the plant.
6. In **Encryption**, choose **Require TLS encryption**.
7. Save. Google says that it can take up to 24 hours, although it is usually less.

In LiRAYS Scada: server `smtp-relay.gmail.com`, security **STARTTLS (usual)**, port `587`, without user or password, and in **From** an address of your domain.

### With an app password

It also works with a personal Gmail account. Use an account made for this, and not that of a person who may leave.

1. Turn on the 2-Step Verification of that account. Without it there are no app passwords.
2. Open [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), write a name, such as `LiRAYS Scada`, and create it.
3. Copy the 16 letters that it shows. You do not see them again.

In LiRAYS Scada: server `smtp.gmail.com`, security **STARTTLS (usual)**, port `587`, the whole address in **User**, the 16 letters in **Password**, and the same address in **From**.

If the page of app passwords does not open, the administrator of your company does not allow them, or the account only has security keys. When somebody changes the password of the account, the app passwords stop working and you have to create another.

Google explains it in [Send email from a printer, scanner, or app](https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app) and in [Sign in with app passwords](https://support.google.com/accounts/answer/185833).

## Microsoft 365

> **Microsoft is ending the login with user and password for sending mail.** From the end of January 2027 it begins to turn it off for the companies that already use it, and it will say in the second half of 2027 when it ends for good. So choose the connector if you can. The [notice of Microsoft](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078) has the current dates.

### With a connector

It needs no password. Microsoft knows your server by the public IP address of the plant, which must be fixed and only yours.

1. Find the address of your mail domain. In the [Microsoft 365 admin center](https://admin.microsoft.com), it is in **Settings**, **Domains**, your domain, **DNS records**, in the MX record. It looks like `example-com.mail.protection.outlook.com`.
2. Open the [Exchange admin center](https://admin.exchange.microsoft.com), and go to **Mail flow**, **Connectors**. Choose **Add a connector**.
3. In **Connection from**, choose **Your organization's email server**, and then **Next**.
4. Give it a name, such as `LiRAYS Scada`, leave it turned on, and choose **Next**.
5. Choose to verify it by the IP address of the server that sends, write the public address of the plant, and choose **Next**.
6. Read the summary and choose **Create connector**.
7. Add that IP address to the SPF record of your domain, so that the messages do not go to the spam.

In LiRAYS Scada: the address of step 1 in **Server**, security **STARTTLS (usual)**, port `25`, without user or password, and in **From** an address of your domain.

Many internet providers block the port 25. If the test does not get an answer, ask yours.

### With a user and a password, while it lasts

1. Use a mailbox made for this, with its licence.
2. In the [Microsoft 365 admin center](https://admin.microsoft.com), go to **Users**, **Active users**, and choose it.
3. Open **Mail**, and then **Manage email apps**.
4. Mark **Authenticated SMTP**, and choose **Save changes**.

In LiRAYS Scada: server `smtp.office365.com`, security **STARTTLS (usual)**, port `587`, the address of the mailbox in **User** and in **From**, and its password.

If your company has the security defaults of Microsoft Entra turned on, this login is off and the connector is the way.

### Only for people of the company

**High Volume Email** is a service of Microsoft for messages of machines. It has its own accounts with a user and a password, reaches only addresses of your company, and is paid by use. The account is created in the Exchange admin center, **Mail flow**, **High Volume Email**. The server is `smtp.hve.mx.microsoft`, port `587`, with **STARTTLS (usual)**.

Microsoft explains all of them in [How to set up a multifunction device or application to send email](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365), and the last one in [Manage High Volume Email](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/high-volume-mails-m365).

## The mail server of your company

Ask who manages it for the server, the port, the security, and if it needs a user. Its certificate must be one that the operating system of the server of LiRAYS Scada trusts. If your company has its own certificate authority, install it first in that machine.

## If it does not work

| What happens                          | What to look at                                                                                           |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| It takes long and then fails          | The name or the port of the server, or a firewall. Try from that machine to reach the server and the port |
| The user or the password is refused   | With Google, use an app password and not that of the account. With Microsoft, see the notice above        |
| The certificate is not valid          | Write the name of the server and not its IP address. For a server of the company, install its authority   |
| The address of the sender is refused  | **From** must be of your domain, or the same as **User**                                                  |
| It works, but some people get nothing | They may not see the folder of the alarm, or their account is disabled                                    |

### It arrives as spam

Ask who manages your domain to look at its SPF, DKIM and DMARC records: they must include what sends the messages. Meanwhile, people can add the address to their contacts.

## The other email of the server

The invitations and the links to choose another password are sent by the server itself, with settings of its own in `/etc/lirays/settings.yaml`. The same mail server can be used. See [Server settings](/documentation/operation/server-settings#email).

## What is recorded

**Created** and **Changed** the notifier, with who and when, and without the password. Each alarm that is told leaves **Notification sent**, or **Notification that could not be sent** with the reason.

## Related pages

- [Notifications](/documentation/alarms/notifications).
- [Webhook](/documentation/alarms/webhook).
- [Problems](/documentation/operation/problems).
