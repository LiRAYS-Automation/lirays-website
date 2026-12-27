---

layout: ../../../layouts/Guide.astro
title: Server settings
description: The settings of the computer, in a file, with all their names and what each one does.
for: Whoever maintains the server
role: A user of the computer who can use `sudo`
time: 10 minutes
---

They say how the program works in that computer: its port, its certificate, its folders. They are in the file `/etc/lirays/settings.yaml`, and count when the server starts. Those of the plant, which are changed in the web app, are in [Plant settings](/documentation/operation/plant-settings).

For safety, they can be seen in the web app, in **Administration**, **Settings**, **Server**, but only changed in the computer. That page says the value of each one and **where it comes from**.

## Change one

1. Open the file:

```bash
sudo nano /etc/lirays/settings.yaml
```

2. Write the setting under its section. The name `http.port` is written like this:

```yaml
http:
  port: 8443
```

3. Check it. It says the line of each mistake:

```bash
sudo lirays-server settings check
```

4. Restart:

```bash
sudo systemctl restart lirays
```

**Check it.** `sudo lirays-server settings show` says each value in use and where it comes from.

Write only what is different from the default. `/usr/share/lirays/settings.default.yaml` has all of them explained.

### With variables of the environment

Each setting has a variable, which wins over the file. `http.port` is `LIRAYS_HTTP_PORT`. It is the way in a [container](/documentation/first-steps/container).

A secret can be in a file of its own: `LIRAYS_EMAIL_PASSWORD_FILE` has the path of the file with the password.

### How they are written

Times as `30s`, `5m`, `6h` or `7d`. Sizes as `500MB` or `20GB`, or as a part of the disk, such as `70%`.

## Network

| Setting                | Default   | What it does                                                                                                  |
| ---------------------- | --------- | ------------------------------------------------------------------------------------------------------------- |
| `http.address`         | `0.0.0.0` | The address of this computer where it listens. The default is all of them. Give one to serve a single network |
| `http.port`            | `443`     | The port for everything                                                                                       |
| `http.public_address`  |           | The address that people write, when a proxy changes it                                                        |
| `http.trusted_proxies` |           | The proxies in front of the server, which are believed when they say for whom they ask                        |
| `http.allowed_sites`   |           | [Your own sites](/documentation/programs/pages-of-another-site) whose pages may use this server               |
| `http.docs`            | `false`   | The page that describes the [REST API](/documentation/programs/rest-api), in `/docs`                          |

## Certificate

[Certificate](/documentation/operation/certificate) explains them.

| Setting                                | Default                  | What it does                                                 |
| -------------------------------------- | ------------------------ | ------------------------------------------------------------ |
| `tls.certificate`                      | `local`                  | Who signs it: `local`, `files` or `acme`                     |
| `tls.names`                            | The name of the computer | The names and addresses with which people open the server    |
| `tls.certificate_path`, `tls.key_path` |                          | Your certificate and its key, with `files`                   |
| `tls.acme_directory`                   | Let's Encrypt            | The authority, with `acme`                                   |
| `tls.acme_email`                       |                          | The email that the authority has                             |
| `tls.acme_authority_path`              |                          | The certificate of an authority of your company, with `acme` |

## Email

The mail server that sends the **invitations** and the links to choose another password. Without it, administrators give those links by hand. The emails of the alarms are apart, in their [notifier](/documentation/alarms/email).

```yaml
email:
  server: smtp.example.com
  user: scada@example.com
  password: ...
  from: scada@example.com
```

| Setting                        | Default        | What it does                                     |
| ------------------------------ | -------------- | ------------------------------------------------ |
| `email.server`                 |                | The mail server (SMTP)                           |
| `email.security`               | `starttls`     | `starttls`, `tls` or `none`                      |
| `email.port`                   | The usual one  | 587 for `starttls`, 465 for `tls`, 25 for `none` |
| `email.user`, `email.password` |                | If the mail server asks for them                 |
| `email.from`                   |                | The address that they come from                  |
| `email.from_name`              | `LiRAYS Scada` | The name of the sender                           |

**Check it.** [Invite a user](/documentation/people/users) with an address of yours. The page on [email](/documentation/alarms/email) says what Gmail and Microsoft 365 ask for.

## Backups

[Backups](/documentation/operation/backups) explains them.

| Setting                                                              | Default                | What it does                      |
| -------------------------------------------------------------------- | ---------------------- | --------------------------------- |
| `backups.enabled`                                                    | `true`                 | One every day                     |
| `backups.target`                                                     | In the data folder     | A folder, or `s3://bucket/folder` |
| `backups.time`                                                       | `02:00`                | When                              |
| `backups.daily_kept`, `backups.weekly_kept`                          | `7`, `4`               | How many days and weeks are kept  |
| `backups.key_path`                                                   | Next to the master key | The file with their key           |
| `backups.s3_endpoint`, `s3_region`, `s3_access_key`, `s3_secret_key` |                        | The storage with S3               |

## Updates

| Setting            | Default | What it does                                                           |
| ------------------ | ------- | ---------------------------------------------------------------------- |
| `updates.check`    | `true`  | Looks once a day for a [new version](/documentation/operation/updates) |
| `updates.from_web` | `true`  | Lets an administrator update from the web app                          |

## Watching the server

| Setting                                     | Default          | What it does                                                                                                        |
| ------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| `heartbeat.url`                             |                  | An address that it calls each minute. See [Health](/documentation/operation/health#if-the-whole-computer-goes-down) |
| `telemetry.metrics`                         | `false`          | Figures for [Prometheus](/documentation/operation/prometheus-and-grafana)                                           |
| `telemetry.management_address`              | `127.0.0.1:9464` | Where those figures are, and whether it is alive and ready                                                          |
| `telemetry.traces_endpoint`, `traces_share` | None, `100%`     | An OpenTelemetry collector that gets traces, and which part of them                                                 |
| `logging.level`                             | `info`           | `error`, `warn`, `info`, `debug` or `trace`                                                                         |
| `logging.format`                            | `text`           | `text`, or `json` for a collector                                                                                   |
| `logging.output`                            | `auto`           | Where the log of the process goes. The default is the journal of the system                                         |
| `logging.file_size`, `files_kept`           | `50MB`, `5`      | When it goes to files                                                                                               |

## Disk

| Setting                                       | Default            | What it does                                                                         |
| --------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `storage.data_folder`                         | `/var/lib/lirays`  | Where everything is. Always a local disk                                             |
| `storage.history_folder`                      | In the data folder | Another disk for the history, such as a larger one                                   |
| `storage.history_disk_limit`                  | `70%`              | The most that the history may use. Then it deletes the oldest                        |
| `storage.log_window`                          | `6h`               | How long each change stays in the log of the plant                                   |
| `storage.log_warning_size`, `log_hard_limit`  | `10%`, `20%`       | When it warns that the log grows, and when it cuts it so that the disk does not fill |
| `storage.snapshot_interval`, `snapshots_kept` | `5m`, `3`          | How often the whole state is saved. More often makes a start faster                  |

## Others

| Setting                                      | Default                  | What it does                                                                                         |
| -------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `node.mode`                                  |                          | `server` or `gateway`. `init` writes it                                                              |
| `node.name`                                  | The name of the computer | The name of this server in the web app and in the figures                                            |
| `secrets.master_key_path`                    | `/etc/lirays/master.key` | The key that encrypts the passwords of the equipment. Keep a copy, apart from the backups            |
| `gateway.server_url`, `server_fingerprint`   |                          | The server of a [plant gateway](/documentation/equipment/plant-gateways). `init gateway` writes them |
| `realtime.batch_interval`                    | `10ms`                   | How often the changes are stored and sent, all together                                              |
| `realtime.storage_timeout`                   | `2s`                     | How long the disk can take before the server warns and refuses writes                                |
| `realtime.waiting_limit`, `subscriber_queue` | `64MB`, `10000`          | How much can wait for a slow disk or a slow client                                                   |

Those of `realtime` and `storage` are good for almost everybody. Change them only with a reason.

## Related pages

- [Plant settings](/documentation/operation/plant-settings).
- [Problems](/documentation/operation/problems).
