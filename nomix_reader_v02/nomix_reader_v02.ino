// Nomix reader v0.2: works without a laptop.
// ESP32 + green LED (source) + red LED (detector) + OLED 0.96" + button + buzzer.
//
// Wiring (ESP32 DevKit, 30 pins):
//   Green LED: GPIO 25 -> 220 ohm -> long leg; short leg -> GND
//   Red LED (detector): long leg -> GPIO 34; short leg -> GND
//   OLED (I2C): GND -> GND, VCC -> 3V3, SCL -> GPIO 22, SDA -> GPIO 21
//   Button: one leg -> GPIO 14, the diagonal leg -> GND (internal pull-up is used)
//   Active buzzer (optional): + (long leg) -> GPIO 26, - -> GND
//
// Libraries: Library Manager -> "Adafruit SSD1306" -> Install all (adds Adafruit GFX + BusIO).
//
// Button:
//   short press: first time = blank (water), after that = measure the sample
//   long press (over 1.5 s): new blank
// Serial Monitor (115200, Newline) still works: b = blank, m = measure, l = live on/off.
// Every measurement is also printed as: SAMPLE,number,millivolts,A,dmV

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <math.h>

const int LED_PIN = 25;
const int SENSOR_PIN = 34;
const int BUTTON_PIN = 14;
const int BUZZER_PIN = 26;
const int SETTLE_MS = 2000;            // set from the home tests: LED detectors settle fast
const unsigned long WARMUP_MS = 120000;

Adafruit_SSD1306 display(128, 64, &Wire, -1);
bool oledOk = false;

float darkLevel = 0, blankLevel = 0;
int dir = 1;
bool ready = false, live = false;
int sampleNo = 0;

void beep(int times) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER_PIN, HIGH); delay(80);
    digitalWrite(BUZZER_PIN, LOW);  delay(80);
  }
}

// line1 small, line2 big, line3 and line4 small
void show(String l1, String l2 = "", String l3 = "", String l4 = "") {
  if (!oledOk) return;
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);
  display.setTextSize(1); display.setCursor(0, 0);  display.print(l1);
  display.setTextSize(2); display.setCursor(0, 16); display.print(l2);
  display.setTextSize(1); display.setCursor(0, 42); display.print(l3);
  display.setCursor(0, 54); display.print(l4);
  display.display();
}

float readAverage(int n) {
  long sum = 0;
  for (int i = 0; i < n; i++) { sum += analogReadMilliVolts(SENSOR_PIN); delay(5); }
  return (float)sum / n;
}

float lightSignal(float mv) { return dir * (mv - darkLevel); }

void doBlank() {
  show("Blank: WATER in box", "WAIT...", "keep the lid closed");
  digitalWrite(LED_PIN, LOW);  delay(SETTLE_MS);
  darkLevel = readAverage(200);
  digitalWrite(LED_PIN, HIGH); delay(SETTLE_MS);
  blankLevel = readAverage(200);
  float window = blankLevel - darkLevel;
  Serial.printf("DARK,%.1f mV\nBLANK,%.1f mV\n", darkLevel, blankLevel);
  if (fabs(window) < 20) {
    ready = false;
    Serial.println("ERROR: green LED hardly changes the reading.");
    show("ERROR", "NO LIGHT", "LEDs must face", "each other");
    beep(3);
    return;
  }
  dir = (window > 0) ? 1 : -1;
  ready = true;
  sampleNo = 0;
  Serial.printf("Light window: %.0f mV\n", fabs(window));
  show("Blank OK", String((int)fabs(window)) + " mV", "light window", "Insert sample, press");
  beep(1);
}

void doMeasure() {
  if (!ready) { doBlank(); return; }
  show("Measuring...", "WAIT...", "keep the lid closed");
  delay(SETTLE_MS);
  float mv = readAverage(200);
  sampleNo++;
  float s0 = lightSignal(blankLevel), s = lightSignal(mv);
  float dmv = s0 - s;
  if (s <= 0) {
    Serial.printf("SAMPLE,%d,%.1f,too dark,%.1f\n", sampleNo, mv, dmv);
    show("Sample #" + String(sampleNo), "TOO DARK", "dilute the sample", "");
    beep(3);
    return;
  }
  float A = log10(s0 / s);
  Serial.printf("SAMPLE,%d,%.1f,%.4f,%.1f\n", sampleNo, mv, A, dmv);
  show("Sample #" + String(sampleNo), "d " + String(dmv, 1), "A = " + String(A, 3), "raw " + String(mv, 0) + " mV");
  beep(2);
}

void setup() {
  Serial.begin(115200);
  analogSetAttenuation(ADC_11db);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  digitalWrite(LED_PIN, HIGH);

  Wire.begin(21, 22);
  oledOk = display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  if (!oledOk) Serial.println("OLED not found at 0x3C. Check SDA=21, SCL=22, VCC=3V3.");

  Serial.println("Nomix reader v0.2");
  unsigned long t0 = millis();
  while (millis() - t0 < WARMUP_MS) {           // warm-up, press the button to skip
    int left = (WARMUP_MS - (millis() - t0)) / 1000;
    show("Nomix reader v0.2", "WARM " + String(left), "LED warming up", "press button to skip");
    if (digitalRead(BUTTON_PIN) == LOW) { delay(300); break; }
    delay(200);
  }
  show("Ready", "WATER?", "Insert water cuvette", "then press button");
  Serial.println("Commands: b = blank (water), m = measure, l = live on/off");
}

void loop() {
  // serial commands, same as v0.1
  if (Serial.available()) {
    char c = Serial.read();
    if (c == 'b') doBlank();
    else if (c == 'm') doMeasure();
    else if (c == 'l') { live = !live; Serial.println(live ? "Live mode ON" : "Live mode OFF"); }
  }

  // button: short = blank or measure, long = new blank
  static bool wasDown = false;
  static unsigned long pressStart = 0;
  bool down = digitalRead(BUTTON_PIN) == LOW;
  if (down && !wasDown) pressStart = millis();
  if (!down && wasDown) {
    unsigned long d = millis() - pressStart;
    if (d > 30) {
      if (d > 1500 || !ready) doBlank();
      else doMeasure();
    }
  }
  wasDown = down;

  if (live) {
    float mv = readAverage(50);
    Serial.printf("LIVE,%.1f mV\n", mv);
    show("Live", String(mv, 0) + " mV", "", "");
    delay(500);
  }
}
