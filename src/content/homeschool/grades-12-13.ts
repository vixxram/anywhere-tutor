import type { HsStage } from "./types";

// Grades 12 and 13, ages 17 to 19. Leads to the Higher School Certificate (Cambridge
// International AS and A Level).

export const hsc: HsStage = {
  id: "hsc",
  name: "Higher School Certificate (A Level)",
  ages: "17–19",
  grades: [12, 13],
  milestone: "Higher School Certificate (Cambridge AS and A Level) at the end of Grade 13",
  intro: "The two HSC years: calculus and series, A Level physics, chemistry and biology, and the essay and reasoning skills of General Paper.",
  subjects: [
    {
      id: "maths",
      lessons: [
        {
          id: "differentiation",
          grade: 12,
          title: "Differentiation",
          summary: "Gradients of curves, the power rule, tangents and normals, and stationary points.",
          sections: [
            {
              title: "The derivative",
              body: "The **derivative** dy/dx gives the **gradient** of a curve at any point.\n\n**Power rule:** if y = axⁿ then dy/dx = **naxⁿ⁻¹**.\n\n- y = x³ → dy/dx = 3x²\n- y = 5x² − 4x + 7 → dy/dx = 10x − 4\n- y = 1/x = x⁻¹ → dy/dx = −x⁻²\n- y = √x = x^½ → dy/dx = ½x^(−½)\n\nRewrite roots and fractions as powers before differentiating.\n\n**Tangent** at x = a: gradient m = dy/dx at a; use y − y₁ = m(x − x₁). The **normal** is perpendicular: gradient −1/m.",
            },
            {
              title: "Stationary points",
              body: "At a **stationary point** the gradient is zero: **dy/dx = 0**.\n\nFind the nature with the **second derivative** d²y/dx²:\n- d²y/dx² > 0 → **minimum**\n- d²y/dx² < 0 → **maximum**\n\n**Example:** y = x³ − 3x. dy/dx = 3x² − 3 = 0 → x = ±1. d²y/dx² = 6x. At x = 1: 6 > 0, minimum at (1, −2). At x = −1: −6 < 0, maximum at (−1, 2).\n\nUsed for **optimisation**: largest area, least cost, maximum profit.",
            },
          ],
          facts: [
            { name: "Power rule", note: "d/dx(axⁿ) = naxⁿ⁻¹." },
            { name: "Stationary point", note: "Where dy/dx = 0." },
            { name: "Second derivative test", note: "d²y/dx² > 0 minimum; < 0 maximum." },
          ],
          quiz: [
            { q: "Differentiate y = 4x³", options: ["12x²", "4x²", "12x³", "x⁴"], answer: 0, why: "3 × 4 = 12, power drops to 2." },
            { q: "Gradient of y = x² + 3x at x = 2:", options: ["7", "10", "4", "13"], answer: 0, why: "dy/dx = 2x + 3 = 7." },
            { q: "d/dx(√x) =", options: ["√x/2", "1/(2√x)", "2√x", "x^(3/2)"], answer: 1, why: "½x^(−½) = 1/(2√x)." },
            { q: "If d²y/dx² = −4 at a stationary point, it is a:", options: ["minimum", "maximum", "point of inflection", "root"], answer: 1, why: "Negative second derivative: maximum." },
          ],
          written: {
            prompt: "A farmer has 80 m of fencing to make a rectangular pen against a straight wall (the wall forms one side). Find the dimensions that give the maximum area, and prove it is a maximum.",
            outline: "Width x (two sides), length 80 − 2x. A = x(80 − 2x) = 80x − 2x². dA/dx = 80 − 4x = 0 → x = 20. d²A/dx² = −4 < 0, maximum. Pen 20 m by 40 m, area 800 m².",
          },
          cards: [
            ["d/dx(xⁿ)", "nxⁿ⁻¹"],
            ["Gradient of the normal", "−1 ÷ gradient of the tangent."],
            ["Condition for a stationary point", "dy/dx = 0"],
          ],
        },
        {
          id: "integration",
          grade: 12,
          title: "Integration",
          summary: "Integration as the reverse of differentiation, definite integrals and areas under curves.",
          sections: [
            {
              title: "Indefinite integrals",
              body: "Integration **reverses differentiation**.\n\n**∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + c** (for n ≠ −1)\n\nAdd one to the power, divide by the new power, and add the **constant of integration c**.\n\n- ∫ 6x² dx = 2x³ + c\n- ∫ (4x − 3) dx = 2x² − 3x + c\n- ∫ x^(−2) dx = −x^(−1) + c\n\nIf you know a point on the curve, substitute it to find c.",
            },
            {
              title: "Definite integrals and area",
              body: "A **definite integral** has limits:\n\n**∫ₐᵇ f(x) dx = F(b) − F(a)**\n\nIt gives the **area between the curve and the x-axis** from x = a to x = b.\n\n∫₁³ 2x dx = [x²]₁³ = 9 − 1 = **8**\n\nArea **below** the x-axis gives a **negative** value: find each region separately and add their sizes.\n\nArea between two curves: ∫ (upper − lower) dx.",
            },
          ],
          facts: [
            { name: "Integral of xⁿ", note: "xⁿ⁺¹/(n + 1) + c, for n ≠ −1." },
            { name: "Definite integral", note: "F(b) − F(a), the signed area under the curve." },
            { name: "Constant of integration", note: "+ c on every indefinite integral." },
          ],
          quiz: [
            { q: "∫ 3x² dx =", options: ["6x + c", "x³ + c", "3x³ + c", "x² + c"], answer: 1, why: "3x³/3 = x³." },
            { q: "∫₀² x dx =", options: ["1", "2", "4", "0"], answer: 1, why: "[x²/2]₀² = 2." },
            { q: "Why add c?", options: ["Habit", "Constants vanish when differentiated", "To make it bigger", "For definite integrals only"], answer: 1, why: "Any constant differentiates to zero." },
            { q: "∫ 5 dx =", options: ["5 + c", "5x + c", "0", "x⁵ + c"], answer: 1, why: "5 = 5x⁰ → 5x." },
          ],
          written: {
            prompt: "Find the area enclosed between the curve y = 4x − x² and the x-axis. Show all your working.",
            outline: "Roots: x(4 − x) = 0 → x = 0, 4. ∫₀⁴ (4x − x²) dx = [2x² − x³/3]₀⁴ = 32 − 64/3 = 32/3 ≈ 10.67 square units.",
          },
          cards: [
            ["∫ xⁿ dx", "xⁿ⁺¹/(n + 1) + c"],
            ["Area between two curves", "∫ (upper − lower) dx"],
            ["A definite integral below the axis is ...", "Negative."],
          ],
        },
        {
          id: "sequences-series",
          grade: 13,
          title: "Sequences and series",
          summary: "Arithmetic and geometric progressions, their sums, and sums to infinity.",
          sections: [
            {
              title: "Arithmetic progressions",
              body: "An **arithmetic progression (AP)** adds a **common difference d** each time: 3, 7, 11, 15, ...\n\n- nth term: **uₙ = a + (n − 1)d**\n- Sum of n terms: **Sₙ = n/2 [2a + (n − 1)d]**\n\nFor 3, 7, 11, ...: the 20th term is 3 + 19 × 4 = **79**; the sum of 20 terms is 10 × (6 + 76) = **820**.",
            },
            {
              title: "Geometric progressions",
              body: "A **geometric progression (GP)** multiplies by a **common ratio r**: 2, 6, 18, 54, ...\n\n- nth term: **uₙ = arⁿ⁻¹**\n- Sum of n terms: **Sₙ = a(1 − rⁿ) ÷ (1 − r)**\n- **Sum to infinity** (only if |r| < 1): **S∞ = a ÷ (1 − r)**\n\n8, 4, 2, 1, ...: r = ½, S∞ = 8 ÷ ½ = **16**.\n\nGPs model compound interest and depreciation: a car worth Rs 800,000 losing 15% a year is worth 800,000 × 0.85ⁿ after n years.",
            },
          ],
          facts: [
            { name: "AP nth term", note: "a + (n − 1)d." },
            { name: "GP nth term", note: "arⁿ⁻¹." },
            { name: "Sum to infinity", note: "a/(1 − r), only when |r| < 1." },
          ],
          quiz: [
            { q: "10th term of 5, 8, 11, ...", options: ["32", "35", "29", "38"], answer: 0, why: "5 + 9 × 3 = 32." },
            { q: "Common ratio of 81, 27, 9, ...", options: ["3", "1/3", "−3", "54"], answer: 1, why: "27 ÷ 81 = 1/3." },
            { q: "S∞ of 6, 3, 1.5, ...", options: ["9", "12", "10.5", "Infinite"], answer: 1, why: "6 ÷ (1 − ½) = 12." },
            { q: "A GP has a sum to infinity when:", options: ["r > 1", "|r| < 1", "r = 1", "always"], answer: 1, why: "Terms must shrink." },
          ],
          written: {
            prompt: "Rs 50,000 is invested at 4% compound interest per year. Write the value after n years as a GP, find the value after 10 years, and the first year in which the value exceeds Rs 75,000.",
            outline: "Value = 50,000 × 1.04ⁿ. After 10 years ≈ Rs 74,012. Solve 1.04ⁿ > 1.5 → n > ln1.5/ln1.04 ≈ 10.34, so year 11.",
          },
          cards: [
            ["Sum of an AP", "Sₙ = n/2 [2a + (n − 1)d]"],
            ["Sum of a GP", "Sₙ = a(1 − rⁿ)/(1 − r)"],
            ["When does a GP converge?", "When |r| < 1."],
          ],
        },
      ],
    },
    {
      id: "physics",
      lessons: [
        {
          id: "kinematics",
          grade: 12,
          title: "Kinematics and projectiles",
          summary: "The equations of uniformly accelerated motion and two-dimensional projectile motion.",
          sections: [
            {
              title: "The SUVAT equations",
              body: "For **constant acceleration**: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time).\n\n- **v = u + at**\n- **s = ut + ½at²**\n- **v² = u² + 2as**\n- **s = ½(u + v)t**\n\nChoose the equation that has the three quantities you know and the one you want. Take one direction as positive. Free fall: a = g = **9.81 m/s²** downwards.",
            },
            {
              title: "Projectiles",
              body: "Treat **horizontal** and **vertical** motion **separately** (ignoring air resistance):\n- Horizontal: **constant velocity**, a = 0.\n- Vertical: **constant acceleration** g downwards.\n- They share the same **time**.\n\nA ball thrown horizontally at 12 m/s from a 20 m cliff:\n- Vertical: 20 = ½ × 9.81 × t², t ≈ 2.02 s\n- Horizontal range: 12 × 2.02 ≈ **24.2 m**\n\nFor a launch at angle θ with speed u: uₓ = u cos θ, uᵧ = u sin θ.",
            },
          ],
          facts: [
            { name: "SUVAT", note: "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t." },
            { name: "Projectiles", note: "Horizontal velocity constant; vertical acceleration g; same time for both." },
            { name: "g", note: "9.81 m/s² near the Earth's surface." },
          ],
          quiz: [
            { q: "A car accelerates from 10 to 30 m/s in 4 s. a = ?", options: ["5 m/s²", "10 m/s²", "2.5 m/s²", "20 m/s²"], answer: 0, why: "(30 − 10) ÷ 4." },
            { q: "In projectile motion (no air resistance), horizontal velocity:", options: ["increases", "decreases", "stays constant", "is zero"], answer: 2, why: "No horizontal force." },
            { q: "A stone dropped from rest falls for 3 s. Distance? (g = 9.81)", options: ["14.7 m", "29.4 m", "44.1 m", "88.3 m"], answer: 2, why: "½ × 9.81 × 9 ≈ 44.1 m." },
            { q: "At the top of its flight, a projectile's vertical velocity is:", options: ["maximum", "zero", "equal to g", "equal to horizontal velocity"], answer: 1, why: "It momentarily stops rising." },
          ],
          written: {
            prompt: "A football is kicked at 20 m/s at 30° above the horizontal on level ground. Find the time of flight, the maximum height and the horizontal range. (g = 9.81 m/s², ignore air resistance)",
            outline: "uᵧ = 10 m/s, uₓ = 17.3 m/s. Time: 0 = 10t − 4.905t² → t ≈ 2.04 s. Max height: 0 = 100 − 19.62h → h ≈ 5.10 m. Range ≈ 17.3 × 2.04 ≈ 35.3 m.",
          },
          cards: [
            ["SUVAT without time", "v² = u² + 2as"],
            ["Horizontal acceleration of a projectile", "Zero (ignoring air resistance)."],
            ["Components of velocity at angle θ", "u cos θ horizontal, u sin θ vertical."],
          ],
        },
        {
          id: "radioactivity",
          grade: 12,
          title: "Radioactivity and half-life",
          summary: "Alpha, beta and gamma radiation, nuclear equations, half-life and safety.",
          sections: [
            {
              title: "Types of radiation",
              body: "Unstable nuclei **decay** randomly, emitting radiation:\n\n| | Alpha (α) | Beta (β⁻) | Gamma (γ) |\n|---|---|---|---|\n| What | 2 protons + 2 neutrons | fast electron | electromagnetic wave |\n| Ionising | strongly | moderately | weakly |\n| Stopped by | paper / few cm of air | few mm of aluminium | thick lead / concrete |\n\n**Nuclear equations** must balance mass and atomic numbers:\n- α: ²³⁸U → ²³⁴Th + ⁴He\n- β⁻: ¹⁴C → ¹⁴N + ⁰e (a neutron becomes a proton)",
            },
            {
              title: "Half-life",
              body: "The **half-life** is the time for **half** the undecayed nuclei (or the activity) to decay.\n\nActivity 800 Bq, half-life 5 days: after 5 days 400 Bq, after 10 days 200, after 15 days **100 Bq**.\n\nExponential decay: **N = N₀ e^(−λt)**, where the **decay constant λ = ln 2 ÷ t½**.\n\n**Uses**: carbon-14 dating, medical tracers (short half-life gamma emitters), smoke alarms (alpha), sterilising equipment (gamma).\n\n**Safety**: minimise time of exposure, maximise distance, use shielding.",
            },
          ],
          facts: [
            { name: "Half-life", note: "Time for half the radioactive nuclei in a sample to decay." },
            { name: "Decay constant", note: "λ = ln 2 / t½; N = N₀e^(−λt)." },
            { name: "Penetration", note: "Alpha stopped by paper; beta by aluminium; gamma reduced by thick lead." },
          ],
          quiz: [
            { q: "Which radiation is most ionising?", options: ["Alpha", "Beta", "Gamma", "All the same"], answer: 0, why: "Alpha particles are large and highly charged." },
            { q: "After 3 half-lives, the fraction left is:", options: ["1/3", "1/6", "1/8", "1/9"], answer: 2, why: "½ × ½ × ½." },
            { q: "In beta-minus decay the atomic number:", options: ["decreases by 2", "increases by 1", "stays the same", "decreases by 1"], answer: 1, why: "A neutron turns into a proton." },
            { q: "Which is stopped by thin paper?", options: ["Alpha", "Beta", "Gamma", "X-rays"], answer: 0, why: "Alpha has very short range." },
          ],
          written: {
            prompt: "Technetium-99m (half-life 6 hours, gamma emitter) is used as a medical tracer. Explain why its type of radiation and half-life make it suitable, and calculate the fraction remaining after 24 hours.",
            outline: "Gamma escapes the body to be detected and is weakly ionising (less cell damage); 6 h half-life long enough to image, short enough to decay quickly. 24 h = 4 half-lives → 1/16 remains.",
          },
          cards: [
            ["What is an alpha particle?", "2 protons and 2 neutrons (a helium nucleus)."],
            ["Three ways to reduce radiation dose", "Less time, more distance, shielding."],
            ["Decay constant formula", "λ = ln 2 / t½"],
          ],
        },
        {
          id: "gravitational-fields",
          grade: 13,
          title: "Gravitational fields and orbits",
          summary: "Newton's law of gravitation, field strength, and circular orbits of satellites.",
          sections: [
            {
              title: "Newton's law of gravitation",
              body: "Every mass attracts every other mass:\n\n**F = GMm ÷ r²**, with **G = 6.67 × 10⁻¹¹ N m² kg⁻²**.\n\nIt is an **inverse-square law**: double the distance and the force falls to a quarter.\n\n**Gravitational field strength** g = F/m = **GM ÷ r²**, measured in N/kg. At the Earth's surface g ≈ 9.81 N/kg.\n\n**Gravitational potential** φ = −GM/r: zero at infinity, negative everywhere else.",
            },
            {
              title: "Orbits",
              body: "For a circular orbit, gravity provides the **centripetal force**:\n\n**GMm/r² = mv²/r** → **v = √(GM/r)**\n\nThe orbital period: **T² = (4π²/GM) r³** (Kepler's third law: T² ∝ r³).\n\nA **geostationary** satellite orbits above the equator with a period of **24 hours**, moving west to east, so it stays above the same point. It is about 36,000 km above the surface and is used for communications and weather pictures, like those used to track cyclones near Mauritius.",
            },
          ],
          facts: [
            { name: "Newton's law of gravitation", note: "F = GMm/r²; G = 6.67 × 10⁻¹¹ N m² kg⁻²." },
            { name: "Orbital speed", note: "v = √(GM/r)." },
            { name: "Geostationary orbit", note: "Period 24 h, above the equator, west to east, about 36,000 km up." },
          ],
          quiz: [
            { q: "If the distance between two masses triples, the force becomes:", options: ["1/3", "1/9", "3 times", "9 times"], answer: 1, why: "Inverse square: 1/3² = 1/9." },
            { q: "Period of a geostationary satellite:", options: ["1 hour", "12 hours", "24 hours", "27 days"], answer: 2, why: "It matches the Earth's rotation." },
            { q: "Kepler's third law:", options: ["T ∝ r", "T² ∝ r³", "T³ ∝ r²", "T ∝ 1/r"], answer: 1, why: "T² is proportional to r³." },
            { q: "Gravitational potential at infinity is:", options: ["infinite", "negative", "zero", "9.81"], answer: 2, why: "By definition it is zero at infinity." },
          ],
          written: {
            prompt: "Show that the orbital radius of a geostationary satellite is about 4.2 × 10⁷ m. (Mass of Earth 6.0 × 10²⁴ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻², T = 86,400 s.) Then explain why it must orbit above the equator.",
            outline: "r³ = GMT²/4π² = (6.67e-11 × 6.0e24 × 86400²)/(4π²) ≈ 7.57e22 → r ≈ 4.2 × 10⁷ m. Above the equator because the centre of the orbit must be the Earth's centre and it must turn with the Earth's rotation to stay over one point.",
          },
          cards: [
            ["Value of G", "6.67 × 10⁻¹¹ N m² kg⁻²"],
            ["Field strength formula", "g = GM/r²"],
            ["What provides the centripetal force for an orbit?", "Gravity."],
          ],
        },
      ],
    },
    {
      id: "chemistry",
      lessons: [
        {
          id: "equilibrium",
          grade: 12,
          title: "Chemical equilibrium",
          summary: "Dynamic equilibrium, Le Chatelier's principle, and the equilibrium constant Kc.",
          sections: [
            {
              title: "Dynamic equilibrium",
              body: "In a **reversible reaction** in a **closed system**, equilibrium is reached when the **forward and reverse rates are equal**. Concentrations stay constant, but both reactions continue: it is **dynamic**.\n\n**Le Chatelier's principle**: if a condition changes, the position of equilibrium shifts to **oppose** the change.\n- Add reactant → shifts **right**.\n- Increase pressure → shifts to the side with **fewer gas moles**.\n- Increase temperature → shifts in the **endothermic** direction.\n- A **catalyst** does **not** shift the position; it reaches equilibrium faster.",
            },
            {
              title: "The equilibrium constant",
              body: "For aA + bB ⇌ cC + dD:\n\n**Kc = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ**\n\nSquare brackets mean concentration in mol dm⁻³. Kc changes **only with temperature**.\n\n**Haber process**: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure favours ammonia (4 gas moles → 2). A compromise temperature of about **450 °C** gives a reasonable rate, with an **iron catalyst** at about **200 atm**.",
            },
          ],
          facts: [
            { name: "Dynamic equilibrium", note: "Forward and reverse rates equal; concentrations constant; closed system." },
            { name: "Le Chatelier's principle", note: "Equilibrium shifts to oppose a change in conditions." },
            { name: "Kc", note: "Products over reactants, each raised to its coefficient; depends only on temperature." },
          ],
          quiz: [
            { q: "At dynamic equilibrium:", options: ["reactions stop", "forward rate = reverse rate", "all reactants are used", "only products remain"], answer: 1, why: "Both continue at equal rates." },
            { q: "Effect of a catalyst on equilibrium position:", options: ["shifts right", "shifts left", "no effect", "doubles Kc"], answer: 2, why: "It speeds both directions equally." },
            { q: "2SO₂ + O₂ ⇌ 2SO₃. Increasing pressure shifts it:", options: ["left", "right", "nowhere", "it stops"], answer: 1, why: "3 gas moles → 2: fewer on the right." },
            { q: "Kc changes with:", options: ["pressure", "concentration", "temperature", "catalyst"], answer: 2, why: "Only temperature changes Kc." },
          ],
          written: {
            prompt: "Explain the conditions chosen for the Haber process (N₂ + 3H₂ ⇌ 2NH₃, ΔH negative) in terms of yield, rate and cost, using Le Chatelier's principle.",
            outline: "High pressure: fewer gas moles on right → higher yield, faster rate; limited by cost/safety (≈200 atm). Low temperature favours exothermic forward reaction (yield) but slow; compromise ≈450 °C. Iron catalyst increases rate, no effect on yield. Unreacted gases recycled.",
          },
          cards: [
            ["Le Chatelier: raise temperature", "Shifts in the endothermic direction."],
            ["Kc expression for A + 2B ⇌ C", "[C]/([A][B]²)"],
            ["Haber process catalyst", "Iron."],
          ],
        },
        {
          id: "kinetics",
          grade: 12,
          title: "Reaction kinetics",
          summary: "Collision theory, factors affecting rate, the Boltzmann distribution and catalysts.",
          sections: [
            {
              title: "Collision theory",
              body: "Particles react only when they **collide** with energy at least equal to the **activation energy (Ea)** and in the right orientation.\n\nRate increases with:\n- **Concentration / pressure**: more frequent collisions.\n- **Surface area**: more particles exposed.\n- **Temperature**: faster particles, more frequent collisions, and a **much larger fraction** with energy ≥ Ea.\n- **Catalyst**: an alternative pathway with **lower Ea**.",
            },
            {
              title: "The Boltzmann distribution",
              body: "The **Boltzmann distribution** shows how many molecules have each energy. The area under the curve to the right of Ea is the fraction that can react.\n\nAt a **higher temperature** the curve flattens and shifts right; the peak is lower; the area beyond Ea is larger. The total area (number of molecules) is the same.\n\nA **catalyst** moves Ea to the **left**, so more molecules have enough energy, at the same temperature.\n\n**Rate equation** (A Level): rate = k[A]ᵐ[B]ⁿ, where m and n are the **orders**, found by experiment.",
            },
          ],
          facts: [
            { name: "Activation energy", note: "The minimum energy colliding particles need to react." },
            { name: "Effect of temperature", note: "More frequent collisions and a larger fraction of molecules with energy ≥ Ea." },
            { name: "Catalyst", note: "Provides a pathway with lower activation energy; not used up." },
          ],
          quiz: [
            { q: "A catalyst works by:", options: ["raising temperature", "lowering activation energy", "adding reactant", "raising Ea"], answer: 1, why: "Alternative route with lower Ea." },
            { q: "Powdered marble reacts faster than lumps because of:", options: ["higher temperature", "larger surface area", "catalyst", "lower pressure"], answer: 1, why: "More surface exposed." },
            { q: "On a Boltzmann curve at higher T, the peak:", options: ["is higher and further left", "is lower and further right", "does not change", "disappears"], answer: 1, why: "Energies spread to higher values." },
            { q: "If rate = k[A]², doubling [A] multiplies the rate by:", options: ["2", "4", "8", "1"], answer: 1, why: "2² = 4." },
          ],
          written: {
            prompt: "Using a sketch of the Boltzmann distribution, explain why a 10 °C rise in temperature can roughly double the rate of a reaction, while a catalyst increases the rate without heating.",
            outline: "Sketch axes (number of molecules vs energy), Ea marked. Higher T: curve flatter, shifted right, same area; area beyond Ea much larger → many more successful collisions. Catalyst: Ea moves left on the same curve → larger fraction ≥ Ea.",
          },
          cards: [
            ["Two conditions for a successful collision", "Energy ≥ Ea and correct orientation."],
            ["Does a catalyst change the Boltzmann curve?", "No, it moves Ea to the left."],
            ["Rate equation form", "rate = k[A]ᵐ[B]ⁿ"],
          ],
        },
        {
          id: "organic",
          grade: 13,
          title: "Organic chemistry: functional groups",
          summary: "Homologous series, naming, and key reactions of alkanes, alkenes, alcohols and carboxylic acids.",
          sections: [
            {
              title: "Homologous series and naming",
              body: "A **homologous series** has the same functional group and general formula; each member differs by **CH₂**.\n\n| Series | Functional group | Example |\n|---|---|---|\n| Alkanes | C–C only | ethane C₂H₆ |\n| Alkenes | C=C | ethene C₂H₄ |\n| Alcohols | –OH | ethanol C₂H₅OH |\n| Carboxylic acids | –COOH | ethanoic acid CH₃COOH |\n| Esters | –COO– | ethyl ethanoate |\n\nPrefixes for chain length: **meth** (1), **eth** (2), **prop** (3), **but** (4), **pent** (5).",
            },
            {
              title: "Key reactions",
              body: "- **Alkanes**: combustion; **free-radical substitution** with chlorine in UV light.\n- **Alkenes**: **electrophilic addition**. With bromine water: **orange → colourless** (test for C=C). With hydrogen (Ni catalyst) → alkane. With steam (H₃PO₄ catalyst) → alcohol.\n- **Alcohols**: primary alcohols are oxidised by acidified **potassium dichromate** (**orange → green**) to aldehydes then carboxylic acids.\n- **Esterification**: carboxylic acid + alcohol ⇌ ester + water (concentrated H₂SO₄ catalyst). Esters smell fruity.\n\nMauritian sugar cane molasses is **fermented** to make ethanol, used in rum and as a fuel additive.",
            },
          ],
          facts: [
            { name: "Test for alkenes", note: "Bromine water decolourises (orange to colourless)." },
            { name: "Oxidation of primary alcohols", note: "Acidified potassium dichromate turns orange to green; gives aldehyde then carboxylic acid." },
            { name: "Esterification", note: "Carboxylic acid + alcohol ⇌ ester + water, with concentrated sulfuric acid." },
          ],
          quiz: [
            { q: "Formula of propane:", options: ["C₃H₆", "C₃H₈", "C₂H₆", "C₄H₁₀"], answer: 1, why: "Alkanes are CₙH₂ₙ₊₂." },
            { q: "Bromine water with an alkene turns:", options: ["orange", "colourless", "green", "blue"], answer: 1, why: "Addition across C=C." },
            { q: "Ethanol + ethanoic acid gives:", options: ["ethene", "ethyl ethanoate", "methanol", "ethane"], answer: 1, why: "An ester forms." },
            { q: "Alkenes typically undergo:", options: ["electrophilic addition", "free-radical substitution", "neutralisation", "fermentation"], answer: 0, why: "The C=C attracts electrophiles." },
          ],
          written: {
            prompt: "Describe how you could convert ethene into ethanoic acid in two steps. Name the reagents and conditions for each step and describe the colour change in the second step.",
            outline: "Step 1: ethene + steam, phosphoric acid catalyst, ~300 °C, ~60 atm → ethanol (hydration). Step 2: heat under reflux with excess acidified potassium dichromate(VI) → ethanoic acid; orange to green.",
          },
          cards: [
            ["General formula of alkenes", "CₙH₂ₙ"],
            ["Prefix for 4 carbons", "but-"],
            ["Colour change of acidified dichromate when it oxidises", "Orange to green."],
          ],
        },
      ],
    },
    {
      id: "biology",
      lessons: [
        {
          id: "membranes",
          grade: 12,
          title: "Cell membranes and transport",
          summary: "The fluid mosaic model, diffusion, osmosis, facilitated diffusion and active transport.",
          sections: [
            {
              title: "The fluid mosaic model",
              body: "The **cell surface membrane** is a **phospholipid bilayer**: hydrophilic heads face outwards to water, hydrophobic tails face inwards.\n\nIt is a **fluid mosaic**: phospholipids move (fluid) and many **proteins** are scattered through it (mosaic).\n- **Channel and carrier proteins**: transport.\n- **Glycoproteins and glycolipids**: cell recognition and signalling.\n- **Cholesterol**: regulates fluidity.\n\nThe membrane is **partially permeable**.",
            },
            {
              title: "Movement across membranes",
              body: "- **Diffusion**: net movement down a concentration gradient; passive. Small non-polar molecules (O₂, CO₂).\n- **Facilitated diffusion**: down the gradient through **channel or carrier proteins**; passive. Glucose, ions.\n- **Osmosis**: net movement of **water** from higher to lower **water potential** (ψ) through a partially permeable membrane.\n- **Active transport**: **against** the gradient using carrier proteins and **ATP**. E.g. root hair cells taking up mineral ions.\n\nRate of diffusion depends on surface area, concentration gradient, diffusion distance and temperature.",
            },
          ],
          facts: [
            { name: "Fluid mosaic model", note: "Phospholipid bilayer with proteins scattered through it; components can move." },
            { name: "Osmosis", note: "Water moves from higher to lower water potential across a partially permeable membrane." },
            { name: "Active transport", note: "Against a concentration gradient, using carrier proteins and ATP." },
          ],
          quiz: [
            { q: "Which process needs ATP?", options: ["Diffusion", "Osmosis", "Facilitated diffusion", "Active transport"], answer: 3, why: "It moves substances against the gradient." },
            { q: "Phospholipid tails are:", options: ["hydrophilic", "hydrophobic", "charged", "proteins"], answer: 1, why: "Fatty acid tails repel water." },
            { q: "A plant cell in pure water will:", options: ["become flaccid", "become turgid", "burst", "plasmolyse"], answer: 1, why: "Water enters by osmosis; the wall stops bursting." },
            { q: "What does cholesterol do in the membrane?", options: ["Transport glucose", "Regulate fluidity", "Make ATP", "Recognise cells"], answer: 1, why: "It stabilises the membrane." },
          ],
          written: {
            prompt: "Red blood cells are placed in three solutions: pure water, a solution with the same water potential as the cells, and a concentrated salt solution. Predict and explain what happens in each.",
            outline: "Pure water: higher ψ outside, water enters by osmosis, cell swells and bursts (haemolysis; no cell wall). Same ψ: no net movement, no change. Concentrated salt: lower ψ outside, water leaves, cell shrinks (crenated).",
          },
          cards: [
            ["Diffusion vs facilitated diffusion", "Both passive; facilitated uses channel or carrier proteins."],
            ["Role of glycoproteins", "Cell recognition and signalling."],
            ["Four factors affecting diffusion rate", "Surface area, concentration gradient, distance, temperature."],
          ],
        },
        {
          id: "protein-synthesis",
          grade: 12,
          title: "DNA replication and protein synthesis",
          summary: "The structure of DNA, semi-conservative replication, transcription and translation.",
          sections: [
            {
              title: "DNA and replication",
              body: "**DNA** is a **double helix** of two antiparallel polynucleotide strands. Each nucleotide: a **deoxyribose** sugar, a **phosphate** and a **base**. Bases pair by hydrogen bonds: **A–T** (2 bonds) and **C–G** (3 bonds).\n\n**Semi-conservative replication**:\n1. **DNA helicase** breaks hydrogen bonds and unwinds the helix.\n2. Free nucleotides pair with the exposed bases.\n3. **DNA polymerase** joins nucleotides (5′ to 3′).\n4. Each new molecule has **one old and one new strand**.",
            },
            {
              title: "Transcription and translation",
              body: "**Transcription** (nucleus): RNA polymerase copies a gene into **mRNA**. In RNA, **uracil (U)** replaces thymine.\n\n**Translation** (ribosome): the mRNA is read in **codons** (triplets). **tRNA** molecules carry specific amino acids; their **anticodons** pair with codons. Peptide bonds join amino acids into a polypeptide.\n\nThe genetic code is **universal**, **degenerate** (several codons for one amino acid) and **non-overlapping**. A **mutation** changes the base sequence and may change the protein.",
            },
          ],
          facts: [
            { name: "Base pairing", note: "A–T and C–G in DNA; A–U in RNA." },
            { name: "Semi-conservative replication", note: "Each new DNA molecule keeps one original strand." },
            { name: "Codon", note: "Three mRNA bases coding for one amino acid." },
          ],
          quiz: [
            { q: "Complementary DNA strand to ATCG:", options: ["TAGC", "UAGC", "GCTA", "ATCG"], answer: 0, why: "A–T, T–A, C–G, G–C." },
            { q: "Where does translation take place?", options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi"], answer: 1, why: "Ribosomes build proteins." },
            { q: "Which enzyme unwinds DNA?", options: ["DNA polymerase", "Helicase", "Ligase", "Amylase"], answer: 1, why: "Helicase breaks hydrogen bonds." },
            { q: "How many bases code for one amino acid?", options: ["1", "2", "3", "4"], answer: 2, why: "A triplet codon." },
          ],
          written: {
            prompt: "Describe how the base sequence of a gene is used to make a polypeptide. Include transcription and translation, and the roles of mRNA, tRNA and ribosomes.",
            outline: "Transcription: DNA unwinds; RNA polymerase builds mRNA complementary to template strand (U for T); mRNA leaves nucleus. Translation: ribosome reads codons; tRNA anticodons pair, bring specific amino acids; peptide bonds form; stop codon ends chain.",
          },
          cards: [
            ["Base in RNA instead of thymine", "Uracil."],
            ["What does degenerate mean for the code?", "More than one codon can code for the same amino acid."],
            ["Role of DNA polymerase", "Joins new nucleotides into a strand."],
          ],
        },
        {
          id: "homeostasis",
          grade: 13,
          title: "Homeostasis",
          summary: "Negative feedback, control of blood glucose and body temperature.",
          sections: [
            {
              title: "Negative feedback",
              body: "**Homeostasis** keeps the internal environment within narrow limits: temperature, blood glucose, water potential.\n\n**Negative feedback**: a change is detected by **receptors**, a **coordinator** (brain or gland) responds, and **effectors** bring the value back to the **set point**.\n\n**Blood glucose**:\n- Too high → pancreas β cells release **insulin** → liver and muscle cells take in glucose and store it as **glycogen**.\n- Too low → α cells release **glucagon** → liver breaks glycogen down to glucose.\n\n**Diabetes** (type 1: no insulin; type 2: cells respond poorly) is very common in Mauritius; diet and exercise matter.",
            },
            {
              title: "Temperature control",
              body: "The **hypothalamus** detects blood temperature.\n\n**Too hot**: sweating (evaporation cools), **vasodilation** (more blood to skin surface), hairs lie flat.\n**Too cold**: shivering (muscle respiration releases heat), **vasoconstriction**, hairs raised, less sweating.\n\nThe **kidney** also controls water balance: **ADH** from the pituitary makes collecting ducts more permeable, so more water is reabsorbed when the body is short of water.",
            },
          ],
          facts: [
            { name: "Negative feedback", note: "A change triggers a response that reverses it, back to the set point." },
            { name: "Insulin and glucagon", note: "Insulin lowers blood glucose; glucagon raises it." },
            { name: "Hypothalamus", note: "Detects blood temperature and coordinates temperature control." },
          ],
          quiz: [
            { q: "Which hormone lowers blood glucose?", options: ["Glucagon", "Adrenaline", "Insulin", "ADH"], answer: 2, why: "Insulin promotes glucose uptake." },
            { q: "Vasodilation in the skin helps to:", options: ["keep warm", "lose heat", "store glucose", "make sweat"], answer: 1, why: "More blood near the surface loses heat." },
            { q: "ADH increases:", options: ["sweating", "water reabsorption in the kidney", "insulin release", "heart rate"], answer: 1, why: "It makes collecting ducts more permeable." },
            { q: "Glycogen is stored mainly in the:", options: ["brain", "liver and muscles", "kidney", "skin"], answer: 1, why: "Liver and muscle cells store glycogen." },
          ],
          written: {
            prompt: "Describe and explain how blood glucose concentration is returned to normal after a meal rich in carbohydrates. Use the term negative feedback.",
            outline: "Glucose rises after digestion/absorption; detected by β cells of islets of Langerhans; insulin secreted into blood; liver/muscle cells take up glucose (more channel proteins), convert to glycogen, respiration increases; level falls; insulin secretion decreases: negative feedback.",
          },
          cards: [
            ["Cells that release insulin", "β cells in the islets of Langerhans (pancreas)."],
            ["Response to cold", "Shivering, vasoconstriction, hairs raised."],
            ["Define homeostasis", "Keeping the internal environment within narrow limits."],
          ],
        },
      ],
    },
    {
      id: "english",
      lessons: [
        {
          id: "gp-essay",
          grade: 12,
          title: "General Paper: planning an argumentative essay",
          summary: "Unpacking the question, building a thesis, and structuring a balanced essay with examples.",
          sections: [
            {
              title: "Unpack the question",
              body: "General Paper essays reward **relevance**, **reasoning** and **examples**.\n\n1. Underline the **key terms** and any **absolute words** (*always, only, all, never*): they invite you to qualify.\n2. Define key terms in your introduction.\n3. Decide your **thesis**: a clear, nuanced answer. *“Tourism has done more good than harm for small island states, provided its environmental costs are managed.”*\n\nA thesis that says *“it depends”* must say **on what**.",
            },
            {
              title: "Structure and examples",
              body: "- **Introduction**: context, definitions, thesis.\n- **Body**: 4–5 paragraphs. Each opens with a **topic sentence** that answers the question, develops it with reasoning, and supports it with a **specific example** (a country, a policy, an event, a statistic you are sure of).\n- Include at least one **counter-argument** and **rebut** it.\n- **Conclusion**: return to the thesis, weigh the arguments, no new points.\n\nUse a range of examples: local (Mauritius, Africa, Indian Ocean) and global. Avoid vague claims such as *“many people say”*.",
            },
          ],
          facts: [
            { name: "Thesis", note: "A clear, qualified answer to the question, stated in the introduction." },
            { name: "Topic sentence", note: "Opens each paragraph and links it directly to the question." },
            { name: "Absolute words", note: "always, only, all, never: usually invite a qualified answer." },
          ],
          quiz: [
            { q: "What should every body paragraph start with?", options: ["A quotation", "A topic sentence linked to the question", "A statistic", "A question"], answer: 1, why: "It keeps the essay relevant." },
            { q: "“Technology always improves education.” Best approach:", options: ["Agree completely", "Qualify the word always", "Ignore technology", "Write a story"], answer: 1, why: "Absolute words invite nuance." },
            { q: "Where do you state your thesis?", options: ["Only in the conclusion", "In the introduction", "In a footnote", "Nowhere"], answer: 1, why: "The reader needs your position early." },
            { q: "What should the conclusion avoid?", options: ["Restating the thesis", "Weighing arguments", "Introducing new points", "Being clear"], answer: 2, why: "No new arguments at the end." },
          ],
          written: {
            prompt: "Write a full essay plan (introduction with thesis, five paragraph topic sentences with an example each, and conclusion) for: “Small countries can have a big influence in today's world.” Then write the introduction in full.",
            outline: "Defines 'small' and 'influence'; nuanced thesis; topic sentences covering e.g. diplomacy, finance, culture/sport, climate negotiations, limits (counter-argument); specific examples (Mauritius in SADC/AU, small island states on climate); conclusion weighing; introduction well written.",
          },
          cards: [
            ["Three things a GP examiner rewards", "Relevance, reasoning, examples."],
            ["What to do with an absolute word in a question", "Qualify it: rarely is something always true."],
            ["Purpose of a counter-argument", "Show balance, then rebut it to strengthen your thesis."],
          ],
        },
        {
          id: "gp-reasoning",
          grade: 12,
          title: "Evaluating arguments and evidence",
          summary: "Spotting weak reasoning, judging sources, and common logical fallacies.",
          sections: [
            {
              title: "Judging evidence",
              body: "Ask of any source:\n- **Who** wrote it, and do they have a reason to be biased?\n- **When**: is it up to date?\n- **What evidence** is given: data, expert opinion, anecdote?\n- **Is it representative**: one example, or a large sample?\n- Does the **conclusion follow** from the evidence?\n\n**Correlation is not causation**: two things rising together does not prove one causes the other.",
            },
            {
              title: "Common fallacies",
              body: "- **Ad hominem**: attacking the person, not the argument.\n- **Straw man**: misrepresenting an argument to knock it down.\n- **False dilemma**: presenting only two options when there are more.\n- **Slippery slope**: claiming one step will inevitably lead to extreme results.\n- **Hasty generalisation**: a big conclusion from too few examples.\n- **Appeal to popularity**: it must be right because many people believe it.\n\nNaming the flaw and explaining **why** it weakens the argument earns marks in comprehension questions.",
            },
          ],
          facts: [
            { name: "Correlation vs causation", note: "Two things happening together does not prove one causes the other." },
            { name: "Ad hominem", note: "Attacking the person instead of their argument." },
            { name: "False dilemma", note: "Presenting only two options when more exist." },
          ],
          quiz: [
            { q: "“We either ban cars or accept dirty air.” This is:", options: ["straw man", "false dilemma", "ad hominem", "valid"], answer: 1, why: "Other options exist." },
            { q: "“Her plan is wrong because she is young.” This is:", options: ["ad hominem", "slippery slope", "generalisation", "causation"], answer: 0, why: "It attacks the person." },
            { q: "Ice cream sales and drownings both rise in summer. This shows:", options: ["ice cream causes drowning", "correlation, not causation", "a straw man", "nothing"], answer: 1, why: "Hot weather causes both." },
            { q: "Which question best tests a source's reliability?", options: ["Is it long?", "Who wrote it and why?", "Is it in colour?", "Is it popular?"], answer: 1, why: "Authorship and motive reveal bias." },
          ],
          written: {
            prompt: "Read this claim: “My cousin passed her exams without revising, so revising is a waste of time, and anyone who disagrees just likes making students suffer.” Identify two flaws in the reasoning, name them, and explain why each weakens the argument.",
            outline: "Hasty generalisation (one anecdote, not representative); ad hominem/straw man (attacks motives of those who disagree rather than their argument); possibly correlation/other factors. Each named and explained.",
          },
          cards: [
            ["Straw man", "Misrepresenting an argument to make it easier to attack."],
            ["Slippery slope", "Claiming one step leads inevitably to extreme results."],
            ["Five questions to judge a source", "Who? When? What evidence? Representative? Does the conclusion follow?"],
          ],
        },
        {
          id: "gp-comprehension",
          grade: 13,
          title: "Comprehension and application questions",
          summary: "Answering inference, vocabulary and application questions on a stimulus passage.",
          sections: [
            {
              title: "Question types",
              body: "- **Literal**: find and rephrase information. Use your own words.\n- **Inference**: what is implied. Support with evidence from the text.\n- **Vocabulary**: give a synonym that fits the context, in the same part of speech.\n- **Evaluation**: how convincing is the writer? Judge evidence and reasoning.\n- **Application**: *“How far do the writer's ideas apply to your own country?”*\n\nCheck the **marks**: they show how many points are expected.",
            },
            {
              title: "The application question",
              body: "This is often worth the most marks. For each idea from the passage:\n1. **State** the writer's idea briefly.\n2. **Apply** it to your country with a **specific, accurate example**.\n3. **Evaluate**: does it apply fully, partly, or not at all, and why?\n\n*The writer argues that young people are leaving rural areas. This applies partly to Mauritius: many young people move to towns such as Ebène for office jobs, but because the island is small, many commute rather than move away from their villages.*\n\nCover several ideas, and give a short overall judgement at the end.",
            },
          ],
          facts: [
            { name: "Application questions", note: "State the writer's idea, apply it with a local example, evaluate how far it fits." },
            { name: "Vocabulary questions", note: "Give a synonym that fits the context and the same word class." },
            { name: "Marks", note: "The number of marks shows how many points to make." },
          ],
          quiz: [
            { q: "An inference question asks for:", options: ["a direct quotation", "what the text implies", "a definition", "your opinion only"], answer: 1, why: "Inference means reading between the lines." },
            { q: "In an application answer you should:", options: ["only summarise the passage", "apply ideas to your country with examples and evaluate", "write a story", "avoid examples"], answer: 1, why: "Apply, give examples, evaluate." },
            { q: "A vocabulary answer must:", options: ["be a long explanation", "fit the context and word class", "be in French", "repeat the word"], answer: 1, why: "It should be able to replace the word." },
            { q: "A 4-mark question usually needs:", options: ["1 point", "about 4 points", "10 points", "no points"], answer: 1, why: "Roughly one point per mark." },
          ],
          written: {
            prompt: "A writer claims: “Small island economies are too dependent on tourism and imports to be truly independent.” In about 250 words, explain how far this applies to Mauritius.",
            outline: "States the claim; applies with accurate examples (tourism's share of jobs/income, food and fuel imports, COVID-19 tourism shock) and counter-examples (diversification: financial services, ICT, manufacturing, ocean economy; trade agreements); evaluates degree; overall judgement.",
          },
          cards: [
            ["Three steps for each application point", "State the idea, apply with an example, evaluate how far it fits."],
            ["How to answer a literal question", "Find the information and rephrase it in your own words."],
            ["Evaluation questions ask about ...", "How convincing the writer's evidence and reasoning are."],
          ],
        },
      ],
    },
  ],
};
