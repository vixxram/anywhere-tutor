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
      },
      {
        title: "Worked examples",
        body: "**Example 1: choosing a method.** Which method would you use to get (a) pure water from sea water, (b) chalk from a chalk and water mixture, (c) the separate dyes from a black felt-tip ink?\n\n1. (a) Water is the **solvent** we want to keep, so evaporation would lose it. Use **simple distillation**: the water boils off, is cooled in the condenser and collects as the **distillate**; salt stays in the flask.\n2. (b) Chalk is **insoluble**, so use **filtration**: chalk is the **residue**, water is the **filtrate**.\n3. (c) The dyes are dissolved substances in small amounts, so use **paper chromatography**.\n\n**Example 2: an Rf value and identification.** A food colouring gives a spot that moves 4.2 cm; the solvent front moves 7.0 cm. A known dye E110 has Rf 0.60 in the same solvent. Is the spot E110?\n\n- Rf = 4.2 ÷ 7.0 = **0.60**.\n- It matches E110, so the spot is **probably** E110. (To be sure, run the known dye on the same paper beside the sample: the spots should reach the same height.)\n\n**Example 3: reading melting point data.** Sample A melts sharply at 122 °C; sample B melts between 115 °C and 119 °C. The data book value for the pure compound is 122 °C.\n\n- A melts at a **sharp** temperature equal to the data value, so A is **pure**.\n- B melts **below** 122 °C and over a **range**, so B is **impure**.\n\n**Example 4: separating salt from sand step by step.**\n\n1. Add water and stir: salt dissolves, sand does not.\n2. **Filter**: sand stays on the filter paper; salt solution passes through.\n3. **Evaporate** the filtrate (or crystallise it) to get the salt back.\n4. Wash the sand with a little water and dry it if you need it too."
      },
      {
        title: "Common mistakes",
        body: "- **Saying filtration separates salt from water.** Dissolved substances pass through filter paper. Filtration only removes **insoluble** solids.\n- **Heating to dryness when crystals are wanted.** Heating all the water away gives a powder and can decompose hydrated salts such as copper(II) sulfate. Heat only to the **saturation point**, then let it cool.\n- **Drawing the chromatography baseline in ink, or below the solvent.** Ink dyes run, and spots below the solvent wash into the solvent instead of moving up the paper.\n- **Getting the Rf fraction upside down.** The solvent front always moves further, so an Rf value is always **less than 1**. If you get more than 1, you divided the wrong way.\n- **Confusing evaporation and distillation.** Evaporation keeps the **solid** and loses the solvent; distillation **collects** the solvent.\n- **Saying impurities raise the melting point.** Impurities **lower** the melting point (and widen it into a range) but **raise** the boiling point."
      },
      {
        title: "Exam tips",
        body: "- When asked to \"describe how to obtain pure dry crystals\", give **every stage**: dissolve, filter, heat to saturation, cool, filter, wash, dry. Each stage often scores a mark.\n- In fractional distillation questions, say the **thermometer** is at the side arm, the **condenser** has water going **in at the bottom**, and the fraction with the **lowest boiling point** distils first.\n- Learn the names: **residue** (left on the filter paper), **filtrate** (passes through), **distillate** (collected after condensing), **solvent front** (highest point the solvent reaches).\n- For chromatography of colourless substances (for example amino acids), mention spraying a **locating agent** and then measuring Rf values.\n- Give units and precision that match the apparatus: a burette reading is written to **two decimal places** ending in 0 or 5, such as 23.45 cm³."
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
      },
      {
        name: "Filtrate and residue",
        note: "In filtration the liquid that passes through is the filtrate; the insoluble solid left on the paper is the residue."
      },
      {
        name: "Locating agent",
        note: "Sprayed on a chromatogram to show colourless spots, such as amino acids, so their Rf values can be measured."
      },
      {
        name: "Fractional distillation order",
        note: "The liquid with the lowest boiling point reaches the top of the column and distils first."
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
      },
      {
        q: "Which apparatus delivers exactly 25.0 cm³ of a solution?",
        options: [
          "A pipette",
          "A beaker",
          "A measuring cylinder",
          "A gas syringe"
        ],
        answer: 0,
        why: "A pipette is calibrated to deliver one fixed volume accurately."
      },
      {
        q: "In filtration, what is the substance left on the filter paper called?",
        options: [
          "The filtrate",
          "The residue",
          "The distillate",
          "The solvent"
        ],
        answer: 1,
        why: "The insoluble solid trapped by the paper is the residue."
      },
      {
        q: "A sample melts between 76 °C and 80 °C. The pure compound melts at 82 °C. What can you conclude?",
        options: [
          "The sample is pure",
          "The sample is a different element",
          "The sample is impure",
          "The thermometer is broken"
        ],
        answer: 2,
        why: "Impurities lower the melting point and make it melt over a range."
      },
      {
        q: "Why must the baseline in chromatography be above the level of the solvent?",
        options: [
          "So the paper does not get wet",
          "So the solvent moves faster",
          "So the Rf value is bigger",
          "So the spots do not dissolve straight into the solvent in the beaker"
        ],
        answer: 3,
        why: "If the spots are below the solvent, they wash off into the solvent instead of travelling up the paper."
      },
      {
        q: "A spot has an Rf value of 0.45 and the solvent front moved 8.0 cm. How far did the spot move?",
        options: [
          "3.6 cm",
          "17.8 cm",
          "4.5 cm",
          "0.36 cm"
        ],
        answer: 0,
        why: "Distance = Rf × solvent distance = 0.45 × 8.0 = 3.6 cm."
      },
      {
        q: "Which method would best obtain pure water from sea water?",
        options: [
          "Filtration",
          "Simple distillation",
          "Chromatography",
          "Crystallisation"
        ],
        answer: 1,
        why: "Distillation boils off the water and condenses it, leaving the salt behind."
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
      ],
      [
        "Filtrate",
        "The liquid that passes through the filter paper."
      ],
      [
        "Distillation vs evaporation",
        "Distillation collects the solvent; evaporation keeps only the solid."
      ],
      [
        "Locating agent",
        "A spray that makes colourless spots on a chromatogram visible."
      ],
      [
        "Effect of impurities on boiling point",
        "Raises it."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the best method to separate: (i) sand from water, (ii) the coloured substances in a green food colouring, (iii) ethanol from a mixture of ethanol and water. (b) Name the piece of apparatus you would use to measure 23.45 cm³ of acid.",
        outline: "(a)(i) filtration [1]; (ii) paper chromatography [1]; (iii) fractional distillation [1]. (b) burette [1]. Total 4."
      },
      {
        prompt: "A student analyses a pain-relief tablet. (a) She dissolves the tablet in ethanol, spots it on paper with pure samples of aspirin and caffeine, and develops the chromatogram. The tablet gives two spots, at 2.8 cm and 5.6 cm; the solvent front is at 8.0 cm. Aspirin gives one spot at 5.6 cm; caffeine one spot at 2.8 cm. Calculate the Rf values of the two tablet spots and identify the substances in the tablet. (b) The powdered tablet also contains an insoluble filler. Explain why it was dissolved in ethanol and filtered before spotting. (c) Explain why it is important that medicines are pure, and give one physical test of purity.",
        outline: "(a) Rf = 2.8 ÷ 8.0 = 0.35 [1]; 5.6 ÷ 8.0 = 0.70 [1]; spot at 0.35 matches caffeine, spot at 0.70 matches aspirin, so the tablet contains caffeine and aspirin [1]; same distance as the pure samples on the same paper and same solvent [1]. (b) Ethanol dissolves the active substances [1]; filtering removes the insoluble filler so it does not block or smear the spot [1]. (c) Impurities may be harmful/toxic or change the dose [1]; measure the melting point: sharp and equal to the data value shows purity (or chromatography gives a single spot) [1]. Total 8."
      }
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
        body: "An **atom** is the smallest particle of an element. It has a tiny, dense **nucleus** surrounded by **electrons** in **shells** (energy levels).\n\n| Particle | Charge | Relative mass | Where |\n|---|---|---|---|\n| Proton | +1 | 1 | nucleus |\n| Neutron | 0 | 1 | nucleus |\n| Electron | −1 | 1/1840 | shells |\n\n- **Atomic (proton) number**, Z: number of protons. It decides which element the atom is.\n- **Mass (nucleon) number**, A: protons + neutrons.\n- Atoms are neutral: electrons = protons.\n- Number of neutrons = **mass number − atomic number**.\n\nAtoms are written as a symbol with the mass number at the top left and the atomic number at the bottom left, for example ²³₁₁Na: 11 protons, 11 electrons and 23 − 11 = **12 neutrons**.\n\n**Ions** form when atoms lose or gain electrons. The number of protons does **not** change. A sodium ion Na⁺ has 11 protons but only **10** electrons; a chloride ion Cl⁻ has 17 protons and **18** electrons.\n\n**Isotopes** are atoms of the same element with the same number of protons but **different numbers of neutrons**, e.g. carbon-12 (6 neutrons) and carbon-14 (8 neutrons). Isotopes of an element have the **same chemical properties** because they have the same number of electrons, and so the same electron arrangement. Their physical properties, such as density, differ slightly.\n\n**Relative atomic mass (Ar)** is the average mass of the atoms of an element, taking account of the abundance of each isotope, compared with 1/12 of the mass of a carbon-12 atom. Chlorine is 75% chlorine-35 and 25% chlorine-37, so\n\nAr = (75 × 35 + 25 × 37) ÷ 100 = **35.5**\n\n**Electron shells** fill from the inside out: the first shell holds up to **2** electrons, the second up to **8**, and (for the first 20 elements) the third up to **8**. Sodium (11 electrons) is **2.8.1**; calcium (20) is **2.8.8.2**."
      },
      {
        title: "The Periodic Table",
        body: "Elements are arranged in order of **atomic number**.\n\n- **Groups** (columns): same number of **outer electrons**, so similar reactions. Group I metals have 1 outer electron; Group VII elements have 7. The group number equals the number of outer electrons (except Group 0/VIII).\n- **Periods** (rows): same number of **occupied shells**. Sodium, magnesium and chlorine are all in Period 3 because they have 3 shells.\n\nSo the electron arrangement tells you the position: **2.8.6** has 3 shells and 6 outer electrons, so it is in **Period 3, Group VI** (sulfur).\n\n**Metals** are on the **left** and centre; **non-metals** on the **right**. Across a period the elements change from metals to non-metals. Metals tend to **lose** electrons to form **positive** ions; non-metals tend to **gain** electrons to form **negative** ions.\n\n- **Group I** (alkali metals): soft, very reactive with water; reactivity **increases** down the group.\n- **Group VII** (halogens): reactivity **decreases** down the group.\n- **Group 0/VIII** (noble gases): full outer shell, **unreactive**, exist as single atoms (monatomic). Helium has 2 outer electrons, the others 8.\n\nElements in the middle block (scandium to zinc in Period 4) are the **transition elements**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: sub-atomic particles.** How many protons, neutrons and electrons are in (a) an atom of ²⁷₁₃Al, (b) the ion Al³⁺?\n\n1. (a) Protons = atomic number = **13**. Electrons = **13** (neutral atom). Neutrons = 27 − 13 = **14**.\n2. (b) The ion has lost 3 electrons: protons **13**, neutrons **14**, electrons 13 − 3 = **10**.\n\n**Example 2: electron arrangement and position.** Element X has atomic number 16. Give its electron arrangement, group and period, and the ion it forms.\n\n1. 16 electrons: 2 in shell 1, 8 in shell 2, 6 in shell 3 → **2.8.6**.\n2. 3 shells → **Period 3**; 6 outer electrons → **Group VI**.\n3. It gains 2 electrons to get a full outer shell (2.8.8), forming **X²⁻** (the sulfide ion S²⁻).\n\n**Example 3: relative atomic mass.** Bromine is 50% bromine-79 and 50% bromine-81. Calculate Ar.\n\nAr = (50 × 79 + 50 × 81) ÷ 100 = (3950 + 4050) ÷ 100 = **80**\n\n**Example 4: comparing isotopes.** Compare ¹²C and ¹⁴C.\n\n- Same: 6 protons, 6 electrons, electron arrangement 2.4, so the **same chemical reactions**.\n- Different: 6 neutrons vs 8 neutrons, so different **mass numbers** (and carbon-14 is radioactive)."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up atomic number and mass number.** The **smaller** number is the atomic (proton) number; the **larger** is the mass number.\n- **Changing the protons when an ion forms.** Ions form by losing or gaining **electrons only**. The nucleus does not change.\n- **Wrong sign of charge.** Losing electrons gives a **positive** ion (more protons than electrons); gaining gives a **negative** ion.\n- **Saying isotopes have different chemical properties.** They react the same way because they have the same electron arrangement.\n- **Overfilling shells.** Writing 2.9 for fluorine (9 electrons) is wrong: it is **2.7**. Potassium (19) is **2.8.8.1**, not 2.8.9.\n- **Confusing groups and periods.** Groups go **down** (columns); periods go **across** (rows)."
      },
      {
        title: "Exam tips",
        body: "- Define isotopes in full: \"atoms of the **same element** with the **same number of protons** but **different numbers of neutrons**\".\n- In Ar calculations, show the working and give a sensible answer: it must lie **between** the isotope masses, nearer the more common one.\n- When asked why elements in a group react similarly, answer in terms of **the same number of outer-shell electrons**.\n- Draw dot-and-cross shell diagrams neatly: correct number of electrons in each shell, with the nucleus labelled or the symbol in the centre."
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
      },
      {
        name: "Mass number",
        note: "Number of protons + neutrons; neutrons = mass number − atomic number."
      },
      {
        name: "Electron shells",
        note: "First shell holds 2 electrons, second 8, third 8 (for the first 20 elements)."
      },
      {
        name: "Periods",
        note: "Elements in a period have the same number of occupied electron shells."
      },
      {
        name: "Relative atomic mass",
        note: "Weighted mean mass of an element's isotopes compared with 1/12 of a carbon-12 atom, e.g. Cl = (75 × 35 + 25 × 37) ÷ 100 = 35.5."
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
      },
      {
        q: "How many neutrons are in an atom of ³⁹₁₉K?",
        options: [
          "19",
          "39",
          "20",
          "58"
        ],
        answer: 2,
        why: "Neutrons = 39 − 19 = 20."
      },
      {
        q: "How many electrons are in a chloride ion, Cl⁻ (atomic number 17)?",
        options: [
          "17",
          "16",
          "35",
          "18"
        ],
        answer: 3,
        why: "The atom has 17 electrons and gains one more."
      },
      {
        q: "An element has the electron arrangement 2.8.3. Where is it in the Periodic Table?",
        options: [
          "Period 3, Group III",
          "Period 2, Group III",
          "Period 3, Group II",
          "Period 13, Group III"
        ],
        answer: 0,
        why: "Three shells means Period 3; three outer electrons means Group III."
      },
      {
        q: "Why do isotopes of the same element have the same chemical properties?",
        options: [
          "They have the same number of neutrons",
          "They have the same electron arrangement",
          "They have the same mass number",
          "They have the same density"
        ],
        answer: 1,
        why: "Chemical reactions depend on electrons, and isotopes have the same number of electrons."
      },
      {
        q: "Copper is 70% copper-63 and 30% copper-65. What is its relative atomic mass?",
        options: [
          "64.0",
          "64.4",
          "63.6",
          "63.0"
        ],
        answer: 2,
        why: "(70 × 63 + 30 × 65) ÷ 100 = (4410 + 1950) ÷ 100 = 63.6."
      },
      {
        q: "What is the electron arrangement of calcium (atomic number 20)?",
        options: [
          "2.8.10",
          "2.8.2.8",
          "2.18",
          "2.8.8.2"
        ],
        answer: 3,
        why: "Shells fill 2, then 8, then 8, leaving 2 in the fourth shell."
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
      ],
      [
        "Neutrons from the mass number",
        "Neutrons = mass number − atomic number."
      ],
      [
        "What is an isotope?",
        "Same element (same protons), different numbers of neutrons."
      ],
      [
        "Electron arrangement of chlorine",
        "2.8.7"
      ],
      [
        "What do elements in the same period share?",
        "The same number of occupied electron shells."
      ],
      [
        "Relative charge and mass of an electron",
        "−1 and about 1/1840."
      ]
    ],
    practice: [
      {
        prompt: "Oxygen has atomic number 8 and mass number 16. (a) State the numbers of protons, neutrons and electrons in an oxygen atom. (b) Give its electron arrangement. (c) State the group and period of oxygen. (d) Give the formula of the ion it forms.",
        outline: "(a) 8 protons, 8 neutrons, 8 electrons [1 each, max 3]. (b) 2.6 [1]. (c) Group VI, Period 2 [1]. (d) O²⁻ [1]. Total 6."
      },
      {
        prompt: "Boron has two isotopes: boron-10 (20%) and boron-11 (80%). Its atomic number is 5. (a) Give the numbers of protons, neutrons and electrons in each isotope. (b) Calculate the relative atomic mass of boron. (c) Explain why both isotopes react in the same way with oxygen. (d) Boron forms the ion B³⁺. Explain how this ion forms and state its number of electrons.",
        outline: "(a) B-10: 5 p, 5 n, 5 e [1]; B-11: 5 p, 6 n, 5 e [1]. (b) (20 × 10 + 80 × 11) ÷ 100 = (200 + 880) ÷ 100 = 10.8 [2: 1 working, 1 answer]. (c) Same number of electrons / same electron arrangement (2.3) [1]; reactions depend on outer electrons [1]. (d) The atom loses its 3 outer electrons [1]; ion has 2 electrons [1]. Total 8."
      }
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
        body: "Atoms bond to get a **full outer shell** (a stable noble-gas arrangement).\n\n**Ionic bonding** (metal + non-metal): electrons are **transferred** from the metal to the non-metal.\n\n- Sodium (2.8.1) **loses** one electron to become Na⁺ (2.8).\n- Chlorine (2.8.7) **gains** one electron to become Cl⁻ (2.8.8).\n- Magnesium (2.8.2) loses two electrons to become **Mg²⁺**; oxygen (2.6) gains two to become **O²⁻**. In magnesium oxide, two electrons are transferred.\n\nThe **ionic bond** is the strong **electrostatic attraction between oppositely charged ions**. The ions pack into a **giant ionic lattice**, with attractions acting in **all directions**. In dot-and-cross diagrams, draw the electrons of one atom as dots and the other as crosses, put square brackets round each ion and show its charge.\n\nProperties of ionic compounds:\n\n- **high melting and boiling points**: much energy is needed to overcome the many strong attractions;\n- conduct electricity **when molten or dissolved in water** (ions free to move), **not when solid** (ions fixed in place);\n- often **soluble in water**.\n\n**Covalent bonding** (non-metal + non-metal): a **covalent bond** is a **shared pair of electrons** between two atoms. Each atom gains a full outer shell by sharing.\n\n| Molecule | Bonds |\n|---|---|\n| H₂, Cl₂, HCl | one single bond |\n| H₂O | two O–H single bonds |\n| CH₄ | four C–H single bonds |\n| NH₃ | three N–H single bonds |\n| O₂ | one **double** bond (two shared pairs) |\n| CO₂ | two C=O **double** bonds |\n| N₂ | one **triple** bond |\n\n**Simple molecular** substances have **strong covalent bonds inside** each molecule but only **weak forces between molecules** (intermolecular forces). Melting or boiling only overcomes these weak forces, so they have **low melting and boiling points** (many are gases or liquids at room temperature). They **do not conduct** because they have no ions or free electrons."
      },
      {
        title: "Giant structures and metals",
        body: "**Giant covalent** (macromolecular) structures have millions of atoms joined by covalent bonds in a network. To melt them, many **strong covalent bonds** must be broken, so they have **very high melting points**.\n\n- **Diamond**: each carbon bonded to **4** others in a rigid tetrahedral network; very **hard** (used in cutting tools and drill tips); does **not conduct** (no free electrons).\n- **Graphite**: each carbon bonded to **3** others in flat hexagonal **layers**; weak forces between layers let them **slide**, so graphite is **soft and slippery** (used as a lubricant and in pencils); the fourth electron of each carbon is **delocalised**, so it **conducts** (used for electrodes).\n- **Silicon(IV) oxide** (silica, SiO₂, the main substance in sand): each silicon bonded to 4 oxygens, each oxygen to 2 silicons; hard, high melting point, does not conduct. Its structure is similar to diamond.\n\n**Metallic bonding**: a lattice of **positive metal ions** in a **sea of delocalised electrons**. The bond is the attraction between the positive ions and the delocalised electrons.\n\n- Good **conductors** of heat and electricity: delocalised electrons move through the structure.\n- **Malleable and ductile**: layers of ions can **slide** over each other without breaking the bonds, because the electron sea moves with them.\n- Usually high melting points: strong attraction between ions and electrons.\n\n| Structure | Melting point | Conducts when solid? | Conducts when molten? |\n|---|---|---|---|\n| giant ionic (NaCl) | high | no | yes |\n| simple molecular (H₂O, CO₂) | low | no | no |\n| giant covalent (diamond, SiO₂) | very high | no (graphite: yes) | no |\n| metallic (Cu, Fe) | usually high | yes | yes |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: ionic bonding in magnesium chloride.** Describe the bonding.\n\n1. Mg is 2.8.2; Cl is 2.8.7.\n2. Each Mg atom loses **2** electrons, one to each of **two** Cl atoms.\n3. Ions formed: **Mg²⁺** (2.8) and **2 Cl⁻** (2.8.8 each).\n4. Formula **MgCl₂**; the ions are held in a giant lattice by strong electrostatic attraction.\n\n**Example 2: covalent bonding in ammonia, NH₃.**\n\n1. N is 2.5, so it needs 3 more electrons; each H has 1 and needs 1 more.\n2. N shares **one pair** with each of 3 H atoms: **three single bonds**.\n3. N now has 8 outer electrons (3 shared pairs + 1 **lone pair**); each H has 2.\n\n**Example 3: identifying structure from data.**\n\n| Substance | Melting point / °C | Conducts solid? | Conducts molten? |\n|---|---|---|---|\n| P | 801 | no | yes |\n| Q | −23 | no | no |\n| R | 1083 | yes | yes |\n| S | 1710 | no | no |\n\n- P: high m.p., conducts only when molten → **giant ionic**.\n- Q: low m.p., never conducts → **simple molecular**.\n- R: conducts when solid → **metallic**.\n- S: very high m.p., never conducts → **giant covalent** (it could be silica).\n\n**Example 4: explaining a property.** Why is graphite used for electrodes but diamond is not? In graphite each carbon uses only 3 of its 4 outer electrons in bonds; the fourth is **delocalised** and moves along the layers, carrying charge. In diamond all 4 electrons are in bonds, so none are free."
      },
      {
        title: "Common mistakes",
        body: "- **Saying covalent bonds break when water boils.** Boiling only overcomes the **weak forces between molecules**; the O–H bonds stay intact.\n- **Saying ionic solids conduct because of electrons.** Ionic compounds conduct (when molten or dissolved) because **ions** move, not electrons.\n- **Calling the ionic bond \"sharing\".** Ionic = **transfer** then attraction; covalent = **sharing**.\n- **Forgetting charges or brackets** on dot-and-cross diagrams of ions, or drawing the wrong number of electrons in the outer shell.\n- **Saying graphite is soft because its bonds are weak.** The covalent bonds **within** the layers are very strong; it is the forces **between** the layers that are weak.\n- **Calling metals \"molecules\".** Metals and ionic compounds are **giant lattices**, not molecules."
      },
      {
        title: "Exam tips",
        body: "- Use the key words examiners look for: **electrostatic attraction**, **oppositely charged ions**, **shared pair of electrons**, **intermolecular forces**, **delocalised electrons**, **giant lattice**.\n- For \"explain the melting point\" questions, always say **what** must be overcome (ionic bonds, covalent bonds or weak intermolecular forces), **how strong** it is and **how much energy** that needs.\n- For conductivity, name the **charged particles** and say whether they are **free to move**.\n- In dot-and-cross diagrams of molecules you may show only the outer shells; make sure each shared pair contains one dot and one cross."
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
      },
      {
        name: "Simple molecular substances",
        note: "Strong covalent bonds within molecules, weak forces between them: low melting points, do not conduct."
      },
      {
        name: "Giant covalent structures",
        note: "Diamond, graphite and silicon(IV) oxide: many strong covalent bonds, very high melting points."
      },
      {
        name: "Conductivity rule",
        note: "A substance conducts if it has charged particles (ions or delocalised electrons) that are free to move."
      },
      {
        name: "Graphite structure",
        note: "Each carbon bonded to 3 others in layers; one delocalised electron per atom; weak forces between layers."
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
      },
      {
        q: "What holds the ions together in sodium chloride?",
        options: [
          "Electrostatic attraction between oppositely charged ions",
          "Shared pairs of electrons",
          "Weak forces between molecules",
          "A sea of delocalised electrons"
        ],
        answer: 0,
        why: "The ionic bond is the attraction between Na⁺ and Cl⁻ ions."
      },
      {
        q: "How many shared pairs of electrons are in a molecule of carbon dioxide, CO₂?",
        options: [
          "2",
          "4",
          "1",
          "3"
        ],
        answer: 1,
        why: "There are two C=O double bonds, each with two shared pairs."
      },
      {
        q: "Why does water have a low boiling point?",
        options: [
          "Its covalent bonds are weak",
          "It contains ions",
          "Only weak forces between molecules must be overcome",
          "It has delocalised electrons"
        ],
        answer: 2,
        why: "Boiling separates molecules; the strong O–H bonds are not broken."
      },
      {
        q: "Substance Z melts at 1610 °C and does not conduct electricity when solid or molten. What is its structure?",
        options: [
          "Giant ionic",
          "Metallic",
          "Simple molecular",
          "Giant covalent"
        ],
        answer: 3,
        why: "A very high melting point with no conduction in any state shows a giant covalent structure."
      },
      {
        q: "What is the formula of the compound formed between calcium (Group II) and fluorine (Group VII)?",
        options: [
          "CaF₂",
          "CaF",
          "Ca₂F",
          "Ca₂F₃"
        ],
        answer: 0,
        why: "Ca forms Ca²⁺ and F forms F⁻, so two fluoride ions balance one calcium ion."
      },
      {
        q: "Which property of metals is explained by layers of ions sliding over each other?",
        options: [
          "Electrical conductivity",
          "Malleability",
          "High density",
          "Shiny surface"
        ],
        answer: 1,
        why: "Layers can slide without breaking the metallic bond, so metals can be hammered into shape."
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
      ],
      [
        "Covalent bond",
        "A shared pair of electrons between two atoms."
      ],
      [
        "Why don't simple molecules conduct?",
        "They have no ions or free electrons to carry charge."
      ],
      [
        "Bonds in a nitrogen molecule, N₂",
        "A triple bond (three shared pairs)."
      ],
      [
        "Structure of silicon(IV) oxide",
        "Giant covalent: each Si bonded to 4 O, each O to 2 Si."
      ],
      [
        "When does an ionic compound conduct?",
        "When molten or dissolved in water, because the ions can move."
      ]
    ],
    practice: [
      {
        prompt: "(a) Describe, in terms of electrons, how a potassium atom (2.8.8.1) and a fluorine atom (2.7) form potassium fluoride. (b) Give the charges on the two ions. (c) State one physical property of potassium fluoride.",
        outline: "(a) Potassium loses its one outer electron [1]; fluorine gains it [1]; both now have full outer shells/noble gas arrangements [1]. (b) K⁺ and F⁻ [1]. (c) Any one: high melting point; conducts when molten or in solution; soluble in water [1]. Total 5."
      },
      {
        prompt: "Diamond, graphite and copper all conduct heat, but only two of them conduct electricity. (a) Name the one that does not conduct electricity and explain why. (b) Explain why copper conducts electricity and can be drawn into wires. (c) Explain why graphite is soft but still has a very high melting point. (d) Draw or describe the bonding in a molecule of methane, CH₄, and explain why methane is a gas at room temperature.",
        outline: "(a) Diamond [1]; all four outer electrons of each carbon are used in covalent bonds, so no free electrons [1]. (b) Delocalised electrons free to move through the lattice [1]; layers of positive ions slide over each other without breaking the metallic bond [1]. (c) Weak forces between layers let the layers slide [1]; melting needs the strong covalent bonds within the layers to be broken, which needs a lot of energy [1]. (d) Carbon shares one pair of electrons with each of four hydrogen atoms (four single covalent bonds, C has 8 outer electrons, each H has 2) [1]; simple molecules with weak intermolecular forces [1], little energy needed to separate them, so low boiling point [1]. Total 9."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: a formula from ion charges.** Write the formula of iron(III) sulfate.\n\n1. Ions: **Fe³⁺** and **SO₄²⁻**.\n2. Find the lowest common multiple of the charges: 3 and 2 → 6.\n3. 2 Fe³⁺ give +6; 3 SO₄²⁻ give −6.\n4. Formula: **Fe₂(SO₄)₃** (brackets because there is more than one sulfate group).\n\n**Example 2: balancing an equation.** Balance: Al + O₂ → Al₂O₃\n\n1. Oxygen: 2 on the left, 3 on the right. The lowest common multiple is 6: put **3**O₂ on the left and **2**Al₂O₃ on the right.\n2. Aluminium: now 4 on the right, so put **4**Al on the left.\n3. **4Al(s) + 3O₂(g) → 2Al₂O₃(s)**. Check: Al 4 = 4; O 6 = 6.\n\n**Example 3: a word equation to a symbol equation.** Calcium carbonate reacts with hydrochloric acid to give calcium chloride, water and carbon dioxide.\n\n1. Formulae: CaCO₃ + HCl → CaCl₂ + H₂O + CO₂\n2. Chlorine: 2 on the right, so 2HCl.\n3. **CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)**. Check: Ca 1, C 1, O 3, H 2, Cl 2 on each side.\n\n**Example 4: an ionic equation.** Write the ionic equation for barium chloride solution reacting with sodium sulfate solution.\n\n1. Full equation: BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)\n2. Split the aqueous ionic compounds into ions: Ba²⁺ + 2Cl⁻ + 2Na⁺ + SO₄²⁻ → BaSO₄(s) + 2Na⁺ + 2Cl⁻\n3. Cross out the **spectator ions** (Na⁺ and Cl⁻), which are unchanged.\n4. **Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)**"
      },
      {
        title: "Common mistakes",
        body: "- **Changing small numbers to balance.** Writing H₂O₂ to balance oxygen makes a different substance (hydrogen peroxide). Only change the **large numbers in front**.\n- **Forgetting brackets.** Calcium hydroxide is **Ca(OH)₂**, not CaOH₂; aluminium sulfate is **Al₂(SO₄)₃**.\n- **Writing diatomic elements as atoms.** Hydrogen, nitrogen, oxygen and the halogens are **H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂** as elements.\n- **Mixing up ion names.** Sulfate is SO₄²⁻ but **sulfide** is S²⁻; nitrate is NO₃⁻; carbonate is CO₃²⁻.\n- **Splitting solids or water into ions** in an ionic equation. Only **aqueous** ionic substances are split; precipitates, water and gases stay whole.\n- **Wrong state symbols.** Water made in a reaction is **(l)**; a precipitate is **(s)**; a solution is **(aq)**."
      },
      {
        title: "Exam tips",
        body: "- Learn the common ions by heart: **OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺, HCO₃⁻**, and the charges of metals by group (I → 1+, II → 2+, III → 3+).\n- Roman numerals give the charge of a transition-metal ion: copper(II) is Cu²⁺, iron(III) is Fe³⁺.\n- Always **check** a balanced equation by counting each type of atom on both sides; for ionic equations also check that the **total charge** is the same on both sides.\n- Include state symbols whenever the question asks for them; they often carry a separate mark."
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
      },
      {
        name: "Common ion charges",
        note: "Group I 1+, Group II 2+, Al 3+; halides 1−, O²⁻, S²⁻; OH⁻, NO₃⁻, HCO₃⁻ 1−; CO₃²⁻, SO₄²⁻ 2−; NH₄⁺ 1+."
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
      },
      {
        q: "What is the formula of iron(III) hydroxide?",
        options: [
          "FeOH₃",
          "Fe₃OH",
          "Fe(OH)₃",
          "Fe(OH)₂"
        ],
        answer: 2,
        why: "Fe³⁺ needs three OH⁻ ions, and brackets show three whole hydroxide groups."
      },
      {
        q: "Which is the balanced equation for the complete combustion of ethane, C₂H₆?",
        options: [
          "C₂H₆ + 3O₂ → 2CO₂ + 3H₂O",
          "2C₂H₆ + 5O₂ → 4CO₂ + 6H₂O",
          "C₂H₆ + 7O₂ → 2CO₂ + 3H₂O",
          "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O"
        ],
        answer: 3,
        why: "Each side has 4 C, 12 H and 14 O atoms."
      },
      {
        q: "Which is the ionic equation for the precipitation of silver chloride?",
        options: [
          "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
          "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
          "Ag(s) + Cl(aq) → AgCl(s)",
          "Na⁺(aq) + NO₃⁻(aq) → NaNO₃(s)"
        ],
        answer: 0,
        why: "Only the ions that form the precipitate appear; Na⁺ and NO₃⁻ are spectators."
      },
      {
        q: "What is the formula of ammonium sulfate?",
        options: [
          "NH₄SO₄",
          "(NH₄)₂SO₄",
          "NH₄(SO₄)₂",
          "(NH₄)₃SO₄"
        ],
        answer: 1,
        why: "Two NH₄⁺ ions balance one SO₄²⁻ ion."
      },
      {
        q: "How many atoms in total are in one formula unit of Ca(NO₃)₂?",
        options: [
          "6",
          "5",
          "9",
          "7"
        ],
        answer: 2,
        why: "1 Ca + 2 N + 6 O = 9 atoms."
      },
      {
        q: "Which state symbol should be used for carbon dioxide given off in a reaction?",
        options: [
          "(l)",
          "(aq)",
          "(s)",
          "(g)"
        ],
        answer: 3,
        why: "Carbon dioxide is a gas at room temperature."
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
      ],
      [
        "Formula of the carbonate ion",
        "CO₃²⁻"
      ],
      [
        "Elements that exist as diatomic molecules",
        "H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂."
      ],
      [
        "Formula of copper(II) nitrate",
        "Cu(NO₃)₂"
      ],
      [
        "Check for an ionic equation",
        "Atoms AND total charge must balance on both sides."
      ]
    ],
    practice: [
      {
        prompt: "(a) Write the formulae of: potassium oxide, magnesium hydroxide, aluminium chloride. (b) Balance the equation: Na + H₂O → NaOH + H₂",
        outline: "(a) K₂O [1]; Mg(OH)₂ [1]; AlCl₃ [1]. (b) 2Na + 2H₂O → 2NaOH + H₂ [1 for correct formulae kept, 1 for balancing]. Total 5."
      },
      {
        prompt: "When iron(III) chloride solution is added to sodium hydroxide solution, a red-brown precipitate of iron(III) hydroxide forms. (a) Write a balanced equation with state symbols. (b) Write the ionic equation and name the spectator ions. (c) Propane, C₃H₈, burns completely in oxygen to form carbon dioxide and water. Write a balanced equation with state symbols. (d) Explain why the equation in (c) cannot be balanced by writing C₃H₈ + O₁₀ → …",
        outline: "(a) FeCl₃(aq) + 3NaOH(aq) → Fe(OH)₃(s) + 3NaCl(aq) [1 formulae, 1 balance, 1 state symbols]. (b) Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s) [1]; spectators Na⁺ and Cl⁻ [1]. (c) C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l) [1 formulae, 1 balance; H₂O(g) also accepted if hot]. (d) Oxygen exists as O₂ molecules; formulae cannot be changed to balance, only the numbers in front [1]. Total 8."
      }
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
      },
      {
        title: "Neutralisation and indicators",
        body: "**Neutralisation** is the reaction between an acid and a base to form a **salt and water**:\n\nacid + base → salt + water, for example HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)\n\nThe ionic equation is always **H⁺(aq) + OH⁻(aq) → H₂O(l)**.\n\nA **base** is a metal oxide or hydroxide that neutralises an acid. An **alkali** is a base that **dissolves in water**, giving OH⁻ ions (sodium hydroxide, potassium hydroxide, calcium hydroxide, aqueous ammonia). So every alkali is a base, but not every base is an alkali: copper(II) oxide is a base that does not dissolve.\n\n**Naming salts:** the first part comes from the metal (or ammonium) and the second from the acid.\n\n| Acid | Salt ending | Example |\n|---|---|---|\n| hydrochloric, HCl | chloride | sodium chloride |\n| sulfuric, H₂SO₄ | sulfate | zinc sulfate |\n| nitric, HNO₃ | nitrate | potassium nitrate |\n| ethanoic, CH₃COOH | ethanoate | sodium ethanoate |\n\n**Indicators:**\n\n| Indicator | In acid | In alkali |\n|---|---|---|\n| litmus | red | blue |\n| methyl orange | red | yellow |\n| thymolphthalein | colourless | blue |\n| universal indicator | red/orange (pH 1–6) | blue/purple (pH 8–14), green at pH 7 |\n\nUniversal indicator is a mixture of indicators, so it shows the **pH** and not just \"acid or alkali\". A pH meter gives a more precise reading.\n\n**Ammonium salts and bases:** warming an ammonium salt with an alkali gives off **ammonia** gas, which turns damp red litmus blue: NH₄Cl + NaOH → NaCl + H₂O + NH₃. This is why farmers should not add lime at the same time as ammonium fertilisers: nitrogen is lost as ammonia."
      },
      {
        title: "Worked examples",
        body: "**Example 1: predicting products.** Name the products and write the equation for zinc carbonate reacting with sulfuric acid.\n\n1. Carbonate + acid → salt + water + carbon dioxide.\n2. Salt: zinc + sulfuric → **zinc sulfate**.\n3. **ZnCO₃(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂O(l) + CO₂(g)**\n\n**Example 2: strong and weak acids.** Compare 0.1 mol/dm³ hydrochloric acid (pH 1) with 0.1 mol/dm³ ethanoic acid (pH 3).\n\n- HCl is **fully ionised**: HCl → H⁺ + Cl⁻, so the H⁺ concentration is high and the pH is low.\n- Ethanoic acid is **partly ionised**: CH₃COOH ⇌ CH₃COO⁻ + H⁺, so there are fewer H⁺ ions at the same concentration and the pH is higher.\n- With magnesium, HCl fizzes **faster** (more H⁺ ions to collide with), but both give the **same total volume** of hydrogen in the end because they contain the same amount of acid.\n\n**Example 3: classifying oxides.** Sort these oxides: sodium oxide, sulfur dioxide, aluminium oxide, carbon monoxide.\n\n- Sodium oxide: metal oxide → **basic** (reacts with acids).\n- Sulfur dioxide: non-metal oxide → **acidic** (reacts with alkalis; forms acid rain).\n- Aluminium oxide: **amphoteric** (reacts with both acids and alkalis).\n- Carbon monoxide: **neutral** (reacts with neither).\n\n**Example 4: soil treatment.** A field in the south of Mauritius has a soil pH of 5. Which substance should be added and why?\n\nAdd **calcium hydroxide (slaked lime)** or **calcium carbonate (limestone)**: they are bases that **neutralise** the excess acid and raise the pH towards 6.5–7, where most crops, including sugar cane, grow well."
      },
      {
        title: "Common mistakes",
        body: "- **Saying a strong acid is a concentrated acid.** *Strong* means **fully ionised**; *concentrated* means **a lot of acid per dm³**. You can have a dilute strong acid or a concentrated weak acid.\n- **Forgetting carbon dioxide** when a carbonate reacts with an acid. Carbonate + acid → salt + water + **CO₂**.\n- **Writing hydrogen** as a product of acid + base. Only **metal + acid** gives hydrogen; acid + base gives **salt + water**.\n- **Calling copper(II) oxide an alkali.** It is a base but it is **insoluble**, so it is not an alkali.\n- **Getting pH direction wrong.** Lower pH = **more acidic**; higher pH = **more alkaline**. Adding water to an acid makes its pH go **up** towards 7.\n- **Mixing up ion names**: acids give **H⁺** ions; alkalis give **OH⁻** ions in water."
      },
      {
        title: "Exam tips",
        body: "- Learn the four general equations: acid + metal, acid + base, acid + carbonate, acid + alkali. Many questions are just one of these with different names.\n- Use the Brønsted–Lowry words: an acid is a **proton (H⁺) donor**; a base is a **proton acceptor**.\n- When asked how to show two acids differ in strength, describe a fair test: **same concentration**, same volume, same temperature, and compare **pH** or **rate of reaction** with magnesium or a carbonate.\n- For oxides, state the type (acidic/basic/amphoteric/neutral) and give a reaction that shows it."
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
      },
      {
        name: "Neutralisation",
        note: "Acid + base → salt + water; ionic equation H⁺(aq) + OH⁻(aq) → H₂O(l)."
      },
      {
        name: "Alkali",
        note: "A base that dissolves in water to give OH⁻ ions, e.g. NaOH, KOH, Ca(OH)₂, aqueous ammonia."
      },
      {
        name: "Indicator colours",
        note: "Litmus red/blue; methyl orange red in acid, yellow in alkali; thymolphthalein colourless in acid, blue in alkali."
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
      },
      {
        q: "Which word describes an acid that is fully ionised in water?",
        options: [
          "Strong",
          "Concentrated",
          "Dilute",
          "Weak"
        ],
        answer: 0,
        why: "Strength is about how fully the acid ionises, not how much acid is present."
      },
      {
        q: "What are the products when nitric acid reacts with potassium hydroxide?",
        options: [
          "Potassium nitrate and hydrogen",
          "Potassium nitrate and water",
          "Potassium nitrate, water and carbon dioxide",
          "Potassium oxide and nitrogen"
        ],
        answer: 1,
        why: "Acid + alkali → salt + water; nitric acid gives nitrates."
      },
      {
        q: "Which indicator is blue in alkali and colourless in acid?",
        options: [
          "Methyl orange",
          "Red litmus",
          "Thymolphthalein",
          "Iodine"
        ],
        answer: 2,
        why: "Thymolphthalein turns blue only above about pH 10."
      },
      {
        q: "What type of oxide is sulfur dioxide?",
        options: [
          "Basic",
          "Amphoteric",
          "Neutral",
          "Acidic"
        ],
        answer: 3,
        why: "Non-metal oxides such as SO₂ react with alkalis and form acidic solutions."
      },
      {
        q: "Which ion is present in all alkaline solutions?",
        options: [
          "OH⁻",
          "H⁺",
          "Na⁺",
          "Cl⁻"
        ],
        answer: 0,
        why: "Alkalis release hydroxide ions in water."
      },
      {
        q: "Water is added to a solution of hydrochloric acid of pH 1. What happens to the pH?",
        options: [
          "It falls below 1",
          "It rises towards 7",
          "It stays at 1",
          "It rises above 7"
        ],
        answer: 1,
        why: "Diluting lowers the H⁺ concentration, so the pH rises but cannot pass 7 by dilution alone."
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
      ],
      [
        "Acid + carbonate →",
        "Salt + water + carbon dioxide."
      ],
      [
        "Base (Brønsted definition)",
        "A proton (H⁺) acceptor."
      ],
      [
        "Strong vs concentrated",
        "Strong = fully ionised; concentrated = lots of acid per dm³."
      ],
      [
        "Ammonium salt + alkali, warmed",
        "Gives ammonia gas."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the salt formed when: (i) magnesium reacts with sulfuric acid, (ii) calcium carbonate reacts with hydrochloric acid. (b) Write the ionic equation for neutralisation. (c) State the pH of a neutral solution.",
        outline: "(a)(i) magnesium sulfate [1]; (ii) calcium chloride [1]. (b) H⁺(aq) + OH⁻(aq) → H₂O(l) [1]. (c) 7 [1]. Total 4."
      },
      {
        prompt: "Aluminium oxide reacts with both hydrochloric acid and sodium hydroxide solution. (a) State the type of oxide and explain what this means. (b) Write a balanced equation for aluminium oxide reacting with hydrochloric acid. (c) A farmer adds slaked lime, Ca(OH)₂, to acidic soil. Write a balanced equation for slaked lime neutralising nitric acid in the soil. (d) Explain why the farmer should not spread ammonium nitrate fertiliser on the same day. (e) Describe a simple test to compare the strengths of two acids of the same concentration.",
        outline: "(a) Amphoteric [1]; reacts with both acids and bases to form salt and water [1]. (b) Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O [1 formulae, 1 balance]. (c) Ca(OH)₂ + 2HNO₃ → Ca(NO₃)₂ + 2H₂O [1 formulae, 1 balance]. (d) The base reacts with the ammonium salt [1], releasing ammonia gas so nitrogen is lost from the fertiliser [1]. (e) Measure pH with universal indicator or a pH meter (or time the reaction with the same mass of magnesium) [1]; the stronger acid has the lower pH / reacts faster [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: choosing the method.** Decide how to make (a) copper(II) chloride, (b) sodium sulfate, (c) lead(II) iodide.\n\n| Salt | Soluble? | Starting materials | Method |\n|---|---|---|---|\n| copper(II) chloride | yes | copper(II) oxide (insoluble) + HCl | **excess insoluble base**, filter, crystallise |\n| sodium sulfate | yes | sodium hydroxide (alkali) + H₂SO₄ | **titration**, then repeat without indicator |\n| lead(II) iodide | **no** | lead(II) nitrate(aq) + potassium iodide(aq) | **precipitation** |\n\n**Example 2: equations.**\n\n- CuO(s) + 2HCl(aq) → CuCl₂(aq) + H₂O(l)\n- 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)\n- Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq); ionic: Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s), a **yellow** precipitate.\n\n**Example 3: precipitation method step by step** for barium sulfate.\n\n1. Mix solutions of **barium chloride** and **sodium sulfate** (or dilute sulfuric acid).\n2. A white precipitate of BaSO₄ forms at once.\n3. **Filter**; the solid stays on the paper.\n4. **Wash** it with distilled water to remove soluble sodium chloride.\n5. **Dry** it in a warm oven or between filter papers.\n\n**Example 4: how do you know the acid is used up?** When excess copper(II) oxide is added to warm sulfuric acid, black solid **remains** at the bottom even after stirring; the solution has turned **blue**. The leftover solid shows all the acid has reacted, and it is removed by filtration.\n\n**Example 5: water of crystallisation.** Blue crystals of CuSO₄·5H₂O contain 5 water molecules for each CuSO₄. Heating them drives off the water, leaving **white anhydrous** copper(II) sulfate; adding water turns it blue again. This is also a test for water."
      },
      {
        title: "Common mistakes",
        body: "- **Using the excess-solid method with sodium or potassium compounds.** They are all soluble, so you cannot see or filter off the excess. Use **titration** instead.\n- **Using sodium metal with acid.** It reacts dangerously; never make a salt this way. Metals **above** hydrogen but not too reactive (magnesium, zinc, iron) are suitable; copper does not react with dilute acids at all.\n- **Heating the solution to dryness.** This gives a powder and may decompose the salt or remove water of crystallisation. Heat to the **point of crystallisation** and then cool.\n- **Leaving the indicator in the salt.** In the titration method, note the volume, then **repeat without indicator** so the crystals are pure.\n- **Not washing a precipitate.** The other product (for example NaCl) is dissolved in the liquid around the precipitate; washing with distilled water removes it.\n- **Forgetting that the residue is the unwanted excess solid** in the excess-base method; the salt is in the **filtrate**."
      },
      {
        title: "Exam tips",
        body: "- Start by asking: **is the salt soluble?** If no → precipitation. If yes → does the starting base dissolve? If no → excess solid; if yes (Na, K, ammonium) → titration.\n- Learn the solubility rules: all **sodium, potassium and ammonium** salts and all **nitrates** are soluble; chlorides are soluble except **silver and lead(II)**; sulfates are soluble except **barium, calcium and lead(II)**; carbonates are insoluble except Na, K and ammonium.\n- In method answers, explain **why** each step is done (warming speeds up the reaction; excess makes sure all the acid reacts; filtering removes the excess).\n- Name the apparatus: beaker, glass rod, filter funnel, evaporating basin, Bunsen burner, burette, pipette, conical flask."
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
      },
      {
        name: "Water of crystallisation",
        note: "Water held in a salt's crystals, e.g. CuSO₄·5H₂O; heating gives the white anhydrous salt."
      },
      {
        name: "Choosing a method",
        note: "Insoluble salt → precipitation; soluble salt from insoluble base/metal/carbonate → excess solid; soluble salt from an alkali → titration."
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
      },
      {
        q: "Which pair of solutions would make insoluble silver chloride?",
        options: [
          "Silver nitrate and sodium nitrate",
          "Silver and hydrochloric acid",
          "Silver nitrate and sodium chloride",
          "Sodium chloride and potassium nitrate"
        ],
        answer: 2,
        why: "Ag⁺ from silver nitrate meets Cl⁻ from sodium chloride and they precipitate as AgCl."
      },
      {
        q: "In the excess-solid method, how do you know all the acid has reacted?",
        options: [
          "The solution turns colourless",
          "The mixture starts to boil",
          "Bubbles start to form",
          "Some unreacted solid remains after stirring"
        ],
        answer: 3,
        why: "If solid stays undissolved, there is no acid left to react with it."
      },
      {
        q: "Why is the titration repeated without indicator when making sodium chloride?",
        options: [
          "So the salt crystals are not contaminated by the indicator",
          "To make the reaction faster",
          "To check the burette works",
          "Because the indicator is an acid"
        ],
        answer: 0,
        why: "Using the known volumes without indicator gives a pure salt solution."
      },
      {
        q: "Which of these is soluble in water?",
        options: [
          "Calcium carbonate",
          "Calcium nitrate",
          "Lead(II) chloride",
          "Barium sulfate"
        ],
        answer: 1,
        why: "All nitrates are soluble."
      },
      {
        q: "What colour is the precipitate of lead(II) iodide?",
        options: [
          "White",
          "Blue",
          "Yellow",
          "Red-brown"
        ],
        answer: 2,
        why: "Lead(II) iodide is a bright yellow solid."
      },
      {
        q: "What is seen when water is added to white anhydrous copper(II) sulfate?",
        options: [
          "It turns pink",
          "It turns colourless",
          "It fizzes and gives off oxygen",
          "It turns blue"
        ],
        answer: 3,
        why: "The water is taken back into the crystals as water of crystallisation, forming blue hydrated copper(II) sulfate."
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
      ],
      [
        "Which carbonates are soluble?",
        "Only sodium, potassium and ammonium carbonates."
      ],
      [
        "Insoluble sulfates",
        "Barium, calcium and lead(II) sulfate."
      ],
      [
        "Insoluble chlorides",
        "Silver chloride and lead(II) chloride."
      ],
      [
        "Why wash a precipitate with distilled water?",
        "To remove soluble impurities left from the solution."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name a suitable acid and a suitable insoluble substance to make zinc chloride. (b) Name the method you would use to make potassium sulfate. (c) Write a balanced equation for zinc oxide reacting with hydrochloric acid.",
        outline: "(a) Hydrochloric acid [1]; zinc oxide, zinc carbonate or zinc [1]. (b) Titration (acid + alkali) [1]. (c) ZnO + 2HCl → ZnCl₂ + H₂O [1 formulae, 1 balance]. Total 5."
      },
      {
        prompt: "Ravi wants to make (i) pure dry crystals of sodium nitrate and (ii) a pure dry sample of calcium carbonate. (a) For (i), name the reagents, describe the method in full and explain why the excess-solid method would not work. (b) For (ii), name two solutions he could mix, write the ionic equation and describe how to obtain a pure, dry sample. (c) He obtains 4.2 g of calcium carbonate but expected 5.0 g. Calculate the percentage yield and suggest one reason it is less than 100%.",
        outline: "(a) Sodium hydroxide solution and dilute nitric acid [1]; pipette a known volume of NaOH into a conical flask, add indicator, add acid from a burette until the colour changes, note the volume [1]; repeat with the same volumes without indicator [1]; heat to the point of crystallisation, cool, filter and dry the crystals [1]; NaOH is soluble so excess cannot be seen or filtered off [1]. (b) Calcium nitrate (or chloride) solution and sodium (or potassium) carbonate solution [1]; Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s) [1]; filter, wash with distilled water, dry in a warm oven [1]. (c) 4.2 ÷ 5.0 × 100 = 84% [1]; some solid lost on the filter paper or when transferring, or some calcium carbonate stayed dissolved (any sensible loss) [1]. Total 10."
      }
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
      },
      {
        title: "Flame tests",
        body: "A **flame test** identifies some metal ions by the colour they give a hot, non-luminous Bunsen flame.\n\n**Method:** dip a clean nichrome or platinum wire (cleaned in concentrated hydrochloric acid until it gives no colour) into the solid, then hold it at the edge of a blue Bunsen flame.\n\n| Ion | Flame colour |\n|---|---|\n| lithium, Li⁺ | red |\n| sodium, Na⁺ | yellow |\n| potassium, K⁺ | lilac |\n| calcium, Ca²⁺ | orange-red |\n| barium, Ba²⁺ | light green |\n| copper(II), Cu²⁺ | blue-green |\n\nA strong yellow sodium flame can **hide** other colours, so sodium impurities make results hard to read.\n\n**Order of tests for an unknown salt:**\n\n1. Look at the **colour** of the solid and its solution (blue or green often means a transition metal).\n2. Do a **flame test** and add **NaOH(aq)** then **NH₃(aq)** to identify the cation.\n3. Add dilute acid: **fizzing** that turns limewater milky shows **carbonate**.\n4. Test for **halides** (acidified AgNO₃), **sulfate** (acidified Ba²⁺) and **nitrate** (NaOH + aluminium foil, warm: ammonia given off)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: identifying a green solid.** A green solid gives a **green** precipitate with NaOH(aq) that is insoluble in excess and slowly turns brown at the surface. With acidified barium nitrate it gives a **white precipitate**.\n\n1. Green precipitate with NaOH → **iron(II), Fe²⁺** (the brown colour is iron(II) being oxidised to iron(III) by air).\n2. White precipitate with Ba²⁺ → **sulfate, SO₄²⁻**.\n3. The solid is **iron(II) sulfate, FeSO₄**.\n4. Ionic equations: Fe²⁺(aq) + 2OH⁻(aq) → Fe(OH)₂(s); Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).\n\n**Example 2: telling Zn²⁺ from Al³⁺.** Both give a white precipitate with NaOH(aq) that dissolves in excess. Add **aqueous ammonia**:\n\n- **Zn²⁺**: white precipitate that **dissolves** in excess ammonia.\n- **Al³⁺**: white precipitate that does **not** dissolve in excess ammonia.\n\n**Example 3: a carbonate.** A white powder fizzes with dilute hydrochloric acid; the gas turns limewater milky; the flame test is orange-red.\n\n- Fizzing + milky limewater → **carbonate**, CO₃²⁻ (gas is CO₂).\n- Orange-red flame → **calcium**, Ca²⁺.\n- The solid is **calcium carbonate**: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.\n\n**Example 4: a nitrate.** A solution gives no precipitate with any of the halide or sulfate tests. Warming it with NaOH(aq) and **aluminium foil** gives a gas that turns damp red litmus **blue**: **ammonia**, so the solution contains **nitrate**, NO₃⁻."
      },
      {
        title: "Common mistakes",
        body: "- **Writing \"a precipitate forms\" without the colour.** Always give the **colour** and say what happens **in excess**.\n- **Confusing the gas tests.** Hydrogen: lighted splint **pops**. Oxygen: **glowing** splint **relights**. Carbon dioxide: limewater turns **milky**. Ammonia: **damp red litmus** turns blue. Chlorine: **damp** litmus is **bleached**.\n- **Acidifying the halide test with hydrochloric acid.** That adds chloride ions and gives a false positive. Use **nitric acid** with silver nitrate.\n- **Using sulfuric acid for the sulfate test.** It adds sulfate ions. Acidify with **nitric** (or hydrochloric) acid before adding barium ions.\n- **Mixing up Fe²⁺ and Fe³⁺.** Fe²⁺ gives a **green** precipitate; Fe³⁺ gives **red-brown**.\n- **Using dry litmus.** Gases must dissolve in the water on **damp** paper to change its colour."
      },
      {
        title: "Exam tips",
        body: "- Learn the tests in a table and practise both ways: from **result to ion** and from **ion to result**.\n- In \"identify the substance\" questions, give **evidence** for each ion separately and then name the compound.\n- Write observations, not conclusions, when asked \"what would you see\": \"white precipitate, dissolves in excess to give a colourless solution\", not \"zinc is present\".\n- Copper(II) hydroxide is **light blue**; with excess ammonia it dissolves to give a **dark blue** solution. This is a favourite question."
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
      },
      {
        name: "Flame colours",
        note: "Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Ba²⁺ light green, Cu²⁺ blue-green."
      },
      {
        name: "Carbonate test",
        note: "Add dilute acid: effervescence; the gas turns limewater milky (CO₂)."
      },
      {
        name: "Nitrate test",
        note: "Warm with NaOH(aq) and aluminium foil: ammonia is given off and turns damp red litmus blue."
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
      },
      {
        q: "Which ion gives a lilac flame?",
        options: [
          "Potassium, K⁺",
          "Sodium, Na⁺",
          "Calcium, Ca²⁺",
          "Copper(II), Cu²⁺"
        ],
        answer: 0,
        why: "Potassium compounds colour a flame lilac."
      },
      {
        q: "A green precipitate forms with aqueous sodium hydroxide. Which ion is present?",
        options: [
          "Iron(III), Fe³⁺",
          "Iron(II), Fe²⁺",
          "Copper(II), Cu²⁺",
          "Zinc, Zn²⁺"
        ],
        answer: 1,
        why: "Iron(II) hydroxide is green; iron(III) hydroxide is red-brown."
      },
      {
        q: "Which gas bleaches damp litmus paper?",
        options: [
          "Ammonia",
          "Hydrogen",
          "Chlorine",
          "Carbon dioxide"
        ],
        answer: 2,
        why: "Chlorine turns damp blue litmus red and then bleaches it white."
      },
      {
        q: "Which reagent should be added before silver nitrate when testing for chloride ions?",
        options: [
          "Dilute hydrochloric acid",
          "Dilute sulfuric acid",
          "Aqueous ammonia",
          "Dilute nitric acid"
        ],
        answer: 3,
        why: "Nitric acid removes carbonate ions without adding any halide or sulfate."
      },
      {
        q: "A solution gives a light blue precipitate with aqueous ammonia, which dissolves in excess to form a dark blue solution. Which ion is present?",
        options: [
          "Copper(II), Cu²⁺",
          "Iron(II), Fe²⁺",
          "Calcium, Ca²⁺",
          "Aluminium, Al³⁺"
        ],
        answer: 0,
        why: "Copper(II) hydroxide dissolves in excess ammonia to give a deep blue solution."
      },
      {
        q: "A white solid fizzes with dilute acid and the gas turns limewater milky. Which ion is present?",
        options: [
          "Sulfate, SO₄²⁻",
          "Carbonate, CO₃²⁻",
          "Chloride, Cl⁻",
          "Nitrate, NO₃⁻"
        ],
        answer: 1,
        why: "Carbonates react with acids to give carbon dioxide."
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
      ],
      [
        "Test for hydrogen",
        "A lighted splint gives a squeaky pop."
      ],
      [
        "Test for ammonia",
        "Turns damp red litmus paper blue."
      ],
      [
        "Test for sulfate ions",
        "Acidify, add barium nitrate or chloride: white precipitate."
      ],
      [
        "How to tell Zn²⁺ from Al³⁺",
        "Add excess aqueous ammonia: zinc's precipitate dissolves, aluminium's does not."
      ]
    ],
    practice: [
      {
        prompt: "Give the test and positive result for: (a) oxygen, (b) carbon dioxide, (c) iron(III) ions in solution, (d) iodide ions in solution.",
        outline: "(a) Glowing splint relights [1]. (b) Bubble through limewater: turns milky [1]. (c) Add NaOH(aq): red-brown precipitate (insoluble in excess) [1]. (d) Add dilute nitric acid then silver nitrate: yellow precipitate [1]. Total 4."
      },
      {
        prompt: "Solid W is a mixture of two salts. A flame test gives a yellow flame. A solution of W is tested: (1) NaOH(aq) gives a white precipitate that dissolves in excess; (2) aqueous ammonia gives a white precipitate that does not dissolve in excess; (3) acidified barium nitrate gives a white precipitate; (4) acidified silver nitrate gives no precipitate. (a) Identify the two cations and the anion, giving evidence for each. (b) Suggest the names of the two salts. (c) Write ionic equations for tests (2) and (3). (d) Explain why test (4) is useful even though it is negative.",
        outline: "(a) Na⁺ from yellow flame [1]; Al³⁺ from white ppt soluble in excess NaOH but insoluble in excess NH₃ [1]; SO₄²⁻ from white ppt with acidified Ba²⁺ [1]. (b) Sodium sulfate and aluminium sulfate [1]. (c) Al³⁺(aq) + 3OH⁻(aq) → Al(OH)₃(s) [1]; Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) [1]. (d) It shows no chloride (or bromide/iodide) is present, ruling out halide salts [1]. Total 7."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: predicting rubidium.** Rubidium is below potassium in Group I. Predict its reaction with water.\n\n1. Rubidium is further down the group, so it is **more reactive** than potassium.\n2. It reacts **violently**, may explode, and forms an **alkaline** solution (rubidium hydroxide) and hydrogen.\n3. **2Rb(s) + 2H₂O(l) → 2RbOH(aq) + H₂(g)**\n4. Reason: its outer electron is **further from the nucleus** and more **shielded**, so it is **lost more easily**.\n\n**Example 2: halogen displacement.** Which mixtures react? (a) chlorine + sodium bromide, (b) iodine + potassium chloride, (c) bromine + potassium iodide.\n\n| Mixture | Reaction? | Why |\n|---|---|---|\n| (a) | **yes**: Cl₂ + 2NaBr → 2NaCl + Br₂ (orange solution) | Cl is more reactive than Br |\n| (b) | **no** | I is less reactive than Cl |\n| (c) | **yes**: Br₂ + 2KI → 2KBr + I₂ (brown solution) | Br is more reactive than I |\n\nIonic equation for (a): **Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)**\n\n**Example 3: using data to predict.** Melting points of Group I metals: Li 181 °C, Na 98 °C, K 63 °C. Predict for rubidium.\n\nThe melting point **decreases** down the group, so rubidium will melt below 63 °C (the actual value is about 39 °C). Any answer between about 30 °C and 55 °C is a sensible prediction.\n\n**Example 4: transition element or not?** A metal has a melting point of 1538 °C, density 7.9 g/cm³, forms green and yellow-brown compounds and is used as a catalyst in making ammonia. It has **high melting point, high density, coloured compounds** and **catalytic** activity, so it is a **transition element** (it is iron, with ions Fe²⁺ and Fe³⁺: **variable oxidation states**)."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up the two trends.** Group I reactivity **increases** down the group; Group VII reactivity **decreases** down the group.\n- **Explaining Group VII the same way as Group I.** Halogens react by **gaining** an electron. Down the group the outer shell is further from the nucleus, so an extra electron is **attracted less strongly**.\n- **Saying the alkali metal solution is acidic.** The hydroxide formed makes the water **alkaline** (universal indicator turns purple).\n- **Writing halogens as single atoms**: chlorine is **Cl₂**, bromine **Br₂**, iodine **I₂**. Halide ions are Cl⁻, Br⁻, I⁻.\n- **Confusing halogen and halide.** The **halogen** is the element (chlorine); the **halide** is the ion (chloride).\n- **Saying noble gases have 8 outer electrons** without exception: **helium has 2**, which is a full first shell."
      },
      {
        title: "Exam tips",
        body: "- Learn the halogen states and colours: **chlorine** pale yellow-green gas; **bromine** red-brown liquid (orange in water); **iodine** grey-black solid (purple vapour; brown in water).\n- For \"describe what you see\" with Group I metals in water, give several observations: **floats**, **fizzes**, **moves around**, **melts into a ball** (Na, K), **lilac flame** (K), **gets smaller and disappears**.\n- In prediction questions, state the **trend**, then the **predicted value or behaviour**, then the **reason**.\n- Uses to remember: **noble gases**: helium in balloons (low density, unreactive), argon in light bulbs (unreactive); **transition elements**: iron in the Haber process, nickel and vanadium(V) oxide as catalysts."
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
      },
      {
        name: "Halogen colours",
        note: "Chlorine pale yellow-green gas; bromine red-brown liquid; iodine grey-black solid giving purple vapour."
      },
      {
        name: "Noble gas uses",
        note: "Helium in balloons (low density, unreactive); argon in light bulbs (unreactive)."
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
      },
      {
        q: "What colour does universal indicator turn in the solution left after sodium reacts with water?",
        options: [
          "Red",
          "Green",
          "Purple",
          "Yellow"
        ],
        answer: 2,
        why: "Sodium hydroxide is a strong alkali, so the pH is high."
      },
      {
        q: "Which pair would react together?",
        options: [
          "Iodine and potassium bromide",
          "Bromine and potassium chloride",
          "Iodine and sodium chloride",
          "Bromine and potassium iodide"
        ],
        answer: 3,
        why: "A more reactive halogen displaces a less reactive one from its salt; bromine is more reactive than iodine."
      },
      {
        q: "Why does reactivity increase down Group I?",
        options: [
          "The outer electron is further from the nucleus and lost more easily",
          "The atoms gain electrons more easily",
          "There are more outer electrons",
          "The nucleus has fewer protons"
        ],
        answer: 0,
        why: "Greater distance and shielding weaken the attraction for the single outer electron."
      },
      {
        q: "What is the state of bromine at room temperature?",
        options: [
          "Gas",
          "Liquid",
          "Solid",
          "Plasma"
        ],
        answer: 1,
        why: "Bromine is one of only two elements that are liquid at room temperature."
      },
      {
        q: "Which property shows that iron is a transition element and sodium is not?",
        options: [
          "Iron conducts electricity",
          "Iron is a metal",
          "Iron forms coloured compounds",
          "Iron reacts with acids"
        ],
        answer: 2,
        why: "Coloured compounds are typical of transition elements; Group I compounds are white."
      },
      {
        q: "Why is argon used in filament light bulbs?",
        options: [
          "It glows bright yellow",
          "It is lighter than air",
          "It conducts electricity well",
          "It is unreactive, so the hot filament does not burn"
        ],
        answer: 3,
        why: "Argon does not react with the hot metal filament."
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
      ],
      [
        "Halogen vs halide",
        "Halogen = element (Cl₂); halide = ion (Cl⁻)."
      ],
      [
        "Products of a Group I metal + water",
        "Metal hydroxide (alkaline) + hydrogen."
      ],
      [
        "Colour of iodine in aqueous solution",
        "Brown."
      ],
      [
        "Variable oxidation states",
        "Transition metals form ions with different charges, e.g. Fe²⁺ and Fe³⁺."
      ]
    ],
    practice: [
      {
        prompt: "(a) State the trend in melting point going down Group I. (b) Name the gas given off when lithium reacts with water and give its test. (c) Give the electron arrangement of a lithium atom and explain why lithium is in Group I.",
        outline: "(a) Decreases [1]. (b) Hydrogen [1]; lighted splint gives a squeaky pop [1]. (c) 2.1 [1]; one electron in the outer shell [1]. Total 5."
      },
      {
        prompt: "The table gives information on three halogens. Fluorine: pale yellow gas, b.p. −188 °C. Chlorine: yellow-green gas, b.p. −34 °C. Bromine: red-brown liquid, b.p. 59 °C. (a) Describe the trend in boiling point and predict the state of iodine at room temperature. (b) Chlorine is bubbled into potassium iodide solution. Write the balanced equation and the ionic equation, and state the colour change. (c) Explain, in terms of electrons, why chlorine is more reactive than iodine. (d) Predict whether fluorine would displace chlorine from sodium chloride solution and explain.",
        outline: "(a) Boiling point increases down the group [1]; iodine is solid [1]. (b) Cl₂ + 2KI → 2KCl + I₂ [1]; Cl₂ + 2I⁻ → 2Cl⁻ + I₂ [1]; colourless to brown [1]. (c) Halogens react by gaining an electron [1]; chlorine's outer shell is nearer the nucleus/less shielded so it attracts an extra electron more strongly [1]. (d) Yes [1]; fluorine is more reactive than chlorine (above it in the group) [1]. Total 9."
      }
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
      },
      {
        title: "Reactions of metals and thermal stability",
        body: "**How metals react** shows their place in the reactivity series:\n\n| Metal | Cold water | Steam | Dilute HCl |\n|---|---|---|---|\n| potassium, sodium | violent; hydroxide + H₂ | (too dangerous) | explosive |\n| calcium | steady fizzing; Ca(OH)₂ + H₂ | (too dangerous) | very fast |\n| magnesium | very slow | burns; MgO + H₂ | fast fizzing |\n| zinc, iron | none | oxide + H₂ (when hot) | steady / slow fizzing |\n| copper, silver, gold | none | none | **no reaction** |\n\n- Metal + water → metal **hydroxide** + hydrogen: Ca + 2H₂O → Ca(OH)₂ + H₂\n- Metal + steam → metal **oxide** + hydrogen: Mg + H₂O → MgO + H₂\n- Metal + acid → salt + hydrogen: Zn + 2HCl → ZnCl₂ + H₂\n\n**Why the order?** More reactive metals **lose electrons more easily** to form positive ions. That is also why a more reactive metal displaces a less reactive one: it gives its electrons to the ions of the less reactive metal.\n\n**Thermal stability.** The less reactive the metal, the **more easily** its compounds decompose on heating:\n\n- Sodium and potassium carbonates do **not** decompose in a Bunsen flame.\n- Calcium, zinc and copper(II) carbonates decompose to the **oxide + CO₂**: CuCO₃ → CuO + CO₂ (green powder turns black).\n- Copper(II) hydroxide decomposes to copper(II) oxide and water.\n\n**Uses linked to properties:**\n\n| Metal | Property | Use |\n|---|---|---|\n| aluminium | low density, resists corrosion | aircraft, drink cans, window frames |\n| copper | good conductor, ductile | electrical wiring |\n| stainless steel | hard, resists rusting | cutlery, kitchen sinks |\n| zinc | more reactive than iron | galvanising |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: placing an unknown metal.** Metal M does not react with cold water but fizzes slowly with dilute HCl. It displaces copper from copper(II) sulfate but not zinc from zinc sulfate. Where is M?\n\n1. Reacts with acid → above hydrogen.\n2. Displaces copper → above copper.\n3. Does not displace zinc → below zinc.\n4. So M lies **between zinc and hydrogen** (it could be iron).\n\n**Example 2: choosing an extraction method.** How would you extract (a) zinc from zinc oxide, (b) magnesium from magnesium chloride?\n\n- (a) Zinc is **below carbon**: heat with carbon. **ZnO + C → Zn + CO**. Carbon is the **reducing agent**.\n- (b) Magnesium is **above carbon**: carbon cannot remove the chlorine, so use **electrolysis** of molten magnesium chloride.\n\n**Example 3: displacement observations and ionic equation.** Zinc powder is added to blue copper(II) sulfate solution.\n\n- Seen: **pink-brown solid** forms; blue colour **fades** to colourless; mixture gets **warm**.\n- Equation: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)\n- Ionic: **Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)** (sulfate ions are spectators).\n\n**Example 4: corrosion investigation.** Four iron nails are set up: (A) in air and tap water, (B) in boiled water under a layer of oil, (C) in dry air with calcium chloride, (D) in salt water. After a week: A rusty, B none, C none, D very rusty.\n\n- B shows rusting needs **oxygen** (boiled water has no dissolved air; oil keeps air out).\n- C shows rusting needs **water** (calcium chloride dries the air).\n- D shows **salt speeds up** rusting, which is why cars and railings near the sea in Mauritius need extra care."
      },
      {
        title: "Common mistakes",
        body: "- **Saying aluminium is unreactive.** It is high in the reactivity series; it only **appears** unreactive because of its protective **oxide layer**.\n- **Thinking sacrificial protection is just a barrier.** Zinc protects even when scratched because it is **more reactive** and corrodes first (it loses electrons instead of iron).\n- **Using \"rust\" for every metal.** Only iron and steel **rust**; other metals **corrode**.\n- **Naming carbon (coke) as the reducing agent for iron ore.** In the blast furnace the main reducing agent is **carbon monoxide**.\n- **Forgetting slag.** Limestone is there to remove **silicon dioxide (sand)** as **calcium silicate (slag)**.\n- **Saying an alloy is a compound.** An alloy is a **mixture**; its elements are not chemically bonded in fixed proportions."
      },
      {
        title: "Exam tips",
        body: "- Learn the reactivity series with a memory line, for example: **K**ind **N**ice **C**ats **M**ake **A** **C**lean **Z**one **F**or **H**appy **C**heerful **S**illy **G**oats (K, Na, Ca, Mg, Al, C, Zn, Fe, H, Cu, Ag, Au).\n- Displacement answers need **observations** (colour of solid formed, colour change of solution) and an **ionic equation**.\n- For \"explain why alloys are harder\", mention **different-sized atoms** that **disrupt the layers**, so the layers **cannot slide** easily.\n- Link each extraction step to its **purpose**: heat, make CO, reduce ore, remove impurity."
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
      },
      {
        name: "Metal + water / steam",
        note: "Metal + cold water → hydroxide + hydrogen; metal + steam → oxide + hydrogen."
      },
      {
        name: "Thermal decomposition of carbonates",
        note: "Less reactive metals' carbonates decompose more easily: CuCO₃ → CuO + CO₂; Na₂CO₃ does not decompose in a Bunsen flame."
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
      },
      {
        q: "What are the products when magnesium reacts with steam?",
        options: [
          "Magnesium oxide and hydrogen",
          "Magnesium hydroxide and hydrogen",
          "Magnesium oxide and oxygen",
          "Magnesium hydroxide and oxygen"
        ],
        answer: 0,
        why: "With steam a metal forms its oxide and hydrogen."
      },
      {
        q: "Why is aluminium used for aircraft bodies?",
        options: [
          "It is the most reactive metal",
          "It has a low density and resists corrosion",
          "It is a very good magnet",
          "It is cheap to extract by carbon reduction"
        ],
        answer: 1,
        why: "Its low density keeps aircraft light, and the oxide layer protects it."
      },
      {
        q: "Which mixture would react?",
        options: [
          "Copper and iron(II) sulfate solution",
          "Silver and copper(II) nitrate solution",
          "Magnesium and zinc sulfate solution",
          "Zinc and magnesium sulfate solution"
        ],
        answer: 2,
        why: "Magnesium is more reactive than zinc, so it displaces zinc."
      },
      {
        q: "In the experiment on rusting, why is the water boiled before adding the nail?",
        options: [
          "To kill bacteria",
          "To dissolve the salt",
          "To make the water evaporate",
          "To remove dissolved air (oxygen)"
        ],
        answer: 3,
        why: "Boiling drives out dissolved gases, so the test shows whether oxygen is needed."
      },
      {
        q: "Which carbonate does NOT decompose when heated in a Bunsen flame?",
        options: [
          "Sodium carbonate",
          "Copper(II) carbonate",
          "Zinc carbonate",
          "Calcium carbonate"
        ],
        answer: 0,
        why: "Carbonates of very reactive metals such as sodium are thermally stable."
      },
      {
        q: "Which ionic equation shows iron displacing copper?",
        options: [
          "Cu(s) + Fe²⁺(aq) → Cu²⁺(aq) + Fe(s)",
          "Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)",
          "Fe²⁺(aq) + Cu²⁺(aq) → Fe(s) + Cu(s)",
          "Fe(s) + SO₄²⁻(aq) → FeSO₄(s)"
        ],
        answer: 1,
        why: "Iron atoms lose electrons to copper ions; sulfate ions are spectators."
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
      ],
      [
        "Metal + steam →",
        "Metal oxide + hydrogen."
      ],
      [
        "Why does aluminium appear unreactive?",
        "A thin, tough oxide layer protects it."
      ],
      [
        "Main ore of aluminium",
        "Bauxite."
      ],
      [
        "What is slag?",
        "Calcium silicate, formed when CaO removes SiO₂ in the blast furnace."
      ]
    ],
    practice: [
      {
        prompt: "(a) Put these metals in order of reactivity, most reactive first: copper, magnesium, iron, potassium. (b) Name the products when calcium reacts with cold water. (c) Give one use of copper and the property that makes it suitable.",
        outline: "(a) potassium, magnesium, iron, copper [2; 1 if one pair swapped]. (b) Calcium hydroxide and hydrogen [1]. (c) Electrical wiring – good conductor and ductile (or water pipes – does not react with water) [1]. Total 4."
      },
      {
        prompt: "A student adds four metals, P, Q, R and S, to dilute hydrochloric acid. P: no bubbles. Q: rapid bubbles. R: slow bubbles. S: very rapid bubbles, metal disappears quickly. (a) Put the metals in order of reactivity. (b) Name the gas and give its test. (c) Q is magnesium. Write the balanced equation with state symbols. (d) Explain, in terms of electrons, why magnesium displaces iron from iron(II) sulfate, and write the ionic equation. (e) Explain why the steel hull of a fishing boat at Port Louis can be protected by bolting blocks of magnesium to it, and why the blocks must be replaced.",
        outline: "(a) S > Q > R > P [1]. (b) Hydrogen; squeaky pop with a lighted splint [1]. (c) Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) [1 equation, 1 state symbols]. (d) Magnesium loses electrons more readily than iron [1]; Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s) [1]. (e) Magnesium is more reactive than iron so it corrodes/oxidises instead of the iron (sacrificial protection) [1]; it gives electrons to the iron [1]; the magnesium is used up over time [1]. Total 9."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: oxidation numbers.** Find the oxidation number of (a) Mn in KMnO₄, (b) Cr in Cr₂O₇²⁻, (c) N in NH₄⁺.\n\n1. (a) K = +1, O = −2 each. Compound total is 0: +1 + Mn + 4(−2) = 0 → Mn = **+7**.\n2. (b) Ion total is −2: 2Cr + 7(−2) = −2 → 2Cr = +12 → Cr = **+6**.\n3. (c) H = +1 each, ion total +1: N + 4(+1) = +1 → N = **−3**.\n\n**Example 2: identifying redox.** In Fe₂O₃ + 3CO → 2Fe + 3CO₂:\n\n- Fe: +3 → 0, **decreases**, so iron(III) oxide is **reduced**.\n- C: +2 (in CO) → +4 (in CO₂), **increases**, so carbon monoxide is **oxidised**.\n- CO is the **reducing agent**; Fe₂O₃ is the **oxidising agent**.\n\n**Example 3: half-equations.** Chlorine water is added to iron(II) chloride solution: 2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻.\n\n- Oxidation: **Fe²⁺ → Fe³⁺ + e⁻** (multiply by 2 to balance electrons)\n- Reduction: **Cl₂ + 2e⁻ → 2Cl⁻**\n- Seen: pale green solution turns **yellow-brown**.\n\n**Example 4: is it redox?** NaOH + HCl → NaCl + H₂O.\n\nCheck oxidation numbers: Na +1 → +1, Cl −1 → −1, H +1 → +1, O −2 → −2. **No change**, so this neutralisation is **not** a redox reaction.\n\n**Example 5: tests.** Potassium iodide solution is added to a solution of an unknown substance and it turns **brown**. Iodide ions have been **oxidised** to iodine, so the unknown is an **oxidising agent**. Acidified potassium manganate(VII) going **purple to colourless** shows a **reducing agent**."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up oxidising agent and the substance oxidised.** The oxidising agent is the one that is **reduced**; it takes electrons from something else.\n- **Forgetting electrons balance.** In a full ionic equation the electrons lost must equal the electrons gained; multiply half-equations so they match before adding.\n- **Putting electrons on the wrong side.** Oxidation: electrons on the **right** (products). Reduction: electrons on the **left** (reactants).\n- **Giving uncombined elements a charge.** Any element on its own (Cu, O₂, Cl₂) has oxidation number **0**.\n- **Forgetting the sign.** Write oxidation numbers with a sign: **+2**, **−1**, not just 2 or 1.\n- **Using Roman numerals wrongly.** In iron(III) chloride, the (III) is the oxidation number of iron, **+3**; it is not the number of chlorine atoms (though here it happens to be 3)."
      },
      {
        title: "Exam tips",
        body: "- When asked to \"explain, in terms of electrons\", say **which species loses** electrons (oxidised) and **which gains** them (reduced), with the number of electrons.\n- When asked to \"use oxidation numbers\", write the number **before and after** for the element that changes and state increase = oxidation, decrease = reduction.\n- Learn the colour changes: **KMnO₄** purple → colourless (with a reducing agent); **KI** colourless → brown (with an oxidising agent); **Fe²⁺** pale green → **Fe³⁺** yellow-brown.\n- Remember that metal displacement, combustion, extraction of metals and electrolysis are all redox reactions."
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
      },
      {
        name: "Oxidising agent",
        note: "A substance that oxidises another substance and is itself reduced (gains electrons)."
      },
      {
        name: "Reducing agent",
        note: "A substance that reduces another substance and is itself oxidised (loses electrons)."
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
      },
      {
        q: "What is the oxidation number of manganese in KMnO₄?",
        options: [
          "+4",
          "+2",
          "+7",
          "−7"
        ],
        answer: 2,
        why: "+1 + Mn + 4(−2) = 0, so Mn = +7."
      },
      {
        q: "In the half-equation Fe²⁺ → Fe³⁺ + e⁻, what happens to the iron(II) ion?",
        options: [
          "It is reduced",
          "It is neutralised",
          "It is precipitated",
          "It is oxidised"
        ],
        answer: 3,
        why: "It loses an electron, and its oxidation number increases."
      },
      {
        q: "Which reaction is NOT a redox reaction?",
        options: [
          "HCl + NaOH → NaCl + H₂O",
          "Zn + CuSO₄ → ZnSO₄ + Cu",
          "2Mg + O₂ → 2MgO",
          "Cl₂ + 2KBr → 2KCl + Br₂"
        ],
        answer: 0,
        why: "No element changes its oxidation number in neutralisation."
      },
      {
        q: "In CuO + H₂ → Cu + H₂O, which is the reducing agent?",
        options: [
          "Copper(II) oxide",
          "Hydrogen",
          "Copper",
          "Water"
        ],
        answer: 1,
        why: "Hydrogen removes oxygen from copper(II) oxide and is itself oxidised."
      },
      {
        q: "What colour change shows that iodide ions have been oxidised?",
        options: [
          "Purple to colourless",
          "Brown to colourless",
          "Colourless to brown",
          "Green to blue"
        ],
        answer: 2,
        why: "Iodide ions (colourless) are oxidised to iodine, which is brown in solution."
      },
      {
        q: "What is the oxidation number of chlorine in Cl₂?",
        options: [
          "−1",
          "+1",
          "+2",
          "0"
        ],
        answer: 3,
        why: "Uncombined elements always have an oxidation number of 0."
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
      ],
      [
        "Oxidising agent",
        "Accepts electrons; is itself reduced."
      ],
      [
        "Reducing agent",
        "Gives electrons; is itself oxidised."
      ],
      [
        "Oxidation number of oxygen in compounds",
        "Usually −2."
      ],
      [
        "Fe²⁺ to Fe³⁺ colour change",
        "Pale green to yellow-brown."
      ]
    ],
    practice: [
      {
        prompt: "In the reaction 2Mg + O₂ → 2MgO: (a) state which substance is oxidised, (b) write the half-equation for magnesium, (c) give the oxidation number of oxygen before and after the reaction.",
        outline: "(a) Magnesium [1]. (b) Mg → Mg²⁺ + 2e⁻ [1]. (c) 0 before [1], −2 after [1]. Total 4."
      },
      {
        prompt: "Acidified potassium dichromate(VI) changes from orange to green when sulfur dioxide is bubbled through it. In the reaction, Cr₂O₇²⁻ becomes Cr³⁺ and SO₂ becomes SO₄²⁻. (a) Calculate the oxidation number of chromium in Cr₂O₇²⁻ and in Cr³⁺. (b) Calculate the oxidation number of sulfur in SO₂ and in SO₄²⁻. (c) Use your answers to identify the oxidising agent and the reducing agent, explaining your choice. (d) Write the two half-equations for the reaction 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, and state what is seen.",
        outline: "(a) 2Cr + 7(−2) = −2 → Cr = +6 [1]; Cr³⁺ = +3 [1]. (b) SO₂: S = +4 [1]; SO₄²⁻: S + 4(−2) = −2 → +6 [1]. (c) Dichromate is the oxidising agent, as Cr is reduced (+6 → +3) [1]; SO₂ is the reducing agent, as S is oxidised (+4 → +6) [1]. (d) Fe³⁺ + e⁻ → Fe²⁺ [1]; 2I⁻ → I₂ + 2e⁻ [1]; yellow-brown solution turns darker brown (iodine formed) / colour changes to brown [1]. Total 9."
      }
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
      },
      {
        title: "Fertilisers and the nitrogen in air",
        body: "Plants need **nitrogen (N)**, **phosphorus (P)** and **potassium (K)** for healthy growth. **NPK fertilisers** supply these as soluble salts:\n\n| Element | Supplied by | Helps |\n|---|---|---|\n| N | ammonium nitrate, ammonium sulfate, urea | leaf growth, proteins |\n| P | ammonium phosphate, superphosphate | roots |\n| K | potassium chloride, potassium sulfate | flowers, fruit, disease resistance |\n\n**Calculating percentage of nitrogen:** in ammonium nitrate, NH₄NO₃, Mr = 14 + 4 + 14 + 48 = 80; mass of N = 28.\n\n% N = 28 ÷ 80 × 100 = **35%**\n\n**Problems with too much fertiliser:** rain washes nitrates and phosphates into rivers and lagoons. Algae grow rapidly (**eutrophication**), block light, die and are decomposed by bacteria that use up dissolved oxygen, so fish die. Careful use of fertiliser on cane fields helps protect Mauritius's lagoons and coral reefs.\n\n**Oxides of nitrogen and the air:** in a hot car engine, nitrogen and oxygen from air react to form **nitrogen monoxide**: N₂ + O₂ → 2NO. This is oxidised further to NO₂, which causes **acid rain** and **photochemical smog**.\n\n**Acid rain** (from SO₂ and NO₂) damages limestone buildings, kills trees and lowers the pH of lakes. It is reduced by **flue gas desulfurisation** (calcium oxide or calcium carbonate reacts with SO₂ in power-station chimneys), low-sulfur fuels, and catalytic converters."
      },
      {
        title: "Worked examples",
        body: "**Example 1: percentage of oxygen.** A 100 cm³ sample of air is passed backwards and forwards over heated copper until the volume stops changing. The final volume is 79 cm³.\n\n1. Oxygen used = 100 − 79 = **21 cm³**.\n2. Percentage of oxygen = 21 ÷ 100 × 100 = **21%**.\n3. The copper turns from pink-brown to **black** copper(II) oxide: 2Cu + O₂ → 2CuO.\n\n**Example 2: comparing fertilisers.** Which contains a higher percentage of nitrogen: ammonium sulfate, (NH₄)₂SO₄, or urea, CO(NH₂)₂? (Ar: H 1, C 12, N 14, O 16, S 32)\n\n- (NH₄)₂SO₄: Mr = 2(14 + 4) + 32 + 64 = **132**; N = 28; % N = 28 ÷ 132 × 100 = **21.2%**.\n- CO(NH₂)₂: Mr = 12 + 16 + 2(14 + 2) = **60**; N = 28; % N = 28 ÷ 60 × 100 = **46.7%**.\n- Urea has the higher percentage of nitrogen.\n\n**Example 3: catalytic converter equations.**\n\n- Carbon monoxide is oxidised: **2CO + O₂ → 2CO₂**\n- Nitrogen monoxide is reduced by CO: **2NO + 2CO → N₂ + 2CO₂**\n- Unburnt hydrocarbons are oxidised to CO₂ and H₂O.\n\n**Example 4: is the liquid pure water?** A colourless liquid turns white anhydrous copper(II) sulfate **blue**: it **contains** water. To show it is **pure** water, check it **boils at exactly 100 °C** (and freezes at 0 °C) at normal pressure."
      },
      {
        title: "Common mistakes",
        body: "- **Saying the cobalt(II) chloride test shows pure water.** It shows water is **present**. Purity needs the **boiling point** (100 °C) or melting point (0 °C).\n- **Confusing the ozone layer with the greenhouse effect.** Greenhouse gases (CO₂, methane) **trap heat**; the ozone layer is a separate issue about ultraviolet light.\n- **Thinking chlorination removes solids.** **Filtration** and **sedimentation** remove solids; **chlorine kills bacteria**.\n- **Saying carbon monoxide causes acid rain.** CO is **toxic** (it stops blood carrying oxygen); acid rain comes from **SO₂** and **oxides of nitrogen**.\n- **Forgetting where NO comes from.** Oxides of nitrogen form from the **nitrogen in air** reacting in hot engines, not from nitrogen in the fuel.\n- **Mixing up the gases in air.** Nitrogen ~78%, oxygen ~21%, argon ~0.9%, carbon dioxide ~0.04%."
      },
      {
        title: "Exam tips",
        body: "- For each pollutant learn **source → effect → solution**: CO (incomplete combustion → toxic → catalytic converter, good ventilation); SO₂ (sulfur in fuels → acid rain → desulfurisation); NOₓ (car engines → acid rain, smog → catalytic converter); methane (cattle, rice fields, landfill → greenhouse gas).\n- Show working in percentage-of-element questions: Mr, mass of the element, then the percentage.\n- When describing water treatment, give each stage **and its purpose** in order: screening, sedimentation, filtration (sand and gravel), chlorination.\n- Climate change answers should link **more CO₂ → more heat trapped → higher average temperature → effects** such as sea-level rise, which matters for an island nation like Mauritius."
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
      },
      {
        name: "NPK fertilisers",
        note: "Supply nitrogen, phosphorus and potassium as soluble salts, e.g. ammonium nitrate, ammonium phosphate, potassium chloride."
      },
      {
        name: "Eutrophication",
        note: "Excess fertiliser in water → algae bloom → algae die and decompose → oxygen used up → fish die."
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
      },
      {
        q: "100 cm³ of air is passed over hot copper until no further change. What volume of gas remains?",
        options: [
          "About 79 cm³",
          "About 21 cm³",
          "About 99 cm³",
          "About 50 cm³"
        ],
        answer: 0,
        why: "The copper removes the oxygen (about 21%), leaving about 79 cm³."
      },
      {
        q: "What is the percentage by mass of nitrogen in ammonium nitrate, NH₄NO₃ (Mr = 80)?",
        options: [
          "17.5%",
          "35%",
          "28%",
          "80%"
        ],
        answer: 1,
        why: "Mass of N is 28, and 28 ÷ 80 × 100 = 35%."
      },
      {
        q: "Which element do plants need for healthy roots?",
        options: [
          "Sodium",
          "Chlorine",
          "Phosphorus",
          "Argon"
        ],
        answer: 2,
        why: "Phosphorus (P in NPK) helps root growth."
      },
      {
        q: "How does a catalytic converter remove nitrogen monoxide?",
        options: [
          "It oxidises NO to nitric acid",
          "It dissolves NO in water",
          "It burns NO to make sulfur dioxide",
          "It reduces NO to nitrogen"
        ],
        answer: 3,
        why: "In the converter, 2NO + 2CO → N₂ + 2CO₂."
      },
      {
        q: "What is the main cause of eutrophication in lagoons?",
        options: [
          "Fertilisers washed in from farmland",
          "Chlorine from swimming pools",
          "Carbon monoxide from cars",
          "Argon dissolving in the sea"
        ],
        answer: 0,
        why: "Nitrates and phosphates feed rapid algae growth."
      },
      {
        q: "How can you show that a colourless liquid is pure water?",
        options: [
          "It turns anhydrous copper(II) sulfate blue",
          "It boils at exactly 100 °C at normal pressure",
          "It turns blue cobalt(II) chloride paper pink",
          "It has no smell"
        ],
        answer: 1,
        why: "The colour tests only show water is present; a fixed boiling point shows purity."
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
      ],
      [
        "What does NPK stand for?",
        "Nitrogen, phosphorus, potassium."
      ],
      [
        "Where does NO in car exhaust come from?",
        "Nitrogen and oxygen from air reacting in the hot engine."
      ],
      [
        "What is flue gas desulfurisation?",
        "Removing SO₂ from chimney gases using calcium oxide or calcium carbonate."
      ],
      [
        "Test for pure water",
        "Boils at 100 °C / freezes at 0 °C."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name two greenhouse gases and give one source of each. (b) Name the pollutant formed by incomplete combustion of fuels. (c) Give the purpose of filtration in water treatment.",
        outline: "(a) Carbon dioxide – burning fossil fuels [1]; methane – cattle, rice paddies or decomposing waste/landfill [1]. (b) Carbon monoxide [1]. (c) Removes small insoluble particles [1]. Total 4."
      },
      {
        prompt: "A farmer chooses between potassium nitrate, KNO₃, and ammonium phosphate, (NH₄)₃PO₄, for a vegetable plot. (Ar: H 1, N 14, O 16, P 31, K 39) (a) Calculate the percentage by mass of nitrogen in each fertiliser. (b) State which other essential element each provides. (c) Explain how over-use of fertiliser near the coast could harm fish in a lagoon. (d) The farmer also burns diesel in a pump. Explain how this can lead to acid rain and give one effect of acid rain.",
        outline: "(a) KNO₃: Mr = 39 + 14 + 48 = 101 [1]; % N = 14 ÷ 101 × 100 = 13.9% [1]. (NH₄)₃PO₄: Mr = 3(18) + 31 + 64 = 149 [1]; % N = 42 ÷ 149 × 100 = 28.2% [1]. (b) KNO₃ gives potassium; ammonium phosphate gives phosphorus [1]. (c) Fertiliser washed into the lagoon causes algae to grow rapidly [1]; algae die and bacteria decompose them, using up dissolved oxygen [1]; fish die from lack of oxygen [1]. (d) Sulfur in diesel forms SO₂ / high temperature forms oxides of nitrogen [1]; these dissolve in rain to form acids [1]; any effect: damages buildings, kills trees or aquatic life, acidifies soil [1]. Total 11."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: a titration table.** A student titrates 25.0 cm³ of sodium hydroxide with hydrochloric acid.\n\n| | Rough | 1 | 2 | 3 |\n|---|---|---|---|---|\n| final reading / cm³ | 24.60 | 24.20 | 48.10 | 24.35 |\n| initial reading / cm³ | 0.00 | 0.10 | 24.20 | 0.20 |\n| titre / cm³ | 24.60 | **24.10** | **23.90** | **24.15** |\n\n1. Titre = final − initial for each.\n2. Concordant titres are within **0.10 cm³**: 24.10 and 24.15 agree; 23.90 does not.\n3. Mean = (24.10 + 24.15) ÷ 2 = **24.125**, written as **24.13 cm³** (two decimal places, to match the readings).\n\n**Example 2: rate from a graph.** In a reaction of magnesium ribbon with acid, 48 cm³ of hydrogen is collected in the first 20 s and the total after 120 s is 90 cm³.\n\n- Mean rate in the first 20 s = 48 ÷ 20 = **2.4 cm³/s**.\n- Mean rate over the whole 120 s = 90 ÷ 120 = **0.75 cm³/s**.\n- The rate is **highest at the start** (most acid particles) and slows as the acid is used up.\n\n**Example 3: writing good observations.** Copper(II) carbonate is heated.\n\n- Poor: \"it changed colour\".\n- Good: \"**green** powder turned **black**; a gas was given off that turned **limewater milky**\".\n\n**Example 4: identifying an anomalous result.** Times for a cross to disappear at the same temperature: 41 s, 43 s, 58 s, 42 s. The 58 s value is **anomalous** (far from the others). Leave it out and find the mean of the others: (41 + 43 + 42) ÷ 3 = **42 s**."
      },
      {
        title: "Common mistakes",
        body: "- **Writing burette readings to one decimal place.** Always write **two** decimal places, ending in 0 or 5 (e.g. 24.10, not 24.1).\n- **Including the rough titre in the mean.** The rough titre is only a guide; use **concordant** titres only.\n- **Vague safety answers.** \"Be careful\" scores nothing. Say **what** and **why**: \"wear goggles because the acid is corrosive\".\n- **Reading the meniscus from above or below.** Read at **eye level**, at the **bottom** of the meniscus.\n- **Changing more than one variable.** In a fair test only the **independent variable** changes; keep everything else the same.\n- **Confusing accuracy and precision.** **Precise** readings are close to each other; **accurate** readings are close to the true value."
      },
      {
        title: "Exam tips",
        body: "- Practical questions reward **clear method steps**: what to measure, with which apparatus, how often, and how to keep it a fair test.\n- Choose the apparatus to suit the scale: 25.0 cm³ of solution → **pipette**; gas every 10 s → **gas syringe**; mass loss → **balance**; time → **stopwatch**.\n- On graphs: label axes with **quantity and unit**, choose a scale that uses **more than half** the grid, plot points with neat crosses and draw a **smooth curve or best-fit line**, not dot-to-dot.\n- For \"suggest an improvement\", give a specific change: repeat and take a mean, use a burette instead of a measuring cylinder, use a gas syringe instead of collecting over water, use a water bath to control temperature."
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
      },
      {
        name: "Mean titre",
        note: "Average only the concordant titres (within 0.10 cm³); never include the rough titre."
      },
      {
        name: "Fair test",
        note: "Change only the independent variable; measure the dependent variable; keep the control variables the same."
      },
      {
        name: "Anomalous result",
        note: "A result that does not fit the pattern; repeat it or leave it out of the mean."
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
      },
      {
        q: "Initial burette reading 0.50 cm³; final reading 23.85 cm³. What is the titre?",
        options: [
          "24.35 cm³",
          "23.80 cm³",
          "23.35 cm³",
          "22.35 cm³"
        ],
        answer: 2,
        why: "Titre = 23.85 − 0.50 = 23.35 cm³."
      },
      {
        q: "What is the main hazard of concentrated sodium hydroxide?",
        options: [
          "It is flammable",
          "It is explosive",
          "It is radioactive",
          "It is corrosive"
        ],
        answer: 3,
        why: "Strong alkalis damage skin and eyes; wear goggles and gloves."
      },
      {
        q: "Four times are measured: 30 s, 31 s, 29 s and 45 s. Which is anomalous?",
        options: [
          "45 s",
          "30 s",
          "31 s",
          "29 s"
        ],
        answer: 0,
        why: "45 s is far from the other three, which agree closely."
      },
      {
        q: "Which variable is plotted on the x-axis of a graph?",
        options: [
          "The dependent variable",
          "The independent variable",
          "A control variable",
          "The anomalous result"
        ],
        answer: 1,
        why: "The variable you change goes on the horizontal axis."
      },
      {
        q: "In the first 20 s of a reaction, 50 cm³ of gas is collected. What is the mean rate?",
        options: [
          "0.4 cm³/s",
          "1000 cm³/s",
          "2.5 cm³/s",
          "70 cm³/s"
        ],
        answer: 2,
        why: "Rate = volume ÷ time = 50 ÷ 20 = 2.5 cm³/s."
      },
      {
        q: "Why is a conical flask swirled during a titration?",
        options: [
          "To cool the solution",
          "To make the indicator change colour",
          "To measure the volume",
          "To mix the solutions so the end point is sharp"
        ],
        answer: 3,
        why: "Swirling mixes the acid and alkali so the colour change is seen at the right moment."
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
      ],
      [
        "Independent variable",
        "The variable you change on purpose."
      ],
      [
        "Dependent variable",
        "The variable you measure."
      ],
      [
        "How to read a meniscus",
        "At eye level, from the bottom of the curve."
      ],
      [
        "Precise vs accurate",
        "Precise: close together; accurate: close to the true value."
      ]
    ],
    practice: [
      {
        prompt: "Titres from a titration: rough 25.40 cm³, 1: 24.90 cm³, 2: 24.50 cm³, 3: 24.95 cm³. (a) Which titres are concordant? (b) Calculate the mean titre. (c) Name the apparatus used to measure 25.0 cm³ of the alkali into the flask.",
        outline: "(a) 24.90 and 24.95 [1]. (b) (24.90 + 24.95) ÷ 2 = 24.925, written as 24.93 cm³ [1; accept 24.92 or 24.93]. (c) Pipette (with filler) [1]. Total 3."
      },
      {
        prompt: "Plan an experiment to find which of three powders, A, B and C, contains the most calcium carbonate, by reacting each with excess dilute hydrochloric acid. (a) State the measurement you would make and the apparatus. (b) State three variables to keep the same. (c) Write the equation for calcium carbonate reacting with hydrochloric acid. (d) Sample A gave 120 cm³ of gas and sample B gave 96 cm³ from 1.00 g each. Calculate how many times more gas A gave than B. (e) Give one safety precaution and one source of error with a suggestion to reduce it.",
        outline: "(a) Volume of CO₂ collected (or loss in mass) [1]; gas syringe (or balance) [1]. (b) Any three: mass of powder, volume and concentration of acid, temperature, particle size [2 for three, 1 for two]. (c) CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ [1]. (d) 120 ÷ 96 = 1.25 times [1]. (e) Goggles because acid is an irritant/corrosive [1]; gas lost before the bung is fitted – use a divided flask or tie the powder in a small tube and tip it in after sealing (or: syringe sticks – check it moves freely) [1]. Total 9."
      }
    ]
  }
];
