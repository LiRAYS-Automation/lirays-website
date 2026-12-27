---

layout: ../../../layouts/Guide.astro
title: Health
description: See how the server is, and be told before a full disk or an old backup becomes a problem.
for: Administrators, and whoever maintains the server
role: To view the whole plant
time: 10 minutes
---

The server watches itself. What it knows of itself is in the page **Health**, and the important things have **alarms from the first day**.

![The page Health, when everything works](../../../guide/images/health/page.png)

## What the page says

At the top, one sentence sums it up: **Everything works**, **It works, but something needs attention**, or **Something essential does not work**.

| Part           | What it has                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Server         | The days that the certificate has left, the free disk, who is connected, since when it runs, and its version           |
| Log of changes | How long it takes to store a change. It is almost only the disk: tens of milliseconds are normal, and hundreds are not |
| History        | How far it is behind the values. Some seconds are normal                                                               |
| Integrations   | Each one, and whether it works. Choose one to see its error and its last messages                                      |
| Plant gateways | Whether each one is connected, its version, and how full its buffer is                                                 |
| Notifiers      | Whether the emails and the webhooks go out                                                                             |

## The alarms of the server

What the server knows of itself are variables too, in the folder `/$system`. So they have [trends](/documentation/history/trends), and can be in a [view](/documentation/views/view-editor).

| Variable                    | When there is an alarm                                                     | Priority           |
| --------------------------- | -------------------------------------------------------------------------- | ------------------ |
| `server/disk_free`          | Less than 10 % free                                                        | High               |
| `log/size`                  | Its log is at 80 % of its limit, because the history does not keep up      | High               |
| `backups/age`               | 26 hours without a good backup                                             | High               |
| `backups/key_saved`         | Nobody has kept [the key](/documentation/operation/backups#2-keep-the-key) | Low                |
| `server/cert_days_left`     | 14 days left of the certificate, and again at 3                            | Low, and then high |
| `integrations/<name>/state` | An integration fails for a minute                                          | Medium             |
| `gateways/<name>/connected` | A gateway is not connected for 2 minutes                                   | Medium             |
| `notifiers/<name>/state`    | Notifications do not go out                                                | Medium             |
| `historian/behind`          | The history is 15 minutes behind                                           | Medium             |

In **Alarms**, some of them say it in words, such as **The gateway wells is disconnected**, **The integration Boiler is failing**, **The notifier Plant mail is failing** and **Nobody has kept the key of the backups**.

**Be sure that somebody is told.** Make a [rule of notification](/documentation/alarms/notifications#3-create-a-rule) for the folder `/$system`, to whoever maintains the server.

An alarm about a notifier cannot arrive by that same notifier. If you can, have two.

## If the whole computer goes down

A server without power cannot tell anybody. Somebody from outside has to notice that it is quiet.

1. Create a check in a service that waits for a call each minute, such as [Healthchecks.io](https://healthchecks.io), or [Uptime Kuma](https://github.com/louislam/uptime-kuma) in a computer of your own. It gives you an address.
2. Write it in `/etc/lirays/settings.yaml`:

```yaml
heartbeat:
  url: https://hc-ping.com/your-number
```

3. Restart the server:

```bash
sudo systemctl restart lirays
```

**Check it.** The service says that the calls arrive. Stop the server for some minutes, and it tells you.

The server only calls that address. It sends nothing of the plant.

## From a terminal

In the computer of the server:

```bash
sudo lirays-server status
```

It ends with an error if the server does not answer, so it is good for a script. From another computer, `lirays status`.

## The log of the process

It says what the program does inside: how it starts, what fails and why.

```bash
sudo journalctl -u lirays -f
```

To see more while you look for a problem, until the next start:

```bash
sudo lirays-server log-level debug
```

**Who did what in the plant is not there.** That is in [Events](/documentation/history/events).

## Related pages

- [Prometheus and Grafana](/documentation/operation/prometheus-and-grafana), if you watch many servers.
- [Problems](/documentation/operation/problems).
- [Notifications](/documentation/alarms/notifications).
