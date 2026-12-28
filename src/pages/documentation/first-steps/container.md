---

layout: ../../../layouts/Guide.astro
title: Container
description: Run the server, or a plant gateway, with Docker or Podman.
for: Whoever prepares the server and knows Docker
role: A user of the computer who can use Docker
time: 15 minutes
---

The image works on Intel, AMD and ARM of 64 bits, runs without being root, and keeps everything in one volume. If you do not use containers already, [the package](/documentation/first-steps/installation) is simpler and updates itself with a button.

## 1. Get the file

In [Download](/download), fill in the form, and you get by email the link to the page with the files. Choose **Docker**, and download `compose.yaml` to a folder of its own, such as `lirays`.

## 2. Read the license

```bash
docker run --rm ghcr.io/lirays-automation/lirays-server license
```

## 3. Prepare it

In `compose.yaml`, change what is after each arrow:

| Variable                  | What to write                                                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `LIRAYS_TLS_NAMES`        | **Every name and address** with which people will open the server, with commas between them. The certificate is good only for these |
| `LIRAYS_INIT_ACCEPT_EULA` | `yes`, when you have read the license                                                                                               |
| `LIRAYS_INIT_PLANT_NAME`  | The name of the plant                                                                                                               |
| `LIRAYS_INIT_TIME_ZONE`   | Its time zone, such as `America/New_York`                                                                                           |
| `LIRAYS_INIT_ADMIN_EMAIL` | The email of the first administrator                                                                                                |
| `LIRAYS_BACKUPS_TARGET`   | Where the backups go. See [below](#the-backups)                                                                                     |

Write the password of the first administrator, of at least 12 characters, in the file `admin_password.txt`, next to it.

## 4. Start it

```bash
docker compose up -d
```

```bash
docker compose logs
```

The log shows the address and the fingerprint of the server.

## 5. Keep the key of the backups

**Without it, nobody can open a backup.** Keep it away from this computer:

```bash
docker compose exec lirays lirays-server backup key
```

When you have kept it:

```bash
docker compose exec lirays lirays-server backup key --saved
```

## 6. Log in

Open one of the addresses of `LIRAYS_TLS_NAMES` and log in. The browser warns about the certificate, which is expected. [Certificate](/documentation/operation/certificate) solves it.

Then **delete `admin_password.txt`** and the lines of `compose.yaml` that name it. The variables that begin with `LIRAYS_INIT_` are only for the first time.

**Check it.** In **Health**, the page says **Everything works**.

## The settings

Each [setting of the server](/documentation/operation/server-settings) has a variable. For example, `http.port` is `LIRAYS_HTTP_PORT`. After a change:

```bash
docker compose up -d
```

## The backups

By default they are in the same volume, which does not help if the disk breaks. Mount another disk or a folder of the network:

```yaml
services:
  lirays:
    volumes:
      - lirays:/var/lib/lirays
      - /mnt/backups:/backups
    environment:
      LIRAYS_BACKUPS_TARGET: /backups
```

The folder has to belong to the user of the container:

```bash
sudo chown 65532 /mnt/backups
```

To **restore** one, with the container stopped, an empty volume, and the key in `key.txt` in the folder of the backups:

```bash
docker compose run --rm lirays restore /backups --accept-eula --key-file /backups/key.txt
```

## The certificate of the plant

To install it in the screens, copy it out of the container:

```bash
docker compose cp lirays:/var/lib/lirays/certificates/authority.crt lirays.crt
```

## Update it

```bash
docker compose pull
```

```bash
docker compose up -d
```

If `compose.yaml` names a version, such as `lirays-server:1.0.0`, change it first. See [Updates](/documentation/operation/updates#in-a-container).

## Good to know

- **The volume is the plant.** It has the data and the keys. Never use it for two containers at once: the second one does not start.
- **Do not delete it.** `docker compose down` keeps it. `docker compose down --volumes` deletes the plant.
- **The port.** If the system does not let a container without root open port 443, such as in some versions of Podman, write another one in `LIRAYS_HTTP_PORT`, and change `ports` too.

## A plant gateway

It goes in the same way, with `compose.gateway.yaml`, in the computer of the plant.

1. In the web app, [add the gateway](/documentation/equipment/plant-gateways). It gives you a code, which works once and for an hour.
2. In `compose.gateway.yaml`, write:

| Variable                            | What to write                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| `LIRAYS_NODE_NAME`                  | A name for this computer                                                       |
| `LIRAYS_GATEWAY_SERVER_URL`         | The address of the server                                                      |
| `LIRAYS_GATEWAY_SERVER_FINGERPRINT` | The fingerprint of the server, if this computer does not trust its certificate |
| `LIRAYS_INIT_ACCEPT_EULA`           | `yes`, when you have read the license                                          |
| `LIRAYS_INIT_CODE`                  | The code                                                                       |

3. Start it:

```bash
docker compose -f compose.gateway.yaml up -d
```

**Check it.** In **Administration**, **Plant gateways**, it says that it is connected.

It uses the network of the computer, so that it reaches the equipment as the computer does.

## Related pages

- [Installation](/documentation/first-steps/installation).
- [Backups](/documentation/operation/backups).
- [First plant](/documentation/first-steps/first-plant).
