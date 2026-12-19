import type { HsLesson } from "../types";

// Grade 13 physics: the full year, one lesson per unit of the year plan, in order.

export const g13Physics: HsLesson[] = [
  {
    id: "circular-motion",
    grade: 13,
    title: "Motion in a circle",
    summary: "Describing circular motion with radians and angular speed, and finding the centripetal acceleration and force that keep an object turning.",
    sections: [
      {
        title: "Radians and angular speed",
        body: "For circular motion we measure angles in **radians**. An angle θ in radians is arc length ÷ radius: **θ = s/r**.\n\n- One full turn = **2π rad** = 360°\n- 90° = π/2 rad; 1 rad ≈ 57.3°\n\n**Angular speed ω** is the angle turned per second, in rad s⁻¹:\n\n**ω = Δθ/Δt = 2π/T = 2πf**\n\nwhere T is the period and f the frequency.\n\nThe **linear speed** along the circle is **v = rω**.\n\n**Examples:**\n- The second hand of a clock: T = 60 s, so ω = 2π/60 = **0.105 rad s⁻¹**.\n- A ball whirled on a 0.50 m string at 2 revolutions per second: ω = 2π × 2 = 4π ≈ 12.6 rad s⁻¹ and v = 0.50 × 12.6 = **6.3 m s⁻¹**.\n\nEvery point on a turning wheel has the **same ω**, but points further from the axle have a **larger v**."
      },
      {
        title: "Centripetal acceleration and force",
        body: "An object moving in a circle at **constant speed** is still **accelerating**, because its **direction** keeps changing. The acceleration points **towards the centre**:\n\n**a = v²/r = rω²**\n\nBy Newton's second law, this needs a resultant force towards the centre, the **centripetal force**:\n\n**F = mv²/r = mrω²**\n\nCentripetal force is not a new kind of force. It is provided by something real:\n\n| Situation | Force that provides it |\n|---|---|\n| Ball on a string | tension |\n| Car on a roundabout | friction between tyres and road |\n| Satellite in orbit | gravity |\n| Electron in a magnetic field | magnetic force |\n\n**Example:** the 0.20 kg ball above needs F = 0.20 × 0.50 × (4π)² ≈ **15.8 N** of tension.\n\nIf the string breaks, the ball flies off along the **tangent**, not outwards: there is no \"centrifugal\" force pulling it away.\n\nAt the same radius, **doubling the speed needs four times the force**, since F ∝ v²."
      },
      {
        title: "Vertical circles and bends",
        body: "**Vertical circle** (a bucket of water swung over your head, mass m, radius r):\n\n- **At the top:** tension and weight both point down, towards the centre: **T + mg = mv²/r**.\n- **At the bottom:** tension points up, weight down: **T − mg = mv²/r**.\n\nThe string is tightest at the bottom. At the top, the slowest possible speed is when T = 0: v² = gr. Any slower and the water falls out.\n\n**Cars on a level bend:** friction provides the centripetal force. A 1200 kg car on a bend of radius 50 m at 10 m s⁻¹ needs\n\nF = 1200 × 10² ÷ 50 = **2400 N**.\n\nIf the road is wet and friction can provide less, the car must slow down or it slides outwards along a wider path.\n\n**Banked tracks** tilt the road so that part of the normal reaction points towards the centre, so less friction is needed. Cycling velodromes and some motorway exit ramps use this idea."
      }
    ],
    facts: [
      {
        name: "Radian",
        note: "θ = s/r; 2π rad = 360°."
      },
      {
        name: "Angular speed",
        note: "ω = 2π/T = 2πf; v = rω."
      },
      {
        name: "Centripetal acceleration",
        note: "a = v²/r = rω², directed towards the centre."
      },
      {
        name: "Centripetal force",
        note: "F = mv²/r = mrω², provided by a real force such as tension, friction or gravity."
      }
    ],
    quiz: [
      {
        q: "What is 90° in radians?",
        options: [
          "π/2",
          "π",
          "2π",
          "π/4"
        ],
        answer: 0,
        why: "360° = 2π rad, so 90° = 2π/4 = π/2."
      },
      {
        q: "What is the angular speed of a clock's second hand?",
        options: [
          "6 rad s⁻¹",
          "60 rad s⁻¹",
          "0.017 rad s⁻¹",
          "0.105 rad s⁻¹"
        ],
        answer: 3,
        why: "ω = 2π/T = 2π/60 ≈ 0.105 rad s⁻¹."
      },
      {
        q: "An object moves in a circle at constant speed. Its acceleration is:",
        options: [
          "zero",
          "along the tangent",
          "towards the centre",
          "away from the centre"
        ],
        answer: 2,
        why: "The velocity changes direction, so the acceleration v²/r points towards the centre."
      },
      {
        q: "A car's speed on a bend doubles at the same radius. The centripetal force needed:",
        options: [
          "doubles",
          "becomes four times as large",
          "halves",
          "stays the same"
        ],
        answer: 1,
        why: "F = mv²/r, so F ∝ v² and 2² = 4."
      }
    ],
    written: {
      prompt: "A car of mass 1200 kg travels round a level bend of radius 50 m at 10 m s⁻¹. (a) Calculate the centripetal force needed. (b) Name the force that provides it. (c) The greatest friction force the road can give is 6000 N. Find the greatest speed at which the car can take the bend. (d) Explain what happens if the car goes faster.",
      outline: "(a) F = mv²/r = 1200 × 100 ÷ 50 = 2400 N. (b) Friction between the tyres and the road. (c) v² = Fr/m = 6000 × 50 ÷ 1200 = 250, v ≈ 15.8 m s⁻¹. (d) Friction cannot supply enough centripetal force, so the car cannot follow the circle and slides outwards (along a path of larger radius, towards the tangent)."
    },
    cards: [
      [
        "Link between v and ω?",
        "v = rω."
      ],
      [
        "Centripetal acceleration formula?",
        "a = v²/r = rω²."
      ],
      [
        "Direction a ball flies when the string breaks?",
        "Along the tangent to the circle."
      ],
      [
        "Vertical circle, at the top?",
        "T + mg = mv²/r."
      ]
    ]
  },
  {
    id: "gravitational-fields",
    grade: 13,
    title: "Gravitational fields and orbits",
    summary: "Newton's law of gravitation, field strength, and circular orbits of satellites.",
    sections: [
      {
        title: "Newton's law of gravitation",
        body: "Every mass attracts every other mass:\n\n**F = GMm ÷ r²**, with **G = 6.67 × 10⁻¹¹ N m² kg⁻²**.\n\nIt is an **inverse-square law**: double the distance and the force falls to a quarter.\n\n**Gravitational field strength** g = F/m = **GM ÷ r²**, measured in N/kg. At the Earth's surface g ≈ 9.81 N/kg.\n\n**Gravitational potential** φ = −GM/r: zero at infinity, negative everywhere else."
      },
      {
        title: "Orbits",
        body: "For a circular orbit, gravity provides the **centripetal force**:\n\n**GMm/r² = mv²/r** → **v = √(GM/r)**\n\nThe orbital period: **T² = (4π²/GM) r³** (Kepler's third law: T² ∝ r³).\n\nA **geostationary** satellite orbits above the equator with a period of **24 hours**, moving west to east, so it stays above the same point. It is about 36,000 km above the surface and is used for communications and weather pictures, like those used to track cyclones near Mauritius."
      }
    ],
    facts: [
      {
        name: "Newton's law of gravitation",
        note: "F = GMm/r²; G = 6.67 × 10⁻¹¹ N m² kg⁻²."
      },
      {
        name: "Orbital speed",
        note: "v = √(GM/r)."
      },
      {
        name: "Geostationary orbit",
        note: "Period 24 h, above the equator, west to east, about 36,000 km up."
      }
    ],
    quiz: [
      {
        q: "If the distance between two masses triples, the force becomes:",
        options: [
          "1/3",
          "1/9",
          "3 times",
          "9 times"
        ],
        answer: 1,
        why: "Inverse square: 1/3² = 1/9."
      },
      {
        q: "Period of a geostationary satellite:",
        options: [
          "1 hour",
          "12 hours",
          "24 hours",
          "27 days"
        ],
        answer: 2,
        why: "It matches the Earth's rotation."
      },
      {
        q: "Kepler's third law:",
        options: [
          "T ∝ r",
          "T² ∝ r³",
          "T³ ∝ r²",
          "T ∝ 1/r"
        ],
        answer: 1,
        why: "T² is proportional to r³."
      },
      {
        q: "Gravitational potential at infinity is:",
        options: [
          "infinite",
          "negative",
          "zero",
          "9.81"
        ],
        answer: 2,
        why: "By definition it is zero at infinity."
      }
    ],
    written: {
      prompt: "Show that the orbital radius of a geostationary satellite is about 4.2 × 10⁷ m. (Mass of Earth 6.0 × 10²⁴ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻², T = 86,400 s.) Then explain why it must orbit above the equator.",
      outline: "r³ = GMT²/4π² = (6.67e-11 × 6.0e24 × 86400²)/(4π²) ≈ 7.57e22 → r ≈ 4.2 × 10⁷ m. Above the equator because the centre of the orbit must be the Earth's centre and it must turn with the Earth's rotation to stay over one point."
    },
    cards: [
      [
        "Value of G",
        "6.67 × 10⁻¹¹ N m² kg⁻²"
      ],
      [
        "Field strength formula",
        "g = GM/r²"
      ],
      [
        "What provides the centripetal force for an orbit?",
        "Gravity."
      ]
    ]
  },
  {
    id: "thermal-a2",
    grade: 13,
    title: "Temperature, ideal gases and thermodynamics",
    summary: "Thermal equilibrium and the kelvin scale, heating and changes of state, the ideal gas equation and kinetic theory, and the first law of thermodynamics.",
    sections: [
      {
        title: "Temperature and thermal energy",
        body: "**Thermal equilibrium:** two objects in contact are at the same temperature when there is no net flow of thermal energy between them.\n\nThe **thermodynamic (kelvin) scale** does not depend on any substance. Its zero, **absolute zero**, is the temperature at which a substance has minimum internal energy.\n\n**T (K) = θ (°C) + 273.15**, so 27 °C ≈ 300 K.\n\n**Specific heat capacity c:** the energy to raise 1 kg by 1 K. **Q = mcΔθ**.\n\nHeating 0.50 kg of water (c = 4200 J kg⁻¹ K⁻¹) from 25 °C to 100 °C needs 0.50 × 4200 × 75 = **157 500 J**.\n\n**Specific latent heat L:** the energy to change the state of 1 kg without a change of temperature. **Q = mL**. Boiling (L_v) needs much more energy than melting (L_f) because molecules must be separated completely and work done pushing back the atmosphere.\n\n**Internal energy** is the sum of the random kinetic and potential energies of all the molecules. During melting the potential energy rises while the temperature stays the same."
      },
      {
        title: "Ideal gases and kinetic theory",
        body: "An **ideal gas** obeys **pV = nRT = NkT**, with T in kelvin.\n\n- R = 8.31 J mol⁻¹ K⁻¹ (molar gas constant)\n- k = 1.38 × 10⁻²³ J K⁻¹ (Boltzmann constant), k = R/N_A\n- N_A = 6.02 × 10²³ mol⁻¹\n\n**Example:** 2.0 mol of gas at 300 K in 0.050 m³: p = 2.0 × 8.31 × 300 ÷ 0.050 ≈ **1.0 × 10⁵ Pa**.\n\n**Kinetic theory** explains pressure: molecules collide with the walls, and each collision changes their momentum, so the walls feel a force. It gives\n\n**pV = ⅓Nm⟨c²⟩**\n\nComparing with pV = NkT gives the key result:\n\n**mean kinetic energy of a molecule = ½m⟨c²⟩ = (3/2)kT**\n\nSo the average kinetic energy is **proportional to the kelvin temperature**. At 300 K it is 1.5 × 1.38 × 10⁻²³ × 300 = **6.2 × 10⁻²¹ J**.\n\n**Assumptions:** molecules are many and moving randomly, their volume is negligible, collisions are elastic, and there are no forces between them except during collisions."
      },
      {
        title: "The first law of thermodynamics",
        body: "Energy is conserved. For a gas:\n\n**ΔU = q + W**\n\n- ΔU: increase in internal energy\n- q: energy **supplied to** the gas by heating\n- W: work done **on** the gas\n\nWhen a gas is **compressed**, work is done on it (W positive). When it **expands** against a pressure p, it does work on the surroundings, so W = −pΔV.\n\n**Examples:**\n- A gas is compressed with 200 J of work and loses 50 J by heating: ΔU = −50 + 200 = **+150 J**. It warms up.\n- A gas at 1.0 × 10⁵ Pa expands by 2.0 × 10⁻³ m³ while 500 J is supplied: W = −200 J, so ΔU = 500 − 200 = **+300 J**.\n\nFor an ideal gas, internal energy is **only kinetic** (no forces between molecules), so ΔU depends only on the change in temperature.\n\nA bicycle pump gets warm because work done compressing the air raises its internal energy faster than heat can escape."
      }
    ],
    facts: [
      {
        name: "Kelvin",
        note: "T (K) = θ (°C) + 273.15; absolute zero is where internal energy is minimum."
      },
      {
        name: "Heating",
        note: "Q = mcΔθ for a temperature change; Q = mL for a change of state."
      },
      {
        name: "Ideal gas equation",
        note: "pV = nRT = NkT; R = 8.31 J mol⁻¹ K⁻¹, k = 1.38 × 10⁻²³ J K⁻¹."
      },
      {
        name: "Kinetic theory",
        note: "pV = ⅓Nm⟨c²⟩; mean kinetic energy of a molecule = (3/2)kT."
      },
      {
        name: "First law",
        note: "ΔU = q + W, with q heat supplied to the system and W work done on the system."
      }
    ],
    quiz: [
      {
        q: "What is 27 °C in kelvin (to 3 s.f.)?",
        options: [
          "246 K",
          "27 K",
          "300 K",
          "373 K"
        ],
        answer: 2,
        why: "27 + 273 = 300 K."
      },
      {
        q: "A fixed mass of gas is kept at constant volume. Its kelvin temperature doubles. Its pressure:",
        options: [
          "doubles",
          "halves",
          "stays the same",
          "rises four times"
        ],
        answer: 0,
        why: "pV = nRT with V constant gives p ∝ T."
      },
      {
        q: "The mean kinetic energy of the molecules of an ideal gas is proportional to:",
        options: [
          "its Celsius temperature",
          "the square root of its kelvin temperature",
          "its volume",
          "its kelvin temperature"
        ],
        answer: 3,
        why: "Mean KE = (3/2)kT, with T in kelvin."
      },
      {
        q: "200 J of work is done compressing a gas and it loses 50 J by heating. What is ΔU?",
        options: [
          "+250 J",
          "+150 J",
          "−150 J",
          "−250 J"
        ],
        answer: 1,
        why: "ΔU = q + W = −50 + 200 = +150 J."
      }
    ],
    written: {
      prompt: "A cylinder holds helium of volume 0.0200 m³ at a pressure of 3.0 × 10⁵ Pa and a temperature of 27 °C. (a) Calculate the amount of helium in moles. (b) Calculate the mean kinetic energy of a helium atom. (c) Use kinetic theory to explain why the pressure rises when the cylinder is left in hot sunshine.",
      outline: "(a) T = 300 K; n = pV/RT = 3.0 × 10⁵ × 0.0200 ÷ (8.31 × 300) ≈ 2.4 mol. (b) (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300 ≈ 6.2 × 10⁻²¹ J. (c) Higher temperature → higher mean kinetic energy → atoms move faster; they hit the walls more often and with greater change of momentum per collision, so a greater force per unit area: higher pressure (volume fixed). Kelvin used."
    },
    cards: [
      [
        "Ideal gas equation?",
        "pV = nRT = NkT."
      ],
      [
        "Mean kinetic energy of a gas molecule?",
        "(3/2)kT."
      ],
      [
        "First law of thermodynamics?",
        "ΔU = q + W (W done on the system)."
      ],
      [
        "What is internal energy?",
        "The sum of the random kinetic and potential energies of the molecules."
      ]
    ]
  },
  {
    id: "oscillations",
    grade: 13,
    title: "Oscillations and simple harmonic motion",
    summary: "The defining equation of simple harmonic motion, its displacement, velocity and energy, and the effects of damping and resonance.",
    sections: [
      {
        title: "What makes motion simple harmonic",
        body: "An object oscillates with **simple harmonic motion (SHM)** when its acceleration is:\n- **proportional to its displacement** from a fixed point, and\n- **always directed towards that point**.\n\n**a = −ω²x**\n\nThe minus sign shows the acceleration is opposite to the displacement. Here **ω = 2πf = 2π/T** is the angular frequency.\n\n**Key words:**\n- **Displacement x:** distance from equilibrium, with direction\n- **Amplitude x₀:** maximum displacement\n- **Period T:** time for one complete oscillation\n- **Phase difference:** how far one oscillation is ahead of another, in radians\n\nExamples close to SHM: a mass on a spring, a simple pendulum swinging through a small angle, and a boat bobbing gently on lagoon water.\n\nIn SHM the **period does not depend on the amplitude**. A pendulum clock keeps time whether it swings a little or a lot (for small swings)."
      },
      {
        title: "Displacement, velocity and acceleration",
        body: "If timing starts at the equilibrium position, **x = x₀ sin ωt**. Then:\n\n- **v = x₀ω cos ωt**\n- **v = ±ω√(x₀² − x²)**\n- **a = −ω²x**\n\n| Position | Speed | Acceleration |\n|---|---|---|\n| Equilibrium (x = 0) | **maximum**, v₀ = ωx₀ | zero |\n| Extremes (x = ±x₀) | zero | **maximum**, ω²x₀ |\n\n**Worked example:** a mass oscillates with amplitude 0.050 m and frequency 2.0 Hz.\n\n- ω = 2π × 2.0 = 4π ≈ 12.6 rad s⁻¹\n- Maximum speed = ωx₀ = 4π × 0.050 ≈ **0.63 m s⁻¹**\n- Maximum acceleration = ω²x₀ = (4π)² × 0.050 ≈ **7.9 m s⁻²**\n\n**Graphs:** displacement is a sine curve; velocity is a cosine curve, a quarter cycle (π/2) ahead; acceleration is the displacement graph turned upside down."
      },
      {
        title: "Energy, damping and resonance",
        body: "**Energy:** kinetic and potential energy swap back and forth, but the **total stays constant** (no friction):\n\n**E_total = ½mω²x₀²**\n\nKE is greatest at the centre; PE is greatest at the extremes.\n\n**Damping:** resistive forces remove energy, so the amplitude falls.\n- **Light damping:** many oscillations, amplitude slowly decreasing.\n- **Critical damping:** returns to equilibrium in the shortest time without overshooting (car suspension aims for this).\n- **Heavy damping:** returns very slowly without oscillating.\n\n**Forced oscillations and resonance:** a system driven by a periodic force oscillates at the **driving frequency**. When the driving frequency equals the **natural frequency**, the amplitude is **greatest**: this is **resonance**.\n\n- More damping → lower, broader resonance peak.\n- Useful: tuning a radio, microwave heating of water.\n- Harmful: vibrating machinery, or bridges and buildings shaken by wind or earthquakes, which engineers protect with dampers."
      }
    ],
    facts: [
      {
        name: "Defining equation of SHM",
        note: "a = −ω²x: acceleration proportional to displacement and directed towards equilibrium."
      },
      {
        name: "Angular frequency",
        note: "ω = 2πf = 2π/T."
      },
      {
        name: "Speed in SHM",
        note: "v = ±ω√(x₀² − x²); maximum v₀ = ωx₀ at equilibrium."
      },
      {
        name: "Energy in SHM",
        note: "Total energy = ½mω²x₀², constant without damping."
      },
      {
        name: "Resonance",
        note: "Maximum amplitude when the driving frequency equals the natural frequency."
      }
    ],
    quiz: [
      {
        q: "Which equation defines simple harmonic motion?",
        options: [
          "a = ω²x",
          "v = ωx",
          "a = −ω²x",
          "x = −ω²a"
        ],
        answer: 2,
        why: "Acceleration is proportional to displacement and opposite in direction."
      },
      {
        q: "Where is the speed of an object in SHM greatest?",
        options: [
          "At the equilibrium position",
          "At maximum displacement",
          "Halfway to maximum displacement",
          "It is the same everywhere"
        ],
        answer: 0,
        why: "All the energy is kinetic at the equilibrium position."
      },
      {
        q: "An oscillator has period 0.50 s. What is ω?",
        options: [
          "0.50 rad s⁻¹",
          "2.0 rad s⁻¹",
          "3.1 rad s⁻¹",
          "12.6 rad s⁻¹"
        ],
        answer: 3,
        why: "ω = 2π/T = 2π/0.50 = 4π ≈ 12.6 rad s⁻¹."
      },
      {
        q: "Resonance happens when:",
        options: [
          "damping is removed completely",
          "the driving frequency equals the natural frequency",
          "the amplitude is zero",
          "the period depends on the amplitude"
        ],
        answer: 1,
        why: "Energy is transferred most efficiently when the frequencies match."
      }
    ],
    written: {
      prompt: "A mass of 0.40 kg on a spring oscillates with SHM. The amplitude is 0.030 m and the period is 0.50 s. Calculate (a) the angular frequency, (b) the maximum speed, (c) the total energy of the oscillation, and (d) the speed when the displacement is 0.018 m.",
      outline: "(a) ω = 2π/0.50 = 4π ≈ 12.6 rad s⁻¹. (b) v₀ = ωx₀ = 12.57 × 0.030 ≈ 0.377 m s⁻¹. (c) E = ½mv₀² = ½ × 0.40 × 0.377² ≈ 0.028 J (2.8 × 10⁻² J). (d) v = ω√(x₀² − x²) = 12.57 × √(0.000900 − 0.000324) = 12.57 × 0.024 ≈ 0.30 m s⁻¹. Units given."
    },
    cards: [
      [
        "Defining equation of SHM?",
        "a = −ω²x."
      ],
      [
        "Maximum speed in SHM?",
        "v₀ = ωx₀."
      ],
      [
        "What is critical damping?",
        "Return to equilibrium in the shortest time without oscillating."
      ],
      [
        "Effect of more damping on resonance?",
        "Lower and broader peak."
      ]
    ]
  },
  {
    id: "electric-fields",
    grade: 13,
    title: "Electric fields and capacitance",
    summary: "Electric field strength and potential for uniform fields and point charges, and how capacitors store charge and energy and discharge through a resistor.",
    sections: [
      {
        title: "Electric fields",
        body: "**Electric field strength E** is the force per unit **positive** charge: **E = F/Q**, in N C⁻¹ (or V m⁻¹).\n\n**Uniform field** between parallel plates: **E = V/d**.\n\nPlates 0.020 m apart with 500 V between them: E = 500 ÷ 0.020 = **2.5 × 10⁴ V m⁻¹**. The force on an electron is eE = 1.6 × 10⁻¹⁹ × 2.5 × 10⁴ = **4.0 × 10⁻¹⁵ N**. A charged particle entering such a field moves in a **parabola**, like a ball thrown sideways under gravity.\n\n**Point charges (Coulomb's law):**\n\n**F = Qq ÷ (4πε₀r²)**, with ε₀ = 8.85 × 10⁻¹² F m⁻¹\n\nField of a point charge: **E = Q ÷ (4πε₀r²)**, an inverse-square law: double the distance, a quarter of the field.\n\n**Electric potential** at a point is the work done per unit positive charge bringing it from infinity: **V = Q ÷ (4πε₀r)**. Field strength equals minus the potential gradient: E = −ΔV/Δr.\n\nLike charges repel, unlike attract; field lines run from + to −."
      },
      {
        title: "Capacitors",
        body: "A **capacitor** stores charge on two plates separated by an insulator. **Capacitance** is the charge stored per unit potential difference:\n\n**C = Q/V**, in farads (F). 1 μF = 10⁻⁶ F.\n\n**Combining capacitors** (the opposite of resistors):\n- **Parallel:** C = C₁ + C₂ + …\n- **Series:** 1/C = 1/C₁ + 1/C₂ + …\n\n2 μF and 3 μF in parallel give **5 μF**; in series they give 6/5 = **1.2 μF**.\n\n**Energy stored:** the area under a graph of V against Q:\n\n**W = ½QV = ½CV² = ½Q²/C**\n\nA 470 μF capacitor charged to 12 V holds Q = 470 × 10⁻⁶ × 12 = 5.64 mC and stores ½ × 470 × 10⁻⁶ × 12² ≈ **0.034 J**.\n\nOnly half of the energy taken from the supply is stored; the other half is dissipated in the circuit resistance while charging.\n\nCapacitors are used in camera flashes, to smooth power supplies, and as short-term back-up when the power fails."
      },
      {
        title: "Discharging through a resistor",
        body: "When a charged capacitor discharges through a resistor R, the current is large at first and falls as the capacitor empties. Charge, p.d. and current all decay **exponentially**:\n\n**Q = Q₀e^(−t/RC)**, and likewise V = V₀e^(−t/RC), I = I₀e^(−t/RC)\n\nThe **time constant τ = RC** (in seconds) is the time for the value to fall to **1/e ≈ 37%** of its starting value.\n\n**Example:** 470 μF discharging through 10 kΩ: τ = 470 × 10⁻⁶ × 10 000 = **4.7 s**. Starting at 12 V, after 4.7 s the p.d. is 12/e ≈ **4.4 V**.\n\n**Time to halve:** set V = ½V₀: e^(−t/RC) = ½, so **t = RC ln 2 ≈ 0.69RC**.\n\n**Graphs:** a graph of Q (or V or I) against t is an exponential decay curve; a graph of ln V against t is a **straight line with gradient −1/RC**, which is a good way to find C from experimental data.\n\nLarger R or larger C means a **slower** discharge."
      }
    ],
    facts: [
      {
        name: "Field strength",
        note: "E = F/Q; uniform field E = V/d; point charge E = Q/(4πε₀r²)."
      },
      {
        name: "Coulomb's law",
        note: "F = Qq/(4πε₀r²), ε₀ = 8.85 × 10⁻¹² F m⁻¹."
      },
      {
        name: "Capacitance",
        note: "C = Q/V; parallel C = C₁ + C₂; series 1/C = 1/C₁ + 1/C₂."
      },
      {
        name: "Energy in a capacitor",
        note: "W = ½QV = ½CV²."
      },
      {
        name: "Discharge",
        note: "Q = Q₀e^(−t/RC); time constant τ = RC; halving time RC ln 2."
      }
    ],
    quiz: [
      {
        q: "Which is a correct unit for electric field strength?",
        options: [
          "N C",
          "V m",
          "C N⁻¹",
          "V m⁻¹"
        ],
        answer: 3,
        why: "E = V/d gives V m⁻¹, which equals N C⁻¹."
      },
      {
        q: "A 2 μF and a 3 μF capacitor are connected in series. The total capacitance is:",
        options: [
          "1.2 μF",
          "5 μF",
          "6 μF",
          "0.83 μF"
        ],
        answer: 0,
        why: "1/C = 1/2 + 1/3 = 5/6, so C = 1.2 μF."
      },
      {
        q: "The distance from a point charge is doubled. The field strength becomes:",
        options: [
          "½ as large",
          "¼ as large",
          "2 times as large",
          "the same"
        ],
        answer: 1,
        why: "E ∝ 1/r², and 1/2² = ¼."
      },
      {
        q: "What is the time constant of a 100 μF capacitor discharging through 20 kΩ?",
        options: [
          "0.2 s",
          "200 s",
          "2.0 s",
          "20 s"
        ],
        answer: 2,
        why: "τ = RC = 20 000 × 100 × 10⁻⁶ = 2.0 s."
      }
    ],
    written: {
      prompt: "A 200 μF capacitor is charged to 9.0 V and then discharged through a 50 kΩ resistor. Calculate (a) the initial charge, (b) the energy stored at the start, (c) the time constant, (d) the p.d. after 10 s, and (e) the time taken for the p.d. to fall to 4.5 V.",
      outline: "(a) Q = CV = 200 × 10⁻⁶ × 9.0 = 1.8 × 10⁻³ C. (b) W = ½CV² = ½ × 200 × 10⁻⁶ × 81 = 8.1 × 10⁻³ J. (c) τ = RC = 50 000 × 200 × 10⁻⁶ = 10 s. (d) V = 9.0e⁻¹ ≈ 3.3 V. (e) t = RC ln 2 = 10 × 0.693 ≈ 6.9 s. Powers of ten handled correctly."
    },
    cards: [
      [
        "Field between parallel plates?",
        "E = V/d."
      ],
      [
        "Capacitance definition?",
        "C = Q/V: charge stored per unit p.d."
      ],
      [
        "Energy stored by a capacitor?",
        "½CV²."
      ],
      [
        "What does the time constant RC mean?",
        "Time for Q, V or I to fall to 1/e (about 37%) of its start value."
      ]
    ]
  },
  {
    id: "magnetic-fields-a2",
    grade: 13,
    title: "Magnetic fields and charged particles",
    summary: "Magnetic flux density, the force on a current-carrying wire and on a moving charge, circular paths, velocity selection and the Hall effect.",
    sections: [
      {
        title: "Force on a current-carrying conductor",
        body: "A wire carrying a current in a magnetic field feels a force:\n\n**F = BIL sin θ**\n\nwhere θ is the angle between the wire and the field. The force is greatest when the wire is **perpendicular** to the field and zero when it is parallel.\n\n**Magnetic flux density B** is defined from this: the force per unit current per unit length on a wire at right angles to the field. Its unit is the **tesla**: 1 T = 1 N A⁻¹ m⁻¹.\n\n**Direction:** Fleming's **left-hand rule**: First finger = Field, seCond finger = Current, thuMb = Motion (force).\n\n**Example:** a 0.25 m wire carrying 4.0 A at right angles to a 0.12 T field: F = 0.12 × 4.0 × 0.25 = **0.12 N**.\n\n**Field patterns:** a long straight wire has circular field lines around it; a **solenoid** has a strong uniform field inside, like a bar magnet outside.\n\n**Two parallel wires** each sit in the other's field: currents in the **same direction attract**, opposite directions repel."
      },
      {
        title: "Charged particles in fields",
        body: "A charge q moving at speed v at right angles to a magnetic field feels\n\n**F = Bqv**\n\nThis force is always **perpendicular to the velocity**, so it **does no work**: the speed stays the same and only the direction changes. The particle moves in a **circle**:\n\nBqv = mv²/r → **r = mv/(Bq)**\n\n**Example:** an electron at 2.0 × 10⁷ m s⁻¹ in a 1.0 mT field: r = 9.11 × 10⁻³¹ × 2.0 × 10⁷ ÷ (1.0 × 10⁻³ × 1.6 × 10⁻¹⁹) ≈ **0.11 m**.\n\nFaster or heavier particles make **bigger** circles; stronger fields make smaller ones. This is used to measure the **charge-to-mass ratio e/m** and to separate isotopes.\n\n**Velocity selector:** crossed electric and magnetic fields. A particle goes straight through only when the electric and magnetic forces balance:\n\nqE = Bqv → **v = E/B**\n\nWith E = 3.0 × 10⁴ V m⁻¹ and B = 0.015 T, only particles at **2.0 × 10⁶ m s⁻¹** pass undeflected, whatever their charge or mass."
      },
      {
        title: "The Hall effect",
        body: "When a current flows through a thin slice of conductor or semiconductor in a magnetic field, the moving charge carriers are pushed to one side. Charge builds up across the slice until the electric force balances the magnetic force. The small p.d. that appears is the **Hall voltage**:\n\n**V_H = BI ÷ (ntq)**\n\n- B: flux density\n- I: current\n- n: number of charge carriers per unit volume\n- t: thickness of the slice (in the direction of B)\n- q: charge of each carrier\n\n**Why semiconductors:** n is much smaller than in metals, so V_H is much larger and easier to measure.\n\n**Hall probes** use this to measure magnetic flux density: for a fixed current, **V_H ∝ B**. Turning the probe changes the reading, which is greatest when the slice is perpendicular to the field.\n\nHall sensors are found in phones (to detect a magnetic case cover), car engines (to sense the position of a turning shaft) and some electric bicycle speedometers."
      }
    ],
    facts: [
      {
        name: "Force on a wire",
        note: "F = BIL sin θ; direction by Fleming's left-hand rule."
      },
      {
        name: "Tesla",
        note: "1 T = 1 N A⁻¹ m⁻¹."
      },
      {
        name: "Force on a moving charge",
        note: "F = Bqv (perpendicular motion); it does no work, so speed is constant."
      },
      {
        name: "Radius of circular path",
        note: "r = mv/(Bq)."
      },
      {
        name: "Velocity selector and Hall voltage",
        note: "v = E/B; V_H = BI/(ntq)."
      }
    ],
    quiz: [
      {
        q: "The tesla is equivalent to:",
        options: [
          "N A m",
          "N A⁻¹ m⁻¹",
          "A m N⁻¹",
          "N C⁻¹"
        ],
        answer: 1,
        why: "From B = F/(IL): newtons per ampere per metre."
      },
      {
        q: "A charged particle moves parallel to a magnetic field. The magnetic force on it is:",
        options: [
          "maximum",
          "Bqv",
          "along the field",
          "zero"
        ],
        answer: 3,
        why: "F = Bqv sin θ and sin 0° = 0."
      },
      {
        q: "A particle's speed doubles in the same magnetic field. The radius of its circular path:",
        options: [
          "doubles",
          "halves",
          "quadruples",
          "stays the same"
        ],
        answer: 0,
        why: "r = mv/(Bq), so r ∝ v."
      },
      {
        q: "Why does the magnetic force not change a particle's speed?",
        options: [
          "It is too small",
          "It acts along the velocity",
          "It is always perpendicular to the velocity",
          "It only acts on stationary charges"
        ],
        answer: 2,
        why: "A force at right angles to the motion does no work, so kinetic energy is unchanged."
      }
    ],
    written: {
      prompt: "A proton (mass 1.67 × 10⁻²⁷ kg, charge 1.6 × 10⁻¹⁹ C) moving at 3.0 × 10⁶ m s⁻¹ enters a uniform magnetic field of 0.20 T at right angles. (a) Calculate the magnetic force on it. (b) Calculate the radius of its path. (c) Explain why its speed does not change. (d) State how the radius would differ for an electron at the same speed.",
      outline: "(a) F = Bqv = 0.20 × 1.6 × 10⁻¹⁹ × 3.0 × 10⁶ = 9.6 × 10⁻¹⁴ N. (b) r = mv/(Bq) = 1.67 × 10⁻²⁷ × 3.0 × 10⁶ ÷ (0.20 × 1.6 × 10⁻¹⁹) ≈ 0.16 m. (c) The force is always perpendicular to the velocity, so no work is done and kinetic energy (speed) is constant; it only changes direction. (d) Much smaller radius (mass is about 1/1840 of the proton's) and it curves the opposite way (negative charge)."
    },
    cards: [
      [
        "Force on a wire in a field?",
        "F = BIL sin θ."
      ],
      [
        "Radius of a charged particle's path?",
        "r = mv/(Bq)."
      ],
      [
        "Speed passed by a velocity selector?",
        "v = E/B."
      ],
      [
        "Why use a semiconductor in a Hall probe?",
        "Fewer charge carriers (small n) give a larger Hall voltage."
      ]
    ]
  },
  {
    id: "em-induction-a2",
    grade: 13,
    title: "Electromagnetic induction and alternating currents",
    summary: "Magnetic flux and Faraday's and Lenz's laws, then alternating current: r.m.s. values, power, transformers and rectification.",
    sections: [
      {
        title: "Flux and Faraday's and Lenz's laws",
        body: "**Magnetic flux** through an area A perpendicular to a field B is **Φ = BA**, measured in **webers** (1 Wb = 1 T m²).\n\n**Flux linkage** for a coil of N turns is **NΦ**.\n\n**Faraday's law:** the induced e.m.f. equals the **rate of change of flux linkage**:\n\n**E = −Δ(NΦ)/Δt**\n\n**Lenz's law:** the induced e.m.f. (and current) acts in a direction to **oppose the change** that produced it. This is the minus sign, and it follows from **conservation of energy**: if the induced current helped the change, energy would be created from nothing.\n\n**Example:** a coil of 200 turns and area 4.0 × 10⁻³ m² is in a field of 0.50 T, which falls to zero in 0.10 s.\n\nChange in flux linkage = 200 × 0.50 × 4.0 × 10⁻³ = 0.40 Wb, so E = 0.40 ÷ 0.10 = **4.0 V**.\n\n**Ways to induce an e.m.f.:** move a magnet in or out of a coil, move a wire across a field, rotate a coil in a field (a generator), or change the current in a nearby coil."
      },
      {
        title: "Alternating current",
        body: "An alternating current or voltage varies sinusoidally: **I = I₀ sin ωt**, where I₀ is the **peak** value.\n\nThe **root-mean-square (r.m.s.)** value is the steady direct current that would give the **same power** in a resistor:\n\n**I_rms = I₀/√2** and **V_rms = V₀/√2**\n\n**Mean power** in a resistor = I_rms²R = **½I₀²R**. The peak power is twice the mean power.\n\n**Mauritius mains** is quoted as **230 V r.m.s. at 50 Hz**. The peak voltage is 230 × √2 ≈ **325 V**, and the period is 1/50 = 0.020 s.\n\n**Transformers** work only with a.c.: the changing current in the primary coil makes a changing flux in the iron core, which induces an e.m.f. in the secondary.\n\n**Vₛ/Vₚ = Nₛ/Nₚ**, and for an ideal transformer VₚIₚ = VₛIₛ.\n\nElectricity is transmitted at **high voltage** so the current is small and the power lost as heat in the cables, I²R, is small."
      },
      {
        title: "Rectification and smoothing",
        body: "Most electronic devices (phones, laptops) need **direct current**, so a.c. must be **rectified**.\n\n**Half-wave rectification:** one diode lets current through only in one direction. The output is the positive half-cycles only, with gaps in between.\n\n**Full-wave rectification:** a **bridge rectifier** of four diodes sends current the same way through the load on both half-cycles. The output is a series of positive humps with no gaps, so more power is delivered.\n\n**Smoothing:** a **capacitor** connected across the load charges up at each peak, then discharges through the load while the input voltage falls. The output becomes a nearly steady d.c. with a small **ripple**.\n\n**A larger time constant RC gives less ripple**, because the capacitor discharges more slowly between peaks. So use a larger capacitor, or a larger load resistance.\n\n| Output | Description |\n|---|---|\n| Half-wave | humps with gaps |\n| Full-wave | humps, no gaps |\n| Smoothed | almost flat with ripple |"
      }
    ],
    facts: [
      {
        name: "Magnetic flux",
        note: "Φ = BA (field perpendicular to the area); unit weber, 1 Wb = 1 T m²; flux linkage NΦ."
      },
      {
        name: "Faraday's law",
        note: "Induced e.m.f. = rate of change of flux linkage: E = −Δ(NΦ)/Δt."
      },
      {
        name: "Lenz's law",
        note: "The induced e.m.f. opposes the change producing it; a consequence of conservation of energy."
      },
      {
        name: "R.m.s. values",
        note: "I_rms = I₀/√2, V_rms = V₀/√2; mean power in a resistor = ½I₀²R."
      },
      {
        name: "Smoothing",
        note: "A capacitor across the load reduces ripple; larger RC gives less ripple."
      }
    ],
    quiz: [
      {
        q: "The weber is equivalent to:",
        options: [
          "T m⁻²",
          "T m²",
          "T m",
          "V s⁻¹"
        ],
        answer: 1,
        why: "Φ = BA, so the unit is tesla × square metre."
      },
      {
        q: "An a.c. has a peak value of 10 A. Its r.m.s. value is:",
        options: [
          "7.07 A",
          "14.1 A",
          "5.0 A",
          "10 A"
        ],
        answer: 0,
        why: "I_rms = 10/√2 ≈ 7.07 A."
      },
      {
        q: "Lenz's law is a consequence of conservation of:",
        options: [
          "charge",
          "momentum",
          "mass",
          "energy"
        ],
        answer: 3,
        why: "If the induced current helped the change, energy would be created from nothing."
      },
      {
        q: "Which change reduces the ripple of a smoothed rectified output?",
        options: [
          "A smaller capacitor",
          "Removing one diode",
          "A larger capacitor",
          "A lower supply frequency"
        ],
        answer: 2,
        why: "A larger C gives a larger time constant, so less discharge between peaks."
      }
    ],
    written: {
      prompt: "(a) A coil of 500 turns, area 2.0 × 10⁻³ m², sits at right angles to a uniform field of 0.30 T. It is pulled out of the field in 0.15 s. Calculate the change in flux linkage and the average induced e.m.f. (b) Use Lenz's law to explain why a force is needed to pull the coil out when it is part of a complete circuit. (c) Mains supply in Mauritius is 230 V r.m.s. Calculate the peak voltage.",
      outline: "(a) Δ(NΦ) = 500 × 0.30 × 2.0 × 10⁻³ = 0.30 Wb; E = 0.30 ÷ 0.15 = 2.0 V. (b) The induced current flows so that its magnetic effect opposes the decrease in flux; the force on the current in the field opposes the motion, so work must be done to pull the coil out; this work becomes electrical energy (energy conservation). (c) V₀ = 230 × √2 ≈ 325 V."
    },
    cards: [
      [
        "Faraday's law?",
        "Induced e.m.f. equals the rate of change of flux linkage."
      ],
      [
        "Lenz's law?",
        "The induced current opposes the change that caused it."
      ],
      [
        "Link between peak and r.m.s.?",
        "V_rms = V₀/√2."
      ],
      [
        "Why transmit at high voltage?",
        "Smaller current, so less I²R heating in the cables."
      ]
    ]
  },
  {
    id: "quantum",
    grade: 13,
    title: "Quantum physics: photons and energy levels",
    summary: "Light as photons, the photoelectric effect, the wave nature of particles, and line spectra from electron energy levels.",
    sections: [
      {
        title: "Photons and the photoelectric effect",
        body: "Electromagnetic radiation comes in packets of energy called **photons**:\n\n**E = hf = hc/λ**, with the Planck constant **h = 6.63 × 10⁻³⁴ J s**.\n\nA photon of green light (500 nm) has E = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ ÷ 5.0 × 10⁻⁷ ≈ **4.0 × 10⁻¹⁹ J**. In **electronvolts** (1 eV = 1.6 × 10⁻¹⁹ J) that is about **2.5 eV**.\n\n**Photon momentum:** p = E/c = h/λ.\n\n**The photoelectric effect:** light shining on a metal can release electrons. The results:\n- No electrons come out below a **threshold frequency f₀**, however bright the light.\n- Above f₀, electrons come out **at once**.\n- The **maximum kinetic energy** depends on frequency, not intensity.\n- **Brighter light** gives **more electrons**, not faster ones.\n\nWave theory cannot explain this. **Einstein's equation** can: one photon gives all its energy to one electron:\n\n**hf = Φ + ½mv²max**\n\nwhere the **work function Φ** is the least energy needed to free an electron. At threshold, hf₀ = Φ.\n\nExample: 400 nm light (3.1 eV) on a metal with Φ = 2.0 eV gives KE_max = **1.1 eV**."
      },
      {
        title: "Wave-particle duality",
        body: "Light behaves as a **wave** (diffraction, interference) and as **particles** (photoelectric effect). Matter has the same double nature.\n\n**de Broglie** proposed that a particle of momentum p has a wavelength\n\n**λ = h/p = h/(mv)**\n\n**Example:** an electron (m = 9.11 × 10⁻³¹ kg) moving at 1.0 × 10⁶ m s⁻¹:\n\nλ = 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 1.0 × 10⁶) ≈ **7.3 × 10⁻¹⁰ m**\n\nThis is similar to the spacing of atoms in a crystal, so the atoms can act as a diffraction grating.\n\n**Evidence: electron diffraction.** A beam of electrons fired through a thin layer of graphite makes **rings** on a fluorescent screen, just like a wave passing through a grating. Increasing the accelerating voltage makes the electrons faster, their wavelength shorter, and the rings **smaller**.\n\nEveryday objects have such large momentum that their wavelengths are far too small to notice: a 0.15 kg cricket ball at 30 m s⁻¹ has λ ≈ 1.5 × 10⁻³⁴ m."
      },
      {
        title: "Energy levels and line spectra",
        body: "Electrons in an atom can only have certain **discrete energy levels**. Levels are negative, with zero meaning the electron has just escaped. For hydrogen:\n\n| Level n | Energy (eV) |\n|---|---|\n| ∞ | 0 |\n| 3 | −1.51 |\n| 2 | −3.40 |\n| 1 (ground state) | −13.6 |\n\nWhen an electron drops from a higher level to a lower one, it emits **one photon** with energy equal to the gap:\n\n**hf = E₁ − E₂**\n\n**Example:** n = 3 to n = 2: ΔE = 3.40 − 1.51 = 1.89 eV = 3.02 × 10⁻¹⁹ J, so λ = hc/ΔE ≈ **6.6 × 10⁻⁷ m**, red light.\n\n**Emission spectrum:** a hot, low-pressure gas gives **bright lines** on a dark background.\n\n**Absorption spectrum:** white light through a cooler gas gives **dark lines** at the same wavelengths, because only photons with exactly the right energy are absorbed.\n\nBecause each element has its own set of lines, spectra identify elements, even in distant stars."
      }
    ],
    facts: [
      {
        name: "Photon energy",
        note: "E = hf = hc/λ; h = 6.63 × 10⁻³⁴ J s; 1 eV = 1.6 × 10⁻¹⁹ J."
      },
      {
        name: "Photoelectric equation",
        note: "hf = Φ + KE_max; threshold frequency f₀ = Φ/h."
      },
      {
        name: "de Broglie wavelength",
        note: "λ = h/p = h/(mv)."
      },
      {
        name: "Energy levels",
        note: "A photon emitted or absorbed has hf = E₁ − E₂, the difference between two levels."
      }
    ],
    quiz: [
      {
        q: "1 electronvolt equals:",
        options: [
          "1.6 × 10⁻¹⁹ J",
          "6.63 × 10⁻³⁴ J",
          "9.11 × 10⁻³¹ J",
          "1 J"
        ],
        answer: 0,
        why: "It is the energy gained by an electron accelerated through 1 V: 1.6 × 10⁻¹⁹ J."
      },
      {
        q: "Light above the threshold frequency is made brighter. What happens?",
        options: [
          "The maximum kinetic energy increases",
          "No electrons are emitted",
          "The work function falls",
          "More electrons are emitted per second"
        ],
        answer: 3,
        why: "More photons per second release more electrons; each photon's energy is unchanged."
      },
      {
        q: "An electron in hydrogen drops from −3.40 eV to −13.6 eV. The photon energy is:",
        options: [
          "17.0 eV",
          "3.40 eV",
          "10.2 eV",
          "13.6 eV"
        ],
        answer: 2,
        why: "ΔE = 13.6 − 3.40 = 10.2 eV."
      },
      {
        q: "Which observation shows that electrons behave as waves?",
        options: [
          "The photoelectric effect",
          "Electron diffraction",
          "Line emission spectra",
          "Thermionic emission"
        ],
        answer: 1,
        why: "Diffraction rings are a wave effect."
      }
    ],
    written: {
      prompt: "Ultraviolet light of wavelength 300 nm falls on a metal with work function 2.5 eV. (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m s⁻¹, e = 1.6 × 10⁻¹⁹ C.) (a) Calculate the photon energy in joules and in eV. (b) Calculate the maximum kinetic energy of the emitted electrons in joules. (c) Find the threshold frequency of the metal. (d) Explain why light below the threshold frequency releases no electrons, however intense.",
      outline: "(a) E = hc/λ = 6.63 × 10⁻¹⁹ J ≈ 4.1 eV. (b) KE_max = 4.14 − 2.5 = 1.64 eV ≈ 2.6 × 10⁻¹⁹ J. (c) f₀ = Φ/h = 2.5 × 1.6 × 10⁻¹⁹ ÷ 6.63 × 10⁻³⁴ ≈ 6.0 × 10¹⁴ Hz. (d) Each electron absorbs one photon; a photon below f₀ has less energy than the work function; more intense light only means more such photons, and energies of separate photons do not add up for one electron."
    },
    cards: [
      [
        "Photon energy formula?",
        "E = hf = hc/λ."
      ],
      [
        "Einstein's photoelectric equation?",
        "hf = Φ + KE_max."
      ],
      [
        "de Broglie wavelength?",
        "λ = h/p."
      ],
      [
        "What does an absorption spectrum look like?",
        "Dark lines on a continuous spectrum."
      ]
    ]
  },
  {
    id: "nuclear-a2",
    grade: 13,
    title: "Nuclear physics: binding energy and decay",
    summary: "Mass defect and binding energy, why fission and fusion release energy, and the exponential law of radioactive decay.",
    sections: [
      {
        title: "Mass defect and binding energy",
        body: "Mass and energy are equivalent: **E = mc²**.\n\nThe mass of a nucleus is **less** than the total mass of its separate protons and neutrons. The difference is the **mass defect Δm**.\n\nThe **binding energy** is the energy needed to separate a nucleus completely into its individual nucleons: **E = Δmc²**.\n\n**Units:** 1 atomic mass unit u = 1.66 × 10⁻²⁷ kg, and 1 u of mass is equivalent to about **931.5 MeV**.\n\n**Example: helium-4** (2 protons, 2 neutrons).\n\n- Protons: 2 × 1.00728 u; neutrons: 2 × 1.00867 u; total 4.03190 u\n- Helium-4 nucleus: 4.00151 u\n- Mass defect: 0.03039 u\n- Binding energy: 0.03039 × 931.5 ≈ **28.3 MeV**, or about **7.1 MeV per nucleon**\n\nThe **binding energy per nucleon** measures stability: the higher it is, the more tightly bound the nucleus."
      },
      {
        title: "Fission and fusion",
        body: "A graph of **binding energy per nucleon** against nucleon number rises steeply for light nuclei, peaks near **iron-56** (about 8.8 MeV per nucleon), then falls slowly for heavy nuclei.\n\nEnergy is released whenever nuclei change so that the **products have a higher binding energy per nucleon** than the starting nuclei.\n\n**Fission:** a heavy nucleus such as uranium-235 absorbs a neutron and splits into two medium nuclei plus two or three neutrons. The products are further up the curve, so energy is released. The extra neutrons can cause a **chain reaction**, controlled in nuclear power stations.\n\n**Fusion:** light nuclei such as hydrogen isotopes join to make helium. The binding energy per nucleon rises sharply, so a lot of energy is released per kilogram. Fusion powers the **Sun** and other stars. It needs extremely high temperatures so the positive nuclei move fast enough to overcome their electrostatic repulsion.\n\nIn both, the total mass of the products is **less** than the total mass before; the missing mass appears as kinetic energy of the products."
      },
      {
        title: "Radioactive decay",
        body: "Radioactive decay is **random** (we cannot predict which nucleus decays next) and **spontaneous** (not affected by temperature, pressure or chemical state).\n\nThe **activity A** (decays per second, in becquerels, Bq) is proportional to the number of undecayed nuclei N:\n\n**A = λN**, where **λ** is the **decay constant**: the probability per unit time that a nucleus decays.\n\nThis gives **exponential decay**:\n\n**N = N₀e^(−λt)**, and likewise A = A₀e^(−λt)\n\nThe **half-life** is the time for half the nuclei to decay:\n\n**t½ = ln 2/λ ≈ 0.693/λ**\n\n**Example:** iodine-131 (used in medicine) has a half-life of about 8 days. After 24 days (3 half-lives), **1/8** of it remains; λ = 0.693 ÷ 8 ≈ 0.087 per day.\n\nA graph of **ln A against t** is a straight line of gradient **−λ**, a neat way to find the half-life from measurements. Remember to subtract the **background count** from each reading first."
      }
    ],
    facts: [
      {
        name: "Mass-energy",
        note: "E = mc²; 1 u = 1.66 × 10⁻²⁷ kg ≈ 931.5 MeV."
      },
      {
        name: "Binding energy",
        note: "Energy to separate a nucleus into its nucleons; equals (mass defect) × c²."
      },
      {
        name: "Energy release",
        note: "Fission and fusion release energy because the products have higher binding energy per nucleon."
      },
      {
        name: "Decay law",
        note: "A = λN; N = N₀e^(−λt); t½ = ln 2/λ."
      }
    ],
    quiz: [
      {
        q: "Fusion of light nuclei releases energy because:",
        options: [
          "the products have a lower total mass number",
          "the products have a higher binding energy per nucleon",
          "neutrons are absorbed",
          "the nuclei are moving slowly"
        ],
        answer: 1,
        why: "Moving up the binding-energy-per-nucleon curve releases energy."
      },
      {
        q: "A nuclide has a half-life of 10 s. What is its decay constant?",
        options: [
          "10 s⁻¹",
          "0.1 s⁻¹",
          "6.93 s⁻¹",
          "0.0693 s⁻¹"
        ],
        answer: 3,
        why: "λ = ln 2 ÷ 10 = 0.0693 s⁻¹."
      },
      {
        q: "What fraction of a sample remains after 3 half-lives?",
        options: [
          "1/8",
          "1/3",
          "1/6",
          "1/9"
        ],
        answer: 0,
        why: "½ × ½ × ½ = 1/8."
      },
      {
        q: "A sample has N = 2.0 × 10¹⁰ nuclei and λ = 1.0 × 10⁻³ s⁻¹. Its activity is:",
        options: [
          "2.0 × 10¹³ Bq",
          "2.0 × 10¹⁰ Bq",
          "2.0 × 10⁷ Bq",
          "5.0 × 10⁻¹⁴ Bq"
        ],
        answer: 2,
        why: "A = λN = 1.0 × 10⁻³ × 2.0 × 10¹⁰ = 2.0 × 10⁷ Bq."
      }
    ],
    written: {
      prompt: "A radioactive tracer has a half-life of 5.0 hours. A sample has an initial activity of 8.0 × 10⁶ Bq. (a) Calculate the decay constant in s⁻¹. (b) Calculate the number of undecayed nuclei at the start. (c) Find the activity after 20 hours. (d) Explain why a short half-life is useful for a medical tracer.",
      outline: "(a) λ = ln 2 ÷ (5.0 × 3600) = 0.693 ÷ 18 000 ≈ 3.9 × 10⁻⁵ s⁻¹. (b) N = A/λ = 8.0 × 10⁶ ÷ 3.85 × 10⁻⁵ ≈ 2.1 × 10¹¹. (c) 20 h = 4 half-lives: A = 8.0 × 10⁶ ÷ 16 = 5.0 × 10⁵ Bq. (d) Long enough to take measurements, but decays quickly so the patient receives a small total dose and little activity remains in the body. Hours converted to seconds."
    },
    cards: [
      [
        "What is binding energy?",
        "The energy needed to separate a nucleus into its separate nucleons."
      ],
      [
        "1 u is equivalent to…",
        "About 931.5 MeV."
      ],
      [
        "Half-life formula?",
        "t½ = ln 2/λ."
      ],
      [
        "Nucleus near the peak of the binding energy curve?",
        "Iron-56."
      ]
    ]
  },
  {
    id: "medical-physics",
    grade: 13,
    title: "Medical physics",
    summary: "How ultrasound, X-rays and PET scanning are used to make images of the inside of the body.",
    sections: [
      {
        title: "Ultrasound",
        body: "**Ultrasound** is sound above 20 kHz; medical scans use a few megahertz. It is made and detected by a **piezoelectric crystal**: an alternating p.d. makes the crystal vibrate, and returning echoes make it produce a p.d.\n\nThe pulse is partly reflected wherever it crosses a boundary between tissues. How much depends on the **specific acoustic impedance**:\n\n**Z = ρc** (density × speed of sound), unit kg m⁻² s⁻¹\n\nThe **intensity reflection coefficient** is\n\n**I_R/I₀ = (Z₂ − Z₁)² ÷ (Z₂ + Z₁)²**\n\n- Similar Z: little reflection, most passes on.\n- Very different Z: strong reflection.\n\n**Example:** with typical values of 1.7 × 10⁶ for muscle and 7.8 × 10⁶ for bone, the reflection coefficient is (6.1/9.5)² ≈ **0.41**.\n\nAir has a tiny Z, so almost all ultrasound would reflect at the skin. A **coupling gel** with Z close to that of skin removes the air gap.\n\nThe **time** for each echo to return gives the **depth** of the boundary. Ultrasound is safe for scanning unborn babies because it is not ionising."
      },
      {
        title: "X-ray imaging",
        body: "**X-rays** are produced when high-speed electrons, accelerated through a large p.d., hit a metal target such as tungsten. The spectrum has a smooth **braking radiation** part and sharp **characteristic lines**. The shortest wavelength comes from an electron losing all its energy in one go: eV = hc/λ_min.\n\nX-rays are **attenuated** (weakened) exponentially as they pass through matter:\n\n**I = I₀e^(−μx)**, where μ is the **linear attenuation coefficient**.\n\nThe **half-value thickness** is x½ = ln 2/μ.\n\nBone absorbs X-rays far more than soft tissue, so it casts a sharp shadow: this difference is called **contrast**. With μ = 3.0 cm⁻¹ for bone and 0.30 cm⁻¹ for soft tissue, 2.0 cm passes:\n\n- bone: e^(−6.0) ≈ 0.25% of the intensity\n- soft tissue: e^(−0.6) ≈ 55%\n\nTo show soft organs like the gut, a **contrast medium** such as barium is used.\n\n**CT scanning:** an X-ray tube rotates around the patient, taking many images from different angles. A computer combines them into **slices** and builds a **3D image**. It gives more detail but a higher radiation dose."
      },
      {
        title: "PET scanning",
        body: "**PET (positron emission tomography)** shows how organs are **working**, not just their shape.\n\n1. A **tracer** containing a positron-emitting nuclide (such as fluorine-18 in a sugar-like molecule) is injected.\n2. The tracer collects where cells are most active, for example in some tumours or busy parts of the brain.\n3. Each positron travels a tiny distance and meets an electron. They **annihilate**: their mass becomes two **gamma-ray photons**.\n4. The two photons travel in **opposite directions** (to conserve momentum), each with energy equal to the rest energy of an electron, **0.511 MeV**.\n5. A ring of detectors records photon pairs arriving at the same time. The source lies on the line joining the two detectors. Many such lines build an image.\n\n**Annihilation energy:** E = 2m_ec² = 2 × 9.11 × 10⁻³¹ × (3.0 × 10⁸)² ≈ 1.64 × 10⁻¹³ J, shared between the two photons.\n\nPET tracers have **short half-lives** (fluorine-18: under two hours) so the dose to the patient stays small, which also means they must be made close to where they are used."
      }
    ],
    facts: [
      {
        name: "Acoustic impedance",
        note: "Z = ρc; reflection coefficient I_R/I₀ = (Z₂ − Z₁)²/(Z₂ + Z₁)²."
      },
      {
        name: "Coupling gel",
        note: "Removes air between probe and skin, because air's impedance is so different that almost all ultrasound would reflect."
      },
      {
        name: "X-ray attenuation",
        note: "I = I₀e^(−μx); half-value thickness x½ = ln 2/μ."
      },
      {
        name: "PET annihilation",
        note: "Positron + electron → two gamma photons of 0.511 MeV each, travelling in opposite directions."
      }
    ],
    quiz: [
      {
        q: "Soft tissue has density 1000 kg m⁻³ and speed of sound 1500 m s⁻¹. Its acoustic impedance is:",
        options: [
          "1.5 kg m⁻² s⁻¹",
          "0.67 kg m⁻² s⁻¹",
          "2500 kg m⁻² s⁻¹",
          "1.5 × 10⁶ kg m⁻² s⁻¹"
        ],
        answer: 3,
        why: "Z = ρc = 1000 × 1500 = 1.5 × 10⁶ kg m⁻² s⁻¹."
      },
      {
        q: "Why is gel put on the skin before an ultrasound scan?",
        options: [
          "To cool the probe",
          "To remove air, whose impedance is very different from skin's",
          "To absorb harmful rays",
          "To make the ultrasound frequency higher"
        ],
        answer: 1,
        why: "An air gap would reflect nearly all the ultrasound at the skin."
      },
      {
        q: "A material has μ = 0.693 cm⁻¹ for an X-ray beam. Its half-value thickness is:",
        options: [
          "1.0 cm",
          "0.693 cm",
          "2.0 cm",
          "0.5 cm"
        ],
        answer: 0,
        why: "x½ = ln 2/μ = 0.693 ÷ 0.693 = 1.0 cm."
      },
      {
        q: "In PET, the two gamma photons from one annihilation:",
        options: [
          "travel in the same direction",
          "each have 1.02 MeV",
          "travel in opposite directions",
          "are absorbed by the tracer"
        ],
        answer: 2,
        why: "Opposite directions conserve momentum; each has 0.511 MeV."
      }
    ],
    written: {
      prompt: "An X-ray beam passes through 2.0 cm of bone (μ = 3.0 cm⁻¹) and, nearby, through 2.0 cm of soft tissue (μ = 0.30 cm⁻¹). (a) Calculate the fraction of the intensity transmitted by each. (b) Explain why bone shows clearly on an X-ray image. (c) Explain why a contrast medium is used to image the gut. (d) Give one advantage of ultrasound over X-rays for scanning a pregnant mother.",
      outline: "(a) Bone: e^(−6.0) ≈ 0.0025 (0.25%); soft tissue: e^(−0.60) ≈ 0.55 (55%). (b) Large difference in attenuation gives good contrast: bone leaves a clear shadow. (c) Soft tissues have similar μ, so little contrast; a medium with high μ (e.g. barium) fills the gut and makes it absorb strongly. (d) Ultrasound is non-ionising, so it does not damage cells of the developing baby."
    },
    cards: [
      [
        "Acoustic impedance formula?",
        "Z = ρc."
      ],
      [
        "X-ray attenuation equation?",
        "I = I₀e^(−μx)."
      ],
      [
        "Energy of each PET photon?",
        "0.511 MeV."
      ],
      [
        "What makes and detects ultrasound?",
        "A piezoelectric crystal."
      ]
    ]
  },
  {
    id: "astronomy",
    grade: 13,
    title: "Astronomy and cosmology",
    summary: "Measuring stars with luminosity, flux, Wien's law and the Stefan–Boltzmann law, and the expanding universe from redshift and Hubble's law.",
    sections: [
      {
        title: "Luminosity and standard candles",
        body: "The **luminosity L** of a star is the total power it radiates, in watts.\n\nFrom Earth we measure the **radiant flux intensity F**: the power received per square metre. The light spreads out over a sphere, so\n\n**F = L ÷ (4πd²)**\n\nThis is an inverse-square law: a star twice as far away appears **one quarter** as bright.\n\nIf we know L and measure F, we can find the distance d. An object of **known luminosity** is called a **standard candle**. Examples:\n- **Cepheid variable stars:** their period of pulsation is linked to their luminosity, so timing the pulses gives L.\n- **Type Ia supernovae:** exploding white dwarfs that all reach nearly the same peak luminosity, bright enough to see in very distant galaxies.\n\n**Example:** a star of luminosity 1.0 × 10²⁸ W at a distance of 1.0 × 10¹⁷ m gives\n\nF = 1.0 × 10²⁸ ÷ (4π × 10³⁴) ≈ **8.0 × 10⁻⁸ W m⁻²**.\n\nFrom Mauritius, far from city lights, the southern sky shows bright stars such as those of the Southern Cross well."
      },
      {
        title: "Temperature and size of stars",
        body: "Stars radiate roughly like **black bodies**. The peak wavelength of their spectrum depends on their surface temperature:\n\n**Wien's displacement law: λ_max T = 2.9 × 10⁻³ m K**\n\n- The Sun peaks near 500 nm: T = 2.9 × 10⁻³ ÷ 5.0 × 10⁻⁷ ≈ **5800 K**.\n- A star peaking at 290 nm is hotter: **10 000 K**, and looks blue-white.\n- Cooler stars look red; hotter stars look blue.\n\n**Stefan–Boltzmann law:** the luminosity depends on surface area and temperature:\n\n**L = 4πσr²T⁴**, with σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴\n\nBecause of T⁴, doubling the temperature makes a star 16 times more luminous for the same radius.\n\n**Finding a star's radius:** measure λ_max to get T (Wien), find L from its flux and distance, then rearrange: r = √(L ÷ 4πσT⁴).\n\nFor L = 1.0 × 10²⁸ W and T = 10 000 K: r = √(1.0 × 10²⁸ ÷ (4π × 5.67 × 10⁻⁸ × 10¹⁶)) ≈ **1.2 × 10⁹ m**, almost twice the Sun's radius."
      },
      {
        title: "Redshift and the expanding universe",
        body: "Light from a source moving **away** from us is stretched to longer wavelengths: a **redshift**. For speeds much less than the speed of light:\n\n**Δλ/λ ≈ Δf/f ≈ v/c**\n\n**Example:** a hydrogen line emitted at 656 nm is observed at 669 nm in a galaxy's spectrum. Δλ/λ = 13/656 ≈ 0.0198, so v ≈ 0.0198 × 3.0 × 10⁸ ≈ **5.9 × 10⁶ m s⁻¹**, moving away.\n\n**Hubble's law:** almost all distant galaxies are redshifted, and their recession speed is **proportional to their distance**:\n\n**v = H₀d**, with H₀ ≈ 2.3 × 10⁻¹⁸ s⁻¹ (about 70 km s⁻¹ per megaparsec)\n\nSo the galaxy above is about d = v/H₀ ≈ 2.6 × 10²⁴ m away.\n\n**What it means:** the universe is **expanding**. Running the expansion backwards suggests it started from an extremely hot, dense state: the **Big Bang**. An estimate of the age of the universe is **1/H₀**, roughly 14 billion years.\n\nThe redshift is not caused by galaxies flying through space away from us; space itself is stretching, carrying the galaxies apart."
      }
    ],
    facts: [
      {
        name: "Radiant flux intensity",
        note: "F = L/(4πd²)."
      },
      {
        name: "Standard candle",
        note: "An object of known luminosity, used to find distance (e.g. Cepheid variables, Type Ia supernovae)."
      },
      {
        name: "Wien's law",
        note: "λ_max T = 2.9 × 10⁻³ m K."
      },
      {
        name: "Stefan–Boltzmann law",
        note: "L = 4πσr²T⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴."
      },
      {
        name: "Redshift and Hubble's law",
        note: "Δλ/λ ≈ v/c; v = H₀d; the universe is expanding."
      }
    ],
    quiz: [
      {
        q: "Two stars have the same luminosity, but one is twice as far away. Its observed flux is:",
        options: [
          "half as much",
          "the same",
          "a quarter as much",
          "twice as much"
        ],
        answer: 2,
        why: "F ∝ 1/d², and 1/2² = ¼."
      },
      {
        q: "A hotter star has a peak wavelength that is:",
        options: [
          "shorter",
          "longer",
          "the same",
          "zero"
        ],
        answer: 0,
        why: "λ_max ∝ 1/T by Wien's law."
      },
      {
        q: "A standard candle is:",
        options: [
          "a star of known temperature",
          "the brightest star in a galaxy",
          "a star with no redshift",
          "an object of known luminosity"
        ],
        answer: 3,
        why: "Knowing L and measuring F gives the distance."
      },
      {
        q: "A galaxy's spectrum shows redshift. This means the galaxy is:",
        options: [
          "getting hotter",
          "moving away from us",
          "moving towards us",
          "getting smaller"
        ],
        answer: 1,
        why: "Longer observed wavelengths mean the source is receding."
      }
    ],
    written: {
      prompt: "A star's spectrum peaks at 290 nm and its luminosity is 1.0 × 10²⁸ W. It is 1.0 × 10¹⁷ m from Earth. (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴, Wien constant 2.9 × 10⁻³ m K.) (a) Find its surface temperature. (b) Find its radius. (c) Find the radiant flux intensity at Earth. (d) State what colour the star appears and why.",
      outline: "(a) T = 2.9 × 10⁻³ ÷ 2.9 × 10⁻⁷ = 10 000 K. (b) r = √(L/(4πσT⁴)) = √(1.0 × 10²⁸ ÷ (4π × 5.67 × 10⁻⁸ × 10¹⁶)) ≈ 1.2 × 10⁹ m. (c) F = L/(4πd²) = 1.0 × 10²⁸ ÷ (4π × 10³⁴) ≈ 8.0 × 10⁻⁸ W m⁻². (d) Blue-white: its peak is in the ultraviolet, so it emits more blue than red light."
    },
    cards: [
      [
        "Flux from a star?",
        "F = L/(4πd²)."
      ],
      [
        "Wien's law?",
        "λ_max T = 2.9 × 10⁻³ m K."
      ],
      [
        "Stefan–Boltzmann law for a star?",
        "L = 4πσr²T⁴."
      ],
      [
        "Hubble's law?",
        "v = H₀d."
      ]
    ]
  },
  {
    id: "revision-a2-physics",
    grade: 13,
    title: "A Level revision",
    summary: "Linking the year's topics, handling data and uncertainties, and answering structured and planning questions well.",
    sections: [
      {
        title: "Patterns across the course",
        body: "Many A Level topics share the same mathematics. Spotting the pattern halves the learning.\n\n**Inverse-square fields:**\n\n| | Gravitational | Electric |\n|---|---|---|\n| Force | GMm/r² (attractive) | Qq/(4πε₀r²) |\n| Field strength | GM/r² | Q/(4πε₀r²) |\n| Potential | −GM/r | Q/(4πε₀r) |\n\n**Exponential decay** (the rate depends on how much is left):\n- capacitor discharge: Q = Q₀e^(−t/RC)\n- radioactive decay: N = N₀e^(−λt)\n- X-ray attenuation: I = I₀e^(−μx)\n\n**Circular motion** links to orbits (gravity provides mv²/r) and to charged particles in magnetic fields (Bqv provides mv²/r).\n\n**Energy is conserved** everywhere: Lenz's law, the first law of thermodynamics, photoelectric equation, KE and PE in SHM.\n\nWhen revising, make one-page summaries that link topics like this rather than learning each in isolation."
      },
      {
        title: "Data, graphs and uncertainties",
        body: "**Straight-line graphs** let you test a relationship and find constants:\n\n| Relationship | Plot | Gradient |\n|---|---|---|\n| A = A₀e^(−λt) | ln A against t | −λ |\n| T² ∝ r³ (orbits) | lg T against lg r | 1.5 |\n| y = kxⁿ | lg y against lg x | n |\n\n**Uncertainties:**\n- Adding or subtracting quantities: **add absolute uncertainties**.\n- Multiplying or dividing: **add percentage uncertainties**.\n- Raising to a power: **multiply the percentage uncertainty by the power**. If r is ±2%, then r² is ±4% and r³ is ±6%.\n\n**Worked example:** a student plots ln A against t for a radioactive source. The best-fit line passes through (0 s, 6.00) and (60 s, 4.61).\n\nGradient = (4.61 − 6.00) ÷ 60 ≈ −0.0231 s⁻¹, so λ = 0.0231 s⁻¹ and t½ = 0.693 ÷ 0.0231 ≈ **30 s**. The intercept gives A₀ = e⁶ ≈ **403 Bq**.\n\nUse large triangles for gradients, and draw a worst acceptable line through the error bars to find the uncertainty in the gradient."
      },
      {
        title: "Exam technique",
        body: "**Structured questions:**\n- Learn **definitions word for word**: field strength, binding energy, capacitance, half-life, SHM. They are quick marks.\n- **Show every step:** formula, substitution, answer with **unit** and sensible significant figures (match the data, usually 2 or 3).\n- For \"explain\" questions, write a chain of cause and effect, using the key physics words.\n- Check powers of ten: μF, mT, nm and MeV cause most slips.\n\n**Planning questions** (designing an experiment):\n- Name the **independent, dependent and controlled** variables.\n- Describe how each quantity is **measured**, with the instrument.\n- Say how to **analyse** the results: what graph to plot and how the constant comes from the gradient or intercept.\n- Include a **safety** point linked to the experiment (high voltages, radioactive sources, hot liquids).\n\n**In the last weeks:**\n- Work through past-style papers under timed conditions.\n- Mark them yourself and list every lost mark by cause: definition, unit, arithmetic, misreading.\n- Re-learn the data and formulae booklet so you know which formulae are given."
      }
    ],
    facts: [
      {
        name: "Uncertainty rules",
        note: "Add/subtract: add absolute uncertainties. Multiply/divide: add percentage uncertainties. Power n: multiply percentage by n."
      },
      {
        name: "Exponential graphs",
        note: "For x = x₀e^(−kt), plot ln x against t: gradient −k, intercept ln x₀."
      },
      {
        name: "Shared exponential decays",
        note: "Capacitor discharge (RC), radioactive decay (λ) and X-ray attenuation (μ) follow the same law."
      },
      {
        name: "Answer format",
        note: "Formula, substitution, answer with unit and suitable significant figures."
      }
    ],
    quiz: [
      {
        q: "The newton in SI base units is:",
        options: [
          "kg m s⁻²",
          "kg m² s⁻²",
          "kg m s⁻¹",
          "kg s⁻²"
        ],
        answer: 0,
        why: "F = ma: kg × m s⁻²."
      },
      {
        q: "For orbits, T² ∝ r³. A graph of lg T against lg r has gradient:",
        options: [
          "3",
          "2/3",
          "1.5",
          "2"
        ],
        answer: 2,
        why: "T ∝ r^1.5, so lg T = 1.5 lg r + constant."
      },
      {
        q: "A radius is measured with a 2% uncertainty. The uncertainty in r² is:",
        options: [
          "2%",
          "1%",
          "8%",
          "4%"
        ],
        answer: 3,
        why: "For a power, multiply the percentage uncertainty by the power: 2 × 2% = 4%."
      },
      {
        q: "Which of these is a vector quantity?",
        options: [
          "Electric potential",
          "Electric field strength",
          "Capacitance",
          "Activity"
        ],
        answer: 1,
        why: "Field strength has a direction (the force on a positive charge)."
      }
    ],
    written: {
      prompt: "A student measures the activity A of a radioactive source every 10 s and plots ln(A/Bq) against t. The best-fit line passes through (0 s, 6.00) and (60 s, 4.61). (a) Explain why plotting ln A against t gives a straight line. (b) Find the decay constant and the half-life. (c) Find the initial activity. (d) State one source of error and how to reduce it.",
      outline: "(a) A = A₀e^(−λt), so ln A = ln A₀ − λt: of the form y = c + mx, a straight line with gradient −λ. (b) Gradient = (4.61 − 6.00)/60 ≈ −0.0231 s⁻¹; λ = 0.0231 s⁻¹; t½ = ln 2/λ ≈ 30 s. (c) ln A₀ = 6.00, A₀ = e⁶ ≈ 403 Bq (about 400 Bq). (d) Random nature of decay: count for longer or repeat and average; background radiation: measure it and subtract it from each reading."
    },
    cards: [
      [
        "Uncertainty when multiplying quantities?",
        "Add the percentage uncertainties."
      ],
      [
        "Gradient of ln A against t?",
        "−λ."
      ],
      [
        "Three things every calculation answer needs?",
        "Working, a unit and sensible significant figures."
      ],
      [
        "Planning question checklist?",
        "Variables, measurements, analysis (graph), safety."
      ]
    ]
  }
];
