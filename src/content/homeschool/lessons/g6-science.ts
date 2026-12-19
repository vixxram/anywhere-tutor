import type { HsLesson } from "../types";

// Grade 6 science: the full year, one lesson per unit of the year plan, in order.

export const g6Science: HsLesson[] = [
  {
    id: "living-things",
    grade: 6,
    title: "Living things and how we group them",
    summary: "The seven life processes, and how scientists sort living things into groups using keys.",
    sections: [
      {
        title: "What makes something alive?",
        body: "All living things carry out **seven life processes**. Remember them with **MRS GREN**:\n\n- **M**ovement\n- **R**espiration (releasing energy from food)\n- **S**ensitivity (responding to the surroundings)\n- **G**rowth\n- **R**eproduction\n- **E**xcretion (getting rid of waste)\n- **N**utrition (taking in food)\n\nA car moves and uses fuel, but it does not grow or reproduce, so it is **not alive**."
      },
      {
        title: "Grouping living things",
        body: "Scientists **classify** living things by their features.\n\n- **Plants** make their own food using sunlight.\n- **Animals** eat other living things.\n  - **Vertebrates** have a backbone: fish, amphibians, reptiles, birds, mammals.\n  - **Invertebrates** have no backbone: insects, spiders, snails, worms, crabs.\n- **Fungi** (mushrooms, moulds) feed on dead matter.\n- **Micro-organisms** are too small to see without a microscope.\n\nA **branching key** asks yes/no questions to identify a living thing: *Does it have a backbone? → Does it have feathers? → bird.*"
      }
    ],
    facts: [
      {
        name: "MRS GREN",
        note: "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."
      },
      {
        name: "Vertebrates",
        note: "Animals with a backbone: fish, amphibians, reptiles, birds, mammals."
      },
      {
        name: "Branching key",
        note: "Yes/no questions used to identify a living thing."
      }
    ],
    quiz: [
      {
        q: "Which life process means 'getting rid of waste'?",
        options: [
          "Excretion",
          "Nutrition",
          "Sensitivity",
          "Respiration"
        ],
        answer: 0,
        why: "Excretion removes waste made by the body."
      },
      {
        q: "Which animal is an invertebrate?",
        options: [
          "Gecko",
          "Octopus",
          "Tilapia",
          "Bat"
        ],
        answer: 1,
        why: "An octopus has no backbone."
      },
      {
        q: "The Mauritius kestrel has feathers and a backbone. It is a…",
        options: [
          "mammal",
          "reptile",
          "bird",
          "amphibian"
        ],
        answer: 2,
        why: "Feathers mean it is a bird."
      },
      {
        q: "Why is fire not a living thing?",
        options: [
          "It does not move",
          "It is hot",
          "It is orange",
          "It cannot reproduce or respire like an organism"
        ],
        answer: 3,
        why: "Fire does not carry out all seven life processes."
      }
    ],
    written: {
      prompt: "Make a branching key to identify these five animals: dodo, giant tortoise, butterfly, tenrec, frog. Draw it or write it as numbered yes/no questions.",
      outline: "Yes/no questions using real features (backbone? feathers? shell? hair/fur? moist skin?); each animal reached by one path; e.g. backbone no → butterfly; feathers → dodo; shell → tortoise; fur → tenrec; moist skin → frog."
    },
    cards: [
      [
        "What does MRS GREN stand for?",
        "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."
      ],
      [
        "Five vertebrate groups?",
        "Fish, amphibians, reptiles, birds, mammals."
      ],
      [
        "How do plants get food?",
        "They make it using sunlight (photosynthesis)."
      ]
    ]
  },
  {
    id: "plants",
    grade: 6,
    title: "Plants: parts, photosynthesis and life cycle",
    summary: "What each part of a flowering plant does, how plants make their own food, and how they reproduce.",
    sections: [
      {
        title: "Parts of a plant and their jobs",
        body: "- **Roots** hold the plant in the soil and take in **water and minerals**.\n- The **stem** holds the plant up and carries water and food around it.\n- **Leaves** make food for the plant.\n- **Flowers** are for reproduction: they make seeds.\n\nPlants make their food by **photosynthesis**. Leaves use **sunlight** to turn **carbon dioxide** (from the air) and **water** (from the roots) into **sugar** (food), giving out **oxygen**. The green substance that traps light is **chlorophyll**."
      },
      {
        title: "Life cycle of a flowering plant",
        body: "1. **Pollination**: pollen moves from the stamen (male part) to the stigma (female part), carried by insects, birds or wind.\n2. **Fertilisation**: pollen joins with an ovule, which becomes a **seed**.\n3. **Seed dispersal**: seeds are spread by wind, water, animals or by bursting pods. A coconut floats on the sea!\n4. **Germination**: the seed starts to grow when it has water, warmth and air.\n5. The young plant grows, flowers, and the cycle starts again."
      }
    ],
    facts: [
      {
        name: "Photosynthesis",
        note: "Carbon dioxide + water, with sunlight and chlorophyll, make sugar and oxygen."
      },
      {
        name: "Roots",
        note: "Anchor the plant and absorb water and minerals."
      },
      {
        name: "Germination needs",
        note: "Water, warmth and air."
      }
    ],
    quiz: [
      {
        q: "Which part of a plant takes in water?",
        options: [
          "Leaves",
          "Flowers",
          "Roots",
          "Seeds"
        ],
        answer: 2,
        why: "Roots absorb water and minerals from the soil."
      },
      {
        q: "Which gas do plants give out in photosynthesis?",
        options: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Smoke"
        ],
        answer: 1,
        why: "Photosynthesis releases oxygen."
      },
      {
        q: "What carries pollen between flowers?",
        options: [
          "Roots",
          "Insects and wind",
          "Soil",
          "Leaves"
        ],
        answer: 1,
        why: "Insects, birds and wind carry pollen."
      },
      {
        q: "How is a coconut seed dispersed?",
        options: [
          "By floating on water",
          "By wind",
          "By exploding",
          "It is not dispersed"
        ],
        answer: 0,
        why: "Coconuts can float across the sea to new shores."
      }
    ],
    written: {
      prompt: "Explain how a plant makes its own food. Name what the plant needs, where it happens, and what is made.",
      outline: "Photosynthesis happens in leaves; needs sunlight, carbon dioxide from air, water from roots, chlorophyll; makes sugar (food) and gives out oxygen."
    },
    cards: [
      [
        "What is photosynthesis?",
        "How plants use sunlight to make sugar from carbon dioxide and water, giving out oxygen."
      ],
      [
        "What is pollination?",
        "Pollen moving from the stamen to the stigma."
      ],
      [
        "What does a seed need to germinate?",
        "Water, warmth and air."
      ]
    ]
  },
  {
    id: "animals-habitats",
    grade: 6,
    title: "Animals, habitats and food chains",
    summary: "How animals are adapted to where they live, and how energy passes along food chains.",
    sections: [
      {
        title: "Habitats and adaptation",
        body: "A **habitat** is the place where a living thing lives: a forest, a coral reef, a pond, a mountain.\n\nLiving things are **adapted** to their habitat:\n\n- Fish have **gills** to breathe in water and **fins** to swim.\n- The **Mauritius fody** has a short, strong beak for eating seeds and insects.\n- Plants in dry places have thick leaves that store water.\n\nWhen a habitat changes quickly, for example when forests are cut down, animals may not adapt in time. Mauritius has lost many native species this way."
      },
      {
        title: "Food chains",
        body: "A **food chain** shows what eats what. The arrows show the **direction energy flows**.\n\n*sea grass → parrotfish → shark*\n\n- **Producers** (plants) make food from sunlight.\n- **Consumers** eat other living things.\n  - **Herbivores** eat only plants.\n  - **Carnivores** eat only animals.\n  - **Omnivores** eat both.\n- A **predator** hunts **prey**.\n\nMany food chains linked together make a **food web**. If one animal disappears, the others in the web are affected."
      }
    ],
    facts: [
      {
        name: "Habitat",
        note: "The natural home of a plant or animal."
      },
      {
        name: "Producer",
        note: "A plant: it makes its own food and starts every food chain."
      },
      {
        name: "Food chain arrows",
        note: "Point from the food to the eater, showing energy flow."
      }
    ],
    quiz: [
      {
        q: "In 'grass → goat → human', the producer is…",
        options: [
          "the grass",
          "the human",
          "the goat",
          "the Sun"
        ],
        answer: 0,
        why: "Grass makes its own food from sunlight."
      },
      {
        q: "An animal that eats both plants and animals is…",
        options: [
          "a herbivore",
          "an omnivore",
          "a carnivore",
          "a producer"
        ],
        answer: 1,
        why: "Omnivores eat both."
      },
      {
        q: "What do the arrows in a food chain show?",
        options: [
          "Who is bigger",
          "Where animals live",
          "The direction energy flows",
          "Who is faster"
        ],
        answer: 2,
        why: "Energy flows from food to eater."
      },
      {
        q: "Gills are an adaptation for…",
        options: [
          "flying",
          "digging",
          "seeing at night",
          "breathing in water"
        ],
        answer: 3,
        why: "Gills take oxygen from water."
      }
    ],
    written: {
      prompt: "Write a food chain of four living things found on a Mauritian coral reef. Label the producer, herbivore and carnivores. Then explain what might happen if the fish in the middle of your chain were overfished.",
      outline: "A correct 4-link chain starting with a producer (algae/sea grass); labels correct; explains that predators would lose food and decrease, and the producer might overgrow."
    },
    cards: [
      [
        "What starts every food chain?",
        "A producer (a green plant or algae)."
      ],
      [
        "Predator vs prey?",
        "The predator hunts; the prey is hunted."
      ],
      [
        "What is a food web?",
        "Many food chains linked together."
      ]
    ]
  },
  {
    id: "human-body",
    grade: 6,
    title: "The human body: digestion and circulation",
    summary: "How food is broken down, and how the heart and blood carry oxygen and food around the body.",
    sections: [
      {
        title: "The digestive system",
        body: "Digestion breaks food into tiny pieces the body can use.\n\n1. **Mouth**: teeth chew; saliva starts to break down food.\n2. **Oesophagus** (food pipe): carries food to the stomach.\n3. **Stomach**: churns food with acid and juices.\n4. **Small intestine**: food is broken down further and **absorbed into the blood**.\n5. **Large intestine**: water is taken back; waste is formed.\n6. Waste leaves the body.\n\nA **balanced diet** has carbohydrates (energy), proteins (growth), fats, vitamins and minerals, fibre and water."
      },
      {
        title: "The heart and blood",
        body: "The **heart** is a muscle that pumps blood around the body. **Arteries** carry blood away from the heart; **veins** carry it back.\n\nBlood carries **oxygen** from the lungs and **food** from the small intestine to every part of the body, and takes away **carbon dioxide** and waste.\n\nExercise makes your heart beat faster, to send more oxygen to your muscles. Regular exercise keeps the heart healthy."
      }
    ],
    facts: [
      {
        name: "Small intestine",
        note: "Where digested food is absorbed into the blood."
      },
      {
        name: "Arteries and veins",
        note: "Arteries carry blood away from the heart; veins carry it back."
      },
      {
        name: "Balanced diet",
        note: "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water."
      }
    ],
    quiz: [
      {
        q: "Where is digested food absorbed into the blood?",
        options: [
          "Mouth",
          "Stomach",
          "Small intestine",
          "Large intestine"
        ],
        answer: 2,
        why: "The small intestine absorbs digested food."
      },
      {
        q: "Which blood vessels carry blood away from the heart?",
        options: [
          "Veins",
          "Arteries",
          "Nerves",
          "Muscles"
        ],
        answer: 1,
        why: "Arteries carry blood away from the heart."
      },
      {
        q: "Which nutrient helps the body grow and repair?",
        options: [
          "Carbohydrates",
          "Proteins",
          "Fibre",
          "Water"
        ],
        answer: 1,
        why: "Proteins are for growth and repair."
      },
      {
        q: "Why does your heart beat faster when you run?",
        options: [
          "To send more oxygen to the muscles",
          "To digest food",
          "To cool you down",
          "To make you sleepy"
        ],
        answer: 0,
        why: "Working muscles need more oxygen."
      }
    ],
    written: {
      prompt: "Describe the journey of a piece of bread from your mouth until its food reaches your blood. Name each part of the digestive system in order.",
      outline: "Mouth (teeth, saliva) → oesophagus → stomach (churning, acid) → small intestine (absorbed into blood). Correct order and one job for each part."
    },
    cards: [
      [
        "What does the heart do?",
        "Pumps blood around the body."
      ],
      [
        "What does the large intestine do?",
        "Takes back water and forms waste."
      ],
      [
        "What do carbohydrates give us?",
        "Energy."
      ]
    ]
  },
  {
    id: "health-hygiene",
    grade: 6,
    title: "Health, hygiene and a balanced diet",
    summary: "The food groups, why we need each one, and simple habits that stop germs spreading.",
    sections: [
      {
        title: "A balanced diet",
        body: "A **balanced diet** has the right amounts of each food group:\n\n| Food group | Job | Examples |\n|---|---|---|\n| Carbohydrates | energy | rice, bread, farata, potatoes |\n| Proteins | growth and repair | fish, eggs, lentils (dholl), chicken |\n| Fats | stored energy, warmth | oil, butter, nuts |\n| Vitamins and minerals | keep us healthy | fruit, vegetables, milk |\n| Fibre | helps digestion | vegetables, wholemeal bread |\n| Water | every body process | 6–8 glasses a day |\n\nToo much sugar, salt and fat can lead to tooth decay, obesity, diabetes and heart disease, which are common health problems in Mauritius."
      },
      {
        title: "Hygiene and germs",
        body: "**Germs** (bacteria and viruses) are tiny micro-organisms that can cause illness.\n\nGood hygiene habits:\n\n- **Wash your hands** with soap for 20 seconds before eating and after the toilet.\n- Cover coughs and sneezes with a tissue or your elbow.\n- Brush your teeth twice a day.\n- Keep food covered and store it in the fridge.\n- Drink safe, clean water.\n\n**Exercise and sleep** matter too: at least an hour of activity a day and 9–11 hours of sleep for children your age."
      }
    ],
    facts: [
      {
        name: "Carbohydrates",
        note: "Give energy: rice, bread, potatoes."
      },
      {
        name: "Proteins",
        note: "For growth and repair: fish, eggs, lentils."
      },
      {
        name: "Handwashing",
        note: "Soap and water for 20 seconds removes most germs."
      }
    ],
    quiz: [
      {
        q: "Which food is mainly protein?",
        options: [
          "Lentils",
          "Rice",
          "Butter",
          "Apple"
        ],
        answer: 0,
        why: "Lentils (dholl) are rich in protein."
      },
      {
        q: "What is the main job of carbohydrates?",
        options: [
          "Growth",
          "Energy",
          "Fighting germs",
          "Strong bones"
        ],
        answer: 1,
        why: "Carbohydrates are the body's main energy source."
      },
      {
        q: "Which habit best stops germs spreading?",
        options: [
          "Eating quickly",
          "Drinking fizzy drinks",
          "Washing hands with soap",
          "Staying up late"
        ],
        answer: 2,
        why: "Soap removes germs from the hands."
      },
      {
        q: "Which helps digestion?",
        options: [
          "Salt",
          "Sugar",
          "Fat",
          "Fibre"
        ],
        answer: 3,
        why: "Fibre keeps food moving through the gut."
      }
    ],
    written: {
      prompt: "Plan a balanced lunch box for a school day. List what is in it and name the food group of each item. Explain why your lunch is balanced and which drink you chose.",
      outline: "Includes carbohydrate, protein, fruit/vegetable, and water or milk; each item's group named correctly; explanation mentions energy, growth, vitamins and limiting sugar."
    },
    cards: [
      [
        "Food group for growth and repair?",
        "Proteins."
      ],
      [
        "How long to wash hands?",
        "About 20 seconds with soap."
      ],
      [
        "Two problems from too much sugar?",
        "Tooth decay, obesity or diabetes."
      ]
    ]
  },
  {
    id: "matter",
    grade: 6,
    title: "Solids, liquids and gases",
    summary: "The three states of matter, how materials change state, and reversible and irreversible changes.",
    sections: [
      {
        title: "Three states of matter",
        body: "- **Solids** keep their shape and volume: ice, wood, stone.\n- **Liquids** take the shape of their container but keep their volume: water, oil, milk.\n- **Gases** spread out to fill any space: air, steam, carbon dioxide.\n\nThe particles in a solid are close and fixed; in a liquid close but moving; in a gas far apart and moving fast."
      },
      {
        title: "Changing state",
        body: "- **Melting**: solid → liquid (ice melts at 0 °C)\n- **Freezing**: liquid → solid\n- **Evaporation / boiling**: liquid → gas (water boils at 100 °C)\n- **Condensation**: gas → liquid (water droplets on a cold glass)\n\nThese are **reversible** changes: you can change them back. **Irreversible** changes make new materials and cannot be undone: burning wood, cooking an egg, rusting iron.\n\nThe **water cycle** uses evaporation and condensation: the sun evaporates sea water, it condenses into clouds, and falls as rain."
      }
    ],
    facts: [
      {
        name: "Melting point of ice",
        note: "0 °C."
      },
      {
        name: "Boiling point of water",
        note: "100 °C at sea level."
      },
      {
        name: "Irreversible change",
        note: "Makes a new material and cannot be undone: burning, cooking, rusting."
      }
    ],
    quiz: [
      {
        q: "Which is a gas?",
        options: [
          "Ice",
          "Steam",
          "Sand",
          "Juice"
        ],
        answer: 1,
        why: "Steam is water as a gas."
      },
      {
        q: "Water droplets forming on a cold glass is called:",
        options: [
          "Melting",
          "Evaporation",
          "Condensation",
          "Freezing"
        ],
        answer: 2,
        why: "Water vapour turns back into liquid: condensation."
      },
      {
        q: "Which change is irreversible?",
        options: [
          "Melting chocolate",
          "Freezing water",
          "Cooking an egg",
          "Dissolving sugar"
        ],
        answer: 2,
        why: "A cooked egg cannot become raw again."
      },
      {
        q: "At what temperature does water boil?",
        options: [
          "0 °C",
          "37 °C",
          "50 °C",
          "100 °C"
        ],
        answer: 3,
        why: "Water boils at 100 °C."
      }
    ],
    written: {
      prompt: "Explain the water cycle in Mauritius in four or five sentences. Use the words evaporation, condensation and rain.",
      outline: "Sun heats sea/rivers; water evaporates into water vapour; vapour rises and cools; condensation forms clouds; water falls as rain and flows back to the sea. Correct use of the three words."
    },
    cards: [
      [
        "Solid → liquid",
        "Melting."
      ],
      [
        "Gas → liquid",
        "Condensation."
      ],
      [
        "Give two irreversible changes",
        "Burning wood, cooking an egg (also rusting)."
      ]
    ]
  },
  {
    id: "water-cycle",
    grade: 6,
    title: "Water: the water cycle and saving water",
    summary: "How water moves between the sea, the sky and the land, and why Mauritius must use water wisely.",
    sections: [
      {
        title: "The water cycle",
        body: "Water is always moving in a cycle:\n\n1. **Evaporation:** the Sun heats water in the sea, rivers and lakes. It turns into **water vapour** and rises.\n2. **Condensation:** high up, the vapour cools and turns into tiny droplets, forming **clouds**.\n3. **Precipitation:** the droplets join and fall as **rain**.\n4. **Collection:** rain runs into rivers, soaks into the ground or fills reservoirs, and flows back to the sea.\n\nIn Mauritius, the **central plateau** gets much more rain than the coasts, because moist south-east trade winds rise over the high land and cool."
      },
      {
        title: "Saving water",
        body: "Mauritius stores water in **reservoirs** such as Mare aux Vacoas, Midlands and Bagatelle. In the dry season (around September to December) levels can fall and water cuts happen.\n\nWays to save water at home:\n\n- Turn off the tap while brushing your teeth.\n- Take short showers instead of baths.\n- Fix dripping taps.\n- Collect rainwater for the garden.\n- Water plants in the evening, when less evaporates.\n\nKeeping rivers clean matters too: rubbish and chemicals pollute the water we drink."
      }
    ],
    facts: [
      {
        name: "Evaporation",
        note: "Liquid water turns to water vapour when heated."
      },
      {
        name: "Condensation",
        note: "Water vapour cools and turns back into liquid droplets: clouds."
      },
      {
        name: "Precipitation",
        note: "Water falling from clouds as rain, hail or snow."
      }
    ],
    quiz: [
      {
        q: "What forms when water vapour cools high in the sky?",
        options: [
          "Clouds",
          "Rivers",
          "Wind",
          "Salt"
        ],
        answer: 0,
        why: "Condensation forms the droplets that make clouds."
      },
      {
        q: "Which stage is rain?",
        options: [
          "Evaporation",
          "Precipitation",
          "Condensation",
          "Collection"
        ],
        answer: 1,
        why: "Precipitation is water falling from clouds."
      },
      {
        q: "Mare aux Vacoas is…",
        options: [
          "a mountain",
          "a beach",
          "a reservoir",
          "a river mouth"
        ],
        answer: 2,
        why: "It is one of Mauritius's main reservoirs."
      },
      {
        q: "Which saves the most water?",
        options: [
          "A bath",
          "Leaving the tap running",
          "Washing the car daily",
          "A short shower"
        ],
        answer: 3,
        why: "A short shower uses far less water than a bath."
      }
    ],
    written: {
      prompt: "Draw and label the water cycle. Then write three sentences explaining why the central plateau of Mauritius is wetter than the coast.",
      outline: "Diagram with evaporation, condensation, precipitation, collection and arrows; explanation that moist trade winds rise over high land, cool, condense and fall as rain."
    },
    cards: [
      [
        "Four stages of the water cycle?",
        "Evaporation, condensation, precipitation, collection."
      ],
      [
        "What heats the water to start the cycle?",
        "The Sun."
      ],
      [
        "One way to save water?",
        "Turn off the tap while brushing your teeth."
      ]
    ]
  },
  {
    id: "forces-g6",
    grade: 6,
    title: "Forces: pushes, pulls, friction and magnets",
    summary: "What forces do, how friction and air resistance slow things down, and how magnets attract and repel.",
    sections: [
      {
        title: "Forces and friction",
        body: "A **force** is a **push** or a **pull**. Forces can make things start moving, stop, speed up, slow down, change direction or change shape.\n\nForces are measured in **newtons (N)** with a forcemeter.\n\n- **Gravity** pulls everything towards the Earth. It gives us our **weight**.\n- **Friction** acts between surfaces and slows things down. Rough surfaces make more friction. Friction is useful (shoe grips, brakes) but wastes energy in machines.\n- **Air resistance** and **water resistance** are friction from air and water. **Streamlined** shapes, like a fish or a racing car, reduce them."
      },
      {
        title: "Magnets",
        body: "A magnet has a **north pole** and a **south pole**.\n\n- **Opposite poles attract** (N and S pull together).\n- **Like poles repel** (N and N push apart).\n\nMagnets attract **magnetic materials**: iron, steel, nickel and cobalt. They do **not** attract wood, plastic, copper, aluminium or paper.\n\nThe Earth acts like a giant magnet, so a **compass** needle points north. Magnets are used in fridge doors, speakers, motors and for sorting cans in recycling."
      }
    ],
    facts: [
      {
        name: "Force",
        note: "A push or a pull, measured in newtons (N)."
      },
      {
        name: "Friction",
        note: "A force between surfaces that slows movement."
      },
      {
        name: "Magnetic poles",
        note: "Like poles repel; opposite poles attract."
      }
    ],
    quiz: [
      {
        q: "What unit are forces measured in?",
        options: [
          "Newtons",
          "Kilograms",
          "Metres",
          "Litres"
        ],
        answer: 0,
        why: "The newton (N)."
      },
      {
        q: "Which surface gives the most friction?",
        options: [
          "Ice",
          "Sandpaper",
          "Polished floor",
          "Glass"
        ],
        answer: 1,
        why: "Sandpaper is the roughest."
      },
      {
        q: "Two north poles are brought together. They…",
        options: [
          "attract",
          "do nothing",
          "repel",
          "become south poles"
        ],
        answer: 2,
        why: "Like poles repel."
      },
      {
        q: "Which object would a magnet pick up?",
        options: [
          "A copper coin",
          "An aluminium can",
          "A plastic spoon",
          "A steel paper clip"
        ],
        answer: 3,
        why: "Steel contains iron, which is magnetic."
      }
    ],
    written: {
      prompt: "Plan a fair test to find which shoe sole has the most grip (friction). Say what you will change, what you will measure, and what you will keep the same.",
      outline: "Change: type of shoe/sole. Measure: force on a forcemeter to start the shoe sliding (or slope angle). Keep the same: surface, mass in the shoe, how it is pulled. Repeat readings for reliability."
    },
    cards: [
      [
        "What gives us weight?",
        "Gravity."
      ],
      [
        "Why are racing cars streamlined?",
        "To reduce air resistance."
      ],
      [
        "Four magnetic metals?",
        "Iron, steel, nickel, cobalt."
      ]
    ]
  },
  {
    id: "electricity",
    grade: 6,
    title: "Electricity and circuits",
    summary: "Simple circuits, conductors and insulators, and staying safe with electricity.",
    sections: [
      {
        title: "Simple circuits",
        body: "A **circuit** is a complete loop that electricity flows round. A simple circuit has a **cell** (battery), **wires** and a **component** such as a bulb or buzzer.\n\nIf there is a **gap** in the circuit, electricity cannot flow and the bulb will not light. A **switch** opens and closes the gap.\n\nAdding **more cells** makes a bulb brighter. Adding **more bulbs** in a row makes each bulb dimmer."
      },
      {
        title: "Conductors, insulators and safety",
        body: "**Conductors** let electricity pass through: metals such as copper, iron and aluminium.\n\n**Insulators** do not: plastic, rubber, wood, glass. Wires are copper inside plastic, so we can touch them safely.\n\n**Safety:**\n- Never touch sockets or plugs with wet hands.\n- Never push objects into sockets.\n- Stay away from fallen power lines, especially after a cyclone.\n- Mains electricity can kill; batteries are safe for experiments."
      }
    ],
    facts: [
      {
        name: "Complete circuit",
        note: "Electricity flows only around a complete loop with no gaps."
      },
      {
        name: "Conductors",
        note: "Metals such as copper let electricity through."
      },
      {
        name: "Insulators",
        note: "Plastic, rubber, wood and glass do not let electricity through."
      }
    ],
    quiz: [
      {
        q: "Which material is a good conductor?",
        options: [
          "Plastic",
          "Copper",
          "Rubber",
          "Wood"
        ],
        answer: 1,
        why: "Copper is a metal and conducts electricity."
      },
      {
        q: "What does a switch do?",
        options: [
          "Makes electricity",
          "Opens and closes a gap in the circuit",
          "Stores electricity",
          "Makes the bulb brighter"
        ],
        answer: 1,
        why: "A switch breaks or completes the circuit."
      },
      {
        q: "What happens if you add another cell?",
        options: [
          "The bulb is brighter",
          "The bulb goes out",
          "Nothing",
          "The bulb is dimmer"
        ],
        answer: 0,
        why: "More cells push more electricity through the bulb."
      },
      {
        q: "Why are wires covered in plastic?",
        options: [
          "To look nice",
          "Plastic is an insulator, so they are safe to touch",
          "To make them conduct better",
          "To keep them cool"
        ],
        answer: 1,
        why: "Plastic insulates."
      }
    ],
    written: {
      prompt: "Draw or describe a circuit with a cell, a switch and a bulb. Explain what happens when the switch is open and when it is closed, and why.",
      outline: "Complete loop: cell, wires, switch, bulb. Switch open: gap, no current, bulb off. Switch closed: complete circuit, current flows, bulb lights."
    },
    cards: [
      [
        "What is an insulator?",
        "A material that does not let electricity through, e.g. plastic."
      ],
      [
        "Why might a bulb not light?",
        "There is a gap in the circuit, or the cell or bulb is broken."
      ],
      [
        "Two safety rules",
        "No wet hands near sockets; keep away from fallen power lines."
      ]
    ]
  },
  {
    id: "light-sound",
    grade: 6,
    title: "Light, shadows and sound",
    summary: "How light travels and makes shadows, and how sounds are made by vibrations and travel to our ears.",
    sections: [
      {
        title: "Light and shadows",
        body: "**Light sources** give out light: the Sun, a lamp, a fire. The Moon is **not** a light source; it reflects sunlight.\n\nLight travels in **straight lines**. We see an object when light from it enters our eyes.\n\n- **Transparent** materials let light through (clear glass).\n- **Translucent** materials let some through (frosted glass, tissue paper).\n- **Opaque** materials block light (wood, metal) and make **shadows**.\n\nA shadow is longest when the light source is low, so shadows are long in the early morning and evening and shortest at midday.\n\n**Never look straight at the Sun**: it can damage your eyes."
      },
      {
        title: "Sound",
        body: "Sounds are made when objects **vibrate**. A guitar string, a drum skin and your vocal cords all vibrate.\n\nSound travels as vibrations through a **medium**: solids, liquids and gases. It travels fastest through solids and **cannot travel through a vacuum** (empty space), so there is no sound in space.\n\n- **Pitch** is how high or low a sound is. Short, tight or thin strings vibrate faster and give a **higher** pitch.\n- **Volume** is how loud it is. Bigger vibrations make **louder** sounds.\n\nLoud sounds can damage hearing; ear defenders protect workers."
      }
    ],
    facts: [
      {
        name: "Light travels",
        note: "In straight lines; opaque objects block it and make shadows."
      },
      {
        name: "Sound",
        note: "Made by vibrations; cannot travel through a vacuum."
      },
      {
        name: "Pitch",
        note: "Faster vibrations make a higher pitch."
      }
    ],
    quiz: [
      {
        q: "Which is a light source?",
        options: [
          "A candle flame",
          "The Moon",
          "A mirror",
          "A white wall"
        ],
        answer: 0,
        why: "A flame gives out its own light."
      },
      {
        q: "Frosted glass is…",
        options: [
          "transparent",
          "translucent",
          "opaque",
          "a light source"
        ],
        answer: 1,
        why: "It lets some light through but you cannot see clearly."
      },
      {
        q: "When is your shadow shortest?",
        options: [
          "Early morning",
          "Evening",
          "Midday",
          "At night"
        ],
        answer: 2,
        why: "The Sun is highest at midday."
      },
      {
        q: "How do you make a guitar note higher?",
        options: [
          "Loosen the string",
          "Use a longer string",
          "Pluck more gently",
          "Tighten the string"
        ],
        answer: 3,
        why: "A tighter string vibrates faster, giving a higher pitch."
      }
    ],
    written: {
      prompt: "Explain, in five or six sentences, how you hear a friend calling you from across the garden. Use the words vibrate, air, travel and ear.",
      outline: "Vocal cords vibrate; vibrations pass through the air; sound travels to the listener; the eardrum vibrates; the brain recognises the sound. Uses all four words correctly."
    },
    cards: [
      [
        "Why can't sound travel in space?",
        "There is no medium (it is a vacuum)."
      ],
      [
        "Opaque means…",
        "Lets no light through."
      ],
      [
        "Bigger vibrations make a sound…",
        "Louder."
      ]
    ]
  },
  {
    id: "earth-space",
    grade: 6,
    title: "The Earth, the Sun and the Moon",
    summary: "Why we have day and night, years and seasons, and why the Moon seems to change shape.",
    sections: [
      {
        title: "Day, night and years",
        body: "The **Earth spins** on its axis once every **24 hours**. The side facing the Sun has **day**; the side facing away has **night**. The Sun seems to rise in the **east** and set in the **west**.\n\nThe Earth **orbits** (travels round) the Sun once every **365¼ days**: one **year**. Every four years we add a day, 29 February, to make a **leap year**.\n\nThe Earth's axis is **tilted**, which gives us seasons. Mauritius is in the **southern hemisphere**, so our summer is from November to April and our winter from May to October."
      },
      {
        title: "The Moon and the Solar System",
        body: "The **Moon** orbits the Earth about once every **28 days**. We see the part lit by the Sun, so its shape seems to change: **new moon, crescent, half (quarter), gibbous, full moon**, and back again. These are the **phases of the Moon**.\n\nThe **Solar System** is the Sun and everything that orbits it. The eight planets, in order from the Sun:\n\n**M**ercury, **V**enus, **E**arth, **M**ars, **J**upiter, **S**aturn, **U**ranus, **N**eptune\n\n*My Very Easy Method Just Speeds Up Naming.*\n\nThe Sun is a **star**, much bigger than the Earth."
      }
    ],
    facts: [
      {
        name: "Day and night",
        note: "Caused by the Earth spinning once every 24 hours."
      },
      {
        name: "A year",
        note: "The time for the Earth to orbit the Sun: 365¼ days."
      },
      {
        name: "Phases of the Moon",
        note: "The changing shape we see as the Moon orbits the Earth (about 28 days)."
      }
    ],
    quiz: [
      {
        q: "What causes day and night?",
        options: [
          "The Earth spinning on its axis",
          "The Sun orbiting the Earth",
          "The Moon blocking the Sun",
          "Clouds"
        ],
        answer: 0,
        why: "The Earth turns once every 24 hours."
      },
      {
        q: "How long does the Earth take to orbit the Sun?",
        options: [
          "24 hours",
          "365¼ days",
          "28 days",
          "12 hours"
        ],
        answer: 1,
        why: "That is one year."
      },
      {
        q: "Which planet is closest to the Sun?",
        options: [
          "Venus",
          "Mars",
          "Mercury",
          "Earth"
        ],
        answer: 2,
        why: "Mercury is the first planet."
      },
      {
        q: "In Mauritius, December is…",
        options: [
          "winter",
          "autumn",
          "spring",
          "summer"
        ],
        answer: 3,
        why: "Mauritius is in the southern hemisphere, so December is summer."
      }
    ],
    written: {
      prompt: "Watch the Moon for a week (or look up photos) and draw its shape each night. Then explain in your own words why the Moon seems to change shape.",
      outline: "Drawings in a sensible sequence; explanation that the Moon does not make light, it reflects sunlight, and as it orbits the Earth we see different amounts of its lit half."
    },
    cards: [
      [
        "The order of the planets?",
        "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."
      ],
      [
        "Is the Sun a planet or a star?",
        "A star."
      ],
      [
        "What is a leap year?",
        "A year with 366 days, every four years."
      ]
    ]
  },
  {
    id: "psac-revision-science",
    grade: 6,
    title: "PSAC revision: thinking like a scientist",
    summary: "Fair tests, reading results, and writing clear conclusions, with practice from the whole year.",
    sections: [
      {
        title: "Fair tests and variables",
        body: "In a **fair test** you change **only one thing** at a time.\n\n- **Independent variable:** what you change.\n- **Dependent variable:** what you measure.\n- **Control variables:** what you keep the same.\n\n*Question: Does the amount of water affect how tall a bean plant grows?*\n\n- Change: amount of water each day\n- Measure: height of the plant after two weeks\n- Keep the same: type of bean, soil, pot size, light, temperature\n\nRepeat the test and take an **average** to make results **reliable**."
      },
      {
        title: "Results and conclusions",
        body: "Record results in a **table** with units in the headings. Show them in a **bar chart** (for groups) or a **line graph** (for changes over time).\n\nA good **conclusion** answers the question using the results:\n\n*The more water the bean plant got, the taller it grew, up to 50 ml a day. With 100 ml, it grew less, because the soil was waterlogged.*\n\nLook for **patterns** (*the more…, the more…*) and results that do not fit (**anomalies**), and suggest how to improve the test."
      }
    ],
    facts: [
      {
        name: "Fair test",
        note: "Change one variable, measure one, keep all others the same."
      },
      {
        name: "Reliable results",
        note: "Repeat the test and take an average."
      },
      {
        name: "Conclusion",
        note: "Answers the question using a pattern in the results."
      }
    ],
    quiz: [
      {
        q: "In a test of which paper towel soaks up most water, what do you change?",
        options: [
          "The type of paper towel",
          "The amount of water",
          "The size of the towel",
          "The time"
        ],
        answer: 0,
        why: "The type of towel is the independent variable."
      },
      {
        q: "Why repeat a test?",
        options: [
          "To make it longer",
          "To make results more reliable",
          "To change the answer",
          "To use more equipment"
        ],
        answer: 1,
        why: "Averages reduce the effect of odd results."
      },
      {
        q: "Which graph best shows a plant's height each day?",
        options: [
          "Pie chart",
          "Pictogram",
          "Line graph",
          "Venn diagram"
        ],
        answer: 2,
        why: "Line graphs show change over time."
      },
      {
        q: "An 'anomaly' is…",
        options: [
          "the best result",
          "the question",
          "the conclusion",
          "a result that does not fit the pattern"
        ],
        answer: 3,
        why: "It stands out from the others."
      }
    ],
    written: {
      prompt: "Ice cubes were placed in four places and timed until they melted: fridge 95 min, classroom 32 min, sunny window 14 min, outside in shade 25 min. Draw a results table, say which place was warmest, and write a conclusion.",
      outline: "Table with place and time (minutes); sunny window warmest because the ice melted fastest; conclusion: the warmer the place, the faster ice melts; may suggest repeating or using the same size of ice cube."
    },
    cards: [
      [
        "Variable you change?",
        "Independent variable."
      ],
      [
        "Variable you measure?",
        "Dependent variable."
      ],
      [
        "Bar chart or line graph for change over time?",
        "Line graph."
      ]
    ]
  }
];
