import type { HsLesson } from "../types";

// Grade 13 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g13Chemistry: HsLesson[] = [
  {
    "id": "lattice-energy",
    "grade": 13,
    "title": "Lattice energy and Born–Haber cycles",
    "summary": "What lattice energy measures, how to find it with a Born–Haber cycle, and how it links to enthalpies of solution and hydration.",
    "sections": [
      {
        "title": "Lattice energy and what affects it",
        "body": "**Lattice energy (ΔH_latt)** is the enthalpy change when **1 mole of an ionic compound is formed from its gaseous ions** under standard conditions. It is always **exothermic** (negative).\n\nNa⁺(g) + Cl⁻(g) → NaCl(s)  ΔH_latt = −787 kJ mol⁻¹\n\nThe attraction between ions is stronger, so lattice energy is **more exothermic**, when:\n- the ions have **higher charges** (MgO ≈ −3800 kJ mol⁻¹ against NaCl −787 kJ mol⁻¹)\n- the ions are **smaller**, so their centres are closer (LiF is more exothermic than KF)\n\n**Polarisation:** a small, highly charged cation (such as Mg²⁺) distorts the electron cloud of a large anion (such as CO₃²⁻). This explains why **Group 2 carbonates and nitrates become more thermally stable down the group**: Ba²⁺ is larger, polarises the anion less, so BaCO₃ needs a higher temperature to decompose than MgCO₃."
      },
      {
        "title": "Born–Haber cycles",
        "body": "Lattice energy cannot be measured directly, so we use **Hess's law** in a **Born–Haber cycle**. For NaCl:\n\n| Step | ΔH / kJ mol⁻¹ |\n|---|---|\n| Atomisation of Na | +107 |\n| First ionisation energy of Na | +496 |\n| Atomisation of Cl (½Cl₂ → Cl) | +122 |\n| First electron affinity of Cl | −349 |\n| Lattice energy | ? |\n| Enthalpy of formation of NaCl | −411 |\n\nΔH_f = sum of all the other steps + ΔH_latt\n\n−411 = 107 + 496 + 122 − 349 + ΔH_latt\n\n−411 = 376 + ΔH_latt, so **ΔH_latt = −787 kJ mol⁻¹**.\n\n**Dissolving:** ΔH_sol = ΣΔH_hyd − ΔH_latt. With ΔH_hyd(Na⁺) = −406 and ΔH_hyd(Cl⁻) = −378:\n\nΔH_sol = (−406 − 378) − (−787) = **+3 kJ mol⁻¹**: salt dissolves with almost no temperature change, which you can feel in a glass of water."
      },
      {
        "title": "Hydration, solubility and trends",
        "body": "The **enthalpy change of hydration (ΔH_hyd)** is the enthalpy change when **1 mole of gaseous ions dissolves in water** to give an infinitely dilute solution:\n\nMg²⁺(g) + aq → Mg²⁺(aq)  ΔH_hyd = −1920 kJ mol⁻¹\n\nIt is always **exothermic**, because water molecules are attracted to the ion: the δ− oxygen points towards a cation, the δ+ hydrogens point towards an anion. Hydration is **more exothermic** for ions that are **smaller** and **more highly charged** (higher **charge density**).\n\nThe **enthalpy change of solution (ΔH_sol)** is the enthalpy change when 1 mole of solid dissolves in water. A small energy cycle links the three quantities:\n\n**ΔH_sol = ΣΔH_hyd(ions) − ΔH_latt**\n\nBreaking the lattice costs energy equal to −ΔH_latt; hydrating the ions gives energy back. Whether a salt dissolves with warming or cooling depends on which is larger. (Solubility also depends on entropy, which you meet in the Gibbs lesson.)\n\n**Group 2 trends explained:**\n\n| Compound type | Trend down the group | Reason |\n|---|---|---|\n| Sulfates | **less soluble** (BaSO₄ almost insoluble) | the anion is large, so lattice energy changes little; hydration of the cation becomes much less exothermic |\n| Hydroxides | **more soluble** | the small OH⁻ means lattice energy falls a lot as the cation grows, faster than hydration falls |\n| Carbonates and nitrates | **more thermally stable** | larger cation, less polarisation of the anion |\n\n**Second electron affinity:** for oxide and sulfide ions a second electron must be added, e.g. O⁻(g) + e⁻ → O²⁻(g), ΔH = +798 kJ mol⁻¹. It is **endothermic** because the electron is being forced onto an ion that is already negative, and they repel."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: lattice energy of magnesium oxide**\n\nData (kJ mol⁻¹): ΔH_f(MgO) = −602; ΔH_at(Mg) = +148; 1st IE(Mg) = +738; 2nd IE(Mg) = +1451; ΔH_at(O) (½O₂ → O) = +249; 1st EA(O) = −141; 2nd EA(O) = +798.\n\n1. Route from elements to gaseous ions: Mg(s) → Mg(g) → Mg⁺(g) → Mg²⁺(g), and ½O₂(g) → O(g) → O⁻(g) → O²⁻(g).\n2. Add these steps: 148 + 738 + 1451 + 249 − 141 + 798 = **+3243 kJ mol⁻¹**.\n3. Hess's law: ΔH_f = (sum of steps) + ΔH_latt, so ΔH_latt = −602 − 3243 = **−3845 kJ mol⁻¹**.\n\nBoth ions carry a 2 charge, which is why this is about five times more exothermic than NaCl.\n\n**Example 2: lattice energy of calcium chloride, CaCl₂**\n\nData (kJ mol⁻¹): ΔH_f = −796; ΔH_at(Ca) = +178; 1st IE = +590; 2nd IE = +1145; ΔH_at(Cl) = +122; EA(Cl) = −349.\n\n- There are **two** chlorine atoms, so use 2 × 122 = +244 and 2 × (−349) = −698.\n- Sum of steps = 178 + 590 + 1145 + 244 − 698 = **+1459 kJ mol⁻¹**.\n- ΔH_latt = −796 − 1459 = **−2255 kJ mol⁻¹**.\n\n**Example 3: finding a hydration enthalpy**\n\nΔH_sol(NaCl) = +3, ΔH_latt(NaCl) = −787 and ΔH_hyd(Na⁺) = −406 kJ mol⁻¹. Find ΔH_hyd(Cl⁻).\n\n+3 = (−406 + x) − (−787) → +3 = x + 381 → **x = −378 kJ mol⁻¹**.\n\n**Example 4: is dissolving exothermic?**\n\nMgCl₂: ΔH_latt = −2526, ΔH_hyd(Mg²⁺) = −1920, ΔH_hyd(Cl⁻) = −378.\n\nΔH_sol = [−1920 + 2(−378)] − (−2526) = −2676 + 2526 = **−150 kJ mol⁻¹**: the solution warms up noticeably."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to multiply by the formula.** In CaCl₂ or MgCl₂ there are two chloride ions: double the atomisation, the electron affinity and the hydration enthalpy of Cl⁻.\n- **Using ΔH_at of Cl₂ instead of Cl.** Atomisation makes **1 mole of gaseous atoms**, so it is ½Cl₂ → Cl, not Cl₂ → 2Cl.\n- **Leaving out the second ionisation energy** for Mg²⁺ or Ca²⁺, or the second electron affinity for O²⁻.\n- **Sign slips.** Lattice energy and hydration enthalpies are negative; ionisation energies and atomisation are positive; 1st EA is usually negative but 2nd EA is positive. Write the sign in front of every number.\n- **Mixing up the direction of lattice energy.** In this course lattice energy means *forming* the solid from gaseous ions (exothermic). If a question defines it the other way, follow the question.\n- **Saying \"bigger ions have stronger bonds\".** It is the opposite: smaller ions get closer, so the attraction is stronger."
      },
      {
        "title": "Exam tips",
        "body": "- Draw Born–Haber cycles with **energy going up for endothermic steps** and down for exothermic steps, and label every species with **state symbols**.\n- Put electrons in the right places: after ionisation write Na⁺(g) + e⁻; after electron affinity the electron disappears.\n- When asked to **explain a trend**, always name both factors: **ionic charge** and **ionic radius** (distance between ion centres).\n- For solubility trends in Group 2, compare **how fast** lattice energy and hydration enthalpy change down the group; one sentence on each wins the marks.\n- Show the Hess's law line in words first (\"ΔH_f = sum of steps + ΔH_latt\") before substituting numbers."
      }
    ],
    "facts": [
      {
        "name": "Lattice energy",
        "note": "Enthalpy change when 1 mol of ionic solid forms from its gaseous ions; always exothermic."
      },
      {
        "name": "Factors",
        "note": "Higher ionic charge and smaller ionic radius give a more exothermic lattice energy."
      },
      {
        "name": "Born–Haber cycle",
        "note": "ΔH_f = ΔH_at(metal) + IE + ΔH_at(non-metal) + EA + ΔH_latt (Hess's law)."
      },
      {
        "name": "Enthalpy of solution",
        "note": "ΔH_sol = ΣΔH_hyd(ions) − ΔH_latt."
      },
      {
        "name": "Thermal stability of Group 2 carbonates",
        "note": "Increases down the group because larger cations polarise the carbonate ion less."
      },
      {
        "name": "Enthalpy of hydration",
        "note": "Enthalpy change when 1 mol of gaseous ions dissolves in water to give an infinitely dilute solution; always exothermic, more so for small, highly charged ions."
      },
      {
        "name": "Second electron affinity",
        "note": "O⁻(g) + e⁻ → O²⁻(g) is endothermic (+798 kJ mol⁻¹) because the electron is repelled by the negative ion."
      },
      {
        "name": "Solubility of Group 2 sulfates",
        "note": "Decreases down the group: hydration enthalpy of the cation becomes less exothermic faster than lattice energy does."
      }
    ],
    "quiz": [
      {
        "q": "Which compound has the most exothermic lattice energy?",
        "options": [
          "NaCl",
          "MgO",
          "KBr",
          "CsI"
        ],
        "answer": 1,
        "why": "Mg²⁺ and O²⁻ carry double charges and are small, so the attraction is strongest."
      },
      {
        "q": "Which step in a Born–Haber cycle is usually exothermic?",
        "options": [
          "Atomisation of the metal",
          "First ionisation energy",
          "Atomisation of the non-metal",
          "First electron affinity of chlorine"
        ],
        "answer": 3,
        "why": "Adding an electron to a Cl atom releases energy (−349 kJ mol⁻¹)."
      },
      {
        "q": "ΔH_latt(KCl) = −718, ΔH_hyd(K⁺) = −322, ΔH_hyd(Cl⁻) = −378 kJ mol⁻¹. What is ΔH_sol(KCl)?",
        "options": [
          "+18 kJ mol⁻¹",
          "−18 kJ mol⁻¹",
          "−1418 kJ mol⁻¹",
          "+1418 kJ mol⁻¹"
        ],
        "answer": 0,
        "why": "ΔH_sol = (−322 − 378) − (−718) = −700 + 718 = +18 kJ mol⁻¹."
      },
      {
        "q": "Why does MgCO₃ decompose at a lower temperature than BaCO₃?",
        "options": [
          "Mg is more reactive",
          "BaCO₃ has a lower lattice energy",
          "Mg²⁺ is smaller and polarises the carbonate ion more",
          "Ba²⁺ has a higher charge"
        ],
        "answer": 2,
        "why": "The small Mg²⁺ distorts the CO₃²⁻ electron cloud, weakening a C–O bond."
      },
      {
        "q": "Which ion has the most exothermic enthalpy of hydration?",
        "options": [
          "Mg²⁺",
          "Ca²⁺",
          "Na⁺",
          "K⁺"
        ],
        "answer": 0,
        "why": "Mg²⁺ is small and doubly charged, so it has the highest charge density and attracts water molecules most strongly."
      },
      {
        "q": "Which equation represents the second electron affinity of oxygen?",
        "options": [
          "O(g) + e⁻ → O⁻(g)",
          "O⁻(g) + e⁻ → O²⁻(g)",
          "½O₂(g) + 2e⁻ → O²⁻(g)",
          "O²⁻(g) → O⁻(g) + e⁻"
        ],
        "answer": 1,
        "why": "The second electron affinity adds one electron to each gaseous O⁻ ion."
      },
      {
        "q": "In a Born–Haber cycle for CaCl₂, how is the atomisation of chlorine (+122 kJ mol⁻¹ per Cl atom) included?",
        "options": [
          "+61 kJ mol⁻¹",
          "+122 kJ mol⁻¹",
          "+244 kJ mol⁻¹",
          "+488 kJ mol⁻¹"
        ],
        "answer": 2,
        "why": "CaCl₂ needs two moles of Cl atoms, so 2 × 122 = +244 kJ mol⁻¹."
      },
      {
        "q": "Why do Group 2 sulfates become less soluble down the group?",
        "options": [
          "The sulfate ion gets smaller",
          "Lattice energy becomes much more exothermic",
          "The cations become more highly charged",
          "Hydration enthalpy of the cation becomes less exothermic faster than lattice energy does"
        ],
        "answer": 3,
        "why": "With the large sulfate ion, lattice energy changes little, but the hydration enthalpy of the growing cation falls a lot."
      },
      {
        "q": "Why is the second electron affinity of oxygen endothermic?",
        "options": [
          "The incoming electron is repelled by the negative O⁻ ion",
          "Oxygen has a full outer shell",
          "The O⁻ ion is very large",
          "Energy is needed to break the O=O bond"
        ],
        "answer": 0,
        "why": "Adding an electron to a negative ion works against repulsion, so energy must be supplied."
      },
      {
        "q": "ΔH_latt(LiF) = −1031, ΔH_hyd(Li⁺) = −519 and ΔH_hyd(F⁻) = −504 kJ mol⁻¹. What is ΔH_sol(LiF)?",
        "options": [
          "−8 kJ mol⁻¹",
          "+8 kJ mol⁻¹",
          "−2054 kJ mol⁻¹",
          "+2054 kJ mol⁻¹"
        ],
        "answer": 1,
        "why": "ΔH_sol = (−519 − 504) − (−1031) = −1023 + 1031 = +8 kJ mol⁻¹."
      }
    ],
    "written": {
      "prompt": "Use the data to construct a Born–Haber cycle and calculate the lattice energy of potassium chloride. ΔH_f(KCl) = −437; ΔH_at(K) = +89; first IE(K) = +419; ΔH_at(Cl) = +122; first EA(Cl) = −349 (all kJ mol⁻¹). Then explain whether ΔH_latt(KCl) is more or less exothermic than ΔH_latt(NaCl) = −787 kJ mol⁻¹.",
      "outline": "Cycle drawn with correct species and state symbols (K(s) + ½Cl₂(g) → K(g) → K⁺(g) … → KCl(s)). Sum of steps: 89 + 419 + 122 − 349 = +281. ΔH_latt = −437 − 281 = −718 kJ mol⁻¹. Less exothermic than NaCl because K⁺ is larger than Na⁺ (same charge), so the ions are further apart and attract less strongly."
    },
    "cards": [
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
      ],
      [
        "Define enthalpy change of hydration",
        "Enthalpy change when 1 mol of gaseous ions dissolves in water to form an infinitely dilute solution."
      ],
      [
        "Sign of the 2nd electron affinity of O and why",
        "Positive (endothermic): the electron is repelled by the O⁻ ion."
      ],
      [
        "Trend in solubility of Group 2 hydroxides",
        "More soluble down the group (lattice energy falls faster than hydration enthalpy)."
      ],
      [
        "Atomisation of chlorine in a Born–Haber cycle",
        "½Cl₂(g) → Cl(g); multiply by 2 for MCl₂."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Define enthalpy change of hydration. (b) Calculate the enthalpy change of solution of magnesium chloride, MgCl₂, using ΔH_latt(MgCl₂) = −2526, ΔH_hyd(Mg²⁺) = −1920 and ΔH_hyd(Cl⁻) = −378 kJ mol⁻¹. (c) State what you would notice about the temperature when MgCl₂ dissolves.",
        "outline": "(a) Enthalpy change when 1 mol of gaseous ions dissolves in (excess) water to form an infinitely dilute solution [1]. (b) ΔH_sol = ΣΔH_hyd − ΔH_latt [1]; = (−1920 + 2 × −378) − (−2526) [1]; = −2676 + 2526 = −150 kJ mol⁻¹ [1]; penalise missing ×2 for Cl⁻. (c) Exothermic, so the solution gets warmer [1]."
      },
      {
        "prompt": "Use the data (kJ mol⁻¹) to calculate the lattice energy of magnesium oxide: ΔH_f(MgO) = −602; ΔH_at(Mg) = +148; 1st IE(Mg) = +738; 2nd IE(Mg) = +1451; ΔH_at(O) = +249; 1st EA(O) = −141; 2nd EA(O) = +798. (a) Draw a labelled Born–Haber cycle. (b) Calculate ΔH_latt. (c) Explain why the second electron affinity is positive. (d) Explain why ΔH_latt(MgO) is far more exothermic than ΔH_latt(NaCl) = −787 kJ mol⁻¹.",
        "outline": "(a) Cycle with Mg(s) + ½O₂(g) at the start, MgO(s) at the bottom, all intermediate species with state symbols: Mg(g), Mg⁺(g), Mg²⁺(g), O(g), O⁻(g), O²⁻(g) [2]. (b) Sum of steps = 148 + 738 + 1451 + 249 − 141 + 798 = +3243 [1]; ΔH_latt = −602 − 3243 = −3845 kJ mol⁻¹ [1]. (c) The electron is added to a negative ion; repulsion must be overcome, so energy is absorbed [1]. (d) Mg²⁺ and O²⁻ have double charges (vs single in NaCl) [1] and are smaller ions, so their centres are closer [1]; stronger electrostatic attraction releases more energy [1]."
      }
    ]
  },
  {
    "id": "electrochemistry",
    "grade": 13,
    "title": "Electrochemistry and electrode potentials",
    "summary": "Standard electrode potentials, cell e.m.f., predicting feasibility, and calculating amounts in electrolysis with the Faraday constant.",
    "sections": [
      {
        "title": "Electrode potentials and cells",
        "body": "A **standard electrode potential (E°)** is the voltage of a half-cell measured against the **standard hydrogen electrode** (E° = 0.00 V) at **298 K, 1 mol dm⁻³ ions and 100 kPa**, using a high-resistance voltmeter and a salt bridge.\n\nHalf-equations are written as **reductions**:\n\n| Half-equation | E° / V |\n|---|---|\n| Zn²⁺ + 2e⁻ ⇌ Zn | −0.76 |\n| Cu²⁺ + 2e⁻ ⇌ Cu | +0.34 |\n| Fe³⁺ + e⁻ ⇌ Fe²⁺ | +0.77 |\n| Ag⁺ + e⁻ ⇌ Ag | +0.80 |\n\nThe **more positive** E° is the better **oxidising agent** and is where **reduction** happens (positive electrode).\n\n**E°cell = E°(positive) − E°(negative)**\n\nZinc–copper cell: E°cell = 0.34 − (−0.76) = **+1.10 V**.\n\nA reaction is **feasible** if E°cell is **positive**. It may still be slow (kinetics), and non-standard conditions change E. The **Nernst equation** shows this: E = E° + (0.059/z) log([oxidised]/[reduced]). Lowering [Cu²⁺] makes E(Cu²⁺/Cu) less positive."
      },
      {
        "title": "Electrolysis and the Faraday constant",
        "body": "The **Faraday constant** F = **96 500 C mol⁻¹** is the charge on one mole of electrons: **F = L × e** (Avogadro constant × charge of an electron).\n\n**Charge: Q = I × t** (amps × seconds).\n\n**Worked example:** a current of 2.00 A passes through copper(II) sulfate for 965 s.\n- Q = 2.00 × 965 = 1930 C\n- moles of electrons = 1930 ÷ 96 500 = 0.0200 mol\n- Cu²⁺ + 2e⁻ → Cu, so moles of Cu = 0.0100 mol\n- mass of Cu = 0.0100 × 63.5 = **0.635 g**\n\n**Which ion is discharged?** In aqueous solution, at the cathode the ion with the **more positive E°** is reduced (Cu²⁺ before H₂O; H₂ forms rather than Na). At the anode, concentrated Cl⁻ gives chlorine; otherwise water is oxidised to oxygen.\n\n**Fuel cells:** a hydrogen–oxygen fuel cell turns chemical energy straight into electricity; its only product is water."
      },
      {
        "title": "Measuring electrode potentials",
        "body": "A **half-cell** contains an element in two oxidation states. There are three common types:\n\n| Type | Example | Electrode |\n|---|---|---|\n| Metal in a solution of its ions | Cu(s) in Cu²⁺(aq) | the metal itself |\n| Two ions of the same element | Fe³⁺(aq) and Fe²⁺(aq), both 1 mol dm⁻³ | inert **platinum** |\n| Gas with its ions | H₂(g) bubbling over H⁺(aq) | platinum (coated with platinum black) |\n\nThe **standard hydrogen electrode (SHE)** is hydrogen gas at 100 kPa bubbled over platinum in 1.00 mol dm⁻³ H⁺(aq) at 298 K. It is given E° = 0.00 V by definition.\n\nTo measure E° of another half-cell, connect it to the SHE with:\n- a **salt bridge** (filter paper soaked in saturated KNO₃): it completes the circuit by letting ions move, but does not let the two solutions mix and react. KNO₃ is used because nitrate salts are soluble and do not react with the ions in the cells.\n- a **high-resistance voltmeter**, so almost no current flows and the full e.m.f. is measured.\n\n**Electrons flow in the external wire from the negative electrode (oxidation) to the positive electrode (reduction).**\n\n**Using E° values to predict reactions:** the species on the **left** of the half-equation with the more positive E° will oxidise the species on the **right** of a half-equation with a less positive E°. Writing the overall equation: reverse the less positive half-equation, balance the electrons, and add."
      },
      {
        "title": "Free energy, concentration and the Nernst equation",
        "body": "**E°cell and ΔG°** are linked:\n\n**ΔG° = −nFE°cell**\n\nwhere n is the number of moles of electrons transferred in the equation and F = 96 500 C mol⁻¹. The answer comes out in **J mol⁻¹**; divide by 1000 for kJ mol⁻¹. A positive E°cell always gives a negative ΔG°, so both tests agree on feasibility.\n\n**Non-standard concentrations** change electrode potentials. For a half-cell at 298 K:\n\n**E = E° + (0.059 / z) log ([oxidised form] / [reduced form])**\n\nz is the number of electrons in the half-equation. For a metal/metal-ion half-cell the metal is a solid, so its \"concentration\" is taken as 1:\n\nE(Cu²⁺/Cu) = 0.34 + (0.059/2) log[Cu²⁺]\n\n**Le Chatelier check:** making the oxidised form more concentrated pushes Cu²⁺ + 2e⁻ ⇌ Cu to the right, so the half-cell gains electrons more easily and E becomes **more positive**. Diluting it makes E **less positive**.\n\n**Practical limits on E° predictions:**\n- A positive E°cell shows a reaction is **feasible**, but a high activation energy may make it too slow to see.\n- Conditions are rarely standard; if two E° values are close, a change in concentration can reverse the prediction.\n\n**Electrolysis and the Avogadro constant:** measure the mass of copper deposited by a known current for a known time, find the charge on one mole of electrons (F), then **L = F ÷ e**, where e = 1.60 × 10⁻¹⁹ C."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: E°cell and ΔG°**\n\nZinc–copper cell: E°cell = +0.34 − (−0.76) = +1.10 V; Zn + Cu²⁺ → Zn²⁺ + Cu, so n = 2.\n\nΔG° = −2 × 96 500 × 1.10 = −212 300 J mol⁻¹ = **−212 kJ mol⁻¹**.\n\n**Example 2: Nernst equation**\n\nFind E for Cu²⁺/Cu when [Cu²⁺] = 0.010 mol dm⁻³.\n\nE = 0.34 + (0.059/2) × log(0.010) = 0.34 + 0.0295 × (−2) = 0.34 − 0.059 = **+0.28 V**.\n\nFor Fe³⁺/Fe²⁺ with [Fe³⁺] = 0.10 and [Fe²⁺] = 1.0 mol dm⁻³ (z = 1):\n\nE = 0.77 + 0.059 × log(0.10 ÷ 1.0) = 0.77 − 0.059 = **+0.71 V**.\n\n**Example 3: how long to plate silver?**\n\nHow long must 0.250 A flow to deposit 1.00 g of silver (Ag = 108)?\n- mol Ag = 1.00 ÷ 108 = 9.26 × 10⁻³ mol; Ag⁺ + e⁻ → Ag, so mol e⁻ = 9.26 × 10⁻³\n- Q = 9.26 × 10⁻³ × 96 500 = 894 C\n- t = Q ÷ I = 894 ÷ 0.250 = **3570 s** (about 60 minutes)\n\n**Example 4: volume of gas**\n\nDilute sulfuric acid is electrolysed with 0.500 A for 3860 s.\n- Q = 0.500 × 3860 = 1930 C → mol e⁻ = 1930 ÷ 96 500 = 0.0200 mol\n- Cathode: 2H⁺ + 2e⁻ → H₂, so 0.0100 mol H₂ = 0.0100 × 24.0 = **0.240 dm³** at room conditions\n- Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻, so 0.00500 mol O₂ = **0.120 dm³**"
      },
      {
        "title": "Common mistakes",
        "body": "- **Multiplying E° values** when balancing electrons. E° is a property of the half-cell, not an amount: never multiply it, even if you double the half-equation.\n- **Subtracting the wrong way.** E°cell = E°(positive, more positive) − E°(negative). A negative answer for a reaction you claim works means you have swapped them.\n- **Forgetting z in the Nernst equation**, or using ln instead of log. With 0.059, use log₁₀.\n- **Leaving ΔG° in J mol⁻¹** while quoting kJ, or using the wrong n. n is the number of electrons in the balanced overall equation.\n- **Time in minutes** in Q = It. Always convert to seconds.\n- **Saying the salt bridge carries electrons.** Electrons travel through the wire; ions move in the salt bridge."
      },
      {
        "title": "Exam tips",
        "body": "- When drawing a cell, label: both electrodes, both solutions with concentrations (1.00 mol dm⁻³), the salt bridge, the voltmeter and the temperature (298 K). For the SHE also label H₂ at 100 kPa and the platinum electrode.\n- When asked \"will X oxidise Y?\", quote **both E° values**, state which is more positive, and give E°cell with its sign.\n- In electrolysis calculations, write the half-equation first so you use the right electron ratio.\n- State that predictions apply to **standard conditions** and say nothing about **rate**; this is often worth a mark."
      }
    ],
    "facts": [
      {
        "name": "Standard conditions",
        "note": "298 K, 1 mol dm⁻³ ions, 100 kPa gases, measured against the standard hydrogen electrode."
      },
      {
        "name": "Cell e.m.f.",
        "note": "E°cell = E°(positive, reduction) − E°(negative, oxidation); positive means feasible."
      },
      {
        "name": "Faraday constant",
        "note": "F = 96 500 C mol⁻¹ = L × e; charge Q = I × t."
      },
      {
        "name": "Nernst equation",
        "note": "E = E° + (0.059/z) log([oxidised]/[reduced]) at 298 K."
      },
      {
        "name": "Standard hydrogen electrode",
        "note": "H₂ at 100 kPa over platinum in 1.00 mol dm⁻³ H⁺ at 298 K; defined as E° = 0.00 V."
      },
      {
        "name": "Salt bridge",
        "note": "Usually filter paper soaked in saturated KNO₃; lets ions flow to complete the circuit without mixing the solutions."
      },
      {
        "name": "ΔG and E°cell",
        "note": "ΔG° = −nFE°cell (J mol⁻¹); positive E°cell means negative ΔG°."
      },
      {
        "name": "Avogadro constant by electrolysis",
        "note": "L = F ÷ e, with e = 1.60 × 10⁻¹⁹ C."
      }
    ],
    "quiz": [
      {
        "q": "What is E°cell for a cell made from Ag⁺/Ag (+0.80 V) and Cu²⁺/Cu (+0.34 V)?",
        "options": [
          "+1.14 V",
          "−0.46 V",
          "+0.80 V",
          "+0.46 V"
        ],
        "answer": 3,
        "why": "E°cell = 0.80 − 0.34 = +0.46 V."
      },
      {
        "q": "Using the table, which species is the strongest oxidising agent?",
        "options": [
          "Zn²⁺",
          "Ag⁺",
          "Cu²⁺",
          "Fe³⁺"
        ],
        "answer": 1,
        "why": "Ag⁺/Ag has the most positive E° (+0.80 V), so Ag⁺ is most easily reduced."
      },
      {
        "q": "How many moles of electrons pass when 0.500 A flows for 1930 s?",
        "options": [
          "0.0100 mol",
          "0.0200 mol",
          "965 mol",
          "0.00500 mol"
        ],
        "answer": 0,
        "why": "Q = 0.500 × 1930 = 965 C; 965 ÷ 96 500 = 0.0100 mol."
      },
      {
        "q": "Can Fe³⁺ (E° +0.77 V) oxidise I⁻ to I₂ (E° I₂/I⁻ = +0.54 V)?",
        "options": [
          "No, E°cell is −0.23 V",
          "No, iodine is a metal",
          "Yes, E°cell is +0.23 V",
          "Yes, E°cell is +1.31 V"
        ],
        "answer": 2,
        "why": "Fe³⁺ is reduced (more positive), I⁻ oxidised: 0.77 − 0.54 = +0.23 V, positive so feasible."
      },
      {
        "q": "What are the conditions of the standard hydrogen electrode?",
        "options": [
          "H₂ at 200 kPa, 2.00 mol dm⁻³ H⁺, 273 K, copper electrode",
          "H₂ at 100 kPa, 1.00 mol dm⁻³ H⁺, 373 K, carbon electrode",
          "H₂ at 100 kPa, 1.00 mol dm⁻³ H⁺, 298 K, platinum electrode",
          "H₂ at 100 kPa, pure water, 298 K, platinum electrode"
        ],
        "answer": 2,
        "why": "The SHE uses standard conditions with an inert platinum electrode and 1.00 mol dm⁻³ H⁺."
      },
      {
        "q": "A cell has E°cell = +0.50 V and n = 2. What is ΔG°?",
        "options": [
          "+96.5 kJ mol⁻¹",
          "−48.3 kJ mol⁻¹",
          "−193 kJ mol⁻¹",
          "−96.5 kJ mol⁻¹"
        ],
        "answer": 3,
        "why": "ΔG° = −2 × 96 500 × 0.50 = −96 500 J mol⁻¹ = −96.5 kJ mol⁻¹."
      },
      {
        "q": "The Cu²⁺ solution in a Cu²⁺/Cu half-cell is diluted. What happens to its electrode potential?",
        "options": [
          "It becomes less positive",
          "It becomes more positive",
          "It stays the same",
          "It becomes exactly zero"
        ],
        "answer": 0,
        "why": "Lowering [Cu²⁺] moves Cu²⁺ + 2e⁻ ⇌ Cu to the left, so E becomes less positive (Nernst)."
      },
      {
        "q": "What is the role of the salt bridge?",
        "options": [
          "To carry electrons between the half-cells",
          "To complete the circuit by letting ions move without mixing the solutions",
          "To keep the temperature at 298 K",
          "To supply hydrogen ions to both cells"
        ],
        "answer": 1,
        "why": "Ions move through the salt bridge; electrons move through the external wire."
      },
      {
        "q": "Aqueous sodium chloride (dilute) is electrolysed with inert electrodes. What forms at the cathode?",
        "options": [
          "Sodium",
          "Chlorine",
          "Hydrogen",
          "Oxygen"
        ],
        "answer": 2,
        "why": "Water (H⁺) has a more positive E° than Na⁺, so hydrogen is released."
      },
      {
        "q": "What mass of silver is deposited by 965 C (Ag = 108)?",
        "options": [
          "0.54 g",
          "2.16 g",
          "0.108 g",
          "1.08 g"
        ],
        "answer": 3,
        "why": "965 ÷ 96 500 = 0.0100 mol e⁻ = 0.0100 mol Ag = 1.08 g."
      }
    ],
    "written": {
      "prompt": "(a) A cell is made from a magnesium half-cell (Mg²⁺/Mg, E° = −2.37 V) and a silver half-cell (Ag⁺/Ag, E° = +0.80 V). Calculate E°cell, state which electrode is positive and write the overall equation. (b) Silver is plated onto a spoon using a current of 0.500 A for 1930 s. Calculate the mass of silver deposited (Ag = 108).",
      "outline": "(a) E°cell = 0.80 − (−2.37) = +3.17 V. Silver electrode is positive (reduction). Mg + 2Ag⁺ → Mg²⁺ + 2Ag. (b) Q = 0.500 × 1930 = 965 C; moles e⁻ = 965 ÷ 96 500 = 0.0100 mol; Ag⁺ + e⁻ → Ag so 0.0100 mol Ag; mass = 0.0100 × 108 = 1.08 g. Units and working shown."
    },
    "cards": [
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
      ],
      [
        "ΔG° from E°cell",
        "ΔG° = −nFE°cell (answer in J mol⁻¹)."
      ],
      [
        "Why use a high-resistance voltmeter?",
        "So almost no current flows and the full e.m.f. is measured."
      ],
      [
        "Electrode used for Fe³⁺/Fe²⁺ half-cell",
        "Inert platinum."
      ],
      [
        "L from electrolysis",
        "L = F ÷ e (charge on 1 mol of electrons ÷ charge on one electron)."
      ]
    ],
    "practice": [
      {
        "prompt": "A cell is made from Zn²⁺/Zn (E° = −0.76 V) and Ag⁺/Ag (E° = +0.80 V). (a) Calculate E°cell. (b) Write the overall cell equation. (c) Calculate ΔG° for the reaction (F = 96 500 C mol⁻¹). (d) State the direction of electron flow in the external circuit.",
        "outline": "(a) E°cell = 0.80 − (−0.76) = +1.56 V [1]. (b) Zn + 2Ag⁺ → Zn²⁺ + 2Ag [1] (E° not doubled). (c) n = 2 [1]; ΔG° = −2 × 96 500 × 1.56 = −301 080 J mol⁻¹ ≈ −301 kJ mol⁻¹ [1]. (d) From the zinc electrode to the silver electrode [1]."
      },
      {
        "prompt": "(a) Use the Nernst equation, E = E° + (0.059/z) log[oxidised]/[reduced], to calculate the electrode potential of a silver electrode in 0.0010 mol dm⁻³ Ag⁺ (E° = +0.80 V). (b) This half-cell is joined to a standard Cu²⁺/Cu half-cell (E° = +0.34 V). Calculate the e.m.f. and state which electrode is positive. (c) A student passes 0.300 A through copper(II) sulfate solution for 40.0 minutes and finds the cathode gains 0.2370 g (Cu = 63.5). Calculate a value for the Faraday constant and hence the Avogadro constant (e = 1.60 × 10⁻¹⁹ C).",
        "outline": "(a) z = 1; E = 0.80 + 0.059 × log(0.0010) = 0.80 − 0.177 = +0.62 V [2]. (b) e.m.f. = 0.62 − 0.34 = 0.28 V [1]; silver still positive [1]. (c) Q = 0.300 × 2400 = 720 C [1]; mol Cu = 0.2370 ÷ 63.5 = 3.73 × 10⁻³ [1]; mol e⁻ = 7.46 × 10⁻³ [1]; F = 720 ÷ 7.46 × 10⁻³ ≈ 96 500 C mol⁻¹ [1]; L = 96 500 ÷ 1.60 × 10⁻¹⁹ = 6.03 × 10²³ mol⁻¹ [1]."
      }
    ]
  },
  {
    "id": "equilibria-a2",
    "grade": 13,
    "title": "Acid–base equilibria and buffers",
    "summary": "Calculating pH for strong and weak acids and bases, how buffers resist pH change, and solubility products.",
    "sections": [
      {
        "title": "pH, Kw and Ka",
        "body": "**pH = −log[H⁺]**. Water ionises slightly: **Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶** at 298 K.\n\n- **Strong acid**, fully ionised: 0.010 mol dm⁻³ HCl → [H⁺] = 0.010 → **pH 2.0**\n- **Strong base**: 0.010 mol dm⁻³ NaOH → [OH⁻] = 0.010, [H⁺] = 10⁻¹⁴ ÷ 0.010 = 10⁻¹² → **pH 12.0**\n\nA **weak acid** HA ⇌ H⁺ + A⁻ is only partly ionised:\n\n**Ka = [H⁺][A⁻] ÷ [HA]**  and  **pKa = −log Ka**\n\nAssuming [H⁺] = [A⁻] and very little HA ionises: **[H⁺] = √(Ka × c)**.\n\n**Worked example:** 0.10 mol dm⁻³ acid with Ka = 1.0 × 10⁻⁵:\n[H⁺] = √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ → **pH 3.0**\n\nThe smaller Ka (the larger pKa), the weaker the acid. **Titration curves** show which indicator fits: methyl orange for a strong acid with a weak base, phenolphthalein for a weak acid with a strong base."
      },
      {
        "title": "Buffers and solubility products",
        "body": "A **buffer** resists changes in pH when small amounts of acid or base are added. An acidic buffer is a **weak acid plus its salt**, such as ethanoic acid with sodium ethanoate.\n\n- Add H⁺: it reacts with A⁻ → HA, so [H⁺] barely changes.\n- Add OH⁻: it reacts with HA → A⁻ + H₂O.\n\n**pH = pKa + log([A⁻] ÷ [HA])**. When [A⁻] = [HA], **pH = pKa**.\n\nBlood is buffered at about pH 7.4 by the **H₂CO₃ / HCO₃⁻** system.\n\n**Solubility product:** for a sparingly soluble salt AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq):\n\n**Ksp = [Ag⁺][Cl⁻]**\n\nIf Ksp = 1.0 × 10⁻¹⁰ mol² dm⁻⁶, the solubility is √(1.0 × 10⁻¹⁰) = **1.0 × 10⁻⁵ mol dm⁻³**.\n\n**Common ion effect:** adding NaCl raises [Cl⁻], so less AgCl can dissolve and a precipitate may form."
      },
      {
        "title": "Titration curves and indicators",
        "body": "A **pH titration curve** plots pH against volume of titrant. Its shape depends on the strength of the acid and the base.\n\n| Acid + base | pH at equivalence | Steep (vertical) part | Suitable indicator |\n|---|---|---|---|\n| strong + strong | 7 | about 3 to 11 | methyl orange or phenolphthalein |\n| weak + strong base | about 9 | about 7 to 11 | **phenolphthalein** (range 8.2–10) |\n| strong acid + weak base | about 5 | about 3 to 7 | **methyl orange** (range 3.1–4.4) |\n| weak + weak | no sharp change | none | no indicator works; use a pH meter |\n\nAn indicator is itself a weak acid, HIn ⇌ H⁺ + In⁻, whose two forms have different colours. It works when its **colour-change range lies completely inside the vertical part** of the curve.\n\n**Half-neutralisation point:** when exactly half of a weak acid has reacted, [HA] = [A⁻], so **pH = pKa**. Reading the pH at half the equivalence volume is a simple way to find pKa from a titration curve.\n\n**Working out pH in a mixture:** first find the moles of each reactant, react them, and see what is left:\n- excess strong acid or base → use its concentration in the **total volume**;\n- weak acid partly neutralised → you have a buffer; use the buffer equation."
      },
      {
        "title": "Partition coefficients",
        "body": "When a solute is shaken with two **immiscible solvents** (such as water and hexane), it distributes itself between them until equilibrium is reached. The ratio of concentrations is constant at a given temperature:\n\n**K_pc = [X]organic ÷ [X]aqueous**\n\n(The question will say which solvent goes on top of the fraction; follow it.) K_pc has **no units** when both concentrations are in mol dm⁻³.\n\n- A **non-polar** solute such as iodine has a large K_pc into hexane.\n- A polar or ionic solute stays mainly in water.\n\n**Solvent extraction** uses this to remove a product from a reaction mixture. Several extractions with small volumes of solvent remove more than one extraction with the same total volume."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: strong base**\n\npH of 0.020 mol dm⁻³ Ba(OH)₂? Each formula unit gives 2 OH⁻, so [OH⁻] = 0.040.\n[H⁺] = 1.0 × 10⁻¹⁴ ÷ 0.040 = 2.5 × 10⁻¹³ → **pH = 12.60**.\n\n**Example 2: weak acid**\n\nEthanoic acid, Ka = 1.74 × 10⁻⁵ mol dm⁻³, concentration 0.10 mol dm⁻³.\n[H⁺] = √(1.74 × 10⁻⁵ × 0.10) = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ → **pH = 2.88**.\n\n**Example 3: buffer made by partial neutralisation**\n\n20.0 cm³ of 0.200 mol dm⁻³ NaOH is added to 50.0 cm³ of 0.200 mol dm⁻³ ethanoic acid (pKa 4.76).\n- mol CH₃COOH = 0.0500 × 0.200 = 0.0100; mol OH⁻ = 0.0200 × 0.200 = 0.00400\n- After reaction: HA = 0.00600 mol, A⁻ = 0.00400 mol (same volume, so use the mole ratio)\n- pH = 4.76 + log(0.00400 ÷ 0.00600) = 4.76 − 0.18 = **4.58**\n\n**Example 4: Ksp and the common ion effect**\n\nThe solubility of CaF₂ is 2.0 × 10⁻⁴ mol dm⁻³. CaF₂ ⇌ Ca²⁺ + 2F⁻, so [Ca²⁺] = s and [F⁻] = 2s.\nKsp = s × (2s)² = 4s³ = 4 × (2.0 × 10⁻⁴)³ = **3.2 × 10⁻¹¹ mol³ dm⁻⁹**.\n\nAgCl (Ksp = 1.8 × 10⁻¹⁰) in 0.10 mol dm⁻³ NaCl: [Ag⁺] = 1.8 × 10⁻¹⁰ ÷ 0.10 = **1.8 × 10⁻⁹ mol dm⁻³**, about 7000 times less than in pure water.\n\n**Example 5: partition**\n\n2.00 g of a solute in 100 cm³ water is shaken with 50 cm³ hexane; K_pc (hexane/water) = 4.0. Let x g move into hexane:\n(x ÷ 50) ÷ ((2.00 − x) ÷ 100) = 4.0 → 2x = 4(2.00 − x) → 6x = 8.00 → **x = 1.33 g** extracted."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using √(Ka × c) for a strong acid** or for a buffer. It only applies to a weak acid on its own.\n- **Forgetting the 2 in Ba(OH)₂ or H₂SO₄**, or forgetting to use Kw to turn [OH⁻] into [H⁺].\n- **Ignoring dilution** when two solutions are mixed: the total volume changes every concentration.\n- **Writing [H₂O] in Ka or Ksp expressions**, or including the solid in Ksp. Only aqueous ions appear in Ksp.\n- **Forgetting powers in Ksp**: for CaF₂ it is [Ca²⁺][F⁻]², so Ksp = 4s³, not s².\n- **Choosing an indicator by its colour** rather than by whether its range fits the steep part of the curve."
      },
      {
        "title": "Exam tips",
        "body": "- Give pH values to **2 decimal places** unless told otherwise.\n- Always write the **Ka or Ksp expression** first; it is often a mark on its own, and units follow from it (Ka: mol dm⁻³; Ksp for AB: mol² dm⁻⁶; for AB₂: mol³ dm⁻⁹).\n- To explain a buffer, write **both equations** (added H⁺ and added OH⁻) and say the **large reservoirs** of HA and A⁻ keep the ratio nearly constant.\n- When sketching titration curves, mark the starting pH, the equivalence volume, the vertical section and the final pH."
      }
    ],
    "facts": [
      {
        "name": "pH and Kw",
        "note": "pH = −log[H⁺]; Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K."
      },
      {
        "name": "Ka and weak acids",
        "note": "Ka = [H⁺][A⁻]/[HA]; [H⁺] ≈ √(Ka × c); pKa = −log Ka."
      },
      {
        "name": "Buffer equation",
        "note": "pH = pKa + log([A⁻]/[HA]); a buffer is a weak acid plus its conjugate base (or weak base plus its salt)."
      },
      {
        "name": "Solubility product",
        "note": "Ksp is the product of ion concentrations in a saturated solution, each raised to its stoichiometric power."
      },
      {
        "name": "Indicators",
        "note": "Methyl orange (3.1–4.4) for strong acid + weak base; phenolphthalein (8.2–10) for weak acid + strong base; none for weak + weak."
      },
      {
        "name": "Half-neutralisation",
        "note": "When half a weak acid has been neutralised, [HA] = [A⁻] and pH = pKa."
      },
      {
        "name": "Partition coefficient",
        "note": "K_pc = [X] in one solvent ÷ [X] in the other at equilibrium, at constant temperature; no units."
      }
    ],
    "quiz": [
      {
        "q": "What is the pH of 0.0010 mol dm⁻³ NaOH at 298 K?",
        "options": [
          "3.0",
          "11.0",
          "10.0",
          "13.0"
        ],
        "answer": 1,
        "why": "[OH⁻] = 10⁻³, so [H⁺] = 10⁻¹⁴ ÷ 10⁻³ = 10⁻¹¹ and pH = 11.0."
      },
      {
        "q": "A buffer contains equal concentrations of a weak acid (pKa 4.8) and its sodium salt. What is its pH?",
        "options": [
          "7.0",
          "9.6",
          "2.4",
          "4.8"
        ],
        "answer": 3,
        "why": "When [A⁻] = [HA], log 1 = 0, so pH = pKa = 4.8."
      },
      {
        "q": "Which pair makes a buffer?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium chloride",
          "Sodium hydroxide and sodium chloride",
          "Nitric acid and water"
        ],
        "answer": 0,
        "why": "A buffer needs a weak acid and its conjugate base."
      },
      {
        "q": "Ksp of a salt MX is 4.0 × 10⁻¹⁰ mol² dm⁻⁶. What is its solubility?",
        "options": [
          "4.0 × 10⁻¹⁰ mol dm⁻³",
          "2.0 × 10⁻⁵ mol dm⁻³",
          "2.0 × 10⁻¹⁰ mol dm⁻³",
          "1.6 × 10⁻¹⁹ mol dm⁻³"
        ],
        "answer": 1,
        "why": "Ksp = s², so s = √(4.0 × 10⁻¹⁰) = 2.0 × 10⁻⁵ mol dm⁻³."
      },
      {
        "q": "What is the pH of 0.050 mol dm⁻³ HCl?",
        "options": [
          "1.30",
          "0.050",
          "2.60",
          "1.05"
        ],
        "answer": 0,
        "why": "pH = −log(0.050) = 1.30."
      },
      {
        "q": "Which indicator is best for titrating ethanoic acid with sodium hydroxide?",
        "options": [
          "Methyl orange",
          "Phenolphthalein",
          "Either indicator works equally well",
          "No indicator is suitable"
        ],
        "answer": 1,
        "why": "The equivalence pH is about 9, and phenolphthalein changes between 8.2 and 10."
      },
      {
        "q": "Which is the Ksp expression for calcium fluoride, CaF₂?",
        "options": [
          "[Ca²⁺][F⁻]",
          "[Ca²⁺][2F⁻]",
          "[Ca²⁺][F⁻]²",
          "[CaF₂] ÷ ([Ca²⁺][F⁻]²)"
        ],
        "answer": 2,
        "why": "Each concentration is raised to the power of its coefficient: CaF₂ ⇌ Ca²⁺ + 2F⁻."
      },
      {
        "q": "At equilibrium a solute has concentration 0.085 mol dm⁻³ in hexane and 0.0010 mol dm⁻³ in water. What is K_pc (hexane/water)?",
        "options": [
          "0.012",
          "8.5",
          "850",
          "85"
        ],
        "answer": 3,
        "why": "K_pc = 0.085 ÷ 0.0010 = 85."
      },
      {
        "q": "A little hydrochloric acid is added to an ethanoic acid / sodium ethanoate buffer. What happens?",
        "options": [
          "H⁺ reacts with CH₃COO⁻ to form CH₃COOH",
          "H⁺ reacts with CH₃COOH to form CH₃COO⁻",
          "Na⁺ reacts with Cl⁻ to form a precipitate",
          "The pH falls to about 1"
        ],
        "answer": 0,
        "why": "The ethanoate ions mop up the added H⁺, so [H⁺] hardly changes."
      },
      {
        "q": "What is the pKa of an acid with Ka = 1.0 × 10⁻⁵ mol dm⁻³?",
        "options": [
          "−5.0",
          "5.0",
          "1.0 × 10⁵",
          "0.50"
        ],
        "answer": 1,
        "why": "pKa = −log(1.0 × 10⁻⁵) = 5.0."
      }
    ],
    "written": {
      "prompt": "A weak acid HA has Ka = 1.0 × 10⁻⁴ mol dm⁻³. (a) Calculate the pH of a 0.010 mol dm⁻³ solution of HA. (b) Calculate the pH of a buffer containing 0.10 mol dm⁻³ HA and 0.10 mol dm⁻³ NaA. (c) Explain, with equations, how this buffer keeps its pH almost constant when a little acid or alkali is added.",
      "outline": "(a) [H⁺] = √(1.0 × 10⁻⁴ × 0.010) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³; pH = 3.0. (b) pKa = 4.0; [A⁻] = [HA] so pH = 4.0. (c) Large reservoirs of HA and A⁻. Added H⁺: H⁺ + A⁻ → HA. Added OH⁻: OH⁻ + HA → A⁻ + H₂O. Ratio [A⁻]/[HA] changes only slightly, so pH barely changes."
    },
    "cards": [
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
      ],
      [
        "pH at half-neutralisation of a weak acid",
        "pH = pKa."
      ],
      [
        "Indicator for strong acid + weak base",
        "Methyl orange."
      ],
      [
        "Ksp for a salt AB₂ in terms of solubility s",
        "Ksp = 4s³."
      ],
      [
        "Partition coefficient",
        "Ratio of a solute's concentrations in two immiscible solvents at equilibrium."
      ]
    ],
    "practice": [
      {
        "prompt": "Calculate the pH of: (a) 0.025 mol dm⁻³ nitric acid; (b) 0.0050 mol dm⁻³ potassium hydroxide (Kw = 1.0 × 10⁻¹⁴ mol² dm⁻⁶); (c) 0.050 mol dm⁻³ of a weak acid with Ka = 1.8 × 10⁻⁵ mol dm⁻³.",
        "outline": "(a) [H⁺] = 0.025; pH = 1.60 [1]. (b) [H⁺] = 1.0 × 10⁻¹⁴ ÷ 0.0050 = 2.0 × 10⁻¹² [1]; pH = 11.70 [1]. (c) [H⁺] = √(1.8 × 10⁻⁵ × 0.050) = √(9.0 × 10⁻⁷) = 9.5 × 10⁻⁴ [1]; pH = 3.02 [1]."
      },
      {
        "prompt": "100 cm³ of a buffer contains 0.0100 mol ethanoic acid and 0.0100 mol sodium ethanoate (pKa = 4.76). (a) State the pH of the buffer. (b) 0.00100 mol of HCl is added. Calculate the new pH. (c) Calculate the pH if the same 0.00100 mol HCl were added to 100 cm³ of pure water instead. (d) Use your answers to explain what a buffer does, with an equation.",
        "outline": "(a) [A⁻] = [HA], so pH = pKa = 4.76 [1]. (b) H⁺ + CH₃COO⁻ → CH₃COOH: HA = 0.0110 mol, A⁻ = 0.0090 mol [1]; pH = 4.76 + log(0.0090/0.0110) = 4.76 − 0.087 = 4.67 [1]. (c) [H⁺] = 0.00100 ÷ 0.100 = 0.0100; pH = 2.00 [1]. (d) Buffer pH changed by only about 0.09 compared with a fall of 5 units in water [1]; the large reservoir of CH₃COO⁻ removes added H⁺ (equation as above) so the ratio [A⁻]/[HA] changes only slightly [1]."
      }
    ]
  },
  {
    "id": "entropy-gibbs",
    "grade": 13,
    "title": "Entropy and Gibbs free energy",
    "summary": "What entropy means, how to calculate entropy changes, and how ΔG = ΔH − TΔS decides whether a reaction is feasible.",
    "sections": [
      {
        "title": "Entropy",
        "body": "**Entropy (S)** measures the **number of ways particles and their energy can be arranged** (disorder). Units: **J K⁻¹ mol⁻¹**.\n\nEntropy **increases** when:\n- a solid melts or a liquid boils (solid < liquid < gas)\n- the number of **gas molecules increases** in a reaction\n- a solid dissolves\n- temperature rises\n\n**ΔS°reaction = ΣS°(products) − ΣS°(reactants)**\n\n**Worked example:** N₂(g) + 3H₂(g) → 2NH₃(g)\n\n| Substance | S° / J K⁻¹ mol⁻¹ |\n|---|---|\n| N₂(g) | 192 |\n| H₂(g) | 131 |\n| NH₃(g) | 193 |\n\nΔS° = 2(193) − [192 + 3(131)] = 386 − 585 = **−199 J K⁻¹ mol⁻¹**.\n\nThe value is negative: 4 moles of gas become 2, so there are fewer ways to arrange the particles."
      },
      {
        "title": "Gibbs free energy and feasibility",
        "body": "A reaction is **feasible** (can happen without outside energy) when the **Gibbs free energy change is negative**:\n\n**ΔG = ΔH − TΔS**\n\nUse T in kelvin and **convert ΔS to kJ** (divide by 1000) so units match ΔH.\n\n**Worked example:** CaCO₃(s) → CaO(s) + CO₂(g), ΔH = +178 kJ mol⁻¹, ΔS = +161 J K⁻¹ mol⁻¹.\n\nAt 298 K: ΔG = 178 − 298 × 0.161 = 178 − 48 = **+130 kJ mol⁻¹** → not feasible.\n\nIt becomes feasible when ΔG = 0: T = ΔH ÷ ΔS = 178 ÷ 0.161 ≈ **1106 K**.\n\n| ΔH | ΔS | Feasible? |\n|---|---|---|\n| − | + | always |\n| + | − | never |\n| − | − | at low T |\n| + | + | at high T |\n\nA negative ΔG says nothing about **rate**: diamond turning into graphite is feasible but extremely slow because the activation energy is high."
      },
      {
        "title": "Predicting and comparing entropy",
        "body": "Every substance has a **positive standard entropy, S°**, measured at 298 K and 100 kPa. Only a **perfect crystal at 0 K** has zero entropy, because its particles have just one possible arrangement and no energy to share.\n\nYou can often predict the **sign of ΔS** without data:\n\n| Change | Sign of ΔS | Why |\n|---|---|---|\n| solid → liquid → gas | **+** | particles gain freedom to move |\n| more moles of gas in products | **+** | gases have by far the highest entropy |\n| fewer moles of gas in products | **−** | fewer ways to arrange particles |\n| solid dissolving in water | usually **+** | ions spread through the solution |\n| heating a substance | **+** | more ways to share out the energy |\n| precipitation from solution | **−** | ions become fixed in a lattice |\n\n**Comparing substances:**\n- gases ≫ liquids > solids;\n- for similar states, **larger, more complex** particles have higher entropy (more ways to vibrate and rotate): S°(C₂H₆) > S°(CH₄);\n- hard, strongly bonded solids such as diamond have very low entropy (2.4 J K⁻¹ mol⁻¹), softer solids higher.\n\nWhen counting gas moles, **look at the state symbols carefully**: in combustion questions water is often a liquid, which changes the sign completely."
      },
      {
        "title": "Gibbs energy, temperature and stability",
        "body": "Because **ΔG = ΔH − TΔS**, a graph of ΔG against T is a straight line with **intercept ΔH** and **gradient −ΔS** (assuming ΔH and ΔS hardly change with temperature).\n\n- The line crosses ΔG = 0 at **T = ΔH ÷ ΔS**; this is the temperature at which the reaction \"switches\" feasibility.\n- At a **phase change** (melting point or boiling point) the two states are in equilibrium, so **ΔG = 0** and **ΔS = ΔH ÷ T**.\n\n**Endothermic reactions that happen on their own** must have a large positive ΔS. Dissolving ammonium nitrate (used in instant cold packs) takes in heat, yet happens readily because the ions spread out into the solution, so TΔS is bigger than ΔH.\n\n**Linking the three feasibility tests:**\n- ΔG° negative ⇔ E°cell positive (ΔG° = −nFE°cell) ⇔ equilibrium constant greater than 1.\n- All three are about the **position of equilibrium**, not the speed.\n\n**Thermodynamic vs kinetic stability:**\n- A substance is **thermodynamically unstable** if its decomposition has negative ΔG.\n- It is **kinetically stable** if that change has such a high activation energy that it is extremely slow. Petrol in air, diamond and sugar (sucrose) in air are all kinetically stable: they need a spark, very high temperature or enzymes to react at a useful rate."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: ΔS and ΔG for burning methane**\n\nCH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890 kJ mol⁻¹.\nS° / J K⁻¹ mol⁻¹: CH₄ 186, O₂ 205, CO₂ 214, H₂O(l) 70.\n\nΔS = [214 + 2(70)] − [186 + 2(205)] = 354 − 596 = **−242 J K⁻¹ mol⁻¹** (3 mol gas → 1 mol gas).\n\nΔG at 298 K = −890 − 298 × (−0.242) = −890 + 72 = **−818 kJ mol⁻¹**: feasible, even though ΔS is negative, because ΔH is so negative.\n\n**Example 2: an endothermic change that happens**\n\nNH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq): ΔH = +25.7 kJ mol⁻¹, ΔS = +108.7 J K⁻¹ mol⁻¹.\n\nΔG at 298 K = 25.7 − 298 × 0.1087 = 25.7 − 32.4 = **−6.7 kJ mol⁻¹** → feasible. The solution cools as it dissolves.\n\n**Example 3: boiling point from ΔH and ΔS**\n\nFor H₂O(l) → H₂O(g): ΔH = +40.7 kJ mol⁻¹, ΔS = +109 J K⁻¹ mol⁻¹.\n\nAt the boiling point ΔG = 0, so T = 40.7 ÷ 0.109 = **373 K** (100 °C).\n\n**Example 4: the Haber process**\n\nFrom the earlier section, N₂ + 3H₂ → 2NH₃ has ΔH = −92 kJ mol⁻¹ and ΔS = −199 J K⁻¹ mol⁻¹.\n\nΔG = 0 when T = 92 ÷ 0.199 = **462 K**. Below this, the forward reaction is feasible under standard conditions; above it, it is not. Industry still runs at about 700 K, because at low temperature the rate is far too slow; high pressure pushes the equilibrium back towards ammonia. This is the classic compromise between thermodynamics and kinetics."
      },
      {
        "title": "Common mistakes",
        "body": "- **Not converting ΔS to kJ.** ΔS is usually given in J K⁻¹ mol⁻¹; divide by 1000 before using it with ΔH in kJ mol⁻¹. This is the single most common lost mark.\n- **Using °C instead of kelvin.** Add 273 to any Celsius temperature.\n- **Forgetting the coefficients** when calculating ΔS from S° values (2 × S° for 2 mol).\n- **Treating S° of elements as zero.** Unlike ΔH_f, standard entropies of elements are **not** zero.\n- **Missing state symbols:** H₂O(l) and H₂O(g) have very different entropies (about 70 and 189 J K⁻¹ mol⁻¹).\n- **Saying a negative ΔG means the reaction is fast.** It only means it is feasible."
      },
      {
        "title": "Exam tips",
        "body": "- Show units on every line and state \"ΔS = −0.242 kJ K⁻¹ mol⁻¹\" explicitly when you convert.\n- When asked to **explain the sign of ΔS**, refer to **moles of gas** or **change of state** and use the idea of **more (or fewer) ways of arranging particles and energy**.\n- For \"the minimum temperature for feasibility\", set ΔG = 0 and solve T = ΔH ÷ ΔS; say the reaction is feasible **above** (or below) that temperature depending on the signs.\n- If asked why a feasible reaction is not observed, the answer is almost always **high activation energy**."
      }
    ],
    "facts": [
      {
        "name": "Entropy",
        "note": "A measure of the number of ways particles and energy can be arranged; units J K⁻¹ mol⁻¹."
      },
      {
        "name": "Entropy change",
        "note": "ΔS = ΣS(products) − ΣS(reactants)."
      },
      {
        "name": "Gibbs equation",
        "note": "ΔG = ΔH − TΔS; reaction feasible when ΔG ≤ 0 (convert ΔS to kJ)."
      },
      {
        "name": "Temperature for feasibility",
        "note": "Reaction becomes feasible at T = ΔH/ΔS (when ΔG = 0)."
      },
      {
        "name": "Zero entropy",
        "note": "Only a perfect crystal at 0 K has zero entropy; all substances have positive S° at 298 K."
      },
      {
        "name": "ΔG against T",
        "note": "Straight line with intercept ΔH and gradient −ΔS; crosses zero at T = ΔH/ΔS."
      },
      {
        "name": "Phase change",
        "note": "At a melting or boiling point ΔG = 0, so ΔS = ΔH/T."
      },
      {
        "name": "Kinetic stability",
        "note": "A change with negative ΔG may not happen because its activation energy is too high."
      }
    ],
    "quiz": [
      {
        "q": "Which change has a negative entropy change?",
        "options": [
          "Ice melting",
          "Water boiling",
          "Steam condensing",
          "Salt dissolving"
        ],
        "answer": 2,
        "why": "Gas becoming liquid reduces the number of ways to arrange the particles."
      },
      {
        "q": "A reaction has ΔH = +40 kJ mol⁻¹ and ΔS = +100 J K⁻¹ mol⁻¹. Above what temperature is it feasible?",
        "options": [
          "0.4 K",
          "4000 K",
          "140 K",
          "400 K"
        ],
        "answer": 3,
        "why": "T = ΔH/ΔS = 40 ÷ 0.100 = 400 K."
      },
      {
        "q": "When is a reaction with negative ΔH and negative ΔS feasible?",
        "options": [
          "At low temperatures",
          "Never",
          "At high temperatures only",
          "At all temperatures"
        ],
        "answer": 0,
        "why": "ΔG = ΔH − TΔS: −TΔS is positive, so it stays small enough only at low T."
      },
      {
        "q": "ΔH = −92 kJ mol⁻¹, ΔS = −0.20 kJ K⁻¹ mol⁻¹. What is ΔG at 300 K?",
        "options": [
          "−152 kJ mol⁻¹",
          "−32 kJ mol⁻¹",
          "+32 kJ mol⁻¹",
          "−60 kJ mol⁻¹"
        ],
        "answer": 1,
        "why": "ΔG = −92 − 300 × (−0.20) = −92 + 60 = −32 kJ mol⁻¹."
      },
      {
        "q": "Using S° values C(graphite) 5.7, O₂(g) 205 and CO₂(g) 214 J K⁻¹ mol⁻¹, what is ΔS for C(s) + O₂(g) → CO₂(g)?",
        "options": [
          "+424.7 J K⁻¹ mol⁻¹",
          "−3.3 J K⁻¹ mol⁻¹",
          "+3.3 J K⁻¹ mol⁻¹",
          "+214 J K⁻¹ mol⁻¹"
        ],
        "answer": 2,
        "why": "ΔS = 214 − (5.7 + 205) = +3.3 J K⁻¹ mol⁻¹."
      },
      {
        "q": "Which has the highest standard entropy?",
        "options": [
          "NaCl(s)",
          "H₂O(l)",
          "Hg(l)",
          "CO₂(g)"
        ],
        "answer": 3,
        "why": "Gases have far higher entropy than liquids or solids."
      },
      {
        "q": "Diamond turning into graphite has a negative ΔG, yet diamonds last. Why?",
        "options": [
          "The reaction has a very high activation energy, so diamond is kinetically stable",
          "Diamond has a higher entropy than graphite",
          "ΔH for the change is positive",
          "The reaction only happens above 0 K"
        ],
        "answer": 0,
        "why": "Feasibility does not mean speed; the barrier is so high that the rate is negligible."
      },
      {
        "q": "A reaction has a positive ΔH and a negative ΔS. When is it feasible?",
        "options": [
          "At high temperatures only",
          "Never, at any temperature",
          "At low temperatures only",
          "At all temperatures"
        ],
        "answer": 1,
        "why": "ΔG = ΔH − TΔS is then positive + positive, so always positive."
      },
      {
        "q": "Ammonium nitrate dissolves in water endothermically but without any help. Why?",
        "options": [
          "ΔH is negative",
          "The solution is at 0 K",
          "TΔS is larger than ΔH, so ΔG is negative",
          "Entropy decreases as the solid dissolves"
        ],
        "answer": 2,
        "why": "A large positive ΔS makes −TΔS outweigh the positive ΔH."
      },
      {
        "q": "At the melting point of a solid, ΔG for melting is:",
        "options": [
          "positive",
          "negative",
          "equal to ΔH",
          "zero"
        ],
        "answer": 3,
        "why": "Solid and liquid are in equilibrium at the melting point, so ΔG = 0."
      }
    ],
    "written": {
      "prompt": "For a reaction, ΔH = +50 kJ mol⁻¹ and ΔS = +200 J K⁻¹ mol⁻¹. (a) Explain what the positive ΔS suggests about the reaction. (b) Calculate ΔG at 200 K and at 300 K. (c) Find the minimum temperature at which the reaction is feasible, and explain why it might still not be observed at that temperature.",
      "outline": "(a) Products more disordered, e.g. more moles of gas or a solid forming a gas. (b) ΔS = 0.200 kJ K⁻¹ mol⁻¹. At 200 K: ΔG = 50 − 40 = +10 kJ mol⁻¹ (not feasible). At 300 K: ΔG = 50 − 60 = −10 kJ mol⁻¹ (feasible). (c) T = 50 ÷ 0.200 = 250 K. It may not be seen because the activation energy is high so the rate is very slow (kinetic, not thermodynamic, control)."
    },
    "cards": [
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
      ],
      [
        "Sign of ΔS when 3 mol gas → 1 mol gas",
        "Negative."
      ],
      [
        "At a boiling point, ΔS = ?",
        "ΔH ÷ T (because ΔG = 0)."
      ],
      [
        "Gradient of a ΔG against T graph",
        "−ΔS."
      ],
      [
        "Kinetically stable means…",
        "Feasible change, but too slow because of a high activation energy."
      ]
    ],
    "practice": [
      {
        "prompt": "Ethane burns: 2C₂H₆(g) + 7O₂(g) → 4CO₂(g) + 6H₂O(l), ΔH = −3120 kJ mol⁻¹. S° / J K⁻¹ mol⁻¹: C₂H₆ 229, O₂ 205, CO₂ 214, H₂O(l) 70. (a) Predict, with a reason, the sign of ΔS. (b) Calculate ΔS. (c) Calculate ΔG at 298 K and state whether the reaction is feasible.",
        "outline": "(a) Negative: 9 mol of gas form 4 mol of gas (water is liquid) [1]. (b) ΔS = [4(214) + 6(70)] − [2(229) + 7(205)] = (856 + 420) − (458 + 1435) = 1276 − 1893 = −617 J K⁻¹ mol⁻¹ [2]. (c) ΔG = −3120 − 298 × (−0.617) = −3120 + 184 = −2936 kJ mol⁻¹ [1]; negative so feasible [1]."
      },
      {
        "prompt": "For the decomposition of magnesium carbonate, MgCO₃(s) → MgO(s) + CO₂(g), ΔH = +117 kJ mol⁻¹ and ΔS = +175 J K⁻¹ mol⁻¹. (a) Explain the sign of ΔS. (b) Calculate ΔG at 298 K. (c) Calculate the lowest temperature at which the decomposition becomes feasible. (d) Sketch a graph of ΔG against T for this reaction, labelling the intercept and the point where ΔG = 0. (e) Use ideas about polarisation to predict whether BaCO₃ would need a higher or lower temperature, and explain.",
        "outline": "(a) Positive: a gas is produced from a solid, many more ways to arrange particles [1]. (b) ΔG = 117 − 298 × 0.175 = 117 − 52.2 = +64.9 kJ mol⁻¹ (not feasible) [2]. (c) T = 117 ÷ 0.175 = 669 K (accept 668–669 K) [1]. (d) Straight line, intercept +117 at T = 0, negative gradient (−ΔS), crossing zero at about 669 K [2]. (e) Higher temperature [1]: Ba²⁺ is larger, lower charge density, polarises the carbonate ion less, so C–O bonds are weakened less [1]."
      }
    ]
  },
  {
    "id": "kinetics-a2",
    "grade": 13,
    "title": "Rate equations and mechanisms",
    "summary": "Orders of reaction, rate equations and rate constants, half-lives, and how the rate-determining step links the rate equation to a mechanism.",
    "sections": [
      {
        "title": "Orders and rate equations",
        "body": "**Rate = k[A]ᵐ[B]ⁿ**, where m and n are the **orders** with respect to A and B and **k** is the **rate constant**. Orders are found **by experiment**, not from the equation.\n\n| Order | Doubling [A] multiplies rate by | Rate–concentration graph |\n|---|---|---|\n| 0 | 1 | horizontal line |\n| 1 | 2 | straight line through origin |\n| 2 | 4 | upward curve |\n\n**Initial rates example** for A + B → products:\n\n| Expt | [A] | [B] | Initial rate / mol dm⁻³ s⁻¹ |\n|---|---|---|---|\n| 1 | 0.10 | 0.10 | 2.0 × 10⁻⁴ |\n| 2 | 0.20 | 0.10 | 4.0 × 10⁻⁴ |\n| 3 | 0.10 | 0.20 | 8.0 × 10⁻⁴ |\n\n[A] doubles → rate doubles: **first order in A**. [B] doubles → rate × 4: **second order in B**. Rate = k[A][B]².\n\nk = 2.0 × 10⁻⁴ ÷ (0.10 × 0.10²) = **0.20 dm⁶ mol⁻² s⁻¹**. Units of k depend on overall order."
      },
      {
        "title": "Half-life, mechanisms and catalysts",
        "body": "For a **first-order** reaction the **half-life is constant**: the time to halve the concentration is the same however much is left. **k = 0.693 ÷ t½**. Radioactive decay is a familiar example.\n\nOn a concentration–time graph, constant half-life shows first order; a straight line falling steadily shows zero order.\n\n**Rate-determining step:** the **slowest step** in a mechanism. Only the species in (or before) this step appear in the rate equation.\n- Hydrolysis of (CH₃)₃CBr: rate = k[(CH₃)₃CBr], so the slow step involves only the halogenoalkane → **Sɴ1**.\n- Hydrolysis of CH₃CH₂Br: rate = k[CH₃CH₂Br][OH⁻] → **Sɴ2**, one step with both species.\n\n**Catalysts:**\n- **Homogeneous** (same phase): Fe²⁺/Fe³⁺ speed up the reaction of I⁻ with S₂O₈²⁻ by changing oxidation state and back.\n- **Heterogeneous** (different phase): iron in the Haber process; reactants **adsorb** on the surface, bonds weaken, products **desorb**."
      },
      {
        "title": "Measuring rates and reading graphs",
        "body": "**Ways to follow a reaction:** measure something that changes with concentration.\n- **Colorimetry**, when a reactant or product is coloured (for example iodine).\n- **Volume of gas** given off, or **loss of mass** as gas escapes.\n- **Titration** of samples taken at intervals and **quenched** (cooled or diluted, or a catalyst neutralised) to stop the reaction.\n- **Clock reactions:** time how long it takes to reach a fixed point; the initial rate is proportional to **1/time**.\n\n**Concentration–time graphs:**\n\n| Order | Shape | Half-life |\n|---|---|---|\n| 0 | straight line sloping down | gets shorter as concentration falls |\n| 1 | curve (exponential decay) | **constant** |\n| 2 | steeper curve that levels off more | gets **longer** as concentration falls |\n\nThe **rate at any moment** is the gradient of the tangent to the concentration–time curve. Draw the tangent at a chosen time, pick two points far apart on it, and calculate change in concentration ÷ change in time.\n\n**Rate–concentration graphs:** plot the rates you found against concentration. A horizontal line means zero order; a straight line through the origin, first order; an upward curve, second order (a plot of rate against [A]² would then be a straight line).\n\n**Pseudo-order:** if one reactant is in large excess, its concentration hardly changes, so it seems not to affect the rate. This lets you study the order of the other reactant on its own.\n\n**Temperature and k:** raising the temperature increases the rate constant k (more collisions have energy ≥ Ea). The orders stay the same; only k changes. A catalyst also changes k, by providing a route with a lower activation energy."
      },
      {
        "title": "Catalysis in detail",
        "body": "**Homogeneous catalysts** are in the same phase as the reactants. They work by forming an **intermediate**, so the reaction goes by a different route with a lower Ea.\n\n*Iron ions catalysing peroxodisulfate and iodide:* the uncatalysed reaction is slow because two **negative ions repel**.\n- S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺\n- 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂\n\nEach step is between oppositely charged ions, and the iron is regenerated. Either Fe²⁺ or Fe³⁺ can start the cycle. This works because the **E° of Fe³⁺/Fe²⁺ (+0.77 V) lies between** those of I₂/I⁻ (+0.54 V) and S₂O₈²⁻/SO₄²⁻ (+2.01 V).\n\n*Nitrogen oxides in the atmosphere:* NO₂ catalyses the oxidation of SO₂, helping to form acid rain:\n- SO₂ + NO₂ → SO₃ + NO\n- NO + ½O₂ → NO₂\n\n**Heterogeneous catalysts** are in a different phase, usually a solid with gases. Steps: **adsorption** of reactants onto active sites, weakening of bonds and reaction, then **desorption** of products.\n- Iron in the Haber process; vanadium(V) oxide in the Contact process.\n- **Catalytic converters** in car exhausts (platinum, palladium, rhodium on a ceramic honeycomb): 2CO + 2NO → 2CO₂ + N₂.\n- Adsorption must be **neither too strong** (products would not leave) **nor too weak** (reactants would not stick). Lead poisons catalytic converters by adsorbing permanently."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: orders from initial rates**\n\n| Expt | [A] / mol dm⁻³ | [B] / mol dm⁻³ | Initial rate / mol dm⁻³ s⁻¹ |\n|---|---|---|---|\n| 1 | 0.10 | 0.10 | 2.0 × 10⁻⁴ |\n| 2 | 0.20 | 0.10 | 8.0 × 10⁻⁴ |\n| 3 | 0.10 | 0.30 | 6.0 × 10⁻⁴ |\n\n- 1 → 2: [A] × 2, rate × 4 → **second order in A**.\n- 1 → 3: [B] × 3, rate × 3 → **first order in B**.\n- Rate = k[A]²[B]; k = 2.0 × 10⁻⁴ ÷ (0.10² × 0.10) = **0.20 dm⁶ mol⁻² s⁻¹**.\n- Predict the rate when [A] = 0.30 and [B] = 0.20: 0.20 × 0.30² × 0.20 = **3.6 × 10⁻³ mol dm⁻³ s⁻¹**.\n\n**Example 2: half-life**\n\nA first-order reaction has t½ = 25 s. k = 0.693 ÷ 25 = **0.0277 s⁻¹**. Starting at 0.80 mol dm⁻³, after 100 s (four half-lives): 0.80 → 0.40 → 0.20 → 0.10 → **0.050 mol dm⁻³**.\n\n**Example 3: a mechanism that fits a rate equation**\n\n2NO₂ + F₂ → 2NO₂F has rate = k[NO₂][F₂]. A mechanism that fits:\n- Step 1 (slow): NO₂ + F₂ → NO₂F + F\n- Step 2 (fast): NO₂ + F → NO₂F\n\nThe slow step contains one NO₂ and one F₂, matching the rate equation. The steps add up to the overall equation, and F is an **intermediate**.\n\n**Example 4: units of k**\n\nRate = k[X][Y]: k = rate ÷ ([X][Y]) → (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)² = **dm³ mol⁻¹ s⁻¹**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Taking orders from the balanced equation.** Orders come only from experimental data.\n- **Changing two concentrations at once** when comparing experiments. Choose a pair where only one concentration changes, or divide out the known effect of the other.\n- **Wrong units for k.** Work them out each time by rearranging the rate equation; do not guess.\n- **Using t½ = 0.693/k for zero- or second-order reactions.** Constant half-life is only for first order.\n- **Writing a mechanism whose steps do not add up** to the overall equation, or whose slow step does not match the rate equation.\n- **Calling an intermediate a catalyst.** A catalyst is used and then regenerated; an intermediate is made and then used up."
      },
      {
        "title": "Exam tips",
        "body": "- When deducing orders, write one sentence per reactant: \"From experiments 1 and 2, [A] doubles and the rate quadruples, so the order with respect to A is 2.\"\n- Draw tangents with a long ruler-straight line and show the triangle you used.\n- When asked to suggest a mechanism, include **every species in the rate equation** in or before the slow step, and nothing else.\n- For catalysis by transition metal ions, **quote the E° values** to show both steps are feasible."
      }
    ],
    "facts": [
      {
        "name": "Rate equation",
        "note": "Rate = k[A]ᵐ[B]ⁿ; orders found by experiment; overall order = m + n."
      },
      {
        "name": "First-order half-life",
        "note": "Constant; k = 0.693 / t½."
      },
      {
        "name": "Rate-determining step",
        "note": "The slowest step of a mechanism; its species appear in the rate equation."
      },
      {
        "name": "Units of k",
        "note": "First order s⁻¹; second order dm³ mol⁻¹ s⁻¹; third order dm⁶ mol⁻² s⁻¹."
      },
      {
        "name": "Zero-order graph",
        "note": "Concentration–time is a straight line; rate does not depend on concentration."
      },
      {
        "name": "Homogeneous catalysis by Fe²⁺/Fe³⁺",
        "note": "S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺, then 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂."
      },
      {
        "name": "Heterogeneous catalysis",
        "note": "Adsorption onto active sites, bonds weaken, reaction, desorption of products."
      },
      {
        "name": "Temperature and k",
        "note": "Higher temperature increases the rate constant; orders do not change."
      }
    ],
    "quiz": [
      {
        "q": "Rate = k[X]². What are the units of k?",
        "options": [
          "s⁻¹",
          "mol dm⁻³ s⁻¹",
          "dm³ mol⁻¹ s⁻¹",
          "dm⁶ mol⁻² s⁻¹"
        ],
        "answer": 2,
        "why": "k = rate ÷ [X]² = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)² = dm³ mol⁻¹ s⁻¹."
      },
      {
        "q": "A first-order reaction has a half-life of 69.3 s. What is k?",
        "options": [
          "0.0100 s⁻¹",
          "48.0 s⁻¹",
          "0.693 s⁻¹",
          "100 s⁻¹"
        ],
        "answer": 0,
        "why": "k = 0.693 ÷ 69.3 = 0.0100 s⁻¹."
      },
      {
        "q": "Tripling [Y] leaves the rate unchanged. The order with respect to Y is:",
        "options": [
          "1",
          "3",
          "2",
          "0"
        ],
        "answer": 3,
        "why": "Rate does not depend on [Y] at all, so it is zero order."
      },
      {
        "q": "Rate = k[RBr] for a halogenoalkane hydrolysed by OH⁻. This suggests:",
        "options": [
          "An Sɴ2 mechanism",
          "An Sɴ1 mechanism",
          "OH⁻ is in the slow step",
          "The reaction is zero order overall"
        ],
        "answer": 1,
        "why": "Only RBr is in the slow step: it ionises first, then OH⁻ attacks the carbocation (Sɴ1)."
      },
      {
        "q": "A concentration–time graph is a straight line sloping downwards. What is the order?",
        "options": [
          "Zero",
          "First",
          "Second",
          "Third"
        ],
        "answer": 0,
        "why": "A constant gradient means the rate does not depend on concentration."
      },
      {
        "q": "Rate = k[A][B]². What is the overall order?",
        "options": [
          "2",
          "3",
          "4",
          "1"
        ],
        "answer": 1,
        "why": "Overall order = 1 + 2 = 3."
      },
      {
        "q": "What are the units of k for rate = k[A][B]²?",
        "options": [
          "s⁻¹",
          "dm³ mol⁻¹ s⁻¹",
          "dm⁶ mol⁻² s⁻¹",
          "mol dm⁻³ s⁻¹"
        ],
        "answer": 2,
        "why": "k = rate ÷ conc³: mol dm⁻³ s⁻¹ ÷ mol³ dm⁻⁹ = dm⁶ mol⁻² s⁻¹."
      },
      {
        "q": "What fraction of a first-order reactant remains after three half-lives?",
        "options": [
          "1/3",
          "1/6",
          "1/9",
          "1/8"
        ],
        "answer": 3,
        "why": "½ × ½ × ½ = 1/8."
      },
      {
        "q": "What is a homogeneous catalyst?",
        "options": [
          "A catalyst in the same phase as the reactants",
          "A catalyst that is a solid",
          "A catalyst that is used up in the reaction",
          "A catalyst that only works on gases"
        ],
        "answer": 0,
        "why": "Homogeneous means the same phase, e.g. aqueous ions with aqueous reactants."
      },
      {
        "q": "Why does Fe²⁺ speed up the reaction between S₂O₈²⁻ and I⁻?",
        "options": [
          "It raises the activation energy",
          "Each new step is between oppositely charged ions, so Ea is lower",
          "It removes iodine as it forms",
          "It increases the temperature of the mixture"
        ],
        "answer": 1,
        "why": "The direct reaction involves two negative ions that repel; the catalysed route avoids this."
      }
    ],
    "written": {
      "prompt": "For the reaction 2NO(g) + O₂(g) → 2NO₂(g): doubling [NO] with [O₂] fixed makes the rate four times faster; doubling [O₂] with [NO] fixed doubles the rate. When [NO] = 0.010 and [O₂] = 0.020 mol dm⁻³ the rate is 1.4 × 10⁻⁴ mol dm⁻³ s⁻¹. (a) Write the rate equation. (b) Calculate k with units. (c) Suggest whether the reaction could happen in a single step, giving a reason.",
      "outline": "(a) Second order in NO, first in O₂: rate = k[NO]²[O₂]. (b) k = 1.4 × 10⁻⁴ ÷ (0.010² × 0.020) = 1.4 × 10⁻⁴ ÷ 2.0 × 10⁻⁶ = 70 dm⁶ mol⁻² s⁻¹. (c) Possible: the orders match the equation's coefficients, so a single three-particle collision fits the rate equation; but three-body collisions are rare, so a two-step mechanism with a fast first equilibrium is also consistent. Reason linked to rate equation."
    },
    "cards": [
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
      ],
      [
        "Half-life of a second-order reaction as concentration falls",
        "Gets longer."
      ],
      [
        "How to find a rate from a concentration–time curve",
        "Gradient of the tangent at that time."
      ],
      [
        "Three stages of heterogeneous catalysis",
        "Adsorption, reaction (bonds weaken), desorption."
      ],
      [
        "Clock reaction: initial rate ∝ ?",
        "1 / time."
      ]
    ],
    "practice": [
      {
        "prompt": "The decomposition of N₂O₅ is first order with k = 5.0 × 10⁻⁴ s⁻¹. (a) Calculate the half-life. (b) The starting concentration is 0.040 mol dm⁻³. What is the concentration after three half-lives, and how long does that take? (c) Calculate the initial rate.",
        "outline": "(a) t½ = 0.693 ÷ 5.0 × 10⁻⁴ = 1386 s (≈ 1390 s) [1]. (b) 0.040 → 0.020 → 0.010 → 0.0050 mol dm⁻³ [1]; time = 3 × 1386 = 4158 s (≈ 4160 s) [1]. (c) Rate = k[N₂O₅] = 5.0 × 10⁻⁴ × 0.040 = 2.0 × 10⁻⁵ mol dm⁻³ s⁻¹ [2]."
      },
      {
        "prompt": "Propanone reacts with iodine in acid: CH₃COCH₃ + I₂ → CH₃COCH₂I + HI. Results: Expt 1: [propanone] 0.40, [I₂] 0.0020, [H⁺] 0.20, rate 4.0 × 10⁻⁶. Expt 2: 0.80, 0.0020, 0.20, rate 8.0 × 10⁻⁶. Expt 3: 0.40, 0.0040, 0.20, rate 4.0 × 10⁻⁶. Expt 4: 0.40, 0.0020, 0.40, rate 8.0 × 10⁻⁶ (concentrations in mol dm⁻³, rates in mol dm⁻³ s⁻¹). (a) Deduce the order with respect to each reactant. (b) Write the rate equation and calculate k with units. (c) Explain what the results suggest about the role of H⁺ and about when iodine takes part in the mechanism. (d) Suggest a practical method to follow this reaction.",
        "outline": "(a) Propanone: conc × 2, rate × 2 → first order [1]; iodine: conc × 2, rate unchanged → zero order [1]; H⁺: conc × 2, rate × 2 → first order [1]. (b) Rate = k[CH₃COCH₃][H⁺] [1]; k = 4.0 × 10⁻⁶ ÷ (0.40 × 0.20) = 5.0 × 10⁻⁵ dm³ mol⁻¹ s⁻¹ [2]. (c) H⁺ appears in the rate equation but not in the overall equation, so it is a catalyst involved in/before the rate-determining step [1]; iodine is zero order, so it reacts in a fast step after the rate-determining step [1]. (d) Colorimetry: follow the fading of the brown iodine colour (or titrate quenched samples with sodium thiosulfate) [1]."
      }
    ]
  },
  {
    "id": "transition-elements",
    "grade": 13,
    "title": "Transition elements",
    "summary": "What makes an element a transition element, variable oxidation states, complex ions and their shapes and colours, and redox titrations.",
    "sections": [
      {
        "title": "Properties and complex ions",
        "body": "A **transition element** is a d-block element that forms **one or more stable ions with an incomplete d subshell**. Scandium (Sc³⁺: 3d⁰) and zinc (Zn²⁺: 3d¹⁰) are d-block but **not** transition elements.\n\nElectron configurations: **4s fills before 3d but empties first**. Fe = [Ar]3d⁶4s², so Fe²⁺ = [Ar]3d⁶ and Fe³⁺ = [Ar]3d⁵. Note Cr = [Ar]3d⁵4s¹ and Cu = [Ar]3d¹⁰4s¹.\n\n**Typical properties:** variable oxidation states, coloured compounds, catalytic activity, and forming **complex ions**.\n\nA **complex ion** is a central metal ion bonded to **ligands** by **dative (coordinate) bonds**. A ligand donates a lone pair: H₂O, NH₃, Cl⁻, CN⁻ (monodentate); ethane-1,2-diamine (bidentate); EDTA⁴⁻ (hexadentate).\n\n| Coordination number | Shape | Example |\n|---|---|---|\n| 6 | octahedral | [Cu(H₂O)₆]²⁺ |\n| 4 | tetrahedral | [CuCl₄]²⁻ |\n| 4 | square planar | cisplatin, Pt(NH₃)₂Cl₂ |\n| 2 | linear | [Ag(NH₃)₂]⁺ |\n\nComplexes can show **cis–trans** and **optical isomerism**; cisplatin, used in cancer treatment, is the cis isomer."
      },
      {
        "title": "Colour, ligand exchange and redox",
        "body": "**Colour:** ligands split the five d orbitals into two energy levels (ΔE). An electron absorbs visible light of energy ΔE to jump up; we see the **complementary colour**. A different ligand or oxidation state changes ΔE, so changes the colour.\n\n**Ligand exchange** (copper):\n- [Cu(H₂O)₆]²⁺ (pale blue) + excess NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ (**deep blue**)\n- [Cu(H₂O)₆]²⁺ + 4Cl⁻ (conc. HCl) → [CuCl₄]²⁻ (**yellow-green**)\n\nA more stable complex has a larger **stability constant, Kstab**. In blood, CO binds to the iron of haemoglobin more strongly than O₂.\n\n**Redox titration:** manganate(VII) oxidises iron(II), self-indicating (colourless to pale pink):\n\nMnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺\n\n**Worked example:** 25.0 cm³ of Fe²⁺ needs 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄.\n- mol MnO₄⁻ = 0.0200 × 0.0200 = 4.00 × 10⁻⁴\n- mol Fe²⁺ = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³\n- [Fe²⁺] = 2.00 × 10⁻³ ÷ 0.0250 = **0.0800 mol dm⁻³**"
      },
      {
        "title": "Variable oxidation states and redox",
        "body": "The 4s and 3d sub-shells are **close in energy**, so transition elements can lose different numbers of electrons and show **variable oxidation states**. The maximum oxidation state usually equals the number of 4s + 3d electrons, up to manganese (+7 in MnO₄⁻).\n\n| Element | Common oxidation states | Examples |\n|---|---|---|\n| Cr | +3, +6 | Cr³⁺ (green), Cr₂O₇²⁻ (orange), CrO₄²⁻ (yellow) |\n| Mn | +2, +4, +7 | Mn²⁺ (very pale pink), MnO₂ (black), MnO₄⁻ (purple) |\n| Fe | +2, +3 | Fe²⁺ (pale green), Fe³⁺ (yellow/brown) |\n| Cu | +1, +2 | Cu⁺ (usually white compounds), Cu²⁺ (blue) |\n\n**Chromate and dichromate:** 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. Adding acid turns the solution from **yellow to orange**; adding alkali turns it back. This is **not** redox: chromium stays +6.\n\n**Dichromate as an oxidising agent:** Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (E° = +1.33 V), orange → green. With iron(II), the ratio is **Cr₂O₇²⁻ : Fe²⁺ = 1 : 6**.\n\n**Reactions with hydroxide and ammonia** (precipitates of the metal hydroxide):\n\n| Ion | + NaOH(aq) | + excess NaOH | + excess NH₃(aq) |\n|---|---|---|---|\n| Cu²⁺ | blue precipitate | no change | dissolves → **deep blue** solution |\n| Fe²⁺ | green precipitate, turns brown in air | no change | no change |\n| Fe³⁺ | **red-brown** precipitate | no change | no change |\n| Mn²⁺ | off-white precipitate, darkens in air | no change | no change |\n| Cr³⁺ | grey-green precipitate | dissolves → dark green solution | — |\n\n**Using E° values:** a species will oxidise another if its E° is more positive. For example, MnO₄⁻/Mn²⁺ (+1.52 V) can oxidise Fe²⁺ (Fe³⁺/Fe²⁺ +0.77 V), and so can Cr₂O₇²⁻/Cr³⁺ (+1.33 V)."
      },
      {
        "title": "Ligands, stability constants and isomerism",
        "body": "**Denticity** is the number of dative bonds a ligand forms:\n- **monodentate**: H₂O, NH₃, Cl⁻, CN⁻, OH⁻;\n- **bidentate**: ethane-1,2-diamine (**en**, H₂NCH₂CH₂NH₂) and ethanedioate (C₂O₄²⁻), each with two donor atoms;\n- **polydentate**: EDTA⁴⁻ forms six bonds.\n\nThe **coordination number** counts dative bonds, not ligands: [Co(en)₃]³⁺ has 3 ligands but coordination number **6**.\n\n**Stability constant, Kstab:** for the overall formation of a complex from the aqua ion, e.g.\n\n[Cu(H₂O)₆]²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4H₂O\n\n**Kstab = [Cu(NH₃)₄(H₂O)₂²⁺] ÷ ([Cu(H₂O)₆²⁺][NH₃]⁴)**\n\nWater is left out because it is the solvent. A **larger Kstab means a more stable complex**; a ligand will replace another if it forms a complex with a larger Kstab. Polydentate ligands form very stable complexes partly because **entropy increases**: one EDTA⁴⁻ releases six water molecules, so the number of free particles rises from 2 to 7.\n\n**Isomerism in complexes:**\n- **cis–trans (geometric):** square planar Pt(NH₃)₂Cl₂, or octahedral [Co(NH₃)₄Cl₂]⁺, with two identical ligands next to each other (cis, 90°) or opposite (trans, 180°).\n- **Optical:** octahedral complexes with **three bidentate ligands**, such as [Ni(en)₃]²⁺, or **cis**-[Co(en)₂Cl₂]⁺, are non-superimposable mirror images.\n\n**d-orbital splitting:** in an octahedral complex the d orbitals split into a lower set of three and an upper set of two; in a tetrahedral complex the pattern is reversed and the gap is smaller. Ions with **d⁰ (Sc³⁺) or d¹⁰ (Zn²⁺, Cu⁺)** cannot have an electron promoted between the sets, so their compounds are **colourless/white**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: oxidation states and electron configurations**\n\n[Co(NH₃)₄Cl₂]⁺: NH₃ is neutral, each Cl⁻ is −1, total charge +1 → Co + 0 − 2 = +1 → **Co is +3**. Co = [Ar]3d⁷4s², so Co³⁺ = **[Ar]3d⁶**.\n\nIn Cr₂O₇²⁻: 2Cr + 7(−2) = −2 → 2Cr = +12 → **Cr is +6**.\n\n**Example 2: dichromate titration**\n\n25.0 cm³ of Fe²⁺(aq) reacts with 20.0 cm³ of 0.0200 mol dm⁻³ K₂Cr₂O₇.\n- Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺\n- mol Cr₂O₇²⁻ = 0.0200 × 0.0200 = 4.00 × 10⁻⁴\n- mol Fe²⁺ = 6 × 4.00 × 10⁻⁴ = 2.40 × 10⁻³\n- [Fe²⁺] = 2.40 × 10⁻³ ÷ 0.0250 = **0.0960 mol dm⁻³**\n\n**Example 3: finding a reacting ratio**\n\n0.00250 mol of an ion Mⁿ⁺ needs 0.000500 mol of MnO₄⁻ to be oxidised to M³⁺. Each MnO₄⁻ gains 5 electrons → 0.00250 mol of electrons. So each M ion loses 0.00250 ÷ 0.00250 = 1 electron: the ion was **M²⁺**.\n\n**Example 4: explaining a colour change**\n\nAdding concentrated HCl to blue [Cu(H₂O)₆]²⁺ gives yellow-green [CuCl₄]²⁻. The **ligand changes** (H₂O → Cl⁻) and the **coordination number and shape change** (6, octahedral → 4, tetrahedral). Both change the d-orbital splitting ΔE, so a different frequency of light is absorbed and a different complementary colour is seen."
      },
      {
        "title": "Common mistakes",
        "body": "- **Removing 3d electrons before 4s** when forming ions. 4s electrons are always lost first.\n- **Forgetting Cr and Cu** have unusual configurations (3d⁵4s¹ and 3d¹⁰4s¹).\n- **Counting ligands, not bonds**, for coordination number with bidentate ligands.\n- **Saying colour is due to \"light emitted\"**. It is light **absorbed**; we see the complementary colour transmitted.\n- **Calling the chromate–dichromate change redox.** Cr stays +6; it is an acid–base equilibrium.\n- **Putting water into Kstab expressions.**"
      },
      {
        "title": "Exam tips",
        "body": "- For colour, use the full chain: **ligands split d orbitals → electron absorbs visible light of energy ΔE = hf to move to the higher level → remaining (complementary) colour is seen**.\n- Learn the precipitate colours with NaOH and NH₃ as a table; they appear in practical papers every year.\n- In redox titrations, always write the **ionic equation** and the **mole ratio** before calculating.\n- When asked to draw isomers, draw 3-D shapes with wedges and dashes, and draw the mirror image clearly for optical isomers."
      }
    ],
    "facts": [
      {
        "name": "Transition element",
        "note": "d-block element forming one or more stable ions with an incomplete d subshell."
      },
      {
        "name": "Complex ion",
        "note": "Central metal ion with ligands attached by dative bonds; coordination number = number of dative bonds."
      },
      {
        "name": "Colour",
        "note": "d orbitals split by ligands; electrons absorb light of energy ΔE; the complementary colour is seen."
      },
      {
        "name": "Manganate(VII) ratio",
        "note": "MnO₄⁻ : Fe²⁺ = 1 : 5 in acid; colourless to pale pink end point."
      },
      {
        "name": "Dichromate ratio",
        "note": "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺; orange to green; ratio 1 : 6."
      },
      {
        "name": "Stability constant",
        "note": "Kstab = [complex] ÷ ([aqua ion][ligand]ⁿ); larger Kstab means a more stable complex."
      },
      {
        "name": "Bidentate ligands",
        "note": "Ethane-1,2-diamine (en) and ethanedioate form two dative bonds each."
      },
      {
        "name": "Colourless ions",
        "note": "d⁰ and d¹⁰ ions (Sc³⁺, Zn²⁺, Cu⁺) cannot absorb visible light by d–d transitions."
      }
    ],
    "quiz": [
      {
        "q": "What is the electron configuration of Fe³⁺?",
        "options": [
          "[Ar]3d³4s²",
          "[Ar]3d⁶",
          "[Ar]3d⁵",
          "[Ar]3d⁴4s¹"
        ],
        "answer": 2,
        "why": "Fe is [Ar]3d⁶4s²; remove the two 4s electrons first, then one 3d: [Ar]3d⁵."
      },
      {
        "q": "Why is zinc not a transition element?",
        "options": [
          "Its only ion, Zn²⁺, has a full 3d subshell",
          "It is not in the d-block",
          "It forms no ions",
          "It has no 4s electrons"
        ],
        "answer": 0,
        "why": "Zn²⁺ is [Ar]3d¹⁰: the d subshell is full, not incomplete."
      },
      {
        "q": "What is the oxidation state of Cr in Cr₂O₇²⁻?",
        "options": [
          "+3",
          "+7",
          "+12",
          "+6"
        ],
        "answer": 3,
        "why": "2Cr + 7(−2) = −2, so 2Cr = +12 and each Cr is +6."
      },
      {
        "q": "What is the shape of [CuCl₄]²⁻?",
        "options": [
          "Octahedral",
          "Tetrahedral",
          "Linear",
          "Trigonal planar"
        ],
        "answer": 1,
        "why": "Four large Cl⁻ ligands around Cu²⁺ give a tetrahedral complex."
      },
      {
        "q": "What is the coordination number of cobalt in [Co(en)₃]³⁺?",
        "options": [
          "3",
          "4",
          "6",
          "9"
        ],
        "answer": 2,
        "why": "Each en ligand forms two dative bonds: 3 × 2 = 6."
      },
      {
        "q": "What is the oxidation state of cobalt in [Co(NH₃)₄Cl₂]⁺?",
        "options": [
          "+1",
          "+2",
          "+4",
          "+3"
        ],
        "answer": 3,
        "why": "Co + 0 + 2(−1) = +1, so Co = +3."
      },
      {
        "q": "Aqueous sodium hydroxide is added to Fe³⁺(aq). What is seen?",
        "options": [
          "A red-brown precipitate",
          "A green precipitate",
          "A deep blue solution",
          "No visible change"
        ],
        "answer": 0,
        "why": "Fe(OH)₃ is a red-brown precipitate."
      },
      {
        "q": "Which aqueous ion is colourless?",
        "options": [
          "Cu²⁺(aq)",
          "Sc³⁺(aq)",
          "Fe²⁺(aq)",
          "Cr³⁺(aq)"
        ],
        "answer": 1,
        "why": "Sc³⁺ is 3d⁰, so there are no d electrons to promote."
      },
      {
        "q": "What is the mole ratio of Cr₂O₇²⁻ to Fe²⁺ in their reaction in acid?",
        "options": [
          "1 : 5",
          "1 : 3",
          "1 : 6",
          "1 : 2"
        ],
        "answer": 2,
        "why": "Cr₂O₇²⁻ gains 6 electrons (2 Cr from +6 to +3) and each Fe²⁺ loses 1."
      },
      {
        "q": "Why does EDTA⁴⁻ readily replace the six water ligands around a metal ion?",
        "options": [
          "EDTA⁴⁻ is a smaller ligand than water",
          "EDTA⁴⁻ has no lone pairs",
          "The complex formed has a lower charge",
          "The number of free particles increases, so entropy increases"
        ],
        "answer": 3,
        "why": "One EDTA⁴⁻ releases six H₂O molecules, giving a large positive ΔS and a very stable complex."
      }
    ],
    "written": {
      "prompt": "An iron tablet is dissolved in dilute sulfuric acid and made up to 100 cm³. A 25.0 cm³ portion needs 12.0 cm³ of 0.0100 mol dm⁻³ KMnO₄. (a) Write the ionic equation. (b) Calculate the mass of iron in the whole tablet (Fe = 56). (c) Explain why no indicator is needed and why the acid must be sulfuric, not hydrochloric.",
      "outline": "(a) MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. (b) mol MnO₄⁻ = 0.0120 × 0.0100 = 1.20 × 10⁻⁴; mol Fe²⁺ = 6.00 × 10⁻⁴ in 25.0 cm³; in 100 cm³ = 2.40 × 10⁻³ mol; mass = 2.40 × 10⁻³ × 56 = 0.134 g (134 mg). (c) MnO₄⁻ is purple and Mn²⁺ nearly colourless, so the first permanent pink shows the end point. HCl would be oxidised by MnO₄⁻ to Cl₂, using extra manganate(VII)."
    },
    "cards": [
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
      ],
      [
        "Chromate to dichromate colour change on adding acid",
        "Yellow to orange (not redox)."
      ],
      [
        "Cu²⁺(aq) + excess NH₃(aq)",
        "Blue precipitate dissolves to give a deep blue solution."
      ],
      [
        "Type of isomerism in [Ni(en)₃]²⁺",
        "Optical."
      ],
      [
        "Why can transition elements show variable oxidation states?",
        "4s and 3d electrons are close in energy, so different numbers can be lost."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the full electron configurations of Cr, Cr³⁺ and Cu⁺. (b) State the oxidation state of chromium in K₂Cr₂O₇ and in [CrCl₂(H₂O)₄]⁺. (c) Explain why copper(I) compounds are usually white, while copper(II) compounds are coloured.",
        "outline": "(a) Cr 1s²2s²2p⁶3s²3p⁶3d⁵4s¹ [1]; Cr³⁺ …3d³ [1]; Cu⁺ …3d¹⁰ [1]. (b) +6 [1]; +3 [1]. (c) Cu⁺ has a full 3d¹⁰ sub-shell, so no electron can be promoted between split d orbitals; no visible light absorbed [1]. Cu²⁺ is 3d⁹: an electron can absorb visible light and move to the higher d level, so the complementary colour is seen [1]."
      },
      {
        "prompt": "1.960 g of ammonium iron(II) sulfate, FeSO₄·(NH₄)₂SO₄·6H₂O (Mr = 392), is dissolved in dilute sulfuric acid and made up to 250 cm³. 25.0 cm³ portions are titrated with potassium dichromate(VI); the mean titre is 16.70 cm³. (a) Write the ionic equation. (b) Calculate the concentration of the dichromate solution. (c) State the colour change. (d) Write the expression for Kstab of [Cu(NH₃)₄(H₂O)₂]²⁺ formed from [Cu(H₂O)₆]²⁺, and explain what a large value of Kstab tells you. (e) State the shape of [Co(NH₃)₄Cl₂]⁺ and draw its two geometric isomers, naming each.",
        "outline": "(a) Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺ [1]. (b) mol Fe²⁺ total = 1.960 ÷ 392 = 5.00 × 10⁻³ [1]; in 25.0 cm³ = 5.00 × 10⁻⁴ [1]; mol Cr₂O₇²⁻ = 5.00 × 10⁻⁴ ÷ 6 = 8.33 × 10⁻⁵ [1]; conc = 8.33 × 10⁻⁵ ÷ 0.01670 = 4.99 × 10⁻³ mol dm⁻³ [1]. (c) Orange to green [1]. (d) Kstab = [Cu(NH₃)₄(H₂O)₂²⁺] ÷ ([Cu(H₂O)₆²⁺][NH₃]⁴) [1]; large value: equilibrium lies far to the right, complex is very stable, NH₃ readily replaces water [1]. (e) Octahedral [1]; cis isomer with the two Cl at 90°, trans isomer with the two Cl at 180° [2]."
      }
    ]
  },
  {
    "id": "organic",
    "grade": 13,
    "title": "Organic chemistry: functional groups",
    "summary": "Homologous series, naming, and key reactions of alkanes, alkenes, alcohols and carboxylic acids.",
    "sections": [
      {
        "title": "Homologous series and naming",
        "body": "A **homologous series** has the same functional group and general formula; each member differs by **CH₂**.\n\n| Series | Functional group | Example |\n|---|---|---|\n| Alkanes | C–C only | ethane C₂H₆ |\n| Alkenes | C=C | ethene C₂H₄ |\n| Alcohols | –OH | ethanol C₂H₅OH |\n| Carboxylic acids | –COOH | ethanoic acid CH₃COOH |\n| Esters | –COO– | ethyl ethanoate |\n\nPrefixes for chain length: **meth** (1), **eth** (2), **prop** (3), **but** (4), **pent** (5)."
      },
      {
        "title": "Key reactions",
        "body": "- **Alkanes**: combustion; **free-radical substitution** with chlorine in UV light.\n- **Alkenes**: **electrophilic addition**. With bromine water: **orange → colourless** (test for C=C). With hydrogen (Ni catalyst) → alkane. With steam (H₃PO₄ catalyst) → alcohol.\n- **Alcohols**: primary alcohols are oxidised by acidified **potassium dichromate** (**orange → green**) to aldehydes then carboxylic acids.\n- **Esterification**: carboxylic acid + alcohol ⇌ ester + water (concentrated H₂SO₄ catalyst). Esters smell fruity.\n\nMauritian sugar cane molasses is **fermented** to make ethanol, used in rum and as a fuel additive."
      },
      {
        "title": "Halogenoalkanes: substitution and elimination",
        "body": "Halogenoalkanes are classed as **primary** (halogen on a carbon joined to one other carbon), **secondary** (two) or **tertiary** (three). The C–X bond is **polar** (Cδ+–Xδ−), so the carbon is attacked by **nucleophiles**: species with a lone pair that seek a positive centre.\n\n| Reagent and conditions | Product | Type |\n|---|---|---|\n| NaOH(aq), heat under reflux | alcohol | nucleophilic substitution |\n| KCN in ethanol, heat under reflux | nitrile (one more carbon) | nucleophilic substitution |\n| excess NH₃ in ethanol, heat in a sealed tube | primary amine | nucleophilic substitution |\n| NaOH in **ethanol**, heat | alkene | **elimination** of HX |\n\n**Mechanisms:**\n- **Sɴ2** (mainly primary): OH⁻ attacks the δ+ carbon as the C–X bond breaks, in **one step** through a transition state; rate = k[RX][OH⁻].\n- **Sɴ1** (mainly tertiary): the C–X bond breaks first, giving a **carbocation** (slow step), which then reacts with OH⁻; rate = k[RX]. Tertiary carbocations are stabilised by the three electron-donating alkyl groups.\n\n**Reactivity:** C–I > C–Br > C–Cl, because the **C–I bond is weakest** (bond strength matters more than bond polarity). Warming with aqueous silver nitrate in ethanol shows this: the iodoalkane gives a yellow precipitate (AgI) fastest, the bromoalkane a cream one, the chloroalkane a white one slowest."
      },
      {
        "title": "Carbonyl compounds and their tests",
        "body": "**Aldehydes** (RCHO) have the C=O at the end of the chain; **ketones** (RCOR') have it in the middle. Name endings: **-al** and **-one** (propanal, propanone).\n\n**Reactions:**\n- **Reduction** with **NaBH₄** (or LiAlH₄): aldehyde → primary alcohol, ketone → secondary alcohol.\n- **Nucleophilic addition of HCN** (HCN with KCN catalyst): gives a **hydroxynitrile**, adding one carbon. The CN⁻ ion attacks the δ+ carbonyl carbon, then the O⁻ picks up H⁺.\n- **Oxidation:** aldehydes are oxidised to carboxylic acids; ketones are not oxidised by mild oxidising agents.\n\n**Tests:**\n\n| Test | Positive result | Shows |\n|---|---|---|\n| 2,4-DNPH (Brady's reagent) | **orange precipitate** | any C=O in an aldehyde or ketone |\n| Tollens' reagent, warm | **silver mirror** | aldehyde |\n| Fehling's solution, warm | blue → **red-brown precipitate** | aldehyde |\n| alkaline iodine, warm | **yellow precipitate** of CHI₃ | CH₃CO– group, or CH₃CH(OH)– group |\n| acidified K₂Cr₂O₇, warm | orange → green | primary or secondary alcohol, or aldehyde |\n\nThe melting point of the purified 2,4-DNPH derivative can be compared with data tables to identify the exact carbonyl compound."
      },
      {
        "title": "Isomerism",
        "body": "**Structural isomers** have the same molecular formula but different structural formulae:\n- **chain**: butane and 2-methylpropane;\n- **positional**: propan-1-ol and propan-2-ol;\n- **functional group**: propanal and propanone (both C₃H₆O); ethanol and methoxymethane.\n\n**Stereoisomers** have the same structural formula but a different arrangement in space:\n- **cis–trans (geometric)** isomerism needs a C=C (no rotation) **and two different groups on each carbon** of the double bond. But-2-ene has cis and trans forms; but-1-ene does not.\n- **Optical** isomerism needs a **chiral carbon**: one attached to **four different groups**. The two isomers (enantiomers) are non-superimposable mirror images and rotate plane-polarised light in opposite directions. Butan-2-ol and 2-hydroxypropanoic acid (lactic acid) are chiral.\n\nA **racemic mixture** contains equal amounts of both enantiomers and has no overall effect on polarised light. Nucleophilic addition of HCN to an aldehyde gives a racemic mixture, because CN⁻ can attack the planar C=O equally from either side."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: identifying C₃H₆O**\n\nCompound J, C₃H₆O: orange precipitate with 2,4-DNPH; no silver mirror with Tollens'; yellow precipitate with warm alkaline iodine.\n- 2,4-DNPH → it has C=O.\n- No silver mirror → not an aldehyde, so a ketone.\n- Iodoform positive → CH₃CO– group.\n- **J is propanone, CH₃COCH₃.** (Its isomer propanal would give a silver mirror.)\n\n**Example 2: a two-step route**\n\n1-bromopropane → propanoic acid:\n1. NaOH(aq), heat under reflux → propan-1-ol.\n2. Excess acidified K₂Cr₂O₇, heat under reflux → propanoic acid (orange → green).\n\n**Example 3: percentage yield of an ester**\n\n6.00 g ethanoic acid (Mr 60) is heated with excess ethanol and a little concentrated H₂SO₄; 5.28 g of ethyl ethanoate (Mr 88) is collected.\n- mol acid = 6.00 ÷ 60 = 0.100 mol → maximum ester = 0.100 mol = 8.80 g\n- % yield = 5.28 ÷ 8.80 × 100 = **60.0 %**. The yield is below 100 % because esterification is an **equilibrium** and some product is lost in purification.\n\n**Example 4: spotting a chiral centre**\n\nIn CH₃CH(OH)CH₂CH₃ (butan-2-ol), carbon 2 carries H, OH, CH₃ and C₂H₅: four different groups → **chiral**. In propan-2-ol, CH₃CH(OH)CH₃, carbon 2 has two identical CH₃ groups → not chiral."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up the conditions** for substitution and elimination: aqueous NaOH gives the alcohol; NaOH in **ethanol** gives the alkene.\n- **Forgetting \"under reflux\"** for oxidation to a carboxylic acid. Distilling as it forms stops at the aldehyde.\n- **Saying ketones give a silver mirror.** Only aldehydes reduce Tollens' and Fehling's.\n- **Claiming cis–trans isomerism** when one carbon of the C=C carries two identical groups.\n- **Drawing curly arrows from atoms** rather than from a lone pair or a bond.\n- **Writing \"goes clear\"** for bromine water. Clear can be coloured; say **colourless**."
      },
      {
        "title": "Exam tips",
        "body": "- For each reaction learn a \"triple\": **reagent, conditions, type of reaction**. Examiners ask for all three.\n- In identification questions, link **each observation to a deduction** in a separate line, then give the structure.\n- Draw displayed formulae for isomers so every bond is visible, and use wedges for 3-D optical isomers.\n- Count carbons at the start and end of a synthesis: if one is added, KCN or HCN must appear somewhere."
      }
    ],
    "facts": [
      {
        "name": "Test for alkenes",
        "note": "Bromine water decolourises (orange to colourless)."
      },
      {
        "name": "Oxidation of primary alcohols",
        "note": "Acidified potassium dichromate turns orange to green; gives aldehyde then carboxylic acid."
      },
      {
        "name": "Esterification",
        "note": "Carboxylic acid + alcohol ⇌ ester + water, with concentrated sulfuric acid."
      },
      {
        "name": "Nucleophilic substitution",
        "note": "Halogenoalkane + NaOH(aq) reflux → alcohol; + KCN in ethanol → nitrile; + excess NH₃ in ethanol, sealed tube → amine."
      },
      {
        "name": "Elimination",
        "note": "Halogenoalkane + NaOH in ethanol, heat → alkene + HX."
      },
      {
        "name": "Carbonyl tests",
        "note": "2,4-DNPH: orange ppt (any C=O); Tollens': silver mirror (aldehyde); Fehling's: red-brown ppt (aldehyde); alkaline I₂: yellow CHI₃ (CH₃CO–)."
      },
      {
        "name": "Optical isomerism",
        "note": "Needs a chiral carbon with four different groups; enantiomers rotate plane-polarised light in opposite directions."
      },
      {
        "name": "Reduction of carbonyls",
        "note": "NaBH₄: aldehyde → primary alcohol; ketone → secondary alcohol."
      }
    ],
    "quiz": [
      {
        "q": "Formula of propane:",
        "options": [
          "C₃H₆",
          "C₃H₈",
          "C₂H₆",
          "C₄H₁₀"
        ],
        "answer": 1,
        "why": "Alkanes are CₙH₂ₙ₊₂."
      },
      {
        "q": "Bromine water with an alkene turns:",
        "options": [
          "orange",
          "colourless",
          "green",
          "blue"
        ],
        "answer": 1,
        "why": "Addition across C=C."
      },
      {
        "q": "Ethanol + ethanoic acid gives:",
        "options": [
          "ethene",
          "ethyl ethanoate",
          "methanol",
          "ethane"
        ],
        "answer": 1,
        "why": "An ester forms."
      },
      {
        "q": "Alkenes typically undergo:",
        "options": [
          "electrophilic addition",
          "free-radical substitution",
          "neutralisation",
          "fermentation"
        ],
        "answer": 0,
        "why": "The C=C attracts electrophiles."
      },
      {
        "q": "Which reagent distinguishes an aldehyde from a ketone?",
        "options": [
          "2,4-DNPH",
          "Bromine water",
          "Tollens' reagent",
          "Sodium hydroxide"
        ],
        "answer": 2,
        "why": "Aldehydes reduce Tollens' reagent to a silver mirror; ketones do not."
      },
      {
        "q": "2-bromopropane is heated with sodium hydroxide dissolved in ethanol. What is the main organic product?",
        "options": [
          "Propan-2-ol",
          "Propane",
          "Propanenitrile",
          "Propene"
        ],
        "answer": 3,
        "why": "Ethanolic NaOH acts as a base and eliminates HBr, forming an alkene."
      },
      {
        "q": "Which compound shows optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "2-methylpropan-2-ol"
        ],
        "answer": 0,
        "why": "Carbon 2 of butan-2-ol has four different groups: H, OH, CH₃ and C₂H₅."
      },
      {
        "q": "Which halogenoalkane is hydrolysed fastest by water?",
        "options": [
          "1-chlorobutane",
          "1-iodobutane",
          "1-bromobutane",
          "1-fluorobutane"
        ],
        "answer": 1,
        "why": "The C–I bond is the weakest, so it breaks most easily."
      },
      {
        "q": "Which compound gives a yellow precipitate with warm alkaline iodine?",
        "options": [
          "Methanol",
          "Propan-1-ol",
          "Ethanol",
          "Methanal"
        ],
        "answer": 2,
        "why": "Ethanol contains the CH₃CH(OH)– group, which gives triiodomethane."
      },
      {
        "q": "0.100 mol of ethanoic acid gives 0.0600 mol of ethyl ethanoate. What is the percentage yield?",
        "options": [
          "40 %",
          "6.0 %",
          "88 %",
          "60 %"
        ],
        "answer": 3,
        "why": "0.0600 ÷ 0.100 × 100 = 60 %."
      }
    ],
    "written": {
      "prompt": "Describe how you could convert ethene into ethanoic acid in two steps. Name the reagents and conditions for each step and describe the colour change in the second step.",
      "outline": "Step 1: ethene + steam, phosphoric acid catalyst, ~300 °C, ~60 atm → ethanol (hydration). Step 2: heat under reflux with excess acidified potassium dichromate(VI) → ethanoic acid; orange to green."
    },
    "cards": [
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
      ],
      [
        "Positive result with Tollens' reagent",
        "Silver mirror: aldehyde present."
      ],
      [
        "Test for any carbonyl group",
        "2,4-DNPH gives an orange precipitate."
      ],
      [
        "Iodoform test positive for…",
        "CH₃CO– or CH₃CH(OH)– groups (yellow precipitate)."
      ],
      [
        "Substitution or elimination: NaOH in ethanol?",
        "Elimination, giving an alkene."
      ],
      [
        "Condition for cis–trans isomerism",
        "C=C with two different groups on each carbon."
      ]
    ],
    "practice": [
      {
        "prompt": "Propanal and propanone are isomers with formula C₃H₆O. (a) Name the type of isomerism. (b) Describe one test that gives the same result for both, and one test that distinguishes them, giving the results. (c) Name the product when each is reduced by NaBH₄.",
        "outline": "(a) Functional group (structural) isomerism [1]. (b) Same: 2,4-DNPH gives orange precipitate with both [1]. Distinguish: Tollens' warm — silver mirror with propanal, no change with propanone (or Fehling's: red-brown ppt vs stays blue; or alkaline iodine: yellow ppt with propanone only) [2]. (c) Propanal → propan-1-ol [1]; propanone → propan-2-ol [1]."
      },
      {
        "prompt": "Plan a three-step synthesis of 2-hydroxy-2-methylpropanenitrile, (CH₃)₂C(OH)CN, starting from propene. (a) Give the reagents, conditions and intermediate for each step. (b) Name the mechanism of the final step and describe it in words, showing where the electrons move. (c) Explain why the product is not optically active, whereas the product of the same reaction with ethanal is a racemic mixture.",
        "outline": "(a) Step 1: steam, H₃PO₄ catalyst, ~300 °C, high pressure → propan-2-ol [2]. Step 2: acidified K₂Cr₂O₇, heat → propanone [2]. Step 3: HCN with KCN catalyst (about 10–20 °C) → product [1]. (b) Nucleophilic addition [1]: CN⁻ lone pair attacks δ+ carbonyl carbon, π electrons of C=O move onto O, giving O⁻ [1]; O⁻ takes H⁺ from HCN, regenerating CN⁻ [1]. (c) Central carbon has two identical CH₃ groups, so it is not chiral [1]. Ethanal gives a chiral carbon (H, CH₃, OH, CN); planar C=O attacked equally from both sides, so equal amounts of both enantiomers form [1]."
      }
    ]
  },
  {
    "id": "arenes",
    "grade": 13,
    "title": "Arenes and phenol",
    "summary": "The delocalised structure of benzene, its electrophilic substitution reactions, and why phenol reacts more readily.",
    "sections": [
      {
        "title": "Benzene and electrophilic substitution",
        "body": "**Benzene, C₆H₆**, has a ring of six carbons. Each carbon uses one p orbital; these overlap sideways to form a **delocalised π system** above and below the ring.\n\n**Evidence:**\n- All C–C bonds are the **same length** (0.139 nm), between C–C and C=C.\n- **Enthalpy of hydrogenation** is −208 kJ mol⁻¹, not the −360 kJ mol⁻¹ expected for three C=C bonds (3 × −120). Benzene is **152 kJ mol⁻¹ more stable**.\n- It does **not decolourise bromine water**.\n\nTo keep the stable ring, benzene undergoes **electrophilic substitution**, not addition.\n\n| Reaction | Reagents and conditions | Electrophile | Product |\n|---|---|---|---|\n| Nitration | conc. HNO₃ + conc. H₂SO₄, 55 °C | NO₂⁺ | nitrobenzene |\n| Bromination | Br₂ with FeBr₃ or AlBr₃ catalyst | Br⁺ | bromobenzene |\n| Friedel–Crafts alkylation | CH₃Cl with AlCl₃ | CH₃⁺ | methylbenzene |\n| Friedel–Crafts acylation | CH₃COCl with AlCl₃ | CH₃CO⁺ | phenylethanone |\n\n**Side chains:** hot alkaline KMnO₄, then acid, oxidises methylbenzene to **benzoic acid**."
      },
      {
        "title": "Phenol and directing effects",
        "body": "**Phenol, C₆H₅OH**: a lone pair on oxygen **overlaps with the π ring**, pushing extra electron density into it. The ring is **activated**, so phenol reacts much more easily than benzene:\n\n- **Bromine water** at room temperature, no catalyst: decolourised and a **white precipitate of 2,4,6-tribromophenol** forms.\n- Dilute HNO₃ at room temperature gives nitrophenols.\n\n**Acidity:** phenol is a weak acid, stronger than ethanol but weaker than carbonic acid. The phenoxide ion is stabilised because its negative charge spreads into the ring.\n- Phenol + NaOH → sodium phenoxide + water ✓\n- Phenol + Na₂CO₃ → no CO₂ (unlike carboxylic acids)\n\nOrder of acid strength: **ethanol < water < phenol < ethanoic acid**.\n\n**Directing effects of groups already on the ring:**\n- –OH, –NH₂, –CH₃ activate the ring and direct to the **2- and 4-positions**.\n- –NO₂ deactivates the ring and directs to the **3-position**.\n\nSo nitrating methylbenzene gives mainly 2- and 4-nitromethylbenzene."
      },
      {
        "title": "Making the electrophile and the mechanism",
        "body": "Benzene's π electrons are **delocalised**, so the ring is less attractive to weak electrophiles than the localised π bond of an alkene. A **catalyst** generates a strong, positively charged electrophile.\n\n**Nitration:** HNO₃ + H₂SO₄ → **NO₂⁺** + HSO₄⁻ + H₂O. Keep the temperature **at or below about 55 °C**; above this, more than one nitro group is substituted.\n\n**Halogenation:** a **halogen carrier** such as FeBr₃ or AlCl₃ polarises the halogen: Br₂ + FeBr₃ → **Br⁺** + FeBr₄⁻. (Iron filings work too, because they react with bromine to form FeBr₃.)\n\n**Friedel–Crafts:** CH₃Cl + AlCl₃ → **CH₃⁺** + AlCl₄⁻; CH₃COCl + AlCl₃ → **CH₃CO⁺** + AlCl₄⁻.\n\n**Mechanism (electrophilic substitution), for any electrophile E⁺:**\n1. A curly arrow goes from the **delocalised ring** to E⁺. A bond forms, giving a positive **intermediate** in which the delocalised system is **partly broken** (drawn as a horseshoe over five carbons, with + inside), and the attacked carbon now carries H and E.\n2. A curly arrow goes from the **C–H bond** back into the ring. H⁺ is lost and the **full delocalised ring is restored**.\n3. The catalyst is regenerated: H⁺ + HSO₄⁻ → H₂SO₄, or H⁺ + FeBr₄⁻ → FeBr₃ + HBr.\n\nRestoring the delocalised ring is energetically favourable, which is why substitution, not addition, happens."
      },
      {
        "title": "Side chains and halogenoarenes",
        "body": "**Where does chlorine go in methylbenzene? It depends on conditions.**\n\n| Conditions | Where | Mechanism | Products |\n|---|---|---|---|\n| Cl₂ with AlCl₃, room temperature, dark | **ring** | electrophilic substitution | 2- and 4-chloromethylbenzene |\n| Cl₂ in **UV light** (or boiling) | **side chain** | free-radical substitution | (chloromethyl)benzene, C₆H₅CH₂Cl |\n\n**Oxidising side chains:** heating any alkylbenzene with **hot alkaline KMnO₄, then acidifying**, gives **benzoic acid**, whatever the length of the chain (the carbon joined to the ring becomes –COOH). The purple manganate(VII) turns to a brown precipitate of MnO₂.\n\n**Halogenoarenes such as chlorobenzene** do not undergo nucleophilic substitution under normal conditions. A lone pair on chlorine **overlaps with the π ring**, giving the C–Cl bond some double-bond character, so it is **stronger** and less polar; also the electron-rich ring repels nucleophiles.\n\n**Tests that tell aromatic compounds apart:**\n\n| Reagent | Phenol | Ethanol | Benzoic acid |\n|---|---|---|---|\n| Na metal | H₂ fizzes | H₂ fizzes | H₂ fizzes |\n| NaOH(aq) | reacts (dissolves) | no reaction | reacts |\n| Na₂CO₃(aq) | **no CO₂** | no reaction | **CO₂ fizzes** |\n| Br₂(aq) | **white ppt**, decolourised | no reaction | no reaction |\n| neutral FeCl₃(aq) | **violet colour** | no colour | no violet colour |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: predicting the position of substitution**\n\nNitrating **methylbenzene**: –CH₃ is 2,4-directing → mainly **2-nitromethylbenzene and 4-nitromethylbenzene**, and faster than benzene (activated ring).\n\nNitrating **nitrobenzene**: –NO₂ is 3-directing and deactivating → **1,3-dinitrobenzene**, needs a higher temperature.\n\n**Example 2: percentage yield**\n\n7.80 g of benzene (Mr 78) gives 9.84 g of nitrobenzene (Mr 123).\n- mol benzene = 7.80 ÷ 78 = 0.100 → maximum nitrobenzene 0.100 mol = 12.3 g\n- % yield = 9.84 ÷ 12.3 × 100 = **80.0 %**\n\n**Example 3: route to an azo dye precursor**\n\nBenzene → phenylamine:\n1. Conc. HNO₃ + conc. H₂SO₄, 55 °C → nitrobenzene (electrophilic substitution).\n2. Tin and conc. HCl, heat under reflux → phenylammonium ion (reduction); then add excess NaOH(aq) → phenylamine.\n\n**Example 4: comparing reactivity**\n\nWhy does phenol react with bromine water instantly while benzene needs a catalyst?\n- In phenol, a **lone pair on oxygen** is delocalised into the ring.\n- This **increases electron density** in the ring (especially at 2, 4 and 6).\n- The ring can now **polarise Br₂** itself, so no halogen carrier is needed, and three Br atoms substitute."
      },
      {
        "title": "Common mistakes",
        "body": "- **Drawing Kekulé structures** (three separate double bonds) in mechanisms; use the circle in the ring and the horseshoe in the intermediate.\n- **Forgetting the H** on the attacked carbon in the intermediate, or putting the + outside the horseshoe.\n- **Mixing up ring and side-chain conditions** for methylbenzene with chlorine.\n- **Saying phenol reacts with carbonates.** It is too weak an acid to release CO₂.\n- **Claiming chlorobenzene hydrolyses like a chloroalkane.** It does not, because the C–Cl bond is strengthened by overlap with the ring.\n- **Naming the electrophile as NO₂ or Br₂**: it must be the **positive ion** NO₂⁺ or Br⁺ (or a polarised Brδ+)."
      },
      {
        "title": "Exam tips",
        "body": "- Write an equation for **forming the electrophile** and one for **regenerating the catalyst**; both often carry marks.\n- Learn the directing groups as a list: 2,4-directing **–OH, –NH₂, –CH₃, –Cl**; 3-directing **–NO₂, –COOH, –CHO**.\n- In \"compare\" questions, say what happens with **each** compound, under what **conditions**, and **why** they differ.\n- When an alkylbenzene is oxidised, count carbons: all side-chain carbons except the one on the ring are lost."
      }
    ],
    "facts": [
      {
        "name": "Benzene structure",
        "note": "Planar ring with a delocalised π system; equal C–C bonds; stabilised by about 152 kJ mol⁻¹."
      },
      {
        "name": "Electrophilic substitution",
        "note": "Typical reaction of arenes; keeps the delocalised ring; needs a catalyst to make a strong electrophile."
      },
      {
        "name": "Nitration",
        "note": "Conc. HNO₃ and conc. H₂SO₄ at about 55 °C; electrophile NO₂⁺."
      },
      {
        "name": "Phenol",
        "note": "Ring activated by O lone pair; reacts with Br₂(aq) to give white 2,4,6-tribromophenol; weak acid, reacts with NaOH but not Na₂CO₃."
      },
      {
        "name": "Directing effects",
        "note": "–OH, –NH₂, –CH₃ direct to 2,4-positions; –NO₂ directs to the 3-position."
      },
      {
        "name": "Forming NO₂⁺",
        "note": "HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O; catalyst regenerated by H⁺ + HSO₄⁻ → H₂SO₄."
      },
      {
        "name": "Halogen carrier",
        "note": "FeBr₃ or AlCl₃ polarises the halogen: Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻."
      },
      {
        "name": "Methylbenzene + Cl₂",
        "note": "With AlCl₃: ring substitution (2- and 4-); in UV light: side-chain free-radical substitution."
      },
      {
        "name": "Chlorobenzene",
        "note": "Resists nucleophilic substitution: Cl lone pair overlaps the ring, strengthening C–Cl."
      }
    ],
    "quiz": [
      {
        "q": "What is the electrophile in the nitration of benzene?",
        "options": [
          "NO₂⁻",
          "HNO₃",
          "NO₃⁻",
          "NO₂⁺"
        ],
        "answer": 3,
        "why": "Conc. H₂SO₄ protonates HNO₃, which loses water to give the nitronium ion NO₂⁺."
      },
      {
        "q": "Why does benzene not usually undergo addition reactions?",
        "options": [
          "It has no double bonds at all",
          "Addition would destroy the stable delocalised π system",
          "It is a saturated compound",
          "It is too volatile"
        ],
        "answer": 1,
        "why": "Substitution keeps the delocalised ring and its extra stability."
      },
      {
        "q": "Phenol reacts with which of these but ethanol does not?",
        "options": [
          "Sodium hydroxide",
          "Sodium metal",
          "Oxygen",
          "Water"
        ],
        "answer": 0,
        "why": "Phenol is acidic enough to be neutralised by NaOH; ethanol is not."
      },
      {
        "q": "Which group directs an incoming electrophile to the 3-position?",
        "options": [
          "–OH",
          "–CH₃",
          "–NO₂",
          "–NH₂"
        ],
        "answer": 2,
        "why": "–NO₂ withdraws electron density and directs substitution to the 3-position."
      },
      {
        "q": "Methylbenzene reacts with chlorine in UV light. What is the main product?",
        "options": [
          "(Chloromethyl)benzene, C₆H₅CH₂Cl",
          "2-chloromethylbenzene",
          "4-chloromethylbenzene",
          "No reaction takes place"
        ],
        "answer": 0,
        "why": "UV light gives free-radical substitution on the side chain, not the ring."
      },
      {
        "q": "Which equation shows the formation of the electrophile in nitration?",
        "options": [
          "HNO₃ → H⁺ + NO₃⁻",
          "HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O",
          "H₂SO₄ → 2H⁺ + SO₄²⁻",
          "HNO₃ + H₂O → NO₂⁻ + H₃O⁺"
        ],
        "answer": 1,
        "why": "Sulfuric acid protonates nitric acid, which loses water to give NO₂⁺."
      },
      {
        "q": "Why is chlorobenzene much harder to hydrolyse than chloroethane?",
        "options": [
          "Chlorine is more electronegative in chlorobenzene",
          "Chlorobenzene is a gas",
          "A lone pair on Cl overlaps with the ring, strengthening the C–Cl bond",
          "The ring donates OH⁻ ions"
        ],
        "answer": 2,
        "why": "Partial double-bond character makes the C–Cl bond stronger and less polar."
      },
      {
        "q": "0.100 mol of benzene gives 0.0800 mol of nitrobenzene. What is the percentage yield?",
        "options": [
          "8.0 %",
          "12.5 %",
          "20 %",
          "80 %"
        ],
        "answer": 3,
        "why": "0.0800 ÷ 0.100 × 100 = 80 %."
      },
      {
        "q": "Which compound reacts with aqueous sodium carbonate to release carbon dioxide?",
        "options": [
          "Benzoic acid",
          "Phenol",
          "Ethanol",
          "Methylbenzene"
        ],
        "answer": 0,
        "why": "Only carboxylic acids are strong enough to react with carbonates."
      },
      {
        "q": "What is the role of FeBr₃ in the bromination of benzene?",
        "options": [
          "It is the electrophile",
          "It is a halogen carrier that polarises Br₂ to give Br⁺",
          "It oxidises the benzene",
          "It removes water from the mixture"
        ],
        "answer": 1,
        "why": "FeBr₃ accepts a Br⁻, leaving Br⁺ to attack the ring; it is regenerated."
      }
    ],
    "written": {
      "prompt": "(a) The enthalpy change for hydrogenating cyclohexene is −120 kJ mol⁻¹ and for benzene is −208 kJ mol⁻¹. Calculate the stabilisation energy of benzene and explain its origin. (b) Compare the reactions of benzene and phenol with bromine, giving conditions, products and an explanation of the difference.",
      "outline": "(a) Expected for three C=C: 3 × −120 = −360 kJ mol⁻¹; actual −208; stabilisation = 360 − 208 = 152 kJ mol⁻¹. Due to delocalisation of π electrons over the ring (overlap of p orbitals). (b) Benzene: needs pure Br₂ with FeBr₃/AlBr₃ catalyst; gives bromobenzene + HBr. Phenol: bromine water, room temperature, no catalyst; decolourises, white precipitate of 2,4,6-tribromophenol + 3HBr. Explanation: O lone pair delocalises into ring, raising electron density, so ring attracts/polarises Br₂ without a catalyst."
    },
    "cards": [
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
      ],
      [
        "Electrophile in Friedel–Crafts acylation with CH₃COCl",
        "CH₃CO⁺ (made with AlCl₃)."
      ],
      [
        "Test that gives a violet colour with phenol",
        "Neutral iron(III) chloride solution."
      ],
      [
        "Benzene to phenylamine: two steps",
        "Nitrate (conc. HNO₃/H₂SO₄, 55 °C), then reduce with Sn/conc. HCl and add NaOH."
      ],
      [
        "Why substitution, not addition, for benzene?",
        "Substitution keeps the stable delocalised ring."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write an equation for the formation of the electrophile in the nitration of benzene. (b) State the conditions used. (c) Predict the main products when methylbenzene is nitrated, and explain why the reaction is faster than with benzene.",
        "outline": "(a) HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O (or with 2H₂SO₄ giving H₃O⁺ + 2HSO₄⁻) [1]. (b) Concentrated nitric and sulfuric acids, about 55 °C (not higher) [1]. (c) 2-nitromethylbenzene and 4-nitromethylbenzene [1]; CH₃ is electron-donating, increasing electron density of the ring [1], so it attracts the electrophile more strongly [1]."
      },
      {
        "prompt": "(a) Describe, with curly arrows in words or a diagram, the mechanism for the reaction of benzene with bromine in the presence of FeBr₃, including the formation of the electrophile and the regeneration of the catalyst. (b) Methylbenzene is reacted with chlorine under two different conditions. Give the conditions, products and type of reaction in each case. (c) Describe a chemical test, with results, to tell phenol, benzoic acid and ethanol apart.",
        "outline": "(a) Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻ [1]; arrow from ring to Br⁺ [1]; intermediate with horseshoe, + charge, H and Br on same carbon [1]; arrow from C–H bond into ring, loss of H⁺ [1]; H⁺ + FeBr₄⁻ → FeBr₃ + HBr [1]. (b) AlCl₃ (halogen carrier), room temperature: 2- and 4-chloromethylbenzene, electrophilic substitution [2]; UV light: (chloromethyl)benzene, free-radical substitution [2]. (c) Add Na₂CO₃(aq): fizzing with benzoic acid only [1]; then bromine water (or neutral FeCl₃): white precipitate/decolourised (violet colour) with phenol, no change with ethanol [1]."
      }
    ]
  },
  {
    "id": "carbonyls-amines",
    "grade": 13,
    "title": "Carboxylic acids, amines and amino acids",
    "summary": "Relative acidity of carboxylic acids, acyl chlorides, basicity of amines, azo dyes, amides and the behaviour of amino acids.",
    "sections": [
      {
        "title": "Carboxylic acids and acyl chlorides",
        "body": "**Acid strength:** electron-withdrawing groups (such as Cl) pull electron density from the –COO⁻ group, spreading its charge and **stabilising the anion**, so the acid is **stronger**.\n\n| Acid | pKa (approx.) |\n|---|---|\n| CH₃COOH | 4.8 |\n| ClCH₂COOH | 2.9 |\n| Cl₂CHCOOH | 1.3 |\n| Cl₃CCOOH | 0.7 |\n\n**Acyl chlorides (RCOCl)** are made from a carboxylic acid with **SOCl₂, PCl₅ or PCl₃**. They are very reactive because the carbonyl carbon is attached to two electronegative atoms (O and Cl). Reactions are **nucleophilic addition–elimination**, releasing HCl:\n\n- + water → carboxylic acid (steamy fumes, fast at room temperature)\n- + alcohol → **ester** (faster and more complete than using the acid)\n- + phenol → phenyl ester (phenol does not react well with acids)\n- + ammonia → **amide**; + amine → substituted amide\n\nChloroalkanes hydrolyse slowly and chlorobenzene hardly at all, so acyl chlorides are the most easily hydrolysed of the three."
      },
      {
        "title": "Amines, azo dyes and amino acids",
        "body": "**Amines are bases**: the nitrogen lone pair accepts H⁺.\n\n**Base strength: phenylamine < ammonia < ethylamine**\n- Ethyl group pushes electrons onto N: lone pair more available.\n- In phenylamine the lone pair is **delocalised into the ring**: less available.\n\n**Making phenylamine:** reduce nitrobenzene with **tin and conc. HCl**, then add NaOH.\n\n**Azo dyes:** phenylamine + HNO₂ (NaNO₂ + HCl) **below 10 °C** gives a **diazonium salt**; this couples with phenol in alkali to give a coloured **azo compound** (–N=N–). Above 10 °C the diazonium ion decomposes, giving N₂.\n\n**Amides** are hydrolysed by heating with acid or alkali; they are **not basic** because the lone pair is delocalised onto the C=O.\n\n**Amino acids** exist as **zwitterions**, H₃N⁺–CHR–COO⁻, giving high melting points. At low pH they are cations; at high pH, anions. At the **isoelectric point** the net charge is zero. **Electrophoresis** separates amino acids by charge: at a given pH, cations move to the negative electrode.\n\nTwo amino acids join by a **peptide (amide) bond**, releasing water."
      },
      {
        "title": "Making amines and amides",
        "body": "**Primary aliphatic amines** can be made by:\n- heating a **halogenoalkane with excess ammonia in ethanol in a sealed tube**: CH₃CH₂Br + 2NH₃ → CH₃CH₂NH₂ + NH₄Br. Excess ammonia reduces further substitution to secondary and tertiary amines, because the amine product is itself a nucleophile.\n- **reducing a nitrile** with LiAlH₄ in dry ether, or H₂ with a nickel catalyst: CH₃CN + 4[H] → CH₃CH₂NH₂. This gives a single product and adds a carbon if the nitrile came from KCN.\n- **reducing an amide** with LiAlH₄: CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O.\n\n**Phenylamine** is made by reducing nitrobenzene with **tin and concentrated HCl**, then adding NaOH to free the amine from its salt.\n\n**Reactions of amines:**\n- with acids, to form salts: CH₃NH₂ + HCl → CH₃NH₃⁺Cl⁻;\n- with acyl chlorides, to form **N-substituted amides**: CH₃COCl + CH₃NH₂ → CH₃CONHCH₃ + HCl;\n- phenylamine with **bromine water**: decolourised, **white precipitate of 2,4,6-tribromophenylamine** (like phenol, the N lone pair activates the ring).\n\n**Amides** (RCONH₂) are made from acyl chlorides and ammonia. They are **hydrolysed** on heating:\n- with dilute acid → carboxylic acid + ammonium salt;\n- with NaOH(aq) → carboxylate salt + **ammonia gas** (turns damp red litmus blue)."
      },
      {
        "title": "Peptides and electrophoresis",
        "body": "Two amino acids join by a **condensation reaction**: the –COOH of one and the –NH₂ of the other form a **peptide (amide) link –CONH–** and water is lost. Two different amino acids, A and B, can make **four dipeptides**: A–A, B–B, A–B and B–A (the order matters because one end has a free –NH₂ and the other a free –COOH).\n\n**Hydrolysis** of a protein (heating with 6 mol dm⁻³ HCl for many hours) breaks the peptide links and frees the amino acids.\n\n**Charge depends on pH:**\n\n| pH compared with the isoelectric point | Form | Moves in electrophoresis to |\n|---|---|---|\n| lower (more acidic) | cation, H₃N⁺–CHR–COOH | negative electrode (cathode) |\n| at the isoelectric point | zwitterion, net charge 0 | does not move |\n| higher (more alkaline) | anion, H₂N–CHR–COO⁻ | positive electrode (anode) |\n\n**Electrophoresis:** the mixture is placed on a gel or paper soaked in a **buffer** of known pH, and a voltage is applied. Ions move according to their **charge** (sign and size) and their **size/mass**: small, highly charged ions move furthest. The spots are made visible with ninhydrin or by UV, and compared with known samples. Amino acids with an extra –COOH group (aspartic acid) or an extra –NH₂ group (lysine) carry extra charge at pH 6."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: explaining relative acid strengths**\n\nOrder: ethanol < phenol < ethanoic acid < chloroethanoic acid.\n- **Ethanol:** the ethoxide ion's charge stays on oxygen and the ethyl group pushes in electrons, destabilising it.\n- **Phenol:** the phenoxide charge spreads into the ring.\n- **Ethanoic acid:** the charge is shared equally over **two oxygen atoms**.\n- **Chloroethanoic acid:** in addition, electronegative Cl pulls electron density away, spreading the charge further.\nMore stable anion → equilibrium further to the right → stronger acid.\n\n**Example 2: products of ethanoyl chloride**\n\n| Reagent | Organic product | Other product |\n|---|---|---|\n| water | ethanoic acid | HCl (steamy fumes) |\n| ethanol | ethyl ethanoate | HCl |\n| phenol | phenyl ethanoate | HCl |\n| ammonia | ethanamide | NH₄Cl (excess NH₃) |\n| methylamine | N-methylethanamide | HCl (or salt) |\n\n**Example 3: alanine at different pH** (isoelectric point about 6.0)\n- pH 1: H₃N⁺CH(CH₃)COOH, moves to the cathode.\n- pH 6: H₃N⁺CH(CH₃)COO⁻, does not move.\n- pH 12: H₂NCH(CH₃)COO⁻, moves to the anode.\n\n**Example 4: adding carbons to make an amine**\n\nBromoethane → propylamine (one extra carbon): KCN in ethanol, reflux → propanenitrile; then LiAlH₄ in dry ether (or H₂/Ni) → CH₃CH₂CH₂NH₂."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying amides are basic.** The N lone pair is delocalised onto the C=O, so amides are neutral.\n- **Forgetting HCl** as a product in acyl chloride reactions, or forgetting it reacts with excess amine/ammonia to form a salt.\n- **Warming the diazotisation mixture.** Keep it below 10 °C, then couple in alkaline solution.\n- **Mixing up electrophoresis directions.** Positive ions (low pH) go to the **negative** electrode.\n- **Writing a dipeptide with water still attached**, or joining two –COOH groups.\n- **Using NaBH₄ to reduce nitriles.** It is not strong enough; use LiAlH₄ or H₂/Ni."
      },
      {
        "title": "Exam tips",
        "body": "- For acid or base strength, always talk about the **availability of the lone pair** (bases) or the **stability of the anion** (acids), and name the electron-donating or -withdrawing group.\n- Mechanism of acyl chlorides: name it **nucleophilic addition–elimination** and show the tetrahedral intermediate.\n- In electrophoresis questions, compare the pH of the buffer with each amino acid's isoelectric point, then decide the charge.\n- Draw peptide links fully displayed (–C(=O)–N(H)–) at least once in your answer."
      }
    ],
    "facts": [
      {
        "name": "Acid strength",
        "note": "Electron-withdrawing groups (e.g. Cl) stabilise the carboxylate ion and strengthen the acid."
      },
      {
        "name": "Acyl chlorides",
        "note": "Made with SOCl₂/PCl₅/PCl₃; react with water, alcohols, phenols, ammonia and amines by addition–elimination, giving HCl."
      },
      {
        "name": "Base strength",
        "note": "Phenylamine < ammonia < ethylamine, depending on availability of the N lone pair."
      },
      {
        "name": "Azo coupling",
        "note": "Phenylamine + HNO₂ below 10 °C → diazonium salt; couple with alkaline phenol → azo dye."
      },
      {
        "name": "Zwitterion",
        "note": "Amino acid form H₃N⁺–CHR–COO⁻; net charge zero at the isoelectric point."
      },
      {
        "name": "Making primary amines",
        "note": "Halogenoalkane + excess NH₃ in ethanol (sealed tube, heat); or reduce a nitrile/amide with LiAlH₄."
      },
      {
        "name": "Amide hydrolysis",
        "note": "Acid: carboxylic acid + NH₄⁺; alkali: carboxylate + NH₃."
      },
      {
        "name": "Electrophoresis",
        "note": "Separates by charge and size; at pH below the isoelectric point amino acids are cations and move to the cathode."
      },
      {
        "name": "Dipeptides",
        "note": "Two different amino acids give four possible dipeptides; peptide link –CONH–."
      }
    ],
    "quiz": [
      {
        "q": "Which is the strongest acid?",
        "options": [
          "CH₃COOH",
          "ClCH₂COOH",
          "Cl₂CHCOOH",
          "Cl₃CCOOH"
        ],
        "answer": 3,
        "why": "Three electron-withdrawing Cl atoms stabilise the anion most."
      },
      {
        "q": "Which is the strongest base?",
        "options": [
          "Ethylamine",
          "Ammonia",
          "Phenylamine",
          "Ethanamide"
        ],
        "answer": 0,
        "why": "The ethyl group donates electron density, making the N lone pair most available."
      },
      {
        "q": "Why must diazotisation be done below 10 °C?",
        "options": [
          "To speed up the reaction",
          "The diazonium salt decomposes at higher temperatures",
          "Nitrous acid freezes above 10 °C",
          "To make phenylamine more basic"
        ],
        "answer": 1,
        "why": "Above about 10 °C the diazonium ion breaks down, releasing nitrogen gas."
      },
      {
        "q": "Ethanoyl chloride reacts with ethanol to give:",
        "options": [
          "ethanoic acid and chloroethane",
          "ethanamide and HCl",
          "ethyl ethanoate and HCl",
          "ethanal and HCl"
        ],
        "answer": 2,
        "why": "An acyl chloride and an alcohol form an ester, releasing hydrogen chloride."
      },
      {
        "q": "Ethanoyl chloride reacts with ammonia. What is the organic product?",
        "options": [
          "Ethylamine",
          "Ethanoic acid",
          "Ethanamide",
          "Ethyl ethanoate"
        ],
        "answer": 2,
        "why": "Addition–elimination with NH₃ replaces Cl with NH₂, giving CH₃CONH₂."
      },
      {
        "q": "Which reagent reduces ethanenitrile to ethylamine?",
        "options": [
          "NaBH₄(aq)",
          "Acidified K₂Cr₂O₇",
          "NaOH(aq)",
          "LiAlH₄ in dry ether"
        ],
        "answer": 3,
        "why": "LiAlH₄ is strong enough to reduce C≡N to CH₂NH₂."
      },
      {
        "q": "What forms when phenylamine reacts with bromine water?",
        "options": [
          "A white precipitate of 2,4,6-tribromophenylamine",
          "Bromobenzene and ammonia",
          "An orange azo dye",
          "No reaction without a catalyst"
        ],
        "answer": 0,
        "why": "The N lone pair activates the ring, so three Br atoms substitute without a catalyst."
      },
      {
        "q": "How many different dipeptides can be made from glycine and alanine?",
        "options": [
          "2",
          "4",
          "3",
          "1"
        ],
        "answer": 1,
        "why": "Gly–Gly, Ala–Ala, Gly–Ala and Ala–Gly."
      },
      {
        "q": "In electrophoresis at pH 2, how does glycine move?",
        "options": [
          "Towards the positive electrode",
          "It does not move",
          "Towards the negative electrode",
          "It moves to both electrodes"
        ],
        "answer": 2,
        "why": "At pH 2 glycine is protonated (cation), so it is attracted to the negative electrode."
      },
      {
        "q": "Ethanamide is heated with NaOH(aq). What forms?",
        "options": [
          "Ethylamine and water",
          "Ethanoic acid and ammonium chloride",
          "Ethanal and ammonia",
          "Sodium ethanoate and ammonia"
        ],
        "answer": 3,
        "why": "Alkaline hydrolysis of an amide gives the carboxylate salt and ammonia gas."
      }
    ],
    "written": {
      "prompt": "(a) Explain the order of base strength: phenylamine < ammonia < ethylamine. (b) Describe, with reagents and conditions, how phenylamine is turned into an azo dye. (c) Glycine, H₂NCH₂COOH, melts at a much higher temperature than most molecules of similar size. Explain why, and state the form it takes in a solution of pH 1.",
      "outline": "(a) Basicity depends on lone pair availability on N. Ethyl group is electron-donating, increasing availability. In phenylamine, lone pair delocalised into the benzene ring, less available. (b) NaNO₂ + HCl (gives HNO₂), below 10 °C → benzenediazonium chloride; add to phenol in NaOH(aq) → yellow-orange azo compound (–N=N– link). (c) Exists as zwitterion H₃N⁺CH₂COO⁻: strong ionic attractions between ions need much energy to break. At pH 1: H₃N⁺CH₂COOH (cation)."
    },
    "cards": [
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
      ],
      [
        "Why excess ammonia when making a primary amine?",
        "To reduce further substitution to secondary and tertiary amines."
      ],
      [
        "Test for ammonia from amide hydrolysis",
        "Turns damp red litmus blue."
      ],
      [
        "Two factors that affect distance moved in electrophoresis",
        "Charge of the ion and its size/mass."
      ],
      [
        "Are amides basic?",
        "No: the N lone pair is delocalised onto the C=O."
      ]
    ],
    "practice": [
      {
        "prompt": "Ethanoyl chloride, CH₃COCl, is added separately to (i) water, (ii) ethanol, (iii) methylamine. (a) Name the organic product in each case. (b) State what you would observe with water. (c) Name the mechanism. (d) Explain why ethanoyl chloride is hydrolysed much faster than chloroethane.",
        "outline": "(a) (i) ethanoic acid [1]; (ii) ethyl ethanoate [1]; (iii) N-methylethanamide [1]. (b) Vigorous reaction, steamy (white) fumes of HCl [1]. (c) Nucleophilic addition–elimination [1]. (d) Carbonyl carbon bonded to two electronegative atoms (O and Cl), so very δ+ [1]; planar C=O allows easy attack by nucleophile [1]."
      },
      {
        "prompt": "(a) Describe two methods of making ethylamine, one from bromoethane and one from a nitrile, with reagents and conditions, and explain which gives the purer product. (b) A mixture of lysine (isoelectric point 9.7), glycine (6.0) and aspartic acid (2.8) is placed at the centre of an electrophoresis gel buffered at pH 6.0. Predict and explain the movement of each. (c) Draw the displayed formula of the dipeptide Gly–Ala (glycine H₂NCH₂COOH; alanine H₂NCH(CH₃)COOH), with glycine providing the free –NH₂ end, and circle the peptide link.",
        "outline": "(a) Bromoethane + excess NH₃ in ethanol, heated in a sealed tube [1]; ethanenitrile + LiAlH₄ in dry ether, or H₂/Ni [1]; nitrile route purer because no further substitution to secondary/tertiary amines [1]. (b) Lysine: pH below its isoelectric point, positive, moves to cathode [1]; glycine: at isoelectric point, zwitterion, does not move [1]; aspartic acid: pH above its isoelectric point, negative, moves to anode [1]. (c) H₂N–CH₂–C(=O)–N(H)–CH(CH₃)–COOH with all bonds displayed [1]; –CONH– circled [1]."
      }
    ]
  },
  {
    "id": "polymerisation-a2",
    "grade": 13,
    "title": "Polymerisation",
    "summary": "Addition and condensation polymers, polyesters and polyamides, how to find monomers from a polymer, and what happens to plastics after use.",
    "sections": [
      {
        "title": "Condensation polymers",
        "body": "**Addition polymers** (poly(ethene), PVC) form from alkenes with no other product. **Condensation polymers** form when monomers with **two functional groups** join and a small molecule (**H₂O or HCl**) is lost at each link.\n\n**Polyesters:** a **diol** + a **dicarboxylic acid** (or diacyl chloride). Example: PET from ethane-1,2-diol and benzene-1,4-dicarboxylic acid, used in drink bottles and clothing fibres.\n\n**Polyamides:** a **diamine** + a **dicarboxylic acid** (or diacyl chloride).\n- **Nylon-6,6**: hexane-1,6-diamine + hexanedioic acid. Repeat unit –NH(CH₂)₆NHCO(CH₂)₄CO–, formula C₁₂H₂₂N₂O₂, **Mr = 226**.\n- **Kevlar**: aromatic polyamide; rigid chains held by hydrogen bonds make it very strong, used in protective vests and ropes.\n\n**Proteins** are natural polyamides: amino acids joined by **peptide bonds**.\n\n**One monomer or two?** A single monomer with both groups (such as an amino acid or a hydroxy acid like lactic acid) can also make a condensation polymer, e.g. poly(lactic acid)."
      },
      {
        "title": "Spotting monomers and degradability",
        "body": "**Working back to the monomers:**\n1. Find the **linking group**: ester –COO– or amide –CONH–.\n2. Break it and add back **water**: C=O side gets –OH, the O or N side gets –H.\n3. For addition polymers, the two main-chain carbons of the repeat unit become a **C=C**.\n\n| Polymer type | Link | Broken down by |\n|---|---|---|\n| poly(alkene) | C–C only | not hydrolysed; very slow to break down |\n| polyester | –COO– | acid or alkali hydrolysis |\n| polyamide | –CONH– | acid or alkali hydrolysis |\n\n**Poly(alkenes)** are non-polar with strong C–C and C–H bonds, so they are **not biodegradable** and can last for centuries; burning them can release toxic gases (HCl from PVC). **Polyesters and polyamides** can be hydrolysed, and some, like poly(lactic acid), are **biodegradable**. Some polymers containing C=O groups are **photodegradable**: they absorb light energy and their bonds break.\n\nLike many countries, Mauritius has placed limits on single-use plastic bags, because poly(alkene) litter builds up on beaches and in lagoons."
      },
      {
        "title": "Structure and properties of polymers",
        "body": "**Addition polymers:** the repeat unit comes straight from the alkene by opening the C=C. Propene, CH₂=CHCH₃, gives poly(propene) with repeat unit **–CH₂–CH(CH₃)–**. Chloroethene gives PVC, –CH₂–CHCl–.\n\n**Condensation polymers from one monomer:** a molecule with a different group at each end can react with itself:\n- 6-aminohexanoic acid, H₂N(CH₂)₅COOH, → **nylon-6**, repeat unit –NH(CH₂)₅CO–.\n- 2-hydroxypropanoic acid (lactic acid), CH₃CH(OH)COOH, → **poly(lactic acid), PLA**, repeat unit –O–CH(CH₃)–CO–. PLA can be made from fermented plant sugars and is used for biodegradable packaging and dissolving stitches.\n\n**Why properties differ:** the strength and melting point depend on the **forces between chains**.\n\n| Polymer | Main forces between chains | Typical property |\n|---|---|---|\n| poly(ethene) | instantaneous dipole–induced dipole (London) | soft, flexible, low melting |\n| PET (polyester) | permanent dipoles from C=O; flat rings stack | strong fibres, clear bottles |\n| nylon-6,6 | **hydrogen bonds** between N–H and C=O of neighbouring chains | tough fibres, high melting point |\n| Kevlar | hydrogen bonds between **rigid, flat, aligned** chains | extremely strong for its mass |\n\nLonger chains and more **regular, unbranched** chains pack closely, so they have stronger forces. **Cross-links** (covalent bonds between chains) make a polymer rigid and stop it melting.\n\n**Proteins** are polyamides of up to 20 different amino acids; their sequence (primary structure) decides how they fold."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: PET repeat unit**\n\nMonomers: benzene-1,4-dicarboxylic acid, HOOC–C₆H₄–COOH, and ethane-1,2-diol, HOCH₂CH₂OH.\n- Each ester link loses one H₂O.\n- Repeat unit: **–OC–C₆H₄–COO–CH₂CH₂–O–**, formula C₁₀H₈O₄.\n- Mr = 10(12) + 8(1) + 4(16) = 120 + 8 + 64 = **192**.\n\n**Example 2: finding the monomers of Kevlar**\n\nSection of chain: –NH–C₆H₄–NH–CO–C₆H₄–CO–\n1. Link: –CO–NH– → **amide**, so a polyamide.\n2. Break each link and add H to N and OH to C=O.\n3. Monomers: **benzene-1,4-diamine**, H₂N–C₆H₄–NH₂, and **benzene-1,4-dicarboxylic acid** (or its diacyl chloride, ClOC–C₆H₄–COCl, which reacts faster and releases HCl).\n\n**Example 3: number of repeat units**\n\nA sample of poly(propene) has Mr = 84 000. Repeat unit C₃H₆, Mr = 42.\nNumber of repeat units = 84 000 ÷ 42 = **2000**.\n\n**Example 4: poly(lactic acid)**\n\nRepeat unit –O–CH(CH₃)–CO–, C₃H₄O₂, Mr = 36 + 4 + 32 = 72. A PLA chain of Mr 36 000 has 36 000 ÷ 72 = **500** units, and making it released about **500 water molecules**. Hydrolysis by water (helped by acid, alkali or enzymes) reverses this, giving back lactic acid, which microorganisms can use."
      },
      {
        "title": "Common mistakes",
        "body": "- **Drawing the repeat unit with a C=C** for an addition polymer. The double bond opens; the backbone is single bonds.\n- **Including the whole monomer** in a condensation repeat unit. Remove H from one end and OH from the other.\n- **Missing the \"continuation bonds\"** at each end of the repeat unit (the lines that show the chain carries on).\n- **Calling poly(alkenes) biodegradable**; they are not, because the C–C and C–H bonds are strong and non-polar.\n- **Saying nylon is held together by van der Waals forces only.** Its hydrogen bonds are the key to its strength.\n- **Forgetting HCl** (not water) is released when a diacyl chloride is used."
      },
      {
        "title": "Exam tips",
        "body": "- To decide the type of polymerisation, look for a **C=C** in the monomer (addition) or **two reactive groups** (condensation).\n- To find monomers, first **circle each link**, then split it; check the number of carbons in each monomer.\n- When asked about disposal, compare **biodegradability, hydrolysis, burning** (energy recovery but toxic gases such as HCl from PVC) and **recycling**.\n- Show Mr calculations with the formula of the repeat unit written out."
      }
    ],
    "facts": [
      {
        "name": "Condensation polymerisation",
        "note": "Monomers with two functional groups join, losing a small molecule (H₂O or HCl) at each link."
      },
      {
        "name": "Polyester",
        "note": "Diol + dicarboxylic acid (or diacyl chloride); ester link –COO–; e.g. PET."
      },
      {
        "name": "Polyamide",
        "note": "Diamine + dicarboxylic acid (or diacyl chloride); amide link –CONH–; e.g. nylon-6,6, Kevlar, proteins."
      },
      {
        "name": "Degradability",
        "note": "Polyesters and polyamides can be hydrolysed; poly(alkenes) are inert and non-biodegradable."
      },
      {
        "name": "Nylon-6",
        "note": "Made from one monomer, 6-aminohexanoic acid; repeat unit –NH(CH₂)₅CO–."
      },
      {
        "name": "Poly(lactic acid)",
        "note": "Condensation polymer of 2-hydroxypropanoic acid; biodegradable polyester."
      },
      {
        "name": "Strength of nylon and Kevlar",
        "note": "Hydrogen bonds between amide groups on neighbouring chains."
      },
      {
        "name": "Addition repeat unit",
        "note": "Open the C=C: CH₂=CHCH₃ gives –CH₂–CH(CH₃)–."
      }
    ],
    "quiz": [
      {
        "q": "Which pair of monomers makes a polyamide?",
        "options": [
          "A diol and a dicarboxylic acid",
          "Two alkenes",
          "A diamine and a dicarboxylic acid",
          "A diol and a diamine"
        ],
        "answer": 2,
        "why": "–NH₂ and –COOH groups react to form amide links."
      },
      {
        "q": "What small molecule is lost when a diol and a diacyl chloride polymerise?",
        "options": [
          "H₂O",
          "HCl",
          "CO₂",
          "NH₃"
        ],
        "answer": 1,
        "why": "The –OH and –COCl groups join and release hydrogen chloride."
      },
      {
        "q": "Why is poly(ethene) not biodegradable?",
        "options": [
          "It contains ester links",
          "It is an amide",
          "It dissolves in water",
          "It has only non-polar C–C and C–H bonds that are not hydrolysed"
        ],
        "answer": 3,
        "why": "There are no polar links for water or enzymes to attack."
      },
      {
        "q": "Hydrolysing a polyester with sodium hydroxide gives:",
        "options": [
          "a diol and the salt of a dicarboxylic acid",
          "two alkenes",
          "a diamine and a diol",
          "carbon dioxide and water"
        ],
        "answer": 0,
        "why": "Alkaline hydrolysis breaks ester links, giving the diol and the dicarboxylate salt."
      },
      {
        "q": "Why is Kevlar so strong?",
        "options": [
          "Rigid, aligned chains are held together by hydrogen bonds between amide groups",
          "It is an addition polymer with C=C bonds",
          "Its chains are cross-linked by ionic bonds",
          "It contains no polar groups"
        ],
        "answer": 0,
        "why": "Flat aromatic chains line up so that many N–H···O=C hydrogen bonds form between them."
      },
      {
        "q": "What is the Mr of the PET repeat unit, C₁₀H₈O₄ (C = 12, H = 1, O = 16)?",
        "options": [
          "174",
          "192",
          "210",
          "166"
        ],
        "answer": 1,
        "why": "120 + 8 + 64 = 192."
      },
      {
        "q": "Which single compound can form a condensation polymer on its own?",
        "options": [
          "Ethene",
          "Hexane-1,6-diamine",
          "6-aminohexanoic acid",
          "Ethane-1,2-diol"
        ],
        "answer": 2,
        "why": "It has an amine group at one end and a carboxylic acid group at the other."
      },
      {
        "q": "What is the repeat unit of poly(propene)?",
        "options": [
          "–CH₂–CH₂–CH₂–",
          "–CH=CH(CH₃)–",
          "–CH₂–CH₂–",
          "–CH₂–CH(CH₃)–"
        ],
        "answer": 3,
        "why": "Opening the C=C of CH₂=CHCH₃ gives a two-carbon backbone with a CH₃ branch."
      },
      {
        "q": "What is formed when poly(lactic acid) is fully hydrolysed?",
        "options": [
          "2-hydroxypropanoic acid (lactic acid)",
          "Propene",
          "Ethane-1,2-diol and ethanoic acid",
          "Carbon dioxide only"
        ],
        "answer": 0,
        "why": "Hydrolysis breaks each ester link, giving back the hydroxy-acid monomer."
      },
      {
        "q": "A poly(propene) sample has Mr = 84 000. How many repeat units (Mr 42) does a chain have?",
        "options": [
          "1000",
          "2000",
          "4000",
          "3500"
        ],
        "answer": 1,
        "why": "84 000 ÷ 42 = 2000."
      }
    ],
    "written": {
      "prompt": "Nylon-6,6 is made from hexane-1,6-diamine, H₂N(CH₂)₆NH₂, and hexanedioic acid, HOOC(CH₂)₄COOH. (a) Draw or write the repeat unit and name the link. (b) Calculate the Mr of the repeat unit (C = 12, H = 1, N = 14, O = 16). (c) A nylon chain contains 500 repeat units. How many water molecules were released in making it (ignore the chain ends)? (d) Explain why nylon can be broken down by hot acid but poly(propene) cannot.",
      "outline": "(a) –NH(CH₂)₆NH–CO(CH₂)₄CO–, amide (peptide) link drawn as –CONH–. (b) C₁₂H₂₂N₂O₂: 144 + 22 + 28 + 32 = 226. (c) Two amide links per repeat unit, each releasing one H₂O: 1000 water molecules (accept 999 if chain ends counted). (d) Amide link is polar and can be hydrolysed by acid (H⁺/H₂O), giving back the monomers (diamine as its salt); poly(propene) has only C–C and C–H bonds, non-polar, not hydrolysed."
    },
    "cards": [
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
      ],
      [
        "Monomer of poly(lactic acid)",
        "2-hydroxypropanoic acid (lactic acid)."
      ],
      [
        "Why is nylon stronger than poly(ethene)?",
        "Hydrogen bonds between amide groups of neighbouring chains."
      ],
      [
        "Small molecule lost when a diacyl chloride is used",
        "HCl."
      ],
      [
        "Effect of cross-links",
        "Polymer becomes rigid and does not melt."
      ]
    ],
    "practice": [
      {
        "prompt": "PET is made from benzene-1,4-dicarboxylic acid and ethane-1,2-diol. (a) Name the type of polymerisation and the link formed. (b) Write the repeat unit. (c) Calculate its Mr (C = 12, H = 1, O = 16). (d) Explain why PET can be broken down by hot aqueous sodium hydroxide.",
        "outline": "(a) Condensation [1]; ester link [1]. (b) –OC–C₆H₄–COO–CH₂CH₂–O– with continuation bonds [1]. (c) C₁₀H₈O₄ = 192 [1]. (d) Ester link is polar/C=O carbon is δ+ and is hydrolysed by OH⁻, giving the carboxylate salt and the diol [1]."
      },
      {
        "prompt": "(a) A section of a polymer is: –NH–CH₂–CO–NH–CH(CH₃)–CO–NH–CH₂–CO–. Identify the type of polymer, name the link, and give the monomers. (b) Explain, in terms of intermolecular forces, why nylon-6,6 has a much higher melting point than poly(ethene) of similar chain length. (c) A sample of poly(lactic acid) has Mr = 36 000. Calculate the number of repeat units, and explain why PLA is more environmentally acceptable than poly(propene) for disposable cups.",
        "outline": "(a) Polyamide/polypeptide (protein-like) [1]; amide (peptide) link [1]; monomers glycine H₂NCH₂COOH and alanine H₂NCH(CH₃)COOH [2]. (b) Nylon: hydrogen bonds between N–H and C=O on adjacent chains [1]; poly(ethene): only weaker instantaneous dipole–induced dipole forces [1]; more energy needed to separate nylon chains [1]. (c) Repeat unit C₃H₄O₂ Mr 72 [1]; 36 000 ÷ 72 = 500 [1]; PLA's ester links can be hydrolysed / it is biodegradable and made from renewable plant sugars, whereas poly(propene) is non-polar, not hydrolysed and persists for centuries [1]."
      }
    ]
  },
  {
    "id": "organic-synthesis",
    "grade": 13,
    "title": "Organic synthesis and NMR",
    "summary": "Planning multi-step routes, separating products by chromatography, and identifying structures with proton and carbon-13 NMR.",
    "sections": [
      {
        "title": "Planning a synthesis and chromatography",
        "body": "Organic synthesis links reactions you already know. Learn the key **conversions**:\n\n| From | To | Reagent and conditions |\n|---|---|---|\n| halogenoalkane | alcohol | NaOH(aq), heat under reflux |\n| halogenoalkane | nitrile (adds 1 C) | KCN in ethanol, reflux |\n| nitrile | carboxylic acid | dilute HCl, reflux |\n| nitrile | amine | H₂ with Ni, or LiAlH₄ |\n| primary alcohol | carboxylic acid | K₂Cr₂O₇ / H⁺, reflux |\n| aldehyde/ketone | hydroxynitrile | HCN with KCN catalyst |\n| carboxylic acid | acyl chloride | SOCl₂ |\n\n**Worked route:** bromoethane → propanoic acid (one more carbon): KCN in ethanol gives CH₃CH₂CN; acid hydrolysis gives CH₃CH₂COOH.\n\n**Chiral drugs:** a molecule with a carbon attached to four different groups has two **optical isomers**. Often only one is effective, so making a **single isomer** reduces side effects and doses.\n\n**Chromatography:** in thin-layer chromatography, **Rf = distance moved by spot ÷ distance moved by solvent front**. A spot moving 3.0 cm with a solvent front at 7.5 cm has Rf = **0.40**. Gas chromatography separates by retention time; peak areas give the proportions."
      },
      {
        "title": "NMR spectroscopy",
        "body": "**¹³C NMR:** the number of peaks = the number of **different carbon environments**. Propan-1-ol has 3; propan-2-ol has **2** (the two CH₃ carbons are identical).\n\n**¹H (proton) NMR** gives three kinds of information:\n1. **Chemical shift (δ, ppm)**: the type of environment, e.g. CH₃ next to C=O about 2.1; –O–CH₂– about 3.5–4.2; aromatic H about 7.\n2. **Peak area (integration)**: the relative number of H atoms.\n3. **Splitting (n + 1 rule)**: a peak is split into n + 1 lines by n H atoms on the **neighbouring carbon**.\n\n**Ethanol, CH₃CH₂OH:**\n| Group | δ / ppm | Area | Splitting |\n|---|---|---|---|\n| CH₃ | 1.2 | 3 | triplet (next to CH₂) |\n| CH₂ | 3.7 | 2 | quartet (next to CH₃) |\n| OH | variable | 1 | singlet |\n\n**D₂O shake:** adding D₂O swaps O–H and N–H protons for deuterium, so their peak **disappears**: this identifies –OH and –NH groups.\n\nTMS, Si(CH₃)₄, is the reference (δ = 0) and solvents such as CDCl₃ contain no ¹H."
      },
      {
        "title": "Reading a ¹H NMR spectrum step by step",
        "body": "**Typical chemical shifts** (δ / ppm, relative to TMS):\n\n| Type of proton | δ / ppm |\n|---|---|\n| alkyl C–H (R–CH₃, R–CH₂–R) | 0.9–1.7 |\n| C–H next to C=O or a benzene ring | 2.0–3.0 |\n| C–H next to O or a halogen (–O–CH, Cl–CH) | 3.3–4.3 |\n| alkene C=C–H | 4.5–6.0 |\n| aromatic ring H | 6.5–8.0 |\n| aldehyde –CHO | 9.5–10.0 |\n| carboxylic acid –COOH | 10–12 |\n| alcohol –OH, amine –NH | 1–5, variable |\n\n**A method that works every time:**\n1. From the molecular formula, work out how many H atoms there are and compare with the **total peak area**.\n2. Count the **peaks** → number of proton environments.\n3. Use **chemical shifts** to place each group.\n4. Use **areas** to decide whether a peak is CH₃ (3), CH₂ (2), CH (1) or two equivalent CH₃ groups (6).\n5. Use **splitting** to find neighbours: a triplet sits next to a CH₂, a quartet next to a CH₃, a singlet has no H on the neighbouring carbon.\n6. Check with a **D₂O shake** for O–H or N–H.\n7. Draw the structure and check every peak again.\n\n**Notes on splitting:** protons in the **same environment do not split each other**; O–H protons usually appear as **singlets** and do not split neighbouring peaks, because they exchange rapidly. A CH next to six equivalent H atoms (as in (CH₃)₂CH–) gives a **heptet** (7 lines).\n\n**Chromatography for analysis:** in **gas chromatography (GC)** an inert carrier gas (the mobile phase) carries the vaporised sample through a column coated with a liquid (the stationary phase). Each compound has a characteristic **retention time**, and the **peak area is proportional to the amount**. In **TLC**, Rf depends on the solvent: compare spots only with standards run on the same plate."
      },
      {
        "title": "Planning a route",
        "body": "**Work backwards** from the target (retrosynthesis):\n1. Identify the **functional groups** in the target and starting material.\n2. Count the **carbons**. If one is added, the route needs **KCN** (with a halogenoalkane) or **HCN** (with a carbonyl).\n3. Find a known reaction that makes the target group, and repeat until you reach the starting material.\n4. For each step give **reagent, conditions** and the **intermediate**.\n\n**Useful \"hubs\" to remember:**\n- **Alcohol** ⇄ halogenoalkane (HBr, or PCl₅; back with NaOH(aq)); → aldehyde/ketone → acid (K₂Cr₂O₇/H⁺); → alkene (conc. H₂SO₄ or Al₂O₃, heat); → ester (acid + H₂SO₄).\n- **Carbonyl** → hydroxynitrile (HCN/KCN) → 2-hydroxy acid (dilute HCl, reflux).\n- **Nitrile** → acid (hydrolysis) or amine (LiAlH₄).\n- **Acyl chloride** → esters, amides.\n- **Benzene** → nitrobenzene → phenylamine → diazonium salt → azo dye.\n\n**Chirality in synthesis:** reactions through a planar intermediate (C=O addition, Sɴ1 carbocations) give a **racemic mixture**. Drug makers use **chiral catalysts**, enzymes or natural single-isomer starting materials so that only the active isomer is made, which needs smaller doses and avoids side effects from the other isomer."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: identifying a compound from NMR**\n\nC₃H₆O₂. Peaks: δ 1.1 (triplet, 3H), δ 2.4 (quartet, 2H), δ 11.7 (singlet, 1H; disappears with D₂O).\n- δ 11.7, exchanges with D₂O → **–COOH**.\n- Quartet 2H at 2.4 → CH₂ next to C=O, with a CH₃ neighbour.\n- Triplet 3H at 1.1 → CH₃ next to a CH₂.\n- **Propanoic acid, CH₃CH₂COOH.** Total 6H ✓.\n\n**Example 2: two isomers told apart**\n\nPropan-1-ol, CH₃CH₂CH₂OH: 4 peaks (CH₃ triplet, middle CH₂ sextet, CH₂O triplet at about 3.6, OH singlet).\nPropan-2-ol, (CH₃)₂CHOH: **3 peaks** (6H doublet, 1H heptet at about 4.0, OH singlet).\n\n**Example 3: gas chromatography**\n\nA mixture gives two peaks with areas 30 and 90. Percentage of the second compound = 90 ÷ 120 × 100 = **75 %**.\n\n**Example 4: a route that adds a carbon**\n\nEthanal → 2-hydroxypropanoic acid (lactic acid):\n1. HCN with KCN catalyst → 2-hydroxypropanenitrile, CH₃CH(OH)CN (nucleophilic addition).\n2. Dilute HCl, heat under reflux → CH₃CH(OH)COOH (hydrolysis).\n\nThe product is a **racemic mixture**, because CN⁻ attacks the planar C=O equally from both sides."
      },
      {
        "title": "Common mistakes",
        "body": "- **Counting the neighbour's own H atoms wrongly.** The n in n + 1 is the number of H on **adjacent carbons**, not on the carbon itself.\n- **Splitting by O–H.** Usually the OH peak is a singlet and does not split neighbours.\n- **Forgetting symmetry**: the two CH₃ groups of propanone give one peak.\n- **Missing the extra carbon** in a synthesis, or adding it in the wrong place.\n- **Leaving out conditions** (\"reflux\", \"in ethanol\", \"below 10 °C\"); each is often a separate mark.\n- **Comparing Rf values from different solvents.** Rf depends on the solvent and the plate."
      },
      {
        "title": "Exam tips",
        "body": "- In NMR answers, write a small table: δ, area, splitting, deduction. It earns marks peak by peak even if the final structure is wrong.\n- State the **total number of H** from the areas and check it against the molecular formula.\n- In synthesis answers, number the steps and name each intermediate with its structure.\n- When asked why chiral drugs are made as single isomers, give **two** reasons: only one isomer is active (fits the receptor), and the other may cause harmful side effects or wastes dose."
      }
    ],
    "facts": [
      {
        "name": "Increasing the carbon chain",
        "note": "Halogenoalkane + KCN in ethanol → nitrile; then hydrolyse to acid or reduce to amine."
      },
      {
        "name": "Rf value",
        "note": "Rf = distance moved by spot ÷ distance moved by solvent front."
      },
      {
        "name": "n + 1 rule",
        "note": "A ¹H NMR peak is split into n + 1 lines by n protons on adjacent carbon atoms."
      },
      {
        "name": "D₂O shake",
        "note": "O–H and N–H peaks disappear when D₂O is added."
      },
      {
        "name": "¹³C NMR",
        "note": "Number of peaks equals number of different carbon environments."
      },
      {
        "name": "Chemical shifts",
        "note": "Alkyl 0.9–1.7; next to C=O 2.0–3.0; next to O 3.3–4.3; aromatic 6.5–8.0; CHO 9.5–10; COOH 10–12 ppm."
      },
      {
        "name": "Gas chromatography",
        "note": "Inert carrier gas mobile phase; retention time identifies; peak area proportional to amount."
      },
      {
        "name": "Racemic products",
        "note": "Attack on a planar C=O or carbocation from both sides gives equal amounts of both enantiomers."
      }
    ],
    "quiz": [
      {
        "q": "How many peaks are in the ¹³C NMR spectrum of propanone, CH₃COCH₃?",
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "answer": 1,
        "why": "The two CH₃ carbons are equivalent; the C=O carbon is the other environment."
      },
      {
        "q": "A CH₂ group is next to a CH₃ group and nothing else with H. Its ¹H peak is a:",
        "options": [
          "doublet",
          "triplet",
          "singlet",
          "quartet"
        ],
        "answer": 3,
        "why": "Three neighbouring H atoms: 3 + 1 = 4 lines, a quartet."
      },
      {
        "q": "A spot moves 2.4 cm when the solvent front has moved 8.0 cm. What is its Rf?",
        "options": [
          "0.30",
          "3.3",
          "0.24",
          "5.6"
        ],
        "answer": 0,
        "why": "Rf = 2.4 ÷ 8.0 = 0.30."
      },
      {
        "q": "Which reagent converts CH₃CH₂Br into CH₃CH₂CN?",
        "options": [
          "HCN alone",
          "NaOH(aq)",
          "KCN in ethanol",
          "NH₃ in ethanol"
        ],
        "answer": 2,
        "why": "Cyanide ion substitutes for bromine when heated under reflux in ethanol."
      },
      {
        "q": "A ¹H NMR peak appears at δ 9.7. Which group is it most likely to be?",
        "options": [
          "An aldehyde –CHO proton",
          "An alkyl CH₃",
          "An aromatic ring proton",
          "A CH₂ next to oxygen"
        ],
        "answer": 0,
        "why": "Aldehyde protons appear at about 9.5–10 ppm."
      },
      {
        "q": "How many peaks does the ¹H NMR spectrum of propan-2-ol, (CH₃)₂CHOH, show?",
        "options": [
          "2",
          "3",
          "4",
          "8"
        ],
        "answer": 1,
        "why": "Two equivalent CH₃ groups, one CH and one OH: three environments."
      },
      {
        "q": "Ignoring the OH, into how many lines is the CH peak of propan-2-ol split?",
        "options": [
          "2 (doublet)",
          "3 (triplet)",
          "7 (heptet)",
          "1 (singlet)"
        ],
        "answer": 2,
        "why": "It has six equivalent H on neighbouring carbons: 6 + 1 = 7."
      },
      {
        "q": "Two GC peaks have areas 30 and 90. What percentage of the mixture is the second compound?",
        "options": [
          "25 %",
          "33 %",
          "90 %",
          "75 %"
        ],
        "answer": 3,
        "why": "90 ÷ (30 + 90) × 100 = 75 %."
      },
      {
        "q": "Which reagent converts ethanal into 2-hydroxypropanenitrile?",
        "options": [
          "HCN with a KCN catalyst",
          "KCN in ethanol",
          "NaBH₄",
          "Acidified K₂Cr₂O₇"
        ],
        "answer": 0,
        "why": "HCN adds across the C=O by nucleophilic addition."
      },
      {
        "q": "What is the mobile phase in gas chromatography?",
        "options": [
          "A liquid solvent",
          "An inert gas such as nitrogen or helium",
          "Silica gel",
          "Tetramethylsilane"
        ],
        "answer": 1,
        "why": "An unreactive carrier gas carries the vaporised sample through the column."
      }
    ],
    "written": {
      "prompt": "Compound Q, C₄H₈O₂, is a sweet-smelling liquid. Its ¹H NMR spectrum shows: δ 1.3 (triplet, area 3), δ 2.0 (singlet, area 3), δ 4.1 (quartet, area 2). Nothing changes when D₂O is added. (a) Deduce the structure of Q, explaining each peak. (b) Suggest a two-step route to make Q from ethanol as the only organic starting material, with reagents and conditions.",
      "outline": "(a) No O–H (D₂O no change). Singlet area 3 at 2.0: CH₃ next to C=O with no H neighbours. Quartet area 2 at 4.1: CH₂ next to O and next to CH₃. Triplet area 3 at 1.3: CH₃ next to CH₂. Q = CH₃COOCH₂CH₃, ethyl ethanoate (an ester, sweet smell). (b) Oxidise some ethanol to ethanoic acid with acidified K₂Cr₂O₇ under reflux; then react ethanoic acid with ethanol and a conc. H₂SO₄ catalyst, warm (or convert acid to ethanoyl chloride with SOCl₂ then add ethanol)."
    },
    "cards": [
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
      ],
      [
        "δ range for –COOH proton",
        "10–12 ppm (disappears with D₂O)."
      ],
      [
        "Splitting of (CH₃)₂CH– proton",
        "Heptet (7 lines)."
      ],
      [
        "GC: what does peak area tell you?",
        "The relative amount of each compound."
      ],
      [
        "Ethanal to lactic acid: two steps",
        "HCN/KCN, then dilute HCl under reflux."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) A spot moves 3.6 cm and the solvent front 9.0 cm. Calculate Rf. (b) State how many peaks appear in the ¹³C NMR spectra of propanone and of butanone. (c) Predict the ¹H NMR spectrum of 1-chloropropane, CH₃CH₂CH₂Cl: number of peaks, relative areas and splitting of each.",
        "outline": "(a) Rf = 3.6 ÷ 9.0 = 0.40 [1]. (b) Propanone 2 [1]; butanone 4 [1]. (c) Three peaks [1]: CH₃ area 3 triplet; middle CH₂ area 2 sextet (5 neighbours); CH₂Cl area 2 triplet at higher δ (about 3.5) [2]."
      },
      {
        "prompt": "Compound R, C₃H₆O₂, gives fizzing with sodium carbonate. Its ¹H NMR spectrum has peaks at δ 1.1 (triplet, 3H), δ 2.4 (quartet, 2H) and δ 11.7 (singlet, 1H). (a) Identify R, explaining each piece of evidence, and state what happens to each peak when D₂O is added. (b) Plan a three-step synthesis of R from ethanol, giving reagents, conditions and intermediates. (c) Explain why the product of step 2 should be checked by infrared or NMR before step 3.",
        "outline": "(a) Fizzing with Na₂CO₃: carboxylic acid [1]; δ 11.7 singlet 1H: COOH, disappears with D₂O [1]; quartet 2H at 2.4: CH₂ next to C=O and CH₃ [1]; triplet 3H: CH₃ next to CH₂ [1]; R = CH₃CH₂COOH, propanoic acid [1]; other peaks unchanged [accept in above]. (b) Ethanol + HBr (or NaBr/conc. H₂SO₄), heat → bromoethane [1]; KCN in ethanol, reflux → propanenitrile [1]; dilute HCl, reflux → propanoic acid [1]. (c) To confirm the nitrile formed (C≡N absorption about 2200–2250 cm⁻¹, or a new CH₂ environment) and that elimination/alcohol by-products are absent, so later steps are not wasted [1]."
      }
    ]
  },
  {
    "id": "revision-a2-chemistry",
    "grade": 13,
    "title": "A Level Chemistry revision",
    "summary": "Bringing the A Level topics together: the key equations, the links between topics and how to approach the structured papers.",
    "sections": [
      {
        "title": "The core equations and links",
        "body": "The A Level papers test AS and A2 content together, so revise both. Keep one page of the **must-know equations**:\n\n| Topic | Equation |\n|---|---|\n| Energetics | ΔH_f = steps of Born–Haber cycle + ΔH_latt |\n| Entropy | ΔG = ΔH − TΔS (ΔS in kJ) |\n| Electrochemistry | E°cell = E°(+) − E°(−); Q = It; F = Le |\n| Acids | pH = −log[H⁺]; Ka = [H⁺][A⁻]/[HA]; Kw = 10⁻¹⁴ |\n| Buffers | pH = pKa + log([A⁻]/[HA]) |\n| Kinetics | rate = k[A]ᵐ[B]ⁿ; k = 0.693/t½ |\n\n**Links examiners like:**\n- **Feasibility three ways:** E°cell > 0, ΔG < 0 and a large K all mean the products are favoured; none says anything about **rate**.\n- **Lone pairs** explain base strength of amines, the reactivity of phenol, ligands in complexes and nucleophiles in mechanisms.\n- **Delocalisation** explains benzene's stability, phenol's acidity, the weak basicity of phenylamine and amide behaviour."
      },
      {
        "title": "Exam technique",
        "body": "**Calculations:**\n- Write the equation first, substitute, then give the answer with **units** and sensible **significant figures** (match the data).\n- Carry full values through and round only at the end.\n- Check sign conventions: lattice energy and electron affinity negative; ionisation energy positive.\n\n**Organic questions:**\n- Give **reagents and conditions** for every step (e.g. \"KCN in ethanol, heat under reflux\").\n- In mechanisms, curly arrows start from a **lone pair or a bond** and point to where the electrons go; show partial charges and lone pairs.\n- In NMR questions, account for **every peak**: shift, area and splitting.\n\n**Explanations:** use the command word. *State* needs a fact; *explain* needs a reason; *suggest* means apply ideas to something unfamiliar.\n\n**Weekly plan for the last eight weeks:** one physical, one inorganic and one organic topic each week; one timed past-style paper; mark it with the published mark scheme; list each lost mark and re-teach that point to a family member."
      },
      {
        "title": "Topic checklist",
        "body": "Tick each item only when you can do it **without notes**.\n\n**Physical chemistry**\n- Draw a Born–Haber cycle; calculate lattice energy and enthalpy of solution; explain trends using charge and radius.\n- Calculate ΔS from S° values, ΔG from ΔH and ΔS, and the temperature at which a reaction becomes feasible.\n- Calculate E°cell, ΔG° = −nFE°cell, E from the Nernst equation, and masses/volumes in electrolysis.\n- Calculate pH for strong acids and bases, weak acids and buffers; Ksp, solubility, common ion effect; partition coefficients.\n- Deduce orders from initial rates and graphs; write rate equations; find k with units; link rate equations to mechanisms.\n\n**Inorganic chemistry**\n- Group 2 trends (thermal stability, solubility) explained with polarisation and lattice/hydration enthalpies.\n- Transition elements: configurations, oxidation states, ligands, shapes, isomerism, colour, Kstab, redox titrations, precipitate colours.\n\n**Organic chemistry**\n- Arenes and phenol: electrophilic substitution mechanism and directing effects.\n- Carboxylic acids, acyl chlorides, amines, amides, amino acids, azo dyes, electrophoresis.\n- Condensation polymers: repeat units, monomers, degradability.\n- Synthesis routes, chromatography, ¹H and ¹³C NMR, D₂O shake.\n\n**Practical skills (planning and evaluation)**\n- Identify independent, dependent and controlled variables; describe a method with quantities and apparatus; assess risks.\n- Calculate **percentage uncertainty**: a burette is read to ±0.05 cm³, so a titre (two readings) has ±0.10 cm³; for 25.00 cm³ that is 0.10 ÷ 25.00 × 100 = **0.4 %**.\n- Plot graphs with error-free scales, draw lines of best fit, and find gradients and intercepts."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: thermodynamics and kinetics together (Haber process)**\n\nN₂ + 3H₂ → 2NH₃: ΔH = −92 kJ mol⁻¹, ΔS = −199 J K⁻¹ mol⁻¹.\n\nAt 700 K: ΔG = −92 − 700 × (−0.199) = −92 + 139 = **+47 kJ mol⁻¹** under standard conditions.\n\nSo why run at 700 K? At low temperature ΔG is negative but the rate is far too slow even with an iron catalyst. At 700 K the rate is acceptable; the **high pressure** (around 200 atm) moves the equilibrium towards fewer gas molecules, giving a usable yield, and unreacted gases are recycled.\n\n**Example 2: a pH question with a twist**\n\n25.0 cm³ of 0.100 mol dm⁻³ NaOH is added to 25.0 cm³ of 0.100 mol dm⁻³ HCl, then a further 5.0 cm³ of the NaOH.\n- Excess OH⁻ = 0.0050 × 0.100 = 5.0 × 10⁻⁴ mol in 55.0 cm³\n- [OH⁻] = 5.0 × 10⁻⁴ ÷ 0.0550 = 9.1 × 10⁻³ mol dm⁻³\n- [H⁺] = 1.0 × 10⁻¹⁴ ÷ 9.1 × 10⁻³ = 1.1 × 10⁻¹² → **pH = 11.96**\n\n**Example 3: transition metal redox ratio**\n\n20.0 cm³ of 0.0200 mol dm⁻³ MnO₄⁻ oxidises all the ethanedioate in a sample: 2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 8H₂O + 10CO₂.\n- mol MnO₄⁻ = 4.00 × 10⁻⁴ → mol C₂O₄²⁻ = 4.00 × 10⁻⁴ × 5/2 = **1.00 × 10⁻³ mol**.\n- The titration is done warm (about 60 °C); it starts slowly and speeds up because the Mn²⁺ formed is an **autocatalyst**.\n\n**Example 4: organic deduction**\n\nAn ester C₄H₈O₂ shows ¹H NMR: δ 1.2 (doublet, 6H), δ 5.0 (heptet, 1H), δ 8.0 (singlet, 1H). The 6H doublet + 1H heptet is an **isopropyl group** on oxygen (δ 5.0); the singlet at 8.0 is the H of a **methanoate**, HCOO–. The ester is **1-methylethyl methanoate, HCOOCH(CH₃)₂**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Unit slips:** ΔS in J but ΔH in kJ; time in minutes in Q = It; cm³ not converted to dm³.\n- **Sign slips:** lattice energy written positive; E°cell subtracted the wrong way; ΔG positive called feasible.\n- **Ratio slips:** MnO₄⁻ : Fe²⁺ is 1 : 5, Cr₂O₇²⁻ : Fe²⁺ is 1 : 6, MnO₄⁻ : C₂O₄²⁻ is 2 : 5.\n- **Vague organic answers:** \"add acid\" instead of \"dilute HCl, heat under reflux\".\n- **Mechanisms without lone pairs or charges**, or arrows that start from atoms.\n- **Over-rounding** in the middle of a calculation, leading to a wrong final answer."
      },
      {
        "title": "Final-weeks timetable",
        "body": "| Week | Physical | Inorganic | Organic | Paper practice |\n|---|---|---|---|---|\n| 1 | Born–Haber, solution | Group 2 trends | arenes, phenol | one structured paper section |\n| 2 | electrochemistry | transition metals I | acyl chlorides, amines | data-response questions |\n| 3 | acid–base, Ksp, partition | transition metals II | amino acids, polymers | full timed paper |\n| 4 | entropy, Gibbs | redox titrations | synthesis, NMR | planning question |\n| 5–8 | mixed review of weakest topics | | | one full timed paper per week, marked strictly |\n\nKeep a **\"mistakes log\"**: for every lost mark write the topic, what went wrong, and the correct version. Read it the evening before each exam."
      }
    ],
    "facts": [
      {
        "name": "Feasibility",
        "note": "E°cell > 0 and ΔG < 0 both mean feasible; neither predicts rate."
      },
      {
        "name": "Significant figures",
        "note": "Give answers to the same number of significant figures as the least precise data."
      },
      {
        "name": "Organic answers",
        "note": "Always state reagents and conditions; curly arrows from lone pairs or bonds."
      },
      {
        "name": "Command words",
        "note": "State: fact only; explain: give reasons; suggest: apply knowledge to a new situation."
      },
      {
        "name": "Percentage uncertainty",
        "note": "Absolute uncertainty ÷ measured value × 100; a burette titre has ±0.10 cm³."
      },
      {
        "name": "Autocatalysis",
        "note": "A product catalyses the reaction, e.g. Mn²⁺ in the MnO₄⁻/C₂O₄²⁻ titration."
      },
      {
        "name": "Key redox ratios",
        "note": "MnO₄⁻ : Fe²⁺ = 1 : 5; Cr₂O₇²⁻ : Fe²⁺ = 1 : 6; MnO₄⁻ : C₂O₄²⁻ = 2 : 5."
      }
    ],
    "quiz": [
      {
        "q": "Which value tells you a reaction will be fast?",
        "options": [
          "A negative ΔG",
          "A positive E°cell",
          "A large Kc",
          "None of these"
        ],
        "answer": 3,
        "why": "ΔG, E°cell and K describe feasibility and position, not rate; rate depends on activation energy."
      },
      {
        "q": "A first-order reaction has k = 0.0231 min⁻¹. What is its half-life?",
        "options": [
          "30 min",
          "0.016 min",
          "3.0 min",
          "43 min"
        ],
        "answer": 0,
        "why": "t½ = 0.693 ÷ 0.0231 = 30 min."
      },
      {
        "q": "Which explains why phenylamine is a weaker base than ammonia?",
        "options": [
          "It has a higher Mr",
          "The N lone pair is delocalised into the ring",
          "It is not soluble in water",
          "Benzene donates electrons"
        ],
        "answer": 1,
        "why": "Delocalisation makes the lone pair less available to accept H⁺."
      },
      {
        "q": "A buffer has [A⁻] = 0.20 and [HA] = 0.020 mol dm⁻³, pKa = 4.2. What is its pH?",
        "options": [
          "3.2",
          "4.2",
          "5.2",
          "4.4"
        ],
        "answer": 2,
        "why": "pH = 4.2 + log(0.20/0.020) = 4.2 + log 10 = 5.2."
      },
      {
        "q": "What is the pH of 0.0010 mol dm⁻³ hydrochloric acid?",
        "options": [
          "1.00",
          "11.00",
          "3.00",
          "0.0010"
        ],
        "answer": 2,
        "why": "pH = −log(0.0010) = 3.00."
      },
      {
        "q": "A titre of 25.00 cm³ has an uncertainty of ±0.10 cm³. What is the percentage uncertainty?",
        "options": [
          "0.04 %",
          "4 %",
          "0.1 %",
          "0.4 %"
        ],
        "answer": 3,
        "why": "0.10 ÷ 25.00 × 100 = 0.4 %."
      },
      {
        "q": "What are the units of Ksp for silver chromate, Ag₂CrO₄?",
        "options": [
          "mol³ dm⁻⁹",
          "mol² dm⁻⁶",
          "mol dm⁻³",
          "no units"
        ],
        "answer": 0,
        "why": "Ksp = [Ag⁺]²[CrO₄²⁻]: (mol dm⁻³)³."
      },
      {
        "q": "Which reagent distinguishes propanal from propanone?",
        "options": [
          "2,4-DNPH",
          "Tollens' reagent",
          "NaBH₄",
          "Water"
        ],
        "answer": 1,
        "why": "Only the aldehyde gives a silver mirror."
      },
      {
        "q": "A reaction is zero order with respect to X. What happens to the rate if [X] is doubled?",
        "options": [
          "It doubles",
          "It quadruples",
          "It does not change",
          "It halves"
        ],
        "answer": 2,
        "why": "Zero order means rate is independent of [X]."
      },
      {
        "q": "Which ion has a completely filled d sub-shell?",
        "options": [
          "Fe²⁺",
          "Cu²⁺",
          "Cr³⁺",
          "Zn²⁺"
        ],
        "answer": 3,
        "why": "Zn²⁺ is 3d¹⁰, which is why zinc is not a transition element."
      }
    ],
    "written": {
      "prompt": "A student says: \"The reaction 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ is feasible, so it must happen quickly.\" (a) Using E°(Fe³⁺/Fe²⁺) = +0.77 V and E°(I₂/I⁻) = +0.54 V, show that the reaction is feasible. (b) Calculate ΔG° using ΔG° = −nFE°cell, where n = 2 and F = 96 500 C mol⁻¹. (c) Explain why the student's statement is wrong and how a catalyst could speed up a related reaction.",
      "outline": "(a) E°cell = 0.77 − 0.54 = +0.23 V, positive so feasible. (b) ΔG° = −2 × 96 500 × 0.23 = −44 390 J mol⁻¹ ≈ −44.4 kJ mol⁻¹ (negative, consistent). (c) Feasibility (thermodynamics) says nothing about rate (kinetics); a high activation energy could make it slow. Fe²⁺/Fe³⁺ catalyse I⁻ + S₂O₈²⁻ (homogeneous catalysis): Fe³⁺ oxidises I⁻, Fe²⁺ is reoxidised by S₂O₈²⁻, giving two steps between oppositely charged ions with lower Ea."
    },
    "cards": [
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
      ],
      [
        "MnO₄⁻ : C₂O₄²⁻ ratio",
        "2 : 5."
      ],
      [
        "Uncertainty of a burette titre",
        "±0.10 cm³ (two readings of ±0.05)."
      ],
      [
        "What is autocatalysis?",
        "A product of the reaction acts as its catalyst."
      ],
      [
        "Best habit for the final weeks",
        "Timed papers, strict marking and a mistakes log."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Calculate the pH of 0.020 mol dm⁻³ NaOH (Kw = 1.0 × 10⁻¹⁴ mol² dm⁻⁶). (b) Calculate E°cell for a cell made from Fe³⁺/Fe²⁺ (+0.77 V) and Cu²⁺/Cu (+0.34 V), and write the overall equation. (c) Give the units of k for a second-order reaction.",
        "outline": "(a) [H⁺] = 1.0 × 10⁻¹⁴ ÷ 0.020 = 5.0 × 10⁻¹³ [1]; pH = 12.30 [1]. (b) E°cell = 0.77 − 0.34 = +0.43 V [1]; 2Fe³⁺ + Cu → 2Fe²⁺ + Cu²⁺ [1]. (c) dm³ mol⁻¹ s⁻¹ [1]."
      },
      {
        "prompt": "Ammonia is made by N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ mol⁻¹, ΔS = −199 J K⁻¹ mol⁻¹. (a) Explain the sign of ΔS. (b) Calculate ΔG at 700 K and comment on your answer. (c) Explain why the industrial process still uses about 700 K and an iron catalyst, describing how the heterogeneous catalyst works. (d) Ammonia reacts with bromoethane to give ethylamine. Give the conditions, name the mechanism, and predict the ¹H NMR spectrum of ethylamine, including what happens on adding D₂O.",
        "outline": "(a) Negative: 4 mol of gas form 2 mol, fewer ways of arranging particles [1]. (b) ΔG = −92 − 700 × (−0.199) = −92 + 139.3 = +47 kJ mol⁻¹ [2]; not feasible under standard conditions at this temperature [1]. (c) Lower temperatures make the rate too slow [1]; high pressure pushes equilibrium towards NH₃ to give a usable yield [1]; reactants adsorb on iron surface, bonds weaken, reaction, products desorb [1]. (d) Excess NH₃ in ethanol, heated in a sealed tube [1]; nucleophilic substitution [1]; CH₃ triplet (3H, ~1.1), CH₂ quartet (2H, ~2.7), NH₂ singlet (2H, variable) [2]; NH₂ peak disappears with D₂O [1]."
      }
    ]
  }
];
