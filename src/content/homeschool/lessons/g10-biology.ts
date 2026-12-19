import type { HsLesson } from "../types";

// Grade 10 biology: the full year, one lesson per unit of the year plan, in order.

export const g10Biology: HsLesson[] = [
  {
    id: "cells-g10",
    grade: 10,
    title: "Cell structure and organisation",
    summary: "The parts of plant, animal and bacterial cells, how cells are specialised, levels of organisation, and calculating magnification.",
    sections: [
      {
        title: "Plant, animal and bacterial cells",
        body: "| Structure | Function | Animal | Plant |\n|---|---|---|---|\n| **cell membrane** | controls what enters and leaves | ✓ | ✓ |\n| **cytoplasm** | where most chemical reactions happen | ✓ | ✓ |\n| **nucleus** | contains DNA (chromosomes); controls the cell | ✓ | ✓ |\n| **mitochondria** | site of **aerobic respiration**, releasing energy | ✓ | ✓ |\n| **ribosomes** | make **proteins** | ✓ | ✓ |\n| **cell wall** (cellulose) | supports the cell, stops it bursting | ✗ | ✓ |\n| **chloroplasts** | contain chlorophyll; **photosynthesis** | ✗ | ✓ (green parts) |\n| **large permanent vacuole** | contains cell sap; keeps the cell firm | ✗ | ✓ |\n\n**Bacterial cells** are much smaller and have **no nucleus**. Their DNA is a single **circular chromosome** in the cytoplasm, often with small rings of DNA called **plasmids**. They have a cell wall (not made of cellulose), a cell membrane, cytoplasm and ribosomes, but no mitochondria.\n\n**Viewing cells:** onion epidermis stained with iodine shows cell walls and nuclei clearly; cheek cells are stained with methylene blue. A light microscope shows cells, nuclei and chloroplasts, but ribosomes are too small to see."
      },
      {
        title: "Specialised cells and organisation",
        body: "Cells are **specialised**: their structure suits their function.\n\n| Cell | Feature | Function |\n|---|---|---|\n| **red blood cell** | no nucleus, biconcave, haemoglobin | carries oxygen |\n| **root hair cell** | long extension, large surface area | absorbs water and mineral ions |\n| **palisade mesophyll cell** | many chloroplasts | photosynthesis |\n| **ciliated cell** | cilia beat | move mucus in the airways |\n| **sperm cell** | tail (flagellum), many mitochondria | swims to the egg |\n| **nerve cell (neurone)** | long fibres | carries electrical impulses |\n\n**Levels of organisation:**\n\n**cell → tissue → organ → organ system → organism**\n\n- **Tissue**: a group of similar cells working together (muscle tissue, xylem).\n- **Organ**: several tissues working together (heart, leaf, stomach).\n- **Organ system**: organs working together (digestive system, circulatory system).\n\n**Worked example:** the stomach is an organ. It contains muscle tissue (churns food), glandular tissue (makes enzymes and acid) and epithelial tissue (lines it).\n\nIn multicellular organisms, specialisation means each cell does one job very well, but the cells depend on one another."
      },
      {
        title: "Magnification and size",
        body: "**magnification = image size ÷ actual size**\n\nBoth sizes must be in the **same units**.\n\n**Units:** 1 mm = **1000 µm** (micrometres). Cells are usually measured in µm.\n\n**Worked example 1:** a drawing of a cell is 30 mm long. The magnification is ×1500. How long is the real cell?\n\nactual size = image ÷ magnification = 30 ÷ 1500 = 0.02 mm = **20 µm**\n\n**Worked example 2:** a cheek cell is 0.06 mm across. In a photo it is 24 mm across. Magnification = 24 ÷ 0.06 = **×400**.\n\n**Worked example 3 (rearranging):** image size = actual size × magnification. A chloroplast 5 µm long at ×2000 appears 5 × 2000 = 10 000 µm = **10 mm** long.\n\n**Triangle:** I (image) on top, A (actual) and M (magnification) below: I = A × M.\n\nA magnification has **no units**; write it as ×400. A light microscope's total magnification = eyepiece × objective (×10 × ×40 = ×400)."
      }
    ],
    facts: [
      {
        name: "Cell structures",
        note: "Membrane, cytoplasm, nucleus, mitochondria, ribosomes in all; plant cells also have a cellulose wall, chloroplasts and a large vacuole."
      },
      {
        name: "Bacterial cell",
        note: "No nucleus; circular DNA and plasmids; cell wall, membrane, cytoplasm, ribosomes."
      },
      {
        name: "Levels of organisation",
        note: "Cell → tissue → organ → organ system → organism."
      },
      {
        name: "Magnification",
        note: "Magnification = image size ÷ actual size, in the same units; 1 mm = 1000 µm."
      }
    ],
    quiz: [
      {
        q: "Which structure is found in plant cells but not in animal cells?",
        options: [
          "Nucleus",
          "Cell membrane",
          "Cell wall",
          "Mitochondrion"
        ],
        answer: 2,
        why: "Only plant cells have a cellulose cell wall."
      },
      {
        q: "Where does aerobic respiration take place?",
        options: [
          "Mitochondrion",
          "Ribosome",
          "Nucleus",
          "Vacuole"
        ],
        answer: 0,
        why: "Mitochondria are the site of aerobic respiration."
      },
      {
        q: "An image is 12 mm long and the real object is 0.04 mm long. What is the magnification?",
        options: [
          "×48",
          "×3",
          "×0.003",
          "×300"
        ],
        answer: 3,
        why: "12 ÷ 0.04 = ×300."
      },
      {
        q: "What is a group of similar cells working together called?",
        options: [
          "An organ",
          "A tissue",
          "An organ system",
          "An organism"
        ],
        answer: 1,
        why: "A tissue is made of similar cells with a shared function."
      }
    ],
    written: {
      prompt: "(a) Describe how a root hair cell and a red blood cell are each adapted to their functions. (b) A student draws a palisade cell 60 mm long. The real cell is 0.12 mm long. Calculate the magnification of the drawing. (c) A bacterium appears 25 mm long in a photograph taken at ×2500. Calculate its actual length in µm. (d) State two ways the bacterium's structure differs from the palisade cell.",
      outline: "(a) Root hair: long extension gives large surface area for absorbing water and mineral ions (many mitochondria for active transport). Red blood cell: haemoglobin carries oxygen; no nucleus (more room); biconcave shape gives large surface area; small and flexible to pass through capillaries. (b) 60 ÷ 0.12 = ×500. (c) 25 ÷ 2500 = 0.01 mm = 10 µm. (d) No nucleus (circular DNA/plasmids); no chloroplasts; no mitochondria; cell wall not made of cellulose (any two)."
    },
    cards: [
      [
        "Function of ribosomes",
        "Make proteins."
      ],
      [
        "Magnification formula",
        "Image size ÷ actual size."
      ],
      [
        "How many µm in 1 mm?",
        "1000"
      ],
      [
        "What is a plasmid?",
        "A small ring of DNA in a bacterial cell."
      ]
    ]
  },
  {
    id: "diffusion-osmosis",
    grade: 10,
    title: "Diffusion, osmosis and active transport",
    summary: "How substances move into and out of cells: diffusion down a gradient, osmosis of water across membranes, and active transport using energy.",
    sections: [
      {
        title: "Diffusion",
        body: "**Diffusion** is the **net movement** of particles from a region of **higher concentration** to a region of **lower concentration**, **down a concentration gradient**, as a result of their **random movement**.\n\nIt is **passive**: it needs **no energy** from respiration. The particles' own kinetic energy drives it.\n\n**Examples in living things:**\n\n- oxygen diffusing from alveoli into the blood; carbon dioxide diffusing out\n- carbon dioxide diffusing into a leaf through stomata\n- digested food (glucose) diffusing from the small intestine into the blood\n\n**Factors that increase the rate of diffusion:**\n\n| Factor | Why |\n|---|---|\n| **larger surface area** | more particles cross at once (villi, alveoli, root hairs) |\n| **steeper concentration gradient** | bigger difference drives faster net movement |\n| **higher temperature** | particles move faster |\n| **shorter distance** | thin walls (alveoli and capillaries are one cell thick) |\n\n**Surface area to volume ratio:** a small cube of agar 1 cm × 1 cm × 1 cm has SA:V = 6 : 1; a 2 cm cube has 24 : 8 = 3 : 1. Smaller objects have a larger ratio, so substances reach their centres faster. Large organisms need exchange surfaces and transport systems."
      },
      {
        title: "Osmosis",
        body: "**Osmosis** is the net movement of **water molecules** from a region of **higher water potential** (a dilute solution) to a region of **lower water potential** (a concentrated solution), through a **partially permeable membrane**.\n\nThe membrane lets small water molecules through but not larger solute molecules such as sugar.\n\n**Effects on plant cells:**\n\n| Solution outside | Water moves | Result |\n|---|---|---|\n| pure water / dilute | **into** the cell | cell becomes **turgid** (firm); wall stops it bursting |\n| concentrated | **out of** the cell | cell becomes **flaccid**; then **plasmolysed** (membrane pulls away from the wall) |\n\n**Effects on animal cells** (no wall): in water they swell and may **burst**; in concentrated solution they **shrink**. That is why medical drips have exactly the right salt concentration.\n\n**Turgor** supports non-woody plants. A plant **wilts** when its cells lose water and become flaccid.\n\n**Worked example (potato strips):** a strip of mass 5.0 g is left in strong sugar solution and its mass falls to 4.6 g.\n% change = (4.6 − 5.0) ÷ 5.0 × 100 = **−8%**. Water left the cells by osmosis because the solution had a lower water potential."
      },
      {
        title: "Active transport",
        body: "**Active transport** is the movement of particles through a cell membrane **from a region of lower concentration to a region of higher concentration** (**against** a concentration gradient), using **energy from respiration**.\n\nIt uses **carrier proteins** in the membrane, which pick up a particle on one side and release it on the other.\n\n**Examples:**\n\n- **Root hair cells** take up **mineral ions** (such as nitrate) from soil, where the concentration is lower than inside the root.\n- Cells of the small intestine absorb the last of the **glucose** from the gut.\n\nCells that do a lot of active transport have **many mitochondria**. If respiration stops (no oxygen, or a poison), active transport stops.\n\n**Comparing the three:**\n\n| | Diffusion | Osmosis | Active transport |\n|---|---|---|---|\n| what moves | any small particles | **water** only | ions, glucose |\n| direction | down gradient | high → low water potential | **against** gradient |\n| energy needed? | no | no | **yes** |\n| membrane needed? | no | partially permeable | yes, with carriers |\n\nIn waterlogged soil, roots get little oxygen, so they respire less and take up fewer minerals."
      }
    ],
    facts: [
      {
        name: "Diffusion",
        note: "Net movement of particles from higher to lower concentration, down a gradient, by random movement; passive."
      },
      {
        name: "Osmosis",
        note: "Net movement of water from higher to lower water potential through a partially permeable membrane."
      },
      {
        name: "Active transport",
        note: "Movement against a concentration gradient using energy from respiration and carrier proteins."
      },
      {
        name: "Plant cells in solutions",
        note: "In water: turgid. In concentrated solution: flaccid, then plasmolysed."
      },
      {
        name: "Percentage change",
        note: "(final − initial) ÷ initial × 100."
      }
    ],
    quiz: [
      {
        q: "A potato strip's mass rises from 4.0 g to 4.5 g. What is the percentage change?",
        options: [
          "+12.5%",
          "+11.1%",
          "+0.5%",
          "−12.5%"
        ],
        answer: 0,
        why: "(4.5 − 4.0) ÷ 4.0 × 100 = +12.5%."
      },
      {
        q: "A plant cell placed in a concentrated sugar solution becomes:",
        options: [
          "turgid",
          "burst",
          "plasmolysed",
          "larger"
        ],
        answer: 2,
        why: "Water leaves by osmosis and the membrane pulls away from the wall."
      },
      {
        q: "What does active transport need that diffusion does not?",
        options: [
          "Light",
          "A partially permeable membrane only",
          "A high temperature",
          "Energy from respiration"
        ],
        answer: 3,
        why: "Active transport moves particles against the gradient, which needs energy."
      },
      {
        q: "Which change increases the rate of diffusion?",
        options: [
          "A thicker membrane",
          "A larger surface area",
          "A lower temperature",
          "A smaller concentration gradient"
        ],
        answer: 1,
        why: "More surface lets more particles cross at once."
      }
    ],
    written: {
      prompt: "Priya puts potato cylinders, each of mass 2.0 g, into pure water and into a concentrated sugar solution. After an hour, the cylinder in water has a mass of 2.2 g and the one in sugar solution 1.8 g. (a) Calculate the percentage change in mass for each. (b) Explain each result in terms of osmosis and water potential. (c) Describe what the cells in the sugar solution would look like under a microscope. (d) Suggest how she could find the concentration that causes no change in mass.",
      outline: "(a) Water: +10%; sugar: −10%. (b) Water has higher water potential than the cell sap, so water enters cells by osmosis through the partially permeable membrane; cells become turgid. Sugar solution has lower water potential, so water leaves the cells; mass falls. (c) Flaccid/plasmolysed: cytoplasm and membrane pulled away from the cell wall, vacuole small. (d) Use a range of concentrations, plot % change against concentration, read where the line crosses 0%."
    },
    cards: [
      [
        "Define osmosis",
        "Net movement of water from higher to lower water potential through a partially permeable membrane."
      ],
      [
        "Does diffusion need energy?",
        "No, it is passive."
      ],
      [
        "Why do root hair cells have many mitochondria?",
        "To release energy for active transport of mineral ions."
      ],
      [
        "What is a plasmolysed cell?",
        "One whose membrane has pulled away from the cell wall after losing water."
      ]
    ]
  },
  {
    id: "enzymes-nutrition",
    grade: 10,
    title: "Enzymes and human nutrition",
    summary: "How enzymes work, factors affecting them, and their role in digestion.",
    sections: [
      {
        title: "Enzymes",
        body: "**Enzymes** are **biological catalysts**: proteins that speed up reactions without being used up.\n\nEach enzyme has an **active site** with a specific shape that fits its **substrate** (the **lock and key** model).\n\n- **Temperature**: activity rises to an **optimum** (about **37 °C** in humans); above it the enzyme **denatures**: the active site changes shape and no longer fits.\n- **pH**: each enzyme has an optimum pH. Pepsin in the stomach works best at about **pH 2**; most others near pH 7."
      },
      {
        title: "Digestive enzymes",
        body: "| Enzyme | Breaks down | Into | Made in |\n|---|---|---|---|\n| Amylase | starch | maltose (sugars) | salivary glands, pancreas |\n| Protease (e.g. pepsin) | proteins | amino acids | stomach, pancreas |\n| Lipase | fats | fatty acids + glycerol | pancreas |\n\n**Bile**, made in the liver and stored in the gall bladder, **emulsifies** fats into small droplets (more surface area for lipase) and neutralises stomach acid.\n\nThe **small intestine** has **villi** that give a huge surface area for **absorption**."
      }
    ],
    facts: [
      {
        name: "Enzyme",
        note: "A protein that acts as a biological catalyst."
      },
      {
        name: "Denaturation",
        note: "High temperature or wrong pH changes the active site so the substrate no longer fits."
      },
      {
        name: "Bile",
        note: "Emulsifies fats and neutralises stomach acid; made in the liver."
      }
    ],
    quiz: [
      {
        q: "Amylase breaks down:",
        options: [
          "proteins",
          "fats",
          "starch",
          "DNA"
        ],
        answer: 2,
        why: "Amylase digests starch."
      },
      {
        q: "Optimum temperature of most human enzymes:",
        options: [
          "0 °C",
          "20 °C",
          "37 °C",
          "100 °C"
        ],
        answer: 2,
        why: "Body temperature."
      },
      {
        q: "What happens to an enzyme at 70 °C?",
        options: [
          "Works faster",
          "Denatures",
          "Becomes a substrate",
          "Nothing"
        ],
        answer: 1,
        why: "The active site changes shape."
      },
      {
        q: "What increases surface area for absorption in the small intestine?",
        options: [
          "Villi",
          "Bile",
          "Teeth",
          "Acid"
        ],
        answer: 0,
        why: "Villi are finger-like projections."
      }
    ],
    written: {
      prompt: "Describe an experiment to find the effect of temperature on the enzyme amylase, and explain the results you would expect using the lock-and-key model.",
      outline: "Starch + amylase at different temperatures (water baths); sample at intervals with iodine (blue-black → orange-brown when starch gone); time how long. Expect fastest near 37 °C; slower when cold (less kinetic energy, fewer collisions); stops when hot (denatured active site)."
    },
    cards: [
      [
        "Products of fat digestion",
        "Fatty acids and glycerol."
      ],
      [
        "Optimum pH of pepsin",
        "About pH 2."
      ],
      [
        "Lock-and-key model",
        "The substrate fits the enzyme's active site like a key in a lock."
      ]
    ]
  },
  {
    id: "biological-molecules",
    grade: 10,
    title: "Carbohydrates, fats and proteins",
    summary: "The chemical elements and building blocks of carbohydrates, fats and proteins, food tests, and the basic structure of DNA.",
    sections: [
      {
        title: "The big three molecules",
        body: "| Molecule | Elements | Built from | Examples and uses |\n|---|---|---|---|\n| **carbohydrates** | C, H, O | **simple sugars** (glucose) | glucose, sucrose: energy; **starch** (plant store), **glycogen** (animal store), **cellulose** (plant cell walls) |\n| **fats and oils** (lipids) | C, H, O (less O) | **fatty acids and glycerol** | energy store, insulation, cell membranes |\n| **proteins** | C, H, O, N (often S) | **amino acids** | enzymes, antibodies, haemoglobin, muscle, growth and repair |\n\nLarge molecules such as starch and proteins are **chains** of smaller units joined together. **Digestion** breaks them back down into small, soluble units that can be absorbed.\n\n**Proteins:** there are about 20 different amino acids. Their **order** in the chain decides the protein's **shape**, and its shape decides its function. An enzyme's active site, for example, has a precise shape that fits its substrate.\n\n**Water** is also vital: it is a **solvent**, so substances can be transported dissolved in blood plasma and xylem sap, and reactions happen in solution in the cytoplasm.\n\nSugar cane stores large amounts of **sucrose** in its stems, which is why it is crushed to make sugar."
      },
      {
        title: "Food tests",
        body: "| Test for | Reagent and method | Positive result |\n|---|---|---|\n| **starch** | add **iodine solution** | orange-brown → **blue-black** |\n| **reducing sugar** (glucose) | add **Benedict's solution**, **heat in a water bath** (about 80 °C) for a few minutes | blue → green → yellow → orange → **brick-red** precipitate |\n| **protein** | add **biuret solution** (or sodium hydroxide then copper sulfate) | blue → **purple** (violet) |\n| **fats and oils** | shake with **ethanol**, then pour into water | **milky white emulsion** |\n| **vitamin C** | add the food solution drop by drop to **DCPIP** | blue DCPIP becomes **colourless** |\n\n**Notes:**\n\n- The Benedict's colour shows **how much** reducing sugar there is: green means a little, brick-red a lot.\n- Sucrose is **not** a reducing sugar, so it gives a negative Benedict's result.\n- Ethanol is **flammable**: keep it away from flames, and use a water bath to heat Benedict's.\n- Always run a **control** with water instead of food, to compare colours.\n\n**Worked example:** milk gives brick-red with Benedict's (lactose), purple with biuret, and a milky emulsion: it contains reducing sugar, protein and fat."
      },
      {
        title: "The structure of DNA",
        body: "**DNA** carries the genetic code. Each **chromosome** is one very long DNA molecule, and a **gene** is a section of DNA that codes for one protein.\n\n**Structure:**\n\n- two **strands** coiled into a **double helix**\n- each strand has a backbone with **bases** attached\n- there are four bases: **A** (adenine), **T** (thymine), **C** (cytosine), **G** (guanine)\n- the bases on the two strands pair up by **complementary base pairing**: **A with T**, **C with G**\n- the pairs are held together by weak bonds, so the strands can separate when DNA is copied\n\n**Worked example:** if one strand reads **A T T G C A**, the other strand reads **T A A C G T**.\n\nIf a DNA sample has 30% A, it must have 30% T (they pair), leaving 40% for C and G together: **20% C and 20% G**.\n\n**How DNA codes for proteins:** the **sequence of bases** in a gene sets the **sequence of amino acids** in a protein, which sets the protein's shape and job. A change in the bases (a mutation) may change the protein."
      }
    ],
    facts: [
      {
        name: "Building blocks",
        note: "Starch, glycogen and cellulose from glucose; fats from fatty acids and glycerol; proteins from amino acids."
      },
      {
        name: "Food tests",
        note: "Iodine blue-black (starch); Benedict's + heat brick-red (reducing sugar); biuret purple (protein); ethanol emulsion milky (fat); DCPIP decolourised (vitamin C)."
      },
      {
        name: "Elements",
        note: "Carbohydrates and fats contain C, H and O; proteins also contain N (and often S)."
      },
      {
        name: "DNA",
        note: "Double helix of two strands; base pairs A–T and C–G; base sequence codes for amino acid sequence."
      }
    ],
    quiz: [
      {
        q: "What colour shows starch is present in the iodine test?",
        options: [
          "Purple",
          "Blue-black",
          "Brick-red",
          "Milky white"
        ],
        answer: 1,
        why: "Iodine turns from orange-brown to blue-black with starch."
      },
      {
        q: "Proteins are made from:",
        options: [
          "amino acids",
          "glucose",
          "fatty acids and glycerol",
          "starch"
        ],
        answer: 0,
        why: "Proteins are chains of amino acids."
      },
      {
        q: "In DNA, adenine pairs with:",
        options: [
          "guanine",
          "cytosine",
          "adenine",
          "thymine"
        ],
        answer: 3,
        why: "Complementary base pairing: A–T and C–G."
      },
      {
        q: "What must be done in the Benedict's test that is not needed in the iodine test?",
        options: [
          "Cooling the sample in ice",
          "Adding ethanol",
          "Heating in a water bath",
          "Adding iodine"
        ],
        answer: 2,
        why: "Benedict's solution only reacts with reducing sugars when heated."
      }
    ],
    written: {
      prompt: "Zoé is given a sample of milk. (a) Describe how she can test it for reducing sugar, protein and fat, giving the expected positive results. (b) State one safety precaution. (c) One strand of a section of DNA has the base sequence A C G T T A. Write the sequence on the other strand. (d) In a DNA molecule, 22% of the bases are guanine. Calculate the percentage of adenine.",
      outline: "(a) Reducing sugar: add Benedict's, heat in water bath: brick-red (or green/orange). Protein: add biuret: purple. Fat: shake with ethanol, add to water: milky white emulsion. (b) Heat Benedict's in a water bath / keep ethanol away from flames / eye protection. (c) T G C A A T. (d) G = C = 22%, so A + T = 100 − 44 = 56%, A = 28%."
    },
    cards: [
      [
        "Test for protein",
        "Biuret: blue → purple."
      ],
      [
        "Test for reducing sugar",
        "Benedict's, heated: blue → brick-red."
      ],
      [
        "Fats are made of…",
        "Fatty acids and glycerol."
      ],
      [
        "DNA base pairs",
        "A with T, C with G."
      ]
    ]
  },
  {
    id: "photosynthesis-respiration",
    grade: 10,
    title: "Photosynthesis and respiration",
    summary: "The equations, limiting factors, and aerobic and anaerobic respiration.",
    sections: [
      {
        title: "Photosynthesis",
        body: "**carbon dioxide + water → glucose + oxygen** (light energy, chlorophyll)\n\n**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**\n\nIt happens in **chloroplasts**, mainly in the **palisade cells** of the leaf. Leaves are adapted: broad and thin, many chloroplasts, **stomata** for gas exchange.\n\n**Limiting factors**: light intensity, carbon dioxide concentration and temperature. The rate is limited by whichever is in shortest supply.\n\nTest a leaf for starch with **iodine**: blue-black means starch is present."
      },
      {
        title: "Respiration",
        body: "Respiration releases energy from glucose in **every living cell**, all the time.\n\n**Aerobic** (with oxygen), in mitochondria:\n**glucose + oxygen → carbon dioxide + water** (+ lots of energy)\n\n**Anaerobic** (without oxygen):\n- In **muscles**: glucose → **lactic acid** (+ a little energy). This causes an **oxygen debt**.\n- In **yeast**: glucose → **ethanol + carbon dioxide** (fermentation), used in baking and brewing.\n\nPhotosynthesis stores energy; respiration releases it."
      }
    ],
    facts: [
      {
        name: "Photosynthesis equation",
        note: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light, chlorophyll)."
      },
      {
        name: "Aerobic respiration",
        note: "Glucose + oxygen → carbon dioxide + water, releasing energy."
      },
      {
        name: "Anaerobic respiration in muscles",
        note: "Glucose → lactic acid, releasing less energy."
      }
    ],
    quiz: [
      {
        q: "Where does photosynthesis happen?",
        options: [
          "Mitochondria",
          "Chloroplasts",
          "Nucleus",
          "Vacuole"
        ],
        answer: 1,
        why: "Chloroplasts contain chlorophyll."
      },
      {
        q: "Products of aerobic respiration:",
        options: [
          "Glucose and oxygen",
          "Carbon dioxide and water",
          "Lactic acid",
          "Ethanol"
        ],
        answer: 1,
        why: "Glucose + oxygen → CO₂ + water."
      },
      {
        q: "Yeast fermentation produces:",
        options: [
          "lactic acid",
          "ethanol and CO₂",
          "oxygen",
          "starch"
        ],
        answer: 1,
        why: "Used in bread and brewing."
      },
      {
        q: "Which is NOT a limiting factor of photosynthesis?",
        options: [
          "Light",
          "CO₂",
          "Temperature",
          "Oxygen"
        ],
        answer: 3,
        why: "Oxygen is a product, not a limiting factor."
      }
    ],
    written: {
      prompt: "A farmer in Mauritius grows tomatoes in a greenhouse. Suggest three ways to increase the rate of photosynthesis and explain why each works. Mention limiting factors.",
      outline: "Extra lighting/longer light (light intensity); burn paraffin or add CO₂ (CO₂ concentration); heating to optimum (enzymes in photosynthesis); explain limiting factor idea and diminishing return when another factor limits."
    },
    cards: [
      [
        "Test for starch",
        "Iodine turns blue-black."
      ],
      [
        "What is oxygen debt?",
        "Oxygen needed after exercise to break down lactic acid."
      ],
      [
        "Where does aerobic respiration happen?",
        "In the mitochondria."
      ]
    ]
  },
  {
    id: "plant-nutrition-g10",
    grade: 10,
    title: "Leaf structure and mineral nutrition",
    summary: "How the internal structure of a leaf is adapted for photosynthesis, why plants need nitrate and magnesium ions, and how to test leaves for starch.",
    sections: [
      {
        title: "Inside a leaf",
        body: "A leaf is an **organ** adapted for **photosynthesis**. From top to bottom:\n\n| Layer | Feature | Adaptation |\n|---|---|---|\n| **waxy cuticle** | thin, waterproof, transparent | reduces water loss; lets light through |\n| **upper epidermis** | one layer, no chloroplasts, transparent | lets light reach cells below |\n| **palisade mesophyll** | tall cells packed with **chloroplasts**, near the top | absorbs most light; **main site of photosynthesis** |\n| **spongy mesophyll** | rounded cells with **air spaces** | gases diffuse quickly to and from cells |\n| **vascular bundle** (vein) | **xylem** and **phloem** | xylem brings water and ions; phloem carries sugars away |\n| **lower epidermis** | contains **stomata** | gas exchange |\n| **guard cells** | pair around each stoma | open and close the stoma |\n\n**Whole-leaf adaptations:**\n\n- **broad and flat**: large surface area to absorb light\n- **thin**: short diffusion distance for CO₂\n- network of **veins**: supports the leaf and transports materials\n\n**Stomata** usually open in the **light**, letting CO₂ in and O₂ out, and close in the **dark** or when the plant is short of water, reducing water loss. Most are on the **lower** surface, which is cooler and shaded."
      },
      {
        title: "Mineral ions",
        body: "Plants make sugars by photosynthesis, but to make other substances they need **mineral ions** absorbed from the soil by **root hair cells** (often by **active transport**).\n\n| Ion | Needed for | Deficiency symptoms |\n|---|---|---|\n| **nitrate** (NO₃⁻) | making **amino acids** and so **proteins** (growth) | **stunted growth**; older leaves turn **yellow** |\n| **magnesium** (Mg²⁺) | making **chlorophyll** | **yellowing between the veins** of leaves (chlorosis) |\n\nWithout magnesium, no chlorophyll is made, so the plant cannot photosynthesise well.\n\n**Fertilisers** replace minerals removed when crops are harvested. Sugar cane fields in Mauritius are given fertilisers containing nitrogen, phosphorus and potassium (**NPK**). Too much fertiliser can wash into rivers and lagoons and cause **eutrophication**: algae grow quickly, then die and are decomposed by bacteria that use up the oxygen, so fish die.\n\n**Water culture experiment:** grow seedlings in solutions each lacking one ion (and a control with all ions). Compare height, leaf colour and mass after a few weeks. Keep light, temperature and volume of solution the same."
      },
      {
        title: "Testing a leaf for starch",
        body: "Glucose made in photosynthesis is quickly turned into **starch** for storage, so a leaf with starch has been photosynthesising.\n\n**Method:**\n\n1. **Destarch** the plant first by keeping it in the dark for 48 hours, so any starch is used up.\n2. After the experiment, **boil the leaf in water** for 1 minute: kills cells, stops reactions, softens the leaf.\n3. Put it in a tube of **ethanol** in a **hot water bath** (turn off the Bunsen burner: ethanol is flammable). This removes the **chlorophyll** so colour changes can be seen.\n4. **Dip in warm water** to soften the brittle leaf.\n5. Spread on a white tile and add **iodine solution**.\n\n**Result:** **blue-black** where starch is present; **orange-brown** where it is not.\n\n**Using variegated leaves** (green and white parts): only the **green** parts turn blue-black. This shows **chlorophyll is needed** for photosynthesis.\n\n**Other investigations:**\n\n- Cover part of a leaf with black paper: the covered part has no starch, showing **light is needed**.\n- Put a plant in a bag with soda lime (absorbs CO₂): its leaves have no starch, showing **carbon dioxide is needed**."
      }
    ],
    facts: [
      {
        name: "Palisade mesophyll",
        note: "Tall cells with many chloroplasts near the upper surface: the main site of photosynthesis."
      },
      {
        name: "Spongy mesophyll and stomata",
        note: "Air spaces and stomata allow CO₂ and O₂ to diffuse; guard cells open and close stomata."
      },
      {
        name: "Nitrate ions",
        note: "Needed to make amino acids and proteins; deficiency causes stunted growth and yellow older leaves."
      },
      {
        name: "Magnesium ions",
        note: "Needed to make chlorophyll; deficiency causes yellowing between the veins."
      },
      {
        name: "Starch test on a leaf",
        note: "Boil in water, decolourise in hot ethanol, soften, add iodine: blue-black means starch."
      }
    ],
    quiz: [
      {
        q: "Which layer of a leaf contains the most chloroplasts?",
        options: [
          "Upper epidermis",
          "Palisade mesophyll",
          "Spongy mesophyll",
          "Xylem"
        ],
        answer: 1,
        why: "Palisade cells are packed with chloroplasts near the light."
      },
      {
        q: "What happens to a plant lacking magnesium ions?",
        options: [
          "Its leaves turn yellow because chlorophyll cannot be made",
          "Its leaves turn purple",
          "Its stems grow stronger",
          "It grows faster"
        ],
        answer: 0,
        why: "Magnesium is part of the chlorophyll molecule."
      },
      {
        q: "What controls the opening and closing of stomata?",
        options: [
          "Xylem vessels",
          "Palisade cells",
          "Guard cells",
          "Root hairs"
        ],
        answer: 2,
        why: "A pair of guard cells surrounds each stoma."
      },
      {
        q: "What do plants use nitrate ions to make?",
        options: [
          "Chlorophyll only",
          "Starch",
          "Cellulose",
          "Amino acids and proteins"
        ],
        answer: 3,
        why: "Nitrogen is needed for amino acids, the building blocks of proteins."
      }
    ],
    written: {
      prompt: "Kavi tests a variegated leaf (green with white edges) for starch after it has been in sunlight for a day. (a) Describe the method, explaining why each step is done. (b) Describe and explain the result. (c) Explain why the plant had to be kept in the dark for two days beforehand. (d) Give two ways the internal structure of a leaf is adapted for gas exchange.",
      outline: "(a) Boil in water (kill cells, stop reactions, soften); hot ethanol in water bath (remove chlorophyll; no flame as ethanol is flammable); rinse in warm water (soften); add iodine. (b) Green parts blue-black (starch made), white parts orange-brown (no starch); chlorophyll is needed for photosynthesis. (c) To destarch it, so any starch found must have been made during the experiment. (d) Air spaces in spongy mesophyll; stomata on lower surface controlled by guard cells; thin leaf / large internal surface area of cells (any two)."
    },
    cards: [
      [
        "Why boil a leaf in ethanol in the starch test?",
        "To remove the chlorophyll."
      ],
      [
        "Mineral needed for chlorophyll",
        "Magnesium."
      ],
      [
        "Function of the waxy cuticle",
        "Reduces water loss."
      ],
      [
        "Where are most stomata?",
        "On the lower surface of the leaf."
      ]
    ]
  },
  {
    id: "transport-plants-g10",
    grade: 10,
    title: "Transport in flowering plants",
    summary: "Xylem and phloem, how water moves from root to leaf, transpiration and the factors that affect it, and translocation of sugars.",
    sections: [
      {
        title: "Xylem, phloem and water uptake",
        body: "Plants have two transport tissues, found together in **vascular bundles**:\n\n| | Xylem | Phloem |\n|---|---|---|\n| carries | **water and mineral ions** | **sucrose and amino acids** |\n| direction | **upwards** only (roots → leaves) | **up and down** (source → sink) |\n| structure | **dead**, hollow tubes with no end walls, walls strengthened with **lignin** | living sieve tubes |\n\nLignin also makes xylem **support** the plant: wood is mostly xylem.\n\n**Water uptake:**\n\n1. **Root hair cells** have a large surface area. Water enters them by **osmosis**, because the soil water has a higher water potential than the cell sap.\n2. Water passes across the **root cortex** cell to cell.\n3. It enters the **xylem** in the centre of the root and travels up the stem to the leaves.\n\nMineral ions are taken up by **active transport**.\n\n**Showing the pathway:** stand a celery stalk or a white flower in water with a dye. After a few hours, cut across the stalk: the **xylem** is stained. A white flower's petals take on the colour."
      },
      {
        title: "Transpiration",
        body: "**Transpiration** is the **loss of water vapour** from leaves. Water **evaporates** from the surfaces of **mesophyll cells** into the air spaces, then **diffuses out through the stomata**.\n\n**Why water moves up the xylem (transpiration pull):** as water evaporates from leaves, more water is drawn up from the xylem. Water molecules **stick together** (cohesion), so a continuous column is pulled up from the roots.\n\n**Uses of transpiration:** it moves water and minerals up the plant, keeps cells **turgid**, and cools the leaves by evaporation.\n\n**Factors affecting the rate:**\n\n| Factor | Effect on rate | Why |\n|---|---|---|\n| **higher temperature** | increases | faster evaporation and diffusion |\n| **lower humidity** (dry air) | increases | steeper water vapour gradient |\n| **wind** | increases | moist air near the leaf is blown away |\n| **brighter light** | increases | stomata open wider |\n\nSo transpiration is fastest on a **hot, dry, windy, sunny** day.\n\n**Wilting:** if water is lost faster than it is taken up, cells lose turgor, become flaccid and the plant wilts. Stomata then close to save water. Plants in dry places have adaptations such as thick cuticles, fewer stomata, rolled leaves or spines."
      },
      {
        title: "Measuring transpiration and translocation",
        body: "A **potometer** measures the rate of **water uptake** by a cut shoot, which is close to the transpiration rate.\n\n1. Cut the shoot **under water** (to stop air entering the xylem) and fit it in the potometer.\n2. Seal the joints with petroleum jelly.\n3. Introduce an air bubble into the capillary tube.\n4. Measure how far the bubble moves in a set time.\n\n**Worked example:** the bubble moves 30 mm in 5 minutes in still air: rate = 30 ÷ 5 = **6 mm/min**. With a fan on, it moves 60 mm in 5 minutes: **12 mm/min**. Wind doubled the rate.\n\nOnly **one factor** is changed at a time; others (light, temperature) are kept the same.\n\n**Translocation** is the movement of **sucrose and amino acids** in the **phloem** from **sources** (where they are made or released, such as leaves) to **sinks** (where they are used or stored, such as roots, growing tips, fruits and seeds).\n\nIn **sugar cane**, sucrose made in the leaves is translocated through the phloem to the **stem**, where it is stored. A potato plant moves sugars down to its tubers, where they are stored as starch. In spring, stored starch is turned back into sugar and the storage organ becomes a source."
      }
    ],
    facts: [
      {
        name: "Xylem",
        note: "Dead, hollow, lignified tubes carrying water and mineral ions upwards; also gives support."
      },
      {
        name: "Phloem",
        note: "Living sieve tubes carrying sucrose and amino acids from source to sink (translocation)."
      },
      {
        name: "Transpiration",
        note: "Evaporation of water from mesophyll cell surfaces, then diffusion of water vapour out through stomata."
      },
      {
        name: "Factors affecting transpiration",
        note: "Higher temperature, lower humidity, more wind and more light all increase the rate."
      },
      {
        name: "Potometer",
        note: "Measures water uptake: rate = distance moved by bubble ÷ time."
      }
    ],
    quiz: [
      {
        q: "What does the phloem transport?",
        options: [
          "Water and mineral ions",
          "Sucrose and amino acids",
          "Oxygen",
          "Starch grains"
        ],
        answer: 1,
        why: "Phloem carries the products of photosynthesis (translocation)."
      },
      {
        q: "In which conditions is transpiration fastest?",
        options: [
          "Humid air",
          "Cold",
          "Dark",
          "Hot, dry and windy"
        ],
        answer: 3,
        why: "All three increase evaporation and diffusion of water vapour."
      },
      {
        q: "A potometer bubble moves 45 mm in 3 minutes. What is the rate of water uptake?",
        options: [
          "15 mm/min",
          "135 mm/min",
          "48 mm/min",
          "0.067 mm/min"
        ],
        answer: 0,
        why: "45 ÷ 3 = 15 mm/min."
      },
      {
        q: "Which describes xylem vessels?",
        options: [
          "Living cells with end walls",
          "Made of sieve tubes",
          "Dead, hollow and strengthened with lignin",
          "Found only in leaves"
        ],
        answer: 2,
        why: "Xylem vessels are dead, hollow tubes with lignified walls."
      }
    ],
    written: {
      prompt: "Leena uses a potometer with a leafy shoot. In still air the bubble moves 40 mm in 5 minutes. With a fan blowing, it moves 100 mm in 5 minutes. (a) Calculate both rates in mm/min. (b) Explain why the fan changes the rate. (c) Describe the pathway of water from the soil to the air around a leaf. (d) Give one reason why a potometer does not measure transpiration exactly.",
      outline: "(a) 8 mm/min; 20 mm/min. (b) Wind removes the humid air near the leaf, so the water vapour concentration gradient between the air spaces and the outside is steeper; water vapour diffuses out of stomata faster; more water is drawn up. (c) Soil water enters root hair cells by osmosis; across the cortex; into xylem; up the stem in xylem (transpiration pull, cohesion); into mesophyll cells; evaporates from their surfaces into air spaces; diffuses out through stomata. (d) It measures uptake; some water is used in photosynthesis or kept to make cells turgid."
    },
    cards: [
      [
        "What is transpiration?",
        "Loss of water vapour from leaves by evaporation and diffusion through stomata."
      ],
      [
        "What is translocation?",
        "Movement of sucrose and amino acids in the phloem from source to sink."
      ],
      [
        "Why cut a potometer shoot under water?",
        "To stop air bubbles entering and blocking the xylem."
      ],
      [
        "Effect of humidity on transpiration",
        "Higher humidity slows it down."
      ]
    ]
  },
  {
    id: "transport-humans",
    grade: 10,
    title: "The heart and circulation",
    summary: "The structure and working of the heart, double circulation, blood vessels, the parts of blood, and coronary heart disease.",
    sections: [
      {
        title: "The heart and double circulation",
        body: "The heart is a muscular pump with **four chambers**. The **right side** pumps blood to the **lungs**; the **left side** pumps blood to the **rest of the body**.\n\n**Path of blood:**\n\n**vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body**\n\n**Key features:**\n\n- **Atria** receive blood and have thin walls; **ventricles** pump it out and have thick walls.\n- The **left ventricle** wall is **thickest**, because it pumps blood all round the body at high pressure.\n- **Valves** (atrioventricular valves between atria and ventricles, semilunar valves at the base of the arteries) **prevent backflow**.\n- The **septum** separates the two sides, so oxygenated and deoxygenated blood do not mix.\n- **Coronary arteries** on the surface supply the heart muscle itself with oxygen and glucose.\n\nHumans have a **double circulation**: blood passes through the heart **twice** for each complete circuit. **Advantage:** after the lungs, blood returns to the heart to be pumped again at **high pressure**, so it reaches body tissues quickly with plenty of oxygen. Fish have a single circulation."
      },
      {
        title: "Blood vessels and blood",
        body: "| Vessel | Carries blood | Structure |\n|---|---|---|\n| **artery** | **away** from the heart, high pressure | thick, muscular, **elastic** wall; narrow lumen |\n| **vein** | **to** the heart, low pressure | thin wall, wide lumen, **valves** |\n| **capillary** | through tissues | wall **one cell thick**, for fast diffusion |\n\nThe elastic walls of arteries stretch and recoil with each heartbeat; this is the **pulse**.\n\n**Blood:**\n\n| Component | Function |\n|---|---|\n| **plasma** | carries dissolved glucose, amino acids, CO₂, urea, hormones, and heat |\n| **red blood cells** | **haemoglobin** carries **oxygen** |\n| **white blood cells: phagocytes** | engulf and digest pathogens (**phagocytosis**) |\n| **white blood cells: lymphocytes** | make **antibodies** |\n| **platelets** | help blood **clot**, sealing wounds |\n\n**Clotting:** at a wound, platelets trigger soluble **fibrinogen** to change into insoluble **fibrin** threads, which trap red cells to form a clot. This stops blood loss and keeps pathogens out."
      },
      {
        title: "Heart rate, exercise and heart disease",
        body: "**Measuring heart rate:** count the pulse at the wrist or neck. 18 beats in 15 seconds = 18 × 4 = **72 beats per minute**.\n\n**During exercise**, heart rate and the volume pumped per beat increase. This delivers **more oxygen and glucose** to muscles for respiration and removes **carbon dioxide** faster. Heart rate stays high for a while after exercise to remove lactic acid (repaying the oxygen debt). A fit person's heart rate returns to normal faster.\n\n**Coronary heart disease (CHD):** fatty deposits build up in the walls of the **coronary arteries**, narrowing them. Less oxygen reaches the heart muscle; a blood clot can block the artery completely and cause a **heart attack**.\n\n**Risk factors:**\n\n- diet high in **saturated fat** and **salt**\n- **smoking**\n- **lack of exercise**, being overweight\n- **stress**, genes, increasing age, being male\n\nHeart disease and diabetes are major health concerns in Mauritius, as in many countries. **Prevention:** a balanced diet with plenty of fruit and vegetables, regular exercise, not smoking. **Treatment** includes drugs (such as aspirin to reduce clotting), stents to widen arteries, and bypass surgery."
      }
    ],
    facts: [
      {
        name: "Path through the heart",
        note: "Vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta."
      },
      {
        name: "Left ventricle",
        note: "Thickest wall, as it pumps blood all round the body at high pressure."
      },
      {
        name: "Blood vessels",
        note: "Arteries: thick elastic walls, high pressure; veins: valves, low pressure; capillaries: one cell thick."
      },
      {
        name: "Blood components",
        note: "Red cells carry oxygen; phagocytes engulf pathogens; lymphocytes make antibodies; platelets clot blood; plasma transports."
      },
      {
        name: "Double circulation",
        note: "Blood passes through the heart twice per circuit, so it is pumped to the body at high pressure."
      }
    ],
    quiz: [
      {
        q: "Which chamber pumps blood to the body?",
        options: [
          "Right atrium",
          "Left atrium",
          "Right ventricle",
          "Left ventricle"
        ],
        answer: 3,
        why: "The left ventricle pumps blood into the aorta."
      },
      {
        q: "Which type of blood vessel has valves along its length?",
        options: [
          "Vein",
          "Artery",
          "Capillary",
          "Aorta"
        ],
        answer: 0,
        why: "Veins have valves to stop low-pressure blood flowing backwards."
      },
      {
        q: "Why does the left ventricle have a thicker wall than the right?",
        options: [
          "It holds more blood",
          "It pumps blood all round the body at higher pressure",
          "It receives blood from the lungs",
          "It contains the valves"
        ],
        answer: 1,
        why: "The right ventricle only pumps to the nearby lungs."
      },
      {
        q: "What is the function of platelets?",
        options: [
          "Carry oxygen",
          "Make antibodies",
          "Help blood to clot",
          "Engulf bacteria"
        ],
        answer: 2,
        why: "Platelets start clotting at a wound."
      }
    ],
    written: {
      prompt: "(a) Describe the path of a red blood cell from the vena cava to the aorta, naming the chambers, valves and vessels it passes through. (b) Explain the advantage of a double circulation. (c) Ravi counts 21 pulse beats in 15 seconds at rest and 33 beats in 15 seconds after running. Calculate both heart rates in beats per minute and explain why the rate rises during exercise.",
      outline: "(a) Vena cava → right atrium → (atrioventricular/tricuspid valve) → right ventricle → (semilunar valve) → pulmonary artery → lungs (capillaries) → pulmonary vein → left atrium → (atrioventricular/bicuspid valve) → left ventricle → (semilunar valve) → aorta. (b) Blood returns to the heart after the lungs and is pumped again at high pressure, so oxygenated blood reaches tissues quickly; low pressure in lungs avoids damage. (c) 21 × 4 = 84 bpm; 33 × 4 = 132 bpm. Muscles respire faster and need more oxygen and glucose and must remove more CO₂ (and lactic acid)."
    },
    cards: [
      [
        "Vessel that takes blood from the heart to the lungs",
        "Pulmonary artery."
      ],
      [
        "Function of heart valves",
        "Prevent backflow of blood."
      ],
      [
        "Why are capillary walls one cell thick?",
        "For fast diffusion of substances."
      ],
      [
        "What narrows in coronary heart disease?",
        "The coronary arteries (fatty deposits)."
      ]
    ]
  },
  {
    id: "gas-exchange-g10",
    grade: 10,
    title: "Gas exchange in humans",
    summary: "The structure of the breathing system, how alveoli are adapted, how we breathe in and out, and the effects of exercise and smoking.",
    sections: [
      {
        title: "The breathing system and alveoli",
        body: "Air travels: **nose/mouth → trachea → bronchi → bronchioles → alveoli**.\n\n- The **trachea** and **bronchi** are held open by **C-shaped rings of cartilage**.\n- **Goblet cells** make **mucus**, which traps dust and bacteria. **Ciliated cells** beat to sweep the mucus up to the throat, where it is swallowed.\n- The lungs sit in the chest cavity, protected by the **ribs**; **intercostal muscles** lie between the ribs; the **diaphragm** is a sheet of muscle below the lungs.\n\n**Gas exchange** happens in the **alveoli** (tiny air sacs) by **diffusion**: oxygen moves from the air into the blood; carbon dioxide moves from the blood into the air.\n\n**Features of the gas exchange surface:**\n\n| Feature | Why it helps |\n|---|---|\n| **very large surface area** (millions of alveoli) | more diffusion at once |\n| **thin walls** (one cell thick, as are capillary walls) | short diffusion distance |\n| **good blood supply** (capillary network) | keeps the concentration gradient steep |\n| **good ventilation** (breathing) | brings fresh air, keeps gradient steep |\n| **moist lining** | gases dissolve before diffusing |"
      },
      {
        title: "Breathing in and out",
        body: "**Breathing in (inspiration):**\n\n1. **External intercostal muscles contract**: ribs move **up and out**.\n2. **Diaphragm contracts** and **flattens**.\n3. The **volume** of the chest **increases**, so the **pressure** inside **decreases** below atmospheric pressure.\n4. Air is pushed **in**.\n\n**Breathing out (expiration):**\n\n1. External intercostal muscles **relax**: ribs move **down and in**.\n2. Diaphragm **relaxes** and **domes upward**.\n3. Volume **decreases**, pressure **increases** above atmospheric.\n4. Air is pushed **out**.\n\nWhen breathing out hard (coughing, exercise), the **internal intercostal muscles** contract to pull the ribs down further.\n\n**Inspired and expired air:**\n\n| Gas | Inspired | Expired |\n|---|---|---|\n| oxygen | 21% | about 16% |\n| carbon dioxide | 0.04% | about 4% |\n| water vapour | variable | saturated |\n| temperature | room | about 37 °C |\n\n**Test:** breathe out through **limewater**: it turns milky faster than when air from the room is drawn through, showing expired air has more CO₂."
      },
      {
        title: "Exercise and smoking",
        body: "**During exercise**, muscles respire faster, producing more **carbon dioxide**. The brain detects the rise in CO₂ in the blood and makes us breathe **faster and deeper**, so more oxygen is taken in and CO₂ removed.\n\n**Worked example:** at rest, Mila takes 15 breaths a minute of 0.5 dm³ each: 15 × 0.5 = **7.5 dm³/min**. After running she takes 30 breaths a minute of 2.0 dm³: 30 × 2.0 = **60 dm³/min**, eight times as much air.\n\n**Smoking** damages the breathing system:\n\n| Substance | Effect |\n|---|---|\n| **tar** | a **carcinogen** (causes lung cancer); coats airways |\n| **nicotine** | **addictive**; raises heart rate and blood pressure |\n| **carbon monoxide** | binds to haemoglobin, so blood carries **less oxygen** |\n| smoke particles | paralyse **cilia** and irritate airways |\n\nWith cilia damaged, mucus builds up, causing **smoker's cough** and infections such as **chronic bronchitis**. In **emphysema**, alveolar walls break down, reducing the surface area, so the person becomes breathless. Smoking also raises the risk of **coronary heart disease**.\n\nIn Mauritius, as in many countries, the law bans smoking in many enclosed public places, and cigarette packs carry health warnings."
      }
    ],
    facts: [
      {
        name: "Alveoli adaptations",
        note: "Large surface area, thin walls, good blood supply, ventilation and moist lining."
      },
      {
        name: "Breathing in",
        note: "External intercostals and diaphragm contract; ribs up and out, diaphragm flattens; volume up, pressure down; air in."
      },
      {
        name: "Inspired vs expired air",
        note: "Oxygen 21% → about 16%; carbon dioxide 0.04% → about 4%; expired air is warmer and saturated with water vapour."
      },
      {
        name: "Mucus and cilia",
        note: "Goblet cells make mucus to trap particles; cilia sweep it away from the lungs."
      },
      {
        name: "Smoking",
        note: "Tar causes cancer; nicotine is addictive; carbon monoxide reduces oxygen transport; damages cilia."
      }
    ],
    quiz: [
      {
        q: "About what percentage of expired air is carbon dioxide?",
        options: [
          "0.04%",
          "21%",
          "4%",
          "78%"
        ],
        answer: 2,
        why: "Expired air has about 4% CO₂, a hundred times more than inspired air."
      },
      {
        q: "When breathing in, the diaphragm:",
        options: [
          "contracts and flattens",
          "relaxes and domes upward",
          "stays still",
          "contracts and moves up"
        ],
        answer: 0,
        why: "Contraction flattens the diaphragm, increasing chest volume."
      },
      {
        q: "Which is NOT an adaptation of the alveoli?",
        options: [
          "Large surface area",
          "Thin walls",
          "Good blood supply",
          "Thick walls with cartilage rings"
        ],
        answer: 3,
        why: "Cartilage rings are in the trachea and bronchi; alveoli have thin walls."
      },
      {
        q: "What is the role of mucus and cilia in the airways?",
        options: [
          "Absorbing oxygen",
          "Trapping dust and bacteria and sweeping them away from the lungs",
          "Producing carbon dioxide",
          "Making the trachea rigid"
        ],
        answer: 1,
        why: "Mucus traps particles and cilia move it up to the throat."
      }
    ],
    written: {
      prompt: "(a) Explain how air is drawn into the lungs, referring to muscles, volume and pressure. (b) Jean breathes 12 times a minute at rest, taking in 0.5 dm³ each time. During exercise he breathes 25 times a minute, taking in 2.4 dm³ each time. Calculate the volume of air breathed per minute in each case. (c) Explain why breathing changes during exercise. (d) Explain why a smoker may become breathless.",
      outline: "(a) External intercostal muscles contract, ribs up and out; diaphragm contracts and flattens; chest volume increases, pressure falls below atmospheric; air flows in. (b) Rest 12 × 0.5 = 6 dm³/min; exercise 25 × 2.4 = 60 dm³/min. (c) Muscles respire faster, needing more oxygen and producing more CO₂; raised CO₂ is detected by the brain, so breathing rate and depth increase. (d) Carbon monoxide reduces oxygen carried by haemoglobin; emphysema reduces alveolar surface area; mucus build-up/narrowed airways."
    },
    cards: [
      [
        "Order of air passages",
        "Trachea → bronchi → bronchioles → alveoli."
      ],
      [
        "Why do alveoli have a good blood supply?",
        "To keep the concentration gradient steep."
      ],
      [
        "What does carbon monoxide in smoke do?",
        "Binds to haemoglobin, so blood carries less oxygen."
      ],
      [
        "What happens to chest pressure when breathing in?",
        "It decreases below atmospheric pressure."
      ]
    ]
  },
  {
    id: "disease-immunity",
    grade: 10,
    title: "Disease and immunity",
    summary: "Pathogens and how they spread, the body's defences, active and passive immunity, vaccination, and the proper use of antibiotics.",
    sections: [
      {
        title: "Pathogens and how disease spreads",
        body: "A **pathogen** is a disease-causing organism. A **transmissible disease** is one in which the pathogen can be passed from one host to another.\n\n| Pathogen | Examples of disease |\n|---|---|\n| **bacteria** | cholera, tuberculosis, food poisoning |\n| **viruses** | influenza, measles, COVID-19, dengue |\n| **fungi** | athlete's foot |\n| **protoctists** | malaria |\n\n**Ways pathogens spread:**\n\n- **direct contact**: through blood or other body fluids, touching infected skin\n- **indirect contact**: contaminated **surfaces**, **food** and **water**\n- **air**: droplets from coughs and sneezes\n- **vectors**: animals that carry pathogens, such as **mosquitoes** (dengue is spread by *Aedes* mosquitoes, which are found in Mauritius)\n\n**Controlling spread:**\n\n- **clean water supply** and treatment of drinking water\n- **sewage** treatment and good sanitation\n- **hygienic food** preparation (wash hands, cook thoroughly, keep raw meat separate, refrigerate)\n- **personal hygiene**: hand washing, covering coughs\n- **removing breeding sites** of mosquitoes: emptying standing water in old tyres, buckets and flowerpot saucers\n- safe **waste disposal**"
      },
      {
        title: "The body's defences",
        body: "**First line: stopping entry**\n\n- **Skin**: a tough barrier; cuts are sealed by **blood clots**.\n- **Hairs in the nose** filter the air.\n- **Mucus** traps pathogens in the airways and **cilia** sweep it away.\n- **Stomach acid** (hydrochloric acid) kills many pathogens in food.\n\n**Second line: white blood cells**\n\n- **Phagocytes** engulf and digest pathogens (**phagocytosis**).\n- **Lymphocytes** make **antibodies**.\n\n**Antibodies** are proteins with a shape that is **complementary** to a particular **antigen** (a molecule on the surface of the pathogen). Each antibody fits only one antigen. Antibodies attach to pathogens, which may **clump them together**, mark them for destruction by phagocytes, or **neutralise** toxins.\n\nThe **first** time a pathogen enters, lymphocytes take several days to make enough antibodies, so the person may fall ill (the **primary response**). Some lymphocytes become **memory cells**. If the same pathogen returns, memory cells make antibodies **faster** and in **larger amounts** (the **secondary response**), killing the pathogen before symptoms appear. The person is **immune**."
      },
      {
        title: "Immunity, vaccination and antibiotics",
        body: "**Active immunity:** the body makes its **own antibodies and memory cells**. It is **long-lasting**. It comes from:\n\n- catching the disease, or\n- **vaccination**: a **harmless** (dead or weakened) form of the pathogen, or its antigens, is introduced. Lymphocytes respond and memory cells are made, without the person becoming ill.\n\n**Passive immunity:** **antibodies are given** from another source. It is **immediate** but **short-lived**, because no memory cells are made.\n\n- a baby receives antibodies across the **placenta** and in **breast milk**\n- antibody injections (for example after some snake bites or exposure to rabies)\n\n**Herd immunity:** when most people are vaccinated, a pathogen cannot spread easily, which protects people who cannot be vaccinated. Mass vaccination wiped out smallpox worldwide.\n\n**Antibiotics** kill **bacteria** (or stop their growth). They do **not** work on **viruses**, so they are no use for colds or influenza.\n\n**Antibiotic resistance:** random mutations can make some bacteria resistant. Overuse of antibiotics kills the others, so the resistant bacteria survive and multiply. To slow this:\n\n- use antibiotics only when really needed\n- always **finish the course** prescribed"
      }
    ],
    facts: [
      {
        name: "Pathogen",
        note: "A disease-causing organism: bacteria, viruses, fungi or protoctists."
      },
      {
        name: "Antibodies",
        note: "Proteins made by lymphocytes, each complementary in shape to one specific antigen."
      },
      {
        name: "Active immunity",
        note: "Own antibodies and memory cells, from infection or vaccination; long-lasting."
      },
      {
        name: "Passive immunity",
        note: "Antibodies received from another source (breast milk, placenta, injection); immediate but short-lived."
      },
      {
        name: "Antibiotics",
        note: "Kill bacteria but not viruses; overuse leads to resistance."
      }
    ],
    quiz: [
      {
        q: "Antibiotics are used to treat:",
        options: [
          "viral infections",
          "bacterial infections",
          "all diseases",
          "colds and influenza"
        ],
        answer: 1,
        why: "Antibiotics act on bacteria, not viruses."
      },
      {
        q: "What kind of immunity does vaccination give?",
        options: [
          "Active immunity, through memory cells",
          "Passive immunity",
          "An immediate cure",
          "Immunity to all diseases"
        ],
        answer: 0,
        why: "The body makes its own antibodies and memory cells."
      },
      {
        q: "Which cells make antibodies?",
        options: [
          "Red blood cells",
          "Platelets",
          "Lymphocytes",
          "Phagocytes"
        ],
        answer: 2,
        why: "Lymphocytes are the white blood cells that produce antibodies."
      },
      {
        q: "Antibodies passed to a baby in breast milk give:",
        options: [
          "active immunity",
          "lifelong immunity",
          "resistance to antibiotics",
          "passive immunity"
        ],
        answer: 3,
        why: "The antibodies come from the mother, so no memory cells are made."
      }
    ],
    written: {
      prompt: "(a) Explain how vaccination protects a person against a disease. (b) Explain why a vaccinated person who meets the pathogen does not usually become ill. (c) Explain why a doctor will not prescribe antibiotics for a cold. (d) Suggest two ways a family in Mauritius can reduce the spread of dengue.",
      outline: "(a) Vaccine contains dead/weakened pathogen or its antigens; lymphocytes recognise the antigen and make specific antibodies; memory cells are produced. (b) Memory cells respond quickly with a secondary response: more antibodies made faster, pathogen destroyed before symptoms develop. (c) Colds are caused by viruses; antibiotics do not affect viruses; unnecessary use helps resistant bacteria to spread. (d) Remove standing water (empty containers, tyres, saucers) where mosquitoes breed; use nets, repellent, screens; cover water tanks (any two)."
    },
    cards: [
      [
        "What is an antigen?",
        "A molecule on a pathogen's surface that antibodies recognise."
      ],
      [
        "Active vs passive immunity",
        "Active: own antibodies and memory cells, long-lasting. Passive: antibodies given, short-lived."
      ],
      [
        "Why finish a course of antibiotics?",
        "To kill all the bacteria and reduce resistance."
      ],
      [
        "What is phagocytosis?",
        "A phagocyte engulfing and digesting a pathogen."
      ]
    ]
  },
  {
    id: "excretion",
    grade: 10,
    title: "Excretion and the kidney",
    summary: "What excretion is, how urea is made in the liver, the structure of the kidney and nephron, and how kidney failure is treated.",
    sections: [
      {
        title: "What excretion is",
        body: "**Excretion** is the **removal** from the body of **toxic waste products of metabolism** and of **substances in excess** of requirements.\n\n| Waste | Made by | Removed by |\n|---|---|---|\n| **carbon dioxide** | respiration in all cells | **lungs** |\n| **urea** | **liver** (from excess amino acids) | **kidneys** (in urine) |\n| excess **water and salts** | from diet | **kidneys** (and some in sweat) |\n\n**Egestion** is **not** excretion: faeces are mostly undigested food that never entered the body's cells.\n\n**Making urea (deamination):** the body cannot store excess amino acids. In the **liver**, the nitrogen-containing **amino group** is removed and converted into **urea**. The rest of the molecule is used for energy or stored. Urea passes into the blood and is carried to the kidneys.\n\nThe liver also breaks down **alcohol**, drugs and old red blood cells, and stores glycogen.\n\n**Why excretion matters:** urea and other wastes are **toxic** if they build up; too much or too little water or salt upsets the water potential of body fluids, so cells could swell or shrink."
      },
      {
        title: "The kidney and the nephron",
        body: "**Urinary system:** the **renal artery** brings blood to each **kidney**; cleaned blood leaves in the **renal vein**. Urine passes down the **ureter** to the **bladder**, where it is stored, and leaves the body through the **urethra**.\n\nEach kidney has an outer **cortex**, an inner **medulla** and a **renal pelvis**, and contains about a million tiny tubules called **nephrons**.\n\n**How a nephron works:**\n\n1. **Filtration:** blood enters a knot of capillaries, the **glomerulus**, at **high pressure**. Small molecules (water, glucose, salts, urea) are squeezed out into the **Bowman's capsule**. **Blood cells and proteins** are too big and stay in the blood.\n2. **Selective reabsorption:** as the filtrate passes along the tubule, **all the glucose**, much of the **water** and the **salts** the body needs are reabsorbed into the blood. Some of this uses **active transport**.\n3. **Urine:** what is left (water, urea, excess salts) flows to the collecting duct and on to the ureter.\n\n| Substance (g per 100 cm³) | Plasma | Filtrate | Urine |\n|---|---|---|---|\n| protein | 8.0 | 0 | 0 |\n| glucose | 0.1 | 0.1 | 0 |\n| urea | 0.02 | 0.02 | 2.0 |"
      },
      {
        title: "Water balance and kidney failure",
        body: "**Reading the table:**\n\n- **Protein** is in plasma but not in the filtrate: protein molecules are **too large** to be filtered.\n- **Glucose** is filtered but **all reabsorbed**, so normally there is none in urine. Glucose in urine is a sign of **diabetes**.\n- **Urea** is **100 times** more concentrated in urine (2.0 ÷ 0.02) because water is reabsorbed but urea is not.\n\n**Water balance:** on a hot day in Mauritius you sweat more, so the kidneys reabsorb more water and you make a **small volume of concentrated**, dark urine. After drinking a lot, you make a **large volume of dilute** urine. The kidneys keep the water content of the blood steady.\n\n**Kidney failure:** if the kidneys stop working, urea and excess salts build up and can be fatal.\n\n**Dialysis:** the patient's blood flows through a machine, past a **partially permeable membrane**, with dialysis fluid on the other side. The fluid contains **glucose and salts at normal blood concentrations** but **no urea**, so urea diffuses out while useful substances stay. It needs several hours, several times a week.\n\n**Kidney transplant:** a donated kidney works all the time, but it may be **rejected** by the immune system, so the patient takes drugs to suppress immunity, and a matching donor is needed."
      }
    ],
    facts: [
      {
        name: "Excretion",
        note: "Removal of toxic metabolic wastes (CO₂, urea) and substances in excess; egestion is not excretion."
      },
      {
        name: "Deamination",
        note: "In the liver, excess amino acids have their nitrogen-containing part removed and converted to urea."
      },
      {
        name: "Filtration",
        note: "High pressure in the glomerulus forces small molecules into the Bowman's capsule; cells and proteins stay in the blood."
      },
      {
        name: "Selective reabsorption",
        note: "All glucose, most water and needed salts return to the blood from the tubule."
      },
      {
        name: "Dialysis",
        note: "Blood passes a partially permeable membrane; urea diffuses into fluid containing normal glucose and salt levels."
      }
    ],
    quiz: [
      {
        q: "Where is urea made?",
        options: [
          "Kidney",
          "Bladder",
          "Liver",
          "Lungs"
        ],
        answer: 2,
        why: "The liver deaminates excess amino acids to form urea."
      },
      {
        q: "Which substance is in the filtrate but normally absent from urine?",
        options: [
          "Glucose",
          "Urea",
          "Water",
          "Salts"
        ],
        answer: 0,
        why: "All glucose is reabsorbed into the blood."
      },
      {
        q: "Which tube carries urine from a kidney to the bladder?",
        options: [
          "Urethra",
          "Ureter",
          "Renal vein",
          "Renal artery"
        ],
        answer: 1,
        why: "Each kidney has a ureter leading to the bladder."
      },
      {
        q: "Which of these is NOT excretion?",
        options: [
          "Breathing out carbon dioxide",
          "Passing urine",
          "Losing urea in sweat",
          "Egestion of faeces"
        ],
        answer: 3,
        why: "Faeces are mainly undigested food, not products of metabolism."
      }
    ],
    written: {
      prompt: "The table shows concentrations (g per 100 cm³) in blood plasma, nephron filtrate and urine. Protein: 8.0, 0, 0. Glucose: 0.1, 0.1, 0. Urea: 0.03, 0.03, 1.8. (a) Explain why there is no protein in the filtrate. (b) Explain why there is glucose in the filtrate but not in the urine. (c) Calculate how many times more concentrated urea is in urine than in plasma, and explain why. (d) Explain why dialysis fluid contains glucose but no urea.",
      outline: "(a) Protein molecules are too large to pass through the filter in the glomerulus/Bowman's capsule. (b) Glucose is small enough to be filtered, but all of it is selectively reabsorbed (some by active transport) into the blood. (c) 1.8 ÷ 0.03 = 60 times; water is reabsorbed from the filtrate but urea is not, so urea becomes more concentrated. (d) Glucose at normal blood concentration means no concentration gradient, so glucose is not lost from the blood; no urea means a steep gradient, so urea diffuses out of the blood."
    },
    cards: [
      [
        "Define excretion",
        "Removal of toxic metabolic waste and substances in excess."
      ],
      [
        "Where does filtration happen?",
        "From the glomerulus into the Bowman's capsule."
      ],
      [
        "What is deamination?",
        "Removal of the nitrogen part of excess amino acids in the liver, forming urea."
      ],
      [
        "Tube from bladder to outside",
        "Urethra."
      ]
    ]
  },
  {
    id: "revision-g10-biology",
    grade: 10,
    title: "Year revision: practical skills",
    summary: "Biological drawing, planning investigations with controls, food-test reagents, handling data and calculations, and evaluating results.",
    sections: [
      {
        title: "Biological drawings",
        body: "**Rules for drawing a specimen** (a leaf, a flower, a cell under the microscope):\n\n- Use a **sharp HB pencil**.\n- Draw **large**, using most of the space given.\n- Use **clear, continuous lines**; no sketchy or broken lines.\n- **No shading** or colouring.\n- Draw **only what you see**, in the correct **proportions**.\n- **Label lines** are drawn with a ruler, end exactly on the part, and do **not cross**. Write labels outside the drawing.\n- Give the drawing a **title** and state the **magnification**.\n\n**Calculating magnification of your drawing:**\n\nmagnification = length of drawing ÷ length of real specimen (same units)\n\n**Worked example:** a leaf is 40 mm long. Your drawing of it is 120 mm long. Magnification = 120 ÷ 40 = **×3**.\n\n**Measuring:** measure the drawing with a ruler in **mm**. Draw a line on both the drawing and the specimen between the same two points if the question asks, and label it (for example, line AB).\n\nUnder the microscope, focus with the **low-power** objective first, then switch to high power and use only the **fine** focus."
      },
      {
        title: "Planning investigations",
        body: "**Variables:**\n\n- **Independent**: what you change (temperature).\n- **Dependent**: what you measure (time for starch to disappear).\n- **Controlled**: kept the same (volume and concentration of starch and amylase, pH).\n\n**A control experiment** shows that the result is caused by the independent variable. Examples:\n\n- an enzyme test with **boiled (denatured) enzyme**\n- a seedling experiment with **all minerals** present\n- a food test with **water instead of food**\n\n**Example plan: effect of temperature on amylase**\n\n1. Put starch solution and amylase in separate tubes in a **water bath** at 20 °C for 5 minutes to reach that temperature.\n2. Mix them and start the stopwatch.\n3. Every 30 s, put a drop of the mixture on a **spotting tile** with iodine.\n4. Record the time when the iodine **no longer turns blue-black**.\n5. Repeat at 30, 40, 50 and 60 °C; repeat each **three times** and find the mean.\n\n**Rate** = 1 ÷ time. If starch disappears in 40 s, rate = 1 ÷ 40 = **0.025 s⁻¹**.\n\n**Safety:** eye protection with iodine and Benedict's; care with hot water baths; no flames near ethanol."
      },
      {
        title: "Data, calculations and evaluation",
        body: "**Tables:** column headings with units (**temperature / °C**, **time / s**), independent variable in the first column, the same number of decimal places throughout.\n\n**Graphs:** independent variable on the x-axis. Use a **line graph** when both variables are continuous (plot points with crosses and join them with straight lines or a smooth curve, as asked); use a **bar chart** for categories (for example, different foods).\n\n**Common calculations:**\n\n| Calculation | Formula | Example |\n|---|---|---|\n| mean | total ÷ number | (12 + 15 + 18) ÷ 3 = **15** |\n| percentage change | (new − old) ÷ old × 100 | 5.0 g → 4.0 g: **−20%** |\n| rate | change ÷ time | 30 mm in 6 min: **5 mm/min** |\n| magnification | image ÷ actual | 80 mm ÷ 4 mm = **×20** |\n\n**Describing a graph:** give the **trend** (as temperature increases, rate increases), the **peak** or optimum with figures (highest at 40 °C), and what happens after (falls to zero at 60 °C).\n\n**Evaluating:**\n\n- Identify **anomalous** results; repeat them.\n- **Sources of error**: judging an end-point by eye, temperature changing, timing errors.\n- **Improvements**: use a colorimeter, use smaller temperature intervals near the optimum, use a thermostatically controlled water bath, increase repeats."
      }
    ],
    facts: [
      {
        name: "Biological drawing",
        note: "Sharp pencil, large, clear continuous lines, no shading, ruled label lines that do not cross."
      },
      {
        name: "Control experiment",
        note: "The same set-up without the factor being tested (e.g. boiled enzyme), to show the factor causes the result."
      },
      {
        name: "Rate from time",
        note: "Rate = 1 ÷ time taken, or change ÷ time."
      },
      {
        name: "Percentage change",
        note: "(new − original) ÷ original × 100."
      }
    ],
    quiz: [
      {
        q: "A biological drawing should:",
        options: [
          "use shading to show depth",
          "use clear, continuous pencil lines without shading",
          "be drawn in pen",
          "have labels written on the drawing"
        ],
        answer: 1,
        why: "Clear outlines only; shading hides detail."
      },
      {
        q: "Which is a suitable control in an experiment on the effect of temperature on an enzyme?",
        options: [
          "The same set-up with boiled enzyme",
          "A higher temperature",
          "More substrate",
          "No thermometer"
        ],
        answer: 0,
        why: "Boiled enzyme is denatured, showing the change needs active enzyme."
      },
      {
        q: "What is the mean of 12, 15 and 18?",
        options: [
          "45",
          "16",
          "3",
          "15"
        ],
        answer: 3,
        why: "(12 + 15 + 18) ÷ 3 = 45 ÷ 3 = 15."
      },
      {
        q: "A drawing is 80 mm long. The real specimen is 4 mm long. What is the magnification?",
        options: [
          "×0.05",
          "×84",
          "×20",
          "×320"
        ],
        answer: 2,
        why: "80 ÷ 4 = ×20."
      }
    ],
    written: {
      prompt: "Kavi tests how temperature affects the time for amylase to digest starch. Mean times: 20 °C, 200 s; 30 °C, 100 s; 40 °C, 50 s; 50 °C, 125 s; 60 °C, starch never disappears. (a) Name the independent, dependent and two control variables. (b) Calculate the rate (1 ÷ time) at 40 °C and at 50 °C. (c) Describe and explain the results. (d) Suggest a control and one improvement.",
      outline: "(a) Independent: temperature; dependent: time for starch to disappear (iodine no longer blue-black); controls: volume/concentration of starch and amylase, pH, interval between samples. (b) 40 °C: 1 ÷ 50 = 0.020 s⁻¹; 50 °C: 1 ÷ 125 = 0.008 s⁻¹. (c) Rate increases from 20 to 40 °C (more kinetic energy, more collisions between enzyme and substrate); optimum near 40 °C; falls after; at 60 °C the enzyme is denatured (active site changes shape), so no digestion. (d) Control: boiled amylase or water instead of amylase. Improvement: smaller temperature steps between 30 and 50 °C to find the optimum more precisely; test more often (every 10 s); repeat more times; use a thermostatic water bath."
    },
    cards: [
      [
        "What does a control experiment show?",
        "That the result is caused by the factor being tested."
      ],
      [
        "Should a biological drawing be shaded?",
        "No: clear outlines only."
      ],
      [
        "Line graph or bar chart for different foods?",
        "Bar chart (categories)."
      ],
      [
        "Rate if a reaction takes 25 s",
        "1 ÷ 25 = 0.04 s⁻¹"
      ]
    ]
  }
];
