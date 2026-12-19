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
        body: "**Vertical circle** (a bucket of water swung over your head, mass m, radius r):\n\n- **At the top:** tension and weight both point down, towards the centre: **T + mg = mv²/r**.\n- **At the bottom:** tension points up, weight down: **T − mg = mv²/r**.\n\nThe string is tightest at the bottom. At the top, the slowest possible speed is when T = 0: v² = gr. Any slower and the water falls out.\n\n**Cars on a level bend:** friction provides the centripetal force. A 1200 kg car on a bend of radius 50 m at 10 m s⁻¹ needs\n\nF = 1200 × 10² ÷ 50 = **2400 N**.\n\nIf the road is wet and friction can provide less, the car must slow down or it slides outwards along a wider path.\n\n**Banked tracks** tilt the road so that part of the normal reaction points towards the centre, so less friction is needed. Cycling velodromes and some motorway exit ramps use this idea.\n\n**Banking without friction:** on a road banked at angle θ, the normal reaction N has a vertical part N cos θ that balances the weight, and a horizontal part N sin θ that provides the centripetal force:\n- N cos θ = mg\n- N sin θ = mv²/r\n- Dividing: **tan θ = v²/(rg)**. At this \"design speed\" no sideways friction is needed at all.\n\n**Over the top of a hump:** a car going over a hump-backed bridge of radius r has mg − N = mv²/r. The car leaves the road when N falls to zero, at **v = √(gr)**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a vertical circle.** A 0.20 kg ball on a 0.80 m string moves in a vertical circle. At the bottom its speed is 6.0 m s⁻¹. Find the tension there, and the least speed it can have at the top.\n\n1. At the bottom: T − mg = mv²/r.\n2. T = (0.20 × 6.0²)/0.80 + 0.20 × 9.81 = 9.0 + 1.96 = **11.0 N**.\n3. At the top, the string just stays taut when T = 0: mg = mv²/r, so v = √(gr) = √(9.81 × 0.80) = **2.80 m s⁻¹**.\n\n**Example 2: a hump-backed bridge.** A road crosses a small bridge whose top is part of a circle of radius 20 m. Find the greatest speed at which a car stays in contact with the road at the top.\n\nmg = mv²/r when N = 0, so v = √(gr) = √(9.81 × 20) = **14.0 m s⁻¹**. Any faster and the car's wheels leave the road.\n\n**Example 3: the turning Earth.** Find the angular speed of the Earth and the centripetal acceleration of a point on the equator (radius 6.37 × 10⁶ m).\n\n1. ω = 2π/T = 2π/86 400 = **7.27 × 10⁻⁵ rad s⁻¹**.\n2. a = rω² = 6.37 × 10⁶ × (7.27 × 10⁻⁵)² = **0.0337 m s⁻²**, very small compared with g. That is why we do not notice it.\n\n**Example 4: a banked track.** A cycling track bend has radius 100 m and is designed for 20 m s⁻¹. Find the banking angle needed so that no friction is required.\n\ntan θ = v²/(rg) = 400/(100 × 9.81) = 0.408, so **θ = 22.2°**."
      },
      {
        title: "Common mistakes",
        body: "- **Adding a \"centripetal force\" to the force diagram.** Draw only real forces (weight, tension, friction, normal reaction); their **resultant** is the centripetal force.\n- **Talking about centrifugal force** pulling objects outwards. In an exam answer, explain instead that the object tends to continue in a straight line (Newton's first law) and the resultant force is needed to turn it.\n- **Using degrees** in ω = θ/t or v = rω. Angles must be in radians.\n- **Mixing up rev per minute and rad s⁻¹:** multiply revolutions per second by 2π.\n- **Getting the signs wrong in a vertical circle:** at the top, tension and weight both point to the centre (add them); at the bottom, they point opposite ways (subtract).\n- **Thinking that constant speed means no acceleration.** The velocity's direction changes, so there is always an acceleration towards the centre."
      },
      {
        title: "Exam tips",
        body: "- When asked to \"explain\" why something moves in a circle, state: the velocity changes direction, so there is an acceleration; by Newton's second law there must be a resultant force; it acts towards the centre, at right angles to the velocity.\n- The centripetal force does **no work**, because it is perpendicular to the motion, so the speed does not change.\n- Write the equation for the resultant force towards the centre first (for example T + mg = mv²/r) and then substitute.\n- Give ω in rad s⁻¹ and check it is reasonable: a car wheel turns at tens of rad s⁻¹; the Earth turns at about 10⁻⁴ rad s⁻¹."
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
      },
      {
        name: "Banking",
        note: "With no friction, a road banked at θ suits speed v when tan θ = v²/(rg)."
      },
      {
        name: "Top of a vertical circle",
        note: "The least speed to keep the string taut (or stay on the track) is v = √(gr)."
      },
      {
        name: "No work by centripetal force",
        note: "It is perpendicular to the velocity, so the kinetic energy and speed stay constant."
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
      },
      {
        q: "A car goes over a hump-backed bridge of radius 20 m. What is the greatest speed at which it stays on the road at the top?",
        options: [
          "14.0 m s⁻¹",
          "196 m s⁻¹",
          "4.43 m s⁻¹",
          "20.0 m s⁻¹"
        ],
        answer: 0,
        why: "Contact is lost when N = 0, so v = √(gr) = √(9.81 × 20) = 14.0 m s⁻¹."
      },
      {
        q: "A 0.20 kg ball on a 0.80 m string moves at 6.0 m s⁻¹ at the bottom of a vertical circle. What is the tension there?",
        options: [
          "9.0 N",
          "11.0 N",
          "7.0 N",
          "2.0 N"
        ],
        answer: 1,
        why: "T = mv²/r + mg = 9.0 + 1.96 = 11.0 N."
      },
      {
        q: "What is the angular speed of the Earth spinning on its axis?",
        options: [
          "1.16 × 10⁻⁵ rad s⁻¹",
          "4.36 × 10⁻³ rad s⁻¹",
          "7.27 × 10⁻⁵ rad s⁻¹",
          "0.262 rad s⁻¹"
        ],
        answer: 2,
        why: "ω = 2π/T = 2π/86 400 s = 7.27 × 10⁻⁵ rad s⁻¹."
      },
      {
        q: "For a frictionless banked road, which equation gives the angle θ for speed v on a bend of radius r?",
        options: [
          "sin θ = v²/(rg)",
          "tan θ = rg/v²",
          "cos θ = v²/(rg)",
          "tan θ = v²/(rg)"
        ],
        answer: 3,
        why: "N sin θ = mv²/r and N cos θ = mg; dividing gives tan θ = v²/(rg)."
      },
      {
        q: "Why does the centripetal force do no work on an object moving in a circle at constant speed?",
        options: [
          "It is always perpendicular to the velocity",
          "It is too small to do work",
          "It acts outwards from the centre",
          "It is cancelled by a centrifugal force"
        ],
        answer: 0,
        why: "Work = Fs cos θ, and with θ = 90° the work is zero."
      },
      {
        q: "A wheel of radius 0.30 m turns at 600 revolutions per minute. What is the speed of a point on its rim?",
        options: [
          "180 m s⁻¹",
          "18.8 m s⁻¹",
          "3.14 m s⁻¹",
          "62.8 m s⁻¹"
        ],
        answer: 1,
        why: "ω = 10 × 2π = 62.8 rad s⁻¹, so v = rω = 0.30 × 62.8 = 18.8 m s⁻¹."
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
      ],
      [
        "Frictionless banking angle?",
        "tan θ = v²/(rg)."
      ],
      [
        "Car leaves a hump-backed bridge when…",
        "v > √(gr), because the normal reaction would have to be negative."
      ],
      [
        "Work done by a centripetal force?",
        "Zero: it is perpendicular to the motion."
      ],
      [
        "Revolutions per second to rad s⁻¹?",
        "Multiply by 2π."
      ]
    ],
    practice: [
      {
        prompt: "A bicycle wheel of radius 0.35 m turns at 4.0 revolutions per second. Calculate (a) its angular speed, (b) the speed of the tyre valve on the rim, and (c) the centripetal acceleration of the valve.",
        outline: "(a) ω = 2π × 4.0 = 25.1 rad s⁻¹ (1). (b) v = rω = 0.35 × 25.1 = 8.80 m s⁻¹ (1). (c) a = v²/r = rω² = 221 m s⁻² (1 for formula, 1 for answer with unit)."
      },
      {
        prompt: "A 0.20 kg ball is whirled in a vertical circle on a string 0.80 m long. (a) Calculate the least speed it must have at the top for the string to stay taut. (b) At the top its speed is actually 3.0 m s⁻¹. Calculate the tension in the string there. (c) Use conservation of energy to find its speed at the bottom. (d) Calculate the tension at the bottom and explain why the string is most likely to break there.",
        outline: "(a) mg = mv²/r, v = √(gr) = 2.80 m s⁻¹ (2). (b) T + mg = mv²/r, T = 0.20 × 9/0.80 − 1.96 = 0.29 N (2). (c) ½mv² = ½m(3.0)² + mg(1.60) (1); v² = 9 + 31.4 = 40.4, v = 6.36 m s⁻¹ (1). (d) T = mv²/r + mg = 10.1 + 1.96 = 12.1 N (1); at the bottom the tension must supply the centripetal force and also balance the weight, and the speed is greatest (1)."
      }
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
        body: "Every mass attracts every other mass:\n\n**F = GMm ÷ r²**, with **G = 6.67 × 10⁻¹¹ N m² kg⁻²**.\n\nIt is an **inverse-square law**: double the distance and the force falls to a quarter.\n\n**Gravitational field strength** g = F/m = **GM ÷ r²**, measured in N/kg. At the Earth's surface g ≈ 9.81 N/kg.\n\n**Gravitational potential** φ = −GM/r: zero at infinity, negative everywhere else.\n\nA **gravitational field** is a region in which a mass feels a force. Field strength g is the **force per unit mass**, so its units N kg⁻¹ are the same as m s⁻².\n\n**Field lines** around a planet point radially **inwards**, getting further apart with distance, because g falls as 1/r². Close to the Earth's surface, over a few kilometres, the lines are almost parallel and equally spaced: the field is **almost uniform**, with g ≈ 9.81 N kg⁻¹.\n\nA uniform sphere such as a planet behaves, outside its surface, as if all its mass were a **point mass** at its centre. So r is always measured **from the centre**, never from the surface.\n\n**Weighing the Earth:** at the surface g = GM/R², so M = gR²/G. With g = 9.81 N kg⁻¹ and R = 6.4 × 10⁶ m this gives M ≈ 6.0 × 10²⁴ kg."
      },
      {
        title: "Orbits",
        body: "For a circular orbit, gravity provides the **centripetal force**:\n\n**GMm/r² = mv²/r** → **v = √(GM/r)**\n\nThe orbital period: **T² = (4π²/GM) r³** (Kepler's third law: T² ∝ r³).\n\nA **geostationary** satellite orbits above the equator with a period of **24 hours**, moving west to east, so it stays above the same point. It is about 36,000 km above the surface and is used for communications and weather pictures, like those used to track cyclones near Mauritius.\n\n**Speed and radius:** v = √(GM/r), so a satellite in a **larger orbit moves more slowly** and takes much longer to go round. A satellite about 400 km above the surface (r ≈ 6.8 × 10⁶ m) moves at about 7.7 km s⁻¹ and orbits in about 93 minutes; a geostationary satellite moves at about 3.1 km s⁻¹.\n\n**Why geostationary satellites must be above the equator:** the centre of the orbit must be the centre of the Earth (gravity points there), and the satellite must turn in the same plane as the ground beneath it. Only an equatorial orbit does both.\n\n**Weightlessness:** astronauts in orbit are not outside the Earth's field (g is still about 8.7 N kg⁻¹ at 400 km). They feel weightless because they and their spacecraft are **in free fall together**, so there is no contact force between them."
      },
      {
        title: "Gravitational potential and energy",
        body: "**Gravitational potential φ** at a point is the **work done per unit mass in bringing a small mass from infinity to that point**:\n\n**φ = −GM/r** (units J kg⁻¹)\n\nIt is **negative** because gravity is attractive: the field does work on a mass as it falls in from infinity, so you would have to do work to take it back out to infinity, where φ = 0.\n\n**Gravitational potential energy** of a mass m at distance r from the centre of M:\n\n**Eₚ = mφ = −GMm/r**\n\n**Changes in energy:** moving a mass m from r₁ to r₂ needs **ΔEₚ = GMm(1/r₁ − 1/r₂)**. Near the surface, where g is almost constant, this reduces to the familiar **mgΔh**.\n\n**Field and potential:** the field strength is the **negative of the potential gradient**, g = −dφ/dr. On a graph of φ against r, the gradient at any point gives the size of g there.\n\n**Energy of an orbit:** in a circular orbit, kinetic energy = ½mv² = **GMm/2r**, so the total energy is −GMm/r + GMm/2r = **−GMm/2r**. Moving to a higher orbit makes the total energy less negative (it increases), even though the satellite then moves more slowly."
      },
      {
        title: "Worked examples",
        body: "Use G = 6.67 × 10⁻¹¹ N m² kg⁻², Earth's mass M = 6.0 × 10²⁴ kg and radius R = 6.4 × 10⁶ m. Then GM = 4.0 × 10¹⁴ N m² kg⁻¹.\n\n**Example 1: field strength.** Find g at the surface and at a height of 400 km.\n- Surface: g = GM/R² = 4.0 × 10¹⁴ ÷ (6.4 × 10⁶)² = **9.77 N kg⁻¹**.\n- At 400 km: r = 6.8 × 10⁶ m, g = 4.0 × 10¹⁴ ÷ (6.8 × 10⁶)² = **8.65 N kg⁻¹**: only about 11% less.\n\n**Example 2: potential.** The potential at the surface is φ = −GM/R = −4.0 × 10¹⁴ ÷ 6.4 × 10⁶ = **−6.25 × 10⁷ J kg⁻¹**.\n\n**Example 3: lifting a satellite.** Find the energy needed to raise a 1000 kg satellite from the surface to a geostationary radius of 4.2 × 10⁷ m.\n\nΔEₚ = GMm(1/R − 1/r) = 4.0 × 10¹⁴ × 1000 × (1/6.4 × 10⁶ − 1/4.2 × 10⁷)\n= 4.0 × 10¹⁷ × (1.563 × 10⁻⁷ − 2.38 × 10⁻⁸) = **5.3 × 10¹⁰ J**.\n\n**Example 4: an orbit.** For the same satellite in geostationary orbit:\n- v = √(GM/r) = √(4.0 × 10¹⁴ ÷ 4.2 × 10⁷) = **3.09 × 10³ m s⁻¹**.\n- Kinetic energy = ½mv² = **4.8 × 10⁹ J**; potential energy = −GMm/r = **−9.5 × 10⁹ J**; total = **−4.8 × 10⁹ J**, which equals −GMm/2r."
      },
      {
        title: "Common mistakes",
        body: "- **Measuring r from the surface** instead of from the centre. Add the planet's radius to any height.\n- **Squaring r in the potential.** Field strength and force go as 1/r²; potential and potential energy go as 1/r.\n- **Dropping the minus sign** of potential. φ and Eₚ are always negative (with zero at infinity); a higher point has a less negative value.\n- **Using mgh far from the surface.** It only works where g is constant; for large distances use GMm(1/r₁ − 1/r₂).\n- **Saying there is no gravity in orbit.** g is still large; astronauts float because they are in free fall.\n- **Thinking a faster satellite is further out.** v = √(GM/r): the further out, the slower."
      },
      {
        title: "Exam tips",
        body: "- Learn the definitions word for word: **field strength** is force per unit mass; **potential** is work done per unit mass bringing a small test mass from infinity.\n- When deriving orbit formulas, start with \"gravitational force provides the centripetal force\" and write GMm/r² = mv²/r or mrω².\n- Show unit conversions clearly (km to m, hours to seconds) and write powers of ten carefully.\n- For a \"show that\" question, give your answer to one more significant figure than the value quoted."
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
      },
      {
        name: "Gravitational potential",
        note: "φ = −GM/r: the work done per unit mass bringing a small mass from infinity; zero at infinity, negative elsewhere."
      },
      {
        name: "Gravitational potential energy",
        note: "Eₚ = −GMm/r; the energy needed to move from r₁ to r₂ is GMm(1/r₁ − 1/r₂)."
      },
      {
        name: "Field and potential gradient",
        note: "g = −dφ/dr: the field strength is minus the gradient of the potential–distance graph."
      },
      {
        name: "Energy of a circular orbit",
        note: "Kinetic energy GMm/2r, potential energy −GMm/r, total −GMm/2r."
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
      },
      {
        q: "g at the Earth's surface is 9.81 N kg⁻¹. What is g at a height equal to one Earth radius above the surface?",
        options: [
          "4.91 N kg⁻¹",
          "9.81 N kg⁻¹",
          "2.45 N kg⁻¹",
          "1.09 N kg⁻¹"
        ],
        answer: 2,
        why: "The distance from the centre doubles, so g falls to a quarter: 9.81 ÷ 4 = 2.45 N kg⁻¹."
      },
      {
        q: "What is the unit of gravitational potential?",
        options: [
          "N kg⁻¹",
          "J",
          "N m² kg⁻²",
          "J kg⁻¹"
        ],
        answer: 3,
        why: "Potential is work done per unit mass, so J kg⁻¹."
      },
      {
        q: "A satellite moves to a circular orbit of larger radius. Its orbital speed:",
        options: [
          "decreases",
          "increases",
          "stays the same",
          "doubles"
        ],
        answer: 0,
        why: "v = √(GM/r), so a larger r gives a smaller speed."
      },
      {
        q: "About how long does a satellite 400 km above the Earth take to complete one orbit?",
        options: [
          "24 hours",
          "About 93 minutes",
          "About 10 minutes",
          "About 27 days"
        ],
        answer: 1,
        why: "With r = 6.8 × 10⁶ m, v ≈ 7.7 km s⁻¹ and T = 2πr/v ≈ 5600 s ≈ 93 minutes."
      },
      {
        q: "The potential is −62.5 MJ kg⁻¹ at the surface of a planet and −15.0 MJ kg⁻¹ at a point high above it. How much energy is needed to lift a 2.0 kg mass between them?",
        options: [
          "155 MJ",
          "47.5 MJ",
          "95 MJ",
          "77.5 MJ"
        ],
        answer: 2,
        why: "ΔEₚ = mΔφ = 2.0 × (−15.0 − (−62.5)) = 2.0 × 47.5 = 95 MJ."
      },
      {
        q: "Why is gravitational potential negative everywhere near a planet?",
        options: [
          "Gravity pushes masses away from the planet",
          "Mass is a negative quantity in physics",
          "The planet's field points outwards",
          "Zero is at infinity and gravity is attractive, so work must be done to move a mass away to infinity"
        ],
        answer: 3,
        why: "Potential is zero at infinity; a mass nearer the planet has less energy, so its potential is negative."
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
      ],
      [
        "Gravitational potential energy formula?",
        "Eₚ = −GMm/r."
      ],
      [
        "Link between g and φ?",
        "g = −dφ/dr (minus the potential gradient)."
      ],
      [
        "Total energy of a circular orbit?",
        "−GMm/2r."
      ],
      [
        "Why do astronauts in orbit feel weightless?",
        "They and the spacecraft are in free fall together."
      ],
      [
        "Gravitational potential definition?",
        "Work done per unit mass to bring a small mass from infinity to the point."
      ]
    ],
    practice: [
      {
        prompt: "The Earth has mass 6.0 × 10²⁴ kg and radius 6.4 × 10⁶ m (G = 6.67 × 10⁻¹¹ N m² kg⁻²). (a) Calculate the gravitational field strength at a height of 400 km. (b) An astronaut in a space station at this height says she is weightless. Explain why, using your answer to (a).",
        outline: "(a) r = 6.8 × 10⁶ m (1); g = GM/r² = 4.0 × 10¹⁴ ÷ 4.62 × 10¹³ (1) = 8.7 N kg⁻¹ (1). (b) Gravity is still about 90% of its surface value, so she does have weight (1); she and the station fall freely together towards the Earth, so there is no normal contact force on her (1)."
      },
      {
        prompt: "A 1000 kg satellite is moved from the Earth's surface into a geostationary orbit of radius 4.2 × 10⁷ m (Earth: M = 6.0 × 10²⁴ kg, R = 6.4 × 10⁶ m, G = 6.67 × 10⁻¹¹ N m² kg⁻²). (a) Calculate the increase in its gravitational potential energy. (b) Calculate its orbital speed and kinetic energy in orbit. (c) Show that its total energy in orbit is −GMm/2r and evaluate it. (d) Explain why mgh cannot be used in (a).",
        outline: "(a) ΔEₚ = GMm(1/R − 1/r) (1) = 4.0 × 10¹⁷ × 1.32 × 10⁻⁷ = 5.3 × 10¹⁰ J (1). (b) v = √(GM/r) = 3.1 × 10³ m s⁻¹ (1); KE = ½mv² = 4.8 × 10⁹ J (1). (c) GMm/r² = mv²/r gives ½mv² = GMm/2r (1); total = GMm/2r − GMm/r = −GMm/2r = −4.8 × 10⁹ J (1). (d) g is not constant over such a large distance (it falls from 9.8 to about 0.23 N kg⁻¹) (1)."
      }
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
      },
      {
        title: "Molecular speeds and measuring thermal properties",
        body: "**Root-mean-square speed:** from ½m⟨c²⟩ = (3/2)kT,\n\n**c_rms = √⟨c²⟩ = √(3kT/m)**\n\n- It is proportional to **√T**, so doubling the r.m.s. speed needs **four times** the kelvin temperature.\n- At the same temperature, **lighter molecules move faster**: helium atoms at 300 K have c_rms ≈ 1.37 × 10³ m s⁻¹, much faster than nitrogen molecules.\n- Molecules have a **spread of speeds**; c_rms is a kind of average.\n\n**Where pV = ⅓Nm⟨c²⟩ comes from (outline):** one molecule of mass m bouncing between the ends of a cube of side L changes momentum by 2mc at each collision and hits the same wall every 2L/c seconds. Force = rate of change of momentum = mc²/L. Adding up all N molecules, and sharing the motion equally between three directions, gives pressure p = Nm⟨c²⟩/3L³ = Nm⟨c²⟩/3V.\n\n**Measuring specific heat capacity (electrical method):** a heater of power P runs for time t inside a metal block or water of mass m; measure the temperature rise Δθ. Then **c = Pt/(mΔθ)**. Heat losses to the surroundings make the calculated value **too high**; insulate the block and start a little below room temperature to reduce them.\n\n**Measuring latent heat of vaporisation:** keep water boiling with a heater of known power and find the mass boiled away in a measured time: **L = Pt/m**. Using two different powers and subtracting cancels out the heat losses."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a tyre on a hot day.** A car tyre holds air at 2.0 × 10⁵ Pa and 27 °C. After a drive along the coast road its temperature is 47 °C. Assuming the volume is constant, find the new pressure.\n\n1. Convert to kelvin: 300 K and 320 K.\n2. p/T is constant: p₂ = 2.0 × 10⁵ × 320/300 = **2.13 × 10⁵ Pa**.\n\n**Example 2: counting molecules.** How many molecules are in 1.0 m³ of air at 1.0 × 10⁵ Pa and 300 K?\n\nN = pV/kT = (1.0 × 10⁵ × 1.0) ÷ (1.38 × 10⁻²³ × 300) = **2.4 × 10²⁵**.\n\n**Example 3: r.m.s. speed.** Find the r.m.s. speed of helium atoms at 300 K (molar mass 4.0 g mol⁻¹).\n\n1. Mass of one atom: m = 4.0 × 10⁻³ ÷ 6.02 × 10²³ = 6.64 × 10⁻²⁷ kg.\n2. c_rms = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 300 ÷ 6.64 × 10⁻²⁷) = **1.37 × 10³ m s⁻¹**.\n\n**Example 4: heating ice to water.** Find the energy needed to turn 0.20 kg of ice at −10 °C into water at 20 °C. (c_ice = 2100, c_water = 4200 J kg⁻¹ K⁻¹; L_f = 3.34 × 10⁵ J kg⁻¹.)\n\n1. Warm the ice: 0.20 × 2100 × 10 = 4200 J.\n2. Melt it: 0.20 × 3.34 × 10⁵ = 66 800 J.\n3. Warm the water: 0.20 × 4200 × 20 = 16 800 J.\n4. Total: **87 800 J** (8.78 × 10⁴ J). Melting needs by far the largest share.\n\n**Example 5: first law with expansion.** A gas expands at a constant pressure of 2.0 × 10⁵ Pa by 0.010 m³ while 5000 J is supplied by heating. W = −pΔV = −2000 J, so ΔU = 5000 − 2000 = **+3000 J**."
      },
      {
        title: "Common mistakes",
        body: "- **Using °C in gas equations.** Always convert to kelvin; p ∝ T only for kelvin temperatures.\n- **Confusing n and N.** pV = nRT uses moles; pV = NkT uses the number of molecules.\n- **Sign errors in the first law.** W is work done **on** the gas: positive for compression, negative (−pΔV) for expansion.\n- **Thinking temperature measures internal energy.** During melting or boiling the temperature stays constant while the internal energy rises (the potential energy increases).\n- **Using grams instead of kilograms** for the mass of a molecule or in Q = mcΔθ.\n- **Mixing up mean square and r.m.s.:** ⟨c²⟩ is the mean of the squares; c_rms is its square root."
      },
      {
        title: "Exam tips",
        body: "- Learn the kinetic-theory assumptions and be ready to explain pressure in steps: molecules hit the wall, momentum changes, force = rate of change of momentum, pressure = force/area.\n- For \"explain why the pressure rises when heated at constant volume\", say the molecules move faster, so they hit the walls **more often** and **with a larger change of momentum** each time.\n- In data questions, state which quantity you keep constant and write the equation (for example p₁/T₁ = p₂/T₂) before substituting.\n- Remember the gas constant links: k = R/N_A and nR = Nk."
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
      },
      {
        name: "Root-mean-square speed",
        note: "c_rms = √(3kT/m); doubling c_rms needs four times the kelvin temperature."
      },
      {
        name: "Work done on a gas",
        note: "W = −pΔV when a gas expands at constant pressure p; positive when it is compressed."
      },
      {
        name: "Electrical method for c",
        note: "c = Pt/(mΔθ); heat losses make the measured value too high."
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
      },
      {
        q: "To double the r.m.s. speed of the molecules of a gas, its kelvin temperature must be:",
        options: [
          "multiplied by 4",
          "multiplied by 2",
          "multiplied by √2",
          "multiplied by 8"
        ],
        answer: 0,
        why: "c_rms ∝ √T, so doubling c_rms needs T to be 2² = 4 times larger."
      },
      {
        q: "A tyre at 2.0 × 10⁵ Pa and 27 °C warms to 47 °C at constant volume. What is the new pressure?",
        options: [
          "3.48 × 10⁵ Pa",
          "2.13 × 10⁵ Pa",
          "2.00 × 10⁵ Pa",
          "1.88 × 10⁵ Pa"
        ],
        answer: 1,
        why: "p ∝ T in kelvin: 2.0 × 10⁵ × 320/300 = 2.13 × 10⁵ Pa."
      },
      {
        q: "About how many molecules are in 1.0 m³ of gas at 1.0 × 10⁵ Pa and 300 K?",
        options: [
          "40",
          "6.0 × 10²³",
          "2.4 × 10²⁵",
          "2.4 × 10²²"
        ],
        answer: 2,
        why: "N = pV/kT = 1.0 × 10⁵ ÷ (1.38 × 10⁻²³ × 300) = 2.4 × 10²⁵."
      },
      {
        q: "While ice melts at 0 °C, what happens to its internal energy?",
        options: [
          "It stays the same, because the temperature is constant",
          "It decreases, because the ice loses its structure",
          "It increases, because the molecules' mean kinetic energy increases",
          "It increases, because the molecular potential energy increases"
        ],
        answer: 3,
        why: "Energy supplied breaks bonds, raising potential energy; the kinetic energy, and so the temperature, stays the same."
      },
      {
        q: "A gas expands at a constant pressure of 2.0 × 10⁵ Pa, increasing its volume by 0.010 m³. What is the work done on the gas?",
        options: [
          "−2000 J",
          "+2000 J",
          "−20 J",
          "0 J"
        ],
        answer: 0,
        why: "W = −pΔV = −2.0 × 10⁵ × 0.010 = −2000 J; the gas does work on its surroundings."
      },
      {
        q: "In the electrical method for finding specific heat capacity, heat lost to the surroundings makes the calculated value:",
        options: [
          "too low",
          "too high",
          "unchanged",
          "zero"
        ],
        answer: 1,
        why: "The temperature rise is smaller than it should be, and c = Pt/(mΔθ) gets larger."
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
      ],
      [
        "Root-mean-square speed formula?",
        "c_rms = √(3kT/m)."
      ],
      [
        "Work done on a gas that expands at constant pressure?",
        "W = −pΔV."
      ],
      [
        "Why does pressure rise when a gas is heated at constant volume?",
        "Faster molecules hit the walls more often and with a larger change of momentum."
      ],
      [
        "Link between k and R?",
        "k = R/N_A."
      ]
    ],
    practice: [
      {
        prompt: "A car tyre of volume 0.025 m³ holds air at 2.0 × 10⁵ Pa and 27 °C. (a) Calculate the amount of air in moles. (b) After a long drive the air is at 47 °C. Assuming the volume stays constant, calculate the new pressure.",
        outline: "(a) T = 300 K (1); n = pV/RT = 2.0 × 10⁵ × 0.025 ÷ (8.31 × 300) (1) = 2.0 mol (1). (b) p₂ = p₁T₂/T₁ = 2.0 × 10⁵ × 320/300 (1) = 2.13 × 10⁵ Pa (1)."
      },
      {
        prompt: "A 500 W heater is used to turn 0.20 kg of ice at −10 °C into water at 20 °C. (c_ice = 2100 J kg⁻¹ K⁻¹, c_water = 4200 J kg⁻¹ K⁻¹, L_f = 3.34 × 10⁵ J kg⁻¹.) (a) Calculate the total energy needed. (b) Calculate the shortest time this could take. (c) Explain, in terms of molecules, why the temperature stays at 0 °C while the ice melts. (d) Explain why the actual time is longer than your answer to (b).",
        outline: "(a) 4200 J + 66 800 J + 16 800 J (1 each, 3) = 87 800 J (1). (b) t = E/P = 87 800/500 = 176 s (1). (c) Energy goes into breaking bonds/increasing molecular potential energy (1), not into kinetic energy, so the temperature does not rise (1). (d) Energy is lost to the surroundings and used to heat the container (1)."
      }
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
      },
      {
        title: "Starting points, energy graphs and real oscillators",
        body: "**Choosing the equation:** the form of x depends on where timing starts.\n- Starting at the **equilibrium position**, moving in the positive direction: **x = x₀ sin ωt**.\n- Starting at **maximum displacement** (released from rest at the edge): **x = x₀ cos ωt**, so **v = −x₀ω sin ωt**.\n\n**Energy against displacement:**\n- Potential energy Eₚ = ½mω²x²: a **parabola**, zero at the centre.\n- Kinetic energy Eₖ = ½mω²(x₀² − x²): an upside-down parabola, greatest at the centre.\n- Their sum is a **horizontal line**, E = ½mω²x₀².\n- At x = x₀/2, Eₚ is a quarter of the total and Eₖ is three quarters.\n\n**Against time**, Eₖ and Eₚ each go through **two cycles for every one cycle** of the oscillation, because the speed is greatest twice per cycle.\n\n**Two common oscillators** (useful in experiments):\n- A mass m on a spring of stiffness k: from F = −kx, a = −(k/m)x, so **ω² = k/m** and **T = 2π√(m/k)**.\n- A simple pendulum of length L (small swings): **T = 2π√(L/g)**. A 1.00 m pendulum has a period of about 2.0 s.\n\n**Phase:** velocity leads displacement by π/2 (a quarter cycle); acceleration and displacement are in **antiphase** (π apart)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: speed and acceleration at a point.** A 0.25 kg mass oscillates with amplitude 0.080 m and period 1.6 s. Find its speed and acceleration when x = 0.040 m.\n\n1. ω = 2π/T = 2π/1.6 = 3.93 rad s⁻¹.\n2. v = ω√(x₀² − x²) = 3.93 × √(0.0064 − 0.0016) = 3.93 × 0.0693 = **0.27 m s⁻¹**.\n3. a = −ω²x = −15.4 × 0.040 = **−0.62 m s⁻²** (towards the centre).\n\n**Example 2: energy.** For the same oscillator:\n- Total energy E = ½mω²x₀² = ½ × 0.25 × 15.4 × 0.0064 = **0.0123 J**.\n- At x = 0.040 m, Eₖ = ½mω²(x₀² − x²) = **0.0093 J**, which is ¾ of the total, as expected at half the amplitude.\n\n**Example 3: a time.** The mass is released from x = 0.080 m at t = 0. When does it first reach x = 0.040 m?\n\n1. x = x₀ cos ωt, so cos ωt = 0.5 and ωt = π/3.\n2. t = (π/3) ÷ 3.93 = **0.27 s**, which is T/6.\n\n**Example 4: a spring.** A 0.40 kg mass hangs on a spring of stiffness 64 N m⁻¹. Its angular frequency is ω = √(k/m) = √160 = 12.6 rad s⁻¹, so its period is T = 2π/ω = **0.50 s**, whatever the amplitude."
      },
      {
        title: "Common mistakes",
        body: "- **Calculator in degrees** when working out sin ωt or cos ωt. ωt is in radians.\n- **Mixing up f and ω.** ω = 2πf; a frequency of 2.0 Hz is an angular frequency of 12.6 rad s⁻¹.\n- **Using x₀ sin ωt when timing starts at an extreme.** Then x = x₀ cos ωt.\n- **Forgetting the minus sign** in a = −ω²x; it shows the acceleration is always towards equilibrium.\n- **Thinking damping changes the frequency a lot.** Light damping reduces the amplitude but barely changes the period.\n- **Confusing natural and driving frequency.** A forced oscillator vibrates at the driving frequency; resonance is when the two are equal."
      },
      {
        title: "Exam tips",
        body: "- To show a motion is SHM, write the acceleration in the form a = −(constant) × x and identify ω² as the constant.\n- Sketch graphs with the correct phase: displacement and acceleration are mirror images; velocity is a quarter cycle ahead of displacement.\n- Resonance sketches: amplitude against driving frequency, with the peak at the natural frequency; with more damping, draw a lower, broader peak, shifted slightly to a lower frequency.\n- State the conditions for SHM in words as well as with the equation: acceleration proportional to displacement and directed towards a fixed point."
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
      },
      {
        name: "Timing from an extreme",
        note: "Released from rest at x₀: x = x₀ cos ωt and v = −x₀ω sin ωt."
      },
      {
        name: "Energy against displacement",
        note: "Eₚ = ½mω²x² and Eₖ = ½mω²(x₀² − x²); their sum is constant."
      },
      {
        name: "Spring and pendulum",
        note: "Mass on a spring: T = 2π√(m/k). Simple pendulum (small swings): T = 2π√(L/g)."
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
      },
      {
        q: "An oscillator is released from rest at its maximum displacement x₀ when t = 0. Which equation describes its displacement?",
        options: [
          "x = x₀ sin ωt",
          "x = −x₀ sin ωt",
          "x = x₀ cos ωt",
          "x = x₀ tan ωt"
        ],
        answer: 2,
        why: "At t = 0, cos 0 = 1, so x = x₀ as required."
      },
      {
        q: "An object in SHM is at half its amplitude. What fraction of its total energy is kinetic?",
        options: [
          "½",
          "¼",
          "1/√2",
          "¾"
        ],
        answer: 3,
        why: "Eₚ = ½mω²(x₀/2)² is ¼ of the total, so Eₖ is ¾."
      },
      {
        q: "How long does an oscillator released from x₀ take to first reach x₀/2?",
        options: [
          "T/6",
          "T/4",
          "T/8",
          "T/12"
        ],
        answer: 0,
        why: "cos ωt = ½ gives ωt = π/3, which is one sixth of 2π."
      },
      {
        q: "What is the phase difference between the displacement and the acceleration in SHM?",
        options: [
          "π/2 rad",
          "π rad",
          "0",
          "2π rad"
        ],
        answer: 1,
        why: "a = −ω²x, so the acceleration is always opposite to the displacement: they are in antiphase."
      },
      {
        q: "A 0.40 kg mass on a spring of stiffness 64 N m⁻¹ oscillates. What is its period?",
        options: [
          "0.079 s",
          "2.0 s",
          "0.50 s",
          "12.6 s"
        ],
        answer: 2,
        why: "ω = √(k/m) = √160 = 12.6 rad s⁻¹, so T = 2π/ω = 0.50 s."
      },
      {
        q: "An oscillator has amplitude 0.080 m and period 1.6 s. What is its speed when x = 0.040 m?",
        options: [
          "0.31 m s⁻¹",
          "0.16 m s⁻¹",
          "0.62 m s⁻¹",
          "0.27 m s⁻¹"
        ],
        answer: 3,
        why: "v = ω√(x₀² − x²) = 3.93 × 0.0693 = 0.27 m s⁻¹; 0.31 m s⁻¹ is the maximum speed."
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
      ],
      [
        "Released from rest at x₀: equation?",
        "x = x₀ cos ωt."
      ],
      [
        "Period of a mass on a spring?",
        "T = 2π√(m/k)."
      ],
      [
        "Shape of Eₚ against x in SHM?",
        "A parabola, zero at the centre, greatest at ±x₀."
      ],
      [
        "Phase of velocity relative to displacement?",
        "Velocity leads by π/2 (a quarter cycle)."
      ]
    ],
    practice: [
      {
        prompt: "A 0.25 kg mass oscillates with SHM of amplitude 0.080 m and period 1.6 s. Calculate (a) the angular frequency, (b) the maximum speed, (c) the maximum acceleration and (d) the total energy.",
        outline: "(a) ω = 2π/1.6 = 3.93 rad s⁻¹ (1). (b) v₀ = ωx₀ = 0.31 m s⁻¹ (1). (c) a₀ = ω²x₀ = 1.23 m s⁻² (1). (d) E = ½mω²x₀² = 0.0123 J (1 formula, 1 answer)."
      },
      {
        prompt: "The mass in the previous question is released from rest at x = +0.080 m at time t = 0. (a) Write an equation for its displacement x in terms of t. (b) Find the time at which it first reaches x = 0.040 m. (c) Find its speed and acceleration at that moment. (d) Sketch, on one set of axes, graphs of kinetic energy, potential energy and total energy against displacement from −0.080 m to +0.080 m, marking the values at x = 0 and x = 0.040 m.",
        outline: "(a) x = 0.080 cos(3.93t) (1). (b) cos ωt = 0.5, ωt = π/3 (1), t = 0.27 s (1). (c) v = ω√(x₀² − x²) = 0.27 m s⁻¹ (1); a = −ω²x = −0.62 m s⁻² (1). (d) Eₚ parabola from 0 at the centre (1), Eₖ inverted parabola with maximum 0.0123 J at the centre (1), total a horizontal line at 0.0123 J (1); at x = 0.040 m, Eₚ ≈ 0.0031 J and Eₖ ≈ 0.0093 J (1)."
      }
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
      },
      {
        title: "Potential energy, charging and comparing fields",
        body: "**Electric potential energy** of two point charges Q and q a distance r apart:\n\n**Eₚ = Qq ÷ (4πε₀r)**\n\nIt is positive for like charges (work had to be done to push them together) and negative for unlike charges. A charge q moved through a potential difference ΔV gains or loses energy **qΔV**; for an electron accelerated through V volts, the kinetic energy gained is **eV**.\n\n**Combining fields:** fields are vectors, so add them with directions. Between two like charges there is a **neutral point** where their fields cancel; between unlike charges the fields add. Potentials are scalars and simply add (with their signs).\n\n**Charging a capacitor** through a resistor from a supply of e.m.f. V₀:\n- **V = V₀(1 − e^(−t/RC))** and **Q = Q₀(1 − e^(−t/RC))**\n- the current still decays: **I = I₀e^(−t/RC)**, with I₀ = V₀/R\n- after one time constant the capacitor is charged to **63%** of the supply p.d.; after about 5RC it is effectively full.\n\n**Gravitational and electric fields compared:**\n\n| | Gravitational | Electric |\n|---|---|---|\n| Acts on | mass | charge |\n| Force | always attractive | attractive or repulsive |\n| Point source | g = GM/r² | E = Q/(4πε₀r²) |\n| Potential | φ = −GM/r (always negative) | V = Q/(4πε₀r) (sign of Q) |\n| Uniform field | near a planet's surface | between parallel plates |\n\nBoth follow **inverse-square laws** for point sources, and in both the field strength is minus the potential gradient."
      },
      {
        title: "Worked examples",
        body: "Use 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².\n\n**Example 1: potential of a point charge.** Find the potential 0.10 m from a +2.0 nC charge.\nV = 8.99 × 10⁹ × 2.0 × 10⁻⁹ ÷ 0.10 = **180 V**.\n\n**Example 2: a neutral point.** Charges of +4.0 nC and +1.0 nC are 0.30 m apart. Find where the field between them is zero.\n\n1. Let the point be x from the 4.0 nC charge. The fields cancel when 4.0/x² = 1.0/(0.30 − x)².\n2. Square-root both sides: 2/x = 1/(0.30 − x), so 0.60 − 2x = x.\n3. **x = 0.20 m** from the 4.0 nC charge (0.10 m from the smaller charge).\n\n**Example 3: accelerating an electron.** An electron is accelerated from rest through 500 V. Find its speed.\n\n1. Kinetic energy = eV = 1.6 × 10⁻¹⁹ × 500 = 8.0 × 10⁻¹⁷ J.\n2. v = √(2Eₖ/m) = √(2 × 8.0 × 10⁻¹⁷ ÷ 9.11 × 10⁻³¹) = **1.3 × 10⁷ m s⁻¹**.\n\n**Example 4: charging.** A 100 μF capacitor is charged through a 20 kΩ resistor from a 12 V supply.\n\n1. τ = RC = 20 000 × 100 × 10⁻⁶ = **2.0 s**.\n2. Initial current I₀ = 12/20 000 = **0.60 mA**.\n3. After 2.0 s: V = 12(1 − e⁻¹) = **7.6 V**.\n4. Time to reach 9.0 V: 1 − e^(−t/2.0) = 0.75, so e^(−t/2.0) = 0.25 and t = 2.0 ln 4 = **2.8 s**."
      },
      {
        title: "Common mistakes",
        body: "- **Using 1/r² for potential** or 1/r for field strength. Field and force: 1/r². Potential and potential energy: 1/r.\n- **Ignoring signs:** a negative charge has a negative potential around it; the force on an electron is opposite to the field direction.\n- **Adding field strengths as plain numbers** when they point in different directions. Fields are vectors; potentials are scalars.\n- **Mixing up charging and discharging equations.** During charging, V and Q rise as (1 − e^(−t/RC)), but the current still falls as e^(−t/RC).\n- **Prefix slips:** μF = 10⁻⁶ F, nF = 10⁻⁹ F, pF = 10⁻¹² F, kΩ = 10³ Ω.\n- **Series and parallel capacitors the wrong way round:** capacitors in parallel simply add."
      },
      {
        title: "Exam tips",
        body: "- Learn the definitions exactly: **field strength** is force per unit positive charge; **potential** is work done per unit positive charge bringing it from infinity; **capacitance** is charge per unit p.d.\n- For a particle crossing parallel plates, treat horizontal and vertical motion separately, just like a projectile.\n- In graph questions, the area under an I–t graph is the charge, and the area under a V–Q graph is the energy stored.\n- Show ln steps clearly when finding a time from an exponential: write e^(−t/RC) = …, then take natural logs."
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
      },
      {
        name: "Electric potential energy",
        note: "Eₚ = Qq/(4πε₀r); an electron accelerated through V volts gains eV of kinetic energy."
      },
      {
        name: "Charging a capacitor",
        note: "V = V₀(1 − e^(−t/RC)); after one time constant it reaches 63% of V₀; the current falls as I₀e^(−t/RC)."
      },
      {
        name: "Comparing fields",
        note: "Gravity is always attractive; electric forces attract or repel. Both have inverse-square point-source fields."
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
      },
      {
        q: "What is the electric potential 0.10 m from a +2.0 nC point charge?",
        options: [
          "180 V",
          "1800 V",
          "18 V",
          "360 V"
        ],
        answer: 0,
        why: "V = Q/(4πε₀r) = 8.99 × 10⁹ × 2.0 × 10⁻⁹ ÷ 0.10 = 180 V."
      },
      {
        q: "Charges of +4.0 nC and +1.0 nC are 0.30 m apart. How far from the 4.0 nC charge is the field zero?",
        options: [
          "0.10 m",
          "0.20 m",
          "0.15 m",
          "0.24 m"
        ],
        answer: 1,
        why: "4/x² = 1/(0.30 − x)² gives 2(0.30 − x) = x, so x = 0.20 m."
      },
      {
        q: "An electron is accelerated from rest through 500 V. What kinetic energy does it gain?",
        options: [
          "500 J",
          "3.2 × 10⁻²² J",
          "8.0 × 10⁻¹⁷ J",
          "8.0 × 10⁻¹⁴ J"
        ],
        answer: 2,
        why: "Eₖ = eV = 1.6 × 10⁻¹⁹ × 500 = 8.0 × 10⁻¹⁷ J."
      },
      {
        q: "A capacitor charges through a resistor from a supply. After one time constant, its p.d. is about:",
        options: [
          "37% of the supply p.d.",
          "50% of the supply p.d.",
          "100% of the supply p.d.",
          "63% of the supply p.d."
        ],
        answer: 3,
        why: "V = V₀(1 − e⁻¹) = 0.63V₀."
      },
      {
        q: "Which is a difference between gravitational and electric fields?",
        options: [
          "Electric forces can attract or repel; gravitational forces only attract",
          "Gravitational forces can attract or repel; electric forces only attract",
          "Only gravitational fields follow an inverse-square law",
          "Gravity is stronger than the electric force between two protons"
        ],
        answer: 0,
        why: "There is only one sign of mass but two signs of charge."
      },
      {
        q: "Two +2.0 μC charges are 0.050 m apart. What is their electric potential energy?",
        options: [
          "14.4 J",
          "0.72 J",
          "0.036 J",
          "7.2 J"
        ],
        answer: 1,
        why: "Eₚ = Qq/(4πε₀r) = 8.99 × 10⁹ × 4.0 × 10⁻¹² ÷ 0.050 = 0.72 J."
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
      ],
      [
        "Potential energy of two point charges?",
        "Qq/(4πε₀r)."
      ],
      [
        "Charging equation for V?",
        "V = V₀(1 − e^(−t/RC))."
      ],
      [
        "Energy gained by an electron through p.d. V?",
        "eV."
      ],
      [
        "Fields add as…, potentials add as…",
        "Vectors; scalars."
      ]
    ],
    practice: [
      {
        prompt: "In a hydrogen atom the electron is on average 5.3 × 10⁻¹¹ m from the proton. (a) Calculate the electric force between them. (b) The gravitational force between them is about 3.6 × 10⁻⁴⁷ N. Compare the two forces and comment.",
        outline: "(a) F = e²/(4πε₀r²) (1) = 8.99 × 10⁹ × (1.6 × 10⁻¹⁹)² ÷ (5.3 × 10⁻¹¹)² (1) = 8.2 × 10⁻⁸ N (1). (b) Ratio about 2 × 10³⁹ (1); gravity is negligible at the atomic scale; the electric force holds the atom together (1)."
      },
      {
        prompt: "A 100 μF capacitor, initially uncharged, is connected in series with a 20 kΩ resistor and a 12 V supply. (a) Calculate the time constant and the initial current. (b) Calculate the p.d. across the capacitor after 2.0 s. (c) Calculate how long it takes for the p.d. to reach 9.0 V. (d) Calculate the energy stored when fully charged, and explain why the supply provides twice this amount.",
        outline: "(a) τ = 2.0 s (1); I₀ = 0.60 mA (1). (b) V = 12(1 − e⁻¹) = 7.6 V (1). (c) e^(−t/2) = 0.25 (1), t = 2 ln 4 = 2.8 s (1). (d) W = ½CV² = 7.2 mJ (1); supply gives QV = 1.2 × 10⁻³ × 12 = 14.4 mJ (1); the other half is dissipated as heat in the resistor (1)."
      }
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
      },
      {
        title: "Measuring e/m and comparing deflections",
        body: "**Charge-to-mass ratio of the electron:** electrons are accelerated through a p.d. V and then bent into a circle of radius r by a uniform field B (a fine-beam tube).\n- Accelerating: eV = ½mv².\n- Circle: r = mv/(Be), so v = Ber/m.\n- Substituting and rearranging: **e/m = 2V/(B²r²)**.\n\nThe accepted value is about 1.76 × 10¹¹ C kg⁻¹. It is very large because the electron's mass is so small.\n\n**Time for one orbit:** T = 2πr/v = **2πm/(Bq)**. The period does **not** depend on the speed: a faster particle travels a bigger circle in the same time. This idea is used in the cyclotron, an early particle accelerator.\n\n**Separating isotopes:** ions with the same charge and speed but different masses follow circles of different radii (r ∝ m), so they land in different places. This is the idea behind a mass spectrometer.\n\n**Electric and magnetic deflection compared:**\n\n| | Uniform electric field | Uniform magnetic field |\n|---|---|---|\n| Force | qE, along the field lines | Bqv, perpendicular to v and B |\n| Depends on speed? | no | yes |\n| Path (entering at right angles) | parabola | circular arc |\n| Changes speed? | yes | no |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: a wire at an angle.** A 0.25 m wire carrying 4.0 A makes an angle of 30° with a 0.12 T field. Force = BIL sin θ = 0.12 × 4.0 × 0.25 × 0.5 = **0.060 N**.\n\n**Example 2: a current balance.** A horizontal wire 0.050 m long carries 2.5 A at right angles to a 0.080 T field. The force is 0.080 × 2.5 × 0.050 = 0.010 N, which would balance a mass of 0.010/9.81 = **1.0 g** on a sensitive balance.\n\n**Example 3: separating neon isotopes.** Ions of neon-20 and neon-22, each with charge +e, enter a 0.20 T field at 1.0 × 10⁵ m s⁻¹. (Take 1 u = 1.66 × 10⁻²⁷ kg.)\n- Neon-20: r = mv/(Bq) = (20 × 1.66 × 10⁻²⁷ × 1.0 × 10⁵) ÷ (0.20 × 1.6 × 10⁻¹⁹) = **0.104 m**.\n- Neon-22: r = 0.104 × 22/20 = **0.114 m**.\n- After a half circle the ions land about 2 × 0.010 = **0.02 m** apart.\n\n**Example 4: e/m.** Electrons accelerated through 200 V move in a circle of radius 4.8 cm in a field of 1.0 mT.\n1. e/m = 2V/(B²r²) = 2 × 200 ÷ ((1.0 × 10⁻³)² × 0.048²) = **1.7 × 10¹¹ C kg⁻¹**.\n2. Speed: v = (e/m)Br = 1.74 × 10¹¹ × 1.0 × 10⁻³ × 0.048 = **8.3 × 10⁶ m s⁻¹**.\n\n**Example 5: a Hall voltage.** A semiconductor slice 0.10 mm thick with n = 1.0 × 10²² m⁻³ carries 20 mA in a 0.50 T field.\nV_H = BI/(ntq) = (0.50 × 0.020) ÷ (1.0 × 10²² × 1.0 × 10⁻⁴ × 1.6 × 10⁻¹⁹) = **0.063 V**. A copper slice of the same size (n ≈ 8.5 × 10²⁸ m⁻³) would give only about 7 × 10⁻⁹ V."
      },
      {
        title: "Common mistakes",
        body: "- **Using the right hand** for the motor effect. Fleming's **left**-hand rule gives the force on a current; the right-hand rule is for induced currents.\n- **Forgetting that electrons move the opposite way to conventional current.** For an electron beam, point your second finger opposite to the electrons' motion.\n- **Leaving out sin θ** when the wire or particle is not at right angles to the field.\n- **Saying the magnetic force speeds a particle up.** It is perpendicular to the velocity, so it changes direction only.\n- **Using the wrong thickness in V_H = BI/(ntq).** t is the dimension **parallel to B**, not the width across which V_H is measured.\n- **Mixing up the velocity selector condition.** Only v = E/B passes straight through; slower particles are deflected by the electric force, faster ones by the magnetic force."
      },
      {
        title: "Exam tips",
        body: "- Define the tesla precisely: a flux density of 1 T gives a force of 1 N on a wire 1 m long carrying 1 A at right angles to the field.\n- For circular paths, start from \"magnetic force provides the centripetal force\": Bqv = mv²/r.\n- When explaining the Hall effect, mention four steps: carriers deflected; charge builds up on one side; an electric field forms; equilibrium when qE = Bqv.\n- Draw field patterns with arrows and correct spacing: concentric circles for a wire (closer near the wire), parallel lines inside a solenoid."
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
      },
      {
        name: "Charge-to-mass ratio",
        note: "e/m = 2V/(B²r²) for electrons accelerated through V and bent into a circle of radius r; about 1.76 × 10¹¹ C kg⁻¹."
      },
      {
        name: "Period in a magnetic field",
        note: "T = 2πm/(Bq), independent of the particle's speed."
      },
      {
        name: "Hall voltage factors",
        note: "V_H = BI/(ntq) is larger for a small carrier density n and a thin slice t."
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
      },
      {
        q: "A 0.25 m wire carrying 4.0 A is at 30° to a 0.12 T field. What is the force on it?",
        options: [
          "0.12 N",
          "0.104 N",
          "0.060 N",
          "0.030 N"
        ],
        answer: 2,
        why: "F = BIL sin θ = 0.12 × 4.0 × 0.25 × sin 30° = 0.060 N."
      },
      {
        q: "A semiconductor slice 0.10 mm thick (n = 1.0 × 10²² m⁻³) carries 20 mA in a 0.50 T field. What is the Hall voltage?",
        options: [
          "6.3 mV",
          "0.63 V",
          "6.3 V",
          "63 mV"
        ],
        answer: 3,
        why: "V_H = BI/(ntq) = 0.010 ÷ (1.0 × 10²² × 1.0 × 10⁻⁴ × 1.6 × 10⁻¹⁹) = 0.0625 V."
      },
      {
        q: "A charged particle circles in a uniform magnetic field. Its speed is doubled. What happens to the time for one orbit?",
        options: [
          "It stays the same",
          "It doubles",
          "It halves",
          "It becomes four times as long"
        ],
        answer: 0,
        why: "T = 2πm/(Bq) does not depend on the speed; the radius doubles instead."
      },
      {
        q: "Two isotope ions with the same charge and speed enter the same magnetic field. The heavier ion:",
        options: [
          "moves in a circle of smaller radius",
          "moves in a circle of larger radius",
          "moves in a circle of the same radius",
          "travels in a straight line"
        ],
        answer: 1,
        why: "r = mv/(Bq), so r is proportional to m."
      },
      {
        q: "Electrons enter a uniform electric field at right angles to the field lines. Their path in the field is:",
        options: [
          "a circle",
          "a straight line",
          "a parabola",
          "a helix"
        ],
        answer: 2,
        why: "A constant force at right angles to the initial velocity gives projectile-like, parabolic motion."
      },
      {
        q: "Electrons accelerated through p.d. V move in a circle of radius r in field B. Which expression gives e/m?",
        options: [
          "V/(2B²r²)",
          "2Vr²/B²",
          "B²r²/(2V)",
          "2V/(B²r²)"
        ],
        answer: 3,
        why: "eV = ½mv² and v = Ber/m combine to give e/m = 2V/(B²r²)."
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
      ],
      [
        "e/m from a fine-beam tube?",
        "e/m = 2V/(B²r²)."
      ],
      [
        "Period of a charged particle in a magnetic field?",
        "T = 2πm/(Bq): it does not depend on speed."
      ],
      [
        "Path in an electric field vs a magnetic field?",
        "Parabola vs circle."
      ],
      [
        "Definition of the tesla?",
        "1 N of force on 1 m of wire carrying 1 A at right angles to the field."
      ]
    ],
    practice: [
      {
        prompt: "A horizontal wire 0.050 m long carries a current of 2.5 A at right angles to a horizontal magnetic field of flux density 0.080 T. (a) Calculate the force on the wire. (b) The wire rests on a top-pan balance. Calculate the change in the balance reading in grams. (c) State two ways to double the force.",
        outline: "(a) F = BIL = 0.080 × 2.5 × 0.050 = 0.010 N (2). (b) m = F/g = 0.0010 kg = 1.0 g (1). (c) Any two: double the current, double the length in the field, double B (2)."
      },
      {
        prompt: "In a fine-beam tube, electrons are accelerated from rest through 200 V and then enter a uniform magnetic field of 1.0 mT at right angles, moving in a circle of radius 4.8 cm. (a) Show that e/m = 2V/(B²r²). (b) Calculate e/m. (c) Calculate the speed of the electrons. (d) Explain why the electrons move in a circle and why their speed stays constant. (e) State and explain the effect on the radius of increasing the accelerating p.d.",
        outline: "(a) eV = ½mv² (1), Bev = mv²/r so v = Ber/m (1), substitute and rearrange (1). (b) 1.7 × 10¹¹ C kg⁻¹ (1). (c) v = 8.3 × 10⁶ m s⁻¹ (1). (d) The magnetic force is always perpendicular to the velocity, providing a centripetal force (1); it does no work, so kinetic energy and speed are unchanged (1). (e) Larger V gives larger v (1), and r = mv/(Be) so the radius increases (1)."
      }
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
      },
      {
        title: "Moving conductors and generators",
        body: "**A straight conductor moving through a field:** a rod of length L moving at speed v at right angles to a field B sweeps out an area Lv every second, so the flux it cuts per second is BLv:\n\n**E = BLv**\n\nIf the rod is part of a complete circuit, a current flows, and the field then exerts a force BIL on the rod that **opposes its motion** (Lenz's law). Whoever pushes the rod does work, and that work becomes the electrical energy in the circuit.\n\n**The a.c. generator:** a coil of N turns and area A rotating at angular speed ω in a field B has flux linkage NBA cos ωt. Its induced e.m.f. is\n\n**E = BANω sin ωt**, with peak value **E₀ = BANω**\n\n- The e.m.f. is **greatest** when the plane of the coil is **parallel** to the field (the sides cut the field lines fastest) and the flux linkage is zero.\n- It is **zero** when the coil is perpendicular to the field and the flux linkage is greatest.\n- Spinning the coil faster increases **both the peak e.m.f. and the frequency**.\n\n**Eddy currents:** a changing flux also induces currents in solid metal. They waste energy as heat in transformer cores (so cores are **laminated**, made of thin insulated sheets) but are useful in magnetic braking and induction cooking.\n\n**Transmission losses:** for a power P sent along cables of resistance R at voltage V, the current is I = P/V and the power lost is **I²R = (P/V)²R**. Raising V by a factor of 10 cuts the loss by a factor of 100."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a sliding rod.** A metal rod 0.40 m long slides at 5.0 m s⁻¹ along rails, at right angles to a 0.20 T field. The circuit resistance is 2.0 Ω.\n1. E = BLv = 0.20 × 0.40 × 5.0 = **0.40 V**.\n2. I = E/R = **0.20 A**.\n3. Opposing force F = BIL = 0.20 × 0.20 × 0.40 = **0.016 N**, so a force of 0.016 N is needed to keep the rod moving steadily.\n4. Check energy: mechanical power Fv = 0.016 × 5.0 = 0.080 W, and electrical power EI = 0.40 × 0.20 = 0.080 W. ✓\n\n**Example 2: a generator.** A coil of 100 turns, area 0.010 m², spins at 50 revolutions per second in a 0.20 T field.\n1. ω = 2π × 50 = 314 rad s⁻¹.\n2. E₀ = BANω = 0.20 × 0.010 × 100 × 314 = **62.8 V**.\n3. E_rms = 62.8/√2 = **44.4 V**.\n\n**Example 3: a transformer.** A phone charger steps 230 V down to 12 V. The primary has 4600 turns.\n1. Nₛ = Nₚ × Vₛ/Vₚ = 4600 × 12/230 = **240 turns**.\n2. If the output current is 2.0 A, the ideal input current is (12 × 2.0)/230 = **0.10 A**.\n\n**Example 4: transmission.** 500 kW is sent through cables of total resistance 2.0 Ω.\n- At 25 kV: I = 20 A, loss = 20² × 2.0 = **800 W**.\n- At 2.5 kV: I = 200 A, loss = 200² × 2.0 = **80 kW**, a hundred times more."
      },
      {
        title: "Common mistakes",
        body: "- **Using flux instead of flux linkage.** Faraday's law uses NΦ; multiply by the number of turns.\n- **Thinking a steady field induces an e.m.f.** There must be a **change** of flux linkage: movement, rotation or a changing current.\n- **Mixing up when a generator's e.m.f. is largest.** It is largest when the flux linkage is zero (coil parallel to the field), because that is when the flux is changing fastest.\n- **Treating peak and r.m.s. values as the same.** Mains \"230 V\" is r.m.s.; the peak is 325 V.\n- **Forgetting that transformers need a.c.** A steady d.c. gives no changing flux and no output.\n- **Explaining Lenz's law without energy.** Say that the induced current opposes the change, so work must be done, which is where the electrical energy comes from."
      },
      {
        title: "Exam tips",
        body: "- When explaining induction, link each step: change of flux linkage → induced e.m.f. (Faraday) → current if circuit complete → direction opposes the change (Lenz).\n- For \"why the output of a generator is sinusoidal\", refer to flux linkage NBA cos ωt and its rate of change.\n- In graph questions, the induced e.m.f. is the **negative gradient** of the flux linkage–time graph: where flux linkage is steepest, the e.m.f. is largest.\n- Give transformer answers with the ideal assumption stated (100% efficient, all flux links both coils)."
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
      },
      {
        name: "Moving conductor",
        note: "A rod of length L moving at v at right angles to B has e.m.f. E = BLv."
      },
      {
        name: "Generator e.m.f.",
        note: "E = BANω sin ωt; peak E₀ = BANω, greatest when the coil's plane is parallel to the field."
      },
      {
        name: "Transformer equation",
        note: "Vₛ/Vₚ = Nₛ/Nₚ; for an ideal transformer VₚIₚ = VₛIₛ."
      },
      {
        name: "Transmission loss",
        note: "Power lost = (P/V)²R, so a higher transmission voltage gives a much smaller loss."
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
      },
      {
        q: "A rod 0.40 m long moves at 5.0 m s⁻¹ at right angles to a 0.20 T field. What e.m.f. is induced across it?",
        options: [
          "0.40 V",
          "4.0 V",
          "10 V",
          "0.040 V"
        ],
        answer: 0,
        why: "E = BLv = 0.20 × 0.40 × 5.0 = 0.40 V."
      },
      {
        q: "What is the peak e.m.f. of a coil of N turns and area A rotating at angular speed ω in a field B?",
        options: [
          "BAN/ω",
          "BANω",
          "BAω/N",
          "BA/(Nω)"
        ],
        answer: 1,
        why: "Flux linkage NBA cos ωt changes at a maximum rate of BANω."
      },
      {
        q: "A generator coil is made to spin twice as fast. What happens to its output?",
        options: [
          "Only the peak e.m.f. doubles",
          "Only the frequency doubles",
          "Both the peak e.m.f. and the frequency double",
          "The peak e.m.f. becomes four times as large"
        ],
        answer: 2,
        why: "E₀ = BANω and f = ω/2π are both proportional to ω."
      },
      {
        q: "A transformer steps 230 V down to 12 V. The primary coil has 4600 turns. How many turns has the secondary?",
        options: [
          "88 000",
          "4600",
          "2400",
          "240"
        ],
        answer: 3,
        why: "Nₛ = 4600 × 12/230 = 240."
      },
      {
        q: "What is the mean power in a 100 Ω resistor connected to a 230 V r.m.s. supply?",
        options: [
          "529 W",
          "1058 W",
          "2.3 W",
          "325 W"
        ],
        answer: 0,
        why: "P = V_rms²/R = 230²/100 = 529 W."
      },
      {
        q: "500 kW is sent at 25 kV through cables of total resistance 2.0 Ω. What power is lost in the cables?",
        options: [
          "80 kW",
          "800 W",
          "20 W",
          "40 W"
        ],
        answer: 1,
        why: "I = P/V = 20 A, so the loss is I²R = 400 × 2.0 = 800 W."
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
      ],
      [
        "E.m.f. across a moving rod?",
        "E = BLv."
      ],
      [
        "Peak e.m.f. of a rotating coil?",
        "E₀ = BANω."
      ],
      [
        "When is a generator's e.m.f. greatest?",
        "When the coil's plane is parallel to the field (flux linkage zero, changing fastest)."
      ],
      [
        "Why are transformer cores laminated?",
        "To reduce eddy currents and the energy they waste as heat."
      ]
    ],
    practice: [
      {
        prompt: "A metal rod 0.40 m long slides along two rails at a steady 5.0 m s⁻¹, at right angles to a uniform 0.20 T field. The circuit has a total resistance of 2.0 Ω. (a) Calculate the induced e.m.f. and the current. (b) Calculate the force needed to keep the rod moving at constant speed. (c) Show that the mechanical power equals the electrical power.",
        outline: "(a) E = BLv = 0.40 V (1); I = 0.20 A (1). (b) F = BIL = 0.016 N (1), equal and opposite to the magnetic force by Lenz's law (1). (c) Fv = 0.080 W and EI = 0.080 W (1), so energy is conserved (1)."
      },
      {
        prompt: "A generator coil of 100 turns and area 0.010 m² spins at 50 revolutions per second in a uniform 0.20 T field. (a) Calculate the peak and r.m.s. e.m.f. (b) Describe the position of the coil when the e.m.f. is zero, and explain why. (c) The generator's output is stepped up and 500 kW is sent through cables of total resistance 2.0 Ω. Calculate the power lost when it is sent at 25 kV and at 2.5 kV, and explain why electricity is transmitted at high voltage.",
        outline: "(a) ω = 314 rad s⁻¹ (1); E₀ = BANω = 62.8 V (1); E_rms = 44.4 V (1). (b) Plane of coil perpendicular to the field (1): flux linkage is greatest but momentarily not changing, so the rate of change is zero (1). (c) 25 kV: I = 20 A, loss 800 W (1); 2.5 kV: I = 200 A, loss 80 kW (1); a higher voltage means a smaller current, and the loss I²R is much smaller (1)."
      }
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
      },
      {
        title: "Graphs, stopping potential and photon flow",
        body: "**Stopping potential:** if the collecting electrode is made negative, it repels the photoelectrons. The p.d. that just stops the fastest ones is the **stopping potential V_s**, and\n\n**eV_s = ½mv²max = hf − Φ**\n\nSo measuring V_s for several frequencies lets you find h and Φ.\n\n**Graph of maximum kinetic energy against frequency:** rearranging gives KE_max = hf − Φ, a straight line:\n- **gradient = h** (the same for every metal)\n- **intercept on the f-axis = threshold frequency f₀**\n- **intercept on the KE-axis = −Φ**\n\nDifferent metals give **parallel** lines, shifted along the frequency axis.\n\n**Intensity and photon rate:** a beam of power P made of photons of energy hf carries **n = P/(hf)** photons per second. Brighter light of the same colour means more photons per second, so more photoelectrons per second and a larger photocurrent, but the same maximum kinetic energy.\n\n**Electron wavelength from a p.d.:** an electron accelerated from rest through V has momentum p = √(2meV), so **λ = h/√(2meV)**. At 100 V this is about 1.2 × 10⁻¹⁰ m.\n\n**Ionisation energy:** the energy needed to remove an electron from the ground state completely, 13.6 eV for hydrogen.\n\n**Counting spectral lines:** electrons in level 3 can drop 3→2, 3→1 or 2→1 (after 3→2), so they can produce **three** different photon energies."
      },
      {
        title: "Worked examples",
        body: "Use h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m s⁻¹, e = 1.6 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg.\n\n**Example 1: counting photons.** A 1.0 mW laser emits red light of wavelength 633 nm. How many photons does it emit each second?\n1. E = hc/λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ ÷ 633 × 10⁻⁹ = 3.14 × 10⁻¹⁹ J.\n2. n = P/E = 1.0 × 10⁻³ ÷ 3.14 × 10⁻¹⁹ = **3.2 × 10¹⁵ photons per second**.\n\n**Example 2: finding h from data.** For one metal, KE_max = 1.78 × 10⁻¹⁹ J at f = 7.5 × 10¹⁴ Hz and 3.43 × 10⁻¹⁹ J at f = 1.0 × 10¹⁵ Hz.\n1. Gradient: h = (3.43 − 1.78) × 10⁻¹⁹ ÷ (2.5 × 10¹⁴) = **6.6 × 10⁻³⁴ J s**.\n2. Work function: Φ = hf − KE = 6.6 × 10⁻³⁴ × 1.0 × 10¹⁵ − 3.43 × 10⁻¹⁹ = **3.2 × 10⁻¹⁹ J** = 2.0 eV.\n3. Threshold frequency: f₀ = Φ/h = **4.8 × 10¹⁴ Hz**.\n\n**Example 3: an electron's wavelength.** An electron is accelerated from rest through 100 V.\nλ = h/√(2meV) = 6.63 × 10⁻³⁴ ÷ √(2 × 9.11 × 10⁻³¹ × 1.6 × 10⁻¹⁹ × 100) = **1.2 × 10⁻¹⁰ m**, comparable with atomic spacing, so it will diffract through graphite.\n\n**Example 4: an ultraviolet line.** An electron in hydrogen drops from n = 2 (−3.40 eV) to n = 1 (−13.6 eV).\n1. ΔE = 10.2 eV = 10.2 × 1.6 × 10⁻¹⁹ = 1.63 × 10⁻¹⁸ J.\n2. λ = hc/ΔE = **1.22 × 10⁻⁷ m** (122 nm), in the ultraviolet."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to convert eV to joules** (× 1.6 × 10⁻¹⁹) before using E = hf or ½mv².\n- **Saying brighter light gives faster electrons.** Intensity changes the number of photons, not the energy of each one.\n- **Using the energy of a level instead of the difference between levels.** The photon energy is the gap E_upper − E_lower.\n- **Using λ = h/(mv) with v from a relativistic or wrong formula.** For a p.d. V, use ½mv² = eV first, or λ = h/√(2meV).\n- **Mixing up emission and absorption spectra:** bright lines on dark come from a hot gas emitting; dark lines on a continuous spectrum come from a cool gas absorbing.\n- **nm slips:** 1 nm = 10⁻⁹ m."
      },
      {
        title: "Exam tips",
        body: "- When asked why the photoelectric effect supports the particle model, give a specific observation (threshold frequency, or instant emission, or KE independent of intensity) and explain it with one photon interacting with one electron.\n- In graph questions, read the gradient for h and the intercept for f₀ or Φ; show the triangle you used.\n- Learn the useful shortcut: photon energy in eV ≈ 1240 ÷ (wavelength in nm). Use it to check answers, but show full working in the exam.\n- State that energy levels are **discrete**, and that each line in a spectrum corresponds to one particular transition."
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
      },
      {
        name: "Stopping potential",
        note: "eV_s = hf − Φ = KE_max of the fastest photoelectrons."
      },
      {
        name: "KE_max against frequency",
        note: "A straight line with gradient h, f-intercept f₀ and KE-intercept −Φ."
      },
      {
        name: "Photon rate",
        note: "Number of photons per second = P/(hf)."
      },
      {
        name: "Ionisation energy",
        note: "Energy to remove an electron from the ground state; 13.6 eV for hydrogen."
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
      },
      {
        q: "A 1.0 mW laser emits light of wavelength 633 nm. About how many photons does it emit per second?",
        options: [
          "3.2 × 10¹²",
          "3.1 × 10⁻¹⁹",
          "3.2 × 10¹⁵",
          "1.6 × 10¹⁸"
        ],
        answer: 2,
        why: "Each photon has 3.14 × 10⁻¹⁹ J, and 1.0 × 10⁻³ ÷ 3.14 × 10⁻¹⁹ = 3.2 × 10¹⁵."
      },
      {
        q: "The fastest photoelectrons have 1.1 eV of kinetic energy. What is the stopping potential?",
        options: [
          "1.76 × 10⁻¹⁹ V",
          "2.0 V",
          "3.1 V",
          "1.1 V"
        ],
        answer: 3,
        why: "eV_s = KE_max, so V_s = 1.1 V when KE_max is 1.1 eV."
      },
      {
        q: "A graph of maximum kinetic energy of photoelectrons against frequency is a straight line. Its gradient is:",
        options: [
          "the Planck constant h",
          "the work function Φ",
          "the threshold frequency f₀",
          "the electron charge e"
        ],
        answer: 0,
        why: "KE_max = hf − Φ, so the gradient is h."
      },
      {
        q: "What is the de Broglie wavelength of an electron accelerated from rest through 100 V?",
        options: [
          "7.3 × 10⁻¹⁰ m",
          "1.2 × 10⁻¹⁰ m",
          "1.2 × 10⁻⁸ m",
          "6.6 × 10⁻³⁴ m"
        ],
        answer: 1,
        why: "λ = h/√(2meV) = 6.63 × 10⁻³⁴ ÷ 5.4 × 10⁻²⁴ = 1.2 × 10⁻¹⁰ m."
      },
      {
        q: "Hydrogen atoms are excited to level n = 3. How many different photon energies can they emit as they return to the ground state?",
        options: [
          "2",
          "1",
          "3",
          "6"
        ],
        answer: 2,
        why: "The possible drops are 3→2, 3→1 and 2→1."
      },
      {
        q: "What is the ionisation energy of a hydrogen atom in its ground state?",
        options: [
          "10.2 eV",
          "3.40 eV",
          "1.51 eV",
          "13.6 eV"
        ],
        answer: 3,
        why: "The electron must go from −13.6 eV to 0 eV."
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
      ],
      [
        "Stopping potential equation?",
        "eV_s = hf − Φ."
      ],
      [
        "KE_max–frequency graph: gradient and intercept?",
        "Gradient h; f-intercept f₀."
      ],
      [
        "Photons per second in a beam of power P?",
        "P/(hf)."
      ],
      [
        "Wavelength of an electron accelerated through V?",
        "λ = h/√(2meV)."
      ]
    ],
    practice: [
      {
        prompt: "A laser pointer of power 1.0 mW emits light of wavelength 633 nm. (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m s⁻¹.) (a) Calculate the energy of one photon. (b) Calculate the number of photons emitted per second. (c) Calculate the momentum of one photon.",
        outline: "(a) E = hc/λ = 3.14 × 10⁻¹⁹ J (2). (b) n = P/E = 3.2 × 10¹⁵ s⁻¹ (2). (c) p = h/λ = 1.05 × 10⁻²⁷ kg m s⁻¹ (1)."
      },
      {
        prompt: "In a photoelectric experiment, the maximum kinetic energy of the electrons is 1.78 × 10⁻¹⁹ J when the frequency is 7.5 × 10¹⁴ Hz, and 3.43 × 10⁻¹⁹ J when it is 1.0 × 10¹⁵ Hz. (a) Sketch the graph of KE_max against f and explain why it is a straight line. (b) Use the data to find the Planck constant. (c) Find the work function in eV and the threshold frequency. (d) Describe how the graph would change for a metal with a larger work function, and explain why making the light brighter does not change the graph.",
        outline: "(a) Straight line cutting the f-axis at f₀ (1); KE_max = hf − Φ, of the form y = mx + c (1). (b) h = 1.65 × 10⁻¹⁹ ÷ 2.5 × 10¹⁴ = 6.6 × 10⁻³⁴ J s (2). (c) Φ = 3.2 × 10⁻¹⁹ J = 2.0 eV (1); f₀ = Φ/h = 4.8 × 10¹⁴ Hz (1). (d) A parallel line shifted to higher frequency (1); brighter light means more photons per second, but each photon's energy hf is the same, so KE_max is unchanged (1)."
      }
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
      },
      {
        title: "Energy from reactions and the nature of decay",
        body: "**Energy released in a reaction:** add up the masses before and after. The **decrease in mass** Δm, converted with E = Δmc² (or × 931.5 MeV per u), is the energy released, shared as kinetic energy of the products (and gamma radiation).\n\n**Units to know:**\n- 1 u = 1.66 × 10⁻²⁷ kg ≈ 931.5 MeV\n- 1 MeV = 1.6 × 10⁻¹³ J\n\n**How much energy?** One fission of uranium-235 releases roughly 200 MeV. One kilogram of uranium-235 contains about 2.6 × 10²⁴ nuclei, so complete fission would release about 8 × 10¹³ J, millions of times more than burning a kilogram of fuel.\n\n**Decay equations** must balance both nucleon number A and proton number Z:\n- **α decay:** A falls by 4 and Z by 2 (a helium-4 nucleus is emitted).\n- **β⁻ decay:** a neutron becomes a proton; A is unchanged and Z rises by 1. An electron and an **antineutrino** are emitted.\n- **β⁺ decay:** a proton becomes a neutron; Z falls by 1. A positron and a **neutrino** are emitted.\n- **γ emission:** an excited nucleus loses energy; A and Z do not change.\n\n**Randomness in practice:** because decay is random, repeated counts over equal times **fluctuate** around a mean. Counting for longer, or taking several readings and averaging, reduces the effect.\n\n**Finding N from mass:** the number of nuclei in a mass m of a nuclide with nucleon number A is roughly N = m ÷ (A × 1.66 × 10⁻²⁷ kg)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: fusion energy.** Find the energy released when deuterium (2.01410 u) and tritium (3.01605 u) fuse to make helium-4 (4.00260 u) and a neutron (1.00867 u).\n1. Mass before: 5.03015 u. Mass after: 5.01127 u.\n2. Δm = 0.01888 u.\n3. Energy = 0.01888 × 931.5 = **17.6 MeV** = 17.6 × 1.6 × 10⁻¹³ = **2.8 × 10⁻¹² J**.\n\n**Example 2: half-life from data.** A source's activity falls from 5000 Bq to 625 Bq in 30 hours.\n5000 → 2500 → 1250 → 625 is three halvings, so **t½ = 10 hours** and λ = 0.693/10 = 0.0693 h⁻¹.\n\n**Example 3: a time to decay.** Iodine-131 has a half-life of 8.0 days. How long until its activity falls to 20% of the start?\n1. λ = 0.693/8.0 = 0.0866 per day.\n2. 0.20 = e^(−λt), so t = ln 5 ÷ 0.0866 = **18.6 days**.\n\n**Example 4: a medical tracer.** A dose of technetium-99m (half-life 6.0 h) has an activity of 4.0 × 10⁸ Bq.\n1. λ = 0.693 ÷ (6.0 × 3600) = **3.2 × 10⁻⁵ s⁻¹**.\n2. N = A/λ = 4.0 × 10⁸ ÷ 3.21 × 10⁻⁵ = **1.2 × 10¹³ nuclei**.\n3. Mass = 1.25 × 10¹³ × 99 × 1.66 × 10⁻²⁷ = **2.0 × 10⁻¹² kg**: a tiny amount.\n4. After 24 h (4 half-lives) the activity is 4.0 × 10⁸ ÷ 16 = **2.5 × 10⁷ Bq**."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing time units.** λ in s⁻¹ needs t in seconds; λ in h⁻¹ needs t in hours. Convert before calculating activity in Bq.\n- **Calling binding energy the energy a nucleus \"contains\".** It is the energy needed to **pull the nucleus apart**; a higher binding energy means a more stable nucleus.\n- **Using total binding energy instead of per nucleon** to compare stability.\n- **Forgetting the background count** when analysing decay data.\n- **Thinking that half the sample disappears.** Half of the **undecayed nuclei** decay each half-life; the sample turns into daughter nuclei, which remain.\n- **Rounding masses too early.** Mass differences are small, so keep all the given decimal places until the subtraction is done."
      },
      {
        title: "Exam tips",
        body: "- Learn the definitions: **mass defect**, **binding energy**, **decay constant** (probability of decay per unit time), **half-life**, **activity**.\n- When explaining fission or fusion energy, refer to the binding energy per nucleon graph: the products are higher on the curve.\n- For \"random\" and \"spontaneous\", give the evidence: fluctuating counts (random) and no effect of temperature or chemical state (spontaneous).\n- Show unit conversions between u, kg, MeV and J step by step."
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
      },
      {
        name: "Energy units",
        note: "1 u = 1.66 × 10⁻²⁷ kg ≈ 931.5 MeV; 1 MeV = 1.6 × 10⁻¹³ J."
      },
      {
        name: "β⁻ decay",
        note: "A neutron becomes a proton: A unchanged, Z increases by 1; an electron and an antineutrino are emitted."
      },
      {
        name: "Energy released",
        note: "Energy released = (mass before − mass after) × c²."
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
      },
      {
        q: "Deuterium and tritium fuse to give helium-4 and a neutron, with a mass decrease of 0.01888 u. About how much energy is released?",
        options: [
          "17.6 MeV",
          "0.0189 MeV",
          "28.3 MeV",
          "176 MeV"
        ],
        answer: 0,
        why: "0.01888 u × 931.5 MeV u⁻¹ = 17.6 MeV."
      },
      {
        q: "A source's activity falls from 5000 Bq to 625 Bq in 30 hours. What is its half-life?",
        options: [
          "6 hours",
          "10 hours",
          "15 hours",
          "7.5 hours"
        ],
        answer: 1,
        why: "5000 → 625 is three halvings, so 30 ÷ 3 = 10 hours."
      },
      {
        q: "Iodine-131 has a half-life of 8.0 days. About how long does its activity take to fall to 20% of its starting value?",
        options: [
          "32 days",
          "1.6 days",
          "18.6 days",
          "12.8 days"
        ],
        answer: 2,
        why: "t = ln 5 ÷ λ = 1.609 ÷ 0.0866 = 18.6 days."
      },
      {
        q: "Why do repeated counts from a radioactive source over equal times give different numbers?",
        options: [
          "Background radiation is always constant",
          "The detector warms up",
          "Temperature changes the rate of decay",
          "Radioactive decay is random"
        ],
        answer: 3,
        why: "We cannot predict when a particular nucleus will decay, so counts fluctuate about a mean."
      },
      {
        q: "What is 1 MeV in joules?",
        options: [
          "1.6 × 10⁻¹³ J",
          "1.6 × 10⁻¹⁹ J",
          "1.6 × 10⁻¹⁶ J",
          "9.0 × 10¹⁶ J"
        ],
        answer: 0,
        why: "1 eV = 1.6 × 10⁻¹⁹ J, so 1 MeV = 10⁶ × 1.6 × 10⁻¹⁹ = 1.6 × 10⁻¹³ J."
      },
      {
        q: "In β⁻ decay, what happens to the nucleon number A and the proton number Z?",
        options: [
          "A decreases by 4 and Z decreases by 2",
          "A stays the same and Z increases by 1",
          "A stays the same and Z decreases by 1",
          "Neither A nor Z changes"
        ],
        answer: 1,
        why: "A neutron changes into a proton, so the total number of nucleons is unchanged but there is one more proton."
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
      ],
      [
        "1 MeV in joules?",
        "1.6 × 10⁻¹³ J."
      ],
      [
        "Energy released in a nuclear reaction?",
        "(Mass before − mass after) × c²."
      ],
      [
        "β⁻ decay changes A and Z how?",
        "A unchanged; Z up by 1."
      ],
      [
        "Why does a count rate fluctuate?",
        "Decay is random."
      ]
    ],
    practice: [
      {
        prompt: "Deuterium (mass 2.01410 u) and tritium (3.01605 u) fuse to form helium-4 (4.00260 u) and a neutron (1.00867 u). (a) Calculate the energy released in MeV and in joules. (b) Explain why fusion needs extremely high temperatures.",
        outline: "(a) Δm = 5.03015 − 5.01127 = 0.01888 u (1); E = 17.6 MeV (1); = 2.8 × 10⁻¹² J (1). (b) Nuclei are positive and repel (1); they need very high kinetic energy, so very high temperature, to get close enough for the strong force to act (1)."
      },
      {
        prompt: "A hospital prepares a dose of technetium-99m, a gamma emitter with a half-life of 6.0 hours, with an initial activity of 4.0 × 10⁸ Bq. (a) Calculate the decay constant in s⁻¹. (b) Calculate the number of technetium-99m nuclei in the dose. (c) Estimate the mass of technetium-99m in the dose. (d) Calculate the activity 24 hours later. (e) Give two reasons why this nuclide is suitable as a medical tracer.",
        outline: "(a) λ = 0.693/21 600 = 3.2 × 10⁻⁵ s⁻¹ (2). (b) N = A/λ = 1.2 × 10¹³ (1). (c) m = N × 99 × 1.66 × 10⁻²⁷ = 2.0 × 10⁻¹² kg (2). (d) 4 half-lives: 2.5 × 10⁷ Bq (1). (e) Gamma rays escape the body to reach the detector and cause little ionisation (1); half-life long enough for the scan but short enough to limit the dose (1)."
      }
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
      },
      {
        title: "Depth, detail and dose",
        body: "**Finding depth with ultrasound:** a pulse travels to a boundary and back, so\n\n**depth = (speed × echo time) ÷ 2**\n\nSoft tissue carries sound at about 1540 m s⁻¹.\n\n**Choosing the frequency:**\n- **Higher frequency** → shorter wavelength → **finer detail** (better resolution), because a wave cannot show features much smaller than its wavelength. At 3.0 MHz the wavelength in tissue is about 0.5 mm.\n- But higher frequencies are **absorbed more**, so they cannot reach deep organs. Scanners use higher frequencies for shallow structures and lower ones for deep organs.\n- **Short pulses** are needed so that echoes from close boundaries do not overlap.\n\n**Types of scan:** an **A-scan** sends one beam and shows echoes as peaks against time (useful for measuring depths, for example in the eye). A **B-scan** sweeps the beam and builds a two-dimensional picture from many A-scans; this is the familiar pregnancy scan image.\n\n**X-ray image quality:**\n- **Sharpness** improves with a small focal spot on the target and with the patient close to the detector.\n- **Contrast** depends on the difference in attenuation between tissues; contrast media (barium, iodine) increase it.\n- **Low-energy (long-wavelength) X-rays** would be absorbed by the skin, adding to the dose without helping the image, so an **aluminium filter** removes them.\n\n**Comparing techniques:**\n\n| | Ultrasound | X-ray / CT | PET |\n|---|---|---|---|\n| Radiation | sound, non-ionising | ionising | ionising (gamma) |\n| Shows | soft-tissue boundaries | bone; CT gives 3D slices | how active tissues are |\n| Main drawback | poor through bone and air | radiation dose | dose; tracer made nearby |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: an echo.** An ultrasound echo from the back wall of an organ returns 65 μs after the pulse is sent. Speed in soft tissue = 1540 m s⁻¹.\nDepth = 1540 × 65 × 10⁻⁶ ÷ 2 = **0.050 m** (5.0 cm).\n\n**Example 2: a weak reflection.** Fat has Z = 1.38 × 10⁶ and muscle Z = 1.70 × 10⁶ kg m⁻² s⁻¹. Find the fraction of intensity reflected at a fat–muscle boundary.\nI_R/I₀ = (1.70 − 1.38)² ÷ (1.70 + 1.38)² = (0.32/3.08)² = **0.011**, about 1%. Most of the ultrasound passes on, so deeper boundaries can also be seen.\n\n**Example 3: the shortest X-ray wavelength.** An X-ray tube works at 100 kV.\n1. The most energetic photon has energy eV = 1.6 × 10⁻¹⁹ × 1.0 × 10⁵ = 1.6 × 10⁻¹⁴ J.\n2. λ_min = hc/(eV) = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ ÷ 1.6 × 10⁻¹⁴ = **1.2 × 10⁻¹¹ m**.\n\n**Example 4: attenuation.** For muscle, μ = 0.35 cm⁻¹.\n- Half-value thickness = ln 2 ÷ 0.35 = **2.0 cm**.\n- Fraction passing through 5.0 cm: e^(−0.35 × 5.0) = e^(−1.75) = **0.17**."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to halve** the echo distance: the pulse goes there and back.\n- **Using Z values without squaring** in the reflection coefficient, or using (Z₂ − Z₁)/(Z₂ + Z₁) alone.\n- **Mixing units of μ:** if μ is in cm⁻¹, the thickness must be in cm (or convert both to metres).\n- **Saying ultrasound is reflected because it is \"absorbed\".** Reflection depends on the **difference** in acoustic impedance at a boundary.\n- **Thinking the PET tracer itself emits the detected gamma rays.** The tracer emits positrons; the gamma photons come from annihilation with electrons.\n- **Claiming CT has a lower dose than a single X-ray.** It usually gives a much higher dose because many images are taken."
      },
      {
        title: "Exam tips",
        body: "- When explaining why gel is used, refer to acoustic impedance: air's impedance is very different from skin's, so nearly all the ultrasound would be reflected at an air gap.\n- For PET, explain why the photons travel in opposite directions (momentum conservation) and why detectors look for **simultaneous** arrivals.\n- In comparison questions, give a specific reason for each choice (for example, ultrasound for pregnancy because it is non-ionising).\n- Use the right symbols: Z for acoustic impedance, μ for the linear attenuation coefficient, x½ for half-value thickness."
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
      },
      {
        name: "Echo depth",
        note: "Depth = speed × echo time ÷ 2."
      },
      {
        name: "Ultrasound frequency trade-off",
        note: "Higher frequency gives finer detail but is absorbed more, so it reaches less deep."
      },
      {
        name: "Minimum X-ray wavelength",
        note: "λ_min = hc/(eV), where V is the tube's accelerating p.d."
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
      },
      {
        q: "An ultrasound echo returns after 65 μs through soft tissue (speed 1540 m s⁻¹). How deep is the boundary?",
        options: [
          "10 cm",
          "2.5 cm",
          "5.0 cm",
          "1.0 cm"
        ],
        answer: 2,
        why: "Depth = 1540 × 65 × 10⁻⁶ ÷ 2 = 0.050 m."
      },
      {
        q: "What is the shortest wavelength of X-rays from a tube operated at 100 kV?",
        options: [
          "1.2 × 10⁻⁸ m",
          "2.0 × 10⁻¹⁵ m",
          "1.2 × 10⁻¹⁴ m",
          "1.2 × 10⁻¹¹ m"
        ],
        answer: 3,
        why: "λ_min = hc/(eV) = 1.99 × 10⁻²⁵ ÷ 1.6 × 10⁻¹⁴ = 1.2 × 10⁻¹¹ m."
      },
      {
        q: "Fat has Z = 1.38 × 10⁶ and muscle Z = 1.70 × 10⁶ kg m⁻² s⁻¹. About what fraction of ultrasound intensity is reflected at their boundary?",
        options: [
          "1%",
          "10%",
          "50%",
          "99%"
        ],
        answer: 0,
        why: "(0.32/3.08)² ≈ 0.011, about 1%."
      },
      {
        q: "Why does higher-frequency ultrasound show finer detail?",
        options: [
          "It penetrates deeper into the body",
          "Its shorter wavelength can resolve smaller features",
          "It is reflected less at boundaries",
          "It travels faster through tissue"
        ],
        answer: 1,
        why: "Features much smaller than the wavelength cannot be resolved."
      },
      {
        q: "For muscle, μ = 0.35 cm⁻¹. What is its half-value thickness?",
        options: [
          "0.24 cm",
          "0.35 cm",
          "2.0 cm",
          "2.9 cm"
        ],
        answer: 2,
        why: "x½ = ln 2/μ = 0.693/0.35 = 2.0 cm."
      },
      {
        q: "What is the main advantage of a CT scan over a single X-ray image?",
        options: [
          "It gives a smaller radiation dose",
          "It uses no ionising radiation",
          "It shows how active the tissue is",
          "It builds slices and a 3D image, so overlapping organs can be told apart"
        ],
        answer: 3,
        why: "Many images from different angles are combined into slices; the dose is higher, not lower."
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
      ],
      [
        "Depth from an ultrasound echo?",
        "speed × time ÷ 2."
      ],
      [
        "Shortest X-ray wavelength from a tube at p.d. V?",
        "λ_min = hc/(eV)."
      ],
      [
        "Why use an aluminium filter on an X-ray beam?",
        "To remove low-energy X-rays that would only add to the skin dose."
      ],
      [
        "A-scan vs B-scan?",
        "A-scan: one line, echoes against time. B-scan: many lines combined into a 2D image."
      ]
    ],
    practice: [
      {
        prompt: "An ultrasound pulse is sent into the body. An echo from a fat–muscle boundary returns after 65 μs. (Speed of sound in soft tissue 1540 m s⁻¹; Z_fat = 1.38 × 10⁶ and Z_muscle = 1.70 × 10⁶ kg m⁻² s⁻¹.) (a) Calculate the depth of the boundary. (b) Calculate the fraction of the intensity reflected there. (c) Explain why a large fraction of the pulse continues into the body.",
        outline: "(a) 1540 × 65 × 10⁻⁶ ÷ 2 = 0.050 m (2). (b) (0.32/3.08)² = 0.011 (2). (c) The impedances are similar, so only about 1% is reflected and about 99% is transmitted to deeper boundaries (1)."
      },
      {
        prompt: "An X-ray tube is operated at 100 kV. (a) Calculate the shortest wavelength of the X-rays produced. (b) For muscle, μ = 0.35 cm⁻¹. Calculate the half-value thickness and the fraction of the beam that passes through 5.0 cm of muscle. (c) Explain why an aluminium filter is placed in the beam. (d) Explain why a CT scan gives a better image of soft tissue than a single X-ray, and state one disadvantage.",
        outline: "(a) λ_min = hc/(eV) = 1.2 × 10⁻¹¹ m (2). (b) x½ = 0.693/0.35 = 2.0 cm (1); e^(−1.75) = 0.17 (1). (c) Low-energy X-rays are absorbed by the skin, giving dose without forming the image (1); the filter removes them (1). (d) CT combines many images from different angles into slices/3D, separating overlapping tissues and showing small differences (1); disadvantage: much higher dose (or cost, time) (1)."
      }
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
      },
      {
        title: "Comparing stars and measuring the universe",
        body: "**Comparing two stars with ratios:** from L = 4πσr²T⁴,\n\n**L₁/L₂ = (r₁/r₂)² × (T₁/T₂)⁴**\n\n- Two stars at the **same temperature**: the one 100 times more luminous has 10 times the radius.\n- A star that is **cooler but much more luminous** must be very large; this is how astronomers know that red giants are giant.\n\n**Steps to find the size of a distant star:**\n1. Measure its spectrum: λ_max gives T (Wien's law).\n2. Find its distance d (for example from a standard candle in the same galaxy or cluster).\n3. Measure the flux F and calculate L = 4πd²F.\n4. Use L = 4πσr²T⁴ to find r.\n\n**The distance ladder:** each method works over a certain range, and the nearer methods are used to calibrate the further ones. Cepheid variables reach nearby galaxies; type Ia supernovae reach much further, where Cepheids are too faint to see.\n\n**Blueshift:** a source moving **towards** us shows its lines at **shorter** wavelengths. A few nearby galaxies, such as the Andromeda galaxy, show blueshift; almost all distant galaxies show redshift.\n\n**The age of the universe:** if galaxies have always moved apart at their present speeds, the time since they were together is t = d/v = **1/H₀**. With H₀ ≈ 2.3 × 10⁻¹⁸ s⁻¹, this is about 4.3 × 10¹⁷ s ≈ **1.4 × 10¹⁰ years**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a standard candle.** A Cepheid variable's period shows that its luminosity is 4.0 × 10³⁰ W. The flux received from it is 2.0 × 10⁻¹² W m⁻². How far away is it?\nd = √(L ÷ 4πF) = √(4.0 × 10³⁰ ÷ (4π × 2.0 × 10⁻¹²)) = **4.0 × 10²⁰ m**.\n\n**Example 2: comparing stars.** Star A has a spectrum peaking at 500 nm; star B peaks at 1000 nm and is 400 times as luminous.\n1. Wien: T_A = 2.9 × 10⁻³ ÷ 5.0 × 10⁻⁷ = 5800 K; T_B = 2900 K, half as hot.\n2. L_B/L_A = (r_B/r_A)² × (½)⁴, so 400 = (r_B/r_A)² ÷ 16.\n3. (r_B/r_A)² = 6400, so **r_B = 80 r_A**. Star B is a cool giant.\n\n**Example 3: blueshift.** A hydrogen line emitted at 656 nm is observed at 655 nm.\nΔλ/λ = −1/656, so v = (1/656) × 3.0 × 10⁸ = **4.6 × 10⁵ m s⁻¹ towards us**.\n\n**Example 4: the age of the universe.** With H₀ = 2.3 × 10⁻¹⁸ s⁻¹:\n1/H₀ = 4.3 × 10¹⁷ s; divided by 3.16 × 10⁷ s per year gives about **1.4 × 10¹⁰ years**."
      },
      {
        title: "Common mistakes",
        body: "- **Confusing luminosity and flux.** Luminosity is the total power emitted (W); radiant flux intensity is the power received per square metre (W m⁻²).\n- **Forgetting to square d** in F = L/(4πd²), or forgetting the 4π.\n- **Using °C** in Wien's or Stefan's law. Temperatures must be in kelvin.\n- **Mixing up the T⁴ and r² factors** when comparing stars. Write the full ratio equation before substituting.\n- **Saying redshift means the light turns red.** It means every wavelength is shifted to a longer value; a blue line stays bluish, just slightly longer.\n- **Picturing the Big Bang as an explosion from one point in space.** It is the expansion of space itself, everywhere at once."
      },
      {
        title: "Exam tips",
        body: "- Define a **standard candle** precisely: an astronomical object of known luminosity. Explain how it gives distance: measure F, then d = √(L/4πF).\n- Show the order of a multi-step star calculation clearly (Wien → T; then Stefan → r).\n- For Hubble's law questions, convert all units to SI (m, s) and keep H₀ in s⁻¹.\n- When explaining evidence for the expanding universe, mention that almost all distant galaxies are redshifted **and** that the redshift (recession speed) increases with distance."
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
      },
      {
        name: "Comparing luminosities",
        note: "L₁/L₂ = (r₁/r₂)² × (T₁/T₂)⁴."
      },
      {
        name: "Blueshift",
        note: "A source moving towards us shows shorter observed wavelengths."
      },
      {
        name: "Age of the universe",
        note: "Roughly 1/H₀ ≈ 1.4 × 10¹⁰ years with H₀ ≈ 2.3 × 10⁻¹⁸ s⁻¹."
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
      },
      {
        q: "A star of luminosity 4.0 × 10³⁰ W gives a flux of 2.0 × 10⁻¹² W m⁻² at Earth. How far away is it?",
        options: [
          "4.0 × 10²⁰ m",
          "1.6 × 10⁴¹ m",
          "1.3 × 10¹⁰ m",
          "2.0 × 10⁴² m"
        ],
        answer: 0,
        why: "d = √(L ÷ 4πF) = √(1.6 × 10⁴¹) = 4.0 × 10²⁰ m."
      },
      {
        q: "Two stars have the same surface temperature, but one is 100 times as luminous. How do their radii compare?",
        options: [
          "The brighter star's radius is 100 times larger",
          "The brighter star's radius is 10 times larger",
          "The brighter star's radius is 10 000 times larger",
          "Their radii are equal"
        ],
        answer: 1,
        why: "L ∝ r² at the same T, so r ∝ √L = √100 = 10."
      },
      {
        q: "Star B has half the surface temperature of star A and 100 times its radius. What is L_B/L_A?",
        options: [
          "25",
          "6.25",
          "625",
          "1600"
        ],
        answer: 2,
        why: "L ∝ r²T⁴: 100² × (½)⁴ = 10 000/16 = 625."
      },
      {
        q: "A line emitted at 656 nm is observed at 655 nm in a galaxy's spectrum. The galaxy is:",
        options: [
          "receding at about 4.6 × 10⁵ m s⁻¹",
          "approaching at about 1.0 × 10⁵ m s⁻¹",
          "not moving relative to us",
          "approaching at about 4.6 × 10⁵ m s⁻¹"
        ],
        answer: 3,
        why: "The wavelength is shorter (blueshift), and v = (1/656) × 3.0 × 10⁸ = 4.6 × 10⁵ m s⁻¹."
      },
      {
        q: "Taking H₀ = 2.3 × 10⁻¹⁸ s⁻¹, what is the estimated age of the universe?",
        options: [
          "About 1.4 × 10¹⁰ years",
          "About 4.3 × 10¹⁷ years",
          "About 2.3 × 10¹⁸ years",
          "About 1.4 × 10⁸ years"
        ],
        answer: 0,
        why: "1/H₀ = 4.3 × 10¹⁷ s, which is about 1.4 × 10¹⁰ years."
      },
      {
        q: "Why can Cepheid variable stars be used as standard candles?",
        options: [
          "They all look equally bright from Earth",
          "Their pulsation period is linked to their luminosity",
          "They are the nearest stars to the Sun",
          "They do not move relative to Earth"
        ],
        answer: 1,
        why: "Measuring the period gives the luminosity; comparing it with the flux gives the distance."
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
      ],
      [
        "Ratio of two stars' luminosities?",
        "(r₁/r₂)² × (T₁/T₂)⁴."
      ],
      [
        "Age of the universe from Hubble's law?",
        "About 1/H₀."
      ],
      [
        "Blueshift means…",
        "The source is moving towards us."
      ],
      [
        "Luminosity vs radiant flux intensity?",
        "Total power emitted (W) vs power received per m² (W m⁻²)."
      ]
    ],
    practice: [
      {
        prompt: "A Cepheid variable star in a nearby galaxy has a luminosity of 4.0 × 10³⁰ W, found from its period. The radiant flux intensity received from it is 2.0 × 10⁻¹² W m⁻². (a) Calculate its distance. (b) A second Cepheid with the same period gives a flux one quarter as large. State its distance and explain your answer.",
        outline: "(a) d = √(L/4πF) (1) = 4.0 × 10²⁰ m (1). (b) Same period, so same luminosity (1); F ∝ 1/d², so a quarter of the flux means twice the distance (1): 8.0 × 10²⁰ m (1)."
      },
      {
        prompt: "(a) Star A's spectrum peaks at 500 nm. Star B's peaks at 1000 nm and B is 400 times as luminous as A. Find the temperature of each star and the ratio of their radii. (Wien constant 2.9 × 10⁻³ m K.) (b) In a distant galaxy, a hydrogen line emitted at 656 nm is observed at 669 nm. Find the galaxy's recession speed and its distance (H₀ = 2.3 × 10⁻¹⁸ s⁻¹). (c) Explain how observations like this support the idea that the universe began in a Big Bang, and estimate its age.",
        outline: "(a) T_A = 5800 K, T_B = 2900 K (1); 400 = (r_B/r_A)² × (1/16) (1); r_B/r_A = 80 (1). (b) v = (13/656) × 3.0 × 10⁸ = 5.9 × 10⁶ m s⁻¹ (1); d = v/H₀ = 2.6 × 10²⁴ m (1). (c) Almost all distant galaxies are redshifted, with speed proportional to distance, so the universe is expanding (1); running it backwards, everything was once together in a hot dense state (1); age ≈ 1/H₀ ≈ 1.4 × 10¹⁰ years (1)."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: combining uncertainties.** A student finds g from a pendulum using g = 4π²L/T². L = 0.800 ± 0.002 m and T = 1.80 ± 0.02 s.\n1. g = 4π² × 0.800 ÷ 1.80² = 9.75 m s⁻².\n2. Percentage uncertainties: L: 0.002/0.800 = 0.25%; T: 0.02/1.80 = 1.1%.\n3. T is squared, so its share doubles: total = 0.25% + 2 × 1.1% = **2.5%**.\n4. Absolute uncertainty: 2.5% of 9.75 = 0.24, so **g = 9.7 ± 0.2 m s⁻²**.\n5. The timing causes most of the uncertainty, so timing 20 swings instead of one would help most.\n\n**Example 2: weighing a planet.** A moon orbits a planet at radius 4.0 × 10⁸ m with a period of 2.4 × 10⁶ s.\n1. Gravity provides the centripetal force: GMm/r² = mr(2π/T)².\n2. M = 4π²r³/(GT²) = 4π² × (4.0 × 10⁸)³ ÷ (6.67 × 10⁻¹¹ × (2.4 × 10⁶)²) = **6.6 × 10²⁴ kg**.\n3. The field strength at the moon's orbit is g = GM/r² = **2.7 × 10⁻³ N kg⁻¹** (check: rω² gives the same).\n4. A second moon at four times the radius: since T² ∝ r³, T² is 4³ = 64 times larger, so T is **8 times** longer: 1.9 × 10⁷ s.\n\n**Example 3: checking an equation with units.** Show that pV = ⅓Nm⟨c²⟩ is homogeneous.\n- Left: Pa × m³ = (N m⁻²)(m³) = N m = kg m² s⁻².\n- Right: N is a number; m⟨c²⟩ has units kg × (m s⁻¹)² = kg m² s⁻².\n- Both sides match, so the equation is homogeneous (although this does not prove the ⅓ is correct)."
      },
      {
        title: "Common mistakes",
        body: "These cost marks across the whole course:\n\n- **Definitions with missing words.** \"Potential is the work done bringing a charge from infinity\" needs \"**per unit positive** charge\". Learn each definition exactly.\n- **Too many significant figures**, or too few. Match the data, normally 2 or 3 significant figures.\n- **Missing or wrong units**, such as N kg for field strength (it is N kg⁻¹) or giving λ in s when it should be s⁻¹.\n- **Reading graphs carelessly:** using data points that are off the best-fit line, or small triangles, for a gradient.\n- **Confusing systematic and random errors.** A zero error is systematic (repeating does not help); scatter in readings is random (averaging helps).\n- **Answering a different question.** \"Explain\" needs reasons; \"describe\" needs what happens; \"state\" needs a short answer only."
      },
      {
        title: "Key definitions checklist",
        body: "Make sure you can write each of these from memory:\n\n| Quantity | Definition |\n|---|---|\n| Gravitational field strength | force per unit mass |\n| Gravitational potential | work done per unit mass bringing a small mass from infinity |\n| Electric field strength | force per unit positive charge |\n| Capacitance | charge stored per unit potential difference |\n| Magnetic flux density | force per unit current per unit length on a wire at right angles to the field |\n| Faraday's law | induced e.m.f. equals the rate of change of magnetic flux linkage |\n| Specific heat capacity | energy per unit mass per unit temperature rise |\n| Decay constant | probability per unit time that a nucleus decays |\n| Binding energy | energy needed to separate a nucleus into its separate nucleons |\n| Simple harmonic motion | acceleration proportional to displacement and directed towards a fixed point |\n| Luminosity | total power radiated by a star |\n\nTest yourself by covering the right-hand column."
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
      },
      {
        name: "Systematic and random errors",
        note: "Systematic errors (such as a zero error) shift every reading the same way and are not reduced by repeating; random errors scatter readings and are reduced by averaging."
      },
      {
        name: "Homogeneous equations",
        note: "Both sides of a correct physics equation have the same base units; this cannot check numerical factors."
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
      },
      {
        q: "g = 4π²L/T². L has a 0.25% uncertainty and T has a 1.1% uncertainty. What is the percentage uncertainty in g?",
        options: [
          "1.4%",
          "0.9%",
          "2.5%",
          "3.6%"
        ],
        answer: 2,
        why: "Add the percentages, doubling the one for T because it is squared: 0.25 + 2 × 1.1 ≈ 2.5%."
      },
      {
        q: "A moon orbits a planet at 4.0 × 10⁸ m with a period of 2.4 × 10⁶ s. What is the planet's mass?",
        options: [
          "2.6 × 10¹⁷ kg",
          "6.6 × 10²⁷ kg",
          "1.6 × 10²⁰ kg",
          "6.6 × 10²⁴ kg"
        ],
        answer: 3,
        why: "M = 4π²r³/(GT²) = 6.6 × 10²⁴ kg."
      },
      {
        q: "What is the tesla in SI base units?",
        options: [
          "kg s⁻² A⁻¹",
          "kg m s⁻² A⁻¹",
          "kg A s⁻¹",
          "kg m² s⁻² A⁻¹"
        ],
        answer: 0,
        why: "1 T = 1 N A⁻¹ m⁻¹ = kg m s⁻² ÷ (A m) = kg s⁻² A⁻¹."
      },
      {
        q: "Which graph gives a straight line for a capacitor discharging through a resistor?",
        options: [
          "V against ln t",
          "ln V against t",
          "V against t",
          "1/V against t"
        ],
        answer: 1,
        why: "V = V₀e^(−t/RC), so ln V = ln V₀ − t/RC, a straight line with gradient −1/RC."
      },
      {
        q: "A micrometer reads 0.02 mm when its jaws are fully closed. This causes:",
        options: [
          "a random error",
          "a parallax error",
          "a systematic (zero) error",
          "no error if readings are repeated"
        ],
        answer: 2,
        why: "Every reading is shifted by the same amount, so it is systematic; repeating does not remove it."
      },
      {
        q: "Which of these is a scalar quantity?",
        options: [
          "Electric field strength",
          "Momentum",
          "Magnetic flux density",
          "Gravitational potential"
        ],
        answer: 3,
        why: "Potential is energy per unit mass, with size but no direction."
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
      ],
      [
        "Systematic or random: a zero error?",
        "Systematic."
      ],
      [
        "Percentage uncertainty of T² if T is ±1.1%?",
        "±2.2%."
      ],
      [
        "Planet mass from a moon's orbit?",
        "M = 4π²r³/(GT²)."
      ],
      [
        "Tesla in base units?",
        "kg s⁻² A⁻¹."
      ]
    ],
    practice: [
      {
        prompt: "A student measures the length of a pendulum as 0.800 ± 0.002 m and its period as 1.80 ± 0.02 s, and uses g = 4π²L/T². (a) Calculate g. (b) Calculate the percentage and absolute uncertainty in g and write the result to a suitable precision. (c) Suggest the best way to reduce the uncertainty, with a reason.",
        outline: "(a) g = 9.75 m s⁻² (1). (b) 0.25% + 2 × 1.1% = 2.5% (2); ±0.24, so g = 9.7 ± 0.2 m s⁻² (1). (c) Time many oscillations (e.g. 20) and divide, because the period gives the largest share of the uncertainty (1)."
      },
      {
        prompt: "A moon orbits a planet in a circle of radius 4.0 × 10⁸ m with a period of 2.4 × 10⁶ s (G = 6.67 × 10⁻¹¹ N m² kg⁻²). (a) Show that the mass of the planet is about 6.6 × 10²⁴ kg. (b) Calculate the gravitational field strength of the planet at the moon's orbit in two different ways. (c) A second moon orbits at 1.6 × 10⁹ m. Use T² ∝ r³ to find its period. (d) Explain why a graph of lg T against lg r for several moons is a straight line and state its gradient.",
        outline: "(a) GMm/r² = mr(2π/T)² (1); M = 4π²r³/(GT²) (1) = 6.6 × 10²⁴ kg (1). (b) GM/r² = 2.7 × 10⁻³ N kg⁻¹ (1) and rω² = 4π²r/T² = 2.7 × 10⁻³ (1). (c) r is 4 times larger, so T is 4^1.5 = 8 times larger: 1.9 × 10⁷ s (2). (d) T² = kr³ gives lg T = 1.5 lg r + ½ lg k, a straight line (1) of gradient 1.5 (1)."
      }
    ]
  }
];
