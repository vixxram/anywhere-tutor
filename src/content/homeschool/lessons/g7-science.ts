import type { HsLesson } from "../types";

// Grade 7 science: the full year, one lesson per unit of the year plan, in order.

export const g7Science: HsLesson[] = [
  {
    id: "lab-safety",
    grade: 7,
    title: "Working safely in science",
    summary: "The rules that keep you safe when doing experiments, the hazard symbols on chemicals, and how to use common equipment such as the Bunsen burner.",
    sections: [
      {
        title: "Safety rules and hazard symbols",
        body: "Science at home or in a lab is safe when you follow a few **rules**:\n\n- Wear **safety glasses** when heating or mixing chemicals; tie back long hair.\n- Never eat, drink or taste anything in an experiment.\n- Read the instructions **before** you start and ask an adult if unsure.\n- Keep your bench tidy; stand up when heating so you can move away quickly.\n- Report breakages and spills straight away; wash your hands at the end.\n\nContainers carry **hazard symbols** (red diamonds) that warn you of danger:\n\n| Symbol | Meaning | Example |\n|---|---|---|\n| Flame | **Flammable**: catches fire easily | ethanol, petrol |\n| Test tubes dripping onto a hand | **Corrosive**: destroys skin and metal | strong acids, bleach |\n| Skull and crossbones | **Toxic**: can kill in small amounts | some pesticides |\n| Exclamation mark | **Harmful or irritant** | dilute acids |\n| Dead tree and fish | **Hazard to the environment** | some cleaning products |"
      },
      {
        title: "Common equipment and the Bunsen burner",
        body: "**Equipment you will meet:** a **beaker** (holds and heats liquids), a **test tube** (small amounts), a **measuring cylinder** (measures volume accurately), a **conical flask**, a **tripod and gauze** (support a beaker over a flame) and a **thermometer**.\n\nThe **Bunsen burner** mixes gas with air:\n\n- **Air hole closed** → a **yellow, wavy safety flame**. It is easy to see, so use it when the burner is lit but not in use.\n- **Air hole open** → a **blue, roaring flame**. It is much hotter (the hottest part is just above the tip of the inner blue cone) and is used for heating.\n\n**Lighting it safely:** close the air hole, light the match or splint first, then turn on the gas. When heating a test tube, hold it with a **test-tube holder**, tilt it and point it **away from people**."
      }
    ],
    facts: [
      {
        name: "Safety flame",
        note: "Air hole closed: yellow, visible, cooler flame used when the burner is not heating anything."
      },
      {
        name: "Heating flame",
        note: "Air hole open: blue, roaring, much hotter flame used for heating."
      },
      {
        name: "Corrosive",
        note: "A substance that attacks and destroys living tissue such as skin and eyes."
      },
      {
        name: "Flammable",
        note: "A substance that catches fire easily; keep it away from flames."
      }
    ],
    quiz: [
      {
        q: "Which flame should a Bunsen burner show when it is lit but not being used?",
        options: [
          "Yellow safety flame",
          "Blue roaring flame",
          "No flame at all",
          "A green flame"
        ],
        answer: 0,
        why: "The yellow flame is easy to see, so nobody touches it by accident."
      },
      {
        q: "A bottle shows a skull and crossbones. The substance is…",
        options: [
          "flammable",
          "corrosive",
          "toxic",
          "harmless"
        ],
        answer: 2,
        why: "The skull and crossbones means toxic: it can poison in small amounts."
      },
      {
        q: "Which piece of equipment measures 25 cm³ of water most accurately?",
        options: [
          "Beaker",
          "Conical flask",
          "Test tube",
          "Measuring cylinder"
        ],
        answer: 3,
        why: "A measuring cylinder has fine scale marks for measuring volume."
      },
      {
        q: "When heating a liquid in a test tube you should point it…",
        options: [
          "towards your face to watch",
          "away from yourself and others",
          "straight up at the ceiling light",
          "towards the gas tap"
        ],
        answer: 1,
        why: "Hot liquid can spit out of the tube, so it must point away from people."
      }
    ],
    written: {
      prompt: "Kavi wants to heat some water in a beaker to 60 °C. (a) List the equipment he needs. (b) Describe, step by step, how he should set it up and light the Bunsen burner safely. (c) Give two safety rules he must follow.",
      outline: "(a) Bunsen burner, heat-proof mat, tripod, gauze, beaker, thermometer, matches or splint (1 mark for at least four). (b) Burner on heat-proof mat; tripod and gauze over it; close air hole; light splint first, then turn on gas; open air hole for blue flame; place beaker on gauze; read thermometer (3 marks). (c) Any two: safety glasses, hair tied back, stand up, do not touch hot beaker, turn gas off after use, keep flammables away (2 marks)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "cells",
    grade: 7,
    title: "Cells: the building blocks of life",
    summary: "Plant and animal cells, their parts, specialised cells, and using a microscope.",
    sections: [
      {
        title: "Animal and plant cells",
        body: "All living things are made of **cells**.\n\nBoth animal and plant cells have:\n- **Nucleus**: controls the cell and contains genetic information (DNA).\n- **Cytoplasm**: jelly where chemical reactions happen.\n- **Cell membrane**: controls what goes in and out.\n- **Mitochondria**: where respiration releases energy.\n\nPlant cells also have:\n- **Cell wall** (cellulose): gives support and shape.\n- **Chloroplasts**: contain chlorophyll for photosynthesis.\n- A large **vacuole** filled with cell sap."
      },
      {
        title: "Specialised cells and organisation",
        body: "Cells are adapted for their jobs:\n- **Red blood cells** have no nucleus and carry oxygen.\n- **Nerve cells** are long, to carry messages.\n- **Root hair cells** have a large surface area to absorb water.\n\nLevels of organisation: **cell → tissue → organ → organ system → organism**. Example: muscle cells → muscle tissue → heart → circulatory system → human.\n\nA **microscope** magnifies cells. Magnification = eyepiece lens × objective lens (e.g. 10 × 40 = 400 times)."
      }
    ],
    facts: [
      {
        name: "Nucleus",
        note: "Controls the cell; contains DNA."
      },
      {
        name: "Only in plant cells",
        note: "Cell wall, chloroplasts, large permanent vacuole."
      },
      {
        name: "Organisation",
        note: "Cell → tissue → organ → organ system → organism."
      }
    ],
    quiz: [
      {
        q: "Which part is found only in plant cells?",
        options: [
          "Nucleus",
          "Cell membrane",
          "Chloroplast",
          "Cytoplasm"
        ],
        answer: 2,
        why: "Chloroplasts are for photosynthesis, in plant cells."
      },
      {
        q: "Where does respiration release energy?",
        options: [
          "Mitochondria",
          "Cell wall",
          "Vacuole",
          "Nucleus"
        ],
        answer: 0,
        why: "Mitochondria carry out respiration."
      },
      {
        q: "Eyepiece 10×, objective 10×. Magnification?",
        options: [
          "20×",
          "100×",
          "1000×",
          "10×"
        ],
        answer: 1,
        why: "10 × 10 = 100."
      },
      {
        q: "A group of similar cells working together is a:",
        options: [
          "tissue",
          "organ",
          "system",
          "organism"
        ],
        answer: 0,
        why: "Similar cells form a tissue."
      }
    ],
    written: {
      prompt: "Compare an animal cell and a plant cell. Name three parts they share and three parts only plant cells have, and give the job of each plant-only part.",
      outline: "Shared: nucleus, cytoplasm, cell membrane (and mitochondria). Plant only: cell wall (support), chloroplasts (photosynthesis), large vacuole (stores sap, keeps cell firm)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "body-systems-g7",
    grade: 7,
    title: "Body systems: skeleton, muscles and breathing",
    summary: "How the skeleton and muscles work together to support and move the body, and how the lungs take in oxygen and remove carbon dioxide.",
    sections: [
      {
        title: "The skeleton and joints",
        body: "An adult skeleton has about **206 bones**. It has four main jobs:\n\n1. **Support**: holds the body up and gives it shape.\n2. **Protection**: the skull protects the brain; the ribs protect the heart and lungs.\n3. **Movement**: muscles pull on bones.\n4. **Making blood cells**: in the **bone marrow** of some bones.\n\nBones meet at **joints**:\n\n| Joint | Movement | Example |\n|---|---|---|\n| **Hinge** | backwards and forwards, like a door | elbow, knee |\n| **Ball and socket** | in almost every direction | shoulder, hip |\n| **Fixed** | no movement | skull |\n\n**Cartilage** covers the ends of bones so they do not rub, and **ligaments** hold bones together at a joint."
      },
      {
        title: "Muscles work in pairs",
        body: "Muscles are joined to bones by **tendons**. A muscle can only **pull** (contract); it cannot push. So muscles work in **antagonistic pairs**: when one contracts, the other relaxes.\n\n**The arm:**\n\n- To **bend** the elbow, the **biceps contracts** and the **triceps relaxes**.\n- To **straighten** the arm, the **triceps contracts** and the **biceps relaxes**.\n\nThe same idea works at the knee with the muscles at the front and back of the thigh. Regular exercise makes muscles stronger and keeps joints moving well.\n\n**Three kinds of muscle:**\n\n- **skeletal muscle**: moves bones; you control it\n- **heart muscle**: pumps blood without ever tiring\n- **smooth muscle**: in the gut and blood vessels; works without you thinking\n\n**Keeping bones and muscles healthy:** eat foods with **calcium** (milk, yoghurt, small fish with bones) and **protein** (lentils, eggs, fish), stay active, and warm up before sport to avoid strains."
      },
      {
        title: "Breathing and gas exchange",
        body: "Air travels down the **trachea** (windpipe), into two **bronchi**, then smaller **bronchioles**, and ends in millions of tiny air sacs called **alveoli**.\n\n**Breathing in:** the **diaphragm contracts** and flattens, the **intercostal muscles** pull the ribs **up and out**. The chest gets bigger, the pressure falls and air rushes in. Breathing out is the reverse.\n\n**Gas exchange** happens in the alveoli: **oxygen diffuses** into the blood and **carbon dioxide diffuses** out. Alveoli are good at this because they have thin walls, a huge surface area and a rich blood supply.\n\n| Gas | Air breathed in | Air breathed out |\n|---|---|---|\n| Oxygen | about 21 % | about 16 % |\n| Carbon dioxide | about 0.04 % | about 4 % |\n\n**Smoking** damages the alveoli and the tiny hairs that clean the airways."
      }
    ],
    facts: [
      {
        name: "Functions of the skeleton",
        note: "Support, protection, movement and making blood cells."
      },
      {
        name: "Antagonistic muscles",
        note: "Muscles can only pull, so they work in pairs: one contracts while the other relaxes (biceps and triceps)."
      },
      {
        name: "Breathing in",
        note: "Diaphragm contracts and flattens, ribs move up and out, chest volume increases, air enters."
      },
      {
        name: "Gas exchange",
        note: "In the alveoli oxygen diffuses into the blood and carbon dioxide diffuses out."
      }
    ],
    quiz: [
      {
        q: "Which joint lets the arm move in almost every direction at the shoulder?",
        options: [
          "Hinge joint",
          "Ball and socket joint",
          "Fixed joint",
          "Cartilage joint"
        ],
        answer: 1,
        why: "The rounded end of one bone fits into a cup, allowing movement in many directions."
      },
      {
        q: "When you bend your elbow, the biceps…",
        options: [
          "relaxes",
          "pushes the arm",
          "contracts",
          "turns into a tendon"
        ],
        answer: 2,
        why: "Bending the arm needs the biceps to contract and pull the forearm up."
      },
      {
        q: "Where does gas exchange take place in the lungs?",
        options: [
          "The trachea",
          "The bronchi",
          "The diaphragm",
          "The alveoli"
        ],
        answer: 3,
        why: "The thin-walled alveoli are where oxygen and carbon dioxide pass in and out of the blood."
      },
      {
        q: "What happens to the diaphragm when you breathe in?",
        options: [
          "It contracts and flattens",
          "It relaxes and domes upwards",
          "It stays still",
          "It fills with air"
        ],
        answer: 0,
        why: "A contracting, flattening diaphragm makes the chest bigger so air flows in."
      }
    ],
    written: {
      prompt: "(a) Explain why muscles must work in pairs, using the biceps and triceps as an example. (b) Describe what happens in the chest when Priya breathes in, and explain why air enters her lungs.",
      outline: "(a) Muscles can only pull/contract, not push (1); biceps contracts to bend the arm while triceps relaxes (1); triceps contracts to straighten it while biceps relaxes (1); called an antagonistic pair (1). (b) Diaphragm contracts and flattens (1); intercostal muscles move ribs up and out (1); chest volume increases so pressure inside falls (1); air from outside, at higher pressure, flows in (1)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "reproduction-plants",
    grade: 7,
    title: "Flowers, pollination and seeds",
    summary: "The parts of a flower, how pollen is carried from flower to flower, how seeds and fruits form, and how seeds are spread and grow.",
    sections: [
      {
        title: "Parts of a flower",
        body: "A flower is the part of a plant used for **sexual reproduction**.\n\n| Part | Job |\n|---|---|\n| **Sepal** | protects the flower when it is a bud |\n| **Petal** | often brightly coloured and scented to attract insects |\n| **Stamen** (male) | made of the **anther**, which makes **pollen**, on a stalk called the **filament** |\n| **Carpel** (female) | made of the **stigma** (sticky top that catches pollen), the **style** and the **ovary**, which holds the **ovules** |\n\nPollen carries the **male sex cell**; each ovule contains a **female sex cell**."
      },
      {
        title: "Pollination and fertilisation",
        body: "**Pollination** is the transfer of pollen from an anther to a stigma.\n\n| Insect-pollinated flowers | Wind-pollinated flowers |\n|---|---|\n| large, bright petals and scent, nectar | small, dull petals, no scent |\n| sticky or spiky pollen | light, smooth pollen in huge amounts |\n| anthers and stigma inside the flower | anthers and feathery stigmas hang outside |\n| e.g. hibiscus | e.g. grasses, maize, sugar cane |\n\nAfter pollination a **pollen tube** grows down the style to an ovule. The male nucleus joins the female nucleus: this is **fertilisation**. Then the **ovule becomes a seed** and the **ovary becomes the fruit**. That is why a mango or a litchi has a seed inside."
      },
      {
        title: "Seed dispersal and germination",
        body: "Plants spread their seeds (**dispersal**) so the young plants do not compete with the parent for light, water and minerals.\n\n- **Wind**: light seeds with wings or parachutes (dandelion).\n- **Animals**: juicy fruits are eaten and the seeds pass out in droppings; hooked seeds stick to fur.\n- **Water**: the coconut floats and can cross the sea.\n- **Explosion**: pods dry, split and throw the seeds out (beans, peas).\n\n**Germination** is when a seed starts to grow. It needs **water**, **warmth** and **oxygen**. Light is **not** needed to germinate, because the seed uses its own food store until the first leaves open."
      }
    ],
    facts: [
      {
        name: "Pollination",
        note: "The transfer of pollen from an anther to a stigma, by insects, wind or other animals."
      },
      {
        name: "Fertilisation",
        note: "The male nucleus from the pollen joins the female nucleus in the ovule."
      },
      {
        name: "After fertilisation",
        note: "The ovule becomes a seed and the ovary becomes the fruit."
      },
      {
        name: "Germination needs",
        note: "Water, warmth and oxygen (not light)."
      }
    ],
    quiz: [
      {
        q: "Which part of the flower makes pollen?",
        options: [
          "Stigma",
          "Ovary",
          "Anther",
          "Sepal"
        ],
        answer: 2,
        why: "The anther, at the top of the stamen, produces pollen."
      },
      {
        q: "Which feature suggests a flower is wind-pollinated?",
        options: [
          "Bright petals",
          "Strong scent",
          "Sticky pollen",
          "Feathery stigmas hanging outside"
        ],
        answer: 3,
        why: "Feathery stigmas outside the flower catch pollen blowing in the wind."
      },
      {
        q: "After fertilisation, the ovary becomes the…",
        options: [
          "fruit",
          "seed",
          "petal",
          "pollen tube"
        ],
        answer: 0,
        why: "The ovary swells to form the fruit around the seeds."
      },
      {
        q: "Which is NOT needed for a seed to germinate?",
        options: [
          "Water",
          "Light",
          "Warmth",
          "Oxygen"
        ],
        answer: 1,
        why: "The seed has its own food store, so it can germinate in the dark."
      }
    ],
    written: {
      prompt: "Leena plants bean seeds in four pots: A (watered, warm, dark), B (dry, warm, light), C (watered, in a fridge, light), D (watered, warm, light). (a) In which pots will the seeds germinate? Explain. (b) Explain the difference between pollination and fertilisation.",
      outline: "(a) A and D germinate (1); they have water, warmth and oxygen (1); B has no water and C is too cold (1); A shows light is not needed (1). (b) Pollination: transfer of pollen from anther to stigma (1); fertilisation: pollen tube grows to the ovule and the male nucleus joins the female nucleus (1); pollination comes first (1)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "particles",
    grade: 7,
    title: "The particle model of matter",
    summary: "How the arrangement and movement of tiny particles explains solids, liquids and gases, changes of state and diffusion.",
    sections: [
      {
        title: "Solids, liquids and gases",
        body: "All matter is made of tiny **particles** that are always moving. The **particle model** explains the properties of the three states.\n\n| | Solid | Liquid | Gas |\n|---|---|---|---|\n| Arrangement | closely packed in a **regular** pattern | close together, **random** | far apart, random |\n| Movement | **vibrate** on the spot | slide past each other | move **fast** in all directions |\n| Shape | fixed | takes the shape of the container | fills the container |\n| Compress? | no | hardly | **yes**, easily |\n\nA gas can be squashed because there is a lot of **empty space** between its particles. A gas presses on the walls of its container because its particles keep **hitting** them: this is **gas pressure**."
      },
      {
        title: "Changes of state",
        body: "Heating gives particles more **energy**, so they move faster.\n\n- **Melting** (solid → liquid): at the **melting point** particles break free of their fixed positions. Ice melts at **0 °C**.\n- **Boiling** (liquid → gas): at the **boiling point** bubbles of gas form all through the liquid. Pure water boils at **100 °C** at sea level.\n- **Evaporation**: liquid turns to gas **at the surface**, at any temperature. Washing dries on a line in Port Louis without boiling.\n- **Condensing** (gas → liquid) and **freezing** (liquid → solid) happen when particles lose energy.\n\nIn every change of state the particles themselves **do not change**: only their arrangement and movement do. The **mass stays the same**.\n\n**Expansion:** when heated, particles move more and take up more space, so most things expand. This is why gaps are left between railway or Metro Express rails and bridge sections."
      },
      {
        title: "Diffusion",
        body: "**Diffusion** is the spreading out of particles from where there are **many** of them to where there are **fewer**, because they move randomly.\n\n- The smell of dholl puri frying reaches the next room.\n- A drop of food colouring slowly spreads through a glass of water.\n\nDiffusion is **fastest in gases** (particles move fastest and have space) and slower in liquids. It is faster when it is **hotter**, because particles move faster.\n\n**Diffusion in living things:** oxygen diffuses from the alveoli into the blood, and carbon dioxide diffuses out. Dissolved food diffuses from the gut into the blood. Diffusion does not happen in solids, because their particles cannot move from place to place.\n\n**Explaining with particles:** always say that the particles **move randomly** and **spread out** from where they are **more concentrated** to where they are **less concentrated**, until they are evenly mixed."
      }
    ],
    facts: [
      {
        name: "Solid particles",
        note: "Closely packed in a regular pattern, vibrating on the spot."
      },
      {
        name: "Gas particles",
        note: "Far apart, moving fast and randomly; gases can be compressed."
      },
      {
        name: "Melting and boiling points of water",
        note: "Ice melts at 0 °C; pure water boils at 100 °C at sea level."
      },
      {
        name: "Diffusion",
        note: "Particles spreading from a high concentration to a low concentration by random movement."
      }
    ],
    quiz: [
      {
        q: "Why can a gas be compressed but a solid cannot?",
        options: [
          "Gas particles are smaller",
          "Gas particles have large spaces between them",
          "Solid particles do not move",
          "Gases have no mass"
        ],
        answer: 1,
        why: "There is lots of empty space between gas particles, so they can be pushed closer."
      },
      {
        q: "What happens to the particles when ice melts?",
        options: [
          "They get bigger",
          "They turn into new particles",
          "They lose mass",
          "They break free from fixed positions"
        ],
        answer: 3,
        why: "Melting only changes the arrangement and movement of the same particles."
      },
      {
        q: "In which state is diffusion fastest?",
        options: [
          "Gas",
          "Liquid",
          "Solid",
          "It is the same in all"
        ],
        answer: 0,
        why: "Gas particles move fastest and have the most space."
      },
      {
        q: "Evaporation differs from boiling because evaporation…",
        options: [
          "only happens at 100 °C",
          "makes bubbles in the liquid",
          "happens at the surface at any temperature",
          "turns gas into liquid"
        ],
        answer: 2,
        why: "Evaporation happens only at the surface and below the boiling point."
      }
    ],
    written: {
      prompt: "Zoé hangs wet washing outside on a sunny, windy day. (a) Use the particle model to explain how the washing dries. (b) Explain why it dries faster on a hot day than on a cool day. (c) Explain why you can smell perfume across a room.",
      outline: "(a) Water particles at the surface gain enough energy to escape into the air (1); this is evaporation, happening below 100 °C (1). (b) Higher temperature gives particles more energy (1), so more escape each second (1). (c) Perfume evaporates; its particles move randomly (1) and spread from high to low concentration: diffusion (1)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "mixtures",
    grade: 7,
    title: "Mixtures and separating them",
    summary: "What pure substances, mixtures and solutions are, and the methods used to separate mixtures, from filtering to chromatography.",
    sections: [
      {
        title: "Pure substances, mixtures and solutions",
        body: "A **pure substance** contains only one kind of material (pure water, pure salt). A **mixture** contains two or more substances that are **not chemically joined**, so they can be separated again.\n\nWhen sugar dissolves in tea it makes a **solution**:\n\n- **solute**: the substance that dissolves (sugar)\n- **solvent**: the liquid it dissolves in (water)\n- **solution**: the clear mixture of the two\n\nA substance that dissolves is **soluble**; one that does not, like sand, is **insoluble**. When no more solute will dissolve, the solution is **saturated**. Most solids dissolve better in **hot** water.\n\nMass is conserved: 200 g of water + 10 g of sugar makes **210 g** of solution. The sugar has not disappeared."
      },
      {
        title: "Separating mixtures",
        body: "| Method | Separates | Example |\n|---|---|---|\n| **Sieving** | big solid bits from small ones | stones from sand |\n| **Magnet** | magnetic metals (iron) from others | iron filings from sulfur |\n| **Filtration** | an **insoluble** solid from a liquid | sand from water; the sand is the **residue**, the water the **filtrate** |\n| **Evaporation / crystallisation** | a **dissolved** solid from its solution | salt from sea water |\n| **Distillation** | a **liquid** from a solution | pure water from salty water |\n| **Chromatography** | different **dyes** in an ink | colours in a felt-tip pen |\n\nIn Mauritius, **sea salt** is made in salt pans, for example at **Tamarin**: sea water is let into shallow pools and the Sun's heat evaporates the water, leaving salt crystals. Sugar factories also **crystallise** sugar from boiled cane juice.\n\n**Distillation:** the solution is boiled, the steam is cooled in a **condenser** and drips out as pure water; the salt stays behind."
      }
    ],
    facts: [
      {
        name: "Solution",
        note: "Solute + solvent; e.g. salt (solute) dissolved in water (solvent)."
      },
      {
        name: "Filtration",
        note: "Separates an insoluble solid (residue) from a liquid (filtrate)."
      },
      {
        name: "Evaporation",
        note: "Separates a dissolved solid from its solvent by evaporating the solvent."
      },
      {
        name: "Distillation",
        note: "Boils a solution and condenses the vapour to collect the pure solvent."
      },
      {
        name: "Chromatography",
        note: "Separates the dyes in a mixture as the solvent carries them up paper at different speeds."
      }
    ],
    quiz: [
      {
        q: "In salty water, the salt is the…",
        options: [
          "solvent",
          "filtrate",
          "residue",
          "solute"
        ],
        answer: 3,
        why: "The salt is the substance that dissolves, so it is the solute."
      },
      {
        q: "Which method separates sand from water?",
        options: [
          "Filtration",
          "Distillation",
          "Chromatography",
          "Using a magnet"
        ],
        answer: 0,
        why: "Sand is insoluble, so filter paper traps it while water passes through."
      },
      {
        q: "Ravi dissolves 15 g of salt in 250 g of water. What is the mass of the solution?",
        options: [
          "235 g",
          "250 g",
          "265 g",
          "15 g"
        ],
        answer: 2,
        why: "Mass is conserved: 250 + 15 = 265 g."
      },
      {
        q: "Which method gives you pure drinking water from sea water?",
        options: [
          "Filtration",
          "Distillation",
          "Sieving",
          "Chromatography"
        ],
        answer: 1,
        why: "Distillation boils off the water and condenses it, leaving the salt behind."
      }
    ],
    written: {
      prompt: "Mila has a mixture of sand, salt and iron filings. Describe, step by step, how she can get dry samples of all three. Name each method and say why it works.",
      outline: "Use a magnet to pull out the iron filings (iron is magnetic) (2). Add water and stir to dissolve the salt (1). Filter: sand stays as residue, salt solution passes through as filtrate (2). Dry the sand (1). Evaporate the water from the filtrate to leave salt crystals (2)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "elements-compounds",
    grade: 7,
    title: "Elements, compounds and simple reactions",
    summary: "Atoms and elements, how elements join to make compounds, chemical symbols and formulae, and how to recognise and write a chemical reaction.",
    sections: [
      {
        title: "Atoms, elements and symbols",
        body: "An **atom** is the smallest particle of an element. An **element** is a substance made of only **one type of atom**. There are about 118 elements, listed in the **Periodic Table**.\n\nEach element has a **symbol** of one or two letters. The first letter is always a **capital**, the second is small.\n\n| Element | Symbol | | Element | Symbol |\n|---|---|---|---|---|\n| Hydrogen | H | | Iron | **Fe** |\n| Carbon | C | | Copper | **Cu** |\n| Oxygen | O | | Sodium | **Na** |\n| Nitrogen | N | | Chlorine | Cl |\n| Magnesium | Mg | | Sulfur | S |\n\nSome symbols come from old Latin names: Fe from *ferrum* (iron), Na from *natrium* (sodium).\n\nMost elements are **metals** (shiny, conduct electricity and heat); some are **non-metals** (often dull, poor conductors; many are gases)."
      },
      {
        title: "Compounds and formulae",
        body: "A **compound** forms when atoms of **two or more different elements** are **chemically joined**. A group of atoms joined together is a **molecule**.\n\nA **formula** shows which atoms are in a compound and how many:\n\n- **H₂O** (water): 2 hydrogen atoms, 1 oxygen atom\n- **CO₂** (carbon dioxide): 1 carbon, 2 oxygen\n- **NaCl** (sodium chloride, table salt): 1 sodium, 1 chlorine\n\n**Compound or mixture?**\n\n| Mixture of iron and sulfur | Compound iron sulfide |\n|---|---|\n| no reaction; just stirred together | made by heating: a reaction |\n| any proportions | fixed proportions |\n| iron can be removed with a magnet | not magnetic like iron; hard to separate |\n\nA compound has **different properties** from its elements: sodium is a dangerous metal and chlorine a poisonous gas, but sodium chloride is salt we eat."
      },
      {
        title: "Chemical reactions",
        body: "In a **chemical reaction** new substances are made. Signs include: a **colour change**, **gas** given off (fizzing), **heat or light** given out, or a new solid forming.\n\nWe write reactions as **word equations**: **reactants → products**.\n\n- magnesium + oxygen → magnesium oxide (a bright white flame)\n- carbon + oxygen → carbon dioxide (burning charcoal)\n\nBurning in oxygen is called **combustion**.\n\n**Conservation of mass:** atoms are not made or destroyed, only rearranged. If 24 g of magnesium reacts with 16 g of oxygen, **40 g** of magnesium oxide forms.\n\nA **physical change** (melting, dissolving) makes no new substance and is easy to reverse; a **chemical change** makes a new substance and is usually hard to reverse."
      }
    ],
    facts: [
      {
        name: "Element",
        note: "A substance made of only one type of atom; shown by a symbol such as O, Fe or Na."
      },
      {
        name: "Compound",
        note: "Two or more different elements chemically joined in fixed proportions; e.g. H₂O, CO₂, NaCl."
      },
      {
        name: "Word equation",
        note: "Reactants → products, e.g. magnesium + oxygen → magnesium oxide."
      },
      {
        name: "Conservation of mass",
        note: "The total mass of products equals the total mass of reactants."
      }
    ],
    quiz: [
      {
        q: "What is the symbol for iron?",
        options: [
          "I",
          "Ir",
          "Fe",
          "In"
        ],
        answer: 2,
        why: "Iron's symbol Fe comes from its Latin name, ferrum."
      },
      {
        q: "How many atoms are in one molecule of CO₂?",
        options: [
          "2",
          "3",
          "1",
          "4"
        ],
        answer: 1,
        why: "One carbon atom and two oxygen atoms make 3 atoms."
      },
      {
        q: "Which of these is a chemical change?",
        options: [
          "Ice melting",
          "Sugar dissolving",
          "Water boiling",
          "Charcoal burning"
        ],
        answer: 3,
        why: "Burning makes new substances such as carbon dioxide."
      },
      {
        q: "12 g of carbon burns completely in 32 g of oxygen. What mass of carbon dioxide is made?",
        options: [
          "44 g",
          "20 g",
          "32 g",
          "12 g"
        ],
        answer: 0,
        why: "Mass is conserved: 12 + 32 = 44 g."
      }
    ],
    written: {
      prompt: "Jean heats a mixture of iron filings and sulfur powder. It glows red and a black solid forms. (a) Give two pieces of evidence that a chemical reaction happened. (b) Write a word equation. (c) Give two differences between the starting mixture and the product.",
      outline: "(a) Glowing/heat and light given out (1); new black solid formed, a colour change (1). (b) iron + sulfur → iron sulfide (2). (c) Any two: the mixture can be separated with a magnet, the compound cannot; the mixture is in any proportions, the compound fixed; the compound has new properties; the elements are chemically joined in the compound (2)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "measurement-g7",
    grade: 7,
    title: "Measuring: units, mass, volume and density",
    summary: "Using the right units and instruments to measure, finding volume by displacement, and calculating density to explain why things float or sink.",
    sections: [
      {
        title: "Units and instruments",
        body: "Scientists use **SI units**:\n\n| Quantity | Unit | Instrument |\n|---|---|---|\n| Length | metre (m) | ruler, tape measure |\n| Mass | kilogram (kg) | balance |\n| Time | second (s) | stopwatch |\n| Temperature | degree Celsius (°C) | thermometer |\n| Volume | cubic metre (m³), also cm³ | measuring cylinder |\n\n**Prefixes:** kilo- = × 1 000, centi- = ÷ 100, milli- = ÷ 1 000. So 1 km = 1 000 m, 1 m = 100 cm, 1 kg = 1 000 g.\n\n**1 cm³ = 1 mL**, and 1 litre = 1 000 cm³.\n\nRead a measuring cylinder with your eye **level** with the bottom of the curved surface, the **meniscus**. Repeating a measurement and taking the **mean** makes results more reliable."
      },
      {
        title: "Volume and density",
        body: "**Volume of a regular solid:** length × width × height. A block 5 cm × 2 cm × 3 cm has a volume of **30 cm³**.\n\n**Volume of an irregular solid (displacement):** put water in a measuring cylinder, read it, lower the object in and read again. The rise is the object's volume. Water goes from 50 cm³ to 70 cm³ → volume = **20 cm³**.\n\n**Density** tells you how much mass is packed into each cm³:\n\n**density = mass ÷ volume** (g/cm³)\n\n**Example:** a stone has a mass of 54 g and a volume of 20 cm³. Density = 54 ÷ 20 = **2.7 g/cm³**.\n\nThe density of water is **1 g/cm³**. An object **less dense** than water **floats**; one **denser** than water **sinks**. Wood (about 0.6 g/cm³) floats; iron (about 7.9 g/cm³) sinks. Rearranged: mass = density × volume, and volume = mass ÷ density."
      }
    ],
    facts: [
      {
        name: "Density",
        note: "Density = mass ÷ volume, in g/cm³ (or kg/m³)."
      },
      {
        name: "Density of water",
        note: "1 g/cm³: less dense objects float, denser objects sink."
      },
      {
        name: "Displacement",
        note: "The rise in water level when an object is submerged equals its volume."
      },
      {
        name: "Volume units",
        note: "1 cm³ = 1 mL; 1 litre = 1 000 cm³."
      }
    ],
    quiz: [
      {
        q: "Which instrument measures mass?",
        options: [
          "Measuring cylinder",
          "Balance",
          "Ruler",
          "Thermometer"
        ],
        answer: 1,
        why: "A balance measures mass in grams or kilograms."
      },
      {
        q: "A block has a mass of 60 g and a volume of 40 cm³. What is its density?",
        options: [
          "2.4 g/cm³",
          "0.67 g/cm³",
          "100 g/cm³",
          "1.5 g/cm³"
        ],
        answer: 3,
        why: "60 ÷ 40 = 1.5 g/cm³."
      },
      {
        q: "Water rises from 35 cm³ to 47 cm³ when a key is added. What is the key's volume?",
        options: [
          "12 cm³",
          "47 cm³",
          "82 cm³",
          "35 cm³"
        ],
        answer: 0,
        why: "47 − 35 = 12 cm³."
      },
      {
        q: "An object has a density of 0.8 g/cm³. In water it will…",
        options: [
          "sink",
          "dissolve",
          "float",
          "sink, then float"
        ],
        answer: 2,
        why: "0.8 g/cm³ is less than water's 1 g/cm³, so it floats."
      }
    ],
    written: {
      prompt: "Priya finds a small rock on the beach at Flic en Flac. Its mass is 75 g. She puts it in a measuring cylinder holding 40 cm³ of water and the level rises to 70 cm³. (a) Find the volume of the rock. (b) Calculate its density. (c) Will it float or sink? Explain. (d) Give one way to make her measurements more reliable.",
      outline: "(a) 70 − 40 = 30 cm³ (1). (b) density = 75 ÷ 30 = 2.5 g/cm³ (2, with formula). (c) Sinks (1) because 2.5 g/cm³ is greater than water's 1 g/cm³ (1). (d) Read at eye level with the bottom of the meniscus, or repeat and take a mean (1)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "light-g7",
    grade: 7,
    title: "Light: reflection and refraction",
    summary: "How light travels, how mirrors reflect it, how it bends when it enters glass or water, and how white light splits into colours.",
    sections: [
      {
        title: "How light travels and reflects",
        body: "**Luminous** objects give out their own light (the Sun, a lamp). **Non-luminous** objects are seen because light **reflects** off them into our eyes.\n\nLight travels in **straight lines** at about **300 000 km/s**, much faster than sound. We draw it as **rays** with arrows.\n\n**The law of reflection:** draw a **normal**, a line at 90° to the mirror where the ray hits it.\n\n**angle of incidence = angle of reflection** (both measured from the normal)\n\nIf a ray hits a mirror at 35° to the normal, it reflects at **35°** to the normal.\n\n**Image in a plane mirror:**\n\n- the same size as the object, and upright\n- **laterally inverted** (left and right swapped)\n- as far **behind** the mirror as the object is in front\n\nSmooth surfaces give clear reflections; rough surfaces **scatter** light in all directions (diffuse reflection)."
      },
      {
        title: "Refraction and colour",
        body: "**Refraction** is the bending of light when it passes from one material into another, because it **changes speed**.\n\n- Going **into** a denser material (air → glass or water), light **slows down** and bends **towards** the normal.\n- Coming **out** (glass → air), it speeds up and bends **away from** the normal.\n- A ray hitting the surface along the normal (at 90°) does not bend.\n\n**Effects you can see:** a straw looks bent in a glass of water; the bottom of a lagoon or swimming pool looks **shallower** than it really is.\n\n**Dispersion:** a glass **prism** splits white light into a **spectrum** of colours: **red, orange, yellow, green, blue, indigo, violet**. Violet is bent most, red least. Raindrops do the same and make a **rainbow**, common in Mauritius when the Sun shines after a shower.\n\nA red object looks red because it **reflects red** light and **absorbs** the other colours."
      }
    ],
    facts: [
      {
        name: "Law of reflection",
        note: "Angle of incidence = angle of reflection, both measured from the normal."
      },
      {
        name: "Plane mirror image",
        note: "Same size, upright, laterally inverted, as far behind the mirror as the object is in front."
      },
      {
        name: "Refraction",
        note: "Light bends towards the normal entering a denser material and away from it leaving."
      },
      {
        name: "Spectrum",
        note: "White light splits into red, orange, yellow, green, blue, indigo, violet."
      }
    ],
    quiz: [
      {
        q: "A ray hits a mirror at 50° to the normal. What is the angle of reflection?",
        options: [
          "40°",
          "90°",
          "50°",
          "100°"
        ],
        answer: 2,
        why: "The angle of reflection equals the angle of incidence: 50°."
      },
      {
        q: "When light passes from air into water, it…",
        options: [
          "speeds up and bends away from the normal",
          "does not change",
          "stops",
          "slows down and bends towards the normal"
        ],
        answer: 3,
        why: "Water is denser than air, so light slows and bends towards the normal."
      },
      {
        q: "Which colour is bent the most by a prism?",
        options: [
          "Violet",
          "Red",
          "Green",
          "Yellow"
        ],
        answer: 0,
        why: "Violet light is refracted most, red least."
      },
      {
        q: "Ravi stands 2 m in front of a mirror. How far is he from his image?",
        options: [
          "2 m",
          "4 m",
          "1 m",
          "0 m"
        ],
        answer: 1,
        why: "The image is 2 m behind the mirror, so 2 + 2 = 4 m away."
      }
    ],
    written: {
      prompt: "(a) Draw and label a diagram of a ray of light hitting a plane mirror at 30° to the normal. Mark the angle of reflection. (b) Explain why a swimming pool looks shallower than it really is. (c) Explain why a green leaf looks green in sunlight.",
      outline: "(a) Mirror, normal at 90°, incident ray and reflected ray with arrows, both angles 30° (3). (b) Light from the bottom bends away from the normal as it leaves water into air (1); our brain assumes light travels in straight lines, so traces it back to a higher point (1). (c) The leaf reflects green light into our eyes (1) and absorbs the other colours (1)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "sound-g7",
    grade: 7,
    title: "Sound and hearing",
    summary: "How vibrations make sound, how it travels and echoes, what pitch and loudness depend on, and how the ear works.",
    sections: [
      {
        title: "How sound is made and travels",
        body: "All sounds are made by **vibrations**: a guitar string, the skin of a ravanne drum, your vocal cords.\n\nThe vibrations pass from particle to particle, so sound needs a **medium** (solid, liquid or gas). Sound **cannot travel through a vacuum**, which is why space is silent.\n\n| Medium | Approximate speed of sound |\n|---|---|\n| Air | 340 m/s |\n| Water | 1 500 m/s |\n| Steel | 5 000 m/s |\n\nSound is faster in solids because the particles are closer together.\n\n**Echoes:** sound reflects off hard surfaces. To find a distance, remember the sound goes **there and back**.\n\n**Example:** a shout echoes off a cliff after 2 s. Distance travelled = 340 × 2 = 680 m, so the cliff is **340 m** away.\n\n**Thunder and lightning:** light arrives almost at once. If thunder comes 3 s after the flash, the storm is about 340 × 3 = **1 020 m** (about 1 km) away."
      },
      {
        title: "Pitch, loudness and the ear",
        body: "**Pitch** depends on **frequency**: the number of vibrations per second, measured in **hertz (Hz)**. Faster vibrations → higher pitch. A short, tight string gives a high note.\n\n**Loudness** depends on **amplitude**: the size of the vibration. Bigger vibrations → louder sound. Loudness is measured in **decibels (dB)**.\n\nOn an oscilloscope trace, **taller waves** are louder and **closer-together waves** are higher-pitched.\n\nHumans hear from about **20 Hz to 20 000 Hz**. Dogs and bats hear higher; sound above our range is **ultrasound**.\n\n**The ear:** the outer ear funnels sound to the **eardrum**, which vibrates. Three tiny bones (the **ossicles**) pass the vibrations to the **cochlea**, which turns them into signals sent along the **auditory nerve** to the brain.\n\nVery loud sound (above about 85 dB for long periods) can damage hearing. Use ear protection and keep earphone volume low."
      }
    ],
    facts: [
      {
        name: "Sound needs a medium",
        note: "Sound is vibrations passed between particles; it cannot travel through a vacuum."
      },
      {
        name: "Speed of sound in air",
        note: "About 340 m/s; distance = speed × time (halve for an echo's there-and-back)."
      },
      {
        name: "Pitch and loudness",
        note: "Pitch depends on frequency (Hz); loudness depends on amplitude."
      },
      {
        name: "Human hearing range",
        note: "About 20 Hz to 20 000 Hz."
      }
    ],
    quiz: [
      {
        q: "Why can astronauts not hear each other shout in space?",
        options: [
          "It is too cold",
          "Sound needs a medium and space is a vacuum",
          "Sound is too slow",
          "Helmets block light"
        ],
        answer: 1,
        why: "With no particles, the vibrations cannot be passed on."
      },
      {
        q: "A higher-pitched note has a greater…",
        options: [
          "amplitude",
          "speed",
          "wavelength",
          "frequency"
        ],
        answer: 3,
        why: "Pitch depends on frequency: more vibrations per second sound higher."
      },
      {
        q: "Thunder is heard 5 s after the lightning. About how far away is the storm?",
        options: [
          "1 700 m",
          "340 m",
          "68 m",
          "3 400 m"
        ],
        answer: 0,
        why: "340 × 5 = 1 700 m."
      },
      {
        q: "Which part of the ear first vibrates when sound arrives?",
        options: [
          "Cochlea",
          "Auditory nerve",
          "Eardrum",
          "Ossicles"
        ],
        answer: 2,
        why: "Sound waves make the eardrum vibrate, which then moves the ossicles."
      }
    ],
    written: {
      prompt: "Kavi stands 170 m from a large wall and claps once. (a) How far does the sound travel before he hears the echo? (b) Using 340 m/s, how long after the clap does he hear the echo? (c) He claps louder. What changes about the sound wave, and what stays the same? (d) Explain how the sound reaches his brain.",
      outline: "(a) 170 × 2 = 340 m (1). (b) time = 340 ÷ 340 = 1 s (2). (c) Amplitude increases (1); frequency/pitch and speed stay the same (1). (d) Eardrum vibrates → ossicles → cochlea → signal along the auditory nerve to the brain (2)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "ecosystems-g7",
    grade: 7,
    title: "Ecosystems of Mauritius",
    summary: "How living things depend on each other and their surroundings, food webs, and how Mauritius protects its forests, lagoons and endemic species.",
    sections: [
      {
        title: "Ecosystems and food webs",
        body: "An **ecosystem** is all the living things in an area together with their non-living surroundings (soil, water, light, temperature).\n\n- **Habitat**: the place where an organism lives.\n- **Population**: all the organisms of one species in an area.\n- **Community**: all the populations living together.\n\nEnergy enters almost every food chain from the Sun through **producers** (green plants and algae that photosynthesise). **Consumers** eat other organisms: **herbivores** eat plants, **carnivores** eat animals. **Decomposers** (bacteria and fungi) break down dead material and return minerals to the soil.\n\n**A lagoon food chain:** algae → sea urchin → fish → heron\n\nMany food chains link to make a **food web**. If one population changes, others are affected: if fishing removes too many fish that eat sea urchins, urchin numbers rise and they can overgraze the algae and seagrass."
      },
      {
        title: "Mauritian ecosystems and endemic species",
        body: "Mauritius has several important ecosystems: **native upland forest**, **coral reefs and lagoons**, **mangroves** on muddy coasts, and **wetlands**.\n\nAn **endemic** species lives naturally in one place only. Mauritius has many, because the island was isolated for millions of years:\n\n- **Mauritius kestrel**: in 1974 only four wild birds were known; careful breeding brought it back.\n- **Pink pigeon** and **echo parakeet**: also saved from near extinction.\n- The **dodo**: a flightless bird that became **extinct** in the 17th century, after people arrived with rats, pigs and monkeys and hunted it.\n\n**Threats:** clearing forest for farming and building; **invasive species** brought by people, such as the **Chinese guava** and privet that crowd out native plants, and rats and monkeys that eat eggs; pollution.\n\n**Protection:** the **Black River Gorges National Park**, nature reserves such as **Île aux Aigrettes**, weeding of invasive plants, and breeding programmes.\n\nMangroves are especially useful: they shelter young fish, trap mud and **protect the coast** from waves."
      }
    ],
    facts: [
      {
        name: "Ecosystem",
        note: "All the living organisms in an area together with their non-living environment."
      },
      {
        name: "Producer, consumer, decomposer",
        note: "Producers make food by photosynthesis; consumers eat other organisms; decomposers break down dead material."
      },
      {
        name: "Endemic species",
        note: "A species found naturally in only one place, such as the pink pigeon in Mauritius."
      },
      {
        name: "Invasive species",
        note: "A species brought in by people that spreads and harms native species, e.g. Chinese guava."
      }
    ],
    quiz: [
      {
        q: "In the chain algae → sea urchin → fish → heron, which is the producer?",
        options: [
          "Algae",
          "Sea urchin",
          "Fish",
          "Heron"
        ],
        answer: 0,
        why: "Algae make their own food by photosynthesis."
      },
      {
        q: "What does 'endemic' mean?",
        options: [
          "Very common everywhere",
          "Extinct",
          "Brought in by people",
          "Found naturally in only one place"
        ],
        answer: 3,
        why: "An endemic species lives naturally in one place only."
      },
      {
        q: "Which organisms return minerals from dead leaves to the soil?",
        options: [
          "Herbivores",
          "Producers",
          "Decomposers",
          "Carnivores"
        ],
        answer: 2,
        why: "Bacteria and fungi decompose dead material, releasing minerals."
      },
      {
        q: "Why are invasive plants a problem in Mauritian forests?",
        options: [
          "They are poisonous to tourists",
          "They crowd out native plants",
          "They make too much oxygen",
          "They stop cyclones"
        ],
        answer: 1,
        why: "Plants such as Chinese guava take the light and space native plants need."
      }
    ],
    written: {
      prompt: "(a) Using organisms from a Mauritian lagoon or forest, draw a food chain with four links and label the producer and a carnivore. (b) Explain why native species such as the pink pigeon became endangered. (c) Describe two ways Mauritius is protecting its native ecosystems.",
      outline: "(a) Four links with arrows pointing the way energy flows, producer first and correctly labelled, a carnivore labelled (3). (b) Forest cleared for farming/building (1); introduced animals such as rats and monkeys eat eggs and young (1); invasive plants replace native food plants (1). (c) Any two: national park/nature reserves such as Black River Gorges or Île aux Aigrettes; removing invasive plants; captive breeding and release; marine parks (2)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "revision-g7-science",
    grade: 7,
    title: "Year revision: science skills",
    summary: "Planning a fair test, recording and graphing results, drawing conclusions, and mixed questions from the whole Grade 7 year.",
    sections: [
      {
        title: "Planning a fair test",
        body: "A good investigation starts with a **question** and a **prediction** (what you think will happen and why).\n\n**Variables:**\n\n- **Independent variable**: the one you **change** on purpose.\n- **Dependent variable**: the one you **measure**.\n- **Control variables**: everything you keep **the same** to make it a **fair test**.\n\n**Example:** *Does the temperature of water affect how fast sugar dissolves?*\n\n| Independent | Dependent | Control |\n|---|---|---|\n| water temperature | time for the sugar to dissolve | mass of sugar, volume of water, stirring, type of sugar |\n\n**Repeat** each measurement and calculate the **mean** to make results more reliable. Times 42 s, 40 s and 44 s → mean = 126 ÷ 3 = **42 s**. A result far from the others is an **anomaly**: check it or repeat it."
      },
      {
        title: "Results, graphs and conclusions",
        body: "**Tables:** the independent variable goes in the first column; headings include **units**, e.g. *Temperature (°C)*.\n\n**Graphs:**\n\n- A **bar chart** when the independent variable is in categories (type of material).\n- A **line graph** when both variables are numbers (temperature and time). Put the independent variable on the **x-axis**, use even scales, plot with small crosses and draw a smooth line of best fit.\n\n**Conclusion:** describe the **pattern** and explain it with science. *As the temperature increases, the sugar dissolves faster, because water particles move faster and hit the sugar more often.*\n\n**Evaluation:** say what could be improved, such as using a stopwatch instead of a clock or more repeats.\n\n**Year checklist:** lab safety • skeleton, muscles and breathing • flowers and seeds • particles • mixtures • elements and compounds • density • light • sound • ecosystems."
      }
    ],
    facts: [
      {
        name: "Independent variable",
        note: "The variable you change on purpose."
      },
      {
        name: "Dependent variable",
        note: "The variable you measure."
      },
      {
        name: "Control variables",
        note: "Variables kept the same so the test is fair."
      },
      {
        name: "Mean",
        note: "Add the repeat results and divide by how many there are; leave out anomalies."
      }
    ],
    quiz: [
      {
        q: "Leena tests how the length of a guitar string affects its pitch. The independent variable is…",
        options: [
          "the pitch",
          "the length of the string",
          "the type of guitar",
          "the loudness"
        ],
        answer: 1,
        why: "She changes the length on purpose, so it is the independent variable."
      },
      {
        q: "What is the mean of 18 s, 20 s and 22 s?",
        options: [
          "18 s",
          "22 s",
          "60 s",
          "20 s"
        ],
        answer: 3,
        why: "(18 + 20 + 22) ÷ 3 = 60 ÷ 3 = 20 s."
      },
      {
        q: "Which graph suits 'mass of salt that dissolves' against 'water temperature'?",
        options: [
          "Line graph",
          "Bar chart",
          "Pie chart",
          "Pictogram"
        ],
        answer: 0,
        why: "Both variables are continuous numbers, so a line graph is best."
      },
      {
        q: "A stone has a mass of 36 g and a volume of 12 cm³. Its density is…",
        options: [
          "24 g/cm³",
          "0.33 g/cm³",
          "3 g/cm³",
          "48 g/cm³"
        ],
        answer: 2,
        why: "36 ÷ 12 = 3 g/cm³."
      }
    ],
    written: {
      prompt: "Jean wants to find out whether the temperature of water affects how quickly a sugar cube dissolves. (a) Name the independent, dependent and two control variables. (b) Write a prediction with a reason. (c) His times at 40 °C were 30 s, 34 s and 32 s. Calculate the mean. (d) Which type of graph should he draw, and why?",
      outline: "(a) Independent: water temperature (1); dependent: time to dissolve (1); controls: e.g. volume of water, size/type of sugar cube, stirring (1). (b) Hotter water dissolves it faster because particles move faster (1 + 1 for reason). (c) (30 + 34 + 32) ÷ 3 = 96 ÷ 3 = 32 s (2). (d) Line graph, because both variables are continuous numbers (1)."
    },
    cards: [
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
      ]
    ]
  }
];
