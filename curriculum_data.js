// DigiBot 2.0 Curriculum Data
const MODULES = [
  {
    id: 1, title: "The Physics of Light", icon: "💡", classes: 4, age: "6–14",
    ncert: "Class 6 Ch.11 & Class 8 Ch.16", theme: "Light, Shadows, Reflection",
    components: "Light Sensor (LDR) · Distance/IR Sensor · LED Eyes · Logic Board · Buzzer · Battery Pack",
    policy: [
      "NEP 2020 §4.6: Experiential, hands-on, discovery-oriented learning",
      "NCERT Class 6 Ch.11: Light, Shadows and Reflections",
      "NCERT Class 8 Ch.16: Light — Laws of Reflection",
      "ATL Handbook: Pre-Tinker level — observe, explore, build confidence"
    ],
    activities: [
      { num: "1.1", name: "Science of Light", type: "Theory", desc: "How does light travel? What is reflection? What is infrared light?" },
      { num: "1.2", name: "Wake Up, DigiBot!", type: "Build", desc: "Light sensor → IN1, LED eyes → OUT1. LEDs glow when torch shines on sensor." },
      { num: "1.3", name: "Laser Tripwire Alarm", type: "Build", desc: "Light sensor → IN1, Buzzer → OUT1. Buzzer sounds when laser beam is broken." },
      { num: "1.4", name: "Light Follower Bot", type: "Build + Move", desc: "Motors + castor wheel + Link switch. Robot follows a flashlight." }
    ],
    challenge: "Can you make DigiBot's eyes glow ONLY when it is dark? Hint: What does the Invert switch do?",
    goals: {
      pointer: "NCERT Class 6 – Light, Shadows & Reflections | Class 8 – Light (Chapter 16)",
      summary: "Students explore how light travels in straight lines, reflects off surfaces, and how objects can be detected by reflected infrared (IR) light.",
      goal: "Teach students that infrared light travels in a straight line, bounces off objects, and returns to a receiver. The Light Sensor uses a photoresistor whose resistance changes with light intensity, demonstrating light-dependent electrical behaviour.",
      outcomes: [
        { component: "Light Sensor (LDR/Photoresistor)", principle: "Light intensity → resistance change → electrical signal (NCERT Class 6)" },
        { component: "Distance/IR Sensor", principle: "IR emission → reflection off object → detection (NCERT Class 8)" }
      ],
      projects: ["Project 1 — Wake Up, DigiBot! — LED eyes glow when light is detected.", "Project 3 — Laser Tripwire Alarm — Buzzer sounds when laser beam is broken.", "Project 4 — Light Follower Bot — Robot moves towards light using LDR and Link switch."]
    },
    lessons: [
      {
        id: "1.1", title: "What is Light? How Do Sensors \"See\"?",
        prereqs: "DigiBot baseboard assembled with stand bits; Light sensor, LED eyes, logic board, battery pack, connecting wires ready",
        science: {
          topic: "Light travels in straight lines; light-dependent resistance (NCERT Class 6 Ch.11)", duration: "8 min",
          narration: "Teacher begins: Can you see this torch light? Light always travels in a straight line — that is why shadows have sharp edges. Today, we'll learn about a Light Dependent Resistor (LDR). It is like an electronic eye — when light falls on it, electricity flows easily. When it is dark, electricity struggles to pass through.",
          points: ["Light travels in straight lines (draw on board: torch → object → shadow)", "LDR = resistor whose resistance decreases when light intensity increases", "Light sensor module has LDR + potentiometer (sensitivity screw) + indicator LED"]
        },
        build: {
          title: "Project 1: Wake Up, DigiBot!", duration: "18 min",
          steps: ["Place 4 stand bits on baseboard corners", "Mount light sensor horizontally on Sensor Dock 1", "Mount LED eyes on the front of DigiBot", "Place logic board in the centre; secure with board holders", "Connect light sensor → IN1 (3-pin wire)", "Connect LED eyes → OUT1 (2-pin wire)", "Connect battery pack → Power port", "Switch setting: Unlink, Non-invert on both switches", "Adjust blue sensitivity screw: shine torch → sensor LED should glow"]
        },
        outcome: {
          duration: "4 min", result: "When torch shines on the light sensor, the LED eyes glow. Remove the torch → eyes turn off.",
          scienceLink: "The LDR allows more current to flow when illuminated, which the logic board interprets as a \"1\" (ON) signal, powering the LED eyes.",
          discussion: "What would happen if we flipped the Invert switch? Predict before trying!"
        }
      },
      {
        id: "1.2", title: "The NOT Gate & Laser Tripwire Alarm",
        prereqs: "Working 'Wake Up, DigiBot!' setup from Class 1.1 with Light Sensor on IN1; Buzzer available for swap; A steady torch or a cheap red laser pointer (Teacher use/supervision)",
        science: {
          topic: "Active-low logic; Inversion and the NOT gate (NCERT Class 8 Ch.16)", duration: "8 min",
          narration: "Teacher begins: High-tech security systems use laser tripwires. If someone crosses the beam, an alarm sounds! If the laser is shining on the sensor, the sensor says ON. We want the buzzer to be silent when the laser is ON, and to alarm when the laser is OFF (broken beam). Our logic board has an Invert switch that works exactly like a NOT gate!",
          points: ["Active-low logic: system triggers when signal is broken", "NOT gate truth table: Input 0 (Dark) → Output 1 (Alarm); Input 1 (Light) → Output 0 (Silent)", "The Invert switch implements a hardware NOT gate"]
        },
        build: {
          title: "Project 3: Laser Tripwire Alarm (New)", duration: "17 min",
          steps: ["Keep the Light Sensor → IN1 wiring from Class 1.1", "Swap the LED eyes for the Buzzer on OUT1", "Place a steady torch or laser pointer across the table, aiming directly at the Light Sensor", "Turn on the robot. The buzzer should be sounding loudly!", "Flip the Invert switch for OUT1 to ON", "Observe: Buzzer stops because NOT gate flipped the '1' to a '0'", "Test the Alarm: Slide hand between torch and sensor to break the beam!"]
        },
        outcome: {
          duration: "5 min", result: "When light beam is unbroken, robot is silent. When 'thief' breaks beam, sensor reads Dark (0), NOT gate flips to ON (1), and buzzer sounds!",
          scienceLink: "The Invert switch demonstrates digital logic inversion (NOT gate) to create an active-low security system.",
          discussion: "Our tripwire works, but we need a separate torch. What if the robot could shine its own invisible light and look for the reflection instead?"
        }
      },
      {
        id: "1.3", title: "Infrared Light and Distance Detection",
        prereqs: "Distance/IR sensor, light sensor, motors ×2, motor T mounts, castor wheel, tyres",
        science: {
          topic: "Infrared light — invisible light beyond red (NCERT Class 8 Ch.16)", duration: "7 min",
          narration: "Teacher begins: Not all light is visible! Beyond the red end of the rainbow, there is infrared (IR) light. Your TV remote uses IR. The distance sensor on DigiBot has two parts: one sends invisible IR light, and the other catches it when it bounces back from an object.",
          points: ["Electromagnetic spectrum: visible light is only a small part", "IR sensor = IR emitter + IR receiver (phototransistor)", "Potentiometer adjusts detection range (sensitivity)"]
        },
        build: {
          title: "Project 4: Light Follower Bot (Assembly)", duration: "18 min",
          steps: ["Mount motors using Motor T in Motor Dock 1 and Motor Dock 2", "Attach tyres via motor extenders", "Place castor wheel in front mount", "Mount light sensor on Sensor Dock 1", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Connect light sensor → IN1", "Enable Link switch (both motors from one sensor)", "Connect battery pack → Power port"]
        },
        outcome: {
          duration: "5 min", result: "Flash a torch at the light sensor → both motors spin → DigiBot moves forward. Remove torch → motors stop.",
          scienceLink: "Light energy → electrical signal → motor rotation. The Link switch connects both outputs to a single input.",
          discussion: "Try leading DigiBot across the room using only a flashlight!"
        }
      },
      {
        id: "1.4", title: "Light Follower: Calibration & Free Play",
        prereqs: "Fully assembled Light Follower Bot from Class 1.3",
        science: {
          topic: "Calibration and sensitivity — precision in science (NCERT Class 8: Measurement)", duration: "5 min",
          narration: "Teacher begins: Even real scientists must calibrate their instruments before taking readings. Your light sensor needs calibration too — if it's too sensitive, DigiBot runs even under room light. If not sensitive enough, it won't notice the torch. The blue screw is your calibration tool.",
          points: ["Calibration = adjusting an instrument to give accurate readings", "Sensitivity threshold: the boundary between ON and OFF", "Precision matters in both science labs and robotics"]
        },
        build: {
          title: "Calibration Workshop", duration: "10 min",
          steps: ["Disconnect motors (prevent DigiBot running off table)", "Shine torch at different distances: 5 cm, 15 cm, 30 cm", "Adjust blue screw until sensor LED activates only at desired distance", "Reconnect motors"]
        },
        outcome: {
          duration: "15 min", result: "Free Play: Students take turns leading each other's DigiBot robots around the room with flashlights.",
          scienceLink: "Understanding sensor thresholds and calibration is essential in real-world engineering.",
          discussion: "Why does the robot sometimes jitter at the edge of the light beam?"
        }
      }
    ]
  },
  {
    id: 2, title: "The Physics of Sound & Timing", icon: "🔊", classes: 3, age: "8–14",
    ncert: "Class 8 Ch.13", theme: "Sound, Vibration, Frequency, Pitch",
    components: "NE555 Timer Module · Buzzer · Distance Sensor · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.5: Reduce rote learning; emphasize conceptual understanding", "NCERT Class 8 Ch.13: Sound — Vibration, Frequency, Pitch", "ATL Handbook: Tinker Club level — experiment with cause and effect"],
    activities: [
      { num: "2.1", name: "What is Sound?", type: "Theory", desc: "Sound = vibration. Touch buzzer while it beeps to feel vibration." },
      { num: "2.2", name: "Say Hi with a Beep!", type: "Build", desc: "Distance sensor → IN1, Buzzer → OUT1. Wave hand → DigiBot greets with a beep." },
      { num: "2.3", name: "Timed Alarm Bot", type: "Build", desc: "NE555 Timer → IN1, Buzzer → OUT1. Timer creates delay before buzzer sounds." }
    ],
    challenge: "Observe how the NE555 timer blinks an LED. Can you explain what frequency means using the DigiBot timer?",
    goals: {
      pointer: "NCERT Class 8 – Sound (Chapter 13)",
      summary: "Students learn that sound is produced by vibrations, that frequency determines pitch, and that an electrical oscillator can generate audible tones.",
      goal: "Teach students that the NE555 Timer IC generates an electrical pulse at a set frequency. When this drives a buzzer, it produces sound — demonstrating frequency, pitch, and vibration.",
      outcomes: [
        { component: "NE555 Timer Module", principle: "Electrical oscillation → frequency → audible tone (NCERT Class 8)" },
        { component: "Buzzer", principle: "Vibrating piezo element → sound wave production (NCERT Class 8)" }
      ],
      projects: ["Project 11 — Timed Alarm Bot — NE555 timer creates a delay; buzzer sounds.", "Project 2 — Say Hi with a Beep! — Buzzer sounds when distance sensor detects a hand."]
    },
    lessons: [
      {
        id: "2.1", title: "Sound is Vibration; Meet the Buzzer", prereqs: "Baseboard with stand bits, distance sensor, buzzer, logic board, battery pack, wires",
        science: {
          topic: "Sound is produced by vibrating objects; frequency & pitch (NCERT Class 8 Ch.13)", duration: "8 min",
          narration: "Teacher begins: Put your hand on your throat and hum. Feel that? Those are vibrations — and vibrations produce sound! The buzzer has a tiny metal disc inside that vibrates about 2,000 times per second. That's its frequency, measured in Hertz (Hz).",
          points: ["Sound = vibration travelling through air", "Frequency = number of vibrations per second (Hz)", "Human hearing range: 20 Hz – 20,000 Hz", "Buzzer frequency: ~2,000 Hz"]
        },
        build: { title: "Project 2: Say Hi with a Beep!", duration: "17 min", steps: ["Mount distance sensor on Sensor Dock 1 (horizontal)", "Place buzzer on Sensor Dock 2", "Connect distance sensor → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect battery pack → Power port", "Switch setting: Unlink, Non-invert", "Calibrate: place hand 10 cm from sensor, adjust blue screw"] },
        outcome: { duration: "5 min", result: "Wave your hand in front of DigiBot → buzzer beeps. Remove hand → buzzer stops.", scienceLink: "Distance sensor detects reflected IR → logic board powers buzzer → piezo element vibrates → sound wave.", discussion: "Touch the buzzer while it's beeping to feel vibrations directly." }
      },
      {
        id: "2.2", title: "The NE555 Timer: Electrical Oscillation", prereqs: "NE555 Timer module, buzzer, LED eyes, logic board, battery pack, wires",
        science: {
          topic: "NE555 Timer IC as an oscillator; linking electrical pulses to sound", duration: "8 min",
          narration: "Teacher begins: Imagine a clock ticking — tick, tick, tick. The NE555 timer does the same with electricity. It sends ON-OFF-ON-OFF signals at a regular rate. When this pulse drives the buzzer, you hear a rhythmic beeping!",
          points: ["NE555 is one of the most popular ICs ever made", "It generates a square wave: HIGH → LOW → HIGH → LOW", "Timing depends on resistors and capacitors", "Links to NCERT: oscillations per unit time = frequency"]
        },
        build: { title: "Project 11: Timed Alarm Bot", duration: "18 min", steps: ["Baseboard with stand bits", "Mount NE555 Timer module on Sensor Dock 1", "Connect NE555 Timer → IN1 (3-pin wire)", "Connect Buzzer → OUT1 (2-pin wire)", "Connect LED Eyes → OUT2 (2-pin wire)", "Enable Link switch (both outputs driven by timer)", "Connect battery pack → Power port", "Turn ON — observe rhythmic blinking and beeping"] },
        outcome: { duration: "4 min", result: "LED eyes blink and buzzer beeps at a regular rhythm — like a ticking clock.", scienceLink: "The NE555 creates an oscillating electrical signal. Each ON pulse powers the buzzer for a brief moment.", discussion: "Count how many beeps in 10 seconds. Divide by 10. That's the approximate frequency in Hz." }
      },
      {
        id: "2.3", title: "Sound Project Showcase & Review", prereqs: "All builds from Class 2.1 and 2.2 available",
        science: {
          topic: "Review — Sound, Vibration, Frequency, NOT gate", duration: "5 min",
          narration: "Teacher begins: Let's review! What produces sound? (Vibration.) What determines if a sound is high or low? (Frequency.) What does the NE555 timer do? (Oscillates.) Today you will modify your builds and demonstrate.",
          points: ["Review all key concepts", "Sound = vibration → frequency → pitch", "NE555 = periodic signal vs distance sensor = event-triggered signal"]
        },
        build: { title: "Modification Challenge", duration: "15 min", steps: ["Challenge A: Use Invert switch on 'Say Hi' project — buzzer beeps when NO hand", "Challenge B: Connect distance sensor to IN1 and NE555 to IN2 (Unlink) — control buzzer and LED independently"] },
        outcome: { duration: "10 min", result: "Each student/group presents their modification and explains the science behind it.", scienceLink: "Understanding the difference between periodic (timer) and event-triggered (sensor) signals.", discussion: "What is the difference between the NE555 timer signal and the distance sensor signal?" }
      }
    ]
  },
  {
    id: 3, title: "Motion, Force & Mechanics", icon: "⚙️", classes: 4, age: "8–14",
    ncert: "Class 7 Ch.13 & Class 8 Ch.11", theme: "Speed, Distance, Time, Force, Differential Drive",
    components: "DC Motors ×2 · Motor T mounts · Tyres · Castor Wheel · Distance Sensors ×2 · Light Sensors · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.9: Flexibility, vocational skills, physical education integration", "NCERT Class 7 Ch.13: Motion & Time — Speed, Distance, Graphs", "NCERT Class 8 Ch.11: Force & Pressure — Direction of Motion", "ATL Handbook: Tinker Lab level — real-time physical computing"],
    activities: [
      { num: "3.1", name: "How Do Things Move?", type: "Theory", desc: "Speed = Distance ÷ Time. Differential drive causes turning." },
      { num: "3.2", name: "Pet Me, Please!", type: "Build + Move", desc: "Two distance sensors → two motors. Hand gestures steer robot." },
      { num: "3.3", name: "Line Follower Robot", type: "Build + Move", desc: "Two IR sensors detect black tape on white floor autonomously." },
      { num: "3.4", name: "Cliff Avoider Bot", type: "Build + Move", desc: "IR sensors detect table edge; robot turns away from cliff." }
    ],
    challenge: "When you remove your left hand from the Pet Me robot, which motor keeps spinning? Which direction does it turn? Draw a diagram.",
    goals: {
      pointer: "NCERT Class 7 – Motion & Time (Ch.13) | Class 8 – Force & Pressure (Ch.11)",
      summary: "Students learn about speed, distance, time, and how forces cause objects to move, turn, or stop.",
      goal: "Teach students that a DC motor converts electrical energy into rotational motion. Two motors at different speeds cause the robot to turn (differential drive) — demonstrating speed, direction, and force.",
      outcomes: [
        { component: "DC Motors (×2)", principle: "Electrical energy → rotational motion (NCERT Class 7: Speed = Distance ÷ Time)" },
        { component: "Castor Wheel", principle: "Low-friction, multi-directional wheel (NCERT Class 8: Friction)" },
        { component: "Distance Sensor (×2)", principle: "Differential input → differential motor output → turning (Class 8: Force & Direction)" }
      ],
      projects: ["Project 5 — Pet Me, Please! — Hand gestures steer the robot.", "Project 6 — Line Follower Robot — IR sensors follow black and white lines.", "Project 7 — Cliff Avoider Bot — Sensors detect table edges; motors reverse."]
    },
    lessons: [
      {
        id: "3.1", title: "Speed, Direction, and Differential Drive", prereqs: "Baseboard, motors ×2, motor T mounts, tyres, castor wheel, distance sensors ×2, logic board, battery pack, wires",
        science: { topic: "Speed = Distance ÷ Time; Direction of force (NCERT Class 7 Ch.13, Class 8 Ch.11)", duration: "8 min", narration: "Teacher begins: Speed tells us how fast something moves. But direction matters too! A car turns because one wheel spins faster than the other. This is called differential drive. Our DigiBot has two motors — if only the right motor spins, DigiBot turns left!", points: ["Speed = Distance ÷ Time", "Differential drive: two wheels, independent control → steering", "Friction of castor wheel: low friction allows easy turning"] },
        build: { title: "Project 5: Pet Me, Please!", duration: "18 min", steps: ["Mount Motor 1 (left) and Motor 2 (right) using Motor T", "Attach tyres and castor wheel", "Mount Distance Sensor 1 on Dock 1, Sensor 2 on Dock 2", "Connect Sensor 1 → IN1, Sensor 2 → IN2", "Connect Motor 1 → OUT2, Motor 2 → OUT1 (cross-connected!)", "Switch: Unlink, Non-invert", "Connect battery pack; calibrate both sensors for ~10 cm"] },
        outcome: { duration: "4 min", result: "Place both hands → robot moves forward. Remove left hand → turns right. It follows your gestures like a pet!", scienceLink: "Two independent sensor-to-motor channels create differential drive.", discussion: "Which motor spins when you remove your right hand?" }
      },
      {
        id: "3.2", title: "Line Following: IR Reflection on Surfaces", prereqs: "Motors assembled; distance sensors ×2; black tape track on white floor",
        science: { topic: "IR reflection off black vs white surfaces (NCERT Class 8 Ch.16)", duration: "7 min", narration: "Teacher begins: White surfaces reflect most light — including IR. Black surfaces absorb most light. The sensor can tell the difference! Over white floor → IR returns → ON. Over black tape → IR absorbed → OFF.", points: ["Black absorbs IR, white reflects IR", "Sensor output changes based on surface color", "This principle enables autonomous line following"] },
        build: { title: "Project 6: Line Follower Robot", duration: "18 min", steps: ["Place both distance sensors vertically (facing downward)", "Connect Sensor 1 → IN1, Sensor 2 → IN2", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Enable Link switch", "Calibration: white floor → both LEDs ON, black tape → LEDs OFF", "Adjust blue screws on both sensors", "Place on circular black tape track"] },
        outcome: { duration: "5 min", result: "DigiBot moves forward on white; when one sensor crosses black tape, the motor adjusts — robot stays on the line!", scienceLink: "IR absorption by black surfaces vs reflection by white surfaces drives differential motor control.", discussion: "What happens at a sharp turn in the track?" }
      },
      {
        id: "3.3", title: "Cliff Avoider: Edge Detection", prereqs: "Line Follower build; a table with clear edges",
        science: { topic: "Gravity, falling, and safety sensing (NCERT Class 8 Ch.11: Force)", duration: "5 min", narration: "Teacher begins: What happens if DigiBot reaches the edge of a table? It falls! But sensors can see the edge. When the table surface is there, IR reflects. At the edge, IR doesn't return. We'll reverse connections so DigiBot turns AWAY from the edge!", points: ["Edge detection: surface present = reflection, edge = no reflection", "Reversed connections create avoidance behaviour", "Same principle used in real vacuum robots"] },
        build: { title: "Project 7: Cliff Avoider Bot", duration: "15 min", steps: ["Keep sensors facing downward (same as line follower)", "Reverse sensor connections: Sensor 1 → IN2, Sensor 2 → IN1", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Switch setting as per line follower", "Place DigiBot on table, aimed toward edge"] },
        outcome: { duration: "10 min", result: "DigiBot drives toward edge. When one sensor detects 'no surface', the motor stops → DigiBot turns away!", scienceLink: "Reversed connections make the robot react to absence of reflected signal — edge detection.", discussion: "Hold hands near edges to catch DigiBot. Never let it fall." }
      },
      {
        id: "3.4", title: "Motion Module: Free Drive & Review", prereqs: "All motion builds available",
        science: { topic: "Review: Speed, Differential Drive, IR Reflection, Edge Detection", duration: "5 min", narration: "Review session covering all Module 3 concepts.", points: ["Speed = Distance ÷ Time", "Differential drive enables steering", "IR reflection enables surface detection", "Reversed wiring creates avoidance logic"] },
        build: { title: "Creative Challenge", duration: "10 min", steps: ["Challenge A: Custom black tape track with sharp turns", "Challenge B: Obstacles on table edges — can Cliff Avoider navigate?", "Challenge C: Combine Pet Me with buzzer — beep while turning"] },
        outcome: { duration: "15 min", result: "Students race Line Followers on a shared track. Module 3 Assessment: draw top-down diagram showing sensor/motor placement.", scienceLink: "Integration of motion concepts: speed, differential drive, and sensor-based navigation.", discussion: "Draw a top-down diagram of your robot explaining why reversing wires changes behaviour." }
      }
    ]
  },
  {
    id: 4, title: "Water, Conductivity & Circuits", icon: "💧", classes: 3, age: "8–14",
    ncert: "Class 6 Ch.12 & Class 8 Ch.14", theme: "Conductivity, Circuits, Water Conservation",
    components: "Water/Moisture Sensor · Water Pump · Buzzer · Distance Sensor · LED Eyes · Water Pipe · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Environmental awareness, water conservation, sanitation", "NCERT Class 6 Ch.12: Electricity & Circuits — conductors and insulators", "NCERT Class 8 Ch.14: Chemical Effects of Electric Current — conductivity of liquids", "ATL Handbook: Real-world problem solving — agricultural automation"],
    activities: [
      { num: "4.1", name: "Does Water Conduct?", type: "Theory", desc: "Wet soil vs dry soil — why does electricity flow through wet earth?" },
      { num: "4.2", name: "Automatic Hand Tap", type: "Build", desc: "Distance sensor → pump. Pump activates when hand detected." },
      { num: "4.3", name: "Water Tank Full Alarm", type: "Build", desc: "Water sensor detects level; buzzer alarms when full; pump stops." }
    ],
    challenge: "Project: Automatic Watering Planter — Connect the water sensor to soil. Can you make DigiBot water your plant only when the soil is dry?",
    goals: {
      pointer: "NCERT Class 6 – Electricity & Circuits (Ch.12) | Class 8 – Chemical Effects of Electric Current (Ch.14)",
      summary: "Students learn that water conducts electricity (especially impure water), and that conductivity changes with dissolved substances.",
      goal: "Teach that the Water/Moisture Sensor works because wet soil allows electricity to flow between two metal probes — demonstrating electrical conductivity. The water pump demonstrates conversion of electrical energy to mechanical energy.",
      outcomes: [
        { component: "Water/Moisture Sensor", principle: "Conductivity of wet soil vs. dry soil (NCERT Class 8)" },
        { component: "Water Pump", principle: "Electrical energy → impeller rotation → water flow (NCERT Class 6)" }
      ],
      projects: ["Project 8 — Automatic Hand Tap — Distance sensor triggers the water pump.", "Project 9 — Water Tank Full Alarm — Water sensor detects rising water level; buzzer alarms.", "Project 10 — Automatic Watering Planter — Closed-loop automation for soil watering."]
    },
    lessons: [
      {
        id: "4.1", title: "Electrical Conductivity: Why Wet Soil Conducts", prereqs: "Baseboard, stand bits, distance sensor, water pump, LED eyes, logic board, battery pack, wires, water pipe, bowl of water",
        science: { topic: "Conductors, Insulators, and Conductivity of Water (NCERT Class 6 Ch.12, Class 8 Ch.14)", duration: "8 min", narration: "Teacher begins: Does water conduct electricity? Pure water does not! But water in soil, rivers, and taps has dissolved minerals — making it a conductor. The water sensor has two metal probes; when they are in wet soil, electricity flows between them.", points: ["Conductors (metals, salty water) vs Insulators (rubber, dry air, pure water)", "Water sensor probes measure conductivity of soil", "Water pump: motor spins an impeller that pushes water"] },
        build: { title: "Project 8: Automatic Hand Tap", duration: "18 min", steps: ["Use stand bits (no motors/wheels)", "Mount distance sensor on Sensor Dock 1 (horizontal)", "Mount LED eyes on front", "Connect distance sensor → IN1", "Connect water pump → OUT1", "Connect LED eyes → OUT2", "Enable Link switch", "Connect battery pack", "Put pump in bowl of water; pipe pointing into sink/second bowl"] },
        outcome: { duration: "4 min", result: "Place hand in front of sensor → water flows, LED eyes glow. Remove hand → water & eyes stop. Like an automatic tap!", scienceLink: "Distance sensor detects hand (IR reflection) → logic board → pump motor spins → water flows.", discussion: "Keep water away from the logic board and battery pack!" }
      },
      {
        id: "4.2", title: "Water Level Detection and the Invert Switch", prereqs: "Water sensor, water pump, buzzer, glass, bowl of water, double-sided tape",
        science: { topic: "Water conductivity in practice; the Invert switch revisited (NCERT Class 8 Ch.14)", duration: "7 min", narration: "Teacher begins: Today we use the water sensor directly — it detects water touching its metal probes. We want the pump to STOP when glass is full, not START. So we need the Invert switch! Invert = NOT gate = flip the output.", points: ["Water between probes = circuit closed = water detected", "Invert switch reverses logic: ON when dry, OFF when wet", "Combining sensor + Invert creates automatic fill-and-stop"] },
        build: { title: "Project 9: Water Tank Full Alarm", duration: "18 min", steps: ["Mount water sensor on Sensor Dock 1", "Tape sensor probes inside glass at desired level", "Connect water sensor → IN1", "Connect buzzer → OUT1", "Connect water pump → OUT2", "Use Invert switch on OUT2", "Put pump in large water bowl; pipe to glass", "Connect battery pack"] },
        outcome: { duration: "5 min", result: "Turn ON → pump fills glass. When water reaches probes, buzzer sounds and pump stops!", scienceLink: "Water between probes = electrical circuit closed. Invert switch makes pump work in reverse logic.", discussion: "This is exactly how water tank alarms work in real buildings!" }
      },
      {
        id: "4.3", title: "Automatic Plant Watering & Module Review", prereqs: "Water sensor, water pump, buzzer, potted plant (or simulated soil), bowl of water",
        science: { topic: "Closed-loop automation — sensor → decision → action (NCERT Class 6 Ch.12)", duration: "5 min", narration: "Teacher begins: What if DigiBot could water your plant automatically? Sensor in soil → dry = pump on → wet = pump off. This is a closed loop!", points: ["Closed-loop: sensor continuously checks, system responds", "Dry soil → no conductivity → pump ON", "Wet soil → conductivity → pump OFF"] },
        build: { title: "Project 10: Automatic Watering Planter", duration: "15 min", steps: ["Mount water sensor on Sensor Dock 1", "Push sensor probes into plant soil", "Connect water sensor → IN1", "Connect water pump → OUT1", "Connect buzzer → OUT2", "Enable Link switch, Non-invert", "Bowl with pump + pipe to plant soil", "Adjust sensitivity so sensor triggers only when truly wet"] },
        outcome: { duration: "10 min", result: "Dry soil → pump waters the plant + buzzer beeps. Soil gets wet → system stops.", scienceLink: "Closed-loop automation: sensor reads soil → dry? → pump on → wet? → pump off.", discussion: "Draw a flowchart: Sensor → Is it dry? → Yes: pump on → No: pump off. Label each part." }
      }
    ]
  },
  {
    id: 5, title: "Heat, Fire & Safety Automation", icon: "🔥", classes: 3, age: "10–14",
    ncert: "Class 7 Ch.4 & Class 8 Ch.6", theme: "Heat Radiation, Combustion, Relay, Safety",
    components: "Flame Sensor · 5V Relay Module · Buzzer · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Knowledge of critical safety issues facing communities", "NCERT Class 7 Ch.4: Heat — Transfer by radiation, convection, conduction", "NCERT Class 8 Ch.6: Combustion & Flame — fire produces heat and light", "ATL Handbook: Maker/Post-Tinker level — build safety solutions"],
    activities: [
      { num: "5.1", name: "What is Heat Radiation?", type: "Theory", desc: "Fire emits IR radiation. Flame sensor detects IR. Explain radiation vs conduction vs convection." },
      { num: "5.2", name: "Fire Alarm Bot", type: "Build", desc: "Flame sensor → buzzer + LED eyes. Alarm sounds when candle flame detected." },
      { num: "5.3", name: "Smart Emergency Switch", type: "Build", desc: "Flame sensor → Relay (Invert). Relay opens on fire detection, cutting off device." }
    ],
    challenge: "Why does the relay use 5V from DigiBot but can safely control a 12V or 220V device? Draw a circuit showing the isolation.",
    goals: {
      pointer: "NCERT Class 7 – Heat (Ch.4) | Class 8 – Combustion & Flame (Ch.6)",
      summary: "Students learn about heat transfer, combustion, fire, and fire safety.",
      goal: "Teach that a Flame Sensor detects infrared radiation emitted by fire — linking heat radiation and combustion. The 5V Relay Module demonstrates how a small signal controls a larger load, teaching electrical isolation and safety.",
      outcomes: [
        { component: "Flame Sensor", principle: "Detects IR radiation from fire (NCERT Class 8: Combustion emits heat & light)" },
        { component: "5V Relay Module", principle: "Small signal controls large load; electrical isolation (NCERT Class 7)" }
      ],
      projects: ["Project 12 — Fire Alarm Bot — Flame sensor detects candle; relay triggers alarm.", "Project 13 — Smart Emergency Switch — Flame sensor + relay cuts off connected device."]
    },
    lessons: [
      {
        id: "5.1", title: "Heat Radiation and Combustion", prereqs: "Baseboard, stand bits, flame sensor, buzzer, LED eyes, logic board, battery pack, wires. Teacher: small candle and lighter (TEACHER USE ONLY)",
        science: { topic: "Heat transfer by radiation; Combustion produces heat and light (NCERT Class 7 Ch.4, Class 8 Ch.6)", duration: "8 min", narration: "Teacher begins: How does the sun warm your face from 150 million km away? Through RADIATION — heat energy travels as invisible infrared waves. Fire also emits IR radiation. The flame sensor detects this IR. Today we build a fire alarm using real science!", points: ["Three modes of heat transfer: conduction, convection, radiation", "Combustion: fuel + oxygen → heat + light + CO₂ + H₂O", "Flame sensor detects IR radiation emitted by fire", "Fire safety rules from NCERT"] },
        build: { title: "Project 12: Fire Alarm Bot", duration: "17 min", steps: ["Use stand bits (stationary project)", "Mount flame sensor on Sensor Dock 1 (facing outward)", "Connect flame sensor → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect LED eyes → OUT2 (2-pin wire)", "Enable Link switch", "Connect battery pack", "Teacher lights candle ~15 cm from sensor"] },
        outcome: { duration: "5 min", result: "When candle approaches, buzzer sounds and LED eyes glow — a fire alarm!", scienceLink: "Flame emitting IR radiation → flame sensor detects IR → logic board triggers alarm.", discussion: "Where would you place this sensor in your home? Fire alarms are on ceilings because hot air rises (convection)." }
      },
      {
        id: "5.2", title: "The Relay: Safe Switching of High-Power Devices", prereqs: "Same flame sensor build + 5V relay module",
        science: { topic: "Relays, electrical isolation, and safe switching (NCERT Class 7 Ch.4)", duration: "8 min", narration: "Teacher begins: The DigiBot logic board runs on safe 5V. But what if you wanted to control a 220V fan with a 5V signal? You use a RELAY! A relay is a remote-controlled switch — the 5V signal activates a tiny electromagnet which flips a switch in a separate, isolated circuit.", points: ["Relay = electromagnet + mechanical switch", "Electrical isolation: low-voltage control separated from high-voltage load", "Safety: isolation protects the user", "In our kit: relay at 5V level only for classroom safety"] },
        build: { title: "Project 13: Smart Emergency Switch", duration: "17 min", steps: ["Keep flame sensor on Sensor Dock 1", "Connect flame sensor → IN1", "Connect relay module → OUT1", "Switch: Unlink, Invert on OUT1", "Connect buzzer to relay's NC output terminals", "Connect battery pack", "Teacher lights candle near sensor"] },
        outcome: { duration: "5 min", result: "Normally relay is closed and buzzer has power. Fire detected → relay opens → buzzer STOPS (simulating cutting power to device).", scienceLink: "Relay demonstrates electromagnetic switching and circuit isolation. Invert switch makes fire detection OPEN the relay.", discussion: "In a factory, this relay could stop a machine in an emergency. What other emergency stop systems exist?" }
      },
      {
        id: "5.3", title: "Safety Module: Capstone & Review", prereqs: "All Module 5 builds available",
        science: { topic: "Review: Radiation, Combustion, Relay, Electrical Isolation", duration: "5 min", narration: "Review session covering all Module 5 safety concepts.", points: ["Heat radiation = IR waves", "Combustion = fuel + oxygen → heat + light", "Relay = electromagnetic isolation switch", "Invert switch = NOT gate for output logic"] },
        build: { title: "Creative Challenge", duration: "10 min", steps: ["Challenge A: Flame sensor drives relay AND buzzer/LED independently (Unlink mode)", "Challenge B: Replace flame sensor with distance sensor — security alarm that cuts power"] },
        outcome: { duration: "15 min", result: "Students demonstrate their safety system with a 2-minute explanation.", scienceLink: "Integration of radiation detection, relay isolation, and logic inversion for safety automation.", discussion: "Explain why the relay is safer than directly connecting the logic board to 220V. Use the word 'isolation'." }
      }
    ]
  },
  {
    id: 6, title: "Environmental Science & Air Quality", icon: "🌿", classes: 3, age: "10–14",
    ncert: "Class 8 Ch.18 & Class 7 Ch.18", theme: "Air Pollution, Gas Detection, Environmental Monitoring",
    components: "MQ135 Air Quality Sensor · 5V Relay Module · Buzzer · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Environmental awareness, sanitation, knowledge of critical issues", "NCERT Class 8 Ch.18: Pollution of Air & Water — pollutants, greenhouse gases", "NCERT Class 7 Ch.18: Wastewater Story — environmental monitoring", "ATL Handbook: Innovation solving community problems — air quality monitoring"],
    activities: [
      { num: "6.1", name: "What Pollutes Our Air?", type: "Theory", desc: "Name pollutants: CO₂, NO₂, SO₂, smoke. How does MQ135 detect them?" },
      { num: "6.2", name: "Air Quality Monitor", type: "Build", desc: "MQ135 → Buzzer + LED eyes. Alarm triggers on gas/volatile vapour detection." },
      { num: "6.3", name: "Smart Ventilation Alert", type: "Build", desc: "MQ135 → Relay. Relay activates fan when gas concentration is high." }
    ],
    challenge: "List 5 sources of air pollution in your home or school. For each, say whether the MQ135 sensor could detect it and why.",
    goals: {
      pointer: "NCERT Class 8 – Pollution of Air & Water (Ch.18) | Class 7 – Wastewater Story (Ch.18)",
      summary: "Students learn about pollutants (CO₂, NO₂, SO₂), greenhouse gases, and air quality indicators.",
      goal: "Teach that the MQ135 Gas/Air Quality Sensor detects harmful gases by measuring changes in electrical resistance of a tin-dioxide (SnO₂) layer — demonstrating air pollution, greenhouse gases, and environmental monitoring.",
      outcomes: [
        { component: "MQ135 Air Quality Sensor", principle: "Gas molecules alter SnO₂ resistance → electrical signal (NCERT Class 8)" },
        { component: "Buzzer + LED Eyes", principle: "Alert system for poor air quality (NCERT Class 8: Effects of pollution on health)" }
      ],
      projects: ["Project 14 — Air Quality Monitor — MQ135 detects gas/smoke; buzzer and LED alert.", "Project 15 — Smart Ventilation Alert — MQ135 + relay activates external fan."]
    },
    lessons: [
      {
        id: "6.1", title: "Air Pollution: What's in the Air We Breathe?", prereqs: "Baseboard, stand bits, MQ135 gas sensor, buzzer, LED eyes, logic board, battery pack, wires",
        science: { topic: "Air Pollution — pollutants, greenhouse gases, health effects (NCERT Class 8 Ch.18)", duration: "8 min", narration: "Teacher begins: The air is mostly nitrogen (78%) and oxygen (21%). But human activities add harmful gases — CO₂, SO₂, NO₂, and smoke. The MQ135 sensor has a tin-dioxide (SnO₂) coating that changes resistance when these gases touch it. More gas = lower resistance = sensor triggers!", points: ["Major pollutants: CO₂, CO, NH₃, NOₓ, SO₂, smoke", "Greenhouse effect: CO₂ and methane trap heat", "MQ135: SnO₂ surface adsorbs gas → resistance drops → signal", "Real-world: AQI, pollution monitors in cities"] },
        build: { title: "Project 14: Air Quality Monitor", duration: "17 min", steps: ["Use stand bits (stationary project)", "Mount MQ135 sensor on Sensor Dock 1", "Connect MQ135 → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect LED eyes → OUT2 (2-pin wire)", "Enable Link switch", "Connect battery pack", "Test: hold cotton ball with nail polish remover ~5 cm from sensor, or blow gently (CO₂)"] },
        outcome: { duration: "5 min", result: "When gas/volatile vapour is near the sensor, buzzer sounds and LED eyes glow — air quality alert!", scienceLink: "The SnO₂ coating changes resistance when gas molecules are adsorbed. This is a real chemical process.", discussion: "Only use teacher-approved test substances. Never use matches or toxic chemicals." }
      },
      {
        id: "6.2", title: "Automated Environmental Control with Relay", prereqs: "MQ135 build from Class 6.1 + 5V relay module",
        science: { topic: "Automated response to environmental changes; feedback control (NCERT Class 8 Ch.18)", duration: "7 min", narration: "Teacher begins: In real buildings, when air quality drops, exhaust fans turn on automatically. A gas sensor detects pollution → relay activates a fan motor. This is automated environmental control. Today we build exactly this!", points: ["Sensor → relay → actuator = automated control", "Feedback: sensor continuously monitors", "Real buildings use gas sensors + exhaust fans", "Relay safely controls high-power fans"] },
        build: { title: "Project 15: Smart Ventilation Alert", duration: "18 min", steps: ["Keep MQ135 on Sensor Dock 1", "Connect MQ135 → IN1", "Connect relay → OUT1", "Connect buzzer to relay's output terminals (simulating fan)", "Switch: Unlink, Non-invert", "Connect battery pack", "Blow gently on MQ135 sensor"] },
        outcome: { duration: "5 min", result: "Gas detected → relay ON → buzzer (fan) activates. Clean air → relay OFF → fan stops.", scienceLink: "Automated environmental control using sensor → relay → actuator chain.", discussion: "List 3 places where automatic ventilation is critical (chemical labs, parking, kitchens)." }
      },
      {
        id: "6.3", title: "Environment Module: Capstone & Course Review", prereqs: "All Module 6 builds available; journal/notebook",
        science: { topic: "Full Course Review — Light, Sound, Motion, Water, Fire, Air", duration: "5 min", narration: "Teacher begins: Over 20 classes, you've learned about light reflection, IR sensing, sound vibration, frequency, differential drive, conductivity, heat radiation, combustion, relay isolation, air pollution, and automated control — all with one robot kit and zero coding!", points: ["6 modules covering physics, chemistry, and environmental science", "All sensors map to NCERT curriculum", "No coding required — pure hardware logic", "Science first, build second"] },
        build: { title: "Final Challenge — Design Your Own Project", duration: "10 min", steps: ["Challenge A: Combine any 2 sensors to create a NEW project. Name it and explain the science.", "Challenge B: Write a 'Challenge Card' for a classmate — describe inputs, outputs, switches, but don't reveal the science. Let them figure it out!"] },
        outcome: { duration: "15 min", result: "Each student/group presents their original project. Final Assessment: complete a one-page Science Journal Summary.", scienceLink: "Integration of all 6 modules: light, sound, motion, water, fire, and air quality.", discussion: "Write: 6 concepts learned, your favourite project, and one real-world problem you could solve with sensors and a relay." }
      }
    ]
  }
];
