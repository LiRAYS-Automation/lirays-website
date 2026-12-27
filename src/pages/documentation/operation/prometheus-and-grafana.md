---

layout: ../../../layouts/Guide.astro
title: Prometheus and Grafana
description: Watch one server or many with Prometheus and Grafana, with a board that is already made.
for: Whoever maintains the servers
role: A user of the computer who can use `sudo`
time: 20 minutes
reviewed: 27 December 2026
---

**They are optional.** For one plant, [Health](/documentation/operation/health) and its alarms are enough. Prometheus and Grafana are for whoever already uses them, watches many servers, or wants to know how a server was some weeks ago.

- **LiRAYS Scada** gives its figures in a page of text.
- **Prometheus** reads that page every 15 seconds, and keeps what it reads.
- **Grafana** draws it.

The figures are of **the program**: its processor, its memory, how long the disk takes. They are not the values of the plant. For those there are [Trends](/documentation/history/trends).

## 1. Turn on the figures

In each server and in each plant gateway that you want to watch, in `/etc/lirays/settings.yaml`:

```yaml
node:
  name: water-server
telemetry:
  metrics: true
  management_address: 0.0.0.0:9464
```

`node.name` is the name with which you will know it. Without it, it is that of the computer.

```bash
sudo lirays-server settings check
```

```bash
sudo systemctl restart lirays
```

**Check it.** In that computer:

```bash
curl http://127.0.0.1:9464/metrics
```

> **That port has no login and is not encrypted.** Let only the computer of Prometheus reach it. If Prometheus is in the same computer, leave out `management_address`: the default only listens there.

On Ubuntu, if Prometheus is in `192.168.1.20`:

```bash
sudo ufw allow from 192.168.1.20 to any port 9464 proto tcp
```

## 2. Start Prometheus and Grafana

If you have them already, go to the next step. If not, this starts both with Docker, better in another computer. In a new folder, a file `prometheus.yml`, with the address of each server and gateway:

```yaml
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: lirays
    static_configs:
      - targets: [scada.example.com:9464, wells.example.com:9464]
```

And next to it, `compose.yaml`:

```yaml
services:
  prometheus:
    image: prom/prometheus
    restart: unless-stopped
    ports: ["127.0.0.1:9090:9090"]
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - prometheus:/prometheus
  grafana:
    image: grafana/grafana
    restart: unless-stopped
    ports: ["3000:3000"]
    volumes:
      - grafana:/var/lib/grafana
volumes:
  prometheus:
  grafana:
```

```bash
docker compose up -d
```

**Check it.** In that computer, open `http://localhost:9090/targets`. Each server is **UP**.

If you had Prometheus already, add only the part `job_name: lirays` to its file, and restart it.

## 3. Connect Grafana with Prometheus

1. Open `http://` with the name of that computer and the port `3000`. The first time, the user and the password are `admin`, and it asks for a new one.
2. In the menu, choose **Connections**, **Add new connection**, and look for **Prometheus**.
3. Choose **Add new data source**.
4. In **Prometheus server URL**, write `http://prometheus:9090`. It is its name inside Docker. If yours is in another place, its address.
5. Choose **Save & test**.

## 4. Import the board

Next to the files of each version there is `grafana-dashboard.json`, with the board made.

1. In Grafana, choose **Dashboards**, **New**, **Import dashboard**.
2. Choose the file.
3. Choose **Import**.

![The board of LiRAYS Scada in Grafana, with a server and a plant gateway](../../../guide/images/prometheus-and-grafana/board.png)

## How to read it

### The two lists at the top

- **Prometheus** is where the figures come from. If you only have one, there is nothing to choose.
- **Machine** has **each server and each plant gateway** that Prometheus reads, by its `node.name`. With **All**, each one has its line. Choose one to see only that one, or several to compare them.

![The list Machine, with the server and the gateway](../../../guide/images/prometheus-and-grafana/machine.png)

**A plant gateway has only a few figures**, those of its own program: processor and memory. Whether it is connected, and how full its buffer is, comes from its server, which is the one that knows. So when you choose only a gateway, the rest of the board is empty. That is normal.

If two computers have the same `node.name`, the board adds them as if they were one. Give each one its own.

### Now

| Figure                 | What it says                             | When to worry                       |
| ---------------------- | ---------------------------------------- | ----------------------------------- |
| Active alarms          | Alarms of the plant that are active      | It is for the operators             |
| Integrations in error  | They are not working                     | More than 0                         |
| Connected gateways     | Plant gateways that are connected        | Fewer than you have                 |
| Live connections       | Browsers and programs that follow values |                                     |
| End of the certificate | How long is left                         | Less than 14 days                   |
| History behind         | How far the history is behind            | More than some seconds, and growing |

### Values

| Chart                                       | What it says                                                                             | When to worry                           |
| ------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------- |
| Changes stored                              | Changes of values each second                                                            | It falls to 0: nothing is being read    |
| Time of a write until it is stored          | From the order until it is safe. The two lines are half of the times, and 99 of each 100 | Hundreds of milliseconds                |
| Time to store a batch in the log            | It is almost only the disk                                                               | It grows: the disk is slow or is ending |
| Time to tell a batch to those who follow it | Until it goes out to the browsers                                                        | It grows with more screens              |

### Clients and logins

| Chart                        | What it says                               | When to worry                                  |
| ---------------------------- | ------------------------------------------ | ---------------------------------------------- |
| Messages of the live channel | What goes to the browsers and the programs |                                                |
| Requests that were not done  | By the code of their error                 | Many of the same one: a program with a mistake |
| Logins                       | Those that got in, and those refused       | Many refused: somebody may be trying passwords |
| Buffer of the plant gateways | How full the fullest one is                | It grows: a gateway has no connection          |

### Machine

| Chart                               | What it says                    | When to worry                             |
| ----------------------------------- | ------------------------------- | ----------------------------------------- |
| Processor                           | 1 is one whole processor        | It stays near what the computer has       |
| Memory                              | That of the program             | It grows for days without a stop          |
| Space of the log and of the history | What they take in the disk      | It does not fit in the disk that you have |
| Snapshots                           | How old the last saved state is | Much more than 5 minutes                  |

## Alive and ready

The same port has two addresses for whoever only wants to know if it works, such as a load balancer or a script:

- `/healthz` answers when the program is alive.
- `/readyz` answers when it can work. While it starts, it says no.

They are there even when the figures are turned off.

## Whom to warn

The alarms of Grafana are apart from those of LiRAYS Scada. For the server itself, those of [Health](/documentation/operation/health#the-alarms-of-the-server) are already made. In Grafana, one is worth it: that Prometheus cannot reach a server, with `up{job="lirays"} == 0`.

## The documentation of others

- [Configure Prometheus in Grafana](https://grafana.com/docs/grafana/latest/datasources/prometheus/configure/).
- [Import a dashboard](https://grafana.com/docs/grafana/latest/dashboards/build-dashboards/import-dashboards/).
- [First steps with Prometheus](https://prometheus.io/docs/prometheus/latest/getting_started/).

## Related pages

- [Health](/documentation/operation/health).
- [Server settings](/documentation/operation/server-settings).
