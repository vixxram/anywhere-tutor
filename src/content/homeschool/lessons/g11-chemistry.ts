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
      }
    ],
    written: {
      prompt: "Calcium carbonate decomposes on heating: CaCO₃ → CaO + CO₂. What mass of calcium oxide is made from 25 g of calcium carbonate, and what volume of CO₂ is given off at RTP? (Ca 40, C 12, O 16)",
      outline: "Mr CaCO₃ = 100; 25 ÷ 100 = 0.25 mol. 1:1:1 ratio. CaO Mr 56: 0.25 × 56 = 14 g. CO₂ 0.25 × 24 = 6 dm³."
    },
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
        body: "**Extracting aluminium:** aluminium is too reactive to be extracted with carbon. Aluminium oxide (from bauxite) is dissolved in molten **cryolite** to lower the melting point. Aluminium forms at the graphite **cathode**: Al³⁺ + 3e⁻ → Al. Oxygen forms at the anode and reacts with the graphite, so the anodes burn away and must be replaced. It uses a great deal of electricity, which is why **recycling** aluminium cans saves so much energy.\n\n**Purifying copper:** the **impure copper** is the **anode** and a thin strip of **pure copper** is the **cathode**, in copper(II) sulfate solution. Copper atoms at the anode lose electrons and dissolve; copper ions gain electrons and are deposited on the cathode. Impurities fall as sludge.\n\n**Electroplating:** the object to be plated is the **cathode**; the plating metal is the **anode**; the electrolyte contains ions of the plating metal. Used to coat steel with chromium or nickel to prevent rusting, or cheap metals with silver for jewellery."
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
      }
    ],
    written: {
      prompt: "Priya wants to silver-plate a steel spoon. (a) Name a suitable electrolyte and state what the anode and cathode should be. (b) Write the half-equation at the cathode. (c) Explain why the concentration of silver ions in the electrolyte stays the same. (d) Give one reason metals are electroplated.",
      outline: "(a) Electrolyte: silver nitrate solution (a soluble silver salt). Anode: pure silver. Cathode: the steel spoon. (b) Ag⁺ + e⁻ → Ag. (c) Silver atoms at the anode lose electrons and enter solution as Ag⁺ at the same rate that Ag⁺ ions are deposited on the cathode. (d) Any one: improve appearance; prevent corrosion/rusting; harder surface."
    },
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
      }
    ],
    written: {
      prompt: "Ammonia is made by N₂ + 3H₂ → 2NH₃. Bond energies (kJ/mol): N≡N 945, H–H 436, N–H 391. (a) Calculate the energy needed to break the bonds in the reactants. (b) Calculate the energy released forming the bonds in the products. (c) Calculate ΔH and state whether the reaction is exothermic or endothermic. (d) Sketch and label an energy profile diagram for the reaction.",
      outline: "(a) 945 + 3 × 436 = 945 + 1308 = 2253 kJ. (b) 2NH₃ has 6 N–H bonds: 6 × 391 = 2346 kJ. (c) ΔH = 2253 − 2346 = −93 kJ/mol; exothermic. (d) Energy on y-axis, progress of reaction on x-axis; reactants (N₂ + 3H₂) higher than products (2NH₃); hump labelled activation energy from reactants to top; ΔH arrow pointing down from reactants to products."
    },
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
      }
    ],
    written: {
      prompt: "Leena reacts magnesium ribbon with excess dilute hydrochloric acid and collects the hydrogen. (a) Name the apparatus she should use to measure the volume of gas. (b) Sketch the shape of the volume-time graph and explain its shape. (c) She repeats the experiment with acid at a higher temperature. Draw the new curve on the same axes and explain the difference using collision theory. (d) After 25 s she has collected 50 cm³. Calculate the average rate.",
      outline: "(a) Gas syringe (or inverted measuring cylinder over water). (b) Curve rising steeply at first, then levelling off to a flat line; steep at the start because acid and magnesium are most plentiful; flattens when magnesium is used up. (c) New curve steeper at the start, reaching the same final volume (same amount of magnesium); higher temperature means particles move faster, collide more often and more collisions exceed the activation energy. (d) 50 ÷ 25 = 2.0 cm³/s."
    },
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
        body: "Ammonia is made from nitrogen (from the air) and hydrogen (from natural gas):\n\n**N₂ + 3H₂ ⇌ 2NH₃**   ΔH = −92 kJ/mol (forward reaction exothermic)\n\n| Condition | Chosen value | Reason |\n|---|---|---|\n| Pressure | about **200 atm** | 4 gas molecules → 2, so high pressure gives more ammonia and a faster rate; higher still would be too costly and dangerous |\n| Temperature | about **450 °C** | low temperature would give more ammonia (exothermic forward) but far too slowly: a **compromise** between yield and rate |\n| Catalyst | **iron** | speeds up the reaction; does not change the yield |\n\nOnly about **15%** is converted on each pass. The gases are cooled so ammonia **liquefies** and is removed; unreacted N₂ and H₂ are **recycled**.\n\nMost ammonia goes into **fertilisers** such as ammonium nitrate and ammonium sulfate, which supply the nitrogen that crops like sugar cane need."
      },
      {
        title: "The Contact process",
        body: "Sulfuric acid is made in several steps. The key reversible step is:\n\n**2SO₂ + O₂ ⇌ 2SO₃**   (forward reaction exothermic)\n\n| Condition | Value |\n|---|---|\n| Catalyst | **vanadium(V) oxide, V₂O₅** |\n| Temperature | about **450 °C** (compromise between yield and rate) |\n| Pressure | about **1–2 atm**: the conversion is already very high, so the extra cost of high pressure is not worth it |\n\nThe SO₃ is dissolved in concentrated sulfuric acid to form oleum, which is then diluted with water. (Adding SO₃ straight to water gives a hazardous acid mist.)\n\nSulfuric acid is used to make fertilisers, detergents, paints and car batteries.\n\n**Exam tip:** in \"explain the conditions\" questions, always discuss **both** the **yield** (equilibrium position) **and** the **rate**, then mention **cost or safety**."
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
      }
    ],
    written: {
      prompt: "Explain the choice of temperature, pressure and catalyst in the Haber process, N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic). In your answer refer to both yield and rate, and say what happens to unreacted gases.",
      outline: "Temperature about 450 °C: lower temperature would give a higher yield because forward reaction is exothermic, but the rate would be too slow; 450 °C is a compromise. Pressure about 200 atm: high pressure favours the side with fewer gas molecules (4 → 2), increasing yield, and increases rate; higher pressures are too expensive/dangerous. Iron catalyst: increases rate by lowering activation energy, no effect on yield. Ammonia is removed by cooling/liquefying; unreacted N₂ and H₂ are recycled."
    },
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
      }
    ],
    written: {
      prompt: "(a) Explain what is meant by cracking and why it is carried out. (b) Write a balanced equation for cracking C₈H₁₈ into butane and one other product. (c) Describe a test to show that one product is unsaturated. (d) Write the equation for the complete combustion of propane.",
      outline: "(a) Breaking long-chain alkanes into shorter alkanes and alkenes using heat and a catalyst; there is more demand for short chains (petrol) than supply, and alkenes are needed to make polymers/chemicals. (b) C₈H₁₈ → C₄H₁₀ + 2C₂H₄ (or C₄H₁₀ + C₄H₈). (c) Shake with bromine water; turns from orange to colourless with the alkene. (d) C₃H₈ + 5O₂ → 3CO₂ + 4H₂O."
    },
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
      }
    ],
    written: {
      prompt: "A distillery in Mauritius makes ethanol by fermenting molasses. (a) Write the equation for fermentation of glucose. (b) State the conditions needed and explain why the temperature must not be too high. (c) Give one advantage and one disadvantage of fermentation compared with the hydration of ethene. (d) 90 g of glucose (Mr = 180) is fully fermented. Calculate the mass of ethanol (Mr = 46) formed.",
      outline: "(a) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. (b) Yeast, warm (about 30–35 °C), no air/oxygen, in water; above this the enzymes in yeast are denatured. (c) Advantage: uses a renewable raw material / low temperature and pressure. Disadvantage: slow / batch process / dilute ethanol needing distillation. (d) Moles glucose = 90 ÷ 180 = 0.50 mol; ethanol = 2 × 0.50 = 1.0 mol; mass = 1.0 × 46 = 46 g."
    },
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
      }
    ],
    written: {
      prompt: "(a) Draw the structure of propene and the repeat unit of poly(propene). (b) State two differences between addition and condensation polymerisation. (c) Name the type of polymer formed from a dicarboxylic acid and a diol and give one use. (d) Kavi says burning plastic waste is the best solution. Give two reasons why he may be wrong.",
      outline: "(a) Propene CH₂=CH–CH₃; repeat unit –[CH₂–CH(CH₃)]– with bonds through brackets and n. (b) Any two: addition uses alkene monomers with C=C, condensation uses monomers with two functional groups; addition gives only the polymer, condensation also gives a small molecule (water); addition uses one type of monomer, condensation usually two. (c) Polyester (e.g. PET/Terylene); bottles or clothing. (d) Any two: produces CO₂ (greenhouse gas); some plastics give toxic gases (e.g. HCl from PVC); wastes a resource that could be recycled; smoke/air pollution."
    },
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
      }
    ],
    written: {
      prompt: "25.0 cm³ of 0.200 mol/dm³ sodium hydroxide is titrated with dilute sulfuric acid. The mean titre is 20.0 cm³. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. (a) Calculate the moles of sodium hydroxide used. (b) Calculate the moles of sulfuric acid. (c) Calculate the concentration of the acid in mol/dm³. (d) Convert it to g/dm³ (Mr of H₂SO₄ = 98). (e) Name a suitable indicator and its colour change.",
      outline: "(a) 0.200 × 25.0 ÷ 1000 = 0.00500 mol. (b) 0.00500 ÷ 2 = 0.00250 mol. (c) 0.00250 ÷ 0.0200 = 0.125 mol/dm³. (d) 0.125 × 98 = 12.25 g/dm³ (12.3 g/dm³). (e) Methyl orange: yellow → orange/red (acid added to alkali); or phenolphthalein: pink → colourless."
    },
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
      }
    ],
    written: {
      prompt: "Fertiliser is spread on sugar-cane fields near a river that flows into a lagoon. (a) Name the three main elements supplied by NPK fertilisers. (b) Explain, step by step, how fertiliser run-off can cause fish in the lagoon to die. (c) Calculate the percentage by mass of nitrogen in urea, CO(NH₂)₂ (Mr = 60). (d) Suggest two ways farmers could reduce the problem.",
      outline: "(a) Nitrogen, phosphorus, potassium. (b) Fertiliser washes into the water; algae/plants grow rapidly (algal bloom); light is blocked and plants/algae die; bacteria decompose them, using up dissolved oxygen; fish suffocate (eutrophication). (c) 2 N = 28; 28 ÷ 60 × 100 = 46.7%. (d) Any two: use the correct (smaller) amount; do not spread before heavy rain; leave a strip of vegetation along rivers; use slow-release or organic fertilisers; test soil first."
    },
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
        body: "| Gas | Test | Result |\n|---|---|---|\n| Hydrogen | lighted splint | **squeaky pop** |\n| Oxygen | glowing splint | **relights** |\n| Carbon dioxide | bubble through limewater | **turns milky** |\n| Chlorine | damp litmus paper | **bleached** (turns white) |\n| Ammonia | damp red litmus | **turns blue** |\n\n**Cations** (add aqueous sodium hydroxide):\n\n| Ion | Precipitate |\n|---|---|\n| Cu²⁺ | **light blue** |\n| Fe²⁺ | **green** |\n| Fe³⁺ | **red-brown** |\n| NH₄⁺ | no precipitate; warm it: ammonia given off |\n\n**Anions:**\n- **Carbonate**: add dilute acid → fizzes, gas turns limewater milky.\n- **Chloride / bromide / iodide**: add dilute nitric acid then **silver nitrate** → **white / cream / yellow** precipitate.\n- **Sulfate**: add dilute nitric acid then **barium nitrate** → **white** precipitate.\n\nIn an answer, always give **both** the reagent **and** the result, including the colour."
      },
      {
        title: "Apparatus and methods",
        body: "**Choose the right tool for the volume:**\n- exact fixed volume (25.0 cm³): **pipette**\n- variable volume, to 0.05 cm³: **burette**\n- rough volume: **measuring cylinder**\n- volume of gas: **gas syringe**\n\n**Separation methods:**\n| To get… | Use |\n|---|---|\n| an insoluble solid from a liquid | filtration |\n| a dissolved solid from solution | evaporation, then crystallisation |\n| a liquid from a solution | simple distillation |\n| liquids with different boiling points | fractional distillation |\n| coloured dyes | paper chromatography (Rf = distance moved by spot ÷ distance moved by solvent) |\n\n**Making a soluble salt from an insoluble base:**\n1. Warm the acid and add the base (e.g. copper(II) oxide) until **excess** remains.\n2. **Filter** off the excess.\n3. **Heat** the filtrate to evaporate some water, until crystals start to form.\n4. **Leave to cool and crystallise**, then filter and dry the crystals."
      },
      {
        title: "Answering well",
        body: "**Calculations:**\n- Write each step: moles = mass ÷ Mr, use the ratio, then convert.\n- Keep **3 significant figures** unless told otherwise; give **units** (g, mol, mol/dm³, cm³).\n- Check that answers are sensible: a concentration of 250 mol/dm³ means you forgot to divide by 1000.\n\n**Equations:**\n- Balance them and add **state symbols** (s), (l), (g), (aq) when asked.\n- Ionic equations show only the particles that change: H⁺(aq) + OH⁻(aq) → H₂O(l).\n\n**Describing observations:** say what you would **see**: \"fizzing\", \"a white precipitate\", \"the solution turns from blue to colourless\". \"Hydrogen is made\" is not an observation.\n\n**Safety points:** wear eye protection; use a fume cupboard for toxic gases such as chlorine; heat flammable liquids with a water bath, not a flame.\n\n**Worked example (moles):** how many moles of CO₂ are in 11 g? Mr = 12 + 32 = 44. 11 ÷ 44 = **0.25 mol**. At room temperature this occupies 0.25 × 24 = **6.0 dm³**."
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
      }
    ],
    written: {
      prompt: "Describe how to prepare pure, dry crystals of copper(II) sulfate from copper(II) oxide and dilute sulfuric acid. Include the equation, and explain why the copper(II) oxide is added in excess.",
      outline: "Equation: CuO + H₂SO₄ → CuSO₄ + H₂O. Warm the acid in a beaker; add copper(II) oxide a spatula at a time, stirring, until no more dissolves (black solid remains); excess ensures all the acid is used up so the salt is not contaminated with acid; filter to remove excess CuO; heat the blue filtrate to evaporate some water until crystals start to form (check with a glass rod); leave to cool so crystals form; filter/pour off and dry crystals between filter papers or in a warm place."
    },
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
      }
    ],
    written: {
      prompt: "Zinc reacts with hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Jean adds 6.5 g of zinc (Ar = 65) to excess acid. (a) Calculate the moles of zinc. (b) Calculate the volume of hydrogen formed at room temperature and pressure. (c) Calculate the mass of zinc chloride (Mr = 136) that could form. (d) Describe the test for the gas produced. (e) Explain why zinc reacts but copper does not.",
      outline: "(a) 6.5 ÷ 65 = 0.10 mol. (b) 1 : 1 ratio, 0.10 mol H₂ × 24 = 2.4 dm³. (c) 0.10 × 136 = 13.6 g. (d) Lighted splint gives a squeaky pop. (e) Zinc is above hydrogen in the reactivity series so it displaces hydrogen from the acid; copper is below hydrogen, so it cannot."
    },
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
      ]
    ]
  }
];
