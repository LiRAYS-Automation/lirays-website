---

layout: ../../../layouts/Guide.astro
title: Requirements
description: The computer, the system, the network and the browsers that LiRAYS Scada needs.
for: Whoever prepares the computer and the network
role: None in particular
time: 5 minutes
---

## The computer

| Use                                                      | Recommended                                            |
| -------------------------------------------------------- | ------------------------------------------------------ |
| One plant                                                | Raspberry Pi 4 or 5 with 4 GB, or similar, with an SSD |
| Several plants, or a very large one                      | 4 processors, 8 GB of memory and 100 GB of SSD         |
| [Plant gateway](/documentation/equipment/plant-gateways) | Raspberry Pi with 2 GB, or an industrial computer      |

- **Use an SSD**, and not an SD card. A card can stop for seconds, and wears out with so many writes.
- **The processor** has 64 bits, of Intel, AMD or ARM.
- A virtual machine is good too, if its disk is fast and it is not paused.

[Tested sizes](/documentation/operation/tested-sizes) has what we measured in small and large computers.

### How much disk

Each change of a value takes from 1.5 to 8 bytes in the history. A plant with 1,000 changes each second fills from 0.13 to 0.7 GB each day. Each change is kept for 90 days at first, so it would be from 12 to 63 GB. The summaries that are kept for years take much less.

If the disk fills up, the history deletes what is oldest and does not stop the plant. How long each thing is kept is changed in [Plant settings](/documentation/operation/plant-settings).

## The system

| System                    | Version             | File                                              |
| ------------------------- | ------------------- | ------------------------------------------------- |
| Debian, Raspberry Pi OS   | 12 or later         | `.deb`                                            |
| Ubuntu                    | 22.04 or later      | `.deb`                                            |
| Red Hat, Rocky, Alma      | 9 or later          | `.rpm`                                            |
| Other Linux with systemd  | glibc 2.28 or later | `.tar.gz`                                         |
| Any with Docker or Podman |                     | [Container](/documentation/first-steps/container) |

On Raspberry Pi, use the system of 64 bits. There is no installer for Windows or macOS. The server needs Linux, and people use any system.

It needs no database or web server. Everything comes in the package.

## The network

| Port                    | Who connects                          | For what                           |
| ----------------------- | ------------------------------------- | ---------------------------------- |
| **443** of the server   | Browsers, programs and plant gateways | Everything. It is always encrypted |
| Those of each equipment | The server, or the plant gateway      | To read it                         |

It is the only port that has to be open. A plant gateway goes out to the server, so **nothing is opened in the plant that is far away**.

The server connects outside only for what you configure, such as the mail server, and once a day to know whether there is [a newer version](/documentation/operation/updates), which can be turned off. **It works without the internet.**

### The equipment in its own network

It is good practice that the equipment is in a network apart, where people do not enter. The server is in both.

![The server in two networks: that of the equipment and that of the company](../../../guide/images/requirements/networks.svg)

Give it an address that does not change, and better a name, such as `scada.example.com`. If you are going to [log in with Google](/documentation/people/log-in-with-google), or want a [certificate](/documentation/operation/certificate) that no screen has to install, the name has to be of a domain of yours.

### The clock

The history, the alarms and the second factor depend on the time. Let the system take it from the network. In a plant without internet, from a server of time of the plant.

```bash
timedatectl
```

It has to say `System clock synchronized: yes`.

## The browsers

The current versions of Chrome, Edge, Firefox and Safari, in a computer, a tablet or a phone. Drawing views needs a computer. A wide screen is better for operating.

## The person who installs it

They need a user who can use `sudo` in that computer. They do not need to know databases or web servers.

## Related pages

- [Installation](/documentation/first-steps/installation).
- [Security](/documentation/traceability/security), with the plan of the network.
