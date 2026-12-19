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
      },
      {
        title: "Precision, significant figures and instruments",
        body: "Every measurement has a **precision**, set by the smallest division of the instrument (its **resolution**).\n\n| Instrument | Typical resolution | Used for |\n|---|---|---|\n| metre rule | 1 mm (0.1 cm) | lengths from a few cm to 1 m |\n| measuring tape | 1 mm or 1 cm | long distances (a classroom, a running track) |\n| vernier calipers | 0.1 mm (0.01 cm) | diameters of tubes, thickness of a block |\n| micrometer screw gauge | 0.01 mm | diameter of a wire, thickness of paper |\n| measuring cylinder | 1 cm³ (often 0.5 cm³) | volumes of liquids and irregular solids |\n| stopwatch (hand-operated) | 0.01 s on the display | time intervals longer than a few seconds |\n\n**Record readings to the resolution of the instrument.** A length measured with a metre rule is written **24.0 cm**, not 24 cm: the \".0\" shows that you read it to the nearest millimetre.\n\n**Human reaction time** (about 0.2–0.3 s) is much larger than the 0.01 s shown on a stopwatch. That is why a single swing of a pendulum is timed badly, and why we time **many** swings and divide.\n\n**Measuring multiples** also helps with small lengths: the thickness of one sheet of paper is too small for a ruler, but 200 sheets can be measured together. If 200 sheets are 2.0 cm thick, one sheet is 2.0 ÷ 200 = **0.010 cm** (0.10 mm).\n\n**Significant figures**: give a calculated answer to the same number of significant figures as the least precise data, usually **2 or 3** in O Level Physics. Do not copy all ten digits from the calculator.\n\n**Zero error**: check that an instrument reads zero when it should. If a micrometer reads 0.02 mm when closed, subtract 0.02 mm from every reading."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – converting units.** Convert 450 mm to metres and 3.2 µs to seconds.\n- 1 mm = 10⁻³ m, so 450 mm = 450 × 10⁻³ m = **0.45 m**.\n- 1 µs = 10⁻⁶ s, so 3.2 µs = **3.2 × 10⁻⁶ s**.\n\n**Example 2 – timing a pendulum.** Kavi times 20 oscillations three times: 30.4 s, 30.8 s, 30.6 s.\n1. Mean time for 20 oscillations = (30.4 + 30.8 + 30.6) ÷ 3 = 91.8 ÷ 3 = **30.6 s**.\n2. Period T = 30.6 ÷ 20 = **1.53 s**.\n3. Repeating and averaging reduces the effect of random errors such as reaction time.\n\n**Example 3 – volume of an irregular solid.** A measuring cylinder contains 40.0 cm³ of water. Five identical marbles are lowered in and the level rises to 52.5 cm³.\n1. Volume of 5 marbles = 52.5 − 40.0 = 12.5 cm³.\n2. Volume of one marble = 12.5 ÷ 5 = **2.5 cm³**.\n\n**Example 4 – resultant of perpendicular vectors.** A boat in the lagoon at Blue Bay is pushed 3.0 m/s north by its engine while the current carries it 4.0 m/s east.\n1. Draw the two velocities head to tail; they make a right-angled triangle.\n2. Resultant = √(3.0² + 4.0²) = √25 = **5.0 m/s**.\n3. Direction: tan θ = 4.0 ÷ 3.0, so θ ≈ 53° east of north.\n\nBy **scale drawing**: choose a scale (e.g. 1 cm = 1 m/s), draw 3.0 cm up and 4.0 cm across, measure the diagonal (5.0 cm) and the angle with a protractor."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up prefixes.** m (milli, 10⁻³) is not M (mega, 10⁶); µ is micro (10⁻⁶). Write the prefix carefully and convert to base units before calculating.\n- **Forgetting to divide by the number of oscillations.** The time for 20 swings is not the period; divide by 20.\n- **Reading the measuring cylinder at the top of the meniscus.** For water, read at the **bottom of the meniscus**, with your eye level with it.\n- **Parallax error.** Looking at a ruler or a meter from an angle gives a wrong reading. Keep your eye directly above (perpendicular to) the mark.\n- **Adding vectors like numbers.** 6 N east and 8 N north do not give 14 N. Only vectors in the same direction add simply; perpendicular vectors need Pythagoras or a scale drawing.\n- **Too many significant figures.** \"1.534 782 s\" pretends to a precision you do not have. Round to 2 or 3 s.f.\n\n**Exam tips**\n- Always give a **unit** with every answer. A number without a unit usually loses the mark.\n- When asked \"how would you measure…\", name the **instrument**, say **what you read**, and explain how you make the reading **more accurate** (multiples, repeats, avoiding parallax).\n- In scale drawings, **state your scale**, use a sharp pencil and draw arrows on vectors.\n- Learn the list of scalars (distance, speed, time, mass, energy, temperature) and vectors (displacement, velocity, acceleration, force, weight, momentum)."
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
      },
      {
        name: "Resultant of two perpendicular vectors",
        note: "Magnitude = √(a² + b²); direction from tan θ = opposite ÷ adjacent, or from a scale drawing."
      },
      {
        name: "Reading a measuring cylinder",
        note: "Read the bottom of the meniscus with the eye level with the liquid surface, to avoid parallax."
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
      },
      {
        q: "What is 0.0035 m written in millimetres?",
        options: [
          "3.5 mm",
          "0.35 mm",
          "35 mm",
          "350 mm"
        ],
        answer: 0,
        why: "1 m = 1000 mm, so 0.0035 × 1000 = 3.5 mm."
      },
      {
        q: "Which instrument is best for measuring the diameter of a thin copper wire?",
        options: [
          "metre rule",
          "micrometer screw gauge",
          "measuring tape",
          "measuring cylinder"
        ],
        answer: 1,
        why: "A micrometer reads to 0.01 mm, fine enough for a wire's diameter."
      },
      {
        q: "Which list contains only scalar quantities?",
        options: [
          "force, mass, time",
          "velocity, speed, distance",
          "mass, energy, temperature",
          "weight, energy, time"
        ],
        answer: 2,
        why: "Mass, energy and temperature have size but no direction."
      },
      {
        q: "A stack of 100 identical coins is 18.0 cm tall. What is the thickness of one coin?",
        options: [
          "18 mm",
          "0.018 cm",
          "1.8 cm",
          "1.8 mm"
        ],
        answer: 3,
        why: "18.0 cm ÷ 100 = 0.180 cm = 1.8 mm."
      },
      {
        q: "Why is it better to read a scale with your eye directly in line with the mark?",
        options: [
          "To avoid parallax error",
          "To reduce the zero error",
          "To make the reading more precise than the scale",
          "To remove random errors completely"
        ],
        answer: 0,
        why: "Viewing at an angle shifts the apparent position of the mark: this is parallax."
      },
      {
        q: "Forces of 5 N and 12 N act at right angles. What is the resultant?",
        options: [
          "17 N",
          "13 N",
          "7 N",
          "60 N"
        ],
        answer: 1,
        why: "√(5² + 12²) = √169 = 13 N."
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
      ],
      [
        "Resolution of a metre rule",
        "1 mm, so record lengths like 24.0 cm."
      ],
      [
        "How to find the thickness of one sheet of paper",
        "Measure a thick stack and divide by the number of sheets."
      ],
      [
        "Name four vector quantities",
        "Displacement, velocity, acceleration, force (also weight, momentum)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Convert 2.4 km to metres and 350 g to kilograms. (b) A student times 10 swings of a pendulum as 15.2 s. Calculate the period. (c) State one way to improve the accuracy of the period.",
        outline: "(a) 2400 m [1]; 0.350 kg [1]. (b) 15.2 ÷ 10 = 1.52 s [1, unit needed]. (c) Any one [1]: time more swings (e.g. 20 or 30); repeat and average; start and stop the watch as the bob passes the centre/fiducial marker."
      },
      {
        prompt: "A small aeroplane flies north at 120 km/h relative to the air while a wind blows from west to east at 50 km/h. (a) Explain why velocity is a vector. (b) Calculate the size of the resultant velocity of the aeroplane. (c) Find the angle between its path and due north, by calculation or by a scale drawing (state your scale). (d) Explain why a pilot must know the wind direction as well as its speed.",
        outline: "(a) It has size (speed) and direction [1]. (b) √(120² + 50²) = √(14 400 + 2500) = √16 900 = 130 km/h [2: method, answer]. (c) tan θ = 50 ÷ 120 = 0.417, θ ≈ 23° east of north [2]; scale drawing accepted within ±2°, scale stated. (d) The effect of the wind depends on its direction: the same wind speed can push the plane sideways, slow it or speed it up, so the heading must be adjusted [1]."
      }
    ]
  },
  {
    id: "motion",
    grade: 10,
    title: "Motion and Newton's laws",
    summary: "Speed, velocity and acceleration, distance–time and speed–time graphs, free fall and terminal velocity, and Newton's three laws of motion.",
    sections: [
      {
        title: "Describing motion",
        body: "- **Distance** is how far an object travels (scalar). **Displacement** is distance in a stated direction (vector).\n- **Speed** = distance ÷ time (scalar), in **m/s**. **Average speed** = total distance ÷ total time.\n- **Velocity** = speed in a given direction (vector). A car going round a roundabout at a steady 10 m/s has a constant speed but a **changing velocity**.\n- **Acceleration** = change in velocity ÷ time taken: **a = (v − u) ÷ t**, in **m/s²**. Here *u* is the initial velocity and *v* the final velocity.\n- A **negative** acceleration (the object slows down) is called a **deceleration**.\n\nA car going from 0 to 20 m/s in 5 s has a = (20 − 0) ÷ 5 = **4 m/s²**: its velocity increases by 4 m/s every second.\n\n**Converting km/h to m/s**: divide by 3.6. 72 km/h = 72 ÷ 3.6 = **20 m/s**.\n\n**Free fall**: near the Earth's surface, with no air resistance, every object falls with the same acceleration **g ≈ 10 m/s²** (more precisely 9.8 m/s²), whatever its mass."
      },
      {
        title: "Reading motion graphs",
        body: "**Distance–time graphs**\n\n| Shape of line | Meaning |\n|---|---|\n| horizontal | stationary |\n| straight, sloping | constant speed; **gradient = speed** |\n| getting steeper (curving up) | speeding up |\n| getting less steep | slowing down |\n\n**Speed–time graphs**\n\n| Shape of line | Meaning |\n|---|---|\n| horizontal | constant speed (zero acceleration) |\n| straight, sloping up | constant acceleration; **gradient = acceleration** |\n| straight, sloping down | constant deceleration |\n| curve with decreasing gradient | acceleration decreasing (e.g. approaching terminal velocity) |\n\n**Area under a speed–time graph = distance travelled.** Split the area into rectangles (base × height) and triangles (½ × base × height).\n\nTo find the gradient: pick two points far apart on the line, gradient = (change in y) ÷ (change in x), and include the unit (m/s ÷ s = m/s²)."
      },
      {
        title: "Newton's laws",
        body: "1. **First law**: an object stays at rest, or keeps moving at constant velocity, unless a **resultant force** acts on it. Balanced forces do **not** mean \"no motion\"; they mean \"no change in motion\".\n2. **Second law**: the resultant force equals mass × acceleration, **F = m × a**. The acceleration is in the direction of the resultant force. A resultant force of 1200 N on an 800 kg car gives a = 1200 ÷ 800 = 1.5 m/s².\n3. **Third law**: when object A exerts a force on object B, B exerts an **equal and opposite** force on A. The two forces act on **different** objects and are of the same type (e.g. both contact forces).\n\n**Resultant force**: add forces in the same direction; subtract forces in opposite directions. A trolley pushed with 30 N against 10 N of friction has a resultant of 20 N forwards.\n\n**Friction and drag** always oppose motion. Drag (air resistance, water resistance) increases as speed increases.\n\n**Weight** W = m × g (g ≈ 10 N/kg on Earth).\n\n**Terminal velocity**: a skydiver jumping from a plane\n1. starts with weight > air resistance, so accelerates downwards at about 10 m/s²;\n2. as speed rises, air resistance grows, so the resultant force and the acceleration decrease;\n3. when air resistance = weight, the resultant force is zero and the skydiver falls at a constant **terminal velocity**;\n4. opening the parachute increases air resistance greatly: the skydiver decelerates to a new, lower terminal velocity.\n\n**Circular motion**: an object moving in a circle at constant speed is accelerating, because its direction changes. It needs a resultant force towards the **centre** of the circle (for a car on a bend, friction between tyres and road)."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – acceleration.** A Metro Express tram leaves a station and reaches 18 m/s in 12 s.\n- a = (v − u) ÷ t = (18 − 0) ÷ 12 = **1.5 m/s²**.\n\n**Example 2 – deceleration and distance.** A car moving at 20 m/s brakes uniformly to rest in 4.0 s.\n1. a = (0 − 20) ÷ 4.0 = −5.0 m/s², a deceleration of **5.0 m/s²**.\n2. Distance = area of triangle = ½ × 4.0 × 20 = **40 m**.\n\n**Example 3 – Newton's second law with friction.** A 1200 kg car has a driving force of 3000 N and total resistive forces of 600 N.\n1. Resultant force = 3000 − 600 = 2400 N.\n2. a = F ÷ m = 2400 ÷ 1200 = **2.0 m/s²**.\n\n**Example 4 – average speed.** A bus travels 30 km from Curepipe to Port-Louis in 50 minutes, including stops.\n1. Time = 50 × 60 = 3000 s; distance = 30 000 m.\n2. Average speed = 30 000 ÷ 3000 = **10 m/s** (36 km/h)."
      },
      {
        title: "Common mistakes",
        body: "- **Thinking a moving object needs a resultant force to keep moving.** At constant velocity the forces are **balanced**.\n- **Mixing up the graphs.** The gradient of a distance–time graph is speed; the gradient of a speed–time graph is acceleration. Read the axis labels first.\n- **Using F = ma with only one force.** F is the **resultant** force: subtract friction or drag first.\n- **Saying third-law pairs cancel.** They act on different objects, so they cannot cancel each other.\n- **Forgetting to convert units.** Change km/h to m/s, minutes to seconds and grams to kilograms before using formulas.\n- **Saying \"the skydiver stops accelerating because gravity stops\".** Gravity (weight) is still there; it is balanced by air resistance."
      },
      {
        title: "Exam tips",
        body: "- Before reading a motion graph, check **which graph** it is: distance–time or speed–time. Write the rule you use (\"gradient = acceleration\") as part of your working.\n- Show areas clearly: label each triangle and rectangle and add them up.\n- In F = m a questions, write \"resultant force = …\" first; examiners award a mark for finding the resultant.\n- In terminal-velocity answers, describe **both** forces (weight and air resistance) at each stage and say what happens to the **resultant** force and the **acceleration**.\n- Quote the unit of acceleration correctly: **m/s²**, not m/s."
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
      },
      {
        name: "Average speed",
        note: "Average speed = total distance ÷ total time; divide km/h by 3.6 to get m/s."
      },
      {
        name: "Distance–time graph",
        note: "Gradient = speed; a horizontal line means the object is stationary."
      },
      {
        name: "Terminal velocity",
        note: "Constant velocity reached when drag equals weight, so the resultant force is zero."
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
      },
      {
        q: "A cyclist travels 600 m in 2 minutes. What is the average speed?",
        options: [
          "300 m/s",
          "1200 m/s",
          "5 m/s",
          "50 m/s"
        ],
        answer: 2,
        why: "2 minutes = 120 s, and 600 ÷ 120 = 5 m/s."
      },
      {
        q: "A car moves around a bend at a constant speed. Which statement is true?",
        options: [
          "Its velocity is constant",
          "No resultant force acts on it",
          "It has no acceleration",
          "Its velocity changes because its direction changes"
        ],
        answer: 3,
        why: "Velocity includes direction, so changing direction means changing velocity and therefore acceleration."
      },
      {
        q: "A 1000 kg car has a driving force of 2500 N and resistive forces of 500 N. What is its acceleration?",
        options: [
          "2.0 m/s²",
          "2.5 m/s²",
          "3.0 m/s²",
          "0.5 m/s²"
        ],
        answer: 0,
        why: "Resultant = 2500 − 500 = 2000 N, and 2000 ÷ 1000 = 2.0 m/s²."
      },
      {
        q: "What does the area under a speed–time graph represent?",
        options: [
          "acceleration",
          "distance travelled",
          "average speed",
          "force"
        ],
        answer: 1,
        why: "Area = speed × time, which is distance."
      },
      {
        q: "What is 54 km/h in m/s?",
        options: [
          "194 m/s",
          "5.4 m/s",
          "15 m/s",
          "54 m/s"
        ],
        answer: 2,
        why: "54 ÷ 3.6 = 15 m/s."
      },
      {
        q: "A book rests on a table. The Earth pulls the book down. What is the Newton's third law partner of this force?",
        options: [
          "The table pushing the book up",
          "The book pushing the table down",
          "Friction on the book",
          "The book pulling the Earth up"
        ],
        answer: 3,
        why: "Third-law pairs are the same type of force acting on the two interacting objects: book and Earth."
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
      ],
      [
        "Formula for acceleration",
        "a = (v − u) ÷ t, in m/s²."
      ],
      [
        "Gradient of a distance–time graph",
        "Speed."
      ],
      [
        "Convert km/h to m/s",
        "Divide by 3.6."
      ],
      [
        "Why does a skydiver reach terminal velocity?",
        "Air resistance grows with speed until it equals weight; resultant force becomes zero."
      ]
    ],
    practice: [
      {
        prompt: "A runner accelerates uniformly from rest to 8.0 m/s in 4.0 s and then runs at 8.0 m/s for 6.0 s. (a) Calculate the acceleration. (b) Calculate the total distance run in the 10 s. (c) The runner's mass is 60 kg. Calculate the resultant force during the acceleration.",
        outline: "(a) a = 8.0 ÷ 4.0 = 2.0 m/s² [2]. (b) ½ × 4.0 × 8.0 = 16 m; 6.0 × 8.0 = 48 m; total 64 m [3]. (c) F = 60 × 2.0 = 120 N [2]."
      },
      {
        prompt: "A skydiver of mass 80 kg jumps from a plane above Mauritius (g = 10 N/kg). (a) Calculate her weight. (b) Describe and explain how her velocity changes from the moment she jumps until she reaches terminal velocity, referring to the forces on her. (c) At one moment, air resistance is 500 N. Calculate her acceleration. (d) Explain why opening the parachute makes her slow down, and why she then reaches a new, lower steady speed.",
        outline: "(a) W = 80 × 10 = 800 N [1]. (b) At first only weight acts, so she accelerates at 10 m/s² [1]; as speed increases, air resistance increases [1]; resultant force and acceleration decrease [1]; when air resistance = weight, resultant = 0 and velocity is constant (terminal velocity) [1]. (c) Resultant = 800 − 500 = 300 N; a = 300 ÷ 80 = 3.75 m/s² (3.8 m/s²) [2]. (d) Parachute greatly increases air resistance, now larger than weight, so the resultant force is upwards and she decelerates [1]; as speed falls, air resistance falls until it equals weight again, giving a lower terminal velocity [1]."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1 – weight on the Earth and the Moon.** A rover has a mass of 150 kg. Take g = 10 N/kg on Earth and 1.6 N/kg on the Moon.\n1. Weight on Earth = m × g = 150 × 10 = **1500 N**.\n2. Weight on the Moon = 150 × 1.6 = **240 N**.\n3. Mass on the Moon is still **150 kg**: the amount of matter has not changed.\n\n**Example 2 – density of a regular block.** A rectangular block of wood measures 10 cm × 5.0 cm × 4.0 cm and has a mass of 140 g.\n1. Volume = 10 × 5.0 × 4.0 = 200 cm³.\n2. Density = mass ÷ volume = 140 ÷ 200 = **0.70 g/cm³**.\n3. 0.70 < 1.0 g/cm³, so the block **floats** in water.\n\n**Example 3 – finding a mass from a density.** The water in a rectangular tank is 2.0 m long, 1.0 m wide and 0.50 m deep. The density of water is 1000 kg/m³.\n1. Volume = 2.0 × 1.0 × 0.50 = 1.0 m³.\n2. Mass = density × volume = 1000 × 1.0 = **1000 kg**.\n3. Weight = 1000 × 10 = **10 000 N**, which is why roof tanks need strong supports.\n\n**Example 4 – converting units.** Aluminium has a density of 2.7 g/cm³. In kg/m³: multiply by 1000, giving **2700 kg/m³** (1 g/cm³ = 1000 kg/m³)."
      },
      {
        title: "Common mistakes",
        body: "- **Saying weight in kilograms.** Weight is a force, measured in **newtons (N)**. \"I weigh 50 kg\" is everyday speech; in physics, your mass is 50 kg and your weight is about 500 N.\n- **Thinking mass changes on the Moon.** Only weight changes, because g is different.\n- **Dividing the wrong way round.** Density = mass ÷ volume. Check: a heavy, small object must have a large density.\n- **Mixing units.** Do not divide grams by m³. Keep g with cm³, or kg with m³.\n- **Using the cylinder reading as the volume of the object.** The object's volume is the **rise** in the water level (final − initial reading).\n- **Forgetting air bubbles.** Bubbles clinging to a stone add to the measured volume; tap the stone gently to remove them."
      },
      {
        title: "Exam tips",
        body: "- Learn the definitions word for word: **mass** is the quantity of matter in an object and a measure of its resistance to change in motion (inertia); **weight** is the gravitational force on an object; **gravitational field strength** is the force per unit mass, g = W ÷ m.\n- When asked to describe how to measure density, give: the instrument for mass (balance), how you find volume (ruler or displacement), the formula and one precaution.\n- To decide if something floats, compare its density with the liquid's density. Oil (about 0.9 g/cm³) floats on water; a liquid denser than an object will support it.\n- A beam balance compares **weights** (and therefore masses) of two objects in the same gravitational field."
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
      },
      {
        name: "Unit conversion for density",
        note: "1 g/cm³ = 1000 kg/m³; water is 1.0 g/cm³ = 1000 kg/m³."
      },
      {
        name: "Inertia",
        note: "Mass measures an object's resistance to a change in its motion: the bigger the mass, the harder it is to accelerate."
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
      },
      {
        q: "What is the density of a liquid if 50 cm³ of it has a mass of 40 g?",
        options: [
          "0.8 g/cm³",
          "1.25 g/cm³",
          "2000 g/cm³",
          "90 g/cm³"
        ],
        answer: 0,
        why: "Density = 40 ÷ 50 = 0.8 g/cm³."
      },
      {
        q: "In which unit is weight measured?",
        options: [
          "kilogram",
          "newton",
          "kg/m³",
          "N/kg"
        ],
        answer: 1,
        why: "Weight is a force, so it is measured in newtons."
      },
      {
        q: "A stone of mass 2.0 kg has a weight of 3.2 N on the Moon. What is g on the Moon?",
        options: [
          "6.4 N/kg",
          "0.63 N/kg",
          "1.6 N/kg",
          "10 N/kg"
        ],
        answer: 2,
        why: "g = W ÷ m = 3.2 ÷ 2.0 = 1.6 N/kg."
      },
      {
        q: "Copper has a density of 8.9 g/cm³. What is this in kg/m³?",
        options: [
          "0.0089 kg/m³",
          "89 kg/m³",
          "890 kg/m³",
          "8900 kg/m³"
        ],
        answer: 3,
        why: "Multiply g/cm³ by 1000 to get kg/m³."
      },
      {
        q: "Why do you remove air bubbles from a stone in a displacement measurement?",
        options: [
          "They make the measured volume too large",
          "They make the mass too large",
          "They change the density of the water",
          "They cause a zero error on the balance"
        ],
        answer: 0,
        why: "Bubbles displace water too, so the rise in level is more than the stone's volume."
      },
      {
        q: "Which property of an object stays the same everywhere in the universe?",
        options: [
          "its weight",
          "its mass",
          "the gravitational force on it",
          "the reading on a newton meter"
        ],
        answer: 1,
        why: "Mass is the quantity of matter; it does not depend on gravity."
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
      ],
      [
        "g on the Moon (approximately)",
        "1.6 N/kg."
      ],
      [
        "1 g/cm³ in kg/m³",
        "1000 kg/m³."
      ],
      [
        "Will an object of density 1.3 g/cm³ float in water?",
        "No: it is denser than water (1.0 g/cm³), so it sinks."
      ]
    ],
    practice: [
      {
        prompt: "A metal cube has sides of 2.0 cm and a mass of 72 g. (a) Calculate its volume. (b) Calculate its density. (c) Will it float in water? Explain.",
        outline: "(a) 2.0 × 2.0 × 2.0 = 8.0 cm³ [1]. (b) 72 ÷ 8.0 = 9.0 g/cm³ [2: method, answer with unit]. (c) No, it sinks [1] because its density is greater than that of water, 1.0 g/cm³ [1]."
      },
      {
        prompt: "Priya has a bottle of coconut oil and wants to find its density. (a) Describe an experiment using a balance and a measuring cylinder, saying what she measures and how she calculates the density. (b) Her results: empty cylinder 120 g; cylinder with 50.0 cm³ of oil 166 g. Calculate the density of the oil in g/cm³ and in kg/m³. (c) Explain whether the oil floats on water. (d) A 0.50 kg bottle of the oil is taken to the Moon (g = 1.6 N/kg). State its mass there and calculate its weight there.",
        outline: "(a) Weigh the empty cylinder [1]; pour in oil and read the volume at eye level, bottom of meniscus [1]; weigh again; mass of oil = difference [1]; density = mass ÷ volume [1]. (b) Mass = 166 − 120 = 46 g; density = 46 ÷ 50.0 = 0.92 g/cm³ [2]; = 920 kg/m³ [1]. (c) Yes: 0.92 < 1.0 g/cm³, so the oil is less dense than water and floats [1]. (d) Mass 0.50 kg [1]; weight = 0.50 × 1.6 = 0.80 N [1]."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1 – opening a door.** Zoé pushes a door handle with a force of 15 N at right angles to the door, 0.80 m from the hinge.\n- Moment = force × perpendicular distance = 15 × 0.80 = **12 N m**.\n- Pushing near the hinge (0.20 m) with the same force gives only 3.0 N m, which is why handles are far from hinges.\n\n**Example 2 – balancing a seesaw.** On a seesaw pivoted at its centre, Ravi (500 N) sits 1.2 m to the left. Where must Leena (400 N) sit to balance?\n1. Clockwise moments = anticlockwise moments.\n2. 400 × d = 500 × 1.2 = 600.\n3. d = 600 ÷ 400 = **1.5 m** to the right of the pivot.\n\n**Example 3 – a uniform beam with its own weight.** A uniform metre rule weighing 1.0 N is pivoted at the 30 cm mark. What weight hung at the 0 cm mark balances it?\n1. The weight of a uniform rule acts at its centre, the 50 cm mark, which is 20 cm = 0.20 m to the right of the pivot.\n2. Clockwise moment = 1.0 × 0.20 = 0.20 N m.\n3. Unknown weight W at 0.30 m to the left: W × 0.30 = 0.20, so W = **0.67 N**.\n\n**Example 4 – force at a pivot.** A 4.0 m plank weighing 200 N rests on two supports, one at each end. A 600 N man stands 1.0 m from the left end. Find the force at each support.\n1. Take moments about the left support: R × 4.0 = 600 × 1.0 + 200 × 2.0 = 1000, so the right support pushes up with R = **250 N**.\n2. Total upward force = total downward force: left support = 800 − 250 = **550 N**."
      },
      {
        title: "Common mistakes",
        body: "- **Using the distance along a slanting line.** The moment uses the **perpendicular** distance from the pivot to the line of action of the force.\n- **Mixing cm and m.** Either is fine in a balance equation, but use the same unit on both sides, and give moments in N m when you use metres.\n- **Forgetting the weight of the beam.** If the beam is not pivoted at its centre, its weight (acting at its centre of gravity) has a moment.\n- **Measuring distances from the end of the rule instead of the pivot.** Subtract to get the distance from the pivot (e.g. pivot at 50 cm, load at 20 cm → 30 cm).\n- **Stating only one condition for equilibrium.** You need both: **no resultant force** and **no resultant moment**.\n- **Confusing stability with weight.** A heavy object can still be unstable if its centre of gravity is high and its base narrow."
      },
      {
        title: "Exam tips",
        body: "- Write \"sum of clockwise moments = sum of anticlockwise moments **about the pivot**\" before substituting numbers; it earns a method mark.\n- To find an unknown force at a support, take moments about the **other** support so that one unknown disappears.\n- **Finding the centre of gravity of a flat card (lamina)**: hang it from a pin so it swings freely, hang a plumb line from the same pin and draw the vertical line; repeat from a second hole. The centre of gravity is where the lines cross.\n- Stability explanations need three steps: the centre of gravity is low / the base is wide → the line of action of the weight stays inside the base when tilted → the weight produces a moment that returns the object."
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
      },
      {
        name: "Finding a centre of gravity",
        note: "Suspend a lamina from two points with a plumb line; the centre of gravity is where the two vertical lines cross."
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
      },
      {
        q: "A spanner 0.25 m long is turned by a force of 40 N at right angles to its end. What is the moment?",
        options: [
          "160 N m",
          "0.006 N m",
          "10 N m",
          "40 N m"
        ],
        answer: 2,
        why: "Moment = 40 × 0.25 = 10 N m."
      },
      {
        q: "What is the unit of moment?",
        options: [
          "N/m",
          "N",
          "J/s",
          "N m"
        ],
        answer: 3,
        why: "Moment = force (N) × distance (m), so its unit is N m."
      },
      {
        q: "A 600 N man sits 1.0 m from the pivot of a seesaw. How far from the pivot on the other side must a 300 N child sit to balance him?",
        options: [
          "2.0 m",
          "0.5 m",
          "1.0 m",
          "3.0 m"
        ],
        answer: 0,
        why: "300 × d = 600 × 1.0, so d = 2.0 m."
      },
      {
        q: "Where does the weight of a uniform metre rule act?",
        options: [
          "At the 0 cm mark",
          "At the 50 cm mark",
          "At the pivot, wherever it is",
          "Spread evenly with no single point"
        ],
        answer: 1,
        why: "For a uniform object the centre of gravity is at its geometric centre."
      },
      {
        q: "When does a tilted bottle topple over?",
        options: [
          "When its mass increases",
          "When its base becomes wider",
          "When the line of action of its weight falls outside its base",
          "When its centre of gravity is lowered"
        ],
        answer: 2,
        why: "The weight then has a moment that turns the bottle further over."
      },
      {
        q: "Why are sugar-cane lorries loaded so that heavy cane is spread low and evenly?",
        options: [
          "To increase the lorry's mass",
          "To reduce air resistance",
          "To make the brakes work better",
          "To keep the centre of gravity low and over the middle of the base"
        ],
        answer: 3,
        why: "A low, central centre of gravity makes the lorry more stable on bends and slopes."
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
      ],
      [
        "Perpendicular distance",
        "The shortest distance from the pivot to the line of action of the force."
      ],
      [
        "Two conditions for equilibrium",
        "No resultant force and no resultant moment."
      ]
    ],
    practice: [
      {
        prompt: "A uniform metre rule is balanced at its 50 cm mark. A 4.0 N weight hangs at the 10 cm mark. (a) Calculate the moment of this weight about the pivot. (b) Where must a 5.0 N weight hang to balance the rule? (c) State the upward force at the pivot (ignore the rule's weight).",
        outline: "(a) Distance = 40 cm = 0.40 m; moment = 4.0 × 0.40 = 1.6 N m [2]. (b) 5.0 × d = 1.6, d = 0.32 m, so at the 82 cm mark [2]. (c) 4.0 + 5.0 = 9.0 N [1]."
      },
      {
        prompt: "A uniform plank of length 3.0 m and weight 120 N rests on two supports, A at the left end and B at the right end. A 480 N bag of fertiliser is placed 1.0 m from A. (a) Draw a diagram showing all the forces on the plank. (b) By taking moments about A, calculate the force from support B. (c) Calculate the force from support A. (d) The supports are moved closer together under the plank. Explain, using moments, why the plank might tip if the bag is then placed near one end.",
        outline: "(a) Weight 120 N at the centre (1.5 m from A); 480 N at 1.0 m from A; upward forces at A and B [2]. (b) Clockwise about A: 480 × 1.0 + 120 × 1.5 = 480 + 180 = 660 N m [1]; F_B × 3.0 = 660, F_B = 220 N [1]. (c) F_A = 600 − 220 = 380 N [1]. (d) If the bag is outside a support, the moment of the bag about that support can exceed the opposite moment of the plank's weight [1]; then the other support's force would need to be negative, which is impossible, so the plank turns about the support and tips [1]."
      }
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
      },
      {
        title: "Energy changes in moving and falling objects",
        body: "When an object falls with no air resistance, the **gravitational potential energy (GPE) lost** equals the **kinetic energy (KE) gained**:\n\n**m g h = ½ m v²**, so **v = √(2 g h)**.\n\nThe mass cancels: a coconut and a pebble dropped from the same height (ignoring air resistance) land at the same speed.\n\n**A swinging pendulum**: at the highest points the bob is momentarily at rest (all GPE); at the lowest point it moves fastest (most KE). Each swing is a little smaller, because some energy is transferred to the surroundings as thermal energy by air resistance.\n\n**A car braking**: the brakes do work against the car's motion; the car's kinetic energy is transferred to thermal energy in the brakes and surroundings.\n\n**Work done = energy transferred.** When you lift a 2 kg bag through 1.5 m, you do work m g h = 2 × 10 × 1.5 = 30 J, and the bag gains 30 J of GPE.\n\n**Sankey diagrams** show energy transfers: the width of each arrow is proportional to the energy. The input arrow splits into a useful output arrow and a wasted arrow (usually thermal energy to the surroundings). The widths of the outputs add up to the width of the input."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – speed after falling.** A ripe mango of mass 0.40 kg falls 5.0 m from a tree. Ignore air resistance (g = 10 N/kg).\n1. GPE lost = m g h = 0.40 × 10 × 5.0 = 20 J.\n2. KE gained = 20 J, so ½ × 0.40 × v² = 20, giving v² = 100.\n3. v = **10 m/s**.\n\n**Example 2 – work and power.** Kavi, mass 60 kg, runs up stairs 6.0 m high in 8.0 s.\n1. Work done against gravity = m g h = 60 × 10 × 6.0 = 3600 J.\n2. Power = work ÷ time = 3600 ÷ 8.0 = **450 W**.\n\n**Example 3 – efficiency.** A water pump uses 2000 J of electrical energy to lift 30 kg of water through 5.0 m.\n1. Useful energy output = 30 × 10 × 5.0 = 1500 J.\n2. Efficiency = 1500 ÷ 2000 × 100% = **75%**.\n3. The other 500 J is wasted, mostly as thermal energy in the motor and as sound.\n\n**Example 4 – kinetic energy doubles?** A car's speed doubles from 10 m/s to 20 m/s. Its KE is ½ m v², so it becomes 2² = **4 times** larger. This is why stopping distances grow so quickly with speed."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to square the speed** in ½ m v², or squaring the whole of ½ m v.\n- **Using grams instead of kilograms** in energy formulas. 500 g = 0.5 kg.\n- **Confusing energy and power.** Energy is in joules (J); power is the **rate** of transfer, in watts (W = J/s).\n- **Efficiency over 100%.** If you get more than 100%, you have divided the wrong way round: efficiency = useful output ÷ total input.\n- **Saying energy is \"used up\" or \"lost\".** Energy is conserved; it is **transferred** to less useful stores, usually thermal energy in the surroundings.\n- **Calling a resource renewable just because it is clean.** Renewable means it is **replaced naturally** as fast as we use it (solar, wind, hydroelectric, biomass such as bagasse); nuclear fuel is not renewable even though it emits little CO₂.\n\n**Exam tips**\n- Write the formula, substitute with units, then give the answer with its unit: three steps, often three marks.\n- For energy-resource questions, compare using: **renewable or not**, **reliability** (is it available all the time?), **cost**, and **environmental effects**. For Mauritius: solar and wind depend on the weather; bagasse is only available during the cane harvest season; imported coal and oil are reliable but not renewable and release CO₂.\n- In \"describe the energy transfers\" questions, name the stores: chemical → kinetic → gravitational potential → thermal, and say where wasted energy goes."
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
      },
      {
        name: "Falling objects",
        note: "With no air resistance, GPE lost = KE gained: m g h = ½ m v², so v = √(2 g h)."
      },
      {
        name: "Renewable resource",
        note: "Replaced naturally as fast as it is used: solar, wind, hydroelectric, tidal, waves, geothermal, biomass."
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
      },
      {
        q: "A 2.0 kg ball is lifted 3.0 m (g = 10 N/kg). How much GPE does it gain?",
        options: [
          "60 J",
          "6.0 J",
          "15 J",
          "30 J"
        ],
        answer: 0,
        why: "GPE = m g h = 2.0 × 10 × 3.0 = 60 J."
      },
      {
        q: "What is one watt equal to?",
        options: [
          "one newton per metre",
          "one joule per second",
          "one joule per metre",
          "one newton per second"
        ],
        answer: 1,
        why: "Power is energy transferred per unit time: 1 W = 1 J/s."
      },
      {
        q: "A stone falls freely from 20 m (g = 10 m/s², no air resistance). What is its speed just before landing?",
        options: [
          "200 m/s",
          "40 m/s",
          "20 m/s",
          "10 m/s"
        ],
        answer: 2,
        why: "v = √(2 × 10 × 20) = √400 = 20 m/s."
      },
      {
        q: "If the speed of a car is tripled, its kinetic energy becomes:",
        options: [
          "3 times as large",
          "6 times as large",
          "the same",
          "9 times as large"
        ],
        answer: 3,
        why: "KE depends on v², and 3² = 9."
      },
      {
        q: "Which energy resource is renewable?",
        options: [
          "bagasse",
          "coal",
          "diesel",
          "natural gas"
        ],
        answer: 0,
        why: "Bagasse comes from sugar cane, which regrows each season."
      },
      {
        q: "In a Sankey diagram for a filament lamp, which arrow is widest?",
        options: [
          "light output",
          "thermal energy output",
          "sound output",
          "chemical energy output"
        ],
        answer: 1,
        why: "A filament lamp wastes most of its input as thermal energy, so that arrow is widest."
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
      ],
      [
        "Speed of an object falling from height h",
        "v = √(2 g h), ignoring air resistance."
      ],
      [
        "What does the width of a Sankey arrow show?",
        "The amount of energy transferred."
      ],
      [
        "Formula for work done",
        "W = F × d (force × distance moved in the direction of the force)."
      ]
    ],
    practice: [
      {
        prompt: "A crane lifts a 200 kg load through 15 m in 20 s (g = 10 N/kg). (a) Calculate the work done on the load. (b) Calculate the useful power. (c) Name the energy store that increases.",
        outline: "(a) W = m g h = 200 × 10 × 15 = 30 000 J [2]. (b) P = 30 000 ÷ 20 = 1500 W [2]. (c) Gravitational potential energy store of the load [1]."
      },
      {
        prompt: "A 50 kg child starts from rest at the top of a water slide 3.2 m high at a water park (g = 10 N/kg). (a) Calculate the GPE lost by the child on reaching the bottom. (b) Assuming no energy is wasted, calculate her speed at the bottom. (c) Her actual speed at the bottom is 6.0 m/s. Calculate the energy wasted and the efficiency of the energy transfer to kinetic energy. (d) Explain where the wasted energy goes and how the slide could be made more efficient.",
        outline: "(a) 50 × 10 × 3.2 = 1600 J [1]. (b) ½ × 50 × v² = 1600, v² = 64, v = 8.0 m/s [2]. (c) Actual KE = ½ × 50 × 6.0² = 900 J [1]; wasted = 1600 − 900 = 700 J [1]; efficiency = 900 ÷ 1600 = 56% (0.5625) [1]. (d) Work done against friction and water/air resistance, heating the child, slide and water and producing sound [1]; reduce friction by keeping a steady flow of water or a smoother surface [1]."
      }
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
      },
      {
        title: "Measuring pressure: manometers and barometers",
        body: "**The mercury barometer** measures atmospheric pressure. A long glass tube filled with mercury is turned upside down in a dish of mercury. The mercury falls until the column is about **760 mm** high at sea level. The space above it is a vacuum. The pressure of the atmosphere on the dish holds up the column, so\n\natmospheric pressure = ρ g h = 13 600 × 10 × 0.76 ≈ **1.0 × 10⁵ Pa** (100 kPa).\n\nThe height of the column does not depend on the width or slope of the tube; only the **vertical** height matters. When a cyclone approaches Mauritius, the atmospheric pressure falls, so the barometer reading falls; forecasters watch these readings closely.\n\n**The manometer** is a U-tube containing a liquid (often water). One side is connected to a gas supply, the other is open to the air.\n- If the levels are equal, the gas pressure equals atmospheric pressure.\n- If the liquid is pushed down on the gas side, the gas pressure is **greater** than atmospheric pressure.\n- **Excess pressure** = ρ g h, where h is the **difference in levels**.\n\n**Pressure difference in a liquid**: Δp = ρ g Δh. Divers notice that every 10 m of sea water adds roughly one atmosphere (about 100 kPa) of pressure.\n\n**Hydraulic systems** (going further): liquids are almost incompressible, so pressure applied at one piston is transmitted through the liquid. A small force on a small piston gives a large force on a large piston: F₁ ÷ A₁ = F₂ ÷ A₂. Car brakes and lifting jacks use this."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – standing on sand.** Leena weighs 480 N. Each shoe has an area of 0.020 m² in contact with the beach sand.\n1. Standing on two feet: area = 0.040 m², p = 480 ÷ 0.040 = **12 000 Pa**.\n2. Standing on one foot: p = 480 ÷ 0.020 = **24 000 Pa**: she sinks deeper.\n\n**Example 2 – pressure under the lagoon.** A diver is 4.0 m below the surface of sea water (density 1030 kg/m³, g = 10 N/kg). Atmospheric pressure is 100 000 Pa.\n1. Pressure due to the water = ρ g h = 1030 × 10 × 4.0 = 41 200 Pa.\n2. Total pressure = 100 000 + 41 200 = **141 200 Pa** (about 141 kPa).\n\n**Example 3 – manometer.** A water manometer connected to a gas tap shows a difference in levels of 15 cm. Find the excess pressure of the gas.\n- Δp = ρ g h = 1000 × 10 × 0.15 = **1500 Pa** above atmospheric pressure.\n\n**Example 4 – Boyle's law.** A syringe holds 60 cm³ of air at 100 kPa. The nozzle is sealed and the plunger pushed in until the volume is 20 cm³ (temperature constant).\n1. p₁V₁ = p₂V₂, so 100 × 60 = p₂ × 20.\n2. p₂ = 6000 ÷ 20 = **300 kPa**."
      },
      {
        title: "Common mistakes",
        body: "- **Using cm² with N to get Pa.** 1 Pa = 1 N/m². Convert cm² to m² by dividing by 10 000 (1 m² = 10 000 cm²).\n- **Using the depth in cm** in ρ g h. Use metres.\n- **Thinking liquid pressure depends on the shape or width of the container.** It depends only on depth, density and g.\n- **Forgetting atmospheric pressure** when a question asks for the **total** pressure at a depth.\n- **Using Boyle's law when the temperature changes.** p V = constant applies only at constant temperature and for a fixed mass of gas.\n- **Explaining gas pressure without particles.** Say: particles **collide** with the walls, each collision exerts a force, pressure = total force ÷ area.\n\n**Exam tips**\n- Always state the formula p = F ÷ A or p = ρ g h before substituting.\n- For gas-pressure explanations, use the chain: smaller volume (or higher temperature) → **more frequent** collisions with the walls (and, if hotter, harder collisions) → greater force per unit area → greater pressure.\n- Applications to know: wide tyres on tractors (spread force, low pressure), pins and knives (small area, high pressure), dams thicker at the bottom (pressure increases with depth), drinking straws and suction pads (atmospheric pressure pushes)."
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
      },
      {
        name: "Mercury barometer",
        note: "Atmospheric pressure supports a column of mercury about 760 mm high at sea level (about 1.0 × 10⁵ Pa)."
      },
      {
        name: "Manometer",
        note: "U-tube of liquid; difference in levels h gives the excess pressure ρ g h above atmospheric pressure."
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
      },
      {
        q: "A box of weight 200 N rests on a face of area 0.50 m². What pressure does it exert?",
        options: [
          "100 Pa",
          "0.0025 Pa",
          "400 Pa",
          "200.5 Pa"
        ],
        answer: 2,
        why: "p = F ÷ A = 200 ÷ 0.50 = 400 Pa."
      },
      {
        q: "What is 1 pascal equal to?",
        options: [
          "1 N m",
          "1 J/s",
          "1 N/cm²",
          "1 N/m²"
        ],
        answer: 3,
        why: "Pressure is force per unit area, so 1 Pa = 1 N/m²."
      },
      {
        q: "Three containers of different shapes hold water to the same depth. Where is the pressure at the bottom greatest?",
        options: [
          "It is the same in all three",
          "In the widest container",
          "In the narrowest container",
          "In the one holding the most water"
        ],
        answer: 0,
        why: "Liquid pressure depends only on depth, density and g, not on shape."
      },
      {
        q: "A water manometer shows a difference in levels of 20 cm. What is the excess pressure of the gas? (ρ = 1000 kg/m³, g = 10 N/kg)",
        options: [
          "20 000 Pa",
          "2000 Pa",
          "200 Pa",
          "20 Pa"
        ],
        answer: 1,
        why: "ρ g h = 1000 × 10 × 0.20 = 2000 Pa."
      },
      {
        q: "Why does the pressure of a gas increase when it is heated in a sealed rigid container?",
        options: [
          "The particles get bigger",
          "The number of particles increases",
          "The particles move faster and hit the walls harder and more often",
          "The particles stick to the walls"
        ],
        answer: 2,
        why: "Faster particles collide more often and with more force, so the force per unit area rises."
      },
      {
        q: "What happens to the reading of a barometer as a cyclone approaches?",
        options: [
          "It rises sharply",
          "It stays the same",
          "It doubles",
          "It falls"
        ],
        answer: 3,
        why: "Cyclones are areas of low atmospheric pressure."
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
      ],
      [
        "Height of a mercury barometer at sea level",
        "About 760 mm."
      ],
      [
        "Convert cm² to m²",
        "Divide by 10 000."
      ],
      [
        "What does a manometer's level difference give?",
        "The excess pressure above atmospheric: Δp = ρ g h."
      ]
    ],
    practice: [
      {
        prompt: "An elephant of weight 40 000 N stands on four feet, each of area 0.10 m². A woman of weight 600 N stands on two shoe heels, each of area 0.0001 m². (a) Calculate the pressure under the elephant's feet. (b) Calculate the pressure under the heels. (c) Which is more likely to damage a wooden floor? Explain.",
        outline: "(a) Area 0.40 m²; p = 40 000 ÷ 0.40 = 100 000 Pa [2]. (b) Area 0.0002 m²; p = 600 ÷ 0.0002 = 3 000 000 Pa [2]. (c) The heels [1], because the force is on a much smaller area so the pressure is greater (30 times greater) [1]."
      },
      {
        prompt: "A scuba diver in the sea off Flic en Flac breathes out a bubble of air of volume 4.0 cm³ at a depth of 20 m. The density of sea water is 1000 kg/m³, g = 10 N/kg and atmospheric pressure is 100 kPa. (a) Calculate the total pressure on the bubble at 20 m. (b) Assuming the temperature stays constant, calculate the volume of the bubble when it reaches the surface. (c) Explain, in terms of air particles, why the bubble grows as it rises. (d) State one assumption you made in (b).",
        outline: "(a) Water pressure = 1000 × 10 × 20 = 200 000 Pa = 200 kPa [1]; total = 300 kPa [1]. (b) p₁V₁ = p₂V₂: 300 × 4.0 = 100 × V₂; V₂ = 12 cm³ [2]. (c) As the bubble rises, the pressure of the water outside decreases [1]; the particles inside push the bubble wall out until the collisions per unit area (inside pressure) match the lower outside pressure, so volume increases [1]. (d) Constant temperature / fixed mass of air (no air dissolves) [1]."
      }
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
      },
      {
        title: "Measuring specific heat capacity and heating curves",
        body: "**Experiment: specific heat capacity of a metal block**\n1. Measure the mass **m** of an aluminium block with a balance.\n2. Put an electric heater in one hole and a thermometer in the other (a drop of oil improves thermal contact). Wrap the block in insulation.\n3. Record the starting temperature, switch on the heater and a stopwatch.\n4. Use a joulemeter, or a voltmeter and ammeter: energy supplied **E = V × I × t**.\n5. After a few minutes, switch off and record the **highest** temperature reached; find **ΔT**.\n6. Calculate **c = E ÷ (m × ΔT)**.\n\nThe value found is usually **too high**, because some energy is lost to the surroundings and so does not raise the block's temperature. Insulation reduces this error.\n\n**Heating curve** (temperature against time for ice heated steadily from −10 °C):\n\n| Part of graph | What happens | Energy goes into |\n|---|---|---|\n| sloping up | solid ice warms | increasing kinetic energy of particles |\n| flat at 0 °C | ice melts | breaking bonds (latent heat of fusion) |\n| sloping up | water warms | increasing kinetic energy |\n| flat at 100 °C | water boils | separating particles (latent heat of vaporisation) |\n\nThe boiling plateau is much **longer** than the melting plateau because the specific latent heat of vaporisation (about 2.26 × 10⁶ J/kg) is much larger than that of fusion (about 3.4 × 10⁵ J/kg): to boil, the particles must be separated completely.\n\n**Thermal expansion in daily life**: gaps in railway lines and bridges, power lines that sag on hot days, and liquid-in-glass thermometers all depend on expansion. Gases expand most, liquids less, solids least, because the forces between particles are weakest in gases."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – heating water.** How much energy heats 2.0 kg of water from 25 °C to 100 °C? (c = 4200 J/(kg °C))\n1. ΔT = 100 − 25 = 75 °C.\n2. E = m c ΔT = 2.0 × 4200 × 75 = **630 000 J** (630 kJ).\n\n**Example 2 – finding c from an experiment.** A 1.0 kg aluminium block is heated by a 50 W heater for 300 s and its temperature rises by 15 °C.\n1. Energy supplied = P × t = 50 × 300 = 15 000 J.\n2. c = E ÷ (m ΔT) = 15 000 ÷ (1.0 × 15) = **1000 J/(kg °C)**. (The accepted value is about 900 J/(kg °C); the experimental value is higher because of energy losses.)\n\n**Example 3 – boiling away water.** A 2000 W kettle boils water at 100 °C. How much water turns to steam in 2.0 minutes? (L_v = 2.26 × 10⁶ J/kg)\n1. E = P × t = 2000 × 120 = 240 000 J.\n2. m = E ÷ L = 240 000 ÷ 2 260 000 = **0.11 kg**.\n\n**Example 4 – temperature scales.** Convert 100 °C and −73 °C to kelvin.\n- T(K) = θ(°C) + 273, so 100 °C = **373 K** and −73 °C = **200 K**."
      },
      {
        title: "Common mistakes",
        body: "- **Using the final temperature instead of the change.** In E = m c ΔT, ΔT is the **rise or fall** in temperature.\n- **Using E = m c ΔT during a change of state.** While melting or boiling, the temperature does not change; use **E = m L**.\n- **Saying particles \"expand\".** In thermal expansion the particles move faster and further **apart**; the particles themselves do not get bigger.\n- **Confusing heat and temperature.** Temperature measures the average kinetic energy of the particles; thermal energy is the total energy, so a bath of warm water holds more thermal energy than a cup of boiling water.\n- **Mixing up evaporation and boiling.** Evaporation happens at any temperature, only at the surface; boiling happens at one temperature, throughout the liquid, with bubbles.\n- **Forgetting that the experimental c is usually too high**, and why: energy lost to the surroundings is counted as if it heated the block.\n\n**Exam tip**: in kinetic-theory answers always mention **particles**, their **motion** (speed, kinetic energy) and their **separation** or the **forces** between them."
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
      },
      {
        name: "Absolute zero",
        note: "−273 °C (0 K): the lowest possible temperature, at which particles have the least possible kinetic energy. T(K) = θ(°C) + 273."
      },
      {
        name: "Thermal expansion",
        note: "On heating, particles move faster and further apart; gases expand most, then liquids, then solids."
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
      },
      {
        q: "What is 50 °C in kelvin?",
        options: [
          "323 K",
          "223 K",
          "50 K",
          "273 K"
        ],
        answer: 0,
        why: "T = 50 + 273 = 323 K."
      },
      {
        q: "A heater supplies 9000 J to 0.50 kg of a liquid and its temperature rises by 9.0 °C. What is the specific heat capacity?",
        options: [
          "1000 J/(kg °C)",
          "2000 J/(kg °C)",
          "4050 J/(kg °C)",
          "500 J/(kg °C)"
        ],
        answer: 1,
        why: "c = 9000 ÷ (0.50 × 9.0) = 2000 J/(kg °C)."
      },
      {
        q: "Why is the boiling plateau of a heating curve longer than the melting plateau?",
        options: [
          "Boiling happens at a lower temperature",
          "Water has a high specific heat capacity",
          "More energy is needed to separate the particles completely",
          "Steam is denser than water"
        ],
        answer: 2,
        why: "The latent heat of vaporisation is much larger than the latent heat of fusion."
      },
      {
        q: "Why do railway lines have small gaps between sections?",
        options: [
          "To let rain drain away",
          "To reduce the mass of the rails",
          "To make the train quieter",
          "To allow the rails to expand on hot days"
        ],
        answer: 3,
        why: "Without gaps, expanding rails would push against each other and buckle."
      },
      {
        q: "Which state of matter expands the most for the same temperature rise?",
        options: [
          "gas",
          "liquid",
          "solid",
          "they all expand equally"
        ],
        answer: 0,
        why: "Forces between gas particles are very weak, so gases expand most."
      },
      {
        q: "How much energy is needed to melt 0.20 kg of ice at 0 °C? (L_f = 336 000 J/kg)",
        options: [
          "1 680 000 J",
          "67 200 J",
          "336 200 J",
          "33 600 J"
        ],
        answer: 1,
        why: "E = m L = 0.20 × 336 000 = 67 200 J."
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
      ],
      [
        "Absolute zero",
        "−273 °C = 0 K."
      ],
      [
        "Why is a measured specific heat capacity often too high?",
        "Energy is lost to the surroundings, so less energy heats the block than was supplied."
      ]
    ],
    practice: [
      {
        prompt: "A 0.50 kg copper pan is heated from 20 °C to 120 °C. The specific heat capacity of copper is 390 J/(kg °C). (a) Calculate the energy needed. (b) Why does a copper pan heat up much faster than the same mass of water?",
        outline: "(a) E = 0.50 × 390 × 100 = 19 500 J [2]. (b) Copper has a much lower specific heat capacity (390 vs 4200 J/(kg °C)), so less energy is needed per °C [1]."
      },
      {
        prompt: "Ravi heats 0.25 kg of ice, starting at −10 °C, with a 100 W heater until it has all melted and the water has reached 20 °C. Specific heat capacity of ice = 2100 J/(kg °C), of water = 4200 J/(kg °C); specific latent heat of fusion of ice = 336 000 J/kg. (a) Calculate the energy needed to warm the ice to 0 °C. (b) Calculate the energy needed to melt the ice. (c) Calculate the energy needed to warm the water to 20 °C. (d) Calculate the minimum time the heater must run. (e) Sketch the temperature–time graph and explain the flat section in terms of particles.",
        outline: "(a) 0.25 × 2100 × 10 = 5250 J [1]. (b) 0.25 × 336 000 = 84 000 J [1]. (c) 0.25 × 4200 × 20 = 21 000 J [1]. (d) Total = 110 250 J; t = 110 250 ÷ 100 = 1102.5 s ≈ 1100 s (about 18 min) [2]. (e) Graph rises, flat at 0 °C, then rises (less steeply than the ice section because water's c is larger) [1]; during melting the energy breaks bonds/forces between particles, so their average kinetic energy and the temperature stay constant [1]."
      }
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
      },
      {
        title: "Experiments on thermal energy transfer",
        body: "**Comparing conductors.** Rods of copper, aluminium, iron and glass of the same length and thickness are fixed into the side of a hot-water trough. A small blob of wax with a drawing pin is stuck at the far end of each rod. The pin drops first from the **best conductor** (copper), then aluminium, then iron; the glass rod takes very much longer. To make it a fair test, keep the rods' length, thickness and starting temperature the same.\n\n**Water is a poor conductor.** Ice is weighted down at the bottom of a test tube of water, and the **top** of the tube is heated. The water at the top boils while the ice at the bottom stays frozen: hot water stays at the top, so there is no convection, and water conducts very poorly.\n\n**Showing convection.** A crystal of potassium manganate(VII) is placed at the bottom of a beaker of water near one edge, and that side is heated gently. A purple stream rises above the flame, moves across the top, sinks on the far side and returns along the bottom: a **convection current**.\n\n**Comparing emitters (Leslie's cube).** A metal cube with four different faces (dull black, shiny black, dull white, shiny silver) is filled with hot water. An infrared detector placed the **same distance** from each face gives the highest reading for **dull black** and the lowest for **shiny silver**.\n\n**Comparing absorbers.** Two metal plates, one dull black and one shiny, are placed at equal distances from a radiant heater, with a drawing pin fixed by wax on the back of each. The pin on the dull black plate falls first: dull black is the better **absorber**.\n\n**Rate of emission** also depends on the **surface temperature** (a hotter object radiates more) and the **surface area** (a larger area radiates more). That is why radiators and the cooling fins on motorbike engines have large surface areas."
      },
      {
        title: "Worked examples",
        body: "These are model answers to typical explain questions.\n\n**Example 1 – Why does a metal bench at Trou aux Biches feel colder than a wooden one in the early morning, though both are at the same temperature?**\n- Metal is a good **conductor**; it conducts thermal energy **away** from your skin quickly.\n- Wood is a poor conductor (insulator), so energy leaves your skin slowly.\n- Your skin cools faster on the metal, so it feels colder.\n\n**Example 2 – Explain how a vacuum flask keeps a drink hot.**\n- The **vacuum** between the double walls stops conduction and convection, which both need particles.\n- The **silvered** surfaces reduce radiation: the inner one is a poor emitter, and the outer one reflects radiation back.\n- The **stopper** is made of an insulating material (plastic or cork) and prevents convection and evaporation from the top.\n- The plastic **supports** that hold the inner bottle are poor conductors.\n\n**Example 3 – Why is the freezing compartment of an old-style refrigerator at the top?**\n- Air next to the freezer is cooled, becomes **denser** and **sinks**.\n- Warmer air from below rises to take its place, is cooled, and sinks: a convection current cools the whole fridge.\n\n**Example 4 – Why do houses in hot countries often have white roofs?**\n- White (light) surfaces are poor **absorbers** of infrared radiation and good **reflectors**.\n- Less energy is absorbed from the Sun, so the house stays cooler inside."
      },
      {
        title: "Common mistakes",
        body: "- **Saying \"heat rises\".** It is **hot fluid** (warmer, less dense air or water) that rises, not \"heat\".\n- **Saying particles get bigger or less dense.** The fluid becomes less dense because its particles move further **apart**; each particle stays the same.\n- **Saying convection happens in solids.** Convection needs a fluid (liquid or gas) whose particles can move from place to place.\n- **Saying radiation needs air.** Infrared radiation is an electromagnetic wave and travels through a **vacuum**; it is the only way energy reaches us from the Sun.\n- **Saying cold flows in.** Thermal energy always flows from **hotter to colder**; a cold drink warms because energy flows into it.\n- **Giving the wrong job to a vacuum.** A vacuum stops conduction and convection, but **not** radiation.\n\n**Exam tips**\n- Use the key words in every answer: conduction → **vibrating particles** and, in metals, **free electrons**; convection → **less dense**, **rises**, **convection current**; radiation → **infrared**, **emit**, **absorb**, **reflect**.\n- In \"explain\" questions with several marks, give one step per mark, in a logical order.\n- When asked to suggest an improvement, give a reason: \"add a lid, to reduce convection and evaporation from the surface\"."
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
      },
      {
        name: "Good absorbers and emitters",
        note: "Dull black surfaces are the best absorbers and emitters of infrared; shiny silver surfaces are the worst and are good reflectors."
      },
      {
        name: "Rate of emission",
        note: "Increases with higher surface temperature and larger surface area."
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
      },
      {
        q: "In which state can convection NOT take place?",
        options: [
          "liquid",
          "gas",
          "solid",
          "both liquids and gases"
        ],
        answer: 2,
        why: "Convection needs particles that can move from place to place, so it cannot happen in solids."
      },
      {
        q: "Which face of a Leslie's cube full of hot water emits the most infrared radiation?",
        options: [
          "shiny silver",
          "dull white",
          "shiny white",
          "dull black"
        ],
        answer: 3,
        why: "Dull black surfaces are the best emitters of infrared radiation."
      },
      {
        q: "Why does warm air rise?",
        options: [
          "It is less dense than the cooler air around it",
          "Its particles become lighter",
          "Heat always moves upwards",
          "Its particles shrink"
        ],
        answer: 0,
        why: "Warm air expands, so its density is lower and the denser cool air sinks below it."
      },
      {
        q: "In a vacuum flask, what does the vacuum mainly reduce?",
        options: [
          "radiation only",
          "conduction and convection",
          "evaporation only",
          "reflection"
        ],
        answer: 1,
        why: "Conduction and convection need particles; a vacuum has almost none."
      },
      {
        q: "Why do motorbike engines have metal fins?",
        options: [
          "To make the engine lighter",
          "To reflect sunlight",
          "To increase the surface area so more energy is transferred away",
          "To stop convection"
        ],
        answer: 2,
        why: "A larger surface area emits and convects more energy, cooling the engine."
      },
      {
        q: "Ice is held at the bottom of a test tube of water and the top is heated until it boils. The ice does not melt. What does this show?",
        options: [
          "Ice is a good insulator",
          "Convection carries energy downwards",
          "Glass is a good conductor",
          "Water is a poor conductor"
        ],
        answer: 3,
        why: "Hot water stays at the top, so energy reaches the ice only by conduction, which is very slow in water."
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
      ],
      [
        "What is Leslie's cube used for?",
        "Comparing how well different surfaces emit infrared radiation."
      ],
      [
        "Why does metal feel colder than wood at the same temperature?",
        "Metal conducts energy away from your hand faster."
      ],
      [
        "Two factors that increase the rate of radiation",
        "Higher surface temperature and larger surface area."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the three methods of thermal energy transfer. (b) Which one can take place through a vacuum? (c) Explain why saucepans often have copper bases and plastic handles.",
        outline: "(a) Conduction, convection, radiation [1]. (b) Radiation [1]. (c) Copper is a good conductor, so energy passes quickly from the hob to the food [1]; plastic is a poor conductor (insulator), so the handle stays cool to hold [1]."
      },
      {
        prompt: "Mila is designing a solar cooker for a sunny day in the north of Mauritius. It is a box with a glass lid and a metal tray inside. (a) Suggest a colour for the inside of the box and explain your choice. (b) Explain why the glass lid helps the box get hot, considering convection. (c) Suggest why the outside of the box is wrapped in a thick layer of dry grass or polystyrene. (d) Describe a fair test she could use to compare a black tray and a shiny tray.",
        outline: "(a) Dull black [1], the best absorber of infrared radiation [1]. (b) The lid traps the heated air, preventing convection currents from carrying hot air away [1]. (c) Grass/polystyrene trap air, a poor conductor, reducing conduction (and convection) losses to the outside [1]. (d) Same volume of water on each tray, same starting temperature, same position and time in the sun [1]; measure temperature rise with a thermometer after the same time; larger rise = better absorber [1]."
      }
    ]
  },
  {
    id: "electricity",
    grade: 10,
    title: "Current, voltage and resistance",
    summary: "Electric charge and current, electromotive force and potential difference, resistance and Ohm's law, I–V graphs, and electrical power and energy.",
    sections: [
      {
        title: "Charge, current and electromotive force",
        body: "**Electric charge (Q)** is measured in **coulombs (C)**. In metal wires, the charge is carried by **free electrons**, which are negatively charged.\n\n**Current** is the rate of flow of charge: **I = Q ÷ t**, so **Q = I × t**. A current of 1 A means 1 coulomb passes a point every second.\n\n**Conventional current** flows from the **positive** terminal of the supply, round the circuit, to the **negative** terminal. Electrons actually flow the other way (− to +); the convention was chosen before electrons were discovered.\n\n**Electromotive force (e.m.f.)**: the energy given by the source (cell, battery, solar panel) to each coulomb of charge driven round the complete circuit. Measured in volts. A 1.5 V cell gives 1.5 J to each coulomb.\n\n**Potential difference (p.d.)**: the energy transferred **from** each coulomb of charge **to** a component as the charge passes through it.\n\nSo **V = W ÷ Q** (W = energy in joules). 1 volt = 1 joule per coulomb.\n\n**Cells in series**: e.m.f.s add when they face the same way. Three 1.5 V cells in series give 4.5 V.\n\n**Circuit symbols to know**: cell, battery, switch, fixed resistor, variable resistor, lamp, ammeter, voltmeter, fuse, diode, LDR, thermistor, heater."
      },
      {
        title: "Ohm's law and circuits",
        body: "- **Current (I)**: the rate of flow of charge, in **amperes (A)**. Measured with an **ammeter** connected **in series**.\n- **Potential difference (V)**: the energy transferred per unit charge between two points, in **volts (V)**. Measured with a **voltmeter** connected **in parallel** across the component.\n- **Resistance (R)**: how much a component opposes the current, in **ohms (Ω)**. R = V ÷ I.\n\n**V = I × R** (and so I = V ÷ R, R = V ÷ I).\n\n**Ohm's law**: for a metal conductor at **constant temperature**, the current is directly proportional to the p.d. across it.\n\n**Measuring resistance (the ammeter–voltmeter method)**: connect the component in series with a cell, a variable resistor and an ammeter; connect a voltmeter across the component. Adjust the variable resistor to get several pairs of readings of V and I, then calculate R = V ÷ I for each (or plot a graph).\n\n**What affects the resistance of a wire?**\n- **Length**: R is proportional to length; double the length, double the resistance.\n- **Cross-sectional area**: R is inversely proportional to area; a thicker wire has less resistance.\n- **Material**: copper has a low resistance; nichrome has a high one (used in heating elements).\n- **Temperature**: a hotter metal wire has a higher resistance.\n\n**Series**: same current everywhere; voltages add up; total R = R₁ + R₂.\n**Parallel**: same voltage across each branch; currents add up; total resistance is **less** than the smallest branch: 1/R = 1/R₁ + 1/R₂. (Series and parallel circuits are studied in detail in the next unit.)"
      },
      {
        title: "Resistance and I–V graphs",
        body: "An **I–V graph** (current against p.d.) shows how a component behaves.\n\n| Component | Shape of I–V graph | Why |\n|---|---|---|\n| **ohmic resistor** (metal wire at constant temperature) | straight line through the origin | R is constant |\n| **filament lamp** | curve that gets **less steep** as V increases | the filament gets hotter, so its resistance **increases** |\n| **semiconductor diode** | almost zero current one way; current rises steeply the other way once V is about 0.6 V | it lets current flow in **one direction only** |\n\nReading the graph: at any point, R = V ÷ I. On an I–V graph (I on the y-axis), a **steeper** line means a **smaller** resistance.\n\n**Diodes** are used to change alternating current into direct current (rectification) and to protect circuits if a battery is put in the wrong way round."
      },
      {
        title: "Power and energy",
        body: "**Power P = V × I** (watts, W). Combined with V = I R, this also gives **P = I² R** and **P = V² ÷ R**.\n\n**Energy E = P × t = V × I × t** (joules, when t is in seconds).\n\nElectricity companies charge per **kilowatt-hour (kWh)**: the energy transferred by a 1 kW appliance in 1 hour (1 kWh = 3 600 000 J).\n\nA 2 kW kettle used for 0.25 h uses 0.5 kWh. At Rs 6 per kWh, that costs **Rs 3**.\n\n**Safety**: the **fuse** melts if the current is too large; the **earth wire** protects against shocks from metal cases; **circuit breakers** switch off automatically. (Safety is studied in detail in the \"Electrical energy, cost and safety\" unit.)"
      },
      {
        title: "Worked examples",
        body: "**Example 1 – charge and current.** A current of 0.50 A flows through a lamp for 2.0 minutes. How much charge passes?\n- t = 120 s; Q = I × t = 0.50 × 120 = **60 C**.\n\n**Example 2 – energy from p.d.** A 12 V car battery drives 300 C of charge through the headlamps. How much energy is transferred?\n- W = Q × V = 300 × 12 = **3600 J**.\n\n**Example 3 – Ohm's law.** A heating element has a resistance of 46 Ω and is connected to the 230 V mains.\n1. I = V ÷ R = 230 ÷ 46 = **5.0 A**.\n2. P = V × I = 230 × 5.0 = **1150 W**.\n\n**Example 4 – resistance of a wire.** A 2.0 m length of nichrome wire has a resistance of 12 Ω.\n1. A 1.0 m length of the same wire: half the length → **6.0 Ω**.\n2. A 2.0 m length of nichrome with **twice** the cross-sectional area → half the resistance → **6.0 Ω**.\n\n**Example 5 – reading an I–V graph.** A filament lamp takes 0.20 A at 2.0 V and 0.30 A at 6.0 V.\n- R at 2.0 V = 2.0 ÷ 0.20 = 10 Ω; R at 6.0 V = 6.0 ÷ 0.30 = 20 Ω. The resistance **increases** as the filament heats up."
      },
      {
        title: "Common mistakes",
        body: "- **Connecting the voltmeter in series.** A voltmeter goes **across** (in parallel with) a component; an ammeter goes **in series**.\n- **Saying current is \"used up\" by a lamp.** The current is the same before and after a lamp in series; it is **energy** that is transferred.\n- **Forgetting minutes → seconds** in Q = I t and E = V I t.\n- **Using kΩ or mA without converting.** 2 kΩ = 2000 Ω; 250 mA = 0.25 A.\n- **Saying a filament lamp obeys Ohm's law.** Its resistance rises with temperature, so its I–V graph is curved.\n- **Mixing up e.m.f. and p.d.** e.m.f. is energy **given to** charge by a source; p.d. is energy **transferred from** charge to a component."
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
      },
      {
        name: "Charge and current",
        note: "Q = I × t; charge in coulombs (C), current in amperes (A), time in seconds (s)."
      },
      {
        name: "Potential difference",
        note: "V = W ÷ Q: energy transferred per coulomb; 1 V = 1 J/C."
      },
      {
        name: "Resistance of a wire",
        note: "Proportional to length, inversely proportional to cross-sectional area; also depends on material and temperature."
      },
      {
        name: "Filament lamp",
        note: "I–V graph curves (less steep) because resistance increases as the filament gets hotter."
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
      },
      {
        q: "A current of 2.0 A flows for 30 s. How much charge passes?",
        options: [
          "60 C",
          "15 C",
          "0.067 C",
          "32 C"
        ],
        answer: 0,
        why: "Q = I × t = 2.0 × 30 = 60 C."
      },
      {
        q: "What is one volt equal to?",
        options: [
          "one coulomb per second",
          "one joule per coulomb",
          "one ampere per ohm",
          "one watt per second"
        ],
        answer: 1,
        why: "p.d. is energy transferred per unit charge."
      },
      {
        q: "Why does the I–V graph of a filament lamp curve?",
        options: [
          "The current is used up",
          "The voltage falls as it heats",
          "Its resistance increases as it gets hotter",
          "It only conducts one way"
        ],
        answer: 2,
        why: "Higher temperature increases the resistance of the metal filament."
      },
      {
        q: "A wire has a resistance of 8 Ω. What is the resistance of a wire of the same material and thickness but twice as long?",
        options: [
          "4 Ω",
          "8 Ω",
          "2 Ω",
          "16 Ω"
        ],
        answer: 3,
        why: "Resistance is proportional to length."
      },
      {
        q: "Which component lets current flow in one direction only?",
        options: [
          "diode",
          "thermistor",
          "fuse",
          "variable resistor"
        ],
        answer: 0,
        why: "A diode has a very high resistance in the reverse direction."
      },
      {
        q: "A 6.0 V battery transfers 180 J of energy. How much charge has flowed?",
        options: [
          "1080 C",
          "30 C",
          "0.033 C",
          "174 C"
        ],
        answer: 1,
        why: "Q = W ÷ V = 180 ÷ 6.0 = 30 C."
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
      ],
      [
        "Formula linking charge, current and time",
        "Q = I × t."
      ],
      [
        "Shape of the I–V graph for an ohmic resistor",
        "A straight line through the origin."
      ],
      [
        "Direction of conventional current",
        "From + to − around the circuit (electrons flow − to +)."
      ],
      [
        "How is a voltmeter connected?",
        "In parallel, across the component."
      ]
    ],
    practice: [
      {
        prompt: "A torch lamp is connected to a 3.0 V battery and a current of 0.25 A flows. (a) Calculate the resistance of the lamp. (b) Calculate the charge that flows in 4.0 minutes. (c) Calculate the energy transferred in this time.",
        outline: "(a) R = 3.0 ÷ 0.25 = 12 Ω [2]. (b) Q = 0.25 × 240 = 60 C [2]. (c) E = Q V = 60 × 3.0 = 180 J (or V I t) [1]."
      },
      {
        prompt: "Leena investigates how the current through a filament lamp changes with the p.d. across it. (a) Draw a circuit diagram she could use, including a variable resistor, an ammeter and a voltmeter. (b) Her results include: 1.0 V, 0.20 A; 4.0 V, 0.40 A; 9.0 V, 0.60 A. Calculate the resistance at each p.d. (c) Describe and explain the shape of the I–V graph. (d) She replaces the lamp with a 15 Ω resistor kept at constant temperature. Calculate the current at 9.0 V and describe the new graph.",
        outline: "(a) Cell/battery, variable resistor, ammeter and lamp in series; voltmeter in parallel across the lamp [2]. (b) 5.0 Ω, 10 Ω, 15 Ω [2]. (c) A curve through the origin that becomes less steep [1]; as the current increases the filament gets hotter, so its resistance increases [1]. (d) I = 9.0 ÷ 15 = 0.60 A [1]; a straight line through the origin (constant resistance, obeys Ohm's law) [1]."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1 – a series circuit.** A 12 V battery is connected to a 2.0 Ω resistor and a 4.0 Ω resistor in series.\n1. Total resistance R = 2.0 + 4.0 = 6.0 Ω.\n2. Current I = V ÷ R = 12 ÷ 6.0 = **2.0 A** (the same through both resistors).\n3. p.d. across 2.0 Ω = 2.0 × 2.0 = **4.0 V**; across 4.0 Ω = 2.0 × 4.0 = **8.0 V**.\n4. Check: 4.0 + 8.0 = 12 V, the e.m.f. of the battery.\n\n**Example 2 – a parallel circuit.** A 6.0 V battery is connected across a 3.0 Ω resistor and a 6.0 Ω resistor in parallel.\n1. Each branch has 6.0 V across it.\n2. I₁ = 6.0 ÷ 3.0 = 2.0 A; I₂ = 6.0 ÷ 6.0 = 1.0 A.\n3. Total current = 2.0 + 1.0 = **3.0 A**.\n4. Combined resistance = 6.0 ÷ 3.0 = **2.0 Ω**. Check with 1/R = 1/3 + 1/6 = 1/2, so R = 2.0 Ω.\n\n**Example 3 – a potential divider.** A 9.0 V supply is connected across a fixed 6.0 kΩ resistor and a thermistor in series. At 25 °C the thermistor's resistance is 3.0 kΩ.\n1. Total resistance = 9.0 kΩ; the p.d. divides in proportion to resistance.\n2. p.d. across the thermistor = 9.0 × 3.0 ÷ 9.0 = **3.0 V**; across the fixed resistor = **6.0 V**.\n3. If the room gets hotter, the thermistor's resistance **falls**, so the p.d. across it falls and the p.d. across the fixed resistor rises.\n\n**Example 4 – a household lighting circuit.** Lamps in a house are connected in **parallel** so that each gets the full mains voltage, each can be switched on and off separately, and if one lamp fails the others stay on."
      },
      {
        title: "Common mistakes",
        body: "- **Adding parallel resistances like series ones.** Two 10 Ω resistors in parallel make **5 Ω**, not 20 Ω. The combined resistance of a parallel group is always **less** than the smallest branch.\n- **Forgetting to take the reciprocal.** 1/R = 1/3 + 1/6 = 1/2 gives R = 2 Ω, not 0.5 Ω.\n- **Thinking current is shared equally in parallel.** More current flows through the branch with the **smaller** resistance.\n- **Thinking p.d. is the same across every component in series.** In series, the p.d. divides in proportion to the resistances; the **current** is the same.\n- **Getting the sensor the wrong way round.** LDR: more light → **less** resistance. Thermistor (NTC): higher temperature → **less** resistance.\n- **Putting an ammeter in parallel.** An ammeter has a very low resistance and would short-circuit the component."
      },
      {
        title: "Exam tips",
        body: "- Before calculating, **redraw** the circuit neatly and label the p.d.s and currents you know.\n- Use the two rules to check every answer: in series, the p.d.s add up to the supply e.m.f.; at a junction, current in = current out.\n- For potential-divider questions about sensors, use a chain of reasoning: condition changes → sensor resistance changes → share of p.d. changes → output (lamp, buzzer, transistor) switches on or off.\n- Advantages of parallel connection for lamps: each works at full p.d., can be switched independently, and still works if another fails."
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
      },
      {
        name: "Two equal resistors in parallel",
        note: "Combined resistance is half of one resistor: two 10 Ω in parallel = 5 Ω."
      },
      {
        name: "Current at a junction",
        note: "The sum of currents entering a junction equals the sum of currents leaving it."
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
      },
      {
        q: "Three 2 Ω resistors are connected in series to a 12 V battery. What is the current?",
        options: [
          "6 A",
          "4 A",
          "2 A",
          "0.5 A"
        ],
        answer: 2,
        why: "Total R = 6 Ω; I = 12 ÷ 6 = 2 A."
      },
      {
        q: "A 3 Ω and a 6 Ω resistor are in parallel. What is their combined resistance?",
        options: [
          "9 Ω",
          "4.5 Ω",
          "0.5 Ω",
          "2 Ω"
        ],
        answer: 3,
        why: "1/R = 1/3 + 1/6 = 1/2, so R = 2 Ω."
      },
      {
        q: "In a series circuit, which quantity is the same in every component?",
        options: [
          "the current",
          "the p.d.",
          "the resistance",
          "the power"
        ],
        answer: 0,
        why: "There is only one path, so the same current passes through every component."
      },
      {
        q: "Why are the lamps in a house connected in parallel?",
        options: [
          "So they share the voltage equally",
          "So each gets the full mains p.d. and can be switched on and off on its own",
          "So the total resistance is larger",
          "So the current is the same in every lamp"
        ],
        answer: 1,
        why: "Parallel connection gives each lamp the full supply p.d. and its own switch."
      },
      {
        q: "A thermistor is in a potential divider with a fixed resistor. The temperature rises. What happens to the p.d. across the thermistor?",
        options: [
          "It rises",
          "It stays the same",
          "It falls",
          "It becomes zero"
        ],
        answer: 2,
        why: "Its resistance falls, so it takes a smaller share of the supply p.d."
      },
      {
        q: "In a parallel circuit, the branch with the larger resistance carries:",
        options: [
          "the larger current",
          "the same current as the other branch",
          "no current",
          "the smaller current"
        ],
        answer: 3,
        why: "Both branches have the same p.d., so I = V ÷ R is smaller where R is larger."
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
      ],
      [
        "Rule for p.d. in series",
        "The p.d.s across the components add up to the supply e.m.f."
      ],
      [
        "Potential divider output",
        "The p.d. divides in proportion to the resistances."
      ],
      [
        "Why lamps at home are in parallel",
        "Full mains p.d. for each, separate switches, others stay on if one fails."
      ]
    ],
    practice: [
      {
        prompt: "A 9.0 V battery is connected to a 1.0 Ω and a 2.0 Ω resistor in series. (a) Calculate the total resistance. (b) Calculate the current. (c) Calculate the p.d. across each resistor and show that they add up to 9.0 V.",
        outline: "(a) 3.0 Ω [1]. (b) I = 9.0 ÷ 3.0 = 3.0 A [1]. (c) 3.0 × 1.0 = 3.0 V; 3.0 × 2.0 = 6.0 V [2]; 3.0 + 6.0 = 9.0 V [1]."
      },
      {
        prompt: "Kavi builds a circuit to switch on a garden lamp at dusk. An LDR and a 10 kΩ fixed resistor are connected in series across a 6.0 V supply, and the switching unit is connected across the LDR. (a) In daylight the LDR's resistance is 2.0 kΩ. Calculate the p.d. across the LDR. (b) At dusk its resistance is 50 kΩ. Calculate the new p.d. across the LDR. (c) The switching unit turns the lamp on when the p.d. across it is above 4.0 V. Explain whether the lamp is on in daylight and at dusk. (d) Explain what would happen if the LDR and the fixed resistor were swapped.",
        outline: "(a) Total 12 kΩ; V = 6.0 × 2.0 ÷ 12 = 1.0 V [2]. (b) Total 60 kΩ; V = 6.0 × 50 ÷ 60 = 5.0 V [2]. (c) Daylight: 1.0 V < 4.0 V, lamp off; dusk: 5.0 V > 4.0 V, lamp on [1]. (d) The p.d. across the unit (now across the fixed resistor) would be high in daylight and low in the dark, so the lamp would be on in daylight and off at night [1]."
      }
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
      },
      {
        title: "Hazards and the three-pin plug",
        body: "**Hazards to look out for**\n- **Damaged insulation**: a bare live wire can be touched, giving an electric shock.\n- **Overheating cables**: too many appliances on one socket (overloading) draws a large current; the cables heat up and can start a fire.\n- **Damp conditions**: water conducts, so wet hands, switches or appliances in a bathroom increase the risk of a shock. Bathroom lights use pull-cord switches for this reason.\n\n**The wires in a mains cable**\n\n| Wire | Colour | Job |\n|---|---|---|\n| **live** | brown | carries the alternating p.d. (about 230 V in Mauritius) |\n| **neutral** | blue | completes the circuit; stays close to 0 V |\n| **earth** | green and yellow stripes | safety wire connected to the metal case |\n\n**Switches and fuses go in the live wire.** Then, when the switch is off or the fuse has melted, the appliance is **disconnected from the high p.d.** If they were in the neutral wire, the appliance would still be live even when \"off\".\n\n**Double insulation**: appliances with a plastic case (hair dryers, phone chargers) cannot have a live case, so they need **no earth wire**. They carry the symbol of a square inside a square.\n\n**Circuit breakers** do the same job as fuses but use an electromagnet to switch off. They act faster and can be **reset** instead of replaced. A **residual current device (RCD)** compares the currents in the live and neutral wires and cuts the supply in a fraction of a second if they differ, for example if current is leaking through a person to earth."
      },
      {
        title: "Worked examples",
        body: "**Example 1 – choosing a fuse.** A 2000 W kettle runs on the 230 V mains. Fuses of 3 A, 5 A, 13 A are available.\n1. I = P ÷ V = 2000 ÷ 230 = **8.7 A**.\n2. Choose the fuse with the **smallest rating just above** the normal current: **13 A**. A 3 A or 5 A fuse would melt every time the kettle is used.\n\n**Example 2 – energy in joules and kWh.** A 60 W fan runs for 5.0 hours.\n1. In kWh: E = P × t = 0.060 kW × 5.0 h = **0.30 kWh**.\n2. In joules: E = 60 × (5.0 × 3600) = **1 080 000 J** (= 0.30 × 3 600 000 J ✓).\n\n**Example 3 – the cost of a month's use.** Suppose a tariff of Rs 6 per kWh (an example figure, not a real tariff). A family uses a 1.2 kW water heater for 1.5 hours a day for 30 days.\n1. Energy = 1.2 × 1.5 × 30 = 54 kWh.\n2. Cost = 54 × 6 = **Rs 324**.\n\n**Example 4 – reading the meter.** At the start of a month the electricity meter reads 04 528 kWh, and at the end 04 793 kWh.\n- Energy used = 4793 − 4528 = **265 kWh**; at Rs 6 per kWh this costs Rs 1590."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to convert W to kW** in cost questions: 1500 W = 1.5 kW. Watts × hours gives Wh, not kWh.\n- **Forgetting to convert minutes to hours** for kWh: 30 minutes = 0.5 h.\n- **Choosing a fuse below the normal current.** The fuse must be **just above** the normal working current, not below it.\n- **Saying the fuse protects people.** The fuse mainly protects the **wiring and appliance** from overheating; the **earth wire and fuse together** protect people from a live metal case; an RCD gives faster protection to people.\n- **Saying the earth wire carries current all the time.** It carries current only when there is a fault.\n- **Putting the switch in the neutral wire.** The appliance would remain at a high p.d. even when switched off.\n\n**Exam tips**\n- For \"how does the earth wire protect the user\", give the chain: fault → live wire touches metal case → large current flows through the low-resistance earth wire → **fuse melts** (or breaker trips) → appliance disconnected from the live supply → case no longer live.\n- In cost questions, set out: power in kW × time in h = kWh; kWh × price per kWh = cost.\n- Learn the colours: **brown live, blue neutral, green-and-yellow earth**."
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
      },
      {
        name: "Wire colours",
        note: "Live: brown; neutral: blue; earth: green and yellow stripes."
      },
      {
        name: "Choosing a fuse",
        note: "Calculate I = P ÷ V and choose the fuse rating just above this normal current."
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
      },
      {
        q: "What is the colour of the neutral wire?",
        options: [
          "blue",
          "brown",
          "green and yellow",
          "red"
        ],
        answer: 0,
        why: "Neutral is blue; live is brown; earth is green and yellow."
      },
      {
        q: "A 0.5 kW microwave is used for 12 minutes. How much energy does it use?",
        options: [
          "6 kWh",
          "0.1 kWh",
          "0.04 kWh",
          "60 kWh"
        ],
        answer: 1,
        why: "12 min = 0.2 h; 0.5 × 0.2 = 0.1 kWh."
      },
      {
        q: "Why does a hair dryer with a plastic case not need an earth wire?",
        options: [
          "It uses a low current",
          "It has no fuse",
          "It is double insulated, so the case cannot become live",
          "Plastic is a good conductor"
        ],
        answer: 2,
        why: "The plastic case is an insulator, so a fault cannot make it live."
      },
      {
        q: "Why should switches be placed in the live wire?",
        options: [
          "To save energy",
          "To make the appliance work faster",
          "To reduce the current",
          "So the appliance is disconnected from the high p.d. when switched off"
        ],
        answer: 3,
        why: "With the switch in the live wire, no part of the appliance is at high p.d. when it is off."
      },
      {
        q: "What is an advantage of a circuit breaker over a fuse?",
        options: [
          "It can be reset after it trips",
          "It never needs to switch off",
          "It works without electricity",
          "It increases the current"
        ],
        answer: 0,
        why: "A circuit breaker is reset with a switch instead of being replaced."
      },
      {
        q: "A meter reads 2350 kWh at the start of a month and 2510 kWh at the end. At Rs 5 per kWh, what is the cost?",
        options: [
          "Rs 32",
          "Rs 800",
          "Rs 160",
          "Rs 12 550"
        ],
        answer: 1,
        why: "2510 − 2350 = 160 kWh; 160 × 5 = Rs 800."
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
      ],
      [
        "Colour of the earth wire",
        "Green and yellow stripes."
      ],
      [
        "What does an RCD do?",
        "Cuts the supply quickly if the currents in live and neutral differ (current leaking to earth)."
      ],
      [
        "Why can a damp bathroom be dangerous?",
        "Water conducts, increasing the risk of a shock."
      ]
    ],
    practice: [
      {
        prompt: "A 1.0 kW electric heater is used for 3 hours each evening for 7 days. (a) Calculate the energy used in kWh. (b) Using an example price of Rs 6 per kWh, calculate the cost. (c) State the colour of the live wire.",
        outline: "(a) 1.0 × 3 × 7 = 21 kWh [2]. (b) 21 × 6 = Rs 126 [2]. (c) Brown [1]."
      },
      {
        prompt: "A toaster with a metal case has a power rating of 920 W and works on the 230 V mains. (a) Calculate the normal current. (b) Choose a suitable fuse from 3 A, 5 A and 13 A and explain your choice. (c) The live wire inside works loose and touches the metal case. Explain how the earth wire and the fuse together protect someone who touches the toaster. (d) Calculate the energy, in joules, the toaster transfers in 2.5 minutes. (e) Explain why a 13 A fuse would be less safe for this toaster.",
        outline: "(a) I = 920 ÷ 230 = 4.0 A [2]. (b) 5 A [1]: just above the normal current, so it does not melt in normal use but melts if the current rises much above normal [1]. (c) Current flows from the live wire through the case and the low-resistance earth wire [1]; the current is very large, so the fuse melts and disconnects the live supply [1]; the case is no longer live, so no shock [1]. (d) E = 920 × 150 = 138 000 J [2]. (e) A fault current between 5 A and 13 A would not melt it, so the cable/toaster could overheat and cause a fire [1]."
      }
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
      },
      {
        title: "Key formulas of the year",
        body: "| Topic | Formula | Units |\n|---|---|---|\n| Speed | v = d ÷ t | m/s |\n| Acceleration | a = (v − u) ÷ t | m/s² |\n| Force | F = m a | N |\n| Weight | W = m g | N |\n| Density | ρ = m ÷ V | kg/m³ or g/cm³ |\n| Moment | moment = F × d | N m |\n| Kinetic energy | E_k = ½ m v² | J |\n| Gravitational PE | ΔE_p = m g Δh | J |\n| Work | W = F × d | J |\n| Power | P = W ÷ t = E ÷ t | W |\n| Efficiency | useful output ÷ total input × 100% | % |\n| Pressure | p = F ÷ A; Δp = ρ g Δh | Pa |\n| Gas law (constant T) | p₁V₁ = p₂V₂ | any matching units |\n| Heating | E = m c ΔT | J |\n| Change of state | E = m L | J |\n| Charge | Q = I t | C |\n| Ohm's law | V = I R | V |\n| Electrical power | P = V I | W |\n| Electrical energy | E = V I t = P t | J or kWh |\n\nUse this table as a checklist: for each formula, can you rearrange it, state the units of every quantity and name the unit or topic it comes from?"
      },
      {
        title: "Worked examples",
        body: "**Example 1 – finding a gradient.** A graph of extension (y, in cm) against load (x, in N) is a straight line through (0, 0) and (5.0 N, 4.0 cm).\n1. Draw a large triangle using two points far apart on the line.\n2. Gradient = Δy ÷ Δx = (4.0 − 0) ÷ (5.0 − 0) = **0.80 cm/N**.\n3. Interpretation: each extra newton stretches the spring by 0.80 cm; a straight line through the origin shows extension is **directly proportional** to load.\n\n**Example 2 – dealing with an anomalous result.** Repeat timings of 10 swings: 15.2 s, 15.4 s, 17.9 s, 15.3 s.\n1. 17.9 s is far from the others: it is **anomalous** (probably a miscount). Ignore it, or repeat it.\n2. Mean of the rest = (15.2 + 15.4 + 15.3) ÷ 3 = **15.3 s**; period = 15.3 ÷ 10 = **1.53 s**.\n\n**Example 3 – correcting a zero error.** A newton meter reads 0.4 N with nothing hanging on it. With a load it reads 3.6 N.\n- True force = 3.6 − 0.4 = **3.2 N**. This is a **systematic** error: repeating the reading does not remove it.\n\n**Example 4 – planning answer (model).** *Plan an experiment to find how the temperature of hot water affects how fast it cools.*\n- Independent variable: starting temperature; dependent: temperature drop in 5 minutes.\n- Control variables: volume of water, type and size of beaker, room conditions, no lid.\n- Method: pour 200 cm³ of water at 80 °C into a beaker, read the thermometer at eye level, start the stopwatch, read again after 5 min; repeat for 70, 60, 50, 40 °C; repeat each twice and average.\n- Present results in a table with units in the headings and plot temperature drop against starting temperature."
      },
      {
        title: "Common mistakes",
        body: "- **Units in the table body.** Put units only in the column heading: \"time / s\".\n- **Small graphs.** The plotted points should fill at least **half** the grid in each direction; choose a sensible scale (1, 2 or 5 units per division, not 3 or 7).\n- **Joining the dots.** Draw a single smooth **line of best fit** (straight or curved) with points evenly on both sides; do not zig-zag point to point.\n- **Small gradient triangles.** A triangle smaller than half the line gives an inaccurate gradient.\n- **Saying \"proportional\" for any straight line.** Direct proportion needs a straight line **through the origin**.\n- **Vague errors.** \"Human error\" earns nothing. Name it: \"reaction time when starting the stopwatch\", \"parallax when reading the thermometer\", \"energy lost to the surroundings\".\n\n**Exam tips**\n- In practical questions, read the stem twice and underline the **variables** and the **instrument readings** asked for.\n- Record readings to the **resolution** of the instrument and be **consistent**: if one length is 20.0 cm, all should be given to 0.1 cm.\n- When asked how to improve an experiment, link the improvement to the error: \"use a light gate to remove reaction-time error\", \"repeat and average to reduce random errors\", \"check for zero error before starting\".\n- Revision plan for the year: one topic a day, a formula table each week, and a timed set of past-style questions at the end of each week."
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
      },
      {
        name: "Line of best fit",
        note: "A single straight line or smooth curve with the points scattered evenly on both sides; ignore anomalous points."
      },
      {
        name: "Anomalous result",
        note: "A reading that does not fit the pattern; check or repeat it and leave it out of averages and lines of best fit."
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
      },
      {
        q: "Which change reduces random errors in a measurement?",
        options: [
          "Using a meter with a zero error",
          "Reading the scale from an angle",
          "Repeating the readings and taking the mean",
          "Using fewer readings"
        ],
        answer: 2,
        why: "Averaging repeated readings reduces the effect of random scatter."
      },
      {
        q: "A student counts 10 swings in 14.6 s, 14.8 s, 18.2 s and 14.7 s. What is the best value for the time of 10 swings?",
        options: [
          "15.6 s",
          "16.4 s",
          "18.2 s",
          "14.7 s"
        ],
        answer: 3,
        why: "18.2 s is anomalous; the mean of the other three is 14.7 s."
      },
      {
        q: "A graph of force F (y-axis) against extension x (x-axis) is a straight line through (0, 0) and (0.050 m, 2.0 N). What is the gradient?",
        options: [
          "40 N/m",
          "0.025 N/m",
          "0.10 N/m",
          "2.0 N/m"
        ],
        answer: 0,
        why: "Gradient = 2.0 ÷ 0.050 = 40 N/m."
      },
      {
        q: "Which scale is the best choice for a graph axis?",
        options: [
          "3 units per large square",
          "2 units per large square",
          "7 units per large square",
          "a scale that leaves most of the grid empty"
        ],
        answer: 1,
        why: "Scales of 1, 2 or 5 per division are easy to plot and read."
      },
      {
        q: "Which variable is kept the same in a fair test?",
        options: [
          "the independent variable",
          "the dependent variable",
          "a control variable",
          "the anomalous variable"
        ],
        answer: 2,
        why: "Control variables are kept constant so that only the independent variable affects the result."
      },
      {
        q: "Which of these is a systematic error?",
        options: [
          "Reaction time varying from reading to reading",
          "A gust of wind during one reading",
          "Misreading a scale once",
          "A ruler whose end is worn away so every reading is 2 mm too long"
        ],
        answer: 3,
        why: "A systematic error shifts every reading by the same amount in the same direction."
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
      ],
      [
        "What is an anomalous result?",
        "A reading that does not fit the pattern of the others."
      ],
      [
        "Good graph scale values",
        "1, 2 or 5 units per division (or 10, 20, 50…)."
      ],
      [
        "Where do units go in a results table?",
        "In the column heading, e.g. time / s."
      ]
    ],
    practice: [
      {
        prompt: "A student measures the temperature of cooling water every minute: 0 min, 80 °C; 1 min, 72 °C; 2 min, 65 °C; 3 min, 59 °C; 4 min, 54 °C. (a) Draw a results table with correct headings. (b) Describe the trend. (c) Name one control variable.",
        outline: "(a) Columns 'time / min' and 'temperature / °C', values without units in the body [2]. (b) Temperature falls, but more slowly as time goes on (falls of 8, 7, 6, 5 °C) [2]. (c) Any one: volume of water, beaker, room temperature, lid/no lid [1]."
      },
      {
        prompt: "Zoé investigates how the extension of a spring depends on the load. Results (load / N, extension / cm): 0, 0.0; 1.0, 1.5; 2.0, 3.0; 3.0, 4.6; 4.0, 6.0; 5.0, 8.5. (a) Plot (or describe) the graph and identify any point that does not fit the straight line. (b) Calculate the gradient of the straight-line part and state its unit. (c) State the relationship between load and extension for the straight part. (d) Suggest why the last point is off the line. (e) Describe two precautions to make the extension readings more accurate.",
        outline: "(a) Straight line through the origin for 0–4.0 N; the 5.0 N point lies above the line [2]. (b) Gradient = 6.0 ÷ 4.0 = 1.5 cm/N [2]. (c) Extension is directly proportional to load (straight line through the origin) [1]. (d) The spring has passed its limit of proportionality [1]. (e) Any two: read the ruler at eye level to avoid parallax; use a pointer fixed to the spring; check the ruler is vertical and zero is aligned; wait for the spring to stop moving; repeat and average [2]."
      }
    ]
  }
];
