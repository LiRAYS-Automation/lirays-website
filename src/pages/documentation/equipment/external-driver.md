---

layout: ../../../layouts/Guide.astro
title: External driver
description: Connect any equipment or system with a small program of yours, which LiRAYS Scada treats as one more integration.
for: Engineers and programmers
role: "**Integrations** and **Write** in the folders of its variables"
time: 20 minutes
---

If no plugin talks to your equipment, a program of yours can. An **External driver** is an integration whose code is outside: you write a program with one of the SDKs, and it gives values and receives orders.

For the rest of the plant it is one more integration. It has its state and its messages, its variables become not reliable when it stops, and each write to it has an answer.

> **Is it a driver, or a program that uses the plant?** If it is the source of some variables, it is a driver, and this is its page. If it only looks at the plant or makes reports, use a [program account](/documentation/programs/program-accounts).

## 1. Register it

This example is an analyzer of a laboratory. It gives the turbidity of the water, and lets the operators choose how often it takes a sample.

1. Go to **Administration**, **Integrations**, **New integration**. Choose **External driver**, write `Lab analyzer`, and choose **Continue**.
2. Choose **Add a point** for each variable that the program needs:

   | Variable                  | Type                 | Access         |
   | ------------------------- | -------------------- | -------------- |
   | `/water/lab/turbidity`    | Number with decimals | Read and write |
   | `/water/lab/sample_every` | Integer              | Read and write |
   | `/water/treated_water`    | It exists already    | Read           |

   **Read** is only to look at the value. **Read and write** is to give it values, to get those that somebody writes, or both.

   To give it all the variables of a folder, write `/water/lab/*`, or `/water/lab/**` with those of the folders inside. The program never creates variables: a wrong name in its code gives an error, and does not fill the tree.

3. Choose **Save**. You get a **token**, which begins with `cky_`. Copy it now, because it is not shown again.

The token opens only the variables of its points, and nothing else in the plant.

## 2. Write the program

In Python, with `pip install lirays`:

```python
"""Reads the lab analyzer of the water plant, and gives its values to LiRAYS Scada."""

import os
import random
import threading
import time

import lirays


def read_analyzer() -> float:
    """What the device says. Put here the code that talks to yours."""
    return round(random.uniform(0.18, 0.31), 2)


every = 5  # seconds between two samples
lab = lirays.connect_driver(
    os.environ["LIRAYS_ADDRESS"],
    token=os.environ["LIRAYS_TOKEN"],
    key=os.environ.get("LIRAYS_KEY"),
)


def take_commands() -> None:
    """Does what people write in the variable of the interval."""
    global every
    for news in lab.commands("/water/lab/sample_every"):
        if isinstance(news, lirays.Command):
            seconds = news.value.data
            if 1 <= seconds <= 3600:
                every = seconds
                news.applied()
            else:
                news.failed("the analyzer takes from 1 to 3600 seconds")


threading.Thread(target=take_commands, daemon=True).start()
while True:
    try:
        lab.publish("/water/lab/turbidity", read_analyzer())
    except lirays.Error as error:
        print("not published:", error)
    time.sleep(every)
```

There are also SDKs for [Rust](/documentation/programs/rust) and [TypeScript](/documentation/programs/typescript). [Python](/documentation/programs/python) explains the rest of this one.

## 3. Start it

```sh
export LIRAYS_ADDRESS=https://scada.example.com
export LIRAYS_TOKEN=cky_...
python lab.py
```

If your computer does not trust the certificate of the server, give its fingerprint too, in `LIRAYS_KEY`. The server showed it at the end of `init`, and its log shows it at each start. See [Certificate](/documentation/operation/certificate).

**Check it.** In **Administration**, **Integrations**, its state is **Works**, and its messages say **It works.** In **Variables**, `turbidity` has values. Write `10` in `sample_every`: the event **The device took a value** appears. Write `99999`: the event says **The device did not take a value: the analyzer takes from 1 to 3600 seconds**.

## 4. Leave it running

A program that is started by hand ends when the terminal is closed. In Linux, make a service of it:

```ini
# /etc/systemd/system/lab.service
[Unit]
Description=Lab analyzer
After=network-online.target

[Service]
EnvironmentFile=/etc/lab.env
ExecStart=/opt/lab/venv/bin/python /opt/lab/lab.py
Restart=always
RestartSec=5
DynamicUser=yes

[Install]
WantedBy=multi-user.target
```

Put the address and the token in `/etc/lab.env`, and let only root read it: `sudo chmod 600 /etc/lab.env`. Then `sudo systemctl enable --now lab`.

## What the SDK does for you

- **It connects again by itself** when the connection fails, and sends again what had no answer. Nothing arrives twice.
- **While the program is away**, its variables become not reliable with the reason **Integration offline**, and a write to them is refused at once.
- **Only one program at a time** uses a token. If a second one starts, it takes the place of the first. Two programs need two External drivers.

And what is yours to do:

- **Say when the device does not answer.** `set_quality` marks its variables, so nobody trusts an old value.
- **Answer each order** with `applied()` or `failed()`. The operator sees that answer.
- **Values from the past** go with `publish(..., late=True)`. They go to the history and do not change the current value nor raise alarms.
- **To publish a lot**, use `publish_all`, which takes up to 10,000 values at once.

## Change its token

If the token was lost, or somebody saw it, open the menu of the integration and choose **Create another token**. The old one stops working at once. **Remove the token** disconnects the program and leaves it without any.

## What is recorded

**Created the token of the integration** and **Removed the token of the integration**, with who did it. The token itself is not stored anywhere: the server only keeps a mark to recognize it. Each write that the program takes or refuses has its event, with the reason that your code gave.

## Related pages

- [Integrations](/documentation/equipment/integrations).
- [Python](/documentation/programs/python), [Rust](/documentation/programs/rust) and [TypeScript](/documentation/programs/typescript).
- [Values and their state](/documentation/variables/values-and-their-state).
