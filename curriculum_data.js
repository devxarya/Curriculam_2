// DigiBot 2.0 Curriculum Data
const MODULES = [
  {
    id: 1, title: "Introduction to Electronics & Circuits", icon: "⚡", classes: 2, age: "6–14",
    ncert: "Class 6 Ch.12", theme: "Electricity, Circuits, Conductors, Insulators, Soldering",
    components: "Soldering iron · Strip board · LED · Resistor · Switch · Battery holder · Safety goggles (NOT part of DigiBot kit)",
    policy: ["NEP 2020 §4.6: Experiential, hands-on, discovery-oriented learning", "NCERT Class 6 Ch.12: Electricity & Circuits — open/closed circuits, conductors, insulators", "ATL Handbook: Pre-Tinker level — foundational skills before robotics"],
    activities: [
      { num: "1.1", name: "Electricity, Circuits & Soldering", type: "Theory + Build", desc: "What is electricity? Conductors vs insulators. Build and solder your own LED circuit!" },
      { num: "1.2", name: "Meet DigiBot", type: "Theory + Demo", desc: "Why soldering is hard. DigiBot makes circuits easy! Kit orientation and Sensor → Logic → Output demo." }
    ],
    challenge: "Draw a circuit diagram of the LED circuit you soldered. Label the battery, switch, resistor, and LED. Show the direction of current flow.",
    goals: {
      pointer: "NCERT Class 6 – Electricity & Circuits (Ch.12)",
      summary: "Students learn what electricity is, how circuits work, and build a real circuit by soldering — then see how DigiBot eliminates the complexity.",
      goal: "Introduce foundational electronics: current, voltage, conductors, insulators, open/closed circuits, and component identification. Students solder a manual LED circuit, then learn how DigiBot's plug-and-play design replaces tedious soldering with fast, safe wiring.",
      outcomes: [
        { component: "LED", principle: "Electrical energy → light energy; polarity (NCERT Class 6: Circuits)" },
        { component: "Switch", principle: "Opens/closes a circuit path (NCERT Class 6: Open & Closed Circuits)" },
        { component: "Resistor", principle: "Limits current flow to protect components (NCERT Class 6: Conductors)" }
      ],
      projects: []
    },
    lessons: [
      {
        id: "1.1", title: "Electricity, Circuits & Your First Solder", prereqs: "Soldering iron, solder wire, strip board, safety goggles, LED, resistor (330Ω), mini slide switch, coin cell battery holder + battery, hookup wire, whiteboard, torch",
        science: { topic: "What is Electricity? Open & Closed Circuits (NCERT Class 6 Ch.12)", duration: "10 min", narration: "Teacher begins: What happens when you switch on a torch? Light comes on! Inside there's a BATTERY, WIRES, and a BULB. Together they form a CIRCUIT — a complete loop. Break the loop = OPEN circuit, light stops. Complete loop = CLOSED circuit, light glows!", points: ["Electricity = flow of electrons through a wire", "Battery = the push (voltage) that makes electrons move", "Water-pipe analogy: battery = pump, wire = pipe, current = water", "Conductors vs insulators — sort classroom objects", "Open circuit = broken loop | Closed circuit = complete loop", "Components: Battery, Wire, Switch, Resistor, LED"] },
        build: { title: "Build Your Own LED Circuit (Soldering)", duration: "20 min", steps: ["Safety briefing: iron is 300°C, use stand, wear goggles, ventilate", "Place strip board on table", "Insert battery holder leads", "Insert mini slide switch — one leg to battery (+)", "Insert resistor (330Ω) — one leg to switch, other to LED (+) long leg", "Insert LED — long leg (+) to resistor, short leg (−) to battery (−)", "Teacher demonstrates soldering technique", "Students solder each connection under supervision", "Flip switch ON — LED should glow!"] },
        outcome: { duration: "5 min", result: "Switch ON = LED glows. Switch OFF = LED stops. You built a CLOSED CIRCUIT with your own hands!", scienceLink: "Battery pushes electrons through wire. Switch opens/closes path. Resistor slows current to protect LED. LED converts electrical energy to light.", discussion: "Try flipping the LED around (swap legs). What happens? Nothing! LEDs have POLARITY — they only work one way. Students take home their soldered circuit." }
      },
      {
        id: "1.2", title: "Meet DigiBot: From Circuits to Robots", prereqs: "DigiBot kit (complete, unboxed), student's soldered LED circuit from Class 1.1",
        science: { topic: "Why Robots? From Manual Circuits to Smart Circuits", duration: "5 min", narration: "Teacher begins: Remember how long it took to solder just ONE LED circuit? You had to be super careful with the hot iron, get the polarity right, and solder each connection one by one. Imagine building a robot with motors, sensors, a buzzer — you'd spend DAYS soldering! That's why we have DigiBot. Just PLUG coloured wires into ports — no soldering, no mess, no waiting. Build a working robot in 5 minutes and learn the SCIENCE!", points: ["Soldering is slow, permanent, and risky", "DigiBot uses plug-and-play wires — fast, safe, reusable", "Switch → Sensor (automatic input)", "LED → LED Eyes, Buzzer, Motors (many outputs)", "Your brain → Logic Board (decides automatically)"] },
        build: { title: "Kit Orientation + Teacher Demo", duration: "20 min", steps: ["Compare: soldered circuit (hard) vs DigiBot (easy)", "Unbox and name every DigiBot component", "Identify sensors: Light, Distance/IR, MQ135, Water, Flame", "Identify outputs: LED Eyes, Buzzer, Motors, DC Fan, Water Pump", "Identify logic board: IN1, IN2, OUT1, OUT2 ports", "Identify switches: Link/Unlink, Invert/Non-invert", "Teacher demo: mount light sensor on Sensor Dock 1", "Connect light sensor → IN1, LED eyes → OUT1", "Connect battery pack", "Shine torch → LED eyes glow! Cover → LED eyes off!", "Explain: Sensor → Logic → Output = pattern for EVERY project"] },
        outcome: { duration: "5 min", result: "Students see the S-L-O pattern live. In Class 1.1, YOU were the brain. From Module 2 onwards, the SENSOR is the input and the LOGIC BOARD is the brain!", scienceLink: "DigiBot replaces manual switching with automatic sensing. The logic board replaces human decision-making with hardware logic.", discussion: "Name 3 sensors in the DigiBot kit and what each detects. Explain the difference between your soldered circuit and a DigiBot build." }
      }
    ]
  },
  {
    id: 2, title: "The Physics of Light", icon: "💡", classes: 4, age: "6–14",
    ncert: "Class 6 Ch.11 & Class 8 Ch.16", theme: "Light, Shadows, Reflection",
    components: "Light Sensor (LDR) · Distance/IR Sensor · LED Eyes · Logic Board · Buzzer · Battery Pack",
    policy: [
      "NEP 2020 §4.6: Experiential, hands-on, discovery-oriented learning",
      "NCERT Class 6 Ch.11: Light, Shadows and Reflections",
      "NCERT Class 8 Ch.16: Light — Laws of Reflection",
      "ATL Handbook: Pre-Tinker level — observe, explore, build confidence"
    ],
    activities: [
      { num: "3.1", name: "Science of Light", type: "Theory", desc: "How does light travel? What is reflection? What is infrared light?" },
      { num: "3.2", name: "Wake Up, DigiBot!", type: "Build", desc: "Light sensor → IN1, LED eyes → OUT1. LEDs glow when torch shines on sensor." },
      { num: "3.3", name: "Laser Tripwire Alarm", type: "Build", desc: "Light sensor → IN1, Buzzer → OUT1. Buzzer sounds when laser beam is broken." },
      { num: "2.4", name: "Light Follower Bot", type: "Build + Move", desc: "Motors + castor wheel + Link switch. Robot follows a flashlight." }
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
      projects: ["Project 1 — Wake Up, DigiBot! — LED eyes glow when light is detected.", "Project 2 — Laser Tripwire Alarm — Buzzer sounds when laser beam is broken.", "Project 3 — Light Follower Bot — Robot moves towards light using LDR and Link switch."]
    },
    lessons: [
      {
        id: "2.1", title: "What is Light? How Do Sensors \"See\"?",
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
        id: "2.2", title: "The NOT Gate & Laser Tripwire Alarm",
        prereqs: "Working 'Wake Up, DigiBot!' setup from Class 1.1 with Light Sensor on IN1; Buzzer available for swap; A steady torch or a cheap red laser pointer (Teacher use/supervision)",
        science: {
          topic: "Active-low logic; Inversion and the NOT gate (NCERT Class 8 Ch.16)", duration: "8 min",
          narration: "Teacher begins: High-tech security systems use laser tripwires. If someone crosses the beam, an alarm sounds! If the laser is shining on the sensor, the sensor says ON. We want the buzzer to be silent when the laser is ON, and to alarm when the laser is OFF (broken beam). Our logic board has an Invert switch that works exactly like a NOT gate!",
          points: ["Active-low logic: system triggers when signal is broken", "NOT gate truth table: Input 0 (Dark) → Output 1 (Alarm); Input 1 (Light) → Output 0 (Silent)", "The Invert switch implements a hardware NOT gate"]
        },
        build: {
          title: "Project 2: Laser Tripwire Alarm (New)", duration: "17 min",
          steps: ["Keep the Light Sensor → IN1 wiring from Class 1.1", "Swap the LED eyes for the Buzzer on OUT1", "Place a steady torch or laser pointer across the table, aiming directly at the Light Sensor", "Turn on the robot. The buzzer should be sounding loudly!", "Flip the Invert switch for OUT1 to ON", "Observe: Buzzer stops because NOT gate flipped the '1' to a '0'", "Test the Alarm: Slide hand between torch and sensor to break the beam!"]
        },
        outcome: {
          duration: "5 min", result: "When light beam is unbroken, robot is silent. When 'thief' breaks beam, sensor reads Dark (0), NOT gate flips to ON (1), and buzzer sounds!",
          scienceLink: "The Invert switch demonstrates digital logic inversion (NOT gate) to create an active-low security system.",
          discussion: "Our tripwire works, but we need a separate torch. What if the robot could shine its own invisible light and look for the reflection instead?"
        }
      },
      {
        id: "2.3", title: "Sensor Calibration & the Light Follower Bot",
        prereqs: "Working Laser Tripwire setup from Class 1.2 (Light Sensor on IN1); Motors ×2, motor T mounts, tyres, castor wheel",
        science: {
          topic: "Calibration and sensitivity — precision in science (NCERT Class 8: Measurement)", duration: "5 min",
          narration: "Teacher begins: Even real scientists must calibrate their instruments before taking readings. In our tripwire alarm, the sensor had to tell the difference between 'torch shining on it' and 'beam broken'. But what if the room is bright? It might get confused! The blue screw on your sensor is a calibration tool — it sets the threshold between ON and OFF. Today we'll learn to calibrate properly, then build a robot that follows light!",
          points: ["Calibration = adjusting an instrument to give accurate readings", "Sensitivity threshold: the boundary between ON and OFF", "Precision matters in both science labs and robotics"]
        },
        build: {
          title: "Project 3: Light Follower Bot (Assembly + Calibration)", duration: "18 min",
          steps: ["Mount motors using Motor T in Motor Dock 1 and Motor Dock 2", "Attach tyres via motor extenders", "Place castor wheel in front mount", "Mount light sensor on Sensor Dock 1", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Connect light sensor → IN1", "Enable Link switch (both motors from one sensor)", "Connect battery pack → Power port", "Calibration: Disconnect motors first. Shine torch at 5 cm, 15 cm, 30 cm — adjust blue screw until sensor LED activates only at desired distance. Reconnect motors."]
        },
        outcome: {
          duration: "7 min", result: "Flash a torch at the light sensor → both motors spin → DigiBot moves forward. Remove torch → motors stop.",
          scienceLink: "Light energy → electrical signal → motor rotation. The Link switch connects both outputs to a single input. Calibration ensures the sensor responds only to the torch, not to ambient room light.",
          discussion: "Try leading DigiBot across the room using only a flashlight!"
        }
      },
      {
        id: "2.4", title: "Infrared Light, Distance Detection & Free Play",
        prereqs: "Fully assembled Light Follower Bot from Class 1.3; Distance/IR sensor available",
        science: {
          topic: "Infrared light — invisible light beyond red (NCERT Class 8 Ch.16)", duration: "7 min",
          narration: "Teacher begins: Our Light Follower is great, but it needs a separate torch. What if the robot could sense objects on its own? Not all light is visible! Beyond the red end of the rainbow, there is infrared (IR) light — our eyes cannot see it, but your TV remote uses it. The distance sensor on DigiBot has two tiny parts: one sends invisible IR light, and the other catches it when it bounces back from an object.",
          points: ["Electromagnetic spectrum: visible light is only a small part", "IR sensor = IR emitter + IR receiver (phototransistor)", "The distance sensor uses the same calibration screw concept you learned in Class 1.3"]
        },
        build: {
          title: "Distance Sensor Demo & Comparison", duration: "8 min",
          steps: ["Keep the Light Follower Bot assembled from Class 1.3", "Swap light sensor for distance/IR sensor on Sensor Dock 1", "Connect distance sensor → IN1 (3-pin wire)", "Calibrate: place hand 10 cm from sensor, adjust blue screw until sensor LED turns ON", "Observe: wave hand in front → motors spin. Remove hand → motors stop."]
        },
        outcome: {
          duration: "15 min", result: "The robot now responds to your hand instead of a torch — it detects objects using invisible IR light! Free Play: some students use flashlights (light sensor), others use hand gestures (distance sensor).",
          scienceLink: "The IR sensor emits invisible light, detects its reflection, and triggers the motors — no separate torch needed. Students apply calibration skills from Class 1.3 to a new sensor.",
          discussion: "What's the difference between the light sensor and the distance sensor? One needs an external light source, the other has its own!"
        }
      }
    ]
  },
  {
    id: 3, title: "The Physics of Sound & Timing", icon: "🔊", classes: 3, age: "8–14",
    ncert: "Class 8 Ch.13", theme: "Sound, Vibration, Frequency, Pitch",
    components: "NE555 Timer Module · Buzzer · Distance Sensor · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.5: Reduce rote learning; emphasize conceptual understanding", "NCERT Class 8 Ch.13: Sound — Vibration, Frequency, Pitch", "ATL Handbook: Tinker Club level — experiment with cause and effect"],
    activities: [
      { num: "4.1", name: "What is Sound?", type: "Theory", desc: "Sound = vibration. Touch buzzer while it beeps to feel vibration." },
      { num: "4.2", name: "Say Hi with a Beep!", type: "Build", desc: "Distance sensor → IN1, Buzzer → OUT1. Wave hand → DigiBot greets with a beep." },
      { num: "4.3", name: "Timed Alarm Bot", type: "Build", desc: "NE555 Timer → IN1, Buzzer → OUT1. Timer creates delay before buzzer sounds." }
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
      projects: ["Project 5 — Timed Alarm Bot — NE555 timer creates a delay; buzzer sounds.", "Project 4 — Say Hi with a Beep! — Buzzer sounds when distance sensor detects a hand."]
    },
    lessons: [
      {
        id: "3.1", title: "Sound is Vibration; Meet the Buzzer", prereqs: "Baseboard with stand bits, distance sensor, buzzer, logic board, battery pack, wires",
        science: {
          topic: "Sound is produced by vibrating objects; frequency & pitch (NCERT Class 8 Ch.13)", duration: "8 min",
          narration: "Teacher begins: Put your hand on your throat and hum. Feel that? Those are vibrations — and vibrations produce sound! The buzzer has a tiny metal disc inside that vibrates about 2,000 times per second. That's its frequency, measured in Hertz (Hz).",
          points: ["Sound = vibration travelling through air", "Frequency = number of vibrations per second (Hz)", "Human hearing range: 20 Hz – 20,000 Hz", "Buzzer frequency: ~2,000 Hz"]
        },
        build: { title: "Project 4: Say Hi with a Beep!", duration: "17 min", steps: ["Mount distance sensor on Sensor Dock 1 (horizontal)", "Place buzzer on Sensor Dock 2", "Connect distance sensor → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect battery pack → Power port", "Switch setting: Unlink, Non-invert", "Calibrate: place hand 10 cm from sensor, adjust blue screw"] },
        outcome: { duration: "5 min", result: "Wave your hand in front of DigiBot → buzzer beeps. Remove hand → buzzer stops.", scienceLink: "Distance sensor detects reflected IR → logic board powers buzzer → piezo element vibrates → sound wave.", discussion: "Touch the buzzer while it's beeping to feel vibrations directly." }
      },
      {
        id: "3.2", title: "The NE555 Timer: Electrical Oscillation", prereqs: "NE555 Timer module, buzzer, LED eyes, logic board, battery pack, wires",
        science: {
          topic: "NE555 Timer IC as an oscillator; linking electrical pulses to sound", duration: "8 min",
          narration: "Teacher begins: Imagine a clock ticking — tick, tick, tick. The NE555 timer does the same with electricity. It sends ON-OFF-ON-OFF signals at a regular rate. When this pulse drives the buzzer, you hear a rhythmic beeping!",
          points: ["NE555 is one of the most popular ICs ever made", "It generates a square wave: HIGH → LOW → HIGH → LOW", "Timing depends on resistors and capacitors", "Links to NCERT: oscillations per unit time = frequency"]
        },
        build: { title: "Project 5: Timed Alarm Bot", duration: "18 min", steps: ["Baseboard with stand bits", "Mount NE555 Timer module on Sensor Dock 1", "Connect NE555 Timer → IN1 (3-pin wire)", "Connect Buzzer → OUT1 (2-pin wire)", "Connect LED Eyes → OUT2 (2-pin wire)", "Enable Link switch (both outputs driven by timer)", "Connect battery pack → Power port", "Turn ON — observe rhythmic blinking and beeping"] },
        outcome: { duration: "4 min", result: "LED eyes blink and buzzer beeps at a regular rhythm — like a ticking clock.", scienceLink: "The NE555 creates an oscillating electrical signal. Each ON pulse powers the buzzer for a brief moment.", discussion: "Count how many beeps in 10 seconds. Divide by 10. That's the approximate frequency in Hz." }
      },
      {
        id: "3.3", title: "Sound Project Showcase & Review", prereqs: "All builds from Class 2.1 and 2.2 available",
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
    id: 4, title: "Motion, Force & Mechanics", icon: "⚙️", classes: 4, age: "8–14",
    ncert: "Class 7 Ch.13 & Class 8 Ch.11", theme: "Speed, Distance, Time, Force, Differential Drive",
    components: "DC Motors ×2 · Motor T mounts · Tyres · Castor Wheel · Distance Sensors ×2 · Light Sensors · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.9: Flexibility, vocational skills, physical education integration", "NCERT Class 7 Ch.13: Motion & Time — Speed, Distance, Graphs", "NCERT Class 8 Ch.11: Force & Pressure — Direction of Motion", "ATL Handbook: Tinker Lab level — real-time physical computing"],
    activities: [
      { num: "5.1", name: "How Motors Work", type: "Theory + Build", desc: "Geared DC motors, speed, torque, forward/backward. One-sensor drive bot with motor flip experiment." },
      { num: "5.2", name: "Pet Me, Please!", type: "Build + Move", desc: "Two distance sensors → two motors (Unlink). Hand gestures steer robot via differential drive." },
      { num: "5.3", name: "Line Follower Robot", type: "Build + Move", desc: "Same hardware, sensors rotated downward. IR reflection on black vs white surfaces." },
      { num: "4.4", name: "Cliff Avoider Bot", type: "Build + Move (Capstone)", desc: "Hardest project: reversed wiring + correct sensor placement + turning logic — all combined." }
    ],
    challenge: "Flip your Motor T mounts upside down and run the Line Follower. What happens? Can you also make the Cliff Avoider drive backward off the table instead of away from it?",
    goals: {
      pointer: "NCERT Class 7 – Motion & Time (Ch.13) | Class 8 – Force & Pressure (Ch.11)",
      summary: "Students learn about speed, distance, time, and how forces cause objects to move, turn, or stop.",
      goal: "Teach students that a DC motor converts electrical energy into rotational motion. Two motors at different speeds cause the robot to turn (differential drive) — demonstrating speed, direction, and force.",
      outcomes: [
        { component: "DC Motors (×2)", principle: "Electrical energy → rotational motion (NCERT Class 7: Speed = Distance ÷ Time)" },
        { component: "Castor Wheel", principle: "Low-friction, multi-directional wheel (NCERT Class 8: Friction)" },
        { component: "Distance Sensor (×2)", principle: "Differential input → differential motor output → turning (Class 8: Force & Direction)" }
      ],
      projects: ["Project 6 — One-Sensor Drive Bot — 1 sensor + Link switch; motor flip experiment.", "Project 7 — Pet Me, Please! — Hand gestures steer the robot via differential drive.", "Project 8 — Line Follower Robot — IR sensors follow black and white lines.", "Project 9 — Cliff Avoider Bot — Sensors detect table edges; reversed wiring creates avoidance."]
    },
    lessons: [
      {
        id: "4.1", title: "How Motors Work: Gears, Direction & Your First Moving Robot",
        prereqs: "Baseboard, motors ×2, motor T mounts, tyres, castor wheel, distance sensor ×1, logic board, battery pack, wires",
        science: { topic: "Electrical energy → rotational motion; Geared DC motors; Direction of force (NCERT Class 7 Ch.13, Class 8 Ch.11)", duration: "8 min", narration: "Teacher begins: What makes a wheel spin? Inside each motor is a coil of wire and a magnet. When electricity flows, it creates a magnetic field that pushes against the magnet — the shaft spins! But it spins very fast with little force. So we add gears — they slow the speed but increase force (torque). That's why these are geared DC motors.", points: ["DC motor: electrical energy → magnetic field → rotational motion", "Gears: trade speed for torque (like bicycle gears)", "Speed = Distance ÷ Time", "Direction of motion depends on how the motor is mounted"] },
        build: { title: "Project 6: One-Sensor Drive Bot", duration: "18 min", steps: ["Mount Motor 1 (left) and Motor 2 (right) using Motor T mounts (OK sticker visible)", "Attach tyres via motor extenders", "Place castor wheel in front mount", "Mount distance sensor on Sensor Dock 1 (horizontal, facing forward)", "Connect distance sensor → IN1", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Enable Link switch (both motors driven by one sensor)", "Connect battery pack → Power port", "Calibrate sensor for ~10 cm hand detection", "Experiment: Wave hand → robot drives forward!", "Motor Flip Experiment: Turn OFF. Flip BOTH Motor T mounts upside-down. Turn ON. Wave hand → robot drives backward!"] },
        outcome: { duration: "4 min", result: "Normal mounts → forward. Flipped mounts → backward! Same signal, opposite motion.", scienceLink: "Flipping the motor mount reverses shaft direction. Same electrical signal, opposite physical motion — like forward/reverse gears.", discussion: "We used Link switch so one sensor drives both motors. But what if each motor had its own sensor? That's next class!" }
      },
      {
        id: "4.2", title: "Two Sensors, Two Motors: Pet Me, Please!",
        prereqs: "One-Sensor Drive Bot from Class 3.1; distance sensor ×2 (add second sensor)",
        science: { topic: "Differential drive — independent motor control creates steering (NCERT Class 8 Ch.11: Force & Direction)", duration: "7 min", narration: "Teacher begins: Last class, both motors did the same thing because of the Link switch. Today we Unlink them! Each sensor controls its own motor. If only one motor spins, the robot TURNS! This is differential drive — how tanks and wheelchairs steer.", points: ["Unlink mode: each IN controls its own OUT independently", "Differential drive: two wheels at different speeds → turning", "One motor spinning + one stopped = robot turns toward the stopped side", "Both motors spinning = straight forward"] },
        build: { title: "Project 7: Pet Me, Please!", duration: "18 min", steps: ["Keep motors and wheels from Class 3.1 (flip Motor T back to normal — OK sticker visible)", "Mount Distance Sensor 1 on Dock 1, Sensor 2 on Dock 2", "Connect Sensor 1 → IN1, Sensor 2 → IN2", "Connect Motor 1 → OUT2, Motor 2 → OUT1 (cross-connected!)", "Switch: Unlink, Non-invert", "Connect battery pack; calibrate both sensors for ~10 cm", "Test: Both hands → forward. Remove left → turns right. Remove right → turns left."] },
        outcome: { duration: "5 min", result: "Both hands → forward. Remove one → turns toward remaining hand. It follows gestures like a pet!", scienceLink: "Two independent sensor-to-motor channels create differential drive. Cross-connection ensures robot turns towards detected hand.", discussion: "Sensors face forward (horizontal). What if we point them downward at the floor? That's the Line Follower!" }
      },
      {
        id: "4.3", title: "Line Following: IR Reflection on Surfaces",
        prereqs: "Pet Me robot from Class 3.2; black tape track on white floor",
        science: { topic: "IR reflection off black vs white surfaces (NCERT Class 8 Ch.16)", duration: "7 min", narration: "Teacher begins: Our Pet Me robot follows hands. But what if it could follow a path on the floor — all by itself? White surfaces reflect IR (ON). Black surfaces absorb IR (OFF). By pointing sensors DOWNWARD, they see the difference. Same sensors, same motors — just a different orientation!", points: ["Black absorbs IR, white reflects IR", "Sensor orientation changes robot behaviour completely", "Same hardware as Pet Me, but sensors face down", "Calibration is critical: white = both LEDs ON, black = LEDs OFF"] },
        build: { title: "Project 8: Line Follower Robot", duration: "18 min", steps: ["Keep the Pet Me robot assembled from Class 3.2", "Rotate both distance sensors to face vertically downward", "Connect Sensor 1 → IN1, Sensor 2 → IN2", "Connect Motor 1 → OUT1, Motor 2 → OUT2 (undo cross-connection from Pet Me)", "Switch: Unlink, Non-invert", "Calibration: white floor → both LEDs ON, black tape → LEDs OFF. Adjust blue screws.", "Place on circular black tape track"] },
        outcome: { duration: "5 min", result: "DigiBot follows the black tape track autonomously! When one sensor crosses black, the motor adjusts — robot stays on the line.", scienceLink: "IR absorption by black surfaces vs reflection by white surfaces drives differential motor control, now fully automated.", discussion: "Sensors see the floor. But what about the table edge — where the floor disappears? That's our next challenge!" }
      },
      {
        id: "4.4", title: "Cliff Avoider: The Capstone Challenge",
        prereqs: "Line Follower from Class 3.3; a table with clear edges",
        science: { topic: "Edge detection, reversed logic, integration of motion concepts (NCERT Class 8 Ch.11: Force)", duration: "5 min", narration: "Teacher begins: This is the hardest project in Module 3 — it combines EVERYTHING. Sensors face downward. Over the table, IR reflects (ON). At the edge — nothing returns (OFF). We reverse the sensor connections so the robot turns AWAY from the edge. You'll need motor direction, sensor placement, and wire logic all at once!", points: ["Edge = no surface = no IR reflection = sensor OFF", "Reversed wiring: Sensor 1 → IN2, Sensor 2 → IN1 (swapped!)", "Creates avoidance instead of following behaviour", "Same principle used in real Roomba vacuum robots", "Combines: motor direction (3.1), differential drive (3.2), sensor orientation (3.3), reversed wiring (new)"] },
        build: { title: "Project 9: Cliff Avoider Bot", duration: "15 min", steps: ["Keep sensors facing downward (same as Line Follower)", "Position sensors to extend slightly past baseboard edge", "Reverse sensor connections: Sensor 1 → IN2, Sensor 2 → IN1", "Connect Motor 1 → OUT1, Motor 2 → OUT2", "Switch: Unlink, Non-invert", "Safety: Hold hands near table edges during testing!", "Place DigiBot on table, aimed toward edge"] },
        outcome: { duration: "10 min", result: "DigiBot drives toward edge. When one sensor detects 'no surface', opposite motor stops → robot turns away from cliff!", scienceLink: "Reversed connections make robot react to absence of reflected signal — edge detection, same concept as vacuum robots.", discussion: "Module 3 Assessment: Explain the 4 concepts combined — motor direction, differential drive, sensor orientation, and reversed wiring. Draw a top-down diagram." }
      }
    ]
  },
  {
    id: 5, title: "Water, Conductivity & Circuits", icon: "💧", classes: 3, age: "8–14",
    ncert: "Class 6 Ch.12 & Class 8 Ch.14", theme: "Conductivity, Circuits, Water Conservation",
    components: "Water/Moisture Sensor · Water Pump · Buzzer · Distance Sensor · LED Eyes · Water Pipe · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Environmental awareness, water conservation, sanitation", "NCERT Class 6 Ch.12: Electricity & Circuits — conductors and insulators", "NCERT Class 8 Ch.14: Chemical Effects of Electric Current — conductivity of liquids", "ATL Handbook: Real-world problem solving — agricultural automation"],
    activities: [
      { num: "6.1", name: "Water Management", type: "Theory + Build", desc: "Why do malls use automatic taps? Build one with distance sensor + water pump." },
      { num: "6.2", name: "Meet the Water Sensor", type: "Theory + Build", desc: "Does water conduct electricity? Introduce water sensor, conductivity, and Invert switch." },
      { num: "6.3", name: "Automatic Watering Planter", type: "Build", desc: "Water sensor in soil → pump waters plant only when dry. Closed-loop automation." }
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
      projects: ["Project 9 — Automatic Hand Tap — Distance sensor triggers the water pump.", "Project 10 — Water Tank Full Alarm — Water sensor detects rising water level; buzzer alarms.", "Project 11 — Automatic Watering Planter — Closed-loop automation for soil watering."]
    },
    lessons: [
      {
        id: "5.1", title: "Water Management: The Science of Automatic Taps", prereqs: "Baseboard, stand bits, distance sensor, water pump, LED eyes, logic board, battery pack, wires, water pipe, bowl of water",
        science: { topic: "Water Conservation & Sensor-Based Automation (NCERT Class 6 Ch.14, Class 8 Ch.18)", duration: "8 min", narration: "Teacher begins: Have you ever used a tap in a mall, airport, or hospital where you just place your hands underneath and water flows automatically? No handle, no knob — just wave your hand! These are called touchless or automatic taps. Why do buildings use them? Two big reasons: hygiene (you don't touch anything) and water conservation (the tap runs only when your hand is there, so no water is wasted). Today, we're going to build our own automatic tap using DigiBot!", points: ["Water is a precious natural resource — NCERT emphasises reducing wastage", "Automatic taps save water by running only when needed (sensor-controlled)", "The distance sensor (IR) detects a hand in front of it (same sensor from Module 1 & 3)", "Water pump: an electrical motor spins an impeller that pushes water out through a pipe"] },
        build: { title: "Project 9: Automatic Hand Tap", duration: "18 min", steps: ["Use stand bits (no motors/wheels)", "Mount distance sensor on Sensor Dock 1 (horizontal)", "Mount LED eyes on front", "Connect distance sensor → IN1", "Connect water pump → OUT1", "Connect LED eyes → OUT2", "Enable Link switch", "Connect battery pack", "Put pump in bowl of water; pipe pointing into sink/second bowl"] },
        outcome: { duration: "4 min", result: "Place hand in front of sensor → water flows, LED eyes glow. Remove hand → water & eyes stop. Just like the automatic taps in malls and airports!", scienceLink: "Distance sensor detects hand (IR reflection) → logic board sends power to pump → motor spins impeller → water flows. No water wasted when no hand is present.", discussion: "How much water do you think a regular dripping tap wastes in a day? Automatic taps solve this problem!" }
      },
      {
        id: "5.2", title: "Electrical Conductivity: Meet the Water Sensor", prereqs: "Water sensor, water pump, buzzer, glass, bowl of water, double-sided tape",
        science: { topic: "Conductors, Insulators, and Conductivity of Water (NCERT Class 6 Ch.12, Class 8 Ch.14)", duration: "8 min", narration: "Teacher begins: Last class our automatic tap used a distance sensor to detect a hand. But what if we want to detect water itself? Does water conduct electricity? Pure water does not! But the water in our taps, rivers, and soil has dissolved minerals and salts — these make it a conductor. Look at the water sensor in your kit — it has two metal probes close together. When water touches both probes, electricity flows between them and the sensor says ON. When dry, no flow — sensor says OFF. Today we'll use this sensor to build a smart water tank that fills itself and stops when full!", points: ["Conductors (metals, salty water) vs Insulators (rubber, dry air, pure water)", "The water sensor probes detect water by measuring conductivity", "Invert switch revisited: reversing the output logic (NOT gate from Module 1)"] },
        build: { title: "Project 10: Water Tank Full Alarm", duration: "18 min", steps: ["Mount water sensor on Sensor Dock 1", "Tape sensor probes inside glass at desired level", "Connect water sensor → IN1", "Connect buzzer → OUT1", "Connect water pump → OUT2", "Use Invert switch on OUT2 (pump runs when NO water, stops when water detected)", "Put pump in large water bowl; pipe to glass", "Connect battery pack"] },
        outcome: { duration: "5 min", result: "Turn ON → pump fills glass. When water reaches probes, buzzer sounds and pump stops!", scienceLink: "Water between probes = electrical circuit closed = sensor detects water. Invert switch makes pump work in reverse logic (ON when dry, OFF when wet).", discussion: "This is exactly how water tank alarms work in real buildings!" }
      },
      {
        id: "5.3", title: "Automatic Plant Watering & Module Review", prereqs: "Water sensor, water pump, buzzer, potted plant (or simulated soil), bowl of water",
        science: { topic: "Closed-loop automation — sensor → decision → action (NCERT Class 6 Ch.12)", duration: "5 min", narration: "Teacher begins: What if DigiBot could water your plant automatically? Sensor in soil → dry = pump on → wet = pump off. This is a closed loop!", points: ["Closed-loop: sensor continuously checks, system responds", "Dry soil → no conductivity → pump ON", "Wet soil → conductivity → pump OFF"] },
        build: { title: "Project 11: Automatic Watering Planter", duration: "15 min", steps: ["Mount water sensor on Sensor Dock 1", "Push sensor probes into plant soil", "Connect water sensor → IN1", "Connect water pump → OUT1", "Connect buzzer → OUT2", "Enable Link switch, Non-invert", "Bowl with pump + pipe to plant soil", "Adjust sensitivity so sensor triggers only when truly wet"] },
        outcome: { duration: "10 min", result: "Dry soil → pump waters the plant + buzzer beeps. Soil gets wet → system stops.", scienceLink: "Closed-loop automation: sensor reads soil → dry? → pump on → wet? → pump off.", discussion: "Draw a flowchart: Sensor → Is it dry? → Yes: pump on → No: pump off. Label each part." }
      }
    ]
  },
  {
    id: 6, title: "Environmental Science & Air Quality", icon: "🌿", classes: 3, age: "10–14",
    ncert: "Class 8 Ch.18 & Class 7 Ch.18", theme: "Air Pollution, Gas Detection, Automated Ventilation",
    components: "MQ135 Air Quality Sensor · DC Fan · Buzzer · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Environmental awareness, sanitation, knowledge of critical issues", "NCERT Class 8 Ch.18: Pollution of Air & Water — pollutants, greenhouse gases", "NCERT Class 7 Ch.18: Wastewater Story — environmental monitoring", "ATL Handbook: Innovation solving community problems — air quality monitoring"],
    activities: [
      { num: "7.1", name: "Pollutant Testing Lab", type: "Theory + Build", desc: "Test 4 real pollutants (agarbatti smoke, sanitizer, breath CO₂, acetone). MQ135 detects them all!" },
      { num: "7.2", name: "Smart Ventilation", type: "Build", desc: "MQ135 → DC fan + LED eyes. Real fan blows air when gas detected — automated ventilation!" },
      { num: "7.3", name: "Air Quality Patrol", type: "Field Investigation", desc: "Carry DigiBot around school. Use the potentiometer to measure and rank pollution at different locations." }
    ],
    challenge: "List 5 sources of air pollution in your home or school. For each, say whether the MQ135 sensor could detect it and why.",
    goals: {
      pointer: "NCERT Class 8 – Pollution of Air & Water (Ch.18) | Class 7 – Wastewater Story (Ch.18)",
      summary: "Students learn about pollutants (CO₂, NO₂, SO₂), greenhouse gases, and air quality indicators.",
      goal: "Teach that the MQ135 Gas/Air Quality Sensor detects harmful gases by measuring changes in electrical resistance of a tin-dioxide (SnO₂) layer — demonstrating air pollution, greenhouse gases, and environmental monitoring.",
      outcomes: [
        { component: "MQ135 Air Quality Sensor", principle: "Gas molecules alter SnO₂ resistance → electrical signal (NCERT Class 8)" },
        { component: "DC Fan", principle: "Electrical energy → airflow for automated ventilation (NCERT Class 8)" },
        { component: "Buzzer + LED Eyes", principle: "Alert system for poor air quality (NCERT Class 8: Effects of pollution on health)" }
      ],
      projects: ["Project 12 — Air Quality Monitor — MQ135 detects gas/smoke; buzzer and LED alert.", "Project 13 — Smart Ventilation System — MQ135 + DC fan for automated air quality control."]
    },
    lessons: [
      {
        id: "6.1", title: "Air Pollution: What's in the Air We Breathe?", prereqs: "Baseboard, stand bits, MQ135 gas sensor, buzzer, LED eyes, logic board, battery pack, wires. Teacher: agarbatti, lighter, hand sanitizer, nail polish remover, cotton ball",
        science: { topic: "Air Pollution — pollutants, greenhouse gases, health effects (NCERT Class 8 Ch.18)", duration: "8 min", narration: "Teacher begins: The air is mostly nitrogen (78%) and oxygen (21%). But human activities add harmful gases — CO₂, SO₂, NO₂, and smoke. The MQ135 sensor has a tin-dioxide (SnO₂) coating that changes resistance when these gases touch it. More gas = lower resistance = sensor triggers! Today, we will test MULTIPLE pollutants and see the sensor react to each one.", points: ["Major pollutants: CO₂, CO, NH₃, NOₓ, SO₂, smoke", "Greenhouse effect: CO₂ and methane trap heat", "MQ135: SnO₂ surface adsorbs gas → resistance drops → signal", "Real-world: AQI, pollution monitors in cities", "Today: test 4 different gas sources!"] },
        build: { title: "Project 12: Air Quality Monitor + Pollutant Testing Lab", duration: "22 min", steps: ["Use stand bits (stationary project)", "Mount MQ135 sensor on Sensor Dock 1", "Connect MQ135 → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect LED eyes → OUT2 (2-pin wire)", "Enable Link switch", "Connect battery pack", "Wait 30 seconds for sensor to warm up", "TEST 1: Teacher holds lit agarbatti ~10 cm from sensor (smoke + CO)", "TEST 2: Squeeze hand sanitizer onto palm, hold near sensor (alcohol vapour)", "TEST 3: Blow gently toward sensor from ~5 cm (CO₂ from breath)", "TEST 4: Dab cotton ball with nail polish remover, hold near sensor (acetone fumes)", "Fill the Pollutant Log Sheet in your notebook!"] },
        outcome: { duration: "5 min", result: "The same sensor detects ALL different types of pollutants — smoke, alcohol vapour, CO₂, and chemical fumes!", scienceLink: "The SnO₂ coating reacts to many different gas molecules. Smoke particles, alcohol, and CO₂ all cause the resistance to change — that's why one sensor can detect multiple pollutants.", discussion: "Which gas source triggered the sensor the fastest? Why? Which everyday pollutant in your home could this sensor detect?" }
      },
      {
        id: "6.2", title: "Automated Ventilation: Sensor-Controlled Fan", prereqs: "MQ135 build from Class 5.1 + DC fan module + LED eyes",
        science: { topic: "Automated response to environmental changes; sensor-controlled actuators (NCERT Class 8 Ch.18)", duration: "7 min", narration: "Teacher begins: In real buildings, when air quality drops, exhaust fans automatically turn on to push polluted air out and bring fresh air in. A gas sensor detects pollution → fan motor starts spinning. Today, we'll build exactly this using the MQ135 sensor and a real fan! You will actually feel the breeze when bad air is detected.", points: ["Sensor → Logic → Actuator: the same pattern from every module", "Fan is a DC motor with blades — converts electrical energy to airflow", "Automatic ventilation saves energy: fan runs only when needed", "Real-world: kitchen exhaust hoods, bathroom fans, car cabin air systems"] },
        build: { title: "Project 13: Smart Ventilation System", duration: "18 min", steps: ["Keep MQ135 on Sensor Dock 1 from previous class", "Connect MQ135 → IN1", "Connect DC fan → OUT1", "Connect LED eyes → OUT2", "Enable Link switch (both fan and LED from one sensor)", "Switch setting: Non-invert", "Connect battery pack", "Blow gently on the MQ135 sensor"] },
        outcome: { duration: "5 min", result: "When gas detected → fan spins and you feel real airflow + LED eyes glow. Clean air → fan stops + LEDs off.", scienceLink: "Automated environmental control using sensor → logic → actuator chain. The fan converts electrical energy into kinetic energy of air molecules.", discussion: "List 3 places where automatic ventilation is critical (chemical labs, underground parking, kitchens). Why is a fan better than just an alarm?" }
      },
      {
        id: "6.3", title: "Air Quality Patrol: Mapping Pollution in Your School", prereqs: "MQ135 gas sensor, LED eyes, buzzer, logic board, battery pack, wires. Student: notebook, pencil, black marker",
        science: { topic: "Measuring and comparing pollution levels (NCERT Class 8 Ch.18)", duration: "8 min", narration: "Teacher begins: Our MQ135 sensor can detect pollution, but can it tell us HOW MUCH? Not directly — it's a yes/no sensor. But here's a clever trick: the blue knob on the sensor sets how sensitive it is. Start with the knob at the lowest sensitivity, slowly turn it up until the sensor triggers. The more you had to turn, the cleaner the air! Count the lines on the knob to get a Pollution Score for each place.", points: ["Potentiometer = adjustable resistance = sensitivity control", "Low sensitivity = only triggers in very polluted air", "High sensitivity = triggers even in slightly polluted air", "Lower score = more polluted | Higher score = cleaner air"] },
        build: { title: "Air Quality Patrol", duration: "20 min", steps: ["Mount MQ135 on Sensor Dock 1", "Connect MQ135 → IN1", "Connect LED eyes → OUT1 (easy to see outdoors)", "Connect buzzer → OUT2", "Enable Link switch", "Connect battery pack", "Turn potentiometer to minimum sensitivity", "PATROL: Visit 4-5 school locations (classroom, corridor, canteen, near gate/road, garden)", "At each location: turn knob slowly until LED triggers", "Mark trigger point on knob with black marker", "Count ridges/lines from zero to mark = Pollution Score", "Reset knob to minimum before next location", "Back in class: rank locations and draw Air Quality Map"] },
        outcome: { duration: "7 min", result: "Different locations have different pollution scores! Near the road = low score (most polluted). Near the garden = high score (cleanest air).", scienceLink: "The potentiometer controls resistance in the sensor circuit. By adjusting it at each location, we turn a simple on/off sensor into a tool that can compare air quality — like how scientists calibrate instruments before taking readings.", discussion: "Why is air near the road dirtier than near the garden? Where should the school install an air purifier? Explain what a LOW pollution score means vs a HIGH one." }
      }
    ]
  },
  {
    id: 7, title: "Heat, Fire & Safety Automation", icon: "🔥", classes: 3, age: "10–14",
    ncert: "Class 7 Ch.4 & Class 8 Ch.6", theme: "Heat Radiation, Combustion, Relay, Safety, Redundancy",
    components: "Flame Sensor · MQ135 Gas Sensor · 5V Relay Module · Water Pump · Buzzer · LED Eyes · Logic Board · Battery Pack",
    policy: ["NEP 2020 §4.23: Knowledge of critical safety issues facing communities", "NCERT Class 7 Ch.4: Heat — Transfer by radiation, convection, conduction", "NCERT Class 8 Ch.6: Combustion & Flame — fire produces heat and light", "ATL Handbook: Maker/Post-Tinker level — build safety solutions"],
    activities: [
      { num: "7.1", name: "What is Heat Radiation?", type: "Theory + Build", desc: "Fire emits IR radiation. Flame sensor detects IR. Build a fire alarm bot." },
      { num: "7.2", name: "Safe Switching & Emergency", type: "Theory + Build", desc: "Relay deep-dive: electromagnet, isolation, NC/NO. Flame sensor → relay emergency switch." },
      { num: "7.3", name: "Fire Suppression & Redundancy", type: "Build (Capstone)", desc: "Fire Extinguisher Bot + Redundant Fire System (flame + MQ135, OR logic)." }
    ],
    challenge: "Why does the relay use 5V from DigiBot but can safely control a 12V or 220V device? Draw a circuit showing the isolation.",
    goals: {
      pointer: "NCERT Class 7 – Heat (Ch.4) | Class 8 – Combustion & Flame (Ch.6)",
      summary: "Students learn about heat transfer, combustion, fire safety, relay isolation, and redundant safety systems.",
      goal: "Teach that a Flame Sensor detects infrared radiation emitted by fire — linking heat radiation and combustion. The 5V Relay Module demonstrates electrical isolation. Combining flame sensor + MQ135 teaches redundancy and OR logic in safety-critical systems.",
      outcomes: [
        { component: "Flame Sensor", principle: "Detects IR radiation from fire (NCERT Class 8: Combustion emits heat & light)" },
        { component: "5V Relay Module", principle: "Small signal controls large load; electrical isolation (NCERT Class 7)" },
        { component: "MQ135 + Flame Sensor", principle: "Redundant detection: two sensors, different physics, OR logic (system-level)" }
      ],
      projects: ["Project 14 — Fire Alarm Bot — Flame sensor detects candle; buzzer + LED alarm.", "Project 15 — Smart Emergency Switch — Flame sensor + relay cuts off connected device.", "Project 16 — Fire Extinguisher + Redundant Fire System — Water pump suppresses fire; dual-sensor OR detection."]
    },
    lessons: [
      {
        id: "7.1", title: "Heat Radiation and Combustion", prereqs: "Baseboard, stand bits, flame sensor, buzzer, LED eyes, logic board, battery pack, wires. Teacher: small candle and lighter (TEACHER USE ONLY)",
        science: { topic: "Heat transfer by radiation; Combustion produces heat and light (NCERT Class 7 Ch.4, Class 8 Ch.6)", duration: "8 min", narration: "Teacher begins: How does the sun warm your face from 150 million km away? Through RADIATION — heat energy travels as invisible infrared waves. Fire also emits IR radiation. The flame sensor detects this IR. Today we build a fire alarm using real science!", points: ["Three modes of heat transfer: conduction, convection, radiation", "Combustion: fuel + oxygen → heat + light + CO₂ + H₂O", "Flame sensor detects IR radiation emitted by fire", "Fire safety rules from NCERT"] },
        build: { title: "Project 14: Fire Alarm Bot", duration: "17 min", steps: ["Use stand bits (stationary project)", "Mount flame sensor on Sensor Dock 1 (facing outward)", "Connect flame sensor → IN1 (3-pin wire)", "Connect buzzer → OUT1 (2-pin wire)", "Connect LED eyes → OUT2 (2-pin wire)", "Enable Link switch", "Connect battery pack", "Teacher lights candle ~15 cm from sensor"] },
        outcome: { duration: "5 min", result: "When candle approaches, buzzer sounds and LED eyes glow — a fire alarm!", scienceLink: "Flame emitting IR radiation → flame sensor detects IR → logic board triggers alarm.", discussion: "Where would you place this sensor in your home? Fire alarms are on ceilings because hot air rises (convection)." }
      },
      {
        id: "7.2", title: "The Relay: Safe Switching & Emergency Systems", prereqs: "Same flame sensor build from Class 6.1 + 5V relay module",
        science: { topic: "Relays, electrical isolation, and safe switching (NCERT Class 7 Ch.4)", duration: "8 min", narration: "Teacher begins: The DigiBot logic board runs on safe 5V. But what if you wanted to control a 220V fan with a 5V signal? You use a RELAY! A relay is a remote-controlled switch — the 5V signal activates a tiny electromagnet which flips a switch in a separate, isolated circuit.", points: ["Relay = electromagnet + mechanical switch", "Electrical isolation: low-voltage control separated from high-voltage load", "Safety: isolation protects the user", "In our kit: relay at 5V level only for classroom safety"] },
        build: { title: "Project 15: Smart Emergency Switch", duration: "17 min", steps: ["Keep flame sensor on Sensor Dock 1", "Connect flame sensor → IN1", "Connect relay module → OUT1", "Switch: Unlink, Invert on OUT1", "Connect buzzer to relay's NC output terminals", "Connect battery pack", "Teacher lights candle near sensor"] },
        outcome: { duration: "5 min", result: "Normally relay is closed and buzzer has power. Fire detected → relay opens → buzzer STOPS (simulating cutting power to device).", scienceLink: "Relay demonstrates electromagnetic switching and circuit isolation. Invert switch makes fire detection OPEN the relay.", discussion: "In a factory, this relay could stop a machine in an emergency. What other emergency stop systems exist?" }
      },
      {
        id: "7.3", title: "Fire Suppression & Redundant Safety Systems", prereqs: "Flame sensor, MQ135 gas sensor (from Module 5), water pump, buzzer, logic board, battery pack, wires, water pipe, bowl of water. Teacher: candle and lighter (TEACHER USE ONLY)",
        science: { topic: "Redundancy in safety-critical systems; OR logic (NCERT Class 7 Ch.4, Class 8 Ch.6)", duration: "8 min", narration: "Teacher begins: Real buildings don't rely on just one fire sensor. What if the heat detector fails? What if there's smoke but no visible flame? Engineers use REDUNDANCY — multiple different sensors detecting the same danger through different physics. If ANY one of them triggers, the safety system activates. This is called OR logic — Sensor A OR Sensor B = ALARM. Today, we'll build the most advanced project in the entire course!", points: ["Redundancy = multiple independent safety channels", "OR logic: if either sensor detects danger → system responds", "Flame sensor detects IR radiation (heat/light from fire)", "MQ135 detects smoke and combustion gases (chemical byproduct)", "False positives vs false negatives — why different sensor types matter", "Two sensors with different physics → much better coverage"] },
        build: { title: "Project 16: Fire Extinguisher + Redundant Fire System", duration: "20 min", steps: ["Stage A — Fire Extinguisher Bot:", "Mount flame sensor on Sensor Dock 1 (facing outward)", "Connect flame sensor → IN1", "Connect water pump → OUT1, buzzer → OUT2", "Enable Link switch (both outputs from flame sensor)", "Put pump in water bowl; pipe pointing toward candle area", "Teacher lights candle → water sprays + buzzer sounds → fire extinguished!", "Stage B — Add Redundancy:", "Add MQ135 on Sensor Dock 2", "Connect MQ135 → IN2", "Switch to Unlink mode (each sensor drives its own output)", "Test 1: Candle → flame sensor triggers water pump", "Test 2: Blow on MQ135 → gas sensor triggers buzzer", "Test 3: Both present → BOTH pump + buzzer activate!"] },
        outcome: { duration: "2 min", result: "Two independent safety channels: Flame → pump, Smoke → buzzer, Both → both. System responds to EITHER threat — that's OR logic!", scienceLink: "In Unlink mode, each sensor independently controls its own output. The system responds if EITHER sensor detects danger — OR logic at the system level. Real buildings use different sensor types together for redundancy.", discussion: "Why is redundancy important in safety systems? Give examples of false positives and false negatives. Why do real systems use microcontrollers for true OR logic?" }
      }
    ]
  }
];
