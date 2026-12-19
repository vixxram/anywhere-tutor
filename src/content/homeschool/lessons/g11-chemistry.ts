import type { HsLesson } from "../types";

// Grade 11 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g11Chemistry: HsLesson[] = [
  {
    id: "moles",
    grade: 11,
    title: "The mole and calculations",
    summary: "Relative formula mass, moles, balanced equations and reacting masses.",
    sections: [
      {
        title: "Moles",
        body: "**Relative formula mass (Mr)**: add the relative atomic masses (Ar). H₂O: 2 × 1 + 16 = **18**. CO₂: 12 + 2 × 16 = **44**.\n\nOne **mole** of a substance has a mass equal to its Mr in grams, and contains **6.02 × 10²³** particles (Avogadro's number).\n\n**moles = mass ÷ Mr**\n\n22 g of CO₂ is 22 ÷ 44 = **0.5 mol**.\n\nFor gases at room temperature and pressure, **1 mole occupies 24 dm³**."
      },
      {
        title: "Reacting masses",
        body: "A balanced equation gives the **mole ratio**.\n\n**2Mg + O₂ → 2MgO**\n\nHow much MgO forms from 12 g of Mg? (Ar Mg = 24, O = 16)\n1. Moles of Mg: 12 ÷ 24 = 0.5 mol\n2. Ratio Mg : MgO = 2 : 2 = 1 : 1, so 0.5 mol MgO\n3. Mass: 0.5 × 40 = **20 g**\n\n**Percentage yield** = actual yield ÷ theoretical yield × 100%."
      },
      {
        title: "Formulae from experiments",
        body: "The **empirical formula** is the **simplest whole-number ratio** of atoms of each element in a compound. The **molecular formula** is the actual number of atoms in one molecule.\n\n| Compound | Molecular formula | Empirical formula |\n|---|---|---|\n| ethane | C₂H₆ | CH₃ |\n| glucose | C₆H₁₂O₆ | CH₂O |\n| water | H₂O | H₂O |\n\n**Finding an empirical formula** (from masses or percentages):\n1. Write the mass (or %) of each element.\n2. Divide each by its **Ar** to get moles.\n3. Divide every answer by the **smallest** one.\n4. If you get a number like 1.5 or 1.33, multiply all by 2 or 3 to make whole numbers.\n\n**Finding the molecular formula:** work out the Mr of the empirical formula, divide the real Mr by it, and multiply the formula by the answer.\n\n**Percentage by mass of an element** = (Ar × number of atoms of that element) ÷ Mr × 100%.\nNitrogen in ammonium nitrate, NH₄NO₃ (Mr = 80): 2 × 14 = 28; 28 ÷ 80 × 100 = **35%**.\n\n**Water of crystallisation:** hydrated salts include water in the formula, for example blue **CuSO₄·5H₂O**. Its Mr is 64 + 32 + (4 × 16) + (5 × 18) = **250**, of which 90 is water, so it is **36% water** by mass. Heating drives the water off, leaving white anhydrous copper(II) sulfate."
      },
      {
        title: "Limiting reactants and yield",
        body: "In most reactions one reactant runs out first. This is the **limiting reactant**; it decides how much product can form. The other reactant is **in excess** and some is left over.\n\nTo find the limiting reactant:\n1. Work out the moles of each reactant.\n2. Use the equation ratio to see how much of the other reactant each one needs.\n3. The one that runs out first is limiting. Always calculate the product from the **limiting** reactant.\n\n**Percentage yield** = actual mass obtained ÷ theoretical (calculated) mass × 100%.\n\nYields are less than 100% because:\n- the reaction may be **reversible** and not go to completion,\n- some product is **lost** when filtering, transferring or drying,\n- there may be **side reactions** that make other products,\n- the reactants may be **impure**.\n\n**Percentage purity** = mass of pure substance ÷ mass of impure sample × 100%. For example, if 10.0 g of impure limestone contains 9.0 g of calcium carbonate, it is **90% pure**.\n\nThe three mole equations to know by heart:\n- moles = **mass ÷ Mr**\n- moles of gas = **volume (dm³) ÷ 24** (at room temperature and pressure)\n- moles in solution = **concentration (mol/dm³) × volume (dm³)** (see the titration lesson)"
      },
      {
        title: "Worked examples",
        body: "**Example 1: empirical and molecular formula.** A hydrocarbon is 80% carbon and 20% hydrogen by mass. Its Mr is 30. (C = 12, H = 1)\n- Moles: C = 80 ÷ 12 = 6.67; H = 20 ÷ 1 = 20\n- Divide by smallest: C = 6.67 ÷ 6.67 = 1; H = 20 ÷ 6.67 = 3\n- Empirical formula **CH₃** (Mr = 15)\n- 30 ÷ 15 = 2, so molecular formula **C₂H₆**\n\n**Example 2: mass to gas volume.** What volume of hydrogen forms when 4.6 g of sodium reacts with water? 2Na + 2H₂O → 2NaOH + H₂ (Na = 23)\n- Moles Na = 4.6 ÷ 23 = 0.20 mol\n- Ratio Na : H₂ = 2 : 1, so H₂ = 0.10 mol\n- Volume = 0.10 × 24 = **2.4 dm³**\n\n**Example 3: limiting reactant.** 4 g of hydrogen and 48 g of oxygen are mixed and exploded. 2H₂ + O₂ → 2H₂O (H = 1, O = 16)\n- Moles H₂ = 4 ÷ 2 = 2 mol; moles O₂ = 48 ÷ 32 = 1.5 mol\n- 2 mol H₂ needs only 1 mol O₂, so **hydrogen is limiting** and 0.5 mol O₂ is left over.\n- Water formed = 2 mol (ratio 2 : 2) = 2 × 18 = **36 g**\n\n**Example 4: percentage yield.** In Example 3 only 27 g of water was collected. Yield = 27 ÷ 36 × 100 = **75%**."
      },
      {
        title: "Common mistakes",
        body: "- **Using the wrong Mr for diatomic gases.** Oxygen gas is O₂ (Mr 32), not O (16). The same goes for H₂, N₂ and Cl₂.\n- **Ignoring the equation ratio.** Never go straight from mass of reactant to mass of product. Always go mass → moles → ratio → moles → mass.\n- **Brackets in formulae.** In Ca(OH)₂ there are 2 O and 2 H: Mr = 40 + 2 × (16 + 1) = 74.\n- **Rounding too early.** Keep at least three significant figures until the final answer, especially in empirical formula questions where 1.49 and 1.5 matter.\n- **Mixing up cm³ and dm³.** 1 dm³ = 1 000 cm³; 24 dm³ = 24 000 cm³.\n- **Calculating from the reactant in excess.** The product is always set by the limiting reactant.\n\n**Exam tips**\n- **Show every step** with units: a wrong final answer can still earn most marks if the method is clear.\n- Give answers to **2 or 3 significant figures**, matching the data in the question.\n- Write the mole ratio explicitly, for example \"1 mol CaCO₃ → 1 mol CO₂\".\n- In empirical formula questions, a table with columns for each element keeps your working tidy.\n- If a later part uses an earlier answer you got wrong, carry it on: examiners award \"error carried forward\" marks."
      }
    ],
    facts: [
      {
        name: "Moles",
        note: "moles = mass ÷ Mr."
      },
      {
        name: "Avogadro's number",
        note: "6.02 × 10²³ particles in one mole."
      },
      {
        name: "Molar gas volume",
        note: "24 dm³ per mole at room temperature and pressure."
      },
      {
        name: "Empirical formula",
        note: "The simplest whole-number ratio of atoms of each element in a compound."
      },
      {
        name: "Percentage yield",
        note: "actual yield ÷ theoretical yield × 100%."
      },
      {
        name: "Limiting reactant",
        note: "The reactant that is used up first; it decides the amount of product."
      },
      {
        name: "Percentage by mass",
        note: "(Ar × number of atoms of the element) ÷ Mr × 100%."
      }
    ],
    quiz: [
      {
        q: "Mr of NaOH (Na 23, O 16, H 1):",
        options: [
          "40",
          "39",
          "24",
          "41"
        ],
        answer: 0,
        why: "23 + 16 + 1 = 40."
      },
      {
        q: "Moles in 36 g of water (Mr 18):",
        options: [
          "0.5",
          "2",
          "18",
          "648"
        ],
        answer: 1,
        why: "36 ÷ 18 = 2."
      },
      {
        q: "Volume of 0.25 mol of gas at RTP:",
        options: [
          "6 dm³",
          "24 dm³",
          "96 dm³",
          "0.25 dm³"
        ],
        answer: 0,
        why: "0.25 × 24 = 6."
      },
      {
        q: "Expected 50 g, obtained 40 g. Percentage yield?",
        options: [
          "40%",
          "80%",
          "125%",
          "90%"
        ],
        answer: 1,
        why: "40 ÷ 50 × 100."
      },
      {
        q: "Empirical formula of a compound that is 80% carbon and 20% hydrogen by mass:",
        options: [
          "CH₃",
          "CH₂",
          "C₂H₆",
          "CH₄"
        ],
        answer: 0,
        why: "C: 80 ÷ 12 = 6.67 and H: 20 ÷ 1 = 20, a ratio of 1 : 3."
      },
      {
        q: "How many molecules are in 0.5 mol of water?",
        options: [
          "6.02 × 10²³",
          "3.01 × 10²³",
          "9.0",
          "1.20 × 10²⁴"
        ],
        answer: 1,
        why: "0.5 × 6.02 × 10²³ = 3.01 × 10²³."
      },
      {
        q: "Mr of CuSO₄·5H₂O (Cu 64, S 32, O 16, H 1):",
        options: [
          "160",
          "178",
          "250",
          "232"
        ],
        answer: 2,
        why: "CuSO₄ is 160 and 5H₂O is 90, so the total is 250."
      },
      {
        q: "How many moles are in 2.4 dm³ of a gas at RTP?",
        options: [
          "24",
          "57.6",
          "1",
          "0.1"
        ],
        answer: 3,
        why: "2.4 ÷ 24 = 0.1 mol."
      },
      {
        q: "4 g of hydrogen reacts with 48 g of oxygen: 2H₂ + O₂ → 2H₂O. Which reactant is limiting?",
        options: [
          "Hydrogen",
          "Oxygen",
          "Water",
          "It cannot be worked out"
        ],
        answer: 0,
        why: "2 mol of H₂ needs only 1 mol of O₂, but 1.5 mol of O₂ is present, so hydrogen runs out first."
      },
      {
        q: "What is the mass of 0.25 mol of oxygen gas, O₂ (O = 16)?",
        options: [
          "4 g",
          "8 g",
          "16 g",
          "32 g"
        ],
        answer: 1,
        why: "0.25 × 32 = 8 g."
      }
    ],
    written: {
      prompt: "Calcium carbonate decomposes on heating: CaCO₃ → CaO + CO₂. What mass of calcium oxide is made from 25 g of calcium carbonate, and what volume of CO₂ is given off at RTP? (Ca 40, C 12, O 16)",
      outline: "Mr CaCO₃ = 100; 25 ÷ 100 = 0.25 mol. 1:1:1 ratio. CaO Mr 56: 0.25 × 56 = 14 g. CO₂ 0.25 × 24 = 6 dm³."
    },
    practice: [
      {
        prompt: "Magnesium burns in oxygen: 2Mg + O₂ → 2MgO. (Mg = 24, O = 16) (a) Calculate the Mr of magnesium oxide. (b) Calculate the moles in 6.0 g of magnesium. (c) Calculate the mass of magnesium oxide formed. (d) A student obtains 8.0 g. Calculate the percentage yield.",
        outline: "(a) 24 + 16 = 40 (1). (b) 6.0 ÷ 24 = 0.25 mol (1). (c) Ratio 2 : 2 so 0.25 mol MgO (1); 0.25 × 40 = 10 g (1). (d) 8.0 ÷ 10 × 100 = 80% (1). Total 5."
      },
      {
        prompt: "A hydrocarbon contains 85.7% carbon by mass, and its Mr is 56. (C = 12, H = 1) (a) Find its empirical formula. (b) Find its molecular formula. (c) 2.8 g of it is burned completely: C₄H₈ + 6O₂ → 4CO₂ + 4H₂O. Calculate the volume of carbon dioxide formed at RTP. (d) Calculate the mass of water formed.",
        outline: "(a) H = 14.3%; C: 85.7 ÷ 12 = 7.14, H: 14.3 ÷ 1 = 14.3 (1); ratio 1 : 2 so CH₂ (1). (b) CH₂ = 14; 56 ÷ 14 = 4 so C₄H₈ (1). (c) 2.8 ÷ 56 = 0.050 mol (1); CO₂ = 4 × 0.050 = 0.20 mol (1); 0.20 × 24 = 4.8 dm³ (1). (d) water 0.20 mol × 18 = 3.6 g (2). Total 8."
      }
    ],
    cards: [
      [
        "Mr of CO₂",
        "44"
      ],
      [
        "Mass from moles",
        "mass = moles × Mr"
      ],
      [
        "Avogadro's number",
        "6.02 × 10²³"
      ],
      [
        "Empirical formula",
        "Simplest whole-number ratio of atoms of each element"
      ],
      [
        "Limiting reactant",
        "The reactant used up first; it sets the amount of product"
      ],
      [
        "Moles of gas at RTP",
        "volume (dm³) ÷ 24"
      ],
      [
        "Molecular formula from empirical formula",
        "Divide Mr by the empirical formula mass, then multiply the formula"
      ]
    ]
  },
  {
    id: "electrolysis",
    grade: 11,
    title: "Electrolysis",
    summary: "Using electricity to break down ionic compounds, predicting the products, and the industrial uses of electrolysis.",
    sections: [
      {
        title: "How electrolysis works",
        body: "**Electrolysis** is the breaking down of an ionic compound, **molten or in solution**, by passing an electric current through it.\n\n- The liquid that conducts is the **electrolyte**. Its ions must be free to move, so a solid ionic compound will not work.\n- The **cathode** is the **negative** electrode. **Positive ions (cations)** move to it and **gain electrons** (reduction).\n- The **anode** is the **positive** electrode. **Negative ions (anions)** move to it and **lose electrons** (oxidation).\n\nMemory aids: **PANIC** (Positive Anode, Negative Is Cathode) and **OIL RIG** (Oxidation Is Loss, Reduction Is Gain of electrons).\n\n**Molten lead(II) bromide, PbBr₂:**\n- Cathode: Pb²⁺ + 2e⁻ → Pb (grey lead metal)\n- Anode: 2Br⁻ → Br₂ + 2e⁻ (brown bromine vapour)\n\nFor any **molten binary compound**, the **metal** forms at the cathode and the **non-metal** at the anode.\n\nInert electrodes such as **graphite** or **platinum** are used when we do not want the electrodes to react."
      },
      {
        title: "Electrolysis of solutions",
        body: "In a solution, water also provides **H⁺** and **OH⁻** ions, so there is competition at each electrode.\n\n**At the cathode:** the **less reactive** of the metal and hydrogen is discharged. So **hydrogen** forms unless the metal is below hydrogen in the reactivity series (for example **copper** or **silver**).\n\n**At the anode:** if a **halide** (Cl⁻, Br⁻, I⁻) is present in concentrated solution, the **halogen** forms. Otherwise (sulfate, nitrate) **oxygen** forms: 4OH⁻ → O₂ + 2H₂O + 4e⁻.\n\n| Electrolyte | Cathode | Anode |\n|---|---|---|\n| Concentrated NaCl (brine) | hydrogen | chlorine |\n| Dilute H₂SO₄ | hydrogen | oxygen |\n| CuSO₄ (graphite electrodes) | copper | oxygen |\n| CuCl₂ | copper | chlorine |\n\n**Brine:** after H⁺ and Cl⁻ are removed, Na⁺ and OH⁻ are left, so the solution becomes **sodium hydroxide**. All three products are useful: chlorine for treating water and making bleach and PVC, hydrogen as a fuel, sodium hydroxide for soap and paper."
      },
      {
        title: "Industrial uses",
        body: "**Extracting aluminium:** aluminium is too reactive to be extracted with carbon. Aluminium oxide (from bauxite) is dissolved in molten **cryolite** to lower the melting point. Aluminium forms at the graphite **cathode**: Al³⁺ + 3e⁻ → Al. Oxygen forms at the anode and reacts with the graphite, so the anodes burn away and must be replaced. It uses a great deal of electricity, which is why **recycling** aluminium cans saves so much energy.\n\n**Purifying copper:** the **impure copper** is the **anode** and a thin strip of **pure copper** is the **cathode**, in copper(II) sulfate solution. Copper atoms at the anode lose electrons and dissolve; copper ions gain electrons and are deposited on the cathode. Impurities fall as sludge.\n\n**Electroplating:** the object to be plated is the **cathode**; the plating metal is the **anode**; the electrolyte contains ions of the plating metal. Used to coat steel with chromium or nickel to prevent rusting, or cheap metals with silver for jewellery.\n\n**Cells and fuel cells.** Electrolysis uses electricity to cause a chemical change. A **chemical cell** does the opposite: a chemical reaction produces electricity.\n\n- Two **different metals** dipped in an electrolyte make a simple cell. The **more reactive** metal becomes the negative terminal because it loses electrons more easily.\n- The **further apart** the metals are in the reactivity series, the **larger the voltage**.\n\nA **hydrogen–oxygen fuel cell** combines hydrogen and oxygen to make electricity, with **water as the only product**: 2H₂ + O₂ → 2H₂O.\n\n| Advantages | Disadvantages |\n|---|---|\n| Only product is water, no CO₂ at the point of use | Hydrogen is a flammable gas, hard to store safely |\n| More efficient than burning fuel in an engine | Hydrogen is often made from fossil fuels or with electricity |\n| Few moving parts | Few refuelling stations; cells are costly |"
      },
      {
        title: "Half-equations and electrode reactions",
        body: "A **half-equation** shows what happens at one electrode. Electrons appear on the **left** at the cathode (gained) and on the **right** at the anode (lost). The charges must balance on both sides.\n\n| Ion | Electrode | Half-equation |\n|---|---|---|\n| Na⁺ | cathode | Na⁺ + e⁻ → Na |\n| Cu²⁺ | cathode | Cu²⁺ + 2e⁻ → Cu |\n| Al³⁺ | cathode | Al³⁺ + 3e⁻ → Al |\n| H⁺ | cathode | 2H⁺ + 2e⁻ → H₂ |\n| Cl⁻ | anode | 2Cl⁻ → Cl₂ + 2e⁻ |\n| O²⁻ (molten oxide) | anode | 2O²⁻ → O₂ + 4e⁻ |\n| OH⁻ | anode | 4OH⁻ → O₂ + 2H₂O + 4e⁻ |\n\n**Comparing volumes:** the same number of electrons flows through both electrodes. In dilute sulfuric acid, 4 electrons make **2 H₂** at the cathode but only **1 O₂** at the anode, so the volume of hydrogen is **twice** the volume of oxygen. In brine, 2 electrons make 1 H₂ and 1 Cl₂, so the volumes are equal (in practice a little chlorine dissolves).\n\n**Concentration matters at the anode:** with **concentrated** sodium chloride solution, chlorine forms. With **very dilute** sodium chloride solution, mostly **oxygen** forms, because there are far more OH⁻ ions from water than Cl⁻ ions.\n\n**Active electrodes:** if copper electrodes are used with copper(II) sulfate solution, the copper **anode dissolves** (Cu → Cu²⁺ + 2e⁻) instead of oxygen forming. The anode loses mass, the cathode gains the same mass, and the blue colour stays the same."
      },
      {
        title: "Worked examples",
        body: "**Example 1: predicting products.** Predict the products of electrolysing aqueous copper(II) chloride with graphite electrodes.\n- Ions present: Cu²⁺, Cl⁻ (from the salt) and H⁺, OH⁻ (from water).\n- Cathode: copper is less reactive than hydrogen, so **copper** forms: Cu²⁺ + 2e⁻ → Cu (pink-brown coating).\n- Anode: a halide is present, so **chlorine** forms: 2Cl⁻ → Cl₂ + 2e⁻ (bleaches damp litmus).\n\n**Example 2: aqueous potassium sulfate.**\n- Cathode: potassium is more reactive than hydrogen, so **hydrogen** forms.\n- Anode: no halide, so **oxygen** forms.\n- K⁺ and SO₄²⁻ stay in solution; in effect, **water is electrolysed**.\n\n**Example 3: gas volumes.** During electrolysis of dilute sulfuric acid, 30 cm³ of hydrogen is collected. What volume of oxygen forms?\n- Hydrogen : oxygen = 2 : 1 (4 electrons make 2H₂ and 1O₂).\n- Oxygen = 30 ÷ 2 = **15 cm³**.\n\n**Example 4: brine moles.** 1.2 dm³ of chlorine is collected at RTP during electrolysis of brine.\n- Moles Cl₂ = 1.2 ÷ 24 = **0.050 mol**.\n- Each Cl₂ needs 2 electrons and each H₂ needs 2 electrons, so 0.050 mol of H₂ forms, which is **1.2 dm³**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying electrons flow through the electrolyte.** Electrons flow in the wires; **ions** carry the charge through the electrolyte.\n- **Mixing up the electrodes.** Positive ions go to the **negative cathode**. Remember PANIC.\n- **Forgetting water's ions** in solutions. Sodium is never formed from aqueous sodium chloride; hydrogen is.\n- **Unbalanced half-equations.** Check the charge: 2Cl⁻ → Cl₂ + 2e⁻ has −2 on each side.\n- **Saying the anode in aluminium extraction \"burns because it is hot\".** The carbon anode reacts with the **oxygen** produced, forming carbon dioxide.\n- **In electroplating**, putting the object on the anode. The object to be coated is always the **cathode**.\n\n**Exam tips**\n- For \"describe what you would **see**\", give observations: bubbles, a brown coating, a colour fading, a yellow-green gas.\n- Always state **which electrode** a product forms at.\n- Learn the gas tests: **hydrogen** gives a squeaky pop with a lighted splint; **oxygen** relights a glowing splint; **chlorine** bleaches damp blue litmus paper (it may turn red first).\n- In a \"why\" question about aluminium, mention **reactivity** (too reactive to be reduced by carbon) and **energy cost**."
      }
    ],
    facts: [
      {
        name: "Electrolysis",
        note: "Decomposition of a molten or dissolved ionic compound by an electric current."
      },
      {
        name: "Electrodes",
        note: "Cathode is negative: cations gain electrons (reduction). Anode is positive: anions lose electrons (oxidation)."
      },
      {
        name: "Cathode product in solution",
        note: "Hydrogen, unless the metal is less reactive than hydrogen (e.g. copper, silver)."
      },
      {
        name: "Anode product in solution",
        note: "Halogen if a halide is present (concentrated); otherwise oxygen."
      },
      {
        name: "Electroplating",
        note: "Object is the cathode, plating metal is the anode, electrolyte contains the plating metal's ions."
      },
      {
        name: "Hydrogen–oxygen fuel cell",
        note: "Combines hydrogen and oxygen to give electricity; the only product is water."
      },
      {
        name: "Volumes in dilute sulfuric acid",
        note: "Hydrogen at the cathode is twice the volume of oxygen at the anode."
      }
    ],
    quiz: [
      {
        q: "What forms at the cathode when concentrated sodium chloride solution is electrolysed?",
        options: [
          "Sodium",
          "Hydrogen",
          "Chlorine",
          "Oxygen"
        ],
        answer: 1,
        why: "Sodium is more reactive than hydrogen, so hydrogen is discharged."
      },
      {
        q: "Why must an ionic compound be molten or dissolved to be electrolysed?",
        options: [
          "So its ions are free to move",
          "So it has free electrons",
          "So it becomes covalent",
          "So it is hot enough to react"
        ],
        answer: 0,
        why: "In the solid the ions are fixed in a lattice and cannot carry charge."
      },
      {
        q: "Which half-equation shows a reaction at the anode?",
        options: [
          "Cu²⁺ + 2e⁻ → Cu",
          "2H⁺ + 2e⁻ → H₂",
          "Al³⁺ + 3e⁻ → Al",
          "2Cl⁻ → Cl₂ + 2e⁻"
        ],
        answer: 3,
        why: "At the anode negative ions lose electrons (oxidation)."
      },
      {
        q: "In copper purification, the impure copper is used as the:",
        options: [
          "cathode",
          "electrolyte",
          "anode",
          "catalyst"
        ],
        answer: 2,
        why: "The impure anode dissolves and pure copper is deposited on the cathode."
      },
      {
        q: "Which product forms at the anode when dilute sulfuric acid is electrolysed with inert electrodes?",
        options: [
          "Hydrogen",
          "Sulfur",
          "Oxygen",
          "Sulfur dioxide"
        ],
        answer: 2,
        why: "No halide is present, so hydroxide ions from water are discharged as oxygen."
      },
      {
        q: "Copper(II) sulfate solution is electrolysed using copper electrodes. What happens to the mass of the anode?",
        options: [
          "It increases",
          "It stays the same",
          "It doubles",
          "It decreases"
        ],
        answer: 3,
        why: "Copper atoms at the anode lose electrons and dissolve as Cu²⁺ ions."
      },
      {
        q: "Which ion is discharged at the cathode when dilute potassium nitrate solution is electrolysed?",
        options: [
          "H⁺",
          "K⁺",
          "NO₃⁻",
          "OH⁻"
        ],
        answer: 0,
        why: "Hydrogen is less reactive than potassium, so H⁺ ions are discharged as hydrogen gas."
      },
      {
        q: "In the extraction of aluminium, why must the graphite anodes be replaced regularly?",
        options: [
          "Aluminium sticks to them",
          "They react with oxygen to form carbon dioxide",
          "Cryolite dissolves them",
          "They melt in the heat"
        ],
        answer: 1,
        why: "Oxygen formed at the hot anode reacts with the carbon, so the anodes wear away."
      },
      {
        q: "Which half-equation is correctly balanced?",
        options: [
          "Al³⁺ + e⁻ → Al",
          "2O²⁻ → O₂ + 2e⁻",
          "Cu²⁺ + 2e⁻ → Cu",
          "Cl⁻ → Cl₂ + e⁻"
        ],
        answer: 2,
        why: "Charges (0 on each side) and atoms both balance only for the copper equation."
      },
      {
        q: "Which of these is NOT an electrolyte?",
        options: [
          "Molten sodium chloride",
          "Dilute sulfuric acid",
          "Copper(II) sulfate solution",
          "Solid sodium chloride"
        ],
        answer: 3,
        why: "In a solid the ions cannot move, so it cannot conduct."
      }
    ],
    written: {
      prompt: "Priya wants to silver-plate a steel spoon. (a) Name a suitable electrolyte and state what the anode and cathode should be. (b) Write the half-equation at the cathode. (c) Explain why the concentration of silver ions in the electrolyte stays the same. (d) Give one reason metals are electroplated.",
      outline: "(a) Electrolyte: silver nitrate solution (a soluble silver salt). Anode: pure silver. Cathode: the steel spoon. (b) Ag⁺ + e⁻ → Ag. (c) Silver atoms at the anode lose electrons and enter solution as Ag⁺ at the same rate that Ag⁺ ions are deposited on the cathode. (d) Any one: improve appearance; prevent corrosion/rusting; harder surface."
    },
    practice: [
      {
        prompt: "Molten zinc chloride is electrolysed using graphite electrodes. (a) Name the product at each electrode. (b) Write the half-equation at each electrode. (c) Explain why the zinc chloride must be molten.",
        outline: "(a) Cathode zinc (1); anode chlorine (1). (b) Zn²⁺ + 2e⁻ → Zn (1); 2Cl⁻ → Cl₂ + 2e⁻ (1). (c) In the solid the ions are held in a lattice and cannot move (1); when molten the ions are free to move and carry charge (1). Total 6."
      },
      {
        prompt: "Concentrated aqueous sodium chloride (brine) is electrolysed with inert electrodes. (a) Name the products at the anode and the cathode and give both half-equations. (b) Explain why the solution left becomes alkaline. (c) 1.2 dm³ of chlorine is collected at room temperature and pressure. Calculate the moles of chlorine and the volume of hydrogen expected. (d) Explain why very dilute sodium chloride solution gives mainly oxygen at the anode instead.",
        outline: "(a) Anode chlorine, 2Cl⁻ → Cl₂ + 2e⁻ (2); cathode hydrogen, 2H⁺ + 2e⁻ → H₂ (2). (b) H⁺ and Cl⁻ are removed, so Na⁺ and OH⁻ remain, giving sodium hydroxide (2). (c) 1.2 ÷ 24 = 0.050 mol (1); each gas needs 2 electrons per molecule so 0.050 mol H₂ = 1.2 dm³ (2). (d) Far more OH⁻ ions (from water) than Cl⁻ ions, so OH⁻ are discharged, giving oxygen (1). Total 10."
      }
    ],
    cards: [
      [
        "PANIC",
        "Positive Anode, Negative Is Cathode."
      ],
      [
        "OIL RIG",
        "Oxidation Is Loss, Reduction Is Gain (of electrons)."
      ],
      [
        "Products of electrolysing brine",
        "Hydrogen (cathode), chlorine (anode), sodium hydroxide (solution)."
      ],
      [
        "Why is cryolite used for aluminium?",
        "To lower the melting point of aluminium oxide, saving energy."
      ],
      [
        "Hydrogen to oxygen volume ratio (dilute H₂SO₄)",
        "2 : 1"
      ],
      [
        "Anode reaction with copper electrodes in CuSO₄",
        "Cu → Cu²⁺ + 2e⁻ (the anode dissolves)"
      ],
      [
        "Only product of a hydrogen fuel cell",
        "Water"
      ],
      [
        "What carries charge through the electrolyte?",
        "Moving ions (electrons flow only in the wires)"
      ]
    ]
  },
  {
    id: "energetics-g11",
    grade: 11,
    title: "Energy changes in reactions",
    summary: "Exothermic and endothermic reactions, energy profile diagrams and calculating enthalpy changes from bond energies.",
    sections: [
      {
        title: "Exothermic and endothermic",
        body: "An **exothermic** reaction **gives out** heat to the surroundings, so the temperature **rises**. Examples: combustion, neutralisation, respiration, rusting.\n\nAn **endothermic** reaction **takes in** heat, so the temperature **falls**. Examples: thermal decomposition of calcium carbonate, photosynthesis, dissolving ammonium nitrate (used in instant cold packs).\n\nThe energy change is the **enthalpy change, ΔH**, in kJ/mol:\n- exothermic: **ΔH is negative** (the chemicals lose energy)\n- endothermic: **ΔH is positive**\n\n**Energy profile diagrams** show energy on the y-axis and the reaction pathway on the x-axis.\n- Exothermic: products are **lower** than reactants.\n- Endothermic: products are **higher**.\n- The hump is the **activation energy (Ea)**: the minimum energy colliding particles need to react. A **catalyst** gives a lower hump but does **not** change ΔH."
      },
      {
        title: "Bond energies",
        body: "**Breaking bonds takes in energy** (endothermic). **Making bonds gives out energy** (exothermic).\n\nΔH = **energy to break bonds − energy released making bonds**\n\nIf more energy is released making new bonds than is needed to break old ones, the reaction is exothermic.\n\n**Worked example:** H₂ + Cl₂ → 2HCl\n\n| Bond | Energy (kJ/mol) |\n|---|---|\n| H–H | 436 |\n| Cl–Cl | 242 |\n| H–Cl | 431 |\n\n- Bonds broken: 1 × H–H + 1 × Cl–Cl = 436 + 242 = **678 kJ**\n- Bonds made: 2 × H–Cl = 2 × 431 = **862 kJ**\n- ΔH = 678 − 862 = **−184 kJ/mol** (exothermic)\n\n**Tip:** draw out every molecule with all its bonds before counting, and multiply by the numbers in the balanced equation."
      },
      {
        title: "Fuels and measuring energy",
        body: "**Fuels** release energy when burned. Hydrogen is a clean fuel: its only product is water, 2H₂ + O₂ → 2H₂O, but it is hard to store safely.\n\nTo **compare fuels** in the laboratory, burn a known mass of each under a copper can holding a known mass of water and measure the temperature rise.\n\nEnergy transferred to the water: **Q = m × c × ΔT** (c for water = 4.2 J/g °C)\n\n**Worked example:** burning 0.50 g of ethanol heats 100 g of water by 30 °C.\nQ = 100 × 4.2 × 30 = **12 600 J** = 12.6 kJ, so 12.6 ÷ 0.50 = **25.2 kJ per gram**.\n\nThe true value is higher, because heat is lost to the air and the can, and combustion may be incomplete. Shielding the flame from draughts and putting a lid on the can improve the result."
      },
      {
        title: "Measuring ΔH in the laboratory",
        body: "**Calorimetry** means measuring the heat given out or taken in by a reaction, using the temperature change of water or a solution.\n\n**Reactions in solution** (neutralisation, displacement, dissolving): mix the solutions in a **polystyrene cup** with a lid. Polystyrene is a good insulator, so little heat escapes. Record the starting temperature, mix, stir and record the highest (or lowest) temperature.\n\n- Take the mass of solution as equal to its volume: **1 cm³ of solution ≈ 1 g**.\n- Use c = 4.2 J/g °C, as for water.\n\n**Combustion of a fuel**: burn the fuel in a spirit burner under a copper can of water. Weigh the burner before and after to find the mass of fuel burned.\n\n**From heat to ΔH (per mole):**\n1. Q = m × c × ΔT (in joules); divide by 1 000 for kJ.\n2. Work out the **moles** of the substance that reacted (or of water formed).\n3. ΔH = Q ÷ moles, and give it a **negative sign** if the temperature rose (exothermic).\n\n| Observation | Type | Sign of ΔH |\n|---|---|---|\n| Temperature of mixture rises | exothermic | negative |\n| Temperature of mixture falls | endothermic | positive |\n\n**Everyday uses:** self-heating cans and hand warmers use exothermic reactions; sports cold packs use endothermic dissolving of ammonium nitrate."
      },
      {
        title: "Worked examples",
        body: "**Example 1: bond energies.** Calculate ΔH for burning methane: CH₄ + 2O₂ → CO₂ + 2H₂O. Bond energies (kJ/mol): C–H 412, O=O 496, C=O 743, O–H 463.\n- Broken: 4 C–H = 4 × 412 = 1 648; 2 O=O = 2 × 496 = 992; total **2 640 kJ**\n- Made: 2 C=O = 2 × 743 = 1 486; 4 O–H (two water molecules) = 4 × 463 = 1 852; total **3 338 kJ**\n- ΔH = 2 640 − 3 338 = **−698 kJ/mol** (exothermic, as expected for a fuel)\n\n**Example 2: ΔH of combustion from an experiment.** Burning 0.46 g of ethanol (Mr = 46) heats 100 g of water by 20 °C.\n- Q = 100 × 4.2 × 20 = 8 400 J = **8.4 kJ**\n- Moles of ethanol = 0.46 ÷ 46 = **0.010 mol**\n- ΔH = −8.4 ÷ 0.010 = **−840 kJ/mol** (the data-book value is much larger in size, because of heat loss)\n\n**Example 3: neutralisation.** 50 cm³ of 1.0 mol/dm³ HCl is mixed with 50 cm³ of 1.0 mol/dm³ NaOH. The temperature rises by 6.5 °C.\n- Mass of solution = 100 g, so Q = 100 × 4.2 × 6.5 = 2 730 J = **2.73 kJ**\n- Moles of water formed = 0.050 × 1.0 = **0.050 mol**\n- ΔH = −2.73 ÷ 0.050 = **−54.6 kJ/mol**"
      },
      {
        title: "Common mistakes",
        body: "- **Wrong sign.** Exothermic means ΔH is **negative**, even though the temperature goes **up**.\n- **Using the mass of fuel in Q = mcΔT.** The m is the mass of **water** (or solution) that is heated, not the fuel.\n- **Forgetting to count every bond.** Two water molecules contain **four** O–H bonds. Draw the structures first.\n- **Breaking minus making the wrong way round.** ΔH = bonds **broken** − bonds **made**.\n- **Saying a catalyst changes ΔH.** It lowers only the activation energy; reactants and products stay at the same levels.\n- **Mixing J and kJ.** Q comes out in joules; divide by 1 000 before dividing by moles to give kJ/mol.\n\n**Exam tips**\n- Label energy profile diagrams fully: axes (**energy**, **progress of reaction**), reactants, products, **Ea** arrow from reactants to the peak, and **ΔH** arrow from reactants to products.\n- When asked why an experimental value is low, give a specific reason: **heat lost to the surroundings**, **incomplete combustion** (soot on the can), **evaporation** of fuel.\n- Give the unit **kJ/mol** with a sign for ΔH."
      }
    ],
    facts: [
      {
        name: "Exothermic",
        note: "Gives out heat; temperature rises; ΔH negative; products lower in energy than reactants."
      },
      {
        name: "Endothermic",
        note: "Takes in heat; temperature falls; ΔH positive; products higher in energy."
      },
      {
        name: "Bond energy calculation",
        note: "ΔH = energy to break bonds − energy released making bonds."
      },
      {
        name: "Activation energy",
        note: "The minimum energy colliding particles need to react; a catalyst lowers it but does not change ΔH."
      },
      {
        name: "Heat to water",
        note: "Q = m × c × ΔT, with c = 4.2 J/g °C."
      },
      {
        name: "Calorimetry mass rule",
        note: "For dilute solutions, 1 cm³ has a mass of about 1 g, and c = 4.2 J/g °C."
      },
      {
        name: "ΔH from an experiment",
        note: "ΔH = −Q ÷ moles reacted (negative if the temperature rose)."
      }
    ],
    quiz: [
      {
        q: "A reaction breaks bonds needing 1 200 kJ and makes bonds releasing 1 500 kJ. ΔH is:",
        options: [
          "+300 kJ/mol",
          "+2 700 kJ/mol",
          "−300 kJ/mol",
          "−2 700 kJ/mol"
        ],
        answer: 2,
        why: "ΔH = 1200 − 1500 = −300 kJ/mol."
      },
      {
        q: "Which process is endothermic?",
        options: [
          "Burning methane",
          "Photosynthesis",
          "Neutralising an acid",
          "Respiration"
        ],
        answer: 1,
        why: "Photosynthesis takes in energy from light."
      },
      {
        q: "What does a catalyst do to a reaction's energy profile?",
        options: [
          "Lowers the activation energy only",
          "Makes ΔH more negative",
          "Raises the products",
          "Lowers both ΔH and Ea"
        ],
        answer: 0,
        why: "A catalyst provides a pathway with lower Ea; ΔH is unchanged."
      },
      {
        q: "Burning a fuel heats 200 g of water by 10 °C. How much energy did the water gain? (c = 4.2 J/g °C)",
        options: [
          "840 J",
          "2 000 J",
          "420 J",
          "8 400 J"
        ],
        answer: 3,
        why: "Q = 200 × 4.2 × 10 = 8 400 J."
      },
      {
        q: "Dissolving ammonium nitrate in water makes the temperature fall. The process is:",
        options: [
          "endothermic, with ΔH positive",
          "exothermic, with ΔH negative",
          "endothermic, with ΔH negative",
          "exothermic, with ΔH positive"
        ],
        answer: 0,
        why: "Heat is taken in from the surroundings, so the process is endothermic and ΔH is positive."
      },
      {
        q: "Burning 0.010 mol of a fuel releases 8.4 kJ. What is ΔH of combustion?",
        options: [
          "−84 kJ/mol",
          "−840 kJ/mol",
          "−0.084 kJ/mol",
          "+840 kJ/mol"
        ],
        answer: 1,
        why: "8.4 ÷ 0.010 = 840, and it is negative because heat is released."
      },
      {
        q: "In an energy profile for an endothermic reaction, the products are:",
        options: [
          "at the same level as the reactants",
          "lower than the reactants",
          "higher than the reactants",
          "at the top of the hump"
        ],
        answer: 2,
        why: "The products have more energy than the reactants because heat was taken in."
      },
      {
        q: "Bonds broken need 2 640 kJ; bonds made release 3 338 kJ. ΔH is:",
        options: [
          "+698 kJ/mol",
          "+5 978 kJ/mol",
          "−5 978 kJ/mol",
          "−698 kJ/mol"
        ],
        answer: 3,
        why: "2 640 − 3 338 = −698 kJ/mol."
      },
      {
        q: "Why is the energy measured by burning a fuel under a can of water usually lower than the true value?",
        options: [
          "Heat is lost to the surroundings",
          "The water is too pure",
          "The thermometer adds heat",
          "Bonds form more slowly"
        ],
        answer: 0,
        why: "Much of the heat warms the air and the can instead of the water."
      },
      {
        q: "Which is a disadvantage of hydrogen as a fuel?",
        options: [
          "It produces carbon dioxide",
          "It is difficult to store safely",
          "It releases little energy per gram",
          "Its only product pollutes rivers"
        ],
        answer: 1,
        why: "Hydrogen is a flammable gas that must be stored under pressure."
      }
    ],
    written: {
      prompt: "Ammonia is made by N₂ + 3H₂ → 2NH₃. Bond energies (kJ/mol): N≡N 945, H–H 436, N–H 391. (a) Calculate the energy needed to break the bonds in the reactants. (b) Calculate the energy released forming the bonds in the products. (c) Calculate ΔH and state whether the reaction is exothermic or endothermic. (d) Sketch and label an energy profile diagram for the reaction.",
      outline: "(a) 945 + 3 × 436 = 945 + 1308 = 2253 kJ. (b) 2NH₃ has 6 N–H bonds: 6 × 391 = 2346 kJ. (c) ΔH = 2253 − 2346 = −93 kJ/mol; exothermic. (d) Energy on y-axis, progress of reaction on x-axis; reactants (N₂ + 3H₂) higher than products (2NH₃); hump labelled activation energy from reactants to top; ΔH arrow pointing down from reactants to products."
    },
    practice: [
      {
        prompt: "25 cm³ of dilute hydrochloric acid is mixed with 25 cm³ of dilute sodium hydroxide in a polystyrene cup. The temperature rises from 22.0 °C to 28.5 °C. (a) Is the reaction exothermic or endothermic? Give a reason. (b) Calculate the heat released (take the mass of solution as 50 g and c = 4.2 J/g °C). (c) Suggest one way to make the result more accurate.",
        outline: "(a) Exothermic (1) because the temperature rose (1). (b) ΔT = 6.5 °C (1); Q = 50 × 4.2 × 6.5 = 1 365 J (1). (c) Any one: put a lid on the cup, stir, use a more precise thermometer, stand the cup in a beaker (1). Total 5."
      },
      {
        prompt: "A student burns 0.60 g of propan-1-ol (C₃H₇OH, Mr = 60) under a copper can holding 200 g of water. The temperature rises by 18.0 °C. (a) Calculate the heat transferred to the water in kJ. (b) Calculate the moles of propan-1-ol burned. (c) Calculate ΔH of combustion in kJ/mol. (d) The data-book value is about −2 020 kJ/mol. Give two reasons for the difference. (e) Draw a labelled energy profile for the combustion.",
        outline: "(a) 200 × 4.2 × 18.0 = 15 120 J (1) = 15.1 kJ (1). (b) 0.60 ÷ 60 = 0.010 mol (1). (c) −15.1 ÷ 0.010 = −1 510 kJ/mol (1) with negative sign (1). (d) Heat lost to air and can; incomplete combustion; fuel evaporating from the wick (any two, 2). (e) Products lower than reactants (1); Ea labelled from reactants to peak (1); ΔH arrow downwards (1). Total 10."
      }
    ],
    cards: [
      [
        "Sign of ΔH for an exothermic reaction",
        "Negative."
      ],
      [
        "Breaking bonds is…",
        "Endothermic (takes in energy)."
      ],
      [
        "ΔH from bond energies",
        "Bonds broken − bonds made."
      ],
      [
        "Define activation energy",
        "Minimum energy colliding particles need to react."
      ],
      [
        "Q = m c ΔT: what is m?",
        "The mass of water or solution heated (not the fuel)"
      ],
      [
        "Why use a polystyrene cup?",
        "It insulates, so less heat is lost"
      ],
      [
        "Sign of ΔH for an endothermic reaction",
        "Positive (+)"
      ],
      [
        "Two exothermic examples",
        "Combustion and neutralisation (also respiration)"
      ]
    ]
  },
  {
    id: "rates-g11",
    grade: 11,
    title: "Rates of reaction",
    summary: "How to measure the rate of a reaction, the factors that change it, and how collision theory explains them.",
    sections: [
      {
        title: "Measuring rate",
        body: "The **rate of reaction** is how fast reactants are used up or products are formed.\n\nrate = amount of product formed ÷ time taken\n\nWays to follow a reaction:\n- **Gas volume**: collect gas in a **gas syringe** or upside-down measuring cylinder and read it every 10 s.\n- **Mass loss**: put the flask on a balance; the mass falls as gas escapes (use a cotton-wool plug to stop splashes).\n- **Cloudiness**: time how long it takes for a cross under the flask to disappear (sodium thiosulfate + acid forms a sulfur precipitate).\n\n**Reading the graph** of volume against time:\n- the curve is **steepest at the start** (fastest rate)\n- it gets less steep as reactants are used up\n- it becomes **flat** when the reaction stops\n\n**Worked example:** 60 cm³ of hydrogen forms in the first 20 s. Average rate = 60 ÷ 20 = **3.0 cm³/s**."
      },
      {
        title: "Factors and collision theory",
        body: "Particles react only when they **collide** with enough energy: at least the **activation energy**. Anything that causes **more frequent successful collisions** speeds up the reaction.\n\n| Factor | Effect | Explanation |\n|---|---|---|\n| Higher **temperature** | faster | particles move faster: more frequent collisions **and** a larger share have energy ≥ Ea |\n| Higher **concentration** (or gas **pressure**) | faster | more particles in the same volume, so more frequent collisions |\n| Smaller pieces (larger **surface area**) | faster | more particles exposed to collide |\n| **Catalyst** | faster | gives a route with a **lower activation energy**, so more collisions succeed; not used up |\n\n**Example:** marble chips and hydrochloric acid. Powdered marble fizzes much faster than large chips, because powder has a far larger surface area.\n\nFlour dust and coal dust can explode in mills and mines for the same reason: a fine powder burns extremely fast.\n\nA rough rule: a **10 °C rise roughly doubles** the rate of many reactions.\n\n**Enzymes** are biological catalysts; they work best at a particular temperature and are denatured if it is too hot."
      },
      {
        title: "Reading and comparing rate graphs",
        body: "**Rate at a moment:** draw a **tangent** to the curve at that time and work out its **gradient** (change in y ÷ change in x). A steeper tangent means a faster rate.\n\n**Average rate over a period** = change in amount ÷ time taken.\n\n**Comparing curves** for two experiments on the same axes:\n- A **steeper** start means a faster initial rate.\n- The **final height** depends only on the **amount of limiting reactant**, not on how fast it reacts.\n\n| Change (metal limiting, acid in excess) | Initial slope | Final volume |\n|---|---|---|\n| Higher temperature | steeper | same |\n| Powder instead of ribbon | steeper | same |\n| Add a catalyst | steeper | same |\n| Half the mass of metal | similar at start | **half** |\n| Acid more dilute (still in excess) | less steep | same |\n\nIf the **acid** is the limiting reactant, halving its amount **halves** the final volume.\n\n**Rate as 1/time:** when you time how long something takes (for a cross to vanish, or a fixed volume of gas to form), the **relative rate = 1 ÷ time**. A shorter time means a faster rate.\n\n**Practical safety and fairness:** change **one** variable at a time, keep the others the same (volume and concentration of acid, mass and size of solid, temperature), and repeat to check results are reliable."
      },
      {
        title: "Worked examples",
        body: "**Example 1: average rates from a table.** Magnesium and acid:\n\n| Time / s | 0 | 10 | 20 | 30 | 40 | 50 |\n|---|---|---|---|---|---|---|\n| Volume / cm³ | 0 | 24 | 40 | 50 | 55 | 55 |\n\n- Average rate in the first 20 s = 40 ÷ 20 = **2.0 cm³/s**\n- Average rate from 20 s to 40 s = (55 − 40) ÷ 20 = **0.75 cm³/s**, slower because the reactants are being used up.\n- The reaction **finished** between 40 s and 50 s (the volume stopped changing).\n\n**Example 2: mass loss.** Marble chips react with acid in a flask on a balance. The mass falls by 0.88 g as carbon dioxide escapes.\n- Moles CO₂ = 0.88 ÷ 44 = **0.020 mol**\n- Volume at RTP = 0.020 × 24 = **0.48 dm³ = 480 cm³**\n- CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, so 0.020 mol of CaCO₃ (Mr 100) reacted = **2.0 g**\n\n**Example 3: disappearing cross.** At 20 °C the cross disappears after 80 s; at 30 °C after 40 s.\n- Relative rates: 1 ÷ 80 = 0.0125 s⁻¹ and 1 ÷ 40 = 0.025 s⁻¹\n- The rate **doubled** for a 10 °C rise.\n\n**Example 4: predicting a curve.** The magnesium experiment is repeated with the same acid at a lower concentration (acid still in excess). The new curve starts **less steep** (fewer collisions per second) but reaches the **same final volume** (same amount of magnesium)."
      },
      {
        title: "Common mistakes",
        body: "- **Saying particles collide \"more\" with higher temperature, and stopping there.** Say that collisions are **more frequent** and that a **greater proportion** of collisions have energy equal to or above the activation energy.\n- **Saying a catalyst gives particles more energy.** It lowers the **activation energy** by giving another reaction pathway.\n- **Thinking surface area changes the amount of product.** It changes only the rate; the total depends on the limiting reactant.\n- **Reading the rate from the final volume.** Rate is about the **slope**, not the height.\n- **Forgetting units.** Rates have units such as cm³/s, g/s or s⁻¹.\n- **Saying the reaction stops \"because the acid is used up\"** when the acid was in excess. Check which reactant is limiting."
      },
      {
        title: "Exam tips",
        body: "- Explanations of rate need **three links**: the change → particle behaviour → frequency of successful collisions.\n- When drawing a second curve, make sure it starts at the origin, has a clearly different slope, and levels off at the right height.\n- In practical questions, name the apparatus precisely: **gas syringe**, **top-pan balance**, **stopwatch**."
      }
    ],
    facts: [
      {
        name: "Rate of reaction",
        note: "Amount of product formed (or reactant used) ÷ time."
      },
      {
        name: "Collision theory",
        note: "Particles must collide with at least the activation energy to react."
      },
      {
        name: "Factors increasing rate",
        note: "Higher temperature, higher concentration or pressure, larger surface area, a catalyst."
      },
      {
        name: "Catalyst",
        note: "Speeds up a reaction by lowering the activation energy; is not used up."
      },
      {
        name: "Rate from a graph",
        note: "The gradient of a tangent to the curve gives the rate at that moment."
      },
      {
        name: "Relative rate",
        note: "Relative rate = 1 ÷ time taken."
      },
      {
        name: "Final amount of product",
        note: "Set by the limiting reactant, not by the rate."
      }
    ],
    quiz: [
      {
        q: "Why does increasing temperature increase the rate?",
        options: [
          "Particles become bigger",
          "The activation energy falls",
          "Particles move faster, so more collisions have enough energy",
          "More particles are made"
        ],
        answer: 2,
        why: "Faster particles collide more often and more of them exceed Ea."
      },
      {
        q: "45 cm³ of gas forms in 15 s. What is the average rate?",
        options: [
          "3.0 cm³/s",
          "0.33 cm³/s",
          "30 cm³/s",
          "675 cm³/s"
        ],
        answer: 0,
        why: "45 ÷ 15 = 3.0 cm³/s."
      },
      {
        q: "Why does a volume-time graph become flat?",
        options: [
          "The catalyst is used up",
          "The gas syringe is full of air",
          "The temperature has risen",
          "One reactant has been used up"
        ],
        answer: 3,
        why: "When a reactant runs out, no more product forms."
      },
      {
        q: "Which change would NOT speed up marble reacting with acid?",
        options: [
          "Using powdered marble",
          "Using a larger volume of the same acid",
          "Warming the acid",
          "Using more concentrated acid"
        ],
        answer: 1,
        why: "More acid at the same concentration does not increase collision frequency."
      },
      {
        q: "In the disappearing-cross experiment the cross vanishes after 40 s. The relative rate (1 ÷ time) is:",
        options: [
          "40 s⁻¹",
          "0.40 s⁻¹",
          "0.025 s⁻¹",
          "4.0 s⁻¹"
        ],
        answer: 2,
        why: "1 ÷ 40 = 0.025 s⁻¹."
      },
      {
        q: "Magnesium (limiting) reacts with excess acid. Using the same mass of magnesium as powder instead of ribbon will:",
        options: [
          "give more gas in total",
          "give less gas in total",
          "make no difference to the rate",
          "give the same total volume, faster"
        ],
        answer: 3,
        why: "Surface area changes the rate, but the same amount of magnesium gives the same amount of gas."
      },
      {
        q: "How is the rate at a particular time found from a volume–time graph?",
        options: [
          "Draw a tangent and find its gradient",
          "Read the final volume",
          "Divide the final volume by the total time",
          "Find the area under the curve"
        ],
        answer: 0,
        why: "The gradient of the tangent is the rate at that instant."
      },
      {
        q: "Why does a reaction slow down as it goes on?",
        options: [
          "The catalyst is used up",
          "The concentration of reactants falls",
          "The activation energy rises",
          "The temperature always falls"
        ],
        answer: 1,
        why: "Fewer reactant particles remain, so collisions become less frequent."
      },
      {
        q: "Zinc (limiting) reacts with excess acid. Doubling the acid's concentration will:",
        options: [
          "double the volume of hydrogen",
          "halve the rate",
          "increase the initial rate",
          "have no effect"
        ],
        answer: 2,
        why: "More acid particles per volume give more frequent collisions; the zinc still sets the final volume."
      },
      {
        q: "Which statement about catalysts is correct?",
        options: [
          "They give the particles more energy",
          "They are used up in the reaction",
          "They change the products formed",
          "They provide a pathway with a lower activation energy"
        ],
        answer: 3,
        why: "A catalyst offers another route with lower activation energy and is not used up."
      }
    ],
    written: {
      prompt: "Leena reacts magnesium ribbon with excess dilute hydrochloric acid and collects the hydrogen. (a) Name the apparatus she should use to measure the volume of gas. (b) Sketch the shape of the volume-time graph and explain its shape. (c) She repeats the experiment with acid at a higher temperature. Draw the new curve on the same axes and explain the difference using collision theory. (d) After 25 s she has collected 50 cm³. Calculate the average rate.",
      outline: "(a) Gas syringe (or inverted measuring cylinder over water). (b) Curve rising steeply at first, then levelling off to a flat line; steep at the start because acid and magnesium are most plentiful; flattens when magnesium is used up. (c) New curve steeper at the start, reaching the same final volume (same amount of magnesium); higher temperature means particles move faster, collide more often and more collisions exceed the activation energy. (d) 50 ÷ 25 = 2.0 cm³/s."
    },
    practice: [
      {
        prompt: "Calcium carbonate reacts with acid. Volumes of gas: 0 s 0 cm³, 20 s 36 cm³, 40 s 60 cm³, 60 s 72 cm³, 80 s 76 cm³, 100 s 76 cm³. (a) Calculate the average rate in the first 20 s. (b) Calculate the average rate between 40 s and 80 s. (c) State when the reaction stopped and explain why the rate decreased.",
        outline: "(a) 36 ÷ 20 = 1.8 cm³/s (2). (b) (76 − 60) ÷ 40 = 0.40 cm³/s (2). (c) Between 80 s and 100 s (1); reactants used up / concentration falls, so fewer collisions per second (1). Total 6."
      },
      {
        prompt: "Ashwin reacts 2.0 g of marble chips with excess hydrochloric acid in a flask on a balance. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. (a) Explain why the mass falls. (b) Calculate the maximum mass loss (Ca = 40, C = 12, O = 16). (c) Calculate the volume of gas this is at RTP. (d) He repeats with 2.0 g of powdered marble. Sketch both mass-loss curves and explain the difference using collision theory. (e) Why is a cotton-wool plug placed in the neck of the flask?",
        outline: "(a) Carbon dioxide gas escapes (1). (b) 2.0 ÷ 100 = 0.020 mol CaCO₃ (1); 0.020 mol CO₂ × 44 = 0.88 g (1). (c) 0.020 × 24 = 0.48 dm³ (1). (d) Powder curve falls faster/steeper (1) but levels at the same total loss (1); larger surface area means more particles exposed, more frequent collisions (1). (e) Lets gas out but stops acid spray escaping, which would cause extra mass loss (1). Total 8."
      }
    ],
    cards: [
      [
        "Four factors that increase rate",
        "Temperature, concentration/pressure, surface area, catalyst."
      ],
      [
        "What is a successful collision?",
        "One with at least the activation energy."
      ],
      [
        "How does a catalyst work?",
        "It provides a route with lower activation energy."
      ],
      [
        "Why does powder react faster than lumps?",
        "Larger surface area, so more collisions."
      ],
      [
        "Rate at one moment",
        "Gradient of the tangent to the curve"
      ],
      [
        "What sets the final volume of gas?",
        "The amount of the limiting reactant"
      ],
      [
        "Relative rate from a timing",
        "1 ÷ time"
      ],
      [
        "Why is fine flour dust dangerous?",
        "Huge surface area: it can burn explosively"
      ]
    ]
  },
  {
    id: "equilibrium-g11",
    grade: 11,
    title: "Reversible reactions and the Haber process",
    summary: "Reversible reactions, dynamic equilibrium, how conditions shift it, and the choices made in making ammonia and sulfuric acid.",
    sections: [
      {
        title: "Reversible reactions and equilibrium",
        body: "A **reversible reaction** can go both ways, shown by the sign **⇌**.\n\n**Example:** heating blue hydrated copper(II) sulfate drives off water and leaves white anhydrous copper(II) sulfate; adding water turns it blue again (and gives out heat). This is a test for water.\n\nCuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O\n\nIn a **closed system**, a reversible reaction reaches **dynamic equilibrium**:\n- the forward and backward reactions continue\n- they go at the **same rate**\n- so the **concentrations stay constant**\n\n**Le Chatelier's principle:** if a condition is changed, the position of equilibrium **shifts to oppose the change**.\n\n| Change | Equilibrium shifts… |\n|---|---|\n| Increase temperature | in the **endothermic** direction |\n| Increase pressure (gases) | to the side with **fewer gas molecules** |\n| Add more reactant | to the **right** (more product) |\n| Add a catalyst | **no shift**; equilibrium is reached faster |"
      },
      {
        title: "The Haber process",
        body: "Ammonia is made from nitrogen (from the air) and hydrogen (from natural gas):\n\n**N₂ + 3H₂ ⇌ 2NH₃**   ΔH = −92 kJ/mol (forward reaction exothermic)\n\n| Condition | Chosen value | Reason |\n|---|---|---|\n| Pressure | about **200 atm** | 4 gas molecules → 2, so high pressure gives more ammonia and a faster rate; higher still would be too costly and dangerous |\n| Temperature | about **450 °C** | low temperature would give more ammonia (exothermic forward) but far too slowly: a **compromise** between yield and rate |\n| Catalyst | **iron** | speeds up the reaction; does not change the yield |\n\nOnly about **15%** is converted on each pass. The gases are cooled so ammonia **liquefies** and is removed; unreacted N₂ and H₂ are **recycled**.\n\nMost ammonia goes into **fertilisers** such as ammonium nitrate and ammonium sulfate, which supply the nitrogen that crops like sugar cane need.\n\n**Ammonia and fertilisers.**\n\nAmmonia is an alkaline gas. It is used to make **nitric acid** and **ammonium salts**, which are fertilisers:\n- NH₃ + HNO₃ → NH₄NO₃ (ammonium nitrate)\n- 2NH₃ + H₂SO₄ → (NH₄)₂SO₄ (ammonium sulfate, made using acid from the Contact process)\n\n**Test for ammonium ions:** warm the substance with **sodium hydroxide** solution. **Ammonia** gas is given off; it turns **damp red litmus paper blue**.\n\nThis also means farmers should **not** add lime (an alkali) to soil at the same time as an ammonium fertiliser, because ammonia would be lost to the air.\n\n**Where the raw materials come from:**\n- **Nitrogen**: fractional distillation of liquid air.\n- **Hydrogen**: from methane (natural gas) reacting with steam.\n- **Sulfur dioxide** (Contact process): from burning sulfur or heating sulfide ores."
      },
      {
        title: "The Contact process",
        body: "Sulfuric acid is made in several steps. The key reversible step is:\n\n**2SO₂ + O₂ ⇌ 2SO₃**   (forward reaction exothermic)\n\n| Condition | Value |\n|---|---|\n| Catalyst | **vanadium(V) oxide, V₂O₅** |\n| Temperature | about **450 °C** (compromise between yield and rate) |\n| Pressure | about **1–2 atm**: the conversion is already very high, so the extra cost of high pressure is not worth it |\n\nThe SO₃ is dissolved in concentrated sulfuric acid to form oleum, which is then diluted with water. (Adding SO₃ straight to water gives a hazardous acid mist.)\n\nSulfuric acid is used to make fertilisers, detergents, paints and car batteries.\n\n**Exam tip:** in \"explain the conditions\" questions, always discuss **both** the **yield** (equilibrium position) **and** the **rate**, then mention **cost or safety**."
      },
      {
        title: "Using Le Chatelier's principle",
        body: "Work through any equilibrium question with these steps:\n1. Read the equation: count the **gas molecules** on each side and note whether the **forward reaction** is exo- or endothermic.\n2. Decide which way the equilibrium must shift to **oppose** the change.\n3. Say what happens to the **yield** (amount of product) and, if asked, to the **rate**.\n\n**A colour equilibrium:** dinitrogen tetroxide is colourless and nitrogen dioxide is brown.\n\n**N₂O₄ ⇌ 2NO₂**   (forward reaction endothermic)\n\n| Change | Shift | What you see |\n|---|---|---|\n| Heat the tube | right (endothermic direction) | darker brown |\n| Cool in ice | left | paler |\n| Squash the gas (higher pressure) | left (1 molecule instead of 2) | paler, after an initial darkening |\n\n**Equal numbers of gas molecules:** in H₂ + I₂ ⇌ 2HI there are 2 gas molecules on each side, so changing pressure does **not** move the position (it still speeds up the reaction).\n\n**Rate is not the same as yield.** Raising the temperature always makes equilibrium arrive **faster**, even when it lowers the **yield**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: pressure.** 2SO₂(g) + O₂(g) ⇌ 2SO₃(g). Predict the effect of raising the pressure.\n- Left side: 2 + 1 = **3** gas molecules; right side: **2**.\n- Higher pressure shifts equilibrium to the side with **fewer** molecules, the **right**, so more SO₃ forms.\n\n**Example 2: temperature.** The forward reaction in Example 1 is exothermic. Predict the effect of raising the temperature.\n- The equilibrium shifts in the **endothermic** direction, the **left**: the yield of SO₃ falls, but the rate increases.\n\n**Example 3: theoretical yield.** What mass of ammonia could form from 28 g of nitrogen if it all reacted? (N = 14, H = 1)\n- Moles N₂ = 28 ÷ 28 = **1 mol**\n- N₂ + 3H₂ ⇌ 2NH₃, so **2 mol** NH₃ = 2 × 17 = **34 g**\n- If only 15% reacts on one pass: 0.15 × 34 = **5.1 g**. Recycling the unreacted gases means almost all of it is converted in the end.\n\n**Example 4: a catalyst.** An iron catalyst is added. The yield at equilibrium is **unchanged**, because a catalyst speeds up the forward and backward reactions **equally**; equilibrium is just reached sooner."
      },
      {
        title: "Common mistakes",
        body: "- **Saying \"the reaction stops\" at equilibrium.** Both reactions continue at equal rates; that is why it is called **dynamic**.\n- **Saying the concentrations are equal** at equilibrium. They are **constant**, not necessarily equal.\n- **Claiming a catalyst increases yield.** It only increases the **rate** at which equilibrium is reached.\n- **Forgetting to count only gases** when judging pressure effects.\n- **Explaining 450 °C with yield alone.** It is a **compromise**: lower would give more ammonia but too slowly.\n- **Using \"Le Chatelier\" vaguely.** Always say which direction the equilibrium shifts and why."
      }
    ],
    facts: [
      {
        name: "Dynamic equilibrium",
        note: "In a closed system, forward and backward rates are equal so concentrations stay constant."
      },
      {
        name: "Le Chatelier's principle",
        note: "When conditions change, the equilibrium shifts to oppose the change."
      },
      {
        name: "Haber process",
        note: "N₂ + 3H₂ ⇌ 2NH₃; about 200 atm, 450 °C, iron catalyst; unreacted gases recycled."
      },
      {
        name: "Contact process",
        note: "2SO₂ + O₂ ⇌ 2SO₃; V₂O₅ catalyst, about 450 °C, 1–2 atm."
      },
      {
        name: "Catalysts and equilibrium",
        note: "A catalyst speeds up reaching equilibrium but does not change the yield."
      },
      {
        name: "Test for ammonium ions",
        note: "Warm with NaOH(aq): ammonia is given off and turns damp red litmus blue."
      },
      {
        name: "Equal gas molecules",
        note: "If both sides have the same number of gas molecules, pressure does not change the equilibrium position."
      }
    ],
    quiz: [
      {
        q: "In the Haber process, why is high pressure used?",
        options: [
          "The forward reaction is endothermic",
          "There are fewer gas molecules on the product side",
          "It stops the catalyst being poisoned",
          "It lowers the cost"
        ],
        answer: 1,
        why: "4 molecules → 2, so high pressure shifts equilibrium to the right."
      },
      {
        q: "What catalyst is used in the Haber process?",
        options: [
          "Vanadium(V) oxide",
          "Platinum",
          "Nickel",
          "Iron"
        ],
        answer: 3,
        why: "Iron catalyses ammonia production."
      },
      {
        q: "The forward reaction of an equilibrium is exothermic. Raising the temperature will:",
        options: [
          "shift the equilibrium to the left",
          "shift it to the right",
          "have no effect",
          "stop the reaction"
        ],
        answer: 0,
        why: "Raising temperature favours the endothermic (backward) direction."
      },
      {
        q: "At dynamic equilibrium:",
        options: [
          "both reactions have stopped",
          "only the forward reaction occurs",
          "forward and backward rates are equal",
          "all the reactants have turned into products"
        ],
        answer: 2,
        why: "Both reactions continue at equal rates."
      },
      {
        q: "For H₂ + I₂ ⇌ 2HI (all gases), what does increasing pressure do to the position of equilibrium?",
        options: [
          "No change",
          "Shifts it to the right",
          "Shifts it to the left",
          "Stops the reaction"
        ],
        answer: 0,
        why: "There are 2 gas molecules on each side, so pressure has no effect on the position."
      },
      {
        q: "N₂O₄ (colourless) ⇌ 2NO₂ (brown), forward reaction endothermic. When heated, the mixture becomes:",
        options: [
          "paler",
          "darker brown",
          "colourless at once",
          "green"
        ],
        answer: 1,
        why: "Heating shifts equilibrium in the endothermic direction, making more brown NO₂."
      },
      {
        q: "What temperature is used in the Contact process?",
        options: [
          "25 °C",
          "200 °C",
          "about 450 °C",
          "1 000 °C"
        ],
        answer: 2,
        why: "About 450 °C is a compromise between a good yield and a fast enough rate."
      },
      {
        q: "Why is the Contact process run at only 1–2 atm?",
        options: [
          "Higher pressure lowers the yield",
          "The catalyst works only at low pressure",
          "SO₃ turns to liquid at high pressure",
          "The yield is already high, so extra pressure is not worth the cost"
        ],
        answer: 3,
        why: "Conversion is already high at low pressure, so costly high pressure gives little gain."
      },
      {
        q: "Which gas is given off when an ammonium salt is warmed with sodium hydroxide?",
        options: [
          "Ammonia",
          "Nitrogen",
          "Hydrogen",
          "Chlorine"
        ],
        answer: 0,
        why: "Hydroxide ions react with ammonium ions to release ammonia gas."
      },
      {
        q: "What mass of ammonia could 28 g of nitrogen make if fully converted? (N = 14, H = 1)",
        options: [
          "17 g",
          "34 g",
          "56 g",
          "28 g"
        ],
        answer: 1,
        why: "1 mol N₂ gives 2 mol NH₃, and 2 × 17 = 34 g."
      }
    ],
    written: {
      prompt: "Explain the choice of temperature, pressure and catalyst in the Haber process, N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic). In your answer refer to both yield and rate, and say what happens to unreacted gases.",
      outline: "Temperature about 450 °C: lower temperature would give a higher yield because forward reaction is exothermic, but the rate would be too slow; 450 °C is a compromise. Pressure about 200 atm: high pressure favours the side with fewer gas molecules (4 → 2), increasing yield, and increases rate; higher pressures are too expensive/dangerous. Iron catalyst: increases rate by lowering activation energy, no effect on yield. Ammonia is removed by cooling/liquefying; unreacted N₂ and H₂ are recycled."
    },
    practice: [
      {
        prompt: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g); the forward reaction is exothermic. (a) What is meant by dynamic equilibrium? (b) State and explain the effect on the yield of SO₃ of: (i) increasing the pressure, (ii) increasing the temperature, (iii) adding a catalyst.",
        outline: "(a) Forward and backward reactions continue at the same rate (1), so concentrations stay constant (1). (b)(i) Yield increases (1): shifts to the side with fewer gas molecules, 3 → 2 (1). (ii) Yield decreases (1): shifts in the endothermic direction, to the left (1). (iii) No change in yield (1): catalyst speeds up both reactions equally (1). Total 8."
      },
      {
        prompt: "A factory makes ammonia: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ/mol. (a) Calculate the maximum mass of ammonia that could be made from 7.0 tonnes of nitrogen (N = 14, H = 1). (b) The factory actually produces 8.0 tonnes from this nitrogen. Calculate the percentage yield. (c) Explain how recycling makes the overall yield much higher than the 15% converted in each pass. (d) Write an equation for making ammonium sulfate from ammonia, and explain why a farmer should not spread lime at the same time as this fertiliser.",
        outline: "(a) Ratio by mass N₂ : NH₃ = 28 : 34 (1); 7.0 × 34 ÷ 28 = 8.5 tonnes (1). (b) 8.0 ÷ 8.5 × 100 = 94% (2). (c) Ammonia is liquefied and removed (1); unreacted N₂ and H₂ are sent back through the reactor, so they eventually react (1). (d) 2NH₃ + H₂SO₄ → (NH₄)₂SO₄ (2); lime is alkaline and reacts with ammonium ions to release ammonia gas, so nitrogen is lost (2). Total 10."
      }
    ],
    cards: [
      [
        "Haber process conditions",
        "About 200 atm, 450 °C, iron catalyst."
      ],
      [
        "Contact process catalyst",
        "Vanadium(V) oxide, V₂O₅."
      ],
      [
        "Raising pressure shifts equilibrium to…",
        "The side with fewer gas molecules."
      ],
      [
        "Test for water",
        "Turns white anhydrous copper(II) sulfate blue."
      ],
      [
        "Dynamic equilibrium in three points",
        "Closed system; forward rate = backward rate; concentrations constant"
      ],
      [
        "Raising temperature shifts equilibrium to…",
        "The endothermic direction"
      ],
      [
        "Does a catalyst change the yield?",
        "No; equilibrium is reached faster"
      ],
      [
        "Test for ammonium ions",
        "Warm with NaOH: ammonia turns damp red litmus blue"
      ]
    ]
  },
  {
    id: "organic-intro",
    grade: 11,
    title: "Organic chemistry: alkanes and alkenes",
    summary: "Crude oil and fractions, homologous series, and the reactions of alkanes and alkenes.",
    sections: [
      {
        title: "Crude oil and homologous series",
        body: "**Crude oil** is a mixture of **hydrocarbons** (compounds of hydrogen and carbon only). It is separated by **fractional distillation**: small molecules with low boiling points rise to the top of the column; large ones condense near the bottom.\n\n| Fraction | Use |\n|---|---|\n| Refinery gas | bottled gas for cooking |\n| Gasoline (petrol) | car fuel |\n| Naphtha | making chemicals |\n| Kerosene (paraffin) | jet fuel |\n| Diesel | lorry and bus fuel |\n| Fuel oil | ships, power stations |\n| Bitumen | road surfaces |\n\nA **homologous series** is a family of compounds with:\n- the same **general formula**\n- the same **functional group**, so similar chemical properties\n- each member differing by **CH₂**\n- a **gradual change** in physical properties (boiling point rises with chain length)"
      },
      {
        title: "Alkanes",
        body: "**Alkanes**: general formula **CₙH₂ₙ₊₂**. They are **saturated**: only C–C single bonds.\n\n| n | Name | Formula |\n|---|---|---|\n| 1 | methane | CH₄ |\n| 2 | ethane | C₂H₆ |\n| 3 | propane | C₃H₈ |\n| 4 | butane | C₄H₁₀ |\n\nAlkanes are fairly **unreactive**, but they **burn**:\n- **complete combustion** (plenty of oxygen): CH₄ + 2O₂ → CO₂ + 2H₂O\n- **incomplete combustion** (little oxygen) gives **carbon monoxide**, a toxic gas that stops blood carrying oxygen. Gas water heaters must be in a ventilated space.\n\n**Substitution** with chlorine in **UV light**: a hydrogen is replaced by chlorine.\nCH₄ + Cl₂ → CH₃Cl + HCl\n\n**Isomers** have the same molecular formula but a different structure. Butane, C₄H₁₀, has a straight-chain form and a branched form (methylpropane)."
      },
      {
        title: "Alkenes and cracking",
        body: "**Alkenes**: general formula **CₙH₂ₙ**, functional group **C=C**. They are **unsaturated** and more reactive. Ethene C₂H₄, propene C₃H₆, butene C₄H₈.\n\n**Test for unsaturation:** shake with **bromine water**. An alkene turns it from **orange to colourless**; an alkane leaves it orange.\n\n**Addition reactions** (the C=C opens):\n- bromine: C₂H₄ + Br₂ → C₂H₄Br₂\n- hydrogen (nickel catalyst): C₂H₄ + H₂ → C₂H₆; used to harden vegetable oils into margarine\n- steam (phosphoric acid catalyst, about 300 °C, 60 atm): C₂H₄ + H₂O → C₂H₅OH (ethanol)\n\n**Cracking** breaks long, less useful alkanes into **shorter alkanes and alkenes**, using heat and a catalyst (aluminium oxide or silica).\n\nC₁₀H₂₂ → C₈H₁₈ + C₂H₄\n\nIt meets the high demand for **petrol** and supplies **alkenes** for making plastics. Check: carbon 10 = 8 + 2; hydrogen 22 = 18 + 4."
      },
      {
        title: "Naming and drawing hydrocarbons",
        body: "The **first part** of a name tells you the number of carbon atoms; the **ending** tells you the family.\n\n| Carbons | Prefix | Alkane | Alkene |\n|---|---|---|---|\n| 1 | meth- | methane CH₄ | (none) |\n| 2 | eth- | ethane C₂H₆ | ethene C₂H₄ |\n| 3 | prop- | propane C₃H₈ | propene C₃H₆ |\n| 4 | but- | butane C₄H₁₀ | butene C₄H₈ |\n| 5 | pent- | pentane C₅H₁₂ | pentene C₅H₁₀ |\n\n**Kinds of formula:**\n- **Molecular formula**: the number of each atom, e.g. C₃H₈.\n- **Structural formula**: shows the groups in order, e.g. CH₃CH₂CH₃.\n- **Displayed formula**: shows **every atom and every bond** as a line. Each carbon has **four** bonds; each hydrogen has **one**.\n\n**Isomers** have the same molecular formula but different structures. C₄H₁₀ has two: **butane** (straight chain) and **methylpropane** (a branch on the middle carbon). C₄H₈ has isomers too: but-1-ene and but-2-ene differ in the position of the double bond. The number tells you which carbon the C=C starts on.\n\n**Fossil fuels and pollution:** burning hydrocarbons releases **carbon dioxide** (a greenhouse gas). Incomplete combustion gives **carbon monoxide** and **soot**. Impurities of sulfur form **sulfur dioxide**, which causes acid rain. Crude oil is **non-renewable**: it formed over millions of years from the remains of sea organisms."
      },
      {
        title: "Worked examples",
        body: "**Example 1: balancing a combustion equation.** Complete combustion of butane, C₄H₁₀.\n- Carbon: 4 CO₂. Hydrogen: 10 H → 5 H₂O.\n- Oxygen atoms needed: 4 × 2 + 5 = 13, so 6½ O₂.\n- Double everything: **2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O**.\n\n**Example 2: a cracking equation.** C₁₄H₃₀ is cracked into octane and ethene only.\n- Octane is C₈H₁₈. Carbon left: 14 − 8 = 6, so **three** C₂H₄. Hydrogen check: 18 + 3 × 4 = 30. ✓\n- **C₁₄H₃₀ → C₈H₁₈ + 3C₂H₄**\n\n**Example 3: gas volumes.** What volume of carbon dioxide forms at RTP when 11 g of propane burns completely? C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (C = 12, H = 1)\n- Mr of propane = 3 × 12 + 8 = 44; moles = 11 ÷ 44 = **0.25 mol**\n- CO₂ = 3 × 0.25 = 0.75 mol; volume = 0.75 × 24 = **18 dm³**\n- Oxygen needed = 5 × 0.25 = 1.25 mol = **30 dm³**\n\n**Example 4: identifying a compound.** A hydrocarbon C₅H₁₀ turns bromine water colourless. It fits CₙH₂ₙ and reacts by addition, so it is an **alkene: pentene**."
      },
      {
        title: "Common mistakes",
        body: "- **Calling crude oil a compound.** It is a **mixture** of many compounds.\n- **Saying bromine water turns \"clear\".** Say it goes from **orange to colourless** (clear can still be coloured).\n- **Drawing carbon with three or five bonds.** Count: every carbon must have exactly four.\n- **Writing substitution for alkenes.** Alkenes react by **addition**; alkanes react with chlorine by **substitution** in UV light.\n- **Thinking a branched chain is a new compound family.** Isomers belong to the **same** homologous series.\n- **Unbalanced cracking equations.** Always check that carbon and hydrogen totals match on both sides.\n\n**Exam tips**\n- When asked for a \"displayed formula\", draw **all** the bonds, including each C–H.\n- For \"why is cracking needed\", give **two** reasons: supply of short chains (petrol) does not meet demand, and alkenes are needed for polymers.\n- For questions on boiling points, say that bigger molecules have **stronger intermolecular forces**, so more energy is needed to separate them."
      }
    ],
    facts: [
      {
        name: "Homologous series",
        note: "Same general formula and functional group, similar chemical properties, each member differs by CH₂, physical properties change gradually."
      },
      {
        name: "Alkanes",
        note: "CₙH₂ₙ₊₂, saturated, burn, undergo substitution with chlorine in UV light."
      },
      {
        name: "Alkenes",
        note: "CₙH₂ₙ, contain C=C, unsaturated, undergo addition reactions."
      },
      {
        name: "Bromine water test",
        note: "Alkene decolourises bromine water (orange → colourless); alkane does not."
      },
      {
        name: "Cracking",
        note: "Heat + catalyst break long alkanes into shorter alkanes and alkenes."
      },
      {
        name: "Isomers",
        note: "Same molecular formula, different structural formula."
      },
      {
        name: "Complete combustion of a hydrocarbon",
        note: "Gives carbon dioxide and water only."
      }
    ],
    quiz: [
      {
        q: "What is the formula of the alkane with 5 carbon atoms?",
        options: [
          "C₅H₁₀",
          "C₅H₁₂",
          "C₅H₈",
          "C₅H₁₄"
        ],
        answer: 1,
        why: "CₙH₂ₙ₊₂: 2 × 5 + 2 = 12."
      },
      {
        q: "What is seen when ethene is bubbled through bromine water?",
        options: [
          "Orange to colourless",
          "Colourless to orange",
          "Blue to white",
          "No change"
        ],
        answer: 0,
        why: "Bromine adds across the C=C, removing its colour."
      },
      {
        q: "Which type of reaction does methane undergo with chlorine in UV light?",
        options: [
          "Addition",
          "Polymerisation",
          "Cracking",
          "Substitution"
        ],
        answer: 3,
        why: "A hydrogen atom is replaced (substituted) by chlorine."
      },
      {
        q: "C₁₂H₂₆ is cracked into C₈H₁₈ and one other molecule, an alkene. Which?",
        options: [
          "C₂H₄",
          "C₄H₁₀",
          "C₄H₈",
          "C₃H₆"
        ],
        answer: 2,
        why: "C: 12 − 8 = 4; H: 26 − 18 = 8, so C₄H₈."
      },
      {
        q: "Which compound is an isomer of butane?",
        options: [
          "Butene",
          "Propane",
          "Methylpropane",
          "Pentane"
        ],
        answer: 2,
        why: "Methylpropane is also C₄H₁₀ but with a branched chain."
      },
      {
        q: "Which crude-oil fraction has the highest boiling point?",
        options: [
          "Refinery gas",
          "Gasoline",
          "Kerosene",
          "Bitumen"
        ],
        answer: 3,
        why: "Bitumen has the largest molecules, so it collects at the bottom of the column."
      },
      {
        q: "Which is the balanced equation for the complete combustion of ethane?",
        options: [
          "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O",
          "C₂H₆ + 3O₂ → 2CO₂ + 3H₂O",
          "C₂H₆ + O₂ → 2CO + 3H₂",
          "2C₂H₆ + 5O₂ → 4CO + 6H₂O"
        ],
        answer: 0,
        why: "Atoms balance (C 4, H 12, O 14) and complete combustion gives CO₂."
      },
      {
        q: "Which compound decolourises bromine water?",
        options: [
          "C₃H₈",
          "C₃H₆",
          "CH₄",
          "C₄H₁₀"
        ],
        answer: 1,
        why: "C₃H₆ (propene) fits CₙH₂ₙ, so it has a C=C bond."
      },
      {
        q: "Why does boiling point increase along the alkane series?",
        options: [
          "Molecules contain more double bonds",
          "Molecules become more reactive",
          "Larger molecules have stronger forces between them",
          "Covalent bonds inside the molecules get weaker"
        ],
        answer: 2,
        why: "Bigger molecules have stronger intermolecular forces that need more energy to overcome."
      },
      {
        q: "Which catalyst is used to add hydrogen to an alkene?",
        options: [
          "Iron",
          "Vanadium(V) oxide",
          "Phosphoric acid",
          "Nickel"
        ],
        answer: 3,
        why: "Hydrogenation uses a nickel catalyst, for example in making margarine."
      }
    ],
    written: {
      prompt: "(a) Explain what is meant by cracking and why it is carried out. (b) Write a balanced equation for cracking C₈H₁₈ into butane and one other product. (c) Describe a test to show that one product is unsaturated. (d) Write the equation for the complete combustion of propane.",
      outline: "(a) Breaking long-chain alkanes into shorter alkanes and alkenes using heat and a catalyst; there is more demand for short chains (petrol) than supply, and alkenes are needed to make polymers/chemicals. (b) C₈H₁₈ → C₄H₁₀ + 2C₂H₄ (or C₄H₁₀ + C₄H₈). (c) Shake with bromine water; turns from orange to colourless with the alkene. (d) C₃H₈ + 5O₂ → 3CO₂ + 4H₂O."
    },
    practice: [
      {
        prompt: "(a) Name the alkane with 4 carbon atoms and give its molecular formula. (b) Draw its displayed formula. (c) Calculate its Mr (C = 12, H = 1). (d) Name the type of reaction it has with chlorine in UV light.",
        outline: "(a) Butane (1), C₄H₁₀ (1). (b) Four carbons in a chain, each with four bonds, ten H atoms each with one bond (2). (c) 48 + 10 = 58 (1). (d) Substitution (1). Total 6."
      },
      {
        prompt: "A refinery cracks decane, C₁₀H₂₂. (a) Write an equation for cracking decane into octane and one other product, and name that product. (b) Explain why cracking is economically important. (c) Draw the two isomers of C₄H₁₀ and name them. (d) Calculate the volume of oxygen needed at RTP to burn 11 g of propane completely: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. (e) Explain why burning fuels in a poorly ventilated room is dangerous.",
        outline: "(a) C₁₀H₂₂ → C₈H₁₈ + C₂H₄ (2); ethene (1). (b) Demand for petrol exceeds supply from distillation (1); makes alkenes for polymers and ethanol (1). (c) Butane drawn as straight chain and methylpropane with a CH₃ branch on the middle carbon (2). (d) 11 ÷ 44 = 0.25 mol (1); O₂ = 1.25 mol (1); 1.25 × 24 = 30 dm³ (1). (e) Incomplete combustion produces carbon monoxide (1), which is toxic and stops blood carrying oxygen (1). Total 12."
      }
    ],
    cards: [
      [
        "General formula of alkanes",
        "CₙH₂ₙ₊₂."
      ],
      [
        "General formula of alkenes",
        "CₙH₂ₙ."
      ],
      [
        "Test for an alkene",
        "Decolourises bromine water."
      ],
      [
        "Danger of incomplete combustion",
        "Toxic carbon monoxide."
      ],
      [
        "Prefixes for 1 to 5 carbons",
        "meth-, eth-, prop-, but-, pent-"
      ],
      [
        "Two isomers of C₄H₁₀",
        "Butane and methylpropane"
      ],
      [
        "Alkenes react by…",
        "Addition (the C=C opens)"
      ],
      [
        "Crude oil is separated by…",
        "Fractional distillation"
      ]
    ]
  },
  {
    id: "alcohols-acids",
    grade: 11,
    title: "Alcohols and carboxylic acids",
    summary: "How ethanol is made and used, how it oxidises to ethanoic acid, and how acids and alcohols form esters.",
    sections: [
      {
        title: "Alcohols",
        body: "**Alcohols**: general formula **CₙH₂ₙ₊₁OH**, functional group **–OH**. Methanol CH₃OH, **ethanol C₂H₅OH**, propanol C₃H₇OH.\n\n**Two ways to make ethanol:**\n\n| | Fermentation | Hydration of ethene |\n|---|---|---|\n| Equation | C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ | C₂H₄ + H₂O → C₂H₅OH |\n| Raw material | sugar (**renewable**) | ethene from crude oil (**non-renewable**) |\n| Conditions | yeast, about 30–35 °C, no air | about 300 °C, 60 atm, phosphoric acid catalyst |\n| Speed / purity | slow batch, dilute (needs distilling) | fast, continuous, pure |\n\nIn Mauritius, **molasses** left over from sugar-cane processing is fermented to make ethanol. Too hot and the yeast's enzymes are **denatured**; air must be kept out or the ethanol oxidises to vinegar.\n\n**Uses:** fuel (it burns cleanly: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O), solvent in perfumes and hand sanitiser, and in alcoholic drinks."
      },
      {
        title: "Carboxylic acids and esters",
        body: "**Carboxylic acids**: functional group **–COOH**. Methanoic acid HCOOH, **ethanoic acid CH₃COOH** (in vinegar).\n\nEthanol is **oxidised** to ethanoic acid by:\n- **acidified potassium manganate(VII)** (purple → colourless), or\n- bacteria in air (wine left open turns sour).\n\nEthanoic acid is a **weak acid**: it only partly ionises in water. It reacts like other acids, only more slowly:\n- with metals → salt + hydrogen\n- with carbonates → salt + water + carbon dioxide\n- with bases → salt + water\n\nThe salts are **ethanoates**, e.g. sodium ethanoate.\n\n**Esterification:** acid + alcohol ⇌ **ester** + water, with a few drops of concentrated sulfuric acid as catalyst and gentle warming.\n\nCH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\nethanoic acid + ethanol → **ethyl ethanoate** + water\n\nEsters have **sweet, fruity smells**: used in perfumes and food flavourings. Name them alcohol part first (ethyl), acid part second (ethanoate)."
      },
      {
        title: "Names, formulae and reactions at a glance",
        body: "| Family | Functional group | First members | Key reaction |\n|---|---|---|---|\n| Alcohols | –OH | methanol CH₃OH, ethanol C₂H₅OH, propanol C₃H₇OH | combustion; oxidation to an acid |\n| Carboxylic acids | –COOH | methanoic HCOOH, ethanoic CH₃COOH, propanoic C₂H₅COOH | acid reactions; esterification |\n| Esters | –COO– | methyl ethanoate, ethyl ethanoate | made from acid + alcohol |\n\n**Naming esters:** the **alcohol** gives the first word (methanol → **methyl**, ethanol → **ethyl**, propanol → **propyl**); the **acid** gives the second (methanoic → **methanoate**, ethanoic → **ethanoate**, propanoic → **propanoate**).\n\n**Reactions of ethanoic acid (balanced):**\n- with magnesium: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂\n- with sodium hydroxide: CH₃COOH + NaOH → CH₃COONa + H₂O\n- with sodium carbonate: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂\n\n**Strong and weak acids:** hydrochloric acid is **fully** ionised in water; ethanoic acid only **partly** ionised. At the same concentration, ethanoic acid has fewer H⁺ ions, so its **pH is higher** (about 3 instead of about 1) and it reacts **more slowly**, though it still gives the same products.\n\n**Ethanol as a fuel:** ethanol from sugar cane is a **renewable** biofuel. It can be blended with petrol. Its carbon dioxide was recently taken from the air by the growing cane, but energy is still used for farming, transport and distillation.\n\n**Health note:** ethanol in drinks is a drug that affects the nervous system and the liver (see the biology lesson on drugs). Methanol is very poisonous."
      },
      {
        title: "Worked examples",
        body: "**Example 1: naming esters.**\n- Methanol + propanoic acid → **methyl propanoate** + water\n- Ethanol + methanoic acid → **ethyl methanoate** + water\n- Propanol + ethanoic acid → **propyl ethanoate** + water\n\n**Example 2: combustion volume.** 4.6 g of ethanol burns completely: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.\n- Moles ethanol = 4.6 ÷ 46 = **0.10 mol**\n- CO₂ = 2 × 0.10 = 0.20 mol = 0.20 × 24 = **4.8 dm³**\n\n**Example 3: fermentation on a larger scale.** 1.8 kg of glucose is fermented.\n- Moles glucose = 1 800 ÷ 180 = **10 mol**\n- Ethanol = 2 × 10 = 20 mol = 20 × 46 = **920 g**\n- CO₂ = 20 mol = 20 × 24 = **480 dm³** at RTP\n\n**Example 4: identifying an unknown.** Liquid X fizzes with sodium carbonate and turns blue litmus red. X is a **carboxylic acid**. Warming X with ethanol and a drop of concentrated sulfuric acid gives a fruity smell, which confirms an **ester** has formed."
      },
      {
        title: "Common mistakes",
        body: "- **Calling alcohols alkalis because of \"OH\".** The –OH in an alcohol is **covalently bonded**; alcohols are neutral.\n- **Naming esters the wrong way round.** Ethanol + ethanoic acid → **ethyl** ethanoate (alcohol part first).\n- **Forgetting the catalyst** in esterification: a few drops of **concentrated sulfuric acid**.\n- **Mixing up the two oxidations.** Burning (combustion) gives CO₂ and water; oxidising with acidified manganate(VII) gives **ethanoic acid**.\n- **Saying weak means dilute.** Weak means **partly ionised**; dilute means **little acid in a lot of water**.\n- **Leaving out the 2 in the fermentation equation**: C₆H₁₂O₆ → **2**C₂H₅OH + **2**CO₂."
      },
      {
        title: "Exam tips",
        body: "- When comparing fermentation and hydration, use the headings: **raw material**, **conditions**, **rate**, **purity**, **batch or continuous**.\n- For structures, draw the –COOH group as C double-bonded to O and single-bonded to O–H.\n- In mole questions on fermentation, the ratio glucose : ethanol is **1 : 2**."
      }
    ],
    facts: [
      {
        name: "Alcohols",
        note: "General formula CₙH₂ₙ₊₁OH; functional group –OH."
      },
      {
        name: "Fermentation",
        note: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; yeast, about 30–35 °C, no air; renewable but slow."
      },
      {
        name: "Hydration of ethene",
        note: "C₂H₄ + H₂O → C₂H₅OH; 300 °C, 60 atm, phosphoric acid catalyst; fast but uses crude oil."
      },
      {
        name: "Oxidation of ethanol",
        note: "Ethanol → ethanoic acid with acidified potassium manganate(VII) or by bacteria in air."
      },
      {
        name: "Esterification",
        note: "Carboxylic acid + alcohol ⇌ ester + water, concentrated H₂SO₄ catalyst."
      },
      {
        name: "Naming esters",
        note: "Alcohol part first (methyl, ethyl, propyl), acid part second (methanoate, ethanoate, propanoate)."
      },
      {
        name: "Weak acid",
        note: "Only partly ionised in water, so a higher pH and slower reactions than a strong acid of the same concentration."
      }
    ],
    quiz: [
      {
        q: "Which ester forms from ethanoic acid and methanol?",
        options: [
          "Ethyl methanoate",
          "Methyl ethanoate",
          "Ethyl ethanoate",
          "Methyl methanoate"
        ],
        answer: 1,
        why: "Alcohol part first (methyl), acid part second (ethanoate)."
      },
      {
        q: "Why must air be kept out during fermentation?",
        options: [
          "Oxygen would oxidise the ethanol to ethanoic acid",
          "Oxygen kills sugar",
          "Air makes the mixture too cold",
          "Air contains too much carbon dioxide"
        ],
        answer: 0,
        why: "With air, microbes turn ethanol into ethanoic acid (vinegar)."
      },
      {
        q: "What is the functional group of a carboxylic acid?",
        options: [
          "–OH",
          "C=C",
          "–COO–",
          "–COOH"
        ],
        answer: 3,
        why: "Carboxylic acids contain –COOH."
      },
      {
        q: "Ethanoic acid reacts with sodium carbonate. Which gas is given off?",
        options: [
          "Hydrogen",
          "Oxygen",
          "Carbon dioxide",
          "Chlorine"
        ],
        answer: 2,
        why: "Acid + carbonate → salt + water + carbon dioxide."
      },
      {
        q: "What is the formula of propanol?",
        options: [
          "C₃H₇OH",
          "C₃H₈",
          "C₂H₅OH",
          "C₂H₅COOH"
        ],
        answer: 0,
        why: "Propanol has 3 carbons and the –OH group: C₃H₇OH."
      },
      {
        q: "Name the ester formed from propanoic acid and methanol.",
        options: [
          "propyl methanoate",
          "methyl propanoate",
          "methyl ethanoate",
          "propyl propanoate"
        ],
        answer: 1,
        why: "The alcohol part (methyl) comes first, then the acid part (propanoate)."
      },
      {
        q: "What colour change is seen when ethanol is warmed with acidified potassium manganate(VII)?",
        options: [
          "colourless to purple",
          "orange to green",
          "purple to colourless",
          "blue to white"
        ],
        answer: 2,
        why: "The purple manganate(VII) is reduced as it oxidises ethanol to ethanoic acid."
      },
      {
        q: "Why does ethanoic acid react more slowly with magnesium than hydrochloric acid of the same concentration?",
        options: [
          "It is a stronger acid",
          "It contains no hydrogen",
          "It is an alkali",
          "It is a weak acid, only partly ionised"
        ],
        answer: 3,
        why: "Fewer H⁺ ions are present, so collisions with the metal are less frequent."
      },
      {
        q: "4.6 g of ethanol (Mr = 46) burns completely. What volume of CO₂ forms at RTP?",
        options: [
          "4.8 dm³",
          "2.4 dm³",
          "9.6 dm³",
          "0.2 dm³"
        ],
        answer: 0,
        why: "0.10 mol of ethanol gives 0.20 mol of CO₂, and 0.20 × 24 = 4.8 dm³."
      },
      {
        q: "Which is an advantage of making ethanol by hydrating ethene?",
        options: [
          "It uses a renewable raw material",
          "It is a fast, continuous process giving pure ethanol",
          "It works at room temperature",
          "It needs no catalyst"
        ],
        answer: 1,
        why: "Hydration is fast, continuous and gives pure ethanol, unlike fermentation."
      }
    ],
    written: {
      prompt: "A distillery in Mauritius makes ethanol by fermenting molasses. (a) Write the equation for fermentation of glucose. (b) State the conditions needed and explain why the temperature must not be too high. (c) Give one advantage and one disadvantage of fermentation compared with the hydration of ethene. (d) 90 g of glucose (Mr = 180) is fully fermented. Calculate the mass of ethanol (Mr = 46) formed.",
      outline: "(a) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. (b) Yeast, warm (about 30–35 °C), no air/oxygen, in water; above this the enzymes in yeast are denatured. (c) Advantage: uses a renewable raw material / low temperature and pressure. Disadvantage: slow / batch process / dilute ethanol needing distillation. (d) Moles glucose = 90 ÷ 180 = 0.50 mol; ethanol = 2 × 0.50 = 1.0 mol; mass = 1.0 × 46 = 46 g."
    },
    practice: [
      {
        prompt: "(a) Give the molecular formula of ethanol and name its functional group. (b) Name the product when ethanol is oxidised by acidified potassium manganate(VII), and give the colour change. (c) Write a word equation for this product reacting with sodium carbonate.",
        outline: "(a) C₂H₅OH (1); hydroxyl, –OH (1). (b) Ethanoic acid (1); purple to colourless (1). (c) Ethanoic acid + sodium carbonate → sodium ethanoate + water + carbon dioxide (2). Total 6."
      },
      {
        prompt: "A Mauritian distillery ferments 1.8 kg of glucose from molasses. (a) Calculate the maximum mass of ethanol formed (glucose Mr 180, ethanol Mr 46). (b) Calculate the volume of carbon dioxide released at RTP. (c) Explain why the product must be distilled before use as a fuel. (d) Some ethanol is reacted with ethanoic acid. Name the ester, write the equation and state the conditions. (e) Explain why ethanol made from sugar cane is described as a renewable fuel, and give one reason it is not completely carbon neutral.",
        outline: "(a) 1 800 ÷ 180 = 10 mol (1); 20 mol ethanol (1); 20 × 46 = 920 g (1). (b) 20 mol × 24 = 480 dm³ (2). (c) Fermentation gives a dilute solution (about 15% at most) because the yeast is killed by higher ethanol levels; distillation concentrates it (2). (d) Ethyl ethanoate (1); CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (1); concentrated sulfuric acid catalyst, warm (1). (e) Sugar cane can be regrown each season (1); fuel is used for farming, transport and distillation (1). Total 12."
      }
    ],
    cards: [
      [
        "Fermentation equation",
        "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂."
      ],
      [
        "Ethanol oxidised gives…",
        "Ethanoic acid."
      ],
      [
        "Acid + alcohol gives…",
        "An ester + water."
      ],
      [
        "Smell of esters",
        "Sweet and fruity."
      ],
      [
        "Ethanoic acid + sodium hydroxide gives…",
        "Sodium ethanoate + water"
      ],
      [
        "Name the ester from ethanol and methanoic acid",
        "Ethyl methanoate"
      ],
      [
        "Weak acid means…",
        "Only partly ionised in water"
      ],
      [
        "Catalyst for esterification",
        "A few drops of concentrated sulfuric acid"
      ]
    ]
  },
  {
    id: "polymers",
    grade: 11,
    title: "Polymers",
    summary: "How small molecules join into long chains by addition and condensation polymerisation, and the problem of plastic waste.",
    sections: [
      {
        title: "Addition polymerisation",
        body: "A **polymer** is a very long molecule made by joining many small molecules called **monomers**.\n\nIn **addition polymerisation**, **alkene** monomers join. The C=C double bond opens and the monomers link into a chain. **No other product forms.**\n\n| Monomer | Polymer | Uses |\n|---|---|---|\n| ethene | poly(ethene) | bags, bottles, cling film |\n| propene | poly(propene) | crates, ropes, food tubs |\n| chloroethene | poly(chloroethene), PVC | water pipes, window frames, cable insulation |\n\n**Drawing the repeat unit:** take the monomer, change C=C into C–C, and draw bonds sticking out of each side through brackets, with **n** outside.\n\nn CH₂=CH₂ → –[CH₂–CH₂]ₙ–\n\nTo work **backwards** from a polymer to its monomer: find the two-carbon repeat unit and put back the double bond between the carbons."
      },
      {
        title: "Condensation polymerisation",
        body: "In **condensation polymerisation**, two **different** monomers, each with **two functional groups**, join and a **small molecule** (usually **water**) is lost at every link.\n\n**Polyamides** (e.g. **nylon**): a **dicarboxylic acid** + a **diamine**. They are joined by **amide links**, –CONH–. Nylon is strong and is used for ropes, fishing lines and clothing.\n\n**Polyesters** (e.g. **PET**, sold as Terylene fibre): a **dicarboxylic acid** + a **diol**. They are joined by **ester links**, –COO–. PET is used for drinks bottles and clothing fibres.\n\n**Natural condensation polymers:**\n- **proteins** are made from amino acids, linked by the same amide (peptide) link as nylon\n- **starch** is made from glucose\n\n| | Addition | Condensation |\n|---|---|---|\n| Monomers | alkenes (C=C) | two different monomers with two functional groups each |\n| By-product | none | water (or another small molecule) |\n| Examples | poly(ethene), PVC | nylon, PET, proteins |"
      },
      {
        title: "Plastics and the environment",
        body: "Most plastics are **non-biodegradable**: microbes cannot break them down, so they last for hundreds of years.\n\n**Problems:**\n- **Landfill** space is used up.\n- Litter blocks drains and harms wildlife; turtles and seabirds swallow bags and fragments.\n- Plastic breaks into **microplastics**, which enter the sea and food chains, including lagoon fish.\n- **Burning** plastics releases carbon dioxide, and some (such as PVC) give off toxic gases like hydrogen chloride.\n\n**Solutions:** **reduce** use (refillable bottles, cloth bags), **reuse**, **recycle** (sorting by type), and develop **biodegradable** polymers. Mauritius has introduced rules to restrict plastic bags and some single-use plastic items.\n\n**Exam tip:** when asked for an environmental problem, be specific: \"non-biodegradable, so it stays in landfill for many years\" earns the mark; \"bad for the environment\" does not."
      },
      {
        title: "Natural polymers and hydrolysis",
        body: "Living things make condensation polymers too.\n\n| Natural polymer | Monomers | Link |\n|---|---|---|\n| **Proteins** | amino acids (about 20 kinds) | amide (peptide) link, –CONH– |\n| **Starch** | glucose | glycosidic link (–O–) |\n| **Fats** | fatty acids and glycerol | ester link |\n\n**Hydrolysis** is the reverse of condensation: **water** is used to break the links, giving back the monomers. It can be done with **acid** or with **enzymes**.\n- Proteins → **amino acids** (by proteases in digestion, or boiling with acid)\n- Starch → **glucose** (by amylase, or with acid)\n\nThe amino acids from hydrolysing a protein can be separated and identified by **chromatography**. Amino acids are colourless, so the paper is sprayed with a **locating agent** (such as ninhydrin) after the solvent has run; then each spot's **Rf value** is compared with known amino acids.\n\nRf = distance moved by spot ÷ distance moved by solvent front."
      },
      {
        title: "Worked examples",
        body: "**Example 1: repeat unit from a monomer.** Draw the repeat unit of PVC from chloroethene, CH₂=CHCl.\n- Open the double bond: –CH₂–CHCl–\n- Put it in brackets with bonds through each side and n outside: **–[CH₂–CHCl]ₙ–**\n\n**Example 2: monomer from a polymer.** A polymer has the repeat unit –[CF₂–CF₂]– (PTFE, used for non-stick pans).\n- Take the two carbons of the repeat unit and put back the double bond: **CF₂=CF₂**, tetrafluoroethene.\n\n**Example 3: the Mr of a chain.** A poly(ethene) molecule contains 2 000 ethene units (C₂H₄, Mr = 28).\n- Mr ≈ 2 000 × 28 = **56 000**. (No atoms are lost in addition polymerisation.)\n\n**Example 4: an Rf value.** On a chromatogram the solvent moved 8.0 cm and an amino-acid spot moved 3.2 cm.\n- Rf = 3.2 ÷ 8.0 = **0.40**. Compare it with Rf values of known amino acids run on the same paper and solvent."
      },
      {
        title: "Common mistakes",
        body: "- **Leaving the double bond in a repeat unit.** In the polymer, every C=C has become a **single** bond.\n- **Drawing the side group in the main chain.** For poly(propene), the CH₃ is a **branch**, not part of the backbone.\n- **Saying condensation polymerisation makes no by-product.** That is **addition**; condensation loses water (or another small molecule) at each link.\n- **Confusing amide and ester links.** Nylon and proteins: amide, –CONH–. PET and Terylene: ester, –COO–.\n- **Writing \"plastics are bad\" with no detail.** Name the problem and its effect: non-biodegradable, so it stays in landfill or the sea for hundreds of years.\n\n**Exam tips**\n- Practise drawing repeat units with **all bonds shown** and the **n**.\n- In \"compare\" questions, give a **difference for each**, linked with \"whereas\".\n- For disposal questions, weigh up **landfill**, **burning** (energy recovered but CO₂ and toxic gases) and **recycling** (saves resources but needs sorting)."
      }
    ],
    facts: [
      {
        name: "Polymer",
        note: "A long-chain molecule made from many monomers joined together."
      },
      {
        name: "Addition polymerisation",
        note: "Alkene monomers join by opening the C=C bond; the polymer is the only product."
      },
      {
        name: "Condensation polymerisation",
        note: "Two different monomers with two functional groups each join, losing a small molecule such as water at each link."
      },
      {
        name: "Nylon and PET",
        note: "Nylon is a polyamide (amide links); PET is a polyester (ester links)."
      },
      {
        name: "Plastic waste",
        note: "Most plastics are non-biodegradable; burning can release toxic gases."
      },
      {
        name: "Hydrolysis",
        note: "Breaking a polymer into its monomers using water, with acid or enzymes."
      },
      {
        name: "Rf value",
        note: "Distance moved by spot ÷ distance moved by solvent front."
      }
    ],
    quiz: [
      {
        q: "Which monomer makes PVC?",
        options: [
          "Ethene",
          "Propene",
          "Chloroethene",
          "Styrene"
        ],
        answer: 2,
        why: "PVC is poly(chloroethene)."
      },
      {
        q: "What is lost at each link in condensation polymerisation?",
        options: [
          "Hydrogen",
          "Carbon dioxide",
          "Oxygen",
          "A small molecule such as water"
        ],
        answer: 3,
        why: "Condensation releases a small molecule, usually water."
      },
      {
        q: "Which type of link is found in nylon?",
        options: [
          "Amide link",
          "Ester link",
          "C=C double bond",
          "Ionic bond"
        ],
        answer: 0,
        why: "Nylon is a polyamide, with –CONH– links."
      },
      {
        q: "Why do most plastics cause a waste problem?",
        options: [
          "They dissolve in rain",
          "They are non-biodegradable",
          "They are too heavy to move",
          "They melt in sunlight"
        ],
        answer: 1,
        why: "Microbes cannot break them down, so they persist."
      },
      {
        q: "What is the monomer of PTFE, –[CF₂–CF₂]ₙ–?",
        options: [
          "CF₃–CF₃",
          "CH₂=CH₂",
          "CF₂=CF₂",
          "CF₂=CH₂"
        ],
        answer: 2,
        why: "Put the C=C back between the two carbons of the repeat unit."
      },
      {
        q: "A poly(ethene) molecule contains 2 000 ethene units. What is its Mr? (C 12, H 1)",
        options: [
          "2 028",
          "28 000",
          "14 000",
          "56 000"
        ],
        answer: 3,
        why: "2 000 × 28 = 56 000, since no atoms are lost in addition polymerisation."
      },
      {
        q: "Which pair of monomers forms a polyester?",
        options: [
          "A dicarboxylic acid and a diol",
          "A diamine and a diol",
          "Two alkenes",
          "An amino acid and an alkene"
        ],
        answer: 0,
        why: "The acid and alcohol groups join by ester links, losing water."
      },
      {
        q: "What do proteins give when they are hydrolysed?",
        options: [
          "Glucose",
          "Amino acids",
          "Glycerol only",
          "Ethene"
        ],
        answer: 1,
        why: "Hydrolysis breaks the amide links, giving back amino acids."
      },
      {
        q: "Which feature must a monomer have for addition polymerisation?",
        options: [
          "An –OH group",
          "Two –COOH groups",
          "A C=C double bond",
          "A ring of carbon atoms"
        ],
        answer: 2,
        why: "The C=C opens to link monomers together."
      },
      {
        q: "Why should PVC not be burned in open fires?",
        options: [
          "It produces only water",
          "It cannot burn",
          "It gives off oxygen",
          "It gives off toxic hydrogen chloride"
        ],
        answer: 3,
        why: "The chlorine in PVC forms hydrogen chloride gas when burned."
      }
    ],
    written: {
      prompt: "(a) Draw the structure of propene and the repeat unit of poly(propene). (b) State two differences between addition and condensation polymerisation. (c) Name the type of polymer formed from a dicarboxylic acid and a diol and give one use. (d) Kavi says burning plastic waste is the best solution. Give two reasons why he may be wrong.",
      outline: "(a) Propene CH₂=CH–CH₃; repeat unit –[CH₂–CH(CH₃)]– with bonds through brackets and n. (b) Any two: addition uses alkene monomers with C=C, condensation uses monomers with two functional groups; addition gives only the polymer, condensation also gives a small molecule (water); addition uses one type of monomer, condensation usually two. (c) Polyester (e.g. PET/Terylene); bottles or clothing. (d) Any two: produces CO₂ (greenhouse gas); some plastics give toxic gases (e.g. HCl from PVC); wastes a resource that could be recycled; smoke/air pollution."
    },
    practice: [
      {
        prompt: "(a) Draw the displayed formula of chloroethene. (b) Draw the repeat unit of the polymer it forms and name the polymer. (c) Give two uses of this polymer. (d) Name the type of polymerisation.",
        outline: "(a) C=C with two H on one carbon, one H and one Cl on the other (1). (b) –[CH₂–CHCl]ₙ– with single C–C bond, bonds through brackets and n (2); poly(chloroethene) / PVC (1). (c) Any two: water pipes, window frames, cable insulation (2). (d) Addition (1). Total 7."
      },
      {
        prompt: "(a) Nylon is made from a diamine and a dicarboxylic acid. Draw the amide link and explain why this is called condensation polymerisation. (b) Name one natural polymer that has the same link, and name its monomers. (c) This natural polymer is hydrolysed and the products are separated by chromatography. The solvent front moves 10.0 cm; one spot moves 6.5 cm. Calculate the Rf value and explain why the paper must be sprayed with a locating agent. (d) Compare landfill and recycling as ways of dealing with waste nylon (two points each).",
        outline: "(a) –CO–NH– drawn with C=O and N–H (2); a small molecule, water, is lost at each link (1). (b) Protein (1); amino acids (1). (c) 6.5 ÷ 10.0 = 0.65 (2); amino acids are colourless, so the spots cannot be seen otherwise (1). (d) Landfill: non-biodegradable so lasts for many years; uses up land (2). Recycling: saves raw materials from crude oil and energy; needs collecting and sorting (2). Total 12."
      }
    ],
    cards: [
      [
        "Monomer of poly(ethene)",
        "Ethene, CH₂=CH₂."
      ],
      [
        "Polyamide example",
        "Nylon."
      ],
      [
        "Polyester example",
        "PET (Terylene)."
      ],
      [
        "Natural polyamide",
        "Protein."
      ],
      [
        "Repeat unit of PVC",
        "–[CH₂–CHCl]ₙ–"
      ],
      [
        "Hydrolysis of starch gives…",
        "Glucose"
      ],
      [
        "Link in nylon and proteins",
        "Amide link, –CONH–"
      ],
      [
        "Rf formula",
        "Distance moved by spot ÷ distance moved by solvent"
      ]
    ]
  },
  {
    id: "titration-calcs",
    grade: 11,
    title: "Titration calculations",
    summary: "Concentration in mol/dm³, how to carry out a titration accurately, and how to calculate an unknown concentration.",
    sections: [
      {
        title: "Concentration",
        body: "**Concentration** tells you how much solute is dissolved in a volume of solution.\n\n**concentration (mol/dm³) = moles ÷ volume (dm³)**\n\nso **moles = concentration × volume (dm³)**\n\nRemember **1 dm³ = 1 000 cm³**, so divide cm³ by 1 000 to get dm³.\n\nConcentration can also be in **g/dm³**:\ng/dm³ = mol/dm³ × Mr\n\n**Worked example 1:** 4.0 g of sodium hydroxide (Mr = 40) is dissolved to make 250 cm³ of solution.\n- moles = 4.0 ÷ 40 = 0.10 mol\n- volume = 250 ÷ 1000 = 0.250 dm³\n- concentration = 0.10 ÷ 0.250 = **0.40 mol/dm³** (= 0.40 × 40 = 16 g/dm³)\n\n**Worked example 2:** how many moles are in 20.0 cm³ of 0.500 mol/dm³ HCl?\nmoles = 0.500 × 20.0 ÷ 1000 = **0.0100 mol**"
      },
      {
        title: "Doing a titration",
        body: "A **titration** finds exactly how much acid neutralises a measured amount of alkali.\n\n1. Rinse a **pipette** with the alkali, then use it to put exactly **25.0 cm³** into a conical flask.\n2. Add a few drops of **indicator** (e.g. methyl orange: yellow in alkali, red in acid, orange at the end-point; or phenolphthalein: pink in alkali, colourless in acid).\n3. Rinse a **burette** with the acid, fill it, and read the starting volume at eye level (bottom of the meniscus).\n4. Add acid while **swirling** the flask; add it **drop by drop** near the end-point until the colour just changes.\n5. Read the final volume. **Titre** = final − initial.\n6. Do a rough run, then repeat until you have **concordant** titres (within **0.10 cm³** of each other), and average those.\n\n| | Rough | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Final / cm³ | 21.0 | 40.40 | 20.25 | 40.45 |\n| Initial / cm³ | 0.0 | 20.20 | 0.10 | 20.25 |\n| Titre / cm³ | 21.0 | 20.20 | 20.15 | 20.20 |\n\nMean of concordant titres = (20.20 + 20.15 + 20.20) ÷ 3 = **20.18 cm³**."
      },
      {
        title: "Calculating the unknown",
        body: "Use four steps:\n1. **Moles** of the solution you know fully (c × V).\n2. Use the **balanced equation** ratio to find moles of the other.\n3. **Concentration** = moles ÷ volume in dm³.\n4. Convert to g/dm³ if asked.\n\n**Worked example:** 25.0 cm³ of sodium hydroxide is neutralised by 20.0 cm³ of 0.100 mol/dm³ hydrochloric acid.\n\nNaOH + HCl → NaCl + H₂O (ratio **1 : 1**)\n\n1. moles HCl = 0.100 × 20.0 ÷ 1000 = 0.00200 mol\n2. moles NaOH = **0.00200 mol**\n3. concentration NaOH = 0.00200 ÷ 0.0250 = **0.0800 mol/dm³**\n\n**Watch the ratio!** With sulfuric acid: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Here **1 mol of acid** reacts with **2 mol of alkali**. If 0.00400 mol NaOH is used, only 0.00200 mol H₂SO₄ is needed.\n\nGive answers to **3 significant figures**, matching the data."
      },
      {
        title: "Dilutions, standard solutions and salts",
        body: "**Making a standard solution** (a solution of exactly known concentration):\n1. Weigh the solid accurately on a balance.\n2. Dissolve it in a little distilled water in a beaker.\n3. Pour into a **volumetric flask**, rinsing the beaker and adding the rinsings.\n4. Add water up to the **mark** (bottom of the meniscus on the line), stopper and invert to mix.\n\n**Dilution:** the moles of solute stay the same; only the volume changes.\nnew concentration = old concentration × old volume ÷ new volume.\nExample: 25.0 cm³ of 2.00 mol/dm³ acid made up to 250 cm³ gives 2.00 × 25.0 ÷ 250 = **0.200 mol/dm³** (ten times more dilute).\n\n**Making a soluble salt by titration** (for salts of sodium, potassium or ammonium, where the base is a soluble alkali):\n1. Carry out the titration with an indicator to find the exact volume of acid needed.\n2. **Repeat with the same volumes but no indicator**, so the salt is not contaminated.\n3. Evaporate some water and leave to crystallise.\n\n**Back to purity:** titration can show how pure a substance is. Find the moles of pure substance from the titration, convert to mass, then divide by the mass of the sample.\n\n**Accuracy tips:** read the burette to **0.05 cm³**; remove the funnel before titrating; make sure there is no air bubble below the tap; stand the flask on a white tile so the colour change is easy to see."
      },
      {
        title: "Worked examples",
        body: "**Example 1: concentration of an acid.** 25.0 cm³ of 0.100 mol/dm³ sodium carbonate needs 20.0 cm³ of hydrochloric acid. Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂.\n- Moles Na₂CO₃ = 0.100 × 25.0 ÷ 1 000 = **0.00250 mol**\n- Ratio 1 : 2, so moles HCl = **0.00500 mol**\n- Concentration HCl = 0.00500 ÷ 0.0200 = **0.250 mol/dm³**\n\n**Example 2: volume needed.** What volume of 0.150 mol/dm³ sulfuric acid neutralises 30.0 cm³ of 0.200 mol/dm³ potassium hydroxide? H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O.\n- Moles KOH = 0.200 × 0.0300 = 0.00600 mol\n- Moles H₂SO₄ = 0.00600 ÷ 2 = 0.00300 mol\n- Volume = 0.00300 ÷ 0.150 = 0.0200 dm³ = **20.0 cm³**\n\n**Example 3: percentage purity.** 2.00 g of impure sodium hydroxide is dissolved and made up to 250 cm³. 25.0 cm³ of this needs 22.5 cm³ of 0.200 mol/dm³ HCl.\n- Moles HCl = 0.200 × 22.5 ÷ 1 000 = 0.00450 mol = moles NaOH in 25.0 cm³\n- In 250 cm³: 0.00450 × 10 = 0.0450 mol\n- Mass NaOH = 0.0450 × 40 = 1.80 g\n- Purity = 1.80 ÷ 2.00 × 100 = **90.0%**\n\n**Example 4: making a standard solution.** What mass of sodium carbonate (Mr = 106) makes 250 cm³ of 0.100 mol/dm³ solution?\n- Moles = 0.100 × 0.250 = 0.0250 mol; mass = 0.0250 × 106 = **2.65 g**"
      },
      {
        title: "Common mistakes",
        body: "- **Not converting cm³ to dm³.** Divide by 1 000 before using c = n ÷ V.\n- **Ignoring the ratio** in the equation, especially with sulfuric acid or sodium carbonate.\n- **Including the rough titre** in the mean. Average only the **concordant** results.\n- **Reading the top of the meniscus.** Read the **bottom**, at eye level.\n- **Rinsing the burette with water only.** Rinse with water then with a little of the **solution it will hold**; otherwise the solution is diluted.\n- **Rinsing the conical flask with the alkali.** Rinse it with **distilled water** only; extra alkali would change the titre.\n\n**Exam tips**\n- Record burette readings to **two decimal places** (ending in 0 or 5), even 0.00.\n- Lay out each step with a label: moles of known, ratio, moles of unknown, concentration.\n- If a question gives a solution \"made up to 250 cm³\" and you titrate 25.0 cm³, remember to **multiply by 10** at the end."
      }
    ],
    facts: [
      {
        name: "Concentration",
        note: "concentration (mol/dm³) = moles ÷ volume (dm³); 1 dm³ = 1000 cm³."
      },
      {
        name: "Moles in solution",
        note: "moles = concentration × volume (dm³) = c × V(cm³) ÷ 1000."
      },
      {
        name: "Mass concentration",
        note: "g/dm³ = mol/dm³ × Mr."
      },
      {
        name: "Concordant titres",
        note: "Titres within 0.10 cm³ of each other; average only these."
      },
      {
        name: "Use the equation ratio",
        note: "e.g. H₂SO₄ + 2NaOH: moles of acid = moles of NaOH ÷ 2."
      },
      {
        name: "Dilution",
        note: "Moles stay the same: new concentration = old concentration × old volume ÷ new volume."
      },
      {
        name: "Making a pure soluble salt by titration",
        note: "Find the end-point with indicator, then repeat with the same volumes and no indicator, and crystallise."
      }
    ],
    quiz: [
      {
        q: "How many moles are in 50.0 cm³ of 0.200 mol/dm³ NaOH?",
        options: [
          "10.0 mol",
          "0.0100 mol",
          "0.100 mol",
          "0.00400 mol"
        ],
        answer: 1,
        why: "0.200 × 50.0 ÷ 1000 = 0.0100 mol."
      },
      {
        q: "0.050 mol of solute is dissolved in 500 cm³. Concentration?",
        options: [
          "0.10 mol/dm³",
          "0.025 mol/dm³",
          "10 mol/dm³",
          "25 mol/dm³"
        ],
        answer: 0,
        why: "0.050 ÷ 0.500 = 0.10 mol/dm³."
      },
      {
        q: "Titres: 22.30, 22.70, 22.35, 22.40 cm³. Which are concordant?",
        options: [
          "All four",
          "22.30 and 22.70 only",
          "22.70, 22.35 and 22.40",
          "22.30, 22.35 and 22.40"
        ],
        answer: 3,
        why: "These three are within 0.10 cm³ of each other; 22.70 is not."
      },
      {
        q: "0.0060 mol of NaOH reacts with H₂SO₄ (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O). Moles of acid?",
        options: [
          "0.0120 mol",
          "0.0060 mol",
          "0.0030 mol",
          "0.0020 mol"
        ],
        answer: 2,
        why: "Ratio 1 : 2, so 0.0060 ÷ 2 = 0.0030 mol."
      },
      {
        q: "25.0 cm³ of 2.00 mol/dm³ acid is diluted to 250 cm³. What is the new concentration?",
        options: [
          "0.200 mol/dm³",
          "20.0 mol/dm³",
          "0.500 mol/dm³",
          "2.00 mol/dm³"
        ],
        answer: 0,
        why: "The volume is 10 times larger, so the concentration is 10 times smaller."
      },
      {
        q: "What is 0.150 mol/dm³ sulfuric acid in g/dm³? (Mr = 98)",
        options: [
          "98.0 g/dm³",
          "14.7 g/dm³",
          "0.150 g/dm³",
          "653 g/dm³"
        ],
        answer: 1,
        why: "0.150 × 98 = 14.7 g/dm³."
      },
      {
        q: "Why is the pipette rinsed with the alkali before use?",
        options: [
          "To warm it up",
          "To remove any indicator",
          "So water left inside does not dilute the alkali",
          "To clean off grease marks"
        ],
        answer: 2,
        why: "Rinsing with the solution means any drops left are the same solution, not water."
      },
      {
        q: "What volume of 0.150 mol/dm³ H₂SO₄ neutralises 30.0 cm³ of 0.200 mol/dm³ KOH?",
        options: [
          "40.0 cm³",
          "10.0 cm³",
          "30.0 cm³",
          "20.0 cm³"
        ],
        answer: 3,
        why: "0.00600 mol KOH needs 0.00300 mol acid, and 0.00300 ÷ 0.150 = 0.0200 dm³."
      },
      {
        q: "When making a pure salt by titration, why is the titration repeated without indicator?",
        options: [
          "So the salt is not contaminated by indicator",
          "To make the reaction faster",
          "Because indicator stops crystals forming",
          "To change the colour of the crystals"
        ],
        answer: 0,
        why: "The same volumes are mixed without indicator so the crystals are pure."
      },
      {
        q: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂. If 0.00250 mol of Na₂CO₃ reacts, how many moles of HCl react?",
        options: [
          "0.00125 mol",
          "0.00500 mol",
          "0.00250 mol",
          "0.0100 mol"
        ],
        answer: 1,
        why: "The ratio is 1 : 2, so 2 × 0.00250 = 0.00500 mol."
      }
    ],
    written: {
      prompt: "25.0 cm³ of 0.200 mol/dm³ sodium hydroxide is titrated with dilute sulfuric acid. The mean titre is 20.0 cm³. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. (a) Calculate the moles of sodium hydroxide used. (b) Calculate the moles of sulfuric acid. (c) Calculate the concentration of the acid in mol/dm³. (d) Convert it to g/dm³ (Mr of H₂SO₄ = 98). (e) Name a suitable indicator and its colour change.",
      outline: "(a) 0.200 × 25.0 ÷ 1000 = 0.00500 mol. (b) 0.00500 ÷ 2 = 0.00250 mol. (c) 0.00250 ÷ 0.0200 = 0.125 mol/dm³. (d) 0.125 × 98 = 12.25 g/dm³ (12.3 g/dm³). (e) Methyl orange: yellow → orange/red (acid added to alkali); or phenolphthalein: pink → colourless."
    },
    practice: [
      {
        prompt: "Asha needs 250 cm³ of 0.100 mol/dm³ sodium carbonate solution (Na₂CO₃, Mr = 106). (a) Calculate the moles of sodium carbonate needed. (b) Calculate the mass she must weigh out. (c) Describe how she should make up the solution.",
        outline: "(a) 0.100 × 0.250 = 0.0250 mol (1). (b) 0.0250 × 106 = 2.65 g (1). (c) Dissolve in a little distilled water in a beaker (1); transfer to a 250 cm³ volumetric flask with rinsings (1); make up to the mark with distilled water (1); stopper and invert to mix (1). Total 6."
      },
      {
        prompt: "2.00 g of impure sodium hydroxide is dissolved in water and made up to 250 cm³. 25.0 cm³ portions are titrated with 0.200 mol/dm³ hydrochloric acid. Titres: rough 23.0, then 22.45, 22.55, 22.50 cm³. (a) Calculate the mean titre. (b) Calculate the moles of HCl used. (c) Calculate the moles of NaOH in 250 cm³. (d) Calculate the percentage purity of the sodium hydroxide. (e) Give two pieces of apparatus she must rinse with the solution they will hold, and one she must rinse only with water.",
        outline: "(a) (22.45 + 22.55 + 22.50) ÷ 3 = 22.50 cm³, rough excluded (2). (b) 0.200 × 22.50 ÷ 1 000 = 0.00450 mol (1). (c) 1 : 1 so 0.00450 mol in 25.0 cm³ (1); × 10 = 0.0450 mol (1). (d) 0.0450 × 40 = 1.80 g (1); 1.80 ÷ 2.00 × 100 = 90.0% (1). (e) Pipette and burette (2); conical flask (1). Total 10."
      }
    ],
    cards: [
      [
        "Concentration formula",
        "moles ÷ volume in dm³."
      ],
      [
        "cm³ to dm³",
        "Divide by 1000."
      ],
      [
        "What are concordant titres?",
        "Results within 0.10 cm³ of each other."
      ],
      [
        "Methyl orange in alkali / acid",
        "Yellow / red."
      ],
      [
        "Dilution rule",
        "Moles stay the same; c₁V₁ = c₂V₂"
      ],
      [
        "Burette readings are recorded to…",
        "0.05 cm³ (two decimal places)"
      ],
      [
        "Why stand the flask on a white tile?",
        "To see the colour change clearly"
      ],
      [
        "Apparatus for a standard solution",
        "Volumetric flask"
      ]
    ]
  },
  {
    id: "environment-chem",
    grade: 11,
    title: "Chemistry and the environment",
    summary: "Air pollutants and how to reduce them, the greenhouse effect, clean water and the use and misuse of fertilisers.",
    sections: [
      {
        title: "Air and air pollution",
        body: "Clean, dry air is about **78% nitrogen**, **21% oxygen**, about **1% argon**, and about **0.04% carbon dioxide**.\n\n| Pollutant | Source | Harm |\n|---|---|---|\n| **Carbon monoxide** CO | incomplete combustion of fuels | toxic: binds to haemoglobin so blood carries less oxygen |\n| **Sulfur dioxide** SO₂ | burning fuels containing sulfur | **acid rain**; breathing problems |\n| **Oxides of nitrogen** NOₓ | high temperatures in car engines (N₂ + O₂ react) | **acid rain**; breathing problems |\n| **Particulates** (soot) | diesel engines, burning | lung disease |\n\n**Acid rain** damages trees and stone buildings, and makes lakes too acidic for fish.\n\n**Reducing pollution:**\n- **Catalytic converters** in car exhausts change CO and NOₓ into CO₂ and N₂: 2CO + 2NO → 2CO₂ + N₂\n- **Flue gas desulfurisation**: power stations pass waste gases through calcium carbonate or calcium oxide to remove SO₂.\n- Use low-sulfur fuels, public transport and renewable energy."
      },
      {
        title: "The greenhouse effect and climate change",
        body: "**Carbon dioxide** and **methane** are **greenhouse gases**. They let in short-wavelength radiation from the Sun but **absorb** some of the longer-wavelength **infrared** given off by the warm Earth, keeping the planet warm.\n\nSince industry began, burning **fossil fuels** and **deforestation** have raised the level of CO₂, and farming (cattle, rice fields) and landfill have added methane. This **enhanced greenhouse effect** is causing **global warming** and climate change.\n\n**Effects that matter for Mauritius:**\n- rising **sea level**, threatening coasts and beaches\n- warmer seas causing **coral bleaching** in lagoons\n- changes in rainfall and stronger extreme weather\n\n**Reducing CO₂:** use less energy, switch to renewables (solar, wind, hydro, burning sugar-cane **bagasse** for electricity), plant trees, and use public transport."
      },
      {
        title: "Water and fertilisers",
        body: "**Treating drinking water:**\n1. **Filtration** through sand and gravel removes insoluble solids.\n2. **Chlorination** kills bacteria.\n\n**Tests for water:** turns anhydrous copper(II) sulfate from **white to blue** (or cobalt chloride paper from blue to pink). **Pure** water boils at exactly **100 °C** and freezes at **0 °C**.\n\n**Fertilisers** supply **NPK**: **nitrogen** (N), **phosphorus** (P) and **potassium** (K), which plants need for growth. Examples: ammonium nitrate NH₄NO₃, ammonium sulfate, potassium chloride.\n\n**Worked example:** percentage of nitrogen in ammonium nitrate, NH₄NO₃ (Mr = 80): 2 N atoms = 28, so 28 ÷ 80 × 100 = **35%**.\n\n**Eutrophication:** excess fertiliser washed off fields into rivers and lagoons → algae grow fast → algae die → bacteria decompose them and use up the **dissolved oxygen** → fish and other animals die. Careful timing and amounts of fertiliser help protect lagoons and reefs."
      },
      {
        title: "The chemistry of pollution",
        body: "**How the pollutants form:**\n- Carbon monoxide: incomplete combustion, e.g. 2C₈H₁₈ + 17O₂ → 16CO + 18H₂O\n- Sulfur dioxide: S + O₂ → SO₂ (sulfur impurities in coal and heavy fuel oil)\n- Nitrogen monoxide: N₂ + O₂ → 2NO (only at the very high temperature inside an engine); it then reacts with more oxygen to form NO₂\n\n**Acid rain:** sulfur dioxide and nitrogen dioxide dissolve in rain and react with oxygen and water to form **sulfuric acid** and **nitric acid**. Acid rain:\n- reacts with **limestone and marble** buildings: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂\n- corrodes metal structures\n- leaches nutrients from soil and harms trees\n- lowers the pH of lakes; **powdered limestone** can be added to neutralise them.\n\n**Flue gas desulfurisation:** CaCO₃ + SO₂ → CaSO₃ + CO₂ (the calcium sulfite can be oxidised to calcium sulfate, used to make plaster).\n\n**Water pollutants and their effects:**\n\n| Pollutant | Source | Effect |\n|---|---|---|\n| Nitrates and phosphates | fertilisers, detergents, sewage | eutrophication, low oxygen |\n| Untreated sewage | drains, overflowing pits | harmful bacteria, disease |\n| Metal compounds | industry, old batteries | toxic to living things |\n| Plastics | litter | harm wildlife; microplastics |\n\n**The carbon cycle in brief:** CO₂ is **removed** by **photosynthesis** (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂) and dissolving in the sea; it is **added** by **respiration**, **combustion** and decay. Problems arise when we add CO₂ faster than it is removed."
      },
      {
        title: "Worked examples",
        body: "**Example 1: comparing fertilisers.** Which supplies more nitrogen per kilogram, ammonium nitrate (NH₄NO₃, Mr 80) or ammonium sulfate ((NH₄)₂SO₄, Mr 132)?\n- NH₄NO₃: 28 ÷ 80 × 100 = **35.0%** N\n- (NH₄)₂SO₄: 28 ÷ 132 × 100 = **21.2%** N\n- Ammonium nitrate supplies more nitrogen per kilogram.\n\n**Example 2: sulfur dioxide from coal.** 1 000 kg of coal contains 2.0% sulfur. What mass of SO₂ forms? (S = 32, O = 16)\n- Mass of sulfur = 0.020 × 1 000 = 20 kg\n- S + O₂ → SO₂: 32 kg of S gives 64 kg of SO₂, so the mass doubles\n- SO₂ = **40 kg**\n\n**Example 3: removing it.** What mass of calcium carbonate is needed to remove that 40 kg of SO₂? CaCO₃ + SO₂ → CaSO₃ + CO₂\n- Ratio 1 : 1 by moles; Mr CaCO₃ = 100, Mr SO₂ = 64\n- 40 kg SO₂ = 40 ÷ 64 = 0.625 kmol, so CaCO₃ = 0.625 × 100 = **62.5 kg**\n\n**Example 4: potassium in a fertiliser.** Percentage of potassium in KCl (K = 39, Cl = 35.5; Mr = 74.5): 39 ÷ 74.5 × 100 = **52.3%**."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up the greenhouse effect and the ozone layer.** They are different problems; global warming is caused by greenhouse gases absorbing **infrared**.\n- **Saying carbon monoxide causes acid rain.** CO is **toxic**; acid rain comes from **SO₂ and NOₓ**.\n- **Saying nitrogen oxides come from the fuel.** They form when **nitrogen and oxygen from the air** react at high temperature.\n- **Writing that chlorine \"cleans\" water.** Say it **kills bacteria** (microorganisms).\n- **Leaving steps out of eutrophication.** The full chain: nutrients → algae grow → algae die → **bacteria decompose them, using oxygen** → fish die.\n- **Saying catalytic converters remove CO₂.** They turn CO into CO₂; they do not reduce CO₂.\n\n**Exam tips**\n- For each pollutant learn three things: **source**, **effect**, **solution**.\n- Use precise words: \"**infrared** radiation is absorbed\", \"**dissolved oxygen** is used up\".\n- Link to Mauritius where it fits: lagoons, coral reefs, sugar-cane fields, bagasse power."
      }
    ],
    facts: [
      {
        name: "Composition of air",
        note: "About 78% nitrogen, 21% oxygen, 1% argon, 0.04% carbon dioxide."
      },
      {
        name: "Main pollutants",
        note: "CO (toxic), SO₂ and NOₓ (acid rain), particulates (lung disease)."
      },
      {
        name: "Catalytic converter",
        note: "Converts CO and NOₓ into CO₂ and N₂: 2CO + 2NO → 2CO₂ + N₂."
      },
      {
        name: "Greenhouse gases",
        note: "Carbon dioxide and methane absorb infrared radiation from the Earth, causing warming."
      },
      {
        name: "Eutrophication",
        note: "Fertiliser run-off → algal growth → decay uses up oxygen → aquatic animals die."
      },
      {
        name: "Acid rain",
        note: "SO₂ and NOₓ dissolve in rain to form sulfuric and nitric acids."
      },
      {
        name: "Flue gas desulfurisation",
        note: "CaCO₃ + SO₂ → CaSO₃ + CO₂ removes SO₂ from power-station gases."
      }
    ],
    quiz: [
      {
        q: "Which pollutant is mainly responsible for acid rain from burning coal?",
        options: [
          "Carbon monoxide",
          "Methane",
          "Sulfur dioxide",
          "Argon"
        ],
        answer: 2,
        why: "Sulfur in coal burns to SO₂, which forms acid rain."
      },
      {
        q: "What is the percentage by mass of nitrogen in ammonium sulfate, (NH₄)₂SO₄ (Mr = 132)?",
        options: [
          "10.6%",
          "21.2%",
          "28.0%",
          "14.0%"
        ],
        answer: 1,
        why: "2 × 14 = 28; 28 ÷ 132 × 100 = 21.2%."
      },
      {
        q: "Why is chlorine added to drinking water?",
        options: [
          "To kill bacteria",
          "To remove solids",
          "To soften it",
          "To add minerals"
        ],
        answer: 0,
        why: "Chlorination kills harmful microorganisms."
      },
      {
        q: "Which gas is a greenhouse gas?",
        options: [
          "Nitrogen",
          "Oxygen",
          "Argon",
          "Methane"
        ],
        answer: 3,
        why: "Methane absorbs infrared radiation."
      },
      {
        q: "Coal contains 2% sulfur by mass. What mass of SO₂ forms when 1 000 kg is burned? (S = 32, O = 16)",
        options: [
          "20 kg",
          "32 kg",
          "40 kg",
          "64 kg"
        ],
        answer: 2,
        why: "20 kg of sulfur gives twice its mass of SO₂, since 32 g of S gives 64 g of SO₂."
      },
      {
        q: "Which gas makes up about 21% of clean, dry air?",
        options: [
          "Nitrogen",
          "Argon",
          "Carbon dioxide",
          "Oxygen"
        ],
        answer: 3,
        why: "Air is about 78% nitrogen and 21% oxygen."
      },
      {
        q: "Why do car engines produce oxides of nitrogen?",
        options: [
          "Nitrogen and oxygen from the air react at the high temperature",
          "Petrol contains a lot of nitrogen",
          "Catalytic converters make them",
          "Nitrogen comes from the tyres"
        ],
        answer: 0,
        why: "The very high temperature in the engine makes N₂ and O₂ combine."
      },
      {
        q: "Which process removes carbon dioxide from the atmosphere?",
        options: [
          "Combustion",
          "Photosynthesis",
          "Respiration",
          "Heating limestone"
        ],
        answer: 1,
        why: "Plants take in CO₂ to make glucose in photosynthesis."
      },
      {
        q: "What is the percentage by mass of potassium in KCl? (K = 39, Cl = 35.5)",
        options: [
          "39.0%",
          "47.7%",
          "52.3%",
          "74.5%"
        ],
        answer: 2,
        why: "39 ÷ 74.5 × 100 = 52.3%."
      },
      {
        q: "How is sulfur dioxide removed from power-station waste gases?",
        options: [
          "Filtering through sand",
          "Chlorination",
          "Catalytic converters",
          "Reacting it with calcium carbonate or calcium oxide"
        ],
        answer: 3,
        why: "Flue gas desulfurisation uses a base to react with the acidic SO₂."
      }
    ],
    written: {
      prompt: "Fertiliser is spread on sugar-cane fields near a river that flows into a lagoon. (a) Name the three main elements supplied by NPK fertilisers. (b) Explain, step by step, how fertiliser run-off can cause fish in the lagoon to die. (c) Calculate the percentage by mass of nitrogen in urea, CO(NH₂)₂ (Mr = 60). (d) Suggest two ways farmers could reduce the problem.",
      outline: "(a) Nitrogen, phosphorus, potassium. (b) Fertiliser washes into the water; algae/plants grow rapidly (algal bloom); light is blocked and plants/algae die; bacteria decompose them, using up dissolved oxygen; fish suffocate (eutrophication). (c) 2 N = 28; 28 ÷ 60 × 100 = 46.7%. (d) Any two: use the correct (smaller) amount; do not spread before heavy rain; leave a strip of vegetation along rivers; use slow-release or organic fertilisers; test soil first."
    },
    practice: [
      {
        prompt: "(a) Give the approximate percentages of nitrogen and oxygen in clean, dry air. (b) Explain why carbon monoxide is dangerous. (c) Complete the equation for a reaction in a catalytic converter: 2CO + 2NO → ___ + ___ .",
        outline: "(a) Nitrogen 78% (1), oxygen 21% (1). (b) It is toxic (1): it combines with haemoglobin so the blood carries less oxygen (1); it is colourless and odourless so it cannot be noticed (1). (c) 2CO₂ + N₂ (2). Total 7."
      },
      {
        prompt: "A power station burns 1 000 kg of coal containing 2.0% sulfur. (a) Calculate the mass of sulfur dioxide formed (S = 32, O = 16). (b) Explain how this sulfur dioxide can lead to damage of a marble statue, including an equation. (c) The station removes SO₂ with calcium carbonate: CaCO₃ + SO₂ → CaSO₃ + CO₂. Calculate the mass of calcium carbonate needed to remove all of it. (d) This method releases carbon dioxide. Explain why this is a concern and give two ways a country like Mauritius can reduce its CO₂ emissions.",
        outline: "(a) 20 kg sulfur (1); 32 → 64 so 40 kg SO₂ (2). (b) SO₂ dissolves in rain and is oxidised to sulfuric acid (1); CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂ (2). (c) 40 ÷ 64 = 0.625 kmol (1); 0.625 × 100 = 62.5 kg (1). (d) CO₂ is a greenhouse gas that absorbs infrared and adds to global warming (1); any two: more solar/wind, burning bagasse, energy saving, public transport, planting trees (2). Total 11."
      }
    ],
    cards: [
      [
        "What does a catalytic converter remove?",
        "CO and NOₓ (changed to CO₂ and N₂)."
      ],
      [
        "Two greenhouse gases",
        "Carbon dioxide and methane."
      ],
      [
        "Two steps of water treatment",
        "Filtration, then chlorination."
      ],
      [
        "What does NPK stand for?",
        "Nitrogen, phosphorus, potassium."
      ],
      [
        "How do NOₓ form in engines?",
        "N₂ and O₂ from air react at high temperature"
      ],
      [
        "Acid rain damages limestone because…",
        "CaCO₃ reacts with the acid"
      ],
      [
        "Composition of dry air",
        "78% N₂, 21% O₂, about 1% Ar, about 0.04% CO₂"
      ],
      [
        "Neutralising an acidic lake",
        "Add powdered limestone (calcium carbonate)"
      ]
    ]
  },
  {
    id: "exam-technique-chemistry",
    grade: 11,
    title: "Exam technique and practical questions",
    summary: "The tests for gases and ions, choosing apparatus, and how to answer practical and calculation questions well.",
    sections: [
      {
        title: "Tests for gases and ions",
        body: "| Gas | Test | Result |\n|---|---|---|\n| Hydrogen | lighted splint | **squeaky pop** |\n| Oxygen | glowing splint | **relights** |\n| Carbon dioxide | bubble through limewater | **turns milky** |\n| Chlorine | damp litmus paper | **bleached** (turns white) |\n| Ammonia | damp red litmus | **turns blue** |\n\n**Cations** (add aqueous sodium hydroxide):\n\n| Ion | Precipitate |\n|---|---|\n| Cu²⁺ | **light blue** |\n| Fe²⁺ | **green** |\n| Fe³⁺ | **red-brown** |\n| NH₄⁺ | no precipitate; warm it: ammonia given off |\n\n**Anions:**\n- **Carbonate**: add dilute acid → fizzes, gas turns limewater milky.\n- **Chloride / bromide / iodide**: add dilute nitric acid then **silver nitrate** → **white / cream / yellow** precipitate.\n- **Sulfate**: add dilute nitric acid then **barium nitrate** → **white** precipitate.\n\nIn an answer, always give **both** the reagent **and** the result, including the colour.\n\n**More tests: excess reagents and flame tests.**\n\nTo tell apart the **white** precipitates and to confirm copper, add the reagent **drop by drop**, then **in excess**, and repeat with **aqueous ammonia**.\n\n| Ion | NaOH(aq) | NaOH in excess | NH₃(aq) | NH₃ in excess |\n|---|---|---|---|---|\n| Al³⁺ | white ppt | **dissolves** (colourless) | white ppt | does not dissolve |\n| Zn²⁺ | white ppt | **dissolves** | white ppt | **dissolves** |\n| Ca²⁺ | white ppt | does not dissolve | no ppt (or very slight) | — |\n| Cu²⁺ | light blue ppt | does not dissolve | light blue ppt | dissolves to a **dark blue solution** |\n| Fe²⁺ | green ppt | does not dissolve | green ppt | does not dissolve |\n| Fe³⁺ | red-brown ppt | does not dissolve | red-brown ppt | does not dissolve |\n\n**Flame tests:** dip a clean wire in the solid (moistened with acid) and hold it in a roaring flame.\n\n| Ion | Flame colour |\n|---|---|\n| Li⁺ | red |\n| Na⁺ | yellow |\n| K⁺ | lilac |\n| Ca²⁺ | orange-red |\n| Cu²⁺ | blue-green |\n\n**Nitrate ions:** warm with sodium hydroxide and **aluminium foil**; ammonia is given off (turns damp red litmus blue)."
      },
      {
        title: "Apparatus and methods",
        body: "**Choose the right tool for the volume:**\n- exact fixed volume (25.0 cm³): **pipette**\n- variable volume, to 0.05 cm³: **burette**\n- rough volume: **measuring cylinder**\n- volume of gas: **gas syringe**\n\n**Separation methods:**\n| To get… | Use |\n|---|---|\n| an insoluble solid from a liquid | filtration |\n| a dissolved solid from solution | evaporation, then crystallisation |\n| a liquid from a solution | simple distillation |\n| liquids with different boiling points | fractional distillation |\n| coloured dyes | paper chromatography (Rf = distance moved by spot ÷ distance moved by solvent) |\n\n**Making a soluble salt from an insoluble base:**\n1. Warm the acid and add the base (e.g. copper(II) oxide) until **excess** remains.\n2. **Filter** off the excess.\n3. **Heat** the filtrate to evaporate some water, until crystals start to form.\n4. **Leave to cool and crystallise**, then filter and dry the crystals."
      },
      {
        title: "Answering well",
        body: "**Calculations:**\n- Write each step: moles = mass ÷ Mr, use the ratio, then convert.\n- Keep **3 significant figures** unless told otherwise; give **units** (g, mol, mol/dm³, cm³).\n- Check that answers are sensible: a concentration of 250 mol/dm³ means you forgot to divide by 1000.\n\n**Equations:**\n- Balance them and add **state symbols** (s), (l), (g), (aq) when asked.\n- Ionic equations show only the particles that change: H⁺(aq) + OH⁻(aq) → H₂O(l).\n\n**Describing observations:** say what you would **see**: \"fizzing\", \"a white precipitate\", \"the solution turns from blue to colourless\". \"Hydrogen is made\" is not an observation.\n\n**Safety points:** wear eye protection; use a fume cupboard for toxic gases such as chlorine; heat flammable liquids with a water bath, not a flame.\n\n**Worked example (moles):** how many moles of CO₂ are in 11 g? Mr = 12 + 32 = 44. 11 ÷ 44 = **0.25 mol**. At room temperature this occupies 0.25 × 24 = **6.0 dm³**."
      },
      {
        title: "Making insoluble salts and solubility",
        body: "**Solubility rules:**\n- All **sodium, potassium and ammonium** salts are soluble.\n- All **nitrates** are soluble.\n- Chlorides are soluble **except** silver chloride and lead(II) chloride.\n- Sulfates are soluble **except** barium sulfate, lead(II) sulfate (and calcium sulfate is only slightly soluble).\n- Carbonates and hydroxides are **insoluble** except those of sodium, potassium and ammonium.\n\n**Choosing the method:**\n\n| Salt wanted | Method |\n|---|---|\n| Soluble, from an insoluble base, metal or carbonate (e.g. CuSO₄, ZnCl₂) | add the solid in excess to acid, filter, crystallise |\n| Soluble salt of Na, K or NH₄ (e.g. KNO₃) | titration, then repeat without indicator, crystallise |\n| Insoluble salt (e.g. BaSO₄, AgCl, PbI₂) | **precipitation**: mix two solutions, filter, wash, dry |\n\n**Precipitation method for barium sulfate:**\n1. Mix solutions of **barium chloride** and **sodium sulfate**: BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq).\n2. **Filter** to collect the white solid.\n3. **Wash** it on the filter paper with distilled water to remove the soluble sodium chloride.\n4. **Dry** it in a warm oven or between filter papers.\n\n**Ionic equation:** Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). The sodium and chloride ions are **spectator ions**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: identifying an unknown salt.** Solution Y gives a white precipitate with NaOH(aq) which dissolves in excess. With NH₃(aq) it gives a white precipitate which also dissolves in excess. With dilute nitric acid and silver nitrate it gives a white precipitate.\n- Dissolves in excess of **both** reagents → **Zn²⁺** (Al³⁺ would not dissolve in excess ammonia)\n- White precipitate with silver nitrate → **Cl⁻**\n- Y is **zinc chloride**, ZnCl₂.\n\n**Example 2: yield of crystals.** 8.0 g of copper(II) oxide (Mr = 80) reacts with excess sulfuric acid, and the solution is crystallised as CuSO₄·5H₂O (Mr = 250).\n- Moles CuO = 8.0 ÷ 80 = 0.10 mol, so 0.10 mol of crystals can form (1 : 1)\n- Maximum mass = 0.10 × 250 = **25 g**\n- If 20 g is obtained, yield = 20 ÷ 25 × 100 = **80%** (some salt stays in solution, some is lost on the filter paper).\n\n**Example 3: mass of precipitate.** 20.8 g of barium chloride (Mr = 208) reacts with excess sodium sulfate.\n- Moles BaCl₂ = 20.8 ÷ 208 = 0.100 mol → 0.100 mol BaSO₄ (Mr = 233)\n- Mass = 0.100 × 233 = **23.3 g**"
      },
      {
        title: "Common mistakes",
        body: "- **Giving only the result of a test.** \"White precipitate\" alone scores nothing; give the **reagent** too.\n- **Forgetting to acidify** before the halide or sulfate test. The acid removes carbonate ions, which would also give a precipitate.\n- **Using hydrochloric acid** to acidify before adding silver nitrate. It adds chloride ions; use **nitric acid**.\n- **Saying chlorine turns litmus \"colourless\".** Say it **bleaches** damp litmus paper (it may turn red first).\n- **Heating a solution to dryness** to make hydrated crystals. This destroys the water of crystallisation; heat only until crystals start to form, then leave to cool.\n- **Calling a measuring cylinder accurate.** For exact volumes use a pipette or burette."
      }
    ],
    facts: [
      {
        name: "Gas tests",
        note: "H₂ squeaky pop; O₂ relights glowing splint; CO₂ limewater milky; Cl₂ bleaches damp litmus; NH₃ turns damp red litmus blue."
      },
      {
        name: "Sodium hydroxide test",
        note: "Cu²⁺ light blue, Fe²⁺ green, Fe³⁺ red-brown precipitate; NH₄⁺ gives ammonia on warming."
      },
      {
        name: "Halide test",
        note: "Nitric acid then silver nitrate: chloride white, bromide cream, iodide yellow precipitate."
      },
      {
        name: "Sulfate test",
        note: "Nitric acid then barium nitrate: white precipitate."
      },
      {
        name: "Molar gas volume",
        note: "One mole of any gas occupies 24 dm³ at room temperature and pressure."
      },
      {
        name: "Flame tests",
        note: "Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ blue-green."
      },
      {
        name: "Zinc or aluminium?",
        note: "Both give white precipitates soluble in excess NaOH; only Zn²⁺ redissolves in excess aqueous ammonia."
      },
      {
        name: "Insoluble salts",
        note: "Made by precipitation: mix two solutions, filter, wash with distilled water, dry."
      }
    ],
    quiz: [
      {
        q: "A solution gives a red-brown precipitate with sodium hydroxide. Which ion is present?",
        options: [
          "Fe³⁺",
          "Fe²⁺",
          "Cu²⁺",
          "NH₄⁺"
        ],
        answer: 0,
        why: "Iron(III) gives a red-brown precipitate."
      },
      {
        q: "Which is the best apparatus to measure exactly 25.0 cm³ of alkali for a titration?",
        options: [
          "Beaker",
          "Measuring cylinder",
          "Gas syringe",
          "Pipette"
        ],
        answer: 3,
        why: "A pipette delivers one fixed, accurate volume."
      },
      {
        q: "Silver nitrate added to an acidified solution gives a yellow precipitate. The anion is:",
        options: [
          "chloride",
          "sulfate",
          "iodide",
          "bromide"
        ],
        answer: 2,
        why: "Iodide gives a yellow precipitate of silver iodide."
      },
      {
        q: "What volume does 0.50 mol of oxygen occupy at room temperature and pressure?",
        options: [
          "24 dm³",
          "12 dm³",
          "48 dm³",
          "0.50 dm³"
        ],
        answer: 1,
        why: "0.50 × 24 = 12 dm³."
      },
      {
        q: "A solution gives a white precipitate with NaOH(aq) that dissolves in excess, and a white precipitate with NH₃(aq) that does NOT dissolve in excess. The cation is:",
        options: [
          "Al³⁺",
          "Zn²⁺",
          "Ca²⁺",
          "Cu²⁺"
        ],
        answer: 0,
        why: "Aluminium hydroxide dissolves in excess NaOH but not in excess ammonia."
      },
      {
        q: "What colour does a potassium compound give in a flame test?",
        options: [
          "Yellow",
          "Lilac",
          "Orange-red",
          "Blue-green"
        ],
        answer: 1,
        why: "Potassium ions give a lilac flame."
      },
      {
        q: "Which salt is insoluble in water?",
        options: [
          "Sodium chloride",
          "Copper(II) nitrate",
          "Barium sulfate",
          "Potassium carbonate"
        ],
        answer: 2,
        why: "Barium sulfate is one of the insoluble sulfates."
      },
      {
        q: "Which method is best to prepare pure potassium nitrate crystals?",
        options: [
          "Add an insoluble base in excess, then filter",
          "Mix two solutions to form a precipitate",
          "React potassium metal with nitric acid",
          "Titrate potassium hydroxide with nitric acid"
        ],
        answer: 3,
        why: "Potassium salts are soluble and potassium hydroxide is a soluble alkali, so titration is used."
      },
      {
        q: "8.0 g of CuO (Mr = 80) reacts with excess sulfuric acid. What is the maximum mass of CuSO₄·5H₂O (Mr = 250)?",
        options: [
          "25 g",
          "16 g",
          "8.0 g",
          "50 g"
        ],
        answer: 0,
        why: "0.10 mol of CuO gives 0.10 mol of crystals, and 0.10 × 250 = 25 g."
      },
      {
        q: "After filtering a precipitate, why is it washed with distilled water?",
        options: [
          "To dissolve it",
          "To remove soluble impurities",
          "To make it react faster",
          "To change its colour"
        ],
        answer: 1,
        why: "Washing removes the soluble salts left on the solid."
      }
    ],
    written: {
      prompt: "Describe how to prepare pure, dry crystals of copper(II) sulfate from copper(II) oxide and dilute sulfuric acid. Include the equation, and explain why the copper(II) oxide is added in excess.",
      outline: "Equation: CuO + H₂SO₄ → CuSO₄ + H₂O. Warm the acid in a beaker; add copper(II) oxide a spatula at a time, stirring, until no more dissolves (black solid remains); excess ensures all the acid is used up so the salt is not contaminated with acid; filter to remove excess CuO; heat the blue filtrate to evaporate some water until crystals start to form (check with a glass rod); leave to cool so crystals form; filter/pour off and dry crystals between filter papers or in a warm place."
    },
    practice: [
      {
        prompt: "Solution X contains iron(III) sulfate. (a) Describe a test for the Fe³⁺ ion and give the result. (b) Describe a test for the sulfate ion and give the result. (c) Write the ionic equation for the sulfate test.",
        outline: "(a) Add aqueous sodium hydroxide (1); red-brown precipitate (1). (b) Add dilute nitric acid then barium nitrate solution (1); white precipitate (1). (c) Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) (2, 1 for formulae, 1 for state symbols). Total 6."
      },
      {
        prompt: "Plan the preparation of a pure, dry sample of barium sulfate. (a) Name two solutions you would mix and write the equation with state symbols. (b) Describe the steps after mixing, explaining each. (c) Calculate the mass of barium sulfate (Mr = 233) that forms from 20.8 g of barium chloride (Mr = 208). (d) A student obtains 21.0 g. Calculate the percentage yield and suggest one reason it is below 100%. (e) Explain why this method could not be used to make copper(II) sulfate crystals, and name the method that would be used.",
        outline: "(a) Barium chloride (or nitrate) and sodium (or potassium) sulfate, or dilute sulfuric acid (1); BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq) (2). (b) Filter to separate the solid (1); wash with distilled water to remove soluble NaCl (1); dry in a warm oven (1). (c) 0.100 mol (1); 23.3 g (1). (d) 21.0 ÷ 23.3 × 100 = 90.1% (1); solid left on filter paper/beaker, or lost in transfer (1). (e) Copper(II) sulfate is soluble so no precipitate forms (1); react excess copper(II) oxide or carbonate with sulfuric acid, filter, crystallise (1). Total 12."
      }
    ],
    cards: [
      [
        "Test for chlorine",
        "Bleaches damp litmus paper."
      ],
      [
        "Cu²⁺ with NaOH",
        "Light blue precipitate."
      ],
      [
        "Test for sulfate ions",
        "Nitric acid + barium nitrate: white precipitate."
      ],
      [
        "Volume of 1 mol of gas at room conditions",
        "24 dm³."
      ],
      [
        "Flame colour of sodium",
        "Yellow"
      ],
      [
        "Cu²⁺ with excess aqueous ammonia",
        "Light blue precipitate dissolves to give a dark blue solution"
      ],
      [
        "Test for nitrate ions",
        "Warm with NaOH and aluminium foil: ammonia given off"
      ],
      [
        "Three steps after precipitating a salt",
        "Filter, wash with distilled water, dry"
      ]
    ]
  },
  {
    id: "revision-g11-chemistry",
    grade: 11,
    title: "SC revision",
    summary: "A final review of the core ideas and calculations of School Certificate chemistry, with mixed practice.",
    sections: [
      {
        title: "Core ideas on one page",
        body: "**Atoms and bonding**\n- Protons (+1, mass 1), neutrons (0, mass 1), electrons (−1, tiny mass). Isotopes differ in neutrons.\n- **Ionic** bonding: metal + non-metal, electrons transferred; high melting point, conducts when molten or dissolved.\n- **Covalent** bonding: non-metals share electrons; simple molecules have low melting points; giant structures (diamond, graphite, silicon dioxide) have high ones.\n- **Metallic**: positive ions in a sea of delocalised electrons; conduct when solid.\n\n**The Periodic Table**\n- Group 1 metals get **more reactive** down the group; Group 7 halogens get **less reactive** down the group.\n- A more reactive halogen displaces a less reactive one: Cl₂ + 2KBr → 2KCl + Br₂.\n\n**Acids and bases**\n- Acid + base → salt + water; acid + metal → salt + hydrogen; acid + carbonate → salt + water + carbon dioxide.\n- pH below 7 acidic, 7 neutral, above 7 alkaline.\n\n**Reactivity series** (most to least): K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au. Metals below carbon can be extracted by heating with carbon; iron is extracted this way in the blast furnace."
      },
      {
        title: "Calculations checklist",
        body: "| Quantity | Formula |\n|---|---|\n| Moles from mass | n = m ÷ Mr |\n| Moles of gas | n = volume (dm³) ÷ 24 |\n| Moles in solution | n = c × V (dm³) |\n| Percentage of an element | (atoms × Ar) ÷ Mr × 100 |\n| Percentage yield | actual ÷ theoretical × 100 |\n\n**Worked example: reacting masses.** What mass of calcium oxide forms when 50 g of calcium carbonate is heated?\n\nCaCO₃ → CaO + CO₂ (Mr: CaCO₃ = 100, CaO = 56)\n- moles CaCO₃ = 50 ÷ 100 = 0.50 mol\n- ratio 1 : 1, so moles CaO = 0.50 mol\n- mass CaO = 0.50 × 56 = **28 g**\n\nIf only 21 g is collected, the percentage yield = 21 ÷ 28 × 100 = **75%**.\n\n**Worked example: empirical formula.** A compound has 2.4 g carbon and 0.6 g hydrogen. C: 2.4 ÷ 12 = 0.2; H: 0.6 ÷ 1 = 0.6. Ratio 1 : 3, so **CH₃**. If Mr = 30, the molecular formula is **C₂H₆**.\n\n**Final tip:** read every question twice, underline the key words, and use any time left to check units and significant figures."
      },
      {
        title: "This year's topics at a glance",
        body: "| Topic | Must know |\n|---|---|\n| **Moles** | n = m ÷ Mr; gas n = V ÷ 24; solution n = c × V; empirical formula; limiting reactant |\n| **Electrolysis** | cathode: metal or hydrogen; anode: halogen or oxygen; aluminium, copper purification, electroplating |\n| **Energy** | exothermic ΔH negative; bond energies (broken − made); Q = mcΔT |\n| **Rates** | temperature, concentration, surface area, catalyst; collision theory; reading graphs |\n| **Equilibrium** | Le Chatelier; Haber (450 °C, 200 atm, iron); Contact (450 °C, 1–2 atm, V₂O₅) |\n| **Organic** | alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alcohols, acids, esters; cracking; bromine water |\n| **Polymers** | addition (alkenes) vs condensation (nylon, PET, proteins) |\n| **Analysis** | gas tests, cation and anion tests, flame tests, titrations |\n| **Environment** | air pollutants, acid rain, greenhouse gases, water treatment, fertilisers |\n\n**Structure and properties in one line each:**\n- **Giant ionic** (NaCl): high melting point; conducts only when molten or in solution.\n- **Simple molecular** (CH₄, H₂O): low melting point; does not conduct.\n- **Giant covalent** (diamond, graphite, SiO₂): very high melting point; only graphite conducts.\n- **Metallic** (Cu, Fe): conducts when solid; malleable because layers of ions can slide.\n\n**Electron arrangements:** shells hold 2, 8, 8. Sodium (11) is 2,8,1; chlorine (17) is 2,8,7. The **group** number equals the outer electrons; the **period** number equals the number of shells."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a full mole question.** 6.5 g of zinc reacts with excess hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂ (Zn = 65).\n- Moles Zn = 6.5 ÷ 65 = **0.10 mol**\n- H₂ = 0.10 mol = 0.10 × 24 = **2.4 dm³**\n- Minimum volume of 2.0 mol/dm³ HCl needed: 0.20 mol ÷ 2.0 = 0.10 dm³ = **100 cm³**\n\n**Example 2: bonding explanation.** Explain why magnesium oxide has a much higher melting point than sodium chloride.\n- Both are giant ionic lattices.\n- Mg²⁺ and O²⁻ have **double** the charges of Na⁺ and Cl⁻, so the **electrostatic attraction** between ions is much stronger and more energy is needed to break the lattice.\n\n**Example 3: an isotope question.** Chlorine has isotopes ³⁵Cl (75%) and ³⁷Cl (25%).\n- Relative atomic mass = (35 × 75 + 37 × 25) ÷ 100 = (2 625 + 925) ÷ 100 = **35.5**\n- ³⁷Cl has 17 protons, 17 electrons and 37 − 17 = **20 neutrons**.\n\n**Example 4: a displacement.** Will iron react with copper(II) sulfate solution?\n- Iron is **more reactive** than copper, so yes: Fe + CuSO₄ → FeSO₄ + Cu.\n- Seen: pink-brown copper forms on the iron; the blue solution fades to pale green."
      },
      {
        title: "Common mistakes",
        body: "- **Saying ionic compounds conduct when solid.** Their ions are fixed; they conduct only when **molten or dissolved**.\n- **Saying graphite conducts because of ions.** It has **delocalised electrons** between its layers.\n- **Saying \"intermolecular\" when you mean covalent bonds.** Melting a simple molecular substance breaks the weak forces **between** molecules, not the covalent bonds inside them.\n- **Group 1 and Group 7 trends the wrong way round.** Group 1 gets **more** reactive down the group; Group 7 gets **less** reactive.\n- **Missing units or significant figures** in the final answer.\n- **Not reading the question stem.** \"Describe\" asks what happens; \"explain\" asks why."
      },
      {
        title: "Exam tips and revision plan",
        body: "**Revision plan for the final weeks:**\n1. Make one summary card per topic using the table above.\n2. Practise **calculations every day**: moles, titrations, energy, percentage yield.\n3. Learn the **tests** table until you can write it from memory.\n4. Do timed past-style questions and mark them strictly with the outlines.\n5. Fix your weakest topics first; re-test after two days.\n\n**In the exam room:**\n- Look at the **mark allocation**: 3 marks usually means 3 separate points.\n- Use the **Periodic Table** given in the paper for Ar values and charges.\n- If you are stuck, write down the formula you would use; method marks are often available.\n- Leave time to check balancing, units and state symbols."
      }
    ],
    facts: [
      {
        name: "Moles",
        note: "n = m ÷ Mr; gases: n = V ÷ 24 (dm³); solutions: n = c × V (dm³)."
      },
      {
        name: "Percentage yield",
        note: "actual yield ÷ theoretical yield × 100."
      },
      {
        name: "Group trends",
        note: "Group 1 more reactive down the group; Group 7 less reactive down the group."
      },
      {
        name: "Types of bonding",
        note: "Ionic: transfer of electrons between metal and non-metal. Covalent: shared pairs between non-metals. Metallic: positive ions in a sea of delocalised electrons."
      },
      {
        name: "Reactions of acids",
        note: "With bases: salt + water. With metals: salt + hydrogen. With carbonates: salt + water + CO₂."
      },
      {
        name: "Electron shells",
        note: "Shells hold 2, 8, 8 electrons; group = outer electrons, period = number of shells."
      },
      {
        name: "Relative atomic mass from isotopes",
        note: "Ar = Σ(isotope mass × abundance) ÷ 100."
      },
      {
        name: "Gas tests",
        note: "H₂ squeaky pop; O₂ relights glowing splint; CO₂ limewater milky; Cl₂ bleaches damp litmus; NH₃ turns damp red litmus blue."
      }
    ],
    quiz: [
      {
        q: "What mass of magnesium oxide (Mr = 40) forms from 12 g of magnesium (Ar = 24)? 2Mg + O₂ → 2MgO",
        options: [
          "40 g",
          "24 g",
          "12 g",
          "20 g"
        ],
        answer: 3,
        why: "12 ÷ 24 = 0.50 mol Mg → 0.50 mol MgO; 0.50 × 40 = 20 g."
      },
      {
        q: "Which substance conducts electricity when solid?",
        options: [
          "Copper",
          "Sodium chloride",
          "Sulfur",
          "Diamond"
        ],
        answer: 0,
        why: "Metals have delocalised electrons that move when solid."
      },
      {
        q: "Which halogen would displace bromine from potassium bromide?",
        options: [
          "Iodine",
          "Chlorine",
          "Astatine",
          "None of them"
        ],
        answer: 1,
        why: "Chlorine is more reactive than bromine."
      },
      {
        q: "A reaction should give 40 g but gives 30 g. Percentage yield?",
        options: [
          "133%",
          "70%",
          "75%",
          "25%"
        ],
        answer: 2,
        why: "30 ÷ 40 × 100 = 75%."
      },
      {
        q: "What is the electronic configuration of sodium (atomic number 11)?",
        options: [
          "2,8,2",
          "2,9",
          "2,8,1",
          "2,8,8,1"
        ],
        answer: 2,
        why: "11 electrons fill shells as 2, then 8, then 1."
      },
      {
        q: "Which product forms at the cathode when molten aluminium oxide is electrolysed?",
        options: [
          "Oxygen",
          "Carbon dioxide",
          "Hydrogen",
          "Aluminium"
        ],
        answer: 3,
        why: "Positive aluminium ions gain electrons at the negative cathode."
      },
      {
        q: "Which hydrocarbon is unsaturated?",
        options: [
          "C₂H₄",
          "C₂H₆",
          "CH₄",
          "C₃H₈"
        ],
        answer: 0,
        why: "C₂H₄ (ethene) fits CₙH₂ₙ and has a C=C bond."
      },
      {
        q: "How many moles are in 25.0 cm³ of 0.400 mol/dm³ HCl?",
        options: [
          "0.0400 mol",
          "0.0100 mol",
          "10.0 mol",
          "0.100 mol"
        ],
        answer: 1,
        why: "0.400 × 25.0 ÷ 1 000 = 0.0100 mol."
      },
      {
        q: "An atom of chlorine has 17 protons and 20 neutrons. Its mass number is:",
        options: [
          "17",
          "20",
          "37",
          "3"
        ],
        answer: 2,
        why: "Mass number = protons + neutrons = 37."
      },
      {
        q: "In N₂ + 3H₂ ⇌ 2NH₃ (forward exothermic), which change increases the yield of ammonia?",
        options: [
          "Adding a catalyst",
          "Raising the temperature",
          "Lowering the pressure",
          "Raising the pressure"
        ],
        answer: 3,
        why: "Higher pressure favours the side with fewer gas molecules, the ammonia side."
      }
    ],
    written: {
      prompt: "Zinc reacts with hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Jean adds 6.5 g of zinc (Ar = 65) to excess acid. (a) Calculate the moles of zinc. (b) Calculate the volume of hydrogen formed at room temperature and pressure. (c) Calculate the mass of zinc chloride (Mr = 136) that could form. (d) Describe the test for the gas produced. (e) Explain why zinc reacts but copper does not.",
      outline: "(a) 6.5 ÷ 65 = 0.10 mol. (b) 1 : 1 ratio, 0.10 mol H₂ × 24 = 2.4 dm³. (c) 0.10 × 136 = 13.6 g. (d) Lighted splint gives a squeaky pop. (e) Zinc is above hydrogen in the reactivity series so it displaces hydrogen from the acid; copper is below hydrogen, so it cannot."
    },
    practice: [
      {
        prompt: "(a) Draw dot-and-cross diagrams (outer shells only) for sodium chloride and for methane. (b) Explain why sodium chloride has a high melting point but methane has a low one. (c) Explain why sodium chloride conducts when molten but not when solid.",
        outline: "(a) Na⁺ with 8 outer electrons (or empty shown as 2,8) and Cl⁻ with 8, charges shown (2); C sharing four pairs with four H (1). (b) NaCl: giant lattice, strong attraction between oppositely charged ions needs a lot of energy (1); methane: simple molecules with weak intermolecular forces, little energy needed (1). (c) In solid, ions fixed in place (1); molten, ions free to move and carry charge (1). Total 7."
      },
      {
        prompt: "Copper(II) sulfate solution is electrolysed with graphite electrodes for some time. (a) Give the half-equation at the cathode and name the anode product. (b) Explain why the blue colour fades. (c) The cathode gains 0.64 g. Calculate the moles of copper deposited (Cu = 64) and the volume of oxygen at RTP given off at the anode, using 2Cu²⁺ + 2H₂O → 2Cu + O₂ + 4H⁺. (d) The electrolysis is repeated with copper electrodes. State and explain two differences. (e) Ethene from cracking can be turned into ethanol. Give the conditions and equation.",
        outline: "(a) Cu²⁺ + 2e⁻ → Cu (1); oxygen (1). (b) Cu²⁺ ions are removed from solution as copper (1). (c) 0.64 ÷ 64 = 0.010 mol (1); O₂ = 0.0050 mol (1); 0.0050 × 24 = 0.12 dm³ = 120 cm³ (1). (d) Anode dissolves / loses mass instead of oxygen forming (1); solution stays blue because Cu²⁺ is replaced as fast as it is removed (1). (e) Steam, phosphoric acid catalyst, about 300 °C and 60 atm (2); C₂H₄ + H₂O → C₂H₅OH (1). Total 11."
      }
    ],
    cards: [
      [
        "Moles from mass",
        "n = mass ÷ Mr."
      ],
      [
        "Molar volume of a gas at room conditions",
        "24 dm³."
      ],
      [
        "Percentage yield",
        "Actual ÷ theoretical × 100."
      ],
      [
        "Group 7 reactivity trend",
        "Decreases down the group."
      ],
      [
        "Why does graphite conduct?",
        "Delocalised electrons between its layers"
      ],
      [
        "Haber process conditions",
        "About 450 °C, 200 atm, iron catalyst"
      ],
      [
        "Group number tells you…",
        "The number of outer-shell electrons"
      ],
      [
        "Ar of chlorine from 75% ³⁵Cl and 25% ³⁷Cl",
        "35.5"
      ]
    ]
  }
];
