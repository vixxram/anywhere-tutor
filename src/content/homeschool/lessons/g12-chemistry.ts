import type { HsLesson } from "../types";

// Grade 12 chemistry: the full year, one lesson per unit of the year plan, in order.

export const g12Chemistry: HsLesson[] = [
  {
    id: "atoms-as",
    grade: 12,
    title: "Atomic structure and electronic configuration",
    summary: "Subatomic particles and isotopes, shells, subshells and orbitals, electronic configurations, and what ionisation energies reveal.",
    sections: [
      {
        title: "Particles, isotopes and orbitals",
        body: "| Particle | Relative mass | Relative charge |\n|---|---|---|\n| proton | 1 | +1 |\n| neutron | 1 | 0 |\n| electron | 1/1836 | −1 |\n\nIn an electric field, protons and electrons are deflected in opposite directions; electrons are deflected far more because their **charge-to-mass ratio** is much larger. Neutrons are not deflected.\n\n**Isotopes** have the same number of protons but different numbers of neutrons. They have the same chemical properties (same electron arrangement) but different physical properties such as density.\n\nElectrons occupy **shells** (n = 1, 2, 3…), split into **subshells** s, p, d, made of **orbitals** holding up to **2 electrons** of opposite spin.\n\n| Subshell | Orbitals | Max electrons | Shape |\n|---|---|---|---|\n| s | 1 | 2 | spherical |\n| p | 3 | 6 | dumbbell |\n| d | 5 | 10 | — |\n\nOrbitals in the same subshell fill **singly first**, then pair up."
      },
      {
        title: "Electronic configurations",
        body: "Fill subshells in order of energy: **1s 2s 2p 3s 3p 4s 3d 4p**. Note that **4s fills before 3d**.\n\n- Na: 1s² 2s² 2p⁶ 3s¹\n- S: 1s² 2s² 2p⁶ 3s² 3p⁴\n- Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² = [Ar] 3d⁶ 4s²\n\n**Two exceptions** to learn:\n- Cr: [Ar] 3d⁵ 4s¹\n- Cu: [Ar] 3d¹⁰ 4s¹\n(a half-full or full d subshell is more stable)\n\n**Ions:** for transition elements, **4s electrons are lost before 3d**.\n- Fe²⁺: [Ar] 3d⁶\n- Fe³⁺: [Ar] 3d⁵\n\nThe **s, p and d blocks** of the Periodic Table show which subshell is being filled: Groups 1–2 s-block, Groups 13–18 p-block, transition elements d-block.\n\n**Free radicals** are species with an unpaired electron, such as Cl•."
      },
      {
        title: "Ionisation energies",
        body: "**First ionisation energy:** the energy needed to remove one electron from each atom in one mole of gaseous atoms: X(g) → X⁺(g) + e⁻.\n\nIt depends on **nuclear charge**, **distance** of the electron from the nucleus, and **shielding** by inner electrons.\n\n**Across Period 3** it generally **increases**: more protons, same shell, similar shielding, smaller radius. Two dips:\n- **Mg → Al:** Al's outer electron is in 3p, higher in energy and shielded by 3s².\n- **P → S:** S has a pair of electrons in one 3p orbital; their repulsion makes one easier to remove.\n\n**Down a group** it **decreases**: more shells, more shielding, larger distance.\n\n**Successive ionisation energies** reveal the group. Magnesium: 738, 1451, 7733, 10 541 kJ mol⁻¹. The big jump comes after the **second** electron, so Mg has two outer electrons: **Group 2**."
      }
    ],
    facts: [
      {
        name: "Orbital",
        note: "A region holding up to two electrons of opposite spin. s holds 2, p 6, d 10 electrons per subshell."
      },
      {
        name: "Filling order",
        note: "1s 2s 2p 3s 3p 4s 3d; Cr is [Ar]3d⁵4s¹ and Cu is [Ar]3d¹⁰4s¹. Transition metal ions lose 4s electrons first."
      },
      {
        name: "First ionisation energy",
        note: "Energy to remove one electron from each atom in one mole of gaseous atoms: X(g) → X⁺(g) + e⁻."
      },
      {
        name: "Factors affecting ionisation energy",
        note: "Nuclear charge, distance from nucleus, shielding (and electron-pair repulsion)."
      }
    ],
    quiz: [
      {
        q: "The electronic configuration of Fe²⁺ is:",
        options: [
          "[Ar] 3d⁴ 4s²",
          "[Ar] 3d⁶",
          "[Ar] 3d⁵ 4s¹",
          "[Ar] 3d⁶ 4s²"
        ],
        answer: 1,
        why: "Fe is [Ar]3d⁶4s²; the two 4s electrons are lost first."
      },
      {
        q: "The maximum number of electrons in a p subshell is:",
        options: [
          "2",
          "10",
          "6",
          "8"
        ],
        answer: 2,
        why: "Three p orbitals × 2 electrons = 6."
      },
      {
        q: "Why is the first ionisation energy of Al lower than that of Mg?",
        options: [
          "Al has fewer protons",
          "Al's outer electron is paired",
          "Al has a smaller radius",
          "Al's outer electron is in a 3p orbital, higher in energy and shielded by 3s"
        ],
        answer: 3,
        why: "The 3p electron is higher in energy and partly shielded by the 3s² electrons."
      },
      {
        q: "Successive ionisation energies (kJ mol⁻¹): 738, 1451, 7733, 10 541. The element is in:",
        options: [
          "Group 2",
          "Group 1",
          "Group 14",
          "Group 13"
        ],
        answer: 0,
        why: "The large jump after the second electron shows two outer electrons."
      }
    ],
    written: {
      prompt: "(a) Write the full electronic configuration of a sulfur atom. (b) Describe and explain the general trend in first ionisation energy across Period 3 from sodium to argon. (c) Explain the two exceptions to this trend.",
      outline: "(a) 1s² 2s² 2p⁶ 3s² 3p⁴. (b) Increases: nuclear charge increases, electrons added to the same shell, shielding similar, atomic radius decreases, so the outer electron is held more strongly. (c) Mg → Al falls: Al's electron is removed from 3p, higher energy and shielded by 3s. P → S falls: in S two electrons share a 3p orbital, and spin-pair repulsion makes one easier to remove."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "moles-as",
    grade: 12,
    title: "Moles and equations",
    summary: "Relative masses, the mole and the Avogadro constant, empirical and molecular formulae, and reacting masses, gas volumes and solution concentrations.",
    sections: [
      {
        title: "The mole and formulae",
        body: "**Relative atomic mass (Aᵣ):** the weighted mean mass of an atom of an element compared with 1/12 of the mass of a carbon-12 atom.\n\nA **mole** is the amount of substance containing **6.02 × 10²³** particles (the **Avogadro constant**, L or Nₐ).\n\n**n = m / M** (moles = mass ÷ molar mass)\n\n4.4 g of CO₂ (M = 44 g mol⁻¹) = **0.10 mol** = 6.02 × 10²² molecules.\n\n**Empirical formula:** the simplest whole-number ratio of atoms.\n\nExample: C 40.0%, H 6.7%, O 53.3%.\n\n| | C | H | O |\n|---|---|---|---|\n| ÷ Aᵣ | 40.0/12 = 3.33 | 6.7/1 = 6.7 | 53.3/16 = 3.33 |\n| ratio | 1 | 2 | 1 |\n\nEmpirical formula **CH₂O**. If Mᵣ = 180, then 180 ÷ 30 = 6, so the **molecular formula** is **C₆H₁₂O₆**.\n\n**Balanced equations** must have equal numbers of each atom on both sides; ionic equations must also balance charge. State symbols: (s), (l), (g), (aq)."
      },
      {
        title: "Reacting masses, gases and solutions",
        body: "**Steps for any calculation:** balanced equation → moles of the known → use the ratio → convert to what is asked.\n\n**Gases:** one mole of any gas occupies **24.0 dm³ at room temperature and pressure** (r.t.p.).\n\n**Example:** CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. From 5.00 g CaCO₃ (M = 100): 0.0500 mol CaCO₃ → 0.0500 mol CO₂ = **1.20 dm³** at r.t.p.\n\n**Solutions:** **n = c × V** (V in dm³; 1 dm³ = 1000 cm³).\n\n**Titration example:** 25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol dm⁻³ H₂SO₄.\n2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O\nn(H₂SO₄) = 0.100 × 0.0200 = 0.00200 mol → n(NaOH) = 0.00400 mol\nc(NaOH) = 0.00400 ÷ 0.0250 = **0.160 mol dm⁻³**.\n\n**Limiting reagent:** the reactant that runs out first decides how much product forms.\n\n**Percentage yield** = actual yield ÷ theoretical yield × 100%."
      }
    ],
    facts: [
      {
        name: "Mole",
        note: "Contains 6.02 × 10²³ particles (Avogadro constant); n = m/M."
      },
      {
        name: "Gas volume",
        note: "1 mol of any gas occupies 24.0 dm³ at r.t.p."
      },
      {
        name: "Solution concentration",
        note: "n = c × V, with V in dm³."
      },
      {
        name: "Empirical and molecular formula",
        note: "Empirical: simplest whole-number ratio of atoms. Molecular: actual numbers, a whole-number multiple of the empirical formula."
      },
      {
        name: "Percentage yield",
        note: "Actual yield ÷ theoretical yield × 100%."
      }
    ],
    quiz: [
      {
        q: "How many moles are in 4.4 g of CO₂ (Mᵣ = 44)?",
        options: [
          "0.10 mol",
          "10 mol",
          "0.44 mol",
          "1.0 mol"
        ],
        answer: 0,
        why: "n = 4.4 ÷ 44 = 0.10 mol."
      },
      {
        q: "Volume of 0.25 mol of gas at r.t.p.?",
        options: [
          "24 dm³",
          "0.25 dm³",
          "6.0 dm³",
          "96 dm³"
        ],
        answer: 2,
        why: "0.25 × 24.0 = 6.0 dm³."
      },
      {
        q: "Moles of NaCl in 250 cm³ of 0.40 mol dm⁻³ solution?",
        options: [
          "100 mol",
          "1.6 mol",
          "0.0016 mol",
          "0.10 mol"
        ],
        answer: 3,
        why: "n = 0.40 × 0.250 = 0.10 mol."
      },
      {
        q: "A hydrocarbon contains 2.4 g of carbon and 0.6 g of hydrogen. Its empirical formula is:",
        options: [
          "CH₄",
          "CH₃",
          "C₂H₆",
          "CH₂"
        ],
        answer: 1,
        why: "C: 2.4/12 = 0.2; H: 0.6/1 = 0.6; ratio 1 : 3, so CH₃."
      }
    ],
    written: {
      prompt: "Ravi adds 0.60 g of magnesium to 50.0 cm³ of 2.00 mol dm⁻³ hydrochloric acid. Mg + 2HCl → MgCl₂ + H₂. (Take Aᵣ(Mg) = 24.0.) (a) Calculate the moles of Mg and of HCl. (b) Identify the limiting reagent. (c) Calculate the volume of hydrogen produced at r.t.p. (d) How many moles of HCl remain unreacted?",
      outline: "(a) n(Mg) = 0.60 ÷ 24.0 = 0.025 mol; n(HCl) = 2.00 × 0.0500 = 0.100 mol. (b) 0.025 mol Mg needs 0.050 mol HCl; HCl is in excess, so Mg is limiting. (c) n(H₂) = 0.025 mol → 0.025 × 24.0 = 0.600 dm³ (600 cm³). (d) 0.100 − 0.050 = 0.050 mol HCl left."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "bonding-as",
    grade: 12,
    title: "Chemical bonding and intermolecular forces",
    summary: "Ionic, covalent, dative and metallic bonding, electronegativity, the shapes of molecules, sigma and pi bonds, and intermolecular forces.",
    sections: [
      {
        title: "Types of bonding",
        body: "- **Ionic:** electrostatic attraction between oppositely charged ions (NaCl, MgO).\n- **Covalent:** a shared pair of electrons between two atoms (Cl₂, H₂O).\n- **Dative (coordinate):** a covalent bond where **both electrons come from one atom**: in NH₄⁺, N donates its lone pair to H⁺; Al₂Cl₆ forms when Cl lone pairs bond to Al.\n- **Metallic:** attraction between positive metal ions and a sea of **delocalised electrons**.\n\n**Electronegativity** is the power of an atom to attract the bonding electrons in a covalent bond. It **increases across a period and decreases down a group**; F is the most electronegative element.\n\nA covalent bond between atoms of different electronegativity is **polar** (δ+ and δ−). A molecule can have polar bonds but be **non-polar overall** if they cancel by symmetry, as in CO₂.\n\n**Sigma (σ) bonds** form by end-on overlap of orbitals; **pi (π) bonds** by sideways overlap of p orbitals. A single bond is one σ; a **double bond is one σ + one π**; a triple bond is one σ + two π. Carbon atoms in alkanes are **sp³** hybridised, in alkenes **sp²**, in alkynes **sp**."
      },
      {
        title: "Shapes of molecules (VSEPR)",
        body: "Electron pairs around a central atom **repel** and spread as far apart as possible. **Lone pairs repel more** than bonding pairs, squeezing bond angles by about 2.5° each.\n\n| Bonding pairs | Lone pairs | Shape | Angle | Example |\n|---|---|---|---|---|\n| 2 | 0 | linear | 180° | CO₂ |\n| 3 | 0 | trigonal planar | 120° | BF₃ |\n| 4 | 0 | tetrahedral | 109.5° | CH₄ |\n| 3 | 1 | trigonal pyramidal | 107° | NH₃ |\n| 2 | 2 | bent (non-linear) | 104.5° | H₂O |\n| 5 | 0 | trigonal bipyramidal | 90°, 120° | PCl₅ |\n| 6 | 0 | octahedral | 90° | SF₆ |\n\nA double bond counts as **one region** of electron density when working out shape.\n\n**Method:** count outer electrons on the central atom, add one for each bonded atom (single bonds), adjust for charge, halve to get electron pairs, then decide how many are lone pairs."
      },
      {
        title: "Intermolecular forces",
        body: "Forces **between** molecules, much weaker than covalent bonds:\n\n1. **Instantaneous dipole–induced dipole (London) forces:** in all molecules; stronger with **more electrons** and larger contact area.\n2. **Permanent dipole–permanent dipole:** between polar molecules such as HCl.\n3. **Hydrogen bonds:** the strongest; when H is bonded to **N, O or F**, it is attracted to a lone pair on N, O or F of another molecule.\n\n**Consequences:**\n- H₂O boils at 100 °C but H₂S (heavier) at about −60 °C: water has hydrogen bonds.\n- Ethanol (Mᵣ 46) boils at 78 °C but propane (Mᵣ 44) at about −42 °C: ethanol has hydrogen bonds.\n- Ice is less dense than water: hydrogen bonds hold molecules in an open lattice.\n\nWhen a simple molecular substance boils, **intermolecular forces** are overcome, **not** the covalent bonds inside the molecules."
      }
    ],
    facts: [
      {
        name: "Dative bond",
        note: "A covalent bond where both shared electrons come from the same atom (e.g. in NH₄⁺)."
      },
      {
        name: "Electronegativity",
        note: "Power of an atom to attract bonding electrons; increases across a period, decreases down a group."
      },
      {
        name: "VSEPR angles",
        note: "Linear 180°, trigonal planar 120°, tetrahedral 109.5°, pyramidal 107°, bent 104.5°, octahedral 90°."
      },
      {
        name: "Sigma and pi bonds",
        note: "σ: end-on overlap; π: sideways overlap of p orbitals. Double bond = 1σ + 1π."
      },
      {
        name: "Hydrogen bond",
        note: "Between H bonded to N, O or F and a lone pair on N, O or F of another molecule."
      }
    ],
    quiz: [
      {
        q: "The shape of an ammonia molecule is:",
        options: [
          "trigonal planar",
          "tetrahedral",
          "trigonal pyramidal",
          "bent"
        ],
        answer: 2,
        why: "Three bonding pairs and one lone pair give a pyramidal shape (107°)."
      },
      {
        q: "The bond angle in methane is:",
        options: [
          "109.5°",
          "120°",
          "104.5°",
          "90°"
        ],
        answer: 0,
        why: "Four bonding pairs, no lone pairs: tetrahedral, 109.5°."
      },
      {
        q: "Why does water have a much higher boiling point than hydrogen sulfide?",
        options: [
          "Water has more electrons",
          "O–H bonds are weaker",
          "Water molecules are larger",
          "Water forms hydrogen bonds between molecules"
        ],
        answer: 3,
        why: "H bonded to O forms hydrogen bonds; S is not electronegative enough."
      },
      {
        q: "A C=C double bond consists of:",
        options: [
          "two σ bonds",
          "one σ and one π bond",
          "two π bonds",
          "one ionic and one covalent bond"
        ],
        answer: 1,
        why: "End-on overlap gives a σ bond; sideways overlap of p orbitals gives the π bond."
      }
    ],
    written: {
      prompt: "(a) Use electron-pair repulsion to explain the shapes and bond angles of H₂O and CO₂. (b) Explain why H₂O is a polar molecule but CO₂ is not. (c) Ethanol (Mᵣ 46) boils at 78 °C, but propane (Mᵣ 44) boils at about −42 °C. Explain the difference.",
      outline: "(a) H₂O: 2 bonding + 2 lone pairs; lone pairs repel more → bent, 104.5°. CO₂: two C=O regions, no lone pairs on C → linear, 180°. (b) Both have polar bonds; in bent H₂O the dipoles do not cancel; in linear CO₂ they cancel. (c) Similar Mᵣ, so similar London forces; ethanol has O–H and forms hydrogen bonds between molecules, which need much more energy to overcome; propane has only London forces."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "states-as",
    grade: 12,
    title: "States of matter and the ideal gas equation",
    summary: "The kinetic model of gases, the ideal gas equation and its uses, why real gases deviate, and the main types of solid lattice.",
    sections: [
      {
        title: "Gases and pV = nRT",
        body: "An **ideal gas** obeys the kinetic theory assumptions:\n- molecules have **negligible volume** compared with the container\n- there are **no intermolecular forces**\n- collisions are perfectly **elastic**\n\n**Ideal gas equation: pV = nRT**\n\n| Symbol | Unit |\n|---|---|\n| p | Pa (N m⁻²) |\n| V | **m³** (1 dm³ = 10⁻³ m³; 1 cm³ = 10⁻⁶ m³) |\n| n | mol |\n| R | 8.31 J K⁻¹ mol⁻¹ |\n| T | **K** (°C + 273) |\n\n**Example:** 0.500 mol of gas at 300 K in 0.0100 m³:\np = 0.500 × 8.31 × 300 ÷ 0.0100 ≈ **1.25 × 10⁵ Pa**.\n\n**Real gases deviate** from ideal behaviour most at **high pressure** (molecules close, their volume no longer negligible) and **low temperature** (molecules slow, intermolecular attractions matter). Gases behave most ideally at low pressure and high temperature. Helium is close to ideal; polar gases like ammonia deviate more."
      },
      {
        title: "Finding Mᵣ and solid structures",
        body: "**Finding the relative molecular mass of a gas:** n = pV/RT, then Mᵣ = m/n.\n\n**Example:** 0.88 g of a gas occupies 4.99 × 10⁻⁴ m³ at 1.00 × 10⁵ Pa and 300 K.\nn = (1.00 × 10⁵ × 4.99 × 10⁻⁴) ÷ (8.31 × 300) = 49.9 ÷ 2493 ≈ 0.0200 mol\nMᵣ = 0.88 ÷ 0.0200 = **44** (consistent with CO₂).\n\n**Lattice structures:**\n\n| Type | Example | Bonding | Properties |\n|---|---|---|---|\n| giant ionic | NaCl, MgO | ions | high melting point, conducts when molten or dissolved |\n| giant covalent | diamond, graphite, SiO₂ | covalent throughout | very high melting point |\n| simple molecular | I₂, ice | weak forces between molecules | low melting point |\n| giant metallic | Cu, Mg | metallic | conducts, malleable |\n\nGraphite conducts because each carbon has one **delocalised electron**; its layers slide because only weak forces hold them together. Diamond has every carbon bonded to four others and does not conduct."
      }
    ],
    facts: [
      {
        name: "Ideal gas equation",
        note: "pV = nRT with p in Pa, V in m³, T in K, R = 8.31 J K⁻¹ mol⁻¹."
      },
      {
        name: "Ideal gas assumptions",
        note: "Negligible molecular volume, no intermolecular forces, elastic collisions."
      },
      {
        name: "Deviation from ideal",
        note: "Greatest at high pressure and low temperature."
      },
      {
        name: "Lattice types",
        note: "Giant ionic, giant covalent, simple molecular, giant metallic."
      }
    ],
    quiz: [
      {
        q: "27 °C in kelvin is:",
        options: [
          "246 K",
          "300 K",
          "27 K",
          "327 K"
        ],
        answer: 1,
        why: "27 + 273 = 300 K."
      },
      {
        q: "A real gas deviates most from ideal behaviour at:",
        options: [
          "low pressure and high temperature",
          "low pressure and low temperature",
          "high pressure and high temperature",
          "high pressure and low temperature"
        ],
        answer: 3,
        why: "Molecules are close and slow, so their volume and attractions matter."
      },
      {
        q: "Which substance has a giant covalent structure?",
        options: [
          "Silicon dioxide",
          "Iodine",
          "Sodium chloride",
          "Magnesium"
        ],
        answer: 0,
        why: "SiO₂ is a network of Si–O covalent bonds; iodine is simple molecular."
      },
      {
        q: "If the kelvin temperature of a fixed amount of gas doubles at constant volume, the pressure:",
        options: [
          "halves",
          "stays the same",
          "doubles",
          "quadruples"
        ],
        answer: 2,
        why: "pV = nRT, so with V and n fixed, p is proportional to T."
      }
    ],
    written: {
      prompt: "A 0.88 g sample of a gas occupies 499 cm³ at 1.00 × 10⁵ Pa and 27 °C. (R = 8.31 J K⁻¹ mol⁻¹.) (a) Convert the volume and temperature to SI units. (b) Calculate the amount of gas in moles. (c) Calculate its Mᵣ. (d) State one condition under which this gas would behave less ideally, and explain why.",
      outline: "(a) V = 4.99 × 10⁻⁴ m³; T = 300 K. (b) n = pV/RT = (1.00 × 10⁵ × 4.99 × 10⁻⁴) ÷ (8.31 × 300) ≈ 0.0200 mol. (c) Mᵣ = 0.88 ÷ 0.0200 = 44. (d) High pressure (molecular volume no longer negligible) or low temperature (intermolecular forces become significant)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "energetics-as",
    grade: 12,
    title: "Enthalpy changes and Hess's law",
    summary: "Exothermic and endothermic reactions, standard enthalpy changes, measuring them by calorimetry, Hess's law cycles and bond energies.",
    sections: [
      {
        title: "Enthalpy changes and calorimetry",
        body: "The **enthalpy change ΔH** is the heat energy exchanged at constant pressure.\n- **Exothermic:** ΔH negative; heat released; surroundings get warmer.\n- **Endothermic:** ΔH positive; heat absorbed.\n\n**Standard conditions:** 298 K and 101 kPa, substances in their standard states.\n\n| Standard enthalpy change | Definition (per mole) |\n|---|---|\n| of **formation** ΔH_f | 1 mol of compound formed from its elements |\n| of **combustion** ΔH_c | 1 mol of substance burned completely in oxygen |\n| of **neutralisation** | 1 mol of water formed by acid + alkali |\n\nΔH_f of an element in its standard state is **zero**.\n\n**Calorimetry:** q = mcΔT (c of water = 4.18 J g⁻¹ K⁻¹), then ΔH = −q ÷ n.\n\n**Example:** 50.0 cm³ of 1.00 mol dm⁻³ HCl + 50.0 cm³ of 1.00 mol dm⁻³ NaOH; temperature rises 6.8 °C.\nq = 100 × 4.18 × 6.8 = 2842 J; n(H₂O) = 0.0500 mol.\nΔH = −2842 ÷ 0.0500 = **−56.8 kJ mol⁻¹**.\n\nResults are usually less exothermic than data-book values due to **heat loss** to the surroundings."
      },
      {
        title: "Hess's law and bond energies",
        body: "**Hess's law:** the enthalpy change of a reaction is **independent of the route** taken, as long as the start and end are the same.\n\n**Using combustion data** (to find ΔH_f of methane):\nΔH_c: C = −394, H₂ = −286, CH₄ = −890 kJ mol⁻¹.\nC + 2H₂ → CH₄. Both sides burn to the same products (CO₂ + 2H₂O), so\nΔH_f = [−394 + 2(−286)] − (−890) = **−76 kJ mol⁻¹** with these data.\n\n**Rule of thumb:** ΔH_r = Σ ΔH_c(reactants) − Σ ΔH_c(products), or ΔH_r = Σ ΔH_f(products) − Σ ΔH_f(reactants).\n\n**Bond energy:** the energy needed to break one mole of a bond in gaseous molecules. Breaking bonds is **endothermic**; making bonds is **exothermic**.\n\n**ΔH = Σ(bonds broken) − Σ(bonds made)**\n\nExample: H₂ + Cl₂ → 2HCl, with H–H 436, Cl–Cl 242, H–Cl 431 kJ mol⁻¹.\nΔH = (436 + 242) − 2(431) = 678 − 862 = **−184 kJ mol⁻¹**.\n\nBond-energy answers are approximate because they use **average** bond energies."
      }
    ],
    facts: [
      {
        name: "Standard conditions",
        note: "298 K and 101 kPa; ΔH_f of an element in its standard state is zero."
      },
      {
        name: "Calorimetry",
        note: "q = mcΔT; ΔH = −q/n; c(water) = 4.18 J g⁻¹ K⁻¹."
      },
      {
        name: "Hess's law",
        note: "The enthalpy change is independent of the route taken."
      },
      {
        name: "Bond energies",
        note: "ΔH = Σ bonds broken − Σ bonds made; uses average values, so approximate."
      }
    ],
    quiz: [
      {
        q: "A fuel heats 200 g of water by 15 °C. Heat transferred to the water?",
        options: [
          "12.5 kJ",
          "3.0 kJ",
          "62.7 kJ",
          "1.25 kJ"
        ],
        answer: 0,
        why: "q = 200 × 4.18 × 15 = 12 540 J ≈ 12.5 kJ."
      },
      {
        q: "The standard enthalpy change of formation of oxygen gas is:",
        options: [
          "always negative",
          "always positive",
          "zero",
          "equal to its bond energy"
        ],
        answer: 2,
        why: "Elements in their standard states have ΔH_f = 0 by definition."
      },
      {
        q: "Bond energies (kJ mol⁻¹): H–H 436, I–I 151, H–I 299. ΔH for H₂ + I₂ → 2HI?",
        options: [
          "+11 kJ mol⁻¹",
          "−299 kJ mol⁻¹",
          "+288 kJ mol⁻¹",
          "−11 kJ mol⁻¹"
        ],
        answer: 3,
        why: "(436 + 151) − 2 × 299 = 587 − 598 = −11 kJ mol⁻¹."
      },
      {
        q: "For an endothermic reaction:",
        options: [
          "ΔH is negative",
          "ΔH is positive",
          "the surroundings get warmer",
          "bond making releases more energy than bond breaking uses"
        ],
        answer: 1,
        why: "Heat is taken in from the surroundings, so ΔH > 0."
      }
    ],
    written: {
      prompt: "Use the standard enthalpy changes of combustion below to calculate the standard enthalpy change of formation of ethanol, 2C(s) + 3H₂(g) + ½O₂(g) → C₂H₅OH(l). Draw or describe the Hess cycle. ΔH_c (kJ mol⁻¹): C(s) −394; H₂(g) −286; C₂H₅OH(l) −1367.",
      outline: "Cycle: elements → ethanol (ΔH_f); both elements and ethanol → 2CO₂ + 3H₂O. ΔH_f = [2(−394) + 3(−286)] − (−1367) = (−788 − 858) + 1367 = −279 kJ mol⁻¹. Marks: correct cycle with arrows, correct multiples, sign and units."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "redox-as",
    grade: 12,
    title: "Redox and oxidation numbers",
    summary: "Assigning oxidation numbers, identifying oxidation and reduction, writing and combining half-equations, and redox titrations.",
    sections: [
      {
        title: "Oxidation numbers",
        body: "**Oxidation** is loss of electrons or **increase** in oxidation number. **Reduction** is gain of electrons or **decrease** in oxidation number. (**OIL RIG**.)\n\n**Rules for oxidation numbers:**\n1. An uncombined element: **0**.\n2. A simple ion: its charge (Na⁺ = +1, Cl⁻ = −1).\n3. In a compound the numbers add to **0**; in an ion they add to the ion's charge.\n4. O is usually **−2** (−1 in peroxides); H is usually **+1** (−1 in metal hydrides); F is always −1.\n\n**Examples:**\n- S in H₂SO₄: 2(+1) + S + 4(−2) = 0 → **S = +6**\n- Mn in MnO₄⁻: Mn + 4(−2) = −1 → **Mn = +7**\n- Cr in Cr₂O₇²⁻: 2Cr − 14 = −2 → **Cr = +6**\n\n**Naming:** Roman numerals give the oxidation number: Fe₂O₃ is **iron(III) oxide**; FeSO₄ is iron(II) sulfate.\n\nAn **oxidising agent** is itself reduced; a **reducing agent** is itself oxidised.\n\n**Disproportionation:** the same element is both oxidised and reduced.\nCl₂ + 2NaOH → NaCl + NaClO + H₂O: Cl goes from 0 to −1 and to +1."
      },
      {
        title: "Half-equations and redox titrations",
        body: "**Balancing a half-equation in acid:**\n1. Balance the main atom.\n2. Add **H₂O** to balance O.\n3. Add **H⁺** to balance H.\n4. Add **electrons** to balance charge.\n\nMnO₄⁻ → Mn²⁺ becomes **MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O**.\n\n**Combining:** multiply so electrons cancel. With Fe²⁺ → Fe³⁺ + e⁻ (×5):\n**MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺**\n\n**Redox titration:** purple MnO₄⁻ turns colourless as it reacts, so it acts as its own indicator: the end point is the first **permanent pale pink**.\n\n**Example:** 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄ reacts with 25.0 cm³ of Fe²⁺ solution.\nn(MnO₄⁻) = 0.0200 × 0.0200 = 4.00 × 10⁻⁴ mol\nn(Fe²⁺) = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol\nc(Fe²⁺) = 2.00 × 10⁻³ ÷ 0.0250 = **0.0800 mol dm⁻³**.\n\nThe 1 : 5 ratio comes straight from the balanced equation, so always write it first."
      }
    ],
    facts: [
      {
        name: "OIL RIG",
        note: "Oxidation is loss of electrons (oxidation number increases); reduction is gain (oxidation number decreases)."
      },
      {
        name: "Oxidation number rules",
        note: "Element 0; ion = charge; sum = 0 in a compound or the charge of an ion; O usually −2, H usually +1, F −1."
      },
      {
        name: "Manganate(VII) half-equation",
        note: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O."
      },
      {
        name: "Disproportionation",
        note: "The same element is oxidised and reduced in one reaction."
      }
    ],
    quiz: [
      {
        q: "The oxidation number of S in H₂SO₄ is:",
        options: [
          "+4",
          "−2",
          "+6",
          "+2"
        ],
        answer: 2,
        why: "2(+1) + S + 4(−2) = 0 gives S = +6."
      },
      {
        q: "The oxidation number of Cr in Cr₂O₇²⁻ is:",
        options: [
          "+6",
          "+7",
          "+3",
          "+12"
        ],
        answer: 0,
        why: "2Cr + 7(−2) = −2, so 2Cr = +12 and Cr = +6."
      },
      {
        q: "In Zn + Cu²⁺ → Zn²⁺ + Cu, the oxidising agent is:",
        options: [
          "Zn",
          "Zn²⁺",
          "Cu",
          "Cu²⁺"
        ],
        answer: 3,
        why: "Cu²⁺ gains electrons (is reduced), so it oxidises the zinc."
      },
      {
        q: "The systematic name of Fe₂O₃ is:",
        options: [
          "iron(II) oxide",
          "iron(III) oxide",
          "iron(VI) oxide",
          "di-iron oxide"
        ],
        answer: 1,
        why: "2Fe + 3(−2) = 0, so each Fe is +3."
      }
    ],
    written: {
      prompt: "Mila titrates 25.0 cm³ of an iron(II) sulfate solution with 0.0200 mol dm⁻³ acidified potassium manganate(VII). The end point is reached after 20.0 cm³. (a) Write the two half-equations and the overall ionic equation. (b) State the colour change at the end point. (c) Calculate the concentration of Fe²⁺ in the solution.",
      outline: "(a) MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; Fe²⁺ → Fe³⁺ + e⁻; overall MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. (b) Colourless to permanent pale pink. (c) n(MnO₄⁻) = 4.00 × 10⁻⁴ mol; n(Fe²⁺) = 2.00 × 10⁻³ mol; c = 2.00 × 10⁻³ ÷ 0.0250 = 0.0800 mol dm⁻³."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "equilibrium",
    grade: 12,
    title: "Chemical equilibrium",
    summary: "Dynamic equilibrium, Le Chatelier's principle, and the equilibrium constant Kc.",
    sections: [
      {
        title: "Dynamic equilibrium",
        body: "In a **reversible reaction** in a **closed system**, equilibrium is reached when the **forward and reverse rates are equal**. Concentrations stay constant, but both reactions continue: it is **dynamic**.\n\n**Le Chatelier's principle**: if a condition changes, the position of equilibrium shifts to **oppose** the change.\n- Add reactant → shifts **right**.\n- Increase pressure → shifts to the side with **fewer gas moles**.\n- Increase temperature → shifts in the **endothermic** direction.\n- A **catalyst** does **not** shift the position; it reaches equilibrium faster."
      },
      {
        title: "The equilibrium constant",
        body: "For aA + bB ⇌ cC + dD:\n\n**Kc = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ**\n\nSquare brackets mean concentration in mol dm⁻³. Kc changes **only with temperature**.\n\n**Haber process**: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure favours ammonia (4 gas moles → 2). A compromise temperature of about **450 °C** gives a reasonable rate, with an **iron catalyst** at about **200 atm**."
      }
    ],
    facts: [
      {
        name: "Dynamic equilibrium",
        note: "Forward and reverse rates equal; concentrations constant; closed system."
      },
      {
        name: "Le Chatelier's principle",
        note: "Equilibrium shifts to oppose a change in conditions."
      },
      {
        name: "Kc",
        note: "Products over reactants, each raised to its coefficient; depends only on temperature."
      }
    ],
    quiz: [
      {
        q: "At dynamic equilibrium:",
        options: [
          "reactions stop",
          "forward rate = reverse rate",
          "all reactants are used",
          "only products remain"
        ],
        answer: 1,
        why: "Both continue at equal rates."
      },
      {
        q: "Effect of a catalyst on equilibrium position:",
        options: [
          "shifts right",
          "shifts left",
          "no effect",
          "doubles Kc"
        ],
        answer: 2,
        why: "It speeds both directions equally."
      },
      {
        q: "2SO₂ + O₂ ⇌ 2SO₃. Increasing pressure shifts it:",
        options: [
          "left",
          "right",
          "nowhere",
          "it stops"
        ],
        answer: 1,
        why: "3 gas moles → 2: fewer on the right."
      },
      {
        q: "Kc changes with:",
        options: [
          "pressure",
          "concentration",
          "temperature",
          "catalyst"
        ],
        answer: 2,
        why: "Only temperature changes Kc."
      }
    ],
    written: {
      prompt: "Explain the conditions chosen for the Haber process (N₂ + 3H₂ ⇌ 2NH₃, ΔH negative) in terms of yield, rate and cost, using Le Chatelier's principle.",
      outline: "High pressure: fewer gas moles on right → higher yield, faster rate; limited by cost/safety (≈200 atm). Low temperature favours exothermic forward reaction (yield) but slow; compromise ≈450 °C. Iron catalyst increases rate, no effect on yield. Unreacted gases recycled."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "kinetics",
    grade: 12,
    title: "Reaction kinetics",
    summary: "Collision theory, factors affecting rate, the Boltzmann distribution and catalysts.",
    sections: [
      {
        title: "Collision theory",
        body: "Particles react only when they **collide** with energy at least equal to the **activation energy (Ea)** and in the right orientation.\n\nRate increases with:\n- **Concentration / pressure**: more frequent collisions.\n- **Surface area**: more particles exposed.\n- **Temperature**: faster particles, more frequent collisions, and a **much larger fraction** with energy ≥ Ea.\n- **Catalyst**: an alternative pathway with **lower Ea**."
      },
      {
        title: "The Boltzmann distribution",
        body: "The **Boltzmann distribution** shows how many molecules have each energy. The area under the curve to the right of Ea is the fraction that can react.\n\nAt a **higher temperature** the curve flattens and shifts right; the peak is lower; the area beyond Ea is larger. The total area (number of molecules) is the same.\n\nA **catalyst** moves Ea to the **left**, so more molecules have enough energy, at the same temperature.\n\n**Rate equation** (A Level): rate = k[A]ᵐ[B]ⁿ, where m and n are the **orders**, found by experiment."
      }
    ],
    facts: [
      {
        name: "Activation energy",
        note: "The minimum energy colliding particles need to react."
      },
      {
        name: "Effect of temperature",
        note: "More frequent collisions and a larger fraction of molecules with energy ≥ Ea."
      },
      {
        name: "Catalyst",
        note: "Provides a pathway with lower activation energy; not used up."
      }
    ],
    quiz: [
      {
        q: "A catalyst works by:",
        options: [
          "raising temperature",
          "lowering activation energy",
          "adding reactant",
          "raising Ea"
        ],
        answer: 1,
        why: "Alternative route with lower Ea."
      },
      {
        q: "Powdered marble reacts faster than lumps because of:",
        options: [
          "higher temperature",
          "larger surface area",
          "catalyst",
          "lower pressure"
        ],
        answer: 1,
        why: "More surface exposed."
      },
      {
        q: "On a Boltzmann curve at higher T, the peak:",
        options: [
          "is higher and further left",
          "is lower and further right",
          "does not change",
          "disappears"
        ],
        answer: 1,
        why: "Energies spread to higher values."
      },
      {
        q: "If rate = k[A]², doubling [A] multiplies the rate by:",
        options: [
          "2",
          "4",
          "8",
          "1"
        ],
        answer: 1,
        why: "2² = 4."
      }
    ],
    written: {
      prompt: "Using a sketch of the Boltzmann distribution, explain why a 10 °C rise in temperature can roughly double the rate of a reaction, while a catalyst increases the rate without heating.",
      outline: "Sketch axes (number of molecules vs energy), Ea marked. Higher T: curve flatter, shifted right, same area; area beyond Ea much larger → many more successful collisions. Catalyst: Ea moves left on the same curve → larger fraction ≥ Ea."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "periodicity",
    grade: 12,
    title: "Periodicity, Group 2 and Group 17",
    summary: "Trends across Period 3 and the behaviour of its oxides, the reactions and trends of the Group 2 metals, and the halogens and halides.",
    sections: [
      {
        title: "Period 3 trends",
        body: "Across Period 3 (Na to Ar):\n- **Atomic radius decreases:** more protons pull the same shells closer.\n- **First ionisation energy** generally **increases**.\n- **Electronegativity increases** (Na to Cl).\n- **Melting point** rises from Na to Si, then falls sharply:\n\n| Na, Mg, Al | Si | P₄, S₈, Cl₂, Ar |\n|---|---|---|\n| giant metallic: stronger metallic bonding as more delocalised electrons | giant covalent: highest m.p. | simple molecular: weak London forces |\n\n**Oxides** move from basic to acidic:\n\n| Oxide | Nature | With water |\n|---|---|---|\n| Na₂O | basic, ionic | NaOH, pH about 13–14 |\n| MgO | basic, ionic | slightly alkaline, pH about 9 |\n| Al₂O₃ | **amphoteric** | insoluble |\n| SiO₂ | acidic, giant covalent | insoluble; reacts with hot conc. NaOH |\n| P₄O₁₀, SO₂, SO₃ | acidic, simple molecular | acid solutions, pH about 1–2 |\n\nAl₂O₃ reacts with both acids and alkalis: that is what **amphoteric** means."
      },
      {
        title: "Group 2",
        body: "The Group 2 metals (Be to Ba) each lose **two electrons** to form M²⁺ ions. Going down the group, atoms get larger and ionisation energies fall, so **reactivity increases**.\n\n**With water:**\n- Mg reacts very slowly with cold water but burns in **steam**: Mg + H₂O → MgO + H₂\n- Ca reacts steadily with cold water: Ca + 2H₂O → Ca(OH)₂ + H₂\n- Sr and Ba react faster still.\n\n**Trends in compounds:**\n\n| Property | Down the group |\n|---|---|\n| solubility of hydroxides | **increases** (Mg(OH)₂ sparingly soluble, Ba(OH)₂ quite soluble) |\n| solubility of sulfates | **decreases** (BaSO₄ insoluble) |\n| thermal stability of carbonates and nitrates | **increases** |\n\nThermal stability rises because larger cations **polarise** the carbonate ion less. CaCO₃ → CaO + CO₂ on strong heating.\n\n**Uses:** Ca(OH)₂ (slaked lime) neutralises acidic soil; CaCO₃ in limestone is used for building and to make cement. Barium sulfate is the basis of the test for sulfate ions: a **white precipitate** with Ba²⁺(aq)."
      },
      {
        title: "Group 17: the halogens",
        body: "| Halogen | State at room temperature | Colour |\n|---|---|---|\n| Cl₂ | gas | pale green |\n| Br₂ | liquid | red-brown |\n| I₂ | solid | grey-black (purple vapour) |\n\n**Volatility decreases** down the group: more electrons, stronger London forces.\n\n**Oxidising power decreases** down the group: atoms are larger and more shielded, so they attract an extra electron less strongly. A halogen **displaces** a halide below it:\nCl₂ + 2Br⁻ → 2Cl⁻ + Br₂ (solution turns orange)\nCl₂ + 2I⁻ → 2Cl⁻ + I₂ (solution turns brown)\n\n**H–X bond strength** decreases down the group, so the hydrogen halides become **less thermally stable**: HI decomposes on a hot wire, HCl does not.\n\n**Testing halides** with acidified AgNO₃(aq), then NH₃(aq):\n\n| Halide | Precipitate | Dilute NH₃ | Conc. NH₃ |\n|---|---|---|---|\n| Cl⁻ | white AgCl | dissolves | dissolves |\n| Br⁻ | cream AgBr | no | dissolves |\n| I⁻ | yellow AgI | no | no |\n\n**Chlorine** is used to kill bacteria in drinking water: Cl₂ + H₂O ⇌ HCl + HClO, a disproportionation."
      }
    ],
    facts: [
      {
        name: "Period 3 oxides",
        note: "Na₂O and MgO basic; Al₂O₃ amphoteric; SiO₂, P₄O₁₀, SO₂, SO₃ acidic."
      },
      {
        name: "Group 2 trends",
        note: "Reactivity and hydroxide solubility increase down the group; sulfate solubility decreases; carbonate thermal stability increases."
      },
      {
        name: "Halogen oxidising power",
        note: "Decreases down Group 17; a halogen displaces halide ions below it."
      },
      {
        name: "Silver halides",
        note: "AgCl white (dissolves in dilute NH₃); AgBr cream (dissolves in conc. NH₃); AgI yellow (insoluble in NH₃)."
      }
    ],
    quiz: [
      {
        q: "Which Period 3 oxide is amphoteric?",
        options: [
          "MgO",
          "SO₃",
          "Al₂O₃",
          "Na₂O"
        ],
        answer: 2,
        why: "Al₂O₃ reacts with both acids and alkalis."
      },
      {
        q: "Down Group 2, the thermal stability of the carbonates:",
        options: [
          "increases",
          "decreases",
          "stays the same",
          "first increases then decreases"
        ],
        answer: 0,
        why: "Larger cations polarise the carbonate ion less, so it is harder to decompose."
      },
      {
        q: "A halide gives a cream precipitate with acidified AgNO₃ that dissolves only in concentrated ammonia. It is:",
        options: [
          "chloride",
          "iodide",
          "fluoride",
          "bromide"
        ],
        answer: 3,
        why: "AgBr is cream and dissolves in concentrated, not dilute, NH₃."
      },
      {
        q: "Which is the strongest oxidising agent?",
        options: [
          "I₂",
          "Cl₂",
          "Br₂",
          "They are all equal"
        ],
        answer: 1,
        why: "Oxidising power decreases down Group 17, so chlorine is strongest of these."
      }
    ],
    written: {
      prompt: "Leena adds chlorine water to separate solutions of potassium bromide and potassium iodide. (a) Describe what she sees in each tube. (b) Write ionic equations for both reactions. (c) Explain, in terms of atomic structure, why the oxidising power of the halogens decreases down the group. (d) Predict whether bromine water reacts with potassium chloride, with a reason.",
      outline: "(a) KBr: colourless to orange/yellow; KI: colourless to brown. (b) Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂; Cl₂ + 2I⁻ → 2Cl⁻ + I₂. (c) Down the group atoms are larger with more shielding, so the nucleus attracts an incoming electron less strongly; less able to gain electrons. (d) No reaction: bromine is a weaker oxidising agent than chlorine, so it cannot oxidise Cl⁻."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "organic-as",
    grade: 12,
    title: "Organic chemistry: hydrocarbons and halogenoalkanes",
    summary: "Naming and isomerism, free-radical substitution of alkanes, electrophilic addition to alkenes, and the substitution and elimination reactions of halogenoalkanes.",
    sections: [
      {
        title: "Basics, isomerism and alkanes",
        body: "A **homologous series** has the same functional group and general formula, with each member differing by CH₂. Alkanes are CₙH₂ₙ₊₂, alkenes CₙH₂ₙ.\n\n**Structural isomers** have the same molecular formula but different structures (chain, position or functional group). **Stereoisomers** have the same structure but a different arrangement in space:\n- **cis–trans (geometrical)** isomerism in alkenes, because there is **no rotation** about C=C\n- **optical** isomerism when a carbon has **four different groups** (a chiral centre)\n\n**Alkanes** are unreactive (strong, non-polar C–C and C–H bonds) but burn and react with halogens in **UV light** by **free-radical substitution**:\n- **Initiation:** Cl₂ → 2Cl• (UV breaks the bond homolytically)\n- **Propagation:** Cl• + CH₄ → HCl + •CH₃; •CH₃ + Cl₂ → CH₃Cl + Cl•\n- **Termination:** two radicals join, e.g. •CH₃ + •CH₃ → C₂H₆\n\nFurther substitution gives a mixture (CH₂Cl₂, CHCl₃, CCl₄), which is a drawback of the method. **Cracking** breaks long alkanes into shorter alkanes and alkenes."
      },
      {
        title: "Alkenes",
        body: "The C=C has a **π bond**: an area of high electron density that attracts **electrophiles** (electron-pair acceptors). Alkenes undergo **electrophilic addition**.\n\n| Reagent | Product from ethene |\n|---|---|\n| Br₂ | 1,2-dibromoethane (**test: orange bromine water decolourised**) |\n| HBr | bromoethane |\n| H₂O (steam, H₃PO₄ catalyst) | ethanol |\n| H₂ (Ni catalyst, heat) | ethane |\n\n**Mechanism with HBr:** the π electrons attack H of the polar H–Br; Br⁻ leaves; a **carbocation** forms; Br⁻ then bonds to it.\n\n**Unsymmetrical alkenes:** propene + HBr gives mostly **2-bromopropane**, because the **secondary carbocation** is more stable than the primary one. Alkyl groups push electron density towards the positive carbon.\n\n**Oxidation with KMnO₄:** cold, dilute acidified KMnO₄ turns alkenes into **diols** (purple → colourless); hot, concentrated KMnO₄ splits the C=C.\n\n**Addition polymerisation:** many ethene molecules → poly(ethene). Polyalkenes are unreactive and **non-biodegradable**, which causes litter problems on beaches; burning them can release toxic gases."
      },
      {
        title: "Halogenoalkanes",
        body: "The C–X bond is polar (Cδ+), so **nucleophiles** (electron-pair donors) attack the carbon: **nucleophilic substitution**.\n\n| Reagent and conditions | Product from bromoethane |\n|---|---|\n| NaOH(aq), heat under reflux | ethanol |\n| KCN in ethanol, heat | propanenitrile (adds a carbon) |\n| excess NH₃ in ethanol, heat in a sealed tube | ethylamine |\n\n**Mechanisms:**\n- **S_N2** (mainly primary): one step; OH⁻ attacks as Br⁻ leaves.\n- **S_N1** (mainly tertiary): C–Br breaks first to form a stable tertiary carbocation, then OH⁻ attacks.\n\n**Rate depends on bond strength:** C–I < C–Br < C–Cl in strength, so **iodoalkanes react fastest**. Bond strength matters more than polarity here.\n\n**Elimination:** with **NaOH in ethanol**, heated, an alkene forms instead: CH₃CHBrCH₃ + OH⁻ → CH₂=CHCH₃ + H₂O + Br⁻.\n\nSame reagent, different solvent: **aqueous → substitution; ethanolic → elimination**.\n\nCFCs are very unreactive, which made them useful as refrigerants, but in the upper atmosphere UV light breaks C–Cl bonds and the chlorine radicals destroy ozone."
      }
    ],
    facts: [
      {
        name: "Free-radical substitution",
        note: "Alkane + halogen in UV: initiation, propagation, termination."
      },
      {
        name: "Electrophilic addition",
        note: "Alkenes add Br₂, HBr, H₂O, H₂ across C=C; bromine water decolourised is the test for C=C."
      },
      {
        name: "Carbocation stability",
        note: "Tertiary > secondary > primary; decides the major product with unsymmetrical alkenes."
      },
      {
        name: "Nucleophilic substitution",
        note: "Halogenoalkane + OH⁻(aq) → alcohol; + CN⁻ → nitrile; + NH₃ → amine. S_N1 tertiary, S_N2 primary."
      },
      {
        name: "Elimination",
        note: "Halogenoalkane + NaOH in ethanol, heat → alkene."
      }
    ],
    quiz: [
      {
        q: "The test for a C=C double bond is:",
        options: [
          "limewater turns milky",
          "orange bromine water is decolourised",
          "it burns with a yellow flame",
          "blue litmus turns red"
        ],
        answer: 1,
        why: "Br₂ adds across the C=C, so the orange colour disappears."
      },
      {
        q: "The mechanism of methane reacting with chlorine in UV light is:",
        options: [
          "electrophilic addition",
          "nucleophilic substitution",
          "free-radical substitution",
          "elimination"
        ],
        answer: 2,
        why: "UV light splits Cl₂ into radicals, which substitute H atoms."
      },
      {
        q: "Bromoethane is heated under reflux with NaOH(aq). The organic product is:",
        options: [
          "ethanol",
          "ethene",
          "ethane",
          "ethanoic acid"
        ],
        answer: 0,
        why: "Aqueous hydroxide gives nucleophilic substitution: OH replaces Br."
      },
      {
        q: "Which halogenoalkane is hydrolysed fastest?",
        options: [
          "1-chlorobutane",
          "1-fluorobutane",
          "1-bromobutane",
          "1-iodobutane"
        ],
        answer: 3,
        why: "C–I is the weakest carbon–halogen bond, so it breaks most easily."
      }
    ],
    written: {
      prompt: "(a) Propene reacts with hydrogen bromide. Name the major product and explain why it is the major product. (b) Describe the mechanism, naming its type. (c) State the reagent and conditions to turn your product from (a) back into propene, and name this type of reaction.",
      outline: "(a) 2-bromopropane; formed via the secondary carbocation, which is more stable than the primary one because two alkyl groups donate electron density. (b) Electrophilic addition: π electrons attack Hδ+ of HBr, H–Br breaks heterolytically giving Br⁻; secondary carbocation forms; Br⁻ lone pair attacks the positive carbon. (c) NaOH (or KOH) dissolved in ethanol, heat; elimination."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "analysis-as",
    grade: 12,
    title: "Infrared spectroscopy and mass spectrometry",
    summary: "Identifying functional groups from infrared absorptions and using mass spectra to find relative atomic masses, molecular masses and structural clues.",
    sections: [
      {
        title: "Infrared spectroscopy",
        body: "Covalent bonds **vibrate** (stretch and bend). Each bond absorbs infrared radiation at characteristic **wavenumbers** (cm⁻¹). An IR spectrum shows % transmittance against wavenumber; absorptions appear as dips.\n\n**Key absorptions** (approximate; use the ranges in your data booklet):\n\n| Bond | Wavenumber / cm⁻¹ | Appearance |\n|---|---|---|\n| O–H (alcohol) | 3200–3600 | broad |\n| O–H (carboxylic acid) | 2500–3000 | very broad |\n| N–H | 3300–3500 | medium |\n| C–H | 2850–2950 | sharp |\n| C=O | 1680–1750 | strong, sharp |\n| C–O | 1040–1300 | strong |\n\nThe region below about **1500 cm⁻¹** is the **fingerprint region**: a complex pattern unique to each compound, matched against a database.\n\n**Reading a spectrum:**\n- broad 3200–3600, no C=O → **alcohol**\n- strong C=O, no O–H → **aldehyde or ketone** (or ester)\n- very broad 2500–3000 **and** C=O → **carboxylic acid**\n\nCarbon dioxide, methane and water vapour absorb IR, which is how they act as greenhouse gases."
      },
      {
        title: "Mass spectrometry",
        body: "A mass spectrometer ionises a sample and separates the ions by **mass-to-charge ratio (m/z)**.\n\n**Relative atomic mass from isotopes:**\nBoron: 19.9% ¹⁰B and 80.1% ¹¹B.\nAᵣ = (10 × 19.9 + 11 × 80.1) ÷ 100 = **10.8**.\n\n**Molecular ion (M⁺):** the peak with the highest m/z (ignoring small isotope peaks) gives the **Mᵣ** of the compound.\n\n**Isotope patterns:**\n- one **Cl** atom: M and **M+2** peaks in ratio **3 : 1** (³⁵Cl : ³⁷Cl)\n- one **Br** atom: M and M+2 in ratio **1 : 1** (⁷⁹Br : ⁸¹Br)\n- the small **M+1** peak comes from ¹³C; number of carbons ≈ 100 × (M+1 height) ÷ (1.1 × M height)\n\n**Fragmentation:** the molecular ion breaks into fragments. Common ones:\n\n| m/z | Fragment |\n|---|---|\n| 15 | CH₃⁺ |\n| 29 | C₂H₅⁺ |\n| 43 | C₃H₇⁺ or CH₃CO⁺ |\n| 45 | COOH⁺ |\n\nCombine the Mᵣ from mass spectrometry with the functional groups from IR to identify an unknown."
      }
    ],
    facts: [
      {
        name: "Infrared absorptions",
        note: "Alcohol O–H 3200–3600 broad; acid O–H 2500–3000 very broad; C=O 1680–1750; C–O 1040–1300 cm⁻¹ (approximate)."
      },
      {
        name: "Fingerprint region",
        note: "Below about 1500 cm⁻¹; unique pattern used to identify a compound by comparison."
      },
      {
        name: "Molecular ion",
        note: "The M⁺ peak at highest m/z (apart from isotope peaks) gives Mᵣ."
      },
      {
        name: "Halogen isotope patterns",
        note: "One Cl: M : M+2 = 3 : 1. One Br: M : M+2 = 1 : 1."
      }
    ],
    quiz: [
      {
        q: "A compound has M⁺ at m/z 46, a broad IR absorption at 3200–3600 cm⁻¹ and no C=O absorption. It is:",
        options: [
          "ethanol",
          "methanoic acid",
          "propane",
          "ethanal"
        ],
        answer: 0,
        why: "Mᵣ 46 with an alcohol O–H and no C=O fits ethanol; methanoic acid would show C=O."
      },
      {
        q: "Peaks at M and M+2 in a 3 : 1 ratio show the molecule contains:",
        options: [
          "one bromine atom",
          "two chlorine atoms",
          "one chlorine atom",
          "one carbon-13 atom"
        ],
        answer: 2,
        why: "³⁵Cl and ³⁷Cl occur in about a 3 : 1 ratio."
      },
      {
        q: "The IR region below about 1500 cm⁻¹ is called the:",
        options: [
          "molecular ion region",
          "base peak",
          "functional group zone",
          "fingerprint region"
        ],
        answer: 3,
        why: "Its complex pattern is unique to each compound."
      },
      {
        q: "An element is 90% mass 20 and 10% mass 22. Its Aᵣ is:",
        options: [
          "21.0",
          "20.2",
          "20.8",
          "22.0"
        ],
        answer: 1,
        why: "(20 × 90 + 22 × 10) ÷ 100 = 20.2."
      }
    ],
    written: {
      prompt: "Compound X contains only C, H and O. Its mass spectrum has a molecular ion peak at m/z 74 and fragment peaks at m/z 29 and 45. Its infrared spectrum shows a very broad absorption from 2500 to 3000 cm⁻¹ and a strong absorption at about 1710 cm⁻¹. Identify X, explaining how each piece of evidence supports your answer.",
      outline: "X is propanoic acid, CH₃CH₂COOH. Mᵣ = 3(12) + 6(1) + 2(16) = 74 matches M⁺. Very broad 2500–3000 cm⁻¹: O–H of a carboxylic acid. 1710 cm⁻¹: C=O. m/z 29 = C₂H₅⁺; m/z 45 = COOH⁺, the two halves of the molecule."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "revision-as-chemistry",
    grade: 12,
    title: "AS revision",
    summary: "A structured review of AS chemistry, a mixed calculation linking moles and energetics, and the exam habits that earn marks.",
    sections: [
      {
        title: "Topic checklist",
        body: "| Area | Must be able to |\n|---|---|\n| Atoms | write configurations (incl. ions, Cr, Cu); explain ionisation energy trends |\n| Moles | n = m/M, n = cV, 24.0 dm³, empirical formula, limiting reagent, % yield |\n| Bonding | VSEPR shapes and angles; σ/π; explain boiling points with intermolecular forces |\n| Gases | pV = nRT in SI units; deviations from ideal |\n| Energetics | q = mcΔT, Hess cycles, bond energies |\n| Redox | oxidation numbers, half-equations, titrations |\n| Equilibrium and kinetics | Le Chatelier, Kc, Boltzmann distribution, catalysts |\n| Inorganic | Period 3, Group 2, Group 17 trends and tests |\n| Organic | mechanisms with curly arrows; reagents and conditions |\n| Analysis | IR absorptions; mass spectra |\n\n**Make a reactions map:** one page linking alkanes, alkenes, halogenoalkanes, alcohols and nitriles with reagents and conditions on each arrow. Redraw it from memory until it is perfect."
      },
      {
        title: "Mixed problem: moles meet energetics",
        body: "**Propane burns in a camping stove.** C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. ΔH_c(propane) = −2220 kJ mol⁻¹.\n\n**(a) Moles:** 11.0 g propane (Mᵣ = 44.0) = **0.250 mol**.\n\n**(b) CO₂ volume:** 3 × 0.250 = 0.750 mol → 0.750 × 24.0 = **18.0 dm³** at r.t.p.\n\n**(c) Energy released:** 0.250 × 2220 = **555 kJ**.\n\n**(d) Water heated:** if 40% of this heats water from 25 °C to 100 °C:\nq = 0.40 × 555 000 = 222 000 J; m = q ÷ (cΔT) = 222 000 ÷ (4.18 × 75) ≈ **708 g** of water.\n\n**(e) With chlorine in UV light**, propane undergoes free-radical substitution; a propagation step is Cl• + C₃H₈ → HCl + •C₃H₇.\n\nOne context, four topics: a typical structured question."
      },
      {
        title: "Exam technique",
        body: "- **Significant figures:** match the data, usually 3 s.f.; do not round in the middle of a calculation.\n- **Units:** kJ mol⁻¹, mol dm⁻³, dm³; convert cm³ to dm³ by dividing by 1000.\n- **Signs:** ΔH must have a + or − sign.\n- **Mechanisms:** curly arrows start from a **lone pair or a bond** and point to an atom; show partial charges, lone pairs and the intermediate.\n- **Conditions:** give reagent **and** conditions (e.g. 'NaOH(aq), heat under reflux').\n- **Observations:** say what you **see** (colour change, precipitate colour, effervescence), not what forms.\n- **Explain trends** with the right particles: atoms and electrons for ionisation energies; intermolecular forces for simple molecular boiling points.\n- **Practical paper:** record burette readings to ±0.05 cm³, use concordant titres (within 0.10 cm³), and calculate percentage errors."
      }
    ],
    facts: [
      {
        name: "Key amounts",
        note: "n = m/M; n = cV (V in dm³); gas 24.0 dm³ mol⁻¹ at r.t.p."
      },
      {
        name: "Energy from a reaction",
        note: "Energy released = moles × |ΔH|; q = mcΔT."
      },
      {
        name: "Curly arrows",
        note: "Start from a lone pair or bond; end at an atom or bond; show the movement of an electron pair."
      },
      {
        name: "Concordant titres",
        note: "Titres within 0.10 cm³ of each other; average these for the result."
      }
    ],
    quiz: [
      {
        q: "How many moles are in 50.0 cm³ of 0.500 mol dm⁻³ solution?",
        options: [
          "0.0250 mol",
          "25.0 mol",
          "0.100 mol",
          "2.50 mol"
        ],
        answer: 0,
        why: "0.500 × 0.0500 = 0.0250 mol."
      },
      {
        q: "The shape of BF₃ is:",
        options: [
          "pyramidal",
          "tetrahedral",
          "trigonal planar",
          "bent"
        ],
        answer: 2,
        why: "Three bonding pairs, no lone pairs on B: trigonal planar, 120°."
      },
      {
        q: "The oxidation number of N in NO₃⁻ is:",
        options: [
          "+3",
          "−3",
          "+6",
          "+5"
        ],
        answer: 3,
        why: "N + 3(−2) = −1, so N = +5."
      },
      {
        q: "A catalyst increases the rate of a reaction by:",
        options: [
          "raising the temperature",
          "providing a route with lower activation energy",
          "making ΔH more negative",
          "shifting the equilibrium to the right"
        ],
        answer: 1,
        why: "More particles then have energy above the lower activation energy; ΔH and the equilibrium position are unchanged."
      }
    ],
    written: {
      prompt: "Jean burns 11.0 g of propane, C₃H₈, completely. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O; ΔH_c = −2220 kJ mol⁻¹. (a) Calculate the moles of propane. (b) Calculate the volume of CO₂ formed at r.t.p. (c) Calculate the energy released. (d) Name the mechanism by which propane reacts with chlorine in UV light and write one propagation step.",
      outline: "(a) 11.0 ÷ 44.0 = 0.250 mol. (b) 0.750 mol CO₂ × 24.0 = 18.0 dm³. (c) 0.250 × 2220 = 555 kJ released. (d) Free-radical substitution; e.g. Cl• + C₃H₈ → HCl + •C₃H₇ or •C₃H₇ + Cl₂ → C₃H₇Cl + Cl•."
    },
    cards: [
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
      ]
    ]
  }
];
