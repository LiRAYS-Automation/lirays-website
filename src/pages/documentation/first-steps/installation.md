---

layout: ../../../layouts/Guide.astro
title: Installation
description: Install the server in Linux, check that the file is ours, prepare it, and log in for the first time.
for: Whoever prepares the server
role: A user of the computer who can use `sudo`
time: 15 minutes
---

Look first at the [requirements](/documentation/first-steps/requirements). To install it in Docker, go to [Container](/documentation/first-steps/container).

## 1. Get the file

In [Download](/download), fill in the form, and you get by email the link to the page with the files. Choose the system and the processor, and it gives you the command.

If you do not know the processor:

```bash
uname -m
```

`x86_64` is `amd64`, and `aarch64` is `arm64`.

**Without internet in the server**, download the file in another computer, and take it with a USB memory or with `scp`.

## 2. Check that it is ours

It is optional, and worth it when the file came by a long way. Next to the files there are `SHA256SUMS`, with the fingerprint of each one, `SHA256SUMS.asc`, with our signature, and `lirays.asc`, our key. With the four files in the same folder:

```bash
gpg --import lirays.asc
```

```bash
gpg --verify SHA256SUMS.asc SHA256SUMS
```

```bash
sha256sum --check --ignore-missing SHA256SUMS
```

The second one says `Good signature`. It also warns that the key is not certified by somebody that you trust, which is normal. The third one says `OK` next to the name of the file.

## 3. Install the package

In the folder of the file. On Debian, Raspberry Pi OS and Ubuntu:

```bash
sudo apt install ./lirays-server-amd64.deb
```

On Red Hat, Rocky and Alma:

```bash
sudo dnf install ./lirays-server-amd64.rpm
```

On another Linux:

```bash
tar -xzf lirays-server-amd64.tar.gz
```

Then enter the folder that it made, and run `sudo ./install.sh`.

With ARM, the names have `arm64` in the place of `amd64`. Nothing starts yet, and nothing listens on the network.

## 4. Prepare the server

```bash
sudo lirays-server init
```

It shows the **license**. Read it and accept it. Then it asks these questions. When there is an answer in brackets, Enter accepts it.

| Question                                                     | What to answer                                                                                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Name of the plant or company**                             | As people will see it                                                                                                                  |
| **Time zone of the plant**                                   | It says when the days of the reports begin. It suggests that of the computer                                                           |
| **Names and addresses by which people will open the server** | Every one, with commas between them. It suggests the name and the address of the computer. See [below](#the-names-and-addresses)       |
| **Port**                                                     | `443`, unless another program of the computer has it. With another port, people have to write it in the address                        |
| **Folder for the data**                                      | `/var/lib/lirays`, or a folder of another disk of the computer. Never one inside `/home`, which the server cannot open                 |
| **Email of the first administrator**                         | The one to log in with                                                                                                                 |
| **Name of the first administrator**                          | As the others will see it, also in the [audit trail](/documentation/traceability/audit-trail). Write that of the person, such as `Ana` |
| **Password**, twice                                          | At least 12 characters. Nothing appears while you write it                                                                             |

At the end it starts the server. From now on, it starts by itself with the computer.

### The names and addresses

They go in the certificate of the server, which is **good only for them**. If somebody opens the server with another one, the browser warns, also in a screen that trusts the certificate.

What you write takes the place of what it suggests, so write all of them: the name that your network gives to the server, if it has one, and its address.

```text
scada.example.com, 192.168.1.10
```

If you use the address, give the computer one that does not change. To add a name later, change `tls.names` in the settings. See [Certificate](/documentation/operation/certificate#the-names).

### Keep what it shows at the end

| What                                 | For what                                                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **The address**                      | To open it in the browser                                                                                                 |
| **The fingerprint** of the server    | Programs that do not trust its certificate compare it the first time                                                      |
| **The key of the backups**           | **Without it, nobody can open a backup**, not even us. Keep it away from this computer, such as in a manager of passwords |
| **The master key**, which is a file  | It encrypts the passwords of the equipment. Copy `/etc/lirays/master.key` to a safe place, apart from the backups         |
| **The certificate**, which is a file | To [install it in each screen](/documentation/operation/certificate), so that the browser does not warn                   |

## 5. Open the port

If the computer has a firewall, open port 443, or the one that you chose. On Ubuntu:

```bash
sudo ufw allow 443/tcp
```

On Red Hat, Rocky and Alma:

```bash
sudo firewall-cmd --permanent --add-service=https
```

```bash
sudo firewall-cmd --reload
```

## 6. Log in

1. Open the address in the browser of another computer.
2. The browser warns that it does not know the certificate. It is expected, because the server made it itself. Go on for now. [Certificate](/documentation/operation/certificate) solves it.
3. Log in with the email and the password of the administrator.

**Check it.** In **Health**, the page says **Everything works**. In the computer of the server:

```bash
sudo lirays-server status
```

## Before the plant depends on it

- [ ] [The certificate](/documentation/operation/certificate), so that no browser warns.
- [ ] [The backups in another disk](/documentation/operation/backups), and their key kept away.
- [ ] [The mail server](/documentation/operation/server-settings#email), to send invitations.
- [ ] A [user](/documentation/people/users) for each person, and a second administrator.
- [ ] [Who is told of the alarms](/documentation/alarms/notifications), also of those of the server.
- [ ] Who warns you [if the whole computer goes down](/documentation/operation/health#if-the-whole-computer-goes-down).

## Install without questions

To prepare many computers with a script, give each answer as an option. The password goes in a file, and never in the command:

```bash
sudo lirays-server init --accept-eula --plant-name "Water plant" --time-zone America/New_York --admin-email ana@example.com --admin-name Ana --admin-password-file password.txt --names scada.example.com,192.168.1.10
```

In `--names` go the same names and addresses as in the question. What you leave out takes its usual answer. `lirays-server init --help` has all of them. `--accept-eula` means that you have read the license, which `lirays-server license` shows.

## Where everything is

|                                      |                                           |
| ------------------------------------ | ----------------------------------------- |
| Settings                             | `/etc/lirays/settings.yaml`               |
| All the settings with their defaults | `/usr/share/lirays/settings.default.yaml` |
| Data                                 | `/var/lib/lirays`                         |
| Service                              | `lirays`, with the user `lirays`          |
| Log of the process                   | `sudo journalctl -u lirays`               |

## If it does not start

```bash
sudo systemctl status lirays
```

The usual reasons are that another program has the port 443, or that a setting has a mistake. See [Problems](/documentation/operation/problems).

## Remove it

```bash
sudo apt remove lirays-server
```

Or `sudo dnf remove lirays-server`. It removes the program and **leaves the settings and the data**. If you install it again, the plant is there.

To delete the plant too, for ever and without a way back, delete `/etc/lirays` and `/var/lib/lirays`.

## Related pages

- [First plant](/documentation/first-steps/first-plant).
- [Updates](/documentation/operation/updates).
- [Plant gateways](/documentation/equipment/plant-gateways), which use the same package.
