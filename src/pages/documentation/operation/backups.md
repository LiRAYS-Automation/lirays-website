---

layout: ../../../layouts/Guide.astro
title: Backups
description: Put the backups in a safe place, keep their key, and restore the plant in another computer.
for: Whoever maintains the server
role: "To see them, **Settings, notifications and backups**. To restore them, a user of the computer who can use `sudo`"
time: 15 minutes
---

Every night at 2:00, the server makes a backup of **everything**: the settings, the users, the variables, the views, the events and the history. It does not stop meanwhile. It keeps those of 7 days and of 4 weeks. Each one copies only what is new in the history, so it takes little.

But at first, **they are in the same disk as the plant**. Do these three things before you depend on it.

## 1. Put them in another place

### In another disk or a folder of the network

Mount it in the system so that it is there at each start, let the server write in it, and give it in `/etc/lirays/settings.yaml`:

```bash
sudo chown lirays: /mnt/backups
```

```yaml
backups:
  target: /mnt/backups
```

### In a storage with S3

Such as that of Amazon, or one of your own with MinIO:

```yaml
backups:
  target: s3://my-bucket/plant
  s3_endpoint: https://minio.example.com:9000
  s3_region: us-east-1
  s3_access_key: AKIA...
  s3_secret_key: ...
```

With Amazon, leave out `s3_endpoint`.

Then restart:

```bash
sudo lirays-server settings check
```

```bash
sudo systemctl restart lirays
```

## 2. Keep the key

The backups are encrypted. **Without their key nobody can open them, not even us.** If the disk breaks and the key was only there, the backups are of no use.

```bash
sudo lirays-server backup key
```

Keep it in a manager of passwords, or on paper in a safe. Then say that you have it, and the server stops reminding you:

```bash
sudo lirays-server backup key --saved
```

## 3. Try one

```bash
sudo lirays-server backup now
```

```bash
sudo lirays-server backup check
```

`check` reads a whole backup and says whether it can be restored, without changing anything. Better still, once a year, restore one in another computer.

## See them

In **Administration**, **Backups**, there is each one, with its date, its reason and its size. **Make one now** makes another.

![The backups, with the reminder of the key](../../../guide/images/backups/list.png)

| Reason            | When it was made                                         |
| ----------------- | -------------------------------------------------------- |
| Nightly           | Every night                                              |
| Manual            | Somebody asked for it                                    |
| Before an upgrade | Before a [new version](/documentation/operation/updates) |
| Before an import  | Before a plant was put in the place of this one          |

**If they fail, there is an alarm.** `/$system/backups/age` has the hours since the last good one, with an alarm of high priority at 26. Be sure that [somebody is told](/documentation/alarms/notifications).

## Restore in a new computer

1. [Install the package](/documentation/first-steps/installation), and **do not run** `init`.
2. Let the new computer reach the backups, and write their key in a file, such as `key.txt`.
3. Restore the newest one:

```bash
sudo lirays-server restore /mnt/backups --key-file key.txt
```

4. Delete `key.txt`.

For another one, `sudo lirays-server backup list` shows their names, and `--name` chooses.

**Check it.** Log in with your user of always, and look at a view and at a trend.

If the server has the same address as before, the plant gateways connect by themselves, and give what they have kept. The rest of what happened after the backup is lost.

> **Never leave the two servers on at the same time.** Both would give orders to the same equipment.

## Go back in the same computer

It undoes everything since the backup, for everybody.

```bash
sudo systemctl stop lirays
```

```bash
sudo lirays-server restore --replace
```

```bash
sudo systemctl start lirays
```

What there was is not deleted. It stays in `/var/lib/lirays/replaced` until the next time.

If you only want to undo a change of a variable or of a view, do not restore. [Events](/documentation/history/events) has what it was before.

## Take the plant to another server

In **Backups**, **Export the plant** makes one file with everything, with a password that you choose. **Import a plant**, in the other server, puts it **in the place of what that one has**, after a backup.

It serves to move from a test server to the real one, or to keep a copy of a plant before you hand it over. The file has the accounts and the keys of the equipment: treat it as a key. For very large plants, `lirays tenant export` in the [command line](/documentation/programs/command-line) is better.

## Change the time or how many are kept

```yaml
backups:
  time: "03:30"
  daily_kept: 14
  weekly_kept: 8
```

## In a container

The commands are in [Container](/documentation/first-steps/container#the-backups).

## What is recorded

Each backup that somebody asks for, each export and each import, with who did it. Those that fail are in **Alarms and system**.

## Related pages

- [Updates](/documentation/operation/updates), which make a backup first.
- [Audit trail](/documentation/traceability/audit-trail), which goes in the backups.
- [Health](/documentation/operation/health).
