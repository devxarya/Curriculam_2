# DigiBot 2.0 — Detailed Lesson Plan

> **Format:** Each class is 30 minutes. Every class has three sections:
> 1. **Science Concept** — The theoretical physics/chemistry being taught (5–8 min)
> 2. **Physical Build** — Exactly what wires/sensors are plugged in (15–18 min)
> 3. **Outcome** — The visible/audible result of the experiment (2–5 min)
>
> **Rule:** Science First, Build Second. No coding. No software.

---

# Module 1: The Physics of Light

## Class 1.1 — What is Light? How Do Sensors "See"?

### Pre-requisites
- DigiBot baseboard assembled with stand bits
- Light sensor, LED eyes, logic board, battery pack, connecting wires ready

### Science Concept (8 min)
**Topic: Light travels in straight lines; light-dependent resistance (NCERT Class 6 Ch.11)**

> *"Teacher begins: Can you see this torch light? Light always travels in a straight line — that is why shadows have sharp edges. Today, we'll learn about a special electronic part called a Light Dependent Resistor (LDR). It is like an electronic eye — when light falls on it, electricity flows easily through it. When it is dark, electricity struggles to pass through. This is exactly what NCERT teaches about conductors and insulators, but now it depends on light!"*

Key talking points:
- Light travels in straight lines (draw on board: torch → object → shadow)
- LDR = a resistor whose resistance *decreases* when light intensity *increases*
- The light sensor module has an LDR + a potentiometer (sensitivity screw) + an indicator LED

### Physical Build (18 min)
**Project 1: Wake Up, DigiBot!**

| Step | Action |
|------|--------|
| 1 | Place 4 stand bits on baseboard corners |
| 2 | Mount light sensor horizontally on Sensor Dock 1 |
| 3 | Mount LED eyes on the front of DigiBot |
| 4 | Place logic board in the centre; secure with board holders |
| 5 | Connect light sensor → IN1 (3-pin wire) |
| 6 | Connect LED eyes → OUT1 (2-pin wire) |
| 7 | Connect battery pack → Power port |
| 8 | Switch setting: **Unlink**, **Non-invert** on both switches |
| 9 | Adjust blue sensitivity screw: shine torch → sensor LED should glow |

### Outcome (4 min)
- **What you see:** When torch shines on the light sensor, the LED eyes glow. Remove the torch → eyes turn off.
- **Science link:** The LDR allows more current to flow when illuminated, which the logic board interprets as a "1" (ON) signal, powering the LED eyes.
- **Class discussion:** "What would happen if we flipped the Invert switch? Predict before trying!" (Preview of Class 1.2)

---

## Class 1.2 — The NOT Gate & Laser Tripwire Alarm

### Pre-requisites
- Working "Wake Up, DigiBot!" setup from Class 1.1 with Light Sensor on IN1
- Buzzer available for swap
- A steady torch or a cheap red laser pointer (Teacher use/supervision)

### Science Concept (8 min)
**Topic: Active-low logic; Inversion and the NOT gate (NCERT Class 8 Ch.16)**

> *"Teacher begins: High-tech security systems use laser tripwires. If someone crosses the beam, an alarm sounds! We can build this using our light sensor. But wait — if the laser is shining on the sensor, the sensor says ON. We want the buzzer to be silent when the laser is ON, and to alarm when the laser is OFF (broken beam). In electronics, we use a NOT gate to flip the signal. Our logic board has an Invert switch that works exactly like a NOT gate!"*

Key talking points:
- Active-low logic: the system triggers when the signal is broken or removed
- NOT gate truth table: Input 0 (Dark) → Output 1 (Alarm); Input 1 (Light) → Output 0 (Silent)
- The Invert switch on the logic board implements a hardware NOT gate

### Physical Build (17 min)
**Project 3: Laser Tripwire Alarm *(New)***

| Step | Action |
|------|--------|
| 1 | Keep the Light Sensor → IN1 wiring from Class 1.1 |
| 2 | Swap the LED eyes for the **Buzzer** on OUT1 |
| 3 | Place a steady torch or laser pointer across the table, aiming directly at the Light Sensor |
| 4 | Turn on the robot. The buzzer should be sounding loudly! |
| 5 | Flip the **Invert switch** for OUT1 to ON |
| 6 | Observe: The buzzer immediately stops because the NOT gate flipped the "1" (Light) to a "0" (Silent) |
| 7 | **Test the Alarm:** Slide your hand between the torch and the sensor to break the beam! |

### Outcome (5 min)
- **What you see (and hear):** When the light beam is unbroken, the robot is silent. When a "thief" breaks the beam, the sensor reads Dark (0), the NOT gate flips it to ON (1), and the buzzer sounds!
- **Science link:** The Invert switch demonstrates digital logic inversion (NOT gate) to create an active-low security system.
- **Discussion:** "Our tripwire works, but we need a separate torch to shine the light. What if the robot could shine its *own invisible* light and look for the reflection instead?" (Preview of Class 1.3)

---

## Class 1.3 — Infrared Light and Distance Detection

### Pre-requisites
- Distance/IR sensor, light sensor, motors ×2, motor T mounts, castor wheel, tyres

### Science Concept (7 min)
**Topic: Infrared light — invisible light beyond red (NCERT Class 8 Ch.16)**

> *"Teacher begins: Not all light is visible! Beyond the red end of the rainbow, there is a kind of light our eyes cannot see — infrared (IR) light. Your TV remote uses IR. The distance sensor on DigiBot has two tiny parts: one *sends* invisible IR light, and the other *catches* it when it bounces back from an object. This is the same physics as reflection, but with IR instead of visible light."*

Key talking points:
- Electromagnetic spectrum: visible light is only a small part
- IR sensor = IR emitter + IR receiver (phototransistor)
- Potentiometer adjusts detection range (sensitivity)

### Physical Build (18 min)
**Project 4: Light Follower Bot (Assembly)**

| Step | Action |
|------|--------|
| 1 | Mount motors using Motor T in Motor Dock 1 and Motor Dock 2 (OK sticker visible = correct side) |
| 2 | Attach tyres via motor extenders |
| 3 | Place castor wheel in front mount |
| 4 | Mount light sensor on Sensor Dock 1 |
| 5 | Connect Motor 1 → OUT1, Motor 2 → OUT2 |
| 6 | Connect light sensor → IN1 |
| 7 | Enable **Link switch** (both motors from one sensor) |
| 8 | Connect battery pack → Power port |

### Outcome (5 min)
- **What you see:** Flash a torch at the light sensor → both motors spin → DigiBot moves forward. Remove torch → motors stop.
- **Science link:** Light energy → electrical signal → motor rotation. The Link switch connects both outputs to a single input, demonstrating parallel output control.
- **Challenge:** "Try leading DigiBot across the room using only a flashlight!"

---

## Class 1.4 — Light Follower: Calibration & Free Play

### Pre-requisites
- Fully assembled Light Follower Bot from Class 1.3

### Science Concept (5 min)
**Topic: Calibration and sensitivity — precision in science (NCERT Class 8: Measurement)**

> *"Teacher begins: Even real scientists must calibrate their instruments before taking readings. Your light sensor needs calibration too — if it's too sensitive, DigiBot runs even under room light. If it's not sensitive enough, it won't notice the torch. The blue screw is your calibration tool."*

### Physical Build (10 min)
**Calibration Workshop**

| Step | Action |
|------|--------|
| 1 | Disconnect motors (to prevent DigiBot from running off the table) |
| 2 | Shine torch at different distances: 5 cm, 15 cm, 30 cm |
| 3 | Adjust blue screw until sensor LED activates only at desired distance |
| 4 | Reconnect motors |

### Outcome (15 min — Free Play)
- **Activity:** Students take turns leading each other's DigiBot robots around the room with flashlights.
- **Class discussion:** "Why does the robot sometimes jitter at the edge of the light beam? What is happening at the sensor's threshold?"
- **Module 1 Assessment:** Students sketch the light sensor circuit and explain how LDR, logic board, and LED eyes are connected.

---

# Module 2: The Physics of Sound & Timing

## Class 2.1 — Sound is Vibration; Meet the Buzzer

### Pre-requisites
- Baseboard with stand bits, distance sensor, buzzer, logic board, battery pack, wires

### Science Concept (8 min)
**Topic: Sound is produced by vibrating objects; frequency & pitch (NCERT Class 8 Ch.13)**

> *"Teacher begins: Put your hand on your throat and hum. Feel that? Those are vibrations — and vibrations produce sound! The buzzer in your DigiBot kit has a tiny metal disc inside that vibrates very fast — about 2,000 times per second. That's its frequency, measured in Hertz (Hz). A higher frequency means a higher pitch."*

Key talking points:
- Sound = vibration travelling through air
- Frequency = number of vibrations per second (Hz)
- Human hearing range: 20 Hz – 20,000 Hz
- Buzzer frequency: ~2,000 Hz (a sharp beep)

### Physical Build (17 min)
**Project 2: Say Hi with a Beep!**

| Step | Action |
|------|--------|
| 1 | Mount distance sensor on Sensor Dock 1 (horizontal) |
| 2 | Place buzzer on Sensor Dock 2 |
| 3 | Connect distance sensor → IN1 (3-pin wire) |
| 4 | Connect buzzer → OUT1 (2-pin wire) |
| 5 | Connect battery pack → Power port |
| 6 | Switch setting: **Unlink**, **Non-invert** |
| 7 | Calibrate: place hand 10 cm from sensor, adjust blue screw until sensor LED turns ON |

### Outcome (5 min)
- **What you see/hear:** Wave your hand in front of DigiBot → buzzer beeps ("Hi!"). Remove hand → buzzer stops.
- **Science link:** The distance sensor detects reflected IR → sends signal → logic board powers buzzer → piezo element vibrates → sound wave produced.
- **Touch experiment:** Students touch the buzzer while it's beeping to feel vibrations directly.

---

## Class 2.2 — The NE555 Timer: Electrical Oscillation

### Pre-requisites
- NE555 Timer module, buzzer, LED eyes, logic board, battery pack, wires

### Science Concept (8 min)
**Topic: The NE555 Timer IC as an oscillator; linking electrical pulses to sound (NCERT Class 8 Ch.13)**

> *"Teacher begins: Imagine a clock ticking — tick, tick, tick. The NE555 timer inside your kit does the same thing, but with electricity. It sends ON-OFF-ON-OFF signals at a regular rate. This rate is the frequency of the electrical pulse. When this pulse drives the buzzer, you hear a rhythmic beeping — just like a clock alarm!"*

Key talking points:
- The NE555 timer is an Integrated Circuit (IC) — one of the most popular ICs ever made
- It generates a square wave: HIGH (on) → LOW (off) → HIGH → LOW
- The timing depends on resistors and capacitors on the module
- This links to NCERT: "the number of oscillations per unit time is called frequency"

### Physical Build (18 min)
**Project 11: Timed Alarm Bot *(New)***

| Step | Action |
|------|--------|
| 1 | Baseboard with stand bits |
| 2 | Mount NE555 Timer module on Sensor Dock 1 |
| 3 | Connect NE555 Timer → IN1 (3-pin wire) |
| 4 | Connect Buzzer → OUT1 (2-pin wire) |
| 5 | Connect LED Eyes → OUT2 (2-pin wire) |
| 6 | Enable **Link switch** (both outputs driven by timer) |
| 7 | Connect battery pack → Power port |
| 8 | Turn ON — observe the rhythmic blinking and beeping |

### Outcome (4 min)
- **What you see/hear:** LED eyes blink and buzzer beeps at a regular rhythm — like a ticking clock.
- **Science link:** The NE555 creates an oscillating electrical signal. Each ON pulse powers the buzzer for a brief moment, producing a periodic beep. This is a direct demonstration of frequency.
- **Journal prompt:** "Count how many beeps in 10 seconds. Divide by 10. That's the approximate frequency in Hz."

---

## Class 2.3 — Sound Project Showcase & Review

### Pre-requisites
- All builds from Class 2.1 and 2.2 available

### Science Concept (5 min)
**Topic: Review — Sound, Vibration, Frequency, NOT gate (Recap)**

> *"Teacher begins: Let's review! What produces sound? (Vibration.) What determines if a sound is high or low? (Frequency.) What does the NE555 timer do? (Oscillates — sends repeating ON/OFF signals.) Today you will modify your builds and demonstrate to the class."*

### Physical Build (15 min)
**Modification Challenge**

| Challenge | Description |
|-----------|-------------|
| A | Use the Invert switch on the "Say Hi" project so buzzer beeps when no hand is detected and stops when hand arrives |
| B | Connect distance sensor to IN1 and NE555 timer to IN2 (Unlink). Can you make one sensor control buzzer and another control LED eyes independently? |

### Outcome (10 min — Presentations)
- Each student/group presents their modification and explains the science behind it
- **Module 2 Assessment:** Oral quiz — "What is the difference between the NE555 timer signal and the distance sensor signal? One is periodic, one is event-triggered."

---

# Module 3: Motion, Force & Mechanics

## Class 3.1 — Speed, Direction, and Differential Drive

### Pre-requisites
- Baseboard, motors ×2, motor T mounts, tyres, castor wheel, distance sensors ×2, logic board, battery pack, wires

### Science Concept (8 min)
**Topic: Speed = Distance ÷ Time; Direction of force (NCERT Class 7 Ch.13, Class 8 Ch.11)**

> *"Teacher begins: Speed tells us how fast something moves. But direction matters too! A car turns because one wheel spins faster than the other, or one stops. This is called differential drive. Our DigiBot has two motors — if only the right motor spins, DigiBot turns left. If both spin, it goes straight!"*

Key talking points:
- Speed = Distance ÷ Time (draw a distance-time graph)
- Differential drive: two wheels, independent control → steering
- Friction of castor wheel: low friction allows easy turning

### Physical Build (18 min)
**Project 5: Pet Me, Please! (Assembly)**

| Step | Action |
|------|--------|
| 1 | Mount Motor 1 (left) and Motor 2 (right) using Motor T, screws, and OK sticker check |
| 2 | Attach tyres and castor wheel |
| 3 | Mount Distance Sensor 1 on Sensor Dock 1, Distance Sensor 2 on Sensor Dock 2 |
| 4 | Connect Distance Sensor 1 → IN1, Distance Sensor 2 → IN2 |
| 5 | Connect Motor 1 → OUT2, Motor 2 → OUT1 *(cross-connected!)* |
| 6 | Switch setting: **Unlink**, **Non-invert** |
| 7 | Connect battery pack; calibrate both sensors for ~10 cm hand detection |

### Outcome (4 min)
- **What you see:** Place both hands in front → robot moves forward. Remove left hand → robot turns right (towards remaining hand). It follows your gestures like a pet!
- **Science link:** Two independent sensor-to-motor channels create differential drive. Speed and direction are controlled by hand position.

---

## Class 3.2 — Line Following: IR Reflection on Surfaces

### Pre-requisites
- Motors assembled from Class 3.1; distance sensors ×2; black tape track on white floor

### Science Concept (7 min)
**Topic: IR reflection off black vs white surfaces (NCERT Class 8 Ch.16)**

> *"Teacher begins: Remember infrared light? White surfaces reflect most light back — including IR. Black surfaces absorb most light — the IR doesn't bounce back. The distance sensor can tell the difference! When it's over white floor, IR returns → sensor LED ON. Over black tape, IR is absorbed → sensor LED OFF. This is how our robot will follow a line!"*

### Physical Build (18 min)
**Project 6: Line Follower Robot**

| Step | Action |
|------|--------|
| 1 | Place both distance sensors **vertically (facing downward)** in Sensor Docks |
| 2 | Connect Sensor 1 → IN1, Sensor 2 → IN2 |
| 3 | Connect Motor 1 → OUT1, Motor 2 → OUT2 |
| 4 | Enable **Link switch** *(Note: this differs from Pet Me setup)* |
| 5 | **Calibration (critical):** Place DigiBot on white floor → both sensor LEDs should be ON. Move to black tape → LEDs should turn OFF |
| 6 | Adjust blue screws on both sensors to achieve this |
| 7 | Place on circular black tape track |

### Outcome (5 min)
- **What you see:** DigiBot moves forward on white, and when one sensor crosses over black tape, the corresponding motor adjusts — robot turns to stay on the line!
- **Science link:** IR absorption by black surfaces vs reflection by white surfaces drives the differential motor control.

---

## Class 3.3 — Cliff Avoider: Edge Detection

### Pre-requisites
- Line Follower build from Class 3.2; a table with clear edges

### Science Concept (5 min)
**Topic: Gravity, falling, and safety sensing (NCERT Class 8 Ch.11: Force)**

> *"Teacher begins: What happens if DigiBot reaches the edge of a table? It falls! But what if the sensors can see the edge? When the table surface is there, the sensors detect it (IR reflects). When there's nothing (the edge), IR doesn't return. We'll reverse the sensor connections so DigiBot turns AWAY from the edge — it avoids the cliff!"*

### Physical Build (15 min)
**Project 7: Cliff Avoider Bot**

| Step | Action |
|------|--------|
| 1 | Keep sensors facing downward (same as line follower) |
| 2 | **Reverse sensor connections:** Sensor 1 → IN2, Sensor 2 → IN1 |
| 3 | Connect Motor 1 → OUT1, Motor 2 → OUT2 |
| 4 | Switch setting as per line follower |
| 5 | Place DigiBot on table, aimed diagonally toward the edge |

### Outcome (10 min)
- **What you see:** DigiBot drives toward the table edge. When one sensor detects "no surface" (edge), the corresponding motor stops → DigiBot turns away from the cliff!
- **Safety:** Hold hands near edges to catch DigiBot if calibration is off. Never let it fall.
- **Science link:** The reversed connections make the robot react to the *absence* of a reflected signal, demonstrating the concept of edge detection used in real vacuum robots.

---

## Class 3.4 — Motion Module: Free Drive & Review

### Pre-requisites
- All motion builds available

### Science Concept (5 min)
**Review: Speed, Differential Drive, IR Reflection, Edge Detection**

### Physical Build (10 min)
**Creative Challenge**

| Challenge | Description |
|-----------|-------------|
| A | Create a custom black tape track with sharp turns — can your Line Follower handle it? |
| B | Place obstacles on the table edges — can Cliff Avoider navigate all of them? |
| C | Combine Pet Me's hand gesture control with a buzzer — make DigiBot beep while turning |

### Outcome (15 min — Free Play + Assessment)
- Students race their Line Followers on a shared track
- **Module 3 Assessment:** Each student draws a top-down diagram of their robot showing sensor placement, motor placement, and explains why reversing sensor wires changes robot behaviour.

---

# Module 4: Water, Conductivity & Circuits

## Class 4.1 — Electrical Conductivity: Why Wet Soil Conducts

### Pre-requisites
- Baseboard, stand bits, distance sensor, water pump, LED eyes, logic board, battery pack, wires, water pipe, bowl of water

### Science Concept (8 min)
**Topic: Conductors, Insulators, and Conductivity of Water (NCERT Class 6 Ch.12, Class 8 Ch.14)**

> *"Teacher begins: Does water conduct electricity? Pure water does not! But the water in soil, rivers, and taps has dissolved minerals and salts — these make it a conductor. The water sensor in your kit has two metal probes. When they are in wet soil, electricity flows between them easily. In dry soil, electricity barely flows. This is why the sensor can tell if your plant is thirsty!"*

Key talking points:
- Conductors (metals, salty water) vs Insulators (rubber, dry air, pure water)
- The water sensor probes measure conductivity of soil
- Water pump: electrical motor spins an impeller that pushes water out through a pipe

### Physical Build (18 min)
**Project 8: Automatic Hand Tap**

| Step | Action |
|------|--------|
| 1 | Use stand bits (no motors or wheels needed) |
| 2 | Mount distance sensor on Sensor Dock 1 (horizontal) |
| 3 | Mount LED eyes on front of DigiBot |
| 4 | Connect distance sensor → IN1 |
| 5 | Connect water pump → OUT1 |
| 6 | Connect LED eyes → OUT2 |
| 7 | Enable **Link switch** (both outputs from one sensor) |
| 8 | Connect battery pack → Power port |
| 9 | Put water pump in bowl of water; attach pipe pointing into sink/second bowl |

### Outcome (4 min)
- **What you see:** Place hand in front of sensor → water flows out of the pipe, LED eyes glow. Remove hand → water & eyes stop. Just like an automatic tap!
- **Science link:** Distance sensor detects hand (IR reflection) → logic board sends power to pump → motor spins impeller → water flows. Sensor → Logic → Actuator loop.
- **Safety:** Keep water away from the logic board and battery pack!

---

## Class 4.2 — Water Level Detection and the Invert Switch

### Pre-requisites
- Water sensor, water pump, buzzer, glass, large bowl of water, double-sided tape

### Science Concept (7 min)
**Topic: Water conductivity in practice; the Invert switch revisited (NCERT Class 8 Ch.14)**

> *"Teacher begins: Last class we used a distance sensor to control water. Today we use the water sensor directly — it detects water touching its metal probes. But here's the challenge: we want the pump to STOP when the glass is full, not START. So we need the Invert switch! Remember: Invert = NOT gate = flip the output."*

### Physical Build (18 min)
**Project 9: Water Tank Full Alarm**

| Step | Action |
|------|--------|
| 1 | Mount water sensor on Sensor Dock 1 (horizontal) |
| 2 | Use double-sided tape to attach sensor probes inside a glass (at desired water level) |
| 3 | Connect water sensor → IN1 |
| 4 | Connect buzzer → OUT1 |
| 5 | Connect water pump → OUT2 |
| 6 | **Use Invert switch on OUT2** (pump runs when NO water, stops when water detected) |
| 7 | Put pump in large water bowl; pipe leads to glass |
| 8 | Connect battery pack → Power port |

### Outcome (5 min)
- **What you see:** Turn ON → pump fills the glass. When water reaches the probes, buzzer sounds and pump stops!
- **Science link:** Water between probes = electrical circuit closed = sensor detects water. Invert switch makes pump work in reverse logic (ON when dry, OFF when wet).
- **Discussion:** "This is exactly how water tank alarms work in real buildings!"

---

## Class 4.3 — Automatic Plant Watering & Module Review

### Pre-requisites
- Water sensor, water pump, buzzer, a potted plant (or simulated soil), bowl of water

### Science Concept (5 min)
**Topic: Closed-loop automation — sensor → decision → action (NCERT Class 6 Ch.12)**

> *"Teacher begins: What if DigiBot could water your plant automatically? The water sensor goes into the soil. When soil is dry → no conductivity → pump turns on → waters the plant. When soil is wet → conductivity → pump stops. This is a closed loop — the sensor continuously checks and the system responds!"*

### Physical Build (15 min)
**Project 10: Automatic Watering Planter**

| Step | Action |
|------|--------|
| 1 | Mount water sensor on Sensor Dock 1 |
| 2 | Push sensor probes gently into plant soil |
| 3 | Connect water sensor → IN1 |
| 4 | Connect water pump → OUT1 |
| 5 | Connect buzzer → OUT2 |
| 6 | Enable **Link switch**, **Non-invert** (pump runs when soil is dry/no signal) |
| 7 | Bowl of water with pump + pipe to plant soil |
| 8 | Adjust sensitivity: turn blue screw so sensor only triggers when soil is truly wet |

### Outcome (10 min — Demo + Assessment)
- **What you see:** Dry soil → pump waters the plant + buzzer beeps. Soil gets wet → system stops.
- **Module 4 Assessment:** Draw a flowchart: Sensor reads soil → Is it dry? → Yes: pump on → No: pump off. Label each part with the science concept.

---

# Module 5: Heat, Fire & Safety Automation

## Class 5.1 — Heat Radiation and Combustion

### Pre-requisites
- Baseboard, stand bits, flame sensor, buzzer, LED eyes, logic board, battery pack, wires
- **Teacher supplies:** A small candle and lighter (TEACHER USE ONLY)

### Science Concept (8 min)
**Topic: Heat transfer by radiation; Combustion produces heat and light (NCERT Class 7 Ch.4, Class 8 Ch.6)**

> *"Teacher begins: How does the sun warm your face even though it is 150 million km away? Through RADIATION — heat energy travels as invisible infrared waves through empty space. Fire also emits IR radiation. The flame sensor in your kit has a special detector that can sense this IR radiation. Today we will build a fire alarm using real science!"*

Key talking points:
- Three modes of heat transfer: conduction (touching), convection (air/water), radiation (IR waves)
- Combustion: fuel + oxygen → heat + light + CO₂ + H₂O
- Flame sensor: detects the IR radiation emitted by fire (not the visible light)
- **Fire safety rules** from NCERT: keep inflammable materials away; use fire extinguishers

### Physical Build (17 min)
**Project 12: Fire Alarm Bot *(New)***

| Step | Action |
|------|--------|
| 1 | Use stand bits (stationary project) |
| 2 | Mount flame sensor on Sensor Dock 1 (facing outward) |
| 3 | Connect flame sensor → IN1 (3-pin wire) |
| 4 | Connect buzzer → OUT1 (2-pin wire) |
| 5 | Connect LED eyes → OUT2 (2-pin wire) |
| 6 | Enable **Link switch** (both outputs triggered by flame detection) |
| 7 | Connect battery pack → Power port |
| 8 | **Teacher lights a candle** and slowly brings it ~15 cm from the sensor |

### Outcome (5 min)
- **What you see/hear:** When the candle approaches, buzzer sounds and LED eyes glow — a fire alarm!
- **Science link:** The flame emitting IR radiation → flame sensor detects IR → logic board triggers alarm.
- **Safety debrief:** "In real life, fire alarms are placed on ceilings because hot air rises (convection). Where would you place this sensor in your home?"

---

## Class 5.2 — The Relay: Safe Switching of High-Power Devices

### Pre-requisites
- Same flame sensor build + 5V relay module

### Science Concept (8 min)
**Topic: Relays, electrical isolation, and safe switching (NCERT Class 7 Ch.4: Conductors & Insulators)**

> *"Teacher begins: The DigiBot logic board runs on safe 5V batteries. But what if you wanted to control a big 220V ceiling fan with a tiny 5V signal? You use a RELAY! A relay is like a remote-controlled switch — the 5V signal activates a tiny electromagnet which physically flips a switch in a separate, isolated circuit. The two circuits never touch. This is how factories and buildings safely control heavy machinery."*

Key talking points:
- Relay = electromagnet + mechanical switch
- Electrical isolation: low-voltage control circuit is physically separated from high-voltage load circuit
- Safety: even if something goes wrong with the sensor, the isolation protects the user
- In our kit, we use the relay at 5V level only (no AC mains) for safety in the classroom

### Physical Build (17 min)
**Project 13: Smart Emergency Switch *(New)***

| Step | Action |
|------|--------|
| 1 | Keep flame sensor on Sensor Dock 1 from previous class |
| 2 | Connect flame sensor → IN1 |
| 3 | Connect relay module → OUT1 |
| 4 | Switch setting: **Unlink**, **Invert on OUT1** |
| 5 | Connect buzzer to the relay's normally-closed (NC) output terminals (the relay acts as a switch for the buzzer's own power) |
| 6 | Connect battery pack → Power port |
| 7 | Teacher lights candle near the flame sensor |

### Outcome (5 min)
- **What you see/hear:** Normally, the relay is closed and the buzzer has power (buzzing). When fire is detected → relay opens → buzzer STOPS (simulating cutting power to a device in an emergency).
- **Science link:** The relay demonstrates electromagnetic switching and circuit isolation. The Invert switch makes fire detection OPEN the relay instead of closing it.
- **Discussion:** "In a factory, this relay could cut power to a motor, stopping a machine in an emergency. What other emergency stop systems can you think of?"

---

## Class 5.3 — Safety Module: Capstone & Review

### Pre-requisites
- All Module 5 builds available

### Science Concept (5 min)
**Review: Radiation, Combustion, Relay, Electrical Isolation**

### Physical Build (10 min)
**Creative Challenge**

| Challenge | Description |
|-----------|-------------|
| A | Connect flame sensor to drive both the relay AND the buzzer/LED eyes independently (Unlink mode, relay on OUT1 with Invert, buzzer on OUT2 without Invert) |
| B | Replace the flame sensor with the distance sensor — now the relay activates when someone comes close. Design a "security alarm" that cuts power when an intruder is detected |

### Outcome (15 min — Presentations + Assessment)
- Students demonstrate their safety system to the class with a 2-minute explanation
- **Module 5 Assessment:** "Explain in your own words: Why is the relay safer than directly connecting the logic board to a 220V fan? Use the word 'isolation' in your answer."

---

# Module 6: Environmental Science & Air Quality

## Class 6.1 — Air Pollution: What's in the Air We Breathe?

### Pre-requisites
- Baseboard, stand bits, MQ135 gas sensor, buzzer, LED eyes, logic board, battery pack, wires

### Science Concept (8 min)
**Topic: Air Pollution — pollutants, greenhouse gases, health effects (NCERT Class 8 Ch.18)**

> *"Teacher begins: The air we breathe is mostly nitrogen (78%) and oxygen (21%). But human activities add harmful gases — CO₂ from vehicles, SO₂ from factories, NO₂ from burning fuel, and smoke from fires. These pollutants cause breathing problems and global warming. The MQ135 sensor in your kit has a special coating of tin-dioxide (SnO₂) that changes its electrical resistance when these gases touch it. More gas = lower resistance = more current = sensor triggers!"*

Key talking points:
- Major pollutants: CO₂, CO, NH₃, NOₓ, SO₂, alcohol vapours, benzene, smoke
- Greenhouse effect: CO₂ and methane trap heat in the atmosphere
- MQ135 sensor: SnO₂ surface adsorbs gas molecules → resistance drops → signal generated
- Real-world application: air quality index (AQI), pollution monitors in cities

### Physical Build (17 min)
**Project 14: Air Quality Monitor *(New)***

| Step | Action |
|------|--------|
| 1 | Use stand bits (stationary project) |
| 2 | Mount MQ135 sensor on Sensor Dock 1 |
| 3 | Connect MQ135 → IN1 (3-pin wire) |
| 4 | Connect buzzer → OUT1 (2-pin wire) |
| 5 | Connect LED eyes → OUT2 (2-pin wire) |
| 6 | Enable **Link switch** |
| 7 | Connect battery pack → Power port |
| 8 | **Test:** Hold a cotton ball soaked in nail polish remover (acetone) ~5 cm from the sensor. Or blow gently on the sensor (CO₂ from breath). |

### Outcome (5 min)
- **What you see/hear:** When gas/volatile vapour is near the sensor, buzzer sounds and LED eyes glow — air quality alert!
- **Science link:** The SnO₂ coating on the MQ135 sensor changes resistance when gas molecules are adsorbed. This is a real chemical process demonstrating how pollutants interact with materials.
- **Safety:** Only use teacher-approved test substances. Never use matches or toxic chemicals.

---

## Class 6.2 — Automated Environmental Control with Relay

### Pre-requisites
- MQ135 build from Class 6.1 + 5V relay module

### Science Concept (7 min)
**Topic: Automated response to environmental changes; feedback control (NCERT Class 8 Ch.18)**

> *"Teacher begins: In real buildings, when air quality drops, exhaust fans automatically turn on to push polluted air out and bring fresh air in. How? A gas sensor detects pollution → sends a signal → relay activates a fan motor. This is called automated environmental control. Today, we'll build exactly this using the MQ135 sensor and relay!"*

### Physical Build (18 min)
**Project 15: Smart Ventilation Alert *(New)***

| Step | Action |
|------|--------|
| 1 | Keep MQ135 on Sensor Dock 1 from previous class |
| 2 | Connect MQ135 → IN1 |
| 3 | Connect relay → OUT1 |
| 4 | Connect buzzer to relay's output terminals (simulating an exhaust fan) |
| 5 | Switch setting: **Unlink**, **Non-invert** |
| 6 | Connect battery pack → Power port |
| 7 | Blow gently on the MQ135 sensor |

### Outcome (5 min)
- **What you see/hear:** When gas detected → relay clicks ON → buzzer (simulating fan) activates. Clean air → relay clicks OFF → fan stops.
- **Science link:** Automated environmental control using sensor → relay → actuator chain. In real systems, the relay would control a high-power exhaust fan.
- **Discussion:** "List 3 places where automatic ventilation is critical (chemical labs, underground parking, kitchens)."

---

## Class 6.3 — Environment Module: Capstone & Course Review

### Pre-requisites
- All Module 6 builds available; journal/notebook

### Science Concept (5 min)
**Topic: Full Course Review — Light, Sound, Motion, Water, Fire, Air**

> *"Teacher begins: Over the past 20 classes, you have learned about light reflection, IR sensing, sound vibration, frequency, differential drive, conductivity, heat radiation, combustion, relay isolation, air pollution, and automated control — all using one small robot kit and zero coding! Let's celebrate what you've learned."*

### Physical Build (10 min)
**Final Challenge — Design Your Own Project**

| Challenge | Description |
|-----------|-------------|
| A | Combine any 2 sensors to create a NEW project not in the manual. Give it a name and explain the science. |
| B | Write a "Challenge Card" for a classmate: describe the inputs, outputs, and switch settings — but don't tell them the science. Let them figure out why it works! |

### Outcome (15 min — Final Presentations + Course Assessment)
- Each student/group presents their original project to the class.
- **Final Assessment:** Complete a one-page "Science Journal Summary" with:
  - 6 science concepts learned (one per module)
  - Your favourite project and why
  - One real-world problem you could solve with sensors and a relay

---

# Appendix: Switch Settings Quick Reference

| Project | IN1 Sensor | IN2 Sensor | OUT1 | OUT2 | Link? | Invert? |
|---------|-----------|-----------|------|------|-------|---------|
| P1: Wake Up | Light Sensor | — | LED Eyes | — | Unlink | Non-invert |
| P2: Say Hi | Distance Sensor | — | Buzzer | — | Unlink | Non-invert |
| P3: Morning Alarm | Light Sensor | — | Buzzer | — | Unlink | Non-invert |
| P4: Light Follower | Light Sensor | — | Motor 1 | Motor 2 | **Link** | Non-invert |
| P5: Pet Me | Distance 1 | Distance 2 | Motor 2\* | Motor 1\* | Unlink | Non-invert |
| P6: Line Follower | Distance 1 ↓ | Distance 2 ↓ | Motor 1 | Motor 2 | **Link** | Non-invert |
| P7: Cliff Avoider | Distance 1 → IN2\* | Distance 2 → IN1\* | Motor 1 | Motor 2 | **Link** | Non-invert |
| P8: Auto Tap | Distance Sensor | — | Pump | LED Eyes | **Link** | Non-invert |
| P9: Tank Alarm | Water Sensor | — | Buzzer | Pump | Unlink | **Invert OUT2** |
| P10: Planter | Water Sensor | — | Pump | Buzzer | **Link** | Non-invert |
| P11: Timed Alarm | NE555 Timer | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P12: Fire Alarm | Flame Sensor | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P13: Emergency Switch | Flame Sensor | — | Relay | — | Unlink | **Invert OUT1** |
| P14: Air Monitor | MQ135 | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P15: Ventilation | MQ135 | — | Relay | — | Unlink | Non-invert |

\* *Cross-connected or reversed for differential drive / cliff avoidance*

---

# Appendix: Materials Checklist per Module

| Module | Components Needed |
|--------|-------------------|
| 1 — Light | Baseboard, Stand bits, Logic board, Battery pack, Light sensor, Distance sensor, LED eyes, Buzzer, Motors ×2, Motor T ×4, Tyres, Castor wheel, 3-pin wires, 2-pin wires |
| 2 — Sound | Baseboard, Stand bits, Logic board, Battery pack, NE555 Timer, Distance sensor, Buzzer, LED eyes, 3-pin wires, 2-pin wires |
| 3 — Motion | Baseboard, Logic board, Battery pack, Distance sensors ×2, Motors ×2, Motor T ×4, Tyres, Castor wheel, Black tape, 3-pin wires, 2-pin wires |
| 4 — Water | Baseboard, Stand bits, Logic board, Battery pack, Water sensor, Distance sensor, Water pump, Buzzer, LED eyes, Water pipe, Bowls, Double-sided tape, 3-pin wires, 2-pin wires |
| 5 — Fire/Safety | Baseboard, Stand bits, Logic board, Battery pack, Flame sensor, 5V Relay module, Buzzer, LED eyes, Candle (teacher only), 3-pin wires, 2-pin wires |
| 6 — Air Quality | Baseboard, Stand bits, Logic board, Battery pack, MQ135 Gas sensor, 5V Relay module, Buzzer, LED eyes, 3-pin wires, 2-pin wires |
