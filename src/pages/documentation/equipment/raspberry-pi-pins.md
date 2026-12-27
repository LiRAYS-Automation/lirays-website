---

layout: ../../../layouts/Guide.astro
title: Raspberry Pi pins
description: Read buttons, contacts and pulse meters, and move relays and lights, with the pins of a Raspberry Pi.
for: Engineers
role: "**Integrations** and **Write** in the folders that it fills"
time: 15 minutes
---

This driver uses the pins of the Raspberry Pi where it runs. That Raspberry Pi can be the server, or a [plant gateway](/documentation/equipment/plant-gateways) next to the equipment. In any other computer it appears in the list, but it cannot be chosen.

> **Danger.** The pins work with **3.3 volts** and give very little current. 5 volts in a pin breaks the board. Never connect a motor, a valve or mains voltage to a pin: use a relay module or an optocoupler, with its own power supply. If you are not sure, ask an electrician.

## What a pin can be

| Mode              | The variable                              | For                                                           |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------- |
| Input             | Yes or no, as the pin is                  | Buttons, contacts, level switches, detectors                  |
| Pulses per second | A number, counted every second            | Flow meters, energy meters and speed sensors that give pulses |
| Output            | Yes or no. What you write goes to the pin | Relays, lights, sirens                                        |

## Connect it

![A contact between a pin and ground, and a relay module with its own supply](../../../guide/images/raspberry-pi-pins/wiring.svg)

**LiRAYS Scada uses the GPIO number**, not the position in the connector. GPIO17 is in the position 11. The command `pinout`, in a Raspberry Pi, draws the connector with both.

Turn the board off before you connect anything.

## Create the integration

1. Go to **Administration**, **Integrations**, **New integration**. Choose **Raspberry Pi pins**.
2. In **Location**, choose the Raspberry Pi: the server, or the gateway. Choose **Continue**.
3. Choose **Add a point**. Write the path of the variable, such as `/tank/button`, and fill in:

   | Field             | For     | What it is                                                                                |
   | ----------------- | ------- | ----------------------------------------------------------------------------------------- |
   | Pin               | All     | Its GPIO number, from 0 to 27, such as `17`                                               |
   | Mode              | All     | Input, Pulses per second or Output                                                        |
   | Internal resistor | Inputs  | What the pin reads while nothing is connected to it. **Up** keeps it on, and **Down** off |
   | Debounce (ms)     | Inputs  | Changes shorter than this are ignored                                                     |
   | Safe value        | Outputs | What the output has from the start until the first write, and after the integration stops |

4. Choose **Save**.

**Check it.** Press the button and look at its variable. For an output, write `Yes` in its variable and listen to the relay.

### Inputs

- **A contact between the pin and ground needs the resistor Up.** The variable is then on while the contact is open, and off when it closes. To read it the other way round, choose a [conversion profile](/documentation/equipment/conversion-profiles) with the step **Invert** in the point.
- **Without a resistor, an input with nothing connected reads noise.** Leave it in **None** only if your circuit has one of its own.
- **Debounce** is there because a contact bounces when it moves, and gives several changes instead of one. It is 5 milliseconds at first, which suits almost every button.

### Pulses per second

It counts how many times the pin turns on in each second. No pulse is lost, even if they are very close together.

With a debounce of 5 ms it follows up to 100 pulses per second. For a faster meter, use 0.

To have liters per minute, use a conversion. If the meter gives 7.5 pulses per second for each liter per minute, a [Linear scale](/documentation/equipment/conversion-profiles) from `0` and `7.5` to `0` and `1` does it. To have the liters that went by, add a [Totalizer](/documentation/equipment/totalizer).

### Outputs

- **The variable says how the pin really is.** After each write, the pin is read back. If something outside keeps it as it was, the write counts as not taken, and the variable says so.
- **Choose the safe value with care.** It is what the machine has when the server starts, when somebody saves the integration, and after an orderly stop.
- **It is not a safety system.** If the power or the computer fails suddenly, the pin stays as it was or is released, and nobody can promise which. What can hurt somebody or break something needs an electrical protection of its own, such as an emergency stop.

## If it does not work

| What you see                                                          | Why, and what to do                                                                                                                                                   |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| It cannot be chosen, and says **this computer is not a Raspberry Pi** | The location is another computer. Choose the Raspberry Pi, or add it as a [gateway](/documentation/equipment/plant-gateways)                                          |
| It says that a pin is in use                                          | Linux uses it for something else, such as a serial port or an I2C bus. Choose another pin, or turn that function off with `sudo raspi-config`                         |
| It has no permission to use the pins                                  | The user of the service must be in the group `gpio`. The packages do it. If you installed it another way: `sudo usermod -aG gpio lirays`, and start the service again |
| In a container, it finds no pins                                      | The container needs the device of the pins. See [Container](/documentation/first-steps/container)                                                                     |
| The input changes by itself                                           | It has nothing that holds it. Choose an internal resistor, and use a shorter or shielded cable                                                                        |

## What is recorded

The changes of the integration, as in [any other](/documentation/equipment/integrations#what-is-recorded). Each write to an output has who did it, the value before and after, and whether the pin took it.

## Related pages

- [Plant gateways](/documentation/equipment/plant-gateways), to use a Raspberry Pi that is far from the server.
- [Conversion profiles](/documentation/equipment/conversion-profiles) and [Totalizer](/documentation/equipment/totalizer), for meters.
