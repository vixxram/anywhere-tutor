import type { HsLesson } from "../types";

// Grade 12 biology: the full year, one lesson per unit of the year plan, in order.

export const g12Biology: HsLesson[] = [
  {
    id: "cell-structure-as",
    grade: 12,
    title: "Cell structure and microscopy",
    summary: "Using light and electron microscopes, calculating magnification and actual size, and the structure of eukaryotic cells, prokaryotic cells and viruses.",
    sections: [
      {
        title: "Microscopes, magnification and resolution",
        body: "**Magnification** is how many times larger the image is than the real object:\n\n**magnification = image size ÷ actual size**\n\nAlways convert to the same units first: **1 mm = 1 000 µm** and **1 µm = 1 000 nm**.\n\n*Worked example:* a mitochondrion is 15 mm long on an electron micrograph at ×30 000. Image size = 15 × 1 000 = 15 000 µm. Actual size = 15 000 ÷ 30 000 = **0.5 µm**.\n\n**Resolution** is the ability to tell two points apart as separate. Magnifying an image more does not add detail once the resolution limit is reached.\n\n| | Light microscope | Electron microscope |\n|---|---|---|\n| Radiation | light | beam of electrons |\n| Resolution | about 200 nm | about 0.5 nm (TEM) |\n| Specimens | can be living | dead, in a vacuum |\n\nElectrons have a much **shorter wavelength** than light, so they resolve much smaller structures such as ribosomes and membranes.\n\n**Measuring cells:** an **eyepiece graticule** is calibrated against a **stage micrometer**. If 40 eyepiece units line up with 100 µm, then 1 eyepiece unit = 100 ÷ 40 = **2.5 µm** at that objective."
      },
      {
        title: "Organelles of eukaryotic cells",
        body: "- **Nucleus**: holds DNA as chromatin; the **nuclear envelope** has pores; the **nucleolus** makes ribosomes.\n- **Rough endoplasmic reticulum (RER)**: membranes studded with ribosomes; makes and transports proteins.\n- **Smooth ER**: makes lipids and steroids.\n- **Golgi body**: modifies proteins (for example adds carbohydrate) and packages them into **vesicles**, some for secretion and some as **lysosomes**.\n- **Mitochondria**: double membrane, folded **cristae**; site of aerobic respiration, making **ATP**.\n- **Ribosomes**: **80S** in the cytoplasm of eukaryotes; site of protein synthesis.\n- **Centrioles**: in animal cells; organise the spindle in cell division.\n- **Microvilli**: folds of the cell surface membrane that increase surface area.\n\nPlant cells also have a **cellulose cell wall**, **chloroplasts** (photosynthesis), a **large permanent vacuole** and **plasmodesmata** linking neighbouring cells.\n\n**ATP** is the universal energy currency: cells make it in respiration and use it for active transport, muscle contraction and building molecules."
      },
      {
        title: "Prokaryotes and viruses",
        body: "**Prokaryotic cells** (bacteria) are much smaller and simpler:\n\n| Feature | Prokaryote | Eukaryote |\n|---|---|---|\n| Size | about 1–5 µm | about 10–100 µm |\n| DNA | circular, free in cytoplasm; plasmids | linear, in a nucleus, with histones |\n| Ribosomes | 70S | 80S |\n| Membrane-bound organelles | none | many |\n| Cell wall | peptidoglycan | cellulose (plants) or none (animals) |\n\n**Viruses** are not cells. A virus is a **nucleic acid** core (DNA or RNA) inside a **protein coat (capsid)**; some also have an outer envelope of membrane. They have no ribosomes and no metabolism, so they can only reproduce **inside a host cell**, using its ribosomes and enzymes."
      }
    ],
    facts: [
      {
        name: "Magnification",
        note: "Magnification = image size ÷ actual size, with both in the same units (1 mm = 1 000 µm; 1 µm = 1 000 nm)."
      },
      {
        name: "Resolution",
        note: "The ability to distinguish two points as separate: about 200 nm for a light microscope, about 0.5 nm for a TEM."
      },
      {
        name: "Graticule calibration",
        note: "Length of one eyepiece unit = length on the stage micrometer ÷ number of eyepiece units lined up with it."
      },
      {
        name: "Prokaryote features",
        note: "No nucleus or membrane-bound organelles, circular DNA, plasmids, 70S ribosomes, peptidoglycan wall."
      },
      {
        name: "Virus",
        note: "Nucleic acid in a protein capsid; not a cell; reproduces only inside host cells."
      }
    ],
    quiz: [
      {
        q: "A cell measures 24 mm on a drawing at ×400. What is its actual length?",
        options: [
          "6 µm",
          "60 µm",
          "600 µm",
          "0.6 µm"
        ],
        answer: 1,
        why: "24 mm = 24 000 µm, and 24 000 ÷ 400 = 60 µm."
      },
      {
        q: "Which organelle modifies proteins and packages them into vesicles?",
        options: [
          "Mitochondrion",
          "Ribosome",
          "Smooth ER",
          "Golgi body"
        ],
        answer: 3,
        why: "The Golgi body modifies proteins and buds off vesicles."
      },
      {
        q: "Why does an electron microscope have a much higher resolution than a light microscope?",
        options: [
          "Electrons have a much shorter wavelength than light",
          "It uses stronger glass lenses",
          "The specimens are stained",
          "The specimens are alive"
        ],
        answer: 0,
        why: "Resolution depends on wavelength; electrons have a far shorter one."
      },
      {
        q: "Which of these is found in prokaryotic cells?",
        options: [
          "A nuclear envelope",
          "Mitochondria",
          "70S ribosomes",
          "A Golgi body"
        ],
        answer: 2,
        why: "Prokaryotes have 70S ribosomes and no membrane-bound organelles."
      }
    ],
    written: {
      prompt: "An eyepiece graticule is calibrated with a stage micrometer: 40 eyepiece units line up with 100 µm. A cheek cell measures 24 eyepiece units. (a) Calculate the length of one eyepiece unit and the actual length of the cell. (b) A photograph of the same cell is printed 30 mm long. Calculate the magnification of the photograph. (c) Explain why ribosomes cannot be seen in this cell with a light microscope.",
      outline: "(a) 1 eyepiece unit = 100 ÷ 40 = 2.5 µm; cell = 24 × 2.5 = 60 µm. (b) 30 mm = 30 000 µm; magnification = 30 000 ÷ 60 = ×500. (c) Ribosomes are about 20–25 nm across, far smaller than the light microscope's resolution of about 200 nm, so they cannot be distinguished however much the image is magnified; an electron microscope (shorter wavelength) is needed. Working and units shown."
    },
    cards: [
      [
        "Magnification formula",
        "Magnification = image size ÷ actual size."
      ],
      [
        "Magnification vs resolution",
        "Magnification is how much bigger the image is; resolution is how much detail can be told apart."
      ],
      [
        "Three features of all prokaryotes",
        "No nucleus, circular DNA, 70S ribosomes (also no membrane-bound organelles)."
      ],
      [
        "Why viruses are not cells",
        "No cytoplasm, ribosomes or metabolism; they reproduce only inside host cells."
      ]
    ]
  },
  {
    id: "biomolecules-as",
    grade: 12,
    title: "Biological molecules",
    summary: "Carbohydrates, lipids, proteins and water: their structures, the bonds that hold them together, their functions and the food tests.",
    sections: [
      {
        title: "Carbohydrates",
        body: "**Monosaccharides** such as glucose (C₆H₁₂O₆) are the building blocks. Glucose exists as **α-glucose** and **β-glucose**, which differ in the position of the –OH on carbon 1.\n\nTwo monosaccharides join by a **condensation** reaction (water removed) to form a **glycosidic bond**. **Hydrolysis** (water added) breaks it.\n\n- **Maltose** = glucose + glucose; **sucrose** = glucose + fructose; **lactose** = glucose + galactose.\n\n**Polysaccharides:**\n\n| | Monomer | Structure | Role |\n|---|---|---|---|\n| **Amylose** (starch) | α-glucose | 1,4 bonds, coils into a helix | compact energy store in plants |\n| **Amylopectin** (starch) | α-glucose | 1,4 and 1,6 bonds, branched | quick release from many ends |\n| **Glycogen** | α-glucose | more branched than amylopectin | energy store in animals (liver, muscle) |\n| **Cellulose** | β-glucose | straight chains, alternate units flipped; hydrogen bonds between chains form **microfibrils** | strong plant cell walls |\n\nStarch and glycogen are **insoluble**, so they do not affect the water potential of cells."
      },
      {
        title: "Lipids and proteins",
        body: "A **triglyceride** is one **glycerol** joined to three **fatty acids** by **ester bonds**. Saturated fatty acids have no C=C double bonds; unsaturated ones have at least one. Triglycerides store about twice as much energy per gram as carbohydrate and also insulate and protect organs. In a **phospholipid**, one fatty acid is replaced by a phosphate group, giving a **hydrophilic head** and **hydrophobic tails**.\n\n**Proteins** are chains of **amino acids** joined by **peptide bonds** (condensation). Each amino acid has an amine group, a carboxyl group and a variable **R group**.\n\n- **Primary structure**: the sequence of amino acids.\n- **Secondary**: α-helix or β-pleated sheet, held by hydrogen bonds.\n- **Tertiary**: the 3D folding, held by hydrogen bonds, **ionic bonds**, **disulfide bonds** (between cysteines) and hydrophobic interactions.\n- **Quaternary**: more than one polypeptide.\n\n**Haemoglobin** is a **globular** protein: four chains, each with an iron-containing **haem** group. **Collagen** is a **fibrous** protein: three chains wound in a triple helix, giving great tensile strength."
      },
      {
        title: "Water and the food tests",
        body: "Water is **polar** and forms **hydrogen bonds**, which gives it useful properties:\n- a good **solvent** for ions and polar molecules (transport in blood and xylem);\n- a high **specific heat capacity**, so temperature changes slowly (stable habitats such as lagoons);\n- a high **latent heat of vaporisation**, so sweating cools us well in a hot Mauritian summer.\n\n**Food tests:**\n\n| Test for | Method | Positive result |\n|---|---|---|\n| Reducing sugar | heat with **Benedict's** solution | blue → green → yellow → **brick-red** |\n| Non-reducing sugar | boil with dilute HCl, neutralise, then Benedict's | brick-red only after hydrolysis |\n| Starch | **iodine** solution | orange-brown → **blue-black** |\n| Lipid | shake with **ethanol**, then add water | **milky-white emulsion** |\n| Protein | **biuret** reagent | blue → **purple** |\n\nThe Benedict's test is **semi-quantitative**: the more reducing sugar, the further the colour moves towards red."
      }
    ],
    facts: [
      {
        name: "Condensation and hydrolysis",
        note: "Condensation joins monomers and releases water; hydrolysis uses water to break the bond."
      },
      {
        name: "Bonds in biomolecules",
        note: "Glycosidic (sugars), ester (triglycerides), peptide (amino acids)."
      },
      {
        name: "Protein structure",
        note: "Primary = sequence; secondary = helix or sheet (hydrogen bonds); tertiary = 3D shape (hydrogen, ionic, disulfide, hydrophobic); quaternary = several chains."
      },
      {
        name: "Food tests",
        note: "Benedict's (brick-red), iodine (blue-black), emulsion (milky), biuret (purple)."
      }
    ],
    quiz: [
      {
        q: "Which bond joins fatty acids to glycerol in a triglyceride?",
        options: [
          "Glycosidic",
          "Peptide",
          "Ester",
          "Disulfide"
        ],
        answer: 2,
        why: "Fatty acids are joined to glycerol by ester bonds."
      },
      {
        q: "Which polysaccharide is made of β-glucose?",
        options: [
          "Cellulose",
          "Amylose",
          "Glycogen",
          "Amylopectin"
        ],
        answer: 0,
        why: "Cellulose is a polymer of β-glucose."
      },
      {
        q: "A solution stays blue with Benedict's but turns brick-red after boiling with acid, neutralising and testing again. It contains:",
        options: [
          "only a reducing sugar",
          "protein",
          "starch",
          "a non-reducing sugar such as sucrose"
        ],
        answer: 3,
        why: "Acid hydrolysis releases reducing monosaccharides from a non-reducing sugar."
      },
      {
        q: "Which bond forms only between the R groups of two cysteine amino acids?",
        options: [
          "Hydrogen bond",
          "Disulfide bond",
          "Ionic bond",
          "Peptide bond"
        ],
        answer: 1,
        why: "Disulfide bonds form between the sulfur atoms of cysteines."
      }
    ],
    written: {
      prompt: "Starch, glycogen and cellulose are all polymers of glucose. Compare their structures and explain how each structure suits its function.",
      outline: "Starch: α-glucose; amylose 1,4 bonds, helical, compact; amylopectin 1,4 and 1,6, branched; insoluble so no osmotic effect; plant energy store. Glycogen: α-glucose, 1,4 and 1,6, more branched, so many ends for rapid hydrolysis to glucose; compact; animal energy store in liver and muscle. Cellulose: β-glucose, alternate units inverted, straight unbranched chains, hydrogen bonds between parallel chains form microfibrils; high tensile strength for cell walls; not easily digested. Clear comparison points."
    },
    cards: [
      [
        "Monomers of sucrose",
        "Glucose and fructose."
      ],
      [
        "Difference between amylopectin and glycogen",
        "Both α-glucose with 1,4 and 1,6 bonds; glycogen is more branched."
      ],
      [
        "Globular vs fibrous protein example",
        "Haemoglobin (globular, soluble); collagen (fibrous, strong)."
      ],
      [
        "Why water is a good coolant in sweat",
        "High latent heat of vaporisation: evaporation removes a lot of heat."
      ]
    ]
  },
  {
    id: "enzymes-as",
    grade: 12,
    title: "Enzymes",
    summary: "How enzymes lower activation energy, the factors that affect their rate, Vmax and Km, inhibitors, and immobilised enzymes.",
    sections: [
      {
        title: "How enzymes work",
        body: "**Enzymes** are **globular proteins** that act as biological **catalysts**. They speed up reactions by **lowering the activation energy** and are not used up.\n\nThe substrate fits into the **active site**, a region whose shape depends on the enzyme's **tertiary structure**, forming an **enzyme–substrate complex**, then an enzyme–product complex.\n\n- **Lock and key** model: the active site is exactly complementary to the substrate.\n- **Induced fit** model: the active site changes shape slightly as the substrate binds, putting strain on bonds. This is the better model.\n\nEnzymes can act **inside cells** (intracellular, such as catalase breaking down hydrogen peroxide) or **outside cells** (extracellular, such as amylase in saliva).\n\n**Measuring rate:** measure product formed or substrate used per unit time. *Example:* catalase releases 36 cm³ of oxygen in the first 2 minutes: rate = 36 ÷ 2 = **18 cm³ min⁻¹**, or 18 ÷ 60 = **0.3 cm³ s⁻¹**. Use the **initial rate**, when substrate is not yet limiting."
      },
      {
        title: "Factors affecting rate: Vmax and Km",
        body: "- **Temperature**: higher temperature gives more kinetic energy and more successful collisions, up to the **optimum** (about 37–40 °C for many human enzymes). Above it, hydrogen and ionic bonds break, the active site changes shape and the enzyme is **denatured**.\n- **pH**: changes the charges on R groups, disrupting ionic and hydrogen bonds. Pepsin works best near pH 2; most enzymes near pH 7.\n- **Enzyme concentration**: more active sites, faster rate, if substrate is in excess.\n- **Substrate concentration**: rate rises, then levels off at **Vmax** when all active sites are occupied.\n\n**Km** (the Michaelis–Menten constant) is the **substrate concentration at which the rate is half of Vmax**. A **low Km** means a **high affinity**: the enzyme reaches half its maximum rate at a low substrate concentration.\n\n| Enzyme | Km | Affinity |\n|---|---|---|\n| A | 2 mmol dm⁻³ | higher |\n| B | 8 mmol dm⁻³ | lower |"
      },
      {
        title: "Inhibitors and immobilised enzymes",
        body: "**Competitive inhibitors** have a shape similar to the substrate and bind to the **active site**. Adding more substrate outcompetes them: **Vmax is unchanged**, but **Km increases**.\n\n**Non-competitive inhibitors** bind **elsewhere** on the enzyme (an allosteric site), changing the shape of the active site. Adding more substrate does not help: **Vmax falls**.\n\nInhibition can be **reversible** or **irreversible**; many drugs and poisons work as enzyme inhibitors.\n\n**Immobilised enzymes** are trapped in a material such as **alginate beads**. Advantages:\n- the enzyme can be **reused**, saving cost;\n- the **product is not contaminated** with enzyme;\n- immobilised enzymes are often **more stable** at higher temperatures and extreme pH.\n\nThey are used, for example, to make lactose-free milk with lactase. Comparing free and immobilised enzymes is a common practical question."
      }
    ],
    facts: [
      {
        name: "Enzyme",
        note: "A globular protein catalyst that lowers activation energy; the active site is complementary to the substrate."
      },
      {
        name: "Induced fit",
        note: "The active site changes shape slightly as the substrate binds."
      },
      {
        name: "Km",
        note: "Substrate concentration at which the rate is half Vmax; low Km means high affinity."
      },
      {
        name: "Competitive vs non-competitive",
        note: "Competitive: binds the active site, Vmax unchanged, Km up. Non-competitive: binds elsewhere, Vmax down."
      }
    ],
    quiz: [
      {
        q: "What is Km?",
        options: [
          "The maximum rate of reaction",
          "The temperature at which the enzyme denatures",
          "The time taken to reach Vmax",
          "The substrate concentration at which the rate is half of Vmax"
        ],
        answer: 3,
        why: "That is the definition of the Michaelis–Menten constant."
      },
      {
        q: "Adding more substrate overcomes the effect of which inhibitor?",
        options: [
          "Non-competitive",
          "Competitive",
          "Both types",
          "Neither type"
        ],
        answer: 1,
        why: "Extra substrate outcompetes a competitive inhibitor for the active site."
      },
      {
        q: "Above the optimum temperature the rate falls because:",
        options: [
          "substrate molecules move more slowly",
          "the enzyme runs out of ATP",
          "bonds holding the tertiary structure break and the active site changes shape",
          "the enzyme becomes an inhibitor"
        ],
        answer: 2,
        why: "The enzyme denatures, so the substrate no longer fits."
      },
      {
        q: "Enzyme A has Km = 2 mmol dm⁻³; enzyme B has Km = 8 mmol dm⁻³. Which has the higher affinity for its substrate?",
        options: [
          "Enzyme A",
          "Enzyme B",
          "They are equal",
          "It cannot be known without the temperature"
        ],
        answer: 0,
        why: "A lower Km means higher affinity."
      }
    ],
    written: {
      prompt: "(a) An enzyme reaction releases 36 cm³ of oxygen in the first 2 minutes. Calculate the initial rate in cm³ min⁻¹ and in cm³ s⁻¹. (b) Sketch and explain how the rate changes with substrate concentration (i) with no inhibitor, (ii) with a competitive inhibitor, (iii) with a non-competitive inhibitor. Refer to Vmax and Km.",
      outline: "(a) 36 ÷ 2 = 18 cm³ min⁻¹; 18 ÷ 60 = 0.3 cm³ s⁻¹. (b)(i) Rate rises then plateaus at Vmax when all active sites are occupied; enzyme concentration becomes limiting. (ii) Curve lower at low substrate concentration but reaches the same Vmax at high concentration, because substrate outcompetes inhibitor for the active site; Km increases. (iii) Curve plateaus at a lower Vmax because inhibitor binds elsewhere and changes the active site shape for some enzyme molecules; more substrate cannot restore it. Labelled sketch."
    },
    cards: [
      [
        "What is Vmax?",
        "The maximum rate, when all active sites are occupied."
      ],
      [
        "Low Km means…",
        "High affinity of the enzyme for its substrate."
      ],
      [
        "Three advantages of immobilised enzymes",
        "Reusable, product not contaminated, more stable."
      ],
      [
        "Why initial rate is used",
        "Later the substrate runs low and slows the reaction."
      ]
    ]
  },
  {
    id: "membranes",
    grade: 12,
    title: "Cell membranes and transport",
    summary: "The fluid mosaic model, diffusion, osmosis, facilitated diffusion and active transport.",
    sections: [
      {
        title: "The fluid mosaic model",
        body: "The **cell surface membrane** is a **phospholipid bilayer**: hydrophilic heads face outwards to water, hydrophobic tails face inwards.\n\nIt is a **fluid mosaic**: phospholipids move (fluid) and many **proteins** are scattered through it (mosaic).\n- **Channel and carrier proteins**: transport.\n- **Glycoproteins and glycolipids**: cell recognition and signalling.\n- **Cholesterol**: regulates fluidity.\n\nThe membrane is **partially permeable**."
      },
      {
        title: "Movement across membranes",
        body: "- **Diffusion**: net movement down a concentration gradient; passive. Small non-polar molecules (O₂, CO₂).\n- **Facilitated diffusion**: down the gradient through **channel or carrier proteins**; passive. Glucose, ions.\n- **Osmosis**: net movement of **water** from higher to lower **water potential** (ψ) through a partially permeable membrane.\n- **Active transport**: **against** the gradient using carrier proteins and **ATP**. E.g. root hair cells taking up mineral ions.\n\nRate of diffusion depends on surface area, concentration gradient, diffusion distance and temperature."
      }
    ],
    facts: [
      {
        name: "Fluid mosaic model",
        note: "Phospholipid bilayer with proteins scattered through it; components can move."
      },
      {
        name: "Osmosis",
        note: "Water moves from higher to lower water potential across a partially permeable membrane."
      },
      {
        name: "Active transport",
        note: "Against a concentration gradient, using carrier proteins and ATP."
      }
    ],
    quiz: [
      {
        q: "Which process needs ATP?",
        options: [
          "Diffusion",
          "Osmosis",
          "Facilitated diffusion",
          "Active transport"
        ],
        answer: 3,
        why: "It moves substances against the gradient."
      },
      {
        q: "Phospholipid tails are:",
        options: [
          "hydrophilic",
          "hydrophobic",
          "charged",
          "proteins"
        ],
        answer: 1,
        why: "Fatty acid tails repel water."
      },
      {
        q: "A plant cell in pure water will:",
        options: [
          "become flaccid",
          "become turgid",
          "burst",
          "plasmolyse"
        ],
        answer: 1,
        why: "Water enters by osmosis; the wall stops bursting."
      },
      {
        q: "What does cholesterol do in the membrane?",
        options: [
          "Transport glucose",
          "Regulate fluidity",
          "Make ATP",
          "Recognise cells"
        ],
        answer: 1,
        why: "It stabilises the membrane."
      }
    ],
    written: {
      prompt: "Red blood cells are placed in three solutions: pure water, a solution with the same water potential as the cells, and a concentrated salt solution. Predict and explain what happens in each.",
      outline: "Pure water: higher ψ outside, water enters by osmosis, cell swells and bursts (haemolysis; no cell wall). Same ψ: no net movement, no change. Concentrated salt: lower ψ outside, water leaves, cell shrinks (crenated)."
    },
    cards: [
      [
        "Diffusion vs facilitated diffusion",
        "Both passive; facilitated uses channel or carrier proteins."
      ],
      [
        "Role of glycoproteins",
        "Cell recognition and signalling."
      ],
      [
        "Four factors affecting diffusion rate",
        "Surface area, concentration gradient, distance, temperature."
      ]
    ]
  },
  {
    id: "cell-cycle-as",
    grade: 12,
    title: "The mitotic cell cycle",
    summary: "Chromosome structure, the stages of the cell cycle and mitosis, the mitotic index, stem cells and cancer.",
    sections: [
      {
        title: "Chromosomes and the cell cycle",
        body: "In eukaryotes, DNA is wound around **histone** proteins to form **chromatin**. Before division each chromosome is copied, so it consists of two identical **sister chromatids** joined at the **centromere**.\n\n**Telomeres** are repeated, non-coding base sequences at the ends of chromosomes. Each time DNA is replicated, a little of the end is lost; telomeres stop **genes near the ends being lost**.\n\nThe **cell cycle**:\n1. **Interphase**: **G1** (growth, organelles made), **S** (DNA replicated), **G2** (more growth, checks for errors). Most of the cycle is interphase.\n2. **Mitosis**: the nucleus divides.\n3. **Cytokinesis**: the cytoplasm divides.\n\n**Mitosis** produces **genetically identical** daughter cells with the same chromosome number. It is used for **growth**, **repair and replacement** of tissues, **asexual reproduction** and the **clonal expansion** of lymphocytes in an immune response.\n\n**Stem cells** are unspecialised cells that can divide by mitosis and **differentiate** into specialised cells, for example in bone marrow, where they replace blood cells."
      },
      {
        title: "The stages of mitosis",
        body: "| Stage | What happens |\n|---|---|\n| **Prophase** | chromosomes condense and become visible as two chromatids; nuclear envelope breaks down; centrioles move to the poles and the **spindle** forms |\n| **Metaphase** | chromosomes line up on the **equator**, attached to spindle fibres by their centromeres |\n| **Anaphase** | centromeres divide; **sister chromatids are pulled to opposite poles** |\n| **Telophase** | chromatids reach the poles; nuclear envelopes re-form; chromosomes uncoil |\n\n**Mitotic index** = number of cells in mitosis ÷ total number of cells counted.\n\n*Worked example:* in a root tip squash, 20 of 400 cells are in mitosis: index = 20 ÷ 400 = **0.05** (5%). A high index shows a region of rapid growth, such as just behind a root tip.\n\n**Cancer** is uncontrolled mitosis. **Mutations** in genes that control the cell cycle allow cells to divide repeatedly, forming a **tumour**. **Carcinogens** such as ultraviolet light and chemicals in tobacco smoke increase the chance of these mutations, which is why sun protection matters under strong tropical sunshine."
      }
    ],
    facts: [
      {
        name: "Cell cycle",
        note: "Interphase (G1, S, G2), then mitosis, then cytokinesis; DNA is replicated in S phase."
      },
      {
        name: "Mitosis stages",
        note: "Prophase, metaphase, anaphase, telophase (PMAT)."
      },
      {
        name: "Mitotic index",
        note: "Cells in mitosis ÷ total cells counted."
      },
      {
        name: "Telomeres",
        note: "Repeated non-coding sequences at chromosome ends that stop genes being lost during replication."
      },
      {
        name: "Cancer",
        note: "Uncontrolled mitosis caused by mutations in genes that control the cell cycle."
      }
    ],
    quiz: [
      {
        q: "In which phase is DNA replicated?",
        options: [
          "S phase of interphase",
          "Prophase",
          "Anaphase",
          "Cytokinesis"
        ],
        answer: 0,
        why: "S stands for synthesis: DNA is copied then."
      },
      {
        q: "In a root tip, 45 of 300 cells are in mitosis. What is the mitotic index?",
        options: [
          "0.45",
          "0.15",
          "0.05",
          "1.5"
        ],
        answer: 1,
        why: "45 ÷ 300 = 0.15."
      },
      {
        q: "Sister chromatids separate and move to opposite poles during:",
        options: [
          "prophase",
          "metaphase",
          "anaphase",
          "telophase"
        ],
        answer: 2,
        why: "In anaphase centromeres divide and chromatids are pulled apart."
      },
      {
        q: "What is the role of telomeres?",
        options: [
          "To attach chromosomes to the spindle",
          "To make histone proteins",
          "To hold sister chromatids together",
          "To stop genes near the chromosome ends being lost during replication"
        ],
        answer: 3,
        why: "Telomeres are sacrificed instead of genes when DNA is replicated."
      }
    ],
    written: {
      prompt: "(a) Describe the behaviour of chromosomes during each stage of mitosis. (b) Explain why the two daughter cells are genetically identical. (c) A student counts 400 cells in a root tip and finds 20 in mitosis. Calculate the mitotic index and give it as a percentage.",
      outline: "(a) Prophase: condense, visible as two chromatids, envelope breaks down, spindle forms. Metaphase: line up on equator, centromeres attached to spindle. Anaphase: centromeres divide, chromatids pulled to opposite poles. Telophase: chromosomes at poles uncoil, envelopes re-form. (b) DNA replicated semi-conservatively in S phase, so sister chromatids are identical copies; one chromatid of each chromosome goes to each pole. (c) 20 ÷ 400 = 0.05 = 5%."
    },
    cards: [
      [
        "Order of mitosis stages",
        "Prophase, metaphase, anaphase, telophase."
      ],
      [
        "What happens in metaphase?",
        "Chromosomes line up on the equator, attached to the spindle by their centromeres."
      ],
      [
        "Define stem cell",
        "An unspecialised cell that can divide and differentiate into specialised cells."
      ],
      [
        "Four uses of mitosis",
        "Growth, repair, asexual reproduction, clonal expansion of lymphocytes."
      ]
    ]
  },
  {
    id: "protein-synthesis",
    grade: 12,
    title: "DNA replication and protein synthesis",
    summary: "The structure of DNA, semi-conservative replication, transcription and translation.",
    sections: [
      {
        title: "DNA and replication",
        body: "**DNA** is a **double helix** of two antiparallel polynucleotide strands. Each nucleotide: a **deoxyribose** sugar, a **phosphate** and a **base**. Bases pair by hydrogen bonds: **A–T** (2 bonds) and **C–G** (3 bonds).\n\n**Semi-conservative replication**:\n1. **DNA helicase** breaks hydrogen bonds and unwinds the helix.\n2. Free nucleotides pair with the exposed bases.\n3. **DNA polymerase** joins nucleotides (5′ to 3′).\n4. Each new molecule has **one old and one new strand**."
      },
      {
        title: "Transcription and translation",
        body: "**Transcription** (nucleus): RNA polymerase copies a gene into **mRNA**. In RNA, **uracil (U)** replaces thymine.\n\n**Translation** (ribosome): the mRNA is read in **codons** (triplets). **tRNA** molecules carry specific amino acids; their **anticodons** pair with codons. Peptide bonds join amino acids into a polypeptide.\n\nThe genetic code is **universal**, **degenerate** (several codons for one amino acid) and **non-overlapping**. A **mutation** changes the base sequence and may change the protein."
      }
    ],
    facts: [
      {
        name: "Base pairing",
        note: "A–T and C–G in DNA; A–U in RNA."
      },
      {
        name: "Semi-conservative replication",
        note: "Each new DNA molecule keeps one original strand."
      },
      {
        name: "Codon",
        note: "Three mRNA bases coding for one amino acid."
      }
    ],
    quiz: [
      {
        q: "Complementary DNA strand to ATCG:",
        options: [
          "TAGC",
          "UAGC",
          "GCTA",
          "ATCG"
        ],
        answer: 0,
        why: "A–T, T–A, C–G, G–C."
      },
      {
        q: "Where does translation take place?",
        options: [
          "Nucleus",
          "Ribosome",
          "Mitochondrion",
          "Golgi"
        ],
        answer: 1,
        why: "Ribosomes build proteins."
      },
      {
        q: "Which enzyme unwinds DNA?",
        options: [
          "DNA polymerase",
          "Helicase",
          "Ligase",
          "Amylase"
        ],
        answer: 1,
        why: "Helicase breaks hydrogen bonds."
      },
      {
        q: "How many bases code for one amino acid?",
        options: [
          "1",
          "2",
          "3",
          "4"
        ],
        answer: 2,
        why: "A triplet codon."
      }
    ],
    written: {
      prompt: "Describe how the base sequence of a gene is used to make a polypeptide. Include transcription and translation, and the roles of mRNA, tRNA and ribosomes.",
      outline: "Transcription: DNA unwinds; RNA polymerase builds mRNA complementary to template strand (U for T); mRNA leaves nucleus. Translation: ribosome reads codons; tRNA anticodons pair, bring specific amino acids; peptide bonds form; stop codon ends chain."
    },
    cards: [
      [
        "Base in RNA instead of thymine",
        "Uracil."
      ],
      [
        "What does degenerate mean for the code?",
        "More than one codon can code for the same amino acid."
      ],
      [
        "Role of DNA polymerase",
        "Joins new nucleotides into a strand."
      ]
    ]
  },
  {
    id: "transport-plants-as",
    grade: 12,
    title: "Transport in plants",
    summary: "The structure of xylem and phloem, how water moves from soil to leaf, transpiration and how sugars are translocated.",
    sections: [
      {
        title: "Xylem, phloem and the pathway of water",
        body: "**Xylem vessel elements** are dead, hollow cells joined end to end with no end walls, strengthened by **lignin**, with **pits** for sideways movement. They carry water and mineral ions upwards.\n\n**Phloem sieve tube elements** are living cells with **sieve plates** and little cytoplasm. Each has a **companion cell** (many mitochondria, linked by **plasmodesmata**) that loads sugars.\n\n**Water from soil to leaf:**\n1. Water enters **root hair cells** by osmosis (down a water potential gradient).\n2. It crosses the cortex by the **apoplast** pathway (through cell walls) and the **symplast** pathway (through cytoplasm and plasmodesmata).\n3. At the **endodermis**, the waterproof **Casparian strip** (suberin) blocks the apoplast, so water must pass through cytoplasm. This lets the plant control which ions enter the xylem.\n4. Water moves up the xylem by **cohesion–tension**: water evaporates from mesophyll cell walls and diffuses out of **stomata** (**transpiration**). This pulls water up as a continuous column, because water molecules stick together by hydrogen bonds (**cohesion**) and to the vessel walls (**adhesion**)."
      },
      {
        title: "Transpiration and xerophytes",
        body: "Transpiration increases with **light** (stomata open), higher **temperature**, lower **humidity** and more **wind** (humid air is blown away, keeping the gradient steep).\n\nA **potometer** measures **water uptake**, which is close to the transpiration rate.\n\n*Worked example:* an air bubble moves 45 mm in 6 minutes along a capillary with a cross-sectional area of 0.8 mm². Volume = 45 × 0.8 = 36 mm³. Rate = 36 ÷ 6 = **6 mm³ min⁻¹**.\n\n**Xerophytes** are plants adapted to dry conditions:\n- thick waxy **cuticle**;\n- **sunken stomata** and **hairs** that trap humid air;\n- **rolled leaves** (as in marram grass) that keep stomata inside a humid space;\n- fewer, smaller stomata, or reduced leaves (spines in cacti).\n\nEach adaptation reduces the water potential gradient between leaf and air, or the area from which water evaporates."
      },
      {
        title: "Translocation in the phloem",
        body: "**Translocation** moves **assimilates** such as **sucrose** and amino acids from a **source** (where they are made or released, such as leaves) to a **sink** (where they are used or stored, such as roots, fruits and growing tips). Sugar cane is a famous example of a plant whose stem is a sucrose sink.\n\n**Loading at the source:**\n1. Companion cells use **ATP** to pump **hydrogen ions** out by active transport.\n2. Hydrogen ions diffuse back in through **co-transporter proteins**, carrying sucrose with them.\n3. Sucrose passes into the sieve tube through plasmodesmata.\n\n**Mass flow:** the high sucrose concentration lowers the water potential in the sieve tube, so water enters by **osmosis**, raising the **hydrostatic pressure**. At the sink, sucrose is removed and water leaves, so pressure is lower. Sap flows from high to low pressure, and can move **up or down** the plant, unlike xylem."
      }
    ],
    facts: [
      {
        name: "Cohesion–tension",
        note: "Transpiration pulls a continuous column of water up the xylem; cohesion and adhesion come from hydrogen bonding."
      },
      {
        name: "Casparian strip",
        note: "Band of suberin in endodermal cell walls that blocks the apoplast pathway."
      },
      {
        name: "Factors increasing transpiration",
        note: "More light, higher temperature, lower humidity, more wind."
      },
      {
        name: "Translocation",
        note: "Mass flow of sucrose in phloem from source to sink, after active loading by proton–sucrose co-transport."
      }
    ],
    quiz: [
      {
        q: "The Casparian strip is made of:",
        options: [
          "lignin",
          "suberin",
          "cellulose",
          "starch"
        ],
        answer: 1,
        why: "Suberin is the waterproof substance in the Casparian strip."
      },
      {
        q: "A potometer bubble moves 40 mm in 5 min in a capillary of cross-sectional area 0.5 mm². What is the rate of water uptake?",
        options: [
          "4 mm³ min⁻¹",
          "8 mm³ min⁻¹",
          "20 mm³ min⁻¹",
          "10 mm³ min⁻¹"
        ],
        answer: 0,
        why: "Volume = 40 × 0.5 = 20 mm³; 20 ÷ 5 = 4 mm³ min⁻¹."
      },
      {
        q: "Which change would increase the rate of transpiration?",
        options: [
          "Higher humidity",
          "Closing the stomata",
          "A lower temperature",
          "Moving air (wind)"
        ],
        answer: 3,
        why: "Wind removes humid air, keeping the water potential gradient steep."
      },
      {
        q: "Sucrose is loaded into companion cells by:",
        options: [
          "simple diffusion",
          "osmosis",
          "co-transport with hydrogen ions",
          "phagocytosis"
        ],
        answer: 2,
        why: "Hydrogen ions pumped out with ATP diffuse back in with sucrose."
      }
    ],
    written: {
      prompt: "Explain how water moves from the soil, through a plant, and out into the air on a hot, dry, windy afternoon. Explain why the rate of movement is high in these conditions.",
      outline: "Osmosis into root hair (lower water potential inside); apoplast and symplast across cortex; Casparian strip forces water into symplast at endodermis; enters xylem; transpiration: evaporation from mesophyll walls, diffusion out of stomata; tension pulls continuous column; cohesion (hydrogen bonds) and adhesion. Hot: more kinetic energy, faster evaporation and diffusion; dry: steep water potential gradient from leaf to air; windy: humid air removed from around stomata; stomata open in light."
    },
    cards: [
      [
        "Apoplast vs symplast",
        "Apoplast: through cell walls. Symplast: through cytoplasm and plasmodesmata."
      ],
      [
        "Source and sink",
        "Source: where assimilates are made or released. Sink: where they are used or stored."
      ],
      [
        "Three xerophyte adaptations",
        "Thick cuticle, sunken stomata, rolled leaves with hairs."
      ],
      [
        "Why xylem vessels have lignin",
        "To strengthen and waterproof them so they do not collapse under tension."
      ]
    ]
  },
  {
    id: "transport-mammals-as",
    grade: 12,
    title: "Transport in mammals",
    summary: "Blood vessels, tissue fluid, how haemoglobin carries oxygen and carbon dioxide, and how the heart beats and is controlled.",
    sections: [
      {
        title: "Blood vessels, tissue fluid and blood",
        body: "Mammals have a **closed, double circulation**: blood passes through the heart twice in each circuit (pulmonary and systemic).\n\n| Vessel | Structure | Reason |\n|---|---|---|\n| **Artery** | thick wall with **elastic tissue** and smooth muscle; narrow lumen | withstands and evens out high pressure |\n| **Vein** | thin wall, wide lumen, **valves** | low pressure; valves stop backflow |\n| **Capillary** | wall one cell thick (endothelium) | short diffusion distance |\n\n**Tissue fluid** forms at the arterial end of capillaries, where **hydrostatic pressure** pushes plasma (without large proteins) out. At the venous end, pressure is lower and the plasma proteins lower the water potential, so most fluid returns by osmosis. The excess drains into **lymph** vessels.\n\n**Red blood cells** are biconcave (large surface area), have **no nucleus** (more room for **haemoglobin**) and are flexible enough to squeeze through capillaries. White cells (phagocytes and lymphocytes) defend the body."
      },
      {
        title: "Carrying oxygen and carbon dioxide",
        body: "Each **haemoglobin** molecule carries up to **four O₂** molecules. The **oxygen dissociation curve** is **S-shaped**: once the first O₂ binds, the shape changes and the next ones bind more easily. So Hb is nearly saturated in the lungs (high partial pressure of O₂) but releases O₂ quickly in respiring tissues.\n\nMost **carbon dioxide** is carried as **hydrogencarbonate ions**:\n1. CO₂ enters red cells; **carbonic anhydrase** catalyses CO₂ + H₂O → H₂CO₃.\n2. H₂CO₃ → H⁺ + HCO₃⁻; HCO₃⁻ diffuses into plasma, and **chloride ions move in** to balance the charge (the **chloride shift**).\n3. H⁺ combines with Hb to form **haemoglobinic acid**, making Hb release its O₂.\n\nThis is the **Bohr shift**: at high CO₂ the curve moves **to the right**, so more oxygen is released exactly where tissues are respiring fast. Some CO₂ also binds Hb as carbaminohaemoglobin.\n\nAt high altitude, the body makes more red cells to make up for lower partial pressure of oxygen."
      },
      {
        title: "The heart and the cardiac cycle",
        body: "**Cardiac cycle:**\n- **Atrial systole**: atria contract, pushing blood into the ventricles through open **atrioventricular valves**.\n- **Ventricular systole**: ventricles contract; AV valves close; **semilunar valves** open and blood enters the arteries.\n- **Diastole**: muscle relaxes; semilunar valves close; the heart refills.\n\nValves open and close because of **pressure differences**. The **left ventricle** wall is thicker because it pumps blood around the whole body.\n\n**Control (myogenic heartbeat):**\n1. The **sinoatrial node (SAN)**, the pacemaker, sends a wave of excitation across the atria, which contract.\n2. The **atrioventricular node (AVN)** delays the wave briefly so the atria finish emptying.\n3. **Purkyne tissue** carries the wave down the septum to the **apex**, so the ventricles contract **from the bottom up**, squeezing blood into the arteries.\n\n**Cardiac output = heart rate × stroke volume.** *Example:* 75 beats min⁻¹ × 80 cm³ = **6 000 cm³ min⁻¹** (6 dm³ min⁻¹)."
      }
    ],
    facts: [
      {
        name: "Tissue fluid",
        note: "Forced out at the arterial end by hydrostatic pressure; mostly returns at the venous end by osmosis; excess becomes lymph."
      },
      {
        name: "Bohr shift",
        note: "High CO₂ moves the oxygen dissociation curve to the right, so haemoglobin releases more oxygen."
      },
      {
        name: "Chloride shift",
        note: "Chloride ions enter red cells as hydrogencarbonate ions leave, keeping the charge balanced."
      },
      {
        name: "Heartbeat control",
        note: "SAN → atria contract → AVN delay → Purkyne tissue → ventricles contract from the apex."
      },
      {
        name: "Cardiac output",
        note: "Cardiac output = heart rate × stroke volume."
      }
    ],
    quiz: [
      {
        q: "Which vessels have valves?",
        options: [
          "Arteries",
          "Capillaries",
          "Veins",
          "Arterioles"
        ],
        answer: 2,
        why: "Veins carry low-pressure blood, so valves prevent backflow."
      },
      {
        q: "A high carbon dioxide concentration in a tissue causes:",
        options: [
          "the curve to move left",
          "haemoglobin to bind oxygen more tightly",
          "red cells to burst",
          "haemoglobin to release oxygen more readily"
        ],
        answer: 3,
        why: "This is the Bohr shift: the curve moves right."
      },
      {
        q: "Which structure is the heart's pacemaker?",
        options: [
          "Sinoatrial node",
          "Atrioventricular node",
          "Purkyne tissue",
          "Bicuspid valve"
        ],
        answer: 0,
        why: "The SAN starts each wave of excitation."
      },
      {
        q: "Heart rate is 75 beats per minute and stroke volume is 80 cm³. What is the cardiac output?",
        options: [
          "155 cm³ min⁻¹",
          "6 000 cm³ min⁻¹",
          "600 cm³ min⁻¹",
          "60 000 cm³ min⁻¹"
        ],
        answer: 1,
        why: "75 × 80 = 6 000 cm³ min⁻¹."
      }
    ],
    written: {
      prompt: "(a) Explain how a heartbeat is started and coordinated so that the ventricles contract after the atria. (b) At rest, Ravi's heart rate is 60 beats min⁻¹ and his stroke volume is 70 cm³. During a run, his heart rate is 120 beats min⁻¹ and stroke volume is 100 cm³. Calculate his cardiac output in dm³ min⁻¹ in each case and the factor by which it increases.",
      outline: "(a) Myogenic; SAN in right atrium sends wave of excitation across atria; atria contract; non-conducting tissue stops the wave reaching ventricles directly; AVN delays it (atria empty first); Purkyne tissue/bundle of His carries it down the septum to the apex; ventricles contract from the base upwards, pushing blood into arteries. (b) Rest: 60 × 70 = 4 200 cm³ = 4.2 dm³ min⁻¹. Run: 120 × 100 = 12 000 cm³ = 12 dm³ min⁻¹. Increase: 12 ÷ 4.2 ≈ 2.9 times (about three times)."
    },
    cards: [
      [
        "Why red blood cells have no nucleus",
        "More space for haemoglobin to carry oxygen."
      ],
      [
        "Role of carbonic anhydrase",
        "Catalyses CO₂ + H₂O → carbonic acid in red blood cells."
      ],
      [
        "Why the AVN delays the impulse",
        "So the atria finish emptying before the ventricles contract."
      ],
      [
        "Why the left ventricle wall is thicker",
        "It pumps blood around the whole body at higher pressure."
      ]
    ]
  },
  {
    id: "gas-exchange-as",
    grade: 12,
    title: "Gas exchange",
    summary: "The structure of the human gas exchange system, the roles of its tissues, and how alveoli are adapted for efficient gas exchange.",
    sections: [
      {
        title: "The airways and their tissues",
        body: "Air passes through the **trachea**, two **bronchi**, many **bronchioles** and finally the **alveoli**.\n\n| Tissue | Trachea | Bronchi | Bronchioles | Alveoli |\n|---|---|---|---|---|\n| **Cartilage** | C-shaped rings | plates | none | none |\n| **Ciliated epithelium** | yes | yes | larger ones | no |\n| **Goblet cells** | yes | yes | larger ones | no |\n| **Smooth muscle** | yes | yes | yes | no |\n| **Elastic fibres** | yes | yes | yes | yes |\n\n**Roles:**\n- **Cartilage** holds the trachea and bronchi open when air pressure inside falls during inhalation.\n- **Goblet cells** secrete **mucus**, which traps dust and pathogens.\n- **Cilia** beat to sweep mucus up to the throat, where it is swallowed.\n- **Smooth muscle** contracts or relaxes to change airway diameter, controlling air flow.\n- **Elastic fibres** stretch when we breathe in and **recoil** to help push air out.\n\nTobacco smoke damages this system: tar paralyses cilia, so mucus builds up and infections become more likely."
      },
      {
        title: "Why alveoli are efficient",
        body: "Large, active organisms have a **small surface area to volume ratio**, so diffusion across the body surface is not enough.\n\n*Worked example:* a 1 cm cube has SA = 6 cm² and V = 1 cm³ (ratio 6 : 1). A 2 cm cube has SA = 24 cm² and V = 8 cm³ (ratio 3 : 1). As size increases, the ratio falls.\n\n**Fick's law:** rate of diffusion ∝ (surface area × concentration difference) ÷ thickness of the surface.\n\nAlveoli match every part of it:\n- **Huge surface area**: hundreds of millions of alveoli in the two lungs.\n- **Thin barrier**: alveolar walls of **squamous epithelium**, one cell thick, pressed against capillary endothelium, one cell thick: a **short diffusion distance**.\n- **Steep gradient**: **ventilation** brings fresh air in and the **blood flow** carries oxygenated blood away, keeping O₂ high in the alveolus and low in the blood.\n- A thin layer of **moisture** lets gases dissolve; **surfactant** stops alveoli collapsing.\n- **Elastic fibres** let alveoli stretch and recoil.\n\nThe narrow capillaries also slow red blood cells and press them against the wall, shortening the path further."
      }
    ],
    facts: [
      {
        name: "Fick's law",
        note: "Rate of diffusion ∝ surface area × concentration difference ÷ thickness of the exchange surface."
      },
      {
        name: "Cartilage",
        note: "Present in trachea (C-rings) and bronchi (plates); absent from bronchioles; keeps airways open."
      },
      {
        name: "Goblet cells and cilia",
        note: "Goblet cells secrete mucus to trap particles; cilia sweep mucus up to the throat."
      },
      {
        name: "Elastic fibres",
        note: "Stretch on inhalation and recoil to help expel air."
      }
    ],
    quiz: [
      {
        q: "Which tissue is present in the trachea but absent from bronchioles?",
        options: [
          "Smooth muscle",
          "Elastic fibres",
          "Ciliated epithelium",
          "Cartilage"
        ],
        answer: 3,
        why: "Bronchioles have no cartilage."
      },
      {
        q: "What is the role of goblet cells?",
        options: [
          "Beat to move mucus",
          "Contract to narrow the airway",
          "Secrete mucus that traps particles",
          "Carry out gas exchange"
        ],
        answer: 2,
        why: "Goblet cells secrete mucus."
      },
      {
        q: "What is the surface area to volume ratio of a 3 cm cube?",
        options: [
          "3 : 1",
          "2 : 1",
          "1 : 1",
          "6 : 1"
        ],
        answer: 1,
        why: "SA = 6 × 9 = 54 cm², V = 27 cm³, so 54 : 27 = 2 : 1."
      },
      {
        q: "Elastic fibres in the alveoli:",
        options: [
          "recoil to help push air out during expiration",
          "produce surfactant",
          "trap dust",
          "make the walls thicker"
        ],
        answer: 0,
        why: "They stretch on breathing in and recoil on breathing out."
      }
    ],
    written: {
      prompt: "Using Fick's law, explain how the structure of the alveoli and the processes of ventilation and blood flow make gas exchange in the lungs efficient. Then explain why a mammal cannot rely on diffusion across its body surface.",
      outline: "States Fick's law. Large surface area (many alveoli, folded). Short diffusion distance (squamous epithelium and capillary endothelium both one cell thick; capillaries close to alveoli). Steep gradient maintained by ventilation (fresh air) and circulation (blood carries O₂ away, brings CO₂). Moist lining; surfactant; elastic fibres. Mammals large with small SA:V ratio, high metabolic rate, long diffusion distances to inner cells; worked SA:V comparison."
    },
    cards: [
      [
        "Where is cartilage found in the airways?",
        "Trachea (C-shaped rings) and bronchi (plates)."
      ],
      [
        "Three features of an efficient exchange surface",
        "Large surface area, thin barrier, steep concentration gradient."
      ],
      [
        "How is the concentration gradient kept steep in the lungs?",
        "Ventilation brings fresh air; blood flow carries oxygen away."
      ],
      [
        "Role of smooth muscle in bronchioles",
        "Changes the diameter of the airway to control air flow."
      ]
    ]
  },
  {
    id: "infectious-diseases",
    grade: 12,
    title: "Infectious diseases",
    summary: "The causes, spread and control of cholera, malaria, tuberculosis, measles and HIV/AIDS, and how antibiotics work and resistance develops.",
    sections: [
      {
        title: "Pathogens, transmission and control",
        body: "A **pathogen** is an organism that causes disease. An **infectious disease** is caused by a pathogen and can be passed from person to person.\n\n| Disease | Pathogen (type) | Transmission | Control |\n|---|---|---|---|\n| **Cholera** | *Vibrio cholerae* (bacterium) | water or food contaminated with faeces | clean water, sewage treatment, oral rehydration |\n| **Malaria** | *Plasmodium* (protoctist) | bite of an infected female *Anopheles* mosquito (**vector**) | bed nets, insecticides, draining stagnant water, drugs |\n| **Tuberculosis (TB)** | *Mycobacterium tuberculosis* and *M. bovis* (bacteria) | airborne droplets; *M. bovis* in unpasteurised milk | BCG vaccine, contact tracing, long courses of several drugs |\n| **Measles** | morbillivirus (virus) | airborne droplets | vaccination with very high coverage |\n| **HIV/AIDS** | HIV (retrovirus) | sexual contact, infected blood, mother to child | condoms, screened blood, antiretroviral drugs |\n\nMosquito-borne disease matters in Mauritius too: health services screen travellers for imported malaria, and campaigns against stagnant water also target the *Aedes* mosquitoes that spread dengue."
      },
      {
        title: "Antibiotics and resistance",
        body: "An **antibiotic** is a substance that kills bacteria or stops their growth without harming human cells. It targets structures found in bacteria only, so antibiotics **do not work against viruses**, which have no cell wall and use the host's ribosomes.\n\n**Penicillin** stops the enzymes that make **cross-links in the peptidoglycan cell wall**. As the bacterium grows, its wall weakens; water enters by **osmosis** and the cell bursts.\n\n**How resistance spreads:**\n1. A random **mutation** gives one bacterium resistance (for example an enzyme that breaks penicillin down).\n2. When the antibiotic is used, non-resistant bacteria die: a **selection pressure**.\n3. The resistant bacterium survives and **reproduces**, passing on the allele.\n4. Resistance genes on **plasmids** can also pass between bacteria, even between species.\n\nExamples include **MRSA** and multi-drug-resistant TB.\n\n**Reducing resistance:** prescribe antibiotics only when needed, **finish the full course**, avoid antibiotics for viral infections, limit their routine use in farm animals, and keep good hygiene in hospitals."
      }
    ],
    facts: [
      {
        name: "Pathogen types",
        note: "Cholera and TB: bacteria. Malaria: protoctist (Plasmodium). Measles and HIV: viruses."
      },
      {
        name: "Vector",
        note: "An organism that carries a pathogen between hosts, such as the female Anopheles mosquito."
      },
      {
        name: "Penicillin",
        note: "Inhibits cross-linking in the peptidoglycan cell wall, so growing bacteria burst by osmosis."
      },
      {
        name: "Antibiotic resistance",
        note: "Random mutation, selection by antibiotic use, survival and reproduction; spread also via plasmids."
      }
    ],
    quiz: [
      {
        q: "Malaria is caused by:",
        options: [
          "a protoctist (Plasmodium)",
          "a bacterium",
          "a virus",
          "a fungus"
        ],
        answer: 0,
        why: "Plasmodium is a single-celled protoctist."
      },
      {
        q: "Which disease is spread mainly through contaminated water?",
        options: [
          "Measles",
          "TB",
          "HIV/AIDS",
          "Cholera"
        ],
        answer: 3,
        why: "Vibrio cholerae is taken in with water or food contaminated with faeces."
      },
      {
        q: "Why are antibiotics useless against measles?",
        options: [
          "Measles is caused by a protoctist",
          "Viruses have no cell wall or bacterial ribosomes for antibiotics to target",
          "The virus is too large",
          "Antibiotics only work in water"
        ],
        answer: 1,
        why: "Antibiotics target bacterial structures that viruses lack."
      },
      {
        q: "Penicillin kills bacteria by:",
        options: [
          "blocking mRNA",
          "breaking down DNA",
          "preventing cross-links forming in the cell wall",
          "attacking white blood cells"
        ],
        answer: 2,
        why: "The weakened wall bursts by osmosis."
      }
    ],
    written: {
      prompt: "(a) Explain how a population of bacteria can become resistant to an antibiotic. (b) Suggest four measures that a country's health service could take to slow the spread of antibiotic resistance, explaining each.",
      outline: "(a) Random mutation produces resistance allele; antibiotic acts as selection pressure; susceptible bacteria killed; resistant survive, reproduce by binary fission, pass on allele; frequency of allele increases; plasmid transfer spreads it. (b) Prescribe only when necessary (not for viruses); patients complete course; restrict use in livestock; hospital hygiene/isolation of infected patients; use different antibiotics/combinations; develop new antibiotics; each explained in terms of reducing selection pressure or transmission."
    },
    cards: [
      [
        "Pathogen and vector of malaria",
        "Plasmodium; female Anopheles mosquito."
      ],
      [
        "Two bacteria that cause TB",
        "Mycobacterium tuberculosis and Mycobacterium bovis."
      ],
      [
        "Why finish an antibiotic course?",
        "To kill all the bacteria, so the most resistant are not left to survive and multiply."
      ],
      [
        "How is measles spread?",
        "Airborne droplets; controlled by vaccination."
      ]
    ]
  },
  {
    id: "immunity-as",
    grade: 12,
    title: "Immunity",
    summary: "Phagocytes, B and T lymphocytes, antibodies, primary and secondary responses, types of immunity, vaccination and monoclonal antibodies.",
    sections: [
      {
        title: "Phagocytes and lymphocytes",
        body: "An **antigen** is a molecule, usually a protein or glycoprotein, that triggers an immune response. The body recognises its own antigens (**self**) and responds to foreign ones (**non-self**).\n\n**Phagocytes** (non-specific): **neutrophils** arrive first and are short-lived; **macrophages** live longer and **present antigens** to lymphocytes.\n\n**Phagocytosis:** the phagocyte is attracted by chemicals (chemotaxis), engulfs the pathogen into a **phagosome**, **lysosomes** fuse with it and **hydrolytic enzymes** digest it.\n\n**Lymphocytes** (specific), made in bone marrow:\n- **B lymphocytes** mature in the bone marrow. When a B cell with a matching receptor meets its antigen, it divides by mitosis (**clonal selection and expansion**) into **plasma cells**, which secrete antibodies, and **memory cells**.\n- **T lymphocytes** mature in the **thymus**. **T helper cells** release **cytokines** that stimulate B cells and phagocytes; **T killer cells** destroy infected body cells.\n\nThe **primary response** to a new antigen is slow (days) and small. In a **secondary response**, memory cells divide quickly, producing **more antibody, faster**, often before symptoms appear."
      },
      {
        title: "Antibodies and types of immunity",
        body: "An **antibody** is a Y-shaped protein of **four polypeptide chains** (two heavy, two light) held by **disulfide bonds**. The **variable regions** form two **antigen-binding sites** with a shape complementary to one antigen; the **constant region** binds to phagocytes; the **hinge** gives flexibility.\n\nAntibodies **agglutinate** pathogens (clump them), **neutralise** toxins, and **mark** pathogens for phagocytes.\n\n| | Natural | Artificial |\n|---|---|---|\n| **Active** (own memory cells, long-lasting) | catching the disease | vaccination |\n| **Passive** (antibodies given, short-lived) | antibodies across the placenta or in breast milk | injected antibodies, such as antivenom |\n\n**Vaccines** contain antigens (weakened or dead pathogens, toxoids or parts of the pathogen) that cause a primary response and memory cells. When enough people are immune, transmission stops and even unvaccinated people are protected (**herd immunity**). Smallpox was eradicated worldwide this way.\n\n**Autoimmune disease:** in **myasthenia gravis**, antibodies block acetylcholine receptors at neuromuscular junctions, causing muscle weakness.\n\n**Monoclonal antibodies** (identical antibodies from one clone) are used in **diagnosis**, such as pregnancy tests, and in **treatment**, binding to specific cells."
      }
    ],
    facts: [
      {
        name: "Antigen",
        note: "A molecule, usually protein or glycoprotein, that stimulates an immune response."
      },
      {
        name: "B and T lymphocytes",
        note: "B: mature in bone marrow, become plasma cells (antibodies) and memory cells. T: mature in thymus; helper cells release cytokines, killer cells destroy infected cells."
      },
      {
        name: "Antibody structure",
        note: "Four polypeptide chains held by disulfide bonds; variable regions form two antigen-binding sites."
      },
      {
        name: "Types of immunity",
        note: "Active (own antibodies and memory cells) or passive (antibodies received); natural or artificial."
      }
    ],
    quiz: [
      {
        q: "Which cells secrete antibodies?",
        options: [
          "T helper cells",
          "Macrophages",
          "Plasma cells",
          "Neutrophils"
        ],
        answer: 2,
        why: "Plasma cells come from B lymphocytes and secrete antibodies."
      },
      {
        q: "A baby receives antibodies in breast milk. This is:",
        options: [
          "active natural immunity",
          "passive natural immunity",
          "active artificial immunity",
          "passive artificial immunity"
        ],
        answer: 1,
        why: "Antibodies are received, not made, and not by medical intervention."
      },
      {
        q: "Why is the secondary response faster than the primary response?",
        options: [
          "Memory cells already exist and divide quickly",
          "Antibodies from the first infection last for life",
          "The pathogen is weaker the second time",
          "Phagocytes become larger"
        ],
        answer: 0,
        why: "Memory cells specific to the antigen are already present."
      },
      {
        q: "The antigen-binding site of an antibody is formed by:",
        options: [
          "the constant region",
          "the hinge region",
          "the disulfide bonds",
          "the variable region"
        ],
        answer: 3,
        why: "Variable regions differ between antibodies and fit specific antigens."
      }
    ],
    written: {
      prompt: "(a) Compare the primary and secondary immune responses to the same antigen. (b) Explain how vaccination gives long-term protection and why a high vaccination rate also protects people who cannot be vaccinated.",
      outline: "(a) Primary: first exposure, lag of several days, clonal selection and expansion of specific B and T cells, smaller antibody concentration, symptoms likely; memory cells made. Secondary: memory cells respond, shorter lag, faster and larger antibody production, lasts longer, usually no symptoms. (b) Vaccine contains antigens; primary response without disease; memory cells remain for years; on infection, secondary response destroys pathogen quickly; active artificial immunity. Herd immunity: few susceptible hosts, so chain of transmission is broken; protects babies and people with weak immune systems."
    },
    cards: [
      [
        "Where do T lymphocytes mature?",
        "In the thymus."
      ],
      [
        "Role of T helper cells",
        "Release cytokines that stimulate B cells and phagocytes."
      ],
      [
        "Example of passive artificial immunity",
        "An injection of antibodies, such as antivenom."
      ],
      [
        "What is herd immunity?",
        "Protection of a whole population when enough people are immune to break transmission."
      ]
    ]
  },
  {
    id: "revision-as-biology",
    grade: 12,
    title: "AS revision",
    summary: "How to answer AS Biology exam questions: command words, data and calculations, practical skills, and linking ideas across topics.",
    sections: [
      {
        title: "Command words and linking topics",
        body: "Read the **command word** before you write:\n\n| Word | What to do |\n|---|---|\n| **State / Name** | a short answer, no explanation |\n| **Describe** | say what happens; with data, give the **trend** and quote figures with units |\n| **Explain** | give **reasons** or mechanisms (*because…*) |\n| **Suggest** | apply knowledge to an **unfamiliar** situation; more than one answer may be accepted |\n| **Compare** | give similarities **and** differences, each about both things |\n| **Calculate** | show working and give units |\n\n**Link the topics.** AS Biology is one story, not ten separate chapters:\n- **Proteins** connect enzymes, membrane channels, haemoglobin and antibodies: in each, the **tertiary structure** decides the function.\n- **Water potential** connects osmosis, tissue fluid and transport in plants.\n- **DNA and mitosis** connect protein synthesis, the cell cycle, cancer and clonal expansion of lymphocytes.\n\nMake one-page mind maps that join these links, then test yourself with past questions rather than rereading notes."
      },
      {
        title: "Practical skills and data",
        body: "**Variables:** the **independent** variable is the one you change; the **dependent** variable is the one you measure; **standardised** variables are kept the same (temperature, volume, time).\n\n**Results tables:** units go in the **column headings**, not after each number; record data to a consistent number of decimal places.\n\n**Graphs:** independent variable on the x-axis; label both axes with units; plot points with small crosses; join with straight lines between points or a line of best fit as the question asks.\n\n**Percentage change** = (final − initial) ÷ initial × 100.\n\n*Worked example:* a potato cylinder goes from 2.50 g to 2.20 g in salt solution. Change = −0.30 g; −0.30 ÷ 2.50 × 100 = **−12%**. Using percentage change lets you compare pieces with different starting masses.\n\n**Biological drawings:** use a sharp pencil, clear continuous lines, no shading, label lines that touch the structure, and draw large (at least half the space).\n\n**Reliability:** repeat readings, identify anomalies and calculate a mean; suggest one specific improvement rather than *“be more careful”*."
      }
    ],
    facts: [
      {
        name: "Describe vs explain",
        note: "Describe says what happens (with data); explain gives the reasons why."
      },
      {
        name: "Percentage change",
        note: "(final − initial) ÷ initial × 100."
      },
      {
        name: "Results tables",
        note: "Units in column headings; consistent decimal places; independent variable in the first column."
      },
      {
        name: "Variables",
        note: "Independent (changed), dependent (measured), standardised (kept constant)."
      }
    ],
    quiz: [
      {
        q: "A potato cylinder's mass changes from 4.00 g to 4.60 g. What is the percentage change?",
        options: [
          "+0.6%",
          "+15%",
          "+13%",
          "−15%"
        ],
        answer: 1,
        why: "0.60 ÷ 4.00 × 100 = +15%."
      },
      {
        q: "In an exam, “suggest” means:",
        options: [
          "recall a definition",
          "list words without detail",
          "apply your knowledge to an unfamiliar situation",
          "copy the data"
        ],
        answer: 2,
        why: "Suggest questions test application, and several answers may be accepted."
      },
      {
        q: "In a results table, units should be written:",
        options: [
          "after every number",
          "in a key below the table",
          "nowhere",
          "in the column headings"
        ],
        answer: 3,
        why: "Units belong in the headings so the cells contain only numbers."
      },
      {
        q: "Which type of molecule links enzymes, antibodies, haemoglobin and channel proteins?",
        options: [
          "Proteins",
          "Lipids",
          "Polysaccharides",
          "Nucleic acids"
        ],
        answer: 0,
        why: "All four are proteins whose shape decides their function."
      }
    ],
    written: {
      prompt: "Leena puts potato cylinders, each 2.00 g, into sucrose solutions for one hour. Final masses: 0.0 mol dm⁻³: 2.40 g; 0.2 mol dm⁻³: 2.20 g; 0.4 mol dm⁻³: 2.00 g; 0.6 mol dm⁻³: 1.80 g. (a) Calculate the percentage change in mass for each. (b) Explain the results in terms of water potential. (c) State the sucrose concentration with the same water potential as the potato cells. (d) Name two variables she should standardise.",
      outline: "(a) +20%, +10%, 0%, −10%. (b) At 0.0 and 0.2 the solution has higher water potential than the cells, so water enters by osmosis and mass rises; at 0.6 the solution has lower water potential, water leaves, mass falls; the steeper the gradient, the larger the change. (c) 0.4 mol dm⁻³ (no net movement). (d) Any two: temperature, time, volume of solution, size/surface area of cylinders, same potato."
    },
    cards: [
      [
        "Compare questions need…",
        "Similarities and differences, each referring to both things."
      ],
      [
        "Percentage change formula",
        "(final − initial) ÷ initial × 100."
      ],
      [
        "Three rules for biological drawings",
        "Clear continuous lines, no shading, label lines touching the structure."
      ],
      [
        "Why use percentage change in osmosis experiments?",
        "Pieces start at different masses, so it allows a fair comparison."
      ]
    ]
  }
];
