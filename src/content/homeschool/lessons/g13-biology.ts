import type { HsLesson } from "../types";

// Grade 13 biology: the full year, one lesson per unit of the year plan, in order.

export const g13Biology: HsLesson[] = [
  {
    id: "energy-respiration-a2",
    grade: 13,
    title: "Energy and respiration",
    summary: "Why cells need ATP, the four stages of aerobic respiration, anaerobic pathways and how the respiratory quotient reveals which substrate is being used.",
    sections: [
      {
        title: "ATP and the stages of aerobic respiration",
        body: "**ATP** is the universal energy currency: hydrolysis of ATP → ADP + Pᵢ releases a small, manageable amount of energy (about 30.5 kJ mol⁻¹), and ATP is quickly made again.\n\n| Stage | Where | Main products (per glucose) |\n|---|---|---|\n| **Glycolysis** | cytoplasm | 2 pyruvate, net 2 ATP, 2 reduced NAD |\n| **Link reaction** | mitochondrial matrix | 2 acetyl CoA, 2 CO₂, 2 reduced NAD |\n| **Krebs cycle** | mitochondrial matrix | 4 CO₂, 6 reduced NAD, 2 reduced FAD, 2 ATP |\n| **Oxidative phosphorylation** | inner membrane (cristae) | most of the ATP, water |\n\n**Glycolysis:** glucose is **phosphorylated** (using 2 ATP), split into two **triose phosphate**, which are oxidised to pyruvate (making 4 ATP).\n\n**Krebs cycle:** acetyl (2C) joins **oxaloacetate (4C)** to form **citrate (6C)**, which is decarboxylated and dehydrogenated back to oxaloacetate.\n\n**Oxidative phosphorylation:** reduced NAD and FAD give electrons to the **electron transport chain**. Energy released pumps **H⁺ into the intermembrane space**. H⁺ flows back through **ATP synthase** (**chemiosmosis**), making ATP. **Oxygen is the final electron acceptor**, forming water."
      },
      {
        title: "Anaerobic respiration and the respiratory quotient",
        body: "Without oxygen, the electron transport chain stops, so reduced NAD cannot be reoxidised. Cells regenerate NAD so **glycolysis can continue** (2 ATP per glucose):\n- **Mammals:** pyruvate → **lactate** (creates an oxygen debt; lactate is later converted back in the liver).\n- **Yeast and plants:** pyruvate → **ethanol + CO₂**. Rice roots tolerate flooded fields partly through this pathway and through aerenchyma (air spaces).\n\n**Respiratory quotient (RQ) = CO₂ given out ÷ O₂ taken in**\n\n| Substrate | RQ |\n|---|---|\n| carbohydrate | 1.0 |\n| protein | about 0.9 |\n| lipid | about 0.7 |\n| anaerobic (yeast) | above 1 |\n\n**Worked example:** germinating seeds take in 2.5 cm³ O₂ and give out 1.75 cm³ CO₂ in an hour. RQ = 1.75 ÷ 2.5 = **0.70**, so they are respiring **lipid**.\n\nA **respirometer** measures O₂ uptake: soda lime absorbs CO₂, so the coloured liquid moves towards the seeds as O₂ is used. Lipids give more energy per gram than carbohydrates because they contain more hydrogen, so more reduced NAD forms."
      }
    ],
    facts: [
      {
        name: "ATP",
        note: "Universal energy currency; hydrolysis to ADP + Pᵢ releases energy in small, usable amounts."
      },
      {
        name: "Sites of respiration",
        note: "Glycolysis: cytoplasm; link reaction and Krebs cycle: matrix; oxidative phosphorylation: inner mitochondrial membrane."
      },
      {
        name: "Chemiosmosis",
        note: "Electron transport pumps H⁺ into the intermembrane space; H⁺ returns through ATP synthase, making ATP."
      },
      {
        name: "Respiratory quotient",
        note: "RQ = CO₂ produced ÷ O₂ used; carbohydrate 1.0, protein 0.9, lipid 0.7."
      },
      {
        name: "Anaerobic respiration",
        note: "Mammals make lactate; yeast makes ethanol and CO₂; both regenerate NAD so glycolysis continues."
      }
    ],
    quiz: [
      {
        q: "Where does the Krebs cycle take place?",
        options: [
          "Cytoplasm",
          "Mitochondrial matrix",
          "Inner mitochondrial membrane",
          "Intermembrane space"
        ],
        answer: 1,
        why: "The link reaction and Krebs cycle enzymes are in the matrix."
      },
      {
        q: "What is the final electron acceptor in aerobic respiration?",
        options: [
          "NAD",
          "Pyruvate",
          "Carbon dioxide",
          "Oxygen"
        ],
        answer: 3,
        why: "Oxygen accepts electrons and H⁺ at the end of the chain, forming water."
      },
      {
        q: "Muscle cells take in 20 cm³ O₂ and release 20 cm³ CO₂. What is the substrate?",
        options: [
          "Carbohydrate",
          "Lipid",
          "Protein",
          "Ethanol"
        ],
        answer: 0,
        why: "RQ = 20 ÷ 20 = 1.0, typical of carbohydrate."
      },
      {
        q: "Why does pyruvate become lactate in an exercising muscle?",
        options: [
          "To make more ATP in the Krebs cycle",
          "To store energy as fat",
          "To reoxidise reduced NAD so glycolysis continues",
          "To release carbon dioxide"
        ],
        answer: 2,
        why: "Converting pyruvate to lactate regenerates NAD, keeping glycolysis running."
      }
    ],
    written: {
      prompt: "(a) Explain how the electron transport chain and chemiosmosis produce ATP. (b) Castor bean seeds in a respirometer used 3.0 cm³ of oxygen and gave out 2.1 cm³ of carbon dioxide. Calculate the RQ and identify the likely respiratory substrate. (c) Explain why the RQ of yeast in a sealed flask may rise above 1 over time.",
      outline: "(a) Reduced NAD/FAD donate electrons to carriers in the inner membrane; energy released as electrons pass along is used to pump H⁺ into intermembrane space; H⁺ gradient; H⁺ diffuse back through ATP synthase; ADP + Pᵢ → ATP; O₂ final acceptor forming water. (b) RQ = 2.1 ÷ 3.0 = 0.70: lipid. (c) As O₂ runs out yeast respires anaerobically, producing CO₂ (and ethanol) without using O₂, so CO₂ out ÷ O₂ in exceeds 1."
    },
    cards: [
      [
        "Net ATP from glycolysis",
        "2 ATP per glucose."
      ],
      [
        "RQ formula",
        "CO₂ produced ÷ O₂ used."
      ],
      [
        "RQ of lipid",
        "About 0.7."
      ],
      [
        "What is chemiosmosis?",
        "Flow of H⁺ down its gradient through ATP synthase, making ATP."
      ]
    ]
  },
  {
    id: "photosynthesis-a2",
    grade: 13,
    title: "Photosynthesis",
    summary: "The light-dependent and light-independent reactions, limiting factors, and how C4 plants such as sugar cane fix carbon efficiently in hot climates.",
    sections: [
      {
        title: "The two stages",
        body: "**Light-dependent reactions** (thylakoid membranes of the chloroplast):\n- Light excites electrons in chlorophyll in **photosystem II** and **photosystem I**.\n- **Photolysis** of water at PSII: 2H₂O → 4H⁺ + 4e⁻ + O₂. This replaces lost electrons and releases oxygen.\n- Electrons pass along an electron transport chain; H⁺ is pumped into the thylakoid space and ATP is made by **chemiosmosis** (**photophosphorylation**).\n- **Non-cyclic:** uses PSII and PSI; makes **ATP and reduced NADP**.\n- **Cyclic:** PSI only; makes **ATP only**.\n\n**Light-independent reactions (Calvin cycle)** in the **stroma**:\n1. **RuBisCO** fixes CO₂ onto **ribulose bisphosphate (RuBP, 5C)**, giving two molecules of **glycerate 3-phosphate (GP, 3C)**.\n2. GP is reduced to **triose phosphate (TP)** using **ATP and reduced NADP**.\n3. Five of every six TP regenerate RuBP (using more ATP); one in six is used to make glucose, sucrose, starch, amino acids and lipids.\n\n**Pigments** can be separated by chromatography; Rf = distance moved by pigment ÷ distance moved by solvent."
      },
      {
        title: "Limiting factors and C4 plants",
        body: "A **limiting factor** is the factor in shortest supply that holds back the rate. The main ones are **light intensity, CO₂ concentration and temperature**. On a graph of rate against light intensity, where the curve levels off, something else (often CO₂) is limiting.\n\nGlasshouse growers in Mauritius can raise CO₂ and use shade cloth to keep temperatures suitable, so that no single factor holds back growth.\n\n**The problem with RuBisCO:** at high temperature and low CO₂ it also binds **oxygen**, wasting energy (photorespiration).\n\n**C4 plants**, including **sugar cane** and maize, avoid this:\n- In **mesophyll cells**, **PEP carboxylase** (which does not bind O₂) fixes CO₂ into a 4-carbon acid.\n- The 4C acid passes to tightly packed **bundle sheath cells**, where CO₂ is released at high concentration around RuBisCO.\n- The Calvin cycle runs in the bundle sheath, kept away from the oxygen-rich air spaces.\n\nThis is one reason sugar cane grows so well in the hot, bright Mauritian summer. Its optimum temperature is higher than that of C3 crops such as wheat."
      }
    ],
    facts: [
      {
        name: "Light-dependent reactions",
        note: "Thylakoids; photolysis releases O₂; produce ATP and reduced NADP."
      },
      {
        name: "Calvin cycle",
        note: "Stroma; RuBisCO fixes CO₂ + RuBP → 2 GP; GP reduced to TP using ATP and reduced NADP; RuBP regenerated."
      },
      {
        name: "Limiting factor",
        note: "The factor in shortest supply that restricts the rate of photosynthesis."
      },
      {
        name: "C4 plants",
        note: "PEP carboxylase fixes CO₂ in mesophyll; CO₂ released to RuBisCO in bundle sheath cells; e.g. sugar cane, maize."
      }
    ],
    quiz: [
      {
        q: "What are the products of non-cyclic photophosphorylation passed to the Calvin cycle?",
        options: [
          "ATP and reduced NADP",
          "Glucose and oxygen",
          "RuBP and CO₂",
          "ATP only"
        ],
        answer: 0,
        why: "The Calvin cycle uses ATP and reduced NADP to reduce GP to TP."
      },
      {
        q: "Which enzyme fixes carbon dioxide in the Calvin cycle?",
        options: [
          "ATP synthase",
          "PEP carboxylase",
          "RuBisCO",
          "Amylase"
        ],
        answer: 2,
        why: "RuBisCO combines CO₂ with RuBP."
      },
      {
        q: "The light is switched off. What happens at first to GP and RuBP?",
        options: [
          "Both fall",
          "GP falls, RuBP rises",
          "Both rise",
          "GP rises, RuBP falls"
        ],
        answer: 3,
        why: "Without ATP and reduced NADP, GP is not reduced and builds up, while RuBP is still used but not regenerated."
      },
      {
        q: "A pigment moves 4.2 cm while the solvent moves 8.4 cm. Its Rf value is:",
        options: [
          "2.0",
          "0.50",
          "12.6",
          "0.42"
        ],
        answer: 1,
        why: "Rf = 4.2 ÷ 8.4 = 0.50."
      }
    ],
    written: {
      prompt: "(a) Describe the roles of RuBP, RuBisCO, ATP and reduced NADP in the Calvin cycle. (b) Sugar cane continues to photosynthesise rapidly on hot, bright days when C3 plants slow down. Explain how its leaf structure and biochemistry allow this.",
      outline: "(a) RuBP (5C) is the CO₂ acceptor; RuBisCO catalyses CO₂ + RuBP → 2 GP; ATP provides energy and reduced NADP provides hydrogen to reduce GP to TP; ATP also used to regenerate RuBP from TP (5 of 6 TP). (b) C4 plant: PEP carboxylase in mesophyll fixes CO₂ (high affinity, no O₂ binding) into 4C compound; transported to bundle sheath cells (Kranz anatomy) and CO₂ released; high CO₂ concentration around RuBisCO, isolated from O₂, so little photorespiration; enzymes with higher optimum temperature; so rate stays high when stomata partly close in heat."
    },
    cards: [
      [
        "Where is the Calvin cycle?",
        "In the stroma of the chloroplast."
      ],
      [
        "What is photolysis?",
        "Splitting of water by light energy: releases H⁺, electrons and O₂."
      ],
      [
        "Cyclic photophosphorylation makes…",
        "ATP only (PSI only)."
      ],
      [
        "Why is sugar cane a C4 plant?",
        "It first fixes CO₂ with PEP carboxylase into a 4-carbon acid."
      ]
    ]
  },
  {
    id: "homeostasis",
    grade: 13,
    title: "Homeostasis",
    summary: "Negative feedback, control of blood glucose and body temperature.",
    sections: [
      {
        title: "Negative feedback",
        body: "**Homeostasis** keeps the internal environment within narrow limits: temperature, blood glucose, water potential.\n\n**Negative feedback**: a change is detected by **receptors**, a **coordinator** (brain or gland) responds, and **effectors** bring the value back to the **set point**.\n\n**Blood glucose**:\n- Too high → pancreas β cells release **insulin** → liver and muscle cells take in glucose and store it as **glycogen**.\n- Too low → α cells release **glucagon** → liver breaks glycogen down to glucose.\n\n**Diabetes** (type 1: no insulin; type 2: cells respond poorly) is very common in Mauritius; diet and exercise matter."
      },
      {
        title: "Temperature control",
        body: "The **hypothalamus** detects blood temperature.\n\n**Too hot**: sweating (evaporation cools), **vasodilation** (more blood to skin surface), hairs lie flat.\n**Too cold**: shivering (muscle respiration releases heat), **vasoconstriction**, hairs raised, less sweating.\n\nThe **kidney** also controls water balance: **ADH** from the pituitary makes collecting ducts more permeable, so more water is reabsorbed when the body is short of water."
      }
    ],
    facts: [
      {
        name: "Negative feedback",
        note: "A change triggers a response that reverses it, back to the set point."
      },
      {
        name: "Insulin and glucagon",
        note: "Insulin lowers blood glucose; glucagon raises it."
      },
      {
        name: "Hypothalamus",
        note: "Detects blood temperature and coordinates temperature control."
      }
    ],
    quiz: [
      {
        q: "Which hormone lowers blood glucose?",
        options: [
          "Glucagon",
          "Adrenaline",
          "Insulin",
          "ADH"
        ],
        answer: 2,
        why: "Insulin promotes glucose uptake."
      },
      {
        q: "Vasodilation in the skin helps to:",
        options: [
          "keep warm",
          "lose heat",
          "store glucose",
          "make sweat"
        ],
        answer: 1,
        why: "More blood near the surface loses heat."
      },
      {
        q: "ADH increases:",
        options: [
          "sweating",
          "water reabsorption in the kidney",
          "insulin release",
          "heart rate"
        ],
        answer: 1,
        why: "It makes collecting ducts more permeable."
      },
      {
        q: "Glycogen is stored mainly in the:",
        options: [
          "brain",
          "liver and muscles",
          "kidney",
          "skin"
        ],
        answer: 1,
        why: "Liver and muscle cells store glycogen."
      }
    ],
    written: {
      prompt: "Describe and explain how blood glucose concentration is returned to normal after a meal rich in carbohydrates. Use the term negative feedback.",
      outline: "Glucose rises after digestion/absorption; detected by β cells of islets of Langerhans; insulin secreted into blood; liver/muscle cells take up glucose (more channel proteins), convert to glycogen, respiration increases; level falls; insulin secretion decreases: negative feedback."
    },
    cards: [
      [
        "Cells that release insulin",
        "β cells in the islets of Langerhans (pancreas)."
      ],
      [
        "Response to cold",
        "Shivering, vasoconstriction, hairs raised."
      ],
      [
        "Define homeostasis",
        "Keeping the internal environment within narrow limits."
      ]
    ]
  },
  {
    id: "control-coordination",
    grade: 13,
    title: "Control and coordination",
    summary: "How nerve impulses are generated and passed across synapses, how muscles contract, and how plants respond with electrical signals and hormones.",
    sections: [
      {
        title: "Nerve impulses and synapses",
        body: "**Resting potential** (about **−70 mV**): the **Na⁺/K⁺ pump** moves 3 Na⁺ out for 2 K⁺ in, and the membrane is more permeable to K⁺, so the inside is negative.\n\n**Action potential:**\n1. A stimulus opens some Na⁺ channels; if the **threshold** is reached, many **voltage-gated Na⁺ channels** open: **depolarisation** to about +30 mV.\n2. Na⁺ channels close; **K⁺ channels open**, K⁺ leaves: **repolarisation**.\n3. Brief **hyperpolarisation**, then the resting potential is restored.\n\nThe **refractory period** ensures impulses travel **one way** and are separate. Action potentials are **all-or-nothing**: a stronger stimulus gives **more frequent** impulses, not bigger ones.\n\n**Myelinated neurones** conduct faster by **saltatory conduction**: the impulse jumps between **nodes of Ranvier**.\n\n**Cholinergic synapse:**\n- Impulse arrives → **Ca²⁺ channels open**, Ca²⁺ enters the presynaptic knob.\n- Vesicles release **acetylcholine** by exocytosis.\n- ACh binds receptors on the postsynaptic membrane → Na⁺ enters → new action potential.\n- **Acetylcholinesterase** breaks ACh down so the signal stops."
      },
      {
        title: "Muscle contraction and plant responses",
        body: "**Sliding filament model:** an action potential spreads along the muscle fibre and into **T-tubules**; the **sarcoplasmic reticulum releases Ca²⁺**. Ca²⁺ binds **troponin**, which moves **tropomyosin** to expose binding sites on **actin**. **Myosin heads** bind, pivot (power stroke) and detach using **ATP**. Actin slides past myosin; the **sarcomere shortens** (the I band and H zone get narrower; the A band stays the same).\n\n**Hormonal vs nervous control:**\n| Nervous | Hormonal |\n|---|---|\n| electrical impulses along neurones | chemicals in the blood |\n| very fast, short-lived | slower, longer-lasting |\n| precise target | can act on many tissues |\n\n**Plants** also coordinate responses:\n- The **Venus fly trap** closes when trigger hairs are touched twice in quick succession; action potentials cause rapid changes in cell turgor.\n- **Auxin (IAA)** promotes cell elongation by stimulating proton pumps; H⁺ acidifies the cell wall, activating **expansins** that loosen it.\n- **Gibberellin** triggers seed germination: it leads to **amylase** production, which breaks down starch in the endosperm into sugars for the embryo. Gibberellin also causes stem elongation."
      }
    ],
    facts: [
      {
        name: "Resting potential",
        note: "About −70 mV; maintained by the Na⁺/K⁺ pump and greater membrane permeability to K⁺."
      },
      {
        name: "Action potential",
        note: "Na⁺ in (depolarisation), K⁺ out (repolarisation); all-or-nothing; refractory period gives one-way travel."
      },
      {
        name: "Cholinergic synapse",
        note: "Ca²⁺ entry triggers acetylcholine release; ACh binds receptors; acetylcholinesterase removes it."
      },
      {
        name: "Sliding filament",
        note: "Ca²⁺ binds troponin, tropomyosin moves, myosin heads bind actin and pull it using ATP."
      },
      {
        name: "Gibberellin",
        note: "Stimulates amylase production in germinating seeds and stem elongation."
      }
    ],
    quiz: [
      {
        q: "Which ion floods into the axon during depolarisation?",
        options: [
          "K⁺",
          "Ca²⁺",
          "Na⁺",
          "Cl⁻"
        ],
        answer: 2,
        why: "Voltage-gated Na⁺ channels open and Na⁺ diffuses in."
      },
      {
        q: "An impulse travels 0.60 m along an axon in 0.010 s. What is its speed?",
        options: [
          "6.0 m s⁻¹",
          "60 m s⁻¹",
          "0.006 m s⁻¹",
          "600 m s⁻¹"
        ],
        answer: 1,
        why: "Speed = 0.60 ÷ 0.010 = 60 m s⁻¹."
      },
      {
        q: "What triggers the release of acetylcholine from the presynaptic knob?",
        options: [
          "Entry of calcium ions",
          "Exit of sodium ions",
          "Breakdown by acetylcholinesterase",
          "Binding of ATP to myosin"
        ],
        answer: 0,
        why: "Ca²⁺ entering the knob causes vesicles to fuse with the membrane."
      },
      {
        q: "During muscle contraction, which band stays the same length?",
        options: [
          "I band",
          "H zone",
          "Sarcomere",
          "A band"
        ],
        answer: 3,
        why: "The A band is the length of the myosin filaments, which do not shorten."
      }
    ],
    written: {
      prompt: "(a) Describe how an impulse is passed across a cholinergic synapse. (b) Organophosphate insecticides inhibit acetylcholinesterase. Suggest and explain their effect on muscles of an insect. (c) Explain why myelinated neurones conduct impulses faster than unmyelinated ones.",
      outline: "(a) Action potential reaches presynaptic knob; voltage-gated Ca²⁺ channels open, Ca²⁺ diffuses in; vesicles move and fuse with membrane; ACh released by exocytosis, diffuses across cleft; binds receptors on postsynaptic membrane; Na⁺ channels open, depolarisation; ACh broken down by acetylcholinesterase, products reabsorbed. (b) ACh not broken down, stays bound; postsynaptic membrane repeatedly depolarised; muscles contract continuously / cannot relax (paralysis). (c) Myelin insulates; depolarisation only at nodes of Ranvier; impulse jumps node to node (saltatory conduction), fewer depolarisations needed."
    },
    cards: [
      [
        "Resting potential value",
        "About −70 mV."
      ],
      [
        "What does the refractory period do?",
        "Makes impulses one-way and separate."
      ],
      [
        "Role of Ca²⁺ in muscle",
        "Binds troponin, moving tropomyosin to expose actin binding sites."
      ],
      [
        "Gibberellin in seeds",
        "Switches on amylase production to break down starch."
      ]
    ]
  },
  {
    id: "inherited-change",
    grade: 13,
    title: "Inherited change",
    summary: "How meiosis creates variation, and how to solve monohybrid, dihybrid, sex-linked, codominance and epistasis crosses.",
    sections: [
      {
        title: "Meiosis and variation",
        body: "**Meiosis** makes **haploid** gametes from a diploid cell in two divisions. It produces genetic variation by:\n- **Crossing over** (prophase I): non-sister chromatids of homologous chromosomes exchange sections at **chiasmata**, giving new combinations of alleles.\n- **Independent assortment** (metaphase I): each homologous pair lines up independently, so a human can make 2²³ combinations of chromosomes.\n- **Random fertilisation**: any gamete can fuse with any other.\n\n**Key terms:**\n| Term | Meaning |\n|---|---|\n| gene | length of DNA coding for a polypeptide |\n| allele | an alternative form of a gene |\n| homozygous | two identical alleles (AA or aa) |\n| heterozygous | two different alleles (Aa) |\n| dominant | expressed in the heterozygote |\n| codominant | both alleles expressed (e.g. Iᴬ Iᴮ gives blood group AB) |\n\n**Test cross:** cross the organism showing the dominant phenotype with a **homozygous recessive**. All dominant offspring → parent was AA; about half recessive → parent was Aa."
      },
      {
        title: "Genetic crosses",
        body: "**Dihybrid cross:** two genes on **different chromosomes**. AaBb × AaBb gives the ratio **9 : 3 : 3 : 1**. A test cross AaBb × aabb gives **1 : 1 : 1 : 1**.\n\n**Linkage:** if two genes are on the **same chromosome**, they tend to be inherited together, so the parental combinations appear more often than expected; recombinants come from crossing over.\n\n**Sex linkage:** genes on the X chromosome. Haemophilia: Xᴴ normal, Xʰ affected.\n\nCarrier mother XᴴXʰ × normal father XᴴY:\n| | Xᴴ | Y |\n|---|---|---|\n| **Xᴴ** | XᴴXᴴ | XᴴY |\n| **Xʰ** | XᴴXʰ | XʰY |\n\nEach child has a 1 in 4 chance of being an affected son; **half of the sons** are affected and half of the daughters are carriers.\n\n**Epistasis:** one gene affects the expression of another. In some animals, a recessive pair at one gene (ee) prevents any pigment, whatever alleles are at the colour gene, changing the 9 : 3 : 3 : 1 ratio to 9 : 3 : 4.\n\n**Gene control:** genes can be switched on or off, e.g. the **lac operon** in bacteria and **transcription factors** in eukaryotes."
      }
    ],
    facts: [
      {
        name: "Sources of variation in meiosis",
        note: "Crossing over in prophase I, independent assortment in metaphase I, and random fertilisation."
      },
      {
        name: "Dihybrid ratios",
        note: "AaBb × AaBb gives 9 : 3 : 3 : 1; AaBb × aabb gives 1 : 1 : 1 : 1 (unlinked genes)."
      },
      {
        name: "Sex linkage",
        note: "Genes on the X chromosome; males have one X, so a single recessive allele is expressed."
      },
      {
        name: "Codominance",
        note: "Both alleles are expressed in the heterozygote, e.g. blood group AB."
      },
      {
        name: "Test cross",
        note: "Cross with a homozygous recessive to find whether a dominant phenotype is homozygous or heterozygous."
      }
    ],
    quiz: [
      {
        q: "In which stage of meiosis does crossing over occur?",
        options: [
          "Metaphase I",
          "Anaphase II",
          "Telophase I",
          "Prophase I"
        ],
        answer: 3,
        why: "Homologous chromosomes pair up and exchange sections during prophase I."
      },
      {
        q: "What ratio is expected from AaBb × aabb (genes unlinked)?",
        options: [
          "9 : 3 : 3 : 1",
          "1 : 1 : 1 : 1",
          "3 : 1",
          "1 : 2 : 1"
        ],
        answer: 1,
        why: "AaBb makes four gamete types in equal numbers; aabb gives only ab."
      },
      {
        q: "A carrier woman (XᴴXʰ) and an unaffected man have a son. What is the chance he has haemophilia?",
        options: [
          "1/2",
          "1/4",
          "0",
          "1"
        ],
        answer: 0,
        why: "Sons get Y from the father and either Xᴴ or Xʰ from the mother: 1 in 2."
      },
      {
        q: "A dihybrid cross gives 9 : 3 : 4 instead of 9 : 3 : 3 : 1. This suggests:",
        options: [
          "sex linkage",
          "codominance",
          "epistasis",
          "mutation"
        ],
        answer: 2,
        why: "One gene masking the expression of another merges two classes into one."
      }
    ],
    written: {
      prompt: "Priya has blood group A and her husband Ravi has blood group B. Their first child has blood group O. (a) Using the alleles Iᴬ, Iᴮ and Iᴼ, give the genotypes of Priya, Ravi and the child. (b) Draw a genetic diagram to show the possible blood groups of their future children and the probability of each. (c) Explain why blood group AB shows codominance.",
      outline: "(a) Priya IᴬIᴼ, Ravi IᴮIᴼ, child IᴼIᴼ (each parent must carry Iᴼ). (b) Gametes Iᴬ, Iᴼ and Iᴮ, Iᴼ; Punnett square: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), IᴼIᴼ (O); each 1/4 (25 %). (c) In IᴬIᴮ both alleles are expressed: red cells carry both A and B antigens; neither is dominant."
    },
    cards: [
      [
        "Two ways meiosis creates variation",
        "Crossing over and independent assortment."
      ],
      [
        "Dihybrid ratio for two heterozygotes",
        "9 : 3 : 3 : 1"
      ],
      [
        "Why are sex-linked conditions more common in males?",
        "Males have one X, so one recessive allele is enough."
      ],
      [
        "Epistasis",
        "One gene affects the expression of another gene."
      ]
    ]
  },
  {
    id: "selection-evolution",
    grade: 13,
    title: "Selection and evolution",
    summary: "Continuous and discontinuous variation, natural and artificial selection, the Hardy–Weinberg principle and how new species form.",
    sections: [
      {
        title: "Variation and natural selection",
        body: "**Discontinuous variation:** distinct categories, usually one or two genes, little environmental effect (blood groups). **Continuous variation:** a range of values, **many genes (polygenes)** plus the environment (height, leaf length).\n\n**Natural selection:**\n1. Populations show **variation**, partly caused by mutation.\n2. More offspring are produced than can survive: **competition**.\n3. Individuals with **advantageous alleles** are more likely to survive and **reproduce**.\n4. They pass these alleles on; the **allele frequency** rises over generations.\n\n**Types of selection:**\n| Type | Favours | Example |\n|---|---|---|\n| stabilising | the average | human birth mass |\n| directional | one extreme | antibiotic resistance in bacteria |\n| disruptive | both extremes | two beak sizes for two seed sizes |\n\n**Antibiotic resistance:** a random mutation gives resistance; the antibiotic kills the others; resistant bacteria multiply and can pass the gene on plasmids. Finishing a course and avoiding unnecessary antibiotics slows this.\n\n**Genetic drift** in a small population can change allele frequencies by chance, as on isolated islands."
      },
      {
        title: "Hardy–Weinberg, artificial selection and speciation",
        body: "**Hardy–Weinberg equations** (two alleles, frequencies p and q):\n\n**p + q = 1**  and  **p² + 2pq + q² = 1**\n\nwhere p² = homozygous dominant, 2pq = heterozygous, q² = homozygous recessive.\n\n**Worked example:** 4 % of a population show a recessive condition. q² = 0.04, so q = 0.2 and p = 0.8. Carriers: 2pq = 2 × 0.8 × 0.2 = **0.32 (32 %)**.\n\nThe principle assumes a large population, random mating, and no selection, mutation or migration.\n\n**Artificial selection:** people choose parents with desired features. Sugar cane breeders in Mauritius cross and select varieties for high sugar content and disease resistance; crops like modern maize and wheat have been bred in the same way.\n\n**Speciation:** a new species forms when populations become **reproductively isolated**:\n- **Allopatric:** a geographical barrier (sea, mountain) separates them; different selection pressures act; eventually they cannot interbreed.\n- **Sympatric:** in the same place, by behaviour, timing or **polyploidy** in plants.\n\nIsland species, like the dodo of Mauritius, often evolved without ground predators, which made them vulnerable when new animals arrived."
      }
    ],
    facts: [
      {
        name: "Natural selection",
        note: "Variation, overproduction, competition, survival and reproduction of the best adapted, change in allele frequency."
      },
      {
        name: "Hardy–Weinberg",
        note: "p + q = 1; p² + 2pq + q² = 1; assumes large, randomly mating population with no selection, mutation or migration."
      },
      {
        name: "Types of selection",
        note: "Stabilising favours the mean; directional one extreme; disruptive both extremes."
      },
      {
        name: "Allopatric speciation",
        note: "Geographical isolation, different selection pressures, reproductive isolation."
      }
    ],
    quiz: [
      {
        q: "Which is an example of directional selection?",
        options: [
          "Human birth mass staying near average",
          "Two beak sizes in one finch population",
          "Bacteria becoming resistant to an antibiotic",
          "Blood groups in humans"
        ],
        answer: 2,
        why: "The population shifts towards the resistant extreme."
      },
      {
        q: "If q = 0.3, what is the frequency of heterozygotes?",
        options: [
          "0.09",
          "0.42",
          "0.49",
          "0.21"
        ],
        answer: 1,
        why: "p = 0.7; 2pq = 2 × 0.7 × 0.3 = 0.42."
      },
      {
        q: "Height in humans is an example of:",
        options: [
          "continuous variation",
          "discontinuous variation",
          "codominance",
          "sex linkage"
        ],
        answer: 0,
        why: "Many genes plus environment give a range of values."
      },
      {
        q: "Which is needed for allopatric speciation?",
        options: [
          "Polyploidy",
          "Random mating between groups",
          "No mutations",
          "A geographical barrier"
        ],
        answer: 3,
        why: "Allopatric speciation begins with populations separated by a physical barrier."
      }
    ],
    written: {
      prompt: "In a population of 2000 people, 9 % have a recessive condition (aa). (a) Use the Hardy–Weinberg equations to calculate the frequencies of the two alleles and the number of carriers. (b) State two conditions needed for the equations to hold. (c) Explain how natural selection could change the allele frequencies if the condition reduced survival before reproduction.",
      outline: "(a) q² = 0.09, q = 0.3, p = 0.7. 2pq = 0.42; carriers = 0.42 × 2000 = 840. (b) Any two: large population; random mating; no selection; no mutation; no migration. (c) aa individuals less likely to survive and reproduce; fewer a alleles passed on; q falls over generations (slowly, since a hides in heterozygotes, which are not selected against); allele frequency of A rises."
    },
    cards: [
      [
        "Hardy–Weinberg equations",
        "p + q = 1 and p² + 2pq + q² = 1"
      ],
      [
        "Stabilising selection",
        "Favours the average; extremes are selected against."
      ],
      [
        "Allopatric vs sympatric",
        "Allopatric: separated by geography. Sympatric: same place."
      ],
      [
        "Artificial selection",
        "Humans choose which individuals breed for desired traits."
      ]
    ]
  },
  {
    id: "classification",
    grade: 13,
    title: "Classification, biodiversity and conservation",
    summary: "How living things are classified, how biodiversity is measured in the field, and how Mauritius protects its endangered species.",
    sections: [
      {
        title: "Classification and measuring biodiversity",
        body: "**Three domains:** **Bacteria**, **Archaea** and **Eukarya** (all eukaryotes). Eukarya are divided into four kingdoms: **Protoctista, Fungi, Plantae, Animalia**.\n\n**Taxonomic hierarchy:** domain, kingdom, phylum, class, order, family, genus, species. A species is named by the **binomial system**, e.g. *Homo sapiens*.\n\n**Viruses** are not placed in any domain: they are not cells. They are classified by their nucleic acid (DNA or RNA, single- or double-stranded).\n\n**Biodiversity** includes **ecosystem diversity, species diversity** (richness and evenness) and **genetic diversity** within a species.\n\n**Field methods:**\n- **Quadrats** placed at random for even habitats; a **transect** across a gradient (such as shore to inland).\n- **Mark–release–recapture** for mobile animals: N = (n₁ × n₂) ÷ m. If 40 crabs are marked, and a later sample of 50 includes 10 marked: N = 40 × 50 ÷ 10 = **200**.\n\n**Simpson's index of diversity:** D = 1 − Σ(n/N)². A value close to 1 means high diversity. Example: three species with 10, 10 and 20 individuals (N = 40): Σ(n/N)² = 0.0625 + 0.0625 + 0.25 = 0.375, so D = **0.625**."
      },
      {
        title: "Conservation",
        body: "**Threats** to biodiversity: habitat loss, invasive species, overexploitation, pollution and climate change.\n\n**Mauritius as an example:** the island's native forest has been reduced to a small fraction of its original area, and invasive plants such as strawberry guava compete with native trees. Introduced rats, monkeys and mongooses prey on native birds and eggs.\n\n**Conservation methods:**\n- **Protected areas**: the Black River Gorges National Park protects native upland forest.\n- **Island reserves**: Île aux Aigrettes and Round Island have been cleared of introduced animals and replanted with native species.\n- **Captive breeding and reintroduction**: the **Mauritius kestrel** fell to only a handful of wild birds in the 1970s; captive breeding and release helped it recover. The **pink pigeon** and **echo parakeet** were also saved from near extinction this way.\n- **Seed banks** and **botanic gardens** store genetic diversity.\n- **Assisted reproduction** (IVF, embryo transfer, frozen sperm) in zoos.\n\n**International agreements:** **CITES** controls trade in endangered species.\n\nReasons to conserve: ecosystem services (pollination, clean water, coastal protection by coral reefs), possible new medicines, and the moral value of species."
      }
    ],
    facts: [
      {
        name: "Three domains",
        note: "Bacteria, Archaea and Eukarya; Eukarya contains Protoctista, Fungi, Plantae and Animalia."
      },
      {
        name: "Mark–release–recapture",
        note: "Population estimate N = (n₁ × n₂) ÷ m, where m is the number of marked animals recaptured."
      },
      {
        name: "Simpson's index",
        note: "D = 1 − Σ(n/N)²; values nearer 1 mean higher diversity."
      },
      {
        name: "Conservation methods",
        note: "Protected areas, removal of invasive species, captive breeding and reintroduction, seed banks, CITES."
      }
    ],
    quiz: [
      {
        q: "Which domain includes fungi?",
        options: [
          "Bacteria",
          "Archaea",
          "Eukarya",
          "Protoctista"
        ],
        answer: 2,
        why: "Fungi are eukaryotes, so they are in the domain Eukarya."
      },
      {
        q: "60 snails are marked. A second sample of 45 contains 9 marked snails. Estimate the population.",
        options: [
          "300",
          "540",
          "2700",
          "114"
        ],
        answer: 0,
        why: "N = 60 × 45 ÷ 9 = 300."
      },
      {
        q: "Why are viruses not placed in any domain?",
        options: [
          "They have no proteins",
          "They contain only DNA",
          "They live only in the sea",
          "They are not made of cells"
        ],
        answer: 3,
        why: "The domain system classifies cellular organisms; viruses are non-cellular."
      },
      {
        q: "A habitat has a Simpson's index of 0.15. This means:",
        options: [
          "very high diversity",
          "low diversity",
          "15 species",
          "15 % of species are endangered"
        ],
        answer: 1,
        why: "D close to 0 shows low diversity, often one species dominating."
      }
    ],
    written: {
      prompt: "Leena samples two areas of a Mauritian forest. Site A: five tree species with 8 individuals each. Site B: one species with 32 individuals and four species with 2 each. (a) Calculate Simpson's index of diversity, D = 1 − Σ(n/N)², for each site. (b) Compare the two sites and suggest a reason for the difference. (c) Describe two methods used in Mauritius to conserve endangered native species.",
      outline: "(a) Both N = 40. Site A: each n/N = 0.2, (0.2)² = 0.04, Σ = 5 × 0.04 = 0.20, D = 0.80. Site B: (32/40)² = 0.64; (2/40)² = 0.0025 × 4 = 0.01; Σ = 0.65; D = 0.35. (b) Site A more diverse: species richness same but A is even; B dominated by one species, possibly an invasive plant such as strawberry guava. (c) Any two described: national park/protected areas (Black River Gorges); island reserves cleared of introduced animals and replanted (Île aux Aigrettes, Round Island); captive breeding and release (Mauritius kestrel, pink pigeon, echo parakeet); weeding invasive plants; seed banks."
    },
    cards: [
      [
        "Taxonomic hierarchy",
        "Domain, kingdom, phylum, class, order, family, genus, species."
      ],
      [
        "Mark–release–recapture formula",
        "N = (n₁ × n₂) ÷ m"
      ],
      [
        "Three levels of biodiversity",
        "Ecosystem, species and genetic."
      ],
      [
        "A Mauritian bird saved by captive breeding",
        "Mauritius kestrel (also pink pigeon, echo parakeet)."
      ]
    ]
  },
  {
    id: "genetic-technology",
    grade: 13,
    title: "Genetic technology",
    summary: "How genes are cut, copied, inserted and analysed, and how these tools are used in medicine and agriculture.",
    sections: [
      {
        title: "Tools of genetic technology",
        body: "**Recombinant DNA** is DNA made by joining pieces from different sources.\n\n**Making human insulin in bacteria:**\n1. Obtain the gene: isolate **mRNA** for insulin and use **reverse transcriptase** to make **cDNA** (no introns).\n2. Cut a **plasmid** with the same **restriction enzyme** to give complementary **sticky ends**.\n3. Join gene and plasmid with **DNA ligase**.\n4. Put the plasmid into bacteria (**transformation**).\n5. Identify transformed bacteria with **marker genes** (e.g. one coding for green fluorescent protein or antibiotic resistance).\n6. Grow them in fermenters and purify the insulin.\n\n**PCR (polymerase chain reaction)** copies DNA:\n| Step | Temperature | Event |\n|---|---|---|\n| denature | about 95 °C | strands separate |\n| anneal | about 55–65 °C | primers bind |\n| extend | about 72 °C | **Taq polymerase** builds new strands |\n\nEach cycle doubles the DNA: one molecule after n cycles gives **2ⁿ** copies (10 cycles → 1024).\n\n**Gel electrophoresis:** DNA is negatively charged (phosphate groups) so moves towards the **anode (+)**; **smaller fragments move further**."
      },
      {
        title: "Uses and issues",
        body: "**In medicine:**\n- **Genetic screening** for alleles such as those causing cystic fibrosis or haemophilia; prenatal and carrier testing.\n- **Gene therapy:** delivering a working allele into cells using **viral vectors** or **liposomes**. Somatic therapy affects only the patient; germ-line therapy would be inherited and is not allowed for humans in most countries.\n- **Microarrays** test thousands of genes at once, showing which genes are expressed.\n- **Bioinformatics** stores and compares sequences in databases.\n\n**In agriculture:**\n- **Herbicide-resistant** crops (e.g. resistant to glyphosate) so weeds can be sprayed without harming the crop.\n- **Insect-resistant Bt crops** making a protein toxic to certain insect larvae, reducing insecticide spraying.\n- **Vitamin A-enriched (Golden) rice** to reduce deficiency.\n\n**Issues to weigh:**\n| For | Against |\n|---|---|\n| higher yields, less spraying | gene flow to wild relatives |\n| medicines made cheaply | herbicide-resistant weeds |\n| early diagnosis | cost of seed; dependence on companies |\n| | ethical concerns about genetic information and privacy |"
      }
    ],
    facts: [
      {
        name: "Restriction enzyme",
        note: "Cuts DNA at a specific base sequence, often leaving sticky ends."
      },
      {
        name: "DNA ligase",
        note: "Joins sugar-phosphate backbones of DNA fragments, e.g. a gene into a plasmid."
      },
      {
        name: "PCR",
        note: "Denature ~95 °C, anneal primers ~55–65 °C, extend with Taq polymerase ~72 °C; DNA doubles each cycle."
      },
      {
        name: "Gel electrophoresis",
        note: "DNA moves towards the anode; smaller fragments travel further."
      },
      {
        name: "Gene therapy",
        note: "Inserting a working allele into a patient's cells using a viral vector or liposomes."
      }
    ],
    quiz: [
      {
        q: "Starting from one DNA molecule, how many copies are there after 5 PCR cycles?",
        options: [
          "10",
          "25",
          "32",
          "64"
        ],
        answer: 2,
        why: "2⁵ = 32."
      },
      {
        q: "Why is Taq polymerase used in PCR?",
        options: [
          "It is not denatured at high temperatures",
          "It cuts DNA at specific sites",
          "It joins sticky ends",
          "It makes cDNA from mRNA"
        ],
        answer: 0,
        why: "It comes from a bacterium living in hot springs, so it survives the 95 °C steps."
      },
      {
        q: "In gel electrophoresis, which fragments travel furthest?",
        options: [
          "The largest",
          "Those with the most guanine",
          "Positively charged ones",
          "The smallest"
        ],
        answer: 3,
        why: "Small fragments move through the gel more easily."
      },
      {
        q: "Which enzyme makes cDNA from mRNA?",
        options: [
          "DNA ligase",
          "Reverse transcriptase",
          "Restriction enzyme",
          "RNA polymerase"
        ],
        answer: 1,
        why: "Reverse transcriptase builds DNA from an RNA template."
      }
    ],
    written: {
      prompt: "(a) Describe how the human insulin gene can be inserted into a bacterium and how bacteria that have taken up the gene are identified. (b) A forensic scientist starts with 4 molecules of DNA. How many molecules are there after 10 cycles of PCR? (c) Give one advantage and one concern of growing herbicide-resistant crops.",
      outline: "(a) mRNA for insulin isolated from pancreatic cells; reverse transcriptase makes cDNA; add sticky ends / cut with same restriction enzyme as plasmid; complementary sticky ends join, DNA ligase seals; plasmid taken up by bacteria (heat shock/calcium ions); marker gene (e.g. GFP or antibiotic resistance) used to identify transformed bacteria; grow in fermenter, extract insulin. (b) 4 × 2¹⁰ = 4 × 1024 = 4096. (c) Advantage: weeds controlled with fewer, targeted sprays, higher yield. Concern: gene could spread to wild relatives creating resistant weeds; reduced biodiversity; reliance on one herbicide."
    },
    cards: [
      [
        "Three PCR temperatures",
        "95 °C denature, 55–65 °C anneal, 72 °C extend."
      ],
      [
        "Role of a marker gene",
        "Shows which cells have taken up the recombinant plasmid."
      ],
      [
        "Direction DNA moves in a gel",
        "Towards the anode (positive), smallest furthest."
      ],
      [
        "What is cDNA?",
        "DNA copied from mRNA by reverse transcriptase; no introns."
      ]
    ]
  },
  {
    id: "statistics-biology",
    grade: 13,
    title: "Statistics in biology",
    summary: "Choosing and using the chi-squared test, t-test, Pearson's and Spearman's correlation, standard deviation and standard error.",
    sections: [
      {
        title: "Spread and comparing means",
        body: "**Standard deviation (s)** measures the spread of data around the mean. About 68 % of normally distributed values lie within ±1 s of the mean.\n\n**Standard error of the mean:** **SM = s ÷ √n**. The true mean is likely (95 %) to lie within **±2 SM** of the sample mean. These are drawn as **error bars**: if the ±2 SM bars of two means **do not overlap**, the difference is probably significant.\n\n**Worked example:** s = 2.0 mm, n = 16 → SM = 2.0 ÷ 4 = **0.50 mm**.\n\n**The t-test** compares the **means of two samples** of continuous data that are roughly normally distributed:\n\nt = |x̄₁ − x̄₂| ÷ √(s₁²/n₁ + s₂²/n₂), with degrees of freedom = n₁ + n₂ − 2.\n\n**Using any test:**\n1. State the **null hypothesis** (no difference / no association).\n2. Calculate the statistic.\n3. Compare with the **critical value** at **p = 0.05**.\n4. If the calculated value is **greater** than the critical value, **reject the null hypothesis**: the difference is significant (less than a 5 % probability of being due to chance)."
      },
      {
        title: "Chi-squared and correlation",
        body: "**Chi-squared (χ²)** compares **observed** with **expected** counts in categories (for example, a genetic ratio):\n\n**χ² = Σ (O − E)² ÷ E**, degrees of freedom = number of categories − 1.\n\n**Worked example:** a cross expected 3 : 1 gave 110 tall and 50 short (total 160). Expected = 120 and 40.\n- (110 − 120)² ÷ 120 = 100 ÷ 120 = 0.83\n- (50 − 40)² ÷ 40 = 100 ÷ 40 = 2.50\n- χ² = **3.33**; df = 1; critical value at p = 0.05 is **3.84**.\n- 3.33 < 3.84: **accept the null hypothesis**: the results fit a 3 : 1 ratio.\n\n**Correlation** tests whether two variables are related (not whether one causes the other):\n- **Pearson's r** for data that are normally distributed with a linear relationship.\n- **Spearman's rank rs** for ranked or non-normal data: **rs = 1 − (6Σd²) ÷ (n(n² − 1))**.\n\nExample: n = 5, Σd² = 4 → rs = 1 − 24 ÷ 120 = **0.80**, a strong positive correlation. Values range from −1 to +1."
      }
    ],
    facts: [
      {
        name: "Standard error",
        note: "SM = s/√n; ±2 SM gives approximately 95 % confidence limits for the mean."
      },
      {
        name: "Chi-squared",
        note: "χ² = Σ(O − E)²/E; df = categories − 1; compares observed and expected frequencies."
      },
      {
        name: "t-test",
        note: "Compares two means of normally distributed continuous data; df = n₁ + n₂ − 2."
      },
      {
        name: "Spearman's rank",
        note: "rs = 1 − 6Σd²/(n(n² − 1)); for ranked or non-normal data; −1 to +1."
      },
      {
        name: "Significance",
        note: "If the calculated value exceeds the critical value at p = 0.05, reject the null hypothesis."
      }
    ],
    quiz: [
      {
        q: "Which test compares the mean leaf length of plants in sun and shade?",
        options: [
          "Chi-squared",
          "Spearman's rank",
          "Pearson's correlation",
          "t-test"
        ],
        answer: 3,
        why: "The t-test compares two means of continuous data."
      },
      {
        q: "A chi-squared test has five phenotype categories. How many degrees of freedom are there?",
        options: [
          "4",
          "5",
          "6",
          "3"
        ],
        answer: 0,
        why: "df = number of categories − 1 = 4."
      },
      {
        q: "s = 3.0 and n = 9. What is the standard error?",
        options: [
          "0.33",
          "1.0",
          "3.0",
          "27"
        ],
        answer: 1,
        why: "SM = 3.0 ÷ √9 = 3.0 ÷ 3 = 1.0."
      },
      {
        q: "n = 6 and Σd² = 7. What is Spearman's rs?",
        options: [
          "0.98",
          "0.20",
          "0.80",
          "0.60"
        ],
        answer: 2,
        why: "rs = 1 − (6 × 7) ÷ (6 × 35) = 1 − 42 ÷ 210 = 0.80."
      }
    ],
    written: {
      prompt: "A dihybrid cross was expected to give a 9 : 3 : 3 : 1 ratio. Of 160 offspring, Kavi counted 96, 28, 26 and 10 in the four phenotype classes. (a) State the null hypothesis. (b) Calculate χ². (c) The critical value at p = 0.05 for 3 degrees of freedom is 7.82. State and explain your conclusion.",
      outline: "(a) There is no significant difference between observed and expected numbers; any difference is due to chance. (b) Expected: 90, 30, 30, 10. (96 − 90)²/90 = 36/90 = 0.40; (28 − 30)²/30 = 4/30 = 0.13; (26 − 30)²/30 = 16/30 = 0.53; (10 − 10)²/10 = 0. χ² = 1.07 (1.06–1.07). (c) df = 3; 1.07 < 7.82, so accept the null hypothesis: the results fit 9 : 3 : 3 : 1; difference due to chance (probability greater than 0.05)."
    },
    cards: [
      [
        "Chi-squared formula",
        "χ² = Σ(O − E)²/E"
      ],
      [
        "When to use Spearman's rank",
        "Testing correlation in ranked or non-normally distributed data."
      ],
      [
        "Standard error of the mean",
        "s ÷ √n"
      ],
      [
        "Calculated value > critical value means…",
        "Reject the null hypothesis: significant."
      ]
    ]
  },
  {
    id: "practical-a2",
    grade: 13,
    title: "Planning, analysis and evaluation",
    summary: "How to plan a fair investigation, process and present the results, and evaluate the method and conclusions, as tested in the A Level planning paper.",
    sections: [
      {
        title: "Planning an investigation",
        body: "Start from a **testable hypothesis**: \"As light intensity increases, the rate of photosynthesis of pondweed increases.\"\n\n**Variables:**\n- **Independent:** what you change (light intensity, by distance of lamp).\n- **Dependent:** what you measure (volume of oxygen collected per minute).\n- **Standardised (controlled):** temperature (water bath), CO₂ (add the same mass of sodium hydrogencarbonate), same plant and length of stem, same time for each reading.\n\n**Range and intervals:** at least **five values** of the independent variable, e.g. lamp at 10, 15, 20, 25 and 30 cm. Light intensity is proportional to **1/d²**: moving the lamp from 10 cm to 20 cm reduces the intensity to **one quarter**.\n\n**Repeats:** at least three at each value, to spot anomalies and calculate a mean.\n\n**Control experiment:** shows the effect is caused by the independent variable, e.g. a boiled plant, or a tube with no plant.\n\n**Equipment detail:** name sizes and precision: 10 cm³ syringe, thermometer reading to 0.5 °C, stopwatch.\n\n**Risk assessment:** e.g. lamp gets hot: keep water away from the plug; use a heat shield."
      },
      {
        title: "Analysis and evaluation",
        body: "**Processing data:**\n- Calculate **means** (exclude anomalies, and say so).\n- Calculate **rates** (e.g. 12 cm³ in 4 min = **3.0 cm³ min⁻¹**) and **percentage changes**: (new − old) ÷ old × 100.\n- Plot the independent variable on the **x-axis**, with labelled axes and units; draw a smooth curve or line of best fit; add **error bars** (range or ±2 SM).\n\n**Conclusions:** describe the trend with figures, say whether it supports the hypothesis and link to biology. Use statistics where possible (a t-test, chi-squared or correlation coefficient).\n\n**Evaluation:**\n| Term | Meaning |\n|---|---|\n| **accurate** | close to the true value |\n| **precise** | repeated readings close together |\n| **reliable / repeatable** | the same results when repeated |\n| **valid** | measures what it claims, other variables controlled |\n\n**Sources of error:** **systematic** errors (thermometer always reads 1 °C high) shift every reading; **random** errors (judging an end point) cause scatter. Suggest specific improvements: a colorimeter instead of judging colour by eye; a data logger; a thermostatically controlled water bath; more repeats; smaller intervals near a peak."
      }
    ],
    facts: [
      {
        name: "Variables",
        note: "Independent (changed), dependent (measured), standardised (kept constant)."
      },
      {
        name: "Light intensity",
        note: "Proportional to 1/d², where d is the distance from the lamp."
      },
      {
        name: "Percentage change",
        note: "(new value − original value) ÷ original value × 100."
      },
      {
        name: "Accuracy and precision",
        note: "Accurate = close to true value; precise = repeated readings close together."
      }
    ],
    quiz: [
      {
        q: "A lamp is moved from 20 cm to 10 cm from a plant. The light intensity:",
        options: [
          "halves",
          "doubles",
          "becomes four times greater",
          "stays the same"
        ],
        answer: 2,
        why: "Intensity ∝ 1/d²; halving d multiplies intensity by 2² = 4."
      },
      {
        q: "In an investigation of temperature on enzyme activity, which is a standardised variable?",
        options: [
          "Temperature",
          "Rate of reaction",
          "Time taken for colour change",
          "Enzyme concentration"
        ],
        answer: 3,
        why: "Enzyme concentration must be kept the same; temperature is the independent variable."
      },
      {
        q: "A seedling grows from 40 mm to 50 mm. What is the percentage increase?",
        options: [
          "25 %",
          "20 %",
          "10 %",
          "80 %"
        ],
        answer: 0,
        why: "(50 − 40) ÷ 40 × 100 = 25 %."
      },
      {
        q: "Repeated readings are very close together but all 2 °C above the true value. They are:",
        options: [
          "accurate and precise",
          "precise but not accurate",
          "accurate but not precise",
          "neither, they are random"
        ],
        answer: 1,
        why: "Close together = precise; consistently off = systematic error, not accurate."
      }
    ],
    written: {
      prompt: "Plan an investigation into the effect of sucrose concentration on the rate of respiration of yeast. Include: the hypothesis, the independent, dependent and standardised variables, the range of concentrations, how you would measure the rate, a control, and one safety precaution.",
      outline: "Hypothesis: rate of respiration increases with sucrose concentration (up to a point). IV: sucrose concentration, e.g. 0, 2, 4, 6, 8, 10 % (at least five, made by dilution of a 10 % stock). DV: volume of CO₂ per minute (gas syringe or counting bubbles), or time for methylene blue/DCPIP to decolourise. Standardised: temperature (water bath, e.g. 30 °C), volume and mass of yeast, volume of solution, pH (buffer), acclimatisation time. Repeat three times and calculate mean. Control: boiled yeast or no-sucrose tube. Safety: wear eye protection; care with hot water bath. Mention rate = volume ÷ time."
    },
    cards: [
      [
        "Independent variable",
        "The variable you deliberately change."
      ],
      [
        "Why repeat readings?",
        "To spot anomalies and calculate a reliable mean."
      ],
      [
        "Systematic error",
        "An error that shifts every reading by the same amount."
      ],
      [
        "Purpose of a control",
        "Shows the result is caused by the independent variable."
      ]
    ]
  },
  {
    id: "data-questions",
    grade: 13,
    title: "Answering data questions",
    summary: "How to read graphs and tables, describe and explain trends, carry out calculations and use the command words correctly.",
    sections: [
      {
        title: "Describe, explain, compare and suggest",
        body: "A large share of the A Level marks come from data you have never seen before. Read the **axes, units and labels** before anything else.\n\n**Command words:**\n| Word | What to do |\n|---|---|\n| **Describe** | Say what the data show: the trend, with **figures from the graph** (and units). No reasons. |\n| **Explain** | Give the **biological reasons** for the pattern. |\n| **Compare** | Give similarities **and** differences, with a comparative word (\"higher than\") and figures for both. |\n| **Suggest** | Apply your knowledge to an unfamiliar situation; more than one answer may be accepted. |\n| **Calculate** | Show working; give units and sensible significant figures. |\n\n**A full description** of a curve includes:\n- the overall trend (increases, then levels off)\n- the **key points**: where it peaks, starts to level, or changes gradient, quoted as coordinates\n- figures with units: \"rises from 5.0 to 8.0 mmol dm⁻³ between 0 and 30 minutes\"\n\n**Avoid** vague words like \"it goes up then down\". Do not explain when asked only to describe; you get no extra marks and lose time."
      },
      {
        title: "Calculations from data",
        body: "**Percentage change** = (final − initial) ÷ initial × 100. A rise from 40 to 50 is +25 %; a fall from 50 to 40 is −20 %.\n\n**Rate from a graph:** for a straight line, rate = change in y ÷ change in x. For a curve, draw a **tangent** at the point and find its gradient.\n\n**Worked example:** oxygen produced rises from 2 cm³ at 1 min to 14 cm³ at 5 min. Rate = (14 − 2) ÷ (5 − 1) = 12 ÷ 4 = **3.0 cm³ min⁻¹**.\n\n**Ratio:** simplify to 1 : n or n : 1, e.g. surface area to volume of a 2 cm cube: 24 : 8 = **3 : 1**.\n\n**Magnification** = image size ÷ actual size; convert units first (1 mm = 1000 µm).\n\n**Checks before moving on:**\n- Does the answer make sense? (A rate of 300 cm³ min⁻¹ from a pondweed is not plausible.)\n- Are the **units** given?\n- Is the number of **significant figures** no more than in the data?\n\n**Correlation vs cause:** two variables rising together does not prove one causes the other; say \"is correlated with\" unless an experiment controlled other variables."
      }
    ],
    facts: [
      {
        name: "Describe",
        note: "State the trend with figures and units from the data; no explanation."
      },
      {
        name: "Explain",
        note: "Give biological reasons for the pattern in the data."
      },
      {
        name: "Percentage change",
        note: "(final − initial) ÷ initial × 100."
      },
      {
        name: "Rate from a curve",
        note: "Draw a tangent at the point; rate equals its gradient."
      }
    ],
    quiz: [
      {
        q: "A question says \"Describe the results\". What should you NOT do?",
        options: [
          "Quote figures with units",
          "Give the overall trend",
          "Explain why the pattern happens",
          "Mention where the curve levels off"
        ],
        answer: 2,
        why: "Describe asks only for what the data show, not reasons."
      },
      {
        q: "Blood glucose falls from 8.0 to 6.0 mmol dm⁻³. What is the percentage change?",
        options: [
          "−33 %",
          "−25 %",
          "+25 %",
          "−2 %"
        ],
        answer: 1,
        why: "(6.0 − 8.0) ÷ 8.0 × 100 = −25 %."
      },
      {
        q: "A tangent drawn to a curve passes through (0, 2) and (4, 10). What is the rate at that point?",
        options: [
          "2",
          "8",
          "0.5",
          "3"
        ],
        answer: 0,
        why: "Gradient = (10 − 2) ÷ (4 − 0) = 8 ÷ 4 = 2."
      },
      {
        q: "Which phrase is best for a \"compare\" question?",
        options: [
          "Both go up",
          "A is high",
          "B changes",
          "Rate at 30 °C is 4.5, higher than 2.0 at 20 °C"
        ],
        answer: 3,
        why: "It uses figures for both and a comparative word."
      }
    ],
    written: {
      prompt: "Jean drank a glucose solution after fasting. His blood glucose concentration (mmol dm⁻³) was: 0 min 5.0; 30 min 8.0; 60 min 6.5; 120 min 5.0. (a) Describe the changes. (b) Calculate the percentage increase between 0 and 30 minutes. (c) Explain the changes between 30 and 120 minutes.",
      outline: "(a) Rises from 5.0 to a peak of 8.0 at 30 min; then falls to 6.5 at 60 min and returns to 5.0 (starting value) by 120 min. Figures with units used. (b) (8.0 − 5.0) ÷ 5.0 × 100 = 60 %. (c) High glucose detected by β cells of the islets of Langerhans; insulin secreted; binds receptors on liver and muscle cells; more GLUT4 transporters in muscle cell membranes, more glucose uptake; glucose converted to glycogen (glycogenesis), increased respiration; glucose falls back to the set point (negative feedback)."
    },
    cards: [
      [
        "Describe vs explain",
        "Describe: what happens, with figures. Explain: why it happens."
      ],
      [
        "How to find a rate on a curve",
        "Draw a tangent and calculate its gradient."
      ],
      [
        "Percentage change formula",
        "(final − initial) ÷ initial × 100"
      ],
      [
        "Correlation proves cause?",
        "No: it only shows the variables are related."
      ]
    ]
  },
  {
    id: "revision-a2-biology",
    grade: 13,
    title: "A Level Biology revision",
    summary: "Linking the A Level topics together, revising efficiently and approaching the structured and planning papers with confidence.",
    sections: [
      {
        title: "Themes that link the course",
        body: "The A Level papers test AS and A2 content together. Revise by **themes** as well as topics:\n\n- **ATP and membranes:** chemiosmosis in respiration and photosynthesis; active transport; the Na⁺/K⁺ pump in neurones.\n- **Proteins and shape:** enzymes, receptors, antibodies, channel proteins, haemoglobin; mutations change the sequence and so the shape.\n- **Control:** negative feedback in homeostasis (glucose, water, temperature), nerve impulses, hormones, plant growth regulators, gene control by transcription factors.\n- **Variation and evolution:** mutation, meiosis, Hardy–Weinberg, natural selection, speciation, classification and conservation.\n- **Data skills:** statistics tests, percentage change, rates and graphs appear in every paper.\n\n**Concept map:** draw one per theme with arrows labelled by process (\"insulin increases glucose uptake via GLUT4\").\n\n**Mixed practice:** answer questions from three different topics in one sitting. This trains you to recognise what a question is really testing."
      },
      {
        title: "Exam approach",
        body: "**Structured questions:**\n- Mark allocation tells you how many points to make: a 4-mark answer needs about four distinct points.\n- Use **precise terms**: \"water potential\", \"complementary shape\", \"voltage-gated channels\", \"allele frequency\".\n- Use figures from data and units.\n- For extended answers, plan in the margin with a few words, then write in a logical order.\n\n**Planning, analysis and evaluation paper:**\n- Name variables precisely, with units and how you will measure them.\n- Give a realistic range and interval and a control.\n- Choose the right statistical test and state the null hypothesis.\n\n**Common slips:**\n| Slip | Better |\n|---|---|\n| \"Energy is made\" | energy is **released** or **transferred** |\n| \"Enzymes are killed\" | enzymes are **denatured** |\n| \"Gene for blue eyes\" | **allele** for blue eyes |\n| \"Insulin turns glucose into glycogen\" | insulin **stimulates** cells to convert glucose |\n\n**Final weeks:** a timed paper each week, marked with the published mark scheme; keep a list of errors and turn each into a flashcard."
      }
    ],
    facts: [
      {
        name: "Mark allocation",
        note: "Roughly one distinct, precise point per mark."
      },
      {
        name: "Energy wording",
        note: "Energy is released or transferred, never made."
      },
      {
        name: "Denaturation",
        note: "Enzymes and other proteins are denatured (shape changed), not killed."
      },
      {
        name: "Gene vs allele",
        note: "A gene codes for a polypeptide; alleles are its alternative forms."
      }
    ],
    quiz: [
      {
        q: "Which process links photosynthesis and respiration?",
        options: [
          "Glycolysis",
          "Photolysis",
          "Krebs cycle",
          "Chemiosmosis through ATP synthase"
        ],
        answer: 3,
        why: "Both make ATP as H⁺ flows through ATP synthase down a gradient."
      },
      {
        q: "Which statement is written correctly?",
        options: [
          "High temperature denatures the enzyme",
          "High temperature kills the enzyme",
          "Respiration makes energy",
          "The gene for red flowers is dominant to the gene for white"
        ],
        answer: 0,
        why: "Enzymes are denatured; energy is released; red and white are alleles of one gene."
      },
      {
        q: "In a population, q² = 0.16. What is p?",
        options: [
          "0.4",
          "0.6",
          "0.84",
          "0.36"
        ],
        answer: 1,
        why: "q = 0.4, so p = 1 − 0.4 = 0.6."
      },
      {
        q: "Which hormone stimulates amylase production in germinating barley seeds?",
        options: [
          "Auxin",
          "Insulin",
          "Gibberellin",
          "ADH"
        ],
        answer: 2,
        why: "Gibberellin switches on genes for amylase in the aleurone layer."
      }
    ],
    written: {
      prompt: "\"ATP is central to life.\" Using examples from at least three different topics, explain how ATP is produced and how it is used in living organisms.",
      outline: "Production: substrate-level phosphorylation in glycolysis and the Krebs cycle; oxidative phosphorylation by chemiosmosis (ETC, H⁺ gradient, ATP synthase) in mitochondria; photophosphorylation in chloroplast thylakoids. Uses (any three, explained): active transport (Na⁺/K⁺ pump restoring resting potential); muscle contraction (myosin heads detaching and re-cocking); Calvin cycle (reducing GP and regenerating RuBP); anabolic reactions such as protein synthesis; phosphorylating glucose in glycolysis. Properties: small, soluble, releases energy in small amounts, quickly regenerated. Linked correctly across topics."
    },
    cards: [
      [
        "Name three processes that make ATP by chemiosmosis",
        "Oxidative phosphorylation, cyclic and non-cyclic photophosphorylation."
      ],
      [
        "How many points for a 4-mark answer?",
        "About four distinct, precise points."
      ],
      [
        "Gene or allele: 'the ___ for blue eyes'",
        "Allele."
      ],
      [
        "Best way to use past papers",
        "Timed, marked with the mark scheme, errors turned into flashcards."
      ]
    ]
  }
];
