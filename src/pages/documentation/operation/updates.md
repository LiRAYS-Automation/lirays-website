---

layout: ../../../layouts/Guide.astro
title: Updates
description: Go to a new version with a button or a command, also without internet, and go back if needed.
for: Whoever maintains the server
role: "In the web app, **Settings, notifications and backups**. With a command, a user of the computer who can use `sudo`"
time: 10 minutes
---

**A plant is never updated by itself.** The server looks once a day for a new version, and marks **Administration** when there is one. It tells nothing about the plant when it looks.

## Before you begin

- **The server stops for a moment**. Meanwhile, nobody sees the plant and no alarm is told. The equipment goes on with its own control.
- Tell the operators, and choose a quiet moment.
- Read what is new.
- Look at [Backups](/documentation/operation/backups): there has to be a recent one, in another place.

## From the web app

1. Go to **Administration**, **Updates**. It shows your version, and the new one with what it brings.
2. Choose **Update**, and write your password.
3. Wait. The page says how it goes, and loads again by itself.

The server downloads the version, **checks that it is ours** by its signature, makes a backup, installs it and starts it. If the new version does not work, **the one of before comes back by itself**, with its data.

**Check it.** In **Health**, look at the version and at the integrations. Open a view and a trend.

## With a command

In the computer of the server, it does the same:

```bash
sudo lirays-server update
```

To only know whether there is one:

```bash
sudo lirays-server update --check
```

## Without internet

The page sees that the server cannot reach the downloads, and says which files it needs.

1. In another computer, download the file of your system, such as `lirays-server-amd64.deb`, and `release.json`, which has its signature.
2. Copy both to one folder of the server.
3. In that folder:

```bash
sudo lirays-server update --file lirays-server-amd64.deb
```

## In a container

A container does not change itself. In the folder of `compose.yaml`:

```bash
docker compose pull
```

```bash
docker compose up -d
```

If `compose.yaml` names a version, write the new one first. Without internet, download `lirays-image-amd64.tar.gz` in another computer, copy it, and in the place of `pull`:

```bash
docker load --input lirays-image-amd64.tar.gz
```

The new version makes a backup when it starts, before it changes the data. To have one of your own too, choose **Make one now** in **Backups** first.

## Plant gateways

**Update the server first.** Then the gateways, from the server, without going to the plant and without internet there.

- **All of them**: in **Administration**, **Plant gateways**, choose **Update gateways**. They go one after another. If one fails, the rest stay as they are.
- **One**: choose it, and then **Update**.

The integrations of that gateway stop for a moment, and the [outputs of a Raspberry Pi](/documentation/equipment/raspberry-pi-pins) go to their safe value. Choose the moment.

If the gateway does not connect within 5 minutes with the new version, it goes back to the one before. A gateway of an older version goes on working with the new server, so there is no hurry.

If the server has no internet, the page gives the address of the file, such as `lirays-gateway-arm64.release`. Download it in another computer, and upload it there.

A gateway can refuse to be updated from the server. Then it is updated in its computer, with the same command as the server.

## Go back later

An update that does not work goes back by itself. If you find a problem days later, the way back is the backup that was made before the change, and **what happened since then is lost**.

1. Download the package of the version of before.
2. Stop the server, and install it:

```bash
sudo systemctl stop lirays
```

```bash
sudo apt install --allow-downgrades ./lirays-server-amd64.deb
```

3. Find the backup of before the change. Its name ends in `-upgrade`:

```bash
sudo lirays-server backup list
```

4. Restore it with that name, and start:

```bash
sudo lirays-server restore --replace --name NAME-OF-THE-BACKUP
```

```bash
sudo systemctl start lirays
```

On Red Hat, Rocky and Alma, the second one is `sudo dnf downgrade ./lirays-server-amd64.rpm`.

## Turn parts of it off

In `/etc/lirays/settings.yaml`:

```yaml
updates:
  check: false # not to look once a day
  from_web: false # only with the command
```

## What is recorded

Who asked for each update in the web app, to which version, and how it ended.

## Related pages

- [Backups](/documentation/operation/backups).
- [Plant gateways](/documentation/equipment/plant-gateways).
- [Problems](/documentation/operation/problems).
