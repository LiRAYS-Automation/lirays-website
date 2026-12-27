---

layout: ../../../layouts/Guide.astro
title: TypeScript and JavaScript
description: Read, write, follow values and alarms, and get the history of the plant from Node.js or from a page.
for: Whoever writes programs or pages for the plant
role: Those of the [program account](/documentation/programs/program-accounts)
time: 15 minutes
---

The package `lirays` is the same one that the web app uses. It works in Node.js 22 or later and in the browsers of today, with its types included.

```bash
npm install lirays
```

## Connect

You need the address of the server and the token of a [program account](/documentation/programs/program-accounts).

```js
import { connect } from "lirays";

const plant = await connect("https://scada.example.com", { token: process.env.LIRAYS_TOKEN });
const { value } = await plant.read("/water/treated_water");
console.log(value?.data, value?.quality);
plant.close();
```

It is an ES module: write `"type": "module"` in your `package.json`.

### If it does not trust the certificate

Node.js has its own list of authorities. When the [certificate](/documentation/operation/certificate) is that of the plant, give it the file that you install in the screens:

```bash
NODE_EXTRA_CA_CERTS=lirays.crt node program.js
```

If it is installed in the system, `node --use-system-ca program.js` is enough.

## Follow values and write

```js
for await (const news of await plant.follow(["/water/treated_water", "/water/pump_1/running"])) {
  if (news.type === "lost") {
    console.log(news.name, "is no longer followed:", news.error.message);
  } else {
    console.log(news.name, news.value?.data, news.value?.quality, news.isCurrent);
  }
}
```

```js
await plant.write("/water/chlorine_target", 1.1);
```

- **Look at `quality` and at `isCurrent` before you use a value.** See [Values and their state](/documentation/variables/values-and-their-state).
- `follow` gives what each variable has **now**. `followEvery` gives **each change**, in order and once, also those of a cut of the network.
- An integer is a `number`, or a `bigint` when it is too big for one.

## Follow alarms

```js
const alarms = await plant.followAlarms("/water", { minPriority: "high" });
for await (const { changed } of alarms) {
  for (const { priority, message } of changed) {
    console.log(priority, message);
  }
}
```

`alarms.list` always has all of them, the most urgent first. `plant.acknowledge(alarm, { comment: "On my way" })` and `plant.shelve(alarm, { duration: 3_600_000, reason: "Cleaning the sensor" })` do the same as [the page of alarms](/documentation/alarms/attending-alarms).

## The history

```js
const { series } = await plant.history("/water/flow", { from: "2026-12-26", every: "1h" });
for (const hour of series[0].intervals) {
  console.log(hour.start, hour.average, hour.max);
}
```

In Node.js, the same in a file:

```js
import { writeFile } from "node:fs/promises";

const file = await plant.downloadHistory("/water/flow", { from: "2026-12-01", every: "1h" });
await writeFile("december.csv", file);
```

## Events

```js
const writes = await plant.events({ kinds: ["write"], path: "/water", from: "2026-12-26" });
for (const { time, author, path, before, after } of writes) {
  console.log(time, author.name, path, before, "->", after);
}
```

They need the permission **View the audit events**.

## Everything else

`plant.api` has the rest of what the server can do: the tree of variables, the integrations, the users and the settings.

```js
import { NamespaceService } from "lirays/api";

const { ids, total } = await plant
  .api(NamespaceService)
  .findVariables({ recursive: true, text: "pump" });
```

## When something fails

| Error               | What it means                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `ServerError`       | The server said no. Its `code` says why, such as `PERMISSION_DENIED`, `OUT_OF_RANGE` or `RATE_LIMITED`. It is not repeated by itself |
| `WriteUnknownError` | There was no answer after 10 seconds of trying. The write may be done or not: read the variable before you repeat it                 |

The connection comes back by itself. To show how it is, look at `plant.connection`.

## In a page

[Pages of another site](/documentation/programs/pages-of-another-site) explains how to show the plant in your own portal.

## A program that reads a machine

If your program reads a device and gives its values, use `connectDriver`, in Node.js. See [External driver](/documentation/equipment/external-driver).

## Related pages

- [The code and more examples](https://github.com/LiRAYS-Automation/lirays-js).
- [The package in npm](https://www.npmjs.com/package/lirays).
- [Program accounts](/documentation/programs/program-accounts).
