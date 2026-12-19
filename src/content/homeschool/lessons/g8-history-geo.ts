import type { HsLesson } from "../types";

// Grade 8 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g8HistoryGeo: HsLesson[] = [
  {
    id: "plate-tectonics",
    grade: 8,
    title: "Volcanoes, earthquakes and plate tectonics",
    summary: "The structure of the Earth, plate boundaries, and how Mauritius was formed by volcanic activity.",
    sections: [
      {
        title: "Inside the Earth",
        body: "The Earth has layers: the thin **crust**, the hot **mantle**, the liquid **outer core** and solid **inner core**.\n\nThe crust is broken into **tectonic plates** that move a few centimetres a year, carried by **convection currents** in the mantle.\n\nAt plate boundaries:\n- **Destructive** (plates meet): one plate sinks; volcanoes and strong earthquakes.\n- **Constructive** (plates move apart): magma rises; new crust forms.\n- **Conservative** (plates slide past): earthquakes, no volcanoes."
      },
      {
        title: "How Mauritius formed",
        body: "Mauritius is a **volcanic island**, about **8 million years old**. It formed over a **hotspot**, a place where hot magma rises through the middle of a plate. Volcanic eruptions built the island up from the sea floor. Réunion lies over the hotspot today, so it is younger and still has an active volcano, **Piton de la Fournaise**.\n\nVolcanic features in Mauritius: craters such as **Trou aux Cerfs** in Curepipe and **Grand Bassin**, and fertile volcanic soils."
      }
    ],
    facts: [
      {
        name: "Layers of the Earth",
        note: "Crust, mantle, outer core (liquid), inner core (solid)."
      },
      {
        name: "Hotspot",
        note: "A place where magma rises through the middle of a plate, building volcanic islands like Mauritius."
      },
      {
        name: "Constructive boundary",
        note: "Plates move apart and new crust forms."
      }
    ],
    quiz: [
      {
        q: "Which layer is liquid?",
        options: [
          "Crust",
          "Inner core",
          "Outer core",
          "None"
        ],
        answer: 2,
        why: "The outer core is liquid."
      },
      {
        q: "How was Mauritius formed?",
        options: [
          "By a meteorite",
          "By volcanic activity over a hotspot",
          "By coral only",
          "It broke off Africa"
        ],
        answer: 1,
        why: "Volcanoes over a hotspot built it."
      },
      {
        q: "Which island has an active volcano today?",
        options: [
          "Mauritius",
          "Réunion",
          "Rodrigues",
          "Agaléga"
        ],
        answer: 1,
        why: "Piton de la Fournaise on Réunion is active."
      },
      {
        q: "What moves the tectonic plates?",
        options: [
          "Wind",
          "Convection currents in the mantle",
          "Tides",
          "Earthquakes"
        ],
        answer: 1,
        why: "Convection in the mantle drags the plates."
      }
    ],
    written: {
      prompt: "Explain how Trou aux Cerfs is evidence that Mauritius is a volcanic island, and describe how the island was formed.",
      outline: "Trou aux Cerfs is a dormant/extinct volcanic crater; Mauritius formed ~8 million years ago over a hotspot; magma rose through the plate; repeated eruptions built the island above sea level; fertile volcanic soils."
    },
    cards: [
      [
        "What is a hotspot?",
        "A place where magma rises through the middle of a plate."
      ],
      [
        "Name a volcanic crater in Mauritius",
        "Trou aux Cerfs (also Grand Bassin)."
      ],
      [
        "Three types of plate boundary",
        "Destructive, constructive, conservative."
      ]
    ]
  },
  {
    id: "volcanic-mauritius",
    grade: 8,
    title: "How Mauritius was made: a volcanic island",
    summary: "How eruptions over millions of years built Mauritius, and how its mountains, plateau, craters, reef and lagoon came to be.",
    sections: [
      {
        title: "Two great periods of eruptions",
        body: "Mauritius rose from the floor of the Indian Ocean, about 4 000 m deep, as lava piled up over a **hotspot**. Geologists describe two main phases:\n\n1. **The old volcanic phase** (from about 8 million years ago): eruptions built a large **shield volcano**, a broad dome of runny **basalt** lava.\n2. **A long quiet period**: rain, rivers and waves **eroded** the old volcano. Its centre wore away, leaving rings of steep ridges.\n3. **The young volcanic phase** (much more recent): new eruptions poured lava into the middle of the island and built small cones and craters.\n\nThe remains of the old volcano are the **mountain ranges** near the coast: the **Moka range** (with Le Pouce and Pieter Both), the **Black River range** and the **Bambous range**. The highest point, **Piton de la Petite Rivière Noire**, is 828 m.\n\nThe younger lavas formed the **central plateau** (Curepipe, Vacoas, Midlands), about 550–650 m high."
      },
      {
        title: "Landforms you can still see",
        body: "| Landform | How it formed | Example |\n|---|---|---|\n| Crater | Mouth of a small volcanic cone | Trou aux Cerfs, Bassin Blanc |\n| Crater lake | Rain fills a crater | Grand Bassin |\n| Ridge or peak | Left after erosion of the old volcano | Le Pouce, Pieter Both |\n| Gorge | River cuts down through layers of lava | Black River Gorges |\n| Waterfall | River drops over a hard lava step | Chamarel, Tamarind Falls |\n\n**Volcanic soils** are rich in minerals, which helped farming; but many fields are full of **basalt boulders**, which farmers piled into heaps and walls.\n\nWhen eruptions stopped, **coral** grew on the shallow rock shelf around the island. It built a **fringing reef** that encloses a warm **lagoon** around most of the coast. Along parts of the **south coast** (for example Gris Gris) there is little or no reef, so waves crash straight onto the cliffs."
      }
    ],
    facts: [
      {
        name: "Hotspot",
        note: "A place where magma rises through the middle of a plate; it built Mauritius about 8 million years ago."
      },
      {
        name: "Shield volcano",
        note: "A broad, gently sloping volcano built by runny basalt lava."
      },
      {
        name: "Old and young volcanic phases",
        note: "The old phase built a large volcano later eroded into coastal ranges; the young phase built the central plateau and craters."
      },
      {
        name: "Fringing reef",
        note: "A coral reef growing close to the shore, enclosing a lagoon."
      },
      {
        name: "Highest point",
        note: "Piton de la Petite Rivière Noire, 828 m."
      }
    ],
    quiz: [
      {
        q: "The mountain ranges near the coast of Mauritius are mostly…",
        options: [
          "remains of the old volcano left after erosion",
          "coral reefs lifted out of the sea",
          "young volcanoes still erupting",
          "pieces of Africa"
        ],
        answer: 0,
        why: "Erosion wore away the centre of the old shield volcano, leaving ridges such as the Moka range."
      },
      {
        q: "Grand Bassin is an example of…",
        options: [
          "a gorge",
          "a fringing reef",
          "a crater lake",
          "a delta"
        ],
        answer: 2,
        why: "Rainwater filled an old volcanic crater."
      },
      {
        q: "Which rock makes up most of Mauritius?",
        options: [
          "Granite",
          "Basalt",
          "Limestone",
          "Sandstone"
        ],
        answer: 1,
        why: "Mauritius is built of basalt lava."
      },
      {
        q: "Why do big waves reach the cliffs at Gris Gris?",
        options: [
          "The lagoon is very deep there",
          "There is a river mouth",
          "The trade winds stop there",
          "There is little or no coral reef to break them"
        ],
        answer: 3,
        why: "Without a reef, the ocean waves reach the shore directly."
      }
    ],
    written: {
      prompt: "Describe how Mauritius was formed, from the first eruptions to the growth of the coral reef. Use the names of at least three landforms as evidence.",
      outline: "Hotspot under the plate; magma erupted on the sea floor about 8 million years ago; basalt shield volcano built above sea level; long quiet period of erosion left coastal ranges (Moka, Black River, Bambous); young eruptions formed the central plateau and craters (Trou aux Cerfs, Bassin Blanc, Grand Bassin); rivers cut gorges and waterfalls; coral grew on the shallow shelf forming a fringing reef and lagoon. Clear order and at least three named landforms."
    },
    cards: [
      [
        "What type of volcano first built Mauritius?",
        "A shield volcano of basalt lava."
      ],
      [
        "Name two craters in Mauritius",
        "Trou aux Cerfs and Bassin Blanc (Grand Bassin is a crater lake)."
      ],
      [
        "Highest mountain of Mauritius",
        "Piton de la Petite Rivière Noire, 828 m."
      ],
      [
        "What encloses the lagoon?",
        "A fringing coral reef."
      ]
    ]
  },
  {
    id: "climate-change",
    grade: 8,
    title: "Climate change and small islands",
    summary: "What causes climate change, why small islands like Mauritius are especially at risk, and how we can respond.",
    sections: [
      {
        title: "The greenhouse effect and its causes",
        body: "The Sun's energy warms the Earth. Some heat escapes back to space, but **greenhouse gases** in the atmosphere trap part of it. This natural **greenhouse effect** keeps the planet warm enough to live on.\n\nSince the 1800s, people have added more greenhouse gases:\n\n- **Carbon dioxide (CO₂)**: from burning **coal, oil and gas** in power stations, cars and factories, and from cutting down forests.\n- **Methane**: from livestock, rice fields and rubbish dumps.\n\nThe extra gases trap more heat. This is **global warming**, and the wider changes it brings (to rain, storms and sea level) are called **climate change**.\n\nTwo key responses:\n- **Mitigation**: cutting emissions, for example solar and wind power, public transport such as the **Metro Express**, planting trees.\n- **Adaptation**: preparing for changes we cannot avoid, for example better drains, sea walls, stronger buildings.\n\nIn the **Paris Agreement** (2015), countries agreed to try to keep warming well below 2 °C, aiming for 1.5 °C."
      },
      {
        title: "Why small islands are at risk",
        body: "**Small Island Developing States (SIDS)**, such as Mauritius, Seychelles and the Maldives, produce very little of the world's emissions but face some of the worst effects.\n\n| Effect | What it means for Mauritius |\n|---|---|\n| Sea-level rise | **Beach erosion** at places like Flic en Flac and Mon Choisy; coastal roads and hotels at risk |\n| Warmer seas | **Coral bleaching**: corals lose their colour and can die, weakening the reef that protects the lagoon |\n| Heavier rainfall | **Flash floods** in towns, as happened in Port Louis in 2013 |\n| Stronger cyclones | More damage to homes, crops and power lines |\n| Changing rainfall | Dry spells that lower reservoirs and hurt farming |\n\nTourism and fishing, two big parts of the economy, both depend on healthy beaches and reefs. So protecting the coast is protecting jobs.\n\nUseful local actions: replanting **mangroves**, which hold the shore and shelter young fish; keeping drains clear; saving electricity; and avoiding single-use plastic."
      }
    ],
    facts: [
      {
        name: "Greenhouse effect",
        note: "Gases such as carbon dioxide and methane trap heat in the atmosphere."
      },
      {
        name: "Mitigation",
        note: "Reducing greenhouse gas emissions to limit climate change."
      },
      {
        name: "Adaptation",
        note: "Adjusting to the effects of climate change, such as building sea walls or better drains."
      },
      {
        name: "SIDS",
        note: "Small Island Developing States: produce few emissions but are very exposed to sea-level rise and storms."
      },
      {
        name: "Coral bleaching",
        note: "Corals lose their colour, and may die, when sea water stays too warm."
      }
    ],
    quiz: [
      {
        q: "Which activity adds the most carbon dioxide to the air?",
        options: [
          "Planting trees",
          "Burning coal, oil and gas",
          "Using solar panels",
          "Recycling paper"
        ],
        answer: 1,
        why: "Burning fossil fuels releases carbon dioxide."
      },
      {
        q: "Replanting mangroves along the coast is mainly an example of…",
        options: [
          "mitigation only",
          "deforestation",
          "adaptation: protecting the shore",
          "coral bleaching"
        ],
        answer: 2,
        why: "Mangroves hold the shore against erosion and storms, helping islands adapt."
      },
      {
        q: "What is coral bleaching caused by?",
        options: [
          "Sea water that stays too warm",
          "Too much rain",
          "Cold winters",
          "Volcanic eruptions"
        ],
        answer: 0,
        why: "Heat stress makes corals lose the algae that give them colour."
      },
      {
        q: "Why are SIDS especially at risk?",
        options: [
          "They have the most factories",
          "They are far from the Sun",
          "They have no rainfall",
          "They are small and low, with people and jobs near the coast"
        ],
        answer: 3,
        why: "Coasts hold much of their population and economy, so sea-level rise and storms hit hard."
      }
    ],
    written: {
      prompt: "Explain three ways climate change could affect Mauritius, and suggest one mitigation and one adaptation measure the country could take.",
      outline: "Three effects explained with consequences: sea-level rise and beach erosion (tourism, coastal roads); warmer seas and coral bleaching (weaker reef, less fish); heavier rain and flash floods; stronger cyclones; dry spells and water shortages. Mitigation correctly named (solar or wind power, Metro Express or buses, trees). Adaptation correctly named (mangroves, sea walls, drains, stronger buildings, water storage). Correct use of the two terms."
    },
    cards: [
      [
        "Mitigation or adaptation: building a sea wall?",
        "Adaptation."
      ],
      [
        "Two greenhouse gases",
        "Carbon dioxide and methane."
      ],
      [
        "What did the Paris Agreement (2015) aim for?",
        "Keeping warming well below 2 °C, aiming for 1.5 °C."
      ]
    ]
  },
  {
    id: "map-reading-g8",
    grade: 8,
    title: "Topographic maps and grid references",
    summary: "Reading grid references, contour lines, scale and direction on a topographic map.",
    sections: [
      {
        title: "Grid references",
        body: "A **topographic map** shows the shape of the land and features such as roads, rivers and buildings. It is covered by a **grid** of numbered lines.\n\n- **Eastings**: vertical lines, numbered along the bottom; they increase going **east**.\n- **Northings**: horizontal lines, numbered up the side; they increase going **north**.\n\nAlways read **along the corridor, then up the stairs**: eastings first, then northings.\n\n**Four-figure reference** names a whole square, using the lines at its **bottom-left corner**. The square to the right of easting 42 and above northing 17 is **4217**.\n\n**Six-figure reference** pinpoints a spot. Imagine each square split into tenths. A church 3 tenths east of line 42 and 6 tenths north of line 17 is at **423176**.\n\n**Direction** uses the 8 compass points (N, NE, E, SE, S, SW, W, NW). Bearings are measured **clockwise from north** in three figures: east is **090°**, south is **180°**, west is **270°**."
      },
      {
        title: "Scale and contours",
        body: "**Scale** links map distance to real distance. On a **1 : 25 000** map, 1 cm stands for 25 000 cm = **250 m**, so **4 cm = 1 km**.\n\n*Example:* a road measures 6 cm on a 1 : 25 000 map. Real length = 6 × 250 m = **1 500 m = 1.5 km**.\n\nA winding road: lay a piece of string along it, then measure the string.\n\n**Contour lines** join points of the **same height** above sea level.\n\n- Lines **close together** = **steep** slope.\n- Lines **far apart** = **gentle** slope.\n- Rings getting smaller and higher = a **hill** or peak.\n- V-shapes pointing **uphill** = a **river valley**.\n\nA **spot height** is a dot with the exact height; a **trig point** is a triangle marking a survey point, often on a summit.\n\n**Gradient** = vertical rise ÷ horizontal distance. A rise of 100 m over 500 m is 1 in 5."
      }
    ],
    facts: [
      {
        name: "Grid reference order",
        note: "Eastings first (along), then northings (up)."
      },
      {
        name: "Four-figure reference",
        note: "Names the square by the lines at its bottom-left corner."
      },
      {
        name: "Scale 1 : 25 000",
        note: "1 cm on the map = 250 m on the ground; 4 cm = 1 km."
      },
      {
        name: "Contour lines",
        note: "Join places of equal height; close together means steep."
      }
    ],
    quiz: [
      {
        q: "On a 1 : 25 000 map, a path is 8 cm long. How long is it on the ground?",
        options: [
          "800 m",
          "2 km",
          "20 km",
          "250 m"
        ],
        answer: 1,
        why: "8 × 250 m = 2 000 m = 2 km."
      },
      {
        q: "Contour lines very close together show…",
        options: [
          "flat land",
          "a lake",
          "a road",
          "a steep slope"
        ],
        answer: 3,
        why: "Height changes quickly over a short distance."
      },
      {
        q: "Which number is written first in a grid reference?",
        options: [
          "The easting",
          "The northing",
          "The height",
          "The bearing"
        ],
        answer: 0,
        why: "Along the corridor (eastings), then up the stairs (northings)."
      },
      {
        q: "What bearing is due west?",
        options: [
          "090°",
          "180°",
          "270°",
          "360°"
        ],
        answer: 2,
        why: "Bearings go clockwise from north: W is three quarters of the way round, 270°."
      }
    ],
    written: {
      prompt: "On a 1 : 25 000 map, a school is at 512348 and a bus stop is at 518348. (a) In which direction is the bus stop from the school? (b) The two points are 2.4 cm apart on the map. How far apart are they on the ground, in metres? (c) Explain what contour lines 1 mm apart would tell a walker.",
      outline: "(a) The easting increases from 512 to 518 and the northing stays the same, so the bus stop is due east (bearing 090°). (b) 2.4 × 250 m = 600 m. (c) Contours very close together show a very steep slope; the climb would be hard, so the walker should take care or choose another route."
    },
    cards: [
      [
        "Along the corridor, then…",
        "up the stairs (eastings, then northings)."
      ],
      [
        "1 : 25 000: how many cm make 1 km?",
        "4 cm."
      ],
      [
        "V-shaped contours pointing uphill show…",
        "a river valley."
      ]
    ]
  },
  {
    id: "sugar-history",
    grade: 8,
    title: "Sugar, the plantation economy and labour",
    summary: "How sugar cane came to dominate Mauritius, who did the work, and how the industry changed from the Dutch period to today.",
    sections: [
      {
        title: "From the Dutch to the British sugar boom",
        body: "- **Dutch period**: the Dutch brought **sugar cane** from Java in **1639**, mainly to make arrack, a strong drink.\n- **French period (1715–1810)**: Governor **Mahé de La Bourdonnais** developed Port Louis and encouraged the first **sugar mills**. Most of the work on estates was done by **enslaved people**, brought mainly from **Madagascar, East Africa** and India.\n- **British period (from 1810)**: after **1825**, Mauritian sugar could enter Britain on the same terms as West Indian sugar. Planters cleared forest and planted cane almost everywhere. Mauritius became a **monoculture**: an economy depending on one crop.\n\nA **plantation economy** has large estates owned by a few families, a big workforce paid little or nothing, and crops grown for **export** rather than for local food.\n\nSlavery was **abolished in 1835**. Owners received **compensation** from Britain; the formerly enslaved received nothing. Most left the estates when the **apprenticeship** system ended in 1839. Planters then turned to **indentured labourers**, mainly from India."
      },
      {
        title: "Sugar in modern Mauritius",
        body: "In the 1800s there were **hundreds of small sugar mills**. Over time they **merged** into fewer, larger factories as machines improved. Today only a handful remain.\n\n**Key changes in the 20th century:**\n- Small planters, many of them descendants of indentured labourers, bought plots of land and grew cane too.\n- The **Sugar Protocol (1975)** with the European Community gave Mauritius a guaranteed quota at a good price. Sugar money helped pay for the **export processing zone** (textiles) and tourism.\n- From **2006** the European Union cut its guaranteed price sharply. Mauritius had to **reform** the industry.\n\n**From sugar to the cane industry:** estates now earn from **special sugars**, **electricity** made by burning **bagasse** (crushed cane fibre), **ethanol** and rum from **molasses**, and land for housing and business parks.\n\nThe heritage of the plantation era is remembered at **Le Morne** (a World Heritage site linked to resistance to slavery) and on **1 February**, the public holiday marking the abolition of slavery."
      }
    ],
    facts: [
      {
        name: "Introduction of sugar cane",
        note: "Brought by the Dutch from Java in 1639."
      },
      {
        name: "Abolition of slavery",
        note: "1835 in Mauritius; apprenticeship ended in 1839; remembered on 1 February."
      },
      {
        name: "Monoculture",
        note: "An economy or farming system that depends on one main crop."
      },
      {
        name: "Bagasse",
        note: "The crushed fibre left after juice is extracted from cane; burned to make electricity."
      },
      {
        name: "Sugar Protocol",
        note: "1975 agreement guaranteeing Mauritius a quota and price for sugar sold to Europe; cut back from 2006."
      }
    ],
    quiz: [
      {
        q: "Who first brought sugar cane to Mauritius?",
        options: [
          "The French",
          "The British",
          "The Dutch",
          "The Portuguese"
        ],
        answer: 2,
        why: "The Dutch introduced cane from Java in 1639."
      },
      {
        q: "In which year was slavery abolished in Mauritius?",
        options: [
          "1835",
          "1810",
          "1715",
          "1968"
        ],
        answer: 0,
        why: "Abolition came in 1835, followed by apprenticeship until 1839."
      },
      {
        q: "What is bagasse used for today?",
        options: [
          "Making glass",
          "Feeding fish",
          "Building roads",
          "Producing electricity"
        ],
        answer: 3,
        why: "Bagasse is burned in power plants next to sugar factories."
      },
      {
        q: "What is a monoculture economy?",
        options: [
          "One that trades with only one country",
          "One that depends on one main crop",
          "One with only one bank",
          "One run by one family"
        ],
        answer: 1,
        why: "Mauritius depended on sugar cane alone for much of its history."
      }
    ],
    written: {
      prompt: "Explain how sugar shaped the population and economy of Mauritius between 1810 and 1900.",
      outline: "British rule from 1810; equal access to the British market from 1825 led to a sugar boom and forest clearance; monoculture and plantation economy; enslaved labour until abolition in 1835 and apprenticeship to 1839; formerly enslaved people left estates; planters brought indentured labourers, mainly from India, which changed the population; many small mills; wealth concentrated among estate owners. Clear cause and effect, accurate dates."
    },
    cards: [
      [
        "Year sugar cane arrived in Mauritius",
        "1639, with the Dutch."
      ],
      [
        "What replaced slave labour on the estates?",
        "Indentured labour, mainly from India."
      ],
      [
        "Three products from cane besides sugar",
        "Electricity (bagasse), ethanol, rum (from molasses)."
      ]
    ]
  },
  {
    id: "indenture-g8",
    grade: 8,
    title: "Indentured labour and the Aapravasi Ghat",
    summary: "Why indentured labourers came to Mauritius, what their lives were like, and why the Aapravasi Ghat is a World Heritage site.",
    sections: [
      {
        title: "The Great Experiment",
        body: "An **indenture** is a written **contract**: a worker agrees to work for an employer for a fixed time (usually **five years**) for wages, food and housing.\n\nAfter slavery was abolished, planters needed workers. On **2 November 1834**, the first group of indentured labourers from India arrived. Mauritius became the first place where the British tried using indentured labour on a large scale, which is why it is called the **Great Experiment**.\n\nBetween 1834 and the early 1920s, about **450 000** people arrived, mostly from **India** (from regions such as Bihar, Uttar Pradesh, Tamil Nadu, Andhra Pradesh and Maharashtra). Smaller numbers came from **China, Madagascar and East Africa**.\n\n**Why did they come?** *Push factors*: poverty, debt, famine and lack of land at home. *Pull factors*: the promise of wages and the hope of saving money or owning land.\n\nThe arrival is remembered every year on **2 November**, a public holiday."
      },
      {
        title: "Life on the estates and the Aapravasi Ghat",
        body: "Conditions were often very hard:\n\n- Long hours cutting cane in the heat, low wages, crowded camps.\n- The **double cut**: a worker absent one day could lose **two** days' pay.\n- **Pass laws** (especially from 1867): workers needed a pass to leave the estate and could be arrested as **vagrants**.\n\nProtests by labourers, and a petition helped by **Adolphe de Plevitz** in 1871, led to a **Royal Commission** that criticised abuses. Later, **Manilal Doctor**, a lawyer, defended labourers in court from 1907.\n\nOver time many labourers saved enough to buy small plots during the **morcellement** (the sale of estate land in pieces), becoming **small planters**, traders and village leaders.\n\nThe **Aapravasi Ghat** in Port Louis was the **immigration depot** where arrivals were landed, registered and sent to estates. Its stone steps, buildings and records survive. It became a **UNESCO World Heritage site in 2006** because it is a unique place in the history of modern **contract labour migration** worldwide. Many Mauritians can trace their ancestors through its records."
      }
    ],
    facts: [
      {
        name: "Indenture",
        note: "A contract to work for a fixed period, usually five years, for wages, food and housing."
      },
      {
        name: "2 November 1834",
        note: "Arrival of the first indentured labourers from India; a public holiday today."
      },
      {
        name: "Aapravasi Ghat",
        note: "Immigration depot in Port Louis; UNESCO World Heritage site since 2006."
      },
      {
        name: "Double cut",
        note: "A penalty that took two days' pay for one day of absence."
      },
      {
        name: "Morcellement",
        note: "The sale of estate land in small plots, which let many former labourers become small planters."
      }
    ],
    quiz: [
      {
        q: "What does the word ‘Aapravasi’ refer to?",
        options: [
          "Sugar mills",
          "Immigrants",
          "Ships' captains",
          "Mountains"
        ],
        answer: 1,
        why: "Aapravasi means immigrant; the Ghat was the immigrants' landing place."
      },
      {
        q: "Which of these is a push factor for leaving India in the 1800s?",
        options: [
          "Promised wages in Mauritius",
          "Free return passage",
          "Famine and debt at home",
          "Good weather in Mauritius"
        ],
        answer: 2,
        why: "Push factors drive people away from home."
      },
      {
        q: "When did the Aapravasi Ghat become a World Heritage site?",
        options: [
          "1834",
          "1968",
          "1992",
          "2006"
        ],
        answer: 3,
        why: "UNESCO listed it in 2006."
      },
      {
        q: "What was a typical indenture contract length?",
        options: [
          "Five years",
          "Five months",
          "One week",
          "Fifty years"
        ],
        answer: 0,
        why: "Most contracts were for about five years."
      }
    ],
    written: {
      prompt: "‘Indentured labour was simply slavery under another name.’ Using evidence, explain how far you agree.",
      outline: "Similarities: hard work on estates, low pay, double cut, pass laws and arrest as vagrants, little freedom of movement, crowded housing. Differences: a legal contract with a fixed term and wages; workers could in principle return home or re-engage; protests and the Royal Commission led to some reforms; many saved and bought land through morcellement and became small planters. Balanced conclusion with a clear judgement. Accurate dates (1834, 1867, 1871–72) for higher marks."
    },
    cards: [
      [
        "Why is Mauritius called the site of the Great Experiment?",
        "It was the first large-scale use of indentured labour after slavery in the British Empire."
      ],
      [
        "Who helped labourers petition in 1871?",
        "Adolphe de Plevitz."
      ],
      [
        "Where is the Aapravasi Ghat?",
        "Port Louis."
      ]
    ]
  },
  {
    id: "road-independence",
    grade: 8,
    title: "The road to independence, 1936–1968",
    summary: "How workers' movements, political parties and constitutional change led Mauritius to independence on 12 March 1968.",
    sections: [
      {
        title: "Workers organise, 1936–1948",
        body: "In the 1930s most Mauritians had **no vote**: only men with property or a good income could vote. Workers faced low wages, especially after sugar prices fell.\n\n- **1936**: the **Mauritius Labour Party** was founded by **Dr Maurice Curé**, with **Pandit Sahadeo** and **Emmanuel Anquetil**, to defend workers.\n- **1937**: unrest broke out among small planters and labourers in the east of the island. The **Hooper Commission** later recognised real grievances.\n- **1938**: dock workers and labourers struck; Anquetil was sent away to **Rodrigues** by the colonial government.\n- Trade unions were allowed by law from 1938.\n- **1943**: at **Belle Vue Harel**, police fired on striking workers; **Anjalay Coopen** was among those killed. She is remembered as a symbol of workers' struggle.\n\nThe **1947 constitution** gave the vote to adults who could pass a simple literacy test in any language. In **1948** the Labour Party won many seats in the Legislative Council. **Dr Seewoosagur Ramgoolam** and **Guy Rozemont** became leading figures."
      },
      {
        title: "Towards independence, 1948–1968",
        body: "| Year | Step |\n|---|---|\n| 1959 | First general election under **universal adult suffrage**: every adult could vote |\n| 1961–1965 | **Constitutional conferences** in London; more self-government |\n| 1965 | **Lancaster House conference**: Britain agrees to independence if voters support it |\n| 1965 | Britain separates the **Chagos Archipelago** from Mauritius |\n| 1967 | General election: the **Independence Party** (Labour, IFB and CAM) wins a majority |\n| **12 March 1968** | **Independence**; Sir Seewoosagur Ramgoolam becomes the first Prime Minister |\n| 1992 | Mauritius becomes a **Republic** |\n\nThe 1967 election was close. The **PMSD**, led by **Jules Koenig** and **Gaëtan Duval**, campaigned *against* independence, preferring a close association with Britain. Many people feared for jobs and for minority rights. The new constitution included **protection of rights** and a **Best Loser System** to help all communities be represented.\n\nThe separation of Chagos remains a major issue: in **2019** the International Court of Justice advised that it had been unlawful."
      }
    ],
    facts: [
      {
        name: "Mauritius Labour Party",
        note: "Founded in 1936 by Dr Maurice Curé, with Pandit Sahadeo and Emmanuel Anquetil."
      },
      {
        name: "Universal adult suffrage",
        note: "Every adult can vote; first used in Mauritius in the 1959 general election."
      },
      {
        name: "1967 general election",
        note: "The Independence Party won; the PMSD opposed independence."
      },
      {
        name: "Independence",
        note: "12 March 1968; first Prime Minister Sir Seewoosagur Ramgoolam. Republic on 12 March 1992."
      }
    ],
    quiz: [
      {
        q: "Who founded the Mauritius Labour Party in 1936?",
        options: [
          "Gaëtan Duval",
          "Jules Koenig",
          "Adolphe de Plevitz",
          "Dr Maurice Curé"
        ],
        answer: 3,
        why: "Dr Curé founded it with Pandit Sahadeo and Emmanuel Anquetil."
      },
      {
        q: "In which election could every adult vote for the first time?",
        options: [
          "1959",
          "1936",
          "1948",
          "1992"
        ],
        answer: 0,
        why: "Universal adult suffrage was first used in 1959."
      },
      {
        q: "Which party opposed independence in 1967?",
        options: [
          "The Labour Party",
          "The PMSD",
          "The IFB",
          "The CAM"
        ],
        answer: 1,
        why: "The PMSD wanted association with Britain instead."
      },
      {
        q: "Mauritius became a Republic in…",
        options: [
          "1968",
          "1835",
          "1992",
          "2006"
        ],
        answer: 2,
        why: "The Republic was declared on 12 March 1992."
      }
    ],
    written: {
      prompt: "Explain two reasons why Mauritius moved towards independence between 1936 and 1968, and describe one fear people had about it.",
      outline: "Reasons (two, explained): rise of the Labour Party and trade unions after 1936 gave workers a voice; strikes and unrest (1937, 1938, 1943) showed demand for change; the vote widened in 1947–48 and became universal in 1959, so the majority could choose leaders; constitutional conferences in London; leaders such as Ramgoolam negotiated; 1967 election result. Fear: PMSD supporters and some minorities feared domination, unemployment or economic collapse without Britain. Dates accurate; balanced explanation."
    },
    cards: [
      [
        "Date of independence",
        "12 March 1968."
      ],
      [
        "First Prime Minister of Mauritius",
        "Sir Seewoosagur Ramgoolam."
      ],
      [
        "Who was Anjalay Coopen?",
        "A worker killed at Belle Vue Harel in 1943; a symbol of workers' struggle."
      ]
    ]
  },
  {
    id: "world-wars",
    grade: 8,
    title: "Mauritius and the two World Wars",
    summary: "How the First and Second World Wars affected a small colony far from the fighting.",
    sections: [
      {
        title: "The First World War, 1914–1918",
        body: "The **First World War** was fought mainly between the **Allies** (Britain, France, Russia and later the USA) and the **Central Powers** (Germany, Austria-Hungary and the Ottoman Empire).\n\nAs a **British colony**, Mauritius was automatically at war in 1914.\n\n- Hundreds of Mauritians **volunteered**, serving in British and French forces. Many Franco-Mauritians joined the French army.\n- A **Mauritius Labour Battalion** was sent to **Mesopotamia** (modern Iraq) to build and supply.\n- The colony gave money and supplies to the war effort.\n\n**Economic effects:** fighting in Europe destroyed beet-sugar production, so the world needed cane sugar. Prices rose sharply, reaching a peak in **1920**. Planters and the government earned well for a few years, but prices then **crashed**, causing hardship for workers in the 1920s and 1930s.\n\nShips were scarce and dangerous, so imports such as **rice** became more expensive."
      },
      {
        title: "The Second World War, 1939–1945",
        body: "The **Second World War** set the Allies against Germany, Italy and Japan. The Indian Ocean became a war zone: enemy submarines attacked ships carrying goods.\n\n**Mauritians at war:**\n- Thousands served in the **Mauritius Pioneer Corps** and other units in the **Middle East and North Africa**, building roads and defences.\n- Local defence units guarded the island and the harbour.\n\n**On the home front:**\n- Rice and flour imports fell, so there was **rationing** and people were urged to grow **food crops** such as manioc and maize.\n- Prices rose faster than wages, leading to strikes, including at **Belle Vue Harel in 1943**.\n- The war showed how dangerous it was to rely on **imported food** and on **one crop**.\n\n**After 1945:** Britain was weakened and colonies across Asia and Africa demanded self-rule. India's independence in **1947** inspired many Mauritians. The wars helped speed the road to Mauritian independence in 1968."
      }
    ],
    facts: [
      {
        name: "First World War",
        note: "1914–1918; Mauritius joined as a British colony; a Labour Battalion served in Mesopotamia."
      },
      {
        name: "Sugar price boom",
        note: "Sugar prices peaked in 1920 after the war, then crashed."
      },
      {
        name: "Second World War",
        note: "1939–1945; Mauritians served in the Pioneer Corps in the Middle East and North Africa; rationing at home."
      },
      {
        name: "Rationing",
        note: "Limiting how much of a scarce good each person may buy."
      }
    ],
    quiz: [
      {
        q: "Why was Mauritius at war in 1914?",
        options: [
          "It was invaded",
          "It was a British colony",
          "It chose to join Germany",
          "It was independent"
        ],
        answer: 1,
        why: "Britain's colonies were at war when Britain declared war."
      },
      {
        q: "Why did sugar prices rise during the First World War?",
        options: [
          "Cyclones destroyed cane",
          "Sugar was banned",
          "Mauritius stopped producing sugar",
          "Beet sugar production in Europe was disrupted"
        ],
        answer: 3,
        why: "European beet fields and factories were damaged, so cane sugar was in demand."
      },
      {
        q: "In which region did the Mauritius Pioneer Corps mostly serve in the Second World War?",
        options: [
          "South America",
          "Australia",
          "Middle East and North Africa",
          "Antarctica"
        ],
        answer: 2,
        why: "They built roads and defences there."
      },
      {
        q: "Which lesson did the Second World War teach Mauritius?",
        options: [
          "It should import more rice",
          "It was safe to rely on one crop",
          "It needed no ships",
          "It was risky to depend on imported food"
        ],
        answer: 3,
        why: "When ships could not come, food ran short."
      }
    ],
    written: {
      prompt: "Compare the effects of the First and Second World Wars on Mauritius. Give at least one similarity and one difference.",
      outline: "Similarities: Mauritius joined as a British colony; Mauritians served overseas (Labour Battalion in Mesopotamia; Pioneer Corps in Middle East/North Africa); shipping problems raised import prices. Differences: WWI brought a sugar price boom (peak 1920) then a crash; WWII brought rationing, food shortages, a push to grow food crops and strikes such as Belle Vue Harel 1943; WWII weakened Britain and sped up decolonisation, inspiring independence. Clear comparison language."
    },
    cards: [
      [
        "Years of the First World War",
        "1914–1918."
      ],
      [
        "Where did the Mauritius Labour Battalion serve?",
        "Mesopotamia (modern Iraq)."
      ],
      [
        "Why was there rationing in the Second World War?",
        "Ships carrying rice and flour were scarce and in danger."
      ]
    ]
  },
  {
    id: "agriculture",
    grade: 8,
    title: "Agriculture and food security",
    summary: "What Mauritius grows, why it imports so much food, and how farming can make the country more food secure.",
    sections: [
      {
        title: "Farming in Mauritius",
        body: "Farming types:\n\n- **Commercial farming**: crops grown to sell, often for export (sugar cane, tea).\n- **Subsistence farming**: food grown mainly for the farmer's family.\n- **Intensive farming**: high inputs (labour, fertiliser, machines) on small land for high yields, e.g. vegetables, poultry.\n\n**What we produce:**\n\n| Product | Notes |\n|---|---|\n| Sugar cane | Still the largest crop by area, though the area has shrunk |\n| Tea | Grown in the cool, wet uplands of the south (e.g. Bois Chéri) |\n| Vegetables | Potatoes, onions, tomatoes, cabbages, chillies; many small planters |\n| Fruit | Pineapples, bananas, lychees, papayas |\n| Poultry and eggs | Local production meets most of the demand |\n| Fish | Lagoon and offshore fishing, aquaculture |\n\n**Challenges:** small farms, steep and rocky land, **cyclones and dry spells**, pests, rising costs, and young people leaving farming. Land is also lost to housing and roads."
      },
      {
        title: "Food security",
        body: "**Food security** means that all people, at all times, have enough safe and nutritious food. It has four pillars:\n\n1. **Availability**: enough food is produced or imported.\n2. **Access**: people can afford it and reach it.\n3. **Utilisation**: food is safe and gives a healthy diet.\n4. **Stability**: supply does not collapse in a crisis.\n\nMauritius **imports most of its food**, including all its **rice** and **wheat**. This makes it vulnerable to world price rises, shipping problems and cyclones.\n\n*Example:* a household spends Rs 12 000 a month on food, and Rs 9 000 of it is on imported items. The import share is 9 000 ÷ 12 000 = **75%**.\n\n**Ways to improve:**\n- **Sheltered farming** (greenhouses) and **hydroponics** for vegetables all year.\n- **Drip irrigation** to save water.\n- Using some former cane land for **food crops**.\n- Home and school gardens.\n- **Biofarming** with fewer chemical pesticides.\n- Storing reserves of staples such as rice and flour."
      }
    ],
    facts: [
      {
        name: "Food security",
        note: "All people at all times have access to enough safe, nutritious food."
      },
      {
        name: "Four pillars",
        note: "Availability, access, utilisation and stability."
      },
      {
        name: "Intensive farming",
        note: "High inputs on small areas of land to get high yields."
      },
      {
        name: "Imports",
        note: "Mauritius imports most of its food, including all its rice and wheat."
      }
    ],
    quiz: [
      {
        q: "Where is tea mainly grown in Mauritius?",
        options: [
          "On the dry west coast",
          "In Port Louis",
          "In the cool, wet southern uplands",
          "On Agaléga"
        ],
        answer: 2,
        why: "Tea likes cool, wet conditions found in the uplands."
      },
      {
        q: "A family spends Rs 8 000 on food, Rs 6 000 on imported items. What percentage is imported?",
        options: [
          "60%",
          "75%",
          "80%",
          "25%"
        ],
        answer: 1,
        why: "6 000 ÷ 8 000 = 0.75 = 75%."
      },
      {
        q: "Which pillar of food security is about people being able to afford food?",
        options: [
          "Access",
          "Availability",
          "Utilisation",
          "Stability"
        ],
        answer: 0,
        why: "Access means people can afford and reach food."
      },
      {
        q: "Which of these would most increase local vegetable production all year?",
        options: [
          "Importing more rice",
          "Building on farmland",
          "Burning crop waste",
          "Sheltered farming in greenhouses"
        ],
        answer: 3,
        why: "Greenhouses protect crops from heavy rain, wind and pests."
      }
    ],
    written: {
      prompt: "Explain why Mauritius is not food secure, and suggest three ways the country could improve its food security.",
      outline: "Reasons: imports most food including all rice and wheat; small, rocky farmland; land lost to building; cyclones and dry spells destroy crops; world price rises and shipping problems. Three explained solutions: sheltered farming/hydroponics; drip irrigation; former cane land used for food crops; school and home gardens; reserve stocks; support for young farmers; biofarming. Uses the four pillars or key terms."
    },
    cards: [
      [
        "Four pillars of food security",
        "Availability, access, utilisation, stability."
      ],
      [
        "Subsistence farming",
        "Growing food mainly for your own family."
      ],
      [
        "Which staple foods does Mauritius import entirely?",
        "Rice and wheat (flour)."
      ]
    ]
  },
  {
    id: "water-resources",
    grade: 8,
    title: "Water resources and reservoirs",
    summary: "Where the water from our taps comes from, why supply is uneven, and how we can manage water better.",
    sections: [
      {
        title: "Where our water comes from",
        body: "All our fresh water comes from **rain**. The **water cycle**: the sun **evaporates** sea water; vapour **condenses** into clouds; rain **falls**; water runs off into rivers or **infiltrates** the ground.\n\nRainfall is very uneven. The **central plateau** can get around **4 000 mm** a year; the **west coast** gets under **1 000 mm**. Most rain falls in **summer**.\n\nWater supply comes from two sources:\n\n- **Surface water**: rivers and **reservoirs**. Examples: **Mare aux Vacoas**, **Midlands Dam**, **La Nicolière**, **Mare Longue**, **La Ferme** and **Bagatelle Dam**. Water from Midlands is sent by a feeder canal to La Nicolière, which supplies the north.\n- **Groundwater**: water stored in rock layers called **aquifers**, pumped up through **boreholes**. It provides a large share of drinking water, especially in the north and west.\n\nThe longest river is the **Grand River South East**. A **catchment** is the land area that drains into a river or reservoir.\n\nThe **Central Water Authority (CWA)** treats and supplies drinking water."
      },
      {
        title: "Problems and solutions",
        body: "**Why taps sometimes run dry:**\n\n- **Dry winters** and late summer rain lower reservoirs.\n- **Old, leaking pipes** lose a large share of treated water before it reaches homes.\n- **Rising demand** from homes, hotels, industry and irrigation.\n- **Pollution** from fertilisers, sewage and rubbish.\n- Concrete and tarmac stop rain soaking in to refill aquifers.\n\n**Solutions:**\n\n| At home | For the country |\n|---|---|\n| Fix dripping taps | Replace old pipes |\n| Collect **rainwater** in tanks | Build and protect reservoirs |\n| Short showers | Protect catchment **forests** |\n| Reuse washing water on plants | Treat and reuse **wastewater** for irrigation |\n\n*Calculation:* a tap drips 1 litre every 20 minutes. In a day: 24 × 60 ÷ 20 = **72 litres**. In 30 days: 72 × 30 = **2 160 litres**.\n\n**Water conservation** means using water carefully so there is enough for everyone, now and in the future."
      }
    ],
    facts: [
      {
        name: "Water cycle",
        note: "Evaporation, condensation, precipitation, then run-off or infiltration."
      },
      {
        name: "Aquifer",
        note: "A rock layer that stores groundwater, reached by boreholes."
      },
      {
        name: "Catchment",
        note: "The area of land that drains into a river or reservoir."
      },
      {
        name: "Uneven rainfall",
        note: "Central plateau around 4 000 mm a year; west coast under 1 000 mm."
      },
      {
        name: "Reservoirs",
        note: "Include Mare aux Vacoas, Midlands Dam, La Nicolière, Mare Longue, La Ferme and Bagatelle Dam."
      }
    ],
    quiz: [
      {
        q: "What is an aquifer?",
        options: [
          "A water treatment plant",
          "A rock layer that stores groundwater",
          "A type of rain gauge",
          "A sea wall"
        ],
        answer: 1,
        why: "Aquifers hold groundwater that boreholes pump up."
      },
      {
        q: "Which part of Mauritius receives the most rain?",
        options: [
          "The central plateau",
          "The west coast",
          "The north coast",
          "Port Louis"
        ],
        answer: 0,
        why: "Moist trade winds rise over the plateau and drop their rain."
      },
      {
        q: "A tap drips 1 litre every 15 minutes. How much is lost in one day?",
        options: [
          "24 litres",
          "48 litres",
          "96 litres",
          "360 litres"
        ],
        answer: 2,
        why: "24 × 60 ÷ 15 = 96 litres."
      },
      {
        q: "Why does building over land reduce groundwater?",
        options: [
          "Concrete makes more rain",
          "Buildings drink water",
          "It warms the sea",
          "Rain cannot soak into the ground"
        ],
        answer: 3,
        why: "Hard surfaces cause run-off instead of infiltration."
      }
    ],
    written: {
      prompt: "Explain why some parts of Mauritius suffer water cuts in the dry season, and describe two actions households and two actions the government could take.",
      outline: "Uneven rainfall (plateau wet, west and north drier); most rain in summer, so reservoirs fall in winter; leaking pipes lose water; rising demand; pollution. Households: fix leaks, rainwater tanks, shorter showers, reuse water. Government: replace pipes, new reservoirs, protect catchment forests, treat and reuse wastewater, more boreholes managed carefully. Clear explanation of causes linked to geography."
    },
    cards: [
      [
        "Two sources of drinking water",
        "Surface water (rivers, reservoirs) and groundwater (aquifers)."
      ],
      [
        "Longest river in Mauritius",
        "Grand River South East."
      ],
      [
        "Which body supplies drinking water?",
        "The Central Water Authority (CWA)."
      ]
    ]
  },
  {
    id: "regional-cooperation",
    grade: 8,
    title: "Mauritius, SADC and the Indian Ocean Commission",
    summary: "Why Mauritius works with its neighbours, and what regional organisations such as SADC, COMESA, the IOC and IORA do.",
    sections: [
      {
        title: "Why countries cooperate",
        body: "A small island cannot do everything alone. By working together in **regional organisations**, countries can:\n\n- **trade** more easily by cutting **tariffs** (taxes on imports);\n- share the cost of **projects** such as fighting disease or protecting the ocean;\n- have a stronger voice in world meetings;\n- keep the region **peaceful** and stable.\n\nA **free trade area** is a group of countries that remove tariffs on goods traded between them. This gives Mauritian firms a bigger market than 1.3 million people.\n\nMauritius belongs to **Africa** as well as the **Indian Ocean**, so it is a member of both African and ocean organisations. It is also a member of the **African Union** and the **Commonwealth**."
      },
      {
        title: "The main organisations",
        body: "| Organisation | Members and base | Main aims |\n|---|---|---|\n| **SADC** (Southern African Development Community) | 16 countries of southern Africa; headquarters in **Gaborone, Botswana**; Mauritius joined in **1995** | Trade, development, peace and security |\n| **COMESA** (Common Market for Eastern and Southern Africa) | About 20 African countries; headquarters in Lusaka, Zambia | A common market and free trade |\n| **IOC** (Indian Ocean Commission) | **Comoros, Madagascar, Mauritius, Seychelles** and **France (for Réunion)**; secretariat in **Ebène, Mauritius** | Islands' shared issues: fishing, the ocean, health, climate, culture |\n| **IORA** (Indian Ocean Rim Association) | Countries around the Indian Ocean from Africa to Australia; secretariat in **Mauritius** | Trade, maritime safety, the blue economy |\n\n**Examples of cooperation:**\n- IOC projects to watch for disease outbreaks and to share cyclone and weather information.\n- Joint patrols and surveillance against **illegal fishing** and piracy.\n- **Indian Ocean Island Games**, which bring the islands together through sport.\n- SADC trade rules that help Mauritian textiles and sugar reach African markets."
      }
    ],
    facts: [
      {
        name: "SADC",
        note: "Southern African Development Community; headquarters Gaborone, Botswana; Mauritius joined in 1995."
      },
      {
        name: "Indian Ocean Commission",
        note: "Comoros, Madagascar, Mauritius, Seychelles and France (Réunion); secretariat in Ebène, Mauritius."
      },
      {
        name: "Tariff",
        note: "A tax on imported goods."
      },
      {
        name: "Free trade area",
        note: "Countries that remove tariffs on goods traded between them."
      }
    ],
    quiz: [
      {
        q: "Which country is a member of the Indian Ocean Commission?",
        options: [
          "India",
          "Seychelles",
          "South Africa",
          "Australia"
        ],
        answer: 1,
        why: "The IOC members are Comoros, Madagascar, Mauritius, Seychelles and France for Réunion."
      },
      {
        q: "Where is the SADC headquarters?",
        options: [
          "Port Louis",
          "Nairobi",
          "Lusaka",
          "Gaborone"
        ],
        answer: 3,
        why: "SADC is based in Gaborone, Botswana."
      },
      {
        q: "What is a tariff?",
        options: [
          "A tax on imports",
          "A trade ship",
          "A type of passport",
          "A border wall"
        ],
        answer: 0,
        why: "Tariffs are taxes on goods coming into a country."
      },
      {
        q: "Why is Mauritius a member of both African and Indian Ocean organisations?",
        options: [
          "It has no neighbours",
          "It is in Europe",
          "It is part of Africa and an Indian Ocean island",
          "It was told to by the IOC"
        ],
        answer: 2,
        why: "Mauritius belongs to both regions."
      }
    ],
    written: {
      prompt: "Explain three benefits Mauritius gains from belonging to regional organisations. Refer to at least two named organisations.",
      outline: "Benefits explained: bigger tariff-free markets for exports (SADC, COMESA free trade areas); shared projects on fishing, ocean protection, disease surveillance and climate (IOC); stronger collective voice for small islands; security cooperation against illegal fishing and piracy; cultural ties and sport (Indian Ocean Island Games); investment and jobs. At least two organisations correctly named with accurate details."
    },
    cards: [
      [
        "What does SADC stand for?",
        "Southern African Development Community."
      ],
      [
        "Five IOC members",
        "Comoros, Madagascar, Mauritius, Seychelles, France (Réunion)."
      ],
      [
        "Where is the IOC secretariat?",
        "Ebène, Mauritius."
      ]
    ]
  },
  {
    id: "revision-g8-hg",
    grade: 8,
    title: "Year revision: our changing island",
    summary: "Bringing the year together: how land, people, economy and environment have shaped Mauritius, with exam skills for history and geography.",
    sections: [
      {
        title: "The big picture",
        body: "**Land:** Mauritius was built by **volcanic eruptions** over a hotspot from about **8 million years ago**. Erosion left the coastal ranges; younger lavas made the **central plateau** and craters. Coral built the **fringing reef** and lagoon.\n\n**People and economy:**\n\n| Period | Key change |\n|---|---|\n| 1639 | Dutch bring sugar cane |\n| 1715–1810 | French rule; enslaved labour on estates |\n| 1810 onwards | British rule; sugar boom after 1825 |\n| 1835 | Abolition of slavery |\n| 1834–1920s | About 450 000 indentured labourers arrive via the Aapravasi Ghat |\n| 1914–1918, 1939–1945 | World Wars: service abroad, sugar boom, rationing |\n| 1936–1968 | Labour movement, wider vote, **independence on 12 March 1968** |\n| 1992 | Republic |\n\n**Environment today:** **climate change** (sea-level rise, coral bleaching, flash floods), **water** shortages in dry months, dependence on **imported food**. Mauritius works with neighbours through **SADC, COMESA, the IOC and IORA**."
      },
      {
        title: "Exam skills",
        body: "**Command words:**\n- **Describe**: say what something is like or what happened.\n- **Explain**: give reasons, using *because*, *so*, *this led to*.\n- **Compare**: give similarities and differences, using *both*, *whereas*.\n- **How far do you agree**: give both sides, then a clear judgement.\n\n**Geography skills checklist:**\n- Four- and six-figure grid references (eastings first).\n- Scale: on 1 : 25 000, **4 cm = 1 km**.\n- Contours: close together = steep.\n- Read and describe tables and graphs, quoting numbers.\n\n**History skills checklist:**\n- Put events in **chronological order**.\n- Use evidence: *‘The double cut shows that…’*\n- Think about **causes and consequences**, and **change and continuity**.\n\n**Writing a good paragraph (PEEL):** make a **Point**, give **Evidence**, **Explain** it, **Link** back to the question.\n\n*Example:* Sugar changed the population of Mauritius (P). After 1835, planters brought about 450 000 indentured workers, mainly from India (E). This happened because they needed workers to replace enslaved people (Ex). So sugar is a key reason why Mauritius is such a diverse country today (L)."
      }
    ],
    facts: [
      {
        name: "Key dates",
        note: "1639 sugar cane; 1810 British rule; 1834 first indentured labourers; 1835 abolition; 1968 independence; 1992 Republic."
      },
      {
        name: "PEEL paragraph",
        note: "Point, Evidence, Explain, Link."
      },
      {
        name: "Explain vs describe",
        note: "Describe says what happened; explain gives reasons why."
      },
      {
        name: "Map scale 1 : 25 000",
        note: "4 cm on the map = 1 km on the ground."
      }
    ],
    quiz: [
      {
        q: "Put in order: (A) independence, (B) abolition of slavery, (C) arrival of sugar cane.",
        options: [
          "A, B, C",
          "B, C, A",
          "C, A, B",
          "C, B, A"
        ],
        answer: 3,
        why: "1639 sugar cane, 1835 abolition, 1968 independence."
      },
      {
        q: "Which command word asks for reasons?",
        options: [
          "Describe",
          "Explain",
          "List",
          "Name"
        ],
        answer: 1,
        why: "Explain asks why something happened."
      },
      {
        q: "On a 1 : 25 000 map, a river is 10 cm long. How long is it?",
        options: [
          "2.5 km",
          "25 km",
          "250 m",
          "10 km"
        ],
        answer: 0,
        why: "10 × 250 m = 2 500 m = 2.5 km."
      },
      {
        q: "Which is a link between geography and history in Mauritius?",
        options: [
          "The Moka range was built by sugar estates",
          "Coral reefs caused independence",
          "Fertile volcanic soils helped the sugar economy grow",
          "Rodrigues is a crater lake"
        ],
        answer: 2,
        why: "Volcanic soils and rainfall made cane farming possible, shaping the island's history."
      }
    ],
    written: {
      prompt: "‘Sugar is the most important factor in the history of Mauritius.’ How far do you agree? Write three PEEL paragraphs and a conclusion.",
      outline: "Agree: sugar brought enslaved and indentured labour, shaping the population; dominated the economy (monoculture) for over a century; sugar money helped fund the export zone and tourism; labour struggles on estates led to the Labour Party and independence. Other factors: British colonial rule and political leaders; the World Wars; geography (location, volcanic soils, climate). Conclusion with clear judgement. PEEL structure, accurate dates and evidence."
    },
    cards: [
      [
        "Date of independence",
        "12 March 1968."
      ],
      [
        "What does PEEL stand for?",
        "Point, Evidence, Explain, Link."
      ],
      [
        "Three threats from climate change to Mauritius",
        "Sea-level rise, coral bleaching, flash floods (also stronger cyclones)."
      ]
    ]
  }
];
