---

layout: ../../../layouts/Guide.astro
title: Tested sizes
description: How many variables, readings, screens and views we have tried, in which computers, and what is still not measured.
for: Whoever chooses the computer
role: None in particular
---

LiRAYS Scada has no limit of variables, views or users. How much fits depends on the computer. This page says what we measured, where, and what we have not measured yet. **It is not a promise for another computer:** try yours with your own plant before you depend on it.

Measured in December 2026.

## The server

The readings, the screens and the programs were simulated at the same time, in the same computer as the server. No reading was lost.

| Computer                              | Variables | Readings a second | Screens and programs | Memory | Processor, of one core |
| ------------------------------------- | --------: | ----------------: | -------------------: | -----: | ---------------------: |
| Container, 1 core and 1 GB            |     5,000 |             1,000 |                    5 | 103 MB |                    10% |
| Container, 1 core and 1 GB            |    50,000 |            10,000 |                   30 | 225 MB |                    20% |
| Container, 2 cores and 4 GB           | 1,000,000 |           100,000 |                  100 | 1.7 GB |                    55% |
| Container, 4 cores and 8 GB           | 1,000,000 |           100,000 |                  100 | 1.8 GB |                    57% |
| Raspberry Pi 3 Model B, 1 GB, SD card |    50,000 |            10,000 |                   30 | 169 MB |                    52% |

- **The containers ran on an Apple M4 Pro**, each one for a minute. A container limits the memory and the number of cores, but not their speed, and those cores are much faster than those of a small computer. So the memory is a good guide for another computer, and the processor is not.
- **The Raspberry Pi 3 is the only small computer that we measured**, with an earlier version that had no history or alarms yet.
- **Alarms take more memory.** Those variables had none. With two alarms in each one of a million, the server and the simulated plant together took up to 4.2 GB.

### How long things take

For half of the times, and for 99 of each 100:

| Computer                                | A reading, until a screen has it | An order, until it is confirmed |
| --------------------------------------- | -------------------------------: | ------------------------------: |
| Container, 1 core, 50,000 variables     |                     12 and 16 ms |                    14 and 21 ms |
| Container, 2 cores, 1,000,000 variables |                      8 and 19 ms |                    13 and 22 ms |
| Raspberry Pi 3, 50,000 variables        |                      7 and 44 ms |                    14 and 40 ms |

An SD card can stop for some seconds from time to time. The readings wait meanwhile and are not lost, but use an SSD.

## Views

| What                                            | Measured                                                                            |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| Views in a server                               | 3,000 of 100 widgets each, with 5,000 variables, in a container of 2 cores and 2 GB |
| Memory with all of them                         | 280 MB after creating them, and 130 MB after a restart                              |
| The largest view                                | 1,000 widgets, which is the most that a view can have                               |
| Opening that one, in Chrome on the Apple M4 Pro | 1.2 s, with 200 of its values changing each second                                  |

## History

| What                               | Apple M4 Pro | Raspberry Pi 3 |
| ---------------------------------- | -----------: | -------------: |
| A day of one variable, in a chart  |         5 ms |          46 ms |
| A month of 10 variables, by hours  |        23 ms |         0.45 s |
| A year of 10 variables, in a chart |        83 ms |         1.45 s |

Each change of a value takes from 1.5 to 8 bytes. A plant with 1,000 changes a second fills from 0.13 to 0.7 GB a day, besides the summaries by minute.

## Plant gateways

A Raspberry Pi 3 as a gateway used 14 MB of memory with 10,000 readings a second. Without its server it keeps about 28 bytes for each reading, so 1 GB is some 10 hours of 1,000 readings a second.

## What we have not measured yet

- A Raspberry Pi 4 or 5 with an SSD, which is the smallest computer that we recommend.
- A real server with a processor of Intel or AMD. There we only tried that it installs and starts.
- More than 1,000,000 variables, 100,000 readings a second, 100 screens and programs, or 3,000 views.
- Weeks of work with that load, and thousands of alarms that start at once.
- Screens and programs in other computers, through a real network.
- Large views in a phone, a tablet or an old computer.
- Several plant gateways with a high load at the same time.

## Try yours

1. Create the folders and the variables of the size of your plant with the [Namespace builder](/documentation/variables/namespace-builder).
2. Give them values with the [Simulator](/documentation/equipment/simulator).
3. Leave it for some days, with the screens that you will have open.
4. Look at [Health](/documentation/operation/health): the time to store a change, the delay of the history and the free disk.

## Related pages

- [Requirements](/documentation/first-steps/requirements).
- [Prometheus and Grafana](/documentation/operation/prometheus-and-grafana).
