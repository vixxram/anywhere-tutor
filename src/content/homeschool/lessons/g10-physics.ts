import type { HsLesson } from "../types";

// Grade 10 physics: the full year, one lesson per unit of the year plan, in order.

export const g10Physics: HsLesson[] = [
  {
    id: "measurement-g10",
    grade: 10,
    title: "Physical quantities, units and measurement",
    summary: "SI units and prefixes, measuring length, volume and time accurately, and the difference between scalars and vectors.",
    sections: [
      {
        title: "SI units and prefixes",
        body: "Every **physical quantity** has a number and a **unit**. Physics uses the **SI system**. The base units you need are:\n\n| Quantity | Unit | Symbol |\n|---|---|---|\n| length | metre | m |\n| mass | kilogram | kg |\n| time | second | s |\n| current | ampere | A |\n| temperature | kelvin | K |\n\nOther units are built from these: speed in m/s, density in kg/m³, force in newtons (1 N = 1 kg m/s²).\n\n**Prefixes** make very large or small numbers easier to write:\n\n| Prefix | Symbol | Factor |\n|---|---|---|\n| mega | M | 10⁶ |\n| kilo | k | 10³ |\n| centi | c | 10⁻² |\n| milli | m | 10⁻³ |\n| micro | µ | 10⁻⁶ |\n| nano | n | 10⁻⁹ |\n\n**Worked example:** a bus journey of 26 km is 26 × 10³ = **26 000 m**. A hair 80 µm thick is 80 × 10⁻⁶ = **8.0 × 10⁻⁵ m**.\n\nAlways convert to base units **before** putting numbers into a formula."
      },
      {
        title: "Measuring length, volume and time",
        body: "- **Ruler** (to 1 mm): read with your eye **level with the mark** to avoid **parallax error**.\n- **Measuring cylinder**: read the **bottom of the meniscus** at eye level.\n- **Volume of an irregular solid**: lower it into water and find the rise. Water goes from 40 cm³ to 55 cm³, so the stone's volume is **15 cm³**.\n- **Stopwatch**: human reaction time is about 0.2 s, so time **many** events and divide.\n\n**Measuring small or quick things with multiples**\n\n- A stack of 100 sheets of paper is 9.0 mm thick, so one sheet is 9.0 ÷ 100 = **0.090 mm**.\n- A pendulum takes 32.0 s for 20 oscillations, so the **period** is 32.0 ÷ 20 = **1.6 s**.\n\nTiming 20 swings makes the reaction-time error twenty times smaller compared with the reading. Repeat readings and take a **mean** to reduce random errors.\n\nCheck instruments for a **zero error** (a reading when it should show zero) and correct for it."
      },
      {
        title: "Scalars and vectors",
        body: "A **scalar** has size (magnitude) only. A **vector** has size **and direction**.\n\n| Scalars | Vectors |\n|---|---|\n| distance, speed, mass, time, energy, temperature | displacement, velocity, force, acceleration, weight, momentum |\n\n**Adding vectors**\n\n- In the **same direction**: add. 5 N east + 3 N east = **8 N east**.\n- In **opposite directions**: subtract. 5 N east + 3 N west = **2 N east**.\n- At **right angles**: use Pythagoras, or draw a scale diagram.\n\n**Worked example:** Kavi swims across a lagoon channel at 0.8 m/s while the current carries him sideways at 0.6 m/s. His resultant velocity is √(0.8² + 0.6²) = √1.00 = **1.0 m/s**, at an angle to the bank.\n\nIn a **scale drawing**, choose a scale (for example 1 cm = 1 N), draw the vectors **tip to tail**, and measure the line from the start to the finish. Measure the angle with a protractor to give the direction."
      }
    ],
    facts: [
      {
        name: "SI base units",
        note: "Length m, mass kg, time s, current A, temperature K."
      },
      {
        name: "Prefixes",
        note: "M = 10⁶, k = 10³, c = 10⁻², m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹."
      },
      {
        name: "Measuring by multiples",
        note: "Measure many (sheets, oscillations) and divide by the number to reduce the error."
      },
      {
        name: "Scalar and vector",
        note: "A scalar has magnitude only; a vector has magnitude and direction."
      },
      {
        name: "Perpendicular vectors",
        note: "Resultant = √(a² + b²), or found from a scale drawing."
      }
    ],
    quiz: [
      {
        q: "Which of these is a vector quantity?",
        options: [
          "mass",
          "speed",
          "force",
          "energy"
        ],
        answer: 2,
        why: "Force has a direction as well as a size; the others have size only."
      },
      {
        q: "How many metres are there in 2.5 km?",
        options: [
          "250 m",
          "2500 m",
          "25 000 m",
          "0.0025 m"
        ],
        answer: 1,
        why: "1 km = 1000 m, so 2.5 × 1000 = 2500 m."
      },
      {
        q: "A pendulum takes 32.0 s for 20 oscillations. What is its period?",
        options: [
          "0.625 s",
          "3.2 s",
          "16 s",
          "1.6 s"
        ],
        answer: 3,
        why: "Period = 32.0 ÷ 20 = 1.6 s."
      },
      {
        q: "Forces of 6 N east and 8 N north act on an object. What is the size of the resultant?",
        options: [
          "10 N",
          "14 N",
          "2 N",
          "48 N"
        ],
        answer: 0,
        why: "The forces are at right angles: √(6² + 8²) = √100 = 10 N."
      }
    ],
    written: {
      prompt: "Leena wants to find the period of a pendulum and the volume of a small stone. (a) She times 20 oscillations and gets 36.0 s. Calculate the period and explain why she timed 20 oscillations rather than one. (b) The water in a measuring cylinder rises from 50 cm³ to 62 cm³ when the stone is added. Find the volume of the stone and state how she should read the scale.",
      outline: "(a) Period = 36.0 ÷ 20 = 1.8 s. Timing many oscillations makes the reaction-time error (about 0.2 s) small compared with the total time, so the period is more accurate. (b) Volume = 62 − 50 = 12 cm³. Read the bottom of the meniscus with the eye level with it to avoid parallax."
    },
    cards: [
      [
        "What does the prefix micro (µ) mean?",
        "× 10⁻⁶ (one millionth)."
      ],
      [
        "Why time 20 oscillations instead of one?",
        "To reduce the effect of reaction time; divide the total by 20."
      ],
      [
        "Scalar or vector: velocity?",
        "Vector: it has a direction."
      ],
      [
        "How do you read a measuring cylinder?",
        "At the bottom of the meniscus, eye level with it."
      ]
    ]
  },
  {
    id: "motion",
    grade: 10,
    title: "Motion and Newton's laws",
    summary: "Speed, velocity and acceleration, motion graphs, and Newton's three laws.",
    sections: [
      {
        title: "Describing motion",
        body: "- **Speed** = distance ÷ time (scalar).\n- **Velocity** = speed in a given direction (vector).\n- **Acceleration** = change in velocity ÷ time: **a = (v − u) ÷ t**, in **m/s²**.\n\n**Distance–time graph**: the gradient is the **speed**; a flat line means stationary.\n**Speed–time graph**: the gradient is the **acceleration**; the **area under** the line is the **distance travelled**.\n\nA car going from 0 to 20 m/s in 5 s has a = 20 ÷ 5 = **4 m/s²**."
      },
      {
        title: "Newton's laws",
        body: "1. **First law**: an object stays at rest or moves at constant velocity unless a **resultant force** acts on it.\n2. **Second law**: **F = m × a**. A resultant force of 1,200 N on a 800 kg car gives a = 1.5 m/s².\n3. **Third law**: when A pushes on B, B pushes back on A with an **equal and opposite** force.\n\n**Weight** W = m × g (g ≈ 10 N/kg). **Terminal velocity**: a falling object speeds up until air resistance equals its weight, then falls at constant speed."
      }
    ],
    facts: [
      {
        name: "Acceleration",
        note: "a = (v − u) ÷ t, measured in m/s²."
      },
      {
        name: "Newton's second law",
        note: "F = m × a."
      },
      {
        name: "Speed–time graph",
        note: "Gradient = acceleration; area under graph = distance."
      }
    ],
    quiz: [
      {
        q: "Units of acceleration:",
        options: [
          "m/s",
          "m/s²",
          "N",
          "kg"
        ],
        answer: 1,
        why: "Metres per second per second."
      },
      {
        q: "Force needed to accelerate 50 kg at 2 m/s²:",
        options: [
          "25 N",
          "52 N",
          "100 N",
          "48 N"
        ],
        answer: 2,
        why: "F = 50 × 2 = 100 N."
      },
      {
        q: "On a distance–time graph, a horizontal line means:",
        options: [
          "constant speed",
          "accelerating",
          "stationary",
          "decelerating"
        ],
        answer: 2,
        why: "Distance is not changing."
      },
      {
        q: "At terminal velocity:",
        options: [
          "weight > air resistance",
          "air resistance = weight",
          "acceleration is maximum",
          "the object stops"
        ],
        answer: 1,
        why: "Forces balance, so no acceleration."
      }
    ],
    written: {
      prompt: "A bus accelerates uniformly from rest to 15 m/s in 10 s, travels at 15 m/s for 20 s, then decelerates uniformly to rest in 5 s. Sketch the speed–time graph and calculate (a) the first acceleration, (b) the total distance travelled.",
      outline: "(a) 15 ÷ 10 = 1.5 m/s². (b) Areas: ½×10×15 = 75 m; 20×15 = 300 m; ½×5×15 = 37.5 m; total 412.5 m. Correct graph shape."
    },
    cards: [
      [
        "Newton's third law",
        "Every action has an equal and opposite reaction force."
      ],
      [
        "Area under a speed–time graph",
        "Distance travelled."
      ],
      [
        "Velocity vs speed",
        "Velocity includes direction."
      ]
    ]
  },
  {
    id: "mass-weight-density",
    grade: 10,
    title: "Mass, weight and density",
    summary: "The difference between mass and weight, the gravitational field strength, and how to measure and use density.",
    sections: [
      {
        title: "Mass and weight",
        body: "**Mass** is the amount of matter in an object. It is measured in **kilograms (kg)** and does **not change** from place to place. Mass also measures an object's resistance to a change in motion (its inertia).\n\n**Weight** is the **gravitational force** on an object. It is a force, so it is measured in **newtons (N)** and has a direction (towards the centre of the planet).\n\n**W = m × g**\n\nwhere **g** is the **gravitational field strength** in N/kg. On Earth g ≈ 10 N/kg (more exactly 9.8 N/kg). On the Moon g ≈ 1.6 N/kg.\n\n**Worked example:** Ravi has a mass of 60 kg.\n\n- On Earth: W = 60 × 10 = **600 N**\n- On the Moon: W = 60 × 1.6 = **96 N**\n- His mass is **60 kg** in both places.\n\nWeights are compared using a **balance**; a **newton meter** (spring balance) measures weight directly. Near the Earth's surface g is also the acceleration of free fall, so g = 10 m/s² means the same thing as 10 N/kg."
      },
      {
        title: "Density",
        body: "**Density** is the mass per unit volume:\n\n**ρ = m ÷ V**\n\nUnits: **kg/m³** or **g/cm³**. 1 g/cm³ = 1000 kg/m³. Pure water has a density of **1.0 g/cm³**.\n\n| Material | Density (g/cm³) |\n|---|---|\n| cork | 0.24 |\n| ice | 0.92 |\n| water | 1.0 |\n| aluminium | 2.7 |\n| iron | 7.9 |\n\n**Floating and sinking:** an object **floats** in a liquid if its density is **less** than the liquid's, and sinks if it is greater. Ice floats on water; iron sinks. Sea water is a little denser than fresh water (about 1.03 g/cm³), so things float slightly higher in the sea.\n\n**Worked example:** a block measures 2 cm × 3 cm × 5 cm and has a mass of 81 g.\nV = 2 × 3 × 5 = 30 cm³, ρ = 81 ÷ 30 = **2.7 g/cm³**, which matches aluminium.\n\nRearranging: m = ρ × V and V = m ÷ ρ."
      },
      {
        title: "Measuring density",
        body: "**Regular solid:** measure its mass on a balance; measure its sides with a ruler and calculate the volume (length × width × height).\n\n**Irregular solid (a stone):** find its mass on a balance. Find its volume by **displacement**: put water in a measuring cylinder, read the level, lower the stone in on a thread, read again. The difference is the volume. For a large object use a **displacement (eureka) can** and collect the water that overflows.\n\n**Liquid:** find the mass of an empty measuring cylinder, pour in a known volume of liquid, and find the mass again. The difference is the mass of the liquid.\n\n**Worked example (liquid):** empty cylinder 120 g; with 50 cm³ of cooking oil 166 g. Mass of oil = 46 g, so ρ = 46 ÷ 50 = **0.92 g/cm³**. Oil is less dense than water, which is why it floats on top.\n\n**Good practice:** remove air bubbles from the stone, read the meniscus at eye level, and repeat the measurements to find a mean."
      }
    ],
    facts: [
      {
        name: "Weight",
        note: "W = m × g; weight is a force in newtons, mass is in kilograms."
      },
      {
        name: "Gravitational field strength",
        note: "g ≈ 10 N/kg on Earth (9.8 N/kg), about 1.6 N/kg on the Moon."
      },
      {
        name: "Density",
        note: "ρ = m ÷ V, in kg/m³ or g/cm³; 1 g/cm³ = 1000 kg/m³."
      },
      {
        name: "Floating",
        note: "An object floats if its density is less than that of the liquid."
      }
    ],
    quiz: [
      {
        q: "What is the weight of a 5 kg bag on Earth? (g = 10 N/kg)",
        options: [
          "0.5 N",
          "5 N",
          "50 N",
          "500 N"
        ],
        answer: 2,
        why: "W = m × g = 5 × 10 = 50 N."
      },
      {
        q: "An object has a mass of 200 g and a volume of 25 cm³. What is its density?",
        options: [
          "8 g/cm³",
          "5000 g/cm³",
          "0.125 g/cm³",
          "175 g/cm³"
        ],
        answer: 0,
        why: "ρ = 200 ÷ 25 = 8 g/cm³."
      },
      {
        q: "An astronaut with a mass of 70 kg on Earth travels to the Moon. What is the astronaut's mass on the Moon?",
        options: [
          "11.2 kg",
          "70 kg",
          "112 kg",
          "700 kg"
        ],
        answer: 1,
        why: "Mass does not change with location; only weight changes."
      },
      {
        q: "Which material would float in water?",
        options: [
          "iron (7.9 g/cm³)",
          "glass (2.5 g/cm³)",
          "aluminium (2.7 g/cm³)",
          "cork (0.24 g/cm³)"
        ],
        answer: 3,
        why: "Only cork is less dense than water (1.0 g/cm³)."
      }
    ],
    written: {
      prompt: "Jean finds the density of a stone. Its mass is 156 g. The water in a measuring cylinder rises from 50 cm³ to 70 cm³ when the stone is lowered in. (a) Find the volume of the stone. (b) Calculate its density in g/cm³ and in kg/m³. (c) Calculate the weight of the stone (g = 10 N/kg). (d) Explain the difference between mass and weight.",
      outline: "(a) 70 − 50 = 20 cm³. (b) ρ = 156 ÷ 20 = 7.8 g/cm³ = 7800 kg/m³. (c) m = 0.156 kg, W = 0.156 × 10 = 1.56 N. (d) Mass is the amount of matter, in kg, the same everywhere; weight is the gravitational force on it, in N, and depends on g."
    },
    cards: [
      [
        "Formula for weight",
        "W = m × g"
      ],
      [
        "Formula for density",
        "ρ = m ÷ V"
      ],
      [
        "Density of water",
        "1.0 g/cm³ = 1000 kg/m³"
      ],
      [
        "How do you find the volume of an irregular solid?",
        "Displacement of water in a measuring cylinder or eureka can."
      ]
    ]
  },
  {
    id: "turning-effect",
    grade: 10,
    title: "Turning effect of forces and stability",
    summary: "Moments, the principle of moments, the conditions for equilibrium, centre of gravity and what makes objects stable.",
    sections: [
      {
        title: "Moments and the principle of moments",
        body: "The **moment** of a force is its turning effect about a pivot:\n\n**moment = force × perpendicular distance from the pivot**\n\nThe unit is the **newton metre (N m)**. A longer spanner or a door handle far from the hinge gives a bigger moment for the same force.\n\nThe **principle of moments**: when an object is balanced,\n\n**sum of clockwise moments = sum of anticlockwise moments** (about any point)\n\n**Worked example (seesaw):** Priya (400 N) sits 1.5 m to the left of the pivot. Where must Kavi (500 N) sit to balance?\n\nAnticlockwise moment = 400 × 1.5 = 600 N m\nClockwise moment = 500 × d\n500 × d = 600, so d = **1.2 m** to the right.\n\nThe heavier person sits **closer** to the pivot. Always use the **perpendicular** distance: a force pointing straight through the pivot has no turning effect."
      },
      {
        title: "Equilibrium and centre of gravity",
        body: "An object is in **equilibrium** when:\n\n1. there is **no resultant force** (forces up = forces down, left = right), and\n2. there is **no resultant moment** (clockwise = anticlockwise).\n\n**Worked example:** a uniform plank of weight 60 N rests on a pivot at its centre. Two children of 300 N and 400 N balance on it. The upward force of the pivot must equal the total downward force: 60 + 300 + 400 = **760 N**.\n\nThe **centre of gravity** is the point where the whole weight of an object seems to act. For a **uniform** ruler it is at the middle, so its weight has no moment about a pivot at its centre.\n\n**Finding the centre of gravity of a flat card:**\n\n1. Hang it from a pin through a hole so it swings freely.\n2. Hang a plumb line from the same pin and draw along it.\n3. Repeat from a second hole. The lines cross at the **centre of gravity**."
      },
      {
        title: "Stability",
        body: "An object **topples** when its **centre of gravity moves outside its base**: its weight then gives a moment that turns it further over.\n\nAn object is **more stable** when it has:\n\n- a **low centre of gravity**, and\n- a **wide base**.\n\n| Example | How it is made stable |\n|---|---|\n| racing car | low and wide |\n| bus | heavy engine and fuel tank low down |\n| table lamp | heavy, wide base |\n| a person carrying a heavy bag | leans the other way to keep the centre of gravity over the feet |\n\n**Types of equilibrium:**\n\n- **Stable**: tilted slightly, it falls back (a cone on its base).\n- **Unstable**: tilted slightly, it topples (a cone on its tip).\n- **Neutral**: it stays where it is put (a ball or a cone on its side).\n\nA bus tilt test checks that a loaded bus can lean a long way before its centre of gravity passes outside the wheels."
      }
    ],
    facts: [
      {
        name: "Moment",
        note: "Moment = force × perpendicular distance from the pivot, in N m."
      },
      {
        name: "Principle of moments",
        note: "For a balanced object, total clockwise moment = total anticlockwise moment."
      },
      {
        name: "Equilibrium",
        note: "No resultant force and no resultant moment."
      },
      {
        name: "Centre of gravity",
        note: "The point through which the whole weight seems to act."
      },
      {
        name: "Stability",
        note: "Low centre of gravity and wide base; it topples when the centre of gravity passes outside the base."
      }
    ],
    quiz: [
      {
        q: "A force of 20 N acts at a perpendicular distance of 0.4 m from a pivot. What is its moment?",
        options: [
          "8 N m",
          "50 N m",
          "20.4 N m",
          "0.02 N m"
        ],
        answer: 0,
        why: "Moment = 20 × 0.4 = 8 N m."
      },
      {
        q: "Why are racing cars built low and wide?",
        options: [
          "To increase their mass",
          "To lower the centre of gravity and widen the base, making them more stable",
          "To increase air resistance",
          "To raise the centre of gravity"
        ],
        answer: 1,
        why: "A low centre of gravity and a wide base make toppling harder."
      },
      {
        q: "A uniform metre rule is pivoted at the 50 cm mark. A 3 N weight hangs at the 20 cm mark. Where must a 2 N weight hang to balance it?",
        options: [
          "at the 70 cm mark",
          "at the 80 cm mark",
          "at the 65 cm mark",
          "at the 95 cm mark"
        ],
        answer: 3,
        why: "3 × 30 = 90 N cm, so the 2 N weight must be 45 cm from the pivot: the 95 cm mark."
      },
      {
        q: "An object is in equilibrium when:",
        options: [
          "the resultant force is zero only",
          "the resultant moment is zero only",
          "the resultant force and the resultant moment are both zero",
          "it is resting on the ground"
        ],
        answer: 2,
        why: "Both conditions are needed for equilibrium."
      }
    ],
    written: {
      prompt: "A uniform plank 2.0 m long weighing 60 N is pivoted at its centre. Leena (weight 300 N) sits 0.8 m to the left of the pivot. (a) Calculate the moment of Leena's weight about the pivot. (b) Ravi (weight 400 N) sits on the right so the plank balances. How far from the pivot must he sit? (c) Calculate the upward force of the pivot on the plank. (d) Explain why the plank's own weight does not appear in (b).",
      outline: "(a) 300 × 0.8 = 240 N m (anticlockwise). (b) 400 × d = 240, d = 0.6 m to the right. (c) Upward force = 60 + 300 + 400 = 760 N. (d) The plank is uniform so its weight acts at its centre, at the pivot: distance zero, so its moment is zero."
    },
    cards: [
      [
        "Formula for a moment",
        "Force × perpendicular distance from the pivot."
      ],
      [
        "Principle of moments",
        "Sum of clockwise moments = sum of anticlockwise moments."
      ],
      [
        "Two ways to make an object more stable",
        "Lower its centre of gravity; widen its base."
      ],
      [
        "When does an object topple?",
        "When its centre of gravity moves outside its base."
      ]
    ]
  },
  {
    id: "energy-work-power",
    grade: 10,
    title: "Energy, work and power",
    summary: "Energy stores and transfers, kinetic and gravitational potential energy, work done, power, efficiency and energy resources.",
    sections: [
      {
        title: "Energy stores, transfers and conservation",
        body: "Energy is held in **stores**: kinetic, gravitational potential, chemical, elastic (strain), thermal (internal), nuclear and electrostatic. It is **transferred** by forces (mechanical work), electric currents, heating, and waves (light, sound).\n\n**Principle of conservation of energy:** energy cannot be created or destroyed, only transferred from one store to another. The total stays the same.\n\n**Kinetic energy:** **Eₖ = ½mv²**\n**Gravitational potential energy (change):** **ΔEₚ = mgΔh**\n\n**Worked example:** a 2 kg coconut falls 5 m from a tree (g = 10 N/kg, ignore air resistance).\n\n- GPE lost = 2 × 10 × 5 = **100 J**\n- This becomes kinetic energy: ½ × 2 × v² = 100, so v² = 100 and v = **10 m/s**\n\nIn real life some energy is transferred to the thermal store of the air by air resistance, so the speed is a little less. Energy that spreads out into the surroundings is often called **wasted** or **dissipated** energy."
      },
      {
        title: "Work and power",
        body: "**Work done** is the energy transferred when a force moves something:\n\n**W = F × d** (d measured in the direction of the force)\n\nUnit: the **joule (J)**. 1 J is the work done when a force of 1 N moves 1 m.\n\n**Power** is the rate of doing work or transferring energy:\n\n**P = W ÷ t = E ÷ t**\n\nUnit: the **watt (W)**. 1 W = 1 J/s. 1 kW = 1000 W.\n\n**Worked example:** Jean lifts a 25 kg box onto a shelf 1.6 m high in 2.0 s.\n\n- Force needed = weight = 25 × 10 = 250 N\n- Work done = 250 × 1.6 = **400 J** (this is the GPE gained)\n- Power = 400 ÷ 2.0 = **200 W**\n\nTwo people can do the **same work** climbing the same stairs, but the one who climbs faster develops **more power**."
      },
      {
        title: "Efficiency and energy resources",
        body: "**Efficiency = useful energy output ÷ total energy input × 100%**\n(or useful power output ÷ total power input × 100%)\n\nA lamp takes in 100 J of electrical energy and gives out 20 J as light: efficiency = 20 ÷ 100 × 100% = **20%**. The other 80 J heats the surroundings. No machine is 100% efficient.\n\n**Energy resources for electricity**\n\n| Resource | Renewable? | Notes |\n|---|---|---|\n| coal, oil, gas | no | reliable, but release CO₂ |\n| solar cells | yes | no fuel; only in daylight |\n| wind | yes | variable output |\n| hydroelectric | yes | needs rivers and dams |\n| biomass | yes | burns plant material |\n| nuclear | no | no CO₂, but radioactive waste |\n\nIn Mauritius, sugar factories burn **bagasse** (the fibre left after crushing sugar cane) to generate electricity, which is a biomass resource. Solar farms and solar water heaters are also used. Most of the Sun's energy reaches us as light and infrared radiation, and it is the original source of energy for wind, biomass, hydroelectric power and fossil fuels."
      }
    ],
    facts: [
      {
        name: "Kinetic energy",
        note: "Eₖ = ½mv²."
      },
      {
        name: "Gravitational potential energy",
        note: "ΔEₚ = mgΔh."
      },
      {
        name: "Work done",
        note: "W = F × d, in joules."
      },
      {
        name: "Power",
        note: "P = W ÷ t = E ÷ t, in watts (1 W = 1 J/s)."
      },
      {
        name: "Efficiency",
        note: "Useful output ÷ total input × 100%; energy is conserved but some is dissipated."
      }
    ],
    quiz: [
      {
        q: "What is the kinetic energy of a 4 kg object moving at 3 m/s?",
        options: [
          "6 J",
          "12 J",
          "18 J",
          "36 J"
        ],
        answer: 2,
        why: "Eₖ = ½ × 4 × 3² = 2 × 9 = 18 J."
      },
      {
        q: "Mila pushes a trolley with a force of 50 N for 6 m. How much work does she do?",
        options: [
          "300 J",
          "8.3 J",
          "56 J",
          "44 J"
        ],
        answer: 0,
        why: "W = F × d = 50 × 6 = 300 J."
      },
      {
        q: "A motor does 1200 J of work in 4 s. What is its power?",
        options: [
          "4800 W",
          "300 W",
          "1204 W",
          "0.003 W"
        ],
        answer: 1,
        why: "P = 1200 ÷ 4 = 300 W."
      },
      {
        q: "A lamp takes in 100 J and gives out 20 J of light. What is its efficiency?",
        options: [
          "80%",
          "2%",
          "120%",
          "20%"
        ],
        answer: 3,
        why: "20 ÷ 100 × 100% = 20%."
      }
    ],
    written: {
      prompt: "An electric hoist lifts a 50 kg bag of sugar through a height of 4.0 m in 8.0 s (g = 10 N/kg). (a) Calculate the gravitational potential energy gained by the bag. (b) Calculate the useful power output of the hoist. (c) The hoist takes in 2500 J of electrical energy during the lift. Calculate its efficiency. (d) State where the wasted energy goes.",
      outline: "(a) ΔEₚ = 50 × 10 × 4.0 = 2000 J. (b) P = 2000 ÷ 8.0 = 250 W. (c) Efficiency = 2000 ÷ 2500 × 100% = 80%. (d) The other 500 J is dissipated, mainly heating the motor and surroundings (friction, resistance of wires) and some as sound."
    },
    cards: [
      [
        "Formula for kinetic energy",
        "Eₖ = ½mv²"
      ],
      [
        "Formula for power",
        "P = E ÷ t (watts = joules per second)"
      ],
      [
        "Conservation of energy",
        "Energy is never created or destroyed, only transferred between stores."
      ],
      [
        "What is bagasse used for in Mauritius?",
        "It is burned in sugar factories to generate electricity (biomass)."
      ]
    ]
  },
  {
    id: "pressure-g10",
    grade: 10,
    title: "Pressure in solids, liquids and gases",
    summary: "Pressure as force per area, pressure in liquids, atmospheric pressure, and how gas pressure changes with volume.",
    sections: [
      {
        title: "Pressure on surfaces",
        body: "**Pressure** is the force acting per unit area, at right angles to the surface:\n\n**p = F ÷ A**\n\nUnit: the **pascal (Pa)**. 1 Pa = 1 N/m².\n\nThe **same force** gives a **bigger pressure** on a **smaller area**:\n\n- a sharp knife or a drawing pin point: tiny area, large pressure, cuts or pierces easily\n- wide tyres on a tractor, flat shoes on sand: large area, small pressure, do not sink\n\n**Worked example:** a box weighing 120 N measures 0.2 m × 0.3 m × 0.5 m.\n\n- Standing on its smallest face (0.2 × 0.3 = 0.06 m²): p = 120 ÷ 0.06 = **2000 Pa**\n- Lying on its largest face (0.3 × 0.5 = 0.15 m²): p = 120 ÷ 0.15 = **800 Pa**\n\nThe weight is the same in both cases; only the area changes.\n\nRemember to convert cm² to m²: 1 m² = 10 000 cm²."
      },
      {
        title: "Pressure in liquids and the atmosphere",
        body: "In a liquid, pressure **increases with depth** and acts **equally in all directions**. The extra pressure at a depth h is:\n\n**Δp = ρgh**\n\n(ρ = density of the liquid in kg/m³, g = 10 N/kg, h = depth in m)\n\n**Worked example:** a diver in a lagoon is 4.0 m below the surface (density of water 1000 kg/m³).\nΔp = 1000 × 10 × 4.0 = **40 000 Pa** from the water. The air above also presses down with about **100 000 Pa** (atmospheric pressure), so the total pressure is about **140 000 Pa**.\n\nThis is why a dam is built **thicker at the bottom**, and why water spurts furthest from the lowest hole in a can.\n\n**Atmospheric pressure** is caused by the weight of air above us; it falls as you go higher. It is measured with a **barometer**. A **manometer** (a U-tube of liquid) measures the pressure of a gas supply: the difference in liquid levels h gives the extra pressure, ρgh."
      },
      {
        title: "Gas pressure",
        body: "Gas particles move randomly at high speed. When they **hit the walls** of their container they exert a force, and the force per area is the **gas pressure**.\n\n**Changing the volume (constant temperature):** squeezing a gas into a smaller volume means particles hit the walls **more often**, so the pressure rises. For a fixed mass of gas at constant temperature:\n\n**p × V = constant**, so **p₁V₁ = p₂V₂**\n\n**Worked example:** a bicycle pump holds 200 cm³ of air at 100 kPa. The outlet is blocked and the air is pushed into 50 cm³.\n100 × 200 = p₂ × 50, so p₂ = **400 kPa**.\n\nA quarter of the volume gives four times the pressure.\n\n**Changing the temperature (constant volume):** heating makes the particles move faster, so they hit the walls more often and harder, and the pressure rises. This is why tyre pressure is higher after a long drive on a hot day."
      }
    ],
    facts: [
      {
        name: "Pressure",
        note: "p = F ÷ A, in pascals (1 Pa = 1 N/m²)."
      },
      {
        name: "Liquid pressure",
        note: "Δp = ρgh: increases with depth and density; acts in all directions."
      },
      {
        name: "Atmospheric pressure",
        note: "About 100 000 Pa at sea level; measured with a barometer."
      },
      {
        name: "Gas law at constant temperature",
        note: "p₁V₁ = p₂V₂ for a fixed mass of gas."
      }
    ],
    quiz: [
      {
        q: "A force of 600 N acts on an area of 0.03 m². What is the pressure?",
        options: [
          "18 Pa",
          "20 000 Pa",
          "200 Pa",
          "1800 Pa"
        ],
        answer: 1,
        why: "p = 600 ÷ 0.03 = 20 000 Pa."
      },
      {
        q: "Why does a sharp knife cut better than a blunt one?",
        options: [
          "Its smaller area gives a greater pressure",
          "Its larger area gives a greater pressure",
          "It applies more force by itself",
          "It has less mass"
        ],
        answer: 0,
        why: "The same force on a smaller area gives a larger pressure."
      },
      {
        q: "What is the pressure due to water at a depth of 3 m? (density 1000 kg/m³, g = 10 N/kg)",
        options: [
          "3000 Pa",
          "300 Pa",
          "30 000 Pa",
          "3333 Pa"
        ],
        answer: 2,
        why: "Δp = ρgh = 1000 × 10 × 3 = 30 000 Pa."
      },
      {
        q: "200 cm³ of gas at 100 kPa is compressed to 50 cm³ at constant temperature. What is the new pressure?",
        options: [
          "25 kPa",
          "150 kPa",
          "250 kPa",
          "400 kPa"
        ],
        answer: 3,
        why: "p₂ = 100 × 200 ÷ 50 = 400 kPa."
      }
    ],
    written: {
      prompt: "A water tank on the roof of Priya's house is filled to a depth of 1.5 m. (a) Calculate the pressure due to the water at the bottom of the tank (density 1000 kg/m³, g = 10 N/kg). (b) The outlet pipe at the bottom has an area of 0.0004 m². Calculate the force of the water on a tap closing this pipe. (c) Explain, using particles, why the pressure of the air in a sealed bottle increases when it is left in the sun.",
      outline: "(a) p = 1000 × 10 × 1.5 = 15 000 Pa. (b) F = p × A = 15 000 × 0.0004 = 6 N. (c) Heating increases the kinetic energy of the air particles, so they move faster, hit the walls more often and with more force; the force per area (pressure) increases. The volume stays the same."
    },
    cards: [
      [
        "Formula for pressure",
        "p = F ÷ A"
      ],
      [
        "Pressure under a liquid",
        "Δp = ρgh"
      ],
      [
        "Boyle's law (constant temperature)",
        "p₁V₁ = p₂V₂"
      ],
      [
        "Why is a dam thicker at the bottom?",
        "Water pressure increases with depth."
      ]
    ]
  },
  {
    id: "thermal-g10",
    grade: 10,
    title: "Thermal properties and kinetic theory",
    summary: "The particle model of solids, liquids and gases, temperature, thermal expansion, specific heat capacity and latent heat.",
    sections: [
      {
        title: "The kinetic particle model",
        body: "| | Solid | Liquid | Gas |\n|---|---|---|---|\n| arrangement | regular, close | irregular, close | random, far apart |\n| motion | vibrate about fixed positions | move around each other | move fast in all directions |\n| forces between | strong | weaker | very weak |\n\n**Temperature** measures the **average kinetic energy** of the particles. Heating a gas makes its particles move faster.\n\n**Brownian motion:** smoke particles seen under a microscope jiggle randomly. They are being hit unevenly by **fast-moving air molecules** too small to see. This is evidence that gas particles are moving.\n\n**Absolute zero** (0 K = −273 °C) is the lowest possible temperature, where particles have the least possible kinetic energy. To convert: **T (K) = θ (°C) + 273**. So 27 °C = **300 K**.\n\n**Evaporation** happens at the surface at any temperature. The **most energetic** molecules escape, so the **average kinetic energy** of those left falls and the liquid **cools**. Sweat cooling your skin on a hot day works this way. Evaporation is faster with higher temperature, larger surface area and wind."
      },
      {
        title: "Thermal expansion and specific heat capacity",
        body: "When heated, particles vibrate or move more and take up more space, so most materials **expand**. Gases expand most, then liquids, then solids. Engineers leave **gaps** in railway lines and bridges, and power lines sag more on hot days. A liquid-in-glass thermometer uses the expansion of a liquid.\n\n**Specific heat capacity (c)** is the energy needed to raise the temperature of **1 kg** of a substance by **1 °C**:\n\n**ΔE = m c Δθ**\n\nWater has a high value: **c = 4200 J/(kg °C)**. That is why the sea warms and cools slowly compared with the land.\n\n**Worked example:** how much energy heats 2.0 kg of water in a kettle from 25 °C to 100 °C?\nΔθ = 75 °C, ΔE = 2.0 × 4200 × 75 = **630 000 J** (630 kJ).\n\nTo **measure** c, heat a block of known mass with an electric heater, find the energy supplied (E = power × time), measure the temperature rise, and use c = E ÷ (mΔθ). Insulating the block reduces energy losses."
      },
      {
        title: "Changes of state and latent heat",
        body: "While a substance **melts** or **boils**, its temperature **stays constant** even though energy is still being supplied. The energy is used to **break the forces between particles**, not to make them move faster. This hidden energy is **latent heat**.\n\n**Specific latent heat (L)** is the energy needed to change the state of 1 kg without a change of temperature:\n\n**ΔE = m L**\n\n- Water: fusion (melting) L ≈ **340 000 J/kg**; vaporisation (boiling) L ≈ **2 300 000 J/kg**.\n\n**Worked example:** 0.20 kg of ice at 0 °C is melted and the water warmed to 20 °C.\n\n- Melting: 0.20 × 340 000 = 68 000 J\n- Heating: 0.20 × 4200 × 20 = 16 800 J\n- Total = **84 800 J**\n\n**Boiling vs evaporation:** boiling happens at a fixed temperature, throughout the liquid, with bubbles; evaporation happens at any temperature, only at the surface.\n\nOn a heating curve, the **flat parts** are the changes of state."
      }
    ],
    facts: [
      {
        name: "Temperature and particles",
        note: "Temperature measures the average kinetic energy of the particles; T (K) = θ (°C) + 273."
      },
      {
        name: "Specific heat capacity",
        note: "ΔE = mcΔθ; for water c = 4200 J/(kg °C)."
      },
      {
        name: "Specific latent heat",
        note: "ΔE = mL; temperature stays constant during a change of state."
      },
      {
        name: "Evaporation",
        note: "The most energetic molecules escape from the surface, so the liquid cools."
      },
      {
        name: "Brownian motion",
        note: "Random movement of small visible particles caused by collisions with fast-moving molecules."
      }
    ],
    quiz: [
      {
        q: "How much energy is needed to heat 0.5 kg of water by 20 °C? (c = 4200 J/(kg °C))",
        options: [
          "42 000 J",
          "2100 J",
          "84 000 J",
          "10 500 J"
        ],
        answer: 0,
        why: "ΔE = 0.5 × 4200 × 20 = 42 000 J."
      },
      {
        q: "What happens to the temperature of ice while it is melting?",
        options: [
          "It rises steadily",
          "It falls",
          "It stays constant while the forces between particles are broken",
          "It doubles"
        ],
        answer: 2,
        why: "The energy goes into breaking bonds (latent heat), not into raising the temperature."
      },
      {
        q: "Why does evaporation cool a liquid?",
        options: [
          "The liquid gains particles",
          "The least energetic molecules escape",
          "Air pushes heat into the liquid",
          "The most energetic molecules escape, lowering the average kinetic energy"
        ],
        answer: 3,
        why: "Losing the fastest molecules lowers the average kinetic energy, and so the temperature."
      },
      {
        q: "What causes the Brownian motion of smoke particles?",
        options: [
          "The smoke particles are alive",
          "Random collisions with fast-moving air molecules",
          "Convection currents only",
          "Gravity"
        ],
        answer: 1,
        why: "Uneven hits from invisible air molecules push the smoke particles about."
      }
    ],
    written: {
      prompt: "A drink contains 0.40 kg of water at 30 °C. Zoé adds ice to cool it. (a) Calculate the energy the water must lose to cool to 0 °C (c = 4200 J/(kg °C)). (b) How much ice at 0 °C can this energy melt? (specific latent heat of fusion = 336 000 J/kg). (c) Explain, in terms of particles, why the temperature of the ice does not rise while it melts.",
      outline: "(a) ΔE = 0.40 × 4200 × 30 = 50 400 J. (b) m = E ÷ L = 50 400 ÷ 336 000 = 0.15 kg (150 g). (c) The energy absorbed is used to weaken/break the forces holding the particles in the solid structure, not to increase their kinetic energy, so the average kinetic energy (temperature) stays at 0 °C."
    },
    cards: [
      [
        "Formula for specific heat capacity",
        "ΔE = mcΔθ"
      ],
      [
        "Formula for latent heat",
        "ΔE = mL"
      ],
      [
        "Convert 27 °C to kelvin",
        "27 + 273 = 300 K"
      ],
      [
        "Evaporation vs boiling",
        "Evaporation: surface, any temperature. Boiling: throughout, fixed temperature."
      ]
    ]
  },
  {
    id: "heat-transfer",
    grade: 10,
    title: "Conduction, convection and radiation",
    summary: "The three ways thermal energy is transferred, why materials and surfaces behave differently, and everyday uses.",
    sections: [
      {
        title: "Conduction",
        body: "**Conduction** is the transfer of thermal energy through a material **without the material itself moving**. It happens mainly in **solids**.\n\n**How it works:**\n\n- In all solids, particles at the hot end **vibrate** more and pass energy to their neighbours through the bonds between them (lattice vibrations). This is slow.\n- In **metals**, there are also **free (delocalised) electrons** that move quickly through the metal and carry energy from hot to cold regions. This is why **metals are good conductors**.\n\n**Poor conductors (insulators):** wood, plastic, glass, and especially **air** and other gases, because their particles are far apart. Materials that trap air, such as wool, foam and feathers, are good insulators.\n\n**Uses:**\n\n- Cooking pots are made of metal with **plastic or wooden handles**.\n- A metal spoon in hot tea quickly feels hot; a plastic spoon does not.\n- A tiled floor feels colder than a rug at the same temperature because tiles conduct energy away from your feet faster."
      },
      {
        title: "Convection",
        body: "**Convection** is the transfer of thermal energy by the **movement of a fluid** (a liquid or gas). It cannot happen in solids.\n\n**How a convection current forms:**\n\n1. The fluid near the heat source is warmed.\n2. It **expands**, so its **density decreases**.\n3. The less dense fluid **rises**; cooler, denser fluid **sinks** to take its place.\n4. A circulating **convection current** is set up.\n\n**Examples:**\n\n- A heating element is at the **bottom** of a kettle so the whole of the water circulates.\n- An air conditioner is mounted **high** on a wall: cool, dense air sinks through the room.\n- **Sea breezes:** on a sunny afternoon at a beach such as Flic en Flac, the land heats up faster than the sea (the sea has a higher specific heat capacity). Air above the land warms, expands and rises; cooler air flows in from the sea to replace it. At night the pattern reverses and a **land breeze** blows out to sea.\n\nYou can show convection by dropping a crystal of potassium manganate(VII) into the bottom of a beaker of water and heating gently below it: purple streaks rise and circulate."
      },
      {
        title: "Radiation and keeping things hot or cold",
        body: "**Thermal radiation** is energy carried by **infrared electromagnetic waves**. It needs **no medium**, so it can cross a vacuum; this is how energy from the Sun reaches Earth. All objects emit infrared; hotter objects emit more.\n\n| Surface | Emitting | Absorbing | Reflecting |\n|---|---|---|---|\n| dull black | best | best | worst |\n| shiny silver or white | worst | worst | best |\n\nSo solar water heater panels on roofs are painted **dull black**, while houses painted **white** stay cooler. A larger surface area also increases the rate of emission.\n\n**The vacuum flask** reduces all three transfers:\n\n- a **vacuum** between double glass walls stops conduction and convection\n- **silvered** walls reflect infrared radiation back\n- a **stopper** of insulating plastic or cork reduces conduction and stops convection and evaporation at the top\n\n**Greenhouse effect (simple idea):** short-wavelength radiation from the Sun passes through the atmosphere, the ground warms and emits longer-wavelength infrared, and some of this is absorbed by gases such as carbon dioxide, keeping the Earth warmer."
      }
    ],
    facts: [
      {
        name: "Conduction",
        note: "Energy passed through a solid by vibrating particles and, in metals, by free electrons."
      },
      {
        name: "Convection",
        note: "Movement of a fluid: heated fluid expands, becomes less dense and rises; cooler fluid sinks."
      },
      {
        name: "Radiation",
        note: "Infrared electromagnetic waves; needs no medium, so it crosses a vacuum."
      },
      {
        name: "Surfaces",
        note: "Dull black surfaces are the best emitters and absorbers; shiny surfaces are the best reflectors."
      }
    ],
    quiz: [
      {
        q: "How does energy from the Sun reach the Earth?",
        options: [
          "Conduction",
          "Convection",
          "Radiation",
          "Evaporation"
        ],
        answer: 2,
        why: "Space is a vacuum; only radiation can cross it."
      },
      {
        q: "Which surface is the best absorber of infrared radiation?",
        options: [
          "Shiny silver",
          "Dull black",
          "Gloss white",
          "Polished aluminium"
        ],
        answer: 1,
        why: "Dull black surfaces absorb and emit infrared best."
      },
      {
        q: "Why are metals good conductors of thermal energy?",
        options: [
          "Free (delocalised) electrons carry energy quickly through them",
          "They are dense",
          "They are shiny",
          "Their particles do not vibrate"
        ],
        answer: 0,
        why: "Moving free electrons transfer energy much faster than lattice vibrations alone."
      },
      {
        q: "Why is a room heater placed near the floor?",
        options: [
          "Cold air is less dense than warm air",
          "Radiation only travels upward",
          "Floors conduct well",
          "Warm air rises, setting up a convection current through the room"
        ],
        answer: 3,
        why: "Heated air expands, becomes less dense and rises, circulating through the room."
      }
    ],
    written: {
      prompt: "On a sunny afternoon, Kavi notices a cool breeze blowing from the sea onto the beach. (a) Explain how this sea breeze is formed. (b) Explain why the direction of the breeze reverses at night. (c) Explain why the absorber panel of a solar water heater is painted dull black.",
      outline: "(a) Land has a lower specific heat capacity, so it warms faster than the sea; air above the land is heated, expands, becomes less dense and rises; cooler, denser air from over the sea moves in to replace it: a convection current. (b) At night the land cools faster than the sea, so air over the sea is warmer and rises; air flows from land to sea (land breeze). (c) Dull black is the best absorber of infrared radiation, so more energy from the Sun is transferred to the water."
    },
    cards: [
      [
        "Which transfer needs no medium?",
        "Radiation (infrared waves)."
      ],
      [
        "Why does warm air rise?",
        "It expands, so it becomes less dense."
      ],
      [
        "Best emitter of infrared",
        "A dull black surface."
      ],
      [
        "How does a vacuum flask stop conduction and convection?",
        "The vacuum between the walls has no particles."
      ]
    ]
  },
  {
    id: "electricity",
    grade: 10,
    title: "Current, voltage and resistance",
    summary: "Ohm's law, series and parallel circuits, electrical power and energy cost.",
    sections: [
      {
        title: "Ohm's law and circuits",
        body: "- **Current (I)**: flow of charge, in **amperes (A)**, measured with an **ammeter** in series.\n- **Voltage (V)**: energy per unit charge, in **volts (V)**, measured with a **voltmeter** in parallel.\n- **Resistance (R)**: opposition to current, in **ohms (Ω)**.\n\n**V = I × R**\n\n**Series**: same current everywhere; voltages add up; total R = R₁ + R₂.\n**Parallel**: same voltage across each branch; currents add up; total resistance is **less** than the smallest branch: 1/R = 1/R₁ + 1/R₂."
      },
      {
        title: "Power and energy",
        body: "**Power P = V × I** (watts, W). Also P = I²R.\n\n**Energy E = P × t**. Electricity companies charge per **kilowatt-hour (kWh)**: 1 kW used for 1 hour.\n\nA 2 kW kettle used for 0.25 h uses 0.5 kWh. At Rs 6 per kWh, that costs **Rs 3**.\n\n**Safety**: the **fuse** melts if the current is too large; the **earth wire** protects against shocks from metal cases; **circuit breakers** switch off automatically."
      }
    ],
    facts: [
      {
        name: "Ohm's law",
        note: "V = I × R."
      },
      {
        name: "Electrical power",
        note: "P = V × I, in watts."
      },
      {
        name: "Kilowatt-hour",
        note: "Energy used by 1 kW for 1 hour; the unit on electricity bills."
      }
    ],
    quiz: [
      {
        q: "A 12 V supply drives 3 A. Resistance?",
        options: [
          "36 Ω",
          "4 Ω",
          "0.25 Ω",
          "15 Ω"
        ],
        answer: 1,
        why: "R = V ÷ I = 12 ÷ 3."
      },
      {
        q: "How is an ammeter connected?",
        options: [
          "In parallel",
          "In series",
          "Across the cell",
          "It is not connected"
        ],
        answer: 1,
        why: "Ammeters go in series."
      },
      {
        q: "Two 6 Ω resistors in series give:",
        options: [
          "3 Ω",
          "6 Ω",
          "12 Ω",
          "36 Ω"
        ],
        answer: 2,
        why: "Series resistances add."
      },
      {
        q: "Power of a 230 V device drawing 2 A:",
        options: [
          "115 W",
          "232 W",
          "460 W",
          "4.6 W"
        ],
        answer: 2,
        why: "P = 230 × 2."
      }
    ],
    written: {
      prompt: "A 1.5 kW iron is used for 2 hours every week. Electricity costs Rs 6.50 per kWh. Calculate the energy used per week and the cost over 4 weeks. Then explain why the iron has an earth wire.",
      outline: "1.5 × 2 = 3 kWh/week; 4 weeks = 12 kWh; 12 × 6.50 = Rs 78. Earth wire: if a live wire touches the metal case, current flows to earth, the fuse blows, preventing electric shock."
    },
    cards: [
      [
        "Unit of resistance",
        "Ohm (Ω)."
      ],
      [
        "Parallel circuits: what is the same in each branch?",
        "The voltage."
      ],
      [
        "Energy cost formula",
        "kWh used × price per kWh."
      ]
    ]
  },
  {
    id: "circuits-g10",
    grade: 10,
    title: "Series and parallel circuits",
    summary: "How current, voltage and resistance behave in series and parallel circuits, and how potential dividers, LDRs and thermistors work.",
    sections: [
      {
        title: "Series circuits",
        body: "In a **series** circuit there is only **one path** for the current.\n\n- The **current is the same** everywhere: I = I₁ = I₂\n- The supply voltage is **shared**: V = V₁ + V₂\n- Resistances **add**: **R = R₁ + R₂**\n\n**Worked example:** a 4 Ω and a 2 Ω resistor are in series with a 12 V battery.\n\n- Total resistance = 4 + 2 = **6 Ω**\n- Current = V ÷ R = 12 ÷ 6 = **2 A** (through both)\n- p.d. across 4 Ω = 2 × 4 = **8 V**; across 2 Ω = 2 × 2 = **4 V**\n- Check: 8 + 4 = 12 V ✓\n\nThe larger resistor gets the **larger share** of the voltage.\n\n**Drawbacks:** if one lamp breaks, all go out; adding more lamps makes each one dimmer.\n\n**Meters:** an **ammeter** is connected **in series** (it has very low resistance); a **voltmeter** is connected **in parallel** across a component (it has very high resistance)."
      },
      {
        title: "Parallel circuits",
        body: "In a **parallel** circuit there are **several branches**.\n\n- Each branch has the **same voltage** as the supply: V = V₁ = V₂\n- The currents in the branches **add up** to the main current: I = I₁ + I₂\n- For two resistors: **1/R = 1/R₁ + 1/R₂**\n- The combined resistance is **less than the smallest** single resistance.\n\n**Worked example:** a 6 Ω and a 3 Ω resistor in parallel on a 6 V supply.\n\n- Current in 6 Ω = 6 ÷ 6 = **1 A**; in 3 Ω = 6 ÷ 3 = **2 A**\n- Main current = 1 + 2 = **3 A**\n- Combined resistance: 1/R = 1/6 + 1/3 = 3/6, so R = **2 Ω** (check: 6 V ÷ 3 A = 2 Ω ✓)\n\nShortcut for two resistors: R = (R₁ × R₂) ÷ (R₁ + R₂) = 18 ÷ 9 = 2 Ω. Two **equal** resistors in parallel give **half** of one.\n\n**Why homes are wired in parallel:** each appliance gets the full mains voltage, and each can be switched on and off on its own."
      },
      {
        title: "Potential dividers and sensors",
        body: "Two resistors in series across a supply form a **potential divider**: they share the voltage in the **ratio of their resistances**.\n\n**V_out = V_in × R₂ ÷ (R₁ + R₂)**\n\n**Worked example:** 9 V across 2 kΩ and 1 kΩ in series. The 1 kΩ resistor gets 9 × 1 ÷ 3 = **3 V**; the 2 kΩ gets **6 V**.\n\n**Sensors** change resistance with conditions:\n\n| Component | Resistance falls when… |\n|---|---|\n| **LDR** (light-dependent resistor) | light gets **brighter** |\n| **NTC thermistor** | temperature **rises** |\n\nPut an LDR in a potential divider and the output voltage changes as it gets dark. This can switch on a **street light** automatically. A thermistor in a divider can switch on a **fan** when a room gets hot.\n\n**Worked example:** an LDR has 10 kΩ in the dark and 1 kΩ in bright light. In series with a fixed 4 kΩ resistor on 5 V, the p.d. across the LDR is:\n\n- dark: 5 × 10 ÷ 14 ≈ **3.6 V**\n- bright: 5 × 1 ÷ 5 = **1.0 V**"
      }
    ],
    facts: [
      {
        name: "Series rules",
        note: "Same current everywhere; voltages add; R = R₁ + R₂."
      },
      {
        name: "Parallel rules",
        note: "Same voltage across each branch; currents add; 1/R = 1/R₁ + 1/R₂."
      },
      {
        name: "Potential divider",
        note: "V_out = V_in × R₂ ÷ (R₁ + R₂)."
      },
      {
        name: "LDR and thermistor",
        note: "LDR resistance falls as light increases; NTC thermistor resistance falls as temperature rises."
      },
      {
        name: "Meters",
        note: "Ammeter in series; voltmeter in parallel."
      }
    ],
    quiz: [
      {
        q: "What is the total resistance of 3 Ω and 5 Ω in series?",
        options: [
          "1.9 Ω",
          "15 Ω",
          "8 Ω",
          "2 Ω"
        ],
        answer: 2,
        why: "In series, resistances add: 3 + 5 = 8 Ω."
      },
      {
        q: "What is the combined resistance of two 12 Ω resistors in parallel?",
        options: [
          "6 Ω",
          "24 Ω",
          "12 Ω",
          "144 Ω"
        ],
        answer: 0,
        why: "Two equal resistors in parallel give half of one: 6 Ω."
      },
      {
        q: "Two parallel branches carry 0.4 A and 0.6 A. What is the current from the supply?",
        options: [
          "0.2 A",
          "0.24 A",
          "0.6 A",
          "1.0 A"
        ],
        answer: 3,
        why: "Branch currents add: 0.4 + 0.6 = 1.0 A."
      },
      {
        q: "A 9 V supply is across a 2 kΩ and a 1 kΩ resistor in series. What is the p.d. across the 1 kΩ resistor?",
        options: [
          "6 V",
          "3 V",
          "4.5 V",
          "9 V"
        ],
        answer: 1,
        why: "9 × 1 ÷ (2 + 1) = 3 V."
      }
    ],
    written: {
      prompt: "A 6.0 V battery is connected to a 4 Ω resistor in series with two 4 Ω resistors that are in parallel with each other. (a) Calculate the combined resistance of the parallel pair. (b) Calculate the total resistance of the circuit. (c) Calculate the current from the battery. (d) Calculate the p.d. across the single 4 Ω resistor and the current in each of the parallel resistors.",
      outline: "(a) Two equal 4 Ω in parallel: 2 Ω. (b) 4 + 2 = 6 Ω. (c) I = 6.0 ÷ 6 = 1.0 A. (d) p.d. across single 4 Ω = 1.0 × 4 = 4.0 V; the parallel pair has 6.0 − 4.0 = 2.0 V, so each carries 2.0 ÷ 4 = 0.5 A (0.5 + 0.5 = 1.0 A ✓)."
    },
    cards: [
      [
        "Resistors in series",
        "R = R₁ + R₂"
      ],
      [
        "Resistors in parallel",
        "1/R = 1/R₁ + 1/R₂ (less than the smallest)"
      ],
      [
        "What happens to an LDR's resistance in bright light?",
        "It decreases."
      ],
      [
        "How is an ammeter connected?",
        "In series with the component."
      ]
    ]
  },
  {
    id: "electrical-safety",
    grade: 10,
    title: "Electrical energy, cost and safety",
    summary: "Electrical power and energy, the kilowatt-hour and the cost of electricity, and how fuses, circuit breakers and earthing keep us safe.",
    sections: [
      {
        title: "Electrical power and energy",
        body: "**Electrical power** is the rate at which energy is transferred:\n\n**P = I × V**\n\nUsing V = IR we can also write **P = I²R** and **P = V² ÷ R**.\n\n**Energy transferred:**\n\n**E = P × t = I × V × t**\n\n**Worked example:** a kettle draws 10 A from the 230 V mains in Mauritius.\n\n- Power = 10 × 230 = **2300 W** (2.3 kW)\n- In 3 minutes (180 s): E = 2300 × 180 = **414 000 J**\n\n**Worked example:** an iron is rated 1150 W, 230 V. Its current is I = P ÷ V = 1150 ÷ 230 = **5 A**.\n\nThe **power rating** on an appliance tells you how much energy it transfers each second when working normally. High-power appliances are mostly those that **heat**: kettles, irons, water heaters, ovens. A phone charger is only a few watts.\n\nCables carrying large currents get hot (P = I²R), which is why high-power appliances need thicker cables."
      },
      {
        title: "The kilowatt-hour and the cost of electricity",
        body: "The joule is too small for household bills, so electricity companies use the **kilowatt-hour (kWh)**: the energy transferred by a **1 kW** appliance in **1 hour**.\n\n**energy (kWh) = power (kW) × time (h)**\n\n**1 kWh = 1000 W × 3600 s = 3 600 000 J**\n\n**cost = energy in kWh × price per kWh**\n\n**Worked example:** suppose 1 kWh costs Rs 5.\n\n| Appliance | Power | Time | Energy | Cost |\n|---|---|---|---|---|\n| air conditioner | 2.0 kW | 5 h | 10 kWh | Rs 50 |\n| LED lamp | 10 W = 0.01 kW | 6 h | 0.06 kWh | Rs 0.30 |\n| water heater | 3.0 kW | 0.5 h | 1.5 kWh | Rs 7.50 |\n\nThe air conditioner costs far more because of its high power and long use.\n\n**Saving energy:** switch off appliances at the plug, use LED lamps, set air conditioners a little warmer, and use solar water heaters. Always convert **watts to kilowatts** (÷ 1000) and **minutes to hours** (÷ 60) before using the formula."
      },
      {
        title: "Electrical safety",
        body: "**Hazards:** damaged insulation (bare wires can give a shock), overheating cables (too many appliances on one socket), and **damp conditions** (water conducts, so no switches or sockets near baths and sinks).\n\n**Mains plug wires:** **live** (brown) carries the high voltage; **neutral** (blue) completes the circuit; **earth** (green and yellow) is a safety wire.\n\n**Fuse:** a thin wire in the **live** line that **melts** if the current is too large, breaking the circuit. Choose a fuse rating **just above** the normal current: for a 4 A appliance use a **5 A** fuse, not 13 A.\n\n**Circuit breaker:** an automatic switch that trips when the current is too high; it can be **reset** and acts faster than a fuse.\n\n**Earthing:** the metal case is connected to the earth wire. If a fault makes the case **live**, a large current flows to earth through the low-resistance earth wire, the **fuse melts** and the appliance is cut off, so the case is safe to touch.\n\n**Double insulation:** appliances with a plastic case (hair dryers, many chargers) need no earth wire; the symbol is a square inside a square.\n\nSwitches and fuses are always in the **live** wire so that the appliance is disconnected from the high voltage."
      }
    ],
    facts: [
      {
        name: "Electrical power",
        note: "P = IV = I²R = V²/R, in watts."
      },
      {
        name: "Electrical energy",
        note: "E = Pt = IVt, in joules."
      },
      {
        name: "Kilowatt-hour",
        note: "Energy (kWh) = power (kW) × time (h); 1 kWh = 3 600 000 J; cost = kWh × price."
      },
      {
        name: "Fuse",
        note: "Melts if the current is too high; rating just above the normal current; fitted in the live wire."
      },
      {
        name: "Earthing",
        note: "Connects a metal case to earth so that a fault current blows the fuse."
      }
    ],
    quiz: [
      {
        q: "What current flows in an 1150 W iron on the 230 V mains?",
        options: [
          "0.2 A",
          "5 A",
          "10 A",
          "264 500 A"
        ],
        answer: 1,
        why: "I = P ÷ V = 1150 ÷ 230 = 5 A."
      },
      {
        q: "How many joules are there in 1 kWh?",
        options: [
          "1000 J",
          "3600 J",
          "60 000 J",
          "3 600 000 J"
        ],
        answer: 3,
        why: "1000 W × 3600 s = 3 600 000 J."
      },
      {
        q: "An appliance normally takes 4 A. Which fuse is most suitable?",
        options: [
          "13 A",
          "30 A",
          "5 A",
          "3 A"
        ],
        answer: 2,
        why: "The fuse should be just above the normal current: 5 A. A 3 A fuse would blow in normal use."
      },
      {
        q: "What does the earth wire do?",
        options: [
          "It gives a low-resistance path to earth if the metal case becomes live, so the fuse blows",
          "It carries the current to the appliance in normal use",
          "It lowers the voltage of the supply",
          "It stops the appliance overheating"
        ],
        answer: 0,
        why: "A large fault current flows to earth, melting the fuse and making the case safe."
      }
    ],
    written: {
      prompt: "Zoé's family uses a 2.3 kW air conditioner for 4 hours a day for 30 days. Electricity costs Rs 5 per kWh and the mains voltage is 230 V. (a) Calculate the current the air conditioner draws. (b) Calculate the energy it uses in 30 days, in kWh. (c) Calculate the cost. (d) Choose a suitable fuse from 3 A, 5 A, 13 A and 20 A, and explain your choice.",
      outline: "(a) I = 2300 ÷ 230 = 10 A. (b) 2.3 × 4 × 30 = 276 kWh. (c) 276 × 5 = Rs 1380. (d) 13 A: just above the normal current of 10 A; 3 A and 5 A would blow in normal use; 20 A would not protect the cable if a fault occurred."
    },
    cards: [
      [
        "Formula for electrical power",
        "P = I × V"
      ],
      [
        "What is a kilowatt-hour?",
        "The energy used by a 1 kW appliance in 1 hour (3.6 MJ)."
      ],
      [
        "Colour of the live wire",
        "Brown."
      ],
      [
        "Why is the fuse in the live wire?",
        "So that when it melts, the appliance is cut off from the high voltage."
      ]
    ]
  },
  {
    id: "revision-g10-physics",
    grade: 10,
    title: "Year revision: practical skills",
    summary: "Planning experiments, controlling variables, recording results, drawing graphs, finding gradients and dealing with errors.",
    sections: [
      {
        title: "Planning and variables",
        body: "Every investigation has three kinds of **variable**:\n\n- **Independent**: the one you change on purpose (for example, the length of a wire).\n- **Dependent**: the one you measure (the resistance of the wire).\n- **Control variables**: the ones you keep the same so the test is fair (the material, thickness and temperature of the wire).\n\n**A good plan states:**\n\n1. the apparatus, with a **labelled diagram**\n2. what you will change and over what **range** (at least 5 values, for example 20, 40, 60, 80, 100 cm)\n3. how you will measure the dependent variable, and with which instrument\n4. what you will keep the same, and how\n5. **repeats** and taking a mean\n6. a **safety** point (for example, keep the current low so the wire does not get hot)\n7. how you will use the results: usually a **graph**\n\n**Choosing instruments:** pick one with a suitable range and fine enough divisions. A ruler reads to 1 mm; vernier callipers and a micrometer read much smaller lengths, such as the diameter of a wire."
      },
      {
        title: "Tables and graphs",
        body: "**Results tables**\n\n- Head each column with the **quantity and unit**: **length / cm**, **time / s**. Do not put units in the body of the table.\n- Record every reading to the **same precision** as the instrument (a ruler: 25.0 cm, not 25 cm).\n- Leave space for repeats and the mean.\n\n**Graphs**\n\n- Independent variable on the **x-axis**, dependent on the **y-axis**.\n- Label both axes with quantity and unit.\n- Choose a scale that uses **more than half** the grid, with easy steps (1, 2, 5 or 10 per square).\n- Plot points as small crosses, then draw a single **best-fit** straight line or smooth curve, with points spread evenly either side. Do not join dot to dot.\n\n**Gradient** = change in y ÷ change in x. Use a **large triangle** (more than half the line).\n\n**Worked example:** a graph of p.d. (V) against current (A) is a straight line through (0, 0) and (0.40, 2.0). Gradient = 2.0 ÷ 0.40 = **5.0 Ω**, which is the resistance.\n\nA straight line **through the origin** shows the two quantities are **directly proportional**."
      },
      {
        title: "Errors, accuracy and conclusions",
        body: "**Random errors** make readings scatter either side of the true value (for example, reaction time with a stopwatch). Reduce them by **repeating and averaging**, and by timing many oscillations.\n\n**Systematic errors** shift every reading the same way. Examples:\n\n- a **zero error** (a meter reading 0.2 A with no current; subtract it from every reading)\n- **parallax** from reading a scale at an angle (keep your eye level and perpendicular to the scale)\n\nAveraging does **not** remove a systematic error; you must find and correct it.\n\n**Anomalous results** do not fit the pattern. Check or repeat them, and leave them out of the mean.\n\n**Significant figures:** give answers to the same number of significant figures as the data (usually 2 or 3). 4.6 ÷ 3.0 = 1.533… → **1.5**.\n\n**Accuracy** means close to the true value; **precision** means readings are close to each other.\n\n**Conclusions:** describe the trend (as x increases, y increases), say if it is proportional, and use numbers from the graph. **Evaluate:** suggest a specific improvement, such as using a longer range or a more precise instrument."
      }
    ],
    facts: [
      {
        name: "Variables",
        note: "Independent (changed), dependent (measured), control (kept the same)."
      },
      {
        name: "Table headings",
        note: "Quantity / unit, for example length / cm; readings to the instrument's precision."
      },
      {
        name: "Gradient",
        note: "Change in y ÷ change in x, from a large triangle on the best-fit line."
      },
      {
        name: "Random and systematic errors",
        note: "Random errors are reduced by repeats; systematic errors (zero error, parallax) must be corrected."
      }
    ],
    quiz: [
      {
        q: "A meter shows 0.2 A before any current flows. This is:",
        options: [
          "a random error",
          "a systematic (zero) error",
          "caused only by reaction time",
          "removed by averaging"
        ],
        answer: 1,
        why: "It shifts every reading by the same amount, so it is a systematic zero error."
      },
      {
        q: "Which is the correct table column heading?",
        options: [
          "length / cm",
          "length cm",
          "cm / length",
          "length (numbers)"
        ],
        answer: 0,
        why: "The convention is quantity / unit."
      },
      {
        q: "How do you avoid parallax error when reading a scale?",
        options: [
          "Use a longer ruler",
          "Repeat the reading quickly",
          "Read from above at an angle",
          "Read with your eye level with, and perpendicular to, the scale"
        ],
        answer: 3,
        why: "Viewing straight on stops the reading appearing shifted."
      },
      {
        q: "A graph of p.d. (y, in V) against current (x, in A) is a straight line through (0, 0) and (4.0, 20). What does its gradient give?",
        options: [
          "0.2 Ω",
          "20 Ω",
          "5.0 Ω",
          "80 Ω"
        ],
        answer: 2,
        why: "Gradient = 20 ÷ 4.0 = 5.0 V/A = 5.0 Ω, the resistance."
      }
    ],
    written: {
      prompt: "Ravi investigates how the resistance of a wire depends on its length. His results are: 20.0 cm, 1.0 Ω; 40.0 cm, 2.0 Ω; 60.0 cm, 3.1 Ω; 80.0 cm, 4.0 Ω; 100.0 cm, 5.0 Ω. (a) Name the independent, dependent and two control variables. (b) Describe how he should plot and use a graph of these results. (c) Calculate the gradient of the best-fit line and state the relationship. (d) Suggest one source of error and how to reduce it.",
      outline: "(a) Independent: length; dependent: resistance; controls: material, thickness (diameter) of wire, temperature (low current). (b) Length on x-axis, resistance on y-axis, labelled with units, sensible scale, best-fit straight line through the origin (3.1 Ω slightly off the line). (c) Gradient = 5.0 ÷ 100 = 0.050 Ω/cm; resistance is directly proportional to length. (d) For example the wire heats up and its resistance changes: switch off between readings / use a small current; or contact position uncertain at the crocodile clips: use sharp clips and measure carefully."
    },
    cards: [
      [
        "Independent variable",
        "The one you change on purpose."
      ],
      [
        "How do you reduce random errors?",
        "Repeat readings and take a mean."
      ],
      [
        "What does a straight line through the origin show?",
        "Direct proportion."
      ],
      [
        "How big should the gradient triangle be?",
        "Large: more than half of the line."
      ]
    ]
  }
];
