# DigiBot 2.0 — Robotics Curriculum Goals

> *Science-first, Build-second.* Every goal below maps a DigiBot 2.0 sensor or output component to a fundamental NCERT Science principle, ensuring that students learn **why** the hardware works before they learn **how** to wire it.

---

## 1. Introduction to Electronics & Circuits

### Curriculum Pointer
**NCERT Class 6 – Electricity & Circuits (Chapter 12)**

Students learn what electricity is, how circuits work (open vs closed), and identify conductors and insulators from everyday objects.

### Goal
Establish foundational electronics vocabulary and hands-on confidence **before** introducing sensors and robotics. Students learn that a **circuit** is a closed loop through which electricity flows, that a **switch** opens or closes this path, and that a **resistor** limits current to protect components. They solder a real LED circuit — then discover that DigiBot eliminates the tedium of soldering with plug-and-play wires, letting them focus on learning science instead.

### Physical Outcome (Manual Circuit)
| Component | Science Principle |
|---|---|
| **LED** | Electrical energy → light energy; polarity — current flows one way only (NCERT Class 6: Circuits) |
| **Switch** | Opens/closes a circuit path — controls current flow (NCERT Class 6: Open & Closed Circuits) |
| **Resistor** | Limits current flow to protect the LED from burning out (NCERT Class 6: Conductors & Insulators) |
| **Battery** | Provides the "push" (voltage) that makes electrons flow through the circuit |

### Kit Projects
- *No DigiBot projects in this module.* Students build a manual soldered LED circuit (battery → switch → resistor → LED) and then transition to the DigiBot kit in Class 1.2 with a teacher demo.

### Policy Alignment
- **NEP 2020 §4.6:** "Experiential learning will be adopted, including hands-on learning."
- **NCERT Class 6 Ch.12:** "An electric circuit provides a complete path for electricity to pass between the terminals of the cell."
- **ATL Handbook:** Pre-Tinker level — students build foundational skills and confidence before progressing to sensor-based robotics.

---

## 2. The Physics of Light

### Curriculum Pointer
**NCERT Class 6 – Light, Shadows & Reflections** | **Class 8 – Light (Chapter 16)**

Students explore how light travels in straight lines, how it reflects off surfaces, and how objects can be detected by reflected infrared (IR) light.

### Goal
Teach students that **infrared light** (a form of light invisible to the human eye) travels in a straight line, bounces off objects, and returns to a receiver — the same principle as visible light reflection described in NCERT. The Light Sensor uses a photoresistor whose resistance changes with light intensity, demonstrating the concept of **light-dependent electrical behaviour**.

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **Light Sensor** (LDR/Photoresistor) | Light intensity → resistance change → electrical signal (NCERT Class 6: Light & Shadows) |
| **Distance/IR Sensor** | IR emission → reflection off object → detection (NCERT Class 8: Laws of Reflection) |

### Kit Projects
- **Project 1 — Wake Up, DigiBot!** — LED eyes glow when light is detected by the LDR.
- **Project 3 — Laser Tripwire Alarm *(New)*** — Buzzer sounds when a light beam to the sensor is broken (Active-low logic via Invert switch).
- **Project 3 — Light Follower Bot** — Robot moves towards light using the LDR and Link switch.

### Policy Alignment
- **NEP 2020 §4.6:** "Experiential learning will be adopted, including hands-on learning."
- **ATL Handbook:** "Learning-by-doing teaching and learning methodology."
- **NCERT Class 6 Ch.11:** Students observe light reflection and shadow formation; DigiBot's sensors make this tangible.

---

## 3. The Physics of Sound

### Curriculum Pointer
**NCERT Class 8 – Sound (Chapter 13)**

Students learn that sound is produced by vibrations, that frequency determines pitch, and that an electrical oscillator can generate audible tones.

### Goal
Teach students that the **NE555 Timer IC** generates an electrical pulse at a set frequency. When this pulse drives a buzzer, it produces sound — directly demonstrating NCERT's concepts of **frequency, pitch, and vibration**. Students observe how changing the timer's resistor-capacitor values changes the buzzing interval, linking electrical oscillation to audible sound.

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **NE555 Timer Module** | Electrical oscillation → frequency → audible tone (NCERT Class 8: Sound & Frequency) |
| **Buzzer** | Vibrating piezo element → sound wave production (NCERT Class 8: Sound is produced by vibration) |

### Kit Projects
- **Project 5 — Timed Alarm Bot** *(New)* — NE555 timer creates a delay; after a set time, the buzzer sounds. Students learn how oscillation frequency maps to pitch.
- **Project 4 — Say Hi with a Beep!** — Buzzer sounds when distance sensor detects a hand, introducing the concept of sound as an output signal.

### Policy Alignment
- **NEP 2020 §4.5:** "Curriculum content will be reduced to its core essentials, to make space for critical thinking and inquiry-based learning."
- **NCERT Class 8 Ch.13:** "Sound is produced by vibrating objects; the number of oscillations per unit time is the frequency."

---

## 4. The Physics of Motion & Mechanics

### Curriculum Pointer
**NCERT Class 7 – Motion & Time (Chapter 13)** | **Class 8 – Force & Pressure (Chapter 11)**

Students learn about speed, distance, time, and how forces cause objects to move, turn, or stop.

### Goal
Teach students that a **DC motor** converts electrical energy into rotational motion. Two motors spinning at different speeds or directions cause the robot to **turn** (differential drive) — directly demonstrating NCERT's concepts of **speed, direction, and force**. The castor wheel demonstrates **friction and free-rolling motion**.

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **DC Motors (×2)** | Electrical energy → rotational motion (NCERT Class 7: Speed = Distance ÷ Time) |
| **Castor Wheel** | Low-friction, multi-directional wheel (NCERT Class 8: Friction) |
| **Distance Sensor (×2)** | Differential input → differential motor output → turning (NCERT Class 8: Force & Direction) |

### Kit Projects
- **Project 6 — One-Sensor Drive Bot** — One distance sensor + Link switch; motor flip experiment teaches forward/backward motion and geared DC motor fundamentals.
- **Project 7 — Pet Me, Please!** — Two distance sensors drive two motors (Unlink); hand gestures steer the robot via differential drive.
- **Project 8 — Line Follower Robot** — Two IR sensors rotated downward detect black and white lines; differential motor control follows the track.
- **Project 9 — Cliff Avoider Bot (Capstone)** — Reversed wiring + correct sensor placement + turning logic — combines all Module 3 concepts.

### Policy Alignment
- **NEP 2020 §4.9:** "Students will be given increased flexibility and choice of subjects, including physical education and vocational skills."
- **ATL Handbook §3.3:** Tinkering levels progress from observation → building → real-time projects.
- **NCERT Class 7 Ch.13:** "Distance-time graphs, speed, and uniform/non-uniform motion."

---

## 5. The Science of Water & Electrical Conductivity

### Curriculum Pointer
**NCERT Class 6 – Electricity & Circuits (Chapter 12)** | **Class 8 – Chemical Effects of Electric Current (Chapter 14)**

Students learn that water conducts electricity (especially impure water), and that conductivity changes with the presence of dissolved substances.

### Goal
Teach students that the **Water/Moisture Sensor** works because wet soil allows electricity to flow between two metal probes — directly demonstrating NCERT's concept of **electrical conductivity** of liquids. The water pump demonstrates conversion of **electrical energy to mechanical energy** (impeller pushing water).

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **Water/Moisture Sensor** | Conductivity of wet soil vs. dry soil (NCERT Class 8: Chemical Effects of Current) |
| **Water Pump** | Electrical energy → impeller rotation → water flow (NCERT Class 6: Circuits) |

### Kit Projects
- **Project 10 — Automatic Hand Tap** — Distance sensor triggers the water pump; demonstrates sensor-to-actuator loop.
- **Project 10 — Water Tank Full Alarm** — Water sensor detects rising water level; buzzer alarms when full. Uses **Invert switch** to stop the pump.
- **Project 11 — Automatic Watering Planter** — Water sensor in soil triggers pump and buzzer; demonstrates closed-loop automation.

### Policy Alignment
- **NEP 2020 §4.23:** "Environmental awareness including water and resource conservation."
- **NCERT Class 8 Ch.14:** "Liquids that conduct electricity are called conducting solutions; pure water is a poor conductor."
- **ATL Handbook:** Real-world problem solving — automated irrigation addresses genuine agricultural needs.

---

## 6. Environmental Science & Air Quality

### Curriculum Pointer
**NCERT Class 8 – Pollution of Air & Water (Chapter 18)** | **Class 7 – Wastewater Story (Chapter 18)**

Students learn about pollutants (CO₂, NO₂, SO₂), greenhouse gases, and air quality indicators.

### Goal
Teach students that the **MQ135 Gas/Air Quality Sensor** detects harmful gases (ammonia, NOₓ, CO₂, alcohol, benzene, smoke) by measuring changes in electrical resistance of a tin-dioxide (SnO₂) layer. Students test multiple real pollutants and learn to use the potentiometer as a calibration tool. The **DC Fan** demonstrates automated ventilation — converting electrical energy into airflow when gas is detected.

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **MQ135 Air Quality Sensor** | Gas molecules alter SnO₂ resistance → electrical signal (NCERT Class 8: Air Pollution) |
| **DC Fan** | Electrical energy → airflow for automated ventilation (NCERT Class 8: Pollution control) |
| **Buzzer + LED Eyes** | Alert system for poor air quality (NCERT Class 8: Effects of pollution on health) |

### Kit Projects
- **Project 12 — Air Quality Monitor** — MQ135 detects 4 real pollutants (agarbatti smoke, hand sanitizer vapour, breath CO₂, nail polish remover fumes); buzzer + LED alarm. Students fill a Pollutant Log Sheet.
- **Project 13 — Smart Ventilation System** — MQ135 + DC fan for automated air quality control. Real fan spins when gas detected — students feel actual airflow.

### Policy Alignment
- **NEP 2020 §4.23:** "Environmental awareness including water and resource conservation, sanitation and hygiene."
- **NCERT Class 8 Ch.18:** "When air is contaminated by unwanted substances which have a harmful effect on both the living and non-living, it is referred to as air pollution."
- **ATL Handbook:** Problem-solving focused on "local community issues" — air quality is a pressing urban and industrial concern.

---

## 7. Heat, Fire & Safety Automation

### Curriculum Pointer
**NCERT Class 7 – Heat (Chapter 4)** | **Class 8 – Combustion & Flame (Chapter 6)**

Students learn about heat transfer, combustion, fire safety, relay isolation, and redundant safety systems.

### Goal
Teach students that a **Flame Sensor** detects infrared radiation emitted by fire — linking NCERT concepts of **heat radiation** and **combustion**. The **5V Relay Module** demonstrates how a small, safe 5V signal can control a much larger load, teaching **electrical isolation**. Combining the flame sensor with the MQ135 gas sensor teaches **redundancy** and **OR logic** in safety-critical systems — if either sensor detects danger, the system responds.

### Physical Outcome (DigiBot)
| Sensor/Component | Science Principle |
|---|---|
| **Flame Sensor** | Detects IR radiation from fire (NCERT Class 8: Combustion emits heat & light) |
| **5V Relay Module** | Small signal controls large load; electrical isolation (NCERT Class 7: Conductors & Insulators) |
| **MQ135 + Flame Sensor** | Redundant detection: two sensors, different physics, OR logic (system-level safety) |
| **Water Pump** | Electrical → mechanical energy; fire suppression (NCERT Class 6: Circuits) |

### Kit Projects
- **Project 14 — Fire Alarm Bot** — Flame sensor detects candle flame; buzzer + LED alarm sounds. Students learn about heat radiation and IR detection.
- **Project 15 — Smart Emergency Switch** — Flame sensor + relay: when fire is detected, the relay cuts off a connected device (simulated with buzzer). Demonstrates industrial safety automation and electrical isolation.
- **Project 16 — Fire Extinguisher + Redundant Fire System** — Stage A: Water pump sprays water when flame detected. Stage B: Add MQ135 for redundant detection using OR logic — two different sensors detecting the same danger through different science.

### Policy Alignment
- **NEP 2020 §4.23:** "Knowledge of critical issues facing local communities" — fire safety is a universal household concern.
- **NCERT Class 8 Ch.6:** "Combustion is a chemical process in which a substance reacts with oxygen to give off heat; the zone of a flame."
- **NCERT Class 7 Ch.4:** "Heat flows from a hotter object to a cooler object; radiation does not require a medium."

---

## Summary: Sensor-to-Science Master Map

| # | Kit Component | NCERT Science Principle | Class Level |
|---|---|---|---|
| 1 | Light Sensor (LDR) | Light intensity, shadows, photoresistance | Class 6, 8 |
| 2 | Distance/IR Sensor | IR reflection, laws of reflection | Class 8 |
| 3 | NE555 Timer Module | Oscillation, frequency, pitch | Class 8 |
| 4 | DC Motors | Electrical → rotational energy, speed, force | Class 7, 8 |
| 5 | Water/Moisture Sensor | Electrical conductivity of liquids/soil | Class 6, 8 |
| 6 | Water Pump | Electrical → mechanical energy conversion | Class 6 |
| 7 | Buzzer | Vibration → sound wave | Class 8 |
| 8 | Flame Sensor | Heat radiation, combustion, IR detection | Class 7, 8 |
| 9 | MQ135 Gas Sensor | Air pollution, gas detection, chemical resistance | Class 8 |
| 10 | 5V Relay Module | Electrical isolation, safe switching, AC/DC | Class 7 |
| 11 | DC Fan | Electrical → airflow, automated ventilation | Class 8 |
| 12 | LED Eyes | Light emission, indicator circuits | Class 6 |
| 13 | Logic Board (Invert/Link) | NOT gate logic, combinational control | Class 8 |

---

## Global Outcome

This Goals document proves to government bodies, school boards, and CBSE/NCERT reviewers that **every single component** in the DigiBot 2.0 kit teaches a verifiable science concept from the national curriculum — without any coding, using only hardware-based logic and hands-on experimentation.
