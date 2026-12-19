import type { HsLesson } from "../types";

// Grade 12 physics: the full year, one lesson per unit of the year plan, in order.

export const g12Physics: HsLesson[] = [
  {
    id: "units-uncertainty",
    grade: 12,
    title: "Physical quantities, units and uncertainties",
    summary: "SI base units, checking equations with units, scalars and vectors, and handling errors and uncertainties in measurements.",
    sections: [
      {
        title: "SI units and homogeneity",
        body: "Every physical quantity is a **number × unit**. The seven **SI base units** used at this level include:\n\n| Quantity | Base unit |\n|---|---|\n| mass | kilogram (kg) |\n| length | metre (m) |\n| time | second (s) |\n| current | ampere (A) |\n| temperature | kelvin (K) |\n| amount of substance | mole (mol) |\n\nOther units are **derived**: force N = kg m s⁻², energy J = kg m² s⁻², power W = kg m² s⁻³.\n\nAn equation is **homogeneous** if every term has the same base units. Check v² = u² + 2as: v² is m² s⁻²; 2as is (m s⁻²)(m) = m² s⁻². ✓ Homogeneity is necessary but not sufficient: it cannot check numbers such as the 2.\n\n**Prefixes:** p 10⁻¹², n 10⁻⁹, μ 10⁻⁶, m 10⁻³, k 10³, M 10⁶, G 10⁹, T 10¹².\n\n**Scalars** have size only (mass, energy, speed). **Vectors** have size and direction (displacement, velocity, force, momentum). Add vectors with a triangle or by resolving: a force F at angle θ has components **F cos θ** and **F sin θ**."
      },
      {
        title: "Errors and uncertainties",
        body: "- **Random errors** scatter readings either side of the true value; reduce them by repeating and averaging.\n- **Systematic errors** shift every reading the same way (a zero error, a slow stopwatch); repeating does **not** remove them.\n- **Precise** readings are close to each other; **accurate** readings are close to the true value.\n\n**Combining uncertainties:**\n\n| Calculation | Rule |\n|---|---|\n| add or subtract | **add absolute** uncertainties |\n| multiply or divide | **add percentage** uncertainties |\n| power xⁿ | **multiply the percentage** by n |\n\n**Example:** density ρ = m/V with m = 50.0 ± 0.5 g (1%) and V = 20.0 ± 0.4 cm³ (2%).\nρ = 2.50 g cm⁻³, uncertainty 1% + 2% = 3% = 0.075, so **ρ = 2.50 ± 0.08 g cm⁻³**.\n\n**Example:** a square of side 4.0 ± 0.1 cm (2.5%) has area 16 cm² ± 5%, i.e. **16.0 ± 0.8 cm²**.\n\nGive the final uncertainty to 1 (or 2) significant figures and the value to the same decimal place."
      }
    ],
    facts: [
      {
        name: "SI base units",
        note: "kg, m, s, A, K, mol (and cd). Derived units are built from these, e.g. N = kg m s⁻²."
      },
      {
        name: "Homogeneity",
        note: "Every term of a correct equation has the same base units."
      },
      {
        name: "Random and systematic errors",
        note: "Random errors scatter readings and are reduced by averaging; systematic errors shift all readings one way."
      },
      {
        name: "Combining uncertainties",
        note: "Add/subtract: add absolute uncertainties. Multiply/divide: add percentages. Power n: multiply the percentage by n."
      }
    ],
    quiz: [
      {
        q: "The newton in SI base units is:",
        options: [
          "kg m s⁻¹",
          "kg m² s⁻²",
          "kg m s⁻²",
          "kg s⁻²"
        ],
        answer: 2,
        why: "F = ma, so N = kg × m s⁻² = kg m s⁻²."
      },
      {
        q: "Which of these is a vector?",
        options: [
          "Displacement",
          "Speed",
          "Energy",
          "Mass"
        ],
        answer: 0,
        why: "Displacement has both size and direction."
      },
      {
        q: "A side is measured as 4.0 ± 0.1 cm. What is the percentage uncertainty in the area of the square?",
        options: [
          "2.5%",
          "10%",
          "0.1%",
          "5%"
        ],
        answer: 3,
        why: "2.5% for the side; area is side², so 2 × 2.5% = 5%."
      },
      {
        q: "A meter that reads 0.02 V with nothing connected causes:",
        options: [
          "a random error",
          "a systematic error",
          "a percentage error only",
          "no error"
        ],
        answer: 1,
        why: "A zero error shifts every reading by the same amount: systematic."
      }
    ],
    written: {
      prompt: "A student finds the resistance of a resistor using R = V/I. V = 6.00 ± 0.06 V and I = 0.250 ± 0.005 A. (a) Calculate R. (b) Find the percentage and absolute uncertainty in R and state R with its uncertainty. (c) Show that the equation v² = u² + 2as is homogeneous.",
      outline: "(a) R = 6.00/0.250 = 24.0 Ω. (b) %V = 1%, %I = 2%; %R = 3%; absolute = 0.72 Ω → R = 24.0 ± 0.7 Ω. (c) v² and u²: m² s⁻²; 2as: (m s⁻²)(m) = m² s⁻²; all terms match. Note the constant 2 cannot be checked this way."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "kinematics",
    grade: 12,
    title: "Kinematics and projectiles",
    summary: "The equations of uniformly accelerated motion and two-dimensional projectile motion.",
    sections: [
      {
        title: "The SUVAT equations",
        body: "For **constant acceleration**: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time).\n\n- **v = u + at**\n- **s = ut + ½at²**\n- **v² = u² + 2as**\n- **s = ½(u + v)t**\n\nChoose the equation that has the three quantities you know and the one you want. Take one direction as positive. Free fall: a = g = **9.81 m/s²** downwards."
      },
      {
        title: "Projectiles",
        body: "Treat **horizontal** and **vertical** motion **separately** (ignoring air resistance):\n- Horizontal: **constant velocity**, a = 0.\n- Vertical: **constant acceleration** g downwards.\n- They share the same **time**.\n\nA ball thrown horizontally at 12 m/s from a 20 m cliff:\n- Vertical: 20 = ½ × 9.81 × t², t ≈ 2.02 s\n- Horizontal range: 12 × 2.02 ≈ **24.2 m**\n\nFor a launch at angle θ with speed u: uₓ = u cos θ, uᵧ = u sin θ."
      }
    ],
    facts: [
      {
        name: "SUVAT",
        note: "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t."
      },
      {
        name: "Projectiles",
        note: "Horizontal velocity constant; vertical acceleration g; same time for both."
      },
      {
        name: "g",
        note: "9.81 m/s² near the Earth's surface."
      }
    ],
    quiz: [
      {
        q: "A car accelerates from 10 to 30 m/s in 4 s. a = ?",
        options: [
          "5 m/s²",
          "10 m/s²",
          "2.5 m/s²",
          "20 m/s²"
        ],
        answer: 0,
        why: "(30 − 10) ÷ 4."
      },
      {
        q: "In projectile motion (no air resistance), horizontal velocity:",
        options: [
          "increases",
          "decreases",
          "stays constant",
          "is zero"
        ],
        answer: 2,
        why: "No horizontal force."
      },
      {
        q: "A stone dropped from rest falls for 3 s. Distance? (g = 9.81)",
        options: [
          "14.7 m",
          "29.4 m",
          "44.1 m",
          "88.3 m"
        ],
        answer: 2,
        why: "½ × 9.81 × 9 ≈ 44.1 m."
      },
      {
        q: "At the top of its flight, a projectile's vertical velocity is:",
        options: [
          "maximum",
          "zero",
          "equal to g",
          "equal to horizontal velocity"
        ],
        answer: 1,
        why: "It momentarily stops rising."
      }
    ],
    written: {
      prompt: "A football is kicked at 20 m/s at 30° above the horizontal on level ground. Find the time of flight, the maximum height and the horizontal range. (g = 9.81 m/s², ignore air resistance)",
      outline: "uᵧ = 10 m/s, uₓ = 17.3 m/s. Time: 0 = 10t − 4.905t² → t ≈ 2.04 s. Max height: 0 = 100 − 19.62h → h ≈ 5.10 m. Range ≈ 17.3 × 2.04 ≈ 35.3 m."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "dynamics-as",
    grade: 12,
    title: "Dynamics and momentum",
    summary: "Newton's laws, F = ma, linear momentum and its conservation, and elastic and inelastic collisions.",
    sections: [
      {
        title: "Newton's laws and F = ma",
        body: "**First law:** an object stays at rest or moves at constant velocity unless a **resultant force** acts.\n\n**Second law:** the resultant force equals the **rate of change of momentum**: F = Δp/Δt. For constant mass this gives **F = ma**.\n\n**Third law:** if A exerts a force on B, B exerts an **equal and opposite force of the same type** on A.\n\n**Example:** a 1200 kg car goes from rest to 15 m s⁻¹ in 6.0 s. a = 2.5 m s⁻², so the resultant force is **3000 N**.\n\n**Weight** W = mg, with g = 9.81 m s⁻² near the Earth's surface. Mass is the property that resists acceleration (inertia); weight is a force.\n\n**Drag and terminal velocity:** as a falling object speeds up, air resistance grows. When **drag = weight**, the resultant force is zero and the object falls at constant **terminal velocity**. A skydiver opening a parachute increases drag, decelerates, then reaches a new, lower terminal velocity."
      },
      {
        title: "Momentum and collisions",
        body: "**Momentum p = mv** (unit kg m s⁻¹ = N s), a vector.\n\n**Impulse** = FΔt = Δp: the area under a force–time graph.\n\n**Example:** a 0.20 kg ball hits a wall at 10 m s⁻¹ and rebounds at 8.0 m s⁻¹. Taking the original direction as positive: Δp = 0.20 × (−8 − 10) = −3.6 N s. If contact lasts 0.050 s the average force is **72 N**.\n\n**Conservation of momentum:** in a closed system (no external resultant force), total momentum before = total momentum after.\n\n**Example:** a 2.0 kg trolley at 3.0 m s⁻¹ hits a 1.0 kg trolley at rest and they stick: 6.0 = 3.0v, so **v = 2.0 m s⁻¹**.\nKinetic energy: before 9.0 J, after 6.0 J. Some kinetic energy became heat and sound: an **inelastic** collision.\n\n| Collision | Momentum | Kinetic energy |\n|---|---|---|\n| perfectly elastic | conserved | conserved |\n| inelastic | conserved | not conserved |\n\nFor a perfectly elastic collision, **relative speed of approach = relative speed of separation**."
      }
    ],
    facts: [
      {
        name: "Newton's second law",
        note: "Resultant force = rate of change of momentum; F = ma for constant mass."
      },
      {
        name: "Momentum",
        note: "p = mv, a vector, unit kg m s⁻¹ or N s."
      },
      {
        name: "Impulse",
        note: "FΔt = Δp, the area under a force–time graph."
      },
      {
        name: "Conservation of momentum",
        note: "In a closed system total momentum is constant; kinetic energy is also conserved only in perfectly elastic collisions."
      }
    ],
    quiz: [
      {
        q: "Momentum of a 0.5 kg ball moving at 8 m s⁻¹?",
        options: [
          "4 kg m s⁻¹",
          "16 kg m s⁻¹",
          "32 kg m s⁻¹",
          "2 kg m s⁻¹"
        ],
        answer: 0,
        why: "p = mv = 0.5 × 8 = 4 kg m s⁻¹."
      },
      {
        q: "A 0.2 kg ball hits a wall at 10 m s⁻¹ and rebounds at 8 m s⁻¹; contact lasts 0.05 s. Average force?",
        options: [
          "8 N",
          "40 N",
          "72 N",
          "3.6 N"
        ],
        answer: 2,
        why: "Δp = 0.2 × 18 = 3.6 N s; F = 3.6 ÷ 0.05 = 72 N."
      },
      {
        q: "In a perfectly elastic collision, what is conserved?",
        options: [
          "Momentum only",
          "Kinetic energy only",
          "Neither",
          "Both momentum and kinetic energy"
        ],
        answer: 3,
        why: "Momentum is always conserved in a closed system; elastic means kinetic energy is too."
      },
      {
        q: "A falling object reaches terminal velocity when:",
        options: [
          "air resistance is zero",
          "drag equals weight",
          "its acceleration equals g",
          "its weight is zero"
        ],
        answer: 1,
        why: "Drag balances weight, so the resultant force and acceleration are zero."
      }
    ],
    written: {
      prompt: "Trolley A (mass 3.0 kg) moves at 4.0 m s⁻¹ towards trolley B (mass 1.0 kg) at rest. After the collision A moves at 2.0 m s⁻¹ in its original direction. (a) Find the velocity of B after the collision. (b) Show whether the collision is elastic, using kinetic energy. (c) Check your answer using relative speeds.",
      outline: "(a) Momentum before 3.0 × 4.0 = 12 N s; after 3.0 × 2.0 + 1.0v = 12 → v = 6.0 m s⁻¹ in A's original direction. (b) KE before ½ × 3 × 16 = 24 J; after ½ × 3 × 4 + ½ × 1 × 36 = 6 + 18 = 24 J: equal, so elastic. (c) Approach speed 4.0 m s⁻¹; separation 6.0 − 2.0 = 4.0 m s⁻¹: equal, confirming elastic."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "forces-equilibrium",
    grade: 12,
    title: "Forces, moments and equilibrium",
    summary: "Moments, couples and torque, the conditions for equilibrium, resolving forces, and pressure and upthrust in fluids.",
    sections: [
      {
        title: "Moments, couples and equilibrium",
        body: "The **moment** of a force about a point = force × **perpendicular distance** from the point to the line of action (unit N m).\n\nA **couple** is a pair of equal, opposite, parallel forces that do not act along the same line. Its **torque** = one force × perpendicular distance between them. A couple turns but does not move the object along.\n\nThe **centre of gravity** is the point where the whole weight seems to act; for a uniform beam it is at the middle.\n\nAn object is in **equilibrium** when:\n1. the **resultant force is zero**, and\n2. the **resultant moment about any point is zero** (principle of moments).\n\n**Example:** a uniform 3.0 m beam of weight 120 N rests on supports at each end. Zoé (300 N) stands 1.0 m from the left end.\nMoments about the left support: R × 3.0 = 120 × 1.5 + 300 × 1.0 = 480, so **R(right) = 160 N**.\nForces: R(left) = 420 − 160 = **260 N**.\n\n**Tip:** take moments about the point where an unknown force acts; that force then has zero moment."
      },
      {
        title: "Resolving forces and fluids",
        body: "**Resolving:** a 50 N force at 30° above the horizontal has horizontal component 50 cos 30° = **43.3 N** and vertical component 50 sin 30° = **25 N**.\n\nFor three forces in equilibrium, the vectors form a **closed triangle**. Alternatively resolve in two perpendicular directions and set each sum to zero.\n\n**Density** ρ = m/V.\n\n**Pressure** p = F/A (unit Pa = N m⁻²). In a fluid the pressure due to depth h is **Δp = ρgh**.\n\nExample: at 5.0 m below the surface of fresh water, Δp = 1000 × 9.81 × 5.0 = **4.9 × 10⁴ Pa** (on top of atmospheric pressure).\n\n**Upthrust** comes from the pressure difference between the bottom and top of a submerged object:\n\n**upthrust = ρgV** (the weight of fluid displaced).\n\nExample: a 0.0020 m³ block fully submerged in sea water (ρ ≈ 1030 kg m⁻³) feels about **20 N** of upthrust. An object floats when upthrust equals its weight, which is why a boat sits higher in the denser sea water of a lagoon than in a freshwater reservoir."
      }
    ],
    facts: [
      {
        name: "Moment",
        note: "Force × perpendicular distance from the pivot to the line of action (N m)."
      },
      {
        name: "Torque of a couple",
        note: "One force × perpendicular distance between the two forces."
      },
      {
        name: "Equilibrium",
        note: "Resultant force = 0 and resultant moment about any point = 0."
      },
      {
        name: "Pressure in a fluid",
        note: "Δp = ρgh."
      },
      {
        name: "Upthrust",
        note: "ρgV, equal to the weight of fluid displaced."
      }
    ],
    quiz: [
      {
        q: "A 40 N force acts 0.25 m from a pivot, at right angles. Its moment is:",
        options: [
          "160 N m",
          "10 N m",
          "0.1 N m",
          "40 N m"
        ],
        answer: 1,
        why: "40 × 0.25 = 10 N m."
      },
      {
        q: "The conditions for equilibrium are:",
        options: [
          "resultant force zero only",
          "resultant moment zero only",
          "resultant force and resultant moment both zero",
          "velocity zero"
        ],
        answer: 2,
        why: "Both are needed: no linear acceleration and no turning."
      },
      {
        q: "A couple has forces of 15 N, 0.40 m apart. Its torque is:",
        options: [
          "12 N m",
          "3 N m",
          "37.5 N m",
          "6 N m"
        ],
        answer: 3,
        why: "Torque = 15 × 0.40 = 6.0 N m."
      },
      {
        q: "Extra pressure at 5.0 m depth in water (ρ = 1000 kg m⁻³)?",
        options: [
          "4.9 × 10⁴ Pa",
          "5.0 × 10³ Pa",
          "4.9 × 10³ Pa",
          "2.0 × 10² Pa"
        ],
        answer: 0,
        why: "ρgh = 1000 × 9.81 × 5.0 ≈ 4.9 × 10⁴ Pa."
      }
    ],
    written: {
      prompt: "A uniform beam AB is 2.0 m long and weighs 80 N. It hangs horizontally from two vertical ropes, one at A and one at B. A load of 120 N hangs 0.50 m from A. (a) State the two conditions for equilibrium. (b) Find the tension in each rope.",
      outline: "(a) Resultant force zero; resultant moment about any point zero. (b) Moments about A: T(B) × 2.0 = 80 × 1.0 + 120 × 0.50 = 140 → T(B) = 70 N. Vertical forces: T(A) + T(B) = 200 → T(A) = 130 N. Beam weight acts at its centre (1.0 m)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "work-energy-as",
    grade: 12,
    title: "Work, energy and power",
    summary: "Work done by a force, kinetic and gravitational potential energy, conservation of energy, power and efficiency.",
    sections: [
      {
        title: "Work and energy",
        body: "**Work done** W = Fs cos θ, where θ is the angle between the force and the displacement. Unit: joule (J). No work is done if the force is perpendicular to the motion.\n\n**Kinetic energy:** Eₖ = ½mv². (It can be derived from W = Fs and v² = u² + 2as.)\n\n**Gravitational potential energy change:** ΔEₚ = mgΔh, valid near the Earth's surface where g is constant.\n\n**Conservation of energy:** energy cannot be created or destroyed, only transferred.\n\n**Example:** a stone dropped from 20 m (no air resistance).\nmgh = ½mv², so v = √(2gh) = √(2 × 9.81 × 20) = **19.8 m s⁻¹**. Mass cancels.\n\n**With resistive forces:** loss in Eₚ = gain in Eₖ + work done against friction.\n\n**Example:** a 50 kg child slides down a 4.0 m high slide and reaches 7.0 m s⁻¹.\nEₚ lost = 50 × 9.81 × 4.0 = 1962 J; Eₖ gained = ½ × 50 × 49 = 1225 J.\nWork against friction = **737 J**.\n\nWork done in stretching or compressing an object is the area under the force–extension graph."
      },
      {
        title: "Power and efficiency",
        body: "**Power** is the rate of doing work: **P = W/t** (unit watt, W = J s⁻¹).\n\nFor a force moving an object at constant speed: **P = Fv**.\n\n**Example:** a car travels at a steady 25 m s⁻¹ against resistive forces of 800 N. The driving force is 800 N, so P = 800 × 25 = **20 kW**.\n\n**Efficiency** = useful energy (or power) output ÷ total input × 100%.\n\n**Example:** a lift raises 500 kg through 12 m in 20 s.\nUseful work = 500 × 9.81 × 12 = 58 860 J. Useful power = 58 860 ÷ 20 ≈ **2.9 kW**.\nIf the motor is 60% efficient, input power ≈ 2.9 ÷ 0.60 ≈ **4.9 kW**.\n\n| Quantity | Formula | Unit |\n|---|---|---|\n| work | Fs cos θ | J |\n| kinetic energy | ½mv² | J |\n| GPE change | mgΔh | J |\n| power | W/t or Fv | W |\n\nWasted energy usually ends up as **thermal energy** in the surroundings."
      }
    ],
    facts: [
      {
        name: "Work done",
        note: "W = Fs cos θ, θ between force and displacement."
      },
      {
        name: "Kinetic and potential energy",
        note: "Eₖ = ½mv²; ΔEₚ = mgΔh."
      },
      {
        name: "Power",
        note: "P = W/t = Fv."
      },
      {
        name: "Efficiency",
        note: "Useful output ÷ total input × 100%."
      }
    ],
    quiz: [
      {
        q: "A 20 N force moves an object 5 m; the force is at 60° to the motion. Work done?",
        options: [
          "100 J",
          "50 J",
          "86.6 J",
          "25 J"
        ],
        answer: 1,
        why: "W = 20 × 5 × cos 60° = 100 × 0.5 = 50 J."
      },
      {
        q: "Kinetic energy of a 2.0 kg object at 3.0 m s⁻¹?",
        options: [
          "6 J",
          "18 J",
          "3 J",
          "9 J"
        ],
        answer: 3,
        why: "½ × 2.0 × 3.0² = 9 J."
      },
      {
        q: "A car needs a 1500 N driving force to keep a steady 20 m s⁻¹. Its output power is:",
        options: [
          "30 kW",
          "75 kW",
          "1.5 kW",
          "3.0 kW"
        ],
        answer: 0,
        why: "P = Fv = 1500 × 20 = 30 000 W."
      },
      {
        q: "A motor takes in 400 J and does 300 J of useful work. Its efficiency is:",
        options: [
          "25%",
          "133%",
          "75%",
          "70%"
        ],
        answer: 2,
        why: "300 ÷ 400 = 0.75 = 75%."
      }
    ],
    written: {
      prompt: "A pump on a farm lifts 300 kg of water through a height of 5.0 m every 60 s. (a) Calculate the gain in gravitational potential energy of the water each minute. (b) Calculate the useful output power. (c) The pump is 70% efficient. Calculate its input power. (d) State where the wasted energy goes.",
      outline: "(a) mgh = 300 × 9.81 × 5.0 = 14 715 J ≈ 1.47 × 10⁴ J. (b) 14 715 ÷ 60 ≈ 245 W. (c) 245 ÷ 0.70 ≈ 350 W. (d) Mostly thermal energy (heating of motor, pump and water through friction) and some sound."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "deformation",
    grade: 12,
    title: "Deformation of solids",
    summary: "Hooke's law, stress, strain and the Young modulus, elastic and plastic behaviour, and the energy stored in a stretched material.",
    sections: [
      {
        title: "Hooke's law and the Young modulus",
        body: "**Hooke's law:** up to the **limit of proportionality**, extension is proportional to load: **F = kx**, where k is the spring constant (N m⁻¹).\n\nA spring with k = 200 N m⁻¹ stretched 0.05 m needs 10 N.\n\nTo compare **materials** rather than particular wires, use:\n- **stress** σ = F/A (Pa)\n- **strain** ε = x/L (no unit)\n- **Young modulus** E = stress ÷ strain (Pa)\n\n**Example:** a wire 2.0 m long with cross-section 1.0 × 10⁻⁶ m² stretches 1.0 mm under 100 N.\nStress = 100 ÷ 1.0 × 10⁻⁶ = 1.0 × 10⁸ Pa.\nStrain = 1.0 × 10⁻³ ÷ 2.0 = 5.0 × 10⁻⁴.\nE = **2.0 × 10¹¹ Pa** (typical of steel).\n\n**Measuring E:** hang loads on a long thin wire, measure extension with a vernier scale against a reference wire, and the diameter with a micrometer at several places. Plot stress against strain; the gradient of the straight part is E. Wear eye protection in case the wire snaps."
      },
      {
        title: "Elastic, plastic and stored energy",
        body: "**Elastic deformation:** the material returns to its original shape when the load is removed.\n**Plastic deformation:** it is permanently stretched; this begins beyond the **elastic limit**.\n\nOn a force–extension graph:\n- straight line: Hooke's law obeyed\n- limit of proportionality: the line starts to curve\n- elastic limit: beyond it, permanent extension\n- breaking point: the wire snaps\n\n**Ductile** materials (copper) show a large plastic region; **brittle** materials (glass) break with almost none.\n\n**Elastic potential energy** = area under the force–extension graph. Within Hooke's law:\n\n**E = ½Fx = ½kx²**\n\n**Example:** a spring stretched 0.10 m by a force rising to 20 N stores ½ × 20 × 0.10 = **1.0 J**.\n\nIf a material is loaded beyond its elastic limit, the area under the unloading line is the energy returned; the area between loading and unloading curves is the energy dissipated as heat."
      }
    ],
    facts: [
      {
        name: "Hooke's law",
        note: "F = kx up to the limit of proportionality."
      },
      {
        name: "Stress and strain",
        note: "Stress σ = F/A (Pa); strain ε = x/L (no unit)."
      },
      {
        name: "Young modulus",
        note: "E = stress ÷ strain = FL/(Ax), unit Pa."
      },
      {
        name: "Elastic potential energy",
        note: "Area under force–extension graph; ½Fx = ½kx² while Hooke's law holds."
      }
    ],
    quiz: [
      {
        q: "A spring with k = 200 N m⁻¹ is stretched by 0.05 m. Force needed?",
        options: [
          "4000 N",
          "10 N",
          "40 N",
          "0.01 N"
        ],
        answer: 1,
        why: "F = kx = 200 × 0.05 = 10 N."
      },
      {
        q: "The unit of the Young modulus is:",
        options: [
          "N",
          "N m",
          "Pa",
          "no unit"
        ],
        answer: 2,
        why: "Stress (Pa) ÷ strain (no unit) gives Pa."
      },
      {
        q: "A force rising to 20 N stretches a spring 0.10 m (within Hooke's law). Energy stored?",
        options: [
          "2.0 J",
          "0.5 J",
          "4.0 J",
          "1.0 J"
        ],
        answer: 3,
        why: "½Fx = ½ × 20 × 0.10 = 1.0 J."
      },
      {
        q: "A 3.000 m wire stretches by 1.5 mm. What is the strain?",
        options: [
          "5.0 × 10⁻⁴",
          "2.0 × 10³",
          "4.5 × 10⁻³",
          "5.0 × 10⁻¹"
        ],
        answer: 0,
        why: "1.5 × 10⁻³ ÷ 3.000 = 5.0 × 10⁻⁴."
      }
    ],
    written: {
      prompt: "A copper wire of length 1.5 m and cross-sectional area 2.0 × 10⁻⁷ m² supports a load of 30 N. The Young modulus of copper is 1.2 × 10¹¹ Pa. (a) Calculate the stress. (b) Calculate the strain and the extension. (c) Calculate the elastic potential energy stored, assuming Hooke's law holds. (d) Explain the difference between elastic and plastic deformation.",
      outline: "(a) 30 ÷ 2.0 × 10⁻⁷ = 1.5 × 10⁸ Pa. (b) Strain = 1.5 × 10⁸ ÷ 1.2 × 10¹¹ = 1.25 × 10⁻³; extension = 1.25 × 10⁻³ × 1.5 = 1.875 × 10⁻³ m ≈ 1.9 mm. (c) ½ × 30 × 1.875 × 10⁻³ ≈ 0.028 J. (d) Elastic: returns to original length when load removed; plastic: permanent extension, beyond the elastic limit."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "waves-as",
    grade: 12,
    title: "Waves and superposition",
    summary: "Progressive waves, intensity, the Doppler effect and polarisation, then superposition: stationary waves, diffraction, interference and the diffraction grating.",
    sections: [
      {
        title: "Progressive waves",
        body: "A progressive wave transfers **energy** without transferring matter.\n\n- **Transverse:** vibrations perpendicular to the direction of travel (light, waves on a string).\n- **Longitudinal:** vibrations parallel to it, with compressions and rarefactions (sound).\n\n**Wave equation: v = fλ**, with f = 1/T. A 50 Hz wave of wavelength 0.40 m travels at 20 m s⁻¹.\n\n**Phase difference** between two points: (distance apart ÷ λ) × 360°.\n\n**Intensity** = power per unit area, and **intensity ∝ amplitude²**: doubling the amplitude makes the wave four times as intense.\n\n**Doppler effect:** a moving source changes the observed frequency:\n**f₀ = fₛ v/(v ± vₛ)** (minus when approaching, plus when receding).\nExample: an ambulance siren of 800 Hz approaches at 20 m s⁻¹ (sound 340 m s⁻¹): f₀ = 800 × 340/320 = **850 Hz**.\n\nAll **electromagnetic waves** travel at 3.00 × 10⁸ m s⁻¹ in a vacuum. Only transverse waves can be **polarised**; for polarised light through a polariser at angle θ, **I = I₀ cos²θ** (Malus's law)."
      },
      {
        title: "Stationary waves and diffraction",
        body: "**Superposition:** where waves meet, the resultant displacement is the **sum** of the individual displacements.\n\n**Stationary waves** form when two waves of the same frequency travel in **opposite directions** (often a wave and its reflection).\n- **Nodes:** zero amplitude. **Antinodes:** maximum amplitude.\n- Adjacent nodes are **λ/2** apart.\n- Energy is not transferred along a stationary wave.\n\nA string 1.2 m long fixed at both ends vibrates in its fundamental with λ = 2.4 m. In an air column closed at one end, the closed end is a node and the open end an antinode, so the fundamental has λ = 4L.\n\n**Diffraction** is the spreading of a wave through a gap or around an edge. It is greatest when the **gap is similar to the wavelength**. This is why you can hear sound round a doorway but not see round it: sound wavelengths are about a metre, light wavelengths are under a micrometre."
      },
      {
        title: "Interference and the grating",
        body: "**Coherent** sources have a constant phase difference. Their waves interfere:\n- **constructive** where the path difference is nλ (bright fringe, loud sound)\n- **destructive** where the path difference is (n + ½)λ\n\n**Young's double slit:** fringe spacing **x = λD/a**, so **λ = ax/D**.\nExample: a = 0.50 mm, D = 2.0 m, x = 2.4 mm:\nλ = (0.50 × 10⁻³ × 2.4 × 10⁻³) ÷ 2.0 = **6.0 × 10⁻⁷ m** (600 nm).\n\n**Diffraction grating:** **d sin θ = nλ**, where d is the slit spacing.\nExample: 500 lines per mm gives d = 2.0 × 10⁻⁶ m. For λ = 600 nm, first order: sin θ = 0.30, θ = **17.5°**.\nThe highest order satisfies n ≤ d/λ = 3.33, so **n = 3** is the highest visible.\n\nA grating gives sharper, brighter, more widely spaced maxima than a double slit, so it measures wavelength more precisely."
      }
    ],
    facts: [
      {
        name: "Wave equation",
        note: "v = fλ; f = 1/T."
      },
      {
        name: "Intensity",
        note: "Power per unit area; proportional to amplitude²."
      },
      {
        name: "Stationary waves",
        note: "Formed by two waves of equal frequency travelling in opposite directions; adjacent nodes are λ/2 apart."
      },
      {
        name: "Double slit",
        note: "λ = ax/D (a slit separation, x fringe spacing, D slit-to-screen distance)."
      },
      {
        name: "Diffraction grating",
        note: "d sin θ = nλ."
      }
    ],
    quiz: [
      {
        q: "A wave has frequency 50 Hz and wavelength 0.40 m. Its speed is:",
        options: [
          "125 m s⁻¹",
          "20 m s⁻¹",
          "0.008 m s⁻¹",
          "200 m s⁻¹"
        ],
        answer: 1,
        why: "v = fλ = 50 × 0.40 = 20 m s⁻¹."
      },
      {
        q: "The distance between adjacent nodes on a stationary wave is:",
        options: [
          "λ",
          "λ/4",
          "2λ",
          "λ/2"
        ],
        answer: 3,
        why: "Nodes are half a wavelength apart."
      },
      {
        q: "Which of these cannot be polarised?",
        options: [
          "Sound waves",
          "Light",
          "Microwaves",
          "Radio waves"
        ],
        answer: 0,
        why: "Sound is longitudinal; only transverse waves can be polarised."
      },
      {
        q: "If the amplitude of a wave doubles, its intensity:",
        options: [
          "doubles",
          "halves",
          "is multiplied by 4",
          "is unchanged"
        ],
        answer: 2,
        why: "Intensity ∝ amplitude², so 2² = 4."
      }
    ],
    written: {
      prompt: "Light of wavelength 500 nm falls normally on a diffraction grating with 400 lines per mm. (a) Calculate the slit spacing d. (b) Calculate the angle of the second-order maximum. (c) Find the highest order that can be seen, explaining your reasoning. (d) Explain why a grating is preferred to a double slit for measuring wavelength.",
      outline: "(a) d = 1 ÷ 400 000 = 2.5 × 10⁻⁶ m. (b) sin θ = 2 × 500 × 10⁻⁹ ÷ 2.5 × 10⁻⁶ = 0.40 → θ = 23.6°. (c) d/λ = 5; n = 5 would need sin θ = 1 (θ = 90°), which cannot be observed, so highest order is 4. (d) Grating maxima are sharper, brighter and further apart, so angles are measured more precisely."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "electricity-as",
    grade: 12,
    title: "Electric current, resistance and circuits",
    summary: "Charge and current, potential difference, resistance and resistivity, electrical power, and the I–V characteristics of components.",
    sections: [
      {
        title: "Charge, current and potential difference",
        body: "**Current** is the rate of flow of charge: **I = Q/t**, so **Q = It**. 2.0 A for 3.0 minutes moves 2.0 × 180 = **360 C**.\n\nCharge is **quantised**: it comes in multiples of the elementary charge e = 1.60 × 10⁻¹⁹ C.\n\n**Current in a conductor: I = nAvq**, where n is the number density of charge carriers, A the cross-section, v the drift speed and q the charge on each carrier.\nExample: copper with n = 8.5 × 10²⁸ m⁻³, A = 1.0 × 10⁻⁶ m², I = 1.7 A:\nv = 1.7 ÷ (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹) = **1.25 × 10⁻⁴ m s⁻¹**. Electrons drift very slowly.\n\n**Potential difference** V = W/Q: the energy transferred from electrical to other forms per unit charge (1 V = 1 J C⁻¹).\n\n**Power:** P = VI = I²R = V²/R.\nA 2.0 kW kettle on the 230 V supply used in Mauritius draws about **8.7 A**."
      },
      {
        title: "Resistance, resistivity and I–V graphs",
        body: "**Resistance** R = V/I (ohm, Ω).\n\n**Resistivity:** R = ρL/A, where ρ (Ω m) is a property of the material.\nExample: ρ = 5.0 × 10⁻⁷ Ω m, L = 2.0 m, A = 2.0 × 10⁻⁷ m² → R = **5.0 Ω**.\nDoubling the length doubles R; doubling the diameter quarters R (area × 4).\n\n**I–V characteristics:**\n\n| Component | Graph | Why |\n|---|---|---|\n| ohmic resistor (constant temperature) | straight line through origin | R constant |\n| filament lamp | curve flattening at higher V | wire heats, R increases |\n| semiconductor diode | almost no current in reverse; conducts above about 0.6 V forward | one-way |\n\n**Ohm's law:** current is proportional to p.d. for a metallic conductor at constant temperature.\n\n**Sensors:**\n- **thermistor (NTC):** resistance **falls** as temperature rises\n- **light-dependent resistor (LDR):** resistance **falls** as light intensity rises"
      }
    ],
    facts: [
      {
        name: "Current and charge",
        note: "I = Q/t; I = nAvq in a conductor."
      },
      {
        name: "Potential difference",
        note: "V = W/Q, energy per unit charge; 1 V = 1 J C⁻¹."
      },
      {
        name: "Resistance and resistivity",
        note: "R = V/I; R = ρL/A."
      },
      {
        name: "Electrical power",
        note: "P = VI = I²R = V²/R."
      },
      {
        name: "Sensors",
        note: "NTC thermistor: R falls as temperature rises. LDR: R falls as light intensity rises."
      }
    ],
    quiz: [
      {
        q: "How much charge flows when a current of 0.5 A runs for 2 minutes?",
        options: [
          "1 C",
          "60 C",
          "120 C",
          "0.25 C"
        ],
        answer: 1,
        why: "Q = It = 0.5 × 120 = 60 C."
      },
      {
        q: "For a wire of the same material and cross-section, the resistance doubles if:",
        options: [
          "the area doubles",
          "the length halves",
          "the length doubles",
          "the diameter doubles"
        ],
        answer: 2,
        why: "R = ρL/A, so R is proportional to length."
      },
      {
        q: "As the current through a filament lamp increases, its resistance:",
        options: [
          "stays constant",
          "decreases",
          "becomes zero",
          "increases"
        ],
        answer: 3,
        why: "The filament gets hotter and metal resistance rises with temperature."
      },
      {
        q: "Power dissipated in a 10 Ω resistor carrying 3 A?",
        options: [
          "90 W",
          "30 W",
          "300 W",
          "0.9 W"
        ],
        answer: 0,
        why: "P = I²R = 9 × 10 = 90 W."
      }
    ],
    written: {
      prompt: "A wire of length 1.5 m and cross-sectional area 3.0 × 10⁻⁷ m² has resistance 2.5 Ω. (a) Calculate the resistivity of the material. (b) The wire is connected to a 6.0 V supply. Calculate the current and the power. (c) Calculate the charge that flows and the energy transferred in 50 s.",
      outline: "(a) ρ = RA/L = 2.5 × 3.0 × 10⁻⁷ ÷ 1.5 = 5.0 × 10⁻⁷ Ω m. (b) I = V/R = 2.4 A; P = VI = 14.4 W. (c) Q = It = 2.4 × 50 = 120 C; W = VQ = 6.0 × 120 = 720 J (or Pt = 14.4 × 50 = 720 J)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "dc-circuits-as",
    grade: 12,
    title: "D.C. circuits and potential dividers",
    summary: "E.m.f. and internal resistance, Kirchhoff's laws, combining resistors, and potential divider circuits with sensors.",
    sections: [
      {
        title: "E.m.f., internal resistance and Kirchhoff's laws",
        body: "**E.m.f.** (E) is the energy transferred **to** electrical form per unit charge by a source. **P.d.** is energy transferred **from** electrical form per unit charge in a component.\n\nReal sources have **internal resistance r**:\n\n**E = I(R + r)**, or **V = E − Ir**\n\nIr is the 'lost volts'. Example: E = 1.5 V, r = 0.50 Ω, R = 2.5 Ω.\nI = 1.5 ÷ 3.0 = **0.50 A**; terminal p.d. V = 1.5 − 0.25 = **1.25 V**.\nMore current means more lost volts and a lower terminal p.d.\n\n**Kirchhoff's first law:** the sum of currents into a junction equals the sum out (**conservation of charge**).\n\n**Kirchhoff's second law:** round any closed loop, the sum of e.m.f.s equals the sum of p.d.s (**conservation of energy**).\n\n**Resistors:**\n- series: R = R₁ + R₂ + …\n- parallel: 1/R = 1/R₁ + 1/R₂ + …\n\nExample: 6 Ω in parallel with 3 Ω gives 2 Ω; adding 4 Ω in series makes **6 Ω** in total."
      },
      {
        title: "Potential dividers",
        body: "Two resistors in series across a supply share the p.d. in the **ratio of their resistances**:\n\n**V_out = V_in × R₂ / (R₁ + R₂)**\n\nExample: 12 V across 2 kΩ and 4 kΩ in series. P.d. across the 4 kΩ = 12 × 4/6 = **8 V**.\n\n**Sensor circuits:** replace one resistor with a thermistor or LDR.\n\n- Thermistor as R₂ (the output resistor): as temperature rises, its resistance falls, so V_out **falls**.\n- Swap the thermistor to the top position and V_out **rises** with temperature: useful to switch on a fan on a hot Mauritian afternoon.\n- An LDR as R₁ with a fixed R₂: in darkness the LDR's resistance is high, so V_out is low.\n\n**Potentiometer:** a uniform resistance wire with a sliding contact gives a continuously variable p.d. It can also compare e.m.f.s: at the **balance point** no current flows through the galvanometer, so the cell being tested draws no current and its full e.m.f. is measured.\n\nTip: always ask which component the output is taken across before deciding whether V_out goes up or down."
      }
    ],
    facts: [
      {
        name: "Internal resistance",
        note: "E = I(R + r); terminal p.d. V = E − Ir."
      },
      {
        name: "Kirchhoff's first law",
        note: "Current in = current out at a junction (conservation of charge)."
      },
      {
        name: "Kirchhoff's second law",
        note: "Sum of e.m.f.s = sum of p.d.s round a loop (conservation of energy)."
      },
      {
        name: "Resistor combinations",
        note: "Series R = R₁ + R₂; parallel 1/R = 1/R₁ + 1/R₂."
      },
      {
        name: "Potential divider",
        note: "V_out = V_in × R₂/(R₁ + R₂)."
      }
    ],
    quiz: [
      {
        q: "Combined resistance of 4 Ω and 12 Ω in parallel?",
        options: [
          "16 Ω",
          "8 Ω",
          "3 Ω",
          "0.33 Ω"
        ],
        answer: 2,
        why: "1/R = 1/4 + 1/12 = 4/12, so R = 3 Ω."
      },
      {
        q: "A 9.0 V battery with r = 1.0 Ω drives 1.0 A through an 8.0 Ω resistor. Terminal p.d.?",
        options: [
          "8.0 V",
          "9.0 V",
          "1.0 V",
          "7.0 V"
        ],
        answer: 0,
        why: "V = E − Ir = 9.0 − 1.0 = 8.0 V."
      },
      {
        q: "Kirchhoff's first law follows from conservation of:",
        options: [
          "energy",
          "momentum",
          "mass",
          "charge"
        ],
        answer: 3,
        why: "Charge cannot pile up at a junction."
      },
      {
        q: "A 9 V supply is across R₁ = 1 kΩ and R₂ = 2 kΩ in series. P.d. across R₂?",
        options: [
          "3 V",
          "6 V",
          "4.5 V",
          "9 V"
        ],
        answer: 1,
        why: "9 × 2/3 = 6 V."
      }
    ],
    written: {
      prompt: "A battery of e.m.f. 12 V and internal resistance r is connected to a 5.0 Ω resistor. The current is 2.0 A. (a) Calculate r. (b) Calculate the terminal p.d. (c) A 20 Ω resistor is now connected in parallel with the 5.0 Ω resistor. Calculate the new current from the battery and the new terminal p.d.",
      outline: "(a) 12 = 2.0(5.0 + r) → r = 1.0 Ω. (b) V = 12 − 2.0 × 1.0 = 10 V (or 2.0 × 5.0). (c) Parallel: 1/R = 1/5 + 1/20 = 5/20 → R = 4.0 Ω. I = 12 ÷ (4.0 + 1.0) = 2.4 A; V = 12 − 2.4 = 9.6 V. Terminal p.d. falls as current rises."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "radioactivity",
    grade: 12,
    title: "Radioactivity and half-life",
    summary: "Alpha, beta and gamma radiation, nuclear equations, half-life and safety.",
    sections: [
      {
        title: "Types of radiation",
        body: "Unstable nuclei **decay** randomly, emitting radiation:\n\n| | Alpha (α) | Beta (β⁻) | Gamma (γ) |\n|---|---|---|---|\n| What | 2 protons + 2 neutrons | fast electron | electromagnetic wave |\n| Ionising | strongly | moderately | weakly |\n| Stopped by | paper / few cm of air | few mm of aluminium | thick lead / concrete |\n\n**Nuclear equations** must balance mass and atomic numbers:\n- α: ²³⁸U → ²³⁴Th + ⁴He\n- β⁻: ¹⁴C → ¹⁴N + ⁰e (a neutron becomes a proton)"
      },
      {
        title: "Half-life",
        body: "The **half-life** is the time for **half** the undecayed nuclei (or the activity) to decay.\n\nActivity 800 Bq, half-life 5 days: after 5 days 400 Bq, after 10 days 200, after 15 days **100 Bq**.\n\nExponential decay: **N = N₀ e^(−λt)**, where the **decay constant λ = ln 2 ÷ t½**.\n\n**Uses**: carbon-14 dating, medical tracers (short half-life gamma emitters), smoke alarms (alpha), sterilising equipment (gamma).\n\n**Safety**: minimise time of exposure, maximise distance, use shielding."
      }
    ],
    facts: [
      {
        name: "Half-life",
        note: "Time for half the radioactive nuclei in a sample to decay."
      },
      {
        name: "Decay constant",
        note: "λ = ln 2 / t½; N = N₀e^(−λt)."
      },
      {
        name: "Penetration",
        note: "Alpha stopped by paper; beta by aluminium; gamma reduced by thick lead."
      }
    ],
    quiz: [
      {
        q: "Which radiation is most ionising?",
        options: [
          "Alpha",
          "Beta",
          "Gamma",
          "All the same"
        ],
        answer: 0,
        why: "Alpha particles are large and highly charged."
      },
      {
        q: "After 3 half-lives, the fraction left is:",
        options: [
          "1/3",
          "1/6",
          "1/8",
          "1/9"
        ],
        answer: 2,
        why: "½ × ½ × ½."
      },
      {
        q: "In beta-minus decay the atomic number:",
        options: [
          "decreases by 2",
          "increases by 1",
          "stays the same",
          "decreases by 1"
        ],
        answer: 1,
        why: "A neutron turns into a proton."
      },
      {
        q: "Which is stopped by thin paper?",
        options: [
          "Alpha",
          "Beta",
          "Gamma",
          "X-rays"
        ],
        answer: 0,
        why: "Alpha has very short range."
      }
    ],
    written: {
      prompt: "Technetium-99m (half-life 6 hours, gamma emitter) is used as a medical tracer. Explain why its type of radiation and half-life make it suitable, and calculate the fraction remaining after 24 hours.",
      outline: "Gamma escapes the body to be detected and is weakly ionising (less cell damage); 6 h half-life long enough to image, short enough to decay quickly. 24 h = 4 half-lives → 1/16 remains."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "particle-physics",
    grade: 12,
    title: "Particle physics",
    summary: "The nuclear atom from alpha scattering, nuclide notation, alpha and beta decay with neutrinos, and the quark model of hadrons.",
    sections: [
      {
        title: "The nucleus and decay equations",
        body: "**Alpha-particle scattering** (Geiger and Marsden, explained by Rutherford): alpha particles fired at thin gold foil.\n- Most passed straight through → the atom is **mostly empty space**.\n- A few were deflected through large angles → the positive charge and most of the mass are in a tiny **nucleus**.\n\n**Nuclide notation:** ᴬ_Z X, where A is the **nucleon number** (protons + neutrons) and Z the **proton number**. **Isotopes** have the same Z but different numbers of neutrons.\n\n**Decays** conserve nucleon number and charge:\n\n| Decay | Emitted | Change |\n|---|---|---|\n| α | ⁴₂He | A − 4, Z − 2 |\n| β⁻ | electron + **antineutrino** | Z + 1 |\n| β⁺ | positron + **neutrino** | Z − 1 |\n| γ | photon | no change in A or Z |\n\nExample: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\n\nIn beta decay the energy is shared between the beta particle and the (anti)neutrino, which is why beta particles have a **range of energies**: this was the evidence for the neutrino."
      },
      {
        title: "Fundamental particles and quarks",
        body: "**Leptons** are fundamental and feel no strong force: the electron, the neutrino and their antiparticles.\n\n**Hadrons** are made of **quarks** and feel the strong force:\n- **baryons** = three quarks (proton, neutron)\n- **mesons** = a quark and an antiquark\n\n| Quark | Charge |\n|---|---|\n| up (u) | +⅔e |\n| down (d) | −⅓e |\n| strange (s) | −⅓e |\n\nAntiquarks have the opposite charge.\n\n- **proton = uud:** ⅔ + ⅔ − ⅓ = **+1**\n- **neutron = udd:** ⅔ − ⅓ − ⅓ = **0**\n\n**Beta decay in quark terms:**\n- β⁻: a **down quark becomes an up quark**: d → u + e⁻ + ν̄ (a neutron becomes a proton)\n- β⁺: an **up quark becomes a down quark**: u → d + e⁺ + ν (a proton becomes a neutron)\n\nBeta decay is caused by the **weak interaction**. Every particle has an **antiparticle** of equal mass and opposite charge."
      }
    ],
    facts: [
      {
        name: "Alpha scattering",
        note: "Most alphas pass through (atom mostly empty); a few deflect sharply (small, dense, positive nucleus)."
      },
      {
        name: "Quark charges",
        note: "up +⅔e, down −⅓e, strange −⅓e; antiquarks have opposite charge."
      },
      {
        name: "Proton and neutron",
        note: "Proton uud (+1); neutron udd (0)."
      },
      {
        name: "Beta decay",
        note: "β⁻: d → u + e⁻ + antineutrino. β⁺: u → d + e⁺ + neutrino. Caused by the weak interaction."
      },
      {
        name: "Hadrons and leptons",
        note: "Baryons: 3 quarks; mesons: quark + antiquark. Leptons (electron, neutrino) are fundamental."
      }
    ],
    quiz: [
      {
        q: "The quark composition of a neutron is:",
        options: [
          "uud",
          "udd",
          "uuu",
          "ud̄"
        ],
        answer: 1,
        why: "⅔ − ⅓ − ⅓ = 0, the neutron's charge."
      },
      {
        q: "In β⁻ decay, a down quark changes into:",
        options: [
          "an up quark",
          "a strange quark",
          "a down antiquark",
          "an electron only"
        ],
        answer: 0,
        why: "d → u + e⁻ + ν̄, turning a neutron into a proton."
      },
      {
        q: "Most alpha particles passing straight through gold foil shows that:",
        options: [
          "the nucleus is negative",
          "electrons orbit in shells",
          "atoms are mostly empty space",
          "alpha particles are very small"
        ],
        answer: 2,
        why: "Little was in their way, so most of the atom is empty space."
      },
      {
        q: "A meson consists of:",
        options: [
          "three quarks",
          "two leptons",
          "three antiquarks",
          "a quark and an antiquark"
        ],
        answer: 3,
        why: "Mesons are quark–antiquark pairs; baryons have three quarks."
      }
    ],
    written: {
      prompt: "(a) Uranium-238 (proton number 92) decays by alpha emission to thorium. Write the nuclear equation. (b) Thorium-234 decays by β⁻ emission to protactinium. Write the equation, including the particle that carries away some of the energy. (c) Explain the β⁻ decay in terms of quarks and show that charge is conserved.",
      outline: "(a) ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. (b) ²³⁴₉₀Th → ²³⁴₉₁Pa + ⁰₋₁e + ν̄ (electron antineutrino). (c) A neutron (udd) becomes a proton (uud): d → u + e⁻ + ν̄. Charge: −⅓ = +⅔ + (−1) + 0 ✓. Weak interaction responsible."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "revision-as-physics",
    grade: 12,
    title: "AS revision",
    summary: "A structured review of AS physics, linking topics together, with a mixed problem and the exam habits that gain marks.",
    sections: [
      {
        title: "Key equations by topic",
        body: "| Topic | Equations to know cold |\n|---|---|\n| Kinematics | v = u + at, s = ut + ½at², v² = u² + 2as |\n| Dynamics | F = ma, p = mv, F = Δp/Δt |\n| Forces | moment = Fd, Δp = ρgh, upthrust = ρgV |\n| Energy | W = Fs cos θ, Eₖ = ½mv², ΔEₚ = mgΔh, P = Fv |\n| Materials | F = kx, E = σ/ε, energy = ½Fx |\n| Waves | v = fλ, λ = ax/D, d sin θ = nλ |\n| Electricity | Q = It, V = IR, R = ρL/A, P = VI, E = I(R + r) |\n| Particles | quark charges, decay equations |\n\nMany are on the data sheet, but knowing them saves time and helps you spot which one to use.\n\n**Revision plan:** for each topic, write a one-page summary from memory, check it against your notes, then do timed questions. Return to weak topics after a few days rather than all at once."
      },
      {
        title: "Linking topics: a mixed problem",
        body: "**A 1500 kg car climbs a slope at a steady 20 m s⁻¹. The road rises 1 m for every 20 m travelled along it (sin θ = 0.05). Resistive forces total 600 N.**\n\n**Forces along the slope (equilibrium, steady speed):**\ndriving force = mg sin θ + resistance\n= 1500 × 9.81 × 0.05 + 600 = 736 + 600 ≈ **1340 N**.\n\n**Power:** P = Fv = 1336 × 20 ≈ **26.7 kW**.\n\n**Energy view:** each second the car rises 20 × 0.05 = 1.0 m, gaining 1500 × 9.81 × 1.0 ≈ 14.7 kJ of GPE, and does 600 × 20 = 12 kJ of work against resistance: total ≈ 26.7 kJ per second. ✓ Two methods, same answer.\n\nThis question uses resolving (forces), equilibrium, P = Fv (energy) and GPE in one go. Exam questions often link topics this way."
      },
      {
        title: "Exam technique",
        body: "- **Units and significant figures:** give a unit with every answer and use the same number of s.f. as the data (usually 2 or 3).\n- **Show the equation first**, then substitute, then the answer: method marks reward working.\n- **Definitions** must be precise: e.g. 'the Young modulus is stress divided by strain', 'e.m.f. is the energy transferred to electrical energy per unit charge'.\n- **Explain questions:** state the physics principle, then apply it to the situation.\n- **Graphs:** label axes with quantity and unit, use over half the grid, draw a thin best-fit line, and use a large triangle for gradients.\n- **Practical paper:** record raw readings to the precision of the instrument, repeat readings, and estimate uncertainties.\n- **Check reasonableness:** a car's speed of 3000 m s⁻¹ or a current of 10⁶ A in a torch means a slip somewhere."
      }
    ],
    facts: [
      {
        name: "Suvat equations",
        note: "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t; constant acceleration only."
      },
      {
        name: "Momentum and force",
        note: "p = mv; F = Δp/Δt."
      },
      {
        name: "Power",
        note: "P = W/t = Fv = VI."
      },
      {
        name: "Exam answers",
        note: "Equation, substitution, answer with unit and sensible significant figures."
      }
    ],
    quiz: [
      {
        q: "A unit of momentum is:",
        options: [
          "N s",
          "N m",
          "J s⁻¹",
          "kg m s⁻²"
        ],
        answer: 0,
        why: "Impulse FΔt = Δp, so N s is a unit of momentum."
      },
      {
        q: "Stress divided by strain gives the:",
        options: [
          "spring constant",
          "Young modulus",
          "work done",
          "elastic limit"
        ],
        answer: 1,
        why: "That is the definition of the Young modulus."
      },
      {
        q: "Wavelength of an electromagnetic wave of frequency 1.5 × 10¹⁴ Hz in a vacuum?",
        options: [
          "4.5 × 10²² m",
          "5.0 × 10⁵ m",
          "2.0 × 10⁻⁶ m",
          "2.0 × 10⁶ m"
        ],
        answer: 2,
        why: "λ = c/f = 3.0 × 10⁸ ÷ 1.5 × 10¹⁴ = 2.0 × 10⁻⁶ m."
      },
      {
        q: "A source of e.m.f. 6.0 V and internal resistance 2.0 Ω delivers 0.50 A. Terminal p.d.?",
        options: [
          "6.0 V",
          "7.0 V",
          "1.0 V",
          "5.0 V"
        ],
        answer: 3,
        why: "V = E − Ir = 6.0 − 1.0 = 5.0 V."
      }
    ],
    written: {
      prompt: "A car of mass 1500 kg travels at a constant 20 m s⁻¹ up a slope where sin θ = 0.05. The total resistive force is 600 N. (Take g = 9.81 m s⁻².) (a) Explain why the resultant force on the car is zero. (b) Calculate the driving force. (c) Calculate the output power of the engine. (d) The engine is switched off. Describe what happens to the car's motion, using Newton's laws.",
      outline: "(a) Constant velocity → zero acceleration → zero resultant force (Newton's first law). (b) mg sin θ = 1500 × 9.81 × 0.05 ≈ 736 N; driving force = 736 + 600 ≈ 1340 N. (c) P = Fv ≈ 1336 × 20 ≈ 26.7 kW. (d) Resultant force of about 1340 N acts down the slope, so the car decelerates (a ≈ 0.89 m s⁻²) and slows; as speed falls, resistive forces change, but it keeps decelerating until it stops."
    },
    cards: [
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
      ]
    ]
  }
];
