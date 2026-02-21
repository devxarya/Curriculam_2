# DigiBot 2.0 Curriculum Generation Procedure

This document outlines the systematic process, source materials, and logical reasoning used to develop the complete **DigiBot 2.0 Curriculum**, including the Goals, Framework, and Detailed Lesson Plans. This procedure can be followed by an AI model to recreate or expand upon this work.

## 1. Source Materials and Inputs
To recreate this curriculum, the following data sources must be read and synthesized:
*   **`directives/Robotic_kit/digibot_product_summary.md`**: Provides the core philosophy (no-coding, hardware first), target audience (ages 6-14), and a list of all raw components (sensors, logic board, motors, relay, buzzer, eyes) available in the kit.
*   **`directives/Robotic_kit/DigiDocks_knowldge_base_4.md`**: The essential technical manual. It provides the exact mechanical assembly required for the robot, how the logic board interprets inputs (Invert/Link switches), and outlines the 10+ core projects the kit is capable of.
*   **`agents.md`**: Gives the overarching AI architectural structure, establishing the tone, structure, and operational boundaries of the output.
*   **External Reference Documents**:
    *   *ATL Handbook 2021* (extracted): Focuses on problem-solving, tinkering, and creating physical models of real-world solutions.
    *   *NEP 2020 Policy* (extracted): Emphasizes experiential learning, reduced rote memorization, and formative assessment.
    *   *NCERT Science Outcomes (Class 5-8)*: Specific physics and chemistry principles that map to the hardware (e.g., Light reflection, Sound frequency, Electrical heating, Environmental gases).

## 2. Document Creation Steps

### Step 2.1: Defining the Goals (`Robotics_Curriculum_Goals.md`)
1.  **Read Inputs:** Analyze `digibot_product_summary.md` and the NCERT physics outcomes for light, sound, heat, and motion.
2.  **Processing Logic (Mapping):** Every sensor in the DigiBot kit must be mapped to a fundamental science principle. For example, the NE555 Timer creates an electrical pulse; this maps perfectly to NCERT Class 8 "Sound" (Frequency and Pitch). The MQ135 detects gases, mapping to NCERT Class 8 "Air Pollution".
3.  **Expected Output:** A markdown document structured by scientific concept (e.g., "The Physics of Light", "The Science of Sound"). Each section must contain a Goal, a specific physical Outcome using the robot, and direct citations/pointers to NCERT/NEP policies.
4. **Class goal** We are teaching students about science concepts are well connected with these robotics proejects. So each class need to have one final project and in between we teach kids all the science behind the project.

### Step 2.2: Structuring the Framework (`DigiBot_Curriculum_Framework.md`)
1.  **Read Inputs:** The finalized `Robotics_Curriculum_Goals.md` and the `DigiDocks_knowldge_base_4.md` project list.
2.  **Processing Logic (Synthesizing):** Group the 10+ existing physical projects from the knowledge base into the scientific categories defined in the Goals document. 
    *   *Example:* Group the "Light Follower Bot" and the basic "Wake Up!" project under *Module 1: The Physics of Light*.
    *   *Example:* Group the "Smart Switch" (Relay) and "Fire Alarm" under *Module 5: Heat & Safety Automation*.
3.  **Expected Output:** A high-level syllabus divided into 5 or 6 Modules. Each module must explicitly state the policy goal it aligns with, the specific kit components used, and include 3-4 specific "Challenge Cards" or project activities.

### Step 2.3: Drafting the Detailed Lesson Plan (`Digibot_lesson_plan.md`)
1.  **Read Inputs:** The finalized `DigiBot_Curriculum_Framework.md` and `DigiDocks_knowldge_base_4.md` (to understand assembly time/complexity).
2.  **Processing Logic (Pacing & Pedagogy):** Break down each Module from the Framework into distinct **30-minute classes**. 
    *   *Pedagogical Rule:* Every single 30-minute class *must* begin with an exact "Science Concept" (e.g., "Incident rays vs. Reflected rays") before the students touch the hardware.
    *   *Progression Rule:* Classes must build sequentially. Class X.1 introduces a sensor and a theory; Class X.2 adds a complication (like a timer or logic gate); Class X.3 combines them into a moving/functional robot.
3.  **Expected Output:** A detailed, class-by-class schedule. Every class entry must have three distinct sections:
    *   **Science Concept/Overview:** The theoretical physics/chemistry being taught.
    *   **Physical Build:** Exactly what wires/sensors are plugged in.
    *   **Outcome:** The visible/audible result of the experiment.

## 3. The Core "Prompt Engineering" Philosophy used by the AI
If another AI model is prompted to expand this, it must use the following internal logic rules:
*   **No Code:** Never suggest software programming (Arduino IDE, Python). The logic is entirely hardware-based (switches and wiring).
*   **Science First, Build Second:** Do not just say "Plug the sensor into IN1". The AI must first instruct the teacher to say: "We are learning about Conductivity. When gas touches this MQ135 sensor, it changes how electricity flows. Now, plug it into IN1."
*   **Scale of Voltage:** The AI must understand differences in power levels (e.g., using the safe 5V logic board to trigger a relay, which safely isolates the circuit from a theoretical 12V/220V load).

## 4. Expected Global Outcome
The successful execution of this procedure results in a 3-tier curriculum architecture:
1.  **Policy Layer (Goals):** Proves to government/school boards that the kit teaches real NCERT science.
2.  **Syllabus Layer (Framework):** Gives principals/administrators a high-level view of the term's activities.
3.  **Execution Layer (Lesson Plan):** Gives the classroom teacher the exact 30-minute pacing and speaking points for the lab.
