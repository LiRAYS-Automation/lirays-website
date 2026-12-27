---

layout: ../../../layouts/Guide.astro
title: Problems
description: What to look at first when something fails, and what to do in each case.
for: Whoever maintains the server, and engineers
role: "For the commands, a user of the computer who can use `sudo`"
---

## Look at this first

If the web app opens, **[Health](/documentation/operation/health)** says what fails. If it does not, in the computer of the server:

```bash
sudo lirays-server status
```

```bash
sudo lirays-server settings check
```

```bash
sudo journalctl -u lirays --since "1 hour ago"
```

Most of the times, one of them says what it is and what to do.

## The page does not open

| What you see                                     | What to do                                                                                                                                                        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The browser cannot connect                       | `sudo systemctl status lirays` says whether the server runs. If it does, open [port 443](/documentation/first-steps/installation#5-open-the-port) in the firewall |
| It opens with the address, and not with the name | The name is missing in the DNS of the network                                                                                                                     |
| It warns about the certificate                   | See [Certificate](/documentation/operation/certificate#if-something-goes-wrong)                                                                                   |
| **No connection** at the top                     | The computer lost the server. It connects again by itself. Meanwhile the values are marked as old                                                                 |

## The server does not start

| What the log says                   | What to do                                                                                                                                                                              |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The port is in use                  | Another web server has it. Stop it, or change `http.port`                                                                                                                               |
| Another process has the data folder | There is another `lirays-server` with the same folder. The message says which one                                                                                                       |
| A setting is not right              | `sudo lirays-server settings check` says the line                                                                                                                                       |
| It fails after an update            | An update that fails goes back by itself. If you installed the package by hand, install the one of before, or [go back](/documentation/operation/updates#go-back-later) with the backup |

## The values

| What you see                       | What to do                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| A value is not good                | Choose it. It says the reason, and [Values and their state](/documentation/variables/values-and-their-state) what to do with each one |
| All those of one equipment are bad | Open its [integration](/documentation/equipment/integrations). It has the error and the last messages                                 |
| All those of one plant are old     | Its gateway is not connected. See below                                                                                               |
| A value never changes              | Look at whether the point has the right address, and at the deadband of its history                                                   |
| A chart has a gap                  | The server or the equipment was off, or the disk was full. A gateway fills its gap when it connects                                   |

## The orders

| What you see                           | What to do                                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| The button does nothing, or is pale    | Your [role](/documentation/people/roles) does not write there, or the view is on a screen without an operator |
| The value goes back                    | The equipment did not take it. The [events](/documentation/history/events) say why                            |
| It says that the value is out of range | It is outside the limits of the variable                                                                      |

## The alarms

| What you see                    | What to do                                                                                                                                      |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| An alarm does not start         | Look at its [delay](/documentation/alarms/defining-alarms#margin-and-delays), and at whether it is shelved or out of service                    |
| It starts and ends all the time | Give it a return margin and a delay                                                                                                             |
| No email arrives                | Choose **Send a test** in the notifier. Then look at the [rule](/documentation/alarms/notifications#3-create-a-rule), and at the folder of spam |
| Nothing sounds                  | The browser asks for one press in the page before it lets it sound. Look also at **Turn on the sound**, at the top                              |

## The disk is full

1. Free some space. The server goes on by itself.
2. Shorten how long [each change](/documentation/operation/plant-settings#history-and-events) is kept, or give the history another disk with `storage.history_folder`.
3. Look at whether the backups are in the same disk, and [take them out](/documentation/operation/backups).

## A plant gateway is not connected

**It goes on working, and keeps the values.** In its computer:

```bash
sudo lirays-server gateway status
```

It says why. The usual reasons are the internet of the plant, a firewall that does not let it go out to port 443, or a server that changed its address.

## Nobody can log in

If nobody knows the password of an administrator:

```bash
sudo systemctl stop lirays
```

```bash
sudo lirays-server recover-access --email ana@example.com
```

```bash
sudo systemctl start lirays
```

In a container:

```bash
docker compose stop
```

```bash
docker compose run --rm lirays recover-access --email ana@example.com
```

```bash
docker compose up -d
```

## The computer broke

[Restore the last backup in another one](/documentation/operation/backups#restore-in-a-new-computer). You need the backups and their key.

## Ask for help

Write to [info@mail.lirays.com](mailto:info@mail.lirays.com). The free version comes without support, and we can help as paid work. Say what you did, what you expected and what happened, and add what these say. They have no passwords, but **read them before you send them**, because they have the names of your plant:

```bash
lirays-server --version
```

```bash
sudo lirays-server status
```

```bash
sudo lirays-server settings show
```

```bash
sudo journalctl -u lirays --since today
```

If you found a way for somebody to get in without permission, write to the same address, and do not publish it before we answer.

## Related pages

- [Health](/documentation/operation/health).
- [Server settings](/documentation/operation/server-settings).
