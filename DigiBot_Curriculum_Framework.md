# DigiBot 2.0 — Curriculum Framework

> A **6-Module syllabus** that organizes the DigiBot 2.0 kit's 15 projects into science-themed learning paths. Each module is designed for 3–4 classes of 30 minutes each.

---

## Module Overview

| Module | Science Theme | NCERT Mapping | Key Components | Classes |
|--------|--------------|---------------|----------------|---------|
| 1 | The Physics of Light | Class 6 & 8: Light, Reflection | Light Sensor, IR Sensor, LED Eyes | 4 |
| 2 | The Physics of Sound & Timing | Class 8: Sound, Frequency | NE555 Timer, Buzzer, Distance Sensor | 3 |
| 3 | Motion, Force & Mechanics | Class 7 & 8: Motion, Force | DC Motors ×2, Castor Wheel, IR Sensors | 4 |
| 4 | Water, Conductivity & Circuits | Class 6 & 8: Circuits, Conductivity | Water Sensor, Water Pump, Buzzer | 3 |
| 5 | Heat, Fire & Safety Automation | Class 7 & 8: Combustion, Heat | Flame Sensor, 5V Relay, Buzzer | 3 |
| 6 | Environmental Science & Air Quality | Class 8: Air Pollution | MQ135 Gas Sensor, Relay, LED Eyes | 3 |
| | | | **Total** | **20** |

---

## Module 1: The Physics of Light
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
| 1.1 | Science of Light | Theory | How does light travel? What is reflection? What is infrared light? Shine a torch to show straight-line travel. |
| 1.2 | Wake Up, DigiBot! | Build | Connect light sensor → IN1, LED eyes → OUT1. Observe LEDs glow when torch shines on sensor. |
| 1.3 | Laser Tripwire Alarm *(New)* | Build | Light sensor → IN1, Buzzer → OUT1. Invert switch ON. Buzzer sounds when laser/torch beam is broken! |
| 1.4 | Light Follower Bot | Build + Move | Add motors + castor wheel + Link switch. Robot follows a flashlight across the room. |

### Challenge Card (Take-Home)
> *"Can you make a tripwire that turns ON a light instead of a buzzer when someone walks past? What needs to change?"*

---

## Module 2: The Physics of Sound & Timing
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
| 2.1 | What is Sound? | Theory | Sound = vibration. Touch buzzer while it beeps to feel vibration. Explain frequency & pitch using NCERT diagrams. |
| 2.2 | Say Hi with a Beep! | Build | Distance sensor → IN1, Buzzer → OUT1. Wave hand in front — DigiBot greets you with a beep. |
| 2.3 | Timed Alarm Bot *(New)* | Build | NE555 Timer → IN1, Buzzer → OUT1. Timer creates a delay before buzzer sounds. Discuss oscillation frequency. |

### Challenge Card (Take-Home)
> *"Observe how the NE555 timer blinks an LED. Can you explain what frequency means using the DigiBot timer?"*

---

## Module 3: Motion, Force & Mechanics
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
| 3.1 | How Do Things Move? | Theory | Speed = Distance ÷ Time. How does differential drive (two motors at different speeds) cause turning? |
| 3.2 | Pet Me, Please! | Build + Move | Two distance sensors → IN1/IN2, Two motors → OUT1/OUT2. Hand gestures steer robot left/right. |
| 3.3 | Line Follower Robot | Build + Move | Two IR sensors (vertical) detect black tape on white floor. Robot follows the track autonomously. |
| 3.4 | Cliff Avoider Bot | Build + Move | Two IR sensors detect table edge; reversed connections make robot turn away from the cliff. |

### Challenge Card (Take-Home)
> *"When you remove your left hand from the Pet Me robot, which motor keeps spinning? Which direction does the robot turn? Draw a diagram."*

---

## Module 4: Water, Conductivity & Circuits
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
| 4.1 | Does Water Conduct Electricity? | Theory | Wet soil vs dry soil — why does electricity flow through wet earth? NCERT conductivity experiment. |
| 4.2 | Automatic Hand Tap | Build | Distance sensor → IN1, Water pump → OUT1, LED eyes → OUT2 (Link). Pump activates when hand detected. |
| 4.3 | Water Tank Full Alarm | Build | Water sensor → IN1, Buzzer → OUT1, Water pump → OUT2 (Invert). Pump fills glass; buzzer alarms when full. |

### Challenge Card (Take-Home)
> *"Project: Automatic Watering Planter — Connect the water sensor to soil. Can you make DigiBot water your plant only when the soil is dry?"*

---

## Module 5: Heat, Fire & Safety Automation
**Duration:** 3 classes × 30 min | **Age Group:** 10–14

### Policy Alignment
- **NEP 2020 §4.23:** Knowledge of critical safety issues facing communities
- **NCERT Class 7 Ch.4:** Heat — Transfer by radiation, convection, conduction
- **NCERT Class 8 Ch.6:** Combustion & Flame — fire produces heat and light
- **ATL Handbook:** Maker/Post-Tinker level — students build safety solutions

### Kit Components Used
Flame Sensor · 5V Relay Module · Buzzer · LED Eyes · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 5.1 | What is Heat Radiation? | Theory | Fire emits infrared radiation. Flame sensor detects this IR. Explain radiation vs conduction vs convection. |
| 5.2 | Fire Alarm Bot *(New)* | Build | Flame sensor → IN1, Buzzer → OUT1, LED eyes → OUT2 (Link). When candle flame is detected, alarm sounds. |
| 5.3 | Smart Emergency Switch *(New)* | Build | Flame sensor → IN1, Relay → OUT1 (Invert). Relay is normally closed; on fire detection, relay opens and cuts off the connected device. Students learn safe switching and electrical isolation. |

### Challenge Card (Take-Home)
> *"Why does the relay use 5V from DigiBot's logic board but can safely control a 12V or 220V device? Draw a circuit showing the isolation."*

### ⚠️ Safety Note
Flame sensor projects **must only use a small candle under teacher supervision**. The relay demonstration uses only the 5V logic-level output; no AC mains are connected. Discuss fire safety rules from NCERT and real-world fire alarm systems.

---

## Module 6: Environmental Science & Air Quality
**Duration:** 3 classes × 30 min | **Age Group:** 10–14

### Policy Alignment
- **NEP 2020 §4.23:** Environmental awareness, sanitation, knowledge of critical issues
- **NCERT Class 8 Ch.18:** Pollution of Air & Water — pollutants, greenhouse gases
- **NCERT Class 7 Ch.18:** Wastewater Story — environmental monitoring
- **ATL Handbook:** Innovation solving community problems — air quality monitoring

### Kit Components Used
MQ135 Air Quality Sensor · 5V Relay Module · Buzzer · LED Eyes · Logic Board · Battery Pack

### Activities & Challenge Cards

| # | Activity | Type | Description |
|---|----------|------|-------------|
| 6.1 | What Pollutes Our Air? | Theory | Name pollutants: CO₂, NO₂, SO₂, smoke. How does the MQ135 sensor detect them? SnO₂ resistance changes. |
| 6.2 | Air Quality Monitor *(New)* | Build | MQ135 → IN1, Buzzer → OUT1, LED eyes → OUT2 (Link). Blow near sensor or hold nail polish remover nearby — alarm triggers. |
| 6.3 | Smart Ventilation Alert *(New)* | Build | MQ135 → IN1, Relay → OUT1. When gas concentration is high, relay activates an external fan (simulated with buzzer). Students learn automated environmental control. |

### Challenge Card (Take-Home)
> *"List 5 sources of air pollution in your home or school. For each, say whether the MQ135 sensor could detect it and why."*

---

## Assessment Strategy (All Modules)

Following NEP 2020's emphasis on **formative assessment over summative exams**:

| Assessment Type | Method | When |
|----------------|--------|------|
| **Observation** | Teacher watches student build process, notes problem-solving behaviour | Every class |
| **Challenge Cards** | Take-home questions requiring drawing, writing, or experimentation | End of each module |
| **Peer Teaching** | Student explains their build to another student | Module 3 & 5 onwards |
| **Science Journal** | Students maintain a notebook: "What science did I learn today?" with diagrams | Ongoing |
| **Capstone Demo** | Each module ends with student demonstrating their working robot to the class | Last class of module |

---

## Full-Term Pacing Guide (20-Week Term)

| Week | Module | Classes | Cumulative |
|------|--------|---------|------------|
| 1–4 | Module 1: Light | 4 | 4 |
| 5–7 | Module 2: Sound & Timing | 3 | 7 |
| 8–11 | Module 3: Motion & Mechanics | 4 | 11 |
| 12–14 | Module 4: Water & Conductivity | 3 | 14 |
| 15–17 | Module 5: Heat & Safety | 3 | 17 |
| 18–20 | Module 6: Environment & Air | 3 | 20 |

> **Note:** 1 class per week at 30 minutes. Schools with 2 periods/week can complete the curriculum in 10 weeks.
