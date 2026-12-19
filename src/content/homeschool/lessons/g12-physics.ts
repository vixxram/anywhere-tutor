import type { HsLesson } from "../types";

// Grade 12 physics: the full year, one lesson per unit of the year plan, in order.

export const g12Physics: HsLesson[] = [
  {
    "id": "units-uncertainty",
    "grade": 12,
    "title": "Physical quantities, units and uncertainties",
    "summary": "SI base units, checking equations with units, scalars and vectors, and handling errors and uncertainties in measurements.",
    "sections": [
      {
        "title": "SI units and homogeneity",
        "body": "Every physical quantity is a **number × unit**. The seven **SI base units** used at this level include:\n\n| Quantity | Base unit |\n|---|---|\n| mass | kilogram (kg) |\n| length | metre (m) |\n| time | second (s) |\n| current | ampere (A) |\n| temperature | kelvin (K) |\n| amount of substance | mole (mol) |\n\nOther units are **derived**: force N = kg m s⁻², energy J = kg m² s⁻², power W = kg m² s⁻³.\n\nAn equation is **homogeneous** if every term has the same base units. Check v² = u² + 2as: v² is m² s⁻²; 2as is (m s⁻²)(m) = m² s⁻². ✓ Homogeneity is necessary but not sufficient: it cannot check numbers such as the 2.\n\n**Prefixes:** p 10⁻¹², n 10⁻⁹, μ 10⁻⁶, m 10⁻³, k 10³, M 10⁶, G 10⁹, T 10¹².\n\n**Scalars** have size only (mass, energy, speed). **Vectors** have size and direction (displacement, velocity, force, momentum). Add vectors with a triangle or by resolving: a force F at angle θ has components **F cos θ** and **F sin θ**."
      },
      {
        "title": "Errors and uncertainties",
        "body": "- **Random errors** scatter readings either side of the true value; reduce them by repeating and averaging.\n- **Systematic errors** shift every reading the same way (a zero error, a slow stopwatch); repeating does **not** remove them.\n- **Precise** readings are close to each other; **accurate** readings are close to the true value.\n\n**Combining uncertainties:**\n\n| Calculation | Rule |\n|---|---|\n| add or subtract | **add absolute** uncertainties |\n| multiply or divide | **add percentage** uncertainties |\n| power xⁿ | **multiply the percentage** by n |\n\n**Example:** density ρ = m/V with m = 50.0 ± 0.5 g (1%) and V = 20.0 ± 0.4 cm³ (2%).\nρ = 2.50 g cm⁻³, uncertainty 1% + 2% = 3% = 0.075, so **ρ = 2.50 ± 0.08 g cm⁻³**.\n\n**Example:** a square of side 4.0 ± 0.1 cm (2.5%) has area 16 cm² ± 5%, i.e. **16.0 ± 0.8 cm²**.\n\nGive the final uncertainty to 1 (or 2) significant figures and the value to the same decimal place."
      },
      {
        "title": "Estimates, vectors and measuring instruments",
        "body": "**Making estimates.** You should know rough sizes so you can judge whether an answer is sensible:\n\n| Quantity | Typical value |\n|---|---|\n| mass of an adult | 70 kg |\n| height of a room | 3 m |\n| walking speed | 1.5 m s⁻¹ |\n| density of air | 1.2 kg m⁻³ |\n| density of water | 1000 kg m⁻³ |\n| wavelength of visible light | 400–700 nm |\n| current in a phone charger | about 1 A |\n\nExample: the air in a classroom of 8 m × 6 m × 3 m has a mass of about 144 × 1.2 ≈ **170 kg**.\n\n**Adding vectors.** Two perpendicular vectors combine by Pythagoras, with the direction from tan. A boat heading north at 4.0 m s⁻¹ across a current flowing east at 3.0 m s⁻¹ has a resultant velocity of **5.0 m s⁻¹ at 36.9° east of north**. For non-perpendicular vectors, use a scale drawing or resolve each into components, add the components, then recombine.\n\n**Instruments and their resolution:**\n- metre rule: 1 mm\n- vernier calipers: 0.1 mm (or 0.02 mm)\n- micrometer screw gauge: 0.01 mm\n- stopwatch: 0.01 s, but human reaction time makes the real uncertainty about 0.1–0.2 s\n\n**Reducing uncertainty in timing:** time many oscillations and divide. 20 swings timed to ± 0.2 s give each period to ± 0.01 s.\n\n**Uncertainty from repeated readings:** use half the range of the readings as the absolute uncertainty in their mean."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: units of a constant.** The drag force on a car is F = kv². Find the base units of k.\n- k = F/v². F is kg m s⁻²; v² is m² s⁻².\n- k: kg m s⁻² ÷ m² s⁻² = **kg m⁻¹**.\n\n**Example 2: an uncertainty calculation.** A pendulum of length L = 0.820 ± 0.002 m makes 20 oscillations in 36.4 ± 0.2 s. Find g using g = 4π²L/T².\n- T = 36.4 ÷ 20 = 1.82 s, uncertainty 0.2 ÷ 20 = 0.01 s (0.55%).\n- L uncertainty: 0.002 ÷ 0.820 = 0.24%.\n- g = 4π² × 0.820 ÷ 1.82² = 9.77 m s⁻².\n- %g = %L + 2 × %T = 0.24 + 1.10 = 1.34%, so Δg = 0.13 m s⁻².\n- **g = 9.77 ± 0.13 m s⁻²** (the accepted 9.81 lies inside this range).\n\n**Example 3: half the range.** Diameters of a wire: 0.52, 0.55, 0.53, 0.54 mm.\n- Mean = 0.535 mm; half the range = (0.55 − 0.52) ÷ 2 = 0.015 mm.\n- d = **0.535 ± 0.015 mm**, about 2.8%. The cross-sectional area πd²/4 then has about **5.6%** uncertainty."
      },
      {
        "title": "Common mistakes",
        "body": "- **Adding absolute uncertainties when multiplying.** For products and quotients add **percentages**.\n- **Forgetting the power:** for T² the percentage uncertainty doubles; for √x it halves.\n- **Quoting too many figures:** 9.773 ± 0.131 should be 9.77 ± 0.13.\n- **Thinking repetition removes systematic errors.** Only correcting the method or the instrument (for example subtracting a zero error) does that.\n- **Mixing prefixes:** 1 mm² = 10⁻⁶ m², not 10⁻³ m². Square the prefix too.\n- **Calling a quantity a vector because it is large**: speed, energy and mass are scalars however big they are."
      },
      {
        "title": "Exam tips",
        "body": "- In \"show that an equation is homogeneous\", write the base units of **every** term.\n- When asked to \"suggest\" an improvement, be specific: \"use a micrometer to measure the diameter at several points\" is better than \"be more accurate\".\n- Check your answer against a sensible estimate.\n- On the practical paper, record all raw readings to the resolution of the instrument, with units in the table heading."
      }
    ],
    "facts": [
      {
        "name": "SI base units",
        "note": "kg, m, s, A, K, mol (and cd). Derived units are built from these, e.g. N = kg m s⁻²."
      },
      {
        "name": "Homogeneity",
        "note": "Every term of a correct equation has the same base units."
      },
      {
        "name": "Random and systematic errors",
        "note": "Random errors scatter readings and are reduced by averaging; systematic errors shift all readings one way."
      },
      {
        "name": "Combining uncertainties",
        "note": "Add/subtract: add absolute uncertainties. Multiply/divide: add percentages. Power n: multiply the percentage by n."
      },
      {
        "name": "Uncertainty from repeats",
        "note": "Take half the range of the repeated readings as the absolute uncertainty in their mean."
      },
      {
        "name": "Perpendicular vectors",
        "note": "Resultant = √(a² + b²), direction from tan θ = opposite/adjacent."
      }
    ],
    "quiz": [
      {
        "q": "The newton in SI base units is:",
        "options": [
          "kg m s⁻¹",
          "kg m² s⁻²",
          "kg m s⁻²",
          "kg s⁻²"
        ],
        "answer": 2,
        "why": "F = ma, so N = kg × m s⁻² = kg m s⁻²."
      },
      {
        "q": "Which of these is a vector?",
        "options": [
          "Displacement",
          "Speed",
          "Energy",
          "Mass"
        ],
        "answer": 0,
        "why": "Displacement has both size and direction."
      },
      {
        "q": "A side is measured as 4.0 ± 0.1 cm. What is the percentage uncertainty in the area of the square?",
        "options": [
          "2.5%",
          "10%",
          "0.1%",
          "5%"
        ],
        "answer": 3,
        "why": "2.5% for the side; area is side², so 2 × 2.5% = 5%."
      },
      {
        "q": "A meter that reads 0.02 V with nothing connected causes:",
        "options": [
          "a random error",
          "a systematic error",
          "a percentage error only",
          "no error"
        ],
        "answer": 1,
        "why": "A zero error shifts every reading by the same amount: systematic."
      },
      {
        "q": "The drag force on a car is F = kv². What are the base units of k?",
        "options": [
          "kg m⁻¹",
          "kg m s⁻¹",
          "kg m⁻¹ s⁻²",
          "kg s⁻¹"
        ],
        "answer": 0,
        "why": "k = F/v² = (kg m s⁻²) ÷ (m² s⁻²) = kg m⁻¹."
      },
      {
        "q": "Which of these is an SI base quantity?",
        "options": [
          "Force",
          "Temperature",
          "Charge",
          "Energy"
        ],
        "answer": 1,
        "why": "Temperature (kelvin) is a base quantity; charge is derived (A s), as are force and energy."
      },
      {
        "q": "20 oscillations take 36.4 ± 0.2 s. What is the period with its uncertainty?",
        "options": [
          "1.82 ± 0.2 s",
          "36.4 ± 0.01 s",
          "1.82 ± 0.01 s",
          "1.82 ± 0.02 s"
        ],
        "answer": 2,
        "why": "Divide both the time and its uncertainty by 20."
      },
      {
        "q": "Two forces of 3.0 N and 4.0 N act at right angles. What is the size of their resultant?",
        "options": [
          "7.0 N",
          "1.0 N",
          "12 N",
          "5.0 N"
        ],
        "answer": 3,
        "why": "√(3.0² + 4.0²) = 5.0 N."
      },
      {
        "q": "Write 250 μA in amperes.",
        "options": [
          "2.5 × 10⁻⁴ A",
          "2.5 × 10⁻⁷ A",
          "2.5 × 10⁻¹ A",
          "2.5 × 10⁵ A"
        ],
        "answer": 0,
        "why": "μ means 10⁻⁶, so 250 × 10⁻⁶ A = 2.5 × 10⁻⁴ A."
      },
      {
        "q": "Which is a sensible estimate of the mass of an adult?",
        "options": [
          "7 kg",
          "70 kg",
          "700 kg",
          "0.7 kg"
        ],
        "answer": 1,
        "why": "An adult's mass is typically between about 50 and 90 kg."
      }
    ],
    "written": {
      "prompt": "A student finds the resistance of a resistor using R = V/I. V = 6.00 ± 0.06 V and I = 0.250 ± 0.005 A. (a) Calculate R. (b) Find the percentage and absolute uncertainty in R and state R with its uncertainty. (c) Show that the equation v² = u² + 2as is homogeneous.",
      "outline": "(a) R = 6.00/0.250 = 24.0 Ω. (b) %V = 1%, %I = 2%; %R = 3%; absolute = 0.72 Ω → R = 24.0 ± 0.7 Ω. (c) v² and u²: m² s⁻²; 2as: (m s⁻²)(m) = m² s⁻²; all terms match. Note the constant 2 cannot be checked this way."
    },
    "cards": [
      [
        "Uncertainty rule for a product",
        "Add the percentage uncertainties."
      ],
      [
        "Uncertainty rule for a sum",
        "Add the absolute uncertainties."
      ],
      [
        "Joule in base units",
        "kg m² s⁻²"
      ],
      [
        "Precise vs accurate",
        "Precise: readings agree with each other. Accurate: close to the true value."
      ],
      [
        "Percentage uncertainty of x²",
        "Twice the percentage uncertainty of x."
      ],
      [
        "Resolution of a micrometer screw gauge",
        "0.01 mm"
      ],
      [
        "How to reduce timing uncertainty for a pendulum",
        "Time many oscillations and divide by the number."
      ],
      [
        "1 mm² in m²",
        "10⁻⁶ m²"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Express the pascal (Pa) in SI base units. (b) Show that the equation p = ρgh is homogeneous.",
        "outline": "(a) Pa = N m⁻² = (kg m s⁻²) m⁻² = kg m⁻¹ s⁻². (b) ρgh: (kg m⁻³)(m s⁻²)(m) = kg m⁻¹ s⁻², the same as p. Marks: N in base units, division by m², units of each factor, conclusion."
      },
      {
        "prompt": "A student measures g with a simple pendulum. The length is 0.820 ± 0.002 m and 20 oscillations take 36.4 ± 0.2 s. (a) Calculate the period and its uncertainty. (b) Use g = 4π²L/T² to calculate g. (c) Calculate the percentage and absolute uncertainty in g and write g with its uncertainty. (d) Suggest one way to make the result more reliable.",
        "outline": "(a) T = 1.82 s, ΔT = 0.01 s. (b) g = 4π² × 0.820 ÷ 1.82² ≈ 9.77 m s⁻². (c) %L = 0.24%, %T = 0.55%; %g = 0.24 + 2 × 0.55 ≈ 1.3%; Δg ≈ 0.13 m s⁻²; g = 9.77 ± 0.13 m s⁻². (d) Any one: repeat for several lengths and plot T² against L (gradient 4π²/g); use a fiducial marker at the centre of the swing; time more oscillations; keep the amplitude small. Marks: dividing by 20, substitution, doubling %T, final statement with sensible figures, a specific improvement."
      }
    ]
  },
  {
    "id": "kinematics",
    "grade": 12,
    "title": "Kinematics and projectiles",
    "summary": "The equations of uniformly accelerated motion and two-dimensional projectile motion.",
    "sections": [
      {
        "title": "The SUVAT equations",
        "body": "For **constant acceleration**: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time).\n\n- **v = u + at**\n- **s = ut + ½at²**\n- **v² = u² + 2as**\n- **s = ½(u + v)t**\n\nChoose the equation that has the three quantities you know and the one you want. Take one direction as positive. Free fall: a = g = **9.81 m/s²** downwards.\n\n**Definitions:**\n- **displacement**: distance in a stated direction (vector)\n- **speed**: distance ÷ time (scalar); **velocity**: rate of change of displacement (vector)\n- **acceleration**: rate of change of velocity, a = (v − u)/t (vector, m s⁻²)\n\nA car going round a roundabout at a steady speed is **accelerating**, because its direction (and so its velocity) changes.\n\n**Signs matter.** If up is positive, a ball thrown upwards has u positive and a = −9.81 m s⁻². At the top v = 0; on the way down v is negative. One equation, used with signs, covers the whole flight.\n\n**Stopping distances:** thinking distance = speed × reaction time (constant speed), then braking distance from v² = u² + 2as with v = 0."
      },
      {
        "title": "Projectiles",
        "body": "Treat **horizontal** and **vertical** motion **separately** (ignoring air resistance):\n- Horizontal: **constant velocity**, a = 0.\n- Vertical: **constant acceleration** g downwards.\n- They share the same **time**.\n\nA ball thrown horizontally at 12 m/s from a 20 m cliff:\n- Vertical: 20 = ½ × 9.81 × t², t ≈ 2.02 s\n- Horizontal range: 12 × 2.02 ≈ **24.2 m**\n\nFor a launch at angle θ with speed u: uₓ = u cos θ, uᵧ = u sin θ.\n\n**Angled launch on level ground (speed u, angle θ):**\n- time to the top: u sin θ ÷ g; time of flight is twice this\n- maximum height: (u sin θ)² ÷ 2g\n- range: horizontal velocity × time of flight\n\n**Effect of air resistance:** drag acts against the velocity, so both components are reduced. The projectile reaches a **lower maximum height**, has a **shorter range**, and its path is **no longer symmetrical**: it comes down more steeply than it went up."
      },
      {
        "title": "Motion graphs and measuring g",
        "body": "**Displacement–time graph:** the **gradient is the velocity**. A straight line means constant velocity; a curve getting steeper means acceleration. For a curve, draw a tangent and find its gradient.\n\n**Velocity–time graph:**\n- **gradient = acceleration**\n- **area under the graph = displacement** (area below the time axis counts as negative displacement)\n\n| Graph shape (v–t) | Motion |\n|---|---|\n| horizontal line | constant velocity |\n| straight sloping line | constant acceleration |\n| curve flattening off | acceleration decreasing (e.g. reaching terminal velocity) |\n\n**Bouncing ball (v–t, up positive):** straight lines of gradient −9.81 m s⁻², with sudden jumps from negative to positive velocity at each bounce.\n\n**Measuring g by free fall.** Drop a steel ball from rest through a measured height h and time the fall t with light gates or an electromagnet and timer. From s = ½gt², **g = 2h/t²**. Better: repeat for several heights and plot h against t²; the gradient is g/2. Using a graph reduces the effect of random errors, and a systematic delay in the timer shows up as an intercept instead of spoiling the gradient."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: thrown upwards from a height.** A ball is thrown vertically upwards at 15 m s⁻¹ from 2.0 m above the ground. Take up as positive.\n- Time to the top: 0 = 15 − 9.81t → t = **1.53 s**.\n- Height above the launch point: 0 = 15² − 2 × 9.81 × s → s = **11.5 m** (13.5 m above the ground).\n- Time to hit the ground (s = −2.0 m): −2.0 = 15t − 4.905t², so 4.905t² − 15t − 2.0 = 0 and t = **3.19 s** (the negative root is rejected).\n- Speed on landing: v² = 15² + 2 × 9.81 × 2.0 = 264.2 → v = **16.3 m s⁻¹** downwards.\n\n**Example 2: stopping distance.** A car travels at 25 m s⁻¹. The driver's reaction time is 0.70 s and the brakes give a deceleration of 6.0 m s⁻².\n- Thinking distance = 25 × 0.70 = 17.5 m.\n- Braking distance: 0 = 25² − 2 × 6.0 × s → s = 52.1 m.\n- Stopping distance = **69.6 m**. In heavy rain on a road like the M1 the deceleration is lower, so the distance increases.\n\n**Example 3: area under a v–t graph.** A bus accelerates uniformly from rest to 12 m s⁻¹ in 4.0 s, travels at 12 m s⁻¹ for 6.0 s, then decelerates uniformly to rest in 3.0 s.\n- Areas: ½ × 4.0 × 12 + 12 × 6.0 + ½ × 3.0 × 12 = 24 + 72 + 18 = **114 m**.\n- Deceleration in the last stage: 12 ÷ 3.0 = **4.0 m s⁻²**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using SUVAT when acceleration is not constant** (for example with significant air resistance).\n- **Mixing signs:** if up is positive, g must be −9.81 m s⁻².\n- **Using the launch speed for both components** of a projectile. Resolve first: u cos θ and u sin θ.\n- **Thinking the vertical velocity is zero at launch** for an angled throw; it is zero only at the top.\n- **Reading displacement from the height of a v–t graph**; it is the area under it.\n- **Forgetting the thinking distance**, which happens at constant speed before the brakes act.\n\n**Exam tips**\n\n- List s, u, v, a, t with values and a \"?\" for the unknown before choosing an equation.\n- Quote g as 9.81 m s⁻² unless told otherwise, and give answers to 2 or 3 significant figures.\n- In projectile questions, write \"horizontal\" and \"vertical\" as headings and keep them apart."
      }
    ],
    "facts": [
      {
        "name": "SUVAT",
        "note": "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t."
      },
      {
        "name": "Projectiles",
        "note": "Horizontal velocity constant; vertical acceleration g; same time for both."
      },
      {
        "name": "g",
        "note": "9.81 m/s² near the Earth's surface."
      },
      {
        "name": "Motion graphs",
        "note": "s–t gradient = velocity; v–t gradient = acceleration; area under v–t = displacement."
      },
      {
        "name": "Stopping distance",
        "note": "Thinking distance (speed × reaction time) + braking distance (from v² = u² + 2as)."
      },
      {
        "name": "Air resistance on a projectile",
        "note": "Lower maximum height, shorter range, asymmetric path."
      }
    ],
    "quiz": [
      {
        "q": "A car accelerates from 10 to 30 m/s in 4 s. a = ?",
        "options": [
          "5 m/s²",
          "10 m/s²",
          "2.5 m/s²",
          "20 m/s²"
        ],
        "answer": 0,
        "why": "(30 − 10) ÷ 4."
      },
      {
        "q": "In projectile motion (no air resistance), horizontal velocity:",
        "options": [
          "increases",
          "decreases",
          "stays constant",
          "is zero"
        ],
        "answer": 2,
        "why": "No horizontal force."
      },
      {
        "q": "A stone dropped from rest falls for 3 s. Distance? (g = 9.81)",
        "options": [
          "14.7 m",
          "29.4 m",
          "44.1 m",
          "88.3 m"
        ],
        "answer": 2,
        "why": "½ × 9.81 × 9 ≈ 44.1 m."
      },
      {
        "q": "At the top of its flight, a projectile's vertical velocity is:",
        "options": [
          "maximum",
          "zero",
          "equal to g",
          "equal to horizontal velocity"
        ],
        "answer": 1,
        "why": "It momentarily stops rising."
      },
      {
        "q": "The gradient of a velocity–time graph gives the…",
        "options": [
          "displacement",
          "velocity",
          "acceleration",
          "force"
        ],
        "answer": 2,
        "why": "Gradient = change in velocity ÷ time = acceleration."
      },
      {
        "q": "A car accelerates uniformly from rest to 12 m s⁻¹ in 4.0 s, then travels at 12 m s⁻¹ for 6.0 s. How far does it travel?",
        "options": [
          "72 m",
          "120 m",
          "48 m",
          "96 m"
        ],
        "answer": 3,
        "why": "Area under the v–t graph: ½ × 4 × 12 + 12 × 6 = 24 + 72 = 96 m."
      },
      {
        "q": "A ball is thrown straight up at 15 m s⁻¹. How high does it rise above the launch point? (g = 9.81 m s⁻²)",
        "options": [
          "11.5 m",
          "22.9 m",
          "1.53 m",
          "7.6 m"
        ],
        "answer": 0,
        "why": "0 = 15² − 2 × 9.81 × s gives s = 225 ÷ 19.62 ≈ 11.5 m."
      },
      {
        "q": "A driver travelling at 25 m s⁻¹ has a reaction time of 0.70 s. What is the thinking distance?",
        "options": [
          "35.7 m",
          "17.5 m",
          "8.75 m",
          "25.7 m"
        ],
        "answer": 1,
        "why": "Speed is constant during the reaction time: 25 × 0.70 = 17.5 m."
      },
      {
        "q": "How does air resistance change the path of a projectile?",
        "options": [
          "Longer range and a symmetrical path",
          "No change to the path",
          "Shorter range and the path is no longer symmetrical",
          "Shorter range but still a symmetrical parabola"
        ],
        "answer": 2,
        "why": "Drag reduces both velocity components and the descent is steeper than the climb."
      },
      {
        "q": "A straight, upward-sloping displacement–time graph shows…",
        "options": [
          "constant acceleration",
          "an object at rest",
          "increasing acceleration",
          "constant velocity"
        ],
        "answer": 3,
        "why": "A constant gradient on an s–t graph means constant velocity."
      }
    ],
    "written": {
      "prompt": "A football is kicked at 20 m/s at 30° above the horizontal on level ground. Find the time of flight, the maximum height and the horizontal range. (g = 9.81 m/s², ignore air resistance)",
      "outline": "uᵧ = 10 m/s, uₓ = 17.3 m/s. Time: 0 = 10t − 4.905t² → t ≈ 2.04 s. Max height: 0 = 100 − 19.62h → h ≈ 5.10 m. Range ≈ 17.3 × 2.04 ≈ 35.3 m."
    },
    "cards": [
      [
        "SUVAT without time",
        "v² = u² + 2as"
      ],
      [
        "Horizontal acceleration of a projectile",
        "Zero (ignoring air resistance)."
      ],
      [
        "Components of velocity at angle θ",
        "u cos θ horizontal, u sin θ vertical."
      ],
      [
        "Area under a velocity–time graph",
        "Displacement."
      ],
      [
        "Gradient of a displacement–time graph",
        "Velocity."
      ],
      [
        "Measuring g: what graph?",
        "h against t²; gradient = g/2."
      ],
      [
        "Stopping distance",
        "Thinking distance + braking distance."
      ]
    ],
    "practice": [
      {
        "prompt": "A car travelling at 20 m s⁻¹ brakes to rest with a uniform deceleration of 5.0 m s⁻². The driver's reaction time is 0.60 s. (a) Calculate the thinking distance. (b) Calculate the braking time and braking distance. (c) Calculate the total stopping distance.",
        "outline": "(a) 20 × 0.60 = 12 m. (b) t = 20 ÷ 5.0 = 4.0 s; s = 20² ÷ (2 × 5.0) = 40 m (or ½ × 20 × 4.0). (c) 12 + 40 = 52 m. Marks: constant speed during reaction, correct suvat equation, sum."
      },
      {
        "prompt": "A ball is thrown vertically upwards at 15 m s⁻¹ from a balcony 2.0 m above the ground. Ignore air resistance and take g = 9.81 m s⁻². (a) Calculate the maximum height of the ball above the ground. (b) Calculate the time taken for the ball to reach the ground. (c) Calculate the speed with which it hits the ground. (d) Sketch the velocity–time graph for the motion, taking upwards as positive, and state what its gradient represents.",
        "outline": "(a) 0 = 225 − 19.62s → s = 11.5 m above the balcony, so 13.5 m above the ground. (b) −2.0 = 15t − 4.905t² → 4.905t² − 15t − 2.0 = 0 → t = [15 + √(225 + 39.2)] ÷ 9.81 ≈ 3.19 s. (c) v² = 15² + 2 × 9.81 × 2.0 = 264 → v ≈ 16.3 m s⁻¹. (d) Straight line from +15 m s⁻¹ down through zero at 1.53 s to −16.3 m s⁻¹ at 3.19 s; gradient is the acceleration, −9.81 m s⁻². Marks: sign convention, quadratic set up and solved, rejecting negative root, graph shape and labels."
      }
    ]
  },
  {
    "id": "dynamics-as",
    "grade": 12,
    "title": "Dynamics and momentum",
    "summary": "Newton's laws, F = ma, linear momentum and its conservation, and elastic and inelastic collisions.",
    "sections": [
      {
        "title": "Newton's laws and F = ma",
        "body": "**First law:** an object stays at rest or moves at constant velocity unless a **resultant force** acts.\n\n**Second law:** the resultant force equals the **rate of change of momentum**: F = Δp/Δt. For constant mass this gives **F = ma**.\n\n**Third law:** if A exerts a force on B, B exerts an **equal and opposite force of the same type** on A.\n\n**Example:** a 1200 kg car goes from rest to 15 m s⁻¹ in 6.0 s. a = 2.5 m s⁻², so the resultant force is **3000 N**.\n\n**Weight** W = mg, with g = 9.81 m s⁻² near the Earth's surface. Mass is the property that resists acceleration (inertia); weight is a force.\n\n**Drag and terminal velocity:** as a falling object speeds up, air resistance grows. When **drag = weight**, the resultant force is zero and the object falls at constant **terminal velocity**. A skydiver opening a parachute increases drag, decelerates, then reaches a new, lower terminal velocity."
      },
      {
        "title": "Momentum and collisions",
        "body": "**Momentum p = mv** (unit kg m s⁻¹ = N s), a vector.\n\n**Impulse** = FΔt = Δp: the area under a force–time graph.\n\n**Example:** a 0.20 kg ball hits a wall at 10 m s⁻¹ and rebounds at 8.0 m s⁻¹. Taking the original direction as positive: Δp = 0.20 × (−8 − 10) = −3.6 N s. If contact lasts 0.050 s the average force is **72 N**.\n\n**Conservation of momentum:** in a closed system (no external resultant force), total momentum before = total momentum after.\n\n**Example:** a 2.0 kg trolley at 3.0 m s⁻¹ hits a 1.0 kg trolley at rest and they stick: 6.0 = 3.0v, so **v = 2.0 m s⁻¹**.\nKinetic energy: before 9.0 J, after 6.0 J. Some kinetic energy became heat and sound: an **inelastic** collision.\n\n| Collision | Momentum | Kinetic energy |\n|---|---|---|\n| perfectly elastic | conserved | conserved |\n| inelastic | conserved | not conserved |\n\nFor a perfectly elastic collision, **relative speed of approach = relative speed of separation**."
      },
      {
        "title": "Free-body diagrams, connected bodies and momentum in two dimensions",
        "body": "**Free-body diagrams** show all the forces on **one** object, each as an arrow from the object, labelled (weight W, normal contact force R, tension T, friction F, drag D). Then apply ΣF = ma along each direction.\n\n**Lifts.** For a person of mass m standing on scales in a lift with upward acceleration a: R − mg = ma, so **R = m(g + a)**. Accelerating upwards (or slowing while moving down) the scales read more; accelerating downwards they read less; in free fall R = 0.\n\n**Connected objects** (a car towing a trailer, or two blocks joined by a string): treat the whole system to find the acceleration, then one object alone to find the tension.\n\n**Mass and weight in fields.** Weight is the effect of a gravitational field on a mass: W = mg. A 70 kg astronaut has a weight of about 690 N on Earth but only about 110 N on the Moon (g ≈ 1.6 N kg⁻¹); the mass is the same everywhere.\n\n**Momentum in two dimensions.** Momentum is a vector, so it is conserved **separately in each direction**. Resolve each momentum into components (for example east and north), add the components, then recombine with Pythagoras.\n\n**Explosions and recoil.** If objects start at rest, the total momentum is zero before and after: they move apart in opposite directions with **equal and opposite momenta**. Kinetic energy is not conserved: it increases, coming from stored chemical or elastic energy.\n\n**Force from a stream:** for a fluid hitting a wall, F = (mass per second) × (change in velocity)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a lift.** A 60 kg person stands on scales in a lift accelerating upwards at 1.5 m s⁻².\n- R − mg = ma → R = 60 × (9.81 + 1.5) = **679 N**. At rest the reading would be 589 N.\n\n**Example 2: a car and trailer.** A 1000 kg car pulls a 400 kg trailer with a driving force of 2100 N. Ignore resistive forces.\n- Whole system: a = 2100 ÷ 1400 = **1.5 m s⁻²**.\n- Trailer alone: T = 400 × 1.5 = **600 N**.\n\n**Example 3: recoil.** Two trolleys (0.50 kg and 0.30 kg) at rest are pushed apart by a spring. The 0.50 kg trolley moves off at 1.2 m s⁻¹.\n- 0 = 0.50 × 1.2 − 0.30v → v = **2.0 m s⁻¹** in the opposite direction.\n- Kinetic energy gained = ½ × 0.50 × 1.44 + ½ × 0.30 × 4.0 = 0.36 + 0.60 = **0.96 J**, from the spring's elastic energy.\n\n**Example 4: a two-dimensional collision.** A 2.0 kg puck moving east at 3.0 m s⁻¹ hits a 1.0 kg puck moving north at 6.0 m s⁻¹, and they stick together.\n- East: 2.0 × 3.0 = 6.0 N s. North: 1.0 × 6.0 = 6.0 N s.\n- Total momentum = √(6.0² + 6.0²) = 8.5 N s at 45° north of east.\n- v = 8.5 ÷ 3.0 = **2.8 m s⁻¹ at 45° north of east**.\n- KE before = 9 + 18 = 27 J; after = ½ × 3.0 × 8.0 = 12 J. 15 J is transferred to heat and sound."
      },
      {
        "title": "Common mistakes",
        "body": "- **Putting both forces of a third-law pair on one free-body diagram.** Third-law pairs act on **different** objects, so they never cancel each other.\n- **Calling weight and the normal contact force a third-law pair.** They act on the same object and are different types of force.\n- **Forgetting the direction of momentum:** a rebound changes the sign of the velocity, so Δp is the sum of the speeds times the mass.\n- **Assuming kinetic energy is conserved** without checking: only perfectly elastic collisions conserve it.\n- **Using the driving force alone** as the resultant force when resistive forces act.\n- **Adding 2D momenta as plain numbers** instead of as vectors.\n\n**Exam tips**\n\n- State the principle you use (\"total momentum before = total momentum after, as no external force acts\") before the numbers.\n- Draw a \"before\" and \"after\" sketch with a positive direction marked.\n- When asked to state Newton's laws, use the precise wording, including \"resultant force\" and \"rate of change of momentum\"."
      }
    ],
    "facts": [
      {
        "name": "Newton's second law",
        "note": "Resultant force = rate of change of momentum; F = ma for constant mass."
      },
      {
        "name": "Momentum",
        "note": "p = mv, a vector, unit kg m s⁻¹ or N s."
      },
      {
        "name": "Impulse",
        "note": "FΔt = Δp, the area under a force–time graph."
      },
      {
        "name": "Conservation of momentum",
        "note": "In a closed system total momentum is constant; kinetic energy is also conserved only in perfectly elastic collisions."
      },
      {
        "name": "Lift equation",
        "note": "R − mg = ma: scales read m(g + a) accelerating up, m(g − a) accelerating down."
      },
      {
        "name": "Momentum in 2D",
        "note": "Conserved separately in each perpendicular direction; recombine with Pythagoras."
      },
      {
        "name": "Force from a fluid stream",
        "note": "F = (mass per second) × change in velocity."
      }
    ],
    "quiz": [
      {
        "q": "Momentum of a 0.5 kg ball moving at 8 m s⁻¹?",
        "options": [
          "4 kg m s⁻¹",
          "16 kg m s⁻¹",
          "32 kg m s⁻¹",
          "2 kg m s⁻¹"
        ],
        "answer": 0,
        "why": "p = mv = 0.5 × 8 = 4 kg m s⁻¹."
      },
      {
        "q": "A 0.2 kg ball hits a wall at 10 m s⁻¹ and rebounds at 8 m s⁻¹; contact lasts 0.05 s. Average force?",
        "options": [
          "8 N",
          "40 N",
          "72 N",
          "3.6 N"
        ],
        "answer": 2,
        "why": "Δp = 0.2 × 18 = 3.6 N s; F = 3.6 ÷ 0.05 = 72 N."
      },
      {
        "q": "In a perfectly elastic collision, what is conserved?",
        "options": [
          "Momentum only",
          "Kinetic energy only",
          "Neither",
          "Both momentum and kinetic energy"
        ],
        "answer": 3,
        "why": "Momentum is always conserved in a closed system; elastic means kinetic energy is too."
      },
      {
        "q": "A falling object reaches terminal velocity when:",
        "options": [
          "air resistance is zero",
          "drag equals weight",
          "its acceleration equals g",
          "its weight is zero"
        ],
        "answer": 1,
        "why": "Drag balances weight, so the resultant force and acceleration are zero."
      },
      {
        "q": "A 60 kg person stands on scales in a lift accelerating upwards at 1.5 m s⁻². What do the scales read? (g = 9.81 m s⁻²)",
        "options": [
          "679 N",
          "589 N",
          "499 N",
          "90 N"
        ],
        "answer": 0,
        "why": "R = m(g + a) = 60 × 11.31 ≈ 679 N."
      },
      {
        "q": "A 1000 kg car pulls a 400 kg trailer with a 2100 N driving force (no resistance). What is the tension in the tow bar?",
        "options": [
          "2100 N",
          "600 N",
          "1500 N",
          "840 N"
        ],
        "answer": 1,
        "why": "a = 2100 ÷ 1400 = 1.5 m s⁻², and the trailer needs 400 × 1.5 = 600 N."
      },
      {
        "q": "Trolleys of 0.50 kg and 0.30 kg are pushed apart from rest. The 0.50 kg one moves at 1.2 m s⁻¹. What is the other's speed?",
        "options": [
          "1.2 m s⁻¹",
          "0.72 m s⁻¹",
          "2.0 m s⁻¹",
          "3.2 m s⁻¹"
        ],
        "answer": 2,
        "why": "Momenta are equal and opposite: 0.50 × 1.2 = 0.30v gives v = 2.0 m s⁻¹."
      },
      {
        "q": "A hose sends 2.0 kg of water per second at 15 m s⁻¹ onto a wall, where it stops. What force does it exert?",
        "options": [
          "7.5 N",
          "15 N",
          "225 N",
          "30 N"
        ],
        "answer": 3,
        "why": "F = (mass per second) × Δv = 2.0 × 15 = 30 N."
      },
      {
        "q": "The Earth pulls a book down. What is the Newton's third law partner of this force?",
        "options": [
          "The book's gravitational pull on the Earth",
          "The table's normal contact force on the book",
          "The book's push on the table",
          "Air resistance on the book"
        ],
        "answer": 0,
        "why": "Third-law pairs are the same type of force acting on the two different objects."
      },
      {
        "q": "A body has momentum 6.0 N s east and 6.0 N s north. What is the size of its total momentum?",
        "options": [
          "12 N s",
          "8.5 N s",
          "6.0 N s",
          "36 N s"
        ],
        "answer": 1,
        "why": "Momentum is a vector: √(6.0² + 6.0²) ≈ 8.5 N s."
      }
    ],
    "written": {
      "prompt": "Trolley A (mass 3.0 kg) moves at 4.0 m s⁻¹ towards trolley B (mass 1.0 kg) at rest. After the collision A moves at 2.0 m s⁻¹ in its original direction. (a) Find the velocity of B after the collision. (b) Show whether the collision is elastic, using kinetic energy. (c) Check your answer using relative speeds.",
      "outline": "(a) Momentum before 3.0 × 4.0 = 12 N s; after 3.0 × 2.0 + 1.0v = 12 → v = 6.0 m s⁻¹ in A's original direction. (b) KE before ½ × 3 × 16 = 24 J; after ½ × 3 × 4 + ½ × 1 × 36 = 6 + 18 = 24 J: equal, so elastic. (c) Approach speed 4.0 m s⁻¹; separation 6.0 − 2.0 = 4.0 m s⁻¹: equal, confirming elastic."
    },
    "cards": [
      [
        "Unit of momentum",
        "kg m s⁻¹ (or N s)"
      ],
      [
        "Newton's second law in momentum form",
        "F = Δp/Δt"
      ],
      [
        "Inelastic collision",
        "Momentum conserved, kinetic energy not conserved."
      ],
      [
        "Newton's third law pairs act on…",
        "different objects, and are of the same type."
      ],
      [
        "Scales in a lift accelerating upwards read…",
        "m(g + a): more than the weight."
      ],
      [
        "Connected bodies: how to find the tension",
        "Whole system for a, then one body alone for T."
      ],
      [
        "Explosion from rest: total momentum after?",
        "Zero; the pieces have equal and opposite momenta."
      ],
      [
        "Weight vs normal force: a third-law pair?",
        "No: they act on the same object and are different types."
      ]
    ],
    "practice": [
      {
        "prompt": "A 1200 kg car moving at 20 m s⁻¹ brakes uniformly to rest in 4.0 s. (a) Calculate the deceleration and the braking force. (b) Calculate the change in momentum and show that it equals the impulse. (c) Calculate the braking distance.",
        "outline": "(a) a = 20 ÷ 4.0 = 5.0 m s⁻²; F = 1200 × 5.0 = 6000 N. (b) Δp = 1200 × 20 = 24 000 N s; impulse FΔt = 6000 × 4.0 = 24 000 N s ✓. (c) s = ½(20 + 0) × 4.0 = 40 m. Marks: acceleration, F = ma, momentum change, impulse, distance."
      },
      {
        "prompt": "On an air-hockey table a 2.0 kg puck moving east at 3.0 m s⁻¹ collides with a 1.0 kg puck moving north at 6.0 m s⁻¹. They stick together. (a) Calculate the east and north components of the total momentum. (b) Calculate the speed and direction of the combined pucks. (c) Calculate the kinetic energy lost. (d) State, with a reason, whether the collision is elastic.",
        "outline": "(a) East 6.0 N s; north 6.0 N s. (b) p = √72 ≈ 8.5 N s; v = 8.49 ÷ 3.0 ≈ 2.8 m s⁻¹ at 45° north of east. (c) Before: 9.0 + 18 = 27 J; after: ½ × 3.0 × 2.83² = 12 J; loss 15 J. (d) Inelastic: kinetic energy is not conserved (momentum still is). Marks: components, Pythagoras, angle, both KE values, conclusion with reason."
      }
    ]
  },
  {
    "id": "forces-equilibrium",
    "grade": 12,
    "title": "Forces, moments and equilibrium",
    "summary": "Moments, couples and torque, the conditions for equilibrium, resolving forces, and pressure and upthrust in fluids.",
    "sections": [
      {
        "title": "Moments, couples and equilibrium",
        "body": "The **moment** of a force about a point = force × **perpendicular distance** from the point to the line of action (unit N m).\n\nA **couple** is a pair of equal, opposite, parallel forces that do not act along the same line. Its **torque** = one force × perpendicular distance between them. A couple turns but does not move the object along.\n\nThe **centre of gravity** is the point where the whole weight seems to act; for a uniform beam it is at the middle.\n\nAn object is in **equilibrium** when:\n1. the **resultant force is zero**, and\n2. the **resultant moment about any point is zero** (principle of moments).\n\n**Example:** a uniform 3.0 m beam of weight 120 N rests on supports at each end. Zoé (300 N) stands 1.0 m from the left end.\nMoments about the left support: R × 3.0 = 120 × 1.5 + 300 × 1.0 = 480, so **R(right) = 160 N**.\nForces: R(left) = 420 − 160 = **260 N**.\n\n**Tip:** take moments about the point where an unknown force acts; that force then has zero moment."
      },
      {
        "title": "Resolving forces and fluids",
        "body": "**Resolving:** a 50 N force at 30° above the horizontal has horizontal component 50 cos 30° = **43.3 N** and vertical component 50 sin 30° = **25 N**.\n\nFor three forces in equilibrium, the vectors form a **closed triangle**. Alternatively resolve in two perpendicular directions and set each sum to zero.\n\n**Density** ρ = m/V.\n\n**Pressure** p = F/A (unit Pa = N m⁻²). In a fluid the pressure due to depth h is **Δp = ρgh**.\n\nExample: at 5.0 m below the surface of fresh water, Δp = 1000 × 9.81 × 5.0 = **4.9 × 10⁴ Pa** (on top of atmospheric pressure).\n\n**Upthrust** comes from the pressure difference between the bottom and top of a submerged object:\n\n**upthrust = ρgV** (the weight of fluid displaced).\n\nExample: a 0.0020 m³ block fully submerged in sea water (ρ ≈ 1030 kg m⁻³) feels about **20 N** of upthrust. An object floats when upthrust equals its weight, which is why a boat sits higher in the denser sea water of a lagoon than in a freshwater reservoir."
      },
      {
        "title": "Hinged beams, slopes and floating",
        "body": "**Hinge (pivot) forces.** A hinge can push or pull in any direction, so treat its force as two unknown components, horizontal and vertical. Take moments about the hinge first: both hinge components then disappear from the equation.\n\n**Objects on a slope.** Resolve the weight mg **parallel** and **perpendicular** to a slope of angle θ:\n- down the slope: **mg sin θ**\n- into the slope: **mg cos θ**, balanced by the normal contact force R\n\nIf the object is at rest, friction up the slope equals mg sin θ.\n\n**Strings at angles.** For a picture of weight W hanging from two strings, each at angle θ to the horizontal, the vertical components support the weight: **2T sin θ = W**. The shallower the strings, the larger the tension, which is why a washing line can never be pulled perfectly straight.\n\n**Floating.** A floating object displaces its own weight of liquid. For a uniform block,\n\n**fraction submerged = density of object ÷ density of liquid**\n\nA block of wood of density 600 kg m⁻³ floats in fresh water with **0.60** of its volume under the surface.\n\n**Stability.** An object topples when the line of action of its weight passes outside its base. A low centre of gravity and a wide base make objects (and buses, and racing cars) more stable."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a picture on two strings.** A 20 N picture hangs from two strings, each at 30° to the horizontal.\n- 2T sin 30° = 20 → T = **20 N**.\n\n**Example 2: a hinged beam held by a cable.** A uniform beam 4.0 m long, weight 200 N, is hinged to a wall and held horizontal by a cable from its far end at 30° to the beam.\n- Moments about the hinge: T sin 30° × 4.0 = 200 × 2.0, so T = **200 N**.\n- Horizontal: hinge force = T cos 30° = **173 N** (towards the wall).\n- Vertical: hinge force = 200 − T sin 30° = 200 − 100 = **100 N** upwards.\n\n**Example 3: a block on a slope.** A 5.0 kg block rests on a slope at 25°.\n- Down the slope: 5.0 × 9.81 × sin 25° = 20.7 N, so friction = **20.7 N** up the slope.\n- Normal contact force: 5.0 × 9.81 × cos 25° = **44.5 N**.\n\n**Example 4: density.** An object of mass 0.20 kg has volume 8.0 × 10⁻⁵ m³.\n- ρ = 0.20 ÷ 8.0 × 10⁻⁵ = **2500 kg m⁻³**. It sinks in water (1000 kg m⁻³)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using the distance along the beam** when the force is at an angle; you need the **perpendicular** distance (or the perpendicular component of the force).\n- **Forgetting the beam's own weight**, which acts at its centre of gravity.\n- **Swapping sin and cos on a slope.** Check with θ = 0: on flat ground the component down the slope must be zero, so it is mg sin θ.\n- **Taking moments about a point and then forgetting forces that act through it** have zero moment there.\n- **Using ρgh for the total pressure** when atmospheric pressure also acts on the surface.\n- **Treating upthrust as depending on the object's density**; it depends on the **fluid's** density and the volume submerged.\n\n**Exam tips**\n\n- Draw the free-body diagram first, with every force labelled.\n- Choose the pivot point to eliminate the force you know least about.\n- \"State the principle of moments\": for equilibrium, the sum of clockwise moments about a point equals the sum of anticlockwise moments about the same point."
      }
    ],
    "facts": [
      {
        "name": "Moment",
        "note": "Force × perpendicular distance from the pivot to the line of action (N m)."
      },
      {
        "name": "Torque of a couple",
        "note": "One force × perpendicular distance between the two forces."
      },
      {
        "name": "Equilibrium",
        "note": "Resultant force = 0 and resultant moment about any point = 0."
      },
      {
        "name": "Pressure in a fluid",
        "note": "Δp = ρgh."
      },
      {
        "name": "Upthrust",
        "note": "ρgV, equal to the weight of fluid displaced."
      },
      {
        "name": "Weight on a slope",
        "note": "Component down the slope mg sin θ; component into the slope mg cos θ."
      },
      {
        "name": "Floating",
        "note": "A floating object displaces its own weight of fluid; fraction submerged = ρ(object)/ρ(fluid)."
      }
    ],
    "quiz": [
      {
        "q": "A 40 N force acts 0.25 m from a pivot, at right angles. Its moment is:",
        "options": [
          "160 N m",
          "10 N m",
          "0.1 N m",
          "40 N m"
        ],
        "answer": 1,
        "why": "40 × 0.25 = 10 N m."
      },
      {
        "q": "The conditions for equilibrium are:",
        "options": [
          "resultant force zero only",
          "resultant moment zero only",
          "resultant force and resultant moment both zero",
          "velocity zero"
        ],
        "answer": 2,
        "why": "Both are needed: no linear acceleration and no turning."
      },
      {
        "q": "A couple has forces of 15 N, 0.40 m apart. Its torque is:",
        "options": [
          "12 N m",
          "3 N m",
          "37.5 N m",
          "6 N m"
        ],
        "answer": 3,
        "why": "Torque = 15 × 0.40 = 6.0 N m."
      },
      {
        "q": "Extra pressure at 5.0 m depth in water (ρ = 1000 kg m⁻³)?",
        "options": [
          "4.9 × 10⁴ Pa",
          "5.0 × 10³ Pa",
          "4.9 × 10³ Pa",
          "2.0 × 10² Pa"
        ],
        "answer": 0,
        "why": "ρgh = 1000 × 9.81 × 5.0 ≈ 4.9 × 10⁴ Pa."
      },
      {
        "q": "A 20 N picture hangs from two strings, each at 30° to the horizontal. What is the tension in each string?",
        "options": [
          "10 N",
          "40 N",
          "20 N",
          "11.5 N"
        ],
        "answer": 2,
        "why": "2T sin 30° = 20, so T = 20 N."
      },
      {
        "q": "A 5.0 kg block rests on a 25° slope. What is the normal contact force? (g = 9.81 m s⁻²)",
        "options": [
          "20.7 N",
          "49.1 N",
          "5.0 N",
          "44.5 N"
        ],
        "answer": 3,
        "why": "R = mg cos θ = 49.05 × cos 25° ≈ 44.5 N."
      },
      {
        "q": "Wood of density 600 kg m⁻³ floats in water of density 1000 kg m⁻³. What fraction of it is submerged?",
        "options": [
          "0.60",
          "0.40",
          "1.67",
          "0.36"
        ],
        "answer": 0,
        "why": "Fraction submerged = 600 ÷ 1000 = 0.60."
      },
      {
        "q": "A uniform 4.0 m beam of weight 200 N is hinged at a wall and held horizontal by a cable from its far end at 30° to the beam. What is the tension?",
        "options": [
          "100 N",
          "200 N",
          "400 N",
          "115 N"
        ],
        "answer": 1,
        "why": "Moments about the hinge: T sin 30° × 4.0 = 200 × 2.0, so T = 200 N."
      },
      {
        "q": "What is the centre of gravity of an object?",
        "options": [
          "The point where most of its mass is",
          "Always the geometric centre",
          "The point where its whole weight can be taken to act",
          "The point where it touches the ground"
        ],
        "answer": 2,
        "why": "That is the definition; it is at the geometric centre only for uniform, symmetric objects."
      },
      {
        "q": "An object has mass 0.20 kg and volume 8.0 × 10⁻⁵ m³. What is its density?",
        "options": [
          "1.6 × 10⁻⁵ kg m⁻³",
          "400 kg m⁻³",
          "0.0025 kg m⁻³",
          "2500 kg m⁻³"
        ],
        "answer": 3,
        "why": "ρ = m/V = 0.20 ÷ 8.0 × 10⁻⁵ = 2500 kg m⁻³."
      }
    ],
    "written": {
      "prompt": "A uniform beam AB is 2.0 m long and weighs 80 N. It hangs horizontally from two vertical ropes, one at A and one at B. A load of 120 N hangs 0.50 m from A. (a) State the two conditions for equilibrium. (b) Find the tension in each rope.",
      "outline": "(a) Resultant force zero; resultant moment about any point zero. (b) Moments about A: T(B) × 2.0 = 80 × 1.0 + 120 × 0.50 = 140 → T(B) = 70 N. Vertical forces: T(A) + T(B) = 200 → T(A) = 130 N. Beam weight acts at its centre (1.0 m)."
    },
    "cards": [
      [
        "Moment of a force",
        "Force × perpendicular distance to the pivot."
      ],
      [
        "Pressure due to a fluid column",
        "ρgh"
      ],
      [
        "Upthrust equals…",
        "the weight of fluid displaced (ρgV)."
      ],
      [
        "Three forces in equilibrium form…",
        "a closed triangle of vectors."
      ],
      [
        "Component of weight into a slope",
        "mg cos θ"
      ],
      [
        "Best point to take moments about",
        "Where an unknown force acts, so its moment is zero."
      ],
      [
        "A hinge force has…",
        "two unknown components: horizontal and vertical."
      ],
      [
        "When does an object topple?",
        "When the line of action of its weight passes outside its base."
      ]
    ],
    "practice": [
      {
        "prompt": "A uniform see-saw is pivoted at its centre. Zoé, weight 300 N, sits 1.5 m from the pivot. (a) Where must Arnaud, weight 450 N, sit to balance the see-saw? (b) Calculate the upward force of the pivot on the see-saw if the see-saw itself weighs 200 N.",
        "outline": "(a) 300 × 1.5 = 450 × d → d = 1.0 m on the other side. (b) Resultant force zero: 300 + 450 + 200 = 950 N upwards. Marks: principle of moments, distance, sum of forces including the see-saw's weight."
      },
      {
        "prompt": "A uniform beam 3.0 m long and of weight 150 N is hinged to a wall at one end. A load of 300 N hangs from the other end. The beam is held horizontal by a cable attached to its far end, at 40° to the beam. (a) Calculate the tension in the cable. (b) Calculate the horizontal and vertical components of the force from the hinge on the beam. (c) Calculate the size of the hinge force.",
        "outline": "(a) Moments about the hinge: T sin 40° × 3.0 = 150 × 1.5 + 300 × 3.0 = 1125 → T sin 40° = 375 → T ≈ 583 N. (b) Horizontal: T cos 40° ≈ 447 N (towards the wall). Vertical: 450 − 375 = 75 N upwards. (c) √(447² + 75²) ≈ 453 N. Marks: moments with perpendicular component, both weights, tension, each component, resultant."
      }
    ]
  },
  {
    "id": "work-energy-as",
    "grade": 12,
    "title": "Work, energy and power",
    "summary": "Work done by a force, kinetic and gravitational potential energy, conservation of energy, power and efficiency.",
    "sections": [
      {
        "title": "Work and energy",
        "body": "**Work done** W = Fs cos θ, where θ is the angle between the force and the displacement. Unit: joule (J). No work is done if the force is perpendicular to the motion.\n\n**Kinetic energy:** Eₖ = ½mv². (It can be derived from W = Fs and v² = u² + 2as.)\n\n**Gravitational potential energy change:** ΔEₚ = mgΔh, valid near the Earth's surface where g is constant.\n\n**Conservation of energy:** energy cannot be created or destroyed, only transferred.\n\n**Example:** a stone dropped from 20 m (no air resistance).\nmgh = ½mv², so v = √(2gh) = √(2 × 9.81 × 20) = **19.8 m s⁻¹**. Mass cancels.\n\n**With resistive forces:** loss in Eₚ = gain in Eₖ + work done against friction.\n\n**Example:** a 50 kg child slides down a 4.0 m high slide and reaches 7.0 m s⁻¹.\nEₚ lost = 50 × 9.81 × 4.0 = 1962 J; Eₖ gained = ½ × 50 × 49 = 1225 J.\nWork against friction = **737 J**.\n\nWork done in stretching or compressing an object is the area under the force–extension graph."
      },
      {
        "title": "Power and efficiency",
        "body": "**Power** is the rate of doing work: **P = W/t** (unit watt, W = J s⁻¹).\n\nFor a force moving an object at constant speed: **P = Fv**.\n\n**Example:** a car travels at a steady 25 m s⁻¹ against resistive forces of 800 N. The driving force is 800 N, so P = 800 × 25 = **20 kW**.\n\n**Efficiency** = useful energy (or power) output ÷ total input × 100%.\n\n**Example:** a lift raises 500 kg through 12 m in 20 s.\nUseful work = 500 × 9.81 × 12 = 58 860 J. Useful power = 58 860 ÷ 20 ≈ **2.9 kW**.\nIf the motor is 60% efficient, input power ≈ 2.9 ÷ 0.60 ≈ **4.9 kW**.\n\n| Quantity | Formula | Unit |\n|---|---|---|\n| work | Fs cos θ | J |\n| kinetic energy | ½mv² | J |\n| GPE change | mgΔh | J |\n| power | W/t or Fv | W |\n\nWasted energy usually ends up as **thermal energy** in the surroundings."
      },
      {
        "title": "Deriving the formulas and work done by a gas",
        "body": "You must be able to **derive** the two energy formulas.\n\n**Kinetic energy.** A constant resultant force F accelerates a mass m from rest to speed v over a distance s. Work done W = Fs = (ma)s. From v² = u² + 2as with u = 0, as = v²/2. So W = m × v²/2 = **½mv²**, which is the kinetic energy gained.\n\n**Gravitational potential energy.** Lifting a mass m at constant speed through a height Δh needs a force equal to its weight mg. Work done = force × distance = **mgΔh**, stored as GPE. This only applies where g is constant, close to the Earth's surface.\n\n**Work done by an expanding gas.** A gas at constant pressure p pushes a piston of area A through a distance d. Force = pA, so W = pAd = **pΔV**, where ΔV is the change in volume. When a gas is compressed, work is done **on** it.\n\n**Energy on a slope with friction.** For an object sliding down a slope:\n\n**loss of GPE = gain of KE + work done against friction**\n\nand for a vehicle driving up a slope at constant speed, the engine's work goes into GPE and into work against resistive forces.\n\n**Maximum speed of a vehicle.** The engine's power is limited. At top speed the driving force equals the resistive force, so **v(max) = P(max) ÷ resistive force**. At a lower speed the same power gives a larger driving force (F = P/v), so the vehicle can still accelerate."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a water-slide.** A 60 kg child goes down a water-slide with a vertical drop of 12 m.\n- With no friction: v = √(2gh) = √(2 × 9.81 × 12) = **15.3 m s⁻¹**.\n- In fact the child reaches 12 m s⁻¹. GPE lost = 60 × 9.81 × 12 = 7063 J; KE gained = ½ × 60 × 144 = 4320 J.\n- Work against friction = **2743 J**. If the slide is 40 m long, the average friction force = 2743 ÷ 40 ≈ **69 N**.\n\n**Example 2: a gas.** A gas expands by 2.0 × 10⁻⁴ m³ at a constant pressure of 1.0 × 10⁵ Pa.\n- W = pΔV = 1.0 × 10⁵ × 2.0 × 10⁻⁴ = **20 J** done by the gas.\n\n**Example 3: top speed and acceleration.** A 1000 kg car has a maximum power of 45 kW.\n- Resistive forces at top speed are 1500 N, so v(max) = 45 000 ÷ 1500 = **30 m s⁻¹**.\n- At 20 m s⁻¹ the resistive forces are 900 N. Driving force = 45 000 ÷ 20 = 2250 N; resultant = 1350 N; a = **1.35 m s⁻²**.\n\n**Example 4: a cyclist on a hill road.** A cyclist and bike (80 kg in total) climb 50 m of height in 2.0 minutes at steady speed. Ignoring resistance:\n- GPE gained = 80 × 9.81 × 50 = 39 240 J.\n- Average useful power = 39 240 ÷ 120 ≈ **327 W**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using W = Fs when the force is at an angle**: use the component along the motion, Fs cos θ.\n- **Forgetting to square v** in ½mv², or squaring the ½.\n- **Using P = Fv with the resultant force**; P = Fv uses the **driving** force from the engine.\n- **Leaving out work against friction** in energy conservation.\n- **Writing efficiency over 100%**, which means input and output have been swapped.\n- **Mixing kJ and J**, or minutes and seconds, in power calculations.\n\n**Exam tips**\n\n- \"Derive\" means start from definitions (W = Fs, F = ma) and a suvat equation; show each line.\n- State energy conservation in words before using it: \"loss in GPE = gain in KE + work done against friction\".\n- Check whether \"power\" means input or useful output in the question."
      }
    ],
    "facts": [
      {
        "name": "Work done",
        "note": "W = Fs cos θ, θ between force and displacement."
      },
      {
        "name": "Kinetic and potential energy",
        "note": "Eₖ = ½mv²; ΔEₚ = mgΔh."
      },
      {
        "name": "Power",
        "note": "P = W/t = Fv."
      },
      {
        "name": "Efficiency",
        "note": "Useful output ÷ total input × 100%."
      },
      {
        "name": "Work done by a gas",
        "note": "W = pΔV at constant pressure."
      },
      {
        "name": "Maximum speed",
        "note": "At top speed the driving force equals the resistive force: v(max) = P(max) ÷ resistance."
      }
    ],
    "quiz": [
      {
        "q": "A 20 N force moves an object 5 m; the force is at 60° to the motion. Work done?",
        "options": [
          "100 J",
          "50 J",
          "86.6 J",
          "25 J"
        ],
        "answer": 1,
        "why": "W = 20 × 5 × cos 60° = 100 × 0.5 = 50 J."
      },
      {
        "q": "Kinetic energy of a 2.0 kg object at 3.0 m s⁻¹?",
        "options": [
          "6 J",
          "18 J",
          "3 J",
          "9 J"
        ],
        "answer": 3,
        "why": "½ × 2.0 × 3.0² = 9 J."
      },
      {
        "q": "A car needs a 1500 N driving force to keep a steady 20 m s⁻¹. Its output power is:",
        "options": [
          "30 kW",
          "75 kW",
          "1.5 kW",
          "3.0 kW"
        ],
        "answer": 0,
        "why": "P = Fv = 1500 × 20 = 30 000 W."
      },
      {
        "q": "A motor takes in 400 J and does 300 J of useful work. Its efficiency is:",
        "options": [
          "25%",
          "133%",
          "75%",
          "70%"
        ],
        "answer": 2,
        "why": "300 ÷ 400 = 0.75 = 75%."
      },
      {
        "q": "A gas expands by 2.0 × 10⁻⁴ m³ at a constant pressure of 1.0 × 10⁵ Pa. How much work does it do?",
        "options": [
          "20 J",
          "2.0 × 10⁹ J",
          "5.0 × 10⁸ J",
          "0.20 J"
        ],
        "answer": 0,
        "why": "W = pΔV = 1.0 × 10⁵ × 2.0 × 10⁻⁴ = 20 J."
      },
      {
        "q": "A car's maximum power is 45 kW and resistive forces at top speed are 1500 N. What is its top speed?",
        "options": [
          "67.5 m s⁻¹",
          "30 m s⁻¹",
          "3.0 m s⁻¹",
          "0.033 m s⁻¹"
        ],
        "answer": 1,
        "why": "At top speed P = Fv with F = 1500 N, so v = 45 000 ÷ 1500 = 30 m s⁻¹."
      },
      {
        "q": "What speed does an object reach after falling 12 m from rest with no friction? (g = 9.81 m s⁻²)",
        "options": [
          "235 m s⁻¹",
          "10.8 m s⁻¹",
          "15.3 m s⁻¹",
          "118 m s⁻¹"
        ],
        "answer": 2,
        "why": "v = √(2gh) = √(2 × 9.81 × 12) ≈ 15.3 m s⁻¹."
      },
      {
        "q": "A force acts at right angles to an object's motion. How much work does it do?",
        "options": [
          "Fs",
          "Its maximum possible",
          "−Fs",
          "Zero"
        ],
        "answer": 3,
        "why": "W = Fs cos 90° = 0."
      },
      {
        "q": "The speed of a ball doubles. What happens to its kinetic energy?",
        "options": [
          "It is multiplied by 4",
          "It doubles",
          "It halves",
          "It is unchanged"
        ],
        "answer": 0,
        "why": "Eₖ = ½mv², so doubling v multiplies Eₖ by 2² = 4."
      },
      {
        "q": "A cyclist and bike (80 kg) gain 50 m in height in 120 s. What is the useful power? (g = 9.81 m s⁻²)",
        "options": [
          "33 W",
          "327 W",
          "39 kW",
          "3270 W"
        ],
        "answer": 1,
        "why": "mgh ÷ t = 80 × 9.81 × 50 ÷ 120 ≈ 327 W."
      }
    ],
    "written": {
      "prompt": "A pump on a farm lifts 300 kg of water through a height of 5.0 m every 60 s. (a) Calculate the gain in gravitational potential energy of the water each minute. (b) Calculate the useful output power. (c) The pump is 70% efficient. Calculate its input power. (d) State where the wasted energy goes.",
      "outline": "(a) mgh = 300 × 9.81 × 5.0 = 14 715 J ≈ 1.47 × 10⁴ J. (b) 14 715 ÷ 60 ≈ 245 W. (c) 245 ÷ 0.70 ≈ 350 W. (d) Mostly thermal energy (heating of motor, pump and water through friction) and some sound."
    },
    "cards": [
      [
        "Work done formula",
        "W = Fs cos θ"
      ],
      [
        "Power with force and velocity",
        "P = Fv"
      ],
      [
        "Kinetic energy",
        "½mv²"
      ],
      [
        "Unit of power",
        "watt (W) = J s⁻¹"
      ],
      [
        "Derivation of ½mv²",
        "W = Fs = mas, and as = v²/2 from v² = u² + 2as."
      ],
      [
        "Work done by a gas at constant pressure",
        "pΔV"
      ],
      [
        "At top speed, driving force = …",
        "the total resistive force."
      ],
      [
        "Energy on a rough slope",
        "Loss of GPE = gain of KE + work done against friction."
      ]
    ],
    "practice": [
      {
        "prompt": "A 0.50 kg ball is thrown vertically upwards at 12 m s⁻¹. (a) Calculate its initial kinetic energy. (b) Ignoring air resistance, calculate the maximum height it reaches. (c) In fact it reaches 6.5 m. Calculate the work done against air resistance on the way up.",
        "outline": "(a) ½ × 0.50 × 12² = 36 J. (b) mgh = 36 → h = 36 ÷ (0.50 × 9.81) ≈ 7.3 m. (c) GPE at 6.5 m = 0.50 × 9.81 × 6.5 ≈ 31.9 J; work against air resistance = 36 − 31.9 ≈ 4.1 J. Marks: KE, energy conservation, GPE, difference."
      },
      {
        "prompt": "A car of mass 1000 kg has a maximum engine power of 45 kW. (a) At its top speed on a level road the resistive forces are 1500 N. Calculate the top speed. (b) At 20 m s⁻¹ the resistive forces are 900 N. Calculate the maximum acceleration at this speed. (c) The car climbs a hill with sin θ = 0.10 at a steady 15 m s⁻¹, against resistive forces of 500 N. Calculate the engine's output power.",
        "outline": "(a) v = P/F = 45 000 ÷ 1500 = 30 m s⁻¹. (b) Driving force = 45 000 ÷ 20 = 2250 N; resultant = 2250 − 900 = 1350 N; a = 1.35 m s⁻². (c) Driving force = mg sin θ + resistance = 1000 × 9.81 × 0.10 + 500 = 1481 N; P = Fv = 1481 × 15 ≈ 22 kW. Marks: P = Fv at top speed, F = P/v, resultant force, F = ma, component of weight, power."
      }
    ]
  },
  {
    "id": "deformation",
    "grade": 12,
    "title": "Deformation of solids",
    "summary": "Hooke's law, stress, strain and the Young modulus, elastic and plastic behaviour, and the energy stored in a stretched material.",
    "sections": [
      {
        "title": "Hooke's law and the Young modulus",
        "body": "**Hooke's law:** up to the **limit of proportionality**, extension is proportional to load: **F = kx**, where k is the spring constant (N m⁻¹).\n\nA spring with k = 200 N m⁻¹ stretched 0.05 m needs 10 N.\n\nTo compare **materials** rather than particular wires, use:\n- **stress** σ = F/A (Pa)\n- **strain** ε = x/L (no unit)\n- **Young modulus** E = stress ÷ strain (Pa)\n\n**Example:** a wire 2.0 m long with cross-section 1.0 × 10⁻⁶ m² stretches 1.0 mm under 100 N.\nStress = 100 ÷ 1.0 × 10⁻⁶ = 1.0 × 10⁸ Pa.\nStrain = 1.0 × 10⁻³ ÷ 2.0 = 5.0 × 10⁻⁴.\nE = **2.0 × 10¹¹ Pa** (typical of steel).\n\n**Measuring E:** hang loads on a long thin wire, measure extension with a vernier scale against a reference wire, and the diameter with a micrometer at several places. Plot stress against strain; the gradient of the straight part is E. Wear eye protection in case the wire snaps."
      },
      {
        "title": "Elastic, plastic and stored energy",
        "body": "**Elastic deformation:** the material returns to its original shape when the load is removed.\n**Plastic deformation:** it is permanently stretched; this begins beyond the **elastic limit**.\n\nOn a force–extension graph:\n- straight line: Hooke's law obeyed\n- limit of proportionality: the line starts to curve\n- elastic limit: beyond it, permanent extension\n- breaking point: the wire snaps\n\n**Ductile** materials (copper) show a large plastic region; **brittle** materials (glass) break with almost none.\n\n**Elastic potential energy** = area under the force–extension graph. Within Hooke's law:\n\n**E = ½Fx = ½kx²**\n\n**Example:** a spring stretched 0.10 m by a force rising to 20 N stores ½ × 20 × 0.10 = **1.0 J**.\n\nIf a material is loaded beyond its elastic limit, the area under the unloading line is the energy returned; the area between loading and unloading curves is the energy dissipated as heat."
      },
      {
        "title": "Springs in combination and comparing materials",
        "body": "**Tensile and compressive forces.** A pair of forces stretching an object is **tensile** and produces an **extension**; a pair squashing it is **compressive** and produces a **compression**. Hooke's law applies to both.\n\n**Springs in combination** (identical or not):\n- **parallel**: k = k₁ + k₂ (the load is shared, so the system is stiffer)\n- **series**: 1/k = 1/k₁ + 1/k₂ (each spring carries the full load, so the system stretches more)\n\nTwo identical springs of k = 40 N m⁻¹ give 80 N m⁻¹ in parallel and 20 N m⁻¹ in series.\n\n**Stress–strain graphs** compare materials independently of the sample's size:\n\n| Feature | Meaning |\n|---|---|\n| gradient of the straight part | Young modulus (stiffness) |\n| highest stress | ultimate tensile stress (strength) |\n| large plastic region | **ductile** (copper, mild steel) |\n| fracture with no plastic region | **brittle** (glass, cast iron) |\n| large strain, curved loading and unloading lines | **polymeric** (rubber) |\n\n**How dimensions affect extension.** From E = FL/(Ax), the extension is **x = FL/(AE)**. A longer wire stretches more; a thicker wire stretches less. Doubling the **diameter** multiplies the area by 4 and so divides the extension by 4.\n\n**Energy beyond the limit of proportionality** is still the area under the force–extension graph. For a curve, count squares or split it into triangles and rectangles."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: springs.** A 4.0 N load hangs from two identical springs (k = 40 N m⁻¹ each).\n- In series: k = 20 N m⁻¹, so x = 4.0 ÷ 20 = **0.20 m**.\n- In parallel: k = 80 N m⁻¹, so x = 4.0 ÷ 80 = **0.050 m**.\n\n**Example 2: Young modulus from measurements.** A wire 2.5 m long and 0.40 mm in diameter extends by 5.0 mm under a 50 N load.\n- A = π(0.20 × 10⁻³)² = 1.26 × 10⁻⁷ m².\n- Stress = 50 ÷ 1.26 × 10⁻⁷ = 3.98 × 10⁸ Pa.\n- Strain = 5.0 × 10⁻³ ÷ 2.5 = 2.0 × 10⁻³.\n- E = 3.98 × 10⁸ ÷ 2.0 × 10⁻³ = **2.0 × 10¹¹ Pa**: steel.\n\n**Example 3: car suspension.** A 1200 kg car rests on four identical springs, each with k = 5.0 × 10⁴ N m⁻¹.\n- The four springs act in parallel: k = 2.0 × 10⁵ N m⁻¹.\n- Weight = 1200 × 9.81 = 11 772 N, so the compression = 11 772 ÷ 2.0 × 10⁵ = **0.059 m (5.9 cm)**.\n- Energy stored = ½Fx = ½ × 11 772 × 0.0589 ≈ **350 J**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using the diameter as the radius** in A = πr², or forgetting to convert mm to m (0.40 mm = 4.0 × 10⁻⁴ m).\n- **Giving strain a unit:** it is a ratio, so it has none.\n- **Mixing up the limit of proportionality and the elastic limit.** They are close together but not the same point.\n- **Using ½kx² beyond the limit of proportionality**; there you must use the area under the graph.\n- **Using the extended length** instead of the original length in strain.\n- **Swapping the series and parallel spring rules.**\n\n**Exam tips**\n\n- In the Young modulus experiment, explain why the wire is **long and thin**: a larger extension can be measured with a smaller percentage uncertainty.\n- Measure the diameter in several places and orientations and take the mean.\n- Say why a reference (comparison) wire is used: it cancels the effects of temperature changes and the support sagging."
      }
    ],
    "facts": [
      {
        "name": "Hooke's law",
        "note": "F = kx up to the limit of proportionality."
      },
      {
        "name": "Stress and strain",
        "note": "Stress σ = F/A (Pa); strain ε = x/L (no unit)."
      },
      {
        "name": "Young modulus",
        "note": "E = stress ÷ strain = FL/(Ax), unit Pa."
      },
      {
        "name": "Elastic potential energy",
        "note": "Area under force–extension graph; ½Fx = ½kx² while Hooke's law holds."
      },
      {
        "name": "Springs in combination",
        "note": "Parallel: k = k₁ + k₂. Series: 1/k = 1/k₁ + 1/k₂."
      },
      {
        "name": "Extension of a wire",
        "note": "x = FL/(AE): proportional to length, inversely proportional to cross-sectional area."
      },
      {
        "name": "Ductile and brittle",
        "note": "Ductile: large plastic region (copper). Brittle: breaks with little or no plastic deformation (glass)."
      }
    ],
    "quiz": [
      {
        "q": "A spring with k = 200 N m⁻¹ is stretched by 0.05 m. Force needed?",
        "options": [
          "4000 N",
          "10 N",
          "40 N",
          "0.01 N"
        ],
        "answer": 1,
        "why": "F = kx = 200 × 0.05 = 10 N."
      },
      {
        "q": "The unit of the Young modulus is:",
        "options": [
          "N",
          "N m",
          "Pa",
          "no unit"
        ],
        "answer": 2,
        "why": "Stress (Pa) ÷ strain (no unit) gives Pa."
      },
      {
        "q": "A force rising to 20 N stretches a spring 0.10 m (within Hooke's law). Energy stored?",
        "options": [
          "2.0 J",
          "0.5 J",
          "4.0 J",
          "1.0 J"
        ],
        "answer": 3,
        "why": "½Fx = ½ × 20 × 0.10 = 1.0 J."
      },
      {
        "q": "A 3.000 m wire stretches by 1.5 mm. What is the strain?",
        "options": [
          "5.0 × 10⁻⁴",
          "2.0 × 10³",
          "4.5 × 10⁻³",
          "5.0 × 10⁻¹"
        ],
        "answer": 0,
        "why": "1.5 × 10⁻³ ÷ 3.000 = 5.0 × 10⁻⁴."
      },
      {
        "q": "Two identical springs, each with k = 40 N m⁻¹, are joined in parallel. What is the combined spring constant?",
        "options": [
          "20 N m⁻¹",
          "40 N m⁻¹",
          "80 N m⁻¹",
          "1600 N m⁻¹"
        ],
        "answer": 2,
        "why": "In parallel the spring constants add: 40 + 40 = 80 N m⁻¹."
      },
      {
        "q": "The same two springs are joined in series. What is the combined spring constant?",
        "options": [
          "80 N m⁻¹",
          "40 N m⁻¹",
          "10 N m⁻¹",
          "20 N m⁻¹"
        ],
        "answer": 3,
        "why": "1/k = 1/40 + 1/40 = 1/20, so k = 20 N m⁻¹."
      },
      {
        "q": "What does the gradient of the straight part of a stress–strain graph give?",
        "options": [
          "The Young modulus",
          "The spring constant",
          "The breaking stress",
          "The elastic potential energy"
        ],
        "answer": 0,
        "why": "Young modulus = stress ÷ strain, the gradient of the linear region."
      },
      {
        "q": "Which of these materials is brittle?",
        "options": [
          "Copper",
          "Glass",
          "Rubber",
          "Mild steel"
        ],
        "answer": 1,
        "why": "Glass fractures with almost no plastic deformation."
      },
      {
        "q": "A wire is replaced by one of the same material, length and load but twice the diameter. Its extension becomes…",
        "options": [
          "half",
          "double",
          "a quarter",
          "unchanged"
        ],
        "answer": 2,
        "why": "Doubling the diameter quadruples the area, and x = FL/(AE)."
      },
      {
        "q": "A 1200 kg car rests on four springs, each with k = 5.0 × 10⁴ N m⁻¹. How far are they compressed? (g = 9.81 m s⁻²)",
        "options": [
          "24 cm",
          "1.5 cm",
          "59 cm",
          "5.9 cm"
        ],
        "answer": 3,
        "why": "In parallel k = 2.0 × 10⁵ N m⁻¹; x = 11 772 ÷ 2.0 × 10⁵ ≈ 0.059 m."
      }
    ],
    "written": {
      "prompt": "A copper wire of length 1.5 m and cross-sectional area 2.0 × 10⁻⁷ m² supports a load of 30 N. The Young modulus of copper is 1.2 × 10¹¹ Pa. (a) Calculate the stress. (b) Calculate the strain and the extension. (c) Calculate the elastic potential energy stored, assuming Hooke's law holds. (d) Explain the difference between elastic and plastic deformation.",
      "outline": "(a) 30 ÷ 2.0 × 10⁻⁷ = 1.5 × 10⁸ Pa. (b) Strain = 1.5 × 10⁸ ÷ 1.2 × 10¹¹ = 1.25 × 10⁻³; extension = 1.25 × 10⁻³ × 1.5 = 1.875 × 10⁻³ m ≈ 1.9 mm. (c) ½ × 30 × 1.875 × 10⁻³ ≈ 0.028 J. (d) Elastic: returns to original length when load removed; plastic: permanent extension, beyond the elastic limit."
    },
    "cards": [
      [
        "Stress",
        "Force ÷ cross-sectional area (Pa)"
      ],
      [
        "Strain",
        "Extension ÷ original length (no unit)"
      ],
      [
        "Young modulus",
        "Stress ÷ strain"
      ],
      [
        "Elastic potential energy (Hooke's law)",
        "½Fx = ½kx²"
      ],
      [
        "Springs in parallel",
        "k = k₁ + k₂"
      ],
      [
        "Springs in series",
        "1/k = 1/k₁ + 1/k₂"
      ],
      [
        "Why use a long, thin wire to measure E?",
        "It gives a large, measurable extension with a small percentage uncertainty."
      ],
      [
        "Ductile material",
        "Has a large plastic region before breaking (e.g. copper)."
      ]
    ],
    "practice": [
      {
        "prompt": "A spring extends by 0.12 m when a load of 6.0 N hangs from it, and obeys Hooke's law. (a) Calculate the spring constant. (b) Calculate the extension for a 9.0 N load. (c) Calculate the elastic potential energy stored with the 9.0 N load.",
        "outline": "(a) k = 6.0 ÷ 0.12 = 50 N m⁻¹. (b) x = 9.0 ÷ 50 = 0.18 m. (c) ½Fx = ½ × 9.0 × 0.18 = 0.81 J (or ½kx²). Marks: k, extension, energy with unit."
      },
      {
        "prompt": "In an experiment to find the Young modulus of a metal, a wire of original length 2.50 m and diameter 0.40 mm extends by 5.0 mm under a load of 50 N. (a) Calculate the stress, the strain and the Young modulus. (b) The diameter is measured to ± 0.01 mm and the extension to ± 0.1 mm; the length uncertainty is negligible. Estimate the percentage uncertainty in E. (c) Describe how the experiment is carried out and state two precautions.",
        "outline": "(a) A = π(2.0 × 10⁻⁴)² = 1.26 × 10⁻⁷ m²; stress = 3.98 × 10⁸ Pa; strain = 2.0 × 10⁻³; E ≈ 2.0 × 10¹¹ Pa. (b) Diameter 2.5%, so area 5%; extension 2%; total about 7%. (c) Long wire clamped at one end, passing over a pulley or hung vertically beside a reference wire; add loads in steps, read extension with a vernier scale or travelling microscope, measure diameter with a micrometer; plot stress against strain and find the gradient. Precautions (any two): measure diameter at several points; use a reference wire; check the wire returns to its original length (stayed elastic); wear goggles and keep feet clear of the loads. Marks: area, stress, strain, E; doubling the diameter percentage; method; precautions."
      }
    ]
  },
  {
    "id": "waves-as",
    "grade": 12,
    "title": "Waves and superposition",
    "summary": "Progressive waves, intensity, the Doppler effect and polarisation, then superposition: stationary waves, diffraction, interference and the diffraction grating.",
    "sections": [
      {
        "title": "Progressive waves",
        "body": "A progressive wave transfers **energy** without transferring matter.\n\n- **Transverse:** vibrations perpendicular to the direction of travel (light, waves on a string).\n- **Longitudinal:** vibrations parallel to it, with compressions and rarefactions (sound).\n\n**Wave equation: v = fλ**, with f = 1/T. A 50 Hz wave of wavelength 0.40 m travels at 20 m s⁻¹.\n\n**Phase difference** between two points: (distance apart ÷ λ) × 360°.\n\n**Intensity** = power per unit area, and **intensity ∝ amplitude²**: doubling the amplitude makes the wave four times as intense.\n\n**Doppler effect:** a moving source changes the observed frequency:\n**f₀ = fₛ v/(v ± vₛ)** (minus when approaching, plus when receding).\nExample: an ambulance siren of 800 Hz approaches at 20 m s⁻¹ (sound 340 m s⁻¹): f₀ = 800 × 340/320 = **850 Hz**.\n\nAll **electromagnetic waves** travel at 3.00 × 10⁸ m s⁻¹ in a vacuum. Only transverse waves can be **polarised**; for polarised light through a polariser at angle θ, **I = I₀ cos²θ** (Malus's law)."
      },
      {
        "title": "Stationary waves and diffraction",
        "body": "**Superposition:** where waves meet, the resultant displacement is the **sum** of the individual displacements.\n\n**Stationary waves** form when two waves of the same frequency travel in **opposite directions** (often a wave and its reflection).\n- **Nodes:** zero amplitude. **Antinodes:** maximum amplitude.\n- Adjacent nodes are **λ/2** apart.\n- Energy is not transferred along a stationary wave.\n\nA string 1.2 m long fixed at both ends vibrates in its fundamental with λ = 2.4 m. In an air column closed at one end, the closed end is a node and the open end an antinode, so the fundamental has λ = 4L.\n\n**Diffraction** is the spreading of a wave through a gap or around an edge. It is greatest when the **gap is similar to the wavelength**. This is why you can hear sound round a doorway but not see round it: sound wavelengths are about a metre, light wavelengths are under a micrometre."
      },
      {
        "title": "Interference and the grating",
        "body": "**Coherent** sources have a constant phase difference. Their waves interfere:\n- **constructive** where the path difference is nλ (bright fringe, loud sound)\n- **destructive** where the path difference is (n + ½)λ\n\n**Young's double slit:** fringe spacing **x = λD/a**, so **λ = ax/D**.\nExample: a = 0.50 mm, D = 2.0 m, x = 2.4 mm:\nλ = (0.50 × 10⁻³ × 2.4 × 10⁻³) ÷ 2.0 = **6.0 × 10⁻⁷ m** (600 nm).\n\n**Diffraction grating:** **d sin θ = nλ**, where d is the slit spacing.\nExample: 500 lines per mm gives d = 2.0 × 10⁻⁶ m. For λ = 600 nm, first order: sin θ = 0.30, θ = **17.5°**.\nThe highest order satisfies n ≤ d/λ = 3.33, so **n = 3** is the highest visible.\n\nA grating gives sharper, brighter, more widely spaced maxima than a double slit, so it measures wavelength more precisely."
      },
      {
        "title": "The electromagnetic spectrum and measuring waves",
        "body": "**Electromagnetic waves** are transverse, travel at c = 3.00 × 10⁸ m s⁻¹ in a vacuum, and differ only in wavelength:\n\n| Region | Approximate wavelength |\n|---|---|\n| radio | over 0.1 m |\n| microwaves | 1 mm to 0.1 m |\n| infrared | 700 nm to 1 mm |\n| visible | 400 nm (violet) to 700 nm (red) |\n| ultraviolet | about 10 nm to 400 nm |\n| X-rays | about 10⁻¹³ m to 10⁻⁸ m |\n| gamma rays | below about 10⁻¹⁰ m |\n\n(The X-ray and gamma regions overlap; they are named by how they are produced.)\n\n**Using an oscilloscope (CRO).** The time-base setting (for example 2.0 ms per division) turns horizontal divisions into time. If one cycle spans 4.0 divisions, T = 8.0 ms and **f = 1/T = 125 Hz**. The y-gain setting (volts per division) gives the amplitude.\n\n**Measuring the speed of sound with stationary waves.** Hold a vibrating tuning fork over a tube closed at the bottom (a resonance tube) and change the air length. Resonance (a loud sound) happens first at L₁ ≈ λ/4 and next at L₂ ≈ 3λ/4, so **L₂ − L₁ = λ/2**, which removes the end correction. Then v = fλ.\n\n**Phase.** Points one wavelength apart are **in phase** (0° or 360°); points half a wavelength apart are in **antiphase** (180°). On a stationary wave, all points between two adjacent nodes move in phase, and points in neighbouring loops are in antiphase.\n\n**Doppler effect for a receding source:** f₀ = fₛ v/(v + vₛ). The 800 Hz siren moving away at 20 m s⁻¹ is heard at 800 × 340/360 ≈ **756 Hz**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: reading an oscilloscope.** The time-base is 2.0 ms div⁻¹ and one cycle of a sound wave covers 4.0 divisions.\n- T = 4.0 × 2.0 = 8.0 ms, so f = 1 ÷ 0.0080 = **125 Hz**.\n- In air (v = 340 m s⁻¹): λ = 340 ÷ 125 = **2.72 m**.\n\n**Example 2: speed of sound by resonance.** A 500 Hz tuning fork gives resonance at air lengths 0.16 m and 0.50 m.\n- λ/2 = 0.50 − 0.16 = 0.34 m, so λ = 0.68 m.\n- v = fλ = 500 × 0.68 = **340 m s⁻¹**.\n- End correction: 0.68/4 − 0.16 = 0.01 m.\n\n**Example 3: polarised light.** Vertically polarised light of intensity 8.0 W m⁻² passes through a polariser whose axis is at 60° to the vertical.\n- I = I₀ cos²θ = 8.0 × (0.5)² = **2.0 W m⁻²**. At 90° nothing would pass.\n\n**Example 4: phase difference.** Two points 0.15 m apart lie along a wave of wavelength 0.60 m.\n- Phase difference = (0.15 ÷ 0.60) × 360° = **90°**.\n\n**Example 5: a stationary wave on a string.** A string 0.90 m long, fixed at both ends, vibrates in three loops at 120 Hz.\n- Three loops = 3 × λ/2 = 0.90 m, so λ = 0.60 m and v = 120 × 0.60 = **72 m s⁻¹**.\n- The fundamental (one loop) has λ = 1.80 m and f = 72 ÷ 1.80 = **40 Hz**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using the distance between adjacent nodes as λ**; it is λ/2.\n- **Using the fringe spacing formula for a grating** or d sin θ = nλ for a double slit. Use each for its own set-up.\n- **Forgetting to convert lines per mm** into d in metres: 500 lines per mm gives d = 1/500 mm = 2.0 × 10⁻⁶ m.\n- **Counting divisions wrongly** on an oscilloscope, for example from peak to trough (half a cycle).\n- **Saying stationary waves transfer energy** along the medium; they do not.\n- **Saying intensity is proportional to amplitude**; it is proportional to amplitude squared.\n\n**Exam tips**\n\n- For \"explain how a stationary wave forms\", mention: two waves, same frequency (and similar amplitude), travelling in opposite directions, superpose.\n- When asked for the highest order of a grating, round **down** d/λ, and remember that sin θ = 1 cannot be observed.\n- For coherence, state \"constant phase difference\", not \"same phase\"."
      }
    ],
    "facts": [
      {
        "name": "Wave equation",
        "note": "v = fλ; f = 1/T."
      },
      {
        "name": "Intensity",
        "note": "Power per unit area; proportional to amplitude²."
      },
      {
        "name": "Stationary waves",
        "note": "Formed by two waves of equal frequency travelling in opposite directions; adjacent nodes are λ/2 apart."
      },
      {
        "name": "Double slit",
        "note": "λ = ax/D (a slit separation, x fringe spacing, D slit-to-screen distance)."
      },
      {
        "name": "Diffraction grating",
        "note": "d sin θ = nλ."
      },
      {
        "name": "Electromagnetic spectrum",
        "note": "All travel at 3.00 × 10⁸ m s⁻¹ in a vacuum; visible light is 400–700 nm."
      },
      {
        "name": "Oscilloscope",
        "note": "Period = number of divisions for one cycle × time-base; f = 1/T."
      },
      {
        "name": "Resonance tube",
        "note": "Successive resonance lengths differ by λ/2."
      }
    ],
    "quiz": [
      {
        "q": "A wave has frequency 50 Hz and wavelength 0.40 m. Its speed is:",
        "options": [
          "125 m s⁻¹",
          "20 m s⁻¹",
          "0.008 m s⁻¹",
          "200 m s⁻¹"
        ],
        "answer": 1,
        "why": "v = fλ = 50 × 0.40 = 20 m s⁻¹."
      },
      {
        "q": "The distance between adjacent nodes on a stationary wave is:",
        "options": [
          "λ",
          "λ/4",
          "2λ",
          "λ/2"
        ],
        "answer": 3,
        "why": "Nodes are half a wavelength apart."
      },
      {
        "q": "Which of these cannot be polarised?",
        "options": [
          "Sound waves",
          "Light",
          "Microwaves",
          "Radio waves"
        ],
        "answer": 0,
        "why": "Sound is longitudinal; only transverse waves can be polarised."
      },
      {
        "q": "If the amplitude of a wave doubles, its intensity:",
        "options": [
          "doubles",
          "halves",
          "is multiplied by 4",
          "is unchanged"
        ],
        "answer": 2,
        "why": "Intensity ∝ amplitude², so 2² = 4."
      },
      {
        "q": "On an oscilloscope with a time-base of 2.0 ms per division, one cycle spans 4.0 divisions. What is the frequency?",
        "options": [
          "125 Hz",
          "8.0 Hz",
          "500 Hz",
          "0.125 Hz"
        ],
        "answer": 0,
        "why": "T = 4.0 × 2.0 ms = 8.0 ms, so f = 1/T = 125 Hz."
      },
      {
        "q": "A 500 Hz tuning fork gives resonance in a closed tube at air lengths 0.16 m and 0.50 m. What is the speed of sound?",
        "options": [
          "170 m s⁻¹",
          "340 m s⁻¹",
          "250 m s⁻¹",
          "680 m s⁻¹"
        ],
        "answer": 1,
        "why": "The lengths differ by λ/2 = 0.34 m, so λ = 0.68 m and v = 500 × 0.68 = 340 m s⁻¹."
      },
      {
        "q": "Polarised light of intensity 8.0 W m⁻² meets a polariser at 60° to its plane of polarisation. What intensity passes?",
        "options": [
          "4.0 W m⁻²",
          "6.9 W m⁻²",
          "2.0 W m⁻²",
          "0 W m⁻²"
        ],
        "answer": 2,
        "why": "I = I₀ cos²60° = 8.0 × 0.25 = 2.0 W m⁻²."
      },
      {
        "q": "What is the phase difference between two points 0.15 m apart on a wave of wavelength 0.60 m?",
        "options": [
          "45°",
          "180°",
          "25°",
          "90°"
        ],
        "answer": 3,
        "why": "(0.15 ÷ 0.60) × 360° = 90°."
      },
      {
        "q": "An 800 Hz siren moves away from you at 20 m s⁻¹. What frequency do you hear? (sound 340 m s⁻¹)",
        "options": [
          "756 Hz",
          "850 Hz",
          "800 Hz",
          "847 Hz"
        ],
        "answer": 0,
        "why": "f₀ = 800 × 340 ÷ (340 + 20) ≈ 756 Hz: lower, because the source is receding."
      },
      {
        "q": "Which part of the electromagnetic spectrum has a wavelength of about 10⁻¹⁰ m?",
        "options": [
          "Microwaves",
          "X-rays",
          "Infrared",
          "Radio waves"
        ],
        "answer": 1,
        "why": "Wavelengths around 10⁻¹⁰ m (the size of atoms) are X-rays."
      }
    ],
    "written": {
      "prompt": "Light of wavelength 500 nm falls normally on a diffraction grating with 400 lines per mm. (a) Calculate the slit spacing d. (b) Calculate the angle of the second-order maximum. (c) Find the highest order that can be seen, explaining your reasoning. (d) Explain why a grating is preferred to a double slit for measuring wavelength.",
      "outline": "(a) d = 1 ÷ 400 000 = 2.5 × 10⁻⁶ m. (b) sin θ = 2 × 500 × 10⁻⁹ ÷ 2.5 × 10⁻⁶ = 0.40 → θ = 23.6°. (c) d/λ = 5; n = 5 would need sin θ = 1 (θ = 90°), which cannot be observed, so highest order is 4. (d) Grating maxima are sharper, brighter and further apart, so angles are measured more precisely."
    },
    "cards": [
      [
        "Grating equation",
        "d sin θ = nλ"
      ],
      [
        "Double-slit equation",
        "λ = ax/D"
      ],
      [
        "Intensity and amplitude",
        "Intensity ∝ amplitude²"
      ],
      [
        "Coherent sources",
        "Constant phase difference (and same frequency)."
      ],
      [
        "Wavelength range of visible light",
        "About 400 nm (violet) to 700 nm (red)."
      ],
      [
        "Points half a wavelength apart are…",
        "in antiphase (180°)."
      ],
      [
        "Successive resonance lengths in a closed tube differ by…",
        "λ/2"
      ],
      [
        "Doppler: receding source",
        "f₀ = fₛ v/(v + vₛ): lower frequency."
      ]
    ],
    "practice": [
      {
        "prompt": "A sound wave is displayed on an oscilloscope with the time-base set to 0.50 ms per division. One complete wave covers 5.0 divisions. (a) Calculate the period and frequency. (b) The speed of sound is 340 m s⁻¹. Calculate the wavelength. (c) State whether sound waves can be polarised, with a reason.",
        "outline": "(a) T = 5.0 × 0.50 = 2.5 ms; f = 1 ÷ 0.0025 = 400 Hz. (b) λ = 340 ÷ 400 = 0.85 m. (c) No: sound is longitudinal, and only transverse waves can be polarised. Marks: period, frequency, wavelength, answer with reason."
      },
      {
        "prompt": "A string 0.90 m long is fixed at both ends and vibrates as a stationary wave with three loops at a frequency of 120 Hz. (a) Explain how the stationary wave is formed. (b) Calculate the wavelength and the speed of waves on the string. (c) Calculate the frequency of the fundamental mode. (d) State the phase difference between two points in neighbouring loops, and the distance between a node and the nearest antinode.",
        "outline": "(a) Waves travel along the string and reflect at the fixed ends; the incident and reflected waves have the same frequency and travel in opposite directions, and they superpose, giving nodes and antinodes. (b) 3 × λ/2 = 0.90 → λ = 0.60 m; v = 120 × 0.60 = 72 m s⁻¹. (c) Fundamental λ = 1.80 m; f = 72 ÷ 1.80 = 40 Hz. (d) 180° (antiphase); λ/4 = 0.15 m. Marks: reflection, same frequency, opposite directions, superposition; λ, v; fundamental; phase and distance."
      }
    ]
  },
  {
    "id": "electricity-as",
    "grade": 12,
    "title": "Electric current, resistance and circuits",
    "summary": "Charge and current, potential difference, resistance and resistivity, electrical power, and the I–V characteristics of components.",
    "sections": [
      {
        "title": "Charge, current and potential difference",
        "body": "**Current** is the rate of flow of charge: **I = Q/t**, so **Q = It**. 2.0 A for 3.0 minutes moves 2.0 × 180 = **360 C**.\n\nCharge is **quantised**: it comes in multiples of the elementary charge e = 1.60 × 10⁻¹⁹ C.\n\n**Current in a conductor: I = nAvq**, where n is the number density of charge carriers, A the cross-section, v the drift speed and q the charge on each carrier.\nExample: copper with n = 8.5 × 10²⁸ m⁻³, A = 1.0 × 10⁻⁶ m², I = 1.7 A:\nv = 1.7 ÷ (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹) = **1.25 × 10⁻⁴ m s⁻¹**. Electrons drift very slowly.\n\n**Potential difference** V = W/Q: the energy transferred from electrical to other forms per unit charge (1 V = 1 J C⁻¹).\n\n**Power:** P = VI = I²R = V²/R.\nA 2.0 kW kettle on the 230 V supply used in Mauritius draws about **8.7 A**."
      },
      {
        "title": "Resistance, resistivity and I–V graphs",
        "body": "**Resistance** R = V/I (ohm, Ω).\n\n**Resistivity:** R = ρL/A, where ρ (Ω m) is a property of the material.\nExample: ρ = 5.0 × 10⁻⁷ Ω m, L = 2.0 m, A = 2.0 × 10⁻⁷ m² → R = **5.0 Ω**.\nDoubling the length doubles R; doubling the diameter quarters R (area × 4).\n\n**I–V characteristics:**\n\n| Component | Graph | Why |\n|---|---|---|\n| ohmic resistor (constant temperature) | straight line through origin | R constant |\n| filament lamp | curve flattening at higher V | wire heats, R increases |\n| semiconductor diode | almost no current in reverse; conducts above about 0.6 V forward | one-way |\n\n**Ohm's law:** current is proportional to p.d. for a metallic conductor at constant temperature.\n\n**Sensors:**\n- **thermistor (NTC):** resistance **falls** as temperature rises\n- **light-dependent resistor (LDR):** resistance **falls** as light intensity rises"
      },
      {
        "title": "Investigating I–V characteristics and resistivity",
        "body": "**Measuring an I–V characteristic.** Put the **ammeter in series** with the component and the **voltmeter in parallel** across it. Use a potential divider (or a variable supply) so that the p.d. can be varied smoothly from zero, and reverse the connections to take negative readings. Plot I against V.\n\n**Why a filament lamp's resistance rises.** In a metal, current is carried by free electrons. As the filament heats up, the **lattice ions vibrate more**, so the electrons collide with them more often and their drift is hindered. The resistance increases, so the I–V graph curves towards the V axis.\n\n**Why an NTC thermistor's resistance falls.** It is a semiconductor. Heating it releases **more charge carriers** (n increases in I = nAvq), and this effect outweighs the extra vibration, so its resistance drops sharply.\n\n**Diodes and LEDs.** A diode has a very high resistance in reverse and a low resistance once the forward p.d. passes its **threshold** (about 0.6 V for a silicon diode, higher for an LED). It is used to make current flow one way only, for example to protect a circuit from a battery put in backwards.\n\n**Measuring resistivity.**\n1. Measure the diameter of a wire with a **micrometer** at several points; calculate A = πd²/4.\n2. Measure the resistance R for several lengths L (with an ohmmeter, or from V/I).\n3. Plot R against L: a straight line through the origin with **gradient ρ/A**, so **ρ = gradient × A**.\nKeep the current small so the wire does not heat up and change its resistance.\n\n**Energy and the kilowatt-hour.** Energy = power × time. A 2.0 kW kettle used for 3.0 minutes transfers 2000 × 180 = 360 kJ, which is **0.10 kWh** (1 kWh = 3.6 MJ). Electricity bills are measured in kWh."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: counting electrons.** How many electrons pass a point when 360 C flows?\n- N = Q ÷ e = 360 ÷ 1.60 × 10⁻¹⁹ = **2.25 × 10²¹ electrons**.\n\n**Example 2: drift speed in a narrower wire.** A wire's cross-sectional area halves at a narrow section. The same current flows through both parts, and n and q are the same.\n- From I = nAvq, v ∝ 1/A, so the drift speed **doubles** in the narrow section.\n\n**Example 3: resistivity from a graph.** For a wire of diameter 0.30 mm the graph of R against L has gradient 14 Ω m⁻¹.\n- A = π × (0.15 × 10⁻³)² = 7.07 × 10⁻⁸ m².\n- ρ = 14 × 7.07 × 10⁻⁸ = **9.9 × 10⁻⁷ Ω m**, typical of a resistance-wire alloy.\n\n**Example 4: a lamp's rating.** A lamp is rated 12 V, 24 W.\n- I = P/V = 24 ÷ 12 = **2.0 A**; R = V/I = **6.0 Ω** when it is working normally.\n- When cold, its resistance is lower, so there is a surge of current at switch-on, which is when filaments usually fail."
      },
      {
        "title": "Common mistakes",
        "body": "- **Connecting a voltmeter in series** or an ammeter in parallel.\n- **Using the diameter in A = πr²** without halving it, or forgetting to convert mm to m.\n- **Saying \"current is used up\"** in a component. Charge is conserved; energy is transferred.\n- **Confusing resistance and resistivity.** Resistance depends on the shape of the sample; resistivity is a property of the material.\n- **Saying a thermistor obeys Ohm's law.** Its resistance changes with temperature, so it does not.\n- **Mixing kW with W and minutes with seconds** in energy calculations.\n\n**Exam tips**\n\n- Explanations of I–V graphs need the cause **and** the effect: \"temperature rises → ions vibrate more → more collisions → resistance increases\".\n- When a question gives a diameter, write A = πd²/4 to avoid the radius slip.\n- In I = nAvq questions, state which quantities stay the same before reasoning about the rest."
      }
    ],
    "facts": [
      {
        "name": "Current and charge",
        "note": "I = Q/t; I = nAvq in a conductor."
      },
      {
        "name": "Potential difference",
        "note": "V = W/Q, energy per unit charge; 1 V = 1 J C⁻¹."
      },
      {
        "name": "Resistance and resistivity",
        "note": "R = V/I; R = ρL/A."
      },
      {
        "name": "Electrical power",
        "note": "P = VI = I²R = V²/R."
      },
      {
        "name": "Sensors",
        "note": "NTC thermistor: R falls as temperature rises. LDR: R falls as light intensity rises."
      },
      {
        "name": "Electrons in a charge",
        "note": "Number of electrons = Q ÷ e, with e = 1.60 × 10⁻¹⁹ C."
      },
      {
        "name": "Resistivity from a graph",
        "note": "Plot R against L: gradient = ρ/A, so ρ = gradient × A."
      },
      {
        "name": "Kilowatt-hour",
        "note": "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J."
      }
    ],
    "quiz": [
      {
        "q": "How much charge flows when a current of 0.5 A runs for 2 minutes?",
        "options": [
          "1 C",
          "60 C",
          "120 C",
          "0.25 C"
        ],
        "answer": 1,
        "why": "Q = It = 0.5 × 120 = 60 C."
      },
      {
        "q": "For a wire of the same material and cross-section, the resistance doubles if:",
        "options": [
          "the area doubles",
          "the length halves",
          "the length doubles",
          "the diameter doubles"
        ],
        "answer": 2,
        "why": "R = ρL/A, so R is proportional to length."
      },
      {
        "q": "As the current through a filament lamp increases, its resistance:",
        "options": [
          "stays constant",
          "decreases",
          "becomes zero",
          "increases"
        ],
        "answer": 3,
        "why": "The filament gets hotter and metal resistance rises with temperature."
      },
      {
        "q": "Power dissipated in a 10 Ω resistor carrying 3 A?",
        "options": [
          "90 W",
          "30 W",
          "300 W",
          "0.9 W"
        ],
        "answer": 0,
        "why": "P = I²R = 9 × 10 = 90 W."
      },
      {
        "q": "How many electrons carry a charge of 1.0 C?",
        "options": [
          "1.6 × 10⁻¹⁹",
          "1.6 × 10¹⁹",
          "6.25 × 10¹⁸",
          "6.25 × 10⁻¹⁸"
        ],
        "answer": 2,
        "why": "N = Q ÷ e = 1.0 ÷ 1.60 × 10⁻¹⁹ = 6.25 × 10¹⁸."
      },
      {
        "q": "The same current flows through a wire where its area halves. In the narrow part, the drift speed…",
        "options": [
          "halves",
          "is unchanged",
          "quadruples",
          "doubles"
        ],
        "answer": 3,
        "why": "I = nAvq with I, n and q fixed, so v is inversely proportional to A."
      },
      {
        "q": "What is the working resistance of a lamp rated 12 V, 24 W?",
        "options": [
          "6.0 Ω",
          "2.0 Ω",
          "0.5 Ω",
          "288 Ω"
        ],
        "answer": 0,
        "why": "I = 24 ÷ 12 = 2.0 A, so R = 12 ÷ 2.0 = 6.0 Ω (or V²/P)."
      },
      {
        "q": "Why does the resistance of a metal wire increase as it gets hotter?",
        "options": [
          "More free electrons are released",
          "The lattice ions vibrate more, so electrons collide more often",
          "The wire gets shorter",
          "The electrons move faster"
        ],
        "answer": 1,
        "why": "More vibration of the ions means more collisions with the drifting electrons."
      },
      {
        "q": "A graph of R against L for a wire of diameter 0.30 mm has gradient 14 Ω m⁻¹. What is the resistivity?",
        "options": [
          "14 Ω m",
          "4.0 × 10⁻⁶ Ω m",
          "9.9 × 10⁻⁷ Ω m",
          "2.0 × 10⁻⁹ Ω m"
        ],
        "answer": 2,
        "why": "ρ = gradient × A = 14 × π(0.15 × 10⁻³)² ≈ 9.9 × 10⁻⁷ Ω m."
      },
      {
        "q": "How much energy does a 2.0 kW kettle use in 3.0 minutes?",
        "options": [
          "6.0 kWh",
          "360 kWh",
          "0.033 kWh",
          "0.10 kWh"
        ],
        "answer": 3,
        "why": "2.0 kW × 0.050 h = 0.10 kWh (360 kJ)."
      }
    ],
    "written": {
      "prompt": "A wire of length 1.5 m and cross-sectional area 3.0 × 10⁻⁷ m² has resistance 2.5 Ω. (a) Calculate the resistivity of the material. (b) The wire is connected to a 6.0 V supply. Calculate the current and the power. (c) Calculate the charge that flows and the energy transferred in 50 s.",
      "outline": "(a) ρ = RA/L = 2.5 × 3.0 × 10⁻⁷ ÷ 1.5 = 5.0 × 10⁻⁷ Ω m. (b) I = V/R = 2.4 A; P = VI = 14.4 W. (c) Q = It = 2.4 × 50 = 120 C; W = VQ = 6.0 × 120 = 720 J (or Pt = 14.4 × 50 = 720 J)."
    },
    "cards": [
      [
        "Resistivity equation",
        "R = ρL/A"
      ],
      [
        "Current in a conductor (microscopic)",
        "I = nAvq"
      ],
      [
        "Three forms of electrical power",
        "VI, I²R, V²/R"
      ],
      [
        "NTC thermistor when heated",
        "Resistance falls."
      ],
      [
        "Number of electrons in a charge Q",
        "Q ÷ e"
      ],
      [
        "Ammeter and voltmeter placement",
        "Ammeter in series; voltmeter in parallel."
      ],
      [
        "Gradient of a graph of R against L",
        "ρ/A"
      ],
      [
        "Why an NTC thermistor's resistance falls when heated",
        "More charge carriers are released."
      ]
    ],
    "practice": [
      {
        "prompt": "A phone charger supplies a current of 1.5 A at 5.0 V for 2.0 hours. (a) Calculate the charge that flows. (b) Calculate the number of electrons that pass. (c) Calculate the energy transferred.",
        "outline": "(a) Q = It = 1.5 × 7200 = 10 800 C. (b) N = 10 800 ÷ 1.60 × 10⁻¹⁹ = 6.75 × 10²² electrons. (c) W = VQ = 5.0 × 10 800 = 54 000 J (= VIt). Marks: time in seconds, Q, N, energy."
      },
      {
        "prompt": "A student measures the resistance of a uniform wire of diameter 0.30 mm for several lengths: L = 0.20, 0.40, 0.60, 0.80 m gives R = 2.8, 5.6, 8.4, 11.2 Ω. (a) Explain why plotting R against L is better than using a single reading. (b) Find the gradient and calculate the resistivity. (c) A 0.50 m length of this wire is connected across a 1.5 V cell of negligible internal resistance. Calculate the current and the power. (d) Explain why the current should be kept small during the experiment.",
        "outline": "(a) A graph uses many readings, so random errors are reduced and anomalies can be spotted; a zero error appears as an intercept rather than spoiling the result. (b) Gradient = 11.2 ÷ 0.80 = 14 Ω m⁻¹; A = π(0.15 × 10⁻³)² = 7.07 × 10⁻⁸ m²; ρ = 9.9 × 10⁻⁷ Ω m. (c) R = 14 × 0.50 = 7.0 Ω; I = 1.5 ÷ 7.0 ≈ 0.21 A; P = VI ≈ 0.32 W. (d) A large current heats the wire, raising its resistance, so R would not depend on length alone. Marks: reason for graph, gradient, area, ρ, R, I, P, heating explanation."
      }
    ]
  },
  {
    "id": "dc-circuits-as",
    "grade": 12,
    "title": "D.C. circuits and potential dividers",
    "summary": "E.m.f. and internal resistance, Kirchhoff's laws, combining resistors, and potential divider circuits with sensors.",
    "sections": [
      {
        "title": "E.m.f., internal resistance and Kirchhoff's laws",
        "body": "**E.m.f.** (E) is the energy transferred **to** electrical form per unit charge by a source. **P.d.** is energy transferred **from** electrical form per unit charge in a component.\n\nReal sources have **internal resistance r**:\n\n**E = I(R + r)**, or **V = E − Ir**\n\nIr is the 'lost volts'. Example: E = 1.5 V, r = 0.50 Ω, R = 2.5 Ω.\nI = 1.5 ÷ 3.0 = **0.50 A**; terminal p.d. V = 1.5 − 0.25 = **1.25 V**.\nMore current means more lost volts and a lower terminal p.d.\n\n**Kirchhoff's first law:** the sum of currents into a junction equals the sum out (**conservation of charge**).\n\n**Kirchhoff's second law:** round any closed loop, the sum of e.m.f.s equals the sum of p.d.s (**conservation of energy**).\n\n**Resistors:**\n- series: R = R₁ + R₂ + …\n- parallel: 1/R = 1/R₁ + 1/R₂ + …\n\nExample: 6 Ω in parallel with 3 Ω gives 2 Ω; adding 4 Ω in series makes **6 Ω** in total."
      },
      {
        "title": "Potential dividers",
        "body": "Two resistors in series across a supply share the p.d. in the **ratio of their resistances**:\n\n**V_out = V_in × R₂ / (R₁ + R₂)**\n\nExample: 12 V across 2 kΩ and 4 kΩ in series. P.d. across the 4 kΩ = 12 × 4/6 = **8 V**.\n\n**Sensor circuits:** replace one resistor with a thermistor or LDR.\n\n- Thermistor as R₂ (the output resistor): as temperature rises, its resistance falls, so V_out **falls**.\n- Swap the thermistor to the top position and V_out **rises** with temperature: useful to switch on a fan on a hot Mauritian afternoon.\n- An LDR as R₁ with a fixed R₂: in darkness the LDR's resistance is high, so V_out is low.\n\n**Potentiometer:** a uniform resistance wire with a sliding contact gives a continuously variable p.d. It can also compare e.m.f.s: at the **balance point** no current flows through the galvanometer, so the cell being tested draws no current and its full e.m.f. is measured.\n\nTip: always ask which component the output is taken across before deciding whether V_out goes up or down."
      },
      {
        "title": "Solving circuits and real meters",
        "body": "**Using Kirchhoff's laws on a two-cell circuit.** Mark a current in each branch with a guessed direction, apply the first law at a junction, then the second law round enough loops to get as many equations as unknowns. **A negative answer simply means the current flows the other way.**\n\nGoing round a loop: an e.m.f. counts as positive if you pass through the cell from − to + in your direction of travel; a p.d. IR counts as positive if you move in the same direction as the current you marked.\n\n**Real meters.**\n- An ideal **ammeter** has **zero resistance**, so it does not change the current it measures.\n- An ideal **voltmeter** has **infinite resistance**, so it draws no current.\nA real voltmeter with a resistance similar to the component it is across will **load** the circuit: it forms a parallel combination with a smaller resistance, so it reads too low.\n\n**Potentiometer comparison of e.m.f.s.** With a steady driver cell across a uniform wire, the p.d. along the wire is proportional to length. If a standard cell of known e.m.f. E₁ balances at length L₁, and a test cell balances at L₂, then **E₂ = E₁ × L₂/L₁**. At balance no current flows in the test cell, so there are no lost volts.\n\n**Combining all three ideas:** a sensor circuit often has a thermistor or LDR in a potential divider, an internal resistance in the supply, and a meter that might load the output. Work step by step: total resistance, current, then each p.d."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: two cells in parallel branches.** A 12 V cell in series with 2.0 Ω, and a 6.0 V cell in series with 3.0 Ω, are both connected (positive terminals together) across a 6.0 Ω resistor. Find the currents.\n- Let V be the p.d. across the 6.0 Ω resistor. Currents from each cell: I₁ = (12 − V)/2.0 and I₂ = (6.0 − V)/3.0; current in the resistor I₃ = V/6.0.\n- First law: I₁ + I₂ = I₃. Multiply by 6: 3(12 − V) + 2(6.0 − V) = V → 48 − 5V = V → **V = 8.0 V**.\n- I₁ = **2.0 A**; I₃ = **1.33 A**; I₂ = (6.0 − 8.0)/3.0 = **−0.67 A**.\n- The negative sign shows 0.67 A flows **into** the 6.0 V cell's positive terminal: the 12 V cell is charging it. Check: 2.0 − 0.67 = 1.33 ✓.\n\n**Example 2: voltmeter loading.** Two 10 kΩ resistors are in series across 12 V. A voltmeter of resistance 10 kΩ is connected across one of them.\n- Without the meter, each has 6.0 V.\n- Meter in parallel with 10 kΩ gives 5.0 kΩ. Reading = 12 × 5.0/15 = **4.0 V**, not 6.0 V.\n\n**Example 3: a temperature sensor.** A 9.0 V supply is across a fixed 2.0 kΩ resistor (top) and a thermistor (bottom); V_out is across the thermistor.\n- At 25 °C the thermistor is 4.0 kΩ: V_out = 9.0 × 4.0/6.0 = **6.0 V**.\n- At 60 °C it is 1.0 kΩ: V_out = 9.0 × 1.0/3.0 = **3.0 V**. Output falls as temperature rises.\n\n**Example 4: potentiometer.** A standard cell of e.m.f. 1.018 V balances at 0.509 m; a test cell balances at 0.735 m.\n- E = 1.018 × 0.735/0.509 = **1.47 V**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Adding parallel resistances directly**: 6 Ω and 3 Ω in parallel is 2 Ω, less than either.\n- **Forgetting internal resistance** when finding the current: I = E/(R + r).\n- **Treating terminal p.d. and e.m.f. as the same**; they are equal only when no current flows.\n- **Giving up when a current comes out negative**; it is just in the opposite direction to your guess.\n- **Ignoring the meter's resistance** when the question gives it.\n- **Deciding whether V_out rises or falls** without checking which resistor the output is across.\n\n**Exam tips**\n\n- Redraw complicated circuits neatly first; label every current and p.d.\n- State which law you use: \"by Kirchhoff's first law…\".\n- In \"explain\" questions about sensors, chain the effects: \"temperature rises → resistance of thermistor falls → its share of the p.d. falls → V_out falls\"."
      }
    ],
    "facts": [
      {
        "name": "Internal resistance",
        "note": "E = I(R + r); terminal p.d. V = E − Ir."
      },
      {
        "name": "Kirchhoff's first law",
        "note": "Current in = current out at a junction (conservation of charge)."
      },
      {
        "name": "Kirchhoff's second law",
        "note": "Sum of e.m.f.s = sum of p.d.s round a loop (conservation of energy)."
      },
      {
        "name": "Resistor combinations",
        "note": "Series R = R₁ + R₂; parallel 1/R = 1/R₁ + 1/R₂."
      },
      {
        "name": "Potential divider",
        "note": "V_out = V_in × R₂/(R₁ + R₂)."
      },
      {
        "name": "Ideal meters",
        "note": "Ideal ammeter: zero resistance. Ideal voltmeter: infinite resistance."
      },
      {
        "name": "Potentiometer",
        "note": "E₂ = E₁ × L₂/L₁ at balance; no current is drawn from the test cell."
      },
      {
        "name": "Negative current",
        "note": "In a Kirchhoff calculation, a negative answer means the current flows opposite to the direction you marked."
      }
    ],
    "quiz": [
      {
        "q": "Combined resistance of 4 Ω and 12 Ω in parallel?",
        "options": [
          "16 Ω",
          "8 Ω",
          "3 Ω",
          "0.33 Ω"
        ],
        "answer": 2,
        "why": "1/R = 1/4 + 1/12 = 4/12, so R = 3 Ω."
      },
      {
        "q": "A 9.0 V battery with r = 1.0 Ω drives 1.0 A through an 8.0 Ω resistor. Terminal p.d.?",
        "options": [
          "8.0 V",
          "9.0 V",
          "1.0 V",
          "7.0 V"
        ],
        "answer": 0,
        "why": "V = E − Ir = 9.0 − 1.0 = 8.0 V."
      },
      {
        "q": "Kirchhoff's first law follows from conservation of:",
        "options": [
          "energy",
          "momentum",
          "mass",
          "charge"
        ],
        "answer": 3,
        "why": "Charge cannot pile up at a junction."
      },
      {
        "q": "A 9 V supply is across R₁ = 1 kΩ and R₂ = 2 kΩ in series. P.d. across R₂?",
        "options": [
          "3 V",
          "6 V",
          "4.5 V",
          "9 V"
        ],
        "answer": 1,
        "why": "9 × 2/3 = 6 V."
      },
      {
        "q": "Currents of 3.0 A and 1.5 A flow into a junction. One wire carries 2.0 A out. What does the other outgoing wire carry?",
        "options": [
          "2.5 A",
          "6.5 A",
          "0.5 A",
          "1.5 A"
        ],
        "answer": 0,
        "why": "Kirchhoff's first law: 4.5 A in = 2.0 A + I out, so I = 2.5 A."
      },
      {
        "q": "Two 10 kΩ resistors are in series across 12 V. A 10 kΩ voltmeter is placed across one. What does it read?",
        "options": [
          "6.0 V",
          "4.0 V",
          "12 V",
          "3.0 V"
        ],
        "answer": 1,
        "why": "The meter and resistor combine to 5.0 kΩ, which gets 12 × 5/15 = 4.0 V."
      },
      {
        "q": "A 9.0 V supply is across a 2.0 kΩ resistor and a 1.0 kΩ thermistor in series. What is the p.d. across the thermistor?",
        "options": [
          "6.0 V",
          "1.8 V",
          "3.0 V",
          "7.2 V"
        ],
        "answer": 2,
        "why": "V = 9.0 × 1.0/(2.0 + 1.0) = 3.0 V."
      },
      {
        "q": "A 1.018 V standard cell balances at 0.509 m on a potentiometer wire, and a test cell at 0.735 m. What is the test cell's e.m.f.?",
        "options": [
          "0.71 V",
          "1.02 V",
          "2.00 V",
          "1.47 V"
        ],
        "answer": 3,
        "why": "E = 1.018 × 0.735 ÷ 0.509 ≈ 1.47 V."
      },
      {
        "q": "What is the resistance of an ideal voltmeter?",
        "options": [
          "Infinite",
          "Zero",
          "Equal to the component it measures",
          "1 Ω"
        ],
        "answer": 0,
        "why": "It must draw no current so that it does not change the circuit."
      },
      {
        "q": "What is the combined resistance of three 6 Ω resistors in parallel?",
        "options": [
          "18 Ω",
          "2 Ω",
          "6 Ω",
          "0.5 Ω"
        ],
        "answer": 1,
        "why": "1/R = 3/6 = ½, so R = 2 Ω."
      }
    ],
    "written": {
      "prompt": "A battery of e.m.f. 12 V and internal resistance r is connected to a 5.0 Ω resistor. The current is 2.0 A. (a) Calculate r. (b) Calculate the terminal p.d. (c) A 20 Ω resistor is now connected in parallel with the 5.0 Ω resistor. Calculate the new current from the battery and the new terminal p.d.",
      "outline": "(a) 12 = 2.0(5.0 + r) → r = 1.0 Ω. (b) V = 12 − 2.0 × 1.0 = 10 V (or 2.0 × 5.0). (c) Parallel: 1/R = 1/5 + 1/20 = 5/20 → R = 4.0 Ω. I = 12 ÷ (4.0 + 1.0) = 2.4 A; V = 12 − 2.4 = 9.6 V. Terminal p.d. falls as current rises."
    },
    "cards": [
      [
        "Lost volts",
        "Ir, the p.d. across the internal resistance."
      ],
      [
        "Potential divider output",
        "V_in × R₂/(R₁ + R₂)"
      ],
      [
        "Kirchhoff's second law conserves…",
        "energy."
      ],
      [
        "E.m.f. vs p.d.",
        "E.m.f.: energy into electrical form per coulomb. P.d.: energy out of electrical form per coulomb."
      ],
      [
        "Ideal ammeter resistance",
        "Zero."
      ],
      [
        "Ideal voltmeter resistance",
        "Infinite."
      ],
      [
        "Potentiometer: comparing two e.m.f.s",
        "E₂/E₁ = L₂/L₁ (balance lengths)."
      ],
      [
        "A real voltmeter across a large resistor reads…",
        "too low, because it lowers the combined resistance."
      ]
    ],
    "practice": [
      {
        "prompt": "A 4.0 Ω resistor is connected in series with a parallel pair of 6.0 Ω and 12 Ω resistors, across a 12 V supply of negligible internal resistance. (a) Calculate the total resistance. (b) Calculate the current from the supply. (c) Calculate the p.d. across the 4.0 Ω resistor and the current in each parallel resistor.",
        "outline": "(a) Parallel: 1/R = 1/6 + 1/12 = 3/12 → 4.0 Ω; total 8.0 Ω. (b) I = 12 ÷ 8.0 = 1.5 A. (c) 1.5 × 4.0 = 6.0 V; parallel p.d. = 6.0 V; currents 6.0/6.0 = 1.0 A and 6.0/12 = 0.50 A (sum 1.5 A ✓). Marks: parallel combination, total, current, each p.d. and current."
      },
      {
        "prompt": "A cell of e.m.f. 12 V in series with a 2.0 Ω resistor, and a cell of e.m.f. 6.0 V in series with a 3.0 Ω resistor, are connected in parallel (positive terminals joined) across a 6.0 Ω resistor. The cells have negligible internal resistance. (a) Use Kirchhoff's laws to find the p.d. across the 6.0 Ω resistor. (b) Find the current in each branch and state its direction. (c) Calculate the power dissipated in the 6.0 Ω resistor. (d) State which conservation law each of Kirchhoff's laws represents.",
        "outline": "(a) (12 − V)/2.0 + (6.0 − V)/3.0 = V/6.0 → 36 − 3V + 12 − 2V = V → V = 8.0 V. (b) 12 V branch: 2.0 A out of the 12 V cell's positive terminal; 6.0 V branch: (6.0 − 8.0)/3.0 = −0.67 A, i.e. 0.67 A flows into the 6.0 V cell's positive terminal (it is being charged); 6.0 Ω resistor: 1.33 A. (c) P = V²/R = 64 ÷ 6.0 ≈ 10.7 W. (d) First law: conservation of charge; second law: conservation of energy. Marks: equations from both laws, V, each current with direction, power, conservation laws."
      }
    ]
  },
  {
    "id": "radioactivity",
    "grade": 12,
    "title": "Radioactivity and half-life",
    "summary": "Alpha, beta and gamma radiation, nuclear equations, half-life and safety.",
    "sections": [
      {
        "title": "Types of radiation",
        "body": "Unstable nuclei **decay** randomly, emitting radiation:\n\n| | Alpha (α) | Beta (β⁻) | Gamma (γ) |\n|---|---|---|---|\n| What | 2 protons + 2 neutrons | fast electron | electromagnetic wave |\n| Ionising | strongly | moderately | weakly |\n| Stopped by | paper / few cm of air | few mm of aluminium | thick lead / concrete |\n\n**Nuclear equations** must balance mass and atomic numbers:\n- α: ²³⁸U → ²³⁴Th + ⁴He\n- β⁻: ¹⁴C → ¹⁴N + ⁰e (a neutron becomes a proton)\n\n- β⁺: ¹¹C → ¹¹B + ⁰₊₁e (a **positron**; a proton becomes a neutron, so Z falls by 1)\n- γ: emitted when a nucleus drops from an excited state to a lower energy; A and Z do not change\n\n**More properties:**\n\n| | α | β⁻ | γ |\n|---|---|---|---|\n| charge | +2e | −e | 0 |\n| speed | up to about 5% of c | up to about 99% of c | c |\n| in electric or magnetic fields | deflected (little, as heavy) | deflected the opposite way, more strongly | not deflected |\n| energies | one value for a given decay (discrete) | a continuous range | discrete |\n\n**Random and spontaneous.** Decay is **random**: you cannot predict which nucleus will decay next or when, only the probability per second. It is **spontaneous**: it is not affected by external conditions such as temperature, pressure or chemical state.\n\n**Detecting radiation.** A **Geiger–Müller tube** and counter record a count rate. There is always **background radiation** (from rocks such as granite, radon gas, cosmic rays, food and medical sources), so measure the background first and **subtract** it from every reading."
      },
      {
        "title": "Half-life",
        "body": "The **half-life** is the time for **half** the undecayed nuclei (or the activity) to decay.\n\nActivity 800 Bq, half-life 5 days: after 5 days 400 Bq, after 10 days 200, after 15 days **100 Bq**.\n\nExponential decay: **N = N₀ e^(−λt)**, where the **decay constant λ = ln 2 ÷ t½**.\n\n**Uses**: carbon-14 dating, medical tracers (short half-life gamma emitters), smoke alarms (alpha), sterilising equipment (gamma).\n\n**Safety**: minimise time of exposure, maximise distance, use shielding.\n\n**Activity and the decay constant.** The activity A (in becquerels, Bq, decays per second) is proportional to the number of undecayed nuclei: **A = λN**. A and the corrected count rate fall with the same half-life as N.\n\n**Finding the half-life from a graph.** Plot corrected count rate against time and read off the time for the rate to halve, from several starting points, then average. Because decay is random, the points scatter, so draw a smooth best-fit curve."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: correcting for background.** A source gives 520 counts per minute; the background is 20 counts per minute. The half-life is 3.0 hours.\n- Corrected rate = 500 counts per minute.\n- After 6.0 hours (2 half-lives): 500 → 250 → 125.\n- The counter will read about **145 counts per minute** (125 + 20 background).\n\n**Example 2: a decay chain.** U-238 (Z = 92) emits an α particle, then two β⁻ particles.\n- α: A 238 → 234, Z 92 → 90 (thorium).\n- β⁻: Z 90 → 91 (protactinium). β⁻: Z 91 → 92.\n- The product is **²³⁴₉₂U**, an isotope of the original element.\n\n**Example 3: activity from the number of nuclei.** A sample contains 2.0 × 10¹⁸ nuclei of an isotope with half-life 8.0 days.\n- λ = ln 2 ÷ (8.0 × 86 400 s) = 1.0 × 10⁻⁶ s⁻¹.\n- A = λN = 1.0 × 10⁻⁶ × 2.0 × 10¹⁸ = **2.0 × 10¹² Bq**.\n\n**Example 4: carbon dating.** Carbon-14 has a half-life of 5730 years. A wooden tool has 30% of the activity of living wood.\n- λ = ln 2 ÷ 5730 = 1.21 × 10⁻⁴ per year.\n- 0.30 = e^(−λt), so t = ln(1/0.30) ÷ λ = 1.204 ÷ 1.21 × 10⁻⁴ ≈ **9950 years**.\n- Check: 25% would be exactly 2 half-lives (11 460 years); 30% is a little younger ✓."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting background radiation**, or subtracting it after halving instead of before.\n- **Halving the mass of the sample.** It is the number of **undecayed** nuclei that halves; the sample still contains the daughter atoms.\n- **Thinking half-life depends on the amount** of material: it is the same for 1 g or 1 kg.\n- **Unbalanced equations:** the top numbers (A) and the bottom numbers (Z) must each add up on both sides.\n- **Mixing units in λ:** if t½ is in days, λ is per day; use seconds for activity in Bq.\n- **Saying gamma radiation is a particle with charge.** It is an electromagnetic wave (photon) with no charge or mass.\n\n**Exam tips**\n\n- To choose a source for a use, discuss **both** the type of radiation (penetration, ionisation) **and** the half-life.\n- Show the steps of halving in a table if the time is a whole number of half-lives.\n- For \"random\", say \"cannot predict when a particular nucleus will decay\"; for \"spontaneous\", say \"not affected by external factors\"."
      }
    ],
    "facts": [
      {
        "name": "Half-life",
        "note": "Time for half the radioactive nuclei in a sample to decay."
      },
      {
        "name": "Decay constant",
        "note": "λ = ln 2 / t½; N = N₀e^(−λt)."
      },
      {
        "name": "Penetration",
        "note": "Alpha stopped by paper; beta by aluminium; gamma reduced by thick lead."
      },
      {
        "name": "Activity",
        "note": "A = λN, measured in becquerels (Bq): one decay per second."
      },
      {
        "name": "Random and spontaneous",
        "note": "Random: cannot predict which nucleus decays next. Spontaneous: unaffected by temperature, pressure or chemistry."
      },
      {
        "name": "Background radiation",
        "note": "Measure it first and subtract it from every count rate."
      }
    ],
    "quiz": [
      {
        "q": "Which radiation is most ionising?",
        "options": [
          "Alpha",
          "Beta",
          "Gamma",
          "All the same"
        ],
        "answer": 0,
        "why": "Alpha particles are large and highly charged."
      },
      {
        "q": "After 3 half-lives, the fraction left is:",
        "options": [
          "1/3",
          "1/6",
          "1/8",
          "1/9"
        ],
        "answer": 2,
        "why": "½ × ½ × ½."
      },
      {
        "q": "In beta-minus decay the atomic number:",
        "options": [
          "decreases by 2",
          "increases by 1",
          "stays the same",
          "decreases by 1"
        ],
        "answer": 1,
        "why": "A neutron turns into a proton."
      },
      {
        "q": "Which is stopped by thin paper?",
        "options": [
          "Alpha",
          "Beta",
          "Gamma",
          "X-rays"
        ],
        "answer": 0,
        "why": "Alpha has very short range."
      },
      {
        "q": "A source gives 520 counts per minute with a background of 20 counts per minute. Its half-life is 3.0 h. What will the counter read after 6.0 h?",
        "options": [
          "130 counts per minute",
          "125 counts per minute",
          "145 counts per minute",
          "105 counts per minute"
        ],
        "answer": 2,
        "why": "Corrected 500 halves twice to 125; adding the background 20 gives 145."
      },
      {
        "q": "Which radiation is not deflected by a magnetic field?",
        "options": [
          "Alpha",
          "Beta-minus",
          "Beta-plus",
          "Gamma"
        ],
        "answer": 3,
        "why": "Gamma rays carry no charge."
      },
      {
        "q": "U-238 (Z = 92) emits an alpha particle, then two beta-minus particles. What is the product?",
        "options": [
          "²³⁴₉₂U",
          "²³⁴₉₀Th",
          "²³⁰₉₀Th",
          "²³⁸₉₀Th"
        ],
        "answer": 0,
        "why": "Alpha: A − 4, Z − 2; each β⁻: Z + 1. So A = 234, Z = 92."
      },
      {
        "q": "A sample has N = 2.0 × 10¹⁸ undecayed nuclei and λ = 1.0 × 10⁻⁶ s⁻¹. What is its activity?",
        "options": [
          "2.0 × 10²⁴ Bq",
          "2.0 × 10¹² Bq",
          "5.0 × 10⁻²⁵ Bq",
          "2.0 × 10⁶ Bq"
        ],
        "answer": 1,
        "why": "A = λN = 1.0 × 10⁻⁶ × 2.0 × 10¹⁸ = 2.0 × 10¹² Bq."
      },
      {
        "q": "Radioactive decay is spontaneous. This means it…",
        "options": [
          "cannot be predicted for a particular nucleus",
          "happens very quickly",
          "is not affected by external conditions such as temperature",
          "needs a trigger to start"
        ],
        "answer": 2,
        "why": "Spontaneous means external factors do not change the decay; the unpredictability is its randomness."
      },
      {
        "q": "What is one becquerel?",
        "options": [
          "One joule per kilogram",
          "One count per minute",
          "One undecayed nucleus",
          "One decay per second"
        ],
        "answer": 3,
        "why": "Activity is measured in decays per second: 1 Bq = 1 s⁻¹."
      }
    ],
    "written": {
      "prompt": "Technetium-99m (half-life 6 hours, gamma emitter) is used as a medical tracer. Explain why its type of radiation and half-life make it suitable, and calculate the fraction remaining after 24 hours.",
      "outline": "Gamma escapes the body to be detected and is weakly ionising (less cell damage); 6 h half-life long enough to image, short enough to decay quickly. 24 h = 4 half-lives → 1/16 remains."
    },
    "cards": [
      [
        "What is an alpha particle?",
        "2 protons and 2 neutrons (a helium nucleus)."
      ],
      [
        "Three ways to reduce radiation dose",
        "Less time, more distance, shielding."
      ],
      [
        "Decay constant formula",
        "λ = ln 2 / t½"
      ],
      [
        "Activity formula",
        "A = λN"
      ],
      [
        "What does 'random' decay mean?",
        "You cannot predict which nucleus will decay next, or when."
      ],
      [
        "What does 'spontaneous' decay mean?",
        "It is not affected by external conditions."
      ],
      [
        "Correcting a count rate",
        "Subtract the background count rate."
      ]
    ],
    "practice": [
      {
        "prompt": "The activity of a radioactive sample falls from 640 Bq to 80 Bq in 24 hours. (a) Find the half-life. (b) Find the activity after a further 16 hours. (c) Explain why the measured count rate from a detector would not fall exactly to these values.",
        "outline": "(a) 640 → 320 → 160 → 80 is 3 half-lives in 24 h, so t½ = 8.0 h. (b) 16 h = 2 more half-lives: 80 → 40 → 20 Bq. (c) Decay is random, so count rates fluctuate; background radiation adds to the count; the detector records only some of the emissions. Marks: number of half-lives, t½, further activity, two valid reasons."
      },
      {
        "prompt": "Carbon-14 has a half-life of 5730 years. (a) Calculate the decay constant in yr⁻¹. (b) A wooden artefact found near an old settlement has a carbon-14 activity per gram that is 30% of that of living wood. Calculate its age. (c) Explain why carbon dating cannot be used reliably for an object about 100 000 years old, or for one only 20 years old.",
        "outline": "(a) λ = ln 2 ÷ 5730 ≈ 1.21 × 10⁻⁴ yr⁻¹. (b) 0.30 = e^(−λt) → t = ln(1/0.30) ÷ 1.21 × 10⁻⁴ ≈ 9950 years (about 1.0 × 10⁴ years). (c) 100 000 years is over 17 half-lives: the activity is so small it cannot be distinguished from background. 20 years is a tiny fraction of a half-life: the change in activity is too small to measure. Marks: λ, exponential equation, logarithm, age; both explanations."
      }
    ]
  },
  {
    "id": "particle-physics",
    "grade": 12,
    "title": "Particle physics",
    "summary": "The nuclear atom from alpha scattering, nuclide notation, alpha and beta decay with neutrinos, and the quark model of hadrons.",
    "sections": [
      {
        "title": "The nucleus and decay equations",
        "body": "**Alpha-particle scattering** (Geiger and Marsden, explained by Rutherford): alpha particles fired at thin gold foil.\n- Most passed straight through → the atom is **mostly empty space**.\n- A few were deflected through large angles → the positive charge and most of the mass are in a tiny **nucleus**.\n\n**Nuclide notation:** ᴬ_Z X, where A is the **nucleon number** (protons + neutrons) and Z the **proton number**. **Isotopes** have the same Z but different numbers of neutrons.\n\n**Decays** conserve nucleon number and charge:\n\n| Decay | Emitted | Change |\n|---|---|---|\n| α | ⁴₂He | A − 4, Z − 2 |\n| β⁻ | electron + **antineutrino** | Z + 1 |\n| β⁺ | positron + **neutrino** | Z − 1 |\n| γ | photon | no change in A or Z |\n\nExample: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\n\nIn beta decay the energy is shared between the beta particle and the (anti)neutrino, which is why beta particles have a **range of energies**: this was the evidence for the neutrino."
      },
      {
        "title": "Fundamental particles and quarks",
        "body": "**Leptons** are fundamental and feel no strong force: the electron, the neutrino and their antiparticles.\n\n**Hadrons** are made of **quarks** and feel the strong force:\n- **baryons** = three quarks (proton, neutron)\n- **mesons** = a quark and an antiquark\n\n| Quark | Charge |\n|---|---|\n| up (u) | +⅔e |\n| down (d) | −⅓e |\n| strange (s) | −⅓e |\n\nAntiquarks have the opposite charge.\n\n- **proton = uud:** ⅔ + ⅔ − ⅓ = **+1**\n- **neutron = udd:** ⅔ − ⅓ − ⅓ = **0**\n\n**Beta decay in quark terms:**\n- β⁻: a **down quark becomes an up quark**: d → u + e⁻ + ν̄ (a neutron becomes a proton)\n- β⁺: an **up quark becomes a down quark**: u → d + e⁺ + ν (a proton becomes a neutron)\n\nBeta decay is caused by the **weak interaction**. Every particle has an **antiparticle** of equal mass and opposite charge."
      },
      {
        "title": "Sizes, quark flavours and conservation",
        "body": "**Sizes.** A nucleus has a diameter of about **10⁻¹⁵ m to 10⁻¹⁴ m**; an atom is about **10⁻¹⁰ m** across, roughly 10⁵ times larger. If a nucleus were a 1 cm marble in the middle of Champ de Mars, the atom would be about 1 km across.\n\n**Six flavours of quark:**\n\n| Quark | Charge |\n|---|---|\n| up (u), charm (c), top (t) | +⅔e |\n| down (d), strange (s), bottom (b) | −⅓e |\n\nEach has an antiquark with the **opposite charge** (ū is −⅔e; d̄ and s̄ are +⅓e). Quarks are never found alone, only in hadrons.\n\n**Building hadrons:**\n- baryons (qqq): proton uud, neutron udd\n- antibaryons (q̄q̄q̄): antiproton ūūd̄, with charge −1\n- mesons (qq̄): for example π⁺ = ud̄ (charge +1), π⁻ = dū (−1), K⁺ = us̄ (+1)\n\n**Conservation in nuclear decays and particle reactions:**\n- **charge** is always conserved\n- **nucleon number** (more generally, baryon number) is conserved\n- mass–energy and momentum are conserved\n\nExtra energy released in a decay appears as kinetic energy of the products (and as gamma photons). In β decay it is shared between the electron (or positron) and the (anti)neutrino, which is why the electron energies form a **continuous spectrum**.\n\n**The four fundamental forces** (for context): gravity, electromagnetic, the **strong** force (holds quarks together and binds nucleons in the nucleus) and the **weak** force (responsible for β decay, the only process that changes one quark flavour into another)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: charges of mesons.**\n- K⁺ = us̄: +⅔ + ⅓ = **+1e**.\n- π⁻ = dū: −⅓ − ⅔ = **−1e**.\n- A meson made of u and ū has charge **0**; the neutral pion π⁰ is a meson of this kind.\n\n**Example 2: counting quarks.** How many up and down quarks are in a nucleus of ²³⁵₉₂U?\n- 92 protons (uud) and 235 − 92 = 143 neutrons (udd).\n- Up quarks: 2 × 92 + 143 = **327**. Down quarks: 92 + 2 × 143 = **378**.\n- Charge check: 327 × ⅔ − 378 × ⅓ = 218 − 126 = 92 ✓.\n\n**Example 3: a β⁺ decay.** Carbon-11 (Z = 6) decays by β⁺ emission.\n- ¹¹₆C → ¹¹₅B + ⁰₊₁e + ν (an electron neutrino).\n- Nucleon number: 11 = 11 + 0 ✓. Charge: 6 = 5 + 1 ✓.\n- Quark change: u → d + e⁺ + ν; charge +⅔ = −⅓ + 1 + 0 ✓.\n\n**Example 4: is it possible?** Could a neutron decay as n → p + e⁻?\n- Charge: 0 = +1 − 1 ✓. Nucleon number ✓.\n- But then the electron would always have the same energy, which is not what is observed. An **antineutrino** must also be emitted to share the energy (and conserve lepton number, a quantity you will meet later): n → p + e⁻ + ν̄."
      },
      {
        "title": "Common mistakes",
        "body": "- **Giving the antiquark the same charge as the quark**: d̄ is +⅓e, not −⅓e.\n- **Mixing up neutrino and antineutrino:** β⁻ emits an electron **antineutrino**; β⁺ emits an electron **neutrino**.\n- **Calling the electron a hadron**: electrons and neutrinos are leptons and contain no quarks.\n- **Saying the β particle comes from the electron cloud**; it is created in the nucleus when a quark changes flavour.\n- **Forgetting the charge subscript on a positron** (⁰₊₁e) or an electron (⁰₋₁e) in nuclear equations.\n- **Saying the strong force causes beta decay**; it is the weak interaction.\n\n**Exam tips**\n\n- Always show a conservation check (charge, and nucleon number) under a nuclear or quark equation.\n- For alpha scattering, link each observation to its conclusion in one sentence.\n- Learn the quark charges as fractions; most marks come from adding them correctly."
      }
    ],
    "facts": [
      {
        "name": "Alpha scattering",
        "note": "Most alphas pass through (atom mostly empty); a few deflect sharply (small, dense, positive nucleus)."
      },
      {
        "name": "Quark charges",
        "note": "up +⅔e, down −⅓e, strange −⅓e; antiquarks have opposite charge."
      },
      {
        "name": "Proton and neutron",
        "note": "Proton uud (+1); neutron udd (0)."
      },
      {
        "name": "Beta decay",
        "note": "β⁻: d → u + e⁻ + antineutrino. β⁺: u → d + e⁺ + neutrino. Caused by the weak interaction."
      },
      {
        "name": "Hadrons and leptons",
        "note": "Baryons: 3 quarks; mesons: quark + antiquark. Leptons (electron, neutrino) are fundamental."
      },
      {
        "name": "Six quark flavours",
        "note": "u, c, t: +⅔e. d, s, b: −⅓e. Antiquarks have the opposite charge."
      },
      {
        "name": "Sizes",
        "note": "Nucleus about 10⁻¹⁵–10⁻¹⁴ m across; atom about 10⁻¹⁰ m."
      },
      {
        "name": "Conservation in decays",
        "note": "Charge and nucleon (baryon) number are always conserved, as are mass–energy and momentum."
      }
    ],
    "quiz": [
      {
        "q": "The quark composition of a neutron is:",
        "options": [
          "uud",
          "udd",
          "uuu",
          "ud̄"
        ],
        "answer": 1,
        "why": "⅔ − ⅓ − ⅓ = 0, the neutron's charge."
      },
      {
        "q": "In β⁻ decay, a down quark changes into:",
        "options": [
          "an up quark",
          "a strange quark",
          "a down antiquark",
          "an electron only"
        ],
        "answer": 0,
        "why": "d → u + e⁻ + ν̄, turning a neutron into a proton."
      },
      {
        "q": "Most alpha particles passing straight through gold foil shows that:",
        "options": [
          "the nucleus is negative",
          "electrons orbit in shells",
          "atoms are mostly empty space",
          "alpha particles are very small"
        ],
        "answer": 2,
        "why": "Little was in their way, so most of the atom is empty space."
      },
      {
        "q": "A meson consists of:",
        "options": [
          "three quarks",
          "two leptons",
          "three antiquarks",
          "a quark and an antiquark"
        ],
        "answer": 3,
        "why": "Mesons are quark–antiquark pairs; baryons have three quarks."
      },
      {
        "q": "What is the charge of a meson made of an up quark and a strange antiquark (us̄)?",
        "options": [
          "+1e",
          "0",
          "−1e",
          "+⅓e"
        ],
        "answer": 0,
        "why": "+⅔e + ⅓e = +1e (the antistrange quark has charge +⅓e)."
      },
      {
        "q": "How many up quarks are there in a helium-4 nucleus (2 protons, 2 neutrons)?",
        "options": [
          "4",
          "6",
          "12",
          "2"
        ],
        "answer": 1,
        "why": "Each proton (uud) has 2 and each neutron (udd) has 1: 2 × 2 + 2 × 1 = 6."
      },
      {
        "q": "What is the approximate diameter of a nucleus?",
        "options": [
          "10⁻¹⁰ m",
          "10⁻⁶ m",
          "10⁻¹⁵ m to 10⁻¹⁴ m",
          "10⁻²⁰ m"
        ],
        "answer": 2,
        "why": "Nuclei are about 10⁵ times smaller than atoms, which are about 10⁻¹⁰ m across."
      },
      {
        "q": "Which of these particles is a lepton?",
        "options": [
          "Proton",
          "Pion",
          "Neutron",
          "Electron neutrino"
        ],
        "answer": 3,
        "why": "Leptons (electrons, neutrinos) are fundamental and contain no quarks."
      },
      {
        "q": "In β⁺ decay, which particle is emitted together with the positron?",
        "options": [
          "An electron neutrino",
          "An electron antineutrino",
          "A photon only",
          "An alpha particle"
        ],
        "answer": 0,
        "why": "β⁺: u → d + e⁺ + ν; β⁻ is the decay that gives an antineutrino."
      },
      {
        "q": "How many flavours of quark are there?",
        "options": [
          "Three",
          "Six",
          "Two",
          "Four"
        ],
        "answer": 1,
        "why": "Up, down, strange, charm, top and bottom."
      }
    ],
    "written": {
      "prompt": "(a) Uranium-238 (proton number 92) decays by alpha emission to thorium. Write the nuclear equation. (b) Thorium-234 decays by β⁻ emission to protactinium. Write the equation, including the particle that carries away some of the energy. (c) Explain the β⁻ decay in terms of quarks and show that charge is conserved.",
      "outline": "(a) ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. (b) ²³⁴₉₀Th → ²³⁴₉₁Pa + ⁰₋₁e + ν̄ (electron antineutrino). (c) A neutron (udd) becomes a proton (uud): d → u + e⁻ + ν̄. Charge: −⅓ = +⅔ + (−1) + 0 ✓. Weak interaction responsible."
    },
    "cards": [
      [
        "Proton quarks",
        "uud"
      ],
      [
        "Charge of a down quark",
        "−⅓e"
      ],
      [
        "β⁻ emits an electron and…",
        "an electron antineutrino."
      ],
      [
        "Baryon vs meson",
        "Baryon: 3 quarks. Meson: quark + antiquark."
      ],
      [
        "Charge of the anti-down quark (d̄)",
        "+⅓e"
      ],
      [
        "Six quark flavours",
        "Up, down, strange, charm, top, bottom."
      ],
      [
        "Which force causes beta decay?",
        "The weak interaction."
      ],
      [
        "Why do beta particles have a range of energies?",
        "The energy is shared with a neutrino or antineutrino."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Show, using quark charges, that the proton has charge +1e and the neutron has charge 0. (b) Write the nuclear equation for the β⁺ decay of carbon-11 (Z = 6) to boron, and check that charge and nucleon number are conserved.",
        "outline": "(a) Proton uud: ⅔ + ⅔ − ⅓ = +1. Neutron udd: ⅔ − ⅓ − ⅓ = 0. (b) ¹¹₆C → ¹¹₅B + ⁰₊₁e + ν. Nucleon number 11 = 11 + 0 + 0; charge 6 = 5 + 1 + 0. Marks: both sums, correct product, positron and neutrino, both checks."
      },
      {
        "prompt": "(a) Describe the alpha-particle scattering experiment and state two conclusions about the atom, linking each to an observation. (b) A nucleus of ²³⁵₉₂U is made of protons and neutrons. Calculate the number of up quarks and down quarks in it, and use them to check its charge. (c) A particle is made of a strange quark and an anti-up quark. State whether it is a baryon or a meson and calculate its charge.",
        "outline": "(a) A thin gold foil in a vacuum is bombarded with a narrow beam of alpha particles; a detector measures how many are scattered at each angle. Most pass straight through → atom is mostly empty space. A very few are deflected by more than 90° → positive charge and most of the mass are concentrated in a tiny nucleus. (b) 92 p, 143 n; up = 2 × 92 + 143 = 327; down = 92 + 2 × 143 = 378; charge = 327 × ⅔ − 378 × ⅓ = 218 − 126 = +92e ✓. (c) Quark + antiquark: meson; charge = −⅓ − ⅔ = −1e. Marks: apparatus and vacuum, two observation–conclusion pairs, neutron number, quark counts, charge check, meson, charge."
      }
    ]
  },
  {
    "id": "revision-as-physics",
    "grade": 12,
    "title": "AS revision",
    "summary": "A structured review of AS physics, linking topics together, with a mixed problem and the exam habits that gain marks.",
    "sections": [
      {
        "title": "Key equations by topic",
        "body": "| Topic | Equations to know cold |\n|---|---|\n| Kinematics | v = u + at, s = ut + ½at², v² = u² + 2as |\n| Dynamics | F = ma, p = mv, F = Δp/Δt |\n| Forces | moment = Fd, Δp = ρgh, upthrust = ρgV |\n| Energy | W = Fs cos θ, Eₖ = ½mv², ΔEₚ = mgΔh, P = Fv |\n| Materials | F = kx, E = σ/ε, energy = ½Fx |\n| Waves | v = fλ, λ = ax/D, d sin θ = nλ |\n| Electricity | Q = It, V = IR, R = ρL/A, P = VI, E = I(R + r) |\n| Particles | quark charges, decay equations |\n\nMany are on the data sheet, but knowing them saves time and helps you spot which one to use.\n\n**Revision plan:** for each topic, write a one-page summary from memory, check it against your notes, then do timed questions. Return to weak topics after a few days rather than all at once."
      },
      {
        "title": "Linking topics: a mixed problem",
        "body": "**A 1500 kg car climbs a slope at a steady 20 m s⁻¹. The road rises 1 m for every 20 m travelled along it (sin θ = 0.05). Resistive forces total 600 N.**\n\n**Forces along the slope (equilibrium, steady speed):**\ndriving force = mg sin θ + resistance\n= 1500 × 9.81 × 0.05 + 600 = 736 + 600 ≈ **1340 N**.\n\n**Power:** P = Fv = 1336 × 20 ≈ **26.7 kW**.\n\n**Energy view:** each second the car rises 20 × 0.05 = 1.0 m, gaining 1500 × 9.81 × 1.0 ≈ 14.7 kJ of GPE, and does 600 × 20 = 12 kJ of work against resistance: total ≈ 26.7 kJ per second. ✓ Two methods, same answer.\n\nThis question uses resolving (forces), equilibrium, P = Fv (energy) and GPE in one go. Exam questions often link topics this way."
      },
      {
        "title": "Exam technique",
        "body": "- **Units and significant figures:** give a unit with every answer and use the same number of s.f. as the data (usually 2 or 3).\n- **Show the equation first**, then substitute, then the answer: method marks reward working.\n- **Definitions** must be precise: e.g. 'the Young modulus is stress divided by strain', 'e.m.f. is the energy transferred to electrical energy per unit charge'.\n- **Explain questions:** state the physics principle, then apply it to the situation.\n- **Graphs:** label axes with quantity and unit, use over half the grid, draw a thin best-fit line, and use a large triangle for gradients.\n- **Practical paper:** record raw readings to the precision of the instrument, repeat readings, and estimate uncertainties.\n- **Check reasonableness:** a car's speed of 3000 m s⁻¹ or a current of 10⁶ A in a torch means a slip somewhere."
      },
      {
        "title": "Practical skills checklist",
        "body": "The practical paper rewards careful habits more than clever physics:\n\n| Skill | What examiners want |\n|---|---|\n| Recording | a table with quantity and unit in each heading; raw readings to the instrument's resolution; repeats |\n| Uncertainty | absolute uncertainty for each instrument; half the range for repeated readings; percentage for the final answer |\n| Graphs | axes labelled with quantity and unit; sensible scales using more than half the grid; plotted points within half a small square |\n| Gradients | a large triangle (at least half the length of the line); read points from the line, not the data table |\n| Limitations | specific sources of error (e.g. \"difficult to judge the exact moment the ball hits the floor\") |\n| Improvements | a matching specific fix (e.g. \"use light gates connected to a timer\") |\n\n**Planning questions** usually ask for: the independent and dependent variables, the variables kept constant, the apparatus, how to measure each quantity, a safety precaution, and how the data will be analysed (often a straight-line graph whose gradient gives the answer).\n\n**Straight-line forms to recognise:**\n- T² = (4π²/g)L: plot T² against L, gradient 4π²/g\n- R = (ρ/A)L: plot R against L, gradient ρ/A\n- h = ½gt²: plot h against t², gradient g/2"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: momentum then energy (a ballistic pendulum).** A 0.010 kg pellet at 200 m s⁻¹ embeds itself in a 1.99 kg block hanging on strings.\n- Momentum: 0.010 × 200 = 2.0 N s = 2.0 kg × v, so v = **1.0 m s⁻¹** just after impact.\n- The block then swings up: ½v² = gh, so h = 1.0 ÷ (2 × 9.81) = **0.051 m**.\n- KE before impact: ½ × 0.010 × 200² = 200 J; just after: ½ × 2.0 × 1.0² = 1.0 J. The collision is very inelastic, which is why energy conservation cannot be used **across** the collision, only after it.\n\n**Example 2: electricity and energy.** A water pump on a farm runs from 230 V and draws 4.0 A. It lifts 300 kg of water through 5.0 m every minute.\n- Input power = VI = 230 × 4.0 = 920 W.\n- Useful power = 300 × 9.81 × 5.0 ÷ 60 ≈ 245 W.\n- Efficiency = 245 ÷ 920 ≈ **27%**.\n\n**Example 3: materials and energy.** A spring launcher (k = 400 N m⁻¹) is compressed by 0.10 m and fires a 0.050 kg ball straight up.\n- Elastic energy = ½kx² = ½ × 400 × 0.010 = 2.0 J.\n- Ignoring air resistance: mgh = 2.0, so h = 2.0 ÷ (0.050 × 9.81) ≈ **4.1 m**.\n\n**Example 4: waves.** Light of wavelength 550 nm falls on a grating with 300 lines per mm.\n- d = 1 ÷ 300 000 = 3.33 × 10⁻⁶ m; sin θ = 550 × 10⁻⁹ ÷ 3.33 × 10⁻⁶ = 0.165.\n- First order at **θ = 9.5°**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Rounding in the middle** of a long calculation; keep at least one extra significant figure until the end.\n- **Missing unit conversions:** mm to m, minutes to seconds, kW to W, lines per mm to d in metres.\n- **Vague definitions:** \"work is force times distance\" loses the mark; it must be \"force × displacement **in the direction of the force**\".\n- **Using energy conservation across an inelastic collision.** Use momentum for the collision, then energy afterwards.\n- **Writing \"the current is used up\"** or \"the battery runs out of charge\"; charge is conserved, energy is transferred.\n- **Quoting a final answer with no unit**, which usually loses the mark even if the number is right."
      }
    ],
    "facts": [
      {
        "name": "Suvat equations",
        "note": "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t; constant acceleration only."
      },
      {
        "name": "Momentum and force",
        "note": "p = mv; F = Δp/Δt."
      },
      {
        "name": "Power",
        "note": "P = W/t = Fv = VI."
      },
      {
        "name": "Exam answers",
        "note": "Equation, substitution, answer with unit and sensible significant figures."
      },
      {
        "name": "Collisions then motion",
        "note": "Use conservation of momentum across the collision, then conservation of energy for the motion afterwards."
      },
      {
        "name": "Planning answers",
        "note": "State variables (independent, dependent, controlled), method, safety, and a straight-line graph for the analysis."
      }
    ],
    "quiz": [
      {
        "q": "A unit of momentum is:",
        "options": [
          "N s",
          "N m",
          "J s⁻¹",
          "kg m s⁻²"
        ],
        "answer": 0,
        "why": "Impulse FΔt = Δp, so N s is a unit of momentum."
      },
      {
        "q": "Stress divided by strain gives the:",
        "options": [
          "spring constant",
          "Young modulus",
          "work done",
          "elastic limit"
        ],
        "answer": 1,
        "why": "That is the definition of the Young modulus."
      },
      {
        "q": "Wavelength of an electromagnetic wave of frequency 1.5 × 10¹⁴ Hz in a vacuum?",
        "options": [
          "4.5 × 10²² m",
          "5.0 × 10⁵ m",
          "2.0 × 10⁻⁶ m",
          "2.0 × 10⁶ m"
        ],
        "answer": 2,
        "why": "λ = c/f = 3.0 × 10⁸ ÷ 1.5 × 10¹⁴ = 2.0 × 10⁻⁶ m."
      },
      {
        "q": "A source of e.m.f. 6.0 V and internal resistance 2.0 Ω delivers 0.50 A. Terminal p.d.?",
        "options": [
          "6.0 V",
          "7.0 V",
          "1.0 V",
          "5.0 V"
        ],
        "answer": 3,
        "why": "V = E − Ir = 6.0 − 1.0 = 5.0 V."
      },
      {
        "q": "A 0.010 kg pellet at 200 m s⁻¹ embeds in a 1.99 kg block at rest. What is their speed just after?",
        "options": [
          "200 m s⁻¹",
          "2.0 m s⁻¹",
          "1.0 m s⁻¹",
          "0.50 m s⁻¹"
        ],
        "answer": 2,
        "why": "Momentum 2.0 N s is shared by 2.0 kg: v = 1.0 m s⁻¹."
      },
      {
        "q": "A pump takes 920 W of electrical power and gives 245 W of useful output. What is its efficiency?",
        "options": [
          "73%",
          "37%",
          "3.8%",
          "27%"
        ],
        "answer": 3,
        "why": "245 ÷ 920 ≈ 0.27 = 27%."
      },
      {
        "q": "A spring (k = 400 N m⁻¹) compressed 0.10 m fires a 0.050 kg ball straight up. How high does it rise? (ignore air resistance)",
        "options": [
          "4.1 m",
          "2.0 m",
          "8.2 m",
          "0.41 m"
        ],
        "answer": 0,
        "why": "½kx² = 2.0 J = mgh, so h = 2.0 ÷ (0.050 × 9.81) ≈ 4.1 m."
      },
      {
        "q": "Which of these is a scalar quantity?",
        "options": [
          "Momentum",
          "Kinetic energy",
          "Weight",
          "Acceleration"
        ],
        "answer": 1,
        "why": "Energy has size only; the other three have direction."
      },
      {
        "q": "Light of wavelength 550 nm falls on a grating with 300 lines per mm. At what angle is the first-order maximum?",
        "options": [
          "19.3°",
          "0.17°",
          "9.5°",
          "80.5°"
        ],
        "answer": 2,
        "why": "d = 3.33 × 10⁻⁶ m, sin θ = 550 × 10⁻⁹ ÷ 3.33 × 10⁻⁶ = 0.165, θ ≈ 9.5°."
      },
      {
        "q": "Kirchhoff's second law is a statement of the conservation of…",
        "options": [
          "charge",
          "momentum",
          "mass",
          "energy"
        ],
        "answer": 3,
        "why": "Round a loop, the energy given to each coulomb equals the energy it transfers."
      }
    ],
    "written": {
      "prompt": "A car of mass 1500 kg travels at a constant 20 m s⁻¹ up a slope where sin θ = 0.05. The total resistive force is 600 N. (Take g = 9.81 m s⁻².) (a) Explain why the resultant force on the car is zero. (b) Calculate the driving force. (c) Calculate the output power of the engine. (d) The engine is switched off. Describe what happens to the car's motion, using Newton's laws.",
      "outline": "(a) Constant velocity → zero acceleration → zero resultant force (Newton's first law). (b) mg sin θ = 1500 × 9.81 × 0.05 ≈ 736 N; driving force = 736 + 600 ≈ 1340 N. (c) P = Fv ≈ 1336 × 20 ≈ 26.7 kW. (d) Resultant force of about 1340 N acts down the slope, so the car decelerates (a ≈ 0.89 m s⁻²) and slows; as speed falls, resistive forces change, but it keeps decelerating until it stops."
    },
    "cards": [
      [
        "Steady speed means…",
        "resultant force is zero."
      ],
      [
        "Component of weight down a slope",
        "mg sin θ"
      ],
      [
        "Order of a calculation answer",
        "Equation → substitution → answer with unit."
      ],
      [
        "Gradient from a graph",
        "Use a large triangle on the best-fit line."
      ],
      [
        "Graph to find g from a pendulum",
        "T² against L; gradient = 4π²/g."
      ],
      [
        "Precise definition of work done",
        "Force × displacement in the direction of the force."
      ],
      [
        "Inelastic collision then a swing upwards",
        "Momentum for the collision; energy for the swing."
      ],
      [
        "Plotted points must be accurate to…",
        "within half a small square."
      ]
    ],
    "practice": [
      {
        "prompt": "A spring launcher with spring constant 400 N m⁻¹ is compressed by 0.10 m and used to fire a 0.050 kg ball vertically upwards. (a) Calculate the elastic potential energy stored. (b) Calculate the maximum height reached, ignoring air resistance. (c) Calculate the speed of the ball as it leaves the launcher, assuming all the stored energy becomes kinetic energy.",
        "outline": "(a) ½kx² = ½ × 400 × 0.10² = 2.0 J. (b) h = 2.0 ÷ (0.050 × 9.81) ≈ 4.1 m. (c) ½ × 0.050 × v² = 2.0 → v² = 80 → v ≈ 8.9 m s⁻¹. Marks: elastic energy, GPE equation, KE equation, answers with units."
      },
      {
        "prompt": "A 0.010 kg pellet travelling horizontally at 200 m s⁻¹ hits and embeds itself in a 1.99 kg wooden block hanging from light strings. (a) Calculate the speed of the block and pellet just after the impact. (b) Calculate the kinetic energy lost in the impact and state where it goes. (c) Calculate the height through which the block rises. (d) Explain why the height cannot be found by equating the pellet's initial kinetic energy to the final potential energy.",
        "outline": "(a) 0.010 × 200 = 2.00 × v → v = 1.0 m s⁻¹. (b) Before 200 J; after 1.0 J; 199 J lost, mainly to thermal energy (heating the block and pellet), sound and deforming the wood. (c) h = v²/2g = 1.0 ÷ 19.62 ≈ 0.051 m (5.1 cm). (d) The collision is inelastic: most of the kinetic energy is transferred to other forms, so only momentum is conserved during the impact; energy conservation applies only to the swing afterwards. Marks: momentum conservation, both KE values, energy destinations, height, explanation."
      }
    ]
  }
];
