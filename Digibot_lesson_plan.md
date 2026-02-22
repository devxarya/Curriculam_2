# DigiBot 2.0 — Detailed Lesson Plan

> **Format:** Each class is 30 minutes. Every class has three sections:
> 1. **Science Concept** — The theoretical physics/chemistry being taught (5–8 min)
> 2. **Physical Build** — Exactly what wires/sensors are plugged in (15–18 min)
> 3. **Outcome** — The visible/audible result of the experiment (2–5 min)
>
> **Rule:** Science First, Build Second. No coding. No software.

---

# Module 1: Introduction to Electronics & Circuits

## Class 1.1 — Electricity, Circuits & Your First Solder

### Pre-requisites
- Soldering iron, solder wire, strip board, safety goggles (NOT part of DigiBot kit — school/teacher must arrange)
- Per student: 1× LED, 1× resistor (330Ω), 1× mini slide switch, 1× coin cell battery holder + battery, hookup wire
- Whiteboard, markers, a torch

### Science Concept (10 min)
**Topic: What is Electricity? Open & Closed Circuits (NCERT Class 6 Ch.12)**

> *"Teacher begins: What happens when you switch on a torch? Light comes on! But how? Inside the torch, there's a BATTERY (it pushes electricity), WIRES (they carry electricity), and a BULB (it glows when electricity flows through it). Together, they form a CIRCUIT — a complete loop. If you break the loop anywhere — if you cut the wire or remove the battery — the light stops. That's called an OPEN circuit. When the loop is complete, that's a CLOSED circuit."*

Key talking points:
- Electricity = flow of tiny particles called electrons through a wire
- Battery = the push (voltage) that makes electrons move
- Water-pipe analogy: battery = pump, wire = pipe, current = water flowing through
- Conductors = materials that let electricity pass (metals, water with salt)
- Insulators = materials that block electricity (plastic, rubber, wood, glass)
- **Activity:** Pick up 5 classroom objects. Sort them into conductors and insulators. (Metal key = conductor, eraser = insulator, pencil graphite = conductor!)
- Open circuit = broken loop, no current flows
- Closed circuit = complete loop, current flows, LED glows
- Components vocabulary: **Battery** (push), **Wire** (path), **Switch** (gate — opens/closes the circuit), **Resistor** (speed bump — slows down current to protect the LED), **LED** (light that only works one way — long leg = positive, short leg = negative)

### Soldering Build (20 min)
**Activity: Build Your Own LED Circuit**

**⚠️ Safety Briefing (2 min):**
- Soldering iron tip is VERY HOT (300°C) — never touch it!
- Always place the iron on its stand when not using it
- Work in a well-ventilated area (open windows)
- Wear safety goggles
- Never point the iron at anyone

**Build Steps:**

| Step | Action |
|------|--------|
| 1 | Place the strip board on the table |
| 2 | Insert the battery holder leads into the board |
| 3 | Insert the mini slide switch — one leg connects to battery (+) |
| 4 | Insert the resistor (330Ω) — one leg to the switch, other leg to LED (+) long leg |
| 5 | Insert the LED — long leg (+) to resistor, short leg (−) to battery (−) |
| 6 | Teacher demonstrates how to solder: touch iron to joint, feed solder wire, hold 3 seconds, remove |
| 7 | Students solder each connection (teacher supervises closely) |
| 8 | Flip the switch ON — LED should glow! |

### Outcome (5 min — but flexible with soldering time)
- **What you see:** When the switch is ON, the LED glows. Switch OFF = LED stops. You just built a CLOSED CIRCUIT with your own hands!
- **Science link:** The battery pushes electrons through the wire. The switch opens/closes the path. The resistor slows down the current so the LED doesn't burn out. The LED converts electrical energy into light energy.
- **Polarity lesson:** Try flipping the LED around (swap the legs). What happens? Nothing! LEDs only work one way — they have POLARITY. Remember this for later!
- **Take-home:** Students keep their soldered LED circuit as a souvenir from their first electronics class.

---

## Class 1.2 — Meet DigiBot: From Circuits to Robots

### Pre-requisites
- DigiBot kit (complete, unboxed), student's soldered LED circuit from Class 1.1

### Science Concept (5 min)
**Topic: Why Robots? From Manual Circuits to Smart Circuits**

> *"Teacher begins: Remember how long it took to solder just ONE LED circuit yesterday? You had to be super careful with the hot iron, get the polarity right, and solder each connection one by one. Now imagine building a robot with motors, sensors, a buzzer, and LED eyes — you'd spend DAYS soldering! That's why engineers created kits like DigiBot. With DigiBot, you just PLUG coloured wires into ports — no soldering, no mess, no waiting. You can build a working robot in 5 minutes and spend the rest of the time learning the SCIENCE behind it."*

### The Bridge: From Your Circuit to DigiBot (10 min)

> *"Let's look at what you built in Class 1.1 and see how DigiBot does the same thing — but faster, safer, and smarter."*

| What you used in Class 1.1 | What DigiBot has | Why DigiBot is better |
|---|---|---|
| **Switch** (input — you pressed it) | **Sensors** (input — they detect light, distance, gas, water *automatically*!) | Sensors don't need you to press anything — they FEEL the world on their own |
| **LED** (output — it glowed) | **LED Eyes, Buzzer, Motors, Fan, Water Pump** (outputs) | Many different types of output, not just light |
| **Battery** (power source) | **Battery Pack** (same idea!) | Same concept, just packaged neatly |
| **Your brain** (you decided when to press switch) | **Logic Board** (it decides based on sensor readings — no coding needed!) | The logic board is the robot's brain — it reads the sensor and controls the output |
| **Soldered wires** (hard, slow, permanent) | **Plug-and-play wires + ports** (IN1, IN2, OUT1, OUT2) | Fast, reusable, no burns! |

### Kit Orientation (10 min)
**Unbox and identify every DigiBot component:**

| Category | Components |
|----------|------------|
| **Sensors (Inputs)** | Light sensor (LDR), Distance/IR sensor, MQ135 gas sensor, Water/moisture sensor, Flame sensor |
| **Outputs** | LED eyes, Buzzer, DC motors ×2, DC fan, Water pump |
| **Brain** | Logic board — has IN1, IN2 (input ports), OUT1, OUT2 (output ports) |
| **Switches** | Link/Unlink (connect or separate sensors), Invert/Non-invert (reverse the logic) |
| **Structure** | Baseboard, stand bits, motor T-mounts, tyres, castor wheel, wires |
| **Power** | Battery pack |
| **Special** | NE555 timer module, 5V relay module |

### Teacher Demo Build (5 min)
**Live demonstration of S-L-O pattern:**

| Step | Action |
|------|--------|
| 1 | Mount light sensor on Sensor Dock 1 |
| 2 | Connect light sensor → IN1 |
| 3 | Connect LED eyes → OUT1 |
| 4 | Connect battery pack |
| 5 | Shine torch on sensor → LED eyes glow! |
| 6 | Cover sensor → LED eyes turn off! |

> *"See? The SENSOR felt the light. The LOGIC BOARD decided what to do. The LED EYES did something. Sensor → Logic → Output. This is the pattern for EVERY project we'll build from Module 2 onwards!"*

### Outcome
- **What you learned:** "In Class 1.1, YOU were the brain — you pressed the switch. From now on, the SENSOR will be the input and the LOGIC BOARD will be the brain. You don't need to press anything — the robot decides on its own!"
- **Module 1 Assessment:** "Name 3 sensors in the DigiBot kit and tell me what each one detects. Explain the difference between your soldered circuit and a DigiBot build."

---

# Module 2: The Physics of Light

## Class 2.1 — What is Light? How Do Sensors "See"?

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
- **Class discussion:** "What would happen if we flipped the Invert switch? Predict before trying!" (Preview of Class 2.2)

---

## Class 2.2 — The NOT Gate & Laser Tripwire Alarm

### Pre-requisites
- Working "Wake Up, DigiBot!" setup from Class 2.1 with Light Sensor on IN1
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
**Project 2: Laser Tripwire Alarm *(New)***

| Step | Action |
|------|--------|
| 1 | Keep the Light Sensor → IN1 wiring from Class 2.1 |
| 2 | Swap the LED eyes for the **Buzzer** on OUT1 |
| 3 | Place a steady torch or laser pointer across the table, aiming directly at the Light Sensor |
| 4 | Turn on the robot. The buzzer should be sounding loudly! |
| 5 | Flip the **Invert switch** for OUT1 to ON |
| 6 | Observe: The buzzer immediately stops because the NOT gate flipped the "1" (Light) to a "0" (Silent) |
| 7 | **Test the Alarm:** Slide your hand between the torch and the sensor to break the beam! |

### Outcome (5 min)
- **What you see (and hear):** When the light beam is unbroken, the robot is silent. When a "thief" breaks the beam, the sensor reads Dark (0), the NOT gate flips it to ON (1), and the buzzer sounds!
- **Science link:** The Invert switch demonstrates digital logic inversion (NOT gate) to create an active-low security system.
- **Discussion:** "Our tripwire works, but we need a separate torch to shine the light. What if the robot could shine its *own invisible* light and look for the reflection instead?" (Preview of Class 2.3)

---

## Class 2.3 — Sensor Calibration & the Light Follower Bot

### Pre-requisites
- Working Laser Tripwire setup from Class 2.2 (Light Sensor on IN1)
- Motors ×2, motor T mounts, tyres, castor wheel

### Science Concept (5 min)
**Topic: Calibration and sensitivity — precision in science (NCERT Class 8: Measurement)**

> *"Teacher begins: Even real scientists must calibrate their instruments before taking readings. In our tripwire alarm, the sensor had to tell the difference between 'torch shining on it' and 'beam broken'. But what if the room is bright? It might get confused! The blue screw on your sensor is a calibration tool — it sets the threshold between ON and OFF. Today we'll learn to calibrate properly, then build a robot that follows light!"*

Key talking points:
- Calibration = adjusting an instrument to give accurate readings
- Sensitivity threshold: the boundary between ON and OFF
- Precision matters in both science labs and robotics

### Physical Build (18 min)
**Project 3: Light Follower Bot (Assembly + Calibration)**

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
| 9 | **Calibration:** Disconnect motors first. Shine torch at 5 cm, 15 cm, 30 cm — adjust blue screw until sensor LED activates only at desired distance. Reconnect motors. |

### Outcome (7 min)
- **What you see:** Flash a torch at the light sensor → both motors spin → DigiBot moves forward. Remove torch → motors stop.
- **Science link:** Light energy → electrical signal → motor rotation. The Link switch connects both outputs to a single input. Calibration ensures the sensor responds only to the torch, not to ambient room light.
- **Challenge:** "Try leading DigiBot across the room using only a flashlight!"

---

## Class 2.4 — Infrared Light, Distance Detection & Free Play

### Pre-requisites
- Fully assembled Light Follower Bot from Class 2.3
- Distance/IR sensor available

### Science Concept (7 min)
**Topic: Infrared light — invisible light beyond red (NCERT Class 8 Ch.16)**

> *"Teacher begins: Our Light Follower is great, but it needs a separate torch. What if the robot could sense objects on its own? Not all light is visible! Beyond the red end of the rainbow, there is infrared (IR) light — our eyes cannot see it, but your TV remote uses it. The distance sensor on DigiBot has two tiny parts: one sends invisible IR light, and the other catches it when it bounces back from an object. This is the same physics as reflection, but with invisible light!"*

Key talking points:
- Electromagnetic spectrum: visible light is only a small part
- IR sensor = IR emitter + IR receiver (phototransistor)
- The distance sensor uses the same calibration screw concept you learned in Class 2.3

### Physical Build (8 min)
**Distance Sensor Demo & Comparison**

| Step | Action |
|------|--------|
| 1 | Keep the Light Follower Bot assembled from Class 2.3 |
| 2 | Swap light sensor for distance/IR sensor on Sensor Dock 1 |
| 3 | Connect distance sensor → IN1 (3-pin wire) |
| 4 | Calibrate: place hand 10 cm from sensor, adjust blue screw until sensor LED turns ON |
| 5 | Observe: wave hand in front → motors spin. Remove hand → motors stop. |

### Outcome (15 min — Free Play & Review)
- **What you see:** The robot now responds to your hand instead of a torch — it detects objects using invisible IR light!
- **Science link:** The IR sensor emits invisible light, detects its reflection, and triggers the motors — no separate torch needed. Students apply the calibration skills from Class 2.3 to a new sensor.
- **Free Play:** Students take turns leading each other's DigiBot robots around the room — some with flashlights (light sensor), some with hand gestures (distance sensor).
- **Class discussion:** "What's the difference between the light sensor and the distance sensor? One needs an external light source, the other has its own!"
- **Module 2 Assessment:** Students sketch both sensor circuits and explain the difference between LDR (passive) and IR distance sensor (active).

---

# Module 3: The Physics of Sound & Timing

## Class 3.1 — Sound is Vibration; Meet the Buzzer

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
**Project 4: Say Hi with a Beep!**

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

## Class 3.2 — The NE555 Timer: Electrical Oscillation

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
**Project 5: Timed Alarm Bot *(New)***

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

## Class 3.3 — Sound Project Showcase & Review

### Pre-requisites
- All builds from Class 3.1 and 2.2 available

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
- **Module 3 Assessment:** Oral quiz — "What is the difference between the NE555 timer signal and the distance sensor signal? One is periodic, one is event-triggered."

---

# Module 4: Motion, Force & Mechanics

## Class 4.1 — How Motors Work: Gears, Direction & Your First Moving Robot

### Pre-requisites
- Baseboard, motors ×2, motor T mounts, tyres, castor wheel, distance sensor ×1, logic board, battery pack, wires

### Science Concept (8 min)
**Topic: Electrical energy → rotational motion; Geared DC motors; Direction of force (NCERT Class 7 Ch.13, Class 8 Ch.11)**

> *"Teacher begins: What makes a wheel spin? Inside each motor is a coil of wire and a magnet. When electricity flows through the coil, it creates a magnetic field that pushes against the magnet — the shaft spins! But the shaft spins very fast and with little force. So we add gears — they slow down the speed but increase the force (torque). That's why our motors are called geared DC motors. Today we'll build a robot with ONE sensor and learn how changing motor direction works."*

Key talking points:
- DC motor: electrical energy → magnetic field → rotational motion
- Gears: trade speed for torque (like bicycle gears)
- Speed = Distance ÷ Time (draw a distance-time graph)
- Direction of motion depends on how the motor is mounted

### Physical Build (18 min)
**Project 6: One-Sensor Drive Bot**

| Step | Action |
|------|--------|
| 1 | Mount Motor 1 (left) and Motor 2 (right) using Motor T mounts (OK sticker visible = correct side) |
| 2 | Attach tyres via motor extenders |
| 3 | Place castor wheel in front mount |
| 4 | Mount distance sensor on Sensor Dock 1 (horizontal, facing forward) |
| 5 | Connect distance sensor → IN1 |
| 6 | Connect Motor 1 → OUT1, Motor 2 → OUT2 |
| 7 | Enable **Link switch** (both motors driven by one sensor) |
| 8 | Connect battery pack → Power port |
| 9 | Calibrate sensor for ~10 cm hand detection |
| 10 | **Experiment:** Wave hand → robot drives forward! |
| 11 | **Motor Flip Experiment:** Turn OFF. Flip BOTH Motor T mounts upside-down (OK sticker now hidden). Turn ON. Wave hand → robot now drives **backward**! |

### Outcome (4 min)
- **What you see:** With normal mounts → robot drives forward when hand is detected. With flipped mounts → same signal, but robot reverses!
- **Science link:** Flipping the motor mount reverses the direction of the shaft relative to the wheel. Same electrical signal, opposite physical motion. This is how real vehicles have forward and reverse gears.
- **Discussion:** "We used Link switch so one sensor drives both motors. But what if we wanted each motor to respond to its own sensor? That's next class!"

---

## Class 4.2 — Two Sensors, Two Motors: Pet Me, Please!

### Pre-requisites
- One-Sensor Drive Bot from Class 4.1; distance sensor ×2 (add second sensor)

### Science Concept (7 min)
**Topic: Differential drive — independent motor control creates steering (NCERT Class 8 Ch.11: Force & Direction)**

> *"Teacher begins: Last class, both motors did the same thing because of the Link switch. Today we Unlink them! Each sensor will control its own motor. If the left sensor sees your hand → left motor spins. If the right sensor sees your hand → right motor spins. What happens if only one motor spins? The robot TURNS! This is called differential drive — it's how tanks and wheelchairs steer."*

Key talking points:
- Unlink mode: each IN controls its own OUT independently
- Differential drive: two wheels at different speeds → turning
- One motor spinning + one stopped = robot turns toward the stopped side
- Both motors spinning = straight forward

### Physical Build (18 min)
**Project 7: Pet Me, Please!**

| Step | Action |
|------|--------|
| 1 | Keep motors and wheels from Class 4.1 (flip Motor T back to normal if needed — OK sticker visible) |
| 2 | Mount Distance Sensor 1 on Sensor Dock 1, Distance Sensor 2 on Sensor Dock 2 |
| 3 | Connect Distance Sensor 1 → IN1, Distance Sensor 2 → IN2 |
| 4 | Connect Motor 1 → OUT2, Motor 2 → OUT1 *(cross-connected!)* |
| 5 | Switch setting: **Unlink**, **Non-invert** |
| 6 | Connect battery pack; calibrate both sensors for ~10 cm hand detection |
| 7 | **Test:** Place both hands → forward. Remove left hand → turns right. Remove right hand → turns left. |

### Outcome (5 min)
- **What you see:** Place both hands in front → robot moves forward. Remove left hand → robot turns right (towards remaining hand). It follows your gestures like a pet!
- **Science link:** Two independent sensor-to-motor channels create differential drive. The cross-connection ensures the robot turns *towards* the detected hand.
- **Discussion:** "Notice the sensors face forward (horizontal). What happens if we point them downward at the floor? That's the Line Follower!"

---

## Class 4.3 — Line Following: IR Reflection on Surfaces

### Pre-requisites
- Pet Me robot from Class 4.2; black tape track on white floor

### Science Concept (7 min)
**Topic: IR reflection off black vs white surfaces (NCERT Class 8 Ch.16)**

> *"Teacher begins: Our Pet Me robot follows hands. But what if it could follow a path on the floor — all by itself? Here's the trick: white surfaces reflect IR light back to the sensor (ON). Black surfaces absorb IR — nothing comes back (OFF). By pointing our sensors DOWNWARD at the floor, they can see the difference between white floor and black tape. Same sensors, same motors — just a different orientation!"*

Key talking points:
- Black absorbs IR, white reflects IR
- Sensor orientation changes the robot's behaviour completely
- Same hardware as Pet Me, but sensors face down instead of forward
- Calibration is critical: adjust until white = both LEDs ON, black = LEDs OFF

### Physical Build (18 min)
**Project 8: Line Follower Robot**

| Step | Action |
|------|--------|
| 1 | Keep the Pet Me robot assembled from Class 4.2 |
| 2 | Rotate both distance sensors to face **vertically downward** |
| 3 | Connect Sensor 1 → IN1, Sensor 2 → IN2 |
| 4 | Connect Motor 1 → OUT1, Motor 2 → OUT2 *(Note: undo the cross-connection from Pet Me)* |
| 5 | Switch setting: **Unlink**, **Non-invert** |
| 6 | **Calibration (critical):** Place on white floor → both sensor LEDs should be ON. Move to black tape → LEDs should turn OFF. Adjust blue screws. |
| 7 | Place on circular black tape track |

### Outcome (5 min)
- **What you see:** DigiBot moves forward on white. When one sensor crosses over black tape, the corresponding motor adjusts — robot turns to stay on the line!
- **Science link:** IR absorption by black surfaces vs reflection by white surfaces drives the differential motor control. The same differential drive principle from Class 4.2, now automated.
- **Discussion:** "The sensors face down and see the floor. But what about the table edge — where the floor just... disappears? What would the sensor see? That's our next challenge!"

---

## Class 4.4 — Cliff Avoider: The Capstone Challenge

### Pre-requisites
- Line Follower from Class 4.3; a table with clear edges

### Science Concept (5 min)
**Topic: Edge detection, reversed logic, and the integration of motion concepts (NCERT Class 8 Ch.11: Force)**

> *"Teacher begins: This is the hardest project in Module 4 — it combines EVERYTHING you've learned. The sensors face downward (like Line Follower). Over the table, IR reflects back (ON). At the edge — nothing comes back (OFF). But here's the twist: we want the robot to turn AWAY from the edge. So we reverse the sensor connections. You'll need to think about motor direction, sensor placement, and wire logic all at once!"*

Key talking points:
- Edge = no surface = no IR reflection = sensor OFF
- Reversed wiring: Sensor 1 → IN2, Sensor 2 → IN1 (swapped!)
- This creates avoidance instead of following behaviour
- Same principle used in real Roomba vacuum robots
- Students must apply: motor direction (3.1), differential drive (3.2), sensor orientation (3.3), and reversed wiring (new)

### Physical Build (15 min)
**Project 9: Cliff Avoider Bot**

| Step | Action |
|------|--------|
| 1 | Keep sensors facing downward (same as Line Follower) |
| 2 | Position sensors so they extend slightly past the edge of the baseboard (they need to "see" the table edge) |
| 3 | **Reverse sensor connections:** Sensor 1 → IN2, Sensor 2 → IN1 |
| 4 | Connect Motor 1 → OUT1, Motor 2 → OUT2 |
| 5 | Switch setting: **Unlink**, **Non-invert** |
| 6 | **Safety:** Hold hands near table edges during testing! |
| 7 | Place DigiBot on table, aimed diagonally toward the edge |

### Outcome (10 min)
- **What you see:** DigiBot drives toward the table edge. When one sensor detects "no surface" (edge), the corresponding motor on the *opposite* side stops → DigiBot turns away from the cliff!
- **Safety:** Always hold hands near edges to catch DigiBot if calibration is off. Never let it fall.
- **Science link:** The reversed connections make the robot react to the *absence* of a reflected signal. This is edge detection — the same concept used in real vacuum robots and industrial safety systems.
- **Module 4 Assessment:** Students explain the 4 concepts they combined: *motor direction, differential drive, sensor orientation, and reversed wiring.* Each student draws a top-down diagram showing sensor and motor placement.

---

# Module 5: Water, Conductivity & Circuits

## Class 5.1 — Water Management: The Science of Automatic Taps

### Pre-requisites
- Baseboard, stand bits, distance sensor, water pump, LED eyes, logic board, battery pack, wires, water pipe, bowl of water

### Science Concept (8 min)
**Topic: Water Conservation & Sensor-Based Automation (NCERT Class 6 Ch.14, Class 8 Ch.18)**

> *"Teacher begins: Have you ever used a tap in a mall, airport, or hospital where you just place your hands underneath and water flows automatically? No handle, no knob — just wave your hand! These are called touchless or automatic taps. Why do buildings use them? Two big reasons: hygiene (you don't touch anything) and water conservation (the tap runs only when your hand is there, so no water is wasted). Today, we're going to build our own automatic tap using DigiBot! We'll use the distance sensor to detect a hand and a water pump to push water through a pipe — exactly like the real thing."*

Key talking points:
- Water is a precious natural resource — NCERT emphasises reducing wastage
- Automatic taps save water by running only when needed (sensor-controlled)
- The distance sensor (IR) detects a hand in front of it (same sensor from Module 2 & 3)
- Water pump: an electrical motor spins an impeller that pushes water out through a pipe

### Physical Build (18 min)
**Project 9: Automatic Hand Tap**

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
- **What you see:** Place hand in front of sensor → water flows out of the pipe, LED eyes glow. Remove hand → water & eyes stop. Just like the automatic taps in malls and airports!
- **Science link:** Distance sensor detects hand (IR reflection) → logic board sends power to pump → motor spins impeller → water flows. Sensor → Logic → Actuator loop. No water wasted when no hand is present.
- **Discussion:** "How much water do you think a regular dripping tap wastes in a day? Automatic taps solve this problem!"
- **Safety:** Keep water away from the logic board and battery pack!

---

## Class 5.2 — Electrical Conductivity: Meet the Water Sensor

### Pre-requisites
- Water sensor, water pump, buzzer, glass, large bowl of water, double-sided tape

### Science Concept (8 min)
**Topic: Conductors, Insulators, and Conductivity of Water (NCERT Class 6 Ch.12, Class 8 Ch.14)**

> *"Teacher begins: Last class our automatic tap used a distance sensor to detect a hand. But what if we want to detect water itself? Does water conduct electricity? Pure water does not! But the water in our taps, rivers, and soil has dissolved minerals and salts — these make it a conductor. Look at the water sensor in your kit — it has two metal probes close together. When water touches both probes, electricity flows between them and the sensor says ON. When dry, no flow — sensor says OFF. Today we'll use this sensor to build a smart water tank that fills itself and stops when full! But here's the challenge: we want the pump to STOP when the glass is full, not START. So we need the Invert switch! Remember: Invert = NOT gate = flip the output."*

Key talking points:
- Conductors (metals, salty water) vs Insulators (rubber, dry air, pure water)
- The water sensor probes detect the presence of water by measuring conductivity
- Invert switch revisited: reversing the output logic (NOT gate from Module 1)

### Physical Build (18 min)
**Project 10: Water Tank Full Alarm**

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

## Class 5.3 — Automatic Plant Watering & Module Review

### Pre-requisites
- Water sensor, water pump, buzzer, a potted plant (or simulated soil), bowl of water

### Science Concept (5 min)
**Topic: Closed-loop automation — sensor → decision → action (NCERT Class 6 Ch.12)**

> *"Teacher begins: What if DigiBot could water your plant automatically? The water sensor goes into the soil. When soil is dry → no conductivity → pump turns on → waters the plant. When soil is wet → conductivity → pump stops. This is a closed loop — the sensor continuously checks and the system responds!"*

### Physical Build (15 min)
**Project 11: Automatic Watering Planter**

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
- **Module 5 Assessment:** Draw a flowchart: Sensor reads soil → Is it dry? → Yes: pump on → No: pump off. Label each part with the science concept.

---

# Module 6: Environmental Science & Air Quality

## Class 6.1 — Air Pollution: What's in the Air We Breathe?

### Pre-requisites
- Baseboard, stand bits, MQ135 gas sensor, buzzer, LED eyes, logic board, battery pack, wires
- **Teacher supplies:** Agarbatti (incense stick), lighter, hand sanitizer, nail polish remover, cotton ball, whiteboard marker (optional)

### Science Concept (8 min)
**Topic: Air Pollution — pollutants, greenhouse gases, health effects (NCERT Class 8 Ch.18)**

> *"Teacher begins: The air we breathe is mostly nitrogen (78%) and oxygen (21%). But human activities add harmful gases — CO₂ from vehicles, SO₂ from factories, NO₂ from burning fuel, and smoke from fires. These pollutants cause breathing problems and global warming. The MQ135 sensor in your kit has a special coating of tin-dioxide (SnO₂) that changes its electrical resistance when these gases touch it. More gas = lower resistance = more current = sensor triggers! Today, we will test MULTIPLE pollutants and see the sensor react to each one."*

Key talking points:
- Major pollutants: CO₂, CO, NH₃, NOₓ, SO₂, alcohol vapours, benzene, smoke
- Greenhouse effect: CO₂ and methane trap heat in the atmosphere
- MQ135 sensor: SnO₂ surface adsorbs gas molecules → resistance drops → signal generated
- Real-world application: air quality index (AQI), pollution monitors in cities
- **Today's experiment:** We will test 4 different gas sources and see the sensor detect ALL of them!

### Physical Build (10 min)
**Project 12: Air Quality Monitor**

| Step | Action |
|------|--------|
| 1 | Use stand bits (stationary project) |
| 2 | Mount MQ135 sensor on Sensor Dock 1 |
| 3 | Connect MQ135 → IN1 (3-pin wire) |
| 4 | Connect buzzer → OUT1 (2-pin wire) |
| 5 | Connect LED eyes → OUT2 (2-pin wire) |
| 6 | Enable **Link switch** |
| 7 | Connect battery pack → Power port |
| 8 | Wait 30 seconds for the sensor to warm up |

### Pollutant Testing Lab (12 min)
**Test 4 different pollutants and fill the Pollutant Log Sheet!**

| # | Gas Source | What It Simulates | How To Test |
|---|-----------|-------------------|-------------|
| 1 | **Agarbatti (incense) smoke** | Smoke and carbon monoxide (CO) — what comes from burning things | Teacher lights one incense stick and holds it ~10 cm from the sensor |
| 2 | **Hand sanitizer** | Alcohol vapours (VOCs) — the kind released by cleaning products and paints | Squeeze a drop onto your palm, hold your open hand near the sensor |
| 3 | **Your breath** | Carbon dioxide (CO₂) — the gas you breathe out, and what cars release | Blow slowly and gently toward the sensor from ~5 cm |
| 4 | **Nail polish remover (acetone)** | Chemical fumes — similar to factory and industrial pollution | Dab a cotton ball, hold it near the sensor |

**Pollutant Log Sheet** (students fill this in their notebooks):

| Gas Source | Did the sensor trigger? (Yes/No) | How fast? (Instant / Few seconds / Slow) |
|------------|---|-|
| Agarbatti smoke | | |
| Hand sanitizer | | |
| Breath (CO₂) | | |
| Nail polish remover | | |

### Outcome (5 min)
- **What you see/hear:** The same sensor detects ALL different types of pollutants — smoke, alcohol vapour, CO₂, and chemical fumes. Each one makes the buzzer sound and LED eyes glow!
- **Science link:** The SnO₂ coating on the MQ135 sensor reacts to many different gas molecules. Smoke particles, alcohol molecules, and CO₂ all cause the resistance to change. That's why one sensor can detect multiple types of pollution — just like the real air quality monitors in smart cities.
- **Discussion:** "Which gas source triggered the sensor the fastest? Why do you think that is? Which everyday pollutant in your home or school could this sensor detect?"
- **Safety:** Only use teacher-approved test substances. The teacher handles the incense stick and lighter. Never use matches, toxic chemicals, or open flames near the sensor.

---

## Class 6.2 — Automated Ventilation: Sensor-Controlled Fan

### Pre-requisites
- MQ135 build from Class 6.1 + DC fan module + LED eyes

### Science Concept (7 min)
**Topic: Automated response to environmental changes; sensor-controlled actuators (NCERT Class 8 Ch.18)**

> *"Teacher begins: In real buildings, when air quality drops, exhaust fans automatically turn on to push polluted air out and bring fresh air in. How? A gas sensor detects pollution → sends a signal → fan motor starts spinning. This is called automated environmental control. Today, we'll build exactly this using the MQ135 sensor and a real fan! You will actually feel the breeze when bad air is detected."*

Key talking points:
- Sensor → Logic → Actuator: the same pattern from every module
- Fan is a DC motor with blades — converts electrical energy to airflow
- Automatic ventilation saves energy: fan runs only when needed
- Real-world: kitchen exhaust hoods, bathroom fans, car cabin air systems

### Physical Build (18 min)
**Project 13: Smart Ventilation System**

| Step | Action |
|------|--------|
| 1 | Keep MQ135 on Sensor Dock 1 from previous class |
| 2 | Connect MQ135 → IN1 |
| 3 | Connect DC fan → OUT1 |
| 4 | Connect LED eyes → OUT2 |
| 5 | Enable **Link switch** (both fan and LED from one sensor) |
| 6 | Switch setting: **Non-invert** |
| 7 | Connect battery pack → Power port |
| 8 | Blow gently on the MQ135 sensor |

### Outcome (5 min)
- **What you see/feel:** When gas detected → fan spins and you feel real airflow + LED eyes glow as a warning. Clean air → fan stops + LEDs off.
- **Science link:** Automated environmental control using sensor → logic → actuator chain. The fan converts electrical energy into kinetic energy of air molecules — moving polluted air away.
- **Discussion:** "List 3 places where automatic ventilation is critical (chemical labs, underground parking, kitchens). Why is a fan better than just an alarm?"

---

## Class 6.3 — Air Quality Patrol: Mapping Pollution in Your School

### Pre-requisites
- Baseboard, stand bits, MQ135 gas sensor, LED eyes, buzzer, logic board, battery pack, wires
- **Student supplies:** Notebook, pencil, black marker (for marking the potentiometer)

### Science Concept (8 min)
**Topic: Measuring and comparing pollution levels (NCERT Class 8 Ch.18)**

> *"Teacher begins: So far we know our MQ135 sensor can detect pollution, but can it tell us HOW MUCH pollution there is? Not directly — it's a yes/no sensor. But here's a clever trick: the blue knob (potentiometer) on the sensor sets HOW SENSITIVE it is. If you turn it all the way down, the sensor won't trigger unless there's A LOT of pollution. If you turn it all the way up, even a tiny bit of gas will set it off. So here's the idea: go to a location, start with the knob at the lowest sensitivity, and slowly turn it up until the sensor triggers. The more you had to turn, the cleaner the air! We can count the lines on the knob to get a POLLUTION SCORE for each place."*

Key talking points:
- Potentiometer = adjustable resistance = sensitivity control
- Low sensitivity setting = only triggers in very polluted air
- High sensitivity setting = triggers even in slightly polluted air
- Counting the lines on the knob from zero to trigger point gives us a number we can compare
- **Lower score = more polluted** (sensor triggers easily) | **Higher score = cleaner air** (sensor needs high sensitivity)

### Physical Build (5 min — Rebuild from Class 6.1)
**Air Quality Patrol Setup**

| Step | Action |
|------|--------|
| 1 | Mount MQ135 sensor on Sensor Dock 1 |
| 2 | Connect MQ135 → IN1 |
| 3 | Connect LED eyes → OUT1 (simple visual indicator, easy to see outdoors) |
| 4 | Connect buzzer → OUT2 |
| 5 | Enable **Link switch** |
| 6 | Connect battery pack |
| 7 | Turn the potentiometer knob to **minimum sensitivity** (fully to one side — sensor should NOT be triggered) |

### Field Investigation (15 min)
**Take DigiBot on a Pollution Patrol around the school!**

Visit 4–5 locations. At each one:
1. Hold DigiBot at waist height
2. Turn the knob to **minimum sensitivity** (LED eyes should be OFF)
3. **Slowly** turn the knob the other way until the LED eyes turn ON
4. **Mark the trigger point** on the knob with a black marker
5. Count the number of ridges/lines between zero and your mark — write it down
6. Reset the knob to minimum before moving to the next location

**Pollution Score Sheet:**

| Location | Lines from zero to trigger | Pollution Score |
|----------|---------------------------|-----------------|
| Classroom | | |
| Corridor | | |
| Canteen / Kitchen area | | |
| Near main gate / road | | |
| Near garden / trees | | |

### Outcome (7 min — Back in class)
- **What you found:** Different locations have different pollution scores! Near the road probably scored lowest (most polluted), and near the garden scored highest (cleanest air).
- **Science link:** The potentiometer controls how much resistance is in the sensor circuit. By adjusting it at each location, we're using it like a measuring scale — turning a simple on/off sensor into a tool that can compare air quality in different places. This is similar to how scientists calibrate instruments before taking readings.
- **Create your Air Quality Map:** Draw a simple map of your school. Write each location's pollution score on the map. Colour the dirty areas red and clean areas green.
- **Discussion:** "Why is the air near the road dirtier than near the garden? (Vehicle exhaust CO₂, NO₂ vs. trees absorbing CO₂ and releasing O₂.) Where should the school install an air purifier?"
- **Module 6 Assessment:** "Explain how we turned a simple on/off sensor into a measurement tool. What does a LOW pollution score mean? What does a HIGH pollution score mean?"

---

# Module 7: Heat, Fire & Safety Automation

## Class 7.1 — Heat Radiation and Combustion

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
**Project 14: Fire Alarm Bot**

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

## Class 7.2 — The Relay: Safe Switching & Emergency Systems

### Pre-requisites
- Same flame sensor build from Class 7.1 + 5V relay module

### Science Concept (8 min)
**Topic: Relays, electrical isolation, and safe switching (NCERT Class 7 Ch.4: Conductors & Insulators)**

> *"Teacher begins: The DigiBot logic board runs on safe 5V batteries. But what if you wanted to control a big 220V ceiling fan with a tiny 5V signal? You use a RELAY! A relay is like a remote-controlled switch — the 5V signal activates a tiny electromagnet which physically flips a switch in a separate, isolated circuit. The two circuits never touch. This is how factories and buildings safely control heavy machinery."*

Key talking points:
- Relay = electromagnet + mechanical switch
- Electrical isolation: low-voltage control circuit is physically separated from high-voltage load circuit
- Safety: even if something goes wrong with the sensor, the isolation protects the user
- In our kit, we use the relay at 5V level only (no AC mains) for safety in the classroom

### Physical Build (17 min)
**Project 15: Smart Emergency Switch**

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

## Class 7.3 — Fire Suppression & Redundant Safety Systems

### Pre-requisites
- Flame sensor, MQ135 gas sensor (from Module 5), water pump, buzzer, LED eyes, logic board, battery pack, wires, water pipe, bowl of water
- **Teacher supplies:** A small candle and lighter (TEACHER USE ONLY)

### Science Concept (8 min)
**Topic: Redundancy in safety-critical systems; OR logic (NCERT Class 7 Ch.4, Class 8 Ch.6)**

> *"Teacher begins: Real buildings don't rely on just one fire sensor. What if the heat detector fails? What if there's smoke but no visible flame? Engineers use REDUNDANCY — multiple different sensors detecting the same danger through different physics. Smoke detectors sense particles in air, heat detectors sense temperature, flame detectors sense IR radiation. If ANY one of them triggers, the safety system activates. This is called OR logic — Sensor A OR Sensor B = ALARM. Today, we'll build the most advanced project in the entire course — a fire suppression system with redundant detection!"*

Key talking points:
- Redundancy = multiple independent safety channels
- OR logic: if **either** sensor detects danger → system responds
- Flame sensor detects **IR radiation** (heat/light from fire)
- MQ135 detects **smoke and combustion gases** (chemical byproduct of fire)
- False positives: cooking smoke triggers MQ135 but not flame sensor — not a fire!
- False negatives: small flame may not produce enough smoke for MQ135 — but flame sensor catches it
- Two sensors with different physics → much better coverage than one sensor alone

### Physical Build — Stage A (10 min)
**Project 16A: Fire Extinguisher Bot**

| Step | Action |
|------|--------|
| 1 | Use stand bits (stationary project) |
| 2 | Mount flame sensor on Sensor Dock 1 (facing outward) |
| 3 | Connect flame sensor → IN1 |
| 4 | Connect water pump → OUT1 |
| 5 | Connect buzzer → OUT2 |
| 6 | Enable **Link switch** (both outputs from flame sensor) |
| 7 | Connect battery pack → Power port |
| 8 | Put water pump in bowl of water; attach pipe pointing toward the candle area |
| 9 | **Teacher lights candle** ~15 cm from sensor |

**Stage A Outcome:**
- **What you see:** Fire detected → water pump sprays water toward the flame + buzzer sounds alarm → fire is extinguished!
- **Science link:** Flame sensor detects IR radiation → logic board triggers both pump and buzzer. The water absorbs heat from the flame, bringing its temperature below the ignition point — extinguishing it.
- **Safety:** Keep water away from logic board and battery pack!

### Physical Build — Stage B (10 min modification)
**Project 16B: Redundant Fire Detection System**

Students modify the Fire Extinguisher Bot to add the MQ135 from Module 6:

| Step | Action |
|------|--------|
| 1 | Keep flame sensor on Sensor Dock 1 |
| 2 | Add MQ135 gas sensor on Sensor Dock 2 |
| 3 | Connect flame sensor → IN1 |
| 4 | Connect MQ135 → IN2 |
| 5 | Connect water pump → OUT1 (driven by flame sensor) |
| 6 | Connect buzzer → OUT2 (driven by MQ135) |
| 7 | Switch to **Unlink** mode (each sensor drives its own output independently) |
| 8 | Connect battery pack → Power port |
| 9 | **Test 1:** Teacher lights candle → flame sensor triggers water pump (fire suppression!) |
| 10 | **Test 2:** Blow on MQ135 → gas sensor triggers buzzer (smoke alarm!) |
| 11 | **Test 3:** Candle near both sensors → BOTH pump and buzzer activate (full response!) |

### Outcome (2 min)
- **What you see:** Two independent safety channels working together. Flame → water pump. Smoke → buzzer. Both → both activate. The system responds to EITHER threat!
- **Science link:** In Unlink mode, each sensor independently controls its own output. The overall system responds if EITHER sensor detects danger — that's OR logic at the system level! In a real building, sprinkler systems and smoke alarms are triggered by different sensor types. Together, they form a redundant safety net.
- **Hardware honesty moment:** "With our logic board, each sensor drives its own output independently. In a real building's computer, engineers can program true OR: either sensor triggers ALL outputs. That's one reason why advanced safety systems use microcontrollers — something you might learn when you start coding!"
- **Module 7 Assessment:** Students explain why redundancy is important in safety systems. "What could go wrong with only one sensor? Give two examples of false positives and false negatives."

---

# Appendix: Switch Settings Quick Reference

| Project | IN1 Sensor | IN2 Sensor | OUT1 | OUT2 | Link? | Invert? |
|---------|-----------|-----------|------|------|-------|---------|
| P1: Wake Up | Light Sensor | — | LED Eyes | — | Unlink | Non-invert |
| P2: Laser Tripwire | Light Sensor | — | Buzzer | — | Unlink | **Invert OUT1** |
| P3: Light Follower | Light Sensor | — | Motor 1 | Motor 2 | **Link** | Non-invert |
| P4: Say Hi | Distance Sensor | — | Buzzer | — | Unlink | Non-invert |
| P5: Timed Alarm | NE555 Timer | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P6: One-Sensor Drive | Distance Sensor | — | Motor 1 | Motor 2 | **Link** | Non-invert |
| P7: Pet Me | Distance 1 | Distance 2 | Motor 2\* | Motor 1\* | Unlink | Non-invert |
| P8: Line Follower | Distance 1 ↓ | Distance 2 ↓ | Motor 1 | Motor 2 | Unlink | Non-invert |
| P9: Cliff Avoider | Distance 1 → IN2\* | Distance 2 → IN1\* | Motor 1 | Motor 2 | Unlink | Non-invert |
| P9: Auto Tap | Distance Sensor | — | Pump | LED Eyes | **Link** | Non-invert |
| P10: Tank Alarm | Water Sensor | — | Buzzer | Pump | Unlink | **Invert OUT2** |
| P11: Planter | Water Sensor | — | Pump | Buzzer | **Link** | Non-invert |
| P12: Air Monitor | MQ135 | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P13: Ventilation | MQ135 | — | Fan | LED Eyes | **Link** | Non-invert |
| P14: Fire Alarm | Flame Sensor | — | Buzzer | LED Eyes | **Link** | Non-invert |
| P15: Emergency Switch | Flame Sensor | — | Relay | — | Unlink | **Invert OUT1** |
| P16A: Fire Extinguisher | Flame Sensor | — | Pump | Buzzer | **Link** | Non-invert |
| P16B: Redundant Fire | Flame Sensor | MQ135 | Pump | Buzzer | Unlink | Non-invert |

\* *Cross-connected or reversed for differential drive / cliff avoidance*

---

# Appendix: Materials Checklist per Module

| Module | Components Needed |
|--------|-------------------|
| 1 — Light | Baseboard, Stand bits, Logic board, Battery pack, Light sensor, Distance sensor, LED eyes, Buzzer, Motors ×2, Motor T ×4, Tyres, Castor wheel, 3-pin wires, 2-pin wires |
| 2 — Sound | Baseboard, Stand bits, Logic board, Battery pack, NE555 Timer, Distance sensor, Buzzer, LED eyes, 3-pin wires, 2-pin wires |
| 3 — Motion | Baseboard, Logic board, Battery pack, Distance sensors ×2, Motors ×2, Motor T ×4, Tyres, Castor wheel, Black tape, 3-pin wires, 2-pin wires |
| 4 — Water | Baseboard, Stand bits, Logic board, Battery pack, Water sensor, Distance sensor, Water pump, Buzzer, LED eyes, Water pipe, Bowls, Double-sided tape, 3-pin wires, 2-pin wires |
| 5 — Air Quality | Baseboard, Stand bits, Logic board, Battery pack, MQ135 Gas sensor, DC fan, Buzzer, LED eyes, 3-pin wires, 2-pin wires |
| 6 — Fire/Safety | Baseboard, Stand bits, Logic board, Battery pack, Flame sensor, MQ135 Gas sensor, 5V Relay module, Water pump, Buzzer, LED eyes, Water pipe, Bowls, Candle (teacher only), 3-pin wires, 2-pin wires |
