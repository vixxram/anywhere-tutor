import type { HsLesson } from "../types";

// Grade 9 science: the full year, one lesson per unit of the year plan, in order.

export const g9Science: HsLesson[] = [
  {
    id: "genetics-g9",
    grade: 9,
    title: "Variation, inheritance and DNA",
    summary: "Why living things differ, how DNA, genes and chromosomes carry inherited information, and how to predict simple inheritance.",
    sections: [
      {
        title: "Variation",
        body: "**Variation** is the differences between individuals of the same species.\n\n- **Genetic (inherited) variation**: passed on from parents, e.g. blood group, natural eye colour, attached or free earlobes.\n- **Environmental variation**: caused by surroundings and lifestyle, e.g. scars, language spoken, a suntan.\n- Many features depend on **both**: height depends on genes and on diet.\n\n**Two types of variation**:\n\n| Type | Values | Example | Graph |\n|---|---|---|---|\n| **Continuous** | any value in a range | height, mass, hand span | histogram, bell-shaped curve |\n| **Discontinuous** | a few distinct groups | blood group (A, B, AB, O), tongue rolling | bar chart |\n\nVariation matters because it lets some individuals survive changes in the environment better than others: this is the basis of **natural selection**."
      },
      {
        title: "DNA, genes and inheritance",
        body: "- The **nucleus** of a cell contains **chromosomes**, long threads made of **DNA**.\n- A **gene** is a short section of DNA that carries the instructions for one characteristic (by coding for a protein).\n- Human body cells have **46 chromosomes** (23 pairs); sex cells (sperm and egg) have **23**. At fertilisation they join to give 46 again, half from each parent.\n- DNA is a **double helix**: two twisted strands joined by four bases, **A, T, C, G** (A pairs with T, C pairs with G).\n\n**Alleles** are different versions of a gene. A **dominant** allele (capital letter, **B**) shows even if only one copy is present; a **recessive** allele (**b**) shows only with two copies (**bb**).\n\n**Punnett square**: two parents **Bb × Bb**:\n\n| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nResult: 3 in 4 (75 %) show the dominant feature, 1 in 4 (25 %) the recessive one."
      }
    ],
    facts: [
      {
        name: "Gene",
        note: "A section of DNA on a chromosome that codes for one characteristic."
      },
      {
        name: "Chromosome number",
        note: "Human body cells 46 (23 pairs); sex cells 23."
      },
      {
        name: "Continuous vs discontinuous",
        note: "Continuous: any value in a range (height). Discontinuous: distinct groups (blood group)."
      },
      {
        name: "Dominant / recessive",
        note: "A dominant allele shows with one copy; a recessive allele only with two copies."
      }
    ],
    quiz: [
      {
        q: "Which is an example of discontinuous variation?",
        options: [
          "Height",
          "Body mass",
          "Blood group",
          "Hand span"
        ],
        answer: 2,
        why: "Blood group falls into a few distinct groups."
      },
      {
        q: "How many chromosomes are in a human egg cell?",
        options: [
          "23",
          "46",
          "92",
          "12"
        ],
        answer: 0,
        why: "Sex cells carry half the usual number: 23."
      },
      {
        q: "Parents Bb × bb. What fraction of children are expected to be bb?",
        options: [
          "1/4",
          "3/4",
          "0",
          "1/2"
        ],
        answer: 3,
        why: "The square gives Bb, Bb, bb, bb: 2 out of 4 = 1/2."
      },
      {
        q: "A gene is…",
        options: [
          "a whole chromosome",
          "a section of DNA",
          "a type of cell",
          "the cell nucleus"
        ],
        answer: 1,
        why: "A gene is a short section of DNA coding for one feature."
      }
    ],
    written: {
      prompt: "In pea plants, the allele for tall stems (T) is dominant over the allele for short stems (t). A tall plant (Tt) is crossed with a short plant (tt). (a) Draw a Punnett square for the cross. (b) What percentage of the offspring are expected to be short? (c) If 60 seeds grow, about how many short plants do you expect? (d) Explain why the actual number may differ slightly.",
      outline: "(a) Square with gametes T, t and t, t giving Tt, Tt, tt, tt. (b) 2 out of 4 = 50 % short. (c) 50 % of 60 = 30 short plants. (d) Fertilisation is random, so ratios are probabilities; real numbers vary by chance, especially in small samples."
    },
    cards: [
      [
        "What is DNA's shape?",
        "A double helix."
      ],
      [
        "Allele?",
        "A different version of the same gene."
      ],
      [
        "Bb × Bb: ratio dominant : recessive?",
        "3 : 1."
      ],
      [
        "Example of environmental variation?",
        "A scar, or the language you speak."
      ]
    ]
  },
  {
    id: "nervous-system",
    grade: 9,
    title: "The nervous system and senses",
    summary: "How receptors, nerves, the brain and spinal cord let us respond quickly, including reflex actions and how the eye works.",
    sections: [
      {
        title: "Stimulus to response",
        body: "The **nervous system** carries fast electrical messages called **impulses**.\n\n**The pathway**: **stimulus → receptor → sensory neurone → central nervous system (CNS) → motor neurone → effector → response**.\n\n- **Receptors** detect stimuli: light (eyes), sound (ears), chemicals (nose, tongue), touch, pressure, temperature (skin).\n- The **CNS** is the **brain** and **spinal cord**; it coordinates the response.\n- **Effectors** are **muscles** (which contract) or **glands** (which release substances).\n- Neurones join at small gaps called **synapses**, crossed by chemical messengers.\n\n**Reflex actions** are **automatic and very fast** and protect us: pulling your hand off a hot pan, blinking, the pupil narrowing in bright light. In a **reflex arc** the impulse goes through a **relay neurone** in the spinal cord, so the response happens before the brain is aware of the pain.\n\n**Example**: Kavi touches a hot iron. Heat receptors in the skin → sensory neurone → relay neurone in spinal cord → motor neurone → arm muscle contracts → hand pulls away."
      },
      {
        title: "The eye",
        body: "| Part | Job |\n|---|---|\n| **Cornea** | clear front layer; bends (refracts) light |\n| **Iris** | coloured muscle; controls the size of the pupil |\n| **Pupil** | hole that lets light in |\n| **Lens** | focuses light onto the retina |\n| **Retina** | contains light receptors (rods and cones) |\n| **Optic nerve** | carries impulses to the brain |\n\n**Pupil reflex**: in **bright** light the iris makes the pupil **smaller** to protect the retina; in **dim** light the pupil gets **larger** to let more light in.\n\n**Rods** work in dim light (black and white); **cones** detect colour in bright light.\n\n**Looking after your senses**: wear sunglasses in the strong tropical sun, keep music at a safe volume, and never look straight at the Sun."
      }
    ],
    facts: [
      {
        name: "Reflex arc",
        note: "Receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector."
      },
      {
        name: "CNS",
        note: "The central nervous system: brain and spinal cord."
      },
      {
        name: "Effector",
        note: "A muscle or gland that carries out the response."
      },
      {
        name: "Pupil reflex",
        note: "Bright light: pupil smaller. Dim light: pupil larger."
      }
    ],
    quiz: [
      {
        q: "Which is an effector?",
        options: [
          "The retina",
          "A muscle",
          "A sensory neurone",
          "The skin's heat receptor"
        ],
        answer: 1,
        why: "Effectors (muscles or glands) carry out the response."
      },
      {
        q: "Which part of the eye focuses light onto the retina?",
        options: [
          "Iris",
          "Optic nerve",
          "Pupil",
          "Lens"
        ],
        answer: 3,
        why: "The lens changes shape to focus light."
      },
      {
        q: "In a reflex arc, the relay neurone is found in the…",
        options: [
          "spinal cord",
          "muscle",
          "skin",
          "retina"
        ],
        answer: 0,
        why: "The relay neurone links sensory and motor neurones in the spinal cord."
      },
      {
        q: "Walking from a dark room into bright sunlight, the pupils…",
        options: [
          "get larger",
          "stay the same",
          "get smaller",
          "close completely"
        ],
        answer: 2,
        why: "The iris narrows the pupil to protect the retina."
      }
    ],
    written: {
      prompt: "Leena steps barefoot on a sharp stone on the beach at Le Morne and lifts her foot at once. (a) Name the stimulus, the receptor and the effector. (b) Describe the path of the impulse. (c) Give two reasons why this response is a reflex. (d) Why is it useful that the impulse does not have to go to the brain first?",
      outline: "(a) Stimulus: sharp stone / pressure or pain; receptor: pain/pressure receptors in the skin of the foot; effector: leg muscle. (b) Receptor → sensory neurone → relay neurone in spinal cord → motor neurone → muscle contracts. (c) Automatic (not thought about), very fast, protective. (d) The shorter path is faster, so less injury happens."
    },
    cards: [
      [
        "The two parts of the CNS?",
        "Brain and spinal cord."
      ],
      [
        "Job of the iris?",
        "Controls the size of the pupil."
      ],
      [
        "Gap between two neurones?",
        "A synapse."
      ],
      [
        "Cones detect…?",
        "Colour (in bright light)."
      ]
    ]
  },
  {
    id: "plants-transport",
    grade: 9,
    title: "Transport in plants",
    summary: "How water and minerals rise through xylem, how sugars move in phloem, and what speeds up or slows down transpiration.",
    sections: [
      {
        title: "Xylem and phloem",
        body: "Plants have two kinds of transport tissue, grouped in **vascular bundles** (the veins of a leaf).\n\n| | **Xylem** | **Phloem** |\n|---|---|---|\n| Carries | water and mineral ions | sugars (sucrose) and amino acids |\n| Direction | **upwards** only, roots → leaves | **up and down**, from leaves to where needed |\n| Cells | dead, hollow tubes strengthened with **lignin** | living cells with sieve plates |\n\n**Water uptake**: **root hair cells** have a large surface area. Water enters them by **osmosis**; mineral ions such as nitrate enter by **active transport**, which needs energy.\n\nThe movement of sugar in the phloem is called **translocation**. In sugar cane, sugar made in the leaves is moved down the phloem and stored in the stem: that is what is crushed at the sugar mill."
      },
      {
        title: "Transpiration",
        body: "**Transpiration** is the loss of water vapour from the leaves, mostly through the **stomata** (tiny pores on the underside, opened and closed by **guard cells**). As water evaporates, more is pulled up the xylem: the **transpiration stream**.\n\n**Factors that increase the rate**:\n\n- **Higher temperature**: faster evaporation.\n- **More wind**: moist air is blown away.\n- **Lower humidity**: drier air outside the leaf.\n- **More light**: stomata open wider.\n\n**Measuring it with a potometer**: the air bubble in the tube moves as the shoot takes up water.\n\n**Worked example**: the bubble moves **24 mm in 4 minutes** in still air, and **60 mm in 4 minutes** with a fan.\n- Still air: 24 ÷ 4 = **6 mm/min**.\n- Fan: 60 ÷ 4 = **15 mm/min**, which is 2.5 times faster.\n\nWhen water is short, guard cells close the stomata and the plant **wilts** less, but it also takes in less carbon dioxide."
      }
    ],
    facts: [
      {
        name: "Xylem",
        note: "Dead tubes with lignin; carry water and minerals upwards from the roots."
      },
      {
        name: "Phloem",
        note: "Living cells; carry sugars up and down the plant (translocation)."
      },
      {
        name: "Transpiration",
        note: "Evaporation of water vapour from leaves through the stomata."
      },
      {
        name: "Rate factors",
        note: "Faster with higher temperature, more wind, lower humidity and more light."
      }
    ],
    quiz: [
      {
        q: "Which tissue carries sugar from the leaves to the stem of sugar cane?",
        options: [
          "Phloem",
          "Xylem",
          "Root hair",
          "Guard cell"
        ],
        answer: 0,
        why: "Phloem carries sugars by translocation."
      },
      {
        q: "Water enters root hair cells by…",
        options: [
          "translocation",
          "active transport",
          "transpiration",
          "osmosis"
        ],
        answer: 3,
        why: "Water moves into the root hair by osmosis."
      },
      {
        q: "A potometer bubble moves 45 mm in 5 minutes. The rate is…",
        options: [
          "5 mm/min",
          "9 mm/min",
          "40 mm/min",
          "225 mm/min"
        ],
        answer: 1,
        why: "45 ÷ 5 = 9 mm/min."
      },
      {
        q: "Which condition slows transpiration?",
        options: [
          "A hot day",
          "A windy day",
          "High humidity",
          "Bright light"
        ],
        answer: 2,
        why: "Moist air outside the leaf reduces evaporation."
      }
    ],
    written: {
      prompt: "A student uses a potometer on a leafy shoot. The bubble moves 30 mm in 5 minutes in a cool room, and 72 mm in 6 minutes next to a heater. (a) Calculate both rates in mm/min. (b) How many times faster is the rate near the heater? (c) Explain the result using the words evaporation, stomata and xylem. (d) State one variable that must be kept the same.",
      outline: "(a) Cool: 30 ÷ 5 = 6 mm/min; heater: 72 ÷ 6 = 12 mm/min. (b) 12 ÷ 6 = 2 times faster. (c) Higher temperature gives water molecules more energy, so water evaporates faster from the leaf and diffuses out through the stomata; more water is pulled up the xylem to replace it. (d) Same shoot / same number of leaves / same light / same air movement / same humidity."
    },
    cards: [
      [
        "What strengthens xylem?",
        "Lignin."
      ],
      [
        "Pores on the underside of a leaf?",
        "Stomata."
      ],
      [
        "Minerals enter root hairs by…?",
        "Active transport."
      ]
    ]
  },
  {
    id: "ecology-g9",
    grade: 9,
    title: "Ecology: cycles and human impact",
    summary: "How carbon and water cycle through ecosystems, and how pollution, deforestation and invasive species affect life, with Mauritian examples.",
    sections: [
      {
        title: "The carbon and water cycles",
        body: "Materials are **recycled** in ecosystems; energy is not (it flows in from the Sun and is lost as heat).\n\n**The carbon cycle**:\n\n- **Photosynthesis** takes carbon dioxide **out** of the air into plants.\n- **Respiration** (by plants, animals and decomposers) puts CO₂ **back**.\n- **Feeding** passes carbon along food chains.\n- **Decomposers** (bacteria and fungi) break down dead matter and release CO₂.\n- **Combustion** of fossil fuels (petrol, diesel, coal) releases carbon stored for millions of years.\n\n**The water cycle**: evaporation from the sea → condensation into clouds → precipitation (rain) → run-off in rivers and soaking into the ground → back to the sea. Plants add water vapour by transpiration.\n\nIn Mauritius, rain on the central plateau feeds reservoirs such as **Mare aux Vacoas** and the **Midlands Dam**, which supply drinking water."
      },
      {
        title: "Human impact on ecosystems",
        body: "| Impact | Effect | What helps |\n|---|---|---|\n| **Burning fossil fuels** | more CO₂, global warming, coral bleaching | renewable energy, public transport |\n| **Deforestation** | loss of habitat, soil erosion, less CO₂ absorbed | protecting and replanting forests |\n| **Fertiliser run-off** | algae grow in rivers and lagoons (**eutrophication**), oxygen falls, fish die | careful use of fertiliser |\n| **Plastic waste** | animals swallow or get trapped in it | reduce, reuse, recycle |\n| **Invasive species** | e.g. strawberry guava and privet crowd out native forest | weeding and restoring native plants |\n\nMauritius has lost most of its native forest since settlement. Conservation has saved some species from near extinction: the **Mauritius kestrel**, the **pink pigeon** and the **echo parakeet**. The **Black River Gorges National Park** and **Île aux Aigrettes** protect native habitats."
      }
    ],
    facts: [
      {
        name: "Carbon cycle",
        note: "Photosynthesis removes CO₂; respiration, decomposition and combustion release it."
      },
      {
        name: "Decomposers",
        note: "Bacteria and fungi that break down dead matter and recycle nutrients."
      },
      {
        name: "Eutrophication",
        note: "Fertiliser run-off causes algae growth, oxygen loss and death of aquatic life."
      },
      {
        name: "Invasive species",
        note: "Introduced species that spread and harm native ones, e.g. strawberry guava in Mauritian forests."
      }
    ],
    quiz: [
      {
        q: "Which process removes carbon dioxide from the air?",
        options: [
          "Respiration",
          "Combustion",
          "Decomposition",
          "Photosynthesis"
        ],
        answer: 3,
        why: "Plants take in CO₂ to make glucose."
      },
      {
        q: "Which organisms are decomposers?",
        options: [
          "Bacteria and fungi",
          "Grass and trees",
          "Birds and bats",
          "Fish and crabs"
        ],
        answer: 0,
        why: "Bacteria and fungi break down dead material."
      },
      {
        q: "Fertiliser washing into a lagoon can cause…",
        options: [
          "more oxygen in the water",
          "eutrophication",
          "less algae",
          "cleaner water"
        ],
        answer: 1,
        why: "Extra nutrients make algae grow; oxygen then falls."
      },
      {
        q: "Which bird was saved from near extinction in Mauritius?",
        options: [
          "The dodo",
          "The ostrich",
          "The Mauritius kestrel",
          "The penguin"
        ],
        answer: 2,
        why: "Conservation work brought the kestrel back from a handful of birds."
      }
    ],
    written: {
      prompt: "Explain how a carbon atom in the carbon dioxide of the air could become part of a fish in a lagoon and later return to the air. Then describe two ways human activity in Mauritius harms lagoon ecosystems, and one action that would reduce each harm.",
      outline: "Path: CO₂ taken in by seaweed/algae in photosynthesis → glucose → eaten by a fish (feeding) → fish respires (CO₂ released) or dies and decomposers break it down, releasing CO₂. Harms (any two): fertiliser run-off from fields causing eutrophication; plastic and litter; sewage; warming water causing coral bleaching; damage by boats/anchors; oil spills. A sensible matching action for each (less fertiliser, buffer strips, recycling, beach clean-ups, treated sewage, mooring buoys, renewable energy)."
    },
    cards: [
      [
        "Is energy recycled in ecosystems?",
        "No: it flows through and is lost as heat. Materials are recycled."
      ],
      [
        "Three processes that release CO₂?",
        "Respiration, decomposition, combustion."
      ],
      [
        "Two endemic Mauritian birds saved by conservation?",
        "Pink pigeon, echo parakeet (also the Mauritius kestrel)."
      ]
    ]
  },
  {
    id: "periodic-table-g9",
    grade: 9,
    title: "The Periodic Table",
    summary: "How the Periodic Table is arranged, how electron arrangement explains it, and the properties of Groups 1, 7 and 0.",
    sections: [
      {
        title: "How the table is arranged",
        body: "The **Periodic Table** lists the elements in order of **atomic number** (number of protons).\n\n- **Groups** are the vertical columns. Elements in the same group have the **same number of outer electrons**, so they react in similar ways.\n- **Periods** are the horizontal rows. The period number equals the **number of electron shells**.\n- **Metals** are on the left and centre; **non-metals** on the right. The staircase line separates them.\n\n**Electron arrangement**: shells fill in order 2, 8, 8…\n\n| Element | Atomic number | Arrangement | Group | Period |\n|---|---|---|---|---|\n| Sodium (Na) | 11 | 2, 8, 1 | 1 | 3 |\n| Magnesium (Mg) | 12 | 2, 8, 2 | 2 | 3 |\n| Chlorine (Cl) | 17 | 2, 8, 7 | 7 | 3 |\n| Argon (Ar) | 18 | 2, 8, 8 | 0 | 3 |\n\nMendeleev arranged elements by their properties in 1869 and left **gaps** for elements not yet discovered; when they were found, his predictions proved right."
      },
      {
        title: "Groups 1, 7 and 0",
        body: "**Group 1: the alkali metals** (lithium, sodium, potassium)\n- Soft, low density, stored in oil.\n- React with water to make **hydrogen** and an **alkaline** hydroxide: *sodium + water → sodium hydroxide + hydrogen*.\n- **More reactive going down** the group: the outer electron is further from the nucleus and lost more easily.\n\n**Group 7: the halogens** (fluorine, chlorine, bromine, iodine)\n- Non-metals made of pairs of atoms (Cl₂).\n- Colour darkens and melting point rises going down: chlorine is a green gas, bromine a red-brown liquid, iodine a grey-black solid.\n- **Less reactive going down**. A more reactive halogen **displaces** a less reactive one: *chlorine + potassium bromide → potassium chloride + bromine*.\n- Chlorine is used to make water safe to drink and in swimming pools.\n\n**Group 0: the noble gases** (helium, neon, argon)\n- Full outer shell, so **unreactive**.\n- Uses: helium in balloons, argon in light bulbs, neon in signs."
      }
    ],
    facts: [
      {
        name: "Group",
        note: "Column; same number of outer electrons, similar reactions."
      },
      {
        name: "Period",
        note: "Row; period number = number of electron shells."
      },
      {
        name: "Group 1 trend",
        note: "Alkali metals get more reactive down the group."
      },
      {
        name: "Group 7 trend",
        note: "Halogens get less reactive down the group; a more reactive halogen displaces a less reactive one."
      }
    ],
    quiz: [
      {
        q: "An element has electron arrangement 2, 8, 3. Which group is it in?",
        options: [
          "Group 2",
          "Group 3",
          "Group 8",
          "Group 0"
        ],
        answer: 1,
        why: "It has 3 outer electrons, so it is in Group 3 (aluminium)."
      },
      {
        q: "Which is the most reactive alkali metal of these?",
        options: [
          "Lithium",
          "Sodium",
          "Potassium",
          "All the same"
        ],
        answer: 2,
        why: "Reactivity increases down Group 1; potassium is lowest here."
      },
      {
        q: "Why are noble gases unreactive?",
        options: [
          "They have a full outer shell",
          "They are metals",
          "They are liquids",
          "They have no protons"
        ],
        answer: 0,
        why: "A full outer shell means they do not need to gain or lose electrons."
      },
      {
        q: "Which mixture will react?",
        options: [
          "Bromine + potassium chloride",
          "Iodine + potassium chloride",
          "Iodine + potassium bromide",
          "Chlorine + potassium iodide"
        ],
        answer: 3,
        why: "Chlorine is more reactive than iodine, so it displaces it."
      }
    ],
    written: {
      prompt: "Potassium (atomic number 19) is in Group 1. (a) Write its electron arrangement and state its period. (b) Describe what you would see when a small piece is added to water, and name the two products. (c) Explain why potassium is more reactive than sodium. (d) Give one safety precaution.",
      outline: "(a) 2, 8, 8, 1; period 4 (four shells). (b) Floats, moves around quickly, fizzes, melts into a ball, lilac flame; products potassium hydroxide and hydrogen. (c) Its outer electron is further from the nucleus (more shells, more shielding), so it is lost more easily. (d) Tiny piece, safety screen/goggles, tongs, store under oil."
    },
    cards: [
      [
        "Order of the Periodic Table?",
        "By atomic number (number of protons)."
      ],
      [
        "Colour and state of bromine at room temperature?",
        "Red-brown liquid."
      ],
      [
        "Products of sodium + water?",
        "Sodium hydroxide and hydrogen."
      ]
    ]
  },
  {
    id: "chemical-reactions-g9",
    grade: 9,
    title: "Chemical reactions and equations",
    summary: "Writing word and balanced symbol equations, using conservation of mass, and recognising common types of reaction.",
    sections: [
      {
        title: "Equations and conservation of mass",
        body: "In a **chemical reaction**, atoms are **rearranged** to make new substances. No atoms are made or destroyed, so the **total mass stays the same**: this is the **law of conservation of mass**.\n\n**Word equation**: *magnesium + oxygen → magnesium oxide*\n\n**Balancing a symbol equation**:\n\n1. Write the formulas: Mg + O₂ → MgO\n2. Count atoms: left 1 Mg, 2 O; right 1 Mg, 1 O.\n3. Put **numbers in front** (never change the small numbers in a formula): Mg + O₂ → **2**MgO, then **2**Mg + O₂ → 2MgO.\n4. Check: 2 Mg and 2 O on each side. ✓\n\n**State symbols**: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.\n\n**Mass example**: 4.8 g of magnesium reacts with 3.2 g of oxygen. Mass of magnesium oxide = 4.8 + 3.2 = **8.0 g**.\n\nIf a gas escapes from an open flask, the mass on the balance **seems** to fall, but the atoms have simply left as gas."
      },
      {
        title: "Types of reaction",
        body: "| Type | What happens | Example |\n|---|---|---|\n| **Combustion** | burning in oxygen | methane + oxygen → carbon dioxide + water |\n| **Oxidation** | gaining oxygen | iron + oxygen → iron oxide (rust also needs water) |\n| **Thermal decomposition** | breaking down by heat | calcium carbonate → calcium oxide + carbon dioxide |\n| **Neutralisation** | acid + base → salt + water | HCl + NaOH → NaCl + H₂O |\n| **Displacement** | a more reactive metal pushes out a less reactive one | zinc + copper sulfate → zinc sulfate + copper |\n\n**Signs of a chemical reaction**: a gas is given off (fizzing), a colour change, a precipitate forms, the temperature changes.\n\n**Exothermic** reactions give out heat (burning, neutralisation); **endothermic** reactions take it in (thermal decomposition, dissolving some salts in cold packs).\n\n**Balanced example**: CH₄ + 2O₂ → CO₂ + 2H₂O. Check: C 1 = 1; H 4 = 4; O 4 = 2 + 2. ✓"
      }
    ],
    facts: [
      {
        name: "Conservation of mass",
        note: "Total mass of reactants = total mass of products."
      },
      {
        name: "Balancing rule",
        note: "Change only the numbers in front of formulas, never the formulas themselves."
      },
      {
        name: "Neutralisation",
        note: "Acid + base → salt + water."
      },
      {
        name: "Exothermic / endothermic",
        note: "Exothermic gives out heat; endothermic takes in heat."
      }
    ],
    quiz: [
      {
        q: "Balance: H₂ + O₂ → H₂O. The numbers are…",
        options: [
          "2, 1, 2",
          "1, 1, 1",
          "1, 2, 2",
          "2, 2, 1"
        ],
        answer: 0,
        why: "2H₂ + O₂ → 2H₂O: 4 H and 2 O on each side."
      },
      {
        q: "10 g of calcium carbonate is heated and gives 5.6 g of calcium oxide. Mass of CO₂ given off?",
        options: [
          "5.6 g",
          "15.6 g",
          "10 g",
          "4.4 g"
        ],
        answer: 3,
        why: "10 − 5.6 = 4.4 g."
      },
      {
        q: "Which is a sign of a chemical reaction?",
        options: [
          "Ice melting",
          "Sugar dissolving",
          "A gas being given off",
          "Water boiling"
        ],
        answer: 2,
        why: "A new gas means a new substance; the others are physical changes."
      },
      {
        q: "Zinc + copper sulfate → zinc sulfate + copper is…",
        options: [
          "decomposition",
          "displacement",
          "combustion",
          "neutralisation"
        ],
        answer: 1,
        why: "More reactive zinc displaces copper."
      }
    ],
    written: {
      prompt: "Kavi burns 2.4 g of magnesium ribbon in a crucible and finds the product has a mass of 4.0 g. (a) Write the word equation and the balanced symbol equation with state symbols. (b) What mass of oxygen reacted? (c) Explain why the mass increased, using the idea of conservation of mass. (d) Is the reaction exothermic or endothermic? How do you know?",
      outline: "(a) magnesium + oxygen → magnesium oxide; 2Mg(s) + O₂(g) → 2MgO(s). (b) 4.0 − 2.4 = 1.6 g of oxygen. (c) Oxygen atoms from the air combined with the magnesium; no atoms were created, the mass of the added oxygen is now in the product; total mass of reactants (2.4 + 1.6) equals mass of product 4.0 g. (d) Exothermic: it gives out heat and bright light."
    },
    cards: [
      [
        "State symbol (aq)?",
        "Aqueous: dissolved in water."
      ],
      [
        "Products of burning methane?",
        "Carbon dioxide and water."
      ],
      [
        "Thermal decomposition of calcium carbonate gives…?",
        "Calcium oxide and carbon dioxide."
      ]
    ]
  },
  {
    id: "rates-g9",
    grade: 9,
    title: "How fast? Rates of reaction",
    summary: "Measuring how fast a reaction goes, and using collision theory to explain the effects of temperature, concentration, surface area and catalysts.",
    sections: [
      {
        title: "Measuring the rate",
        body: "The **rate of reaction** is how quickly reactants are used up or products are formed.\n\n**Ways to measure it**:\n\n- collect a **gas** in a gas syringe and record the volume every 10 seconds;\n- measure the **loss of mass** as a gas escapes from a flask on a balance;\n- time how long a **precipitate** takes to hide a cross under the flask.\n\n**Mean rate = amount of product ÷ time**.\n\n**Worked example**: marble chips and hydrochloric acid give **60 cm³** of carbon dioxide in **30 s**. Mean rate = 60 ÷ 30 = **2 cm³/s**.\n\n**Reading a graph** of volume against time:\n\n- the line is **steepest at the start** (most reactant particles);\n- it gets **less steep** as reactants are used up;\n- it becomes **flat** when the reaction stops.\n\nA steeper line means a **faster** reaction. If the same amounts of reactant are used, the final volume of gas is the same, however fast the reaction."
      },
      {
        title: "Collision theory",
        body: "Particles react only when they **collide** with enough energy (the **activation energy**). Anything that makes **successful collisions** more frequent increases the rate.\n\n| Factor | Effect | Why |\n|---|---|---|\n| **Higher temperature** | faster | particles move faster, collide more often and with more energy |\n| **Higher concentration** (or gas pressure) | faster | more particles in the same volume, so more collisions |\n| **Larger surface area** (powder instead of lumps) | faster | more particles exposed to collisions |\n| **Catalyst** | faster | provides a route with lower activation energy; not used up |\n\n**Everyday examples**:\n\n- Food lasts longer in a **fridge**: lower temperature slows the reactions of decay.\n- Chopped vegetables cook faster than whole ones (larger surface area).\n- **Enzymes** are biological catalysts, e.g. amylase in saliva breaks down starch.\n- Car catalytic converters change harmful gases faster."
      }
    ],
    facts: [
      {
        name: "Mean rate",
        note: "Amount of product formed ÷ time taken (e.g. cm³/s)."
      },
      {
        name: "Collision theory",
        note: "Particles must collide with at least the activation energy to react."
      },
      {
        name: "Factors",
        note: "Temperature, concentration (or pressure), surface area and catalysts change the rate."
      },
      {
        name: "Catalyst",
        note: "Speeds up a reaction by lowering the activation energy; not used up."
      }
    ],
    quiz: [
      {
        q: "A reaction makes 90 cm³ of gas in 45 s. Mean rate?",
        options: [
          "0.5 cm³/s",
          "2 cm³/s",
          "45 cm³/s",
          "135 cm³/s"
        ],
        answer: 1,
        why: "90 ÷ 45 = 2 cm³/s."
      },
      {
        q: "Why does powdered marble react faster than lumps?",
        options: [
          "Larger surface area",
          "Higher temperature",
          "It is a catalyst",
          "Less concentrated acid"
        ],
        answer: 0,
        why: "More particles are exposed to collisions."
      },
      {
        q: "A catalyst works by…",
        options: [
          "being used up",
          "raising the temperature",
          "adding more reactant",
          "lowering the activation energy"
        ],
        answer: 3,
        why: "It provides a route needing less energy."
      },
      {
        q: "On a volume–time graph, where is the reaction fastest?",
        options: [
          "At the end",
          "Where the line is flat",
          "At the start",
          "Halfway, always"
        ],
        answer: 2,
        why: "The line is steepest at the start, when most reactant is present."
      }
    ],
    written: {
      prompt: "Priya reacts magnesium ribbon with hydrochloric acid and records the hydrogen: 0 s: 0 cm³; 20 s: 30 cm³; 40 s: 48 cm³; 60 s: 56 cm³; 80 s: 60 cm³; 100 s: 60 cm³. (a) Calculate the mean rate over the first 20 s and from 20 s to 40 s. (b) Explain why the rate decreases. (c) When did the reaction stop? (d) Predict and explain the effect of using warmer acid.",
      outline: "(a) 30 ÷ 20 = 1.5 cm³/s; (48 − 30) ÷ 20 = 0.9 cm³/s. (b) Reactants are used up, so there are fewer particles to collide and fewer successful collisions per second. (c) Between 60 s and 80 s / by 80 s, when the volume stopped increasing at 60 cm³. (d) Faster rate (steeper curve), same final volume if amounts are unchanged; particles move faster, collide more often and more collisions have enough energy."
    },
    cards: [
      [
        "Activation energy?",
        "The minimum energy particles need to react when they collide."
      ],
      [
        "Why does a fridge slow food decay?",
        "Lower temperature slows the reactions."
      ],
      [
        "Biological catalysts are called…?",
        "Enzymes."
      ]
    ]
  },
  {
    id: "materials-g9",
    grade: 9,
    title: "Materials: polymers, ceramics and composites",
    summary: "The structure, properties and uses of polymers, ceramics and composites, and how to choose and dispose of materials responsibly.",
    sections: [
      {
        title: "Polymers and ceramics",
        body: "**Polymers** are very long molecules made by joining many small molecules called **monomers**: *many ethene molecules → poly(ethene)*.\n\n- **Properties**: light, waterproof, easy to shape, electrical **insulators**, do not rust.\n- **Uses**: bags and bottles (poly(ethene)), water pipes (PVC), rope and clothing (nylon, polyester).\n- **Thermosoftening** polymers melt when heated and can be remoulded; **thermosetting** polymers stay hard (pan handles, plug sockets).\n- **Problem**: most are **not biodegradable**; they last for hundreds of years in landfills and the sea.\n\n**Ceramics** are made by heating clay or sand to high temperatures: pottery, bricks, tiles, porcelain and **glass**.\n\n- **Properties**: hard, high melting point, resistant to chemicals, good **heat and electrical insulators**, but **brittle** (they shatter).\n- **Uses**: sinks and toilets, floor tiles, electrical insulators on power lines, oven dishes."
      },
      {
        title: "Composites and choosing materials",
        body: "A **composite** combines two or more materials to get better properties than either alone: usually a **reinforcement** held in a **matrix**.\n\n| Composite | Made of | Useful property |\n|---|---|---|\n| **Reinforced concrete** | steel rods in concrete | strong when squashed **and** stretched |\n| **Fibreglass** | glass fibres in resin | light, strong, waterproof (boats) |\n| **Carbon fibre** | carbon fibres in resin | very strong and light (bicycles, aircraft) |\n| **Plywood** | thin wood layers glued at angles | strong in all directions |\n\n**Choosing a material**: think of **properties** (strength, density, cost, corrosion, insulation) and **impact** (energy to make it, recycling).\n\n**Example**: a fishing boat in Mauritius is often made of **fibreglass**: it does not rot or rust in salt water and is light. Houses are built of **reinforced concrete** to stand up to cyclones.\n\n**Disposal**: reduce, reuse, recycle. Since 2021 Mauritius has banned many single-use plastic items such as straws and cutlery."
      }
    ],
    facts: [
      {
        name: "Polymer",
        note: "Long chain molecule made by joining many monomers."
      },
      {
        name: "Ceramic",
        note: "Hard, heat-resistant, insulating but brittle material made by heating clay or sand."
      },
      {
        name: "Composite",
        note: "A reinforcement in a matrix, combining the best properties of both."
      },
      {
        name: "Thermosoftening vs thermosetting",
        note: "Thermosoftening melts and can be remoulded; thermosetting stays hard when heated."
      }
    ],
    quiz: [
      {
        q: "Which is a composite?",
        options: [
          "Glass",
          "Poly(ethene)",
          "Copper",
          "Reinforced concrete"
        ],
        answer: 3,
        why: "It combines steel rods and concrete."
      },
      {
        q: "A main disadvantage of ceramics is that they are…",
        options: [
          "brittle",
          "good conductors",
          "low melting",
          "soft"
        ],
        answer: 0,
        why: "Ceramics shatter when hit."
      },
      {
        q: "Poly(ethene) is made from many molecules of…",
        options: [
          "methane",
          "glucose",
          "ethene",
          "ethanol"
        ],
        answer: 2,
        why: "Ethene monomers join to form poly(ethene)."
      },
      {
        q: "Why is fibreglass good for boats?",
        options: [
          "It conducts heat",
          "It is light and does not rot or rust",
          "It is very heavy",
          "It dissolves in water"
        ],
        answer: 1,
        why: "Light, strong and unaffected by salt water."
      }
    ],
    written: {
      prompt: "A company wants to make outdoor benches for the waterfront in Port Louis. It is comparing hardwood, steel and recycled plastic. (a) Give one advantage and one disadvantage of each. (b) Recommend one material and justify it using at least three properties. (c) Explain one environmental benefit of using recycled plastic.",
      outline: "(a) Wood: natural, looks good / can rot, termites, needs varnish. Steel: very strong / rusts in salty air, gets hot in sun, needs paint. Recycled plastic: does not rot or rust, light, needs little maintenance / may soften or fade in strong sun, can look less natural. (b) Sensible choice justified with three properties (corrosion resistance, strength, maintenance, cost, heat). (c) Keeps plastic waste out of landfill and the sea; less new raw material and energy used."
    },
    cards: [
      [
        "Monomer?",
        "A small molecule that joins with others to make a polymer."
      ],
      [
        "Two composites?",
        "Reinforced concrete, fibreglass (also carbon fibre, plywood)."
      ],
      [
        "Main weakness of ceramics?",
        "Brittle."
      ]
    ]
  },
  {
    id: "energy",
    grade: 9,
    title: "Energy: stores, transfers and resources",
    summary: "Energy stores and transfers, conservation of energy, efficiency and renewable energy in Mauritius.",
    sections: [
      {
        title: "Stores and transfers",
        body: "Energy is measured in **joules (J)**. It is held in **stores**: kinetic (moving), gravitational potential (height), chemical (food, fuel, batteries), elastic, thermal, nuclear.\n\nEnergy is **transferred** by heating, by forces doing work, by electricity, and by light and sound.\n\n**Conservation of energy:** energy cannot be created or destroyed, only transferred. Some energy is always wasted, usually as heat.\n\n**Efficiency = useful energy out ÷ total energy in × 100%**. A bulb that turns 20 J of every 100 J into light is 20% efficient."
      },
      {
        title: "Energy resources",
        body: "**Non-renewable**: coal, oil, natural gas. They will run out and release carbon dioxide, which adds to climate change.\n\n**Renewable**: solar, wind, hydro, biomass, waves. Mauritius uses **bagasse** (the fibre left after crushing sugar cane) as biomass in power stations, as well as **solar farms**, **wind farms** and **hydroelectric** stations. Much of its electricity still comes from imported coal and oil, and the country aims to increase its share of renewable energy.\n\nSaving energy at home: switch off lights, use LED bulbs, use a solar water heater."
      }
    ],
    facts: [
      {
        name: "Conservation of energy",
        note: "Energy cannot be created or destroyed, only transferred."
      },
      {
        name: "Efficiency",
        note: "Useful energy out ÷ total energy in × 100%."
      },
      {
        name: "Bagasse",
        note: "Sugar cane fibre burned to make electricity in Mauritius: a renewable biomass fuel."
      }
    ],
    quiz: [
      {
        q: "What is the unit of energy?",
        options: [
          "watt",
          "newton",
          "joule",
          "volt"
        ],
        answer: 2,
        why: "Energy is measured in joules."
      },
      {
        q: "A motor uses 200 J and gives 150 J of useful energy. Efficiency?",
        options: [
          "50%",
          "75%",
          "133%",
          "25%"
        ],
        answer: 1,
        why: "150 ÷ 200 × 100 = 75%."
      },
      {
        q: "Which is renewable?",
        options: [
          "Coal",
          "Oil",
          "Bagasse",
          "Natural gas"
        ],
        answer: 2,
        why: "Bagasse comes from sugar cane, which can be grown again."
      },
      {
        q: "A ball held high has energy in its:",
        options: [
          "kinetic store",
          "gravitational potential store",
          "nuclear store",
          "elastic store"
        ],
        answer: 1,
        why: "Height gives gravitational potential energy."
      }
    ],
    written: {
      prompt: "Should Mauritius use more renewable energy? Give two advantages and two disadvantages of renewable sources for the island, and your conclusion.",
      outline: "Advantages: no fuel imports, less carbon dioxide, plenty of sun/wind, bagasse from sugar industry. Disadvantages: weather-dependent, land use, cost of setup, storage, cyclone risk to wind turbines. Reasoned conclusion."
    },
    cards: [
      [
        "Name four energy stores",
        "Kinetic, gravitational potential, chemical, thermal (also elastic, nuclear)."
      ],
      [
        "What is bagasse?",
        "Sugar cane fibre, burned to make electricity."
      ],
      [
        "Formula for efficiency",
        "Useful energy out ÷ total energy in × 100%."
      ]
    ]
  },
  {
    id: "electricity-g9",
    grade: 9,
    title: "Current, voltage and resistance",
    summary: "Measuring current and voltage, using V = I × R, and working out values in series and parallel circuits.",
    sections: [
      {
        title: "Current, voltage and resistance",
        body: "- **Current (I)** is the flow of charge, measured in **amperes (A)** with an **ammeter** placed **in series**.\n- **Voltage (V)** (potential difference) is the energy push given to the charge, measured in **volts (V)** with a **voltmeter** placed **in parallel** across a component.\n- **Resistance (R)** is how hard it is for current to flow, measured in **ohms (Ω)**.\n\n**Ohm's law**: **V = I × R**, so I = V ÷ R and R = V ÷ I.\n\n**Worked examples**:\n\n- A lamp has 12 V across it and 2 A through it. R = 12 ÷ 2 = **6 Ω**.\n- A 3 Ω resistor with 1.5 A: V = 1.5 × 3 = **4.5 V**.\n\nFor a fixed resistor at constant temperature, current is **directly proportional** to voltage: the I–V graph is a straight line through the origin. A filament lamp's graph curves, because its resistance rises as it gets hotter.\n\n**Power**: P = V × I. A 230 V kettle drawing 8 A uses 230 × 8 = **1 840 W**."
      },
      {
        title: "Series and parallel circuits",
        body: "| | **Series** | **Parallel** |\n|---|---|---|\n| Current | the **same** everywhere | **splits** between branches; branch currents add up to the total |\n| Voltage | **shared** between components | the **same** across each branch |\n| Resistance | **adds up**: R = R₁ + R₂ | total is **less** than the smallest branch |\n| One lamp breaks | all go out | others stay on |\n\n**Series example**: a 12 V battery with resistors of 2 Ω and 4 Ω in series.\n- Total R = 2 + 4 = 6 Ω.\n- I = 12 ÷ 6 = **2 A** (through both).\n- V across 2 Ω = 2 × 2 = **4 V**; across 4 Ω = 2 × 4 = **8 V**; 4 + 8 = 12 V ✓.\n\n**Parallel example**: a 6 V battery with a 3 Ω and a 6 Ω resistor in parallel.\n- Each has 6 V. I₁ = 6 ÷ 3 = **2 A**; I₂ = 6 ÷ 6 = **1 A**; total = **3 A**.\n\nHouse wiring is in **parallel**, so each appliance gets the full 230 V and can be switched on its own."
      }
    ],
    facts: [
      {
        name: "Ohm's law",
        note: "V = I × R (volts = amperes × ohms)."
      },
      {
        name: "Meters",
        note: "Ammeter in series; voltmeter in parallel."
      },
      {
        name: "Series rules",
        note: "Same current; voltages add up to the supply; R total = R₁ + R₂."
      },
      {
        name: "Parallel rules",
        note: "Same voltage across each branch; branch currents add up to the total."
      }
    ],
    quiz: [
      {
        q: "A 9 V supply drives 3 A through a resistor. Its resistance is…",
        options: [
          "27 Ω",
          "6 Ω",
          "0.33 Ω",
          "3 Ω"
        ],
        answer: 3,
        why: "R = V ÷ I = 9 ÷ 3 = 3 Ω."
      },
      {
        q: "Resistors of 5 Ω and 7 Ω in series have a total resistance of…",
        options: [
          "12 Ω",
          "2 Ω",
          "35 Ω",
          "less than 5 Ω"
        ],
        answer: 0,
        why: "In series, resistances add: 5 + 7 = 12 Ω."
      },
      {
        q: "How is a voltmeter connected?",
        options: [
          "In series",
          "In parallel across the component",
          "Anywhere in the circuit",
          "Only next to the battery"
        ],
        answer: 1,
        why: "It compares energy on each side of the component."
      },
      {
        q: "In a parallel circuit, branch currents are 0.5 A and 1.5 A. The total current is…",
        options: [
          "0.5 A",
          "1 A",
          "2 A",
          "0.75 A"
        ],
        answer: 2,
        why: "Branch currents add: 0.5 + 1.5 = 2 A."
      }
    ],
    written: {
      prompt: "A 12 V battery is connected in series with a 4 Ω resistor and an 8 Ω resistor. (a) Draw the circuit with an ammeter measuring the current and a voltmeter across the 8 Ω resistor. (b) Calculate the total resistance and the current. (c) Calculate the voltage across each resistor and check that they add up. (d) The resistors are then connected in parallel to the same battery. Calculate the current in each branch and the total current.",
      outline: "(a) Correct symbols; ammeter in series; voltmeter in parallel across 8 Ω. (b) R = 4 + 8 = 12 Ω; I = 12 ÷ 12 = 1 A. (c) 1 × 4 = 4 V; 1 × 8 = 8 V; 4 + 8 = 12 V ✓. (d) 12 ÷ 4 = 3 A; 12 ÷ 8 = 1.5 A; total 4.5 A. Units throughout."
    },
    cards: [
      [
        "Unit of resistance?",
        "The ohm (Ω)."
      ],
      [
        "V = I × R: find I when V = 10 V, R = 5 Ω",
        "I = 2 A."
      ],
      [
        "Why is house wiring in parallel?",
        "Each appliance gets full voltage and can be switched separately."
      ],
      [
        "Power formula?",
        "P = V × I."
      ]
    ]
  },
  {
    id: "waves-g9",
    grade: 9,
    title: "Waves and the electromagnetic spectrum",
    summary: "Describing waves by amplitude, wavelength and frequency, using v = f × λ, and the uses and dangers of each part of the electromagnetic spectrum.",
    sections: [
      {
        title: "Describing waves",
        body: "A **wave** transfers **energy** from place to place without transferring matter.\n\n- **Transverse** waves: vibrations are at **right angles** to the direction of travel (water ripples, light, all electromagnetic waves).\n- **Longitudinal** waves: vibrations are **along** the direction of travel, with compressions and rarefactions (**sound**).\n\n**Key terms**:\n\n- **Amplitude**: the maximum height from the middle (rest) position; bigger amplitude = more energy (louder sound, taller wave).\n- **Wavelength (λ)**: distance from one crest to the next, in metres.\n- **Frequency (f)**: number of waves per second, in **hertz (Hz)**.\n\n**Wave equation**: **speed = frequency × wavelength**, **v = f × λ**.\n\n**Worked examples**:\n\n- Waves on a lagoon: f = 0.5 Hz, λ = 4 m. v = 0.5 × 4 = **2 m/s**.\n- Sound in air at 340 m/s with f = 170 Hz: λ = 340 ÷ 170 = **2 m**.\n\nSound needs a medium (it cannot travel through a vacuum); light can travel through space."
      },
      {
        title: "The electromagnetic spectrum",
        body: "All **electromagnetic (EM) waves** are transverse and travel at the same speed in a vacuum: **300 000 000 m/s** (3 × 10⁸ m/s). From **longest wavelength / lowest frequency** to **shortest / highest**:\n\n| Wave | Use | Danger |\n|---|---|---|\n| **Radio** | radio, TV, communication | very low risk |\n| **Microwaves** | cooking, mobile phones, satellites | heating of body tissue |\n| **Infrared** | remote controls, heaters, thermal cameras | burns |\n| **Visible light** | seeing, optical fibres, photography | very bright light can damage eyes |\n| **Ultraviolet** | killing germs, security marks | sunburn, skin cancer, eye damage |\n| **X-rays** | images of bones, airport scanners | damage to cells, cancer |\n| **Gamma rays** | killing cancer cells, sterilising equipment | damage to cells, cancer |\n\n**Memory aid**: *Raging Martians Invaded Venus Using X-ray Guns*.\n\nHigher frequency means **more energy** and more danger. With a high UV index in Mauritius, especially in summer, use sunscreen, a hat and shade around midday."
      }
    ],
    facts: [
      {
        name: "Wave equation",
        note: "v = f × λ (speed = frequency × wavelength)."
      },
      {
        name: "Transverse vs longitudinal",
        note: "Transverse: vibrations at right angles (light). Longitudinal: vibrations along the direction (sound)."
      },
      {
        name: "EM spectrum order",
        note: "Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma (increasing frequency and energy)."
      },
      {
        name: "Speed of EM waves",
        note: "3 × 10⁸ m/s in a vacuum, the same for all of them."
      }
    ],
    quiz: [
      {
        q: "A wave has frequency 5 Hz and wavelength 3 m. Its speed is…",
        options: [
          "15 m/s",
          "8 m/s",
          "1.67 m/s",
          "0.6 m/s"
        ],
        answer: 0,
        why: "v = f × λ = 5 × 3 = 15 m/s."
      },
      {
        q: "Which EM wave has the highest frequency?",
        options: [
          "Radio",
          "Visible light",
          "Ultraviolet",
          "Gamma rays"
        ],
        answer: 3,
        why: "Gamma rays are at the high-frequency end of the spectrum."
      },
      {
        q: "Sound is a … wave.",
        options: [
          "transverse",
          "electromagnetic",
          "longitudinal",
          "gamma"
        ],
        answer: 2,
        why: "Sound vibrations move along the direction of travel."
      },
      {
        q: "Which EM wave is used in TV remote controls?",
        options: [
          "X-rays",
          "Infrared",
          "Gamma rays",
          "Ultraviolet"
        ],
        answer: 1,
        why: "Remote controls send pulses of infrared."
      }
    ],
    written: {
      prompt: "(a) A radio station broadcasts at a frequency of 100 000 000 Hz (100 MHz). Radio waves travel at 300 000 000 m/s. Calculate the wavelength. (b) Explain two differences between sound waves and radio waves. (c) Name the EM wave used to see broken bones, explain why it is useful and give one precaution taken by hospital staff.",
      outline: "(a) λ = v ÷ f = 300 000 000 ÷ 100 000 000 = 3 m. (b) Sound is longitudinal, radio transverse; sound needs a medium, radio can travel through a vacuum; sound is much slower (about 340 m/s in air vs 3 × 10⁸ m/s). (c) X-rays: they pass through soft tissue but are absorbed by bone, giving a shadow image. Precaution: staff stand behind a lead screen or leave the room; lead aprons; limit exposure."
    },
    cards: [
      [
        "Unit of frequency?",
        "Hertz (Hz)."
      ],
      [
        "Amplitude?",
        "Maximum distance from the rest position."
      ],
      [
        "EM wave between infrared and ultraviolet?",
        "Visible light."
      ]
    ]
  },
  {
    id: "revision-g9-science",
    grade: 9,
    title: "End of lower secondary revision",
    summary: "Linking the key ideas of biology, chemistry and physics from Grades 7 to 9, and practising calculations and exam answers.",
    sections: [
      {
        title: "Key ideas across the sciences",
        body: "**Biology**\n\n- Cells: nucleus, cytoplasm, membrane; plant cells also have a wall, chloroplasts and a vacuole.\n- **Photosynthesis**: carbon dioxide + water → glucose + oxygen (light, chlorophyll).\n- **Respiration**: glucose + oxygen → carbon dioxide + water (+ energy).\n- Genes and DNA; reflexes; transport in plants; food chains and cycles.\n\n**Chemistry**\n\n- Particles: solids, liquids, gases; atoms (protons, neutrons, electrons).\n- The Periodic Table: groups and periods; Groups 1, 7, 0.\n- Balanced equations, conservation of mass; acids and bases (pH 7 neutral).\n- Rates and collision theory; materials.\n\n**Physics**\n\n- Forces, speed = distance ÷ time; energy stores and transfers.\n- Electricity: V = I × R, series and parallel.\n- Waves: v = f × λ; the EM spectrum."
      },
      {
        title: "Calculations and exam technique",
        body: "**Formula toolkit**:\n\n| Quantity | Formula | Units |\n|---|---|---|\n| Speed | distance ÷ time | m/s |\n| Density | mass ÷ volume | g/cm³ |\n| Ohm's law | V = I × R | V, A, Ω |\n| Wave speed | v = f × λ | m/s, Hz, m |\n| Rate of reaction | amount ÷ time | cm³/s |\n| Efficiency | useful output ÷ total input × 100 | % |\n\n**Mixed examples**:\n\n- Metro Express travels 13 km in 20 minutes: 13 000 m ÷ 1 200 s ≈ **10.8 m/s**.\n- A block of mass 54 g has volume 20 cm³: density = 54 ÷ 20 = **2.7 g/cm³** (aluminium).\n- A motor uses 200 J and gives 150 J of useful kinetic energy: efficiency = 150 ÷ 200 × 100 = **75 %**.\n\n**Exam technique**:\n\n- Read the **command word**: *state* (short fact), *describe* (what happens), *explain* (why, using science), *calculate* (show working and units).\n- In calculations write the **formula**, **substitute**, give the **answer with units**.\n- For a 4-mark answer, make four separate points."
      }
    ],
    facts: [
      {
        name: "Photosynthesis",
        note: "Carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll."
      },
      {
        name: "Density",
        note: "Density = mass ÷ volume."
      },
      {
        name: "Efficiency",
        note: "Useful energy output ÷ total energy input × 100 %."
      },
      {
        name: "Command words",
        note: "State, describe, explain, calculate each ask for a different kind of answer."
      }
    ],
    quiz: [
      {
        q: "A stone has mass 75 g and volume 25 cm³. Its density is…",
        options: [
          "3 g/cm³",
          "50 g/cm³",
          "100 g/cm³",
          "0.33 g/cm³"
        ],
        answer: 0,
        why: "75 ÷ 25 = 3 g/cm³."
      },
      {
        q: "Which gas do plants give out in photosynthesis?",
        options: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Hydrogen"
        ],
        answer: 1,
        why: "Photosynthesis produces glucose and oxygen."
      },
      {
        q: "A lamp is given 400 J and produces 80 J of light. Efficiency?",
        options: [
          "80 %",
          "5 %",
          "20 %",
          "320 %"
        ],
        answer: 2,
        why: "80 ÷ 400 × 100 = 20 %."
      },
      {
        q: "A solution has pH 3. It is…",
        options: [
          "neutral",
          "a strong alkali",
          "a weak alkali",
          "acidic"
        ],
        answer: 3,
        why: "pH below 7 is acidic."
      }
    ],
    written: {
      prompt: "Answer all parts, showing working. (a) A cyclist rides 18 km in 1.5 hours. Calculate the average speed in km/h. (b) A heater on a 230 V supply has a resistance of 46 Ω. Calculate the current. (c) Explain why a plant left in a dark cupboard for several days stops growing. (d) Explain, using particles, why sugar dissolves faster in hot tea than in cold water.",
      outline: "(a) 18 ÷ 1.5 = 12 km/h. (b) I = V ÷ R = 230 ÷ 46 = 5 A. (c) No light, so no photosynthesis; no glucose made; the plant uses up its stores in respiration and cannot make new material for growth. (d) In hot tea the particles have more energy and move faster, so water particles collide with the sugar more often and with more energy, breaking it up and spreading it faster."
    },
    cards: [
      [
        "Word equation for respiration?",
        "Glucose + oxygen → carbon dioxide + water (+ energy)."
      ],
      [
        "Three steps for a calculation?",
        "Formula, substitute, answer with units."
      ],
      [
        "'Explain' asks you to…?",
        "Give reasons using science, not just describe."
      ]
    ]
  }
];
