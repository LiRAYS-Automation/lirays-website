---

layout: ../../../layouts/Guide.astro
title: Webhook
description: Give each alarm to another program, such as a chat, a system of work orders or one of your own.
for: Administrators and programmers
role: "**Settings, notifications and backups**, which the role Administrator has"
time: 15 minutes
---

A webhook is a call to an address of the web. When there is an alarm, the server sends it to that address, and the program that is there does the rest: opens a work order, writes in a chat, or turns on a light.

## Create the notifier

1. Go to **Administration**, **Notifications**, tab **Notifiers**, and choose **New notifier**. Choose the kind **Webhook**.
2. Write its name, such as `Work orders`.
3. In **Header** and **Secret**, write what your program expects, to know that it is LiRAYS Scada who calls. The header is `Authorization` unless you change it. Without a secret, it is not sent.
4. Save it.
5. In **Send a test**, write the URL and choose **Send**.

![The form of the webhook notifier](../../../guide/images/webhook/form.png)

**Check it.** It says **Sent at** with the time, and your program has received a message without alarms.

The URL is not in the notifier but in the rule, in **Other addresses**. Use a different notifier for each program, so that each one has its own secret.

## Add it to a rule

Follow [Create a rule](/documentation/alarms/notifications#3-create-a-rule). In **Notifier** choose yours, and in **Other addresses** write the URL. Turn on **End of the alarm** and **Acknowledgement of the alarm** if your program must close what it opened.

## What your program receives

A `POST` request with JSON:

```json
{
  "version": 1,
  "subject": "Alarm, high: Treated water too high (Water plant)",
  "text": "Alarm, high: Treated water too high\n  Variable: /water/treated_water\n  ...",
  "alarms": [
    {
      "event": "active",
      "alarm": 9,
      "path": "/water/treated_water",
      "priority": "high",
      "message": "Treated water too high",
      "response": "Stop pump 1 and check that valve 2 is open.",
      "time": "2026-12-27T05:23:17.228Z",
      "value": "85.03238"
    }
  ]
}
```

| Field             | What it is                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `subject`, `text` | The message ready to be read by a person, in the language of the plant. `text` has 100 alarms at most                         |
| `alarms`          | All of them, one by one, for a program. In a test it is empty                                                                 |
| `event`           | `active`, `unattended` (nobody acknowledged it, with `since`), `returned`, or `acknowledged` (with `by`, and maybe `comment`) |
| `priority`        | `critical`, `high`, `medium` or `low`                                                                                         |
| `time`            | When it happened, in UTC                                                                                                      |

## What it has to answer

- A status from **200 to 299** when it has the message. Anything else counts as a failure, and the server tries again for one hour.
- It must answer **in less than 25 seconds**. If the work is long, keep the message, answer, and do it afterwards.
- **The same message may come twice**, after a power cut for example. `alarm`, `event` and `time` together say if you already have it.
- Redirects are not followed, so that the secret goes only where you said.
- With `https`, the certificate must be one that the operating system of the server trusts.

## An example

This program in Python receives the alarms and writes them on the screen. It needs nothing else installed. Change the secret, and write the same in the notifier.

```python
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

SECRET = "change-this"

class Alarms(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.headers.get("Authorization") != SECRET:
            self.send_response(401)
            self.end_headers()
            return
        body = self.rfile.read(int(self.headers["Content-Length"]))
        for alarm in json.loads(body)["alarms"]:
            print(alarm["time"], alarm["event"], alarm["priority"], alarm["message"])
        self.send_response(204)
        self.end_headers()

HTTPServer(("0.0.0.0", 9000), Alarms).serve_forever()
```

The URL for the rule is `http://`, the address of that machine, and `:9000`. For a program that stays, put it behind a server with `https`.

## Chats

Many chats give you a URL to write in a channel, but each one expects its own JSON, so most of them do not understand this one directly. Put a small program in the middle, as the one above, that takes `text` and calls the chat. An automation tool, such as n8n, Make or Power Automate, does it too: it receives the webhook and has blocks for each chat.

## What is recorded

**Created** and **Changed** the notifier, without the secret, and **Notification sent** or **Notification that could not be sent** for each alarm.

## Related pages

- [Notifications](/documentation/alarms/notifications).
- [Python](/documentation/programs/python), for programs that read and write in the plant.
- [REST API](/documentation/programs/rest-api).
