---

layout: ../../../layouts/Guide.astro
title: REST API
description: Use the plant from any language, with HTTPS and JSON.
for: Whoever writes programs for the plant
role: Those of the [program account](/documentation/programs/program-accounts)
time: 15 minutes
---

Everything that the web app does is in the REST API too. It is for languages without an SDK, and for tools that make a request from time to time.

To **follow** values without asking all the time, use an SDK: [Python](/documentation/programs/python), [TypeScript](/documentation/programs/typescript) or [Rust](/documentation/programs/rust).

The examples use `curl`, and have the address of the server in `LIRAYS_ADDRESS` and the token of the [program account](/documentation/programs/program-accounts) in `LIRAYS_TOKEN`.

## 1. Begin a session

The token is exchanged for a session, which lasts **15 minutes**:

```bash
curl "$LIRAYS_ADDRESS/api/v1/auth/service-login" --json "{\"token\": \"$LIRAYS_TOKEN\"}"
```

```json
{ "session": { "accessToken": "…", "expiresUs": "1798351352011086" } }
```

Send `accessToken` in each request, in the header `Authorization: Bearer …`. When it ends, or if you get a 401, begin another one with the same token.

If `curl` does not trust the [certificate](/documentation/operation/certificate) of the plant, add `--cacert lirays.crt`. Do not use `-k`, which trusts anybody.

## 2. Read values

```bash
curl -G "$LIRAYS_ADDRESS/api/v1/values" -H "Authorization: Bearer $SESSION" -d paths=/water/treated_water -d paths=/water/nothing
```

```json
{
  "variables": [
    {
      "current": {
        "variable": "16",
        "value": {
          "data": { "floatValue": 81.29193289379523 },
          "sourceTimeUs": "1798350457039506",
          "quality": "QUALITY_GOOD"
        },
        "seq": "24718"
      }
    },
    {
      "error": {
        "code": "NOT_FOUND",
        "message": "there is no such variable",
        "path": "/water/nothing"
      }
    }
  ]
}
```

There is one answer for each variable, in the same order. One that fails does not stop the others.

### Values and their quality

- The data has the name of its type: `intValue`, `floatValue`, `boolValue` or `textValue`.
- `quality` is `QUALITY_GOOD`, `QUALITY_UNCERTAIN` or `QUALITY_BAD`. When it is not good, `reason` says why, such as `REASON_STALE`. **Do not use a value without looking at it.** See [Values and their state](/documentation/variables/values-and-their-state).

## 3. Write values

```bash
curl "$LIRAYS_ADDRESS/api/v1/values" -H "Authorization: Bearer $SESSION" --json '{"values": [{"variable": {"path": "/water/chlorine_target"}, "data": {"floatValue": 1.2}}]}'
```

```json
{ "seq": "24722" }
```

With several values, **all are written or none is**.

If the answer does not arrive, you do not know whether it was done. To be able to repeat it without doing it twice, add `writeId` with a random number of 64 bits, and send the same one again. The server remembers it for 10 minutes.

## 4. The history

```bash
curl -G "$LIRAYS_ADDRESS/api/v1/history" -H "Authorization: Bearer $SESSION" -d paths=/water/treated_water -d from=2026-12-26 -d mode=HISTORY_READ_MODE_INTERVALS -d interval=1h
```

It gives the average, the lowest, the highest and the last of each hour. To get a file of CSV or Parquet, use `/api/v1/history/export`:

```bash
curl -G "$LIRAYS_ADDRESS/api/v1/history/export" -H "Authorization: Bearer $SESSION" -d paths=/water/treated_water -d from=2026-12-26 -d interval=1h -o treated.csv
```

A time without `Z`, such as `2026-12-26T14:30`, is that of the plant.

## The most used addresses

| Address                                                         | What it does                                     |
| --------------------------------------------------------------- | ------------------------------------------------ |
| `GET /api/v1/values`, `POST /api/v1/values`                     | Read and write values                            |
| `GET /api/v1/history`, `/history/export`                        | The history, in JSON or as a file                |
| `GET /api/v1/events`, `/events/export`                          | The events and the audit trail                   |
| `GET /api/v1/events/verification`                               | Check that nobody changed the audit trail        |
| `GET /api/v1/namespace/find`                                    | Find variables, with `text` and `recursive=true` |
| `GET /api/v1/namespace/export`, `POST /api/v1/namespace/import` | The variables and their alarms, in YAML          |

## All the addresses, in your server

The server has a page that describes each address and lets you try it. It is turned off at first. In the [settings of the server](/documentation/operation/server-settings):

```yaml
http:
  docs: true
```

After a restart, open `https://scada.example.com/docs`. Whoever reaches the server can read it, but to try something one has to log in. **What you try there is done in the real plant.**

![The page that describes the API, in the server itself](../../../guide/images/rest-api/docs.png)

## How things are written

- **Times** are microseconds since 1970 in UTC, in the fields that end in `Us`. In a request, they can be written as `2026-12-26T14:30:00Z`.
- **Integers of 64 bits go between quotes**, such as `"variable": "16"`, because many languages would lose digits.
- **A field that is not there** is empty or zero.

## Errors

```json
{
  "code": "PERMISSION_DENIED",
  "message": "there is no permission to write the variable",
  "path": "/water/chlorine_target"
}
```

Look at the `code`. The `message` is for people, and may change.

| Code                                               | HTTP | What to do                                                                                               |
| -------------------------------------------------- | ---- | -------------------------------------------------------------------------------------------------------- |
| `INVALID_REQUEST`, `TYPE_MISMATCH`, `OUT_OF_RANGE` | 400  | Correct the request                                                                                      |
| `UNAUTHENTICATED`                                  | 401  | Begin a session again                                                                                    |
| `PERMISSION_DENIED`                                | 403  | The [role](/documentation/people/roles) of the account does not allow it there                           |
| `NOT_FOUND`                                        | 404  | It does not exist, or the account may not see it                                                         |
| `CONFLICT`, `ALREADY_EXISTS`, `IN_USE`             | 409  | Look at how it is now                                                                                    |
| `DRIVER_OFFLINE`, `GATEWAY_OFFLINE`                | 409  | The device cannot get the order now. Do not repeat it without looking: minutes later it can be dangerous |
| `RATE_LIMITED`                                     | 429  | Wait what `retryAfterMs` says                                                                            |
| `UNAVAILABLE`                                      | 503  | Try again a little later                                                                                 |

`retryable` says whether the same request can simply be sent again.

## Related pages

- [Program accounts](/documentation/programs/program-accounts), with the limits.
- [The definitions of the API](https://github.com/LiRAYS-Automation/lirays-proto), for a client in another language.
