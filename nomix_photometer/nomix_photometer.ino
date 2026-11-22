// Nomix photometer v0.1.2
// ESP32 + green LED (light source) + light sensor in a dark box.
//
// Light sensor options (the sketch detects the direction by itself):
//   1) RED LED used as a sensor ("paired emitter-detector diode"):
//        red LED long leg -> GPIO 34, red LED short leg -> GND, no resistor
//   2) Bare photoresistor: 3V3 -> photoresistor -> GPIO 34 -> 10 kOhm -> GND
//   3) Analog photoresistor module: VCC -> 3V3 (NOT 5V!), GND -> GND, OUT/AO -> GPIO 34
//
// Light source:
//   GPIO 25 -> 220 ohm resistor -> green LED long leg (+); short leg (-) -> GND
//
// Serial Monitor: 115200 baud, "Newline". Type a letter and press Enter:
//   b = blank: cuvette with WATER in the box, lid closed, type b
//   m = measure the cuvette that is in the box now
//   l = live mode on/off (prints the reading in millivolts every second)
//
// Output line: SAMPLE,number,millivolts,A,dmV
//   A   = log10(blank light / sample light), use with photoresistors
//   dmV = blank light - sample light in mV, use with the LED sensor
//         (an LED sensor answers logarithmically, so dmV grows in step with absorbance)

#include <math.h>

const int LED_PIN = 25;
const int SENSOR_PIN = 34;      // ADC1 pin, input only, max 3.3 V
const int SETTLE_MS = 4000;     // photoresistors react slowly; harmless for LEDs

float darkLevel = 0;            // mV with LED off
float blankLevel = 0;           // mV with LED on and water in the box
int dir = 1;                    // +1: reading rises with light, -1: falls with light
bool ready = false;
bool live = false;
int sampleNo = 0;

float readAverage(int n) {
  long sum = 0;
  for (int i = 0; i < n; i++) {
    sum += analogReadMilliVolts(SENSOR_PIN);
    delay(5);
  }
  return (float)sum / n;
}

float lightSignal(float mv) {
  return dir * (mv - darkLevel);
}

void doBlank() {
  Serial.println("Blank: water cuvette in the box, lid closed. Wait about 10 seconds...");
  digitalWrite(LED_PIN, LOW);
  delay(SETTLE_MS);
  darkLevel = readAverage(200);
  digitalWrite(LED_PIN, HIGH);
  delay(SETTLE_MS);
  blankLevel = readAverage(200);

  float window = blankLevel - darkLevel;
  Serial.printf("DARK,%.1f mV\n", darkLevel);
  Serial.printf("BLANK,%.1f mV\n", blankLevel);

  if (fabs(window) < 20) {
    Serial.println("ERROR: the green LED hardly changes the reading. Put the LED closer, facing the sensor, and close the lid.");
    ready = false;
    return;
  }
  dir = (window > 0) ? 1 : -1;
  ready = true;
  Serial.printf("Sensor direction: %s\n", dir > 0 ? "rises with light" : "falls with light");
  Serial.printf("Light window: %.0f mV", fabs(window));
  if (fabs(window) < 150) Serial.print("  (small: move the LEDs closer together)");
  Serial.println();
  if (blankLevel > 3100) {
    Serial.println("WARNING: sensor is at its top limit. Make the green LED dimmer: 1 kOhm instead of 220 ohm.");
  }
}

void doMeasure() {
  if (!ready) {
    Serial.println("Do the blank first: water cuvette in the box, type b");
    return;
  }
  delay(SETTLE_MS);
  float mv = readAverage(200);
  sampleNo++;
  float s0 = lightSignal(blankLevel);
  float s = lightSignal(mv);
  float dmv = s0 - s;
  if (s <= 0) {
    Serial.printf("SAMPLE,%d,%.1f,too dark,%.1f\n", sampleNo, mv, dmv);
    return;
  }
  Serial.printf("SAMPLE,%d,%.1f,%.4f,%.1f\n", sampleNo, mv, log10(s0 / s), dmv);
}

void setup() {
  Serial.begin(115200);
  analogSetAttenuation(ADC_11db);     // full 0..3.3 V range
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);        // LED stays on so its brightness is stable
  delay(500);
  Serial.println();
  Serial.println("Nomix photometer v0.1.2");
  Serial.println("Let the LED warm up for 2 minutes.");
  Serial.println("Commands: b = blank (water), m = measure, l = live on/off");
}

void loop() {
  if (Serial.available()) {
    char c = Serial.read();
    if (c == '\n' || c == '\r' || c == ' ') return;
    if (c == 'b') doBlank();
    else if (c == 'm') doMeasure();
    else if (c == 'l') {
      live = !live;
      Serial.println(live ? "Live mode ON" : "Live mode OFF");
    }
    else Serial.println("Unknown command. Use b, m or l.");
  }

  if (live) {
    Serial.printf("LIVE,%.1f mV\n", readAverage(50));
    delay(1000);
  }
}
