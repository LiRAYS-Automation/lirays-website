---

layout: ../../../layouts/Guide.astro
title: Rust
description: Read, write, follow values and alarms, and get the history of the plant from Rust.
for: Whoever writes programs for the plant
role: Those of the [program account](/documentation/programs/program-accounts)
time: 15 minutes
---

The crate `lirays` is the one that the [command line](/documentation/programs/command-line) is made with. It runs on [Tokio](https://tokio.rs), and needs Rust 1.94 or later.

```bash
cargo add lirays
```

```bash
cargo add tokio --features macros,rt-multi-thread
```

## A whole program

It writes a value, follows another, and connects again by itself when the network fails. It reads the address and the token of a [program account](/documentation/programs/program-accounts) from the environment.

```rust
use std::env::var;
use std::error::Error;

use lirays::{Client, Login, News};

#[tokio::main]
async fn main() -> Result<(), Box<dyn Error>> {
    let plant = Client::connect(var("LIRAYS_ADDRESS")?, Login::service_token(var("LIRAYS_TOKEN")?)).await?;

    plant.write("/water/chlorine_target", 1.1).await?;

    let mut news = plant.follow(["/water/treated_water"]).await?;
    loop {
        match news.next().await? {
            News::Value { name, reading, is_current, .. } => match reading.value {
                Some(value) => println!("{name}: {} {:?} {is_current}", value.data, value.quality),
                None => println!("{name}: no value yet"),
            },
            News::Lost { name, error, .. } => println!("{name} is no longer followed: {error}"),
        }
    }
}
```

**Look at `quality` and at `is_current` before you use a value.** See [Values and their state](/documentation/variables/values-and-their-state).

`follow` gives what each variable has **now**. `follow_every` gives **each change**, in order and once, also those of a cut of the network.

### If it does not trust the certificate

When the [certificate](/documentation/operation/certificate) is that of the plant, give its authority, which is the file that you install in the screens:

```rust
let plant = Client::builder(address)
    .trust_authorities(std::fs::read_to_string("lirays.crt")?)
    .connect(Login::service_token(token))
    .await?;
```

Or the fingerprint of the server: `.trust_key("3F:0A:...".parse()?)`.

## The history

```rust
let flow = plant.history(["/water/flow"], "2026-12-26").every("1h").await?;
for hour in &flow.series[0].intervals {
    println!("{:?} {:?}", hour.start, hour.average);
}
```

Without `every`, it gives what a chart needs. `.download(HistoryFormat::Parquet)` gives a file.

## Alarms

```rust
let mut alarms = plant.follow_alarms("/water").at_least(AlarmPriority::High).await?;
loop {
    for alarm in &alarms.next().await?.changed {
        println!("{:?}: {}", alarm.priority, alarm.message);
    }
}
```

`alarms.list()` has all of them, the most urgent first. `plant.acknowledge([&alarm]).comment("On my way")` acknowledges one.

## Events

```rust
let writes = plant.events().kinds(["write"]).about("/water").since("2026-12-26").await?;
```

They need the permission **View the audit events**.

## Everything else

`Client::api` has the tree of variables, the users, the roles, the integrations and the settings.

## When something fails

- **The connection** comes back by itself.
- **A write without an answer** is sent again for 10 seconds, and never done twice. After that it is `Error::WriteUnknown`: it may be done or not, so read the variable before you repeat it.
- **What the server refuses** is not repeated by itself.

## A program that reads a machine

If your program reads a device and gives its values, use `Driver::connect`. See [External driver](/documentation/equipment/external-driver), and the example `driver` of the crate.

## Related pages

- [The documentation of each function](https://docs.rs/lirays).
- [The code and more examples](https://github.com/LiRAYS-Automation/lirays-rust).
- [Program accounts](/documentation/programs/program-accounts).
