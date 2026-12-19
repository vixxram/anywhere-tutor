import type { HsLesson } from "../types";

// Grade 13 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g13Chemistry: HsLesson[] = [
  {
    id: "lattice-energy",
    grade: 13,
    title: "Lattice energy and Born–Haber cycles",
    summary: "What lattice energy measures, how to find it with a Born–Haber cycle, and how it links to enthalpies of solution and hydration.",
    sections: [
      {
        title: "Lattice energy and what affects it",
        body: "**Lattice energy (ΔH_latt)** is the enthalpy change when **1 mole of an ionic compound is formed from its gaseous ions** under standard conditions. It is always **exothermic** (negative).\n\nNa⁺(g) + Cl⁻(g) → NaCl(s)  ΔH_latt = −787 kJ mol⁻¹\n\nThe attraction between ions is stronger, so lattice energy is **more exothermic**, when:\n- the ions have **higher charges** (MgO ≈ −3800 kJ mol⁻¹ against NaCl −787 kJ mol⁻¹)\n- the ions are **smaller**, so their centres are closer (LiF is more exothermic than KF)\n\n**Polarisation:** a small, highly charged cation (such as Mg²⁺) distorts the electron cloud of a large anion (such as CO₃²⁻). This explains why **Group 2 carbonates and nitrates become more thermally stable down the group**: Ba²⁺ is larger, polarises the anion less, so BaCO₃ needs a higher temperature to decompose than MgCO₃."
      },
      {
        title: "Born–Haber cycles",
        body: "Lattice energy cannot be measured directly, so we use **Hess's law** in a **Born–Haber cycle**. For NaCl:\n\n| Step | ΔH / kJ mol⁻¹ |\n|---|---|\n| Atomisation of Na | +107 |\n| First ionisation energy of Na | +496 |\n| Atomisation of Cl (½Cl₂ → Cl) | +122 |\n| First electron affinity of Cl | −349 |\n| Lattice energy | ? |\n| Enthalpy of formation of NaCl | −411 |\n\nΔH_f = sum of all the other steps + ΔH_latt\n\n−411 = 107 + 496 + 122 − 349 + ΔH_latt\n\n−411 = 376 + ΔH_latt, so **ΔH_latt = −787 kJ mol⁻¹**.\n\n**Dissolving:** ΔH_sol = ΣΔH_hyd − ΔH_latt. With ΔH_hyd(Na⁺) = −406 and ΔH_hyd(Cl⁻) = −378:\n\nΔH_sol = (−406 − 378) − (−787) = **+3 kJ mol⁻¹**: salt dissolves with almost no temperature change, which you can feel in a glass of water."
      }
    ],
    facts: [
      {
        name: "Lattice energy",
        note: "Enthalpy change when 1 mol of ionic solid forms from its gaseous ions; always exothermic."
      },
      {
        name: "Factors",
        note: "Higher ionic charge and smaller ionic radius give a more exothermic lattice energy."
      },
      {
        name: "Born–Haber cycle",
        note: "ΔH_f = ΔH_at(metal) + IE + ΔH_at(non-metal) + EA + ΔH_latt (Hess's law)."
      },
      {
        name: "Enthalpy of solution",
        note: "ΔH_sol = ΣΔH_hyd(ions) − ΔH_latt."
      },
      {
        name: "Thermal stability of Group 2 carbonates",
        note: "Increases down the group because larger cations polarise the carbonate ion less."
      }
    ],
    quiz: [
      {
        q: "Which compound has the most exothermic lattice energy?",
        options: [
          "NaCl",
          "MgO",
          "KBr",
          "CsI"
        ],
        answer: 1,
        why: "Mg²⁺ and O²⁻ carry double charges and are small, so the attraction is strongest."
      },
      {
        q: "Which step in a Born–Haber cycle is usually exothermic?",
        options: [
          "Atomisation of the metal",
          "First ionisation energy",
          "Atomisation of the non-metal",
          "First electron affinity of chlorine"
        ],
        answer: 3,
        why: "Adding an electron to a Cl atom releases energy (−349 kJ mol⁻¹)."
      },
      {
        q: "ΔH_latt(KCl) = −718, ΔH_hyd(K⁺) = −322, ΔH_hyd(Cl⁻) = −378 kJ mol⁻¹. What is ΔH_sol(KCl)?",
        options: [
          "+18 kJ mol⁻¹",
          "−18 kJ mol⁻¹",
          "−1418 kJ mol⁻¹",
          "+1418 kJ mol⁻¹"
        ],
        answer: 0,
        why: "ΔH_sol = (−322 − 378) − (−718) = −700 + 718 = +18 kJ mol⁻¹."
      },
      {
        q: "Why does MgCO₃ decompose at a lower temperature than BaCO₃?",
        options: [
          "Mg is more reactive",
          "BaCO₃ has a lower lattice energy",
          "Mg²⁺ is smaller and polarises the carbonate ion more",
          "Ba²⁺ has a higher charge"
        ],
        answer: 2,
        why: "The small Mg²⁺ distorts the CO₃²⁻ electron cloud, weakening a C–O bond."
      }
    ],
    written: {
      prompt: "Use the data to construct a Born–Haber cycle and calculate the lattice energy of potassium chloride. ΔH_f(KCl) = −437; ΔH_at(K) = +89; first IE(K) = +419; ΔH_at(Cl) = +122; first EA(Cl) = −349 (all kJ mol⁻¹). Then explain whether ΔH_latt(KCl) is more or less exothermic than ΔH_latt(NaCl) = −787 kJ mol⁻¹.",
      outline: "Cycle drawn with correct species and state symbols (K(s) + ½Cl₂(g) → K(g) → K⁺(g) … → KCl(s)). Sum of steps: 89 + 419 + 122 − 349 = +281. ΔH_latt = −437 − 281 = −718 kJ mol⁻¹. Less exothermic than NaCl because K⁺ is larger than Na⁺ (same charge), so the ions are further apart and attract less strongly."
    },
    cards: [
      [
        "Define lattice energy",
        "Enthalpy change when 1 mol of ionic solid is formed from its gaseous ions."
      ],
      [
        "Two factors making lattice energy more exothermic",
        "Higher ionic charges and smaller ions."
      ],
      [
        "ΔH_sol in terms of lattice and hydration",
        "ΔH_sol = ΣΔH_hyd − ΔH_latt"
      ],
      [
        "Trend in Group 2 carbonate stability",
        "More stable down the group (less polarisation of CO₃²⁻)."
      ]
    ]
  },
  {
    id: "electrochemistry",
    grade: 13,
    title: "Electrochemistry and electrode potentials",
    summary: "Standard electrode potentials, cell e.m.f., predicting feasibility, and calculating amounts in electrolysis with the Faraday constant.",
    sections: [
      {
        title: "Electrode potentials and cells",
        body: "A **standard electrode potential (E°)** is the voltage of a half-cell measured against the **standard hydrogen electrode** (E° = 0.00 V) at **298 K, 1 mol dm⁻³ ions and 100 kPa**, using a high-resistance voltmeter and a salt bridge.\n\nHalf-equations are written as **reductions**:\n\n| Half-equation | E° / V |\n|---|---|\n| Zn²⁺ + 2e⁻ ⇌ Zn | −0.76 |\n| Cu²⁺ + 2e⁻ ⇌ Cu | +0.34 |\n| Fe³⁺ + e⁻ ⇌ Fe²⁺ | +0.77 |\n| Ag⁺ + e⁻ ⇌ Ag | +0.80 |\n\nThe **more positive** E° is the better **oxidising agent** and is where **reduction** happens (positive electrode).\n\n**E°cell = E°(positive) − E°(negative)**\n\nZinc–copper cell: E°cell = 0.34 − (−0.76) = **+1.10 V**.\n\nA reaction is **feasible** if E°cell is **positive**. It may still be slow (kinetics), and non-standard conditions change E. The **Nernst equation** shows this: E = E° + (0.059/z) log([oxidised]/[reduced]). Lowering [Cu²⁺] makes E(Cu²⁺/Cu) less positive."
      },
      {
        title: "Electrolysis and the Faraday constant",
        body: "The **Faraday constant** F = **96 500 C mol⁻¹** is the charge on one mole of electrons: **F = L × e** (Avogadro constant × charge of an electron).\n\n**Charge: Q = I × t** (amps × seconds).\n\n**Worked example:** a current of 2.00 A passes through copper(II) sulfate for 965 s.\n- Q = 2.00 × 965 = 1930 C\n- moles of electrons = 1930 ÷ 96 500 = 0.0200 mol\n- Cu²⁺ + 2e⁻ → Cu, so moles of Cu = 0.0100 mol\n- mass of Cu = 0.0100 × 63.5 = **0.635 g**\n\n**Which ion is discharged?** In aqueous solution, at the cathode the ion with the **more positive E°** is reduced (Cu²⁺ before H₂O; H₂ forms rather than Na). At the anode, concentrated Cl⁻ gives chlorine; otherwise water is oxidised to oxygen.\n\n**Fuel cells:** a hydrogen–oxygen fuel cell turns chemical energy straight into electricity; its only product is water."
      }
    ],
    facts: [
      {
        name: "Standard conditions",
        note: "298 K, 1 mol dm⁻³ ions, 100 kPa gases, measured against the standard hydrogen electrode."
      },
      {
        name: "Cell e.m.f.",
        note: "E°cell = E°(positive, reduction) − E°(negative, oxidation); positive means feasible."
      },
      {
        name: "Faraday constant",
        note: "F = 96 500 C mol⁻¹ = L × e; charge Q = I × t."
      },
      {
        name: "Nernst equation",
        note: "E = E° + (0.059/z) log([oxidised]/[reduced]) at 298 K."
      }
    ],
    quiz: [
      {
        q: "What is E°cell for a cell made from Ag⁺/Ag (+0.80 V) and Cu²⁺/Cu (+0.34 V)?",
        options: [
          "+1.14 V",
          "−0.46 V",
          "+0.80 V",
          "+0.46 V"
        ],
        answer: 3,
        why: "E°cell = 0.80 − 0.34 = +0.46 V."
      },
      {
        q: "Using the table, which species is the strongest oxidising agent?",
        options: [
          "Zn²⁺",
          "Ag⁺",
          "Cu²⁺",
          "Fe³⁺"
        ],
        answer: 1,
        why: "Ag⁺/Ag has the most positive E° (+0.80 V), so Ag⁺ is most easily reduced."
      },
      {
        q: "How many moles of electrons pass when 0.500 A flows for 1930 s?",
        options: [
          "0.0100 mol",
          "0.0200 mol",
          "965 mol",
          "0.00500 mol"
        ],
        answer: 0,
        why: "Q = 0.500 × 1930 = 965 C; 965 ÷ 96 500 = 0.0100 mol."
      },
      {
        q: "Can Fe³⁺ (E° +0.77 V) oxidise I⁻ to I₂ (E° I₂/I⁻ = +0.54 V)?",
        options: [
          "No, E°cell is −0.23 V",
          "No, iodine is a metal",
          "Yes, E°cell is +0.23 V",
          "Yes, E°cell is +1.31 V"
        ],
        answer: 2,
        why: "Fe³⁺ is reduced (more positive), I⁻ oxidised: 0.77 − 0.54 = +0.23 V, positive so feasible."
      }
    ],
    written: {
      prompt: "(a) A cell is made from a magnesium half-cell (Mg²⁺/Mg, E° = −2.37 V) and a silver half-cell (Ag⁺/Ag, E° = +0.80 V). Calculate E°cell, state which electrode is positive and write the overall equation. (b) Silver is plated onto a spoon using a current of 0.500 A for 1930 s. Calculate the mass of silver deposited (Ag = 108).",
      outline: "(a) E°cell = 0.80 − (−2.37) = +3.17 V. Silver electrode is positive (reduction). Mg + 2Ag⁺ → Mg²⁺ + 2Ag. (b) Q = 0.500 × 1930 = 965 C; moles e⁻ = 965 ÷ 96 500 = 0.0100 mol; Ag⁺ + e⁻ → Ag so 0.0100 mol Ag; mass = 0.0100 × 108 = 1.08 g. Units and working shown."
    },
    cards: [
      [
        "E°cell formula",
        "E°(positive) − E°(negative)"
      ],
      [
        "Value of the Faraday constant",
        "96 500 C mol⁻¹"
      ],
      [
        "More positive E° means…",
        "Stronger oxidising agent; reduction happens there."
      ],
      [
        "Q = ?",
        "I × t (current × time in seconds)"
      ]
    ]
  },
  {
    id: "equilibria-a2",
    grade: 13,
    title: "Acid–base equilibria and buffers",
    summary: "Calculating pH for strong and weak acids and bases, how buffers resist pH change, and solubility products.",
    sections: [
      {
        title: "pH, Kw and Ka",
        body: "**pH = −log[H⁺]**. Water ionises slightly: **Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶** at 298 K.\n\n- **Strong acid**, fully ionised: 0.010 mol dm⁻³ HCl → [H⁺] = 0.010 → **pH 2.0**\n- **Strong base**: 0.010 mol dm⁻³ NaOH → [OH⁻] = 0.010, [H⁺] = 10⁻¹⁴ ÷ 0.010 = 10⁻¹² → **pH 12.0**\n\nA **weak acid** HA ⇌ H⁺ + A⁻ is only partly ionised:\n\n**Ka = [H⁺][A⁻] ÷ [HA]**  and  **pKa = −log Ka**\n\nAssuming [H⁺] = [A⁻] and very little HA ionises: **[H⁺] = √(Ka × c)**.\n\n**Worked example:** 0.10 mol dm⁻³ acid with Ka = 1.0 × 10⁻⁵:\n[H⁺] = √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ → **pH 3.0**\n\nThe smaller Ka (the larger pKa), the weaker the acid. **Titration curves** show which indicator fits: methyl orange for a strong acid with a weak base, phenolphthalein for a weak acid with a strong base."
      },
      {
        title: "Buffers and solubility products",
        body: "A **buffer** resists changes in pH when small amounts of acid or base are added. An acidic buffer is a **weak acid plus its salt**, such as ethanoic acid with sodium ethanoate.\n\n- Add H⁺: it reacts with A⁻ → HA, so [H⁺] barely changes.\n- Add OH⁻: it reacts with HA → A⁻ + H₂O.\n\n**pH = pKa + log([A⁻] ÷ [HA])**. When [A⁻] = [HA], **pH = pKa**.\n\nBlood is buffered at about pH 7.4 by the **H₂CO₃ / HCO₃⁻** system.\n\n**Solubility product:** for a sparingly soluble salt AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq):\n\n**Ksp = [Ag⁺][Cl⁻]**\n\nIf Ksp = 1.0 × 10⁻¹⁰ mol² dm⁻⁶, the solubility is √(1.0 × 10⁻¹⁰) = **1.0 × 10⁻⁵ mol dm⁻³**.\n\n**Common ion effect:** adding NaCl raises [Cl⁻], so less AgCl can dissolve and a precipitate may form."
      }
    ],
    facts: [
      {
        name: "pH and Kw",
        note: "pH = −log[H⁺]; Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K."
      },
      {
        name: "Ka and weak acids",
        note: "Ka = [H⁺][A⁻]/[HA]; [H⁺] ≈ √(Ka × c); pKa = −log Ka."
      },
      {
        name: "Buffer equation",
        note: "pH = pKa + log([A⁻]/[HA]); a buffer is a weak acid plus its conjugate base (or weak base plus its salt)."
      },
      {
        name: "Solubility product",
        note: "Ksp is the product of ion concentrations in a saturated solution, each raised to its stoichiometric power."
      }
    ],
    quiz: [
      {
        q: "What is the pH of 0.0010 mol dm⁻³ NaOH at 298 K?",
        options: [
          "3.0",
          "11.0",
          "10.0",
          "13.0"
        ],
        answer: 1,
        why: "[OH⁻] = 10⁻³, so [H⁺] = 10⁻¹⁴ ÷ 10⁻³ = 10⁻¹¹ and pH = 11.0."
      },
      {
        q: "A buffer contains equal concentrations of a weak acid (pKa 4.8) and its sodium salt. What is its pH?",
        options: [
          "7.0",
          "9.6",
          "2.4",
          "4.8"
        ],
        answer: 3,
        why: "When [A⁻] = [HA], log 1 = 0, so pH = pKa = 4.8."
      },
      {
        q: "Which pair makes a buffer?",
        options: [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium chloride",
          "Sodium hydroxide and sodium chloride",
          "Nitric acid and water"
        ],
        answer: 0,
        why: "A buffer needs a weak acid and its conjugate base."
      },
      {
        q: "Ksp of a salt MX is 4.0 × 10⁻¹⁰ mol² dm⁻⁶. What is its solubility?",
        options: [
          "4.0 × 10⁻¹⁰ mol dm⁻³",
          "2.0 × 10⁻⁵ mol dm⁻³",
          "2.0 × 10⁻¹⁰ mol dm⁻³",
          "1.6 × 10⁻¹⁹ mol dm⁻³"
        ],
        answer: 1,
        why: "Ksp = s², so s = √(4.0 × 10⁻¹⁰) = 2.0 × 10⁻⁵ mol dm⁻³."
      }
    ],
    written: {
      prompt: "A weak acid HA has Ka = 1.0 × 10⁻⁴ mol dm⁻³. (a) Calculate the pH of a 0.010 mol dm⁻³ solution of HA. (b) Calculate the pH of a buffer containing 0.10 mol dm⁻³ HA and 0.10 mol dm⁻³ NaA. (c) Explain, with equations, how this buffer keeps its pH almost constant when a little acid or alkali is added.",
      outline: "(a) [H⁺] = √(1.0 × 10⁻⁴ × 0.010) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³; pH = 3.0. (b) pKa = 4.0; [A⁻] = [HA] so pH = 4.0. (c) Large reservoirs of HA and A⁻. Added H⁺: H⁺ + A⁻ → HA. Added OH⁻: OH⁻ + HA → A⁻ + H₂O. Ratio [A⁻]/[HA] changes only slightly, so pH barely changes."
    },
    cards: [
      [
        "[H⁺] of a weak acid",
        "√(Ka × c)"
      ],
      [
        "Value of Kw at 298 K",
        "1.0 × 10⁻¹⁴ mol² dm⁻⁶"
      ],
      [
        "Buffer pH equation",
        "pH = pKa + log([A⁻]/[HA])"
      ],
      [
        "Common ion effect",
        "Adding an ion already in equilibrium lowers the solubility of the salt."
      ]
    ]
  },
  {
    id: "entropy-gibbs",
    grade: 13,
    title: "Entropy and Gibbs free energy",
    summary: "What entropy means, how to calculate entropy changes, and how ΔG = ΔH − TΔS decides whether a reaction is feasible.",
    sections: [
      {
        title: "Entropy",
        body: "**Entropy (S)** measures the **number of ways particles and their energy can be arranged** (disorder). Units: **J K⁻¹ mol⁻¹**.\n\nEntropy **increases** when:\n- a solid melts or a liquid boils (solid < liquid < gas)\n- the number of **gas molecules increases** in a reaction\n- a solid dissolves\n- temperature rises\n\n**ΔS°reaction = ΣS°(products) − ΣS°(reactants)**\n\n**Worked example:** N₂(g) + 3H₂(g) → 2NH₃(g)\n\n| Substance | S° / J K⁻¹ mol⁻¹ |\n|---|---|\n| N₂(g) | 192 |\n| H₂(g) | 131 |\n| NH₃(g) | 193 |\n\nΔS° = 2(193) − [192 + 3(131)] = 386 − 585 = **−199 J K⁻¹ mol⁻¹**.\n\nThe value is negative: 4 moles of gas become 2, so there are fewer ways to arrange the particles."
      },
      {
        title: "Gibbs free energy and feasibility",
        body: "A reaction is **feasible** (can happen without outside energy) when the **Gibbs free energy change is negative**:\n\n**ΔG = ΔH − TΔS**\n\nUse T in kelvin and **convert ΔS to kJ** (divide by 1000) so units match ΔH.\n\n**Worked example:** CaCO₃(s) → CaO(s) + CO₂(g), ΔH = +178 kJ mol⁻¹, ΔS = +161 J K⁻¹ mol⁻¹.\n\nAt 298 K: ΔG = 178 − 298 × 0.161 = 178 − 48 = **+130 kJ mol⁻¹** → not feasible.\n\nIt becomes feasible when ΔG = 0: T = ΔH ÷ ΔS = 178 ÷ 0.161 ≈ **1106 K**.\n\n| ΔH | ΔS | Feasible? |\n|---|---|---|\n| − | + | always |\n| + | − | never |\n| − | − | at low T |\n| + | + | at high T |\n\nA negative ΔG says nothing about **rate**: diamond turning into graphite is feasible but extremely slow because the activation energy is high."
      }
    ],
    facts: [
      {
        name: "Entropy",
        note: "A measure of the number of ways particles and energy can be arranged; units J K⁻¹ mol⁻¹."
      },
      {
        name: "Entropy change",
        note: "ΔS = ΣS(products) − ΣS(reactants)."
      },
      {
        name: "Gibbs equation",
        note: "ΔG = ΔH − TΔS; reaction feasible when ΔG ≤ 0 (convert ΔS to kJ)."
      },
      {
        name: "Temperature for feasibility",
        note: "Reaction becomes feasible at T = ΔH/ΔS (when ΔG = 0)."
      }
    ],
    quiz: [
      {
        q: "Which change has a negative entropy change?",
        options: [
          "Ice melting",
          "Water boiling",
          "Steam condensing",
          "Salt dissolving"
        ],
        answer: 2,
        why: "Gas becoming liquid reduces the number of ways to arrange the particles."
      },
      {
        q: "A reaction has ΔH = +40 kJ mol⁻¹ and ΔS = +100 J K⁻¹ mol⁻¹. Above what temperature is it feasible?",
        options: [
          "0.4 K",
          "4000 K",
          "140 K",
          "400 K"
        ],
        answer: 3,
        why: "T = ΔH/ΔS = 40 ÷ 0.100 = 400 K."
      },
      {
        q: "When is a reaction with negative ΔH and negative ΔS feasible?",
        options: [
          "At low temperatures",
          "Never",
          "At high temperatures only",
          "At all temperatures"
        ],
        answer: 0,
        why: "ΔG = ΔH − TΔS: −TΔS is positive, so it stays small enough only at low T."
      },
      {
        q: "ΔH = −92 kJ mol⁻¹, ΔS = −0.20 kJ K⁻¹ mol⁻¹. What is ΔG at 300 K?",
        options: [
          "−152 kJ mol⁻¹",
          "−32 kJ mol⁻¹",
          "+32 kJ mol⁻¹",
          "−60 kJ mol⁻¹"
        ],
        answer: 1,
        why: "ΔG = −92 − 300 × (−0.20) = −92 + 60 = −32 kJ mol⁻¹."
      }
    ],
    written: {
      prompt: "For a reaction, ΔH = +50 kJ mol⁻¹ and ΔS = +200 J K⁻¹ mol⁻¹. (a) Explain what the positive ΔS suggests about the reaction. (b) Calculate ΔG at 200 K and at 300 K. (c) Find the minimum temperature at which the reaction is feasible, and explain why it might still not be observed at that temperature.",
      outline: "(a) Products more disordered, e.g. more moles of gas or a solid forming a gas. (b) ΔS = 0.200 kJ K⁻¹ mol⁻¹. At 200 K: ΔG = 50 − 40 = +10 kJ mol⁻¹ (not feasible). At 300 K: ΔG = 50 − 60 = −10 kJ mol⁻¹ (feasible). (c) T = 50 ÷ 0.200 = 250 K. It may not be seen because the activation energy is high so the rate is very slow (kinetic, not thermodynamic, control)."
    },
    cards: [
      [
        "Gibbs equation",
        "ΔG = ΔH − TΔS"
      ],
      [
        "Feasible means ΔG is…",
        "Zero or negative."
      ],
      [
        "Most common unit slip in ΔG questions",
        "Forgetting to change ΔS from J to kJ."
      ],
      [
        "Order of entropy for states",
        "Solid < liquid < gas."
      ]
    ]
  },
  {
    id: "kinetics-a2",
    grade: 13,
    title: "Rate equations and mechanisms",
    summary: "Orders of reaction, rate equations and rate constants, half-lives, and how the rate-determining step links the rate equation to a mechanism.",
    sections: [
      {
        title: "Orders and rate equations",
        body: "**Rate = k[A]ᵐ[B]ⁿ**, where m and n are the **orders** with respect to A and B and **k** is the **rate constant**. Orders are found **by experiment**, not from the equation.\n\n| Order | Doubling [A] multiplies rate by | Rate–concentration graph |\n|---|---|---|\n| 0 | 1 | horizontal line |\n| 1 | 2 | straight line through origin |\n| 2 | 4 | upward curve |\n\n**Initial rates example** for A + B → products:\n\n| Expt | [A] | [B] | Initial rate / mol dm⁻³ s⁻¹ |\n|---|---|---|---|\n| 1 | 0.10 | 0.10 | 2.0 × 10⁻⁴ |\n| 2 | 0.20 | 0.10 | 4.0 × 10⁻⁴ |\n| 3 | 0.10 | 0.20 | 8.0 × 10⁻⁴ |\n\n[A] doubles → rate doubles: **first order in A**. [B] doubles → rate × 4: **second order in B**. Rate = k[A][B]².\n\nk = 2.0 × 10⁻⁴ ÷ (0.10 × 0.10²) = **0.20 dm⁶ mol⁻² s⁻¹**. Units of k depend on overall order."
      },
      {
        title: "Half-life, mechanisms and catalysts",
        body: "For a **first-order** reaction the **half-life is constant**: the time to halve the concentration is the same however much is left. **k = 0.693 ÷ t½**. Radioactive decay is a familiar example.\n\nOn a concentration–time graph, constant half-life shows first order; a straight line falling steadily shows zero order.\n\n**Rate-determining step:** the **slowest step** in a mechanism. Only the species in (or before) this step appear in the rate equation.\n- Hydrolysis of (CH₃)₃CBr: rate = k[(CH₃)₃CBr], so the slow step involves only the halogenoalkane → **Sɴ1**.\n- Hydrolysis of CH₃CH₂Br: rate = k[CH₃CH₂Br][OH⁻] → **Sɴ2**, one step with both species.\n\n**Catalysts:**\n- **Homogeneous** (same phase): Fe²⁺/Fe³⁺ speed up the reaction of I⁻ with S₂O₈²⁻ by changing oxidation state and back.\n- **Heterogeneous** (different phase): iron in the Haber process; reactants **adsorb** on the surface, bonds weaken, products **desorb**."
      }
    ],
    facts: [
      {
        name: "Rate equation",
        note: "Rate = k[A]ᵐ[B]ⁿ; orders found by experiment; overall order = m + n."
      },
      {
        name: "First-order half-life",
        note: "Constant; k = 0.693 / t½."
      },
      {
        name: "Rate-determining step",
        note: "The slowest step of a mechanism; its species appear in the rate equation."
      },
      {
        name: "Units of k",
        note: "First order s⁻¹; second order dm³ mol⁻¹ s⁻¹; third order dm⁶ mol⁻² s⁻¹."
      }
    ],
    quiz: [
      {
        q: "Rate = k[X]². What are the units of k?",
        options: [
          "s⁻¹",
          "mol dm⁻³ s⁻¹",
          "dm³ mol⁻¹ s⁻¹",
          "dm⁶ mol⁻² s⁻¹"
        ],
        answer: 2,
        why: "k = rate ÷ [X]² = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)² = dm³ mol⁻¹ s⁻¹."
      },
      {
        q: "A first-order reaction has a half-life of 69.3 s. What is k?",
        options: [
          "0.0100 s⁻¹",
          "48.0 s⁻¹",
          "0.693 s⁻¹",
          "100 s⁻¹"
        ],
        answer: 0,
        why: "k = 0.693 ÷ 69.3 = 0.0100 s⁻¹."
      },
      {
        q: "Tripling [Y] leaves the rate unchanged. The order with respect to Y is:",
        options: [
          "1",
          "3",
          "2",
          "0"
        ],
        answer: 3,
        why: "Rate does not depend on [Y] at all, so it is zero order."
      },
      {
        q: "Rate = k[RBr] for a halogenoalkane hydrolysed by OH⁻. This suggests:",
        options: [
          "An Sɴ2 mechanism",
          "An Sɴ1 mechanism",
          "OH⁻ is in the slow step",
          "The reaction is zero order overall"
        ],
        answer: 1,
        why: "Only RBr is in the slow step: it ionises first, then OH⁻ attacks the carbocation (Sɴ1)."
      }
    ],
    written: {
      prompt: "For the reaction 2NO(g) + O₂(g) → 2NO₂(g): doubling [NO] with [O₂] fixed makes the rate four times faster; doubling [O₂] with [NO] fixed doubles the rate. When [NO] = 0.010 and [O₂] = 0.020 mol dm⁻³ the rate is 1.4 × 10⁻⁴ mol dm⁻³ s⁻¹. (a) Write the rate equation. (b) Calculate k with units. (c) Suggest whether the reaction could happen in a single step, giving a reason.",
      outline: "(a) Second order in NO, first in O₂: rate = k[NO]²[O₂]. (b) k = 1.4 × 10⁻⁴ ÷ (0.010² × 0.020) = 1.4 × 10⁻⁴ ÷ 2.0 × 10⁻⁶ = 70 dm⁶ mol⁻² s⁻¹. (c) Possible: the orders match the equation's coefficients, so a single three-particle collision fits the rate equation; but three-body collisions are rare, so a two-step mechanism with a fast first equilibrium is also consistent. Reason linked to rate equation."
    },
    cards: [
      [
        "Doubling [A] quadruples rate: order?",
        "Second order in A."
      ],
      [
        "k for first order from half-life",
        "k = 0.693 / t½"
      ],
      [
        "What is the rate-determining step?",
        "The slowest step in the mechanism."
      ],
      [
        "Heterogeneous catalysis steps",
        "Adsorption, weakening of bonds, reaction, desorption."
      ]
    ]
  },
  {
    id: "transition-elements",
    grade: 13,
    title: "Transition elements",
    summary: "What makes an element a transition element, variable oxidation states, complex ions and their shapes and colours, and redox titrations.",
    sections: [
      {
        title: "Properties and complex ions",
        body: "A **transition element** is a d-block element that forms **one or more stable ions with an incomplete d subshell**. Scandium (Sc³⁺: 3d⁰) and zinc (Zn²⁺: 3d¹⁰) are d-block but **not** transition elements.\n\nElectron configurations: **4s fills before 3d but empties first**. Fe = [Ar]3d⁶4s², so Fe²⁺ = [Ar]3d⁶ and Fe³⁺ = [Ar]3d⁵. Note Cr = [Ar]3d⁵4s¹ and Cu = [Ar]3d¹⁰4s¹.\n\n**Typical properties:** variable oxidation states, coloured compounds, catalytic activity, and forming **complex ions**.\n\nA **complex ion** is a central metal ion bonded to **ligands** by **dative (coordinate) bonds**. A ligand donates a lone pair: H₂O, NH₃, Cl⁻, CN⁻ (monodentate); ethane-1,2-diamine (bidentate); EDTA⁴⁻ (hexadentate).\n\n| Coordination number | Shape | Example |\n|---|---|---|\n| 6 | octahedral | [Cu(H₂O)₆]²⁺ |\n| 4 | tetrahedral | [CuCl₄]²⁻ |\n| 4 | square planar | cisplatin, Pt(NH₃)₂Cl₂ |\n| 2 | linear | [Ag(NH₃)₂]⁺ |\n\nComplexes can show **cis–trans** and **optical isomerism**; cisplatin, used in cancer treatment, is the cis isomer."
      },
      {
        title: "Colour, ligand exchange and redox",
        body: "**Colour:** ligands split the five d orbitals into two energy levels (ΔE). An electron absorbs visible light of energy ΔE to jump up; we see the **complementary colour**. A different ligand or oxidation state changes ΔE, so changes the colour.\n\n**Ligand exchange** (copper):\n- [Cu(H₂O)₆]²⁺ (pale blue) + excess NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ (**deep blue**)\n- [Cu(H₂O)₆]²⁺ + 4Cl⁻ (conc. HCl) → [CuCl₄]²⁻ (**yellow-green**)\n\nA more stable complex has a larger **stability constant, Kstab**. In blood, CO binds to the iron of haemoglobin more strongly than O₂.\n\n**Redox titration:** manganate(VII) oxidises iron(II), self-indicating (colourless to pale pink):\n\nMnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺\n\n**Worked example:** 25.0 cm³ of Fe²⁺ needs 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄.\n- mol MnO₄⁻ = 0.0200 × 0.0200 = 4.00 × 10⁻⁴\n- mol Fe²⁺ = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³\n- [Fe²⁺] = 2.00 × 10⁻³ ÷ 0.0250 = **0.0800 mol dm⁻³**"
      }
    ],
    facts: [
      {
        name: "Transition element",
        note: "d-block element forming one or more stable ions with an incomplete d subshell."
      },
      {
        name: "Complex ion",
        note: "Central metal ion with ligands attached by dative bonds; coordination number = number of dative bonds."
      },
      {
        name: "Colour",
        note: "d orbitals split by ligands; electrons absorb light of energy ΔE; the complementary colour is seen."
      },
      {
        name: "Manganate(VII) ratio",
        note: "MnO₄⁻ : Fe²⁺ = 1 : 5 in acid; colourless to pale pink end point."
      }
    ],
    quiz: [
      {
        q: "What is the electron configuration of Fe³⁺?",
        options: [
          "[Ar]3d³4s²",
          "[Ar]3d⁶",
          "[Ar]3d⁵",
          "[Ar]3d⁴4s¹"
        ],
        answer: 2,
        why: "Fe is [Ar]3d⁶4s²; remove the two 4s electrons first, then one 3d: [Ar]3d⁵."
      },
      {
        q: "Why is zinc not a transition element?",
        options: [
          "Its only ion, Zn²⁺, has a full 3d subshell",
          "It is not in the d-block",
          "It forms no ions",
          "It has no 4s electrons"
        ],
        answer: 0,
        why: "Zn²⁺ is [Ar]3d¹⁰: the d subshell is full, not incomplete."
      },
      {
        q: "What is the oxidation state of Cr in Cr₂O₇²⁻?",
        options: [
          "+3",
          "+7",
          "+12",
          "+6"
        ],
        answer: 3,
        why: "2Cr + 7(−2) = −2, so 2Cr = +12 and each Cr is +6."
      },
      {
        q: "What is the shape of [CuCl₄]²⁻?",
        options: [
          "Octahedral",
          "Tetrahedral",
          "Linear",
          "Trigonal planar"
        ],
        answer: 1,
        why: "Four large Cl⁻ ligands around Cu²⁺ give a tetrahedral complex."
      }
    ],
    written: {
      prompt: "An iron tablet is dissolved in dilute sulfuric acid and made up to 100 cm³. A 25.0 cm³ portion needs 12.0 cm³ of 0.0100 mol dm⁻³ KMnO₄. (a) Write the ionic equation. (b) Calculate the mass of iron in the whole tablet (Fe = 56). (c) Explain why no indicator is needed and why the acid must be sulfuric, not hydrochloric.",
      outline: "(a) MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. (b) mol MnO₄⁻ = 0.0120 × 0.0100 = 1.20 × 10⁻⁴; mol Fe²⁺ = 6.00 × 10⁻⁴ in 25.0 cm³; in 100 cm³ = 2.40 × 10⁻³ mol; mass = 2.40 × 10⁻³ × 56 = 0.134 g (134 mg). (c) MnO₄⁻ is purple and Mn²⁺ nearly colourless, so the first permanent pink shows the end point. HCl would be oxidised by MnO₄⁻ to Cl₂, using extra manganate(VII)."
    },
    cards: [
      [
        "Ligand",
        "A species that donates a lone pair to a metal ion to form a dative bond."
      ],
      [
        "[Cu(H₂O)₆]²⁺ + excess NH₃ gives…",
        "[Cu(NH₃)₄(H₂O)₂]²⁺, deep blue."
      ],
      [
        "Which electrons leave first when Fe forms an ion?",
        "The 4s electrons."
      ],
      [
        "Why are transition metal complexes coloured?",
        "Split d orbitals: electrons absorb some visible light; the rest is seen."
      ]
    ]
  },
  {
    id: "organic",
    grade: 13,
    title: "Organic chemistry: functional groups",
    summary: "Homologous series, naming, and key reactions of alkanes, alkenes, alcohols and carboxylic acids.",
    sections: [
      {
        title: "Homologous series and naming",
        body: "A **homologous series** has the same functional group and general formula; each member differs by **CH₂**.\n\n| Series | Functional group | Example |\n|---|---|---|\n| Alkanes | C–C only | ethane C₂H₆ |\n| Alkenes | C=C | ethene C₂H₄ |\n| Alcohols | –OH | ethanol C₂H₅OH |\n| Carboxylic acids | –COOH | ethanoic acid CH₃COOH |\n| Esters | –COO– | ethyl ethanoate |\n\nPrefixes for chain length: **meth** (1), **eth** (2), **prop** (3), **but** (4), **pent** (5)."
      },
      {
        title: "Key reactions",
        body: "- **Alkanes**: combustion; **free-radical substitution** with chlorine in UV light.\n- **Alkenes**: **electrophilic addition**. With bromine water: **orange → colourless** (test for C=C). With hydrogen (Ni catalyst) → alkane. With steam (H₃PO₄ catalyst) → alcohol.\n- **Alcohols**: primary alcohols are oxidised by acidified **potassium dichromate** (**orange → green**) to aldehydes then carboxylic acids.\n- **Esterification**: carboxylic acid + alcohol ⇌ ester + water (concentrated H₂SO₄ catalyst). Esters smell fruity.\n\nMauritian sugar cane molasses is **fermented** to make ethanol, used in rum and as a fuel additive."
      }
    ],
    facts: [
      {
        name: "Test for alkenes",
        note: "Bromine water decolourises (orange to colourless)."
      },
      {
        name: "Oxidation of primary alcohols",
        note: "Acidified potassium dichromate turns orange to green; gives aldehyde then carboxylic acid."
      },
      {
        name: "Esterification",
        note: "Carboxylic acid + alcohol ⇌ ester + water, with concentrated sulfuric acid."
      }
    ],
    quiz: [
      {
        q: "Formula of propane:",
        options: [
          "C₃H₆",
          "C₃H₈",
          "C₂H₆",
          "C₄H₁₀"
        ],
        answer: 1,
        why: "Alkanes are CₙH₂ₙ₊₂."
      },
      {
        q: "Bromine water with an alkene turns:",
        options: [
          "orange",
          "colourless",
          "green",
          "blue"
        ],
        answer: 1,
        why: "Addition across C=C."
      },
      {
        q: "Ethanol + ethanoic acid gives:",
        options: [
          "ethene",
          "ethyl ethanoate",
          "methanol",
          "ethane"
        ],
        answer: 1,
        why: "An ester forms."
      },
      {
        q: "Alkenes typically undergo:",
        options: [
          "electrophilic addition",
          "free-radical substitution",
          "neutralisation",
          "fermentation"
        ],
        answer: 0,
        why: "The C=C attracts electrophiles."
      }
    ],
    written: {
      prompt: "Describe how you could convert ethene into ethanoic acid in two steps. Name the reagents and conditions for each step and describe the colour change in the second step.",
      outline: "Step 1: ethene + steam, phosphoric acid catalyst, ~300 °C, ~60 atm → ethanol (hydration). Step 2: heat under reflux with excess acidified potassium dichromate(VI) → ethanoic acid; orange to green."
    },
    cards: [
      [
        "General formula of alkenes",
        "CₙH₂ₙ"
      ],
      [
        "Prefix for 4 carbons",
        "but-"
      ],
      [
        "Colour change of acidified dichromate when it oxidises",
        "Orange to green."
      ]
    ]
  },
  {
    id: "arenes",
    grade: 13,
    title: "Arenes and phenol",
    summary: "The delocalised structure of benzene, its electrophilic substitution reactions, and why phenol reacts more readily.",
    sections: [
      {
        title: "Benzene and electrophilic substitution",
        body: "**Benzene, C₆H₆**, has a ring of six carbons. Each carbon uses one p orbital; these overlap sideways to form a **delocalised π system** above and below the ring.\n\n**Evidence:**\n- All C–C bonds are the **same length** (0.139 nm), between C–C and C=C.\n- **Enthalpy of hydrogenation** is −208 kJ mol⁻¹, not the −360 kJ mol⁻¹ expected for three C=C bonds (3 × −120). Benzene is **152 kJ mol⁻¹ more stable**.\n- It does **not decolourise bromine water**.\n\nTo keep the stable ring, benzene undergoes **electrophilic substitution**, not addition.\n\n| Reaction | Reagents and conditions | Electrophile | Product |\n|---|---|---|---|\n| Nitration | conc. HNO₃ + conc. H₂SO₄, 55 °C | NO₂⁺ | nitrobenzene |\n| Bromination | Br₂ with FeBr₃ or AlBr₃ catalyst | Br⁺ | bromobenzene |\n| Friedel–Crafts alkylation | CH₃Cl with AlCl₃ | CH₃⁺ | methylbenzene |\n| Friedel–Crafts acylation | CH₃COCl with AlCl₃ | CH₃CO⁺ | phenylethanone |\n\n**Side chains:** hot alkaline KMnO₄, then acid, oxidises methylbenzene to **benzoic acid**."
      },
      {
        title: "Phenol and directing effects",
        body: "**Phenol, C₆H₅OH**: a lone pair on oxygen **overlaps with the π ring**, pushing extra electron density into it. The ring is **activated**, so phenol reacts much more easily than benzene:\n\n- **Bromine water** at room temperature, no catalyst: decolourised and a **white precipitate of 2,4,6-tribromophenol** forms.\n- Dilute HNO₃ at room temperature gives nitrophenols.\n\n**Acidity:** phenol is a weak acid, stronger than ethanol but weaker than carbonic acid. The phenoxide ion is stabilised because its negative charge spreads into the ring.\n- Phenol + NaOH → sodium phenoxide + water ✓\n- Phenol + Na₂CO₃ → no CO₂ (unlike carboxylic acids)\n\nOrder of acid strength: **ethanol < water < phenol < ethanoic acid**.\n\n**Directing effects of groups already on the ring:**\n- –OH, –NH₂, –CH₃ activate the ring and direct to the **2- and 4-positions**.\n- –NO₂ deactivates the ring and directs to the **3-position**.\n\nSo nitrating methylbenzene gives mainly 2- and 4-nitromethylbenzene."
      }
    ],
    facts: [
      {
        name: "Benzene structure",
        note: "Planar ring with a delocalised π system; equal C–C bonds; stabilised by about 152 kJ mol⁻¹."
      },
      {
        name: "Electrophilic substitution",
        note: "Typical reaction of arenes; keeps the delocalised ring; needs a catalyst to make a strong electrophile."
      },
      {
        name: "Nitration",
        note: "Conc. HNO₃ and conc. H₂SO₄ at about 55 °C; electrophile NO₂⁺."
      },
      {
        name: "Phenol",
        note: "Ring activated by O lone pair; reacts with Br₂(aq) to give white 2,4,6-tribromophenol; weak acid, reacts with NaOH but not Na₂CO₃."
      },
      {
        name: "Directing effects",
        note: "–OH, –NH₂, –CH₃ direct to 2,4-positions; –NO₂ directs to the 3-position."
      }
    ],
    quiz: [
      {
        q: "What is the electrophile in the nitration of benzene?",
        options: [
          "NO₂⁻",
          "HNO₃",
          "NO₃⁻",
          "NO₂⁺"
        ],
        answer: 3,
        why: "Conc. H₂SO₄ protonates HNO₃, which loses water to give the nitronium ion NO₂⁺."
      },
      {
        q: "Why does benzene not usually undergo addition reactions?",
        options: [
          "It has no double bonds at all",
          "Addition would destroy the stable delocalised π system",
          "It is a saturated compound",
          "It is too volatile"
        ],
        answer: 1,
        why: "Substitution keeps the delocalised ring and its extra stability."
      },
      {
        q: "Phenol reacts with which of these but ethanol does not?",
        options: [
          "Sodium hydroxide",
          "Sodium metal",
          "Oxygen",
          "Water"
        ],
        answer: 0,
        why: "Phenol is acidic enough to be neutralised by NaOH; ethanol is not."
      },
      {
        q: "Which group directs an incoming electrophile to the 3-position?",
        options: [
          "–OH",
          "–CH₃",
          "–NO₂",
          "–NH₂"
        ],
        answer: 2,
        why: "–NO₂ withdraws electron density and directs substitution to the 3-position."
      }
    ],
    written: {
      prompt: "(a) The enthalpy change for hydrogenating cyclohexene is −120 kJ mol⁻¹ and for benzene is −208 kJ mol⁻¹. Calculate the stabilisation energy of benzene and explain its origin. (b) Compare the reactions of benzene and phenol with bromine, giving conditions, products and an explanation of the difference.",
      outline: "(a) Expected for three C=C: 3 × −120 = −360 kJ mol⁻¹; actual −208; stabilisation = 360 − 208 = 152 kJ mol⁻¹. Due to delocalisation of π electrons over the ring (overlap of p orbitals). (b) Benzene: needs pure Br₂ with FeBr₃/AlBr₃ catalyst; gives bromobenzene + HBr. Phenol: bromine water, room temperature, no catalyst; decolourises, white precipitate of 2,4,6-tribromophenol + 3HBr. Explanation: O lone pair delocalises into ring, raising electron density, so ring attracts/polarises Br₂ without a catalyst."
    },
    cards: [
      [
        "Evidence for delocalisation in benzene",
        "Equal bond lengths; less exothermic hydrogenation; no reaction with bromine water."
      ],
      [
        "Friedel–Crafts catalyst",
        "AlCl₃ (a halogen carrier)."
      ],
      [
        "Phenol + bromine water",
        "White precipitate of 2,4,6-tribromophenol."
      ],
      [
        "Methylbenzene + hot alkaline KMnO₄ (then acid)",
        "Benzoic acid."
      ]
    ]
  },
  {
    id: "carbonyls-amines",
    grade: 13,
    title: "Carboxylic acids, amines and amino acids",
    summary: "Relative acidity of carboxylic acids, acyl chlorides, basicity of amines, azo dyes, amides and the behaviour of amino acids.",
    sections: [
      {
        title: "Carboxylic acids and acyl chlorides",
        body: "**Acid strength:** electron-withdrawing groups (such as Cl) pull electron density from the –COO⁻ group, spreading its charge and **stabilising the anion**, so the acid is **stronger**.\n\n| Acid | pKa (approx.) |\n|---|---|\n| CH₃COOH | 4.8 |\n| ClCH₂COOH | 2.9 |\n| Cl₂CHCOOH | 1.3 |\n| Cl₃CCOOH | 0.7 |\n\n**Acyl chlorides (RCOCl)** are made from a carboxylic acid with **SOCl₂, PCl₅ or PCl₃**. They are very reactive because the carbonyl carbon is attached to two electronegative atoms (O and Cl). Reactions are **nucleophilic addition–elimination**, releasing HCl:\n\n- + water → carboxylic acid (steamy fumes, fast at room temperature)\n- + alcohol → **ester** (faster and more complete than using the acid)\n- + phenol → phenyl ester (phenol does not react well with acids)\n- + ammonia → **amide**; + amine → substituted amide\n\nChloroalkanes hydrolyse slowly and chlorobenzene hardly at all, so acyl chlorides are the most easily hydrolysed of the three."
      },
      {
        title: "Amines, azo dyes and amino acids",
        body: "**Amines are bases**: the nitrogen lone pair accepts H⁺.\n\n**Base strength: phenylamine < ammonia < ethylamine**\n- Ethyl group pushes electrons onto N: lone pair more available.\n- In phenylamine the lone pair is **delocalised into the ring**: less available.\n\n**Making phenylamine:** reduce nitrobenzene with **tin and conc. HCl**, then add NaOH.\n\n**Azo dyes:** phenylamine + HNO₂ (NaNO₂ + HCl) **below 10 °C** gives a **diazonium salt**; this couples with phenol in alkali to give a coloured **azo compound** (–N=N–). Above 10 °C the diazonium ion decomposes, giving N₂.\n\n**Amides** are hydrolysed by heating with acid or alkali; they are **not basic** because the lone pair is delocalised onto the C=O.\n\n**Amino acids** exist as **zwitterions**, H₃N⁺–CHR–COO⁻, giving high melting points. At low pH they are cations; at high pH, anions. At the **isoelectric point** the net charge is zero. **Electrophoresis** separates amino acids by charge: at a given pH, cations move to the negative electrode.\n\nTwo amino acids join by a **peptide (amide) bond**, releasing water."
      }
    ],
    facts: [
      {
        name: "Acid strength",
        note: "Electron-withdrawing groups (e.g. Cl) stabilise the carboxylate ion and strengthen the acid."
      },
      {
        name: "Acyl chlorides",
        note: "Made with SOCl₂/PCl₅/PCl₃; react with water, alcohols, phenols, ammonia and amines by addition–elimination, giving HCl."
      },
      {
        name: "Base strength",
        note: "Phenylamine < ammonia < ethylamine, depending on availability of the N lone pair."
      },
      {
        name: "Azo coupling",
        note: "Phenylamine + HNO₂ below 10 °C → diazonium salt; couple with alkaline phenol → azo dye."
      },
      {
        name: "Zwitterion",
        note: "Amino acid form H₃N⁺–CHR–COO⁻; net charge zero at the isoelectric point."
      }
    ],
    quiz: [
      {
        q: "Which is the strongest acid?",
        options: [
          "CH₃COOH",
          "ClCH₂COOH",
          "Cl₂CHCOOH",
          "Cl₃CCOOH"
        ],
        answer: 3,
        why: "Three electron-withdrawing Cl atoms stabilise the anion most."
      },
      {
        q: "Which is the strongest base?",
        options: [
          "Ethylamine",
          "Ammonia",
          "Phenylamine",
          "Ethanamide"
        ],
        answer: 0,
        why: "The ethyl group donates electron density, making the N lone pair most available."
      },
      {
        q: "Why must diazotisation be done below 10 °C?",
        options: [
          "To speed up the reaction",
          "The diazonium salt decomposes at higher temperatures",
          "Nitrous acid freezes above 10 °C",
          "To make phenylamine more basic"
        ],
        answer: 1,
        why: "Above about 10 °C the diazonium ion breaks down, releasing nitrogen gas."
      },
      {
        q: "Ethanoyl chloride reacts with ethanol to give:",
        options: [
          "ethanoic acid and chloroethane",
          "ethanamide and HCl",
          "ethyl ethanoate and HCl",
          "ethanal and HCl"
        ],
        answer: 2,
        why: "An acyl chloride and an alcohol form an ester, releasing hydrogen chloride."
      }
    ],
    written: {
      prompt: "(a) Explain the order of base strength: phenylamine < ammonia < ethylamine. (b) Describe, with reagents and conditions, how phenylamine is turned into an azo dye. (c) Glycine, H₂NCH₂COOH, melts at a much higher temperature than most molecules of similar size. Explain why, and state the form it takes in a solution of pH 1.",
      outline: "(a) Basicity depends on lone pair availability on N. Ethyl group is electron-donating, increasing availability. In phenylamine, lone pair delocalised into the benzene ring, less available. (b) NaNO₂ + HCl (gives HNO₂), below 10 °C → benzenediazonium chloride; add to phenol in NaOH(aq) → yellow-orange azo compound (–N=N– link). (c) Exists as zwitterion H₃N⁺CH₂COO⁻: strong ionic attractions between ions need much energy to break. At pH 1: H₃N⁺CH₂COOH (cation)."
    },
    cards: [
      [
        "Reagents to make an acyl chloride",
        "SOCl₂, PCl₅ or PCl₃."
      ],
      [
        "Why is phenylamine a weak base?",
        "N lone pair is delocalised into the ring."
      ],
      [
        "Functional group in an azo dye",
        "–N=N– (azo group)."
      ],
      [
        "Isoelectric point",
        "The pH at which an amino acid has no net charge."
      ]
    ]
  },
  {
    id: "polymerisation-a2",
    grade: 13,
    title: "Polymerisation",
    summary: "Addition and condensation polymers, polyesters and polyamides, how to find monomers from a polymer, and what happens to plastics after use.",
    sections: [
      {
        title: "Condensation polymers",
        body: "**Addition polymers** (poly(ethene), PVC) form from alkenes with no other product. **Condensation polymers** form when monomers with **two functional groups** join and a small molecule (**H₂O or HCl**) is lost at each link.\n\n**Polyesters:** a **diol** + a **dicarboxylic acid** (or diacyl chloride). Example: PET from ethane-1,2-diol and benzene-1,4-dicarboxylic acid, used in drink bottles and clothing fibres.\n\n**Polyamides:** a **diamine** + a **dicarboxylic acid** (or diacyl chloride).\n- **Nylon-6,6**: hexane-1,6-diamine + hexanedioic acid. Repeat unit –NH(CH₂)₆NHCO(CH₂)₄CO–, formula C₁₂H₂₂N₂O₂, **Mr = 226**.\n- **Kevlar**: aromatic polyamide; rigid chains held by hydrogen bonds make it very strong, used in protective vests and ropes.\n\n**Proteins** are natural polyamides: amino acids joined by **peptide bonds**.\n\n**One monomer or two?** A single monomer with both groups (such as an amino acid or a hydroxy acid like lactic acid) can also make a condensation polymer, e.g. poly(lactic acid)."
      },
      {
        title: "Spotting monomers and degradability",
        body: "**Working back to the monomers:**\n1. Find the **linking group**: ester –COO– or amide –CONH–.\n2. Break it and add back **water**: C=O side gets –OH, the O or N side gets –H.\n3. For addition polymers, the two main-chain carbons of the repeat unit become a **C=C**.\n\n| Polymer type | Link | Broken down by |\n|---|---|---|\n| poly(alkene) | C–C only | not hydrolysed; very slow to break down |\n| polyester | –COO– | acid or alkali hydrolysis |\n| polyamide | –CONH– | acid or alkali hydrolysis |\n\n**Poly(alkenes)** are non-polar with strong C–C and C–H bonds, so they are **not biodegradable** and can last for centuries; burning them can release toxic gases (HCl from PVC). **Polyesters and polyamides** can be hydrolysed, and some, like poly(lactic acid), are **biodegradable**. Some polymers containing C=O groups are **photodegradable**: they absorb light energy and their bonds break.\n\nLike many countries, Mauritius has placed limits on single-use plastic bags, because poly(alkene) litter builds up on beaches and in lagoons."
      }
    ],
    facts: [
      {
        name: "Condensation polymerisation",
        note: "Monomers with two functional groups join, losing a small molecule (H₂O or HCl) at each link."
      },
      {
        name: "Polyester",
        note: "Diol + dicarboxylic acid (or diacyl chloride); ester link –COO–; e.g. PET."
      },
      {
        name: "Polyamide",
        note: "Diamine + dicarboxylic acid (or diacyl chloride); amide link –CONH–; e.g. nylon-6,6, Kevlar, proteins."
      },
      {
        name: "Degradability",
        note: "Polyesters and polyamides can be hydrolysed; poly(alkenes) are inert and non-biodegradable."
      }
    ],
    quiz: [
      {
        q: "Which pair of monomers makes a polyamide?",
        options: [
          "A diol and a dicarboxylic acid",
          "Two alkenes",
          "A diamine and a dicarboxylic acid",
          "A diol and a diamine"
        ],
        answer: 2,
        why: "–NH₂ and –COOH groups react to form amide links."
      },
      {
        q: "What small molecule is lost when a diol and a diacyl chloride polymerise?",
        options: [
          "H₂O",
          "HCl",
          "CO₂",
          "NH₃"
        ],
        answer: 1,
        why: "The –OH and –COCl groups join and release hydrogen chloride."
      },
      {
        q: "Why is poly(ethene) not biodegradable?",
        options: [
          "It contains ester links",
          "It is an amide",
          "It dissolves in water",
          "It has only non-polar C–C and C–H bonds that are not hydrolysed"
        ],
        answer: 3,
        why: "There are no polar links for water or enzymes to attack."
      },
      {
        q: "Hydrolysing a polyester with sodium hydroxide gives:",
        options: [
          "a diol and the salt of a dicarboxylic acid",
          "two alkenes",
          "a diamine and a diol",
          "carbon dioxide and water"
        ],
        answer: 0,
        why: "Alkaline hydrolysis breaks ester links, giving the diol and the dicarboxylate salt."
      }
    ],
    written: {
      prompt: "Nylon-6,6 is made from hexane-1,6-diamine, H₂N(CH₂)₆NH₂, and hexanedioic acid, HOOC(CH₂)₄COOH. (a) Draw or write the repeat unit and name the link. (b) Calculate the Mr of the repeat unit (C = 12, H = 1, N = 14, O = 16). (c) A nylon chain contains 500 repeat units. How many water molecules were released in making it (ignore the chain ends)? (d) Explain why nylon can be broken down by hot acid but poly(propene) cannot.",
      outline: "(a) –NH(CH₂)₆NH–CO(CH₂)₄CO–, amide (peptide) link drawn as –CONH–. (b) C₁₂H₂₂N₂O₂: 144 + 22 + 28 + 32 = 226. (c) Two amide links per repeat unit, each releasing one H₂O: 1000 water molecules (accept 999 if chain ends counted). (d) Amide link is polar and can be hydrolysed by acid (H⁺/H₂O), giving back the monomers (diamine as its salt); poly(propene) has only C–C and C–H bonds, non-polar, not hydrolysed."
    },
    cards: [
      [
        "Link in a polyester",
        "Ester, –COO–."
      ],
      [
        "Monomers of nylon-6,6",
        "Hexane-1,6-diamine and hexanedioic acid."
      ],
      [
        "Addition vs condensation",
        "Addition: only the polymer forms. Condensation: a small molecule is also lost."
      ],
      [
        "A natural polyamide",
        "A protein."
      ]
    ]
  },
  {
    id: "organic-synthesis",
    grade: 13,
    title: "Organic synthesis and NMR",
    summary: "Planning multi-step routes, separating products by chromatography, and identifying structures with proton and carbon-13 NMR.",
    sections: [
      {
        title: "Planning a synthesis and chromatography",
        body: "Organic synthesis links reactions you already know. Learn the key **conversions**:\n\n| From | To | Reagent and conditions |\n|---|---|---|\n| halogenoalkane | alcohol | NaOH(aq), heat under reflux |\n| halogenoalkane | nitrile (adds 1 C) | KCN in ethanol, reflux |\n| nitrile | carboxylic acid | dilute HCl, reflux |\n| nitrile | amine | H₂ with Ni, or LiAlH₄ |\n| primary alcohol | carboxylic acid | K₂Cr₂O₇ / H⁺, reflux |\n| aldehyde/ketone | hydroxynitrile | HCN with KCN catalyst |\n| carboxylic acid | acyl chloride | SOCl₂ |\n\n**Worked route:** bromoethane → propanoic acid (one more carbon): KCN in ethanol gives CH₃CH₂CN; acid hydrolysis gives CH₃CH₂COOH.\n\n**Chiral drugs:** a molecule with a carbon attached to four different groups has two **optical isomers**. Often only one is effective, so making a **single isomer** reduces side effects and doses.\n\n**Chromatography:** in thin-layer chromatography, **Rf = distance moved by spot ÷ distance moved by solvent front**. A spot moving 3.0 cm with a solvent front at 7.5 cm has Rf = **0.40**. Gas chromatography separates by retention time; peak areas give the proportions."
      },
      {
        title: "NMR spectroscopy",
        body: "**¹³C NMR:** the number of peaks = the number of **different carbon environments**. Propan-1-ol has 3; propan-2-ol has **2** (the two CH₃ carbons are identical).\n\n**¹H (proton) NMR** gives three kinds of information:\n1. **Chemical shift (δ, ppm)**: the type of environment, e.g. CH₃ next to C=O about 2.1; –O–CH₂– about 3.5–4.2; aromatic H about 7.\n2. **Peak area (integration)**: the relative number of H atoms.\n3. **Splitting (n + 1 rule)**: a peak is split into n + 1 lines by n H atoms on the **neighbouring carbon**.\n\n**Ethanol, CH₃CH₂OH:**\n| Group | δ / ppm | Area | Splitting |\n|---|---|---|---|\n| CH₃ | 1.2 | 3 | triplet (next to CH₂) |\n| CH₂ | 3.7 | 2 | quartet (next to CH₃) |\n| OH | variable | 1 | singlet |\n\n**D₂O shake:** adding D₂O swaps O–H and N–H protons for deuterium, so their peak **disappears**: this identifies –OH and –NH groups.\n\nTMS, Si(CH₃)₄, is the reference (δ = 0) and solvents such as CDCl₃ contain no ¹H."
      }
    ],
    facts: [
      {
        name: "Increasing the carbon chain",
        note: "Halogenoalkane + KCN in ethanol → nitrile; then hydrolyse to acid or reduce to amine."
      },
      {
        name: "Rf value",
        note: "Rf = distance moved by spot ÷ distance moved by solvent front."
      },
      {
        name: "n + 1 rule",
        note: "A ¹H NMR peak is split into n + 1 lines by n protons on adjacent carbon atoms."
      },
      {
        name: "D₂O shake",
        note: "O–H and N–H peaks disappear when D₂O is added."
      },
      {
        name: "¹³C NMR",
        note: "Number of peaks equals number of different carbon environments."
      }
    ],
    quiz: [
      {
        q: "How many peaks are in the ¹³C NMR spectrum of propanone, CH₃COCH₃?",
        options: [
          "3",
          "2",
          "1",
          "4"
        ],
        answer: 1,
        why: "The two CH₃ carbons are equivalent; the C=O carbon is the other environment."
      },
      {
        q: "A CH₂ group is next to a CH₃ group and nothing else with H. Its ¹H peak is a:",
        options: [
          "doublet",
          "triplet",
          "singlet",
          "quartet"
        ],
        answer: 3,
        why: "Three neighbouring H atoms: 3 + 1 = 4 lines, a quartet."
      },
      {
        q: "A spot moves 2.4 cm when the solvent front has moved 8.0 cm. What is its Rf?",
        options: [
          "0.30",
          "3.3",
          "0.24",
          "5.6"
        ],
        answer: 0,
        why: "Rf = 2.4 ÷ 8.0 = 0.30."
      },
      {
        q: "Which reagent converts CH₃CH₂Br into CH₃CH₂CN?",
        options: [
          "HCN alone",
          "NaOH(aq)",
          "KCN in ethanol",
          "NH₃ in ethanol"
        ],
        answer: 2,
        why: "Cyanide ion substitutes for bromine when heated under reflux in ethanol."
      }
    ],
    written: {
      prompt: "Compound Q, C₄H₈O₂, is a sweet-smelling liquid. Its ¹H NMR spectrum shows: δ 1.3 (triplet, area 3), δ 2.0 (singlet, area 3), δ 4.1 (quartet, area 2). Nothing changes when D₂O is added. (a) Deduce the structure of Q, explaining each peak. (b) Suggest a two-step route to make Q from ethanol as the only organic starting material, with reagents and conditions.",
      outline: "(a) No O–H (D₂O no change). Singlet area 3 at 2.0: CH₃ next to C=O with no H neighbours. Quartet area 2 at 4.1: CH₂ next to O and next to CH₃. Triplet area 3 at 1.3: CH₃ next to CH₂. Q = CH₃COOCH₂CH₃, ethyl ethanoate (an ester, sweet smell). (b) Oxidise some ethanol to ethanoic acid with acidified K₂Cr₂O₇ under reflux; then react ethanoic acid with ethanol and a conc. H₂SO₄ catalyst, warm (or convert acid to ethanoyl chloride with SOCl₂ then add ethanol)."
    },
    cards: [
      [
        "Reference compound in NMR",
        "TMS, Si(CH₃)₄, δ = 0."
      ],
      [
        "Three pieces of information from ¹H NMR",
        "Chemical shift, peak area, splitting."
      ],
      [
        "How to add one carbon to a chain",
        "Substitute with KCN in ethanol to make a nitrile."
      ],
      [
        "Why make single-isomer chiral drugs?",
        "Only one isomer may work; fewer side effects and smaller doses."
      ]
    ]
  },
  {
    id: "revision-a2-chemistry",
    grade: 13,
    title: "A Level Chemistry revision",
    summary: "Bringing the A Level topics together: the key equations, the links between topics and how to approach the structured papers.",
    sections: [
      {
        title: "The core equations and links",
        body: "The A Level papers test AS and A2 content together, so revise both. Keep one page of the **must-know equations**:\n\n| Topic | Equation |\n|---|---|\n| Energetics | ΔH_f = steps of Born–Haber cycle + ΔH_latt |\n| Entropy | ΔG = ΔH − TΔS (ΔS in kJ) |\n| Electrochemistry | E°cell = E°(+) − E°(−); Q = It; F = Le |\n| Acids | pH = −log[H⁺]; Ka = [H⁺][A⁻]/[HA]; Kw = 10⁻¹⁴ |\n| Buffers | pH = pKa + log([A⁻]/[HA]) |\n| Kinetics | rate = k[A]ᵐ[B]ⁿ; k = 0.693/t½ |\n\n**Links examiners like:**\n- **Feasibility three ways:** E°cell > 0, ΔG < 0 and a large K all mean the products are favoured; none says anything about **rate**.\n- **Lone pairs** explain base strength of amines, the reactivity of phenol, ligands in complexes and nucleophiles in mechanisms.\n- **Delocalisation** explains benzene's stability, phenol's acidity, the weak basicity of phenylamine and amide behaviour."
      },
      {
        title: "Exam technique",
        body: "**Calculations:**\n- Write the equation first, substitute, then give the answer with **units** and sensible **significant figures** (match the data).\n- Carry full values through and round only at the end.\n- Check sign conventions: lattice energy and electron affinity negative; ionisation energy positive.\n\n**Organic questions:**\n- Give **reagents and conditions** for every step (e.g. \"KCN in ethanol, heat under reflux\").\n- In mechanisms, curly arrows start from a **lone pair or a bond** and point to where the electrons go; show partial charges and lone pairs.\n- In NMR questions, account for **every peak**: shift, area and splitting.\n\n**Explanations:** use the command word. *State* needs a fact; *explain* needs a reason; *suggest* means apply ideas to something unfamiliar.\n\n**Weekly plan for the last eight weeks:** one physical, one inorganic and one organic topic each week; one timed past-style paper; mark it with the published mark scheme; list each lost mark and re-teach that point to a family member."
      }
    ],
    facts: [
      {
        name: "Feasibility",
        note: "E°cell > 0 and ΔG < 0 both mean feasible; neither predicts rate."
      },
      {
        name: "Significant figures",
        note: "Give answers to the same number of significant figures as the least precise data."
      },
      {
        name: "Organic answers",
        note: "Always state reagents and conditions; curly arrows from lone pairs or bonds."
      },
      {
        name: "Command words",
        note: "State: fact only; explain: give reasons; suggest: apply knowledge to a new situation."
      }
    ],
    quiz: [
      {
        q: "Which value tells you a reaction will be fast?",
        options: [
          "A negative ΔG",
          "A positive E°cell",
          "A large Kc",
          "None of these"
        ],
        answer: 3,
        why: "ΔG, E°cell and K describe feasibility and position, not rate; rate depends on activation energy."
      },
      {
        q: "A first-order reaction has k = 0.0231 min⁻¹. What is its half-life?",
        options: [
          "30 min",
          "0.016 min",
          "3.0 min",
          "43 min"
        ],
        answer: 0,
        why: "t½ = 0.693 ÷ 0.0231 = 30 min."
      },
      {
        q: "Which explains why phenylamine is a weaker base than ammonia?",
        options: [
          "It has a higher Mr",
          "The N lone pair is delocalised into the ring",
          "It is not soluble in water",
          "Benzene donates electrons"
        ],
        answer: 1,
        why: "Delocalisation makes the lone pair less available to accept H⁺."
      },
      {
        q: "A buffer has [A⁻] = 0.20 and [HA] = 0.020 mol dm⁻³, pKa = 4.2. What is its pH?",
        options: [
          "3.2",
          "4.2",
          "5.2",
          "4.4"
        ],
        answer: 2,
        why: "pH = 4.2 + log(0.20/0.020) = 4.2 + log 10 = 5.2."
      }
    ],
    written: {
      prompt: "A student says: \"The reaction 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ is feasible, so it must happen quickly.\" (a) Using E°(Fe³⁺/Fe²⁺) = +0.77 V and E°(I₂/I⁻) = +0.54 V, show that the reaction is feasible. (b) Calculate ΔG° using ΔG° = −nFE°cell, where n = 2 and F = 96 500 C mol⁻¹. (c) Explain why the student's statement is wrong and how a catalyst could speed up a related reaction.",
      outline: "(a) E°cell = 0.77 − 0.54 = +0.23 V, positive so feasible. (b) ΔG° = −2 × 96 500 × 0.23 = −44 390 J mol⁻¹ ≈ −44.4 kJ mol⁻¹ (negative, consistent). (c) Feasibility (thermodynamics) says nothing about rate (kinetics); a high activation energy could make it slow. Fe²⁺/Fe³⁺ catalyse I⁻ + S₂O₈²⁻ (homogeneous catalysis): Fe³⁺ oxidises I⁻, Fe²⁺ is reoxidised by S₂O₈²⁻, giving two steps between oppositely charged ions with lower Ea."
    },
    cards: [
      [
        "ΔG from E°cell",
        "ΔG° = −nFE°cell"
      ],
      [
        "Rate vs feasibility",
        "Feasibility from ΔG or E°; rate from activation energy."
      ],
      [
        "Three effects of delocalisation",
        "Benzene stability, phenol acidity, weak basicity of phenylamine."
      ],
      [
        "Always give with an organic step",
        "Reagents and conditions."
      ]
    ]
  }
];
