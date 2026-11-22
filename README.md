# Nomix

A pocket sugar test for drinks: a single-use enzyme cartridge, a low-cost LED reader and an app that shows grams of sugar with a PASS / WARN / FAIL verdict.

This repository holds the parts that run today: the reader firmware and the landing page.

Live site: https://nomix-labs.vercel.app (English: https://nomix-labs.vercel.app/?lang=en)

## Status

| Part | Status |
|---|---|
| Optical reader prototype | Built and measured: 1182 mV at full light against a 142 mV background |
| Firmware v0.1.2 (USB serial) | Runs |
| Firmware v0.2 (OLED screen, button, buzzer) | Written |
| Chemistry calibration on glucose standards | In progress |
| Tests on real drinks against a reference method | In progress |
| Cartridge with pre-treatment buffer | In development |
| Mobile app | Concept |

Nomix is not a medical device. It checks a drink, not a person, and its results are not for insulin dosing.

## What is in the repository

| Folder | Contents |
|---|---|
| `nomix_photometer/` | Reader firmware v0.1.2 and a step-by-step build guide (in Russian) |
| `nomix_reader_v02/` | Reader firmware v0.2, which works without a laptop |
| `nomix-labs/` | Landing page: static HTML, CSS and JavaScript, in Russian and English |

## How the reader works

The reader is a small photometer on an ESP32 DevKit. A green LED shines through a 10 mm cuvette. A red LED on the other side works as the light detector (the paired emitter-detector diode method), so no spectral sensor is needed. The redder the sample after the enzyme reaction, the less green light reaches the detector.

Wiring:

| Part | Connection |
|---|---|
| Green LED (light source) | GPIO 25 through a 220 ohm resistor, short leg to GND |
| Red LED (detector) | Long leg to GPIO 34 (ADC1), short leg to GND, no resistor |
| OLED SSD1306 (v0.2) | SDA to GPIO 21, SCL to GPIO 22, VCC to 3V3 |
| Button (v0.2) | GPIO 14 to GND, internal pull-up |
| Active buzzer (v0.2) | GPIO 26 to GND |

One measurement:

1. Warm-up. The green LED stays on for 2 minutes so its brightness settles.
2. Blank. With a water cuvette in the dark box, the firmware switches the LED off and averages 200 readings for the dark level, then switches it on and averages 200 more for the blank level. If the two differ by less than 20 mV it reports an error: the LEDs are not facing each other.
3. Sample. It averages 200 readings, subtracts the dark level and computes absorbance as `A = log10(blank / sample)`. A sample that blocks all light is reported as too dark.

Serial commands at 115200 baud: `b` for blank, `m` to measure, `l` to toggle live readings. In v0.2 a short button press does blank then measure, and a long press takes a new blank.

Each result is printed as one line:

```
SAMPLE,<number>,<millivolts>,<A>,<dmV>
```

`dmV` is the drop in detector signal compared with the blank. An LED detector responds logarithmically to light, so `dmV` rises in step with absorbance.

The reader outputs optics only. Converting absorbance to grams of sugar needs a calibration for each cartridge lot, which is the part still in progress.

## Build and flash

1. Install Arduino IDE 2 and the `esp32` board package by Espressif Systems.
2. Select the board `ESP32 Dev Module` and the COM port.
3. For v0.2, install the `Adafruit SSD1306` library with its dependencies.
4. Open the `.ino` file from one of the firmware folders and upload it.
5. Open the Serial Monitor at 115200 baud with line ending set to Newline.

## Landing page

`nomix-labs/` is a static site with no build step. To view it locally:

```
npx serve nomix-labs
```

Settings are in the `CONFIG` block at the top of `nomix-labs/app.js`: form endpoints, contact links and team cards. While the endpoints are empty the two forms are shown as closed and collect nothing.

## License

No license has been chosen yet, so all rights are reserved. Please ask before reusing the code.