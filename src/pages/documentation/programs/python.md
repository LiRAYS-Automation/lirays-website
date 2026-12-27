---

layout: ../../../layouts/Guide.astro
title: Python
description: Read, write, follow values and alarms, and get the history of the plant from Python.
for: Whoever writes programs for the plant
role: Those of the [program account](/documentation/programs/program-accounts)
time: 15 minutes
---

The package `lirays` talks with the server, connects again by itself when the network fails, and never does the same write twice.

It needs Python 3.10 or later, in any system. There is nothing to compile.

```bash
pip install lirays
```

## Connect

You need the address of the server and the token of a [program account](/documentation/programs/program-accounts).

```python
import os

import lirays

with lirays.connect("https://scada.example.com", token=os.environ["LIRAYS_TOKEN"]) as plant:
    print(plant.read("/water/treated_water").value)
```

### If it does not trust the certificate

When the [certificate](/documentation/operation/certificate) is that of the plant, give its authority, which is the file that you install in the screens:

```python
from pathlib import Path

plant = lirays.connect(address, token=token, authorities=Path("lirays.crt").read_text())
```

Or, without the file, the fingerprint of the server: `key="3A:5F:..."`.

## Read and write

```python
current = plant.read("/water/treated_water")
print(current.value.data, current.value.quality, current.value.time)

plant.write("/water/chlorine_target", 1.2)
```

**Look at the quality before you use a value.** One that is not good can be old or false. See [Values and their state](/documentation/variables/values-and-their-state).

## Follow values

This program stops a pump when the tank is almost empty. If the level cannot be trusted, it decides nothing.

```python
import logging
import os

import lirays

logging.basicConfig(level=logging.INFO)
LEVEL, PUMP = "/water/raw_water", "/water/pump_1/start"

with lirays.connect(os.environ["LIRAYS_ADDRESS"], token=os.environ["LIRAYS_TOKEN"]) as plant:
    for news in plant.follow([LEVEL]):
        match news:
            case lirays.Update(
                value=lirays.Value(quality=lirays.Quality.GOOD) as value, is_current=True
            ):
                if value.data < 20 and plant.read(PUMP).value.data:
                    plant.write(PUMP, False)
                    logging.warning("The raw water is at %.1f %%: pump 1 stopped", value.data)
            case lirays.Update():
                logging.info("The level cannot be trusted now, so nothing is decided")
            case lirays.Lost(error=error):
                raise error
```

> LiRAYS Scada and its programs are not a safety system. What protects people or the machine must be in the machine itself.

- `follow` gives what each variable has **now**. If the program is slow, it skips what is in between.
- `follow_every` gives **each change**, in order and once, also those of a cut of the network. It is for counting.
- `is_current` is false while there is no connection.

## Follow alarms

```python
alarms = plant.follow_alarms("/water", min_priority="high")
for news in alarms:
    for alarm in news.changed:
        print(alarm.priority, alarm.path, alarm.message)
```

The first time it gives all the active ones, and then what changes. `plant.acknowledge(alarm, comment="On my way")` and `plant.shelve(alarm, timedelta(hours=1), "Cleaning the sensor")` do the same as [the page of alarms](/documentation/alarms/attending-alarms).

## The history

A report of each hour, in CSV:

```python
import csv
import os
import sys

import lirays

with lirays.connect(os.environ["LIRAYS_ADDRESS"], token=os.environ["LIRAYS_TOKEN"]) as plant:
    past = plant.history(["/water/treated_water", "/water/flow"], "2026-12-26", every="1h")
    table = csv.writer(sys.stdout)
    table.writerow(["variable", "hour", "average", "lowest", "highest"])
    for series in past.series:
        for hour in series.intervals:
            table.writerow([series.path, hour.start, hour.average, hour.min, hour.max])
```

`every` can be `10s`, `15m`, `6h`, `1d`, `1w`, `1mo` or `1y`, among others. The days begin at midnight in the plant, and the times that you get are in UTC.

To analyze every value, with pandas for example, download a file of Parquet:

```python
file = plant.download_history("/water/flow", "2026-12-01", format="parquet")
file.save("flow.parquet")
```

## Events

```python
for event in plant.events(kinds=["write"], path="/water", start="2026-12-26"):
    print(event.time, event.author.name, event.path, event.before, "->", event.after)
```

The writes, the changes and the access need the permission **View the audit events**. `plant.verify_events("audit")` [checks the audit trail](/documentation/traceability/audit-trail#check-it).

## When something fails

| Error                      | What it means                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `lirays.ServerError`       | The server said no. Its `code` says why, such as `PERMISSION_DENIED`, `OUT_OF_RANGE` or `RATE_LIMITED`. It is not repeated by itself |
| `lirays.WriteUnknownError` | There was no answer after 10 seconds of trying. The write may be done or not: read the variable before you repeat it                 |
| Any other `lirays.Error`   | It could not connect, or the connection ended                                                                                        |

All of them are `lirays.Error`. What happens with the connection goes to the logger `lirays`.

## Threads and asyncio

A call waits until it is done. The same connection serves several threads. In asyncio, call it in a thread: `await asyncio.to_thread(plant.read, "/water/flow")`.

## A program that reads a machine

If your program reads a device and gives its values, use `lirays.connect_driver`. [External driver](/documentation/equipment/external-driver) has a whole example.

## Related pages

- [The code and more examples](https://github.com/LiRAYS-Automation/lirays-python).
- [The package in PyPI](https://pypi.org/project/lirays/).
- [Program accounts](/documentation/programs/program-accounts).
