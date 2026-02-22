# DigiBot 2.0 — Curriculum Framework

> A **7-Module syllabus** that organizes the DigiBot 2.0 kit's 16 projects into science-themed learning paths. Each module is designed for 3–4 classes of 30 minutes each.

---

## Module Overview

| Module | Science Theme | NCERT Mapping | Key Components | Classes |
|--------|--------------|---------------|----------------|---------|
| 1 | Introduction to Electronics & Circuits | Class 6: Electricity & Circuits | Soldering iron, LED, Resistor, Switch, Battery | 2 |
| 2 | The Physics of Light | Class 6 & 8: Light, Reflection | Light Sensor, IR Sensor, LED Eyes | 4 |
| 3 | The Physics of Sound & Timing | Class 8: Sound, Frequency | NE555 Timer, Buzzer, Distance Sensor | 3 |
| 4 | Motion, Force & Mechanics | Class 7 & 8: Motion, Force | DC Motors ×2, Castor Wheel, IR Sensors | 4 |
| 5 | Water, Conductivity & Circuits | Class 6 & 8: Circuits, Conductivity | Water Sensor, Water Pump, Buzzer | 3 |
| 6 | Environmental Science & Air Quality | Class 8 & 7: Pollution, Monitoring | MQ135 Gas Sensor, DC Fan, Buzzer, LED Eyes | 3 |
| 7 | Heat, Fire & Safety Automation | Class 7 & 8: Combustion, Heat | Flame Sensor, MQ135, 5V Relay, Water Pump | 3 |
| | | | **Total** | **22** |

---

## Module 1: Introduction to Electronics & Circuits
**Duration:** 2 classes × 30 min | **Age Group:** 6–14

### Policy Alignment
- **NEP 2020 §4.6:** Experiential, hands-on, discovery-oriented learning
- **NCERT Class 6 Ch.12:** Electricity & Circuits — open/closed circuits, conductors, insulators
- **ATL Handbook:** Pre-Tinker level — foundational skills before robotics

### Kit Components Used
Soldering iron · Strip board · LED · Resistor (330Ω) · Mini slide switch · Coin cell battery + holder · Safety goggles *(NOT part of DigiBot kit — school must arrange)*

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 1.1 | Electricity, Circuits & Soldering | Theory + Build | What is electricity? Conductors vs insulators. Sort objects. Then solder a real LED circuit: battery → switch → resistor → LED. |
| 1.2 | Meet DigiBot: From Circuits to Robots | Theory + Demo | Soldering was hard! DigiBot makes it easy. Bridge table maps switch → sensor, LED → outputs, brain → logic board. Kit orientation + teacher demo of S-L-O pattern. |

### Challenge Card (Take-Home)
> *"Draw a circuit diagram of the LED circuit you soldered. Label the battery, switch, resistor, and LED. Show the direction of current flow."*

### ⚠️ Note
Soldering supplies (iron, solder wire, strip board, goggles) are **NOT** included in the DigiBot kit. The school or teacher must arrange these separately. Teacher supervision is mandatory during soldering.

---

## Module 2: The Physics of Light
**Duration:** 4 classes × 30 min | **Age Group:** 6–14

### Policy Alignment
- **NEP 2020 §4.6:** Experiential, hands-on, discovery-oriented learning
- **NCERT Class 6 Ch.11:** Light, Shadows and Reflections
- **NCERT Class 8 Ch.16:** Light — Laws of Reflection
- **ATL Handbook:** Pre-Tinker level — students observe, explore, build confidence

### Kit Components Used
Light Sensor (LDR) · Distance/IR Sensor · LED Eyes · Logic Board · Buzzer · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 2.1 | Science of Light | Theory | How does light travel? What is reflection? What is infrared light? Shine a torch to show straight-line travel. |
| 2.2 | Wake Up, DigiBot! | Build | Connect light sensor → IN1, LED eyes → OUT1. Observe LEDs glow when torch shines on sensor. |
| 2.3 | Laser Tripwire Alarm *(New)* | Build | Light sensor → IN1, Buzzer → OUT1. Invert switch ON. Buzzer sounds when laser/torch beam is broken! |
| 2.4 | Light Follower Bot | Build + Move | Add motors + castor wheel + Link switch. Robot follows a flashlight across the room. |

### Challenge Card (Take-Home)
> *"Can you make a tripwire that turns ON a light instead of a buzzer when someone walks past? What needs to change?"*

---

## Module 3: The Physics of Sound & Timing
**Duration:** 3 classes × 30 min | **Age Group:** 8–14

### Policy Alignment
- **NEP 2020 §4.5:** Reduce rote learning; emphasize conceptual understanding
- **NCERT Class 8 Ch.13:** Sound — Vibration, Frequency, Pitch
- **ATL Handbook:** Tinker Club level — students experiment with cause and effect

### Kit Components Used
NE555 Timer Module · Buzzer · Distance Sensor · LED Eyes · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 3.1 | What is Sound? | Theory | Sound = vibration. Touch buzzer while it beeps to feel vibration. Explain frequency & pitch using NCERT diagrams. |
| 3.2 | Say Hi with a Beep! | Build | Distance sensor → IN1, Buzzer → OUT1. Wave hand in front — DigiBot greets you with a beep. |
| 3.3 | Timed Alarm Bot *(New)* | Build | NE555 Timer → IN1, Buzzer → OUT1. Timer creates a delay before buzzer sounds. Discuss oscillation frequency. |

### Challenge Card (Take-Home)
> *"Observe how the NE555 timer blinks an LED. Can you explain what frequency means using the DigiBot timer?"*

---

## Module 4: Motion, Force & Mechanics
**Duration:** 4 classes × 30 min | **Age Group:** 8–14

### Policy Alignment
- **NEP 2020 §4.9:** Flexibility, vocational skills, physical education integration
- **NCERT Class 7 Ch.13:** Motion & Time — Speed, Distance, Graphs
- **NCERT Class 8 Ch.11:** Force & Pressure — Direction of Motion
- **ATL Handbook:** Tinker Lab level — real-time physical computing projects

### Kit Components Used
DC Motors ×2 · Motor T mounts · Tyres · Castor Wheel · Distance Sensors ×2 · Light Sensors · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 4.1 | How Motors Work | Theory + Build | Geared DC motors, speed, torque, forward/backward. One-sensor drive bot with motor flip experiment. |
| 4.2 | Pet Me, Please! | Build + Move | Two distance sensors → two motors (Unlink). Hand gestures steer robot via differential drive. |
| 4.3 | Line Follower Robot | Build + Move | Same hardware, sensors rotated downward. IR reflection on black vs white surfaces. |
| 4.4 | Cliff Avoider Bot | Build + Move (Capstone) | Hardest project: reversed wiring + correct sensor placement + turning logic — all combined. |

### Challenge Card (Take-Home)
> *"Flip your Motor T mounts upside down and run the Line Follower. What happens? Can you also make the Cliff Avoider drive backward off the table instead of away from it?"*

---

## Module 5: Water, Conductivity & Circuits
**Duration:** 3 classes × 30 min | **Age Group:** 8–14

### Policy Alignment
- **NEP 2020 §4.23:** Environmental awareness, water conservation, sanitation
- **NCERT Class 6 Ch.12:** Electricity & Circuits — conductors and insulators
- **NCERT Class 8 Ch.14:** Chemical Effects of Electric Current — conductivity of liquids
- **ATL Handbook:** Real-world problem solving — agricultural automation

### Kit Components Used
Water/Moisture Sensor · Water Pump · Buzzer · Distance Sensor · LED Eyes · Water Pipe · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 5.1 | Does Water Conduct Electricity? | Theory | Wet soil vs dry soil — why does electricity flow through wet earth? NCERT conductivity experiment. |
| 5.2 | Automatic Hand Tap | Build | Distance sensor → IN1, Water pump → OUT1, LED eyes → OUT2 (Link). Pump activates when hand detected. |
| 5.3 | Water Tank Full Alarm | Build | Water sensor → IN1, Buzzer → OUT1, Water pump → OUT2 (Invert). Pump fills glass; buzzer alarms when full. |

### Challenge Card (Take-Home)
> *"Project: Automatic Watering Planter — Connect the water sensor to soil. Can you make DigiBot water your plant only when the soil is dry?"*

---

## Module 6: Environmental Science & Air Quality
**Duration:** 3 classes × 30 min | **Age Group:** 10–14

### Policy Alignment
- **NEP 2020 §4.23:** Environmental awareness, sanitation, knowledge of critical issues
- **NCERT Class 8 Ch.18:** Pollution of Air & Water — pollutants, greenhouse gases
- **NCERT Class 7 Ch.18:** Wastewater Story — environmental monitoring
- **ATL Handbook:** Innovation solving community problems — air quality monitoring

### Kit Components Used
MQ135 Air Quality Sensor · DC Fan · Buzzer · LED Eyes · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 6.1 | Pollutant Testing Lab | Theory + Build | Test 4 real pollutants (agarbatti smoke, hand sanitizer, breath CO₂, nail polish remover). MQ135 sensor detects them all! Students fill a Pollutant Log Sheet. |
| 6.2 | Smart Ventilation | Build | MQ135 → IN1, DC fan → OUT1, LED eyes → OUT2 (Link). Real fan blows air when gas detected — automated ventilation! |
| 6.3 | Air Quality Patrol | Field Investigation | Carry DigiBot to different school locations. Use the potentiometer knob to find the trigger point at each spot. Count ridges to get a Pollution Score. Rank locations and draw an Air Quality Map. |

### Challenge Card (Take-Home)
> *"List 5 sources of air pollution in your home or school. For each, say whether the MQ135 sensor could detect it and why."*

---

## Module 7: Heat, Fire & Safety Automation
**Duration:** 3 classes × 30 min | **Age Group:** 10–14

### Policy Alignment
- **NEP 2020 §4.23:** Knowledge of critical safety issues facing communities
- **NCERT Class 7 Ch.4:** Heat — Transfer by radiation, convection, conduction
- **NCERT Class 8 Ch.6:** Combustion & Flame — fire produces heat and light
- **ATL Handbook:** Maker/Post-Tinker level — students build safety solutions

### Kit Components Used
Flame Sensor · MQ135 Gas Sensor · 5V Relay Module · Water Pump · Buzzer · LED Eyes · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 7.1 | What is Heat Radiation? | Theory + Build | Fire emits IR radiation. Flame sensor detects IR. Build a fire alarm bot (P14). |
| 7.2 | Safe Switching & Emergency | Theory + Build | Relay deep-dive: electromagnet, isolation, NC/NO. Flame sensor → relay emergency switch (P15). |
| 7.3 | Fire Suppression & Redundancy | Build (Capstone) | Stage A: Fire Extinguisher Bot — flame sensor triggers water pump to spray water on fire. Stage B: Add MQ135 for redundant detection using OR logic (P16). |

### Challenge Card (Take-Home)
> *"Why does the relay use 5V from DigiBot's logic board but can safely control a 12V or 220V device? Draw a circuit showing the isolation."*

### ⚠️ Safety Note
Flame sensor projects **must only use a small candle under teacher supervision**. The relay demonstration uses only the 5V logic-level output; no AC mains are connected. Discuss fire safety rules from NCERT and real-world fire alarm systems.

---

## Assessment Strategy (All Modules)

Following NEP 2020's emphasis on **formative assessment over summative exams**:

| Assessment Type | Method | When |
|----------------|--------|------|
| **Observation** | Teacher watches student build process, notes problem-solving behaviour | Every class |
| **Challenge Cards** | Take-home questions requiring drawing, writing, or experimentation | End of each module |
| **Peer Teaching** | Student explains their build to another student | Module 4 & 5 onwards |
| **Science Journal** | Students maintain a notebook: "What science did I learn today?" with diagrams | Ongoing |
| **Capstone Demo** | Each module ends with student demonstrating their working robot to the class | Last class of module |

---

## Full-Term Pacing Guide (23-Week Term)

| Week | Module | Classes | Cumulative |
|------|--------|---------|------------|
| 1–2 | Module 1: Introduction to Electronics | 2 | 2 |
| 3–6 | Module 2: Light | 4 | 6 |
| 7–9 | Module 3: Sound & Timing | 3 | 9 |
| 10–13 | Module 4: Motion & Mechanics | 4 | 13 |
| 14–16 | Module 5: Water & Conductivity | 3 | 16 |
| 17–19 | Module 6: Environment & Air Quality | 3 | 19 |
| 20–22 | Module 7: Heat, Fire & Safety | 3 | 22 |

> **Note:** 1 class per week at 30 minutes. Schools with 2 periods/week can complete the curriculum in 11 weeks.
