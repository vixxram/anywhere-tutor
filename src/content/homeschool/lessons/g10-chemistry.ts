import type { HsLesson } from "../types";

// Grade 10 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g10Chemistry: HsLesson[] = [
  {
    id: "experimental-techniques",
    grade: 10,
    title: "Experimental techniques and purity",
    summary: "Choosing apparatus for measurement, separating mixtures, and using melting points and chromatography to judge purity.",
    sections: [
      {
        title: "Measuring in the laboratory",
        body: "Choose the apparatus that measures to the precision you need:\n\n| Quantity | Apparatus | Typical precision |\n|---|---|---|\n| time | stopwatch | 0.1 s (reaction time limits it) |\n| temperature | thermometer | 0.5 °C or 1 °C |\n| mass | top-pan balance | 0.01 g |\n| volume of liquid | measuring cylinder | 0.5 or 1 cm³ |\n| exact volume | **pipette** (fixed, e.g. 25.0 cm³) | 0.1 cm³ or better |\n| variable volume | **burette** | 0.05 cm³ |\n| volume of gas | **gas syringe** | 1 cm³ |\n\n**Reading volumes:** read the **bottom of the meniscus** at eye level.\n\nA **pure substance** contains only one element or compound. A **mixture** contains two or more substances not chemically joined, so it can be separated by physical methods.\n\nIn chemistry, *pure* means something different from everyday speech: *pure* bottled water often contains dissolved minerals, so chemically it is a mixture.\n\nPurity matters for **medicines and foods**, where even tiny amounts of impurity can be harmful."
      },
      {
        title: "Separating mixtures",
        body: "| Method | Separates | Example |\n|---|---|---|\n| **filtration** | insoluble solid from a liquid | sand from water |\n| **evaporation** | dissolved solid from a solution (solid only needed) | salt from sea water in salt pans |\n| **crystallisation** | dissolved solid, as pure crystals | sugar from concentrated cane juice; copper(II) sulfate |\n| **simple distillation** | a solvent from a solution | pure water from salt water |\n| **fractional distillation** | miscible liquids with different boiling points | ethanol (78 °C) from water (100 °C); crude oil |\n| **chromatography** | dissolved substances, such as dyes | inks, food colourings |\n\n**Crystallisation step by step:**\n\n1. Heat the solution to evaporate some water until it is **saturated** (a drop on a cold glass rod forms crystals).\n2. Leave it to **cool**; crystals form because the solid is less soluble when cold.\n3. **Filter** off the crystals, **wash** with a little cold distilled water and **dry** between filter papers.\n\nIn **fractional distillation**, a fractionating column lets the vapour of the liquid with the lower boiling point reach the condenser first; the thermometer reading shows which fraction is coming over."
      },
      {
        title: "Chromatography and checking purity",
        body: "**Paper chromatography:**\n\n1. Draw a **pencil** baseline (ink would run).\n2. Put small spots of each sample on the line.\n3. Stand the paper in a solvent with the baseline **above** the solvent level.\n4. As the solvent rises, substances that are more soluble travel further.\n\nA **pure** substance gives **one spot**; a mixture gives several. Colourless spots can be shown with a **locating agent**.\n\n**Rf value** = distance moved by the spot ÷ distance moved by the solvent front\n\n**Worked example:** a spot moves 3.0 cm while the solvent front moves 7.5 cm. Rf = 3.0 ÷ 7.5 = **0.40**. Matching Rf values (in the same solvent) help identify a substance.\n\n**Melting and boiling points:**\n\n- A pure substance melts and boils at **sharp, fixed** temperatures (pure water: 0 °C and 100 °C at normal pressure).\n- **Impurities lower the melting point** and make it melt over a **range**; they **raise the boiling point**.\n\nSalt spread on icy roads in cold countries lowers the melting point of the ice for this reason."
      }
    ],
    facts: [
      {
        name: "Burette and pipette",
        note: "A burette measures variable volumes to 0.05 cm³; a pipette delivers one fixed volume accurately."
      },
      {
        name: "Choosing a separation",
        note: "Filtration (insoluble solid), crystallisation (dissolved solid), distillation (solvent), fractional distillation (miscible liquids), chromatography (dyes)."
      },
      {
        name: "Rf value",
        note: "Distance moved by spot ÷ distance moved by solvent front."
      },
      {
        name: "Purity",
        note: "Pure substances have sharp melting and boiling points; impurities lower the melting point and raise the boiling point."
      }
    ],
    quiz: [
      {
        q: "Which method gets solid salt from salt water?",
        options: [
          "Filtration",
          "Evaporation",
          "Chromatography",
          "Condensation"
        ],
        answer: 1,
        why: "Evaporating the water leaves the dissolved salt behind."
      },
      {
        q: "A spot moves 2.4 cm and the solvent front moves 8.0 cm. What is the Rf value?",
        options: [
          "0.3",
          "3.3",
          "0.03",
          "5.6"
        ],
        answer: 0,
        why: "Rf = 2.4 ÷ 8.0 = 0.3."
      },
      {
        q: "How does a pure solid behave when heated?",
        options: [
          "It melts over a range of temperatures",
          "It melts below its usual melting point",
          "It boils at a variable temperature",
          "It melts at a sharp, fixed temperature"
        ],
        answer: 3,
        why: "Only impure substances melt over a range."
      },
      {
        q: "Which method separates ethanol (boiling point 78 °C) from water?",
        options: [
          "Filtration",
          "Crystallisation",
          "Fractional distillation",
          "Chromatography"
        ],
        answer: 2,
        why: "They are miscible liquids with different boiling points."
      }
    ],
    written: {
      prompt: "Leena has a mixture of sand and copper(II) sulfate. (a) Describe how she can obtain pure, dry crystals of copper(II) sulfate from it. (b) She checks a dye from the crystals by chromatography: the spot moves 3.6 cm and the solvent front 9.0 cm. Calculate the Rf value. (c) State how she could show that the crystals are pure.",
      outline: "(a) Add water and stir (warm) to dissolve the copper(II) sulfate; filter to remove sand (residue); heat the filtrate to evaporate water until saturated (crystals on a cold glass rod); leave to cool and crystallise; filter, wash with a little cold distilled water, dry between filter papers or in a warm place. (b) Rf = 3.6 ÷ 9.0 = 0.40. (c) Chromatography gives a single spot, or the substance has a sharp, fixed melting point (for a solid) matching the data value."
    },
    cards: [
      [
        "Rf value formula",
        "Distance moved by spot ÷ distance moved by solvent front."
      ],
      [
        "Why draw the baseline in pencil?",
        "Pencil does not dissolve and run in the solvent."
      ],
      [
        "Effect of impurities on melting point",
        "Lowers it and makes it melt over a range."
      ],
      [
        "Apparatus to measure gas volume",
        "A gas syringe."
      ]
    ]
  },
  {
    id: "atomic-structure",
    grade: 10,
    title: "Atoms and the Periodic Table",
    summary: "Protons, neutrons and electrons, electron shells, isotopes and the arrangement of the Periodic Table.",
    sections: [
      {
        title: "Inside the atom",
        body: "| Particle | Charge | Relative mass | Where |\n|---|---|---|---|\n| Proton | +1 | 1 | nucleus |\n| Neutron | 0 | 1 | nucleus |\n| Electron | −1 | 1/1840 | shells |\n\n- **Atomic (proton) number**: number of protons.\n- **Mass (nucleon) number**: protons + neutrons.\n- Atoms are neutral: electrons = protons.\n\n**Isotopes** have the same number of protons but different numbers of neutrons, e.g. carbon-12 and carbon-14.\n\nElectrons fill shells: **2, 8, 8**. Sodium (11 electrons) is **2.8.1**."
      },
      {
        title: "The Periodic Table",
        body: "Elements are arranged in order of **atomic number**.\n- **Groups** (columns): same number of outer electrons, so similar reactions. Group 1 metals have 1 outer electron.\n- **Periods** (rows): same number of shells.\n\n- **Group 1** (alkali metals): soft, very reactive with water; reactivity **increases** down the group.\n- **Group 7** (halogens): reactivity **decreases** down the group.\n- **Group 0/8** (noble gases): full outer shell, unreactive.\n\nMetals are on the left, non-metals on the right."
      }
    ],
    facts: [
      {
        name: "Atomic number",
        note: "Number of protons in the nucleus."
      },
      {
        name: "Isotopes",
        note: "Same number of protons, different numbers of neutrons."
      },
      {
        name: "Groups",
        note: "Elements in a group have the same number of outer-shell electrons."
      }
    ],
    quiz: [
      {
        q: "An atom has 17 protons and 18 neutrons. Mass number?",
        options: [
          "17",
          "18",
          "35",
          "1"
        ],
        answer: 2,
        why: "17 + 18 = 35."
      },
      {
        q: "Electron arrangement of magnesium (12):",
        options: [
          "2.8.2",
          "2.10",
          "8.2.2",
          "2.2.8"
        ],
        answer: 0,
        why: "2 + 8 + 2."
      },
      {
        q: "Which group contains the noble gases?",
        options: [
          "Group 1",
          "Group 2",
          "Group 7",
          "Group 0"
        ],
        answer: 3,
        why: "Group 0 (or 8) has full outer shells."
      },
      {
        q: "Reactivity of Group 1 metals going down the group:",
        options: [
          "decreases",
          "increases",
          "stays the same",
          "stops"
        ],
        answer: 1,
        why: "The outer electron is lost more easily."
      }
    ],
    written: {
      prompt: "Chlorine has two isotopes, chlorine-35 and chlorine-37. Explain what isotopes are, state the number of protons, neutrons and electrons in each, and give the electron arrangement of chlorine.",
      outline: "Isotopes: same protons, different neutrons. Cl-35: 17 p, 18 n, 17 e. Cl-37: 17 p, 20 n, 17 e. Arrangement 2.8.7."
    },
    cards: [
      [
        "Charge of a neutron",
        "0 (neutral)."
      ],
      [
        "What do elements in the same group share?",
        "The same number of outer electrons."
      ],
      [
        "Electron arrangement of sodium",
        "2.8.1"
      ]
    ]
  },
  {
    id: "bonding",
    grade: 10,
    title: "Chemical bonding",
    summary: "Ionic, covalent and metallic bonding and how bonding explains properties.",
    sections: [
      {
        title: "Ionic and covalent bonds",
        body: "Atoms bond to get a **full outer shell**.\n\n**Ionic bonding** (metal + non-metal): electrons are **transferred**. Sodium loses one electron to become Na⁺; chlorine gains one to become Cl⁻. Opposite ions attract strongly in a **giant lattice**. Ionic compounds have **high melting points** and conduct electricity **when molten or dissolved**, not when solid.\n\n**Covalent bonding** (non-metal + non-metal): electrons are **shared** in pairs. Water H₂O, methane CH₄, oxygen O₂ (a double bond). Simple molecules have **low melting points** and do not conduct."
      },
      {
        title: "Giant structures and metals",
        body: "**Giant covalent** structures have very high melting points:\n- **Diamond**: each carbon bonded to 4 others; very hard; does not conduct.\n- **Graphite**: layers of carbon that slide; soft; **conducts** because of free electrons.\n\n**Metallic bonding**: positive metal ions in a **sea of delocalised electrons**. This makes metals good **conductors** of heat and electricity, and **malleable** (layers can slide)."
      }
    ],
    facts: [
      {
        name: "Ionic bonding",
        note: "Transfer of electrons between a metal and a non-metal, forming ions."
      },
      {
        name: "Covalent bonding",
        note: "Sharing of electron pairs between non-metals."
      },
      {
        name: "Metallic bonding",
        note: "Positive ions in a sea of delocalised electrons."
      }
    ],
    quiz: [
      {
        q: "Sodium chloride has which bonding?",
        options: [
          "Covalent",
          "Ionic",
          "Metallic",
          "None"
        ],
        answer: 1,
        why: "Metal + non-metal: ionic."
      },
      {
        q: "Why does graphite conduct electricity?",
        options: [
          "It has ions",
          "It has delocalised electrons",
          "It is a metal",
          "It is wet"
        ],
        answer: 1,
        why: "Each carbon has one free electron."
      },
      {
        q: "Ionic compounds conduct when:",
        options: [
          "solid",
          "molten or dissolved",
          "never",
          "cold"
        ],
        answer: 1,
        why: "Ions must be free to move."
      },
      {
        q: "How many covalent bonds does carbon form in diamond?",
        options: [
          "1",
          "2",
          "3",
          "4"
        ],
        answer: 3,
        why: "Each carbon bonds to four others."
      }
    ],
    written: {
      prompt: "Explain, in terms of structure and bonding, why salt (sodium chloride) has a high melting point but water has a low one.",
      outline: "NaCl: giant ionic lattice; strong electrostatic attraction between Na⁺ and Cl⁻ in all directions; lots of energy to break. Water: simple covalent molecules; weak forces between molecules; little energy needed to separate them (covalent bonds inside not broken)."
    },
    cards: [
      [
        "Ion formed by magnesium",
        "Mg²⁺"
      ],
      [
        "Why are metals malleable?",
        "Layers of ions can slide over each other."
      ],
      [
        "Diamond vs graphite: which conducts?",
        "Graphite."
      ]
    ]
  },
  {
    id: "formulae-equations",
    grade: 10,
    title: "Formulae and equations",
    summary: "Working out formulae from ion charges, writing and balancing equations with state symbols, and writing ionic equations.",
    sections: [
      {
        title: "Writing formulae",
        body: "A compound has **no overall charge**, so the charges of its ions must balance.\n\n**Common ions:**\n\n| Positive | Negative |\n|---|---|\n| Na⁺, K⁺, H⁺, Ag⁺, NH₄⁺ (ammonium) | Cl⁻, Br⁻, I⁻, OH⁻ (hydroxide), NO₃⁻ (nitrate) |\n| Mg²⁺, Ca²⁺, Cu²⁺, Zn²⁺, Fe²⁺ | O²⁻, S²⁻, SO₄²⁻ (sulfate), CO₃²⁻ (carbonate) |\n| Al³⁺, Fe³⁺ | PO₄³⁻ (phosphate) |\n\n**Method:** write the ions, then find how many of each make the charges cancel.\n\n- Aluminium oxide: Al³⁺ and O²⁻. 2 × (+3) = +6 and 3 × (−2) = −6, so **Al₂O₃**.\n- Calcium hydroxide: Ca²⁺ and two OH⁻, so **Ca(OH)₂**. Brackets show that the whole group is doubled.\n- Ammonium sulfate: two NH₄⁺ and one SO₄²⁻, so **(NH₄)₂SO₄**.\n\nThe **Roman numeral** in a name gives the charge of a metal ion: iron(III) oxide contains Fe³⁺, so it is **Fe₂O₃**; copper(II) sulfate is **CuSO₄**.\n\nNames ending in **-ide** usually have two elements (sodium chloride); **-ate** means oxygen is also present (sodium sulfate, Na₂SO₄).\n\nSome elements exist as **molecules**: H₂, O₂, N₂, Cl₂, Br₂, I₂."
      },
      {
        title: "Balancing equations and state symbols",
        body: "Atoms are not created or destroyed in a reaction, so an equation must have the **same number of each atom** on both sides.\n\n**Rule:** you may only change the **large numbers in front** of formulae, never the small numbers inside them.\n\n**Worked example:** magnesium burns in oxygen.\n\n1. Word equation: magnesium + oxygen → magnesium oxide\n2. Formulae: Mg + O₂ → MgO (2 O on the left, 1 on the right)\n3. Put 2 in front of MgO: Mg + O₂ → 2MgO (now 2 Mg on the right)\n4. Put 2 in front of Mg: **2Mg + O₂ → 2MgO** ✓\n\n**State symbols:** **(s)** solid, **(l)** liquid, **(g)** gas, **(aq)** aqueous, meaning dissolved in water.\n\n**Worked example:** marble chips with hydrochloric acid:\n\n**CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)**\n\nCheck: Ca 1 = 1; C 1 = 1; O 3 = 1 + 2; H 2 = 2; Cl 2 = 2 ✓\n\nBalancing tip: leave elements that appear on their own (like O₂ or H₂) until last."
      },
      {
        title: "Ionic equations",
        body: "An **ionic equation** shows only the particles that actually change. Ions that stay the same in solution are **spectator ions** and are left out.\n\n**Method:**\n\n1. Write the full balanced equation with state symbols.\n2. Split every **(aq)** ionic compound into its ions.\n3. Cross out ions that appear unchanged on both sides.\n\n**Worked example: neutralisation**\nHCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)\nH⁺ + Cl⁻ + Na⁺ + OH⁻ → Na⁺ + Cl⁻ + H₂O\nNa⁺ and Cl⁻ are spectators, leaving:\n\n**H⁺(aq) + OH⁻(aq) → H₂O(l)**\n\nThis is the ionic equation for **every** acid–alkali neutralisation.\n\n**Worked example: precipitation**\nAgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)\n\n**Ag⁺(aq) + Cl⁻(aq) → AgCl(s)**\n\n**Worked example: displacement**\nZn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)\n\n**Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)**\n\nAn ionic equation must balance in **atoms and in charge**: in the last example the total charge is +2 on each side."
      }
    ],
    facts: [
      {
        name: "Writing formulae",
        note: "Choose numbers of ions so the total charge is zero; brackets around groups such as OH, NO₃, SO₄ when more than one."
      },
      {
        name: "Balancing",
        note: "Change only the numbers in front of formulae; atoms of each element must be equal on both sides."
      },
      {
        name: "State symbols",
        note: "(s) solid, (l) liquid, (g) gas, (aq) dissolved in water."
      },
      {
        name: "Neutralisation ionic equation",
        note: "H⁺(aq) + OH⁻(aq) → H₂O(l)."
      },
      {
        name: "Spectator ions",
        note: "Ions present but unchanged in a reaction; left out of the ionic equation."
      }
    ],
    quiz: [
      {
        q: "What is the formula of aluminium oxide?",
        options: [
          "AlO",
          "Al₂O₃",
          "Al₃O₂",
          "AlO₃"
        ],
        answer: 1,
        why: "2 Al³⁺ (+6) balance 3 O²⁻ (−6)."
      },
      {
        q: "What is the formula of calcium nitrate?",
        options: [
          "CaNO₃",
          "Ca₂NO₃",
          "Ca(NO₃)₂",
          "Ca₃(NO₃)₂"
        ],
        answer: 2,
        why: "Ca²⁺ needs two NO₃⁻ ions to balance its charge."
      },
      {
        q: "Which is the balanced equation for magnesium burning in oxygen?",
        options: [
          "Mg + O₂ → MgO",
          "Mg + O → MgO",
          "Mg₂ + O₂ → 2MgO",
          "2Mg + O₂ → 2MgO"
        ],
        answer: 3,
        why: "Two Mg and two O atoms on each side; oxygen exists as O₂."
      },
      {
        q: "Which state symbol shows a substance dissolved in water?",
        options: [
          "(aq)",
          "(l)",
          "(s)",
          "(w)"
        ],
        answer: 0,
        why: "(aq) stands for aqueous."
      }
    ],
    written: {
      prompt: "(a) Write the formulae of: sodium carbonate, iron(III) chloride, ammonium nitrate. (b) Write a balanced equation with state symbols for sodium carbonate solution reacting with dilute hydrochloric acid to form sodium chloride, water and carbon dioxide. (c) Write the ionic equation for the reaction of silver nitrate solution with potassium iodide solution, and name the spectator ions.",
      outline: "(a) Na₂CO₃, FeCl₃, NH₄NO₃. (b) Na₂CO₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + CO₂(g). (c) Ag⁺(aq) + I⁻(aq) → AgI(s); spectator ions K⁺ and NO₃⁻."
    },
    cards: [
      [
        "Formula of the sulfate ion",
        "SO₄²⁻"
      ],
      [
        "Formula of the ammonium ion",
        "NH₄⁺"
      ],
      [
        "What can you never change when balancing?",
        "The small numbers (subscripts) inside a formula."
      ],
      [
        "Ionic equation for neutralisation",
        "H⁺ + OH⁻ → H₂O"
      ]
    ]
  },
  {
    id: "acids-bases-salts",
    grade: 10,
    title: "Acids, bases and salts",
    summary: "What acids and bases are, the pH scale and indicators, strong and weak acids, the typical reactions of acids, and types of oxide.",
    sections: [
      {
        title: "Acids, alkalis and pH",
        body: "An **acid** produces **hydrogen ions, H⁺(aq)**, in water. Acids are **proton (H⁺) donors**. Examples: hydrochloric acid HCl, sulfuric acid H₂SO₄, nitric acid HNO₃, ethanoic acid (in vinegar), citric acid (in lemons).\n\nA **base** is a **proton acceptor**; most metal oxides and hydroxides are bases. An **alkali** is a base that **dissolves in water**, producing **hydroxide ions, OH⁻(aq)**: sodium hydroxide, potassium hydroxide, aqueous ammonia, calcium hydroxide (limewater).\n\n**The pH scale (0–14):**\n\n| pH | 0–2 | 3–6 | 7 | 8–11 | 12–14 |\n|---|---|---|---|---|---|\n| meaning | strong acid | weak acid | neutral | weak alkali | strong alkali |\n\nThe lower the pH, the higher the **concentration of H⁺ ions**.\n\n**Indicators:**\n\n| Indicator | In acid | In alkali |\n|---|---|---|\n| litmus | red | blue |\n| methyl orange | red | yellow |\n| thymolphthalein | colourless | blue |\n| universal indicator | red/orange/yellow | blue/purple |\n\nUniversal indicator gives an approximate **pH number**; a pH meter gives a more precise one."
      },
      {
        title: "Strong and weak acids; reactions of acids",
        body: "A **strong acid** is **completely ionised** in water: HCl → H⁺ + Cl⁻. A **weak acid** is only **partially ionised**: CH₃COOH ⇌ CH₃COO⁻ + H⁺. At the same concentration, a weak acid has fewer H⁺ ions, a **higher pH** and reacts **more slowly**.\n\n(*Strong* and *concentrated* are different ideas: concentration is how much acid is dissolved per dm³.)\n\n**Typical reactions of acids:**\n\n1. **acid + metal → salt + hydrogen**\n   Mg + 2HCl → MgCl₂ + H₂\n2. **acid + base (metal oxide or hydroxide) → salt + water**\n   CuO + H₂SO₄ → CuSO₄ + H₂O\n3. **acid + alkali → salt + water** (neutralisation)\n   NaOH + HCl → NaCl + H₂O\n4. **acid + carbonate → salt + water + carbon dioxide**\n   CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂\n\nHydrochloric acid makes **chlorides**, sulfuric acid makes **sulfates**, nitric acid makes **nitrates**.\n\n**Alkalis** react with **ammonium salts** on warming to give **ammonia** gas: NH₄Cl + NaOH → NaCl + H₂O + NH₃."
      },
      {
        title: "Oxides and everyday uses",
        body: "Oxides are classified by how they react:\n\n| Type | Usually | Reacts with | Examples |\n|---|---|---|---|\n| **acidic** | non-metal oxides | bases/alkalis | CO₂, SO₂, NO₂ |\n| **basic** | metal oxides | acids | CuO, CaO, MgO |\n| **amphoteric** | some metal oxides | **both** acids and bases | Al₂O₃, ZnO |\n| **neutral** | some non-metal oxides | neither | CO, NO, H₂O |\n\n**Worked example:** zinc oxide dissolves in hydrochloric acid (behaving as a base) **and** in hot sodium hydroxide solution (behaving as an acid), so it is **amphoteric**.\n\n**Everyday uses of neutralisation:**\n\n- **Acidic soils:** farmers spread **lime** (calcium oxide or calcium hydroxide) or powdered limestone to raise the pH so crops grow well.\n- **Indigestion:** antacid tablets contain bases such as magnesium hydroxide to neutralise excess stomach acid.\n- **Insect stings and toothpaste:** mild alkalis neutralise acids.\n\nWhen carbon dioxide dissolves in rainwater it makes a weak acid, so normal rain has a pH a little below 7."
      }
    ],
    facts: [
      {
        name: "Acid and base",
        note: "An acid is a proton (H⁺) donor; a base is a proton acceptor; an alkali is a soluble base giving OH⁻ ions."
      },
      {
        name: "pH scale",
        note: "Below 7 acidic, 7 neutral, above 7 alkaline; lower pH means more H⁺ ions."
      },
      {
        name: "Strong and weak acids",
        note: "Strong acids ionise completely; weak acids ionise partially."
      },
      {
        name: "Reactions of acids",
        note: "With metals: salt + hydrogen; with bases: salt + water; with carbonates: salt + water + carbon dioxide."
      },
      {
        name: "Amphoteric oxide",
        note: "Reacts with both acids and bases, e.g. Al₂O₃ and ZnO."
      }
    ],
    quiz: [
      {
        q: "What is the likely pH of a strong alkali?",
        options: [
          "1",
          "7",
          "5",
          "13"
        ],
        answer: 3,
        why: "Strong alkalis have pH 12–14."
      },
      {
        q: "What are the products when an acid reacts with a carbonate?",
        options: [
          "Salt + water + carbon dioxide",
          "Salt + hydrogen",
          "Salt + water only",
          "Oxide + hydrogen"
        ],
        answer: 0,
        why: "Carbonates fizz with acids, releasing CO₂."
      },
      {
        q: "Which ion makes a solution acidic?",
        options: [
          "OH⁻",
          "Na⁺",
          "H⁺",
          "Cl⁻"
        ],
        answer: 2,
        why: "Acids produce H⁺(aq) ions in water."
      },
      {
        q: "Which of these is an amphoteric oxide?",
        options: [
          "Sodium oxide",
          "Zinc oxide",
          "Sulfur dioxide",
          "Calcium oxide"
        ],
        answer: 1,
        why: "Zinc oxide reacts with both acids and bases."
      }
    ],
    written: {
      prompt: "Priya has two acids of the same concentration: hydrochloric acid and ethanoic acid. (a) Explain the difference between a strong acid and a weak acid, with an equation for each. (b) Predict and explain two differences she would see when equal pieces of magnesium are added to each acid. (c) Write a balanced equation for magnesium reacting with hydrochloric acid.",
      outline: "(a) Strong: completely ionised, HCl → H⁺ + Cl⁻; weak: partially ionised, CH₃COOH ⇌ CH₃COO⁻ + H⁺. (b) Ethanoic acid has a higher pH (about 3 vs 1) and the magnesium fizzes more slowly, because there is a lower concentration of H⁺ ions; the same total volume of hydrogen eventually (same amount of acid). (c) Mg + 2HCl → MgCl₂ + H₂."
    },
    cards: [
      [
        "Acid (Brønsted definition)",
        "A proton (H⁺) donor."
      ],
      [
        "Acid + metal →",
        "Salt + hydrogen."
      ],
      [
        "Methyl orange in acid",
        "Red."
      ],
      [
        "Why add lime to soil?",
        "To neutralise acidity and raise the pH."
      ]
    ]
  },
  {
    id: "making-salts",
    grade: 10,
    title: "Preparing salts",
    summary: "Solubility rules and the three methods for preparing pure salts: excess solid, titration and precipitation.",
    sections: [
      {
        title: "Solubility rules and choosing a method",
        body: "A **salt** forms when the H⁺ of an acid is replaced by a metal ion or ammonium ion. The method for making it depends on **whether the salt is soluble**.\n\n**Solubility rules:**\n\n| Always soluble | Exceptions |\n|---|---|\n| all **sodium, potassium and ammonium** salts | none |\n| all **nitrates** | none |\n| most **chlorides** | silver chloride, lead(II) chloride |\n| most **sulfates** | barium sulfate, calcium sulfate, lead(II) sulfate |\n\n| Usually insoluble | Exceptions |\n|---|---|\n| **carbonates** | sodium, potassium, ammonium carbonate |\n| **hydroxides** | sodium, potassium hydroxide (calcium hydroxide slightly soluble) |\n\n**Choosing the method:**\n\n1. Is the salt **insoluble**? → **precipitation**.\n2. Is it a **sodium, potassium or ammonium** salt? → **titration** (acid + alkali).\n3. Otherwise → **acid + excess insoluble solid** (metal, metal oxide, hydroxide or carbonate).\n\n**Hydrated** salts contain **water of crystallisation** in their crystals: blue copper(II) sulfate is CuSO₄·5H₂O. Heating drives off the water and leaves white anhydrous CuSO₄."
      },
      {
        title: "Method 1: acid + excess insoluble solid",
        body: "Used for soluble salts of metals such as copper, zinc, magnesium and iron.\n\n**Example: copper(II) sulfate from copper(II) oxide**\n\nCuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l)\n\n1. Warm some dilute sulfuric acid in a beaker.\n2. Add copper(II) oxide a spatula at a time, stirring, until **no more dissolves** and some black solid remains. Using **excess** makes sure **all the acid is used up**, so the salt is not contaminated with acid.\n3. **Filter** to remove the excess copper(II) oxide. The filtrate is blue copper(II) sulfate solution.\n4. Heat the filtrate gently to **evaporate** some water until it is **saturated** (crystals form on a cold glass rod).\n5. Leave to **cool and crystallise**.\n6. Filter off the crystals, wash with a little cold distilled water, and dry between filter papers.\n\nWith a **carbonate** (for example zinc carbonate), you know you have added excess when the **fizzing stops**. With a **metal** (for example magnesium), excess is shown when bubbles of hydrogen stop and metal remains.\n\nYou must not heat the solution to dryness: this would destroy the water of crystallisation and the crystals would be powdery."
      },
      {
        title: "Method 2: titration; Method 3: precipitation",
        body: "**Titration** (for sodium, potassium and ammonium salts). Both reactants are soluble, so an excess could not be filtered off; instead you find the **exact** volumes.\n\n**Example: sodium chloride.** HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)\n\n1. Pipette 25.0 cm³ of sodium hydroxide into a conical flask; add a few drops of indicator (methyl orange).\n2. Add hydrochloric acid from a **burette** until the indicator **just** changes colour. Record the volume.\n3. Repeat with **the same volumes but no indicator**.\n4. Evaporate and crystallise.\n\n**Precipitation** (for insoluble salts). Mix **two soluble salts** that each provide one ion of the insoluble salt.\n\n**Example: barium sulfate.** BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)\nIonic equation: **Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)**\n\n1. Mix the two solutions; a white **precipitate** forms.\n2. **Filter** to collect the solid.\n3. **Wash** it with distilled water to remove the soluble sodium chloride.\n4. **Dry** it in a warm oven.\n\nSilver chloride is made the same way from silver nitrate and sodium chloride."
      }
    ],
    facts: [
      {
        name: "Soluble salts",
        note: "All sodium, potassium, ammonium salts and all nitrates are soluble."
      },
      {
        name: "Insoluble salts",
        note: "Silver chloride, barium sulfate, calcium sulfate, lead(II) chloride and sulfate; most carbonates."
      },
      {
        name: "Excess solid method",
        note: "For soluble salts of other metals: excess insoluble base, carbonate or metal, filter, crystallise."
      },
      {
        name: "Titration method",
        note: "For sodium, potassium and ammonium salts: find exact volumes with an indicator, repeat without it."
      },
      {
        name: "Precipitation method",
        note: "For insoluble salts: mix two soluble salts, filter, wash, dry."
      }
    ],
    quiz: [
      {
        q: "Which of these salts is insoluble in water?",
        options: [
          "Sodium chloride",
          "Barium sulfate",
          "Potassium nitrate",
          "Ammonium chloride"
        ],
        answer: 1,
        why: "Barium sulfate is one of the insoluble sulfates."
      },
      {
        q: "Which method is best for making potassium nitrate?",
        options: [
          "Precipitation",
          "Excess insoluble base, then filter",
          "Titration of nitric acid with potassium hydroxide",
          "Fractional distillation"
        ],
        answer: 2,
        why: "Potassium salts are made by titration: both reactants are soluble."
      },
      {
        q: "Why is excess copper(II) oxide added to sulfuric acid when making copper(II) sulfate?",
        options: [
          "To make sure all the acid is used up",
          "To make the solution alkaline",
          "To produce hydrogen",
          "To make the copper(II) oxide dissolve faster"
        ],
        answer: 0,
        why: "Excess solid reacts all the acid and is then easily filtered off."
      },
      {
        q: "Which salt forms when zinc reacts with hydrochloric acid?",
        options: [
          "Zinc chlorate",
          "Zinc sulfate",
          "Zinc oxide",
          "Zinc chloride"
        ],
        answer: 3,
        why: "Hydrochloric acid makes chlorides: Zn + 2HCl → ZnCl₂ + H₂."
      }
    ],
    written: {
      prompt: "Kavi wants to make pure, dry crystals of magnesium sulfate from magnesium oxide and dilute sulfuric acid. (a) Write a balanced equation with state symbols. (b) Describe the method step by step, explaining why each step is done. (c) Explain why this method could not be used to make barium sulfate, and name a pair of solutions that could be used instead.",
      outline: "(a) MgO(s) + H₂SO₄(aq) → MgSO₄(aq) + H₂O(l). (b) Warm acid; add MgO until excess remains (all acid used); filter to remove excess MgO; evaporate filtrate to saturation (crystals on cold rod); cool to crystallise; filter, wash with a little cold water, dry between filter papers. (c) Barium sulfate is insoluble, so it would not dissolve and could not be separated from excess solid; use precipitation, e.g. barium chloride (or nitrate) solution + sodium sulfate solution (or dilute sulfuric acid), then filter, wash and dry."
    },
    cards: [
      [
        "Which salts are always soluble?",
        "Sodium, potassium, ammonium salts and all nitrates."
      ],
      [
        "How do you make an insoluble salt?",
        "Precipitation: mix two soluble salts, filter, wash, dry."
      ],
      [
        "Why repeat a titration without indicator?",
        "So the salt is not contaminated by the indicator."
      ],
      [
        "Formula of hydrated copper(II) sulfate",
        "CuSO₄·5H₂O"
      ]
    ]
  },
  {
    id: "qualitative-analysis",
    grade: 10,
    title: "Tests for ions and gases",
    summary: "How to identify common cations, anions and gases using precipitate colours, flame tests and simple gas tests.",
    sections: [
      {
        title: "Testing for cations",
        body: "Add **aqueous sodium hydroxide** (a few drops, then excess), and separately **aqueous ammonia**.\n\n| Cation | NaOH(aq) | NH₃(aq) |\n|---|---|---|\n| **Cu²⁺** | light blue ppt, insoluble in excess | light blue ppt, dissolves in excess giving a **dark blue** solution |\n| **Fe²⁺** | **green** ppt, insoluble in excess | green ppt, insoluble |\n| **Fe³⁺** | **red-brown** ppt, insoluble in excess | red-brown ppt, insoluble |\n| **Zn²⁺** | white ppt, **dissolves** in excess | white ppt, **dissolves** in excess |\n| **Al³⁺** | white ppt, **dissolves** in excess | white ppt, **insoluble** in excess |\n| **Ca²⁺** | white ppt, insoluble in excess | no ppt (or very slight) |\n| **NH₄⁺** | no ppt; **ammonia** given off on warming | – |\n\n(ppt = precipitate.) The precipitates are metal **hydroxides**, e.g. Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s).\n\n**Telling Zn²⁺ and Al³⁺ apart:** both give white precipitates that dissolve in excess NaOH, but only the **zinc** hydroxide also dissolves in excess **ammonia**.\n\n**Flame tests:** dip a clean wire loop into the solid and hold it in a blue Bunsen flame.\n\n| Li⁺ | Na⁺ | K⁺ | Ca²⁺ | Ba²⁺ | Cu²⁺ |\n|---|---|---|---|---|---|\n| red | yellow | lilac | orange-red | light green | blue-green |"
      },
      {
        title: "Testing for anions",
        body: "| Anion | Test | Positive result |\n|---|---|---|\n| **carbonate** CO₃²⁻ | add dilute acid | **fizzing**; gas turns **limewater milky** (CO₂) |\n| **chloride** Cl⁻ | acidify with dilute **nitric acid**, add **silver nitrate** | **white** ppt (AgCl) |\n| **bromide** Br⁻ | same | **cream** ppt (AgBr) |\n| **iodide** I⁻ | same | **yellow** ppt (AgI) |\n| **sulfate** SO₄²⁻ | acidify with dilute nitric acid, add **barium nitrate** (or chloride) | **white** ppt (BaSO₄) |\n| **sulfite** SO₃²⁻ | add acidified **potassium manganate(VII)** | purple → **colourless** |\n| **nitrate** NO₃⁻ | add NaOH(aq) and **aluminium foil**, warm | **ammonia** given off (damp red litmus turns blue) |\n\n**Why acidify first?** The acid removes **carbonate** ions, which would also give a white precipitate with silver or barium ions and give a false positive. Use **nitric** acid, not hydrochloric (which adds Cl⁻) or sulfuric (which adds SO₄²⁻).\n\n**Ionic equations:**\n\n- Ag⁺(aq) + Cl⁻(aq) → AgCl(s)\n- Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)"
      },
      {
        title: "Testing for gases",
        body: "| Gas | Test | Result |\n|---|---|---|\n| **hydrogen** H₂ | lighted splint | **squeaky pop** |\n| **oxygen** O₂ | glowing splint | **relights** |\n| **carbon dioxide** CO₂ | bubble through limewater | limewater turns **milky** |\n| **ammonia** NH₃ | damp **red** litmus paper | turns **blue** |\n| **chlorine** Cl₂ | damp litmus paper | **bleached** (blue litmus turns red first) |\n| **sulfur dioxide** SO₂ | acidified potassium manganate(VII) | purple → **colourless** |\n\n**Worked example of an analysis:** solution X gives a **green** precipitate with NaOH(aq) that does not dissolve in excess. After acidifying with nitric acid, barium nitrate gives a **white** precipitate. So X contains **Fe²⁺** and **SO₄²⁻**: it is **iron(II) sulfate**, FeSO₄.\n\n**Tips for exam answers:**\n\n- Give **both** the test and the result, with the **colour**.\n- Say *precipitate*, not just *goes white*.\n- Say what happens **in excess** for cation tests.\n- For litmus, always say **damp** litmus paper: gases only affect it once they dissolve in water."
      }
    ],
    facts: [
      {
        name: "Cation tests with NaOH(aq)",
        note: "Cu²⁺ light blue; Fe²⁺ green; Fe³⁺ red-brown; Zn²⁺ and Al³⁺ white, soluble in excess; Ca²⁺ white, insoluble."
      },
      {
        name: "Zn²⁺ vs Al³⁺",
        note: "Zinc hydroxide dissolves in excess ammonia; aluminium hydroxide does not."
      },
      {
        name: "Halide tests",
        note: "Acidify with nitric acid, add silver nitrate: chloride white, bromide cream, iodide yellow."
      },
      {
        name: "Sulfate test",
        note: "Acidify with nitric acid, add barium nitrate: white precipitate."
      },
      {
        name: "Gas tests",
        note: "H₂ squeaky pop; O₂ relights glowing splint; CO₂ limewater milky; NH₃ damp red litmus blue; Cl₂ bleaches damp litmus."
      }
    ],
    quiz: [
      {
        q: "Which gas relights a glowing splint?",
        options: [
          "Hydrogen",
          "Carbon dioxide",
          "Oxygen",
          "Ammonia"
        ],
        answer: 2,
        why: "Oxygen supports combustion."
      },
      {
        q: "Aqueous sodium hydroxide gives a red-brown precipitate. Which ion is present?",
        options: [
          "Fe³⁺",
          "Cu²⁺",
          "Fe²⁺",
          "Zn²⁺"
        ],
        answer: 0,
        why: "Iron(III) hydroxide is red-brown."
      },
      {
        q: "Acidified silver nitrate gives a yellow precipitate. Which ion is present?",
        options: [
          "Chloride",
          "Bromide",
          "Sulfate",
          "Iodide"
        ],
        answer: 3,
        why: "Silver iodide is yellow; chloride gives white and bromide cream."
      },
      {
        q: "A white precipitate forms with both NaOH(aq) and NH₃(aq), and dissolves in excess of each. Which ion is present?",
        options: [
          "Al³⁺",
          "Zn²⁺",
          "Ca²⁺",
          "Cu²⁺"
        ],
        answer: 1,
        why: "Only zinc hydroxide dissolves in excess of both reagents."
      }
    ],
    written: {
      prompt: "Mila tests a white solid Y. (a) A flame test gives a lilac flame. (b) Dilute nitric acid is added: there is no fizzing. Silver nitrate is then added and a white precipitate forms. Identify Y, explaining what each result shows. Write an ionic equation for the precipitate. (c) Describe a test to show that a gas given off in another experiment is ammonia.",
      outline: "(a) Lilac flame: K⁺ ions. (b) No fizzing: no carbonate; white precipitate with acidified silver nitrate: Cl⁻ ions; Y is potassium chloride, KCl. Ag⁺(aq) + Cl⁻(aq) → AgCl(s). (c) Hold damp red litmus paper in the gas: it turns blue (ammonia is the only common alkaline gas)."
    },
    cards: [
      [
        "Test for carbon dioxide",
        "Limewater turns milky."
      ],
      [
        "Colour of Cu(OH)₂ precipitate",
        "Light blue."
      ],
      [
        "Flame colour of sodium",
        "Yellow."
      ],
      [
        "Why acidify with nitric acid before the chloride test?",
        "To remove carbonate, which would also give a precipitate."
      ]
    ]
  },
  {
    id: "periodic-trends",
    grade: 10,
    title: "Groups I, VII and the transition elements",
    summary: "Trends in the Periodic Table: the alkali metals, the halogens and displacement, the transition elements and the noble gases.",
    sections: [
      {
        title: "Group I: the alkali metals",
        body: "Lithium, sodium, potassium, rubidium, caesium. Each atom has **one electron** in its outer shell, which it loses to form a **1+ ion**.\n\n**Properties:** soft (cut with a knife), shiny when freshly cut but tarnish quickly, **low density** (Li, Na, K float on water), low melting points. They are stored under **oil** to keep air and water away.\n\n**Reaction with water:** metal + water → metal hydroxide + hydrogen\n\n**2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)**\n\nThe solution is **alkaline**, which gives the group its name.\n\n| Metal | With cold water |\n|---|---|\n| lithium | fizzes steadily |\n| sodium | melts into a ball, whizzes about |\n| potassium | melts, catches fire with a **lilac** flame |\n\n**Trends down the group:**\n\n- **Reactivity increases**: the outer electron is **further from the nucleus** and more **shielded** by inner shells, so it is lost more easily.\n- Melting point **decreases**; density generally increases.\n\nSo rubidium would react even more violently than potassium, and has a lower melting point."
      },
      {
        title: "Group VII: the halogens",
        body: "Fluorine, chlorine, bromine, iodine, astatine. Each atom has **seven outer electrons** and gains one to form a **1− ion** (halide). The elements exist as **diatomic molecules**: Cl₂, Br₂, I₂.\n\n| Halogen | State at room temperature | Colour |\n|---|---|---|\n| chlorine | gas | pale yellow-green |\n| bromine | liquid | red-brown |\n| iodine | solid | grey-black (purple vapour) |\n\n**Trends down the group:** melting and boiling points and **colour depth increase**; **reactivity decreases**, because the extra electron is gained less easily when the outer shell is further from the nucleus.\n\n**Displacement reactions:** a **more reactive** halogen displaces a **less reactive** one from a solution of its salt.\n\n- Chlorine water + potassium bromide: solution turns **orange-brown** as bromine forms.\n  **Cl₂ + 2KBr → 2KCl + Br₂**\n- Bromine water + potassium iodide: solution turns **brown** (iodine).\n- Iodine + potassium chloride: **no reaction**, since iodine is less reactive.\n\nIonic equation: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Chlorine is used to kill bacteria in drinking water and swimming pools."
      },
      {
        title: "Transition elements and noble gases",
        body: "The **transition elements** form the central block (iron, copper, nickel, chromium, manganese, etc.).\n\n**Compared with Group I metals, they have:**\n\n- **high** densities and **high** melting points\n- **coloured compounds** (copper(II) salts blue, iron(II) green, iron(III) yellow-brown)\n- **variable oxidation states** (Fe²⁺ and Fe³⁺; Cu⁺ and Cu²⁺)\n- frequent use as **catalysts**, either as elements or compounds (iron in the Haber process; nickel in hardening vegetable oils)\n\nThey are strong and useful as building materials and in alloys.\n\n**Group VIII (or 0): noble gases**: helium, neon, argon, krypton, xenon. They have a **full outer shell**, so they are **unreactive** and exist as single atoms (monatomic).\n\n- **Helium**: low density, non-flammable: balloons and airships.\n- **Argon**: inert atmosphere in filament lamps and for welding.\n- **Neon**: advertising signs.\n\n**Across a period** (left to right) elements change from **metals** to **non-metals**, and their oxides change from basic to acidic. The **group number** equals the number of outer electrons, and the **period number** equals the number of occupied shells."
      }
    ],
    facts: [
      {
        name: "Group I trend",
        note: "Reactivity increases down the group; melting point decreases."
      },
      {
        name: "Group I + water",
        note: "Metal + water → metal hydroxide + hydrogen, e.g. 2K + 2H₂O → 2KOH + H₂."
      },
      {
        name: "Group VII trend",
        note: "Reactivity decreases down the group; colour darkens and melting point rises."
      },
      {
        name: "Halogen displacement",
        note: "A more reactive halogen displaces a less reactive one from its salt: Cl₂ + 2KBr → 2KCl + Br₂."
      },
      {
        name: "Transition elements",
        note: "High density and melting point, coloured compounds, variable oxidation states, catalysts."
      }
    ],
    quiz: [
      {
        q: "Which Group I metal is the most reactive of these?",
        options: [
          "Lithium",
          "Potassium",
          "Sodium",
          "They react equally"
        ],
        answer: 1,
        why: "Reactivity increases down Group I, and potassium is lowest of the three."
      },
      {
        q: "What is seen when chlorine water is added to potassium bromide solution?",
        options: [
          "No reaction",
          "A white precipitate forms",
          "The solution turns purple",
          "The solution turns orange-brown as bromine forms"
        ],
        answer: 3,
        why: "Chlorine is more reactive and displaces bromine."
      },
      {
        q: "Which is a typical property of transition elements?",
        options: [
          "They form coloured compounds",
          "They have low densities",
          "They react violently with cold water",
          "They have very low melting points"
        ],
        answer: 0,
        why: "Coloured compounds are typical; the other properties fit Group I."
      },
      {
        q: "What are the products when sodium reacts with water?",
        options: [
          "Sodium oxide and hydrogen",
          "Sodium hydroxide and oxygen",
          "Sodium hydroxide and hydrogen",
          "Sodium chloride and water"
        ],
        answer: 2,
        why: "2Na + 2H₂O → 2NaOH + H₂."
      }
    ],
    written: {
      prompt: "(a) Write a balanced equation for potassium reacting with water and describe two things you would see. (b) Explain why potassium is more reactive than sodium. (c) Predict the state and colour of astatine at room temperature and whether it would displace iodine from potassium iodide. (d) Write the equation for chlorine reacting with potassium iodide and state the colour change.",
      outline: "(a) 2K + 2H₂O → 2KOH + H₂; floats, melts into a ball, moves about, fizzes, lilac flame (any two). (b) Potassium's outer electron is further from the nucleus with more shielding, so it is lost more easily. (c) Black (very dark) solid; no, it is less reactive than iodine. (d) Cl₂ + 2KI → 2KCl + I₂; colourless to brown."
    },
    cards: [
      [
        "Why are Group I metals stored under oil?",
        "To stop them reacting with air and water."
      ],
      [
        "Colour of bromine",
        "Red-brown liquid."
      ],
      [
        "Trend in reactivity down Group VII",
        "Decreases."
      ],
      [
        "Why are noble gases unreactive?",
        "They have a full outer shell of electrons."
      ]
    ]
  },
  {
    id: "metals-g10",
    grade: 10,
    title: "Metals and extraction",
    summary: "Properties of metals and alloys, the reactivity series, extracting iron and aluminium, and preventing rusting.",
    sections: [
      {
        title: "Properties, alloys and the reactivity series",
        body: "**Metals** are good conductors of heat and electricity, **malleable** and **ductile**, shiny, and usually have high melting points. Their oxides are basic.\n\nAn **alloy** is a mixture of a metal with other elements. The different-sized atoms disrupt the regular layers so they **slide less easily**, making alloys **harder and stronger**.\n\n| Alloy | Made of | Use |\n|---|---|---|\n| brass | copper + zinc | musical instruments, door fittings |\n| stainless steel | iron + chromium, nickel | cutlery, sinks |\n| mild steel | iron + a little carbon | car bodies, building frames |\n\n**Reactivity series** (most reactive first):\n\n**K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au**\n\n- K, Na, Ca react with **cold water**; Mg reacts slowly with cold water but quickly with **steam**; Zn and Fe react with steam.\n- Metals **above hydrogen** react with dilute acids to give hydrogen; copper, silver and gold do not.\n\n**Displacement:** a more reactive metal displaces a less reactive one from its compounds.\nFe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s): the iron nail becomes coated with pink-brown copper and the blue solution fades to pale green."
      },
      {
        title: "Extracting iron and aluminium",
        body: "How a metal is extracted depends on its **position in the reactivity series**:\n\n- **below carbon** (zinc, iron, copper): reduce the oxide by heating with **carbon** (coke)\n- **above carbon** (aluminium and above): **electrolysis** of the molten compound, which needs a lot of electricity\n- **very unreactive** (gold): found as the metal itself\n\n**The blast furnace (iron)**: raw materials are **iron ore (hematite, Fe₂O₃)**, **coke** (carbon), **limestone** and **hot air**.\n\n1. Coke burns, heating the furnace: **C + O₂ → CO₂**\n2. Carbon dioxide is reduced to carbon monoxide: **CO₂ + C → 2CO**\n3. Carbon monoxide **reduces** the iron ore: **Fe₂O₃ + 3CO → 2Fe + 3CO₂**\n4. Limestone decomposes (CaCO₃ → CaO + CO₂), and calcium oxide removes the acidic sandy impurity silicon dioxide as **slag**: **CaO + SiO₂ → CaSiO₃**\n\nMolten iron sinks to the bottom; slag floats on top. Both are tapped off.\n\n**Aluminium** is extracted from **bauxite** (impure aluminium oxide). Purified aluminium oxide is dissolved in molten **cryolite** to lower the operating temperature, then electrolysed. Aluminium forms at the cathode: Al³⁺ + 3e⁻ → Al."
      },
      {
        title: "Corrosion and its prevention",
        body: "**Rusting** is the corrosion of **iron and steel**. It needs **both oxygen (air) and water**. Salt water, as near the coast in Mauritius, makes it happen **faster**.\n\niron + oxygen + water → hydrated iron(III) oxide (rust)\n\nRust is flaky and falls off, exposing fresh iron underneath, so the metal is gradually eaten away.\n\n**Barrier methods** keep out air and water:\n\n- painting (bridges, gates)\n- oiling or greasing (bicycle chains, machine parts)\n- coating with plastic (fridge shelves, garden wire)\n\n**Sacrificial protection:** a **more reactive** metal is attached to the iron. It corrodes **instead of** the iron, because it loses electrons more readily.\n\n- **Galvanising**: coating iron with **zinc** (roofing sheets, buckets). Even if scratched, the zinc still protects the iron.\n- Blocks of zinc or magnesium are bolted to ships' hulls and pipelines.\n\n**Aluminium** seems unreactive because it is covered by a thin, tough layer of **aluminium oxide** that stops further reaction. This is why it is used for window frames and drink cans.\n\n**Recycling metals** saves ores and energy, and reduces mining and waste."
      }
    ],
    facts: [
      {
        name: "Reactivity series",
        note: "K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au."
      },
      {
        name: "Extraction method",
        note: "Metals below carbon: reduction with carbon; above carbon: electrolysis of the molten compound."
      },
      {
        name: "Blast furnace equations",
        note: "C + O₂ → CO₂; CO₂ + C → 2CO; Fe₂O₃ + 3CO → 2Fe + 3CO₂; CaO + SiO₂ → CaSiO₃ (slag)."
      },
      {
        name: "Rusting",
        note: "Iron needs both oxygen and water to rust; salt speeds it up."
      },
      {
        name: "Sacrificial protection",
        note: "A more reactive metal (zinc in galvanising) corrodes instead of the iron."
      }
    ],
    quiz: [
      {
        q: "Which metal is extracted by electrolysis rather than by heating with carbon?",
        options: [
          "Iron",
          "Aluminium",
          "Zinc",
          "Copper"
        ],
        answer: 1,
        why: "Aluminium is above carbon in the reactivity series."
      },
      {
        q: "What happens when an iron nail is placed in copper(II) sulfate solution?",
        options: [
          "No reaction",
          "Hydrogen is given off",
          "Copper(II) oxide forms",
          "Iron(II) sulfate and copper form"
        ],
        answer: 3,
        why: "Iron is more reactive than copper, so it displaces it."
      },
      {
        q: "What is the purpose of limestone in the blast furnace?",
        options: [
          "To remove silica impurities as slag",
          "To reduce the iron oxide",
          "To provide heat",
          "To turn iron into steel"
        ],
        answer: 0,
        why: "Calcium oxide from limestone reacts with silicon dioxide to form slag."
      },
      {
        q: "What is galvanising?",
        options: [
          "Painting iron",
          "Coating iron with tin",
          "Coating iron with zinc",
          "Mixing iron with carbon"
        ],
        answer: 2,
        why: "Zinc gives a barrier and sacrificial protection."
      }
    ],
    written: {
      prompt: "(a) Describe how iron is extracted from hematite in the blast furnace. Include equations for the production of carbon monoxide, the reduction of the ore, and the removal of impurities. (b) Explain why aluminium cannot be extracted in this way. (c) Explain why galvanised iron roofing sheets do not rust even when scratched.",
      outline: "(a) Coke burns: C + O₂ → CO₂ (heat); CO₂ + C → 2CO; Fe₂O₃ + 3CO → 2Fe + 3CO₂ (CO is the reducing agent); limestone: CaCO₃ → CaO + CO₂, CaO + SiO₂ → CaSiO₃ (slag); molten iron collects at the bottom, slag floats. (b) Aluminium is more reactive than carbon, so carbon cannot remove oxygen from aluminium oxide; electrolysis of alumina in molten cryolite is used. (c) Zinc is more reactive than iron, so it corrodes (loses electrons) instead of iron: sacrificial protection."
    },
    cards: [
      [
        "What is an alloy?",
        "A mixture of a metal with other elements (e.g. brass, steel)."
      ],
      [
        "Reducing agent in the blast furnace",
        "Carbon monoxide."
      ],
      [
        "Two conditions needed for rusting",
        "Oxygen and water."
      ],
      [
        "Why are alloys harder than pure metals?",
        "Different-sized atoms stop the layers sliding easily."
      ]
    ]
  },
  {
    id: "redox-g10",
    grade: 10,
    title: "Oxidation and reduction",
    summary: "Redox defined by oxygen, by electrons and by oxidation number; oxidising and reducing agents; and tests for them.",
    sections: [
      {
        title: "Three ways to define redox",
        body: "**Oxidation** and **reduction** always happen together, so these are called **redox** reactions.\n\n| | Oxidation | Reduction |\n|---|---|---|\n| oxygen | **gain** of oxygen | **loss** of oxygen |\n| electrons | **loss** of electrons | **gain** of electrons |\n| oxidation number | **increase** | **decrease** |\n\nMemory aid: **OIL RIG** = **O**xidation **I**s **L**oss, **R**eduction **I**s **G**ain (of electrons).\n\n**Example by oxygen:** CuO + H₂ → Cu + H₂O. Copper(II) oxide **loses** oxygen (reduced); hydrogen **gains** oxygen (oxidised).\n\n**Example by electrons:** Mg + Cu²⁺ → Mg²⁺ + Cu\n\n- Half-equation: Mg → Mg²⁺ + 2e⁻ (magnesium **loses** electrons: **oxidised**)\n- Half-equation: Cu²⁺ + 2e⁻ → Cu (copper ions **gain** electrons: **reduced**)\n\nAdding the two half-equations gives the full ionic equation; the electrons cancel.\n\nThe electron definition is the most useful, because it also covers reactions with no oxygen at all, such as metals burning in chlorine: 2Na + Cl₂ → 2NaCl (sodium is oxidised to Na⁺, chlorine reduced to Cl⁻)."
      },
      {
        title: "Oxidation numbers",
        body: "An **oxidation number** shows how many electrons an atom has lost (+) or gained (−) compared with the element.\n\n**Rules:**\n\n1. An uncombined element has oxidation number **0** (Fe, O₂, Cl₂).\n2. A simple ion: the oxidation number equals its **charge** (Na⁺ = +1, O²⁻ = −2).\n3. In compounds, **oxygen** is usually **−2** and **hydrogen** **+1**.\n4. The oxidation numbers in a compound add up to **zero**; in an ion they add up to the ion's charge.\n\n**Worked examples:**\n\n- S in SO₂: x + 2(−2) = 0, so **x = +4**\n- S in SO₄²⁻: x + 4(−2) = −2, so **x = +6**\n- Mn in MnO₄⁻: x + 4(−2) = −1, so **x = +7**\n\nThis is why we write **iron(III) oxide**: iron has oxidation number +3. **Manganate(VII)** contains manganese at +7.\n\n**Using them:** in Fe₂O₃ + 3CO → 2Fe + 3CO₂, iron goes from **+3 to 0** (reduced) and carbon from **+2 to +4** (oxidised)."
      },
      {
        title: "Oxidising and reducing agents",
        body: "An **oxidising agent** oxidises another substance, and is **itself reduced** (it gains electrons).\nA **reducing agent** reduces another substance, and is **itself oxidised** (it loses electrons).\n\nIn Mg + Cu²⁺ → Mg²⁺ + Cu: **Cu²⁺** is the oxidising agent; **Mg** is the reducing agent.\n\n**Common examples:**\n\n| Oxidising agents | Reducing agents |\n|---|---|\n| oxygen, chlorine | hydrogen, carbon, carbon monoxide |\n| acidified potassium manganate(VII) | reactive metals |\n| | potassium iodide |\n\n**Laboratory tests:**\n\n- **Acidified potassium manganate(VII)** turns from **purple to colourless** when a **reducing agent** is added (MnO₄⁻ is reduced).\n- **Potassium iodide** solution turns from **colourless to brown** when an **oxidising agent** is added (I⁻ is oxidised to I₂).\n\n**Worked example:** chlorine + potassium iodide.\nCl₂ + 2I⁻ → 2Cl⁻ + I₂\nChlorine: 0 → −1 (reduced; it is the oxidising agent). Iodine: −1 → 0 (oxidised; iodide is the reducing agent). The solution turns brown.\n\nRusting, respiration and combustion are all everyday redox reactions."
      }
    ],
    facts: [
      {
        name: "Oxidation",
        note: "Gain of oxygen, loss of electrons, increase in oxidation number."
      },
      {
        name: "Reduction",
        note: "Loss of oxygen, gain of electrons, decrease in oxidation number."
      },
      {
        name: "OIL RIG",
        note: "Oxidation Is Loss, Reduction Is Gain (of electrons)."
      },
      {
        name: "Oxidation number rules",
        note: "Elements 0; ions = charge; O usually −2, H +1; sum to zero in a compound or to the charge in an ion."
      },
      {
        name: "Redox tests",
        note: "Acidified KMnO₄ purple → colourless shows a reducing agent; KI colourless → brown shows an oxidising agent."
      }
    ],
    quiz: [
      {
        q: "In Mg + Cu²⁺ → Mg²⁺ + Cu, which substance is oxidised?",
        options: [
          "Cu²⁺",
          "Mg",
          "Cu",
          "Mg²⁺"
        ],
        answer: 1,
        why: "Magnesium loses two electrons to become Mg²⁺."
      },
      {
        q: "What is the oxidation number of sulfur in SO₂?",
        options: [
          "+4",
          "+2",
          "−2",
          "+6"
        ],
        answer: 0,
        why: "x + 2(−2) = 0, so x = +4."
      },
      {
        q: "Reduction is:",
        options: [
          "loss of electrons",
          "gain of oxygen",
          "an increase in oxidation number",
          "gain of electrons"
        ],
        answer: 3,
        why: "RIG: Reduction Is Gain of electrons."
      },
      {
        q: "A substance turns acidified potassium manganate(VII) from purple to colourless. The substance is:",
        options: [
          "an oxidising agent",
          "an acid",
          "a reducing agent",
          "a noble gas"
        ],
        answer: 2,
        why: "It reduces the manganate(VII) ions, so it is a reducing agent."
      }
    ],
    written: {
      prompt: "Bromine water is added to potassium iodide solution. (a) Write a balanced equation and the ionic equation. (b) Write the two half-equations. (c) Use oxidation numbers to show which element is oxidised and which is reduced. (d) Name the oxidising agent and describe the colour change.",
      outline: "(a) Br₂ + 2KI → 2KBr + I₂; Br₂ + 2I⁻ → 2Br⁻ + I₂. (b) 2I⁻ → I₂ + 2e⁻; Br₂ + 2e⁻ → 2Br⁻. (c) Iodine −1 → 0: oxidised; bromine 0 → −1: reduced. (d) Bromine is the oxidising agent; the solution goes from colourless (pale orange as bromine is added) to brown as iodine forms."
    },
    cards: [
      [
        "OIL RIG",
        "Oxidation Is Loss, Reduction Is Gain (of electrons)."
      ],
      [
        "Oxidation number of an uncombined element",
        "0"
      ],
      [
        "An oxidising agent is itself…",
        "reduced (it gains electrons)."
      ],
      [
        "Test for a reducing agent",
        "Acidified KMnO₄ turns from purple to colourless."
      ]
    ]
  },
  {
    id: "air-water",
    grade: 10,
    title: "Air and water",
    summary: "The composition of clean air, air pollutants and their effects, greenhouse gases, tests for water and how drinking water is treated.",
    sections: [
      {
        title: "Clean air and pollutants",
        body: "**Clean, dry air** is roughly:\n\n| Gas | % by volume |\n|---|---|\n| nitrogen | 78 |\n| oxygen | 21 |\n| argon (noble gases) | about 0.9 |\n| carbon dioxide | about 0.04 |\n\nAir also contains varying amounts of water vapour.\n\n**Pollutants:**\n\n| Pollutant | Source | Effect |\n|---|---|---|\n| **carbon monoxide** CO | **incomplete combustion** of fuels | toxic: combines with haemoglobin, so blood carries less oxygen |\n| **sulfur dioxide** SO₂ | burning fuels containing sulfur | **acid rain**; breathing problems |\n| **oxides of nitrogen** NOₓ | car engines (N₂ and O₂ react at high temperature) | **acid rain**; photochemical smog; breathing problems |\n| **particulates** | diesel engines, burning | lung damage |\n\n**Acid rain** damages limestone buildings and statues, harms aquatic life and leaches nutrients from soils.\n\n**Reducing pollution:**\n\n- **Catalytic converters** in car exhausts: **2CO + 2NO → 2CO₂ + N₂**\n- **Flue gas desulfurisation** in power stations: calcium oxide or calcium carbonate removes SO₂.\n- Using low-sulfur fuels and public transport."
      },
      {
        title: "Greenhouse gases and climate change",
        body: "**Carbon dioxide** and **methane** are **greenhouse gases**. They absorb infrared radiation given off by the Earth's surface and re-emit it, keeping the lower atmosphere warmer.\n\n**Sources:**\n\n- **CO₂**: burning fossil fuels (power stations, vehicles), deforestation\n- **Methane**: cattle and other livestock, rice paddies, decay of waste in landfill sites\n\nIncreasing amounts of these gases are linked to **global warming** and **climate change**: rising sea levels (a serious concern for island nations such as Mauritius), more intense storms, coral bleaching and changes to rainfall.\n\n**Ways to reduce CO₂ emissions:**\n\n- use renewable energy (solar, wind, hydroelectric, biomass such as bagasse)\n- improve energy efficiency\n- plant trees (photosynthesis removes CO₂)\n- use fewer fossil-fuel journeys, for example by train or bus\n\n**The carbon cycle (simple idea):** photosynthesis removes CO₂; respiration, combustion and decay return it. Burning fossil fuels releases carbon that was stored underground for millions of years, so the balance is upset."
      },
      {
        title: "Water: tests, uses and treatment",
        body: "**Chemical tests for water** (show water is present, not that it is pure):\n\n- **anhydrous copper(II) sulfate**: **white → blue**\n- **anhydrous cobalt(II) chloride** (paper): **blue → pink**\n\n**Physical test for purity:** pure water boils at exactly **100 °C** and melts at **0 °C** (at normal pressure).\n\n**Distilled water** is used in experiments because tap water contains dissolved substances that might react or interfere.\n\n**Natural water** may contain dissolved oxygen (needed by aquatic life), metal compounds and minerals, but also harmful **microbes**, plastics, sewage, and **nitrates and phosphates** from fertilisers (which cause algal blooms and deoxygenation).\n\n**Treating water for drinking:**\n\n1. **Sedimentation**: large particles settle out in tanks.\n2. **Filtration**: through beds of sand and gravel, removing small insoluble particles.\n3. **Carbon (charcoal)**: removes tastes and odours.\n4. **Chlorination**: kills **bacteria** and other microbes.\n\nIn Mauritius, much drinking water is collected in reservoirs on the central plateau and treated in this way before it reaches homes."
      }
    ],
    facts: [
      {
        name: "Composition of clean air",
        note: "About 78% nitrogen, 21% oxygen, 0.9% argon, 0.04% carbon dioxide."
      },
      {
        name: "Pollutants",
        note: "CO from incomplete combustion; SO₂ and NOₓ cause acid rain; particulates damage lungs."
      },
      {
        name: "Catalytic converter",
        note: "2CO + 2NO → 2CO₂ + N₂."
      },
      {
        name: "Tests for water",
        note: "Anhydrous copper(II) sulfate white → blue; cobalt(II) chloride blue → pink; pure water boils at 100 °C."
      },
      {
        name: "Water treatment",
        note: "Sedimentation, filtration, carbon for taste and odour, chlorination to kill microbes."
      }
    ],
    quiz: [
      {
        q: "About what percentage of clean air is nitrogen?",
        options: [
          "21%",
          "78%",
          "1%",
          "0.04%"
        ],
        answer: 1,
        why: "Nitrogen makes up about 78% of clean, dry air."
      },
      {
        q: "Which is a chemical test for water?",
        options: [
          "It turns limewater milky",
          "It relights a glowing splint",
          "It turns anhydrous copper(II) sulfate from white to blue",
          "It turns damp red litmus blue"
        ],
        answer: 2,
        why: "Water hydrates white copper(II) sulfate, turning it blue."
      },
      {
        q: "Why is chlorine added to drinking water?",
        options: [
          "To kill bacteria",
          "To remove salt",
          "To remove soil particles",
          "To improve the taste"
        ],
        answer: 0,
        why: "Chlorination kills harmful microbes."
      },
      {
        q: "Which gas from burning fuels that contain sulfur causes acid rain?",
        options: [
          "Carbon monoxide",
          "Methane",
          "Nitrogen",
          "Sulfur dioxide"
        ],
        answer: 3,
        why: "Sulfur burns to SO₂, which dissolves in rain to form acids."
      }
    ],
    written: {
      prompt: "(a) Describe the stages used to make river water safe to drink and explain the purpose of each. (b) Name the gas formed by incomplete combustion of petrol, and explain why it is dangerous. (c) Explain how a catalytic converter reduces pollution, including a balanced equation.",
      outline: "(a) Sedimentation: large particles settle; filtration through sand/gravel: removes small insoluble particles; carbon: removes tastes and smells; chlorination: kills bacteria. (b) Carbon monoxide; it combines with haemoglobin in red blood cells, reducing the oxygen the blood can carry (toxic, colourless, odourless). (c) The catalyst speeds up the reaction of the pollutants CO and NO to less harmful CO₂ and N₂: 2CO + 2NO → 2CO₂ + N₂."
    },
    cards: [
      [
        "Percentage of oxygen in air",
        "About 21%."
      ],
      [
        "Test for water with cobalt(II) chloride",
        "Blue → pink."
      ],
      [
        "Two greenhouse gases",
        "Carbon dioxide and methane."
      ],
      [
        "Why is chlorine added to tap water?",
        "To kill bacteria."
      ]
    ]
  },
  {
    id: "revision-g10-chemistry",
    grade: 10,
    title: "Year revision: practical skills",
    summary: "Safety, accurate measurement, titration technique, recording observations, planning investigations and evaluating results.",
    sections: [
      {
        title: "Safety and accurate measurement",
        body: "**Safety first:**\n\n- Wear **eye protection** at all times; tie back long hair.\n- Learn the hazard symbols: **flammable** (ethanol), **corrosive** (concentrated acids and alkalis), **toxic**, **harmful/irritant**, **oxidising**.\n- Heat flammable liquids in a **water bath**, never over a naked flame.\n- Do experiments that give off toxic gases (chlorine, sulfur dioxide) in a **fume cupboard**.\n- Point test tubes away from people when heating.\n\n**Reading instruments:**\n\n| Instrument | Record to |\n|---|---|\n| burette | nearest **0.05 cm³** (e.g. 23.40, 23.45) |\n| thermometer (1 °C divisions) | nearest 0.5 °C |\n| balance | as shown, e.g. 2.37 g |\n| measuring cylinder | half a division |\n\nRead volumes at the **bottom of the meniscus** with your eye level.\n\n**Choosing apparatus:** a **pipette** or **burette** is much more accurate than a measuring cylinder; a **gas syringe** measures gas volumes; a measuring cylinder upside down in water can also collect gas. Use a **stopwatch** for times and a **thermometer** for temperature changes."
      },
      {
        title: "Titration technique",
        body: "**Method:**\n\n1. Rinse the burette with the acid, fill it, and remove the air bubble from the tip; record the **initial reading**.\n2. Use a **pipette** (with a filler) to put **25.0 cm³** of alkali in a conical flask. Add 2–3 drops of indicator.\n3. Run in acid, swirling, until the indicator **just** changes colour. This first **rough** titre shows roughly where the end-point is.\n4. Repeat, adding acid **drop by drop** near the end-point.\n5. Continue until you have **concordant** titres: within **0.10 cm³** of each other.\n\n**Recording results:**\n\n| | Rough | 1 | 2 | 3 |\n|---|---|---|---|---|\n| final reading / cm³ | 23.10 | 22.40 | 44.70 | 22.35 |\n| initial reading / cm³ | 0.00 | 0.00 | 22.40 | 0.00 |\n| titre / cm³ | 23.10 | 22.40 | 22.30 | 22.35 |\n\n**Mean titre** (concordant only, not the rough): (22.40 + 22.30 + 22.35) ÷ 3 = **22.35 cm³**.\n\nA white tile under the flask makes the colour change easier to see."
      },
      {
        title: "Observations, planning and evaluating",
        body: "**Recording observations precisely:**\n\n- Colour changes **from … to …**: *the solution turned from blue to colourless*.\n- **Precipitate**, with its colour, and whether it dissolves in excess.\n- **Fizzing / effervescence** (bubbles) and the test for the gas.\n- Avoid vague words like *it reacted*.\n\n**Planning a rate investigation (for example, effect of temperature on magnesium + hydrochloric acid):**\n\n- **Independent:** temperature (e.g. 20, 30, 40, 50, 60 °C using a water bath).\n- **Dependent:** time for the magnesium to disappear, or gas volume in a gas syringe every 30 s.\n- **Controls:** mass/length of magnesium, volume and concentration of acid.\n- **Repeat** each temperature and take a mean.\n- **Rate** ≈ 1 ÷ time. If the ribbon disappears in 50 s, the rate is 1 ÷ 50 = **0.020 s⁻¹**.\n\n**Evaluating:**\n\n- Identify **anomalous** results and suggest causes.\n- Suggest **specific** improvements: use a gas syringe instead of counting bubbles; use a water bath to keep temperature steady; use a burette instead of a measuring cylinder.\n- Say whether results support the prediction, with data."
      }
    ],
    facts: [
      {
        name: "Burette readings",
        note: "Record to the nearest 0.05 cm³, reading the bottom of the meniscus at eye level."
      },
      {
        name: "Concordant titres",
        note: "Titres within 0.10 cm³ of each other; average only these, not the rough titre."
      },
      {
        name: "Observations",
        note: "State colour changes as from … to …; name precipitates and their colours; describe effervescence."
      },
      {
        name: "Rate from time",
        note: "Rate is proportional to 1 ÷ time taken."
      }
    ],
    quiz: [
      {
        q: "Concordant titres agree within:",
        options: [
          "0.10 cm³",
          "1.0 cm³",
          "5 cm³",
          "0.001 cm³"
        ],
        answer: 0,
        why: "Titres within 0.10 cm³ are counted as concordant."
      },
      {
        q: "How should a burette be read?",
        options: [
          "At the top of the meniscus",
          "At the bottom of the meniscus, eye level with it",
          "From any angle",
          "After shaking the burette"
        ],
        answer: 1,
        why: "Reading the bottom of the meniscus at eye level avoids parallax."
      },
      {
        q: "Titres: rough 23.10, then 22.40, 22.30 and 22.35 cm³. What is the mean titre?",
        options: [
          "22.53 cm³",
          "22.30 cm³",
          "22.35 cm³",
          "22.80 cm³"
        ],
        answer: 2,
        why: "Leave out the rough titre: (22.40 + 22.30 + 22.35) ÷ 3 = 22.35 cm³."
      },
      {
        q: "Which apparatus is best for measuring the volume of gas given off every 30 s?",
        options: [
          "A measuring cylinder held in the air",
          "A pipette",
          "A burette held upright",
          "A gas syringe"
        ],
        answer: 3,
        why: "A gas syringe collects and measures gas volumes directly."
      }
    ],
    written: {
      prompt: "Jean investigates how the concentration of hydrochloric acid affects the rate of its reaction with marble chips. (a) Name the independent, dependent and two control variables. (b) Describe how he could measure the rate, naming the apparatus. (c) In one experiment, 60 cm³ of gas is collected in 2 minutes. Calculate the mean rate in cm³/s. (d) Give one safety precaution and one way to make the results more reliable.",
      outline: "(a) Independent: concentration of acid; dependent: volume of CO₂ (or time / mass loss); controls: mass and size of marble chips, volume of acid, temperature. (b) Gas syringe connected to a conical flask; read volume every 30 s with a stopwatch (or mass loss on a balance with cotton wool in the neck). (c) 60 ÷ 120 = 0.50 cm³/s. (d) Eye protection (acid is an irritant/corrosive); repeat each concentration and take a mean / use a gas syringe rather than counting bubbles."
    },
    cards: [
      [
        "What are concordant titres?",
        "Titres within 0.10 cm³ of each other."
      ],
      [
        "How to heat ethanol safely",
        "In a water bath, not over a flame."
      ],
      [
        "Precision of a burette reading",
        "0.05 cm³."
      ],
      [
        "How to describe a colour change",
        "From [first colour] to [second colour]."
      ]
    ]
  }
];
