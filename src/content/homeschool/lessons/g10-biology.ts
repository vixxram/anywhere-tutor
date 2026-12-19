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
      },
      {
        title: "Worked examples",
        body: "**Example 1: magnification.** A drawing of a cheek cell is 45 mm wide. The real cell is 0.06 mm wide. Calculate the magnification.\n\n1. Make the units the same: both are already in mm.\n2. Magnification = image size ÷ actual size = 45 ÷ 0.06 = **×750**.\n3. Magnification has **no units**; write it with a × sign.\n\n**Example 2: actual size in µm.** A mitochondrion is 18 mm long in an electron micrograph at ×12 000. Find its real length in µm.\n\n1. Actual size = image size ÷ magnification = 18 ÷ 12 000 = 0.0015 mm.\n2. Convert: 1 mm = 1000 µm, so 0.0015 × 1000 = **1.5 µm**.\n\n**Example 3: identifying a cell.** A cell has a cell wall, a nucleus, a large permanent vacuole but **no chloroplasts**. Is it a plant or animal cell, and where might it come from?\n\n- Cell wall and large vacuole → **plant cell**.\n- No chloroplasts → from a part that gets no light, such as a **root** (for example a root hair cell or an onion bulb cell).\n\n**Example 4: structure and function.** Explain why a palisade mesophyll cell has many chloroplasts and a sperm cell has many mitochondria.\n\n- Palisade cell: chloroplasts contain **chlorophyll**, which absorbs light for **photosynthesis**; it lies near the upper surface where light is strongest.\n- Sperm cell: mitochondria release **energy by aerobic respiration** to power the **tail** for swimming to the egg."
      },
      {
        title: "Common mistakes",
        body: "- **Saying all plant cells have chloroplasts.** Root cells and many inner cells have **none**.\n- **Calling the cell membrane the cell wall.** Animal cells have a **membrane** only; plant cells have **both** a membrane and a wall (made of **cellulose**).\n- **Saying mitochondria make energy.** Energy cannot be made; mitochondria **release** energy from glucose by **aerobic respiration**.\n- **Unit errors in magnification.** Convert both lengths to the **same unit** first (1 mm = 1000 µm).\n- **Giving magnification units.** Write **×400**, not \"400 mm\".\n- **Saying bacteria have a nucleus.** Bacteria have a **circular chromosome** of DNA loose in the cytoplasm and small rings called **plasmids**, but **no nucleus** and no mitochondria."
      },
      {
        title: "Exam tips",
        body: "- Learn the **function** of each structure in one line: nucleus (contains genetic material, controls the cell), cytoplasm (reactions happen), membrane (controls what enters and leaves), ribosomes (make proteins), mitochondria (aerobic respiration), chloroplasts (photosynthesis), cell wall (strength, shape), vacuole (cell sap, keeps cell firm).\n- For \"how is this cell adapted\" questions, always link **feature → function**: \"a root hair cell has a long extension, which gives a **large surface area** for absorbing water and mineral ions\".\n- Write the magnification formula triangle at the start: **I = A × M**. Show all steps.\n- The levels of organisation go **cell → tissue → organ → organ system → organism**; give an example of each, e.g. muscle cell, muscle tissue, heart, circulatory system."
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
      },
      {
        name: "Unit conversions",
        note: "1 mm = 1000 µm; 1 cm = 10 mm."
      },
      {
        name: "Specialised cells",
        note: "Root hair (large surface area), red blood cell (haemoglobin, no nucleus, biconcave), ciliated cell (moves mucus), sperm and egg (reproduction), palisade (many chloroplasts)."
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
      },
      {
        q: "What is the function of the cell membrane?",
        options: [
          "It controls which substances enter and leave the cell",
          "It makes proteins",
          "It gives the cell a fixed shape",
          "It releases energy"
        ],
        answer: 0,
        why: "The membrane is partially permeable and controls movement in and out."
      },
      {
        q: "Convert 0.025 mm into micrometres.",
        options: [
          "2.5 µm",
          "25 µm",
          "250 µm",
          "0.25 µm"
        ],
        answer: 1,
        why: "0.025 × 1000 = 25 µm."
      },
      {
        q: "A cell is 20 µm long and its image is 8 mm long. What is the magnification?",
        options: [
          "×40",
          "×0.4",
          "×400",
          "×160"
        ],
        answer: 2,
        why: "8 mm = 8000 µm, and 8000 ÷ 20 = 400."
      },
      {
        q: "Which structure is found in bacterial cells but NOT in plant or animal cells?",
        options: [
          "Ribosomes",
          "Cell membrane",
          "Cytoplasm",
          "Plasmids"
        ],
        answer: 3,
        why: "Plasmids are small loops of DNA found in bacteria."
      },
      {
        q: "Which feature helps a red blood cell carry more oxygen?",
        options: [
          "It has no nucleus, leaving more room for haemoglobin",
          "It has a cell wall",
          "It has many chloroplasts",
          "It has a long tail"
        ],
        answer: 0,
        why: "Without a nucleus there is more space for the oxygen-carrying protein haemoglobin."
      },
      {
        q: "What is the correct order of organisation?",
        options: [
          "Tissue, cell, organ, organ system",
          "Cell, tissue, organ, organ system",
          "Organ, tissue, cell, organ system",
          "Cell, organ, tissue, organ system"
        ],
        answer: 1,
        why: "Cells form tissues, tissues form organs, and organs work together in organ systems."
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
      ],
      [
        "Cell wall is made of…",
        "Cellulose (in plants)."
      ],
      [
        "Function of the vacuole",
        "Stores cell sap; keeps the cell firm (turgid)."
      ],
      [
        "What is a tissue?",
        "A group of similar cells working together for one function."
      ],
      [
        "Adaptation of a ciliated cell",
        "Cilia beat to move mucus along the airways."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name two structures found in both plant and animal cells, and give the function of each. (b) Name one structure found only in plant cells and give its function.",
        outline: "(a) Any two with functions, e.g. nucleus – contains genetic material/controls the cell [1+1]; cell membrane – controls entry and exit [1+1]; mitochondria, ribosomes, cytoplasm also accepted. (b) Cell wall – support/shape; chloroplast – photosynthesis; or large permanent vacuole – stores sap, keeps cell firm [1+1]. Total 6."
      },
      {
        prompt: "A student views onion epidermis cells under a light microscope. (a) Explain why the cells have no chloroplasts. (b) She measures one cell in her drawing as 72 mm long; the actual length is 0.18 mm. Calculate the magnification of her drawing. (c) A ribosome is about 25 nm across and cannot be seen with this microscope. Suggest what kind of microscope is needed and why. (d) Explain why muscle cells in the leg contain many more mitochondria than skin cells.",
        outline: "(a) The bulb is underground/gets no light, so no photosynthesis happens there [1]. (b) 72 ÷ 0.18 = ×400 [2: 1 method, 1 answer]. (c) Electron microscope [1]; greater resolution/magnification, so very small structures can be seen [1]. (d) Muscle cells need much energy for contraction [1]; mitochondria are the site of aerobic respiration which releases this energy [1]. Total 7."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: percentage change in mass.** A potato strip has a mass of 5.0 g. After 30 minutes in a salt solution its mass is 4.6 g.\n\n1. Change = 4.6 − 5.0 = **−0.4 g**.\n2. Percentage change = change ÷ starting mass × 100 = −0.4 ÷ 5.0 × 100 = **−8%**.\n3. The **negative** sign shows mass was **lost**: water left the cells by osmosis because the salt solution had a **lower water potential**.\n\n**Example 2: finding the point of no change.** Percentage change in mass of potato in sucrose solutions:\n\n| Sucrose / mol/dm³ | 0.0 | 0.2 | 0.4 | 0.6 | 0.8 |\n|---|---|---|---|---|---|\n| % change | +12 | +5 | −2 | −8 | −13 |\n\n- Plot % change (y) against concentration (x) and draw a line of best fit.\n- The line crosses **0%** between 0.2 and 0.4 mol/dm³, at about **0.34 mol/dm³**.\n- At this concentration the water potential of the solution **equals** that of the potato cells, so there is **no net movement** of water.\n\n**Example 3: surface area to volume ratio.** Compare a 1 cm cube and a 2 cm cube of agar.\n\n| Cube | Surface area | Volume | SA : V |\n|---|---|---|---|\n| 1 cm | 6 × 1 × 1 = 6 cm² | 1 cm³ | **6 : 1** |\n| 2 cm | 6 × 2 × 2 = 24 cm² | 8 cm³ | **3 : 1** |\n\nThe smaller cube has the **larger ratio**, so a dye diffuses to its centre **faster**. This is why large organisms need **exchange surfaces** and **transport systems**.\n\n**Example 4: explaining active transport.** Root hair cells take in nitrate ions even when the soil has a **lower** concentration than the cell. This is against the concentration gradient, so it needs **active transport**: **carrier proteins** in the membrane use **energy from respiration**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying water moves from high to low concentration of solution.** Water moves from a **dilute** solution (high water potential) to a **concentrated** solution (low water potential).\n- **Forgetting the membrane.** Osmosis is diffusion of **water** through a **partially permeable membrane**; without the membrane it is just diffusion.\n- **Saying plant cells burst in pure water.** The **cell wall** stops them bursting; they become **turgid**. Animal cells, such as red blood cells, **can burst** because they have no wall.\n- **Saying active transport goes down the gradient.** It moves substances **against** the concentration gradient (low to high) and needs **energy**.\n- **Using change in mass instead of percentage change.** Strips start with different masses, so **percentage** change makes results comparable.\n- **Saying diffusion stops at equilibrium.** Particles keep moving, but there is **no net movement**."
      },
      {
        title: "Exam tips",
        body: "- Use **\"net movement\"** and **\"concentration gradient\"** in every definition of diffusion.\n- In osmosis answers, say where the water potential is **higher** and **lower**, which way water moves, and through what (partially permeable membrane).\n- Learn the words: **turgid** (firm, full of water), **flaccid** (soft, lost some water), **plasmolysed** (membrane pulled away from the wall), **lysis** (animal cell bursts).\n- Factors that increase the rate of diffusion: **steeper gradient**, **higher temperature**, **larger surface area**, **shorter distance**.\n- Link examples to organs: gas exchange in alveoli, absorption in villi, root hair cells."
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
      },
      {
        name: "Surface area to volume ratio",
        note: "Smaller objects have a larger SA:V ratio, so diffusion reaches their centre faster."
      },
      {
        name: "Animal cells in solutions",
        note: "In pure water red blood cells swell and burst; in concentrated solution they shrink and become crenated."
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
      },
      {
        q: "What is the surface area to volume ratio of a 3 cm cube?",
        options: [
          "3 : 1",
          "6 : 1",
          "2 : 1",
          "1 : 2"
        ],
        answer: 2,
        why: "SA = 6 × 9 = 54 cm², V = 27 cm³, and 54 : 27 = 2 : 1."
      },
      {
        q: "What happens to a red blood cell placed in pure water?",
        options: [
          "It shrinks",
          "It becomes plasmolysed",
          "Nothing happens",
          "It swells and bursts"
        ],
        answer: 3,
        why: "Water enters by osmosis and the cell has no wall to stop it bursting."
      },
      {
        q: "A potato strip changes from 3.0 g to 2.7 g. What is the percentage change in mass?",
        options: [
          "−10%",
          "−0.3%",
          "+10%",
          "−11%"
        ],
        answer: 0,
        why: "(2.7 − 3.0) ÷ 3.0 × 100 = −10%."
      },
      {
        q: "Which process moves glucose into villus cells when the concentration inside is already higher?",
        options: [
          "Diffusion",
          "Active transport",
          "Osmosis",
          "Transpiration"
        ],
        answer: 1,
        why: "Moving against the gradient needs carrier proteins and energy."
      },
      {
        q: "What word describes a plant cell that is full of water and firm?",
        options: [
          "Flaccid",
          "Plasmolysed",
          "Turgid",
          "Lysed"
        ],
        answer: 2,
        why: "Water pushes the cytoplasm against the cell wall, making the cell firm."
      },
      {
        q: "Where in the body does oxygen diffuse into the blood?",
        options: [
          "In the stomach",
          "In the kidney tubules",
          "In the large intestine",
          "In the alveoli"
        ],
        answer: 3,
        why: "Oxygen diffuses from the air in the alveoli into the blood in the capillaries."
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
      ],
      [
        "Define diffusion",
        "Net movement of particles from high to low concentration, down a gradient, as a result of random movement."
      ],
      [
        "Turgid vs flaccid",
        "Turgid: firm, full of water; flaccid: soft, has lost water."
      ],
      [
        "What happens to an animal cell in pure water?",
        "It swells and may burst (no cell wall)."
      ],
      [
        "Four factors that speed up diffusion",
        "Steeper gradient, higher temperature, larger surface area, shorter distance."
      ]
    ],
    practice: [
      {
        prompt: "(a) Define osmosis. (b) State one difference between active transport and diffusion. (c) Give one example of active transport in a plant.",
        outline: "(a) Net movement of water molecules from a region of higher water potential (dilute solution) to lower water potential (concentrated solution) through a partially permeable membrane [2: 1 for direction, 1 for membrane]. (b) Active transport needs energy / goes against the gradient / uses carrier proteins [1]. (c) Uptake of mineral ions (e.g. nitrate) by root hair cells [1]. Total 4."
      },
      {
        prompt: "Kavi cuts cubes of agar containing an indicator that turns from pink to colourless when acid diffuses in. Cube sizes: 1 cm, 2 cm and 3 cm. (a) Calculate the surface area to volume ratio of each cube. (b) Predict which cube turns colourless all the way through first, and explain why. (c) Use your answers to explain why a single-celled organism does not need a circulatory system but a human does. (d) Suggest two ways to make this experiment fair.",
        outline: "(a) 1 cm: 6 : 1 [1]; 2 cm: 24 : 8 = 3 : 1 [1]; 3 cm: 54 : 27 = 2 : 1 [1]. (b) 1 cm cube [1]; largest SA:V and shortest distance to the centre [1]. (c) Single cell: large SA:V, diffusion through its surface is fast enough for its needs [1]; human: small SA:V, long distances, diffusion too slow, so needs exchange surfaces and transport [1]. (d) Same acid concentration and volume, same temperature, cubes fully covered, same timing method [2 for two]. Total 9."
      }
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
        body: "**Enzymes** are **proteins** that act as **biological catalysts**: they speed up chemical reactions in living things **without being used up or changed** at the end of the reaction. Without enzymes, reactions in cells at 37 °C would be far too slow to keep us alive.\n\nEach enzyme has an **active site** with a specific shape. Only a substrate with a **complementary shape** fits it (the **lock and key** model). The enzyme and substrate form an **enzyme–substrate complex**, the reaction happens, and the **products** leave. The enzyme can then be used again. This is why each enzyme is **specific**: amylase digests starch but not protein.\n\n**Effect of temperature:**\n\n- At low temperatures, molecules have little **kinetic energy**, so there are **few collisions** between enzyme and substrate: the reaction is **slow** (but the enzyme is not damaged).\n- As the temperature rises, there are **more frequent, more energetic collisions**, so the rate increases up to the **optimum** (about **37 °C** for human enzymes).\n- Above the optimum, bonds holding the enzyme's shape break; the **active site changes shape**, the substrate **no longer fits**, and the enzyme is **denatured**. Denaturing is **permanent**.\n\n**Effect of pH:** each enzyme has an **optimum pH**. Away from it, the active site changes shape and activity falls; extreme pH **denatures** the enzyme. **Pepsin** in the stomach works best at about **pH 2**; amylase in the mouth and enzymes in the small intestine work best at about **pH 7–8**.\n\nEnzymes are also used outside the body: **biological washing powders** contain proteases and lipases that remove food and grease stains at low temperatures."
      },
      {
        title: "Digestive enzymes",
        body: "**Digestion** breaks down large, **insoluble** food molecules into small, **soluble** molecules that can be **absorbed** into the blood.\n\n- **Mechanical (physical) digestion**: **teeth** chew food and the stomach churns it, breaking it into smaller pieces. This increases the **surface area** for enzymes but does not change the molecules.\n- **Chemical digestion**: **enzymes** break the bonds in large molecules.\n\n| Enzyme | Breaks down | Into | Made in | Works in |\n|---|---|---|---|---|\n| Amylase | starch | maltose (sugars) | salivary glands, pancreas | mouth, small intestine |\n| Protease (e.g. pepsin, trypsin) | proteins | amino acids | stomach, pancreas | stomach, small intestine |\n| Lipase | fats | fatty acids + glycerol | pancreas | small intestine |\n\nMaltose is broken down further to glucose by **maltase** on the lining of the small intestine.\n\n**Hydrochloric acid** in the stomach **kills bacteria** in food and gives the **low pH** that pepsin needs.\n\n**Bile**, made in the **liver** and stored in the **gall bladder**, is not an enzyme. It **emulsifies** fats into small droplets, giving a **larger surface area** for lipase, and it is **alkaline**, so it **neutralises** stomach acid to give the right pH for enzymes in the small intestine.\n\n**Absorption:** the **small intestine** (duodenum and ileum) is long and lined with **villi** and **microvilli** that give a huge **surface area**. Each villus has a **thin wall** (one cell thick) and a rich **capillary network** to carry absorbed glucose and amino acids away, keeping a steep concentration gradient; a **lacteal** absorbs fatty acids and glycerol. The **large intestine (colon)** absorbs **water**; undigested food (faeces) is stored in the rectum and passed out through the anus (**egestion**)."
      },
      {
        title: "Diet and the alimentary canal",
        body: "A **balanced diet** contains all the nutrients in the right amounts:\n\n| Nutrient | Use | Sources | Deficiency |\n|---|---|---|---|\n| carbohydrates | energy | rice, bread, *farata*, sugar | — |\n| fats | energy store, insulation | oil, butter, nuts | — |\n| proteins | growth and repair | fish, lentils (*dholl*), eggs, meat | kwashiorkor (severe protein shortage) |\n| vitamin C | healthy skin and gums | citrus fruit, guava, chillies | **scurvy** |\n| vitamin D | absorbing calcium for bones | sunlight on skin, fish, eggs | **rickets** |\n| calcium | bones and teeth | milk, small fish | weak bones |\n| iron | making haemoglobin | red meat, green leaves | **anaemia** |\n| fibre | keeps food moving through the gut | vegetables, wholemeal bread | constipation |\n| water | solvent, transport | drinks, food | dehydration |\n\n**Path of food (the alimentary canal):** mouth → oesophagus → stomach → small intestine (duodenum, ileum) → large intestine (colon) → rectum → anus. The **liver** and **pancreas** add bile and enzymes but food does not pass through them.\n\n**Peristalsis** is the wave of muscle contraction that pushes food along the gut.\n\n**Ingestion** (taking in food) → **digestion** → **absorption** → **assimilation** (cells use the absorbed molecules) → **egestion** (removing undigested food)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: reading an enzyme graph.** The rate of an enzyme reaction is 2 units at 20 °C, 8 units at 40 °C and 0 at 60 °C. Explain the shape.\n\n1. 20 → 40 °C: more kinetic energy, **more successful collisions** between enzyme and substrate, so the rate **rises**.\n2. Around 40 °C: **optimum**, fastest rate.\n3. 60 °C: the enzyme is **denatured**; the active site has changed shape, so the substrate no longer fits and the rate is **zero**.\n\n**Example 2: calculating a rate.** Amylase digests the starch in a test tube in 120 s at 30 °C and in 40 s at 40 °C. Calculate the rate (1 ÷ time) at each temperature.\n\n- 30 °C: 1 ÷ 120 = **0.0083 s⁻¹**\n- 40 °C: 1 ÷ 40 = **0.025 s⁻¹**\n- The reaction is **3 times faster** at 40 °C (120 ÷ 40 = 3).\n\n**Example 3: following digestion of a meal.** A meal of rice and fish curry:\n\n- **Rice** (starch): amylase in the **mouth** starts digestion; amylase from the **pancreas** continues in the small intestine → maltose → glucose.\n- **Fish** (protein): **pepsin** in the stomach; then **trypsin** from the pancreas → amino acids.\n- **Oil** (fat): **bile** emulsifies it; **lipase** → fatty acids and glycerol.\n- All the products are absorbed through the **villi** of the small intestine.\n\n**Example 4: protease and pH.** Pepsin is placed in tubes at pH 2, 7 and 10 with egg white. The egg white clears only at **pH 2**, because pepsin's **optimum pH** is about 2; at pH 7 and 10 its active site is the wrong shape."
      },
      {
        title: "Common mistakes",
        body: "- **Saying enzymes are \"killed\".** Enzymes are not alive; they are **denatured**.\n- **Saying enzymes stop working at low temperature because they are denatured.** At low temperature they are only **slower** (less kinetic energy); they work again when warmed.\n- **Calling bile an enzyme.** Bile **emulsifies** fats (physical change); it does not break chemical bonds.\n- **Saying the active site matches the substrate.** It has a **complementary** shape, not the same shape.\n- **Saying food passes through the liver or pancreas.** They make digestive juices that flow into the duodenum.\n- **Confusing absorption and egestion with excretion.** Faeces are **egested** (never absorbed); excretion removes **waste made by cells**, such as urea and CO₂."
      },
      {
        title: "Exam tips",
        body: "- In enzyme graph questions, describe the shape with **numbers from the graph** (e.g. \"the rate rises from 2 to 8 units between 20 °C and 40 °C\") and then **explain** it with kinetic energy, collisions, active site and denaturation.\n- In digestion questions, name **the enzyme, the substrate, the product and where it happens**.\n- For villi, give **at least three adaptations**: large surface area (villi and microvilli), thin wall, good blood supply, lacteal.\n- Remember the iodine test (blue-black = starch present) and Benedict's test (blue → brick-red with reducing sugar, after heating) for digestion experiments."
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
      },
      {
        name: "Active site",
        note: "The part of an enzyme with a shape complementary to its substrate; changing its shape stops the enzyme working."
      },
      {
        name: "Optimum pH",
        note: "Pepsin about pH 2 (stomach); amylase and intestinal enzymes about pH 7–8."
      },
      {
        name: "Villi adaptations",
        note: "Large surface area (villi and microvilli), wall one cell thick, rich capillary network, lacteal for fats."
      },
      {
        name: "Deficiency diseases",
        note: "Lack of vitamin C → scurvy; vitamin D or calcium → rickets; iron → anaemia."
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
      },
      {
        q: "What does lipase break fats into?",
        options: [
          "Fatty acids and glycerol",
          "Amino acids",
          "Glucose",
          "Maltose"
        ],
        answer: 0,
        why: "Lipase breaks the bonds between fatty acids and glycerol."
      },
      {
        q: "Why does an enzyme reaction slow down at 5 °C?",
        options: [
          "The enzyme is denatured",
          "The molecules move slowly, so there are fewer collisions",
          "The substrate changes shape",
          "The active site is destroyed"
        ],
        answer: 1,
        why: "Low kinetic energy means fewer enzyme–substrate collisions, but the enzyme is not damaged."
      },
      {
        q: "Which organ makes bile?",
        options: [
          "The gall bladder",
          "The pancreas",
          "The liver",
          "The stomach"
        ],
        answer: 2,
        why: "Bile is made in the liver and only stored in the gall bladder."
      },
      {
        q: "Starch in a test tube disappears in 50 s. What is the rate (1 ÷ time)?",
        options: [
          "0.5 s⁻¹",
          "50 s⁻¹",
          "0.2 s⁻¹",
          "0.02 s⁻¹"
        ],
        answer: 3,
        why: "1 ÷ 50 = 0.02 per second."
      },
      {
        q: "Which deficiency disease is caused by a lack of vitamin C?",
        options: [
          "Scurvy",
          "Rickets",
          "Anaemia",
          "Kwashiorkor"
        ],
        answer: 0,
        why: "Vitamin C is needed for healthy skin and gums; its lack causes scurvy."
      },
      {
        q: "What is the main function of the large intestine?",
        options: [
          "Digesting proteins",
          "Absorbing water",
          "Making bile",
          "Absorbing amino acids"
        ],
        answer: 1,
        why: "The colon absorbs most of the remaining water from undigested food."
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
      ],
      [
        "Why is hydrochloric acid in the stomach?",
        "Kills bacteria and gives the low pH pepsin needs."
      ],
      [
        "What is peristalsis?",
        "Waves of muscle contraction that push food along the gut."
      ],
      [
        "Mechanical vs chemical digestion",
        "Mechanical: teeth and churning break food into pieces; chemical: enzymes break bonds."
      ],
      [
        "Lack of iron causes…",
        "Anaemia (too little haemoglobin)."
      ],
      [
        "What is egestion?",
        "Passing out undigested food (faeces) through the anus."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the enzyme that digests protein in the stomach and give its optimum pH. (b) Name the products of starch digestion by amylase. (c) State two functions of bile.",
        outline: "(a) Pepsin (protease) [1]; about pH 2 [1]. (b) Maltose (sugars) [1]. (c) Emulsifies fats / increases surface area for lipase [1]; neutralises stomach acid [1]. Total 5."
      },
      {
        prompt: "A biological washing powder contains a protease. Ravi tests it on egg-stained cloth at different temperatures. Time for the stain to disappear: 20 °C, 180 s; 30 °C, 90 s; 40 °C, 45 s; 50 °C, 60 s; 70 °C, stain remains. (a) Calculate the rate (1 ÷ time) at 30 °C and 40 °C, to 3 decimal places. (b) Describe and explain the results using the lock-and-key model. (c) Suggest why the instructions say not to use this powder in a very hot wash. (d) Explain why digestion of protein is needed before the body can use it, and state where amino acids are absorbed.",
        outline: "(a) 30 °C: 1 ÷ 90 = 0.011 s⁻¹ [1]; 40 °C: 1 ÷ 45 = 0.022 s⁻¹ [1]. (b) Rate increases from 20 to 40 °C [1] because more kinetic energy gives more collisions between enzyme and substrate [1]; optimum around 40 °C [1]; above it the active site changes shape so the substrate (protein) no longer fits – denatured [1]; at 70 °C no reaction [1]. (c) The enzyme would be denatured and not remove stains [1]. (d) Proteins are large insoluble molecules that cannot pass through the gut wall [1]; amino acids are absorbed through the villi of the small intestine into the blood [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: interpreting food test results.**\n\n| Sample | Iodine | Benedict's (heated) | Biuret | Ethanol emulsion |\n|---|---|---|---|---|\n| A | blue-black | blue | blue | clear |\n| B | orange-brown | brick-red | blue | clear |\n| C | orange-brown | blue | purple | cloudy white |\n\n- A contains **starch** only (of these nutrients).\n- B contains **reducing sugar** (for example glucose, as in ripe fruit or sugar-cane juice).\n- C contains **protein** and **fat** (for example milk or egg yolk).\n\n**Example 2: DNA base pairing.** One strand reads **T A C G G A T C**. Write the complementary strand.\n\n1. A pairs with **T**; C pairs with **G**.\n2. Complementary strand: **A T G C C T A G**.\n\n**Example 3: percentages of bases.** In a DNA sample, 30% of the bases are thymine. Find the percentages of the other bases.\n\n1. A = T, so adenine = **30%**.\n2. A + T = 60%, so C + G = 100 − 60 = 40%.\n3. C = G, so cytosine = **20%** and guanine = **20%**.\n\n**Example 4: semi-quantitative Benedict's test.** Three fruit juices are tested with the same volume of Benedict's solution and heated for the same time. Colours: P green, Q orange, R brick-red. The order of reducing sugar concentration is **R > Q > P**, because the colour moves through green → yellow → orange → brick-red as more sugar is present."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to heat in the Benedict's test.** Benedict's needs a **hot water bath** (about 80 °C); the other tests do not.\n- **Calling the iodine colour \"black\" or \"blue\".** A positive result is **blue-black**; negative stays **orange-brown**.\n- **Saying fats are made of fatty acids only.** Fats and oils are made of **fatty acids and glycerol**.\n- **Saying starch is a sugar that gives a positive Benedict's test.** Starch is **not** a reducing sugar; it gives a negative Benedict's result.\n- **Wrong base pairs.** It is always **A–T** and **C–G** in DNA. Do not pair A with G.\n- **Confusing the elements.** Carbohydrates and fats contain **C, H and O**; proteins contain **C, H, O and N** (and sometimes S)."
      },
      {
        title: "Exam tips",
        body: "- Learn each test as **reagent → method → positive result → negative result**.\n- In method questions add a **control**: test distilled water the same way to show the colour change is due to the food.\n- Safety: wear **goggles**; keep ethanol **away from flames** (it is flammable); use a water bath, not a direct flame, for Benedict's.\n- Know the building blocks: starch and glycogen → **glucose**; proteins → **amino acids**; fats → **fatty acids + glycerol**.\n- For DNA, mention the **double helix**, the two strands held by **pairs of bases**, and that the **order of bases** codes for proteins."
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
      },
      {
        name: "Uses of molecules",
        note: "Starch: energy store in plants; glycogen: store in animals; cellulose: plant cell walls; proteins: enzymes, growth and repair; fats: energy store and insulation."
      },
      {
        name: "Benedict's colour series",
        note: "Blue → green → yellow → orange → brick-red as reducing sugar concentration increases."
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
      },
      {
        q: "Which test needs the sample to be heated in a water bath?",
        options: [
          "Iodine test",
          "Biuret test",
          "Benedict's test",
          "Ethanol emulsion test"
        ],
        answer: 2,
        why: "Benedict's solution only reacts with reducing sugars when hot."
      },
      {
        q: "What is the positive result of the ethanol emulsion test?",
        options: [
          "A purple colour",
          "A brick-red precipitate",
          "A blue-black colour",
          "A cloudy white emulsion"
        ],
        answer: 3,
        why: "Fats form tiny droplets in water, making it cloudy white."
      },
      {
        q: "One DNA strand reads G A T C. What is the complementary strand?",
        options: [
          "C T A G",
          "G A T C",
          "C A T G",
          "T G C A"
        ],
        answer: 0,
        why: "G pairs with C and A pairs with T."
      },
      {
        q: "In DNA, 15% of the bases are cytosine. What percentage is adenine?",
        options: [
          "15%",
          "35%",
          "30%",
          "70%"
        ],
        answer: 1,
        why: "G = 15%, so A + T = 70%, giving A = 35%."
      },
      {
        q: "Which element is found in proteins but not in carbohydrates?",
        options: [
          "Carbon",
          "Hydrogen",
          "Nitrogen",
          "Oxygen"
        ],
        answer: 2,
        why: "Amino acids contain nitrogen in their amino group."
      },
      {
        q: "Which carbohydrate is the storage molecule in animal muscle and liver?",
        options: [
          "Starch",
          "Cellulose",
          "Glucose",
          "Glycogen"
        ],
        answer: 3,
        why: "Animals store glucose as glycogen."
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
      ],
      [
        "Test for fat",
        "Shake with ethanol, then add water: cloudy white emulsion."
      ],
      [
        "Glycogen",
        "Storage carbohydrate in animals (liver and muscles)."
      ],
      [
        "Cellulose",
        "Carbohydrate that makes plant cell walls."
      ],
      [
        "Elements in proteins",
        "C, H, O, N (and sometimes S)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the reagent used to test for starch and give the positive result. (b) Name the smaller molecules that make up proteins. (c) Give the base that pairs with cytosine in DNA.",
        outline: "(a) Iodine solution [1]; blue-black [1]. (b) Amino acids [1]. (c) Guanine [1]. Total 4."
      },
      {
        prompt: "Leena wants to compare the amount of reducing sugar in sugar-cane juice, pineapple juice and coconut water. (a) Describe a method using Benedict's solution that would give a fair comparison, including two control variables. (b) Her results are: cane juice brick-red, pineapple orange, coconut water green. Put the juices in order of reducing sugar content. (c) Suggest a way to make the comparison more quantitative. (d) A section of DNA has 1000 bases; 28% are adenine. Calculate the number of guanine bases.",
        outline: "(a) Equal volumes of each juice + equal volume of Benedict's solution [1]; heat in a water bath (about 80 °C) for the same time [1]; compare colours [1]; controls: same volumes, same temperature, same time [1 for two]. (b) Cane juice > pineapple > coconut water [1]. (c) Use a colorimeter / compare with colours from known glucose concentrations / filter and weigh the precipitate / time how long the first colour change takes [1]. (d) A = T = 28% each, so C + G = 44%, G = 22% [1]; 22% of 1000 = 220 guanine bases [1]. Total 8."
      }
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
        body: "**Photosynthesis** is the process by which plants make **carbohydrates** from raw materials using **energy from light**.\n\n**carbon dioxide + water → glucose + oxygen** (light energy, chlorophyll)\n\n**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**\n\n- **Chlorophyll**, a green pigment in **chloroplasts**, **absorbs light energy** and transfers it into chemical energy in glucose.\n- It happens mainly in the **palisade mesophyll** cells of the leaf. Leaves are adapted: broad (large surface area for light), thin (short distance for CO₂ to diffuse), many chloroplasts, **stomata** for gas exchange, and veins (xylem brings water, phloem carries sugars away).\n- **Carbon dioxide** diffuses in through the stomata; **water** comes up from the roots in the **xylem**; **oxygen** diffuses out through the stomata.\n\n**What happens to the glucose?**\n\n- used in **respiration** to release energy;\n- stored as **starch** (insoluble, so it does not affect osmosis);\n- turned into **sucrose** for transport in the phloem;\n- made into **cellulose** for cell walls;\n- combined with **nitrate ions** to make **amino acids** and proteins;\n- turned into **fats and oils** for storage in seeds.\n\n**Limiting factors**: **light intensity**, **carbon dioxide concentration** and **temperature**. The rate is limited by whichever is in **shortest supply**. On a graph of rate against light intensity, the rate rises and then **levels off**; on the flat part, increasing light has no effect because **another factor** (CO₂ or temperature) is now limiting. Temperature matters because photosynthesis is controlled by **enzymes**: too high and they are denatured.\n\nTest a leaf for starch with **iodine** (after boiling in water and decolourising in hot ethanol): **blue-black** means starch is present."
      },
      {
        title: "Respiration",
        body: "**Respiration** is the chemical reaction in cells that **releases energy from glucose**. It happens in **every living cell**, all the time, day and night, in plants as well as animals. It is controlled by **enzymes**.\n\nThe energy is used for **muscle contraction**, **making proteins**, **cell division**, **active transport**, **growth**, passing **nerve impulses** and keeping a **constant body temperature**.\n\n**Aerobic respiration** (with oxygen), mainly in **mitochondria**:\n\n**glucose + oxygen → carbon dioxide + water** (+ lots of energy)\n\n**C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O**\n\n**Anaerobic respiration** (without oxygen) releases **much less energy** per glucose molecule, because glucose is only partly broken down.\n\n- In **muscles** during hard exercise: **glucose → lactic acid**. Lactic acid builds up, causing **fatigue** and cramp. After exercise, extra oxygen is needed to break it down in the liver: this is the **oxygen debt**, which is why you keep breathing deeply after a race.\n- In **yeast**: **glucose → ethanol + carbon dioxide** (**fermentation**). The CO₂ makes **bread** rise; the ethanol is used in **brewing** and to make **biofuel**. In Mauritius, **molasses** from sugar cane is fermented by yeast to make ethanol.\n\n| | Aerobic | Anaerobic (muscle) |\n|---|---|---|\n| oxygen needed? | yes | no |\n| products | CO₂ + water | lactic acid |\n| energy released | large amount | small amount |\n\n**Photosynthesis and respiration compared:** photosynthesis **stores** energy (in glucose) and happens only in **light** in green cells; respiration **releases** energy and happens **all the time** in all cells. In bright light the rate of photosynthesis is greater than respiration, so a leaf **takes in** CO₂ overall; in the dark it only respires and **gives out** CO₂. The light intensity at which the two rates are equal is the **compensation point**."
      },
      {
        title: "Investigating photosynthesis and respiration",
        body: "**Rate of photosynthesis with pondweed:**\n\n1. Put a piece of pondweed (such as *Elodea*) in water with a little **sodium hydrogencarbonate** (a source of CO₂).\n2. Place a lamp at a measured distance, e.g. 10 cm, and leave for 2 minutes to adjust.\n3. **Count the bubbles** of oxygen per minute (or collect the gas in a syringe and measure its volume).\n4. Repeat at 20, 30, 40 and 50 cm. Keep **temperature** (water bath or a heat shield) and **CO₂ concentration** the same.\n5. Fewer bubbles as the lamp moves away: **light intensity falls** as distance increases.\n\n**Hydrogencarbonate indicator** shows changes in CO₂ concentration:\n\n| Colour | CO₂ level | Meaning |\n|---|---|---|\n| purple | low | photosynthesis greater than respiration (removing CO₂) |\n| red/orange | same as air | rates balanced |\n| yellow | high | respiration only, or greater than photosynthesis |\n\n**Showing respiration in germinating seeds:** put germinating seeds in a flask with a thermometer and boiled (dead) seeds in another as a **control**. The flask with living seeds gets **warmer**, because respiration releases energy, some as **heat**. (Disinfect the seeds so bacteria do not respire.)\n\n**Testing for CO₂ from respiration:** air breathed out turns **limewater milky** faster than air breathed in."
      },
      {
        title: "Worked examples",
        body: "**Example 1: interpreting bubble counts.**\n\n| Distance of lamp / cm | 10 | 20 | 30 | 40 |\n|---|---|---|---|---|\n| Bubbles per minute | 48 | 30 | 18 | 10 |\n\n- As the distance **increases**, the bubbles **decrease**: lower light intensity means a **slower rate of photosynthesis**.\n- From 10 to 20 cm the rate falls by 48 − 30 = 18 bubbles per minute, i.e. 18 ÷ 48 × 100 = **37.5%**.\n- Bubble counting is not very accurate because bubbles **vary in size**; collecting the gas in a syringe is better.\n\n**Example 2: a limiting factor graph.** A tomato crop's rate of photosynthesis rises with light intensity up to a point, then levels off. When extra CO₂ is supplied, the curve rises higher before levelling off.\n\n- On the rising part, **light** is the limiting factor.\n- On the flat part of the lower curve, **CO₂** was limiting (adding CO₂ raised the rate).\n- A grower should raise the factor that is **limiting**; raising one that is not limiting is a waste of money.\n\n**Example 3: hydrogencarbonate indicator.** Three tubes start red. Tube A has a leaf in bright light, B a leaf in the dark, C no leaf in the light. After 2 hours: A **purple**, B **yellow**, C **red**.\n\n- A: photosynthesis > respiration → CO₂ **removed**.\n- B: respiration only → CO₂ **added**.\n- C: **control** showing that light alone does not change the colour.\n\n**Example 4: energy from anaerobic respiration.** A sprinter's muscles run short of oxygen. Explain the deep breathing after the race. Muscles respired **anaerobically**, making **lactic acid**. Extra oxygen is needed to break the lactic acid down (repaying the **oxygen debt**), so breathing stays fast and deep and the heart rate stays high until it is removed."
      },
      {
        title: "Common mistakes",
        body: "- **Saying plants photosynthesise instead of respiring.** Plants **respire all the time**; they photosynthesise only in **light**.\n- **Saying respiration \"makes\" energy or is breathing.** Respiration **releases** energy from glucose in cells; **breathing** is moving air in and out of the lungs.\n- **Writing oxygen as a reactant of anaerobic respiration.** Anaerobic means **without** oxygen.\n- **Forgetting lactic acid in muscles and ethanol in yeast.** Muscles do not make alcohol; yeast does not make lactic acid.\n- **Explaining limiting factors badly.** Say \"the rate stops increasing because **another factor**, such as CO₂, is now **limiting**\".\n- **Saying chlorophyll makes the glucose.** Chlorophyll **absorbs light**; enzymes in the chloroplast make the glucose."
      },
      {
        title: "Exam tips",
        body: "- Learn both balanced equations; photosynthesis and aerobic respiration are the **reverse** of each other.\n- In a pondweed experiment, name the **independent** (light distance), **dependent** (bubbles or gas volume per minute) and **control** variables (temperature, CO₂, same piece of pondweed).\n- For greenhouse questions link each method to a factor: paraffin heaters give **heat and CO₂**; lamps give **light**; and say the farmer must balance **extra cost** against **extra yield**.\n- Uses of glucose in a plant are a common 4-mark question: respiration, starch, cellulose, sucrose, amino acids (with nitrates), fats and oils."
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
      },
      {
        name: "Uses of glucose in plants",
        note: "Respiration; stored as starch; sucrose for transport; cellulose for walls; amino acids (with nitrates); fats and oils in seeds."
      },
      {
        name: "Anaerobic respiration in yeast",
        note: "Glucose → ethanol + carbon dioxide; used in bread-making and brewing."
      },
      {
        name: "Hydrogencarbonate indicator",
        note: "Purple = low CO₂; red = air level; yellow = high CO₂."
      },
      {
        name: "Uses of energy from respiration",
        note: "Muscle contraction, protein synthesis, cell division, active transport, growth, nerve impulses, body temperature."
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
      },
      {
        q: "What is the balanced equation for aerobic respiration?",
        options: [
          "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O",
          "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
          "C₆H₁₂O₆ + O₂ → CO₂ + H₂O"
        ],
        answer: 0,
        why: "Glucose and six oxygen molecules give six CO₂ and six water molecules."
      },
      {
        q: "Hydrogencarbonate indicator turns purple around a leaf in bright light. Why?",
        options: [
          "The leaf is respiring only",
          "Photosynthesis is removing carbon dioxide faster than respiration adds it",
          "The leaf is giving out carbon dioxide",
          "The indicator has been heated"
        ],
        answer: 1,
        why: "Purple shows low CO₂, so photosynthesis is faster than respiration."
      },
      {
        q: "Why does anaerobic respiration release less energy than aerobic respiration?",
        options: [
          "It uses more oxygen",
          "It happens only in plants",
          "Glucose is only partly broken down",
          "It produces more carbon dioxide"
        ],
        answer: 2,
        why: "Much energy stays locked in lactic acid or ethanol."
      },
      {
        q: "In the pondweed experiment, what is the dependent variable?",
        options: [
          "The distance of the lamp",
          "The temperature of the water",
          "The type of pondweed",
          "The number of bubbles per minute"
        ],
        answer: 3,
        why: "It is the variable measured to show the rate of photosynthesis."
      },
      {
        q: "Why do plants convert glucose to starch for storage?",
        options: [
          "Starch is insoluble and does not affect osmosis",
          "Starch is a reducing sugar",
          "Starch dissolves easily",
          "Starch is used to make chlorophyll"
        ],
        answer: 0,
        why: "Insoluble starch does not draw water into the cells."
      },
      {
        q: "Raising light intensity no longer increases the rate of photosynthesis. What does this show?",
        options: [
          "The plant has died",
          "Another factor, such as CO₂ or temperature, is now limiting",
          "Light is still the limiting factor",
          "Photosynthesis has stopped"
        ],
        answer: 1,
        why: "When a factor stops having an effect, something else is in shortest supply."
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
      ],
      [
        "Photosynthesis balanced equation",
        "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"
      ],
      [
        "Products of fermentation in yeast",
        "Ethanol and carbon dioxide."
      ],
      [
        "Purple hydrogencarbonate indicator means…",
        "Low carbon dioxide: photosynthesis is faster than respiration."
      ],
      [
        "Is respiration the same as breathing?",
        "No: respiration releases energy in cells; breathing moves air."
      ],
      [
        "What is the compensation point?",
        "Light level at which photosynthesis and respiration rates are equal."
      ]
    ],
    practice: [
      {
        prompt: "(a) Write the word equation for photosynthesis. (b) Name the green pigment that absorbs light. (c) Give two uses of the energy released by respiration in humans.",
        outline: "(a) Carbon dioxide + water → glucose + oxygen (light/chlorophyll) [2: reactants 1, products 1]. (b) Chlorophyll [1]. (c) Any two: muscle contraction, making proteins, cell division, active transport, growth, nerve impulses, keeping warm [2]. Total 5."
      },
      {
        prompt: "Zoé counts oxygen bubbles from pondweed with a lamp at different distances. 10 cm: 60 per minute; 20 cm: 36; 30 cm: 20; 40 cm: 12. (a) Describe the trend and explain it. (b) Calculate the percentage decrease in rate between 10 cm and 30 cm. (c) Suggest two variables she should control and how. (d) She repeats the experiment with more sodium hydrogencarbonate in the water and gets 84 bubbles per minute at 10 cm. Explain what this shows about limiting factors at 10 cm. (e) Explain why her pondweed still gives out carbon dioxide at night.",
        outline: "(a) Rate decreases as distance increases [1]; light intensity falls with distance so less light energy for photosynthesis [1]. (b) (60 − 20) ÷ 60 × 100 = 66.7% [2: method 1, answer 1]. (c) Temperature – water bath or heat shield/LED lamp [1]; CO₂ – same amount of hydrogencarbonate; same piece of pondweed; let it adjust for a set time [1]. (d) The rate increased, so CO₂ (not light) was limiting at 10 cm [1]. (e) Respiration continues at night [1]; there is no photosynthesis to use the CO₂ [1]. Total 9."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: following the path of a CO₂ molecule.** Describe how a CO₂ molecule from the air reaches a chloroplast in a palisade cell.\n\n1. It **diffuses** through an open **stoma** on the lower surface.\n2. It moves through the **air spaces** of the spongy mesophyll.\n3. It **dissolves** in the thin film of water on the cell surface.\n4. It **diffuses** through the cell wall, membrane and cytoplasm into the **chloroplast**, down a concentration gradient (CO₂ is used up in photosynthesis, keeping the concentration inside low).\n\n**Example 2: mineral deficiency experiment.** Seedlings are grown in solutions: (A) all minerals, (B) no nitrate, (C) no magnesium. After 4 weeks:\n\n| | Height / cm | Leaves |\n|---|---|---|\n| A | 24 | large, dark green |\n| B | 9 | small, pale, older leaves yellow |\n| C | 18 | yellow between the veins |\n\n- B: nitrate is needed to make **amino acids → proteins** for growth, so growth is **stunted**.\n- C: magnesium is needed to make **chlorophyll**, so leaves are **yellow (chlorosis)**.\n- A is the **control**. Percentage reduction in height in B = (24 − 9) ÷ 24 × 100 = **62.5%**.\n\n**Example 3: interpreting the variegated leaf.** Green parts turn **blue-black** with iodine; white parts stay **orange-brown**. White parts have **no chlorophyll**, so no photosynthesis and no starch: this shows **chlorophyll is needed** for photosynthesis.\n\n**Example 4: showing CO₂ is needed.** A destarched plant has one leaf sealed in a flask containing **sodium hydroxide** (which absorbs CO₂) and another in a flask with water (control). After a day in light, only the control leaf contains **starch**, showing **carbon dioxide is needed**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying the cuticle is made of cells.** The **waxy cuticle** is a non-living layer made by the epidermis; it reduces water loss.\n- **Saying the upper epidermis has many chloroplasts.** The epidermis is **transparent** with few or no chloroplasts, so light passes through to the palisade layer.\n- **Testing for glucose in a leaf.** Glucose is quickly used or converted; test for **starch**, the storage product.\n- **Leaving out the destarching step.** Without keeping the plant in the dark first, starch already in the leaf would give a false positive.\n- **Confusing the roles of nitrate and magnesium.** Nitrate → **proteins** (growth); magnesium → **chlorophyll** (green colour).\n- **Saying guard cells are part of the stomata.** The **stoma** is the **pore**; two **guard cells** surround it and control its size."
      },
      {
        title: "Exam tips",
        body: "- Learn the leaf layers from top to bottom: **waxy cuticle, upper epidermis, palisade mesophyll, spongy mesophyll (with air spaces and vascular bundle), lower epidermis with stomata and guard cells**.\n- For each layer give an **adaptation and its purpose**, e.g. \"palisade cells are tall and packed with chloroplasts to absorb as much light as possible\".\n- In the starch test, give the **reason** for each step: boil (kill cells, stop reactions, soften), hot ethanol in a water bath (remove chlorophyll; ethanol is flammable, so no flame), rinse (soften the brittle leaf), iodine (shows starch).\n- When describing deficiency results, compare with the **control** and give the **function** of the missing ion."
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
      },
      {
        name: "Upper epidermis",
        note: "Transparent, few chloroplasts, lets light through to the palisade layer."
      },
      {
        name: "Testing what photosynthesis needs",
        note: "Destarch the plant; cover part of a leaf (light), use a variegated leaf (chlorophyll), or sodium hydroxide in a flask (CO₂); then test for starch."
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
      },
      {
        q: "Why is the upper epidermis of a leaf transparent?",
        options: [
          "To reduce water loss",
          "To store starch",
          "To let light pass through to the palisade cells",
          "To let carbon dioxide in"
        ],
        answer: 2,
        why: "Light must reach the chloroplasts in the palisade mesophyll."
      },
      {
        q: "In a starch test, why is the leaf warmed in ethanol using a water bath, not a flame?",
        options: [
          "Ethanol freezes easily",
          "The leaf would turn blue-black",
          "The water bath adds starch",
          "Ethanol is flammable"
        ],
        answer: 3,
        why: "Ethanol could catch fire near a naked flame."
      },
      {
        q: "A plant grown without nitrate ions would most likely show:",
        options: [
          "Poor growth with small, pale leaves",
          "Bright green, large leaves",
          "Faster growth than normal",
          "Red flowers only"
        ],
        answer: 0,
        why: "Nitrate is needed to make proteins for growth."
      },
      {
        q: "What is the role of sodium hydroxide in a flask around a leaf?",
        options: [
          "It supplies water",
          "It absorbs carbon dioxide",
          "It produces oxygen",
          "It removes chlorophyll"
        ],
        answer: 1,
        why: "Removing CO₂ tests whether carbon dioxide is needed for photosynthesis."
      },
      {
        q: "How does carbon dioxide move from the air spaces into a mesophyll cell?",
        options: [
          "By active transport",
          "By osmosis",
          "By diffusion",
          "By transpiration"
        ],
        answer: 2,
        why: "CO₂ moves down its concentration gradient into the cell."
      },
      {
        q: "Which part of a variegated leaf turns blue-black with iodine after being in light?",
        options: [
          "The white parts",
          "The whole leaf",
          "No part of the leaf",
          "The green parts"
        ],
        answer: 3,
        why: "Only parts with chlorophyll can photosynthesise and make starch."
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
      ],
      [
        "Why destarch a plant before an experiment?",
        "To remove existing starch so any starch found was made during the experiment."
      ],
      [
        "Function of air spaces in spongy mesophyll",
        "Allow gases to diffuse quickly to and from cells."
      ],
      [
        "Symptom of magnesium deficiency",
        "Yellowing of leaves (chlorosis)."
      ],
      [
        "What do guard cells do?",
        "Open and close the stoma."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the layer of a leaf where most photosynthesis happens. (b) Give two ways this layer is adapted. (c) State why plants need nitrate ions.",
        outline: "(a) Palisade mesophyll [1]. (b) Any two: many chloroplasts; tall/column-shaped cells packed tightly; near the upper surface for light [2]. (c) To make amino acids/proteins for growth [1]. Total 4."
      },
      {
        prompt: "Design an experiment to show that light is needed for photosynthesis, using a potted plant, aluminium foil and iodine solution. (a) Describe the method, including the destarching step and a control. (b) Describe and explain the expected results. (c) Seedlings grown in a mineral solution lacking magnesium have 30 mg of chlorophyll per leaf, compared with 120 mg in the control. Calculate the percentage reduction and explain its effect on growth. (d) Suggest why sugar-cane farmers in Mauritius test their soil before adding fertiliser.",
        outline: "(a) Keep the plant in the dark for 48 h to destarch [1]; cover part of one leaf with foil (both sides), leave in bright light for several hours [1]; remove leaf, boil in water, decolourise in hot ethanol in a water bath, rinse, add iodine [1]; control: uncovered part of the same leaf [1]. (b) Uncovered part blue-black, covered part orange-brown [1]; no light, so no photosynthesis and no starch made [1]. (c) (120 − 30) ÷ 120 × 100 = 75% [1]; less light absorbed, less photosynthesis, less glucose for growth [1]. (d) To find which minerals are lacking so the right fertiliser is added / avoid waste and run-off that pollutes rivers and lagoons [1]. Total 9."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: rate from a potometer.** The bubble moves 36 mm in 4 minutes. The capillary tube has a cross-sectional area of 0.8 mm². Calculate (a) the rate in mm/min, (b) the volume of water taken up per minute.\n\n1. (a) Rate = distance ÷ time = 36 ÷ 4 = **9 mm/min**.\n2. (b) Volume per minute = distance per minute × area = 9 × 0.8 = **7.2 mm³/min**.\n\n**Example 2: comparing conditions.**\n\n| Condition | Rate / mm per min |\n|---|---|\n| still air, 20 °C | 6 |\n| moving air, 20 °C | 14 |\n| still air, 30 °C | 11 |\n| humid air, 20 °C | 3 |\n\n- **Wind** removes water vapour from around the leaf, keeping a **steep diffusion gradient**: rate rises.\n- **Higher temperature** gives water molecules more kinetic energy: faster **evaporation** and diffusion.\n- **High humidity** makes the air outside nearly as moist as the air spaces, so the gradient is **shallow**: rate falls.\n- Wind increases the rate by (14 − 6) ÷ 6 × 100 = **133%**.\n\n**Example 3: the pathway of water.** Soil water → **root hair cell** (by **osmosis**) → root cortex cells → **xylem** in the root → up the stem in xylem → leaf xylem → **mesophyll cells** → evaporates from cell surfaces into the **air spaces** → diffuses out through the **stomata** as water vapour.\n\n**Example 4: translocation.** A gardener removes a ring of bark (and the phloem in it) from a mango tree trunk. After some weeks, the bark **above** the ring swells, and the roots below begin to starve. This is because **sucrose** moving down from the leaves in the **phloem** cannot pass the ring, so it builds up above it. The xylem (deeper in the wood) is intact, so the leaves do **not** wilt."
      },
      {
        title: "Common mistakes",
        body: "- **Saying phloem carries water.** **Xylem** carries water and mineral ions **upwards**; **phloem** carries sucrose and amino acids **both up and down**.\n- **Saying water is \"sucked up\" by the roots.** Water is pulled up mainly by **transpiration pull**: evaporation from leaves draws a continuous column of water up the xylem.\n- **Saying a potometer measures transpiration directly.** It measures **water uptake**; some water is used in photosynthesis or kept in cells.\n- **Getting humidity backwards.** **Higher** humidity means **slower** transpiration.\n- **Saying xylem vessels are living.** Xylem vessels are **dead**, hollow tubes strengthened with **lignin**; phloem sieve tubes are living.\n- **Calling transpiration \"evaporation from the roots\".** Transpiration is loss of water vapour from the **leaves** (mostly through stomata)."
      },
      {
        title: "Exam tips",
        body: "- In potometer set-up questions, say: cut the shoot **under water** (no air in the xylem), make the joints **airtight** (petroleum jelly), let it **adjust** before timing, and **reset the bubble** with the reservoir.\n- For each factor (light, temperature, wind, humidity) explain the effect in terms of **evaporation** and the **water vapour gradient**; for light, mention that **stomata open** in light.\n- **Wilting** happens when water loss is greater than uptake: cells lose turgor and the plant droops. Plants close their stomata to reduce loss.\n- Name the sources and sinks for translocation: **source** (where sugar is made or released, e.g. leaves) and **sink** (where it is used or stored, e.g. roots, fruits, growing tips)."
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
      },
      {
        name: "Transpiration pull",
        note: "Evaporation of water from leaves pulls a continuous column of water up the xylem."
      },
      {
        name: "Source and sink",
        note: "Phloem carries sucrose from a source (leaves) to sinks (roots, fruits, growing points)."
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
      },
      {
        q: "How does water enter a root hair cell from the soil?",
        options: [
          "By osmosis",
          "By active transport",
          "By translocation",
          "By transpiration"
        ],
        answer: 0,
        why: "Water moves from the dilute soil water into the more concentrated cell sap through the membrane."
      },
      {
        q: "Which substance strengthens the walls of xylem vessels?",
        options: [
          "Cellulose only",
          "Lignin",
          "Starch",
          "Chlorophyll"
        ],
        answer: 1,
        why: "Lignin makes xylem walls strong and waterproof."
      },
      {
        q: "A potometer bubble moves 30 mm in 5 minutes; the tube's area is 0.5 mm². What volume of water is taken up per minute?",
        options: [
          "6 mm³/min",
          "15 mm³/min",
          "3 mm³/min",
          "12 mm³/min"
        ],
        answer: 2,
        why: "30 ÷ 5 = 6 mm/min, and 6 × 0.5 = 3 mm³/min."
      },
      {
        q: "Why does high humidity reduce transpiration?",
        options: [
          "The stomata open wider",
          "The temperature rises",
          "More light reaches the leaf",
          "The water vapour gradient between leaf and air is smaller"
        ],
        answer: 3,
        why: "Moist outside air means less difference in water vapour concentration, so slower diffusion."
      },
      {
        q: "In which direction can phloem transport sucrose?",
        options: [
          "Both up and down the plant",
          "Only upwards",
          "Only downwards",
          "Only into the roots"
        ],
        answer: 0,
        why: "Sucrose moves from sources to sinks, which can be above or below."
      },
      {
        q: "Why does a plant wilt on a hot, windy day?",
        options: [
          "Its xylem fills with sugar",
          "It loses water faster than it takes it up",
          "It photosynthesises too fast",
          "Its phloem carries water downwards"
        ],
        answer: 1,
        why: "Cells lose turgor when water loss exceeds uptake."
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
      ],
      [
        "Pathway of water into a leaf and out",
        "Xylem → mesophyll cells → evaporates into air spaces → diffuses out through stomata."
      ],
      [
        "What is wilting?",
        "Drooping caused by cells losing turgor when water loss exceeds uptake."
      ],
      [
        "Source and sink",
        "Source: where sucrose is made (leaf); sink: where it is used or stored (root, fruit)."
      ],
      [
        "What makes xylem strong?",
        "Lignin in the walls."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the tissue that carries water up a stem. (b) State two conditions that increase the rate of transpiration. (c) Name the cells that open and close stomata.",
        outline: "(a) Xylem [1]. (b) Any two: high temperature, high light intensity, wind/moving air, low humidity [2]. (c) Guard cells [1]. Total 4."
      },
      {
        prompt: "A student weighs a potted plant (pot sealed in a plastic bag) every hour on a hot, dry day and on a cool, humid day. Hot day: 520 g → 484 g in 6 h. Humid day: 520 g → 508 g in 6 h. (a) Explain why the pot and soil are sealed in a plastic bag. (b) Calculate the mean rate of mass loss per hour on each day. (c) Calculate how many times faster the plant lost water on the hot day. (d) Explain the difference in terms of evaporation and diffusion. (e) Suggest one adaptation that helps plants in dry coastal areas reduce water loss.",
        outline: "(a) So that only water lost from the plant (leaves) is measured, not evaporation from the soil [1]. (b) Hot: 36 g ÷ 6 = 6 g/h [1]; humid: 12 g ÷ 6 = 2 g/h [1]. (c) 6 ÷ 2 = 3 times [1]. (d) Higher temperature – more kinetic energy, faster evaporation from mesophyll surfaces [1]; dry air – steeper water vapour gradient between air spaces and outside, faster diffusion through stomata [1]; humid air – shallow gradient [1]. (e) Thick waxy cuticle, fewer/sunken stomata, small or rolled leaves, hairs [1]. Total 8."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: heart rate calculations.** Anil's pulse is 18 beats in 15 s at rest and 30 beats in 15 s after exercise.\n\n1. Rest: 18 × 4 = **72 beats per minute**.\n2. After exercise: 30 × 4 = **120 beats per minute**.\n3. Increase = 120 − 72 = 48; percentage increase = 48 ÷ 72 × 100 = **66.7%**.\n\n**Example 2: cardiac output.** Cardiac output = heart rate × volume pumped per beat (stroke volume). At rest: 70 beats/min × 70 cm³ = **4900 cm³/min** (about 4.9 dm³/min). During exercise: 150 × 110 = **16 500 cm³/min**. More blood delivers more **oxygen and glucose** to muscles for aerobic respiration and removes more **CO₂**.\n\n**Example 3: identifying vessels from data.**\n\n| Vessel | Wall thickness | Lumen | Pressure | Valves |\n|---|---|---|---|---|\n| X | thick, elastic, muscular | narrow | high, pulsing | no |\n| Y | one cell thick | very narrow | falling | no |\n| Z | thin | wide | low | yes |\n\n- X is an **artery**: thick muscular, elastic wall withstands and evens out high pressure.\n- Y is a **capillary**: thin wall for **short diffusion distance**.\n- Z is a **vein**: valves stop backflow at **low pressure**; wide lumen reduces resistance.\n\n**Example 4: the route of an oxygen molecule** from the lungs to a leg muscle: alveolus → capillary → **pulmonary vein** → **left atrium** → (bicuspid valve) → **left ventricle** → (semilunar valve) → **aorta** → artery to the leg → capillary → diffuses into muscle cell."
      },
      {
        title: "Common mistakes",
        body: "- **Saying all arteries carry oxygenated blood.** The **pulmonary artery** carries **deoxygenated** blood to the lungs; the **pulmonary vein** carries **oxygenated** blood to the heart.\n- **Mixing up left and right on diagrams.** Diagrams show the heart as if you are facing the person, so the **left side is on the right** of the page.\n- **Saying the left ventricle pumps \"more blood\".** Both ventricles pump the **same volume**; the left pumps at **higher pressure** because the blood must travel round the whole body.\n- **Saying capillaries carry blood to the heart.** Capillaries **exchange** substances with cells; **veins** return blood to the heart.\n- **Saying red blood cells fight disease.** That is the job of **white blood cells** (phagocytes and lymphocytes).\n- **Forgetting the septum.** The septum **separates** oxygenated and deoxygenated blood."
      },
      {
        title: "Exam tips",
        body: "- Learn the four valves' jobs: **atrioventricular valves** (tricuspid on the right, bicuspid on the left) stop backflow into the atria; **semilunar valves** stop backflow into the ventricles.\n- For \"explain why heart rate rises during exercise\", link: **muscles respire faster → need more oxygen and glucose → need to remove more CO₂ → heart beats faster and stronger**.\n- Risk factors for coronary heart disease: **diet high in saturated fat**, **smoking**, **lack of exercise**, **stress**, **genes**, **age**, being **male**. Prevention: balanced diet, exercise, no smoking.\n- Plasma carries **CO₂, urea, glucose, amino acids, hormones, heat** and blood cells; learn at least four."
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
      },
      {
        name: "Heart rate",
        note: "Beats in 15 s × 4 = beats per minute; it rises in exercise to deliver more oxygen and glucose to muscles."
      },
      {
        name: "Plasma",
        note: "Liquid part of blood; carries CO₂, urea, glucose, amino acids, hormones, blood cells and heat."
      },
      {
        name: "Coronary heart disease risk factors",
        note: "Diet high in saturated fat, smoking, lack of exercise, stress, genes, age, being male."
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
      },
      {
        q: "Which blood vessel carries oxygenated blood from the lungs to the heart?",
        options: [
          "Pulmonary artery",
          "Vena cava",
          "Pulmonary vein",
          "Aorta"
        ],
        answer: 2,
        why: "The pulmonary vein is the only vein that carries oxygenated blood."
      },
      {
        q: "A pulse of 20 beats is counted in 15 seconds. What is the heart rate?",
        options: [
          "35 beats per minute",
          "300 beats per minute",
          "60 beats per minute",
          "80 beats per minute"
        ],
        answer: 3,
        why: "20 × 4 = 80 beats per minute."
      },
      {
        q: "Which valves stop blood flowing back from the arteries into the ventricles?",
        options: [
          "Semilunar valves",
          "Tricuspid valves",
          "Bicuspid valves",
          "Valves in veins"
        ],
        answer: 0,
        why: "Semilunar valves are at the bases of the aorta and pulmonary artery."
      },
      {
        q: "What is the function of phagocytes?",
        options: [
          "They carry oxygen",
          "They engulf and digest pathogens",
          "They clot the blood",
          "They make hormones"
        ],
        answer: 1,
        why: "Phagocytes destroy pathogens by phagocytosis."
      },
      {
        q: "Which is a risk factor for coronary heart disease?",
        options: [
          "Eating plenty of vegetables",
          "Regular exercise",
          "A diet high in saturated fat",
          "Drinking enough water"
        ],
        answer: 2,
        why: "Saturated fat can raise blood cholesterol, which helps narrow coronary arteries."
      },
      {
        q: "Why do arteries have thick, elastic walls?",
        options: [
          "To allow diffusion into cells",
          "To stop backflow at low pressure",
          "To store blood",
          "To withstand and even out high blood pressure"
        ],
        answer: 3,
        why: "Blood leaves the ventricles at high pressure; the elastic wall stretches and recoils."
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
      ],
      [
        "Function of the septum",
        "Separates oxygenated and deoxygenated blood in the heart."
      ],
      [
        "Which vessel carries deoxygenated blood to the lungs?",
        "Pulmonary artery."
      ],
      [
        "Function of red blood cells",
        "Carry oxygen as oxyhaemoglobin."
      ],
      [
        "Why do veins have valves?",
        "To stop backflow because the blood pressure is low."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the blood vessel that carries blood from the left ventricle to the body. (b) State the function of the coronary arteries. (c) Name the component of blood that carries oxygen.",
        outline: "(a) Aorta [1]. (b) Supply the heart muscle with oxygen and glucose (oxygenated blood) [1]. (c) Red blood cells (haemoglobin) [1]. Total 3."
      },
      {
        prompt: "Mrs Ramdin, aged 55, is told she has a narrowed coronary artery. (a) Explain how a blocked coronary artery can cause a heart attack. (b) Suggest three changes to her lifestyle that would reduce her risk, explaining each. (c) At rest her heart pumps 75 cm³ per beat at 68 beats per minute. Calculate her cardiac output in dm³ per minute. (d) Explain why the wall of the left ventricle is thicker than the wall of the right atrium.",
        outline: "(a) Fatty deposits narrow/block the artery (or a clot forms) [1]; heart muscle gets less oxygen and glucose [1]; it cannot respire aerobically and muscle cells die [1]. (b) Any three with reasons: eat less saturated fat (less fatty deposits), stop smoking (smoking damages arteries/raises blood pressure), regular exercise (strengthens heart, lowers blood pressure), reduce stress or salt [3]. (c) 75 × 68 = 5100 cm³/min [1] = 5.1 dm³/min [1]. (d) Ventricle pumps blood out of the heart around the whole body at high pressure [1]; atrium only pushes blood a short distance into the ventricle [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: minute volume.** Rita takes 15 breaths per minute at rest, each of 0.5 dm³. During exercise she takes 30 breaths per minute of 2.0 dm³.\n\n1. Rest: 15 × 0.5 = **7.5 dm³/min**.\n2. Exercise: 30 × 2.0 = **60 dm³/min**.\n3. Her ventilation increased 60 ÷ 7.5 = **8 times**.\n\n**Example 2: comparing inspired and expired air.**\n\n| Gas | Inspired air | Expired air | Reason |\n|---|---|---|---|\n| oxygen | 21% | 16% | used in respiration by body cells |\n| carbon dioxide | 0.04% | 4% | made in respiration, diffuses into alveoli |\n| water vapour | variable | saturated | evaporates from moist alveolar surfaces |\n| nitrogen | 78% | 78% | not used by the body |\n\nExpired air is also **warmer**.\n\n**Example 3: a limewater experiment.** Air is breathed in through one tube of limewater and out through another. The \"out\" tube turns milky after 10 s; the \"in\" tube is still clear after 2 minutes. Conclusion: expired air contains **much more carbon dioxide** than inspired air.\n\n**Example 4: reading a spirometer-style trace.** A trace shows peaks every 5 s at rest, and the height of each breath is 0.5 dm³.\n\n- Breaths per minute = 60 ÷ 5 = **12**.\n- Minute volume = 12 × 0.5 = **6 dm³/min**.\n\n**Example 5: explaining an adaptation.** Why are there millions of alveoli rather than one large sac? Many small alveoli give a **much larger surface area** for diffusion of oxygen and carbon dioxide."
      },
      {
        title: "Common mistakes",
        body: "- **Saying we breathe in oxygen and breathe out carbon dioxide only.** Expired air still contains about **16% oxygen**; inspired air contains a little CO₂.\n- **Mixing up gas exchange and respiration.** **Gas exchange** is diffusion of O₂ and CO₂ across the alveoli; **respiration** releases energy in cells.\n- **Getting the pressure change backwards.** Breathing in: volume **increases**, pressure **decreases**, air flows **in**.\n- **Saying the diaphragm moves up when breathing in.** It **contracts and flattens** (moves down) when breathing in.\n- **Saying cilia trap dust.** **Mucus** traps dust and pathogens; **cilia** beat to move the mucus up to the throat.\n- **Saying tar causes addiction.** **Nicotine** is addictive; **tar** is carcinogenic and damages cilia; **carbon monoxide** reduces oxygen carried by the blood."
      },
      {
        title: "Exam tips",
        body: "- List the features of a gas exchange surface: **large surface area**, **thin** (short diffusion distance), **moist**, **good blood supply** (maintains a steep concentration gradient), **good ventilation**.\n- Breathing in: **external intercostal muscles** contract, ribs move **up and out**, diaphragm contracts and **flattens**, volume **up**, pressure **down**, air **in**. Breathing out is the reverse (internal intercostals help in forced breathing).\n- In exercise questions, link **more respiration → more CO₂ in the blood → brain detects it → faster and deeper breathing**.\n- Effects of smoking to learn: **lung cancer**, **chronic obstructive pulmonary disease (COPD)** including bronchitis and emphysema, **coronary heart disease**."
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
      },
      {
        name: "Gas exchange surface features",
        note: "Large surface area, thin, moist, good blood supply, well ventilated."
      },
      {
        name: "Breathing rate in exercise",
        note: "Rises because more CO₂ is produced in respiration; the brain detects the increase and speeds up breathing."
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
      },
      {
        q: "Someone takes 14 breaths per minute of 0.5 dm³ each. What volume is breathed per minute?",
        options: [
          "7 dm³",
          "28 dm³",
          "14.5 dm³",
          "3.5 dm³"
        ],
        answer: 0,
        why: "14 × 0.5 = 7 dm³ per minute."
      },
      {
        q: "What happens to the ribs when breathing in?",
        options: [
          "They move down and in",
          "They move up and out",
          "They stay still",
          "They move backwards"
        ],
        answer: 1,
        why: "The external intercostal muscles contract and pull the ribs up and out."
      },
      {
        q: "Which substance in tobacco smoke is addictive?",
        options: [
          "Tar",
          "Carbon monoxide",
          "Nicotine",
          "Smoke particles"
        ],
        answer: 2,
        why: "Nicotine acts on the brain and causes addiction."
      },
      {
        q: "Why does expired air turn limewater milky faster than inspired air?",
        options: [
          "It contains more oxygen",
          "It contains more nitrogen",
          "It is colder",
          "It contains more carbon dioxide"
        ],
        answer: 3,
        why: "Expired air has about 4% CO₂ compared with 0.04% in inspired air."
      },
      {
        q: "Why does a good blood supply help gas exchange in the alveoli?",
        options: [
          "It keeps a steep concentration gradient",
          "It makes the alveoli thicker",
          "It stops the alveoli being moist",
          "It traps dust"
        ],
        answer: 0,
        why: "Blood carries oxygen away and brings CO₂, so diffusion stays fast."
      },
      {
        q: "About what percentage of expired air is oxygen?",
        options: [
          "21%",
          "16%",
          "4%",
          "0%"
        ],
        answer: 1,
        why: "Only some of the oxygen breathed in is absorbed."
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
      ],
      [
        "Breathing out (at rest)",
        "Intercostals and diaphragm relax; volume decreases, pressure increases, air out."
      ],
      [
        "Effect of tar",
        "Carcinogen; damages cilia and alveoli."
      ],
      [
        "Features of a gas exchange surface",
        "Large surface area, thin, moist, good blood supply."
      ],
      [
        "Expired air CO₂ percentage",
        "About 4%."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the tubes that carry air from the trachea into each lung. (b) Give two features of alveoli that make gas exchange efficient. (c) Name the gas that diffuses from the blood into the alveoli.",
        outline: "(a) Bronchi [1]. (b) Any two: large surface area, thin walls (one cell thick), moist, good blood supply [2]. (c) Carbon dioxide [1]. Total 4."
      },
      {
        prompt: "Amir trains for a cross-country race in the hills of the Black River Gorges. (a) During a run his breathing rate rises from 12 to 36 breaths per minute and his depth of breathing from 0.5 to 2.5 dm³. Calculate how many times more air he breathes per minute. (b) Explain why his breathing rate stays high for some time after the run. (c) His uncle smokes and has emphysema, in which alveolar walls break down. Explain why his uncle gets breathless when climbing stairs. (d) Explain how cilia and mucus protect the lungs and how smoking affects this.",
        outline: "(a) Rest: 12 × 0.5 = 6 dm³/min [1]; exercise: 36 × 2.5 = 90 dm³/min [1]; 90 ÷ 6 = 15 times [1]. (b) Oxygen debt [1]: lactic acid made in anaerobic respiration must be broken down using oxygen [1]; extra CO₂ must be removed [1]. (c) Fewer, larger air spaces – smaller surface area for gas exchange [1]; less oxygen absorbed into the blood for respiration in muscles [1]. (d) Mucus traps dust and pathogens; cilia beat to move it up to the throat [1]; smoke/tar paralyses or destroys cilia and increases mucus, so mucus collects in the lungs, causing coughing and infections [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: interpreting an antibody graph.** After a first vaccination, antibody level rises slowly over about **10 days** to a low peak. After a second injection (booster), it rises within **2–3 days** to a **much higher** peak and stays high for longer.\n\n- The first (primary) response is slow because the right **lymphocytes** must first be **selected and multiply**.\n- The **memory cells** made in the first response recognise the antigen at once the second time, so the secondary response is **faster and larger**.\n- This is why many vaccines are given as a **course of doses**.\n\n**Example 2: how a disease spreads.** Classify how each spreads: dengue, cholera, influenza, HIV.\n\n| Disease | Pathogen | How it spreads | Control |\n|---|---|---|---|\n| dengue | virus | bite of *Aedes* mosquitoes | remove standing water, nets, repellent |\n| cholera | bacterium | contaminated water and food | clean water, sewage treatment, hand washing |\n| influenza | virus | droplets from coughs and sneezes | cover sneezes, hand washing, vaccination |\n| HIV | virus | sexual contact, blood (shared needles), mother to baby | condoms, sterile needles, testing |\n\n**Example 3: why antibiotics do not cure viral infections.** Antibiotics work by damaging structures that **bacteria** have (such as their **cell walls**) or by blocking processes in bacterial cells. Viruses have **no cell structure** and reproduce **inside the host's cells**, so antibiotics cannot affect them.\n\n**Example 4: antibiotic resistance.** In a population of bacteria, a few have a **mutation** that makes them resistant. The antibiotic kills the others; the resistant ones survive and **reproduce**, so the population becomes resistant (**natural selection**). To slow this: use antibiotics **only when needed**, **finish the course**, and do not use them for viral infections."
      },
      {
        title: "Common mistakes",
        body: "- **Saying vaccines contain antibodies.** Vaccines contain **antigens** (weakened or dead pathogens or harmless parts of them). The body makes its **own** antibodies. (Injecting ready-made antibodies gives **passive** immunity.)\n- **Saying antibiotics kill viruses.** They act only on **bacteria**.\n- **Saying white blood cells \"eat\" all pathogens.** **Phagocytes** engulf pathogens; **lymphocytes** make **antibodies**.\n- **Saying the antibody kills the pathogen by itself.** Antibodies **bind** to specific antigens, **clump** pathogens together and **mark** them for phagocytes to destroy.\n- **Confusing antigen and antibody.** The **antigen** is on the pathogen (the \"name tag\"); the **antibody** is the protein made by the body to fit it.\n- **Thinking passive immunity is long-lasting.** It is **short-lived**, because no memory cells are made."
      },
      {
        title: "Exam tips",
        body: "- Learn the body's defences in order: **mechanical barriers** (skin, nose hairs), **chemical barriers** (mucus, stomach acid), then **cells** (phagocytes, lymphocytes).\n- In vaccination answers use: **antigen → lymphocytes → antibodies → memory cells → faster, larger secondary response**.\n- Explain **specificity**: each antibody has a shape **complementary** to one antigen.\n- Public health measures matter: **clean water**, **hygienic food preparation**, **sewage treatment** and **waste disposal**; for dengue in Mauritius, removing **standing water** where mosquitoes breed.\n- **Herd immunity**: when most people are vaccinated, the pathogen cannot spread easily, protecting those who cannot be vaccinated."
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
      },
      {
        name: "Memory cells",
        note: "Lymphocytes kept after an infection or vaccine; they give a faster, larger secondary response."
      },
      {
        name: "Antibiotic resistance",
        note: "Resistant bacteria survive treatment and reproduce; avoid by using antibiotics only when needed and finishing the course."
      },
      {
        name: "Herd immunity",
        note: "When most of a population is immune, a pathogen spreads less, protecting unvaccinated people."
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
      },
      {
        q: "What does a vaccine contain?",
        options: [
          "Antibodies from another person",
          "Antibiotics",
          "Antigens from a weakened, dead or harmless form of the pathogen",
          "Live, dangerous pathogens"
        ],
        answer: 2,
        why: "The antigens trigger the body's own lymphocytes to make antibodies and memory cells."
      },
      {
        q: "Why is the secondary immune response faster than the first?",
        options: [
          "The pathogen is weaker the second time",
          "Antibiotics help the second time",
          "Phagocytes are larger",
          "Memory cells recognise the antigen at once"
        ],
        answer: 3,
        why: "Memory lymphocytes divide quickly to make antibodies."
      },
      {
        q: "How is cholera spread?",
        options: [
          "By contaminated water and food",
          "By mosquito bites",
          "By droplets in the air",
          "By touching skin"
        ],
        answer: 0,
        why: "The cholera bacterium lives in the gut and passes out in faeces into water."
      },
      {
        q: "What do antibodies do?",
        options: [
          "Engulf bacteria",
          "Bind to specific antigens and help destroy pathogens",
          "Carry oxygen",
          "Kill viruses directly by digestion"
        ],
        answer: 1,
        why: "Antibodies fit specific antigens, clump pathogens and mark them for phagocytes."
      },
      {
        q: "Which is a mechanical barrier against pathogens?",
        options: [
          "Stomach acid",
          "Antibodies",
          "Skin",
          "Phagocytes"
        ],
        answer: 2,
        why: "Unbroken skin physically keeps pathogens out."
      },
      {
        q: "Which action helps slow the spread of antibiotic resistance?",
        options: [
          "Stopping the course when you feel better",
          "Using antibiotics for every cold",
          "Sharing leftover antibiotics",
          "Not using antibiotics for viral infections"
        ],
        answer: 3,
        why: "Using antibiotics only when needed reduces the selection of resistant bacteria."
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
      ],
      [
        "What is a vaccine?",
        "Weakened, dead or harmless parts of a pathogen (antigens) that cause an immune response."
      ],
      [
        "Primary vs secondary response",
        "Secondary is faster and larger because of memory cells."
      ],
      [
        "How does dengue spread?",
        "By the bite of infected Aedes mosquitoes."
      ],
      [
        "What is herd immunity?",
        "Protection of a population when most people are immune."
      ]
    ],
    practice: [
      {
        prompt: "(a) Define the term pathogen. (b) Name two types of pathogen. (c) Give one chemical barrier the body has against pathogens.",
        outline: "(a) A disease-causing organism [1]. (b) Any two: bacteria, viruses, fungi, protoctists [2]. (c) Stomach acid (hydrochloric acid) or mucus/enzymes in tears [1]. Total 4."
      },
      {
        prompt: "A school in Curepipe runs a vaccination programme. (a) Describe what happens in the body after the first dose of a vaccine. (b) A graph shows that after the booster dose the antibody concentration reaches 10 times the peak of the first dose. If the first peak was 25 arbitrary units, what was the second peak? Explain why it is so much higher. (c) Explain why a baby has some protection from disease in its first months, and why this protection does not last. (d) Explain why some bacteria are now resistant to antibiotics.",
        outline: "(a) Antigens in the vaccine are detected by lymphocytes [1]; specific lymphocytes divide and make antibodies complementary to the antigen [1]; memory cells are made [1]. (b) 250 arbitrary units [1]; memory cells respond quickly and in large numbers (secondary response) [1]. (c) Antibodies passed across the placenta / in breast milk – passive immunity [1]; no memory cells made and antibodies are broken down [1]. (d) Random mutation gives some bacteria resistance [1]; antibiotic kills non-resistant bacteria, resistant ones survive and reproduce [1]; over-use or not finishing courses increases selection [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: concentration factor.** Urea is 0.03 g per 100 cm³ in plasma and 2.1 g per 100 cm³ in urine. How many times more concentrated is it in urine?\n\n2.1 ÷ 0.03 = **70 times**. This is because most of the **water** in the filtrate is **reabsorbed** while urea is not.\n\n**Example 2: following a glucose molecule.** Blood enters the **glomerulus** at high pressure → glucose is **filtered** into the **Bowman's capsule** → in the first part of the tubule (proximal convoluted tubule) **all** glucose is **reabsorbed** into the blood by **active transport** (and diffusion) → none appears in urine.\n\nIf blood glucose is very high (as in untreated **diabetes**), the tubule cannot reabsorb it all, so glucose appears in the urine.\n\n**Example 3: water balance on a hot day.** On a hot day in Port Louis, Vikash sweats a lot.\n\n1. He loses water in sweat, so his blood becomes **more concentrated**.\n2. The brain detects this and the pituitary gland releases more **ADH**.\n3. ADH makes the collecting ducts **more permeable to water**, so **more water is reabsorbed**.\n4. He produces a **small volume** of **concentrated** (dark) urine.\n\n**Example 4: dialysis.** Dialysis fluid has the **same concentration of glucose and salts** as normal plasma, but **no urea**.\n\n- Urea diffuses **from the blood into the fluid** down its concentration gradient.\n- Glucose does **not** leave, because there is no gradient.\n- Excess salts diffuse out until their concentration equals the normal level.\n- Blood and fluid flow in **opposite directions** (counter-current) to keep a steep gradient along the whole length."
      },
      {
        title: "Common mistakes",
        body: "- **Calling egestion excretion.** Faeces are mostly **undigested food** that was never made by cells, so passing faeces is **egestion**, not excretion.\n- **Saying the kidney makes urea.** Urea is made in the **liver** (by **deamination** of excess amino acids); the kidney **removes** it.\n- **Saying protein is filtered and reabsorbed.** Proteins are **too large** to be filtered at the glomerulus; they stay in the blood.\n- **Mixing up ureter and urethra.** **Ureter**: kidney → bladder. **Urethra**: bladder → outside.\n- **Saying reabsorption is all by osmosis.** **Water** is reabsorbed by **osmosis**; **glucose** and some salts by **active transport**.\n- **Saying more ADH gives more urine.** More ADH → **more water reabsorbed** → **less**, more concentrated urine."
      },
      {
        title: "Exam tips",
        body: "- Name the excretory products and organs: **CO₂** (lungs), **urea, excess water and salts** (kidneys), and **sweat** (skin) contains some urea and salts.\n- Learn the nephron in order: **glomerulus → Bowman's capsule → proximal tubule → loop of Henle → distal tubule → collecting duct**.\n- In data questions, compare **plasma, filtrate and urine** column by column and explain each difference with **filtration** or **reabsorption**.\n- Know both treatments for kidney failure: **dialysis** (several sessions a week, diet control) and **transplant** (risk of **rejection**, needs a matching donor and immunosuppressant drugs)."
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
      },
      {
        name: "ADH",
        note: "Hormone from the pituitary gland; more ADH → collecting ducts reabsorb more water → less, more concentrated urine."
      },
      {
        name: "Kidney transplant",
        note: "A donor kidney needs a close tissue match; the patient takes drugs to suppress rejection."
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
      },
      {
        q: "Urea is 0.03 g/100 cm³ in plasma and 1.5 g/100 cm³ in urine. How many times more concentrated is it in urine?",
        options: [
          "50 times",
          "5 times",
          "45 times",
          "500 times"
        ],
        answer: 0,
        why: "1.5 ÷ 0.03 = 50."
      },
      {
        q: "How is glucose reabsorbed from the nephron?",
        options: [
          "By osmosis in the collecting duct",
          "By active transport (and diffusion) in the first part of the tubule",
          "By filtration in the glomerulus",
          "It is not reabsorbed"
        ],
        answer: 1,
        why: "Carrier proteins actively take all the glucose back into the blood."
      },
      {
        q: "What happens to urine when a person is dehydrated?",
        options: [
          "Larger volume of dilute urine",
          "No change",
          "Smaller volume of more concentrated urine",
          "Urine contains protein"
        ],
        answer: 2,
        why: "More ADH makes the kidneys reabsorb more water."
      },
      {
        q: "Why does dialysis fluid contain no urea?",
        options: [
          "Urea would damage the machine",
          "Urea is needed in the blood",
          "Urea is too large to dissolve",
          "So urea diffuses out of the blood into the fluid"
        ],
        answer: 3,
        why: "A concentration gradient is needed for urea to diffuse out of the blood."
      },
      {
        q: "Which organ excretes carbon dioxide?",
        options: [
          "The lungs",
          "The kidneys",
          "The liver",
          "The skin"
        ],
        answer: 0,
        why: "CO₂ from respiration diffuses from the blood into the alveoli and is breathed out."
      },
      {
        q: "In which part of the nephron does blood enter at high pressure for filtration?",
        options: [
          "The collecting duct",
          "The glomerulus",
          "The loop of Henle",
          "The ureter"
        ],
        answer: 1,
        why: "The glomerulus is a knot of capillaries where small molecules are pushed into the Bowman's capsule."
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
      ],
      [
        "Ureter vs urethra",
        "Ureter: kidney to bladder; urethra: bladder to outside."
      ],
      [
        "Effect of ADH",
        "More water reabsorbed in collecting ducts: less, concentrated urine."
      ],
      [
        "Why is there glucose in a diabetic's urine?",
        "Too much glucose is filtered for the tubule to reabsorb it all."
      ],
      [
        "How water is reabsorbed in the nephron",
        "By osmosis."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the organ that makes urea. (b) Name the process in which urea is made. (c) Give two substances found in normal urine.",
        outline: "(a) Liver [1]. (b) Deamination (of excess amino acids) [1]. (c) Any two: water, urea, salts/ions [2]. Total 4."
      },
      {
        prompt: "A man with kidney failure has dialysis three times a week. (a) Explain why kidney failure is dangerous if untreated. (b) Explain how urea and excess salts are removed during dialysis, and why the fluid flows in the opposite direction to the blood. (c) Before dialysis his blood urea is 0.12 g per 100 cm³; afterwards it is 0.03 g per 100 cm³. Calculate the percentage decrease. (d) Give one advantage and one disadvantage of a kidney transplant compared with dialysis.",
        outline: "(a) Urea and other wastes build up and are toxic [1]; water and salt balance not controlled [1]. (b) Partially permeable membrane in the machine [1]; urea diffuses out because the fluid has no urea [1]; fluid has normal salt concentration so only excess salts diffuse out [1]; counter-current keeps a steep gradient along the whole membrane [1]. (c) (0.12 − 0.03) ÷ 0.12 × 100 = 75% [2]. (d) Advantage: no regular hospital sessions/freer diet/long-term solution [1]; disadvantage: risk of rejection, need for drugs, shortage of donors, surgery risk [1]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: calculating magnification from a drawing.** A student draws a leaf 120 mm long. The actual leaf is 40 mm long.\n\nMagnification = drawing size ÷ actual size = 120 ÷ 40 = **×3**.\n\n**Example 2: a results table and graph.** Time for a disc of potato to rise in hydrogen peroxide at different temperatures:\n\n| Temperature / °C | Time / s (1) | Time / s (2) | Time / s (3) | Mean / s |\n|---|---|---|---|---|\n| 20 | 30 | 32 | 31 | **31** |\n| 30 | 18 | 20 | 22 | **20** |\n| 40 | 12 | 13 | 11 | **12** |\n\n- Headings include the **unit** in the column heading only, not in each cell.\n- Mean at 30 °C = (18 + 20 + 22) ÷ 3 = **20 s**.\n- Rate at 40 °C = 1 ÷ 12 = **0.083 s⁻¹**.\n- Plot **temperature** (independent) on the x-axis and the **rate** or mean time on the y-axis; join points with a **smooth curve** or ruled lines between points, as the question asks.\n\n**Example 3: evaluating a method.** A student uses a measuring cylinder to add 2 cm³ of enzyme and times the reaction by eye.\n\n- **Limitation**: a measuring cylinder is not precise for small volumes; judging the end point by eye is subjective.\n- **Improvement**: use a **syringe** or graduated pipette; use a **colour chart** or colorimeter; repeat three times and calculate a mean.\n\n**Example 4: percentage change.** Mass of a cylinder of sweet potato: start 4.0 g, end 4.6 g. Change = +0.6 g; % change = 0.6 ÷ 4.0 × 100 = **+15%**."
      },
      {
        title: "Common mistakes",
        body: "- **Shading or sketching drawings.** Use **clear, continuous single lines**, no shading, label lines drawn with a ruler and **not crossing**.\n- **Putting units in table cells.** Units go in the **column heading**: \"Time / s\".\n- **Plotting the dependent variable on the x-axis.** The **independent** variable goes on the **x-axis**.\n- **Writing \"the results were accurate because I repeated them\".** Repeating improves **reliability** (and lets you spot anomalies); accuracy depends on method and apparatus.\n- **Giving a vague control.** A control must be the same set-up **without the factor being tested**, e.g. **boiled enzyme** instead of active enzyme.\n- **Rounding too early.** Keep full values in calculations and round only the **final** answer, to a sensible number of significant figures."
      },
      {
        title: "Exam tips",
        body: "- For planning questions use this checklist: **independent variable** (and range, at least 5 values), **dependent variable** (and how measured), **control variables** (and how kept constant), **repeats**, **safety**, **control experiment**.\n- Draw a biological drawing **large** (at least half the space), with correct **proportions**, and add a **magnification** if asked.\n- Read graphs carefully: quote values with **units**, describe the **trend** and any **change in gradient** or peak.\n- Common practical safety: goggles with hydrogen peroxide or ethanol; no flames near ethanol; handle scalpels away from the body; wash hands after handling soil or living material.\n- Calculations you must be able to do: **magnification**, **percentage change**, **mean**, **rate = 1 ÷ time** or amount ÷ time, **surface area to volume ratio**."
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
      },
      {
        name: "Table headings",
        note: "Give the quantity and unit in the heading, e.g. Time / s; cells contain numbers only."
      },
      {
        name: "Reliability",
        note: "Repeating readings and calculating a mean makes results more reliable and helps spot anomalies."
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
      },
      {
        q: "Where should units be written in a results table?",
        options: [
          "After every number",
          "Below the table",
          "In the column headings",
          "Units are not needed"
        ],
        answer: 2,
        why: "Headings like \"Time / s\" keep the table clear."
      },
      {
        q: "A potato cylinder goes from 2.5 g to 2.0 g. What is the percentage change in mass?",
        options: [
          "−25%",
          "+20%",
          "−0.5%",
          "−20%"
        ],
        answer: 3,
        why: "(2.0 − 2.5) ÷ 2.5 × 100 = −20%."
      },
      {
        q: "Which is the best control for an experiment on catalase in potato?",
        options: [
          "Boiled potato discs in the same peroxide solution",
          "No hydrogen peroxide at all, with fresh potato",
          "A different type of potato",
          "A higher temperature"
        ],
        answer: 0,
        why: "Boiling denatures the enzyme, showing any effect is due to active enzyme."
      },
      {
        q: "Why are readings repeated and a mean calculated?",
        options: [
          "To change the independent variable",
          "To make the results more reliable and spot anomalies",
          "To make the graph bigger",
          "To save time"
        ],
        answer: 1,
        why: "Repeats reduce the effect of random errors."
      },
      {
        q: "Which piece of apparatus measures 2.0 cm³ of enzyme solution most precisely?",
        options: [
          "A 100 cm³ measuring cylinder",
          "A beaker",
          "A graduated syringe or pipette",
          "A test tube"
        ],
        answer: 2,
        why: "Small, finely marked apparatus gives the most precise small volumes."
      },
      {
        q: "A reaction takes 40 s. What is the rate (1 ÷ time)?",
        options: [
          "0.4 s⁻¹",
          "40 s⁻¹",
          "0.25 s⁻¹",
          "0.025 s⁻¹"
        ],
        answer: 3,
        why: "1 ÷ 40 = 0.025 per second."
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
      ],
      [
        "Where do units go in a table?",
        "In the column headings, e.g. Time / s."
      ],
      [
        "What makes results reliable?",
        "Repeating readings and getting similar values."
      ],
      [
        "Label lines in a drawing should be…",
        "Ruled, not crossing, ending on the structure."
      ],
      [
        "Which axis for the independent variable?",
        "The x-axis (horizontal)."
      ]
    ],
    practice: [
      {
        prompt: "Three repeat readings of time are 42 s, 38 s and 40 s. (a) Calculate the mean. (b) Calculate the rate (1 ÷ mean time). (c) State one way to make the results more reliable.",
        outline: "(a) (42 + 38 + 40) ÷ 3 = 40 s [1]. (b) 1 ÷ 40 = 0.025 s⁻¹ [1]. (c) Take more repeats / remove anomalies and repeat them [1]. Total 3."
      },
      {
        prompt: "Plan an investigation into how pH affects the activity of the enzyme catalase in potato, using hydrogen peroxide and buffer solutions. Catalase breaks hydrogen peroxide into water and oxygen. (a) State the independent, dependent and three control variables. (b) Describe the method, including how you would measure the rate, a control and the number of repeats. (c) Draw a suitable results table with headings (you may leave it empty). (d) Suggest the expected result and explain it. (e) Give one safety precaution.",
        outline: "(a) IV: pH (at least 5 values, e.g. pH 3, 5, 7, 9, 11) [1]; DV: volume of oxygen in a set time or time to collect a set volume [1]; controls (any three): temperature, volume/concentration of peroxide, mass/surface area of potato, time [1]. (b) Add buffer and potato to a flask, add peroxide, collect gas in an inverted measuring cylinder or gas syringe and time for 1 min [1]; control: boiled potato [1]; repeat three times and take a mean [1]. (c) Table with columns pH, volume of oxygen / cm³ (repeat 1, 2, 3), mean; units in headings [1]. (d) Rate highest at optimum pH (around 7), lower on either side [1]; active site changes shape away from optimum / denatured at extreme pH [1]. (e) Wear goggles – hydrogen peroxide is an irritant/corrosive [1]. Total 10."
      }
    ]
  }
];
