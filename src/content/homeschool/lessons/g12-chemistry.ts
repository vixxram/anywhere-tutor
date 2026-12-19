import type { HsLesson } from "../types";

// Grade 12 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g12Chemistry: HsLesson[] = [
  {
    "id": "atoms-as",
    "grade": 12,
    "title": "Atomic structure and electronic configuration",
    "summary": "Subatomic particles and isotopes, shells, subshells and orbitals, electronic configurations, and what ionisation energies reveal.",
    "sections": [
      {
        "title": "Particles, isotopes and orbitals",
        "body": "| Particle | Relative mass | Relative charge |\n|---|---|---|\n| proton | 1 | +1 |\n| neutron | 1 | 0 |\n| electron | 1/1836 | −1 |\n\nIn an electric field, protons and electrons are deflected in opposite directions; electrons are deflected far more because their **charge-to-mass ratio** is much larger. Neutrons are not deflected.\n\n**Isotopes** have the same number of protons but different numbers of neutrons. They have the same chemical properties (same electron arrangement) but different physical properties such as density.\n\nElectrons occupy **shells** (n = 1, 2, 3…), split into **subshells** s, p, d, made of **orbitals** holding up to **2 electrons** of opposite spin.\n\n| Subshell | Orbitals | Max electrons | Shape |\n|---|---|---|---|\n| s | 1 | 2 | spherical |\n| p | 3 | 6 | dumbbell |\n| d | 5 | 10 | — |\n\nOrbitals in the same subshell fill **singly first**, then pair up."
      },
      {
        "title": "Electronic configurations",
        "body": "Fill subshells in order of energy: **1s 2s 2p 3s 3p 4s 3d 4p**. Note that **4s fills before 3d**.\n\n- Na: 1s² 2s² 2p⁶ 3s¹\n- S: 1s² 2s² 2p⁶ 3s² 3p⁴\n- Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² = [Ar] 3d⁶ 4s²\n\n**Two exceptions** to learn:\n- Cr: [Ar] 3d⁵ 4s¹\n- Cu: [Ar] 3d¹⁰ 4s¹\n(a half-full or full d subshell is more stable)\n\n**Ions:** for transition elements, **4s electrons are lost before 3d**.\n- Fe²⁺: [Ar] 3d⁶\n- Fe³⁺: [Ar] 3d⁵\n\nThe **s, p and d blocks** of the Periodic Table show which subshell is being filled: Groups 1–2 s-block, Groups 13–18 p-block, transition elements d-block.\n\n**Free radicals** are species with an unpaired electron, such as Cl•."
      },
      {
        "title": "Ionisation energies",
        "body": "**First ionisation energy:** the energy needed to remove one electron from each atom in one mole of gaseous atoms: X(g) → X⁺(g) + e⁻.\n\nIt depends on **nuclear charge**, **distance** of the electron from the nucleus, and **shielding** by inner electrons.\n\n**Across Period 3** it generally **increases**: more protons, same shell, similar shielding, smaller radius. Two dips:\n- **Mg → Al:** Al's outer electron is in 3p, higher in energy and shielded by 3s².\n- **P → S:** S has a pair of electrons in one 3p orbital; their repulsion makes one easier to remove.\n\n**Down a group** it **decreases**: more shells, more shielding, larger distance.\n\n**Successive ionisation energies** reveal the group. Magnesium: 738, 1451, 7733, 10 541 kJ mol⁻¹. The big jump comes after the **second** electron, so Mg has two outer electrons: **Group 2**."
      },
      {
        "title": "Atomic and ionic radii",
        "body": "**Atomic radius** is half the distance between the nuclei of two bonded atoms of the same element.\n\n- **Across a period** radius **decreases**: the nuclear charge rises by one each time, electrons go into the same shell and shielding barely changes, so the outer electrons are pulled closer.\n- **Down a group** radius **increases**: each element has one more occupied shell.\n\n**Ions:**\n- A **positive ion is smaller** than its atom. Na (1s² 2s² 2p⁶ 3s¹) loses its whole third shell to become Na⁺ (1s² 2s² 2p⁶), and the same 11 protons now pull on fewer electrons.\n- A **negative ion is larger** than its atom. Cl⁻ has one extra electron in the same shell; the extra electron–electron repulsion spreads the cloud out while the nuclear charge is unchanged.\n\n**Isoelectronic ions** have the same electron configuration. For N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ (all 1s² 2s² 2p⁶) the radius falls as the **proton number rises**: Al³⁺ (13 protons) is the smallest, N³⁻ (7 protons) the largest.\n\n**Counting particles:** for ³⁷Cl⁻, protons = 17, neutrons = 37 − 17 = 20, electrons = 17 + 1 = 18."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – particles in an ion.** How many protons, neutrons and electrons are in ⁵⁶Fe³⁺ (proton number 26)?\n1. Protons = proton number = **26**.\n2. Neutrons = nucleon number − protons = 56 − 26 = **30**.\n3. Electrons = 26 − 3 = **23** (a 3+ ion has lost three electrons).\n\n**Example 2 – configuration of an ion.** Write the configuration of Cu²⁺.\n1. Cu is an exception: [Ar] 3d¹⁰ 4s¹.\n2. Remove the 4s electron first, then one 3d electron.\n3. Cu²⁺ = **[Ar] 3d⁹** (full form 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁹).\n\n**Example 3 – using successive ionisation energies.** An element in Period 3 has these values (kJ mol⁻¹): 578, 1817, 2745, 11 577, 14 842.\n1. Look for the biggest jump: 2745 → 11 577.\n2. The jump comes after the **3rd** electron, so the atom has **3 outer electrons**.\n3. It is in **Group 13**; in Period 3 this is **aluminium**.\n\n**Example 4 – explaining a value.** Why is the first ionisation energy of potassium less than that of sodium?\n- K's outer electron is in the **4s** subshell, one shell further from the nucleus than Na's 3s electron.\n- It has **more shielding** from an extra inner shell.\n- The extra nuclear charge is outweighed by distance and shielding, so **less energy** is needed.\n\n**Example 5 – unpaired electrons.** How many unpaired electrons does a nitrogen atom (1s² 2s² 2p³) have? The three 2p electrons go **singly** into the three 2p orbitals, so **3 unpaired electrons**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Removing 3d before 4s.** For transition-metal ions, the 4s electrons go first: Fe³⁺ is [Ar] 3d⁵, not [Ar] 3d³ 4s².\n2. **Forgetting Cr and Cu.** Write Cr as [Ar] 3d⁵ 4s¹ and Cu as [Ar] 3d¹⁰ 4s¹.\n3. **Leaving out \"gaseous\" and \"one mole\".** An ionisation energy definition needs one mole, gaseous atoms and a state-symbol equation: X(g) → X⁺(g) + e⁻.\n4. **Saying \"more shells, so more nuclear charge wins\".** Down a group the nuclear charge rises, but greater distance and shielding win, so ionisation energy falls. Name all three factors.\n5. **Explaining the S dip with \"half-full stability\".** Cambridge wants **spin-pair repulsion**: S has a paired 3p electron that is easier to remove.\n6. **Mixing up second ionisation energy.** The second ionisation energy is X⁺(g) → X²⁺(g) + e⁻, not X(g) → X²⁺(g) + 2e⁻.\n\n**Exam tips**\n\n- When asked to \"explain\" a trend, use the **three factors** (nuclear charge, distance, shielding) and finish with a clear link: \"so the attraction to the outer electron is stronger, and more energy is needed\".\n- On a graph of successive ionisation energies, a big jump means the electron is now coming from a **shell closer to the nucleus**. Small steps within a shell show subshells (for example 3p then 3s).\n- Use superscripts carefully in configurations, and write the **subshells in order of filling** unless told otherwise. Both 3d⁶ 4s² and 4s² 3d⁶ are accepted for Fe.\n- In questions about deflection in an electric field, remember the **angle is proportional to charge ÷ mass**: a ¹H⁺ ion is deflected more than a ²H⁺ ion."
      }
    ],
    "facts": [
      {
        "name": "Orbital",
        "note": "A region holding up to two electrons of opposite spin. s holds 2, p 6, d 10 electrons per subshell."
      },
      {
        "name": "Filling order",
        "note": "1s 2s 2p 3s 3p 4s 3d; Cr is [Ar]3d⁵4s¹ and Cu is [Ar]3d¹⁰4s¹. Transition metal ions lose 4s electrons first."
      },
      {
        "name": "First ionisation energy",
        "note": "Energy to remove one electron from each atom in one mole of gaseous atoms: X(g) → X⁺(g) + e⁻."
      },
      {
        "name": "Factors affecting ionisation energy",
        "note": "Nuclear charge, distance from nucleus, shielding (and electron-pair repulsion)."
      },
      {
        "name": "Radius of ions",
        "note": "Positive ions are smaller than their atoms; negative ions are larger. For isoelectronic ions, more protons means a smaller ion."
      },
      {
        "name": "Successive ionisation energies",
        "note": "Each is larger than the last; a big jump shows the next electron comes from an inner shell, giving the number of outer electrons (the group)."
      },
      {
        "name": "Second ionisation energy",
        "note": "X⁺(g) → X²⁺(g) + e⁻: the energy to remove one electron from each ion in one mole of gaseous 1+ ions."
      }
    ],
    "quiz": [
      {
        "q": "The electronic configuration of Fe²⁺ is:",
        "options": [
          "[Ar] 3d⁴ 4s²",
          "[Ar] 3d⁶",
          "[Ar] 3d⁵ 4s¹",
          "[Ar] 3d⁶ 4s²"
        ],
        "answer": 1,
        "why": "Fe is [Ar]3d⁶4s²; the two 4s electrons are lost first."
      },
      {
        "q": "The maximum number of electrons in a p subshell is:",
        "options": [
          "2",
          "10",
          "6",
          "8"
        ],
        "answer": 2,
        "why": "Three p orbitals × 2 electrons = 6."
      },
      {
        "q": "Why is the first ionisation energy of Al lower than that of Mg?",
        "options": [
          "Al has fewer protons",
          "Al's outer electron is paired",
          "Al has a smaller radius",
          "Al's outer electron is in a 3p orbital, higher in energy and shielded by 3s"
        ],
        "answer": 3,
        "why": "The 3p electron is higher in energy and partly shielded by the 3s² electrons."
      },
      {
        "q": "Successive ionisation energies (kJ mol⁻¹): 738, 1451, 7733, 10 541. The element is in:",
        "options": [
          "Group 2",
          "Group 1",
          "Group 14",
          "Group 13"
        ],
        "answer": 0,
        "why": "The large jump after the second electron shows two outer electrons."
      },
      {
        "q": "How many neutrons are in an atom of ³⁷Cl (proton number 17)?",
        "options": [
          "20",
          "17",
          "37",
          "54"
        ],
        "answer": 0,
        "why": "Neutrons = 37 − 17 = 20."
      },
      {
        "q": "Which ion is the smallest?",
        "options": [
          "Na⁺",
          "Al³⁺",
          "O²⁻",
          "F⁻"
        ],
        "answer": 1,
        "why": "All have 10 electrons, and Al³⁺ has the most protons (13), so it pulls its electrons closest."
      },
      {
        "q": "The configuration of Cu²⁺ is:",
        "options": [
          "[Ar] 3d⁷ 4s²",
          "[Ar] 3d⁸ 4s¹",
          "[Ar] 3d⁹",
          "[Ar] 3d¹⁰"
        ],
        "answer": 2,
        "why": "Cu is [Ar] 3d¹⁰ 4s¹; lose the 4s electron and one 3d electron."
      },
      {
        "q": "Which equation represents the second ionisation energy of calcium?",
        "options": [
          "Ca(g) → Ca²⁺(g) + 2e⁻",
          "Ca(s) → Ca²⁺(g) + 2e⁻",
          "Ca⁺(aq) → Ca²⁺(aq) + e⁻",
          "Ca⁺(g) → Ca²⁺(g) + e⁻"
        ],
        "answer": 3,
        "why": "Second ionisation removes one electron from each gaseous 1+ ion."
      },
      {
        "q": "Why does first ionisation energy decrease from sodium to potassium?",
        "options": [
          "Potassium's outer electron is further from the nucleus and more shielded",
          "Potassium has fewer protons",
          "Potassium's outer electron is paired",
          "Potassium's outer electron is in a p orbital"
        ],
        "answer": 0,
        "why": "An extra shell increases distance and shielding, which outweigh the larger nuclear charge."
      },
      {
        "q": "How many unpaired electrons does a nitrogen atom have?",
        "options": [
          "1",
          "3",
          "2",
          "5"
        ],
        "answer": 1,
        "why": "The three 2p electrons occupy the three 2p orbitals singly."
      }
    ],
    "written": {
      "prompt": "(a) Write the full electronic configuration of a sulfur atom. (b) Describe and explain the general trend in first ionisation energy across Period 3 from sodium to argon. (c) Explain the two exceptions to this trend.",
      "outline": "(a) 1s² 2s² 2p⁶ 3s² 3p⁴. (b) Increases: nuclear charge increases, electrons added to the same shell, shielding similar, atomic radius decreases, so the outer electron is held more strongly. (c) Mg → Al falls: Al's electron is removed from 3p, higher energy and shielded by 3s. P → S falls: in S two electrons share a 3p orbital, and spin-pair repulsion makes one easier to remove."
    },
    "cards": [
      [
        "Cr electronic configuration",
        "[Ar] 3d⁵ 4s¹"
      ],
      [
        "Which electrons does a transition metal lose first?",
        "4s electrons."
      ],
      [
        "Equation for first ionisation energy of Na",
        "Na(g) → Na⁺(g) + e⁻"
      ],
      [
        "Isotopes",
        "Same proton number, different neutron numbers."
      ],
      [
        "Atomic radius across a period",
        "Decreases: more protons, same shell, similar shielding."
      ],
      [
        "Why is a Cl⁻ ion larger than a Cl atom?",
        "Extra electron, more repulsion, same nuclear charge."
      ],
      [
        "Cu configuration",
        "[Ar] 3d¹⁰ 4s¹"
      ],
      [
        "Big jump in successive ionisation energies means…",
        "The next electron comes from a shell nearer the nucleus."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State the number of protons, neutrons and electrons in ²⁴Mg²⁺ (proton number 12). (b) Write the full electronic configuration of a Mg²⁺ ion. (c) Explain why a Mg²⁺ ion is smaller than a Mg atom.",
        "outline": "(a) 12 protons [1], 12 neutrons [1], 10 electrons [1]. (b) 1s² 2s² 2p⁶ [1]. (c) Mg²⁺ has lost its outer (third) shell [1]; same 12 protons attract fewer electrons / less shielding, so electrons pulled closer [1]. Total 6."
      },
      {
        "prompt": "The first five ionisation energies of element Q (in Period 3) are 1012, 1903, 2912, 4957 and 6274 kJ mol⁻¹, and its sixth is 21 269 kJ mol⁻¹. (a) Identify the group of Q and name it, giving a reason. (b) Write the configuration of Q. (c) Explain why the first ionisation energy of Q is higher than that of the element before it but lower than that of the element after it in Period 3. (d) Suggest why each successive ionisation energy is larger than the one before.",
        "outline": "(a) Big jump between 5th and 6th [1] so 5 outer electrons, Group 15 [1]; Q is phosphorus [1]. (b) 1s² 2s² 2p⁶ 3s² 3p³ [1]. (c) Higher than Si: more protons, same shell, similar shielding [1]. Lower than S: S has a paired 3p electron; spin-pair repulsion makes it easier to remove [1]; P's 3p electrons are all unpaired [1]. (d) Each electron is removed from an increasingly positive ion [1]; fewer electrons, less repulsion, electrons closer to nucleus [1]. Total 9."
      }
    ]
  },
  {
    "id": "moles-as",
    "grade": 12,
    "title": "Moles and equations",
    "summary": "Relative masses, the mole and the Avogadro constant, empirical and molecular formulae, and reacting masses, gas volumes and solution concentrations.",
    "sections": [
      {
        "title": "The mole and formulae",
        "body": "**Relative atomic mass (Aᵣ):** the weighted mean mass of an atom of an element compared with 1/12 of the mass of a carbon-12 atom.\n\nA **mole** is the amount of substance containing **6.02 × 10²³** particles (the **Avogadro constant**, L or Nₐ).\n\n**n = m / M** (moles = mass ÷ molar mass)\n\n4.4 g of CO₂ (M = 44 g mol⁻¹) = **0.10 mol** = 6.02 × 10²² molecules.\n\n**Empirical formula:** the simplest whole-number ratio of atoms.\n\nExample: C 40.0%, H 6.7%, O 53.3%.\n\n| | C | H | O |\n|---|---|---|---|\n| ÷ Aᵣ | 40.0/12 = 3.33 | 6.7/1 = 6.7 | 53.3/16 = 3.33 |\n| ratio | 1 | 2 | 1 |\n\nEmpirical formula **CH₂O**. If Mᵣ = 180, then 180 ÷ 30 = 6, so the **molecular formula** is **C₆H₁₂O₆**.\n\n**Balanced equations** must have equal numbers of each atom on both sides; ionic equations must also balance charge. State symbols: (s), (l), (g), (aq).\n\n**Relative isotopic mass** is the mass of one atom of an isotope compared with 1/12 of the mass of a carbon-12 atom. **Relative molecular mass (Mᵣ)** is the weighted mean mass of a molecule compared with 1/12 of a carbon-12 atom; for giant ionic compounds we call it **relative formula mass**.\n\n**Water of crystallisation:** in hydrated salts such as CuSO₄·5H₂O, water molecules are part of the crystal. Heating drives them off and the blue crystals turn to white anhydrous CuSO₄."
      },
      {
        "title": "Reacting masses, gases and solutions",
        "body": "**Steps for any calculation:** balanced equation → moles of the known → use the ratio → convert to what is asked.\n\n**Gases:** one mole of any gas occupies **24.0 dm³ at room temperature and pressure** (r.t.p.).\n\n**Example:** CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. From 5.00 g CaCO₃ (M = 100): 0.0500 mol CaCO₃ → 0.0500 mol CO₂ = **1.20 dm³** at r.t.p.\n\n**Solutions:** **n = c × V** (V in dm³; 1 dm³ = 1000 cm³).\n\n**Titration example:** 25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol dm⁻³ H₂SO₄.\n2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O\nn(H₂SO₄) = 0.100 × 0.0200 = 0.00200 mol → n(NaOH) = 0.00400 mol\nc(NaOH) = 0.00400 ÷ 0.0250 = **0.160 mol dm⁻³**.\n\n**Limiting reagent:** the reactant that runs out first decides how much product forms.\n\n**Percentage yield** = actual yield ÷ theoretical yield × 100%."
      },
      {
        "title": "Percentage composition, atom economy and concentration units",
        "body": "**Percentage by mass** of an element = (number of atoms × Aᵣ) ÷ Mᵣ × 100%.\nFor CaCO₃ (Mᵣ = 100): % Ca = 40 ÷ 100 × 100 = **40%**.\n\n**Atom economy** tells us how much of the starting material ends up in the product we want:\n\n**atom economy = Mᵣ of desired product ÷ sum of Mᵣ of all products × 100%**\n\nAddition reactions have 100% atom economy; substitution and elimination reactions produce waste and have lower atom economy. A high atom economy means less waste and is better for the environment, which matters for factories that make chemicals from raw materials such as sugar cane molasses.\n\n**Concentration units:**\n- mol dm⁻³ (molar concentration): n ÷ V\n- g dm⁻³ (mass concentration) = mol dm⁻³ × M\n\nExample: 0.200 mol dm⁻³ NaOH (M = 40.0) is 0.200 × 40.0 = **8.00 g dm⁻³**.\n\n**Back titration** (an extension): when a solid reacts slowly or is insoluble, add a known **excess** of acid, then titrate the leftover acid with alkali. Moles of acid that reacted = moles added − moles left over."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – water of crystallisation.** 2.50 g of hydrated copper(II) sulfate, CuSO₄·xH₂O, is heated until the mass is constant at 1.60 g. Find x. (Mᵣ: CuSO₄ = 159.6, H₂O = 18.0.)\n1. Mass of water lost = 2.50 − 1.60 = 0.90 g.\n2. n(CuSO₄) = 1.60 ÷ 159.6 = 0.01003 mol.\n3. n(H₂O) = 0.90 ÷ 18.0 = 0.0500 mol.\n4. Ratio H₂O : CuSO₄ = 0.0500 ÷ 0.01003 ≈ 4.99, so **x = 5**.\n\n**Example 2 – limiting reagent and yield.** 4.00 g of hydrogen reacts with 32.0 g of oxygen: 2H₂ + O₂ → 2H₂O.\n1. n(H₂) = 4.00 ÷ 2.00 = 2.00 mol; n(O₂) = 32.0 ÷ 32.0 = 1.00 mol.\n2. The ratio needed is 2 : 1, and we have exactly 2 : 1, so neither is in excess.\n3. n(H₂O) = 2.00 mol → mass = 2.00 × 18.0 = **36.0 g**.\n4. If only 30.6 g were collected, % yield = 30.6 ÷ 36.0 × 100 = **85.0%**.\n\n**Example 3 – atom economy.** Ethanol made by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.\n1. Mass of desired product = 2 × 46.0 = 92.0.\n2. Total mass of products = 92.0 + 2 × 44.0 = 180.0.\n3. Atom economy = 92.0 ÷ 180.0 × 100 = **51.1%**.\n\n**Example 4 – dilution.** What volume of 2.00 mol dm⁻³ HCl is needed to make 250 cm³ of 0.100 mol dm⁻³ HCl?\n1. Moles needed = 0.100 × 0.250 = 0.0250 mol.\n2. Volume = n ÷ c = 0.0250 ÷ 2.00 = 0.0125 dm³ = **12.5 cm³**, made up to 250 cm³ with distilled water in a volumetric flask."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Volumes in cm³ in n = cV.** Divide cm³ by 1000 first: 25.0 cm³ = 0.0250 dm³.\n2. **Ignoring the mole ratio.** Always go through the balanced equation; 1 mol H₂SO₄ neutralises 2 mol NaOH.\n3. **Rounding too early.** In an empirical formula, a ratio of 1 : 1.33 is 3 : 4, not 1 : 1. Keep three or four significant figures until the end.\n4. **Using 24.0 dm³ for liquids or solids**, or at conditions other than r.t.p. It applies only to gases at room temperature and pressure.\n5. **Mixing up yield and atom economy.** Yield compares actual with theoretical product mass; atom economy compares wanted product with all products from the equation.\n6. **Unbalanced ionic equations.** Check both atoms and total charge, and leave out spectator ions."
      },
      {
        "title": "Exam tips",
        "body": "- Lay calculations out in labelled steps (\"n(HCl) = …\"). Method marks are given even if a later number goes wrong.\n- Give the final answer to the **same number of significant figures** as the least precise data, usually 3, with units.\n- For \"identify the limiting reagent\", show moles of **both** reactants and compare with the equation ratio.\n- In titration questions, use the **mean of concordant titres** only."
      }
    ],
    "facts": [
      {
        "name": "Mole",
        "note": "Contains 6.02 × 10²³ particles (Avogadro constant); n = m/M."
      },
      {
        "name": "Gas volume",
        "note": "1 mol of any gas occupies 24.0 dm³ at r.t.p."
      },
      {
        "name": "Solution concentration",
        "note": "n = c × V, with V in dm³."
      },
      {
        "name": "Empirical and molecular formula",
        "note": "Empirical: simplest whole-number ratio of atoms. Molecular: actual numbers, a whole-number multiple of the empirical formula."
      },
      {
        "name": "Percentage yield",
        "note": "Actual yield ÷ theoretical yield × 100%."
      },
      {
        "name": "Atom economy",
        "note": "Mᵣ of desired product ÷ total Mᵣ of all products × 100%."
      },
      {
        "name": "Mass concentration",
        "note": "Concentration in g dm⁻³ = concentration in mol dm⁻³ × molar mass."
      },
      {
        "name": "Relative isotopic mass",
        "note": "The mass of one atom of an isotope compared with 1/12 of the mass of a carbon-12 atom."
      }
    ],
    "quiz": [
      {
        "q": "How many moles are in 4.4 g of CO₂ (Mᵣ = 44)?",
        "options": [
          "0.10 mol",
          "10 mol",
          "0.44 mol",
          "1.0 mol"
        ],
        "answer": 0,
        "why": "n = 4.4 ÷ 44 = 0.10 mol."
      },
      {
        "q": "Volume of 0.25 mol of gas at r.t.p.?",
        "options": [
          "24 dm³",
          "0.25 dm³",
          "6.0 dm³",
          "96 dm³"
        ],
        "answer": 2,
        "why": "0.25 × 24.0 = 6.0 dm³."
      },
      {
        "q": "Moles of NaCl in 250 cm³ of 0.40 mol dm⁻³ solution?",
        "options": [
          "100 mol",
          "1.6 mol",
          "0.0016 mol",
          "0.10 mol"
        ],
        "answer": 3,
        "why": "n = 0.40 × 0.250 = 0.10 mol."
      },
      {
        "q": "A hydrocarbon contains 2.4 g of carbon and 0.6 g of hydrogen. Its empirical formula is:",
        "options": [
          "CH₄",
          "CH₃",
          "C₂H₆",
          "CH₂"
        ],
        "answer": 1,
        "why": "C: 2.4/12 = 0.2; H: 0.6/1 = 0.6; ratio 1 : 3, so CH₃."
      },
      {
        "q": "What is the percentage by mass of calcium in CaCO₃ (Mᵣ = 100)?",
        "options": [
          "12%",
          "48%",
          "40%",
          "60%"
        ],
        "answer": 2,
        "why": "Ca has Aᵣ 40, so 40 ÷ 100 × 100 = 40%."
      },
      {
        "q": "What mass of NaOH (M = 40.0) is in 250 cm³ of 0.200 mol dm⁻³ solution?",
        "options": [
          "8.00 g",
          "0.0500 g",
          "20.0 g",
          "2.00 g"
        ],
        "answer": 3,
        "why": "n = 0.200 × 0.250 = 0.0500 mol; mass = 0.0500 × 40.0 = 2.00 g."
      },
      {
        "q": "A compound is 1 mol C : 1.33 mol H. The empirical formula has the ratio:",
        "options": [
          "C₃H₄",
          "CH",
          "CH₂",
          "C₂H₃"
        ],
        "answer": 0,
        "why": "Multiply 1 : 1.33 by 3 to get 3 : 4."
      },
      {
        "q": "Which type of reaction always has 100% atom economy?",
        "options": [
          "Substitution",
          "Addition",
          "Elimination",
          "Thermal decomposition"
        ],
        "answer": 1,
        "why": "In addition, all reactant atoms end up in the single product."
      },
      {
        "q": "The theoretical yield is 36.0 g and 27.0 g is obtained. The percentage yield is:",
        "options": [
          "133%",
          "25.0%",
          "75.0%",
          "9.00%"
        ],
        "answer": 2,
        "why": "27.0 ÷ 36.0 × 100 = 75.0%."
      },
      {
        "q": "Volume of 2.00 mol dm⁻³ HCl needed to make 250 cm³ of 0.100 mol dm⁻³ HCl:",
        "options": [
          "50.0 cm³",
          "5.00 cm³",
          "125 cm³",
          "12.5 cm³"
        ],
        "answer": 3,
        "why": "0.0250 mol needed; 0.0250 ÷ 2.00 = 0.0125 dm³ = 12.5 cm³."
      }
    ],
    "written": {
      "prompt": "Ravi adds 0.60 g of magnesium to 50.0 cm³ of 2.00 mol dm⁻³ hydrochloric acid. Mg + 2HCl → MgCl₂ + H₂. (Take Aᵣ(Mg) = 24.0.) (a) Calculate the moles of Mg and of HCl. (b) Identify the limiting reagent. (c) Calculate the volume of hydrogen produced at r.t.p. (d) How many moles of HCl remain unreacted?",
      "outline": "(a) n(Mg) = 0.60 ÷ 24.0 = 0.025 mol; n(HCl) = 2.00 × 0.0500 = 0.100 mol. (b) 0.025 mol Mg needs 0.050 mol HCl; HCl is in excess, so Mg is limiting. (c) n(H₂) = 0.025 mol → 0.025 × 24.0 = 0.600 dm³ (600 cm³). (d) 0.100 − 0.050 = 0.050 mol HCl left."
    },
    "cards": [
      [
        "Avogadro constant",
        "6.02 × 10²³ mol⁻¹"
      ],
      [
        "Moles from mass",
        "n = m/M"
      ],
      [
        "Molar gas volume at r.t.p.",
        "24.0 dm³"
      ],
      [
        "Moles in solution",
        "n = c × V (V in dm³)"
      ],
      [
        "Atom economy formula",
        "Mᵣ of desired product ÷ Mᵣ of all products × 100%"
      ],
      [
        "Convert cm³ to dm³",
        "Divide by 1000."
      ],
      [
        "Percentage yield",
        "Actual ÷ theoretical × 100%"
      ],
      [
        "Water of crystallisation in blue copper sulfate",
        "CuSO₄·5H₂O"
      ]
    ],
    "practice": [
      {
        "prompt": "A sugar-cane factory makes ethanol by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. (Mᵣ: glucose 180, ethanol 46.0, CO₂ 44.0.) (a) Calculate the maximum mass of ethanol from 90.0 g of glucose. (b) Calculate the volume of CO₂ formed at r.t.p. (c) Calculate the atom economy for ethanol.",
        "outline": "(a) n(glucose) = 90.0 ÷ 180 = 0.500 mol [1]; n(ethanol) = 1.00 mol [1]; mass = 46.0 g [1]. (b) n(CO₂) = 1.00 mol; V = 24.0 dm³ [1]. (c) 92.0 ÷ 180 × 100 = 51.1% [2: 1 for correct masses, 1 for answer]. Total 6."
      },
      {
        "prompt": "A 1.25 g sample of impure calcium carbonate from a lagoon shell is added to 50.0 cm³ of 1.00 mol dm⁻³ HCl (an excess). CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. The leftover acid is made up to 250 cm³; 25.0 cm³ of this needs 27.5 cm³ of 0.100 mol dm⁻³ NaOH. (a) Calculate the moles of HCl added. (b) Calculate the moles of HCl left over in the 250 cm³. (c) Calculate the moles of HCl that reacted with CaCO₃. (d) Calculate the percentage purity of the CaCO₃ (Mᵣ = 100).",
        "outline": "(a) 1.00 × 0.0500 = 0.0500 mol [1]. (b) n(NaOH) = 0.100 × 0.0275 = 0.00275 mol = n(HCl) in 25.0 cm³ [1]; ×10 = 0.0275 mol [1]. (c) 0.0500 − 0.0275 = 0.0225 mol [1]. (d) n(CaCO₃) = 0.0225 ÷ 2 = 0.01125 mol [1]; mass = 1.125 g [1]; purity = 1.125 ÷ 1.25 × 100 = 90.0% [1]. Total 7."
      }
    ]
  },
  {
    "id": "bonding-as",
    "grade": 12,
    "title": "Chemical bonding and intermolecular forces",
    "summary": "Ionic, covalent, dative and metallic bonding, electronegativity, the shapes of molecules, sigma and pi bonds, and intermolecular forces.",
    "sections": [
      {
        "title": "Types of bonding",
        "body": "- **Ionic:** electrostatic attraction between oppositely charged ions (NaCl, MgO).\n- **Covalent:** a shared pair of electrons between two atoms (Cl₂, H₂O).\n- **Dative (coordinate):** a covalent bond where **both electrons come from one atom**: in NH₄⁺, N donates its lone pair to H⁺; Al₂Cl₆ forms when Cl lone pairs bond to Al.\n- **Metallic:** attraction between positive metal ions and a sea of **delocalised electrons**.\n\n**Electronegativity** is the power of an atom to attract the bonding electrons in a covalent bond. It **increases across a period and decreases down a group**; F is the most electronegative element.\n\nA covalent bond between atoms of different electronegativity is **polar** (δ+ and δ−). A molecule can have polar bonds but be **non-polar overall** if they cancel by symmetry, as in CO₂.\n\n**Sigma (σ) bonds** form by end-on overlap of orbitals; **pi (π) bonds** by sideways overlap of p orbitals. A single bond is one σ; a **double bond is one σ + one π**; a triple bond is one σ + two π. Carbon atoms in alkanes are **sp³** hybridised, in alkenes **sp²**, in alkynes **sp**."
      },
      {
        "title": "Shapes of molecules (VSEPR)",
        "body": "Electron pairs around a central atom **repel** and spread as far apart as possible. **Lone pairs repel more** than bonding pairs, squeezing bond angles by about 2.5° each.\n\n| Bonding pairs | Lone pairs | Shape | Angle | Example |\n|---|---|---|---|---|\n| 2 | 0 | linear | 180° | CO₂ |\n| 3 | 0 | trigonal planar | 120° | BF₃ |\n| 4 | 0 | tetrahedral | 109.5° | CH₄ |\n| 3 | 1 | trigonal pyramidal | 107° | NH₃ |\n| 2 | 2 | bent (non-linear) | 104.5° | H₂O |\n| 5 | 0 | trigonal bipyramidal | 90°, 120° | PCl₅ |\n| 6 | 0 | octahedral | 90° | SF₆ |\n\nA double bond counts as **one region** of electron density when working out shape.\n\n**Method:** count outer electrons on the central atom, add one for each bonded atom (single bonds), adjust for charge, halve to get electron pairs, then decide how many are lone pairs."
      },
      {
        "title": "Intermolecular forces",
        "body": "Forces **between** molecules, much weaker than covalent bonds:\n\n1. **Instantaneous dipole–induced dipole (London) forces:** in all molecules; stronger with **more electrons** and larger contact area.\n2. **Permanent dipole–permanent dipole:** between polar molecules such as HCl.\n3. **Hydrogen bonds:** the strongest; when H is bonded to **N, O or F**, it is attracted to a lone pair on N, O or F of another molecule.\n\n**Consequences:**\n- H₂O boils at 100 °C but H₂S (heavier) at about −60 °C: water has hydrogen bonds.\n- Ethanol (Mᵣ 46) boils at 78 °C but propane (Mᵣ 44) at about −42 °C: ethanol has hydrogen bonds.\n- Ice is less dense than water: hydrogen bonds hold molecules in an open lattice.\n\nWhen a simple molecular substance boils, **intermolecular forces** are overcome, **not** the covalent bonds inside the molecules."
      },
      {
        "title": "Dot-and-cross diagrams and expanded octets",
        "body": "**Dot-and-cross diagrams** show outer electrons only, with each atom's electrons as dots or crosses.\n- **NaCl:** [Na]⁺ with no outer electrons shown (or a full inner shell), and [Cl]⁻ with eight electrons, one of them a cross from sodium. Put charges outside square brackets.\n- **N₂:** a triple bond (three shared pairs) plus one lone pair on each N.\n- **CO₂:** two double bonds; each O has two lone pairs; C has no lone pairs.\n- **NH₄⁺:** four shared pairs, one of them dative (both electrons from N).\n\n**Expanded octets:** elements in Period 3 and beyond can have more than eight outer electrons because they have empty **3d orbitals** close in energy. Examples: **PCl₅** (10 electrons around P), **SF₆** (12 around S). Period 2 elements such as N cannot do this, so NCl₅ does not exist.\n\n**Electron-deficient molecules:** in **BF₃**, boron has only six outer electrons. This is why BF₃ accepts a lone pair from NH₃ to form a dative bond: H₃N→BF₃.\n\n**Bond length and strength:** a C=C bond is shorter and stronger than C–C; a triple bond is shorter still. More shared electrons pull the nuclei closer.\n\n**Metallic bonding strength** increases with the **charge on the ion** and the **number of delocalised electrons**, and decreases with ion size: Mg has a higher melting point than Na."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – shape of PCl₃.**\n1. P has 5 outer electrons; three Cl atoms add 3 → 8 electrons = 4 pairs.\n2. Three bonding pairs, **one lone pair**.\n3. Shape: **trigonal pyramidal**, angle about **107°**.\n\n**Example 2 – shape of the NH₂⁻ ion.**\n1. N has 5 outer electrons; two H add 2; the 1− charge adds 1 → 8 electrons = 4 pairs.\n2. Two bonding pairs, **two lone pairs**.\n3. Shape: **bent (non-linear)**, about **104.5°**, like water.\n\n**Example 3 – σ and π bonds in a molecule.** How many σ and π bonds are in ethene, C₂H₄?\n1. Four C–H single bonds: 4 σ.\n2. One C=C: 1 σ + 1 π.\n3. Total: **5 σ and 1 π**.\n\n**Example 4 – explaining a boiling point order.** Put these in order of boiling point: propane (Mᵣ 44), methoxymethane CH₃OCH₃ (Mᵣ 46), ethanol (Mᵣ 46).\n- Propane: London forces only → **lowest**.\n- Methoxymethane: polar C–O bonds give permanent dipole forces, but no O–H, so no hydrogen bonds → **middle**.\n- Ethanol: hydrogen bonds between O–H groups → **highest**.\n\n**Example 5 – polarity.** Is CHCl₃ polar? The C–Cl and C–H bonds have different polarities and the tetrahedral shape is not symmetrical in charge, so the dipoles do **not** cancel: CHCl₃ **is polar**. CCl₄, with four identical bonds arranged symmetrically, is **non-polar**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying covalent bonds break on boiling.** For simple molecular substances, only intermolecular forces are overcome.\n2. **Forgetting lone pairs in VSEPR.** NH₃ is pyramidal, not trigonal planar; count all electron pairs first.\n3. **Drawing hydrogen bonds wrongly.** The hydrogen bond goes from the δ+ H to a **lone pair** on N, O or F of another molecule; show the lone pair and partial charges, and the bond as a dashed line in a straight line.\n4. **Calling ionic bonds \"sharing\"** or writing \"NaCl molecules\". Ionic compounds are giant lattices of ions.\n5. **Assuming polar bonds mean a polar molecule.** Check symmetry: CO₂ and BF₃ are non-polar.\n6. **Using \"Van der Waals\" vaguely.** Name the specific force: instantaneous dipole–induced dipole, permanent dipole–permanent dipole or hydrogen bond.\n\n**Exam tips**\n\n- For a shape question, state **the number of bonding pairs and lone pairs**, the **name** of the shape and the **bond angle**: each is usually a mark.\n- When explaining a difference in boiling points, name the **forces in both substances** and say which is **stronger** and why (more electrons, or hydrogen bonding).\n- In dot-and-cross diagrams of ions, include **square brackets and charges**; for dative bonds, show the pair coming from one atom.\n- Remember that ice's **open hydrogen-bonded lattice** explains why ice floats on lagoons and lakes, insulating the water below."
      }
    ],
    "facts": [
      {
        "name": "Dative bond",
        "note": "A covalent bond where both shared electrons come from the same atom (e.g. in NH₄⁺)."
      },
      {
        "name": "Electronegativity",
        "note": "Power of an atom to attract bonding electrons; increases across a period, decreases down a group."
      },
      {
        "name": "VSEPR angles",
        "note": "Linear 180°, trigonal planar 120°, tetrahedral 109.5°, pyramidal 107°, bent 104.5°, octahedral 90°."
      },
      {
        "name": "Sigma and pi bonds",
        "note": "σ: end-on overlap; π: sideways overlap of p orbitals. Double bond = 1σ + 1π."
      },
      {
        "name": "Hydrogen bond",
        "note": "Between H bonded to N, O or F and a lone pair on N, O or F of another molecule."
      },
      {
        "name": "Expanded octet",
        "note": "Period 3 elements (e.g. P in PCl₅, S in SF₆) can have more than eight outer electrons; Period 2 elements cannot."
      },
      {
        "name": "Metallic bond strength",
        "note": "Stronger with higher ion charge, more delocalised electrons and smaller ions."
      }
    ],
    "quiz": [
      {
        "q": "The shape of an ammonia molecule is:",
        "options": [
          "trigonal planar",
          "tetrahedral",
          "trigonal pyramidal",
          "bent"
        ],
        "answer": 2,
        "why": "Three bonding pairs and one lone pair give a pyramidal shape (107°)."
      },
      {
        "q": "The bond angle in methane is:",
        "options": [
          "109.5°",
          "120°",
          "104.5°",
          "90°"
        ],
        "answer": 0,
        "why": "Four bonding pairs, no lone pairs: tetrahedral, 109.5°."
      },
      {
        "q": "Why does water have a much higher boiling point than hydrogen sulfide?",
        "options": [
          "Water has more electrons",
          "O–H bonds are weaker",
          "Water molecules are larger",
          "Water forms hydrogen bonds between molecules"
        ],
        "answer": 3,
        "why": "H bonded to O forms hydrogen bonds; S is not electronegative enough."
      },
      {
        "q": "A C=C double bond consists of:",
        "options": [
          "two σ bonds",
          "one σ and one π bond",
          "two π bonds",
          "one ionic and one covalent bond"
        ],
        "answer": 1,
        "why": "End-on overlap gives a σ bond; sideways overlap of p orbitals gives the π bond."
      },
      {
        "q": "How many σ and π bonds are in an ethene molecule, C₂H₄?",
        "options": [
          "5 σ and 1 π",
          "4 σ and 2 π",
          "6 σ and 0 π",
          "4 σ and 1 π"
        ],
        "answer": 0,
        "why": "Four C–H σ bonds plus the C=C, which is one σ and one π."
      },
      {
        "q": "The shape of PCl₃ is:",
        "options": [
          "trigonal planar",
          "trigonal pyramidal",
          "T-shaped",
          "tetrahedral"
        ],
        "answer": 1,
        "why": "Three bonding pairs and one lone pair around P."
      },
      {
        "q": "Which molecule is non-polar?",
        "options": [
          "CHCl₃",
          "NH₃",
          "CCl₄",
          "H₂O"
        ],
        "answer": 2,
        "why": "Four identical C–Cl dipoles arranged tetrahedrally cancel."
      },
      {
        "q": "Why does magnesium have a higher melting point than sodium?",
        "options": [
          "Mg forms covalent bonds",
          "Mg has larger atoms",
          "Mg has hydrogen bonds between its atoms",
          "Mg²⁺ ions have a greater charge and Mg has more delocalised electrons"
        ],
        "answer": 3,
        "why": "Stronger attraction between 2+ ions and two delocalised electrons per atom."
      },
      {
        "q": "Which molecule contains a dative covalent bond?",
        "options": [
          "NH₄⁺",
          "CH₄",
          "H₂O",
          "Cl₂"
        ],
        "answer": 0,
        "why": "In NH₄⁺, N donates its lone pair to an H⁺ ion."
      },
      {
        "q": "When liquid bromine boils, what is overcome?",
        "options": [
          "Br–Br covalent bonds",
          "Instantaneous dipole–induced dipole forces between Br₂ molecules",
          "Hydrogen bonds",
          "Ionic bonds"
        ],
        "answer": 1,
        "why": "Br₂ is a non-polar simple molecule; only London forces are overcome."
      }
    ],
    "written": {
      "prompt": "(a) Use electron-pair repulsion to explain the shapes and bond angles of H₂O and CO₂. (b) Explain why H₂O is a polar molecule but CO₂ is not. (c) Ethanol (Mᵣ 46) boils at 78 °C, but propane (Mᵣ 44) boils at about −42 °C. Explain the difference.",
      "outline": "(a) H₂O: 2 bonding + 2 lone pairs; lone pairs repel more → bent, 104.5°. CO₂: two C=O regions, no lone pairs on C → linear, 180°. (b) Both have polar bonds; in bent H₂O the dipoles do not cancel; in linear CO₂ they cancel. (c) Similar Mᵣ, so similar London forces; ethanol has O–H and forms hydrogen bonds between molecules, which need much more energy to overcome; propane has only London forces."
    },
    "cards": [
      [
        "Shape of BF₃",
        "Trigonal planar, 120°."
      ],
      [
        "Shape and angle of H₂O",
        "Bent, 104.5°."
      ],
      [
        "Hydrogen bonding needs H bonded to…",
        "N, O or F."
      ],
      [
        "Most electronegative element",
        "Fluorine."
      ],
      [
        "Shape of PCl₅",
        "Trigonal bipyramidal: 90° and 120°."
      ],
      [
        "σ and π bonds in a triple bond",
        "One σ and two π."
      ],
      [
        "Why can S form SF₆ but O cannot form OF₆?",
        "S has available 3d orbitals to expand its octet; O (Period 2) has none."
      ],
      [
        "Why does ice float?",
        "Hydrogen bonds hold molecules in an open lattice, so ice is less dense than water."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Draw a dot-and-cross diagram of an ammonia molecule. (b) State its shape and bond angle. (c) Ammonia reacts with H⁺ to form NH₄⁺. Name the new bond and state the shape and bond angle of NH₄⁺.",
        "outline": "(a) N with three shared pairs to H and one lone pair [2]. (b) Trigonal pyramidal [1], 107° [1]. (c) Dative covalent bond [1]; tetrahedral, 109.5° [1]. Total 6."
      },
      {
        "prompt": "The boiling points of the hydrogen halides are: HF 20 °C, HCl −85 °C, HBr −67 °C, HI −35 °C. (a) Name the strongest type of intermolecular force in HF and in HCl. (b) Explain the rise in boiling point from HCl to HI. (c) Explain why HF has the highest boiling point. (d) Draw a diagram showing a hydrogen bond between two HF molecules, with partial charges and lone pairs.",
        "outline": "(a) HF: hydrogen bonds [1]; HCl: permanent dipole–permanent dipole (London forces also present) [1]. (b) More electrons down the group [1], so stronger instantaneous dipole–induced dipole forces [1], more energy needed to separate molecules [1]. (c) F is very electronegative and small, so HF forms hydrogen bonds [1], which are stronger than the forces in the other halides [1]. (d) Hδ+–Fδ− ··· Hδ+–Fδ−, with lone pair on F and the dashed bond to the lone pair, roughly linear [2]. Total 10."
      }
    ]
  },
  {
    "id": "states-as",
    "grade": 12,
    "title": "States of matter and the ideal gas equation",
    "summary": "The kinetic model of gases, the ideal gas equation and its uses, why real gases deviate, and the main types of solid lattice.",
    "sections": [
      {
        "title": "Gases and pV = nRT",
        "body": "An **ideal gas** obeys the kinetic theory assumptions:\n- molecules have **negligible volume** compared with the container\n- there are **no intermolecular forces**\n- collisions are perfectly **elastic**\n\n**Ideal gas equation: pV = nRT**\n\n| Symbol | Unit |\n|---|---|\n| p | Pa (N m⁻²) |\n| V | **m³** (1 dm³ = 10⁻³ m³; 1 cm³ = 10⁻⁶ m³) |\n| n | mol |\n| R | 8.31 J K⁻¹ mol⁻¹ |\n| T | **K** (°C + 273) |\n\n**Example:** 0.500 mol of gas at 300 K in 0.0100 m³:\np = 0.500 × 8.31 × 300 ÷ 0.0100 ≈ **1.25 × 10⁵ Pa**.\n\n**Real gases deviate** from ideal behaviour most at **high pressure** (molecules close, their volume no longer negligible) and **low temperature** (molecules slow, intermolecular attractions matter). Gases behave most ideally at low pressure and high temperature. Helium is close to ideal; polar gases like ammonia deviate more."
      },
      {
        "title": "Finding Mᵣ and solid structures",
        "body": "**Finding the relative molecular mass of a gas:** n = pV/RT, then Mᵣ = m/n.\n\n**Example:** 0.88 g of a gas occupies 4.99 × 10⁻⁴ m³ at 1.00 × 10⁵ Pa and 300 K.\nn = (1.00 × 10⁵ × 4.99 × 10⁻⁴) ÷ (8.31 × 300) = 49.9 ÷ 2493 ≈ 0.0200 mol\nMᵣ = 0.88 ÷ 0.0200 = **44** (consistent with CO₂).\n\n**Lattice structures:**\n\n| Type | Example | Bonding | Properties |\n|---|---|---|---|\n| giant ionic | NaCl, MgO | ions | high melting point, conducts when molten or dissolved |\n| giant covalent | diamond, graphite, SiO₂ | covalent throughout | very high melting point |\n| simple molecular | I₂, ice | weak forces between molecules | low melting point |\n| giant metallic | Cu, Mg | metallic | conducts, malleable |\n\nGraphite conducts because each carbon has one **delocalised electron**; its layers slide because only weak forces hold them together. Diamond has every carbon bonded to four others and does not conduct."
      },
      {
        "title": "Kinetic theory, liquids and changes of state",
        "body": "**Kinetic theory** pictures matter as particles in constant random motion. The **average kinetic energy is proportional to the kelvin temperature**: at 0 K particles would have minimum energy.\n\n| State | Arrangement | Movement | Forces |\n|---|---|---|---|\n| solid | regular, close | vibrate about fixed positions | strong |\n| liquid | random, close | move past each other | quite strong |\n| gas | random, far apart | fast, random | very weak |\n\n**Changes of state:** melting and boiling are **endothermic**: energy goes into overcoming forces between particles, so the temperature stays constant during the change. Freezing and condensing are **exothermic**.\n\n**Vapour pressure:** in a closed container, some molecules escape from a liquid's surface and some return. When the two rates are equal, the pressure of the vapour is the **equilibrium vapour pressure**. It rises with temperature. A liquid **boils** when its vapour pressure equals the external pressure, which is why water boils below 100 °C high on a mountain, where air pressure is lower.\n\n**Gas laws inside pV = nRT:**\n- **Boyle:** at constant T and n, p ∝ 1/V.\n- **Charles:** at constant p and n, V ∝ T (in kelvin).\n- **Avogadro:** equal volumes of gases at the same T and p contain equal numbers of molecules, which is why 1 mol of any gas occupies 24.0 dm³ at r.t.p.\n\n**Density of a gas** follows from pV = nRT: ρ = m/V = pM/RT, so at the same T and p a gas with larger M is denser."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – volume of a gas.** What volume does 0.0500 mol of oxygen occupy at 1.01 × 10⁵ Pa and 25 °C?\n1. T = 25 + 273 = 298 K.\n2. V = nRT ÷ p = 0.0500 × 8.31 × 298 ÷ 1.01 × 10⁵.\n3. V = 123.8 ÷ 101 000 = 1.23 × 10⁻³ m³ = **1.23 dm³**.\n\n**Example 2 – Mᵣ of a volatile liquid.** 0.200 g of a liquid is vaporised at 373 K and 1.00 × 10⁵ Pa; the vapour occupies 107 cm³.\n1. V = 107 × 10⁻⁶ = 1.07 × 10⁻⁴ m³.\n2. n = pV ÷ RT = (1.00 × 10⁵ × 1.07 × 10⁻⁴) ÷ (8.31 × 373) = 10.7 ÷ 3100 = 3.45 × 10⁻³ mol.\n3. Mᵣ = 0.200 ÷ 3.45 × 10⁻³ = **58** (for example propanone, C₃H₆O).\n\n**Example 3 – changing conditions.** A car tyre holds air at 2.40 × 10⁵ Pa and 20 °C. On a hot day in Port Louis the air in it reaches 47 °C. Assuming the volume is constant, what is the new pressure?\n1. p ∝ T, so p₂ = p₁ × T₂ ÷ T₁.\n2. T₁ = 293 K, T₂ = 320 K.\n3. p₂ = 2.40 × 10⁵ × 320 ÷ 293 = **2.62 × 10⁵ Pa**.\n\n**Example 4 – explaining a property.** Why does sodium chloride conduct when molten but not when solid? In the solid, ions are held in fixed positions in the lattice. When molten (or dissolved) the ions are **free to move** and carry charge."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using °C in pV = nRT.** Always add 273.\n2. **Volume in dm³ or cm³.** Convert to m³: divide dm³ by 1000 and cm³ by 1 000 000.\n3. **Pressure in kPa.** Multiply by 1000 to get Pa (101 kPa = 1.01 × 10⁵ Pa).\n4. **Saying real gases deviate at high temperature.** It is **low** temperature and **high** pressure.\n5. **Saying graphite conducts because of free ions.** It is the **delocalised electrons** between layers.\n6. **Thinking temperature rises while a substance boils.** Energy goes into overcoming intermolecular forces, so T is constant during the change of state."
      },
      {
        "title": "Exam tips",
        "body": "- Rearrange pV = nRT **before** substituting, and write each value with its SI unit.\n- When asked why a gas is not ideal, link **each** condition to an assumption: high pressure → volume of molecules not negligible; low temperature → intermolecular forces no longer negligible.\n- For structure questions, name the **particles**, the **bonding** and **what must be overcome** to melt the substance.\n- Give Mᵣ answers without units (it is a ratio); molar mass M has units g mol⁻¹."
      }
    ],
    "facts": [
      {
        "name": "Ideal gas equation",
        "note": "pV = nRT with p in Pa, V in m³, T in K, R = 8.31 J K⁻¹ mol⁻¹."
      },
      {
        "name": "Ideal gas assumptions",
        "note": "Negligible molecular volume, no intermolecular forces, elastic collisions."
      },
      {
        "name": "Deviation from ideal",
        "note": "Greatest at high pressure and low temperature."
      },
      {
        "name": "Lattice types",
        "note": "Giant ionic, giant covalent, simple molecular, giant metallic."
      },
      {
        "name": "Boiling",
        "note": "A liquid boils when its vapour pressure equals the external pressure."
      },
      {
        "name": "Gas density",
        "note": "ρ = pM/RT: at the same temperature and pressure, a gas with a larger molar mass is denser."
      },
      {
        "name": "Kelvin and kinetic energy",
        "note": "Average kinetic energy of particles is proportional to the absolute (kelvin) temperature."
      }
    ],
    "quiz": [
      {
        "q": "27 °C in kelvin is:",
        "options": [
          "246 K",
          "300 K",
          "27 K",
          "327 K"
        ],
        "answer": 1,
        "why": "27 + 273 = 300 K."
      },
      {
        "q": "A real gas deviates most from ideal behaviour at:",
        "options": [
          "low pressure and high temperature",
          "low pressure and low temperature",
          "high pressure and high temperature",
          "high pressure and low temperature"
        ],
        "answer": 3,
        "why": "Molecules are close and slow, so their volume and attractions matter."
      },
      {
        "q": "Which substance has a giant covalent structure?",
        "options": [
          "Silicon dioxide",
          "Iodine",
          "Sodium chloride",
          "Magnesium"
        ],
        "answer": 0,
        "why": "SiO₂ is a network of Si–O covalent bonds; iodine is simple molecular."
      },
      {
        "q": "If the kelvin temperature of a fixed amount of gas doubles at constant volume, the pressure:",
        "options": [
          "halves",
          "stays the same",
          "doubles",
          "quadruples"
        ],
        "answer": 2,
        "why": "pV = nRT, so with V and n fixed, p is proportional to T."
      },
      {
        "q": "How many m³ is 250 cm³?",
        "options": [
          "2.50 × 10⁻¹ m³",
          "2.50 × 10⁻³ m³",
          "2.50 × 10⁻⁴ m³",
          "2.50 × 10⁻⁶ m³"
        ],
        "answer": 2,
        "why": "1 cm³ = 10⁻⁶ m³, so 250 cm³ = 2.50 × 10⁻⁴ m³."
      },
      {
        "q": "A liquid boils when:",
        "options": [
          "it reaches 100 °C",
          "all intermolecular forces vanish",
          "its covalent bonds break",
          "its vapour pressure equals the external pressure"
        ],
        "answer": 3,
        "why": "Boiling happens throughout the liquid when vapour pressure reaches the surrounding pressure."
      },
      {
        "q": "During melting, the temperature of a pure solid stays constant because:",
        "options": [
          "energy is used to overcome forces between particles",
          "no energy is absorbed",
          "the particles stop moving",
          "the bonds inside molecules break"
        ],
        "answer": 0,
        "why": "Energy absorbed goes into overcoming forces, not into increasing kinetic energy."
      },
      {
        "q": "0.100 mol of gas at 300 K and 1.00 × 10⁵ Pa occupies about:",
        "options": [
          "2.49 m³",
          "2.49 × 10⁻³ m³",
          "2.49 × 10⁻⁶ m³",
          "24.9 m³"
        ],
        "answer": 1,
        "why": "V = 0.100 × 8.31 × 300 ÷ 1.00 × 10⁵ = 2.49 × 10⁻³ m³."
      },
      {
        "q": "Which assumption of the ideal gas model fails most at low temperature?",
        "options": [
          "Molecules move randomly",
          "Collisions are elastic",
          "There are no intermolecular forces",
          "Molecules have mass"
        ],
        "answer": 2,
        "why": "Slow molecules feel the attractions between them."
      },
      {
        "q": "Solid sodium chloride does not conduct electricity because:",
        "options": [
          "it has no ions",
          "its electrons are delocalised",
          "it is a simple molecular substance",
          "its ions cannot move"
        ],
        "answer": 3,
        "why": "Ions are fixed in the lattice in the solid; they move only when molten or dissolved."
      }
    ],
    "written": {
      "prompt": "A 0.88 g sample of a gas occupies 499 cm³ at 1.00 × 10⁵ Pa and 27 °C. (R = 8.31 J K⁻¹ mol⁻¹.) (a) Convert the volume and temperature to SI units. (b) Calculate the amount of gas in moles. (c) Calculate its Mᵣ. (d) State one condition under which this gas would behave less ideally, and explain why.",
      "outline": "(a) V = 4.99 × 10⁻⁴ m³; T = 300 K. (b) n = pV/RT = (1.00 × 10⁵ × 4.99 × 10⁻⁴) ÷ (8.31 × 300) ≈ 0.0200 mol. (c) Mᵣ = 0.88 ÷ 0.0200 = 44. (d) High pressure (molecular volume no longer negligible) or low temperature (intermolecular forces become significant)."
    },
    "cards": [
      [
        "pV = nRT units",
        "Pa, m³, mol, K; R = 8.31 J K⁻¹ mol⁻¹"
      ],
      [
        "Convert °C to K",
        "Add 273."
      ],
      [
        "Why graphite conducts",
        "Delocalised electrons between the layers."
      ],
      [
        "Gases behave most ideally at…",
        "low pressure and high temperature."
      ],
      [
        "Boyle's law",
        "At constant T and n, p ∝ 1/V."
      ],
      [
        "When does a liquid boil?",
        "When its vapour pressure equals the external pressure."
      ],
      [
        "1 dm³ in m³",
        "10⁻³ m³"
      ],
      [
        "Why diamond does not conduct",
        "All four outer electrons of each C are in covalent bonds; none are delocalised."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Calculate the volume, in dm³, of 0.250 mol of nitrogen at 1.00 × 10⁵ Pa and 27 °C. (b) State two assumptions of the ideal gas model.",
        "outline": "(a) T = 300 K [1]; V = 0.250 × 8.31 × 300 ÷ 1.00 × 10⁵ = 6.23 × 10⁻³ m³ [1] = 6.23 dm³ [1]. (b) Any two: negligible molecular volume; no intermolecular forces; elastic collisions; random motion [2]. Total 5."
      },
      {
        "prompt": "A student vaporises 0.348 g of a volatile liquid hydrocarbon in a gas syringe at 100 °C and 1.01 × 10⁵ Pa. The vapour occupies 123 cm³. (a) Calculate the amount of vapour in moles. (b) Calculate Mᵣ and suggest a molecular formula for the hydrocarbon. (c) The value found is a little higher than the true Mᵣ. Suggest one reason linked to the behaviour of the vapour. (d) Explain, in terms of structure and bonding, why silicon dioxide has a very high melting point but the hydrocarbon is a liquid.",
        "outline": "(a) T = 373 K, V = 1.23 × 10⁻⁴ m³ [1]; n = (1.01 × 10⁵ × 1.23 × 10⁻⁴) ÷ (8.31 × 373) = 12.42 ÷ 3100 = 4.01 × 10⁻³ mol [1]. (b) Mᵣ = 0.348 ÷ 4.01 × 10⁻³ ≈ 86.8, so about 86 [1]; C₆H₁₄ (Mᵣ 86) [1]. (c) Vapour not ideal near its boiling point: intermolecular attractions reduce the volume, so n is underestimated [1] (or some liquid not vaporised / syringe friction). (d) SiO₂ is giant covalent: many strong covalent bonds must be broken [1]; hydrocarbon is simple molecular: only weak London forces between molecules are overcome [1]. Total 7."
      }
    ]
  },
  {
    "id": "energetics-as",
    "grade": 12,
    "title": "Enthalpy changes and Hess's law",
    "summary": "Exothermic and endothermic reactions, standard enthalpy changes, measuring them by calorimetry, Hess's law cycles and bond energies.",
    "sections": [
      {
        "title": "Enthalpy changes and calorimetry",
        "body": "The **enthalpy change ΔH** is the heat energy exchanged at constant pressure.\n- **Exothermic:** ΔH negative; heat released; surroundings get warmer.\n- **Endothermic:** ΔH positive; heat absorbed.\n\n**Standard conditions:** 298 K and 101 kPa, substances in their standard states.\n\n| Standard enthalpy change | Definition (per mole) |\n|---|---|\n| of **formation** ΔH_f | 1 mol of compound formed from its elements |\n| of **combustion** ΔH_c | 1 mol of substance burned completely in oxygen |\n| of **neutralisation** | 1 mol of water formed by acid + alkali |\n\nΔH_f of an element in its standard state is **zero**.\n\n**Calorimetry:** q = mcΔT (c of water = 4.18 J g⁻¹ K⁻¹), then ΔH = −q ÷ n.\n\n**Example:** 50.0 cm³ of 1.00 mol dm⁻³ HCl + 50.0 cm³ of 1.00 mol dm⁻³ NaOH; temperature rises 6.8 °C.\nq = 100 × 4.18 × 6.8 = 2842 J; n(H₂O) = 0.0500 mol.\nΔH = −2842 ÷ 0.0500 = **−56.8 kJ mol⁻¹**.\n\nResults are usually less exothermic than data-book values due to **heat loss** to the surroundings."
      },
      {
        "title": "Hess's law and bond energies",
        "body": "**Hess's law:** the enthalpy change of a reaction is **independent of the route** taken, as long as the start and end are the same.\n\n**Using combustion data** (to find ΔH_f of methane):\nΔH_c: C = −394, H₂ = −286, CH₄ = −890 kJ mol⁻¹.\nC + 2H₂ → CH₄. Both sides burn to the same products (CO₂ + 2H₂O), so\nΔH_f = [−394 + 2(−286)] − (−890) = **−76 kJ mol⁻¹** with these data.\n\n**Rule of thumb:** ΔH_r = Σ ΔH_c(reactants) − Σ ΔH_c(products), or ΔH_r = Σ ΔH_f(products) − Σ ΔH_f(reactants).\n\n**Bond energy:** the energy needed to break one mole of a bond in gaseous molecules. Breaking bonds is **endothermic**; making bonds is **exothermic**.\n\n**ΔH = Σ(bonds broken) − Σ(bonds made)**\n\nExample: H₂ + Cl₂ → 2HCl, with H–H 436, Cl–Cl 242, H–Cl 431 kJ mol⁻¹.\nΔH = (436 + 242) − 2(431) = 678 − 862 = **−184 kJ mol⁻¹**.\n\nBond-energy answers are approximate because they use **average** bond energies."
      },
      {
        "title": "Energy profile diagrams and more definitions",
        "body": "An **energy profile (reaction pathway) diagram** plots enthalpy against the progress of the reaction.\n- **Exothermic:** products are **lower** than reactants; ΔH is the drop, negative.\n- **Endothermic:** products are **higher**; ΔH positive.\n- The hump is the **activation energy, Ea**: the minimum energy needed for a reaction to happen. A catalyst gives a lower hump but the **same ΔH**.\n\n**More enthalpy changes to define:**\n- **Standard enthalpy change of reaction, ΔH_r:** the enthalpy change when the amounts in the equation react under standard conditions.\n- **Standard enthalpy change of atomisation, ΔH_at:** the enthalpy change when **one mole of gaseous atoms** forms from the element in its standard state, e.g. ½Cl₂(g) → Cl(g).\n- **Standard enthalpy change of neutralisation** is about −57 kJ mol⁻¹ for any strong acid with a strong alkali, because the reaction is always H⁺(aq) + OH⁻(aq) → H₂O(l). With a weak acid it is a little less exothermic: some energy is used to ionise the acid.\n\n**Why bonds matter:** in a reaction, energy is **taken in to break bonds** and **given out when new bonds form**. If more energy is released by bond making than is used in bond breaking, the reaction is exothermic.\n\n**Combustion calorimetry:** a spirit burner heats water in a copper can. Heat losses to the air and incomplete combustion make the measured ΔH_c much **less exothermic** than the data-book value."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – combustion calorimetry.** Burning 0.460 g of ethanol (M = 46.0) heats 200 g of water by 12.0 °C.\n1. q = mcΔT = 200 × 4.18 × 12.0 = 10 032 J = 10.0 kJ.\n2. n(ethanol) = 0.460 ÷ 46.0 = 0.0100 mol.\n3. ΔH_c = −10.0 ÷ 0.0100 = **−1003 kJ mol⁻¹** (≈ −1000 kJ mol⁻¹ to 3 s.f.). The data-book value is −1367: heat was lost to the surroundings.\n\n**Example 2 – Hess's law with formation data.** Find ΔH_r for CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), given ΔH_f (kJ mol⁻¹): CH₄ −75, CO₂ −394, H₂O −286.\n1. ΔH_r = ΣΔH_f(products) − ΣΔH_f(reactants).\n2. Products: −394 + 2(−286) = −966.\n3. Reactants: −75 + 0 (O₂ is an element) = −75.\n4. ΔH_r = −966 − (−75) = **−891 kJ mol⁻¹**.\n\n**Example 3 – bond energies.** Estimate ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O(g) using C–H 413, O=O 498, C=O 805, O–H 464 kJ mol⁻¹.\n1. Broken: 4(C–H) + 2(O=O) = 1652 + 996 = 2648.\n2. Made: 2(C=O) + 4(O–H) = 1610 + 1856 = 3466.\n3. ΔH = 2648 − 3466 = **−818 kJ mol⁻¹**. It differs from Example 2 because water here is a gas and bond energies are averages.\n\n**Example 4 – neutralisation.** 25.0 cm³ of 2.00 mol dm⁻³ HNO₃ and 25.0 cm³ of 2.00 mol dm⁻³ KOH, both at 24.0 °C, are mixed; the highest temperature is 37.5 °C.\n1. q = 50.0 × 4.18 × 13.5 = 2822 J.\n2. n(H₂O) = 2.00 × 0.0250 = 0.0500 mol.\n3. ΔH = −2822 ÷ 0.0500 = **−56.4 kJ mol⁻¹**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using the mass of fuel in q = mcΔT.** m is the mass of the **water (or solution)** being heated.\n2. **Dropping the sign.** Temperature rose → exothermic → ΔH is **negative**.\n3. **Forgetting kJ.** q comes out in J; divide by 1000 before giving ΔH in kJ mol⁻¹.\n4. **Hess cycle arrows the wrong way.** When going against an arrow, change the sign of that ΔH.\n5. **Bonds broken minus bonds made — the right way round.** ΔH = Σ(broken) − Σ(made), not the reverse.\n6. **Including elements in ΔH_f sums.** ΔH_f of O₂(g), C(s) or H₂(g) is zero."
      },
      {
        "title": "Exam tips",
        "body": "- Definitions earn marks only when complete: **one mole**, the **substance**, **standard conditions** and **standard states**.\n- In a Hess cycle, label every arrow with its ΔH and multiply by the number of moles shown in the equation.\n- Give a reason when your answer differs from a data-book value: heat loss, incomplete combustion, evaporation of fuel, or average bond energies.\n- On a practical paper, find the maximum temperature by **extrapolating** a temperature–time graph back to the time of mixing."
      }
    ],
    "facts": [
      {
        "name": "Standard conditions",
        "note": "298 K and 101 kPa; ΔH_f of an element in its standard state is zero."
      },
      {
        "name": "Calorimetry",
        "note": "q = mcΔT; ΔH = −q/n; c(water) = 4.18 J g⁻¹ K⁻¹."
      },
      {
        "name": "Hess's law",
        "note": "The enthalpy change is independent of the route taken."
      },
      {
        "name": "Bond energies",
        "note": "ΔH = Σ bonds broken − Σ bonds made; uses average values, so approximate."
      },
      {
        "name": "Activation energy",
        "note": "The minimum energy colliding particles need to react; the hump on an energy profile diagram."
      },
      {
        "name": "Enthalpy change of atomisation",
        "note": "Enthalpy change when one mole of gaseous atoms forms from the element in its standard state."
      },
      {
        "name": "Neutralisation of strong acid and alkali",
        "note": "About −57 kJ mol⁻¹: always H⁺(aq) + OH⁻(aq) → H₂O(l)."
      }
    ],
    "quiz": [
      {
        "q": "A fuel heats 200 g of water by 15 °C. Heat transferred to the water?",
        "options": [
          "12.5 kJ",
          "3.0 kJ",
          "62.7 kJ",
          "1.25 kJ"
        ],
        "answer": 0,
        "why": "q = 200 × 4.18 × 15 = 12 540 J ≈ 12.5 kJ."
      },
      {
        "q": "The standard enthalpy change of formation of oxygen gas is:",
        "options": [
          "always negative",
          "always positive",
          "zero",
          "equal to its bond energy"
        ],
        "answer": 2,
        "why": "Elements in their standard states have ΔH_f = 0 by definition."
      },
      {
        "q": "Bond energies (kJ mol⁻¹): H–H 436, I–I 151, H–I 299. ΔH for H₂ + I₂ → 2HI?",
        "options": [
          "+11 kJ mol⁻¹",
          "−299 kJ mol⁻¹",
          "+288 kJ mol⁻¹",
          "−11 kJ mol⁻¹"
        ],
        "answer": 3,
        "why": "(436 + 151) − 2 × 299 = 587 − 598 = −11 kJ mol⁻¹."
      },
      {
        "q": "For an endothermic reaction:",
        "options": [
          "ΔH is negative",
          "ΔH is positive",
          "the surroundings get warmer",
          "bond making releases more energy than bond breaking uses"
        ],
        "answer": 1,
        "why": "Heat is taken in from the surroundings, so ΔH > 0."
      },
      {
        "q": "ΔH_f (kJ mol⁻¹): CH₄ −75, CO₂ −394, H₂O(l) −286. ΔH_c of methane is:",
        "options": [
          "−891 kJ mol⁻¹",
          "−605 kJ mol⁻¹",
          "−755 kJ mol⁻¹",
          "+891 kJ mol⁻¹"
        ],
        "answer": 0,
        "why": "[−394 + 2(−286)] − (−75) = −891 kJ mol⁻¹."
      },
      {
        "q": "Burning 0.0100 mol of fuel heats 200 g of water by 12.0 °C. ΔH_c is about:",
        "options": [
          "−10.0 kJ mol⁻¹",
          "−1000 kJ mol⁻¹",
          "−100 kJ mol⁻¹",
          "+1000 kJ mol⁻¹"
        ],
        "answer": 1,
        "why": "q = 200 × 4.18 × 12.0 ≈ 10.0 kJ; −10.0 ÷ 0.0100 ≈ −1000 kJ mol⁻¹."
      },
      {
        "q": "Which equation shows the standard enthalpy change of atomisation of chlorine?",
        "options": [
          "Cl₂(g) → 2Cl(g)",
          "Cl(g) → ½Cl₂(g)",
          "½Cl₂(g) → Cl(g)",
          "Cl₂(l) → 2Cl(g)"
        ],
        "answer": 2,
        "why": "Atomisation forms one mole of gaseous atoms from the element in its standard state."
      },
      {
        "q": "On an energy profile diagram, a catalyst:",
        "options": [
          "lowers ΔH",
          "raises the energy of the products",
          "makes an endothermic reaction exothermic",
          "lowers the activation energy but does not change ΔH"
        ],
        "answer": 3,
        "why": "A catalyst gives a new pathway with a lower Ea; the reactant and product energies are unchanged."
      },
      {
        "q": "Why is a measured enthalpy of combustion from a spirit burner usually less exothermic than the data-book value?",
        "options": [
          "Heat is lost to the surroundings",
          "Too much fuel burns",
          "Water has a high boiling point",
          "The reaction is endothermic"
        ],
        "answer": 0,
        "why": "Heat escapes to the air and the apparatus, and combustion may be incomplete."
      },
      {
        "q": "In a reaction, which statement is correct?",
        "options": [
          "Bond breaking is exothermic",
          "Bond breaking is endothermic and bond making is exothermic",
          "Both are exothermic",
          "Both are endothermic"
        ],
        "answer": 1,
        "why": "Energy is needed to separate atoms; energy is released when bonds form."
      }
    ],
    "written": {
      "prompt": "Use the standard enthalpy changes of combustion below to calculate the standard enthalpy change of formation of ethanol, 2C(s) + 3H₂(g) + ½O₂(g) → C₂H₅OH(l). Draw or describe the Hess cycle. ΔH_c (kJ mol⁻¹): C(s) −394; H₂(g) −286; C₂H₅OH(l) −1367.",
      "outline": "Cycle: elements → ethanol (ΔH_f); both elements and ethanol → 2CO₂ + 3H₂O. ΔH_f = [2(−394) + 3(−286)] − (−1367) = (−788 − 858) + 1367 = −279 kJ mol⁻¹. Marks: correct cycle with arrows, correct multiples, sign and units."
    },
    "cards": [
      [
        "Exothermic sign of ΔH",
        "Negative."
      ],
      [
        "Hess's law",
        "Enthalpy change is independent of route."
      ],
      [
        "ΔH from bond energies",
        "Bonds broken − bonds made."
      ],
      [
        "Standard conditions",
        "298 K, 101 kPa."
      ],
      [
        "ΔH from formation data",
        "ΣΔH_f(products) − ΣΔH_f(reactants)"
      ],
      [
        "q = mcΔT: what is m?",
        "Mass of the water or solution heated, in g."
      ],
      [
        "Activation energy",
        "Minimum energy needed for a collision to lead to reaction."
      ],
      [
        "Why is neutralisation of a weak acid less exothermic?",
        "Some energy is used to ionise the weak acid."
      ]
    ],
    "practice": [
      {
        "prompt": "50.0 cm³ of 1.00 mol dm⁻³ HCl and 50.0 cm³ of 1.00 mol dm⁻³ NaOH, both at 25.0 °C, are mixed. The temperature rises to 31.6 °C. (a) Calculate the heat released. (b) Calculate the enthalpy change of neutralisation. (Assume c = 4.18 J g⁻¹ K⁻¹ and density 1.00 g cm⁻³.)",
        "outline": "(a) q = 100 × 4.18 × 6.6 = 2759 J (≈ 2.76 kJ) [2]. (b) n(H₂O) = 0.0500 mol [1]; ΔH = −2.76 ÷ 0.0500 = −55.2 kJ mol⁻¹ [1], negative sign required [1]. Total 5."
      },
      {
        "prompt": "Propane is used as a cooking gas. (a) Use these bond energies (kJ mol⁻¹) to estimate ΔH_c of propane, C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(g): C–C 347, C–H 413, O=O 498, C=O 805, O–H 464. (b) The data-book value is −2220 kJ mol⁻¹ (water as liquid). Give two reasons for the difference. (c) Sketch and label an energy profile diagram for this reaction.",
        "outline": "(a) Broken: 2(347) + 8(413) + 5(498) = 694 + 3304 + 2490 = 6488 [1]. Made: 6(805) + 8(464) = 4830 + 3712 = 8542 [1]. ΔH = 6488 − 8542 = −2054 kJ mol⁻¹ [1]. (b) Bond energies are averages, not exact for these molecules [1]; water formed as gas in the calculation, not liquid (condensing releases more energy) [1]. (c) Reactants higher than products [1]; Ea hump labelled [1]; ΔH arrow down, negative [1]. Total 8."
      }
    ]
  },
  {
    "id": "redox-as",
    "grade": 12,
    "title": "Redox and oxidation numbers",
    "summary": "Assigning oxidation numbers, identifying oxidation and reduction, writing and combining half-equations, and redox titrations.",
    "sections": [
      {
        "title": "Oxidation numbers",
        "body": "**Oxidation** is loss of electrons or **increase** in oxidation number. **Reduction** is gain of electrons or **decrease** in oxidation number. (**OIL RIG**.)\n\n**Rules for oxidation numbers:**\n1. An uncombined element: **0**.\n2. A simple ion: its charge (Na⁺ = +1, Cl⁻ = −1).\n3. In a compound the numbers add to **0**; in an ion they add to the ion's charge.\n4. O is usually **−2** (−1 in peroxides); H is usually **+1** (−1 in metal hydrides); F is always −1.\n\n**Examples:**\n- S in H₂SO₄: 2(+1) + S + 4(−2) = 0 → **S = +6**\n- Mn in MnO₄⁻: Mn + 4(−2) = −1 → **Mn = +7**\n- Cr in Cr₂O₇²⁻: 2Cr − 14 = −2 → **Cr = +6**\n\n**Naming:** Roman numerals give the oxidation number: Fe₂O₃ is **iron(III) oxide**; FeSO₄ is iron(II) sulfate.\n\nAn **oxidising agent** is itself reduced; a **reducing agent** is itself oxidised.\n\n**Disproportionation:** the same element is both oxidised and reduced.\nCl₂ + 2NaOH → NaCl + NaClO + H₂O: Cl goes from 0 to −1 and to +1."
      },
      {
        "title": "Half-equations and redox titrations",
        "body": "**Balancing a half-equation in acid:**\n1. Balance the main atom.\n2. Add **H₂O** to balance O.\n3. Add **H⁺** to balance H.\n4. Add **electrons** to balance charge.\n\nMnO₄⁻ → Mn²⁺ becomes **MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O**.\n\n**Combining:** multiply so electrons cancel. With Fe²⁺ → Fe³⁺ + e⁻ (×5):\n**MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺**\n\n**Redox titration:** purple MnO₄⁻ turns colourless as it reacts, so it acts as its own indicator: the end point is the first **permanent pale pink**.\n\n**Example:** 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄ reacts with 25.0 cm³ of Fe²⁺ solution.\nn(MnO₄⁻) = 0.0200 × 0.0200 = 4.00 × 10⁻⁴ mol\nn(Fe²⁺) = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol\nc(Fe²⁺) = 2.00 × 10⁻³ ÷ 0.0250 = **0.0800 mol dm⁻³**.\n\nThe 1 : 5 ratio comes straight from the balanced equation, so always write it first."
      },
      {
        "title": "Balancing redox equations with oxidation numbers",
        "body": "**Using oxidation numbers to balance:** the total increase in oxidation number must equal the total decrease.\n\nExample: Cu + HNO₃ → Cu(NO₃)₂ + NO + H₂O (dilute nitric acid)\n- Cu: 0 → +2 (increase of 2)\n- N: +5 → +2 (decrease of 3)\n- To balance, 3 Cu (increase 6) and 2 N reduced (decrease 6): 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O.\n\n**Other useful half-equations:**\n- Dichromate(VI) in acid: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (orange → green)\n- Iodine/iodide: I₂ + 2e⁻ → 2I⁻\n- Thiosulfate: 2S₂O₃²⁻ → S₄O₆²⁻ + 2e⁻\n- Hydrogen peroxide as an oxidant: H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O\n\n**Iodine–thiosulfate titrations:** an oxidising agent (for example chlorine in bleach, or Cu²⁺) is added to excess iodide, releasing iodine. The iodine is titrated with sodium thiosulfate: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. Near the end point the solution is pale yellow; add **starch** (blue-black with iodine) and titrate until the blue-black colour **just disappears**.\n\n**Spotting redox:** in a reaction, if any element changes oxidation number, it is a redox reaction. Neutralisation and precipitation reactions are **not** redox.\n\n**Everyday redox:** rusting of iron (Fe → Fe²⁺/Fe³⁺, O₂ reduced), chlorine in swimming pools, and respiration, where glucose is oxidised."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – oxidation number of N in NH₄⁺.** N + 4(+1) = +1, so **N = −3**.\n\n**Example 2 – balancing a half-equation.** Write the half-equation for SO₄²⁻ being reduced to SO₂ in acid.\n1. S is balanced (1 each side).\n2. O: left 4, right 2 → add 2H₂O on the right.\n3. H: add 4H⁺ on the left.\n4. Charge: left −2 + 4 = +2; right 0 → add 2e⁻ on the left.\n5. **SO₄²⁻ + 4H⁺ + 2e⁻ → SO₂ + 2H₂O** (S goes from +6 to +4, a gain of 2 electrons ✓).\n\n**Example 3 – dichromate titration.** 22.5 cm³ of 0.0200 mol dm⁻³ K₂Cr₂O₇ oxidises 25.0 cm³ of Fe²⁺ solution. Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺.\n1. n(Cr₂O₇²⁻) = 0.0200 × 0.0225 = 4.50 × 10⁻⁴ mol.\n2. n(Fe²⁺) = 6 × 4.50 × 10⁻⁴ = 2.70 × 10⁻³ mol.\n3. c(Fe²⁺) = 2.70 × 10⁻³ ÷ 0.0250 = **0.108 mol dm⁻³**.\n\n**Example 4 – thiosulfate titration.** Iodine released from a bleach sample needs 18.0 cm³ of 0.100 mol dm⁻³ Na₂S₂O₃.\n1. n(S₂O₃²⁻) = 0.100 × 0.0180 = 1.80 × 10⁻³ mol.\n2. n(I₂) = 1.80 × 10⁻³ ÷ 2 = **9.00 × 10⁻⁴ mol**.\n3. Since Cl₂ + 2I⁻ → 2Cl⁻ + I₂, the bleach released **9.00 × 10⁻⁴ mol of Cl₂**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mixing up agents.** The oxidising agent is the species **reduced**; the reducing agent is **oxidised**.\n2. **Writing oxidation numbers as charges.** Write +6 (sign first) for oxidation numbers; 2+ for ion charges.\n3. **Forgetting peroxides and hydrides.** O is −1 in H₂O₂; H is −1 in NaH.\n4. **Unbalanced charge in half-equations.** Electrons go on the side that makes total charges equal.\n5. **Electrons left in the overall equation.** Multiply half-equations so electrons cancel completely.\n6. **Adding starch too early** in iodine titrations; it should go in near the end point (pale yellow)."
      },
      {
        "title": "Exam tips",
        "body": "- State the **change** in oxidation number with signs: \"Mn changes from +7 to +2, so it is reduced.\"\n- Always write the **overall equation first** in titration questions; the mole ratio earns a mark.\n- For colour changes, give start **and** end colours: MnO₄⁻ purple → colourless; Cr₂O₇²⁻ orange → green; I₂ brown → colourless.\n- Name compounds with Roman numerals where needed: KMnO₄ is potassium manganate(VII)."
      }
    ],
    "facts": [
      {
        "name": "OIL RIG",
        "note": "Oxidation is loss of electrons (oxidation number increases); reduction is gain (oxidation number decreases)."
      },
      {
        "name": "Oxidation number rules",
        "note": "Element 0; ion = charge; sum = 0 in a compound or the charge of an ion; O usually −2, H usually +1, F −1."
      },
      {
        "name": "Manganate(VII) half-equation",
        "note": "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O."
      },
      {
        "name": "Disproportionation",
        "note": "The same element is oxidised and reduced in one reaction."
      },
      {
        "name": "Dichromate(VI) half-equation",
        "note": "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (orange to green)."
      },
      {
        "name": "Iodine–thiosulfate",
        "note": "I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻; starch indicator, blue-black to colourless."
      },
      {
        "name": "Balancing by oxidation numbers",
        "note": "Total increase in oxidation number equals total decrease."
      }
    ],
    "quiz": [
      {
        "q": "The oxidation number of S in H₂SO₄ is:",
        "options": [
          "+4",
          "−2",
          "+6",
          "+2"
        ],
        "answer": 2,
        "why": "2(+1) + S + 4(−2) = 0 gives S = +6."
      },
      {
        "q": "The oxidation number of Cr in Cr₂O₇²⁻ is:",
        "options": [
          "+6",
          "+7",
          "+3",
          "+12"
        ],
        "answer": 0,
        "why": "2Cr + 7(−2) = −2, so 2Cr = +12 and Cr = +6."
      },
      {
        "q": "In Zn + Cu²⁺ → Zn²⁺ + Cu, the oxidising agent is:",
        "options": [
          "Zn",
          "Zn²⁺",
          "Cu",
          "Cu²⁺"
        ],
        "answer": 3,
        "why": "Cu²⁺ gains electrons (is reduced), so it oxidises the zinc."
      },
      {
        "q": "The systematic name of Fe₂O₃ is:",
        "options": [
          "iron(II) oxide",
          "iron(III) oxide",
          "iron(VI) oxide",
          "di-iron oxide"
        ],
        "answer": 1,
        "why": "2Fe + 3(−2) = 0, so each Fe is +3."
      },
      {
        "q": "The oxidation number of N in NH₄⁺ is:",
        "options": [
          "+3",
          "+4",
          "−3",
          "−4"
        ],
        "answer": 2,
        "why": "N + 4(+1) = +1, so N = −3."
      },
      {
        "q": "The oxidation number of O in H₂O₂ is:",
        "options": [
          "−2",
          "+1",
          "0",
          "−1"
        ],
        "answer": 3,
        "why": "In peroxides oxygen is −1: 2(+1) + 2(O) = 0."
      },
      {
        "q": "In the iodine–thiosulfate titration, the end point with starch is when:",
        "options": [
          "the blue-black colour just disappears",
          "the solution turns purple",
          "a white precipitate forms",
          "the solution turns blue-black"
        ],
        "answer": 0,
        "why": "Starch is blue-black with iodine; the colour vanishes when all I₂ has reacted."
      },
      {
        "q": "How many moles of Fe²⁺ react with 1 mol of Cr₂O₇²⁻?",
        "options": [
          "2",
          "6",
          "5",
          "14"
        ],
        "answer": 1,
        "why": "Cr₂O₇²⁻ gains 6 electrons, and each Fe²⁺ gives one."
      },
      {
        "q": "Which reaction is NOT a redox reaction?",
        "options": [
          "Zn + 2HCl → ZnCl₂ + H₂",
          "2Mg + O₂ → 2MgO",
          "HCl + NaOH → NaCl + H₂O",
          "Cl₂ + 2KBr → 2KCl + Br₂"
        ],
        "answer": 2,
        "why": "No element changes oxidation number in neutralisation."
      },
      {
        "q": "Which is the correct half-equation for SO₄²⁻ → SO₂ in acid?",
        "options": [
          "SO₄²⁻ + 2H⁺ + 2e⁻ → SO₂ + H₂O",
          "SO₄²⁻ + 4H⁺ → SO₂ + 2H₂O + 2e⁻",
          "SO₄²⁻ + 4H⁺ + 4e⁻ → SO₂ + 2H₂O",
          "SO₄²⁻ + 4H⁺ + 2e⁻ → SO₂ + 2H₂O"
        ],
        "answer": 3,
        "why": "Balance O with water, H with H⁺, then charge (+2 on left needs 2e⁻ to make 0)."
      }
    ],
    "written": {
      "prompt": "Mila titrates 25.0 cm³ of an iron(II) sulfate solution with 0.0200 mol dm⁻³ acidified potassium manganate(VII). The end point is reached after 20.0 cm³. (a) Write the two half-equations and the overall ionic equation. (b) State the colour change at the end point. (c) Calculate the concentration of Fe²⁺ in the solution.",
      "outline": "(a) MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; Fe²⁺ → Fe³⁺ + e⁻; overall MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. (b) Colourless to permanent pale pink. (c) n(MnO₄⁻) = 4.00 × 10⁻⁴ mol; n(Fe²⁺) = 2.00 × 10⁻³ mol; c = 2.00 × 10⁻³ ÷ 0.0250 = 0.0800 mol dm⁻³."
    },
    "cards": [
      [
        "OIL RIG",
        "Oxidation Is Loss, Reduction Is Gain (of electrons)."
      ],
      [
        "Oxidation number of Mn in MnO₄⁻",
        "+7"
      ],
      [
        "An oxidising agent is itself…",
        "reduced."
      ],
      [
        "End point of a manganate(VII) titration",
        "First permanent pale pink."
      ],
      [
        "Colour change of acidified dichromate(VI) when reduced",
        "Orange to green."
      ],
      [
        "Oxidation number of O in peroxides",
        "−1"
      ],
      [
        "Indicator for iodine–thiosulfate titrations",
        "Starch, added near the end point."
      ],
      [
        "Order of steps for a half-equation in acid",
        "Main atom, H₂O for O, H⁺ for H, electrons for charge."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the oxidation number of chlorine in each: Cl₂, NaCl, NaClO, NaClO₃. (b) Explain why 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O is a disproportionation.",
        "outline": "(a) 0 [1], −1 [1], +1 [1], +5 [1]. (b) Chlorine is both reduced (0 → −1) [1] and oxidised (0 → +5) [1] in the same reaction. Total 6."
      },
      {
        "prompt": "An iron tablet (mass 0.500 g) containing iron(II) sulfate is dissolved in dilute sulfuric acid and made up to 100 cm³. 10.0 cm³ portions are titrated with 0.00200 mol dm⁻³ KMnO₄; the mean titre is 17.9 cm³. (a) Write the overall ionic equation. (b) Calculate the moles of Fe²⁺ in 10.0 cm³ and in the whole tablet. (c) Calculate the percentage by mass of iron in the tablet (Aᵣ Fe = 55.8). (d) Explain why sulfuric acid, not hydrochloric acid, is used to acidify.",
        "outline": "(a) MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺ [1]. (b) n(MnO₄⁻) = 0.00200 × 0.0179 = 3.58 × 10⁻⁵ mol [1]; n(Fe²⁺) = 1.79 × 10⁻⁴ mol [1]; whole tablet 1.79 × 10⁻³ mol [1]. (c) mass Fe = 1.79 × 10⁻³ × 55.8 = 0.0999 g [1]; % = 0.0999 ÷ 0.500 × 100 = 20.0% [1]. (d) Manganate(VII) would oxidise Cl⁻ to Cl₂, using extra titrant and giving a high titre [1]. Total 7."
      }
    ]
  },
  {
    "id": "equilibrium",
    "grade": 12,
    "title": "Chemical equilibrium",
    "summary": "Dynamic equilibrium, Le Chatelier's principle, and the equilibrium constant Kc.",
    "sections": [
      {
        "title": "Dynamic equilibrium",
        "body": "In a **reversible reaction** in a **closed system**, equilibrium is reached when the **forward and reverse rates are equal**. Concentrations stay constant, but both reactions continue: it is **dynamic**.\n\n**Le Chatelier's principle**: if a condition changes, the position of equilibrium shifts to **oppose** the change.\n- Add reactant → shifts **right**.\n- Increase pressure → shifts to the side with **fewer gas moles**.\n- Increase temperature → shifts in the **endothermic** direction.\n- A **catalyst** does **not** shift the position; it reaches equilibrium faster.\n\n**What changes and what does not:**\n\n| Change | Position of equilibrium | Kc |\n|---|---|---|\n| concentration | shifts to use up added substance | unchanged |\n| pressure (gases) | shifts to side with fewer gas moles | unchanged |\n| temperature | shifts in endothermic direction if T rises | **changes** |\n| catalyst | no shift | unchanged |\n\nIf both sides have the **same number of gas moles**, pressure has **no effect** on the position, for example H₂(g) + I₂(g) ⇌ 2HI(g).\n\nEquilibrium can only be reached in a **closed system**, where nothing can enter or leave. An open beaker of calcium carbonate being heated loses CO₂, so it never reaches equilibrium."
      },
      {
        "title": "The equilibrium constant",
        "body": "For aA + bB ⇌ cC + dD:\n\n**Kc = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ**\n\nSquare brackets mean concentration in mol dm⁻³. Kc changes **only with temperature**.\n\n**Haber process**: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure favours ammonia (4 gas moles → 2). A compromise temperature of about **450 °C** gives a reasonable rate, with an **iron catalyst** at about **200 atm**.\n\n**Contact process** (making sulfuric acid): 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH negative. Conditions: about **450 °C**, a **vanadium(V) oxide, V₂O₅, catalyst**, and pressure only a little above atmospheric (1–2 atm), because the conversion is already high (over 95%) and high pressure is costly. The SO₃ is then absorbed to make H₂SO₄.\n\n**Meaning of the size of Kc:** a large Kc (≫ 1) means the equilibrium lies to the **right** (mostly products); a small Kc (≪ 1) means mostly reactants.\n\n**Units of Kc:** work them out from the expression. For N₂ + 3H₂ ⇌ 2NH₃: (mol dm⁻³)² ÷ (mol dm⁻³)⁴ = **mol⁻² dm⁶**. If the powers cancel (as in H₂ + I₂ ⇌ 2HI), Kc has **no units**.\n\n**Kp** is used for gases: **Kp = (p_C)ᶜ(p_D)ᵈ ÷ (p_A)ᵃ(p_B)ᵇ**, where each **partial pressure** = mole fraction × total pressure, and **mole fraction** = moles of that gas ÷ total moles of gas."
      },
      {
        "title": "Acids and bases: the Brønsted–Lowry theory",
        "body": "- A **Brønsted–Lowry acid** is a **proton (H⁺) donor**.\n- A **Brønsted–Lowry base** is a **proton acceptor**.\n\nIn HCl + H₂O → H₃O⁺ + Cl⁻, HCl donates H⁺ (acid) and water accepts it (base).\n\n**Conjugate pairs** differ by one H⁺. In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻:\n- NH₃ (base) and NH₄⁺ (its conjugate acid)\n- H₂O (acid) and OH⁻ (its conjugate base)\n\n**Strong and weak:**\n- A **strong acid** is **fully dissociated** in water: HCl → H⁺ + Cl⁻.\n- A **weak acid** is only **partly dissociated**; it sets up an equilibrium: CH₃COOH ⇌ CH₃COO⁻ + H⁺.\n- Strong bases (NaOH) dissociate fully; weak bases (NH₃) react only partly with water.\n\nAt equal concentration, a weak acid has a **higher pH**, **lower electrical conductivity** and reacts **more slowly** with magnesium or carbonates than a strong acid, because [H⁺] is lower. **pH = −log[H⁺]**: 0.100 mol dm⁻³ HCl has [H⁺] = 0.100, so pH = 1.0.\n\nDo not confuse **strong** (degree of dissociation) with **concentrated** (amount of acid per dm³).\n\n**Typical indicators:** methyl orange for strong acid–weak base titrations; phenolphthalein for weak acid–strong base titrations; either for strong acid–strong base."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – Kc from equilibrium moles.** For H₂(g) + I₂(g) ⇌ 2HI(g) in a 1.00 dm³ flask at equilibrium there are 0.110 mol H₂, 0.110 mol I₂ and 0.780 mol HI.\n1. Concentrations equal moles here (V = 1.00 dm³).\n2. Kc = [HI]² ÷ ([H₂][I₂]) = 0.780² ÷ (0.110 × 0.110).\n3. Kc = 0.6084 ÷ 0.0121 = **50.3** (no units).\n\n**Example 2 – from starting amounts (an ICE table).** 1.00 mol of ethanoic acid and 1.00 mol of ethanol are mixed; at equilibrium 0.667 mol of ethyl ethanoate has formed. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.\n\n| | acid | alcohol | ester | water |\n|---|---|---|---|---|\n| Initial | 1.00 | 1.00 | 0 | 0 |\n| Change | −0.667 | −0.667 | +0.667 | +0.667 |\n| Equilibrium | 0.333 | 0.333 | 0.667 | 0.667 |\n\nThe volume cancels (2 moles over 2 moles), so Kc = (0.667 × 0.667) ÷ (0.333 × 0.333) = **4.01**, about 4.\n\n**Example 3 – Kp.** At equilibrium a mixture contains 0.20 mol N₂O₄ and 0.60 mol NO₂ at a total pressure of 200 kPa. N₂O₄ ⇌ 2NO₂.\n1. Total moles = 0.80; mole fractions: N₂O₄ 0.25, NO₂ 0.75.\n2. Partial pressures: p(N₂O₄) = 0.25 × 200 = 50 kPa; p(NO₂) = 0.75 × 200 = 150 kPa.\n3. Kp = 150² ÷ 50 = **450 kPa**.\n\n**Example 4 – predicting.** For N₂O₄ ⇌ 2NO₂ (ΔH = +58 kJ mol⁻¹), what happens to the brown colour (NO₂) when the mixture is heated? The forward reaction is endothermic, so the position shifts **right**: more NO₂, **darker brown**, and Kc **increases**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using moles instead of concentrations in Kc.** Divide by volume unless the volumes cancel.\n2. **Saying a catalyst increases yield.** It speeds up both reactions equally; the position does not change.\n3. **Saying Kc changes with pressure or concentration.** Only temperature changes Kc.\n4. **Putting solids or water as solvent into Kc expressions.** For heterogeneous equilibria, leave out pure solids.\n5. **Confusing strong with concentrated.** A dilute solution of HCl is still a strong acid.\n6. **Forgetting the compromise.** Low temperature gives a high yield in the Haber process but a slow rate; 450 °C balances the two."
      },
      {
        "title": "Exam tips",
        "body": "- For a Le Chatelier question, say **which way** the equilibrium shifts, **why** (to oppose the change, with the specific reason) and the **effect** on yield.\n- When explaining industrial conditions, discuss **yield, rate, cost and safety**.\n- Show units of Kc when asked, working them out from the expression.\n- In an ICE table, use the **equation ratios** for the change row."
      }
    ],
    "facts": [
      {
        "name": "Dynamic equilibrium",
        "note": "Forward and reverse rates equal; concentrations constant; closed system."
      },
      {
        "name": "Le Chatelier's principle",
        "note": "Equilibrium shifts to oppose a change in conditions."
      },
      {
        "name": "Kc",
        "note": "Products over reactants, each raised to its coefficient; depends only on temperature."
      },
      {
        "name": "Brønsted–Lowry acid and base",
        "note": "An acid is a proton donor; a base is a proton acceptor."
      },
      {
        "name": "Strong and weak acids",
        "note": "A strong acid is fully dissociated in water; a weak acid is only partly dissociated."
      },
      {
        "name": "Kp",
        "note": "Kp uses partial pressures: partial pressure = mole fraction × total pressure."
      },
      {
        "name": "Contact process",
        "note": "2SO₂ + O₂ ⇌ 2SO₃; about 450 °C, V₂O₅ catalyst, 1–2 atm."
      }
    ],
    "quiz": [
      {
        "q": "At dynamic equilibrium:",
        "options": [
          "reactions stop",
          "forward rate = reverse rate",
          "all reactants are used",
          "only products remain"
        ],
        "answer": 1,
        "why": "Both continue at equal rates."
      },
      {
        "q": "Effect of a catalyst on equilibrium position:",
        "options": [
          "shifts right",
          "shifts left",
          "no effect",
          "doubles Kc"
        ],
        "answer": 2,
        "why": "It speeds both directions equally."
      },
      {
        "q": "2SO₂ + O₂ ⇌ 2SO₃. Increasing pressure shifts it:",
        "options": [
          "left",
          "right",
          "nowhere",
          "it stops"
        ],
        "answer": 1,
        "why": "3 gas moles → 2: fewer on the right."
      },
      {
        "q": "Kc changes with:",
        "options": [
          "pressure",
          "concentration",
          "temperature",
          "catalyst"
        ],
        "answer": 2,
        "why": "Only temperature changes Kc."
      },
      {
        "q": "For H₂ + I₂ ⇌ 2HI, increasing the pressure:",
        "options": [
          "has no effect on the position of equilibrium",
          "shifts it to the right",
          "shifts it to the left",
          "increases Kc"
        ],
        "answer": 0,
        "why": "There are two gas moles on each side."
      },
      {
        "q": "In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, the conjugate acid of NH₃ is:",
        "options": [
          "H₂O",
          "NH₄⁺",
          "OH⁻",
          "H₃O⁺"
        ],
        "answer": 1,
        "why": "NH₃ gains a proton to become NH₄⁺."
      },
      {
        "q": "At equilibrium [H₂] = [I₂] = 0.110 mol dm⁻³ and [HI] = 0.780 mol dm⁻³. Kc is about:",
        "options": [
          "7.1",
          "0.020",
          "50",
          "64"
        ],
        "answer": 2,
        "why": "0.780² ÷ 0.110² = 0.6084 ÷ 0.0121 ≈ 50.3."
      },
      {
        "q": "The units of Kc for N₂ + 3H₂ ⇌ 2NH₃ are:",
        "options": [
          "mol² dm⁻⁶",
          "mol dm⁻³",
          "no units",
          "mol⁻² dm⁶"
        ],
        "answer": 3,
        "why": "(mol dm⁻³)² ÷ (mol dm⁻³)⁴ = (mol dm⁻³)⁻²."
      },
      {
        "q": "A weak acid is one that:",
        "options": [
          "is only partly dissociated in water",
          "has a low concentration",
          "has a pH above 7",
          "does not react with metals"
        ],
        "answer": 0,
        "why": "Weak refers to the degree of dissociation, not concentration."
      },
      {
        "q": "The pH of 0.100 mol dm⁻³ hydrochloric acid is:",
        "options": [
          "0.1",
          "1.0",
          "13.0",
          "10.0"
        ],
        "answer": 1,
        "why": "[H⁺] = 0.100, so pH = −log 0.100 = 1.0."
      }
    ],
    "written": {
      "prompt": "Explain the conditions chosen for the Haber process (N₂ + 3H₂ ⇌ 2NH₃, ΔH negative) in terms of yield, rate and cost, using Le Chatelier's principle.",
      "outline": "High pressure: fewer gas moles on right → higher yield, faster rate; limited by cost/safety (≈200 atm). Low temperature favours exothermic forward reaction (yield) but slow; compromise ≈450 °C. Iron catalyst increases rate, no effect on yield. Unreacted gases recycled."
    },
    "cards": [
      [
        "Le Chatelier: raise temperature",
        "Shifts in the endothermic direction."
      ],
      [
        "Kc expression for A + 2B ⇌ C",
        "[C]/([A][B]²)"
      ],
      [
        "Haber process catalyst",
        "Iron."
      ],
      [
        "Brønsted–Lowry acid",
        "A proton donor."
      ],
      [
        "Partial pressure",
        "Mole fraction × total pressure."
      ],
      [
        "Contact process catalyst",
        "Vanadium(V) oxide, V₂O₅."
      ],
      [
        "Does a catalyst change Kc?",
        "No; only temperature changes Kc."
      ]
    ],
    "practice": [
      {
        "prompt": "For the equilibrium 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −197 kJ mol⁻¹: (a) Write the expression for Kc. (b) State and explain the effect on the yield of SO₃ of (i) raising the temperature, (ii) raising the pressure.",
        "outline": "(a) Kc = [SO₃]² ÷ ([SO₂]²[O₂]) [1]. (b)(i) Yield decreases [1]: forward reaction is exothermic, so equilibrium shifts in the endothermic (backward) direction to absorb heat [1]. (ii) Yield increases [1]: shifts to the side with fewer gas moles (2 vs 3) [1]. Total 5."
      },
      {
        "prompt": "0.500 mol of PCl₅ is heated in a sealed 2.00 dm³ container: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g). At equilibrium 0.200 mol of Cl₂ is present. (a) Calculate the equilibrium amounts of all three gases. (b) Calculate Kc, with units. (c) The total pressure at equilibrium is 150 kPa. Calculate Kp. (d) State the effect on Kc of adding more Cl₂ at constant temperature.",
        "outline": "(a) PCl₅ 0.300 mol, PCl₃ 0.200 mol, Cl₂ 0.200 mol [2]. (b) Concentrations: 0.150, 0.100, 0.100 mol dm⁻³ [1]; Kc = (0.100 × 0.100) ÷ 0.150 = 0.0667 [1] mol dm⁻³ [1]. (c) Total moles 0.700; mole fractions 0.429, 0.286, 0.286 [1]; partial pressures 64.3, 42.9, 42.9 kPa [1]; Kp = 42.9² ÷ 64.3 = 28.6 kPa [1]. (d) No change; only temperature changes Kc [1]. Total 9."
      }
    ]
  },
  {
    "id": "kinetics",
    "grade": 12,
    "title": "Reaction kinetics",
    "summary": "Collision theory, factors affecting rate, the Boltzmann distribution and catalysts.",
    "sections": [
      {
        "title": "Collision theory",
        "body": "Particles react only when they **collide** with energy at least equal to the **activation energy (Ea)** and in the right orientation.\n\nRate increases with:\n- **Concentration / pressure**: more frequent collisions.\n- **Surface area**: more particles exposed.\n- **Temperature**: faster particles, more frequent collisions, and a **much larger fraction** with energy ≥ Ea.\n- **Catalyst**: an alternative pathway with **lower Ea**.\n\n**Rate of reaction** is the change in concentration of a reactant or product per unit time, in **mol dm⁻³ s⁻¹**. On a graph of concentration against time, the rate at any moment is the **gradient of the tangent**; the initial rate is the gradient at t = 0. The curve gets less steep as reactants are used up.\n\n**Measuring rates in the lab:**\n- volume of gas given off (gas syringe), e.g. marble chips + acid\n- loss in mass as CO₂ escapes\n- colour change (colorimeter), e.g. bromine reacting\n- time for a precipitate to hide a cross, e.g. sodium thiosulfate + HCl\n\n**Why concentration matters:** doubling the concentration puts twice as many particles in the same volume, so collisions happen more often. It does **not** change the energy of each collision."
      },
      {
        "title": "The Boltzmann distribution",
        "body": "The **Boltzmann distribution** shows how many molecules have each energy. The area under the curve to the right of Ea is the fraction that can react.\n\nAt a **higher temperature** the curve flattens and shifts right; the peak is lower; the area beyond Ea is larger. The total area (number of molecules) is the same.\n\nA **catalyst** moves Ea to the **left**, so more molecules have enough energy, at the same temperature.\n\n**Rate equation** (A Level): rate = k[A]ᵐ[B]ⁿ, where m and n are the **orders**, found by experiment.\n\n**Features to draw correctly:**\n- starts at the **origin** (no molecules have zero energy)\n- **never touches** the energy axis at high energy (it approaches it)\n- Ea marked well to the right of the peak\n- at higher T: peak **lower and to the right**, same area under the curve"
      },
      {
        "title": "Catalysts: homogeneous, heterogeneous and enzymes",
        "body": "A **catalyst** increases the rate of a reaction without being used up overall. It provides an **alternative reaction pathway with a lower activation energy**. It does not change ΔH or the position of equilibrium.\n\n| Type | Meaning | Example |\n|---|---|---|\n| **heterogeneous** | different phase from reactants | iron in the Haber process; V₂O₅ in the Contact process; Pt/Rh/Pd in catalytic converters |\n| **homogeneous** | same phase as reactants | H⁺ catalysing esterification; Fe²⁺/Fe³⁺ in the reaction of S₂O₈²⁻ with I⁻ |\n\n**How a heterogeneous catalyst works:**\n1. Reactant molecules are **adsorbed** onto active sites on the surface.\n2. Bonds in the reactants are weakened, and molecules are held close and in a good orientation.\n3. Products form and are **desorbed**, freeing the site.\n\nA catalyst can be **poisoned** when impurities bind strongly to its surface; for example, lead once poisoned catalytic converters. Catalysts are often used as fine powders or meshes to give a large surface area.\n\n**Enzymes** are biological catalysts (proteins). They are very specific and work best at body temperature, so they save energy in industry, for example in making ethanol from sugar-cane molasses by fermentation with yeast.\n\n**Why catalysts matter:** lower temperatures can be used, saving fuel and cutting CO₂ emissions, and fewer unwanted side products form."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – rate from a graph.** In a reaction, 48.0 cm³ of CO₂ is collected in the first 60 s. Average rate = 48.0 ÷ 60 = **0.80 cm³ s⁻¹**. For the rate at 30 s, draw a tangent to the curve at t = 30 s and find its gradient (rise ÷ run).\n\n**Example 2 – rate in concentration units.** The concentration of a reactant falls from 0.500 to 0.350 mol dm⁻³ in 50 s.\n1. Change = 0.150 mol dm⁻³.\n2. Average rate = 0.150 ÷ 50 = **3.0 × 10⁻³ mol dm⁻³ s⁻¹**.\n\n**Example 3 – explaining the effect of temperature (model answer).**\n\"At a higher temperature the molecules have more kinetic energy on average. They collide more often, but more importantly, a much **greater proportion** of collisions have energy **equal to or greater than the activation energy**. On the Boltzmann distribution, the area under the curve beyond Ea increases. So the frequency of **successful** collisions increases and the rate increases.\"\n\n**Example 4 – predicting a curve.** Marble chips react with 50 cm³ of 1.0 mol dm⁻³ HCl (acid limiting). How do the curves change if (a) 50 cm³ of 2.0 mol dm⁻³ acid is used; (b) the chips are powdered?\n- (a) Steeper start **and** twice the final volume of CO₂ (twice the moles of acid).\n- (b) Steeper start, **same** final volume (same amount of limiting acid).\n\n**Example 5 – orders (a look ahead).** If rate = k[A][B] and both concentrations are doubled, the rate is multiplied by 2 × 2 = **4**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"Particles move faster so they collide more\" as the whole answer** for temperature. The main reason is that **more collisions exceed Ea**.\n2. **Saying a catalyst lowers the activation energy of the same pathway.** It provides a **different pathway** with lower Ea.\n3. **Drawing Boltzmann curves that touch the x-axis** at high energy, or that do not start at zero.\n4. **Changing the area under the curve** at a higher temperature. The number of molecules is the same.\n5. **Saying \"more collisions\" for concentration and surface area without \"per unit time\"**: it is collision **frequency** that rises.\n6. **Mixing rate and yield.** A catalyst speeds up the reaction but does not give more product."
      },
      {
        "title": "Exam tips",
        "body": "- Label Boltzmann axes: **number of molecules** (y) and **energy** (x). Mark Ea and shade the area beyond it.\n- When comparing two curves, describe both **shape** (peak height and position) and **area**.\n- For \"suggest how the rate could be measured\", name the **measurement**, the **apparatus** and **how often** readings are taken.\n- Always link a catalyst to a **lower Ea** and **more molecules with E ≥ Ea**."
      }
    ],
    "facts": [
      {
        "name": "Activation energy",
        "note": "The minimum energy colliding particles need to react."
      },
      {
        "name": "Effect of temperature",
        "note": "More frequent collisions and a larger fraction of molecules with energy ≥ Ea."
      },
      {
        "name": "Catalyst",
        "note": "Provides a pathway with lower activation energy; not used up."
      },
      {
        "name": "Rate of reaction",
        "note": "Change in concentration per unit time, mol dm⁻³ s⁻¹; the gradient of a concentration–time graph."
      },
      {
        "name": "Heterogeneous catalyst",
        "note": "In a different phase from the reactants; works by adsorption, weakening bonds and desorption."
      },
      {
        "name": "Homogeneous catalyst",
        "note": "In the same phase as the reactants, e.g. H⁺(aq) in esterification."
      }
    ],
    "quiz": [
      {
        "q": "A catalyst works by:",
        "options": [
          "raising temperature",
          "lowering activation energy",
          "adding reactant",
          "raising Ea"
        ],
        "answer": 1,
        "why": "Alternative route with lower Ea."
      },
      {
        "q": "Powdered marble reacts faster than lumps because of:",
        "options": [
          "higher temperature",
          "larger surface area",
          "catalyst",
          "lower pressure"
        ],
        "answer": 1,
        "why": "More surface exposed."
      },
      {
        "q": "On a Boltzmann curve at higher T, the peak:",
        "options": [
          "is higher and further left",
          "is lower and further right",
          "does not change",
          "disappears"
        ],
        "answer": 1,
        "why": "Energies spread to higher values."
      },
      {
        "q": "If rate = k[A]², doubling [A] multiplies the rate by:",
        "options": [
          "2",
          "4",
          "8",
          "1"
        ],
        "answer": 1,
        "why": "2² = 4."
      },
      {
        "q": "Concentration falls from 0.500 to 0.350 mol dm⁻³ in 50 s. The average rate is:",
        "options": [
          "7.0 × 10⁻³ mol dm⁻³ s⁻¹",
          "0.15 mol dm⁻³ s⁻¹",
          "3.0 × 10⁻³ mol dm⁻³ s⁻¹",
          "3.0 × 10⁻² mol dm⁻³ s⁻¹"
        ],
        "answer": 2,
        "why": "0.150 ÷ 50 = 3.0 × 10⁻³ mol dm⁻³ s⁻¹."
      },
      {
        "q": "Iron in the Haber process is an example of:",
        "options": [
          "a homogeneous catalyst",
          "an enzyme",
          "an inhibitor",
          "a heterogeneous catalyst"
        ],
        "answer": 3,
        "why": "Solid iron catalyses a reaction between gases: different phases."
      },
      {
        "q": "Raising temperature increases rate mainly because:",
        "options": [
          "a greater proportion of collisions have energy ≥ Ea",
          "the activation energy falls",
          "the particles become larger",
          "ΔH becomes more negative"
        ],
        "answer": 0,
        "why": "The area beyond Ea on the Boltzmann curve grows a lot."
      },
      {
        "q": "Powdering marble chips (acid limiting) changes the final volume of CO₂ by:",
        "options": [
          "doubling it",
          "no change",
          "halving it",
          "making it zero"
        ],
        "answer": 1,
        "why": "The amount of limiting acid is the same, so the same total CO₂ forms, only faster."
      },
      {
        "q": "On a Boltzmann distribution, the total area under the curve represents:",
        "options": [
          "the activation energy",
          "the rate of reaction",
          "the total number of molecules",
          "the enthalpy change"
        ],
        "answer": 2,
        "why": "Every molecule is counted once, so the area stays constant at any temperature."
      },
      {
        "q": "The first step in heterogeneous catalysis is:",
        "options": [
          "desorption of products",
          "dissolving the catalyst",
          "raising ΔH",
          "adsorption of reactants onto the surface"
        ],
        "answer": 3,
        "why": "Reactants bond to active sites, which weakens their bonds."
      }
    ],
    "written": {
      "prompt": "Using a sketch of the Boltzmann distribution, explain why a 10 °C rise in temperature can roughly double the rate of a reaction, while a catalyst increases the rate without heating.",
      "outline": "Sketch axes (number of molecules vs energy), Ea marked. Higher T: curve flatter, shifted right, same area; area beyond Ea much larger → many more successful collisions. Catalyst: Ea moves left on the same curve → larger fraction ≥ Ea."
    },
    "cards": [
      [
        "Two conditions for a successful collision",
        "Energy ≥ Ea and correct orientation."
      ],
      [
        "Does a catalyst change the Boltzmann curve?",
        "No, it moves Ea to the left."
      ],
      [
        "Rate equation form",
        "rate = k[A]ᵐ[B]ⁿ"
      ],
      [
        "Rate from a concentration–time graph",
        "Gradient of the tangent at that time."
      ],
      [
        "Heterogeneous catalyst",
        "Different phase from reactants, e.g. Fe in the Haber process."
      ],
      [
        "Catalyst poisoning",
        "Impurities bind to active sites and block them."
      ],
      [
        "Boltzmann curve at higher T",
        "Peak lower and to the right; same area; more molecules beyond Ea."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Define activation energy. (b) Explain, using collision theory, why increasing the concentration of an acid increases the rate of its reaction with magnesium ribbon.",
        "outline": "(a) The minimum energy needed by colliding particles for a reaction to occur [1]. (b) More particles per unit volume [1], so more frequent collisions [1], so more frequent successful collisions with E ≥ Ea [1]. Total 4."
      },
      {
        "prompt": "In catalytic converters, platinum and rhodium catalyse 2CO + 2NO → 2CO₂ + N₂. (a) Classify this catalyst as homogeneous or heterogeneous, with a reason. (b) Describe the three stages by which it works. (c) Draw labelled Boltzmann distributions to show why the catalyst increases the rate. (d) Explain why the catalyst is coated as a thin layer on a honeycomb support. (e) Suggest why leaded petrol cannot be used with a catalytic converter.",
        "outline": "(a) Heterogeneous: solid catalyst, gaseous reactants [1]. (b) Adsorption of CO and NO onto active sites [1]; bonds weakened / molecules held close in correct orientation, reaction occurs [1]; desorption of CO₂ and N₂ [1]. (c) Axes labelled [1]; one curve with Ea and Ea(cat) marked, Ea(cat) to the left [1]; more molecules beyond Ea(cat) shaded [1]. (d) Large surface area, less expensive metal needed [1]. (e) Lead poisons the catalyst by binding to active sites [1]. Total 9."
      }
    ]
  },
  {
    "id": "periodicity",
    "grade": 12,
    "title": "Periodicity, Group 2 and Group 17",
    "summary": "Trends across Period 3 and the behaviour of its oxides, the reactions and trends of the Group 2 metals, and the halogens and halides.",
    "sections": [
      {
        "title": "Period 3 trends",
        "body": "Across Period 3 (Na to Ar):\n- **Atomic radius decreases:** more protons pull the same shells closer.\n- **First ionisation energy** generally **increases**.\n- **Electronegativity increases** (Na to Cl).\n- **Melting point** rises from Na to Si, then falls sharply:\n\n| Na, Mg, Al | Si | P₄, S₈, Cl₂, Ar |\n|---|---|---|\n| giant metallic: stronger metallic bonding as more delocalised electrons | giant covalent: highest m.p. | simple molecular: weak London forces |\n\n**Oxides** move from basic to acidic:\n\n| Oxide | Nature | With water |\n|---|---|---|\n| Na₂O | basic, ionic | NaOH, pH about 13–14 |\n| MgO | basic, ionic | slightly alkaline, pH about 9 |\n| Al₂O₃ | **amphoteric** | insoluble |\n| SiO₂ | acidic, giant covalent | insoluble; reacts with hot conc. NaOH |\n| P₄O₁₀, SO₂, SO₃ | acidic, simple molecular | acid solutions, pH about 1–2 |\n\nAl₂O₃ reacts with both acids and alkalis: that is what **amphoteric** means."
      },
      {
        "title": "Group 2",
        "body": "The Group 2 metals (Be to Ba) each lose **two electrons** to form M²⁺ ions. Going down the group, atoms get larger and ionisation energies fall, so **reactivity increases**.\n\n**With water:**\n- Mg reacts very slowly with cold water but burns in **steam**: Mg + H₂O → MgO + H₂\n- Ca reacts steadily with cold water: Ca + 2H₂O → Ca(OH)₂ + H₂\n- Sr and Ba react faster still.\n\n**Trends in compounds:**\n\n| Property | Down the group |\n|---|---|\n| solubility of hydroxides | **increases** (Mg(OH)₂ sparingly soluble, Ba(OH)₂ quite soluble) |\n| solubility of sulfates | **decreases** (BaSO₄ insoluble) |\n| thermal stability of carbonates and nitrates | **increases** |\n\nThermal stability rises because larger cations **polarise** the carbonate ion less. CaCO₃ → CaO + CO₂ on strong heating.\n\n**Uses:** Ca(OH)₂ (slaked lime) neutralises acidic soil; CaCO₃ in limestone is used for building and to make cement. Barium sulfate is the basis of the test for sulfate ions: a **white precipitate** with Ba²⁺(aq)."
      },
      {
        "title": "Group 17: the halogens",
        "body": "| Halogen | State at room temperature | Colour |\n|---|---|---|\n| Cl₂ | gas | pale green |\n| Br₂ | liquid | red-brown |\n| I₂ | solid | grey-black (purple vapour) |\n\n**Volatility decreases** down the group: more electrons, stronger London forces.\n\n**Oxidising power decreases** down the group: atoms are larger and more shielded, so they attract an extra electron less strongly. A halogen **displaces** a halide below it:\nCl₂ + 2Br⁻ → 2Cl⁻ + Br₂ (solution turns orange)\nCl₂ + 2I⁻ → 2Cl⁻ + I₂ (solution turns brown)\n\n**H–X bond strength** decreases down the group, so the hydrogen halides become **less thermally stable**: HI decomposes on a hot wire, HCl does not.\n\n**Testing halides** with acidified AgNO₃(aq), then NH₃(aq):\n\n| Halide | Precipitate | Dilute NH₃ | Conc. NH₃ |\n|---|---|---|---|\n| Cl⁻ | white AgCl | dissolves | dissolves |\n| Br⁻ | cream AgBr | no | dissolves |\n| I⁻ | yellow AgI | no | no |\n\n**Chlorine** is used to kill bacteria in drinking water: Cl₂ + H₂O ⇌ HCl + HClO, a disproportionation."
      },
      {
        "title": "Reactions of Period 3 elements and chlorides",
        "body": "**Elements with oxygen** (on heating):\n- 4Na + O₂ → 2Na₂O (yellow flame)\n- 2Mg + O₂ → 2MgO (bright white flame)\n- 4Al + 3O₂ → 2Al₂O₃\n- Si + O₂ → SiO₂\n- P₄ + 5O₂ → P₄O₁₀ (white smoke)\n- S + O₂ → SO₂ (blue flame); SO₂ is oxidised further to SO₃ with a catalyst\n\n**Elements with chlorine:** NaCl, MgCl₂, AlCl₃ (forms Al₂Cl₆ dimer), SiCl₄, PCl₅ (and PCl₃).\n\n**Chlorides with water:**\n\n| Chloride | Bonding | With water | pH |\n|---|---|---|---|\n| NaCl | ionic | dissolves | 7 |\n| MgCl₂ | ionic | dissolves, slight hydrolysis | about 6.5 |\n| AlCl₃ | covalent character | hydrolyses, HCl fumes | about 3 |\n| SiCl₄ | covalent | hydrolyses violently: SiCl₄ + 2H₂O → SiO₂ + 4HCl | about 2 |\n| PCl₅ | covalent | hydrolyses: PCl₅ + 4H₂O → H₃PO₄ + 5HCl | about 2 |\n\n**Oxides with acids and bases:**\n- MgO + 2HCl → MgCl₂ + H₂O (basic)\n- Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄ (amphoteric)\n- SiO₂ + 2NaOH → Na₂SiO₃ + H₂O (acidic, hot concentrated alkali)\n- SO₃ + H₂O → H₂SO₄\n\n**Oxidation numbers** of Period 3 elements in their oxides and chlorides rise to match the number of **outer electrons**: Na +1, Mg +2, Al +3, Si +4, P +5, S +6 (in SO₃).\n\n**Nitrogen and sulfur (environment):** NO and NO₂ form in hot car engines and contribute to acid rain; SO₂ from burning fuels dissolves in rain. Fertiliser runoff (nitrates) into lagoons can cause **eutrophication**: algal blooms, lower oxygen and loss of marine life."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – predicting pH.** What is the pH when SO₂ dissolves in water? SO₂ + H₂O → H₂SO₃, an acid: pH about **2–3**.\n\n**Example 2 – Group 2 calculation.** What mass of CaO forms when 25.0 g of CaCO₃ (M = 100) is heated strongly?\n1. n(CaCO₃) = 25.0 ÷ 100 = 0.250 mol.\n2. CaCO₃ → CaO + CO₂, so n(CaO) = 0.250 mol.\n3. Mass = 0.250 × 56.0 = **14.0 g**.\n\n**Example 3 – explaining a Group 2 trend (model answer).** \"Why does reactivity with water increase down Group 2?\" Down the group the atoms have more shells and more shielding, so the two outer electrons are further from the nucleus and held less strongly. The **first and second ionisation energies decrease**, so the atoms form M²⁺ ions more easily.\n\n**Example 4 – a halide puzzle.** A white solid gives a lilac flame (K⁺). Its solution with acidified AgNO₃ gives a yellow precipitate that does not dissolve in concentrated ammonia. The solid is **potassium iodide**.\n\n**Example 5 – concentrated sulfuric acid with halides.**\n- NaCl + H₂SO₄ → NaHSO₄ + HCl (steamy fumes; no redox)\n- With NaBr, HBr forms and then reduces some H₂SO₄ to **SO₂**, giving orange **bromine** fumes.\n- With NaI, HI is a stronger reducing agent: products include SO₂, S (yellow) and **H₂S** (bad-egg smell), and purple/black **iodine**.\nThis shows that **reducing power of the halide ions increases down the group**: I⁻ > Br⁻ > Cl⁻."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Calling Al₂O₃ acidic or basic only.** It is **amphoteric**: give equations with both an acid and an alkali.\n2. **Saying SiO₂ dissolves in water.** It is insoluble; it reacts only with hot concentrated alkali.\n3. **Mixing up Group 2 solubility trends.** Hydroxides become **more** soluble down the group; sulfates **less** soluble.\n4. **Saying halogens become more reactive down the group** (they become less reactive, the opposite of Group 1 and 2 metals).\n5. **Confusing halogens and halides.** Chlorine (Cl₂) is the oxidising agent; chloride (Cl⁻) is the ion being tested.\n6. **Explaining melting points across Period 3 without naming structures.** Always say giant metallic, giant covalent or simple molecular, and what force is overcome.\n\n**Exam tips**\n\n- For every trend, give the **observation** and **explanation** in terms of structure, ionisation energy or ion size.\n- Learn the colours: AgCl white, AgBr cream, AgI yellow; Br₂ orange in water, I₂ brown in water and purple in hexane.\n- Write equations with **state symbols** for reactions of oxides and chlorides with water.\n- Learn one use for each Group 2 compound and say **why** it works (e.g. Ca(OH)₂ is a base, so it neutralises acidic soil)."
      }
    ],
    "facts": [
      {
        "name": "Period 3 oxides",
        "note": "Na₂O and MgO basic; Al₂O₃ amphoteric; SiO₂, P₄O₁₀, SO₂, SO₃ acidic."
      },
      {
        "name": "Group 2 trends",
        "note": "Reactivity and hydroxide solubility increase down the group; sulfate solubility decreases; carbonate thermal stability increases."
      },
      {
        "name": "Halogen oxidising power",
        "note": "Decreases down Group 17; a halogen displaces halide ions below it."
      },
      {
        "name": "Silver halides",
        "note": "AgCl white (dissolves in dilute NH₃); AgBr cream (dissolves in conc. NH₃); AgI yellow (insoluble in NH₃)."
      },
      {
        "name": "Period 3 chlorides with water",
        "note": "NaCl and MgCl₂ dissolve (pH about 7 and 6.5); AlCl₃, SiCl₄ and PCl₅ hydrolyse giving HCl (pH about 2–3)."
      },
      {
        "name": "Reducing power of halide ions",
        "note": "Increases down the group: I⁻ > Br⁻ > Cl⁻, shown by reactions with concentrated H₂SO₄."
      },
      {
        "name": "Maximum oxidation number in Period 3",
        "note": "Equals the number of outer electrons: Na +1 up to S +6."
      }
    ],
    "quiz": [
      {
        "q": "Which Period 3 oxide is amphoteric?",
        "options": [
          "MgO",
          "SO₃",
          "Al₂O₃",
          "Na₂O"
        ],
        "answer": 2,
        "why": "Al₂O₃ reacts with both acids and alkalis."
      },
      {
        "q": "Down Group 2, the thermal stability of the carbonates:",
        "options": [
          "increases",
          "decreases",
          "stays the same",
          "first increases then decreases"
        ],
        "answer": 0,
        "why": "Larger cations polarise the carbonate ion less, so it is harder to decompose."
      },
      {
        "q": "A halide gives a cream precipitate with acidified AgNO₃ that dissolves only in concentrated ammonia. It is:",
        "options": [
          "chloride",
          "iodide",
          "fluoride",
          "bromide"
        ],
        "answer": 3,
        "why": "AgBr is cream and dissolves in concentrated, not dilute, NH₃."
      },
      {
        "q": "Which is the strongest oxidising agent?",
        "options": [
          "I₂",
          "Cl₂",
          "Br₂",
          "They are all equal"
        ],
        "answer": 1,
        "why": "Oxidising power decreases down Group 17, so chlorine is strongest of these."
      },
      {
        "q": "SiCl₄ added to water gives a solution with pH about:",
        "options": [
          "2",
          "7",
          "10",
          "13"
        ],
        "answer": 0,
        "why": "SiCl₄ hydrolyses to form HCl."
      },
      {
        "q": "Down Group 2, the solubility of the hydroxides:",
        "options": [
          "decreases",
          "increases",
          "stays the same",
          "first increases then decreases"
        ],
        "answer": 1,
        "why": "Mg(OH)₂ is sparingly soluble; Ba(OH)₂ is quite soluble."
      },
      {
        "q": "When concentrated H₂SO₄ is added to solid NaI, which smell shows H₂S has formed?",
        "options": [
          "Bleach",
          "Vinegar",
          "Bad eggs",
          "No smell"
        ],
        "answer": 2,
        "why": "I⁻ is a strong enough reducing agent to reduce sulfur to −2 in H₂S."
      },
      {
        "q": "Mass of CaO from heating 25.0 g of CaCO₃ (M = 100; CaO M = 56.0):",
        "options": [
          "25.0 g",
          "11.0 g",
          "56.0 g",
          "14.0 g"
        ],
        "answer": 3,
        "why": "0.250 mol CaCO₃ gives 0.250 mol CaO = 14.0 g."
      },
      {
        "q": "The oxidation number of phosphorus in P₄O₁₀ is:",
        "options": [
          "+5",
          "+4",
          "+10",
          "+3"
        ],
        "answer": 0,
        "why": "4P + 10(−2) = 0, so P = +5."
      },
      {
        "q": "Which Period 3 element has the highest melting point?",
        "options": [
          "Aluminium",
          "Silicon",
          "Sulfur",
          "Magnesium"
        ],
        "answer": 1,
        "why": "Silicon is giant covalent: many strong covalent bonds must break."
      }
    ],
    "written": {
      "prompt": "Leena adds chlorine water to separate solutions of potassium bromide and potassium iodide. (a) Describe what she sees in each tube. (b) Write ionic equations for both reactions. (c) Explain, in terms of atomic structure, why the oxidising power of the halogens decreases down the group. (d) Predict whether bromine water reacts with potassium chloride, with a reason.",
      "outline": "(a) KBr: colourless to orange/yellow; KI: colourless to brown. (b) Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂; Cl₂ + 2I⁻ → 2Cl⁻ + I₂. (c) Down the group atoms are larger with more shielding, so the nucleus attracts an incoming electron less strongly; less able to gain electrons. (d) No reaction: bromine is a weaker oxidising agent than chlorine, so it cannot oxidise Cl⁻."
    },
    "cards": [
      [
        "Amphoteric",
        "Reacts with both acids and bases (e.g. Al₂O₃)."
      ],
      [
        "Group 2 sulfate solubility down the group",
        "Decreases (BaSO₄ insoluble)."
      ],
      [
        "Colour of bromine",
        "Red-brown liquid (orange in solution)."
      ],
      [
        "AgI colour and behaviour in NH₃",
        "Yellow; insoluble even in concentrated NH₃."
      ],
      [
        "Order of reducing power of halide ions",
        "I⁻ > Br⁻ > Cl⁻"
      ],
      [
        "SiCl₄ + water",
        "SiCl₄ + 2H₂O → SiO₂ + 4HCl, pH about 2"
      ],
      [
        "Use of Ca(OH)₂ in farming",
        "Neutralises acidic soil."
      ],
      [
        "Equation showing Al₂O₃ is amphoteric (alkali)",
        "Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write equations for the reactions of sodium oxide and of sulfur trioxide with water, and give the approximate pH of each solution. (b) Explain the difference in terms of bonding.",
        "outline": "(a) Na₂O + H₂O → 2NaOH, pH 13–14 [2]; SO₃ + H₂O → H₂SO₄, pH 1–2 [2]. (b) Na₂O is ionic: O²⁻ ions react with water to give OH⁻ (basic) [1]; SO₃ is covalent, simple molecular; reacts to release H⁺ (acidic) [1]. Total 6."
      },
      {
        "prompt": "A student adds concentrated sulfuric acid separately to solid sodium chloride and solid sodium bromide. (a) Describe what is seen in each case. (b) Write an equation for the reaction with NaCl. (c) Write an equation for the reaction of HBr with H₂SO₄, and state the change in oxidation number of sulfur. (d) Explain why chloride ions do not reduce sulfuric acid but bromide ions do. (e) Suggest how the student could confirm the identity of the gas from NaCl using ammonia.",
        "outline": "(a) NaCl: steamy white fumes [1]; NaBr: steamy fumes plus orange/brown fumes [1]. (b) NaCl + H₂SO₄ → NaHSO₄ + HCl [1]. (c) 2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O [1]; S: +6 → +4 [1]. (d) Br⁻ is larger, outer electron further from nucleus and more shielded [1], so it loses electrons more easily: stronger reducing agent [1]; Cl⁻ is not strong enough [1]. (e) HCl forms white smoke (NH₄Cl) with ammonia [1]. Total 9."
      }
    ]
  },
  {
    "id": "organic-as",
    "grade": 12,
    "title": "Organic chemistry: hydrocarbons and halogenoalkanes",
    "summary": "Naming and isomerism, free-radical substitution of alkanes, electrophilic addition to alkenes, and the substitution and elimination reactions of halogenoalkanes.",
    "sections": [
      {
        "title": "Basics, isomerism and alkanes",
        "body": "A **homologous series** has the same functional group and general formula, with each member differing by CH₂. Alkanes are CₙH₂ₙ₊₂, alkenes CₙH₂ₙ.\n\n**Structural isomers** have the same molecular formula but different structures (chain, position or functional group). **Stereoisomers** have the same structure but a different arrangement in space:\n- **cis–trans (geometrical)** isomerism in alkenes, because there is **no rotation** about C=C\n- **optical** isomerism when a carbon has **four different groups** (a chiral centre)\n\n**Alkanes** are unreactive (strong, non-polar C–C and C–H bonds) but burn and react with halogens in **UV light** by **free-radical substitution**:\n- **Initiation:** Cl₂ → 2Cl• (UV breaks the bond homolytically)\n- **Propagation:** Cl• + CH₄ → HCl + •CH₃; •CH₃ + Cl₂ → CH₃Cl + Cl•\n- **Termination:** two radicals join, e.g. •CH₃ + •CH₃ → C₂H₆\n\nFurther substitution gives a mixture (CH₂Cl₂, CHCl₃, CCl₄), which is a drawback of the method. **Cracking** breaks long alkanes into shorter alkanes and alkenes."
      },
      {
        "title": "Alkenes",
        "body": "The C=C has a **π bond**: an area of high electron density that attracts **electrophiles** (electron-pair acceptors). Alkenes undergo **electrophilic addition**.\n\n| Reagent | Product from ethene |\n|---|---|\n| Br₂ | 1,2-dibromoethane (**test: orange bromine water decolourised**) |\n| HBr | bromoethane |\n| H₂O (steam, H₃PO₄ catalyst) | ethanol |\n| H₂ (Ni catalyst, heat) | ethane |\n\n**Mechanism with HBr:** the π electrons attack H of the polar H–Br; Br⁻ leaves; a **carbocation** forms; Br⁻ then bonds to it.\n\n**Unsymmetrical alkenes:** propene + HBr gives mostly **2-bromopropane**, because the **secondary carbocation** is more stable than the primary one. Alkyl groups push electron density towards the positive carbon.\n\n**Oxidation with KMnO₄:** cold, dilute acidified KMnO₄ turns alkenes into **diols** (purple → colourless); hot, concentrated KMnO₄ splits the C=C.\n\n**Addition polymerisation:** many ethene molecules → poly(ethene). Polyalkenes are unreactive and **non-biodegradable**, which causes litter problems on beaches; burning them can release toxic gases."
      },
      {
        "title": "Halogenoalkanes",
        "body": "The C–X bond is polar (Cδ+), so **nucleophiles** (electron-pair donors) attack the carbon: **nucleophilic substitution**.\n\n| Reagent and conditions | Product from bromoethane |\n|---|---|\n| NaOH(aq), heat under reflux | ethanol |\n| KCN in ethanol, heat | propanenitrile (adds a carbon) |\n| excess NH₃ in ethanol, heat in a sealed tube | ethylamine |\n\n**Mechanisms:**\n- **S_N2** (mainly primary): one step; OH⁻ attacks as Br⁻ leaves.\n- **S_N1** (mainly tertiary): C–Br breaks first to form a stable tertiary carbocation, then OH⁻ attacks.\n\n**Rate depends on bond strength:** C–I < C–Br < C–Cl in strength, so **iodoalkanes react fastest**. Bond strength matters more than polarity here.\n\n**Elimination:** with **NaOH in ethanol**, heated, an alkene forms instead: CH₃CHBrCH₃ + OH⁻ → CH₂=CHCH₃ + H₂O + Br⁻.\n\nSame reagent, different solvent: **aqueous → substitution; ethanolic → elimination**.\n\nCFCs are very unreactive, which made them useful as refrigerants, but in the upper atmosphere UV light breaks C–Cl bonds and the chlorine radicals destroy ozone."
      },
      {
        "title": "Naming, formulae and types of reaction",
        "body": "**Kinds of formula** for butane:\n- molecular: C₄H₁₀\n- structural: CH₃CH₂CH₂CH₃\n- displayed: every atom and bond drawn\n- skeletal: a zigzag line, each corner and end a carbon, H atoms on carbon not shown\n\n**Naming (IUPAC):**\n1. Find the **longest carbon chain**: meth (1), eth (2), prop (3), but (4), pent (5), hex (6).\n2. Add the ending for the functional group: -ane, -ene, -ol (alcohol), -al (aldehyde), -one (ketone), -oic acid.\n3. Number the chain so the functional group or branches get the **lowest numbers**.\n4. Add prefixes in **alphabetical order**: bromo, chloro, methyl, ethyl.\n\nExample: CH₃CHBrCH₃ is **2-bromopropane**; (CH₃)₃CBr is **2-bromo-2-methylpropane**.\n\n**Classifying halogenoalkanes (and alcohols):** count the carbon atoms attached to the carbon bearing the halogen.\n- **primary** (1°): one, e.g. 1-bromobutane\n- **secondary** (2°): two, e.g. 2-bromobutane\n- **tertiary** (3°): three, e.g. 2-bromo-2-methylpropane\n\n**Bond fission:**\n- **homolytic:** each atom gets one electron → two **free radicals** (UV light, non-polar bonds)\n- **heterolytic:** one atom gets both electrons → a **cation and an anion** (polar bonds)\n\n**Reaction types to name:** addition, substitution, elimination, hydrolysis (breaking a bond using water), oxidation, reduction, and the attacking species: free radical, nucleophile or electrophile.\n\n**Comparing rates of hydrolysis in the lab:** warm each halogenoalkane with aqueous silver nitrate in ethanol. The halide ion released forms a precipitate: AgI (yellow) appears **first**, then AgBr (cream), then AgCl (white), showing C–I is weakest.\n\n**Cracking** uses heat and a zeolite catalyst: C₁₀H₂₂ → C₈H₁₈ + C₂H₄. It turns surplus long-chain fractions into useful petrol and alkenes. **Complete combustion** of alkanes gives CO₂ and H₂O; incomplete combustion gives toxic **CO** and soot."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – structural isomers of C₄H₁₀.** Butane CH₃CH₂CH₂CH₃ and methylpropane CH₃CH(CH₃)CH₃: **2 chain isomers**.\n\n**Example 2 – cis–trans isomers.** Does but-2-ene, CH₃CH=CHCH₃, show cis–trans isomerism? Each carbon of the C=C has **two different groups** (H and CH₃), so **yes**: cis-but-2-ene (both CH₃ on the same side) and trans-but-2-ene. But-1-ene does not, because one C of the C=C carries two H atoms.\n\n**Example 3 – a chiral centre.** Which carbon in butan-2-ol, CH₃CH(OH)CH₂CH₃, is chiral? Carbon 2 carries **H, OH, CH₃ and C₂H₅**: four different groups, so it is chiral and there are **two optical isomers** (mirror images).\n\n**Example 4 – a two-step synthesis.** Make ethylamine from ethene.\n1. Ethene + HBr (room temperature) → bromoethane (electrophilic addition).\n2. Bromoethane + **excess** NH₃ in ethanol, heated in a sealed tube → ethylamine (nucleophilic substitution).\n\n**Example 5 – adding a carbon.** Bromoethane + KCN in ethanol, heat under reflux → CH₃CH₂CN, **propanenitrile**. The chain grows from two to three carbons. (Hydrolysing the nitrile later gives propanoic acid.)\n\n**Example 6 – mechanism words for bromine + ethene.** The Br–Br bond is polarised as it nears the π bond (Brδ+–Brδ−). The π electrons attack Brδ+; the Br–Br bond breaks heterolytically; a carbocation and Br⁻ form; Br⁻ then attacks the carbocation, giving **1,2-dibromoethane**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Curly arrows from the wrong place.** Start at a **lone pair** or a **bond**, never at an atom or a positive charge.\n2. **Missing conditions.** \"NaOH\" alone is not enough: write **aqueous, heat under reflux** (substitution) or **ethanolic, heat** (elimination).\n3. **Writing free radicals without the dot**, or putting the dot on the wrong atom (it goes on the atom with the unpaired electron: •CH₃).\n4. **Forgetting excess NH₃.** Without excess ammonia, further substitution gives secondary and tertiary amines.\n5. **Mixing up electrophile and nucleophile.** Electrophiles **accept** an electron pair (attack C=C); nucleophiles **donate** a pair (attack Cδ+).\n6. **Claiming cis–trans isomers for any alkene.** Each carbon in the C=C must carry **two different groups**.\n\n**Exam tips**\n\n- In mechanisms, show **partial charges, lone pairs, curly arrows, the intermediate and the products**. Marks go for each.\n- For S_N1/S_N2 questions, link the type to **primary or tertiary** and explain with carbocation stability (tertiary carbocations are stabilised by three electron-donating alkyl groups).\n- Build a **reaction map** and practise it until you can draw it in five minutes.\n- Read the question: \"type of reaction\" (e.g. substitution) is different from \"mechanism\" (e.g. nucleophilic substitution, S_N2)."
      }
    ],
    "facts": [
      {
        "name": "Free-radical substitution",
        "note": "Alkane + halogen in UV: initiation, propagation, termination."
      },
      {
        "name": "Electrophilic addition",
        "note": "Alkenes add Br₂, HBr, H₂O, H₂ across C=C; bromine water decolourised is the test for C=C."
      },
      {
        "name": "Carbocation stability",
        "note": "Tertiary > secondary > primary; decides the major product with unsymmetrical alkenes."
      },
      {
        "name": "Nucleophilic substitution",
        "note": "Halogenoalkane + OH⁻(aq) → alcohol; + CN⁻ → nitrile; + NH₃ → amine. S_N1 tertiary, S_N2 primary."
      },
      {
        "name": "Elimination",
        "note": "Halogenoalkane + NaOH in ethanol, heat → alkene."
      },
      {
        "name": "Homolytic and heterolytic fission",
        "note": "Homolytic: each atom gets one electron, making radicals. Heterolytic: one atom gets both electrons, making ions."
      },
      {
        "name": "Primary, secondary, tertiary",
        "note": "The number of carbon atoms bonded to the carbon carrying the halogen (or OH): 1, 2 or 3."
      },
      {
        "name": "Chiral centre",
        "note": "A carbon atom bonded to four different groups; gives two optical isomers that are mirror images."
      }
    ],
    "quiz": [
      {
        "q": "The test for a C=C double bond is:",
        "options": [
          "limewater turns milky",
          "orange bromine water is decolourised",
          "it burns with a yellow flame",
          "blue litmus turns red"
        ],
        "answer": 1,
        "why": "Br₂ adds across the C=C, so the orange colour disappears."
      },
      {
        "q": "The mechanism of methane reacting with chlorine in UV light is:",
        "options": [
          "electrophilic addition",
          "nucleophilic substitution",
          "free-radical substitution",
          "elimination"
        ],
        "answer": 2,
        "why": "UV light splits Cl₂ into radicals, which substitute H atoms."
      },
      {
        "q": "Bromoethane is heated under reflux with NaOH(aq). The organic product is:",
        "options": [
          "ethanol",
          "ethene",
          "ethane",
          "ethanoic acid"
        ],
        "answer": 0,
        "why": "Aqueous hydroxide gives nucleophilic substitution: OH replaces Br."
      },
      {
        "q": "Which halogenoalkane is hydrolysed fastest?",
        "options": [
          "1-chlorobutane",
          "1-fluorobutane",
          "1-bromobutane",
          "1-iodobutane"
        ],
        "answer": 3,
        "why": "C–I is the weakest carbon–halogen bond, so it breaks most easily."
      },
      {
        "q": "The name of (CH₃)₃CBr is:",
        "options": [
          "1-bromobutane",
          "2-bromobutane",
          "2-bromo-2-methylpropane",
          "1-bromo-2-methylpropane"
        ],
        "answer": 2,
        "why": "The longest chain is propane, with Br and CH₃ on carbon 2."
      },
      {
        "q": "Which alkene shows cis–trans isomerism?",
        "options": [
          "ethene",
          "propene",
          "but-1-ene",
          "but-2-ene"
        ],
        "answer": 3,
        "why": "Each carbon of the C=C in but-2-ene carries H and CH₃."
      },
      {
        "q": "Homolytic fission of Cl₂ produces:",
        "options": [
          "two chlorine free radicals",
          "Cl⁺ and Cl⁻",
          "two Cl⁻ ions",
          "a chloride ion and an electron"
        ],
        "answer": 0,
        "why": "Each atom takes one of the shared electrons."
      },
      {
        "q": "Warming halogenoalkanes with aqueous silver nitrate, which precipitate appears first?",
        "options": [
          "White AgCl from the chloroalkane",
          "Yellow AgI from the iodoalkane",
          "Cream AgBr from the bromoalkane",
          "All appear at the same time"
        ],
        "answer": 1,
        "why": "The C–I bond is weakest, so iodoalkanes hydrolyse fastest."
      },
      {
        "q": "Bromoethane heated with KCN in ethanol forms:",
        "options": [
          "ethanenitrile",
          "ethylamine",
          "propanenitrile",
          "ethene"
        ],
        "answer": 2,
        "why": "CN⁻ replaces Br and adds a carbon: CH₃CH₂CN."
      },
      {
        "q": "How many structural isomers have the formula C₄H₁₀?",
        "options": [
          "1",
          "3",
          "4",
          "2"
        ],
        "answer": 3,
        "why": "Butane and methylpropane."
      }
    ],
    "written": {
      "prompt": "(a) Propene reacts with hydrogen bromide. Name the major product and explain why it is the major product. (b) Describe the mechanism, naming its type. (c) State the reagent and conditions to turn your product from (a) back into propene, and name this type of reaction.",
      "outline": "(a) 2-bromopropane; formed via the secondary carbocation, which is more stable than the primary one because two alkyl groups donate electron density. (b) Electrophilic addition: π electrons attack Hδ+ of HBr, H–Br breaks heterolytically giving Br⁻; secondary carbocation forms; Br⁻ lone pair attacks the positive carbon. (c) NaOH (or KOH) dissolved in ethanol, heat; elimination."
    },
    "cards": [
      [
        "Electrophile",
        "An electron-pair acceptor."
      ],
      [
        "Nucleophile",
        "An electron-pair donor."
      ],
      [
        "NaOH(aq) vs NaOH in ethanol with a halogenoalkane",
        "Aqueous: substitution (alcohol). Ethanolic: elimination (alkene)."
      ],
      [
        "Why is there cis–trans isomerism in alkenes?",
        "No rotation about the C=C double bond, plus two different groups on each carbon."
      ],
      [
        "Homolytic fission",
        "Each atom takes one electron: forms two free radicals."
      ],
      [
        "Conditions to make an amine from a halogenoalkane",
        "Excess NH₃ in ethanol, heat in a sealed tube."
      ],
      [
        "Tertiary halogenoalkane mechanism",
        "S_N1, via a carbocation."
      ],
      [
        "Products of incomplete combustion of alkanes",
        "Carbon monoxide (CO), soot (C) and water."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Draw and name the two structural isomers of C₃H₇Br. (b) Classify each as primary, secondary or tertiary. (c) Give the reagent and conditions to convert either isomer into an alcohol.",
        "outline": "(a) 1-bromopropane CH₃CH₂CH₂Br [1]; 2-bromopropane CH₃CHBrCH₃ [1]. (b) primary [1]; secondary [1]. (c) NaOH(aq) [1], heat under reflux [1]. Total 6."
      },
      {
        "prompt": "2-bromo-2-methylpropane reacts with aqueous hydroxide ions. (a) Name the mechanism and explain why this mechanism is preferred for this compound. (b) Draw the mechanism with curly arrows, showing the intermediate. (c) When the same compound is heated with ethanolic KOH, a different product forms. Name the product and the type of reaction. (d) Methane reacts with chlorine in sunlight. Write the initiation, two propagation steps and one termination step, and explain why the product is a mixture.",
        "outline": "(a) S_N1 [1]; tertiary carbocation stabilised by three electron-donating methyl groups / steric hindrance stops backside attack [1]. (b) Curly arrow from C–Br bond to Br [1]; tertiary carbocation intermediate [1]; curly arrow from lone pair on OH⁻ to C⁺ [1]; product 2-methylpropan-2-ol [1]. (c) 2-methylpropene [1]; elimination [1]. (d) Cl₂ → 2Cl• [1]; Cl• + CH₄ → HCl + •CH₃ and •CH₃ + Cl₂ → CH₃Cl + Cl• [1]; e.g. •CH₃ + Cl• → CH₃Cl [1]; further substitution of products by Cl• gives CH₂Cl₂, CHCl₃, CCl₄ [1]. Total 12."
      }
    ]
  },
  {
    "id": "analysis-as",
    "grade": 12,
    "title": "Infrared spectroscopy and mass spectrometry",
    "summary": "Identifying functional groups from infrared absorptions and using mass spectra to find relative atomic masses, molecular masses and structural clues.",
    "sections": [
      {
        "title": "Infrared spectroscopy",
        "body": "Covalent bonds **vibrate** (stretch and bend). Each bond absorbs infrared radiation at characteristic **wavenumbers** (cm⁻¹). An IR spectrum shows % transmittance against wavenumber; absorptions appear as dips.\n\n**Key absorptions** (approximate; use the ranges in your data booklet):\n\n| Bond | Wavenumber / cm⁻¹ | Appearance |\n|---|---|---|\n| O–H (alcohol) | 3200–3600 | broad |\n| O–H (carboxylic acid) | 2500–3000 | very broad |\n| N–H | 3300–3500 | medium |\n| C–H | 2850–2950 | sharp |\n| C=O | 1680–1750 | strong, sharp |\n| C–O | 1040–1300 | strong |\n\nThe region below about **1500 cm⁻¹** is the **fingerprint region**: a complex pattern unique to each compound, matched against a database.\n\n**Reading a spectrum:**\n- broad 3200–3600, no C=O → **alcohol**\n- strong C=O, no O–H → **aldehyde or ketone** (or ester)\n- very broad 2500–3000 **and** C=O → **carboxylic acid**\n\nCarbon dioxide, methane and water vapour absorb IR, which is how they act as greenhouse gases."
      },
      {
        "title": "Mass spectrometry",
        "body": "A mass spectrometer ionises a sample and separates the ions by **mass-to-charge ratio (m/z)**.\n\n**Relative atomic mass from isotopes:**\nBoron: 19.9% ¹⁰B and 80.1% ¹¹B.\nAᵣ = (10 × 19.9 + 11 × 80.1) ÷ 100 = **10.8**.\n\n**Molecular ion (M⁺):** the peak with the highest m/z (ignoring small isotope peaks) gives the **Mᵣ** of the compound.\n\n**Isotope patterns:**\n- one **Cl** atom: M and **M+2** peaks in ratio **3 : 1** (³⁵Cl : ³⁷Cl)\n- one **Br** atom: M and M+2 in ratio **1 : 1** (⁷⁹Br : ⁸¹Br)\n- the small **M+1** peak comes from ¹³C; number of carbons ≈ 100 × (M+1 height) ÷ (1.1 × M height)\n\n**Fragmentation:** the molecular ion breaks into fragments. Common ones:\n\n| m/z | Fragment |\n|---|---|\n| 15 | CH₃⁺ |\n| 29 | C₂H₅⁺ |\n| 43 | C₃H₇⁺ or CH₃CO⁺ |\n| 45 | COOH⁺ |\n\nCombine the Mᵣ from mass spectrometry with the functional groups from IR to identify an unknown."
      },
      {
        "title": "Using IR and mass spectra together",
        "body": "**A clear routine for identifying an unknown:**\n1. **Mass spectrum:** read the **molecular ion** (highest m/z, ignoring the small M+1 peak) to get Mᵣ. Check for M+2 peaks that show Cl or Br.\n2. **Formula:** combine Mᵣ with any elemental analysis (percentage composition) to get a molecular formula.\n3. **IR spectrum:** look **above 1500 cm⁻¹** for functional groups. Ask: Is there O–H? Is there C=O? Is the O–H very broad (acid) or broad (alcohol)?\n4. **Fragments:** use the peaks to fit the pieces: m/z 15 (CH₃⁺), 29 (C₂H₅⁺ or CHO⁺), 31 (CH₂OH⁺), 43 (C₃H₇⁺ or CH₃CO⁺), 45 (COOH⁺).\n5. **Check** that your structure explains **every** piece of evidence.\n\n**How a fragment forms:** the molecular ion M⁺• splits into a positive ion and a radical. Only the **positive ion** is detected. Example for ethanol: CH₃CH₂OH⁺• → CH₂OH⁺ + •CH₃ (gives a peak at m/z 31).\n\n**Monitoring reactions with IR:** when propan-1-ol is oxidised to propanal, the broad O–H band (3200–3600 cm⁻¹) **disappears** and a strong C=O band (around 1720 cm⁻¹) **appears**. If oxidation continues to propanoic acid, a very broad O–H (2500–3000 cm⁻¹) appears with the C=O.\n\n**Isotopes and Aᵣ in more detail:** a mass spectrum of an element shows a peak for each isotope; peak height is proportional to **abundance**. Chlorine has peaks at 35 and 37 in a 3 : 1 ratio, so Aᵣ = (35 × 3 + 37 × 1) ÷ 4 = **35.5**. Cl₂ molecules give peaks at m/z 70, 72 and 74 in a ratio of **9 : 6 : 1**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – Aᵣ from abundances.** Magnesium: ²⁴Mg 79.0%, ²⁵Mg 10.0%, ²⁶Mg 11.0%.\nAᵣ = (24 × 79.0 + 25 × 10.0 + 26 × 11.0) ÷ 100 = (1896 + 250 + 286) ÷ 100 = **24.3**.\n\n**Example 2 – carbon count from the M+1 peak.** M peak height 60.0%, M+1 peak 2.0%.\nn = 100 × 2.0 ÷ (1.1 × 60.0) = 200 ÷ 66 ≈ **3 carbon atoms**.\n\n**Example 3 – identifying a compound.** Compound Y (C, H, O only): M⁺ at m/z 58; IR strong absorption at 1715 cm⁻¹; no absorption at 3200–3600 or 2500–3000 cm⁻¹; fragment at m/z 43 and a large peak at 15.\n1. C=O present, no O–H → aldehyde or ketone.\n2. Mᵣ 58 fits C₃H₆O.\n3. m/z 43 = CH₃CO⁺ and m/z 15 = CH₃⁺ → CH₃COCH₃.\n4. Y is **propanone**.\n\n**Example 4 – halogen compound.** A compound shows peaks at m/z 108 and 110 of equal height. The 1 : 1 ratio means **one Br atom**. 108 − 79 = 29 = C₂H₅, so it is **bromoethane**, C₂H₅Br."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Taking the tallest peak as the molecular ion.** The tallest (base) peak is often a fragment; M⁺ is the one at **highest m/z**.\n2. **Confusing the two O–H bands.** Alcohol O–H is broad at 3200–3600; acid O–H is **very broad** at 2500–3000 cm⁻¹.\n3. **Trying to read the fingerprint region** for functional groups. Use it only to **match** a whole spectrum with a known one.\n4. **Forgetting the + charge on fragments.** Write CH₃CO⁺, not CH₃CO.\n5. **Using percentage values that do not add to 100** without dividing by their total.\n6. **Saying the M+2 peak means two extra neutrons in the molecule**; it shows an isotope such as ³⁷Cl or ⁸¹Br."
      },
      {
        "title": "Exam tips",
        "body": "- Quote **wavenumber ranges** from the data booklet and name the **bond** responsible (e.g. \"1710 cm⁻¹: C=O\").\n- Explain **each** piece of evidence in turn, then give the structure.\n- Show the working for Aᵣ with the formula and give the answer to **3 significant figures** (or as asked).\n- Include the **positive charge** and correct formula for every fragment you identify."
      }
    ],
    "facts": [
      {
        "name": "Infrared absorptions",
        "note": "Alcohol O–H 3200–3600 broad; acid O–H 2500–3000 very broad; C=O 1680–1750; C–O 1040–1300 cm⁻¹ (approximate)."
      },
      {
        "name": "Fingerprint region",
        "note": "Below about 1500 cm⁻¹; unique pattern used to identify a compound by comparison."
      },
      {
        "name": "Molecular ion",
        "note": "The M⁺ peak at highest m/z (apart from isotope peaks) gives Mᵣ."
      },
      {
        "name": "Halogen isotope patterns",
        "note": "One Cl: M : M+2 = 3 : 1. One Br: M : M+2 = 1 : 1."
      },
      {
        "name": "Fragmentation",
        "note": "M⁺• → positive fragment ion + radical; only the positive ion is detected."
      },
      {
        "name": "Number of carbons from M+1",
        "note": "n = 100 × (height of M+1) ÷ (1.1 × height of M)."
      },
      {
        "name": "Chlorine molecule peaks",
        "note": "Cl₂ gives peaks at m/z 70, 72, 74 in the ratio 9 : 6 : 1."
      }
    ],
    "quiz": [
      {
        "q": "A compound has M⁺ at m/z 46, a broad IR absorption at 3200–3600 cm⁻¹ and no C=O absorption. It is:",
        "options": [
          "ethanol",
          "methanoic acid",
          "propane",
          "ethanal"
        ],
        "answer": 0,
        "why": "Mᵣ 46 with an alcohol O–H and no C=O fits ethanol; methanoic acid would show C=O."
      },
      {
        "q": "Peaks at M and M+2 in a 3 : 1 ratio show the molecule contains:",
        "options": [
          "one bromine atom",
          "two chlorine atoms",
          "one chlorine atom",
          "one carbon-13 atom"
        ],
        "answer": 2,
        "why": "³⁵Cl and ³⁷Cl occur in about a 3 : 1 ratio."
      },
      {
        "q": "The IR region below about 1500 cm⁻¹ is called the:",
        "options": [
          "molecular ion region",
          "base peak",
          "functional group zone",
          "fingerprint region"
        ],
        "answer": 3,
        "why": "Its complex pattern is unique to each compound."
      },
      {
        "q": "An element is 90% mass 20 and 10% mass 22. Its Aᵣ is:",
        "options": [
          "21.0",
          "20.2",
          "20.8",
          "22.0"
        ],
        "answer": 1,
        "why": "(20 × 90 + 22 × 10) ÷ 100 = 20.2."
      },
      {
        "q": "Magnesium: ²⁴Mg 79.0%, ²⁵Mg 10.0%, ²⁶Mg 11.0%. Aᵣ is:",
        "options": [
          "24.3",
          "25.0",
          "24.0",
          "24.8"
        ],
        "answer": 0,
        "why": "(1896 + 250 + 286) ÷ 100 = 24.3."
      },
      {
        "q": "When propan-1-ol is oxidised to propanal, the IR spectrum:",
        "options": [
          "gains a broad O–H band",
          "loses the broad O–H band and gains a C=O band",
          "loses the C–H band",
          "shows no change"
        ],
        "answer": 1,
        "why": "The O–H group becomes a C=O group."
      },
      {
        "q": "M peak 60.0% and M+1 peak 2.0%. The number of carbon atoms is about:",
        "options": [
          "2",
          "4",
          "3",
          "6"
        ],
        "answer": 2,
        "why": "100 × 2.0 ÷ (1.1 × 60.0) ≈ 3."
      },
      {
        "q": "Peaks at m/z 108 and 110 of equal height show the compound contains:",
        "options": [
          "one chlorine atom",
          "two chlorine atoms",
          "a carboxylic acid group",
          "one bromine atom"
        ],
        "answer": 3,
        "why": "⁷⁹Br and ⁸¹Br are about equally abundant, giving a 1 : 1 pattern."
      },
      {
        "q": "A peak at m/z 43 in the spectrum of propanone is most likely:",
        "options": [
          "CH₃CO⁺",
          "COOH⁺",
          "CH₃⁺",
          "C₂H₅⁺"
        ],
        "answer": 0,
        "why": "Propanone, CH₃COCH₃, loses CH₃ to give CH₃CO⁺ (12 + 3 + 12 + 16 = 43)."
      },
      {
        "q": "In a mass spectrum, the molecular ion peak is the one:",
        "options": [
          "that is tallest",
          "at the highest m/z (apart from small isotope peaks)",
          "at m/z 15",
          "at the lowest m/z"
        ],
        "answer": 1,
        "why": "The whole molecule, ionised, has the largest mass."
      }
    ],
    "written": {
      "prompt": "Compound X contains only C, H and O. Its mass spectrum has a molecular ion peak at m/z 74 and fragment peaks at m/z 29 and 45. Its infrared spectrum shows a very broad absorption from 2500 to 3000 cm⁻¹ and a strong absorption at about 1710 cm⁻¹. Identify X, explaining how each piece of evidence supports your answer.",
      "outline": "X is propanoic acid, CH₃CH₂COOH. Mᵣ = 3(12) + 6(1) + 2(16) = 74 matches M⁺. Very broad 2500–3000 cm⁻¹: O–H of a carboxylic acid. 1710 cm⁻¹: C=O. m/z 29 = C₂H₅⁺; m/z 45 = COOH⁺, the two halves of the molecule."
    },
    "cards": [
      [
        "C=O absorption (approx.)",
        "1680–1750 cm⁻¹"
      ],
      [
        "Carboxylic acid O–H in IR",
        "Very broad, 2500–3000 cm⁻¹."
      ],
      [
        "Br isotope pattern",
        "M and M+2 peaks in a 1 : 1 ratio."
      ],
      [
        "What does the molecular ion give?",
        "The relative molecular mass, Mᵣ."
      ],
      [
        "Base peak",
        "The tallest peak; often a fragment, not the molecular ion."
      ],
      [
        "Fragment at m/z 15",
        "CH₃⁺"
      ],
      [
        "Cl₂ peaks and ratio",
        "m/z 70, 72, 74 in 9 : 6 : 1"
      ],
      [
        "IR change when an alcohol is oxidised to a ketone",
        "O–H band disappears; C=O band appears near 1700 cm⁻¹."
      ]
    ],
    "practice": [
      {
        "prompt": "The mass spectrum of a sample of an element shows peaks at m/z 63 (69.2%) and m/z 65 (30.8%). (a) Calculate Aᵣ. (b) Identify the element. (c) Explain why the two isotopes have the same chemical properties.",
        "outline": "(a) (63 × 69.2 + 65 × 30.8) ÷ 100 = (4359.6 + 2002) ÷ 100 = 63.6 [2]. (b) Copper [1]. (c) Same number of electrons / same electron configuration [1]; chemistry depends on electrons, not neutrons [1]. Total 5."
      },
      {
        "prompt": "Compound Z contains C 54.5%, H 9.1%, O 36.4% by mass. Its mass spectrum has M⁺ at m/z 88 and peaks at 29, 45 and 59. Its IR spectrum shows strong absorptions at 1740 cm⁻¹ and 1200 cm⁻¹, with no absorption between 2500 and 3600 cm⁻¹ apart from C–H near 2950 cm⁻¹. (a) Find the empirical and molecular formula. (b) Identify the functional group, using the IR data. (c) Suggest a structure consistent with the fragments, identifying each fragment ion.",
        "outline": "(a) C 54.5/12 = 4.54; H 9.1; O 36.4/16 = 2.275 [1]; ratio 2 : 4 : 1, C₂H₄O [1]; Mᵣ 44 → ×2: C₄H₈O₂ [1]. (b) C=O (1740) and C–O (1200) with no O–H [1]: an ester [1]. (c) e.g. ethyl ethanoate CH₃COOC₂H₅ [1]; m/z 29 = C₂H₅⁺ [1]; 45 = OC₂H₅⁺ [1]; 59 = CH₃COO⁺ [1] (other ester isomers accepted if fragments justified). Total 9."
      }
    ]
  },
  {
    "id": "revision-as-chemistry",
    "grade": 12,
    "title": "AS revision",
    "summary": "A structured review of AS chemistry, a mixed calculation linking moles and energetics, and the exam habits that earn marks.",
    "sections": [
      {
        "title": "Topic checklist",
        "body": "| Area | Must be able to |\n|---|---|\n| Atoms | write configurations (incl. ions, Cr, Cu); explain ionisation energy trends |\n| Moles | n = m/M, n = cV, 24.0 dm³, empirical formula, limiting reagent, % yield |\n| Bonding | VSEPR shapes and angles; σ/π; explain boiling points with intermolecular forces |\n| Gases | pV = nRT in SI units; deviations from ideal |\n| Energetics | q = mcΔT, Hess cycles, bond energies |\n| Redox | oxidation numbers, half-equations, titrations |\n| Equilibrium and kinetics | Le Chatelier, Kc, Boltzmann distribution, catalysts |\n| Inorganic | Period 3, Group 2, Group 17 trends and tests |\n| Organic | mechanisms with curly arrows; reagents and conditions |\n| Analysis | IR absorptions; mass spectra |\n\n**Make a reactions map:** one page linking alkanes, alkenes, halogenoalkanes, alcohols and nitriles with reagents and conditions on each arrow. Redraw it from memory until it is perfect."
      },
      {
        "title": "Mixed problem: moles meet energetics",
        "body": "**Propane burns in a camping stove.** C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. ΔH_c(propane) = −2220 kJ mol⁻¹.\n\n**(a) Moles:** 11.0 g propane (Mᵣ = 44.0) = **0.250 mol**.\n\n**(b) CO₂ volume:** 3 × 0.250 = 0.750 mol → 0.750 × 24.0 = **18.0 dm³** at r.t.p.\n\n**(c) Energy released:** 0.250 × 2220 = **555 kJ**.\n\n**(d) Water heated:** if 40% of this heats water from 25 °C to 100 °C:\nq = 0.40 × 555 000 = 222 000 J; m = q ÷ (cΔT) = 222 000 ÷ (4.18 × 75) ≈ **708 g** of water.\n\n**(e) With chlorine in UV light**, propane undergoes free-radical substitution; a propagation step is Cl• + C₃H₈ → HCl + •C₃H₇.\n\nOne context, four topics: a typical structured question."
      },
      {
        "title": "Exam technique",
        "body": "- **Significant figures:** match the data, usually 3 s.f.; do not round in the middle of a calculation.\n- **Units:** kJ mol⁻¹, mol dm⁻³, dm³; convert cm³ to dm³ by dividing by 1000.\n- **Signs:** ΔH must have a + or − sign.\n- **Mechanisms:** curly arrows start from a **lone pair or a bond** and point to an atom; show partial charges, lone pairs and the intermediate.\n- **Conditions:** give reagent **and** conditions (e.g. 'NaOH(aq), heat under reflux').\n- **Observations:** say what you **see** (colour change, precipitate colour, effervescence), not what forms.\n- **Explain trends** with the right particles: atoms and electrons for ionisation energies; intermolecular forces for simple molecular boiling points.\n- **Practical paper:** record burette readings to ±0.05 cm³, use concordant titres (within 0.10 cm³), and calculate percentage errors."
      },
      {
        "title": "A revision timetable for the last six weeks",
        "body": "A steady plan beats last-minute cramming. Work in **45-minute blocks** with short breaks, and finish every block with a few questions from memory.\n\n| Week | Focus | Check yourself |\n|---|---|---|\n| 1 | Atoms, moles, gases | 20 mole calculations without notes |\n| 2 | Bonding, structures, energetics | draw 10 shapes; 5 Hess cycles |\n| 3 | Redox, equilibrium, kinetics, acids | 5 titration calculations; Kc and Kp from data |\n| 4 | Inorganic: Period 3, Group 2, Group 17, N and S | write all equations from the tables |\n| 5 | Organic and analysis | reaction map; 5 spectra problems |\n| 6 | Whole past papers under time | mark with the scheme; redo every lost mark |\n\n**Active methods that work:**\n- **Flashcards** with spaced repetition: review cards after 1, 3 and 7 days.\n- **Blurting:** write everything you remember on a topic, then check and fill gaps in another colour.\n- **Teach it:** explain a mechanism aloud to a family member.\n- **Error log:** keep a page of every mistake and the corrected idea; reread it before each paper.\n\n**Practical skills:** know how to read a burette (to ±0.05 cm³), calculate a **percentage error** (= uncertainty ÷ reading × 100), describe how to make a standard solution, and suggest improvements (more repeats, a lid on the calorimeter, a gas syringe instead of collecting over water)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – percentage error.** A burette has an uncertainty of ±0.05 cm³ per reading. A titre of 24.50 cm³ involves two readings, so the uncertainty is ±0.10 cm³.\nPercentage error = 0.10 ÷ 24.50 × 100 = **0.41%**.\n\n**Example 2 – a mixed equilibrium-and-moles problem.** In the Haber process, 1.00 mol N₂ and 3.00 mol H₂ reach equilibrium with 0.40 mol NH₃.\n1. N₂ used = 0.20 mol, H₂ used = 0.60 mol (ratio 1 : 3 : 2).\n2. At equilibrium: N₂ 0.80, H₂ 2.40, NH₃ 0.40 mol.\n3. Percentage conversion of N₂ = 0.20 ÷ 1.00 × 100 = **20%**.\n\n**Example 3 – inorganic identification.** A white solid X gives a brick-red flame (Ca²⁺). Its solution gives no precipitate with BaCl₂ but a white precipitate with acidified AgNO₃ that dissolves in dilute ammonia. X is **calcium chloride**, CaCl₂.\n\n**Example 4 – organic route.** Convert propene into propan-2-ol in one step: **steam with a phosphoric acid catalyst** (electrophilic addition, H adds to the carbon with more H atoms). Or in two steps: propene + HBr → 2-bromopropane; then **NaOH(aq), heat under reflux**.\n\n**Example 5 – bond-energy reasoning.** Why is nitrogen gas so unreactive? The **N≡N triple bond** is very strong (about 945 kJ mol⁻¹), so reactions involving N₂ have a high activation energy."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Not reading the command word.** \"State\" needs a fact; \"explain\" needs a reason; \"describe\" needs observations.\n2. **Losing marks for units and signs**: kJ mol⁻¹ with + or −; mol dm⁻³; Kc units.\n3. **Rounding in the middle of a calculation**: keep at least 4 figures until the end.\n4. **Vague observations** like \"it reacts\": say \"fizzing\", \"a white precipitate forms\", \"the solution turns from orange to green\".\n5. **Skipping steps in mechanisms** (missing lone pairs or the intermediate).\n6. **Leaving questions blank.** A sensible attempt, a correct equation or a definition often earns marks."
      }
    ],
    "facts": [
      {
        "name": "Key amounts",
        "note": "n = m/M; n = cV (V in dm³); gas 24.0 dm³ mol⁻¹ at r.t.p."
      },
      {
        "name": "Energy from a reaction",
        "note": "Energy released = moles × |ΔH|; q = mcΔT."
      },
      {
        "name": "Curly arrows",
        "note": "Start from a lone pair or bond; end at an atom or bond; show the movement of an electron pair."
      },
      {
        "name": "Concordant titres",
        "note": "Titres within 0.10 cm³ of each other; average these for the result."
      },
      {
        "name": "Percentage error",
        "note": "Absolute uncertainty ÷ measured value × 100; a burette titre has two readings, so ±0.10 cm³."
      },
      {
        "name": "Command words",
        "note": "State: give a fact. Describe: say what happens. Explain: give reasons. Suggest: apply knowledge to a new case."
      }
    ],
    "quiz": [
      {
        "q": "How many moles are in 50.0 cm³ of 0.500 mol dm⁻³ solution?",
        "options": [
          "0.0250 mol",
          "25.0 mol",
          "0.100 mol",
          "2.50 mol"
        ],
        "answer": 0,
        "why": "0.500 × 0.0500 = 0.0250 mol."
      },
      {
        "q": "The shape of BF₃ is:",
        "options": [
          "pyramidal",
          "tetrahedral",
          "trigonal planar",
          "bent"
        ],
        "answer": 2,
        "why": "Three bonding pairs, no lone pairs on B: trigonal planar, 120°."
      },
      {
        "q": "The oxidation number of N in NO₃⁻ is:",
        "options": [
          "+3",
          "−3",
          "+6",
          "+5"
        ],
        "answer": 3,
        "why": "N + 3(−2) = −1, so N = +5."
      },
      {
        "q": "A catalyst increases the rate of a reaction by:",
        "options": [
          "raising the temperature",
          "providing a route with lower activation energy",
          "making ΔH more negative",
          "shifting the equilibrium to the right"
        ],
        "answer": 1,
        "why": "More particles then have energy above the lower activation energy; ΔH and the equilibrium position are unchanged."
      },
      {
        "q": "A titre of 24.50 cm³ has a total uncertainty of ±0.10 cm³. The percentage error is about:",
        "options": [
          "0.10%",
          "4.1%",
          "0.41%",
          "0.20%"
        ],
        "answer": 2,
        "why": "0.10 ÷ 24.50 × 100 ≈ 0.41%."
      },
      {
        "q": "Which reagent and conditions convert propene to propan-2-ol in one step?",
        "options": [
          "NaOH(aq), heat",
          "HBr at room temperature",
          "Cold dilute KMnO₄",
          "Steam with a phosphoric acid catalyst"
        ],
        "answer": 3,
        "why": "Steam adds across the C=C (electrophilic addition), catalysed by H₃PO₄."
      },
      {
        "q": "A white precipitate with acidified AgNO₃ that dissolves in dilute ammonia shows:",
        "options": [
          "chloride ions",
          "bromide ions",
          "iodide ions",
          "sulfate ions"
        ],
        "answer": 0,
        "why": "AgCl is white and dissolves in dilute NH₃."
      },
      {
        "q": "Nitrogen gas is unreactive because:",
        "options": [
          "N₂ is an ionic compound",
          "the N≡N triple bond is very strong",
          "nitrogen has no lone pairs",
          "N₂ has a very high boiling point"
        ],
        "answer": 1,
        "why": "Breaking N≡N needs a lot of energy, so activation energies are high."
      },
      {
        "q": "1.00 mol N₂ and 3.00 mol H₂ form 0.40 mol NH₃ at equilibrium. Moles of H₂ left:",
        "options": [
          "2.60",
          "1.80",
          "2.40",
          "3.00"
        ],
        "answer": 2,
        "why": "0.40 mol NH₃ needs 0.60 mol H₂, leaving 3.00 − 0.60 = 2.40 mol."
      },
      {
        "q": "In an exam, the command word 'suggest' means:",
        "options": [
          "write a definition",
          "draw a graph",
          "copy data from the table",
          "apply your knowledge to an unfamiliar situation"
        ],
        "answer": 3,
        "why": "Suggest questions often have several acceptable answers based on reasoning."
      }
    ],
    "written": {
      "prompt": "Jean burns 11.0 g of propane, C₃H₈, completely. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O; ΔH_c = −2220 kJ mol⁻¹. (a) Calculate the moles of propane. (b) Calculate the volume of CO₂ formed at r.t.p. (c) Calculate the energy released. (d) Name the mechanism by which propane reacts with chlorine in UV light and write one propagation step.",
      "outline": "(a) 11.0 ÷ 44.0 = 0.250 mol. (b) 0.750 mol CO₂ × 24.0 = 18.0 dm³. (c) 0.250 × 2220 = 555 kJ released. (d) Free-radical substitution; e.g. Cl• + C₃H₈ → HCl + •C₃H₇ or •C₃H₇ + Cl₂ → C₃H₇Cl + Cl•."
    },
    "cards": [
      [
        "cm³ to dm³",
        "Divide by 1000."
      ],
      [
        "Curly arrows show…",
        "the movement of a pair of electrons."
      ],
      [
        "Concordant titres",
        "Within 0.10 cm³ of each other."
      ],
      [
        "Observation vs product",
        "Say what you see (colour, precipitate, bubbles), not what forms."
      ],
      [
        "Percentage error formula",
        "Uncertainty ÷ reading × 100"
      ],
      [
        "Blurting",
        "Write everything you recall on a topic, then check and fill the gaps."
      ],
      [
        "Flame colour of calcium",
        "Brick red (orange-red)."
      ],
      [
        "Propene to propan-2-ol in one step",
        "Steam, H₃PO₄ catalyst, high temperature and pressure."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write an equation for the complete combustion of ethane. (b) Calculate the volume of oxygen at r.t.p. needed to burn 0.600 g of ethane completely (Mᵣ = 30.0). (c) Name a toxic gas formed if combustion is incomplete.",
        "outline": "(a) C₂H₆ + 3½O₂ → 2CO₂ + 3H₂O (or doubled) [1]. (b) n(C₂H₆) = 0.0200 mol [1]; n(O₂) = 0.0700 mol [1]; V = 0.0700 × 24.0 = 1.68 dm³ [1]. (c) Carbon monoxide [1]. Total 5."
      },
      {
        "prompt": "Hydrogen peroxide decomposes: 2H₂O₂(aq) → 2H₂O(l) + O₂(g), ΔH = −196 kJ mol⁻¹. Manganese(IV) oxide catalyses the reaction. (a) Give the oxidation number of oxygen in H₂O₂, H₂O and O₂, and explain why this is a disproportionation. (b) 50.0 cm³ of 0.400 mol dm⁻³ H₂O₂ decomposes completely. Calculate the volume of O₂ at r.t.p. and the energy released. (c) Sketch a Boltzmann distribution to explain the effect of MnO₂. (d) Is MnO₂ a homogeneous or heterogeneous catalyst? Explain. (e) Describe how you could follow the rate of this reaction.",
        "outline": "(a) −1, −2, 0 [1]; oxygen is both reduced (−1 → −2) and oxidised (−1 → 0) [1]. (b) n(H₂O₂) = 0.0200 mol [1]; n(O₂) = 0.0100 mol, V = 0.240 dm³ = 240 cm³ [1]; energy = 0.0100 × 196 = 1.96 kJ [1]. (c) Labelled axes; Ea(cat) left of Ea; more molecules beyond Ea(cat) [2]. (d) Heterogeneous: solid catalyst, aqueous reactant [1]. (e) Collect O₂ in a gas syringe and record volume at regular time intervals (or loss of mass on a balance) [1]. Total 9."
      }
    ]
  }
];
