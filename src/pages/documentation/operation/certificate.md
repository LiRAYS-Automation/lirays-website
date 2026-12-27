---

layout: ../../../layouts/Guide.astro
title: Certificate
description: End the warning of the browser, with the certificate of the plant, one of your company, or Let's Encrypt.
for: Whoever maintains the server and the computers of the plant
role: A user of the computer of the server who can use `sudo`
time: 15 minutes
reviewed: 27 December 2026
---

Everything goes encrypted, always. The certificate says to the browser that the server is who it says to be. When the browser does not know who signed it, it warns.

There are three ways, and one setting, `tls.certificate`, chooses:

|                           | Who signs it  | Needs the internet           | What to do in each screen                   |
| ------------------------- | ------------- | ---------------------------- | ------------------------------------------- |
| `local`, the one at first | The server    | No                           | Install one file, once                      |
| `files`                   | Your company  | No                           | Nothing, if they trust your company already |
| `acme`                    | Let's Encrypt | Yes, and port 443 open to it | Nothing                                     |

**Which one?** If your company has its own authority, `files`. If the server has a public name and is open to the internet, `acme`. For everything else, `local`.

## The names

A certificate is good **only for the names that it has**. Write every name and address with which people open the server, in `/etc/lirays/settings.yaml`:

```yaml
tls:
  names: scada.example.com, 192.168.1.10
```

```bash
sudo systemctl restart lirays
```

With `local`, the server signs another certificate with the new names. The screens that already trust it need nothing.

## The certificate of the plant

The server has an authority of its own. Each computer, tablet and phone has to trust it, **once**. The certificate of the server is renewed by itself, and the screens do not notice.

### 1. Take the file

In the computer of the server:

```bash
sudo cp /var/lib/lirays/certificates/authority.crt ./lirays.crt
```

```bash
sudo chown "$USER" lirays.crt
```

Take it to each screen with a USB memory, with the shared folder of the company, or with the tool with which you manage the computers. It is not a secret. But take it by a way that you trust: whoever changes it for theirs could pose as the server.

### 2. Install it

#### Windows

1. Open the file, and choose **Install Certificate**.
2. Choose **Local Machine**, and **Next**.
3. Choose **Place all certificates in the following store**, **Browse**, and **Trusted Root Certification Authorities**.
4. Choose **Next**, and **Finish**.

It is the one for Chrome, Edge and Firefox. In many computers at once, a policy of the domain does it.

#### macOS

1. Open **Keychain Access**, and choose the keychain **System**.
2. Drag the file to it, and write the password of an administrator.
3. Open the certificate with two clicks, open **Trust**, and choose **Always Trust** when using it.

See [the guide of Apple](https://support.apple.com/guide/keychain-access/change-the-trust-settings-of-a-certificate-kyca11871/mac).

#### iPhone and iPad

1. Send the file to the device, and open it. It says that a profile was downloaded.
2. In **Settings**, open the downloaded profile, and install it.
3. Go to **General**, **About**, **Certificate Trust Settings**, and turn it on. Without this step, it still warns.

See [the guide of Apple](https://support.apple.com/en-us/102390).

#### Android

In the settings of security, look for **Encryption & credentials**, **Install a certificate**, **CA certificate**, and choose the file. The names change with each brand.

#### Linux

On Debian and Ubuntu:

```bash
sudo cp lirays.crt /usr/local/share/ca-certificates/
```

```bash
sudo update-ca-certificates
```

On Red Hat, Rocky and Alma, copy it to `/etc/pki/ca-trust/source/anchors/` and run `sudo update-ca-trust`.

It is enough for the programs. Chrome and Firefox on Linux have a list of their own: import the file in their settings, in the part of the certificates, as an **authority**.

#### Firefox

On Windows and macOS it uses those of the system. If it still warns, look in its settings for **Allow Firefox to automatically trust third-party root certificates you install**.

### 3. Check it

Close the browser and open it again. The address of the server opens without a warning.

## A certificate of your company

Ask whoever manages the authority for a certificate **for a web server**, with every name in it. They give you two files, in the format PEM:

- The certificate, followed by those of the authorities in between, in one file.
- Its private key, without a password.

```yaml
tls:
  certificate: files
  certificate_path: /etc/lirays/plant.crt
  key_path: /etc/lirays/plant.key
```

Let only the server read the key:

```bash
sudo chown lirays: /etc/lirays/plant.crt /etc/lirays/plant.key
```

```bash
sudo chmod 600 /etc/lirays/plant.key
```

```bash
sudo lirays-server settings check
```

```bash
sudo systemctl restart lirays
```

**When it is renewed**, put the new files in the same place. It takes less than a minute, without a restart. The server does not renew it: **an alarm warns 14 days before it ends**, and another one 3 days before.

## Let's Encrypt

It is a free authority that every browser trusts. It needs:

- A public name, such as `scada.example.com`, that leads to the server.
- Port **443** of the server open to the internet, because Let's Encrypt comes in to check that the name is yours.

> **Think before you open a plant to the internet.** If the server is not already there for another reason, one of the other two ways is better. See [Security](/documentation/traceability/security).

```yaml
tls:
  certificate: acme
  names: scada.example.com
```

```bash
sudo systemctl restart lirays
```

It is ready in less than a minute, and is renewed by itself. With this setting you accept the [terms of Let's Encrypt](https://letsencrypt.org/repository/).

**Check it.** The page opens without a warning, also in a phone. If not, the log says why:

```bash
sudo journalctl -u lirays --since "10 minutes ago"
```

Do not use addresses such as `192.168.1.10` in `names` with this way. It is only for public names.

## The programs

The [SDKs and the command line](/documentation/programs/program-accounts) trust what the computer trusts. If it does not trust the server, they can know it by its **fingerprint**, which `init` showed in the installation and the log shows at each start.

## If something goes wrong

| What the browser says          | What to do                                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------- |
| It does not know who signed it | Install the authority in that computer                                                         |
| The name is not right          | Add to `tls.names` the name that you wrote in the browser                                      |
| It has expired                 | With `files`, put the new one. With the others, look at the log and at the clock of the server |

## Related pages

- [Server settings](/documentation/operation/server-settings).
- [Security](/documentation/traceability/security).
- [Health](/documentation/operation/health).
