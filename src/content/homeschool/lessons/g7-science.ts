import type { HsLesson } from "../types";

// Grade 7 science: the full year, one lesson per unit of the year plan, in order.

export const g7Science: HsLesson[] = [
  {
    "id": "lab-safety",
    "grade": 7,
    "title": "Working safely in science",
    "summary": "The rules that keep you safe when doing experiments, the hazard symbols on chemicals, and how to use common equipment such as the Bunsen burner.",
    "sections": [
      {
        "title": "Safety rules and hazard symbols",
        "body": "Science at home or in a lab is safe when you follow a few **rules**:\n\n- Wear **safety glasses** when heating or mixing chemicals; tie back long hair.\n- Never eat, drink or taste anything in an experiment.\n- Read the instructions **before** you start and ask an adult if unsure.\n- Keep your bench tidy; stand up when heating so you can move away quickly.\n- Report breakages and spills straight away; wash your hands at the end.\n\nContainers carry **hazard symbols** (red diamonds) that warn you of danger:\n\n| Symbol | Meaning | Example |\n|---|---|---|\n| Flame | **Flammable**: catches fire easily | ethanol, petrol |\n| Test tubes dripping onto a hand | **Corrosive**: destroys skin and metal | strong acids, bleach |\n| Skull and crossbones | **Toxic**: can kill in small amounts | some pesticides |\n| Exclamation mark | **Harmful or irritant** | dilute acids |\n| Dead tree and fish | **Hazard to the environment** | some cleaning products |"
      },
      {
        "title": "Common equipment and the Bunsen burner",
        "body": "**Equipment you will meet:** a **beaker** (holds and heats liquids), a **test tube** (small amounts), a **measuring cylinder** (measures volume accurately), a **conical flask**, a **tripod and gauze** (support a beaker over a flame) and a **thermometer**.\n\nThe **Bunsen burner** mixes gas with air:\n\n- **Air hole closed** → a **yellow, wavy safety flame**. It is easy to see, so use it when the burner is lit but not in use.\n- **Air hole open** → a **blue, roaring flame**. It is much hotter (the hottest part is just above the tip of the inner blue cone) and is used for heating.\n\n**Lighting it safely:** close the air hole, light the match or splint first, then turn on the gas. When heating a test tube, hold it with a **test-tube holder**, tilt it and point it **away from people**."
      },
      {
        "title": "Spills, burns and first aid",
        "body": "Accidents are rare when you follow the rules, but you must know what to do if one happens. **Always tell the teacher or an adult straight away**, even if it seems small.\n\n| Accident | What to do |\n|---|---|\n| **Burn or scald** | Hold the area under **cold running water** for at least 10 minutes. Do not put butter, oil or toothpaste on it. |\n| **Chemical on the skin** | Wash with plenty of cold running water. |\n| **Chemical in the eye** | Rinse the eye gently with clean running water (an eye-wash bottle) for several minutes; keep the eye open. |\n| **Broken glass** | Do **not** pick it up with your fingers. Use a brush and dustpan and put it in the broken-glass bin. |\n| **Small fire in a beaker** | Turn off the gas and cover the beaker with a heat-proof mat to cut off the air. |\n\n**Hazard and risk**\n\n- A **hazard** is something that could cause harm, for example hot water or an acid.\n- A **risk** is how likely the harm is to happen, and how bad it would be.\n- A **risk assessment** lists the hazards in an experiment and the **precautions** (control measures) that make the risk small.\n\n**Good habits:** keep bags and stools out of the walkways, put lids back on bottles, never return unused chemical to the stock bottle, and never leave a lit Bunsen burner alone."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Reading a label.** A bottle of ethanol shows the **flame** symbol. Nisha wants to warm some ethanol.\n\n- Step 1: The flame symbol means **flammable**: the vapour can catch fire.\n- Step 2: So she must **not** heat it over a naked Bunsen flame.\n- Step 3: Safe method: warm it in a **water bath** (a beaker of hot water from a kettle), with no flames nearby.\n\n**Example 2: Writing a risk assessment.** Experiment: heating water in a beaker with a Bunsen burner.\n\n| Hazard | Risk | Precaution |\n|---|---|---|\n| Hot beaker and tripod | burns | let them cool; use tongs |\n| Bunsen flame | hair or clothes catching fire | tie hair back; safety flame when not heating |\n| Boiling water | scalds if knocked over | stand up; keep the bench clear |\n\n**Example 3: Choosing equipment.** Ryan must measure exactly 30 cm³ of salt water, then heat it until all the water has gone.\n\n- Measure: a **measuring cylinder** (a beaker's marks are only rough).\n- Heat: an **evaporating basin** on a tripod and gauze over a blue flame.\n- Safety: wear **safety glasses**, because hot salt crystals can spit out near the end.\n\n**Example 4: Spot the danger.** \"Amit lights the match after turning on the gas.\" Answer: gas escapes and builds up before the flame arrives, so it can flare up. He should light the match **first**, then turn on the gas."
      },
      {
        "title": "Common mistakes",
        "body": "- **Turning on the gas before lighting the splint.** Always flame first, then gas.\n- **Leaving the burner on the blue flame when not in use.** The blue flame is almost invisible in daylight; switch to the yellow safety flame.\n- **Looking down into a test tube while heating it.** Hold it at an angle, pointing away from everyone.\n- **Mixing up \"corrosive\" and \"toxic\".** Corrosive destroys skin and materials it touches; toxic poisons you if it gets inside the body.\n- **Touching glassware that \"looks cool\".** Hot glass looks exactly like cold glass. Wait, or use tongs.\n- **Tasting or smelling directly.** Never taste. To smell, waft the air towards your nose with your hand."
      }
    ],
    "facts": [
      {
        "name": "Safety flame",
        "note": "Air hole closed: yellow, visible, cooler flame used when the burner is not heating anything."
      },
      {
        "name": "Heating flame",
        "note": "Air hole open: blue, roaring, much hotter flame used for heating."
      },
      {
        "name": "Corrosive",
        "note": "A substance that attacks and destroys living tissue such as skin and eyes."
      },
      {
        "name": "Flammable",
        "note": "A substance that catches fire easily; keep it away from flames."
      },
      {
        "name": "Toxic",
        "note": "A substance that can cause serious harm or death if swallowed, breathed in or absorbed through the skin."
      },
      {
        "name": "Hazard and risk",
        "note": "A hazard is something that could cause harm; risk is how likely and how serious the harm is. Precautions reduce the risk."
      },
      {
        "name": "First aid for burns",
        "note": "Cool the burn under cold running water for at least 10 minutes and tell an adult."
      }
    ],
    "quiz": [
      {
        "q": "Which flame should a Bunsen burner show when it is lit but not being used?",
        "options": [
          "Yellow safety flame",
          "Blue roaring flame",
          "No flame at all",
          "A green flame"
        ],
        "answer": 0,
        "why": "The yellow flame is easy to see, so nobody touches it by accident."
      },
      {
        "q": "A bottle shows a skull and crossbones. The substance is…",
        "options": [
          "flammable",
          "corrosive",
          "toxic",
          "harmless"
        ],
        "answer": 2,
        "why": "The skull and crossbones means toxic: it can poison in small amounts."
      },
      {
        "q": "Which piece of equipment measures 25 cm³ of water most accurately?",
        "options": [
          "Beaker",
          "Conical flask",
          "Test tube",
          "Measuring cylinder"
        ],
        "answer": 3,
        "why": "A measuring cylinder has fine scale marks for measuring volume."
      },
      {
        "q": "When heating a liquid in a test tube you should point it…",
        "options": [
          "towards your face to watch",
          "away from yourself and others",
          "straight up at the ceiling light",
          "towards the gas tap"
        ],
        "answer": 1,
        "why": "Hot liquid can spit out of the tube, so it must point away from people."
      },
      {
        "q": "What is the first thing to do if a chemical splashes on your hand?",
        "options": [
          "Wash it with plenty of cold running water",
          "Wipe it off with a paper towel and carry on",
          "Rub cream on it",
          "Wait to see if it hurts"
        ],
        "answer": 0,
        "why": "Running water dilutes and removes the chemical quickly."
      },
      {
        "q": "Which piece of equipment is best for heating a solution until all the water evaporates?",
        "options": [
          "Measuring cylinder",
          "Evaporating basin",
          "Thermometer",
          "Filter funnel"
        ],
        "answer": 1,
        "why": "An evaporating basin is wide and shallow, so the water evaporates quickly when heated."
      },
      {
        "q": "A hazard is…",
        "options": [
          "a precaution you take",
          "an accident that has already happened",
          "something that could cause harm",
          "a type of safety glasses"
        ],
        "answer": 2,
        "why": "A hazard is a possible source of harm; precautions reduce the risk from it."
      },
      {
        "q": "Why should you heat ethanol in a water bath rather than over a Bunsen flame?",
        "options": [
          "Ethanol is corrosive",
          "Ethanol freezes easily",
          "A water bath is faster",
          "Ethanol is flammable and could catch fire"
        ],
        "answer": 3,
        "why": "Its vapour catches fire easily, so no naked flame should be near it."
      },
      {
        "q": "How should you safely smell a gas made in an experiment?",
        "options": [
          "Waft the air towards your nose with your hand",
          "Put your nose right over the tube and breathe in deeply",
          "Taste a little of the liquid instead",
          "Never smell anything in science"
        ],
        "answer": 0,
        "why": "Wafting lets you detect a smell with only a tiny amount of gas."
      },
      {
        "q": "A beaker of liquid catches fire. After turning off the gas, what should you do?",
        "options": [
          "Pour water into it",
          "Cover the beaker with a heat-proof mat",
          "Blow on it hard",
          "Carry it to the sink"
        ],
        "answer": 1,
        "why": "Covering it cuts off the oxygen the fire needs, without spreading the burning liquid."
      }
    ],
    "written": {
      "prompt": "Kavi wants to heat some water in a beaker to 60 °C. (a) List the equipment he needs. (b) Describe, step by step, how he should set it up and light the Bunsen burner safely. (c) Give two safety rules he must follow.",
      "outline": "(a) Bunsen burner, heat-proof mat, tripod, gauze, beaker, thermometer, matches or splint (1 mark for at least four). (b) Burner on heat-proof mat; tripod and gauze over it; close air hole; light splint first, then turn on gas; open air hole for blue flame; place beaker on gauze; read thermometer (3 marks). (c) Any two: safety glasses, hair tied back, stand up, do not touch hot beaker, turn gas off after use, keep flammables away (2 marks)."
    },
    "cards": [
      [
        "Air hole open or closed for the hottest flame?",
        "Open: blue, roaring flame."
      ],
      [
        "What does a corrosive substance do?",
        "Destroys skin, eyes and some materials."
      ],
      [
        "Light the splint first or turn on the gas first?",
        "Light the splint first, then turn on the gas."
      ],
      [
        "What is a tripod and gauze for?",
        "Supporting a beaker above a Bunsen flame."
      ],
      [
        "What is a hazard?",
        "Anything that could cause harm, e.g. a flame or an acid."
      ],
      [
        "First aid for a burn?",
        "Cold running water for at least 10 minutes; tell an adult."
      ],
      [
        "How do you smell a gas safely?",
        "Waft it towards your nose with your hand."
      ],
      [
        "What does the exclamation-mark symbol mean?",
        "Harmful or irritant."
      ]
    ],
    "practice": [
      {
        "prompt": "Name the hazard shown by each symbol: (a) a flame, (b) a skull and crossbones, (c) a dead tree and fish. For each, give one precaution you would take when using a substance with that symbol.",
        "outline": "(a) Flammable (1); keep away from flames / heat in a water bath (1). (b) Toxic (1); wear gloves, do not swallow, wash hands, use small amounts (1). (c) Hazard to the environment (1); do not pour down the sink, dispose of as the teacher says (1). Total 6."
      },
      {
        "prompt": "Write a risk assessment for this experiment: Zara heats 20 cm³ of dilute acid in a test tube to see if a piece of marble reacts faster when hot. Give three hazards, the risk from each and a precaution for each. Then explain why she should use the blue flame only while heating and the yellow flame at other times.",
        "outline": "Hazards (1 each, max 3): dilute acid (irritant/corrosive), Bunsen flame, hot test tube/liquid, broken glass. Risk for each (1 each, max 3): e.g. acid in eyes or on skin; hair or clothes catching fire; burns; liquid spitting out; cuts. Precaution for each (1 each, max 3): safety glasses; hair tied back, stand up; test-tube holder, point tube away from people, heat gently; report breakages. Flames (2): blue flame is hot and hard to see, so it is used only for heating; yellow flame is easy to see so no one touches it by accident. Total 11."
      }
    ]
  },
  {
    "id": "cells",
    "grade": 7,
    "title": "Cells: the building blocks of life",
    "summary": "Plant and animal cells, their parts, specialised cells, and using a microscope.",
    "sections": [
      {
        "title": "Animal and plant cells",
        "body": "All living things are made of **cells**. A cell is the smallest unit that can carry out the processes of life. Most cells are far too small to see without a microscope: a typical animal cell is about **0.02 mm** across.\n\n**Both animal and plant cells have:**\n\n- **Nucleus**: controls the cell's activities and contains the genetic information (**DNA**) in chromosomes.\n- **Cytoplasm**: a jelly-like liquid where most chemical reactions happen.\n- **Cell membrane**: a thin layer around the cell that **controls what goes in and out** (water, oxygen, food in; waste out).\n- **Mitochondria**: tiny structures where **respiration** releases energy from food.\n\n**Plant cells also have:**\n\n- **Cell wall** made of **cellulose**: a tough outer layer that gives **support and shape** and stops the cell bursting when it takes in water.\n- **Chloroplasts**: contain green **chlorophyll**, which absorbs light for **photosynthesis** (making food). Only cells in the green parts of a plant have them, so root cells do not.\n- A large permanent **vacuole** filled with **cell sap**: stores water and dissolved substances and keeps the cell firm.\n\n| Part | Animal cell | Plant cell |\n|---|---|---|\n| Nucleus, cytoplasm, membrane, mitochondria | yes | yes |\n| Cell wall | no | yes |\n| Chloroplasts | no | yes (green parts) |\n| Large permanent vacuole | no | yes |\n| Usual shape | irregular, rounded | regular, box-like |"
      },
      {
        "title": "Specialised cells and organisation",
        "body": "In a many-celled organism, cells are **specialised**: their shape and contents are adapted to one job.\n\n| Cell | Job | Adaptation |\n|---|---|---|\n| **Red blood cell** | carries oxygen | no nucleus, so more room for the red pigment **haemoglobin**; disc shape gives a large surface |\n| **Nerve cell** | carries electrical messages | very long, with branched ends to connect to other cells |\n| **Sperm cell** | reaches and fertilises an egg | a **tail** to swim; many mitochondria for energy |\n| **Ciliated cell** (airways) | sweeps mucus and dust out of the lungs | tiny hairs called **cilia** |\n| **Root hair cell** | absorbs water and minerals | long thin extension gives a **large surface area**; no chloroplasts (underground) |\n| **Palisade cell** (leaf) | photosynthesis | packed with **chloroplasts**, near the top of the leaf |\n\n**Levels of organisation:** **cell → tissue → organ → organ system → organism**.\n\n- A **tissue** is a group of similar cells doing the same job (muscle tissue).\n- An **organ** is made of several tissues working together (the heart, a leaf).\n- An **organ system** is a group of organs working together (the circulatory system).\n\nExample: muscle cells → muscle tissue → heart → circulatory system → human. In a plant: palisade cells → palisade tissue → leaf → shoot system → plant.\n\nA **microscope** magnifies cells. Magnification = eyepiece lens × objective lens (e.g. 10 × 40 = 400 times)."
      },
      {
        "title": "Using a microscope and making a slide",
        "body": "**Parts of a light microscope:** eyepiece lens, objective lenses (low, medium and high power), stage with clips, mirror or lamp, and focusing knobs (coarse and fine).\n\n**Making an onion-skin slide:**\n\n1. Peel a thin layer of skin from the inside of an onion piece with forceps.\n2. Lay it flat in a drop of water on a clean glass slide.\n3. Add a drop of **iodine solution** to **stain** it, so the nucleus and cell walls show up.\n4. Lower a **cover slip** at an angle with a mounted needle so no air bubbles are trapped.\n\n**Focusing:** start with the **lowest-power** objective. Watching from the side, move the stage close to the lens, then look through the eyepiece and turn the coarse knob to move them **apart** until the cells are clear. Use the fine knob to sharpen, then switch to a higher power.\n\n**Cheek cells** (animal cells) can be stained with **methylene blue**. You will see an irregular outline, a nucleus and cytoplasm, but no cell wall or chloroplasts.\n\n**Working out real size:** actual size = image size ÷ magnification. Drawings should use a sharp pencil, clear single lines, no shading, and labels with ruled lines."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Magnification.** Eyepiece ×10, objective ×40. Total magnification = 10 × 40 = **×400**.\n\n**Example 2: Finding the objective.** The total magnification is ×150 and the eyepiece is ×15. Objective = 150 ÷ 15 = **×10**.\n\n**Example 3: Real size.** A cell's image is 20 mm wide at ×400. Actual size = 20 ÷ 400 = **0.05 mm**.\n\n**Example 4: Identify the cell.** A cell has a cell wall and a large vacuole but no chloroplasts. Is it an animal cell, a leaf cell or a root cell?\n\n- Cell wall and large vacuole → it is a **plant** cell.\n- No chloroplasts → it does not photosynthesise, so it is from a part with no light.\n- Answer: a **root cell**.\n\n**Example 5: Explain an adaptation.** \"Explain how a root hair cell is adapted.\" Model answer: *It has a long, thin extension that gives a large surface area, so it can absorb more water and minerals from the soil. It has no chloroplasts because it is underground where there is no light.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying plant cells have no mitochondria.** They do: plant cells respire all the time, day and night.\n- **Saying all plant cells have chloroplasts.** Only cells in green parts do; root cells do not.\n- **Mixing up cell wall and cell membrane.** Every cell has a membrane; only plant cells (and fungi, bacteria) have a cellulose wall outside it.\n- **Adding magnifications instead of multiplying.** ×10 and ×40 give ×400, not ×50.\n- **Mixing up tissue and organ.** A tissue is one type of cell; an organ contains several tissues.\n- **Shading drawings or drawing what is not there.** Draw only what you see, with clear outlines."
      }
    ],
    "facts": [
      {
        "name": "Nucleus",
        "note": "Controls the cell; contains DNA."
      },
      {
        "name": "Only in plant cells",
        "note": "Cell wall, chloroplasts, large permanent vacuole."
      },
      {
        "name": "Organisation",
        "note": "Cell → tissue → organ → organ system → organism."
      },
      {
        "name": "Magnification",
        "note": "Total magnification = eyepiece magnification × objective magnification; actual size = image size ÷ magnification."
      },
      {
        "name": "Specialised cell",
        "note": "A cell whose shape and contents are adapted to a particular job, e.g. red blood cell, nerve cell, root hair cell."
      },
      {
        "name": "Mitochondria",
        "note": "Found in both animal and plant cells; where respiration releases energy from food."
      }
    ],
    "quiz": [
      {
        "q": "Which part is found only in plant cells?",
        "options": [
          "Nucleus",
          "Cell membrane",
          "Chloroplast",
          "Cytoplasm"
        ],
        "answer": 2,
        "why": "Chloroplasts are for photosynthesis, in plant cells."
      },
      {
        "q": "Where does respiration release energy?",
        "options": [
          "Mitochondria",
          "Cell wall",
          "Vacuole",
          "Nucleus"
        ],
        "answer": 0,
        "why": "Mitochondria carry out respiration."
      },
      {
        "q": "Eyepiece 10×, objective 10×. Magnification?",
        "options": [
          "20×",
          "100×",
          "1000×",
          "10×"
        ],
        "answer": 1,
        "why": "10 × 10 = 100."
      },
      {
        "q": "A group of similar cells working together is a:",
        "options": [
          "tissue",
          "organ",
          "system",
          "organism"
        ],
        "answer": 0,
        "why": "Similar cells form a tissue."
      },
      {
        "q": "Which structure is found in both plant and animal cells?",
        "options": [
          "Cell wall",
          "Chloroplast",
          "Cell membrane",
          "Large permanent vacuole"
        ],
        "answer": 2,
        "why": "Every cell has a membrane controlling what enters and leaves."
      },
      {
        "q": "Why do root hair cells have no chloroplasts?",
        "options": [
          "They are animal cells",
          "They have no nucleus",
          "Chloroplasts would make them too heavy",
          "They are underground where there is no light"
        ],
        "answer": 3,
        "why": "Chloroplasts are only useful where light can reach for photosynthesis."
      },
      {
        "q": "Total magnification is ×200 and the eyepiece is ×10. What is the objective?",
        "options": [
          "×20",
          "×2 000",
          "×190",
          "×210"
        ],
        "answer": 0,
        "why": "Objective = 200 ÷ 10 = ×20."
      },
      {
        "q": "Which is the correct order, from smallest to largest?",
        "options": [
          "Tissue, cell, organ, organ system",
          "Cell, tissue, organ, organ system",
          "Cell, organ, tissue, organ system",
          "Organ, tissue, cell, organ system"
        ],
        "answer": 1,
        "why": "Cells form tissues, tissues form organs and organs form systems."
      },
      {
        "q": "Why is iodine added to an onion-skin slide?",
        "options": [
          "To kill the cells",
          "To glue the cover slip down",
          "To stain the cells so the parts show up",
          "To make the cells grow"
        ],
        "answer": 2,
        "why": "A stain colours the nucleus and walls so they are easier to see."
      },
      {
        "q": "An image of a cell is 12 mm across at ×300 magnification. What is its real size?",
        "options": [
          "3 600 mm",
          "0.4 mm",
          "25 mm",
          "0.04 mm"
        ],
        "answer": 3,
        "why": "Actual size = 12 ÷ 300 = 0.04 mm."
      }
    ],
    "written": {
      "prompt": "Compare an animal cell and a plant cell. Name three parts they share and three parts only plant cells have, and give the job of each plant-only part.",
      "outline": "Shared: nucleus, cytoplasm, cell membrane (and mitochondria). Plant only: cell wall (support), chloroplasts (photosynthesis), large vacuole (stores sap, keeps cell firm)."
    },
    "cards": [
      [
        "Job of the cell membrane",
        "Controls what enters and leaves the cell."
      ],
      [
        "Why do red blood cells have no nucleus?",
        "More room to carry oxygen."
      ],
      [
        "What is an organ?",
        "A group of tissues working together, e.g. the heart."
      ],
      [
        "Three parts only plant cells have?",
        "Cell wall, chloroplasts, large permanent vacuole."
      ],
      [
        "Formula for real size?",
        "Actual size = image size ÷ magnification."
      ],
      [
        "What is a tissue?",
        "A group of similar cells doing the same job."
      ],
      [
        "Adaptation of a sperm cell?",
        "A tail to swim and many mitochondria for energy."
      ],
      [
        "Which lens do you start focusing with?",
        "The lowest-power objective."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the part of a cell that: (i) controls the cell, (ii) carries out photosynthesis, (iii) releases energy in respiration. (b) A microscope has a ×10 eyepiece and ×40 objective. What is the total magnification?",
        "outline": "(a)(i) nucleus (1); (ii) chloroplast (1); (iii) mitochondria (1). (b) 10 × 40 = ×400 (1 for working, 1 for answer). Total 5."
      },
      {
        "prompt": "Ama makes a slide of cells from the inside of her cheek and a slide of onion skin. (a) Describe how she should prepare the onion-skin slide. (b) Give two differences she will see between the cheek cells and the onion cells, and explain why onion cells have no chloroplasts. (c) One onion cell's image is 30 mm long at ×100. Calculate its real length in mm.",
        "outline": "(a) Thin layer of skin with forceps; flat on slide in water; add iodine stain; lower cover slip at an angle to avoid bubbles (1 each, max 4). (b) Onion: cell wall, regular box shape, large vacuole; cheek: no wall, irregular shape, no large vacuole (1 each for two differences = 2). No chloroplasts because onion bulb grows underground / gets no light (1). (c) 30 ÷ 100 = 0.3 mm (2). Total 9."
      }
    ]
  },
  {
    "id": "body-systems-g7",
    "grade": 7,
    "title": "Body systems: skeleton, muscles and breathing",
    "summary": "How the skeleton and muscles work together to support and move the body, and how the lungs take in oxygen and remove carbon dioxide.",
    "sections": [
      {
        "title": "The skeleton and joints",
        "body": "An adult skeleton has about **206 bones**. It has four main jobs:\n\n1. **Support**: holds the body up and gives it shape.\n2. **Protection**: the skull protects the brain; the ribs protect the heart and lungs.\n3. **Movement**: muscles pull on bones.\n4. **Making blood cells**: in the **bone marrow** of some bones.\n\nBones meet at **joints**:\n\n| Joint | Movement | Example |\n|---|---|---|\n| **Hinge** | backwards and forwards, like a door | elbow, knee |\n| **Ball and socket** | in almost every direction | shoulder, hip |\n| **Fixed** | no movement | skull |\n\n**Cartilage** covers the ends of bones so they do not rub, and **ligaments** hold bones together at a joint."
      },
      {
        "title": "Muscles work in pairs",
        "body": "Muscles are joined to bones by **tendons**. A muscle can only **pull** (contract); it cannot push. So muscles work in **antagonistic pairs**: when one contracts, the other relaxes.\n\n**The arm:**\n\n- To **bend** the elbow, the **biceps contracts** and the **triceps relaxes**.\n- To **straighten** the arm, the **triceps contracts** and the **biceps relaxes**.\n\nThe same idea works at the knee with the muscles at the front and back of the thigh. Regular exercise makes muscles stronger and keeps joints moving well.\n\n**Three kinds of muscle:**\n\n- **skeletal muscle**: moves bones; you control it\n- **heart muscle**: pumps blood without ever tiring\n- **smooth muscle**: in the gut and blood vessels; works without you thinking\n\n**Keeping bones and muscles healthy:** eat foods with **calcium** (milk, yoghurt, small fish with bones) and **protein** (lentils, eggs, fish), stay active, and warm up before sport to avoid strains."
      },
      {
        "title": "Breathing and gas exchange",
        "body": "Air travels down the **trachea** (windpipe), into two **bronchi**, then smaller **bronchioles**, and ends in millions of tiny air sacs called **alveoli**.\n\n**Breathing in:** the **diaphragm contracts** and flattens, the **intercostal muscles** pull the ribs **up and out**. The chest gets bigger, the pressure falls and air rushes in. Breathing out is the reverse.\n\n**Gas exchange** happens in the alveoli: **oxygen diffuses** into the blood and **carbon dioxide diffuses** out. Alveoli are good at this because they have thin walls, a huge surface area and a rich blood supply.\n\n| Gas | Air breathed in | Air breathed out |\n|---|---|---|\n| Oxygen | about 21 % | about 16 % |\n| Carbon dioxide | about 0.04 % | about 4 % |\n\n**Smoking** damages the alveoli and the tiny hairs that clean the airways."
      },
      {
        "title": "Breathing is not respiration",
        "body": "Two words are often confused:\n\n- **Breathing** (ventilation) is the **movement of air** into and out of the lungs. It is done by muscles.\n- **Respiration** is a **chemical reaction** in every living cell that releases energy from food.\n\n**Aerobic respiration** (with oxygen):\n\n**glucose + oxygen → carbon dioxide + water** (+ energy released)\n\nBreathing supplies the oxygen and removes the carbon dioxide that respiration makes. The blood carries the oxygen from the alveoli to the cells, including muscle cells.\n\n**Exercise:** during a run, muscles contract more often and need more energy, so cells respire faster. To supply more oxygen and remove more carbon dioxide:\n\n- the **breathing rate** goes up (more breaths per minute),\n- each breath gets **deeper**,\n- the **heart beats faster**, so blood moves faster.\n\nA fit person's breathing and heart rate return to normal more quickly after exercise (the **recovery time** is shorter).\n\n**Smoking and health:** tar coats the alveoli and causes lung disease and cancer; carbon monoxide takes the place of oxygen in the blood; nicotine is addictive. Damaged cilia cannot sweep out mucus, so smokers often cough. **Asthma** makes the bronchioles narrow, so breathing is difficult."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Breathing rate.** Kevin counts 9 breaths in 30 seconds at rest. After running he counts 18 breaths in 30 seconds.\n\n- At rest: 9 × 2 = **18 breaths per minute**.\n- After running: 18 × 2 = **36 breaths per minute**.\n- Increase: 36 − 18 = **18 breaths per minute**: his breathing rate doubled.\n- Reason: his muscles respired faster and needed more oxygen.\n\n**Example 2: Reading the gas table.** By how much does the oxygen fall between air breathed in and air breathed out? 21 % − 16 % = **5 percentage points**. Carbon dioxide rises from 0.04 % to 4 %, which is **100 times** more (4 ÷ 0.04 = 100).\n\n**Example 3: Explain a joint.** \"Why does the knee need cartilage and ligaments?\" Model answer: *Cartilage is smooth and covers the ends of the bones so they do not rub and wear away. Ligaments are strong and hold the bones together so the joint does not come apart.*\n\n**Example 4: Antagonistic muscles.** \"What happens when Ravi straightens his leg to kick a ball?\" The muscle at the **front** of the thigh contracts and pulls on the lower leg; the muscle at the **back** relaxes. To bend the knee again, the back muscle contracts and the front one relaxes."
      },
      {
        "title": "Common mistakes",
        "body": "- **\"Muscles push bones.\"** Muscles can only pull (contract). That is why they work in pairs.\n- **Mixing up tendons and ligaments.** **T**endons join muscle **t**o bone; **l**igaments **l**ink bone to bone.\n- **Thinking breathing and respiration are the same.** Breathing moves air; respiration releases energy in cells.\n- **\"Breathed-out air has no oxygen.\"** It still has about 16 % oxygen (that is why rescue breaths work).\n- **Saying the diaphragm moves up when you breathe in.** It contracts and **flattens** (moves down); it domes up when you breathe out.\n- **Forgetting the pressure step.** Air enters because the chest volume increases, so the pressure inside falls below the air pressure outside."
      }
    ],
    "facts": [
      {
        "name": "Functions of the skeleton",
        "note": "Support, protection, movement and making blood cells."
      },
      {
        "name": "Antagonistic muscles",
        "note": "Muscles can only pull, so they work in pairs: one contracts while the other relaxes (biceps and triceps)."
      },
      {
        "name": "Breathing in",
        "note": "Diaphragm contracts and flattens, ribs move up and out, chest volume increases, air enters."
      },
      {
        "name": "Gas exchange",
        "note": "In the alveoli oxygen diffuses into the blood and carbon dioxide diffuses out."
      },
      {
        "name": "Aerobic respiration",
        "note": "glucose + oxygen → carbon dioxide + water (+ energy released); happens in the mitochondria of every cell."
      },
      {
        "name": "Tendons and ligaments",
        "note": "Tendons join muscle to bone; ligaments join bone to bone at a joint."
      },
      {
        "name": "Effect of exercise",
        "note": "Breathing rate, breathing depth and heart rate all increase to bring more oxygen to the muscles."
      }
    ],
    "quiz": [
      {
        "q": "Which joint lets the arm move in almost every direction at the shoulder?",
        "options": [
          "Hinge joint",
          "Ball and socket joint",
          "Fixed joint",
          "Cartilage joint"
        ],
        "answer": 1,
        "why": "The rounded end of one bone fits into a cup, allowing movement in many directions."
      },
      {
        "q": "When you bend your elbow, the biceps…",
        "options": [
          "relaxes",
          "pushes the arm",
          "contracts",
          "turns into a tendon"
        ],
        "answer": 2,
        "why": "Bending the arm needs the biceps to contract and pull the forearm up."
      },
      {
        "q": "Where does gas exchange take place in the lungs?",
        "options": [
          "The trachea",
          "The bronchi",
          "The diaphragm",
          "The alveoli"
        ],
        "answer": 3,
        "why": "The thin-walled alveoli are where oxygen and carbon dioxide pass in and out of the blood."
      },
      {
        "q": "What happens to the diaphragm when you breathe in?",
        "options": [
          "It contracts and flattens",
          "It relaxes and domes upwards",
          "It stays still",
          "It fills with air"
        ],
        "answer": 0,
        "why": "A contracting, flattening diaphragm makes the chest bigger so air flows in."
      },
      {
        "q": "What joins one bone to another at a joint?",
        "options": [
          "Ligament",
          "Tendon",
          "Cartilage",
          "Bone marrow"
        ],
        "answer": 0,
        "why": "Ligaments link bone to bone; tendons join muscle to bone."
      },
      {
        "q": "Which is the word equation for aerobic respiration?",
        "options": [
          "carbon dioxide + water → glucose + oxygen",
          "glucose + oxygen → carbon dioxide + water",
          "oxygen + water → glucose + carbon dioxide",
          "glucose → oxygen + water"
        ],
        "answer": 1,
        "why": "Respiration uses glucose and oxygen and releases carbon dioxide and water."
      },
      {
        "q": "Anil takes 12 breaths in 30 seconds. What is his breathing rate per minute?",
        "options": [
          "12",
          "6",
          "24",
          "42"
        ],
        "answer": 2,
        "why": "There are two 30-second periods in a minute: 12 × 2 = 24."
      },
      {
        "q": "Why does breathing rate increase during exercise?",
        "options": [
          "The lungs get bigger",
          "The heart stops for a moment",
          "There is less air outside",
          "Muscles respire faster and need more oxygen"
        ],
        "answer": 3,
        "why": "Faster respiration needs more oxygen and makes more carbon dioxide to remove."
      },
      {
        "q": "Which substance in cigarette smoke reduces the blood's ability to carry oxygen?",
        "options": [
          "Carbon monoxide",
          "Nicotine",
          "Tar",
          "Water vapour"
        ],
        "answer": 0,
        "why": "Carbon monoxide takes the place of oxygen in red blood cells."
      },
      {
        "q": "Where in the body are blood cells made?",
        "options": [
          "In the cartilage",
          "In the bone marrow",
          "In the alveoli",
          "In the tendons"
        ],
        "answer": 1,
        "why": "Bone marrow inside some bones makes blood cells."
      }
    ],
    "written": {
      "prompt": "(a) Explain why muscles must work in pairs, using the biceps and triceps as an example. (b) Describe what happens in the chest when Priya breathes in, and explain why air enters her lungs.",
      "outline": "(a) Muscles can only pull/contract, not push (1); biceps contracts to bend the arm while triceps relaxes (1); triceps contracts to straighten it while biceps relaxes (1); called an antagonistic pair (1). (b) Diaphragm contracts and flattens (1); intercostal muscles move ribs up and out (1); chest volume increases so pressure inside falls (1); air from outside, at higher pressure, flows in (1)."
    },
    "cards": [
      [
        "Four jobs of the skeleton?",
        "Support, protection, movement, making blood cells."
      ],
      [
        "What joins muscle to bone?",
        "A tendon."
      ],
      [
        "Name the air sacs where gas exchange happens.",
        "Alveoli."
      ],
      [
        "Roughly how much carbon dioxide is in breathed-out air?",
        "About 4 % (compared with 0.04 % breathed in)."
      ],
      [
        "Breathing vs respiration?",
        "Breathing moves air in and out; respiration releases energy from food in cells."
      ],
      [
        "What joins bone to bone?",
        "Ligaments."
      ],
      [
        "Three effects of exercise on the body?",
        "Faster breathing, deeper breathing, faster heart rate."
      ],
      [
        "What does cartilage do?",
        "Covers bone ends so they do not rub."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the four functions of the skeleton. (b) Name one hinge joint and one ball-and-socket joint, and describe how they move differently.",
        "outline": "(a) Support, protection, movement, making blood cells (1 each = 4). (b) Hinge: elbow or knee (1); ball and socket: shoulder or hip (1); hinge moves backwards and forwards in one direction, ball and socket moves in almost every direction / rotates (2). Total 8."
      },
      {
        "prompt": "Sarah measured her breathing rate before and after exercise. At rest she counted 8 breaths in 30 s. After 2 minutes of skipping she counted 20 breaths in 30 s. (a) Calculate her breathing rate per minute before and after. (b) By how many breaths per minute did it increase? (c) Explain why her body needs this change. Use the word respiration. (d) Suggest why a fitter person's breathing returns to normal faster.",
        "outline": "(a) 8 × 2 = 16 per minute (1); 20 × 2 = 40 per minute (1). (b) 40 − 16 = 24 per minute (1). (c) Muscles contract more so need more energy (1); energy comes from respiration (1), which needs oxygen (1) and produces carbon dioxide that must be removed (1). (d) Stronger heart and lungs deliver oxygen faster / more efficient, so recovers quicker (1). Total 8."
      }
    ]
  },
  {
    "id": "reproduction-plants",
    "grade": 7,
    "title": "Flowers, pollination and seeds",
    "summary": "The parts of a flower, how pollen is carried from flower to flower, how seeds and fruits form, and how seeds are spread and grow.",
    "sections": [
      {
        "title": "Parts of a flower",
        "body": "A flower is the part of a plant used for **sexual reproduction**.\n\n| Part | Job |\n|---|---|\n| **Sepal** | protects the flower when it is a bud |\n| **Petal** | often brightly coloured and scented to attract insects |\n| **Stamen** (male) | made of the **anther**, which makes **pollen**, on a stalk called the **filament** |\n| **Carpel** (female) | made of the **stigma** (sticky top that catches pollen), the **style** and the **ovary**, which holds the **ovules** |\n\nPollen carries the **male sex cell**; each ovule contains a **female sex cell**."
      },
      {
        "title": "Pollination and fertilisation",
        "body": "**Pollination** is the transfer of pollen from an anther to a stigma.\n\n| Insect-pollinated flowers | Wind-pollinated flowers |\n|---|---|\n| large, bright petals and scent, nectar | small, dull petals, no scent |\n| sticky or spiky pollen | light, smooth pollen in huge amounts |\n| anthers and stigma inside the flower | anthers and feathery stigmas hang outside |\n| e.g. hibiscus | e.g. grasses, maize, sugar cane |\n\nAfter pollination a **pollen tube** grows down the style to an ovule. The male nucleus joins the female nucleus: this is **fertilisation**. Then the **ovule becomes a seed** and the **ovary becomes the fruit**. That is why a mango or a litchi has a seed inside."
      },
      {
        "title": "Seed dispersal and germination",
        "body": "Plants spread their seeds (**dispersal**) so the young plants do not compete with the parent for light, water and minerals.\n\n- **Wind**: light seeds with wings or parachutes (dandelion).\n- **Animals**: juicy fruits are eaten and the seeds pass out in droppings; hooked seeds stick to fur.\n- **Water**: the coconut floats and can cross the sea.\n- **Explosion**: pods dry, split and throw the seeds out (beans, peas).\n\n**Germination** is when a seed starts to grow. It needs **water**, **warmth** and **oxygen**. Light is **not** needed to germinate, because the seed uses its own food store until the first leaves open."
      },
      {
        "title": "Inside a seed and how it grows",
        "body": "A seed is a tiny plant in a protective case with its own food supply.\n\n| Part | Job |\n|---|---|\n| **Testa** (seed coat) | tough outer layer that protects the seed |\n| **Micropyle** | small hole in the testa where **water** enters |\n| **Cotyledons** | seed leaves that **store food** (starch) for the young plant; a bean has two |\n| **Embryo** | the young plant: the **radicle** (first root) and the **plumule** (first shoot) |\n\n**Germination step by step (a bean):**\n\n1. The seed takes in **water** through the micropyle and swells; the testa splits.\n2. The food in the cotyledons is used for **respiration**, which needs **oxygen** and goes faster when **warm**.\n3. The **radicle** grows **down** first and anchors the seedling.\n4. The **plumule** grows **up** towards the light.\n5. When the first green leaves open, the plant can **photosynthesise** and make its own food.\n\n**Why oxygen?** The seed respires to release energy from its stored food. A seed under water or in tightly packed, waterlogged soil does not get enough oxygen and often fails to germinate.\n\n**Asexual reproduction:** some plants also make new plants without flowers or seeds. **Sugar cane** is planted from pieces of stem (cuttings) and new plants also grow from the stumps left after harvest. Potatoes grow from tubers and strawberries from runners. The new plants are identical to the parent."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Germination experiment.** Seeds in four tubes: A (dry cotton wool, warm), B (wet cotton wool, warm), C (wet cotton wool, in a fridge at 4 °C), D (seeds covered by boiled, cooled water with a layer of oil on top, warm).\n\n- A: no water → **no germination**.\n- B: water, warmth and oxygen → **germinates**.\n- C: too cold → **no germination** (or very slow).\n- D: boiling removed dissolved oxygen and the oil stops more entering → **no germination**.\n- Conclusion: seeds need **water, warmth and oxygen**. B is the **control**.\n\n**Example 2: Classify a flower.** A flower has long dangling anthers, feathery stigmas and no scent. Answer: **wind-pollinated**, because pollen must blow out of the anthers and be caught by the large, feathery stigmas; no scent or bright petals are needed as there are no insects to attract.\n\n**Example 3: From flower to fruit.** \"Match each flower part to what it becomes.\" Ovule → **seed**; ovary wall → **fruit**; petals, stamens → **wither and fall off**.\n\n**Example 4: Germination percentage.** 25 seeds were planted and 20 germinated. Percentage = 20 ÷ 25 × 100 = **80 %**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up pollination and fertilisation.** Pollination moves pollen to the stigma; fertilisation is when the nuclei join inside the ovule.\n- **\"Seeds need light to germinate.\"** They do not: they use stored food. Light is needed later for photosynthesis.\n- **\"The ovary becomes the seed.\"** The **ovule** becomes the seed; the **ovary** becomes the fruit.\n- **Saying the stigma makes pollen.** The anther makes pollen; the stigma receives it.\n- **Forgetting oxygen** in a list of conditions for germination.\n- **Thinking dispersal and pollination are the same.** Pollination moves pollen; dispersal moves seeds away from the parent."
      }
    ],
    "facts": [
      {
        "name": "Pollination",
        "note": "The transfer of pollen from an anther to a stigma, by insects, wind or other animals."
      },
      {
        "name": "Fertilisation",
        "note": "The male nucleus from the pollen joins the female nucleus in the ovule."
      },
      {
        "name": "After fertilisation",
        "note": "The ovule becomes a seed and the ovary becomes the fruit."
      },
      {
        "name": "Germination needs",
        "note": "Water, warmth and oxygen (not light)."
      },
      {
        "name": "Parts of a seed",
        "note": "Testa (protects), micropyle (water enters), cotyledons (food store), embryo with radicle (root) and plumule (shoot)."
      },
      {
        "name": "Seed dispersal",
        "note": "Spreading seeds away from the parent by wind, animals, water or explosion, to reduce competition."
      },
      {
        "name": "Insect vs wind pollination",
        "note": "Insect flowers: bright petals, scent, nectar, sticky pollen. Wind flowers: dull, no scent, light pollen, feathery stigmas outside."
      }
    ],
    "quiz": [
      {
        "q": "Which part of the flower makes pollen?",
        "options": [
          "Stigma",
          "Ovary",
          "Anther",
          "Sepal"
        ],
        "answer": 2,
        "why": "The anther, at the top of the stamen, produces pollen."
      },
      {
        "q": "Which feature suggests a flower is wind-pollinated?",
        "options": [
          "Bright petals",
          "Strong scent",
          "Sticky pollen",
          "Feathery stigmas hanging outside"
        ],
        "answer": 3,
        "why": "Feathery stigmas outside the flower catch pollen blowing in the wind."
      },
      {
        "q": "After fertilisation, the ovary becomes the…",
        "options": [
          "fruit",
          "seed",
          "petal",
          "pollen tube"
        ],
        "answer": 0,
        "why": "The ovary swells to form the fruit around the seeds."
      },
      {
        "q": "Which is NOT needed for a seed to germinate?",
        "options": [
          "Water",
          "Light",
          "Warmth",
          "Oxygen"
        ],
        "answer": 1,
        "why": "The seed has its own food store, so it can germinate in the dark."
      },
      {
        "q": "Which part of the seed grows out first and becomes the root?",
        "options": [
          "Plumule",
          "Testa",
          "Radicle",
          "Cotyledon"
        ],
        "answer": 2,
        "why": "The radicle grows down first to anchor the seedling and take in water."
      },
      {
        "q": "What is the job of the cotyledons?",
        "options": [
          "Make pollen",
          "Let water in",
          "Attract insects",
          "Store food for the young plant"
        ],
        "answer": 3,
        "why": "Cotyledons are seed leaves packed with stored food."
      },
      {
        "q": "Why do petals of insect-pollinated flowers tend to be bright and scented?",
        "options": [
          "To attract insects",
          "To catch wind-blown pollen",
          "To store food for the seed",
          "To protect the bud"
        ],
        "answer": 0,
        "why": "Colour and scent bring insects, which carry pollen between flowers."
      },
      {
        "q": "30 seeds are planted and 24 germinate. What percentage germinated?",
        "options": [
          "24 %",
          "80 %",
          "60 %",
          "75 %"
        ],
        "answer": 1,
        "why": "24 ÷ 30 × 100 = 80 %."
      },
      {
        "q": "Why is it useful for a plant to disperse its seeds far away?",
        "options": [
          "So the parent plant gets more sunlight",
          "So seeds can be pollinated",
          "So seedlings do not compete with the parent for light, water and minerals",
          "So the fruit ripens faster"
        ],
        "answer": 2,
        "why": "Spreading out reduces competition for resources."
      },
      {
        "q": "How is sugar cane usually planted in Mauritius?",
        "options": [
          "From seeds blown by the wind",
          "From coconuts floating in the sea",
          "From spores",
          "From pieces of stem (cuttings)"
        ],
        "answer": 3,
        "why": "Sugar cane is grown by asexual reproduction from stem cuttings."
      }
    ],
    "written": {
      "prompt": "Leena plants bean seeds in four pots: A (watered, warm, dark), B (dry, warm, light), C (watered, in a fridge, light), D (watered, warm, light). (a) In which pots will the seeds germinate? Explain. (b) Explain the difference between pollination and fertilisation.",
      "outline": "(a) A and D germinate (1); they have water, warmth and oxygen (1); B has no water and C is too cold (1); A shows light is not needed (1). (b) Pollination: transfer of pollen from anther to stigma (1); fertilisation: pollen tube grows to the ovule and the male nucleus joins the female nucleus (1); pollination comes first (1)."
    },
    "cards": [
      [
        "Male part of a flower?",
        "Stamen: anther and filament."
      ],
      [
        "Female part of a flower?",
        "Carpel: stigma, style and ovary."
      ],
      [
        "What does the ovule become?",
        "A seed."
      ],
      [
        "How is the coconut dispersed?",
        "By water: it floats."
      ],
      [
        "What is the radicle?",
        "The first root of the embryo."
      ],
      [
        "What is the plumule?",
        "The first shoot of the embryo."
      ],
      [
        "Where does water enter a seed?",
        "Through the micropyle."
      ],
      [
        "Pollination vs fertilisation?",
        "Pollination: pollen to stigma. Fertilisation: male and female nuclei join in the ovule."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the male and female parts of a flower and the parts that make up each. (b) Give two ways seeds can be dispersed, with one example plant for each.",
        "outline": "(a) Stamen (1) = anther + filament (1); carpel (1) = stigma, style, ovary (1). (b) Any two methods with matching example (1 each method, 1 each example): wind (dandelion), animals (mango, litchi, hooked seeds), water (coconut), explosion (beans, peas). Total 8."
      },
      {
        "prompt": "Describe the full story from a bee visiting a hibiscus flower to a new seedling growing in the soil. Use these words in your answer: anther, stigma, pollen tube, ovule, ovary, dispersal, germination, radicle.",
        "outline": "Bee collects nectar, pollen from anther sticks to it (1); pollen rubbed onto stigma of another flower = pollination (1); pollen tube grows down style to ovule (1); male nucleus joins female nucleus = fertilisation (1); ovule becomes seed, ovary becomes fruit (1); seed is dispersed away from parent (1); seed takes in water, needs warmth and oxygen = germination (1); radicle grows down first, then plumule up (1). Correct use of all eight words for full marks. Total 8."
      }
    ]
  },
  {
    "id": "particles",
    "grade": 7,
    "title": "The particle model of matter",
    "summary": "How the arrangement and movement of tiny particles explains solids, liquids and gases, changes of state and diffusion.",
    "sections": [
      {
        "title": "Solids, liquids and gases",
        "body": "All matter is made of tiny **particles** that are always moving. The **particle model** explains the properties of the three states.\n\n| | Solid | Liquid | Gas |\n|---|---|---|---|\n| Arrangement | closely packed in a **regular** pattern | close together, **random** | far apart, random |\n| Movement | **vibrate** on the spot | slide past each other | move **fast** in all directions |\n| Shape | fixed | takes the shape of the container | fills the container |\n| Compress? | no | hardly | **yes**, easily |\n\nA gas can be squashed because there is a lot of **empty space** between its particles. A gas presses on the walls of its container because its particles keep **hitting** them: this is **gas pressure**."
      },
      {
        "title": "Changes of state",
        "body": "Heating gives particles more **energy**, so they move faster.\n\n- **Melting** (solid → liquid): at the **melting point** particles break free of their fixed positions. Ice melts at **0 °C**.\n- **Boiling** (liquid → gas): at the **boiling point** bubbles of gas form all through the liquid. Pure water boils at **100 °C** at sea level.\n- **Evaporation**: liquid turns to gas **at the surface**, at any temperature. Washing dries on a line in Port Louis without boiling.\n- **Condensing** (gas → liquid) and **freezing** (liquid → solid) happen when particles lose energy.\n\nIn every change of state the particles themselves **do not change**: only their arrangement and movement do. The **mass stays the same**.\n\n**Expansion:** when heated, particles move more and take up more space, so most things expand. This is why gaps are left between railway or Metro Express rails and bridge sections."
      },
      {
        "title": "Diffusion",
        "body": "**Diffusion** is the spreading out of particles from where there are **many** of them to where there are **fewer**, because they move randomly.\n\n- The smell of dholl puri frying reaches the next room.\n- A drop of food colouring slowly spreads through a glass of water.\n\nDiffusion is **fastest in gases** (particles move fastest and have space) and slower in liquids. It is faster when it is **hotter**, because particles move faster.\n\n**Diffusion in living things:** oxygen diffuses from the alveoli into the blood, and carbon dioxide diffuses out. Dissolved food diffuses from the gut into the blood. Diffusion does not happen in solids, because their particles cannot move from place to place.\n\n**Explaining with particles:** always say that the particles **move randomly** and **spread out** from where they are **more concentrated** to where they are **less concentrated**, until they are evenly mixed."
      },
      {
        "title": "Heating curves and sublimation",
        "body": "If you heat ice steadily and measure the temperature every minute, you get a **heating curve**.\n\n1. **Solid warming up:** the temperature rises; particles vibrate faster.\n2. **Melting (0 °C):** the temperature **stays the same** even though heating continues. The energy is used to **break the forces** holding particles in place, not to make them faster.\n3. **Liquid warming up:** the temperature rises again.\n4. **Boiling (100 °C):** the temperature stays flat again while the liquid turns to gas.\n5. **Gas warming up.**\n\nThe **flat parts** of the graph show a change of state. Cooling curves show the same thing in reverse: when a liquid freezes, its temperature stays flat at the freezing point (the same temperature as the melting point).\n\n**Sublimation:** a few substances change straight from **solid to gas** without melting, for example solid carbon dioxide (\"dry ice\") and iodine crystals.\n\n**Pure or impure?** A **pure** substance melts and boils at **fixed, sharp** temperatures. Impurities change them: salty water boils **above** 100 °C and freezes **below** 0 °C. This is how scientists check purity.\n\n**Using the particle model to explain:**\n\n| Observation | Particle explanation |\n|---|---|\n| A balloon left in the sun gets tighter | gas particles move faster, hit the rubber harder and more often |\n| A solid keeps its shape | particles are held in fixed positions by strong forces |\n| A liquid can be poured | particles are close but can slide past each other |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: State at a temperature.** Ethanol melts at −114 °C and boils at 78 °C. What state is it in at 25 °C?\n\n- 25 °C is **above** the melting point, so it is not a solid.\n- 25 °C is **below** the boiling point, so it is not a gas.\n- Answer: **liquid**.\n\n**Example 2: Reading a heating curve.** A substance is heated. The temperature rises to 44 °C, stays at 44 °C for 3 minutes, then rises again. What is happening at 44 °C? Answer: it is **melting**; 44 °C is its melting point, and the energy is breaking the forces between particles.\n\n**Example 3: Explain condensation.** \"Why do drops of water form on the outside of a cold glass of alouda?\" Model answer: *Water vapour particles in the air hit the cold glass and lose energy. They slow down and come close together, so the gas condenses into liquid water on the glass.*\n\n**Example 4: Diffusion experiment.** A crystal of purple potassium manganate(VII) is placed in a beaker of cold water and another in hot water. Prediction: the colour spreads **faster in the hot water**, because the particles have more energy, move faster and spread out from high to low concentration more quickly."
      },
      {
        "title": "Common mistakes",
        "body": "- **\"The particles melt\" or \"the particles expand\".** The particles never change size or melt; only their **spacing and movement** change.\n- **Saying particles in a solid do not move.** They **vibrate** on the spot.\n- **Thinking evaporation only happens at 100 °C.** Evaporation happens at any temperature, at the surface; boiling happens at the boiling point, throughout the liquid.\n- **\"Steam is the white cloud from a kettle.\"** True steam is invisible; the white cloud is tiny drops of water that have already condensed.\n- **Forgetting that temperature stays constant** during melting and boiling.\n- **Describing diffusion without saying \"from high to low concentration\".**"
      }
    ],
    "facts": [
      {
        "name": "Solid particles",
        "note": "Closely packed in a regular pattern, vibrating on the spot."
      },
      {
        "name": "Gas particles",
        "note": "Far apart, moving fast and randomly; gases can be compressed."
      },
      {
        "name": "Melting and boiling points of water",
        "note": "Ice melts at 0 °C; pure water boils at 100 °C at sea level."
      },
      {
        "name": "Diffusion",
        "note": "Particles spreading from a high concentration to a low concentration by random movement."
      },
      {
        "name": "Heating curve",
        "note": "Temperature stays constant during melting and boiling because energy breaks forces between particles."
      },
      {
        "name": "Sublimation",
        "note": "A change straight from solid to gas, e.g. dry ice (solid carbon dioxide)."
      },
      {
        "name": "Purity test",
        "note": "A pure substance has a sharp, fixed melting and boiling point; impurities change them."
      }
    ],
    "quiz": [
      {
        "q": "Why can a gas be compressed but a solid cannot?",
        "options": [
          "Gas particles are smaller",
          "Gas particles have large spaces between them",
          "Solid particles do not move",
          "Gases have no mass"
        ],
        "answer": 1,
        "why": "There is lots of empty space between gas particles, so they can be pushed closer."
      },
      {
        "q": "What happens to the particles when ice melts?",
        "options": [
          "They get bigger",
          "They turn into new particles",
          "They lose mass",
          "They break free from fixed positions"
        ],
        "answer": 3,
        "why": "Melting only changes the arrangement and movement of the same particles."
      },
      {
        "q": "In which state is diffusion fastest?",
        "options": [
          "Gas",
          "Liquid",
          "Solid",
          "It is the same in all"
        ],
        "answer": 0,
        "why": "Gas particles move fastest and have the most space."
      },
      {
        "q": "Evaporation differs from boiling because evaporation…",
        "options": [
          "only happens at 100 °C",
          "makes bubbles in the liquid",
          "happens at the surface at any temperature",
          "turns gas into liquid"
        ],
        "answer": 2,
        "why": "Evaporation happens only at the surface and below the boiling point."
      },
      {
        "q": "Why does the temperature stay at 0 °C while ice is melting?",
        "options": [
          "The energy is used to break the forces between particles",
          "The thermometer stops working",
          "Heat cannot reach the ice",
          "The particles stop moving"
        ],
        "answer": 0,
        "why": "During a change of state, energy separates particles instead of raising the temperature."
      },
      {
        "q": "A substance melts at 801 °C and boils at 1 413 °C. What state is it at room temperature (25 °C)?",
        "options": [
          "Liquid",
          "Solid",
          "Gas",
          "Plasma"
        ],
        "answer": 1,
        "why": "25 °C is below its melting point, so it is still solid."
      },
      {
        "q": "What is sublimation?",
        "options": [
          "Gas changing to liquid",
          "Liquid changing to solid",
          "Solid changing directly to gas",
          "Liquid changing to gas at the surface"
        ],
        "answer": 2,
        "why": "Sublimation skips the liquid state."
      },
      {
        "q": "Salty sea water boils at…",
        "options": [
          "exactly 100 °C",
          "below 100 °C",
          "0 °C",
          "slightly above 100 °C"
        ],
        "answer": 3,
        "why": "Impurities such as dissolved salt raise the boiling point."
      },
      {
        "q": "A balloon gets bigger in the hot sun because the gas particles…",
        "options": [
          "move faster and hit the rubber harder and more often",
          "get bigger",
          "turn into liquid",
          "become heavier"
        ],
        "answer": 0,
        "why": "Faster particles collide more often and harder, raising the pressure."
      },
      {
        "q": "Which change of state gives the drops of water on a cold can?",
        "options": [
          "Melting",
          "Condensing",
          "Evaporating",
          "Sublimation"
        ],
        "answer": 1,
        "why": "Water vapour in the air cools on the can and turns back into liquid."
      }
    ],
    "written": {
      "prompt": "Zoé hangs wet washing outside on a sunny, windy day. (a) Use the particle model to explain how the washing dries. (b) Explain why it dries faster on a hot day than on a cool day. (c) Explain why you can smell perfume across a room.",
      "outline": "(a) Water particles at the surface gain enough energy to escape into the air (1); this is evaporation, happening below 100 °C (1). (b) Higher temperature gives particles more energy (1), so more escape each second (1). (c) Perfume evaporates; its particles move randomly (1) and spread from high to low concentration: diffusion (1)."
    },
    "cards": [
      [
        "How do particles in a solid move?",
        "They vibrate on the spot."
      ],
      [
        "Liquid to gas at the surface, below boiling point?",
        "Evaporation."
      ],
      [
        "What causes gas pressure?",
        "Particles hitting the walls of the container."
      ],
      [
        "Does mass change when water freezes?",
        "No: the same particles, just arranged differently."
      ],
      [
        "What does a flat part of a heating curve show?",
        "A change of state (melting or boiling)."
      ],
      [
        "What is sublimation?",
        "Solid to gas without becoming liquid."
      ],
      [
        "How can you tell if a substance is pure?",
        "It has a sharp, fixed melting and boiling point."
      ],
      [
        "Is steam visible?",
        "No; the white cloud is condensed water droplets."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the change of state in each case: (i) ice cream dripping on a hot day, (ii) a puddle disappearing, (iii) water drops forming on a bathroom mirror. (b) Draw particle diagrams (boxes with circles) for a solid, a liquid and a gas.",
        "outline": "(a)(i) melting (1); (ii) evaporation (1); (iii) condensing (1). (b) Solid: circles touching in regular rows (1); liquid: circles mostly touching, random arrangement (1); gas: few circles far apart (1). Total 6."
      },
      {
        "prompt": "Stearic acid is heated from 20 °C to 90 °C. Its temperature rises steadily, then stays at 69 °C for 4 minutes, then rises again. (a) Sketch the heating curve and label where it is solid, melting and liquid. (b) Explain, using the particle model, why the temperature stays at 69 °C. (c) A sample of stearic acid from a shop melts between 60 °C and 66 °C. What does this tell you? Explain.",
        "outline": "(a) Axes labelled temperature (°C) and time (min) (1); rising line, flat at 69 °C, rising again (1); labels solid / melting / liquid in correct places (1). (b) Energy is still being supplied (1) but is used to overcome forces between particles (1) so particles break free from fixed positions rather than moving faster (1). (c) It is impure (1) because a pure substance melts at a sharp, fixed temperature; impurities lower the melting point and spread it over a range (1). Total 8."
      }
    ]
  },
  {
    "id": "mixtures",
    "grade": 7,
    "title": "Mixtures and separating them",
    "summary": "What pure substances, mixtures and solutions are, and the methods used to separate mixtures, from filtering to chromatography.",
    "sections": [
      {
        "title": "Pure substances, mixtures and solutions",
        "body": "A **pure substance** contains only one kind of material (pure water, pure salt). A **mixture** contains two or more substances that are **not chemically joined**, so they can be separated again.\n\nWhen sugar dissolves in tea it makes a **solution**:\n\n- **solute**: the substance that dissolves (sugar)\n- **solvent**: the liquid it dissolves in (water)\n- **solution**: the clear mixture of the two\n\nA substance that dissolves is **soluble**; one that does not, like sand, is **insoluble**. When no more solute will dissolve, the solution is **saturated**. Most solids dissolve better in **hot** water.\n\nMass is conserved: 200 g of water + 10 g of sugar makes **210 g** of solution. The sugar has not disappeared."
      },
      {
        "title": "Separating mixtures",
        "body": "| Method | Separates | Example |\n|---|---|---|\n| **Sieving** | big solid bits from small ones | stones from sand |\n| **Magnet** | magnetic metals (iron) from others | iron filings from sulfur |\n| **Filtration** | an **insoluble** solid from a liquid | sand from water; the sand is the **residue**, the water the **filtrate** |\n| **Evaporation / crystallisation** | a **dissolved** solid from its solution | salt from sea water |\n| **Distillation** | a **liquid** from a solution | pure water from salty water |\n| **Chromatography** | different **dyes** in an ink | colours in a felt-tip pen |\n\nIn Mauritius, **sea salt** is made in salt pans, for example at **Tamarin**: sea water is let into shallow pools and the Sun's heat evaporates the water, leaving salt crystals. Sugar factories also **crystallise** sugar from boiled cane juice.\n\n**Distillation:** the solution is boiled, the steam is cooled in a **condenser** and drips out as pure water; the salt stays behind."
      },
      {
        "title": "Dissolving and solubility",
        "body": "**Solubility** is how much of a solute dissolves in a fixed amount of solvent at a given temperature, often written as grams per 100 g of water.\n\n**Making a solid dissolve faster:**\n\n- **Heat** the solvent: particles move faster and collide with the solid more often.\n- **Stir** it: fresh solvent keeps reaching the solid.\n- Use **smaller pieces** (crush it): more surface is in contact with the solvent.\n\n**Particle picture:** when sugar dissolves, water particles surround the sugar particles and pull them away into the gaps between water particles. The sugar is still there (you can taste it), it is just spread out too thinly to see.\n\n**Other solvents:** some substances do not dissolve in water but do dissolve in other solvents. Nail varnish dissolves in **acetone**; oily marks dissolve in **ethanol** (alcohol). In chromatography, the solvent must dissolve the inks.\n\n**Reading a solubility table**\n\n| Temperature (°C) | Sugar that dissolves in 100 g of water (g) |\n|---|---|\n| 20 | about 200 |\n| 60 | about 290 |\n| 100 | about 480 |\n\nSolubility of most solids **increases** with temperature. If a hot saturated solution cools, the extra solid comes back out as **crystals**: this is **crystallisation**.\n\n**Pure water vs tap water:** tap water is a mixture: it contains small amounts of dissolved minerals and gases. Distilled water is pure."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Mass of a solution.** Anya dissolves 25 g of sugar in 200 g of water. Mass of solution = 25 + 200 = **225 g** (mass is conserved).\n\n**Example 2: Getting salt from rock salt.** Rock salt is salt mixed with sand and grit.\n\n1. **Crush** the rock salt so the salt can reach the water.\n2. Add **warm water** and stir: the salt dissolves; sand does not.\n3. **Filter**: the sand stays as the **residue**; salty water passes through as the **filtrate**.\n4. **Evaporate** the filtrate in an evaporating basin until crystals begin to form, then leave it to finish drying.\n\n**Example 3: Chromatography.** A black felt-tip ink gives three spots (blue, yellow and red). A suspect pen found at a crime scene gives blue and red spots at the same heights. Conclusion: the suspect ink is **not the same** as the black ink, because it is missing the yellow dye.\n\nRemember: the start line is drawn in **pencil** (ink would run) and kept **above** the solvent level (or the dyes would wash into the solvent).\n\n**Example 4: Choose a method.**\n\n| Mixture | Method | Reason |\n|---|---|---|\n| Rice and water | filtration (sieve) | rice is insoluble |\n| Pure water from muddy, salty water | filtration then distillation | remove mud, then separate water from salt |\n| Iron nails mixed with sawdust | magnet | iron is magnetic |"
      },
      {
        "title": "Common mistakes",
        "body": "- **\"The sugar disappeared.\"** It is still there, spread through the water; the mass is conserved.\n- **Mixing up \"dissolve\" and \"melt\".** Dissolving needs a solvent; melting needs heat alone.\n- **Using filtration to get salt out of water.** Dissolved salt passes through filter paper; you need evaporation.\n- **Mixing up residue and filtrate.** Residue stays in the paper; filtrate goes through.\n- **Drawing the chromatography start line in ink, or below the solvent level.**\n- **Saying evaporation gives you the water.** Evaporation keeps the solid; to keep the water you need distillation."
      }
    ],
    "facts": [
      {
        "name": "Solution",
        "note": "Solute + solvent; e.g. salt (solute) dissolved in water (solvent)."
      },
      {
        "name": "Filtration",
        "note": "Separates an insoluble solid (residue) from a liquid (filtrate)."
      },
      {
        "name": "Evaporation",
        "note": "Separates a dissolved solid from its solvent by evaporating the solvent."
      },
      {
        "name": "Distillation",
        "note": "Boils a solution and condenses the vapour to collect the pure solvent."
      },
      {
        "name": "Chromatography",
        "note": "Separates the dyes in a mixture as the solvent carries them up paper at different speeds."
      },
      {
        "name": "Solubility",
        "note": "The mass of solute that dissolves in a set amount of solvent (often per 100 g water) at a given temperature."
      },
      {
        "name": "Faster dissolving",
        "note": "Heat the solvent, stir, and use smaller pieces of solute."
      },
      {
        "name": "Crystallisation",
        "note": "Solid comes out of a saturated solution as crystals as it cools or as solvent evaporates."
      }
    ],
    "quiz": [
      {
        "q": "In salty water, the salt is the…",
        "options": [
          "solvent",
          "filtrate",
          "residue",
          "solute"
        ],
        "answer": 3,
        "why": "The salt is the substance that dissolves, so it is the solute."
      },
      {
        "q": "Which method separates sand from water?",
        "options": [
          "Filtration",
          "Distillation",
          "Chromatography",
          "Using a magnet"
        ],
        "answer": 0,
        "why": "Sand is insoluble, so filter paper traps it while water passes through."
      },
      {
        "q": "Ravi dissolves 15 g of salt in 250 g of water. What is the mass of the solution?",
        "options": [
          "235 g",
          "250 g",
          "265 g",
          "15 g"
        ],
        "answer": 2,
        "why": "Mass is conserved: 250 + 15 = 265 g."
      },
      {
        "q": "Which method gives you pure drinking water from sea water?",
        "options": [
          "Filtration",
          "Distillation",
          "Sieving",
          "Chromatography"
        ],
        "answer": 1,
        "why": "Distillation boils off the water and condenses it, leaving the salt behind."
      },
      {
        "q": "Which of these will NOT make sugar dissolve faster?",
        "options": [
          "Stirring",
          "Crushing the sugar",
          "Using cold water",
          "Heating the water"
        ],
        "answer": 2,
        "why": "Cold water makes particles move slower, so dissolving is slower."
      },
      {
        "q": "Why must a chromatography start line be drawn in pencil?",
        "options": [
          "Pencil is easier to see",
          "Ink is too expensive",
          "Pencil makes the dyes move faster",
          "Pencil does not dissolve in the solvent"
        ],
        "answer": 3,
        "why": "Graphite does not dissolve, so it will not run up the paper with the dyes."
      },
      {
        "q": "Mia dissolves 30 g of salt in 120 g of water. What is the mass of the solution?",
        "options": [
          "150 g",
          "90 g",
          "120 g",
          "3 600 g"
        ],
        "answer": 0,
        "why": "Mass is conserved: 30 + 120 = 150 g."
      },
      {
        "q": "Which method separates the salt from salty water but loses the water?",
        "options": [
          "Distillation",
          "Evaporation",
          "Filtration",
          "Chromatography"
        ],
        "answer": 1,
        "why": "Evaporation drives the water off into the air, leaving salt behind."
      },
      {
        "q": "Which solvent removes nail varnish?",
        "options": [
          "Water",
          "Salt water",
          "Acetone",
          "Vinegar"
        ],
        "answer": 2,
        "why": "Nail varnish is insoluble in water but dissolves in acetone."
      },
      {
        "q": "A solution that can dissolve no more solute at that temperature is…",
        "options": [
          "insoluble",
          "diluted",
          "filtered",
          "saturated"
        ],
        "answer": 3,
        "why": "Saturated means it holds as much solute as it can."
      }
    ],
    "written": {
      "prompt": "Mila has a mixture of sand, salt and iron filings. Describe, step by step, how she can get dry samples of all three. Name each method and say why it works.",
      "outline": "Use a magnet to pull out the iron filings (iron is magnetic) (2). Add water and stir to dissolve the salt (1). Filter: sand stays as residue, salt solution passes through as filtrate (2). Dry the sand (1). Evaporate the water from the filtrate to leave salt crystals (2)."
    },
    "cards": [
      [
        "Solute + solvent = ?",
        "Solution."
      ],
      [
        "What is the residue in filtration?",
        "The solid left in the filter paper."
      ],
      [
        "How is Mauritian sea salt made?",
        "Sea water evaporates in shallow salt pans in the Sun."
      ],
      [
        "Which method separates ink colours?",
        "Chromatography."
      ],
      [
        "Three ways to dissolve sugar faster?",
        "Heat the water, stir, crush the sugar."
      ],
      [
        "What is solubility?",
        "How much solute dissolves in a set amount of solvent at a given temperature."
      ],
      [
        "Is tap water pure?",
        "No: it contains dissolved minerals and gases."
      ],
      [
        "What is the filtrate?",
        "The liquid that passes through the filter paper."
      ]
    ],
    "practice": [
      {
        "prompt": "Match each mixture to the best separation method: (a) peas and flour, (b) chalk and water, (c) the dyes in a sweet's coating, (d) pure water from sea water. Give a reason for each.",
        "outline": "(a) sieving: pieces of very different size (2). (b) filtration: chalk is insoluble (2). (c) chromatography: dyes travel different distances (2). (d) distillation: water boils off and is condensed, salt stays (2). Total 8."
      },
      {
        "prompt": "Kiran has 200 g of hot water at 60 °C and dissolves as much potassium nitrate as possible in it. At 60 °C, about 110 g of potassium nitrate dissolves in 100 g of water; at 20 °C, about 32 g dissolves in 100 g of water. (a) How much potassium nitrate dissolves in his 200 g of water at 60 °C? (b) He cools the solution to 20 °C. What mass of crystals forms? Show your working. (c) Use the particle model to explain why stirring helps a solid dissolve faster.",
        "outline": "(a) 110 × 2 = 220 g (2). (b) At 20 °C, 32 × 2 = 64 g stays dissolved (1); crystals = 220 − 64 = 156 g (2). (c) Stirring brings fresh solvent particles into contact with the solid / moves dissolved particles away (1), so more collisions between water and solute particles per second (1). Total 7."
      }
    ]
  },
  {
    "id": "elements-compounds",
    "grade": 7,
    "title": "Elements, compounds and simple reactions",
    "summary": "Atoms and elements, how elements join to make compounds, chemical symbols and formulae, and how to recognise and write a chemical reaction.",
    "sections": [
      {
        "title": "Atoms, elements and symbols",
        "body": "An **atom** is the smallest particle of an element. An **element** is a substance made of only **one type of atom**. There are about 118 elements, listed in the **Periodic Table**.\n\nEach element has a **symbol** of one or two letters. The first letter is always a **capital**, the second is small.\n\n| Element | Symbol | | Element | Symbol |\n|---|---|---|---|---|\n| Hydrogen | H | | Iron | **Fe** |\n| Carbon | C | | Copper | **Cu** |\n| Oxygen | O | | Sodium | **Na** |\n| Nitrogen | N | | Chlorine | Cl |\n| Magnesium | Mg | | Sulfur | S |\n\nSome symbols come from old Latin names: Fe from *ferrum* (iron), Na from *natrium* (sodium).\n\nMost elements are **metals** (shiny, conduct electricity and heat); some are **non-metals** (often dull, poor conductors; many are gases)."
      },
      {
        "title": "Compounds and formulae",
        "body": "A **compound** forms when atoms of **two or more different elements** are **chemically joined**. A group of atoms joined together is a **molecule**.\n\nA **formula** shows which atoms are in a compound and how many:\n\n- **H₂O** (water): 2 hydrogen atoms, 1 oxygen atom\n- **CO₂** (carbon dioxide): 1 carbon, 2 oxygen\n- **NaCl** (sodium chloride, table salt): 1 sodium, 1 chlorine\n\n**Compound or mixture?**\n\n| Mixture of iron and sulfur | Compound iron sulfide |\n|---|---|\n| no reaction; just stirred together | made by heating: a reaction |\n| any proportions | fixed proportions |\n| iron can be removed with a magnet | not magnetic like iron; hard to separate |\n\nA compound has **different properties** from its elements: sodium is a dangerous metal and chlorine a poisonous gas, but sodium chloride is salt we eat."
      },
      {
        "title": "Chemical reactions",
        "body": "In a **chemical reaction** new substances are made. Signs include: a **colour change**, **gas** given off (fizzing), **heat or light** given out, or a new solid forming.\n\nWe write reactions as **word equations**: **reactants → products**.\n\n- magnesium + oxygen → magnesium oxide (a bright white flame)\n- carbon + oxygen → carbon dioxide (burning charcoal)\n\nBurning in oxygen is called **combustion**.\n\n**Conservation of mass:** atoms are not made or destroyed, only rearranged. If 24 g of magnesium reacts with 16 g of oxygen, **40 g** of magnesium oxide forms.\n\nA **physical change** (melting, dissolving) makes no new substance and is easy to reverse; a **chemical change** makes a new substance and is usually hard to reverse."
      },
      {
        "title": "Reading formulae and counting atoms",
        "body": "A **formula** tells you the **type** and **number** of atoms in one particle of a substance.\n\n- The **small number after a symbol** (subscript) counts only the atom **just before it**: in H₂O there are **2 H** and **1 O**.\n- **No number** means **one** atom.\n- **Brackets:** the number outside multiplies everything inside. Ca(OH)₂ has 1 Ca, 2 O and 2 H = **5 atoms**.\n- A **big number in front** counts whole molecules: **2H₂O** means two water molecules = 4 H and 2 O.\n\n**Elements that exist as molecules:** some elements are made of pairs of the same atom joined together, e.g. oxygen **O₂**, hydrogen **H₂**, nitrogen **N₂**, chlorine **Cl₂**. They are still elements, because they contain only **one type** of atom.\n\n**Naming simple compounds:**\n\n- A metal + a non-metal: the metal's name stays, the non-metal ends in **-ide**: sodium + chlorine → sodium chlor**ide**; magnesium + oxygen → magnesium ox**ide**; iron + sulfur → iron sulf**ide**.\n- **-ate** means the compound also contains oxygen: calcium carbon**ate** = CaCO₃ (calcium, carbon and oxygen).\n\n**Common compounds to know:**\n\n| Name | Formula | Found in |\n|---|---|---|\n| Water | H₂O | everywhere |\n| Carbon dioxide | CO₂ | breathed-out air, fizzy drinks |\n| Sodium chloride | NaCl | table salt, sea salt |\n| Calcium carbonate | CaCO₃ | coral, limestone, shells, chalk |\n| Methane | CH₄ | biogas |\n\n**Metals vs non-metals:** metals are shiny, good conductors of heat and electricity, often strong and bendable; a few (iron, nickel, cobalt) are **magnetic**. Non-metals are usually dull, poor conductors and brittle when solid."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Count the atoms in CaCO₃.**\n\n- Ca: 1 calcium atom\n- C: 1 carbon atom\n- O₃: 3 oxygen atoms\n- Total: 1 + 1 + 3 = **5 atoms**, of **3 elements**.\n\n**Example 2: Count the atoms in 2CO₂.** One CO₂ has 1 C + 2 O = 3 atoms. Two molecules: 2 × 3 = **6 atoms** (2 C and 4 O).\n\n**Example 3: Element, compound or mixture?**\n\n| Substance | Answer | Reason |\n|---|---|---|\n| O₂ | element | only oxygen atoms |\n| NaCl | compound | two elements chemically joined |\n| Air | mixture | nitrogen, oxygen and others not joined |\n| Sea water | mixture | water with dissolved salts |\n\n**Example 4: Conservation of mass.** 5.6 g of iron reacts completely with sulfur to make 8.8 g of iron sulfide. Mass of sulfur = 8.8 − 5.6 = **3.2 g**.\n\n**Example 5: Word equation.** \"When charcoal burns in a barbecue, carbon joins with oxygen.\" Word equation: **carbon + oxygen → carbon dioxide**. Reactants on the left, products on the right; never use \"=\"."
      },
      {
        "title": "Common mistakes",
        "body": "- **Writing symbols with the wrong capitals**: \"CO\" is carbon monoxide, but \"Co\" is cobalt. The second letter is always small.\n- **Thinking O₂ is a compound.** It has only one type of atom, so it is an element.\n- **Applying a subscript to the whole formula.** In H₂O the 2 belongs to H only.\n- **Mixing up mixtures and compounds.** A mixture can be separated by physical methods; a compound needs a chemical reaction.\n- **Saying mass is lost when something burns.** Mass seems to change only because a gas escapes or is taken in from the air.\n- **Using \"=\" in a word equation.** Use an arrow: reactants → products."
      }
    ],
    "facts": [
      {
        "name": "Element",
        "note": "A substance made of only one type of atom; shown by a symbol such as O, Fe or Na."
      },
      {
        "name": "Compound",
        "note": "Two or more different elements chemically joined in fixed proportions; e.g. H₂O, CO₂, NaCl."
      },
      {
        "name": "Word equation",
        "note": "Reactants → products, e.g. magnesium + oxygen → magnesium oxide."
      },
      {
        "name": "Conservation of mass",
        "note": "The total mass of products equals the total mass of reactants."
      },
      {
        "name": "Molecule",
        "note": "Two or more atoms chemically joined, e.g. O₂, H₂O, CO₂."
      },
      {
        "name": "Naming compounds",
        "note": "-ide: two elements (sodium chloride). -ate: also contains oxygen (calcium carbonate, CaCO₃)."
      },
      {
        "name": "Metals",
        "note": "Shiny, good conductors of heat and electricity; iron, nickel and cobalt are magnetic."
      }
    ],
    "quiz": [
      {
        "q": "What is the symbol for iron?",
        "options": [
          "I",
          "Ir",
          "Fe",
          "In"
        ],
        "answer": 2,
        "why": "Iron's symbol Fe comes from its Latin name, ferrum."
      },
      {
        "q": "How many atoms are in one molecule of CO₂?",
        "options": [
          "2",
          "3",
          "1",
          "4"
        ],
        "answer": 1,
        "why": "One carbon atom and two oxygen atoms make 3 atoms."
      },
      {
        "q": "Which of these is a chemical change?",
        "options": [
          "Ice melting",
          "Sugar dissolving",
          "Water boiling",
          "Charcoal burning"
        ],
        "answer": 3,
        "why": "Burning makes new substances such as carbon dioxide."
      },
      {
        "q": "12 g of carbon burns completely in 32 g of oxygen. What mass of carbon dioxide is made?",
        "options": [
          "44 g",
          "20 g",
          "32 g",
          "12 g"
        ],
        "answer": 0,
        "why": "Mass is conserved: 12 + 32 = 44 g."
      },
      {
        "q": "How many atoms are in one unit of CaCO₃?",
        "options": [
          "5",
          "3",
          "4",
          "6"
        ],
        "answer": 0,
        "why": "1 Ca + 1 C + 3 O = 5 atoms."
      },
      {
        "q": "Which of these is an element?",
        "options": [
          "H₂O",
          "N₂",
          "NaCl",
          "CO₂"
        ],
        "answer": 1,
        "why": "N₂ has only nitrogen atoms."
      },
      {
        "q": "What is the name of the compound formed when magnesium burns in oxygen?",
        "options": [
          "Magnesium oxygenate",
          "Magnesium carbonate",
          "Magnesium oxide",
          "Oxygen magnesium"
        ],
        "answer": 2,
        "why": "A metal and oxygen give a metal oxide."
      },
      {
        "q": "How many hydrogen atoms are shown in 3H₂O?",
        "options": [
          "2",
          "3",
          "5",
          "6"
        ],
        "answer": 3,
        "why": "Each molecule has 2 H; 3 × 2 = 6."
      },
      {
        "q": "10 g of calcium carbonate is heated and gives 5.6 g of calcium oxide and some carbon dioxide gas. What mass of carbon dioxide is made?",
        "options": [
          "4.4 g",
          "15.6 g",
          "5.6 g",
          "10 g"
        ],
        "answer": 0,
        "why": "10 − 5.6 = 4.4 g, because mass is conserved."
      },
      {
        "q": "Which property is typical of a metal?",
        "options": [
          "Dull surface",
          "Conducts electricity well",
          "Brittle when hit",
          "Usually a gas at room temperature"
        ],
        "answer": 1,
        "why": "Metals are good conductors of electricity and heat."
      }
    ],
    "written": {
      "prompt": "Jean heats a mixture of iron filings and sulfur powder. It glows red and a black solid forms. (a) Give two pieces of evidence that a chemical reaction happened. (b) Write a word equation. (c) Give two differences between the starting mixture and the product.",
      "outline": "(a) Glowing/heat and light given out (1); new black solid formed, a colour change (1). (b) iron + sulfur → iron sulfide (2). (c) Any two: the mixture can be separated with a magnet, the compound cannot; the mixture is in any proportions, the compound fixed; the compound has new properties; the elements are chemically joined in the compound (2)."
    },
    "cards": [
      [
        "Element or compound: water?",
        "Compound (H₂O): hydrogen and oxygen joined."
      ],
      [
        "Symbol for sodium?",
        "Na."
      ],
      [
        "Four signs of a chemical reaction?",
        "Colour change, gas given off, heat or light, new solid formed."
      ],
      [
        "What is conservation of mass?",
        "Mass of reactants = mass of products."
      ],
      [
        "How many atoms in Ca(OH)₂?",
        "5: 1 Ca, 2 O, 2 H."
      ],
      [
        "What does -ate mean in a name?",
        "The compound also contains oxygen."
      ],
      [
        "Formula of calcium carbonate?",
        "CaCO₃."
      ],
      [
        "Is O₂ an element or a compound?",
        "An element: only one type of atom."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the symbols for carbon, copper, sodium and chlorine. (b) For each formula say how many atoms of each element it has: (i) NH₃, (ii) H₂SO₄.",
        "outline": "(a) C, Cu, Na, Cl (1 each = 4; capitals must be correct). (b)(i) 1 N, 3 H (1). (ii) 2 H, 1 S, 4 O (2). Total 7."
      },
      {
        "prompt": "Aisha burns 2.4 g of magnesium ribbon in a crucible with a lid. (a) Write a word equation for the reaction. (b) After the reaction the crucible contents weigh 4.0 g. What mass of oxygen reacted? (c) Explain why the mass went up, even though mass is conserved. (d) Give two differences between magnesium and magnesium oxide, and explain whether this is a physical or a chemical change.",
        "outline": "(a) magnesium + oxygen → magnesium oxide (1). (b) 4.0 − 2.4 = 1.6 g (2). (c) Oxygen from the air joins with the magnesium (1); total mass of magnesium + oxygen = mass of product, so mass is conserved (1). (d) Any two: magnesium shiny grey metal vs white powder; magnesium conducts electricity, oxide does not; ribbon vs powder (2). Chemical change: new substance formed, cannot easily be reversed, light and heat given out (2). Total 9."
      }
    ]
  },
  {
    "id": "measurement-g7",
    "grade": 7,
    "title": "Measuring: units, mass, volume and density",
    "summary": "Using the right units and instruments to measure, finding volume by displacement, and calculating density to explain why things float or sink.",
    "sections": [
      {
        "title": "Units and instruments",
        "body": "Scientists use **SI units**:\n\n| Quantity | Unit | Instrument |\n|---|---|---|\n| Length | metre (m) | ruler, tape measure |\n| Mass | kilogram (kg) | balance |\n| Time | second (s) | stopwatch |\n| Temperature | degree Celsius (°C) | thermometer |\n| Volume | cubic metre (m³), also cm³ | measuring cylinder |\n\n**Prefixes:** kilo- = × 1 000, centi- = ÷ 100, milli- = ÷ 1 000. So 1 km = 1 000 m, 1 m = 100 cm, 1 kg = 1 000 g.\n\n**1 cm³ = 1 mL**, and 1 litre = 1 000 cm³.\n\nRead a measuring cylinder with your eye **level** with the bottom of the curved surface, the **meniscus**. Repeating a measurement and taking the **mean** makes results more reliable."
      },
      {
        "title": "Volume and density",
        "body": "**Volume of a regular solid:** length × width × height. A block 5 cm × 2 cm × 3 cm has a volume of **30 cm³**.\n\n**Volume of an irregular solid (displacement):** put water in a measuring cylinder, read it, lower the object in and read again. The rise is the object's volume. Water goes from 50 cm³ to 70 cm³ → volume = **20 cm³**.\n\n**Density** tells you how much mass is packed into each cm³:\n\n**density = mass ÷ volume** (g/cm³)\n\n**Example:** a stone has a mass of 54 g and a volume of 20 cm³. Density = 54 ÷ 20 = **2.7 g/cm³**.\n\nThe density of water is **1 g/cm³**. An object **less dense** than water **floats**; one **denser** than water **sinks**. Wood (about 0.6 g/cm³) floats; iron (about 7.9 g/cm³) sinks. Rearranged: mass = density × volume, and volume = mass ÷ density."
      },
      {
        "title": "Reading scales accurately",
        "body": "A measurement is only useful if it is read carefully and has the right **unit**.\n\n**Reading a scale:**\n\n1. Work out what **one small division** is worth. If the marks go 0, 10, 20 cm³ with 5 small spaces between numbers, each space is 10 ÷ 5 = **2 cm³**.\n2. Read the scale with your eye **level** with the mark. Looking from above or below gives a wrong reading called a **parallax error**.\n3. For liquids, read the **bottom of the meniscus** (for water).\n\n**Zero error:** an instrument that does not read zero when nothing is being measured. A balance showing 2 g with nothing on it reads **2 g too much**: subtract 2 g from every reading, or press **\"tare\"** to reset it to zero.\n\n**Measuring a small thing:** measure many and divide. To find the thickness of one page, measure 100 pages (say 5 mm) and divide: 5 ÷ 100 = **0.05 mm**. To time one swing of a pendulum, time 10 swings and divide by 10.\n\n**Converting units**\n\n| Change | Do |\n|---|---|\n| kg → g | × 1 000 |\n| g → kg | ÷ 1 000 |\n| m → cm | × 100 |\n| L → cm³ (mL) | × 1 000 |\n| m³ → cm³ | × 1 000 000 |\n\n**Mass and weight are different.** **Mass** is the amount of matter, in kg; it is the same everywhere. **Weight** is the pull of gravity on that mass, a **force** measured in **newtons (N)** with a **newton meter** (forcemeter). On Earth, a 1 kg mass weighs about **10 N**. On the Moon you would weigh less, but your mass would not change."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Density of a box-shaped block.** A wooden block is 10 cm × 5 cm × 4 cm and has a mass of 120 g.\n\n- Volume = 10 × 5 × 4 = **200 cm³**\n- Density = 120 ÷ 200 = **0.6 g/cm³**\n- 0.6 is less than 1, so it **floats** in water.\n\n**Example 2: Finding mass from density.** Sea water has a density of about 1.03 g/cm³. What is the mass of 500 cm³? Mass = density × volume = 1.03 × 500 = **515 g**.\n\n**Example 3: Finding volume.** A gold ring has a mass of 38.6 g; gold's density is 19.3 g/cm³. Volume = mass ÷ density = 38.6 ÷ 19.3 = **2 cm³**.\n\n**Example 4: Displacement can.** A stone is lowered into a full displacement can and 15 cm³ of water flows out into a measuring cylinder. The stone's volume is **15 cm³**. If its mass is 39 g, density = 39 ÷ 15 = **2.6 g/cm³**.\n\n**Example 5: Unit conversion.** Convert 2.5 kg to g: 2.5 × 1 000 = **2 500 g**. Convert 750 mL to litres: 750 ÷ 1 000 = **0.75 L**.\n\n**Example 6: Which floats?** Liquids also float on each other: oil (0.9 g/cm³) floats on water (1.0 g/cm³), so oil spills spread over the lagoon surface."
      },
      {
        "title": "Common mistakes",
        "body": "- **Dividing the wrong way round.** Density = mass ÷ volume, never volume ÷ mass. The triangle: **M** on top, **D** and **V** underneath.\n- **Forgetting units**, or writing \"g/cm\" instead of **g/cm³**.\n- **Reading the top of the meniscus** or reading from an angle (parallax).\n- **Mixing up mass and weight.** Mass in kg; weight is a force in newtons.\n- **Counting the scale wrongly.** Always work out the value of one small division first.\n- **Using the final water level as the object's volume.** The volume is the **rise**: final − starting level."
      }
    ],
    "facts": [
      {
        "name": "Density",
        "note": "Density = mass ÷ volume, in g/cm³ (or kg/m³)."
      },
      {
        "name": "Density of water",
        "note": "1 g/cm³: less dense objects float, denser objects sink."
      },
      {
        "name": "Displacement",
        "note": "The rise in water level when an object is submerged equals its volume."
      },
      {
        "name": "Volume units",
        "note": "1 cm³ = 1 mL; 1 litre = 1 000 cm³."
      },
      {
        "name": "Mass and weight",
        "note": "Mass is the amount of matter (kg); weight is the force of gravity on it (N). On Earth, 1 kg weighs about 10 N."
      },
      {
        "name": "Parallax error",
        "note": "A reading error from looking at a scale at an angle; keep your eye level with the mark."
      },
      {
        "name": "Zero error",
        "note": "When an instrument does not read zero with nothing measured; correct by subtracting it or taring."
      }
    ],
    "quiz": [
      {
        "q": "Which instrument measures mass?",
        "options": [
          "Measuring cylinder",
          "Balance",
          "Ruler",
          "Thermometer"
        ],
        "answer": 1,
        "why": "A balance measures mass in grams or kilograms."
      },
      {
        "q": "A block has a mass of 60 g and a volume of 40 cm³. What is its density?",
        "options": [
          "2.4 g/cm³",
          "0.67 g/cm³",
          "100 g/cm³",
          "1.5 g/cm³"
        ],
        "answer": 3,
        "why": "60 ÷ 40 = 1.5 g/cm³."
      },
      {
        "q": "Water rises from 35 cm³ to 47 cm³ when a key is added. What is the key's volume?",
        "options": [
          "12 cm³",
          "47 cm³",
          "82 cm³",
          "35 cm³"
        ],
        "answer": 0,
        "why": "47 − 35 = 12 cm³."
      },
      {
        "q": "An object has a density of 0.8 g/cm³. In water it will…",
        "options": [
          "sink",
          "dissolve",
          "float",
          "sink, then float"
        ],
        "answer": 2,
        "why": "0.8 g/cm³ is less than water's 1 g/cm³, so it floats."
      },
      {
        "q": "A block is 4 cm × 3 cm × 2 cm and has a mass of 48 g. What is its density?",
        "options": [
          "24 g/cm³",
          "0.5 g/cm³",
          "2 g/cm³",
          "4 g/cm³"
        ],
        "answer": 2,
        "why": "Volume = 24 cm³; 48 ÷ 24 = 2 g/cm³."
      },
      {
        "q": "Weight is measured in…",
        "options": [
          "kilograms",
          "grams",
          "cubic centimetres",
          "newtons"
        ],
        "answer": 3,
        "why": "Weight is a force, so its unit is the newton (N)."
      },
      {
        "q": "A balance reads 3 g with nothing on it. An apple then reads 153 g. What is the apple's real mass?",
        "options": [
          "150 g",
          "153 g",
          "156 g",
          "3 g"
        ],
        "answer": 0,
        "why": "Subtract the zero error: 153 − 3 = 150 g."
      },
      {
        "q": "How many grams are in 1.2 kg?",
        "options": [
          "120 g",
          "1 200 g",
          "12 g",
          "12 000 g"
        ],
        "answer": 1,
        "why": "1 kg = 1 000 g, so 1.2 × 1 000 = 1 200 g."
      },
      {
        "q": "A liquid has a density of 0.8 g/cm³. What is the mass of 250 cm³ of it?",
        "options": [
          "312.5 g",
          "250 g",
          "200 g",
          "0.0032 g"
        ],
        "answer": 2,
        "why": "Mass = density × volume = 0.8 × 250 = 200 g."
      },
      {
        "q": "Why do you measure 50 sheets of paper to find the thickness of one?",
        "options": [
          "It is quicker",
          "The ruler only measures thick objects",
          "To find the mass of the paper",
          "One sheet is too thin to measure accurately with a ruler"
        ],
        "answer": 3,
        "why": "Measuring many and dividing reduces the effect of small reading errors."
      }
    ],
    "written": {
      "prompt": "Priya finds a small rock on the beach at Flic en Flac. Its mass is 75 g. She puts it in a measuring cylinder holding 40 cm³ of water and the level rises to 70 cm³. (a) Find the volume of the rock. (b) Calculate its density. (c) Will it float or sink? Explain. (d) Give one way to make her measurements more reliable.",
      "outline": "(a) 70 − 40 = 30 cm³ (1). (b) density = 75 ÷ 30 = 2.5 g/cm³ (2, with formula). (c) Sinks (1) because 2.5 g/cm³ is greater than water's 1 g/cm³ (1). (d) Read at eye level with the bottom of the meniscus, or repeat and take a mean (1)."
    },
    "cards": [
      [
        "Formula for density?",
        "Density = mass ÷ volume."
      ],
      [
        "1 mL equals how many cm³?",
        "1 cm³."
      ],
      [
        "What is the meniscus?",
        "The curved surface of a liquid in a cylinder; read from its bottom."
      ],
      [
        "Floats or sinks: density 3 g/cm³?",
        "Sinks (denser than water)."
      ],
      [
        "Mass vs weight?",
        "Mass: amount of matter (kg). Weight: force of gravity (N)."
      ],
      [
        "What is parallax error?",
        "A wrong reading from looking at the scale at an angle."
      ],
      [
        "Formula for mass from density?",
        "Mass = density × volume."
      ],
      [
        "What does 'tare' do on a balance?",
        "Resets the reading to zero."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Convert: (i) 3.5 km to m, (ii) 450 g to kg, (iii) 2 L to cm³. (b) A box measures 6 cm × 5 cm × 2 cm. Find its volume.",
        "outline": "(a)(i) 3 500 m (1); (ii) 0.45 kg (1); (iii) 2 000 cm³ (1). (b) 6 × 5 × 2 = 60 cm³ (1 working, 1 answer with unit). Total 5."
      },
      {
        "prompt": "Luc has three blocks, each with a volume of 50 cm³. Their masses are: A 25 g, B 135 g, C 395 g. (a) Calculate the density of each block. (b) Using this table, identify each material: wood 0.5 g/cm³, aluminium 2.7 g/cm³, iron 7.9 g/cm³. (c) Which blocks would sink in water? Explain. (d) Describe how Luc could find the volume of an irregular stone, and give one way to make the measurement accurate.",
        "outline": "(a) A 25 ÷ 50 = 0.5 g/cm³; B 135 ÷ 50 = 2.7 g/cm³; C 395 ÷ 50 = 7.9 g/cm³ (1 each = 3). (b) A wood, B aluminium, C iron (1 each = 3). (c) B and C (1): their densities are greater than 1 g/cm³, the density of water (1). (d) Partly fill a measuring cylinder, read level; lower stone in gently on a thread; read new level; volume = difference (2). Accuracy: eye level with bottom of meniscus / no splashing / no air bubbles / repeat and average (1). Total 11."
      }
    ]
  },
  {
    "id": "light-g7",
    "grade": 7,
    "title": "Light: reflection and refraction",
    "summary": "How light travels, how mirrors reflect it, how it bends when it enters glass or water, and how white light splits into colours.",
    "sections": [
      {
        "title": "How light travels and reflects",
        "body": "**Luminous** objects give out their own light (the Sun, a lamp). **Non-luminous** objects are seen because light **reflects** off them into our eyes.\n\nLight travels in **straight lines** at about **300 000 km/s**, much faster than sound. We draw it as **rays** with arrows.\n\n**The law of reflection:** draw a **normal**, a line at 90° to the mirror where the ray hits it.\n\n**angle of incidence = angle of reflection** (both measured from the normal)\n\nIf a ray hits a mirror at 35° to the normal, it reflects at **35°** to the normal.\n\n**Image in a plane mirror:**\n\n- the same size as the object, and upright\n- **laterally inverted** (left and right swapped)\n- as far **behind** the mirror as the object is in front\n\nSmooth surfaces give clear reflections; rough surfaces **scatter** light in all directions (diffuse reflection)."
      },
      {
        "title": "Refraction and colour",
        "body": "**Refraction** is the bending of light when it passes from one material into another, because it **changes speed**.\n\n- Going **into** a denser material (air → glass or water), light **slows down** and bends **towards** the normal.\n- Coming **out** (glass → air), it speeds up and bends **away from** the normal.\n- A ray hitting the surface along the normal (at 90°) does not bend.\n\n**Effects you can see:** a straw looks bent in a glass of water; the bottom of a lagoon or swimming pool looks **shallower** than it really is.\n\n**Dispersion:** a glass **prism** splits white light into a **spectrum** of colours: **red, orange, yellow, green, blue, indigo, violet**. Violet is bent most, red least. Raindrops do the same and make a **rainbow**, common in Mauritius when the Sun shines after a shower.\n\nA red object looks red because it **reflects red** light and **absorbs** the other colours."
      },
      {
        "title": "Shadows, seeing and coloured light",
        "body": "**How we see:** light from a luminous source, or light reflected from an object, must **enter our eyes**. Your eyes do not send anything out. In a completely dark room you see nothing, because no light reaches your eyes.\n\n**Materials and light:**\n\n- **Transparent** materials let almost all light through clearly (clear glass, water).\n- **Translucent** materials let some light through but scatter it, so you cannot see clearly (frosted glass, tracing paper).\n- **Opaque** materials let no light through (wood, metal, your body).\n\n**Shadows** form behind opaque objects because light travels in **straight lines** and cannot bend around them. A shadow is longer when the light source is lower: that is why shadows are long in the early morning and short at midday. A **pinhole camera** makes an **upside-down** image, which also shows that light travels in straight lines.\n\n**Coloured light:**\n\n- A **filter** lets through only its own colour and absorbs the rest. A red filter turns white light red.\n- A **white** object reflects all colours; a **black** object absorbs all colours.\n- A coloured object seen in coloured light: it looks its own colour only if that colour of light is shining on it; otherwise it looks **black**.\n\n| Object | In white light | In red light | In green light |\n|---|---|---|---|\n| Red flower | red | red | black |\n| White shirt | white | red | green |\n| Green leaf | green | black | green |\n\n**Uses of mirrors:** periscopes (two mirrors at 45°), car mirrors, dentists' mirrors and the mirrors at sharp bends on mountain roads."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Angle to the mirror, not the normal.** A ray hits a mirror at **20° to the mirror surface**.\n\n- The normal is at 90° to the mirror, so the angle of incidence = 90 − 20 = **70°**.\n- Angle of reflection = angle of incidence = **70°** (from the normal).\n\n**Example 2: Mirror distances.** Sara stands 1.5 m in front of a mirror. Her image is 1.5 m behind it, so she is 1.5 + 1.5 = **3 m** from her image. If she walks 0.5 m closer, she is 1 m from the mirror and **2 m** from her image.\n\n**Example 3: Reading mirror writing.** The word \"AMBULANCE\" is written back to front on the front of an ambulance so that drivers ahead read it the right way round in their mirrors, because a plane mirror **laterally inverts** the image.\n\n**Example 4: Coloured light.** A blue T-shirt with white letters is seen in red light. The blue cloth reflects only blue, and there is no blue light, so it looks **black**. The white letters reflect the red light, so they look **red**.\n\n**Example 5: Refraction.** A ray goes from air into a glass block at 40° to the normal. Does the angle inside the glass get bigger or smaller? It **slows down**, so it bends **towards** the normal: the angle is **smaller than 40°**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Measuring angles from the mirror surface.** Always measure from the **normal**.\n- **Drawing light rays without arrows**, or with arrows coming out of the eye. Light goes **into** the eye.\n- **\"Refraction is light bouncing.\"** Bouncing is reflection; refraction is bending when light changes speed.\n- **Saying a red filter \"adds red\" to light.** Filters only **take away** (absorb) colours.\n- **Forgetting the image distance doubles**: the distance to your image is twice your distance to the mirror.\n- **Mixing up transparent and translucent.**"
      }
    ],
    "facts": [
      {
        "name": "Law of reflection",
        "note": "Angle of incidence = angle of reflection, both measured from the normal."
      },
      {
        "name": "Plane mirror image",
        "note": "Same size, upright, laterally inverted, as far behind the mirror as the object is in front."
      },
      {
        "name": "Refraction",
        "note": "Light bends towards the normal entering a denser material and away from it leaving."
      },
      {
        "name": "Spectrum",
        "note": "White light splits into red, orange, yellow, green, blue, indigo, violet."
      },
      {
        "name": "Shadows",
        "note": "Form behind opaque objects because light travels in straight lines."
      },
      {
        "name": "Filters",
        "note": "A coloured filter lets its own colour through and absorbs the others."
      },
      {
        "name": "Seeing objects",
        "note": "We see an object when light from it (emitted or reflected) enters our eyes."
      }
    ],
    "quiz": [
      {
        "q": "A ray hits a mirror at 50° to the normal. What is the angle of reflection?",
        "options": [
          "40°",
          "90°",
          "50°",
          "100°"
        ],
        "answer": 2,
        "why": "The angle of reflection equals the angle of incidence: 50°."
      },
      {
        "q": "When light passes from air into water, it…",
        "options": [
          "speeds up and bends away from the normal",
          "does not change",
          "stops",
          "slows down and bends towards the normal"
        ],
        "answer": 3,
        "why": "Water is denser than air, so light slows and bends towards the normal."
      },
      {
        "q": "Which colour is bent the most by a prism?",
        "options": [
          "Violet",
          "Red",
          "Green",
          "Yellow"
        ],
        "answer": 0,
        "why": "Violet light is refracted most, red least."
      },
      {
        "q": "Ravi stands 2 m in front of a mirror. How far is he from his image?",
        "options": [
          "2 m",
          "4 m",
          "1 m",
          "0 m"
        ],
        "answer": 1,
        "why": "The image is 2 m behind the mirror, so 2 + 2 = 4 m away."
      },
      {
        "q": "A ray hits a mirror at 25° to the mirror surface. What is the angle of reflection (from the normal)?",
        "options": [
          "65°",
          "25°",
          "50°",
          "90°"
        ],
        "answer": 0,
        "why": "Angle of incidence = 90 − 25 = 65°, so the angle of reflection is 65°."
      },
      {
        "q": "Frosted bathroom glass, which lets light through but not a clear view, is…",
        "options": [
          "transparent",
          "translucent",
          "opaque",
          "luminous"
        ],
        "answer": 1,
        "why": "Translucent materials let light through but scatter it."
      },
      {
        "q": "What colour does a green leaf look in pure red light?",
        "options": [
          "Green",
          "Red",
          "Black",
          "Yellow"
        ],
        "answer": 2,
        "why": "The leaf reflects only green; there is no green light, so it reflects nothing."
      },
      {
        "q": "Why do shadows form?",
        "options": [
          "Light bends around objects",
          "Objects give out darkness",
          "Light slows down near objects",
          "Light travels in straight lines and cannot pass through opaque objects"
        ],
        "answer": 3,
        "why": "Straight-line travel leaves a dark area behind an opaque object."
      },
      {
        "q": "Why is a shadow longest in the early morning?",
        "options": [
          "The Sun is low in the sky",
          "The Sun is brighter",
          "The object grows overnight",
          "Light travels slower in the morning"
        ],
        "answer": 0,
        "why": "A low light source makes a long shadow."
      },
      {
        "q": "Which instrument uses two mirrors at 45° to see over a wall?",
        "options": [
          "Microscope",
          "Periscope",
          "Prism",
          "Pinhole camera"
        ],
        "answer": 1,
        "why": "A periscope reflects light twice to bring it down to your eye."
      }
    ],
    "written": {
      "prompt": "(a) Draw and label a diagram of a ray of light hitting a plane mirror at 30° to the normal. Mark the angle of reflection. (b) Explain why a swimming pool looks shallower than it really is. (c) Explain why a green leaf looks green in sunlight.",
      "outline": "(a) Mirror, normal at 90°, incident ray and reflected ray with arrows, both angles 30° (3). (b) Light from the bottom bends away from the normal as it leaves water into air (1); our brain assumes light travels in straight lines, so traces it back to a higher point (1). (c) The leaf reflects green light into our eyes (1) and absorbs the other colours (1)."
    },
    "cards": [
      [
        "What is the normal?",
        "A line at 90° to a surface where a ray hits it."
      ],
      [
        "What does laterally inverted mean?",
        "Left and right are swapped."
      ],
      [
        "Order of the spectrum?",
        "Red, orange, yellow, green, blue, indigo, violet."
      ],
      [
        "Why does light refract?",
        "It changes speed when it enters a different material."
      ],
      [
        "Transparent, translucent, opaque?",
        "All light through clearly; some light, blurred; no light."
      ],
      [
        "What does a red filter do?",
        "Lets red light through and absorbs the other colours."
      ],
      [
        "White object in blue light looks…?",
        "Blue."
      ],
      [
        "Why is AMBULANCE written backwards?",
        "So it reads correctly in a driver's mirror (lateral inversion)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give one luminous and two non-luminous objects. (b) Explain how you can see a book in a lit room. (c) State two features of an image in a plane mirror.",
        "outline": "(a) Luminous: Sun, lamp, candle flame, screen (1). Non-luminous: any two, e.g. book, Moon, table (1). (b) Light from a lamp/Sun reflects off the book (1) and enters the eye (1). (c) Any two: same size, upright, laterally inverted, same distance behind the mirror (2). Total 6."
      },
      {
        "prompt": "Hema shines white light through a prism, then through a green filter, onto a red rose with green leaves. (a) Describe what the prism does to white light and name the effect. (b) What colour light leaves the filter? Explain. (c) What colour will the petals and the leaves appear? Explain each. (d) A ray enters a glass block at 50° to the normal. Draw a sketch and explain how it bends going in and coming out.",
        "outline": "(a) Splits white light into the spectrum red to violet (1); dispersion (1). (b) Green (1): filter absorbs all other colours (1). (c) Petals black (1): they reflect only red and there is no red light (1). Leaves green (1): they reflect green light (1). (d) Ray bends towards the normal entering (smaller angle than 50°) (1) because it slows down (1); bends away from normal leaving, emerging parallel to the original ray (1). Total 11."
      }
    ]
  },
  {
    "id": "sound-g7",
    "grade": 7,
    "title": "Sound and hearing",
    "summary": "How vibrations make sound, how it travels and echoes, what pitch and loudness depend on, and how the ear works.",
    "sections": [
      {
        "title": "How sound is made and travels",
        "body": "All sounds are made by **vibrations**: a guitar string, the skin of a ravanne drum, your vocal cords.\n\nThe vibrations pass from particle to particle, so sound needs a **medium** (solid, liquid or gas). Sound **cannot travel through a vacuum**, which is why space is silent.\n\n| Medium | Approximate speed of sound |\n|---|---|\n| Air | 340 m/s |\n| Water | 1 500 m/s |\n| Steel | 5 000 m/s |\n\nSound is faster in solids because the particles are closer together.\n\n**Echoes:** sound reflects off hard surfaces. To find a distance, remember the sound goes **there and back**.\n\n**Example:** a shout echoes off a cliff after 2 s. Distance travelled = 340 × 2 = 680 m, so the cliff is **340 m** away.\n\n**Thunder and lightning:** light arrives almost at once. If thunder comes 3 s after the flash, the storm is about 340 × 3 = **1 020 m** (about 1 km) away."
      },
      {
        "title": "Pitch, loudness and the ear",
        "body": "**Pitch** depends on **frequency**: the number of vibrations per second, measured in **hertz (Hz)**. Faster vibrations → higher pitch. A short, tight string gives a high note.\n\n**Loudness** depends on **amplitude**: the size of the vibration. Bigger vibrations → louder sound. Loudness is measured in **decibels (dB)**.\n\nOn an oscilloscope trace, **taller waves** are louder and **closer-together waves** are higher-pitched.\n\nHumans hear from about **20 Hz to 20 000 Hz**. Dogs and bats hear higher; sound above our range is **ultrasound**.\n\n**The ear:** the outer ear funnels sound to the **eardrum**, which vibrates. Three tiny bones (the **ossicles**) pass the vibrations to the **cochlea**, which turns them into signals sent along the **auditory nerve** to the brain.\n\nVery loud sound (above about 85 dB for long periods) can damage hearing. Use ear protection and keep earphone volume low."
      },
      {
        "title": "Sound waves, ultrasound and echoes at work",
        "body": "**Sound is a wave.** A vibrating object pushes and pulls on the air particles next to it. This makes regions where particles are squashed together (**compressions**) and regions where they are spread out (**rarefactions**). The particles only vibrate back and forth; it is the **energy** that travels. Because the particles vibrate **along** the direction the sound travels, sound is a **longitudinal wave**.\n\n**Words for waves:**\n\n- **Amplitude**: how far particles move from their rest position; bigger amplitude = **louder**.\n- **Frequency**: number of waves per second, in **hertz (Hz)**; higher frequency = **higher pitch**.\n- **Wavelength**: the distance from one compression to the next.\n\n**Ultrasound** (above 20 000 Hz) is used:\n\n- in **hospitals** to make safe images of a baby in the womb;\n- in **sonar**: a ship sends a pulse down and times the echo from the sea bed to find the depth, or to find shoals of fish;\n- by **bats and dolphins** (echolocation) to find food in the dark or in murky water.\n\n**Noise and the environment:** unwanted sound is **noise**. It can be reduced by soft materials that **absorb** sound (curtains, carpets, foam), double glazing, trees planted along busy roads, and ear defenders for workers with loud machines. Hard, smooth surfaces **reflect** sound, so empty rooms echo."
      },
      {
        "title": "Worked examples",
        "body": "**Remember:** distance = speed × time. For an echo, the sound goes **there and back**, so halve the total distance.\n\n**Example 1: Echo from a wall.** Alain claps 85 m from a wall. Total distance = 2 × 85 = 170 m. Time = 170 ÷ 340 = **0.5 s**.\n\n**Example 2: Sonar.** A boat off Le Morne sends a pulse and hears the echo 0.2 s later. Sound in sea water travels at about 1 500 m/s.\n\n- Total distance = 1 500 × 0.2 = 300 m.\n- Depth = 300 ÷ 2 = **150 m**.\n\n**Example 3: Thunder.** Thunder is heard 6 s after the lightning. Distance = 340 × 6 = **2 040 m** (about 2 km). The light arrived almost instantly.\n\n**Example 4: Comparing notes.** Note A is 256 Hz; note B is 512 Hz. B has **twice** the frequency, so it has a **higher pitch**. If B is played more softly, its amplitude is smaller but its frequency stays 512 Hz.\n\n**Example 5: Reading a trace.** Two oscilloscope traces: trace X has waves twice as tall as trace Y but the same spacing. X is **louder**; they have the **same pitch**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to halve (or double) for echoes.** The sound travels to the wall **and back**.\n- **Mixing up pitch and loudness.** Pitch = frequency; loudness = amplitude.\n- **\"Sound travels fastest in air.\"** It is **slowest** in gases and fastest in solids.\n- **Saying the air travels from the drum to your ear.** The particles only vibrate; the energy travels.\n- **Thinking light and sound travel at similar speeds.** Light is nearly a million times faster.\n- **Writing \"hertz\" for loudness.** Loudness is in decibels (dB); frequency is in hertz (Hz)."
      }
    ],
    "facts": [
      {
        "name": "Sound needs a medium",
        "note": "Sound is vibrations passed between particles; it cannot travel through a vacuum."
      },
      {
        "name": "Speed of sound in air",
        "note": "About 340 m/s; distance = speed × time (halve for an echo's there-and-back)."
      },
      {
        "name": "Pitch and loudness",
        "note": "Pitch depends on frequency (Hz); loudness depends on amplitude."
      },
      {
        "name": "Human hearing range",
        "note": "About 20 Hz to 20 000 Hz."
      },
      {
        "name": "Longitudinal wave",
        "note": "Sound: particles vibrate along the direction of travel, making compressions and rarefactions."
      },
      {
        "name": "Ultrasound",
        "note": "Sound above 20 000 Hz; used for baby scans, sonar and by bats and dolphins."
      },
      {
        "name": "Speed of sound in water",
        "note": "About 1 500 m/s; used in sonar depth calculations."
      }
    ],
    "quiz": [
      {
        "q": "Why can astronauts not hear each other shout in space?",
        "options": [
          "It is too cold",
          "Sound needs a medium and space is a vacuum",
          "Sound is too slow",
          "Helmets block light"
        ],
        "answer": 1,
        "why": "With no particles, the vibrations cannot be passed on."
      },
      {
        "q": "A higher-pitched note has a greater…",
        "options": [
          "amplitude",
          "speed",
          "wavelength",
          "frequency"
        ],
        "answer": 3,
        "why": "Pitch depends on frequency: more vibrations per second sound higher."
      },
      {
        "q": "Thunder is heard 5 s after the lightning. About how far away is the storm?",
        "options": [
          "1 700 m",
          "340 m",
          "68 m",
          "3 400 m"
        ],
        "answer": 0,
        "why": "340 × 5 = 1 700 m."
      },
      {
        "q": "Which part of the ear first vibrates when sound arrives?",
        "options": [
          "Cochlea",
          "Auditory nerve",
          "Eardrum",
          "Ossicles"
        ],
        "answer": 2,
        "why": "Sound waves make the eardrum vibrate, which then moves the ossicles."
      },
      {
        "q": "A ship's sonar echo returns after 0.4 s. Sound travels at 1 500 m/s in water. How deep is the sea?",
        "options": [
          "600 m",
          "3 750 m",
          "300 m",
          "150 m"
        ],
        "answer": 2,
        "why": "1 500 × 0.4 = 600 m there and back, so the depth is 300 m."
      },
      {
        "q": "In a sound wave, regions where particles are squashed together are called…",
        "options": [
          "rarefactions",
          "amplitudes",
          "vacuums",
          "compressions"
        ],
        "answer": 3,
        "why": "Compressions are high-pressure regions; rarefactions are spread out."
      },
      {
        "q": "Which is a use of ultrasound?",
        "options": [
          "Checking on a baby in the womb",
          "Making toast",
          "Seeing stars at night",
          "Charging a phone"
        ],
        "answer": 0,
        "why": "Ultrasound scans are safe images made from echoes."
      },
      {
        "q": "Which material would best reduce echoes in a hall?",
        "options": [
          "Glass panels",
          "Thick curtains",
          "Polished marble",
          "Metal sheets"
        ],
        "answer": 1,
        "why": "Soft materials absorb sound instead of reflecting it."
      },
      {
        "q": "Thunder is heard 4 s after the lightning flash. How far away is the storm (speed 340 m/s)?",
        "options": [
          "85 m",
          "680 m",
          "1 360 m",
          "340 m"
        ],
        "answer": 2,
        "why": "340 × 4 = 1 360 m; no halving, as the sound travels one way."
      },
      {
        "q": "Two notes have the same amplitude but different frequencies. They differ in…",
        "options": [
          "loudness",
          "speed in air",
          "nothing at all",
          "pitch"
        ],
        "answer": 3,
        "why": "Frequency decides pitch; equal amplitude means equal loudness."
      }
    ],
    "written": {
      "prompt": "Kavi stands 170 m from a large wall and claps once. (a) How far does the sound travel before he hears the echo? (b) Using 340 m/s, how long after the clap does he hear the echo? (c) He claps louder. What changes about the sound wave, and what stays the same? (d) Explain how the sound reaches his brain.",
      "outline": "(a) 170 × 2 = 340 m (1). (b) time = 340 ÷ 340 = 1 s (2). (c) Amplitude increases (1); frequency/pitch and speed stay the same (1). (d) Eardrum vibrates → ossicles → cochlea → signal along the auditory nerve to the brain (2)."
    },
    "cards": [
      [
        "What makes all sounds?",
        "Vibrations."
      ],
      [
        "Unit of frequency?",
        "Hertz (Hz)."
      ],
      [
        "Loudness depends on…?",
        "Amplitude."
      ],
      [
        "Fastest medium for sound: air, water or steel?",
        "Steel."
      ],
      [
        "What is ultrasound?",
        "Sound above 20 000 Hz, too high for humans to hear."
      ],
      [
        "Compression vs rarefaction?",
        "Particles squashed together vs spread apart."
      ],
      [
        "Formula for distance?",
        "Distance = speed × time."
      ],
      [
        "How does a bat find insects in the dark?",
        "Echolocation: it sends ultrasound and listens for echoes."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Explain why sound travels faster in steel than in air. (b) A girl shouts towards a cliff 102 m away. How long does it take her to hear the echo? (Speed of sound in air = 340 m/s.)",
        "outline": "(a) Particles in a solid are closer together (1), so vibrations pass from particle to particle more quickly (1). (b) Distance = 2 × 102 = 204 m (1); time = 204 ÷ 340 = 0.6 s (2). Total 5."
      },
      {
        "prompt": "A fishing boat uses sonar. It sends a pulse straight down and the echo returns after 0.08 s. Later, over a shoal of fish, an echo returns after 0.02 s. Sound travels at 1 500 m/s in sea water. (a) Calculate the depth of the sea bed. (b) Calculate how deep the fish are. (c) Explain why sonar uses ultrasound and not light. (d) Describe how the trace on an oscilloscope would change if the pulse were made louder but kept the same pitch.",
        "outline": "(a) 1 500 × 0.08 = 120 m (1); ÷ 2 = 60 m (1). (b) 1 500 × 0.02 = 30 m (1); ÷ 2 = 15 m (1). (c) Sound/ultrasound travels well through water and reflects off the sea bed and fish (1); light is absorbed and scattered in deep, murky water (1). (d) Waves become taller (larger amplitude) (1); spacing (frequency) stays the same (1). Total 8."
      }
    ]
  },
  {
    "id": "ecosystems-g7",
    "grade": 7,
    "title": "Ecosystems of Mauritius",
    "summary": "How living things depend on each other and their surroundings, food webs, and how Mauritius protects its forests, lagoons and endemic species.",
    "sections": [
      {
        "title": "Ecosystems and food webs",
        "body": "An **ecosystem** is all the living things in an area together with their non-living surroundings (soil, water, light, temperature).\n\n- **Habitat**: the place where an organism lives.\n- **Population**: all the organisms of one species in an area.\n- **Community**: all the populations living together.\n\nEnergy enters almost every food chain from the Sun through **producers** (green plants and algae that photosynthesise). **Consumers** eat other organisms: **herbivores** eat plants, **carnivores** eat animals. **Decomposers** (bacteria and fungi) break down dead material and return minerals to the soil.\n\n**A lagoon food chain:** algae → sea urchin → fish → heron\n\nMany food chains link to make a **food web**. If one population changes, others are affected: if fishing removes too many fish that eat sea urchins, urchin numbers rise and they can overgraze the algae and seagrass."
      },
      {
        "title": "Mauritian ecosystems and endemic species",
        "body": "Mauritius has several important ecosystems: **native upland forest**, **coral reefs and lagoons**, **mangroves** on muddy coasts, and **wetlands**.\n\nAn **endemic** species lives naturally in one place only. Mauritius has many, because the island was isolated for millions of years:\n\n- **Mauritius kestrel**: in 1974 only four wild birds were known; careful breeding brought it back.\n- **Pink pigeon** and **echo parakeet**: also saved from near extinction.\n- The **dodo**: a flightless bird that became **extinct** in the 17th century, after people arrived with rats, pigs and monkeys and hunted it.\n\n**Threats:** clearing forest for farming and building; **invasive species** brought by people, such as the **Chinese guava** and privet that crowd out native plants, and rats and monkeys that eat eggs; pollution.\n\n**Protection:** the **Black River Gorges National Park**, nature reserves such as **Île aux Aigrettes**, weeding of invasive plants, and breeding programmes.\n\nMangroves are especially useful: they shelter young fish, trap mud and **protect the coast** from waves."
      },
      {
        "title": "Energy flow, pyramids and adaptations",
        "body": "**Energy flow:** energy from the Sun is trapped by producers in photosynthesis and passes along the food chain when one organism eats another. At each step, **most energy is lost** (used for movement and keeping warm, lost as heat, or in waste and parts not eaten). Only a small part, roughly a tenth, is passed on. That is why food chains rarely have more than **four or five** links.\n\n**Pyramid of numbers:** a diagram where each bar shows how many organisms are at each level.\n\n- Usually **many producers** at the bottom and **few top carnivores** at the top.\n- It can have a strange shape: one mango tree can feed hundreds of caterpillars.\n\n**Trophic level words:** producer → **primary consumer** (herbivore) → **secondary consumer** → **tertiary consumer**. The animal at the end is the **top predator**.\n\n**Adaptations** are features that help an organism survive in its habitat:\n\n- **Mangrove trees** have roots that stick up out of the mud to take in air, because waterlogged mud has little oxygen.\n- **Parrotfish** have strong, beak-like teeth for scraping algae off coral.\n- **Kestrels** have sharp eyes and hooked beaks for catching lizards and insects.\n\n**Studying an ecosystem:** ecologists count organisms using a **quadrat** (a square frame, often 1 m × 1 m) placed at random, and estimate the population: **mean number per quadrat × total area**. They also measure non-living factors: light, temperature, soil moisture, and salt in water."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Food web effects.** In a lagoon: algae → sea urchin; algae → parrotfish; sea urchin → triggerfish; parrotfish → shark. Too many triggerfish are caught by fishing. What happens?\n\n- Fewer triggerfish → **more sea urchins** (fewer predators).\n- More sea urchins → **less algae** (more grazing).\n- Less algae → less food for parrotfish, so parrotfish may **decrease**.\n\n**Example 2: Estimating a population.** A student places 10 quadrats of 1 m² at random in a 200 m² field and counts 2, 4, 3, 5, 1, 3, 2, 4, 3, 3 daisies.\n\n- Total = 30; mean = 30 ÷ 10 = **3 per m²**.\n- Estimated population = 3 × 200 = **600 daisies**.\n\n**Example 3: Energy in a chain.** Grass traps 10 000 units of energy. If about a tenth passes on at each link: grasshopper **1 000** units → lizard **100** units → kestrel **10** units.\n\n**Example 4: Explain an adaptation.** \"Explain how the pink pigeon was affected by the arrival of people.\" Model answer: *People brought rats and monkeys that ate its eggs and chicks, and cleared forest where it nested and fed. Its numbers fell because it had not evolved with these predators, so it had no defences.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Drawing arrows the wrong way.** Arrows show the direction energy flows: from the food **to** the eater (grass → grasshopper).\n- **Leaving out the producer.** Every food chain starts with a plant or alga.\n- **Mixing up endemic and native.** Native means naturally present (it may live elsewhere too); endemic means found **only** in that place.\n- **\"Energy is recycled.\"** Minerals are recycled by decomposers; energy flows through and is lost as heat.\n- **Saying decomposers are consumers that hunt.** They break down dead material and waste.\n- **Forgetting knock-on effects** in a food web: one change affects several populations."
      }
    ],
    "facts": [
      {
        "name": "Ecosystem",
        "note": "All the living organisms in an area together with their non-living environment."
      },
      {
        "name": "Producer, consumer, decomposer",
        "note": "Producers make food by photosynthesis; consumers eat other organisms; decomposers break down dead material."
      },
      {
        "name": "Endemic species",
        "note": "A species found naturally in only one place, such as the pink pigeon in Mauritius."
      },
      {
        "name": "Invasive species",
        "note": "A species brought in by people that spreads and harms native species, e.g. Chinese guava."
      },
      {
        "name": "Energy loss in food chains",
        "note": "Only a small fraction (roughly a tenth) of the energy passes to the next level; the rest is lost, mostly as heat."
      },
      {
        "name": "Adaptation",
        "note": "A feature that helps an organism survive in its habitat, e.g. breathing roots of mangroves."
      },
      {
        "name": "Quadrat estimate",
        "note": "Population ≈ mean number per quadrat × total area (in quadrat units)."
      }
    ],
    "quiz": [
      {
        "q": "In the chain algae → sea urchin → fish → heron, which is the producer?",
        "options": [
          "Algae",
          "Sea urchin",
          "Fish",
          "Heron"
        ],
        "answer": 0,
        "why": "Algae make their own food by photosynthesis."
      },
      {
        "q": "What does 'endemic' mean?",
        "options": [
          "Very common everywhere",
          "Extinct",
          "Brought in by people",
          "Found naturally in only one place"
        ],
        "answer": 3,
        "why": "An endemic species lives naturally in one place only."
      },
      {
        "q": "Which organisms return minerals from dead leaves to the soil?",
        "options": [
          "Herbivores",
          "Producers",
          "Decomposers",
          "Carnivores"
        ],
        "answer": 2,
        "why": "Bacteria and fungi decompose dead material, releasing minerals."
      },
      {
        "q": "Why are invasive plants a problem in Mauritian forests?",
        "options": [
          "They are poisonous to tourists",
          "They crowd out native plants",
          "They make too much oxygen",
          "They stop cyclones"
        ],
        "answer": 1,
        "why": "Plants such as Chinese guava take the light and space native plants need."
      },
      {
        "q": "Why do food chains rarely have more than five links?",
        "options": [
          "Too much energy is lost at each step",
          "Animals stop eating",
          "Producers run out of sunlight",
          "Decomposers eat the top predator"
        ],
        "answer": 0,
        "why": "Only a small part of the energy passes on, so there is not enough for many levels."
      },
      {
        "q": "In grass → grasshopper → lizard → kestrel, the lizard is the…",
        "options": [
          "producer",
          "secondary consumer",
          "primary consumer",
          "decomposer"
        ],
        "answer": 1,
        "why": "It eats the primary consumer (the grasshopper)."
      },
      {
        "q": "A mean of 4 plants per m² is counted in a 50 m² area. Estimated population?",
        "options": [
          "54",
          "12.5",
          "200",
          "46"
        ],
        "answer": 2,
        "why": "4 × 50 = 200 plants."
      },
      {
        "q": "Why do mangrove roots stick up out of the mud?",
        "options": [
          "To catch fish",
          "To make seeds",
          "To store salt",
          "To take in air, as the mud has little oxygen"
        ],
        "answer": 3,
        "why": "Waterlogged mud lacks oxygen, so roots reach into the air."
      },
      {
        "q": "What do the arrows in a food chain show?",
        "options": [
          "The direction energy flows",
          "Which animal is bigger",
          "Where animals live",
          "Which animal eats first in the day"
        ],
        "answer": 0,
        "why": "Arrows point from the food to the organism that eats it."
      },
      {
        "q": "Which is a non-living (physical) factor in an ecosystem?",
        "options": [
          "Predators",
          "Temperature",
          "Disease",
          "Competition for food"
        ],
        "answer": 1,
        "why": "Temperature is part of the non-living environment."
      }
    ],
    "written": {
      "prompt": "(a) Using organisms from a Mauritian lagoon or forest, draw a food chain with four links and label the producer and a carnivore. (b) Explain why native species such as the pink pigeon became endangered. (c) Describe two ways Mauritius is protecting its native ecosystems.",
      "outline": "(a) Four links with arrows pointing the way energy flows, producer first and correctly labelled, a carnivore labelled (3). (b) Forest cleared for farming/building (1); introduced animals such as rats and monkeys eat eggs and young (1); invasive plants replace native food plants (1). (c) Any two: national park/nature reserves such as Black River Gorges or Île aux Aigrettes; removing invasive plants; captive breeding and release; marine parks (2)."
    },
    "cards": [
      [
        "Habitat vs population?",
        "Habitat: where it lives. Population: all of one species in an area."
      ],
      [
        "Which way do arrows point in a food chain?",
        "From the eaten to the eater (direction of energy flow)."
      ],
      [
        "Name three endemic Mauritian birds.",
        "Mauritius kestrel, pink pigeon, echo parakeet."
      ],
      [
        "One benefit of mangroves?",
        "They protect the coast and shelter young fish."
      ],
      [
        "What is an adaptation?",
        "A feature that helps an organism survive in its habitat."
      ],
      [
        "What is a quadrat?",
        "A square frame used to count organisms in a small area."
      ],
      [
        "How much energy passes up each link?",
        "Roughly a tenth; most is lost as heat."
      ],
      [
        "Native vs endemic?",
        "Native: naturally present. Endemic: found only there."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Define: producer, herbivore, decomposer. (b) Write a food chain of three links from a Mauritian forest or lagoon and say which organism is the top predator.",
        "outline": "(a) Producer: makes its own food by photosynthesis (1). Herbivore: animal that eats only plants (1). Decomposer: breaks down dead material and returns minerals (1). (b) Correct three-link chain starting with a producer, arrows in the right direction (2); top predator named (1). Total 6."
      },
      {
        "prompt": "A class studies a forest plot in the Black River Gorges area of 400 m². They use 8 quadrats of 1 m² and count native ebony seedlings: 1, 0, 2, 1, 3, 0, 1, 0. They also find many invasive Chinese guava seedlings. (a) Calculate the mean per quadrat and estimate the number of ebony seedlings in the plot. (b) Give two reasons why the estimate may not be accurate. (c) Explain how Chinese guava harms native plants and animals, and suggest what conservation workers could do.",
        "outline": "(a) Total = 8 (1); mean = 8 ÷ 8 = 1 per m² (1); estimate = 1 × 400 = 400 seedlings (1). (b) Any two: too few quadrats, not placed at random, plot not uniform, miscounting / small seedlings missed (2). (c) Guava grows fast and forms thick stands (1) that shade out and crowd native seedlings, competing for light, water and space (1); fewer native plants means less food and shelter for native animals (1). Action: weed/remove guava and replant native species, fence off plots (1). Total 9."
      }
    ]
  },
  {
    "id": "revision-g7-science",
    "grade": 7,
    "title": "Year revision: science skills",
    "summary": "Planning a fair test, recording and graphing results, drawing conclusions, and mixed questions from the whole Grade 7 year.",
    "sections": [
      {
        "title": "Planning a fair test",
        "body": "A good investigation starts with a **question** and a **prediction** (what you think will happen and why).\n\n**Variables:**\n\n- **Independent variable**: the one you **change** on purpose.\n- **Dependent variable**: the one you **measure**.\n- **Control variables**: everything you keep **the same** to make it a **fair test**.\n\n**Example:** *Does the temperature of water affect how fast sugar dissolves?*\n\n| Independent | Dependent | Control |\n|---|---|---|\n| water temperature | time for the sugar to dissolve | mass of sugar, volume of water, stirring, type of sugar |\n\n**Repeat** each measurement and calculate the **mean** to make results more reliable. Times 42 s, 40 s and 44 s → mean = 126 ÷ 3 = **42 s**. A result far from the others is an **anomaly**: check it or repeat it."
      },
      {
        "title": "Results, graphs and conclusions",
        "body": "**Tables:** the independent variable goes in the first column; headings include **units**, e.g. *Temperature (°C)*.\n\n**Graphs:**\n\n- A **bar chart** when the independent variable is in categories (type of material).\n- A **line graph** when both variables are numbers (temperature and time). Put the independent variable on the **x-axis**, use even scales, plot with small crosses and draw a smooth line of best fit.\n\n**Conclusion:** describe the **pattern** and explain it with science. *As the temperature increases, the sugar dissolves faster, because water particles move faster and hit the sugar more often.*\n\n**Evaluation:** say what could be improved, such as using a stopwatch instead of a clock or more repeats.\n\n**Year checklist:** lab safety • skeleton, muscles and breathing • flowers and seeds • particles • mixtures • elements and compounds • density • light • sound • ecosystems."
      },
      {
        "title": "Key ideas from the year",
        "body": "Use this as a checklist. Cover the right-hand column and test yourself.\n\n| Topic | Must know |\n|---|---|\n| Lab safety | hazard symbols; safety vs heating flame; light splint first |\n| Cells | nucleus, cytoplasm, membrane, mitochondria; plant-only: wall, chloroplasts, vacuole; magnification = eyepiece × objective |\n| Body systems | four jobs of the skeleton; muscles pull in antagonistic pairs; breathing in: diaphragm contracts, ribs up and out; gas exchange in alveoli |\n| Plants | stamen (anther, filament); carpel (stigma, style, ovary); pollination vs fertilisation; germination needs water, warmth, oxygen |\n| Particles | arrangement and movement in solids, liquids, gases; changes of state; diffusion high → low |\n| Mixtures | solute + solvent = solution; filtration, evaporation, distillation, chromatography |\n| Elements | symbols with correct capitals; counting atoms in formulae; word equations; conservation of mass |\n| Measurement | SI units; density = mass ÷ volume; floats if less than 1 g/cm³ |\n| Light | angle of incidence = angle of reflection; refraction towards the normal into glass; spectrum ROYGBIV |\n| Sound | needs a medium; 340 m/s in air; pitch = frequency, loudness = amplitude; echoes there and back |\n| Ecosystems | producer → consumers; decomposers; endemic species; invasive species |\n\n**Answering \"explain\" questions:** give the **fact** and then the **reason** with a linking word: *because*, *so*, *therefore*. A one-word answer scores at most one mark.\n\n**Command words:**\n\n- **State / name**: a short answer, no reason needed.\n- **Describe**: say what happens, step by step, or the pattern in data.\n- **Explain**: say **why**, using science ideas.\n- **Calculate**: show the formula, the working and the answer **with a unit**.\n- **Suggest**: use your knowledge in a new situation; there may be several right answers."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Analysing an investigation.** Nadia drops a ball from different heights and measures the bounce height.\n\n| Drop height (cm) | Bounce 1 (cm) | Bounce 2 (cm) | Bounce 3 (cm) | Mean (cm) |\n|---|---|---|---|---|\n| 50 | 30 | 32 | 31 | 31 |\n| 100 | 61 | 59 | 84 | ? |\n\n- The 84 cm result is an **anomaly** (far from 61 and 59). Leave it out.\n- Mean = (61 + 59) ÷ 2 = **60 cm**.\n- Pattern: the greater the drop height, the greater the bounce height.\n- Independent variable: drop height; dependent: bounce height; control: same ball, same floor.\n\n**Example 2: Mixed calculations.**\n\n- Density: 90 g, 30 cm³ → 90 ÷ 30 = **3 g/cm³** (sinks).\n- Echo: 1.2 s in air → 340 × 1.2 = 408 m → wall is **204 m** away.\n- Magnification: ×15 eyepiece, ×40 objective → **×600**.\n- Mass conservation: 6 g of carbon + 16 g of oxygen → **22 g** of carbon dioxide.\n\n**Example 3: A model \"explain\" answer.** \"Explain why a puddle dries faster on a windy day.\" *The wind carries away water vapour particles from above the puddle, so evaporated particles are less likely to return to the liquid; therefore evaporation is faster.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Leaving out units** in answers and table headings.\n- **Including an anomaly** when calculating a mean.\n- **Joining graph points dot to dot** instead of drawing a smooth line of best fit.\n- **Putting the dependent variable on the x-axis.** The independent variable goes on the x-axis.\n- **Writing a prediction with no reason.** Say what you expect **and why**.\n- **Answering \"describe\" when the question says \"explain\".** Explain always needs a \"because\"."
      }
    ],
    "facts": [
      {
        "name": "Independent variable",
        "note": "The variable you change on purpose."
      },
      {
        "name": "Dependent variable",
        "note": "The variable you measure."
      },
      {
        "name": "Control variables",
        "note": "Variables kept the same so the test is fair."
      },
      {
        "name": "Mean",
        "note": "Add the repeat results and divide by how many there are; leave out anomalies."
      },
      {
        "name": "Anomaly",
        "note": "A result that does not fit the pattern; check or repeat it and leave it out of the mean."
      },
      {
        "name": "Command words",
        "note": "State: short answer. Describe: what happens. Explain: why. Calculate: working + answer + unit."
      },
      {
        "name": "Line of best fit",
        "note": "A smooth line or curve that passes close to most points, with points spread evenly on both sides."
      }
    ],
    "quiz": [
      {
        "q": "Leena tests how the length of a guitar string affects its pitch. The independent variable is…",
        "options": [
          "the pitch",
          "the length of the string",
          "the type of guitar",
          "the loudness"
        ],
        "answer": 1,
        "why": "She changes the length on purpose, so it is the independent variable."
      },
      {
        "q": "What is the mean of 18 s, 20 s and 22 s?",
        "options": [
          "18 s",
          "22 s",
          "60 s",
          "20 s"
        ],
        "answer": 3,
        "why": "(18 + 20 + 22) ÷ 3 = 60 ÷ 3 = 20 s."
      },
      {
        "q": "Which graph suits 'mass of salt that dissolves' against 'water temperature'?",
        "options": [
          "Line graph",
          "Bar chart",
          "Pie chart",
          "Pictogram"
        ],
        "answer": 0,
        "why": "Both variables are continuous numbers, so a line graph is best."
      },
      {
        "q": "A stone has a mass of 36 g and a volume of 12 cm³. Its density is…",
        "options": [
          "24 g/cm³",
          "0.33 g/cm³",
          "3 g/cm³",
          "48 g/cm³"
        ],
        "answer": 2,
        "why": "36 ÷ 12 = 3 g/cm³."
      },
      {
        "q": "Repeat results are 12 s, 13 s, 26 s and 11 s. What is the mean without the anomaly?",
        "options": [
          "15.5 s",
          "13 s",
          "12 s",
          "11 s"
        ],
        "answer": 2,
        "why": "Leave out 26 s: (12 + 13 + 11) ÷ 3 = 12 s."
      },
      {
        "q": "Which command word means you must give a reason?",
        "options": [
          "State",
          "Name",
          "List",
          "Explain"
        ],
        "answer": 3,
        "why": "Explain asks why, so you need a 'because'."
      },
      {
        "q": "On a line graph, the independent variable goes on the…",
        "options": [
          "x-axis (horizontal)",
          "y-axis (vertical)",
          "title",
          "key"
        ],
        "answer": 0,
        "why": "The variable you change goes along the bottom."
      },
      {
        "q": "A student tests which material keeps tea hottest. Which graph should she draw?",
        "options": [
          "Line graph",
          "Bar chart",
          "Pie chart",
          "Scatter graph of two numbers"
        ],
        "answer": 1,
        "why": "The independent variable (material) is in categories."
      },
      {
        "q": "Which change would make an investigation's results more reliable?",
        "options": [
          "Changing two variables at once",
          "Using different equipment each time",
          "Repeating each test and calculating a mean",
          "Recording only the best result"
        ],
        "answer": 2,
        "why": "Repeats show if results are consistent and reduce the effect of random errors."
      },
      {
        "q": "A cliff echo returns after 3 s. How far is the cliff? (340 m/s)",
        "options": [
          "1 020 m",
          "113 m",
          "340 m",
          "510 m"
        ],
        "answer": 3,
        "why": "340 × 3 = 1 020 m there and back, so the cliff is 510 m away."
      }
    ],
    "written": {
      "prompt": "Jean wants to find out whether the temperature of water affects how quickly a sugar cube dissolves. (a) Name the independent, dependent and two control variables. (b) Write a prediction with a reason. (c) His times at 40 °C were 30 s, 34 s and 32 s. Calculate the mean. (d) Which type of graph should he draw, and why?",
      "outline": "(a) Independent: water temperature (1); dependent: time to dissolve (1); controls: e.g. volume of water, size/type of sugar cube, stirring (1). (b) Hotter water dissolves it faster because particles move faster (1 + 1 for reason). (c) (30 + 34 + 32) ÷ 3 = 96 ÷ 3 = 32 s (2). (d) Line graph, because both variables are continuous numbers (1)."
    },
    "cards": [
      [
        "What makes a test fair?",
        "Only the independent variable changes; all others are controlled."
      ],
      [
        "Where does the independent variable go on a graph?",
        "The x-axis."
      ],
      [
        "What is an anomaly?",
        "A result that does not fit the pattern."
      ],
      [
        "Why repeat measurements?",
        "To spot anomalies and calculate a more reliable mean."
      ],
      [
        "Describe vs explain?",
        "Describe: what happens. Explain: why it happens."
      ],
      [
        "Three parts of a calculation answer?",
        "Working, answer, unit."
      ],
      [
        "What to do with an anomaly?",
        "Check or repeat it; leave it out of the mean."
      ],
      [
        "What makes a prediction good?",
        "It says what will happen and gives a scientific reason."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State the formula for density. (b) A stone has a mass of 50 g and a volume of 20 cm³. Calculate its density and say whether it floats or sinks in water. (c) Name the method you would use to separate sand from water.",
        "outline": "(a) Density = mass ÷ volume (1). (b) 50 ÷ 20 = 2.5 g/cm³ (2); sinks because more than 1 g/cm³ (1). (c) Filtration (1). Total 5."
      },
      {
        "prompt": "Rohan investigates how the length of a pendulum affects the time for 10 swings. Results: 20 cm: 9.0 s, 9.2 s, 8.8 s; 40 cm: 12.6 s, 12.8 s, 12.7 s; 60 cm: 15.5 s, 19.9 s, 15.6 s. (a) Name the independent, dependent and two control variables. (b) Identify the anomaly and calculate the mean time for each length. (c) Calculate the time for one swing at 40 cm. (d) Describe the pattern, say which graph he should draw, and suggest one improvement.",
        "outline": "(a) Independent: length (1); dependent: time for 10 swings (1); control: any two of mass of bob, starting angle, same stopwatch/person (2). (b) Anomaly 19.9 s (1). Means: 20 cm = 27.0 ÷ 3 = 9.0 s (1); 40 cm = 38.1 ÷ 3 = 12.7 s (1); 60 cm = (15.5 + 15.6) ÷ 2 = 15.55 ≈ 15.6 s (1). (c) 12.7 ÷ 10 = 1.27 s (1). (d) Longer pendulum, longer time (1); line graph because both variables are numbers (1); improvement: more lengths, more repeats, start timing at a marker, use light gates (1). Total 13."
      }
    ]
  }
];
