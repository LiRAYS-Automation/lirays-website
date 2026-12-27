---

layout: ../../../layouts/Guide.astro
title: Plant gateways
description: Read equipment that is far from the server, without opening any port in the plant and without losing values when the connection fails.
for: Engineers and administrators
role: "**Plant gateways**, which the role Administrator has, and to be administrator of the computer of the plant"
time: 20 minutes
---

If the equipment is not in the network of the server, put a **plant gateway** next to it. It is a small computer, such as a Raspberry Pi or an industrial PC, with the same LiRAYS Scada installed in another way. It runs the integrations of that plant and sends the values to the server.

![The gateway opens the only connection, from the plant to the server](../../../guide/images/plant-gateways/gateway.svg)

- **It opens the connection, always.** The plant opens no port to the outside. The gateway only needs to reach the port 443 of the server.
- **It goes on working without connection.** It keeps the values in its disk, and gives them later with the time at which they were read.
- **It has nothing of its own.** Its settings come from the server, and there is nothing to configure in it nor to back up.

If the equipment is in the same network as the server, you do not need one.

## Add a gateway

### 1. Prepare its folder

In **Variables**, create the folder for that plant, such as `/north`. A gateway writes only inside its folder, and two gateways cannot share one.

### 2. Create it in the server

1. Go to **Administration**, **Plant gateways**, and choose **New gateway**. Open this page with the address that the plant will use, and not with `localhost`.
2. Fill in:

   | Field                        | What it is                                                                   | At first        |
   | ---------------------------- | ---------------------------------------------------------------------------- | --------------- |
   | Name                         | How you will know it, such as `north`                                        |                 |
   | Folder of its variables      | The one of the step before                                                   |                 |
   | Storage limit                | How much of its disk it can take while there is no connection                | 1 GB            |
   | Action when full             | **Drop the oldest**, or **Drop everything and start again**                  | Drop the oldest |
   | Allow to update it from here | Lets the server [update it](/documentation/operation/updates#plant-gateways) | On              |

3. Choose **Create and see its code**. The page shows a command with a code, which works once and for one hour.

### 3. Connect its computer

1. In the computer of the plant, install LiRAYS Scada with the same installer as in a server. See [Installation](/documentation/first-steps/installation). **Do not configure it as a server.**
2. Type there the command that the page gave you. It is like this one:

   ```sh
   sudo lirays-server init gateway --url https://scada.example.com --code K7QF-29XM --fingerprint 3A:9F:...
   ```

   The fingerprint lets it know that it talks to your server and not to another one, also when the certificate is not one that everybody trusts.

**Check it.** The page of the server says by itself that the gateway is connected. In its computer:

```sh
sudo lirays-server gateway status
```

### 4. Add its integrations

Create them in the server, in **Administration**, **Integrations**, as any other. In **Location**, choose the gateway. The driver runs there, next to the equipment.

What talks to the equipment of the plant, or controls it, goes in the gateway. What adds up several plants goes in the server.

## When the connection fails

|                          | What happens                                                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| In the plant             | The integrations go on reading, and what is calculated there goes on too. The values wait in the disk                                   |
| In the screens           | After 5 seconds, its variables become not reliable, with **No new data**                                                                |
| Writing to its equipment | It is refused at once. An order is never kept to be done later, because a late order can be dangerous                                   |
| When it is back          | First come the current values, so that people see the plant as it is. Then the past, which fills the history without raising old alarms |

1 GB keeps about 10 hours of 1,000 values per second, or 4 days of 100 values per second. If it fills up, the event **Values of the gateway were lost** says how many and of which hours.

To be told of a cut, define an alarm in the variable `connected` of `/$system/gateways/<name>`. See [Health](/documentation/operation/health).

## Common tasks

- **The computer broke.** Install another one. In the menu of the gateway, choose **Change its computer**, and use the new code there. The old computer stops working with it at once, and the integrations go on where they were.
- **Move an integration to another place.** Change its **Location**. The gateway must be connected, because it has to stop there first: a device never has two connections.
- **Update it.** See [Updates](/documentation/operation/updates#plant-gateways). A server works with older gateways for at least two years.
- **Remove it.** First remove its integrations, or take them to another place. Stop it in its computer with `sudo systemctl disable --now lirays`, then run `sudo lirays-server gateway leave`, and at last choose **Remove** in the server.

## Security

- The key that proves who the gateway is **is created in its computer and never leaves it**.
- The connection is encrypted, and the code of the registration works once and expires.
- Whoever takes the computer could only write values in the folder of that gateway. Choose **Remove**, or **Change its computer**, and its key stops working at once.

## What is recorded

**Created**, **Changed** and **Removed the gateway**, **Created a code for the gateway**, **The gateway joined** and **Started the update of the gateway**, with who and when. The operation events have each time that it connected or was lost.

## Related pages

- [Raspberry Pi pins](/documentation/equipment/raspberry-pi-pins), to use the pins of the gateway itself.
- [Container](/documentation/first-steps/container#a-plant-gateway), to run it with Docker.
- [Updates](/documentation/operation/updates#plant-gateways).
- [Security](/documentation/traceability/security).
