import type { HsLesson } from "../types";

// Grade 6 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g6HistoryGeo: HsLesson[] = [
  {
    "id": "map-skills",
    "grade": 6,
    "title": "Map skills",
    "summary": "Compass directions, scale, grid references, keys and symbols.",
    "sections": [
      {
        "title": "Directions and keys",
        "body": "The **compass points** are North, East, South and West (*Never Eat Shredded Wheat*). Between them: North-East, South-East, South-West, North-West.\n\nMaps use **symbols** to show features. The **key** (or legend) explains what each symbol means: blue lines for rivers, green for forest, a cross for a church."
      },
      {
        "title": "Scale and grid references",
        "body": "The **scale** shows how distances on the map compare with real distances. On a scale of **1 cm : 1 km**, 4 cm on the map is 4 km on the ground.\n\n**Grid references** find a square on a map. Read **along the bottom first** (eastings), then **up the side** (northings): *along the corridor and up the stairs*. Square 34 52 is 34 along and 52 up."
      },
      {
        "title": "More about directions, scale and grids",
        "body": "**Using eight compass points.** On most maps, **North is at the top**. Look for the north arrow to check. Halfway between North and East is **North-East (NE)**; halfway between South and West is **South-West (SW)**. To say where a place is, always say it *from* somewhere: *Grand Baie is north of Port Louis*, *Mahébourg is south-east of Port Louis*.\n\n**Three ways to show scale:**\n\n| Type | Example | How to use it |\n|---|---|---|\n| **Words** | 1 cm stands for 2 km | Multiply map cm by 2 |\n| **Ratio** | 1 : 100 000 | 1 cm on the map = 100 000 cm = 1 km |\n| **Line (bar) scale** | a ruler-like bar marked 0, 1, 2, 3 km | Measure, then lay the length on the bar |\n\nTo measure a **curved** road or river, lay a piece of string along it, then straighten the string against the scale.\n\n**Four-figure and six-figure grid references.** A four-figure reference such as **34 52** names a whole square. For more detail, imagine each square split into 10 × 10 small parts. A six-figure reference such as **345 527** means 34 and a half squares along, and 52.7 up. It finds a single building, not just a square.\n\n**Height on maps.** Maps show how high the land is with **contour lines** (lines joining places of the same height), **spot heights** (a dot with a number, e.g. • 828) and **colour layers** (green for low land, brown for high land). Contour lines **close together** mean a **steep** slope; lines **far apart** mean gentle land."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Distance with a word scale.** A map says *1 cm : 3 km*. Curepipe and Mahébourg are 7 cm apart.\n- Step 1: Multiply the map distance by the scale: 7 × 3.\n- Step 2: 7 × 3 = 21.\n- **Answer: about 21 km** in a straight line.\n\n**Example 2: Distance with a ratio scale.** The scale is **1 : 50 000** and two schools are 4 cm apart.\n- Step 1: 4 cm × 50 000 = 200 000 cm on the ground.\n- Step 2: 100 cm = 1 m, so 200 000 cm = 2 000 m.\n- Step 3: 1 000 m = 1 km, so 2 000 m = **2 km**.\n\n**Example 3: Giving directions.** *On a map, the beach is to the right of the school and a little below it.* Right is East and down is South, so the beach is **south-east** of the school.\n\n**Example 4: Grid reference.** A church symbol sits in the square whose bottom-left corner is where line **27** (along the bottom) meets line **63** (up the side).\n- Go along first: 27.\n- Then up: 63.\n- **Answer: 27 63.** (Always use the lines at the bottom-left corner of the square.)"
      },
      {
        "title": "Common mistakes",
        "body": "- **Reading up before along.** Always go *along the corridor, then up the stairs*: easting first, then northing.\n- **Using the wrong corner of a square.** A four-figure reference uses the lines at the **bottom-left** corner of the square.\n- **Forgetting to say “from where”.** *The airport is south-east* is not enough; say *south-east of Port Louis*.\n- **Mixing East and West.** On a map with North at the top, **East is on the right**. Say *We Eat* (West–East) from left to right.\n- **Not using the scale.** Do not guess distances; measure in cm and multiply by the scale.\n- **Forgetting units.** Write *km* or *m* in your answer: “21” alone is not a distance."
      },
      {
        "title": "Key vocabulary",
        "body": "- **Map:** a drawing of a place seen from above.\n- **Plan:** a very detailed map of a small place, such as a classroom or house.\n- **Key / legend:** the box that explains the symbols.\n- **Symbol:** a small picture, letter or colour that stands for a real thing (a blue line for a river, **H** for a hospital).\n- **Scale:** how much smaller the map is than real life.\n- **Grid reference:** numbers that find a square on a map.\n- **Contour line:** a line joining places at the same height above sea level.\n- **Atlas:** a book of maps."
      }
    ],
    "facts": [
      {
        "name": "Compass order",
        "note": "North, East, South, West clockwise."
      },
      {
        "name": "Grid references",
        "note": "Along the bottom first, then up the side."
      },
      {
        "name": "Scale",
        "note": "Shows how map distance compares to real distance."
      },
      {
        "name": "Ratio scale",
        "note": "1 : 100 000 means 1 cm on the map is 100 000 cm (1 km) on the ground."
      },
      {
        "name": "Contour lines",
        "note": "Lines joining places of the same height; close together means steep land."
      },
      {
        "name": "Eight compass points",
        "note": "N, NE, E, SE, S, SW, W, NW, going clockwise."
      }
    ],
    "quiz": [
      {
        "q": "Which direction is opposite to North-East?",
        "options": [
          "South-East",
          "South-West",
          "North-West",
          "East"
        ],
        "answer": 1,
        "why": "Opposite of North is South, opposite of East is West."
      },
      {
        "q": "On a 1 cm : 2 km map, 3 cm is:",
        "options": [
          "3 km",
          "5 km",
          "6 km",
          "1.5 km"
        ],
        "answer": 2,
        "why": "3 × 2 = 6 km."
      },
      {
        "q": "What explains the symbols on a map?",
        "options": [
          "The scale",
          "The key",
          "The title",
          "The compass"
        ],
        "answer": 1,
        "why": "The key explains the symbols."
      },
      {
        "q": "When reading a grid reference you go:",
        "options": [
          "Up first, then along",
          "Along first, then up",
          "Diagonally",
          "Any order"
        ],
        "answer": 1,
        "why": "Along the corridor, then up the stairs."
      },
      {
        "q": "Which compass point is halfway between South and West?",
        "options": [
          "South-West",
          "North-West",
          "South-East",
          "West-North"
        ],
        "answer": 0,
        "why": "The direction halfway between South and West is South-West."
      },
      {
        "q": "A map scale is 1 : 100 000. What does 1 cm on the map stand for?",
        "options": [
          "100 m",
          "1 km",
          "10 km",
          "100 km"
        ],
        "answer": 1,
        "why": "100 000 cm = 1 000 m = 1 km."
      },
      {
        "q": "On a map, contour lines are very close together. The land there is:",
        "options": [
          "Flat",
          "Under the sea",
          "Steep",
          "A town"
        ],
        "answer": 2,
        "why": "Close contour lines mean the height changes quickly, so the slope is steep."
      },
      {
        "q": "On a map with North at the top, which direction is on the right?",
        "options": [
          "West",
          "South",
          "North",
          "East"
        ],
        "answer": 3,
        "why": "With North at the top, East is on the right."
      },
      {
        "q": "Two villages are 6 cm apart on a map with scale 1 cm : 4 km. How far apart are they?",
        "options": [
          "24 km",
          "10 km",
          "64 km",
          "2 km"
        ],
        "answer": 0,
        "why": "6 × 4 = 24 km."
      },
      {
        "q": "What does a six-figure grid reference show that a four-figure one cannot?",
        "options": [
          "The map title",
          "An exact point inside a square",
          "The scale",
          "The weather"
        ],
        "answer": 1,
        "why": "Six figures split each square into tenths, so they find an exact spot."
      }
    ],
    "written": {
      "prompt": "Using a map of Mauritius, describe the journey from Port Louis to Mahébourg using compass directions, and say roughly how far it is if the map scale is 1 cm : 5 km and the two towns are 9 cm apart.",
      "outline": "Mahébourg is south-east of Port Louis; travel south-east through/near the central plateau; 9 × 5 = 45 km straight-line distance. Correct compass terms and calculation."
    },
    "cards": [
      [
        "Memory trick for compass points",
        "Never Eat Shredded Wheat."
      ],
      [
        "What does a map key do?",
        "Explains the symbols."
      ],
      [
        "1 cm : 1 km. 7 cm is ...",
        "7 km."
      ],
      [
        "What does 1 : 50 000 mean?",
        "1 cm on the map is 50 000 cm (500 m) on the ground."
      ],
      [
        "Close contour lines mean...",
        "Steep land."
      ],
      [
        "Which corner of the square does a grid reference use?",
        "The bottom-left corner."
      ],
      [
        "How do you measure a curved road on a map?",
        "Lay string along it, then measure the string against the scale."
      ]
    ],
    "practice": [
      {
        "prompt": "A map has a scale of 1 cm : 2 km. (a) Two towns are 8 cm apart. How far is that on the ground? (b) A road is 15 km long. How long is it on the map? (c) Name the compass direction exactly opposite South-East.",
        "outline": "(a) 8 × 2 = 16 km. (b) 15 ÷ 2 = 7.5 cm. (c) North-West. 1 mark for each correct answer, 1 mark for units (km, cm) shown."
      },
      {
        "prompt": "Draw a simple map of the area around your home or school with at least six symbols, a key, a north arrow and a scale. Then write four sentences giving directions from your home to a nearby place, using compass points and distances.",
        "outline": "Map has a title, north arrow, key that matches the symbols (at least 6), and a scale (word or bar). Directions use compass points (e.g. 'walk north for about 200 m, then turn east') and a sensible distance from the scale. Neat, labelled work. Award up to 4 marks for the map and 4 for the directions."
      }
    ]
  },
  {
    "id": "mauritius-geography",
    "grade": 6,
    "title": "The geography of Mauritius",
    "summary": "Where Mauritius is, its districts, landforms, climate and the islands that belong to the Republic.",
    "sections": [
      {
        "title": "Location and landscape",
        "body": "Mauritius is an island in the **south-west Indian Ocean**, about 2,000 km off the east coast of Africa, east of Madagascar. With Réunion it forms the **Mascarene Islands**.\n\nThe island was formed by **volcanoes**. It has a **central plateau** (around Curepipe), mountain ranges such as the **Moka** and **Black River** ranges, and a coastal plain. The highest point is **Piton de la Petite Rivière Noire** (828 m). A **coral reef** surrounds most of the island, making lagoons.\n\nThe Republic of Mauritius also includes **Rodrigues**, **Agaléga** and **St Brandon** (Cargados Carajos)."
      },
      {
        "title": "Districts and climate",
        "body": "Mauritius has **nine districts**: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems and Moka. **Port Louis** is the capital and main port.\n\nThe climate is **tropical**: a warm, wet **summer** (November to April), when **cyclones** can occur, and a cooler, drier **winter** (May to October). The central plateau is cooler and wetter than the coast."
      },
      {
        "title": "How the island was made",
        "body": "Mauritius is a **volcanic island**. Millions of years ago, hot melted rock (**lava**) came up from under the ocean floor. Layer after layer, it built a mountain that rose above the sea. Later volcanic eruptions added more land. Today there are **no active volcanoes**, but you can still see old **craters**, such as **Trou aux Cerfs** in Curepipe and **Grand Bassin** (Ganga Talao), a lake in an old crater.\n\nOver a very long time, **rain, rivers and wind** wore the land down. That is why the mountains are jagged peaks, such as **Le Pouce** and **Pieter Both** (with its famous rock balanced on top), and why the soil is full of **basalt rocks**. Farmers have piled these stones into heaps in the cane fields.\n\n**Coral reefs** grew in the warm, clear water around the coast. A reef is built by tiny sea animals called **corals**. Between the reef and the beach is calm, shallow water: the **lagoon**."
      },
      {
        "title": "Rivers, coasts and landforms",
        "body": "**Rivers** start in the wet central plateau and flow outwards to the sea, like the spokes of a wheel. Important ones include the **Grand River South East** (the longest), **Rivière du Poste** and **Rivière Noire**. Rivers fill **reservoirs** such as **Mare aux Vacoas**, which give us drinking water.\n\n**Waterfalls** form where rivers drop over hard rock, for example **Tamarind Falls** and **Chamarel Falls**.\n\nThe **coast** has white sandy **beaches**, lagoons and, in the south, cliffs where the reef is missing, as at **Gris Gris**, where big waves hit the shore.\n\n| Landform | Meaning | Mauritian example |\n|---|---|---|\n| Plateau | high, fairly flat land | Central plateau (Curepipe) |\n| Mountain range | a line of mountains | Moka range |\n| Crater | bowl at the top of an old volcano | Trou aux Cerfs |\n| Lagoon | calm water inside a reef | Blue Bay |\n| Plain | low, flat land | northern plains |"
      },
      {
        "title": "Worked examples",
        "body": "**Model answer 1: Describe the location of Mauritius.**\n> *Mauritius is an island in the south-west Indian Ocean. It lies east of Madagascar and about 2 000 km from the east coast of Africa. Its nearest neighbour is Réunion, to the south-west.*\n\n✔ Uses the ocean, compass directions and a distance. ✔ Names neighbours.\n\n**Model answer 2: Why is the central plateau cooler than the coast?**\n> *The plateau is high above sea level. The higher you go, the cooler the air. It is also wetter because moist winds rise over it and drop their rain.*\n\n✔ Gives a reason (height) and explains rainfall.\n\n**Model answer 3: Explain how a lagoon forms.**\n> *Tiny animals called corals build a reef in warm, shallow water near the coast. The reef breaks the big ocean waves. Behind it, the water stays calm and shallow. This calm water is a lagoon.*\n\n✔ Steps in order. ✔ Uses the words reef and waves."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying Mauritius is near India.** It is in the **Indian Ocean**, but it is part of **Africa** and much closer to Madagascar.\n- **Calling Réunion part of Mauritius.** Réunion is a **French** island; Rodrigues, Agaléga and St Brandon belong to Mauritius.\n- **Mixing up the plateau and the mountains.** The plateau is high, fairly flat land; mountains are peaks.\n- **Thinking volcanoes are still active.** Mauritius's volcanoes are **extinct**.\n- **Forgetting the seasons are opposite to Europe.** Our summer is **November to April**.\n- **Misspelling place names.** Learn: Pamplemousses, Plaines Wilhems, Rivière du Rempart."
      }
    ],
    "facts": [
      {
        "name": "Capital",
        "note": "Port Louis, the capital and main port."
      },
      {
        "name": "Highest point",
        "note": "Piton de la Petite Rivière Noire, 828 m."
      },
      {
        "name": "Districts",
        "note": "Nine: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems, Moka."
      },
      {
        "name": "Volcanic origin",
        "note": "Mauritius was formed by volcanoes; Trou aux Cerfs is an old crater."
      },
      {
        "name": "Lagoon",
        "note": "Calm, shallow water between a coral reef and the shore."
      },
      {
        "name": "Longest river",
        "note": "Grand River South East."
      }
    ],
    "quiz": [
      {
        "q": "In which ocean is Mauritius?",
        "options": [
          "Atlantic",
          "Pacific",
          "Indian",
          "Arctic"
        ],
        "answer": 2,
        "why": "Mauritius is in the south-west Indian Ocean."
      },
      {
        "q": "How many districts does Mauritius have?",
        "options": [
          "5",
          "7",
          "9",
          "12"
        ],
        "answer": 2,
        "why": "There are nine districts."
      },
      {
        "q": "When is the cyclone season?",
        "options": [
          "May to October",
          "November to April",
          "All year",
          "Never"
        ],
        "answer": 1,
        "why": "Cyclones occur in the summer, November to April."
      },
      {
        "q": "Which island is part of the Republic of Mauritius?",
        "options": [
          "Madagascar",
          "Réunion",
          "Rodrigues",
          "Seychelles"
        ],
        "answer": 2,
        "why": "Rodrigues is part of the Republic; Réunion is French."
      },
      {
        "q": "How was the island of Mauritius formed?",
        "options": [
          "By a glacier",
          "By volcanoes",
          "From a piece of Africa",
          "By sand dunes"
        ],
        "answer": 1,
        "why": "Mauritius was built up by volcanic eruptions under the sea."
      },
      {
        "q": "Trou aux Cerfs in Curepipe is…",
        "options": [
          "A waterfall",
          "A lagoon",
          "An old volcanic crater",
          "A river"
        ],
        "answer": 2,
        "why": "Trou aux Cerfs is the crater of an old, extinct volcano."
      },
      {
        "q": "Why is the water in a lagoon calm?",
        "options": [
          "It is a lake",
          "There is no wind",
          "It is very deep",
          "The coral reef breaks the big waves"
        ],
        "answer": 3,
        "why": "The reef stops ocean waves, so the water behind it stays calm."
      },
      {
        "q": "Which is the longest river in Mauritius?",
        "options": [
          "Grand River South East",
          "Rivière Noire",
          "Rivière du Poste",
          "Tamarind River"
        ],
        "answer": 0,
        "why": "The Grand River South East is the longest river."
      },
      {
        "q": "Why is Curepipe cooler than Port Louis?",
        "options": [
          "It is nearer the sea",
          "It is higher up, on the plateau",
          "It has more buildings",
          "It is further north"
        ],
        "answer": 1,
        "why": "Air gets cooler as you go higher, and Curepipe is on the high plateau."
      },
      {
        "q": "Which of these is a reservoir that supplies drinking water?",
        "options": [
          "Blue Bay",
          "Le Pouce",
          "Mare aux Vacoas",
          "Gris Gris"
        ],
        "answer": 2,
        "why": "Mare aux Vacoas is a large reservoir on the plateau."
      }
    ],
    "written": {
      "prompt": "Describe the landscape and climate of Mauritius in five sentences, as if explaining it to a visitor.",
      "outline": "Volcanic island in the Indian Ocean; central plateau, mountains, coastal plain, coral reef and lagoons; tropical climate; hot wet summer Nov–Apr with cyclones, cooler drier winter May–Oct; plateau cooler and wetter."
    },
    "cards": [
      [
        "What are the Mascarene Islands?",
        "Mauritius, Réunion and Rodrigues."
      ],
      [
        "Why does Mauritius have lagoons?",
        "A coral reef surrounds most of the island."
      ],
      [
        "Name three outer islands of the Republic",
        "Rodrigues, Agaléga, St Brandon."
      ],
      [
        "Name an old volcanic crater in Mauritius",
        "Trou aux Cerfs (Curepipe) or Grand Bassin."
      ],
      [
        "What is a plateau?",
        "High, fairly flat land."
      ],
      [
        "Longest river in Mauritius?",
        "Grand River South East."
      ],
      [
        "Mauritius summer months?",
        "November to April."
      ]
    ],
    "practice": [
      {
        "prompt": "Fill in: (a) Mauritius is in the ______ Ocean. (b) The capital is ______. (c) The highest point is ______. (d) The calm water inside the reef is a ______. (e) Mauritius has ______ districts.",
        "outline": "(a) Indian (b) Port Louis (c) Piton de la Petite Rivière Noire (828 m) (d) lagoon (e) nine. One mark each."
      },
      {
        "prompt": "Explain how the island of Mauritius was formed and how its landscape changed over time. Mention volcanoes, erosion, rivers and coral reefs, and give one Mauritian example for each.",
        "outline": "Volcanoes: lava built the island; example Trou aux Cerfs or Grand Bassin. Erosion: rain/rivers wore down mountains into jagged peaks; example Le Pouce or Pieter Both. Rivers: flow from the wet plateau to the sea; example Grand River South East, reservoirs such as Mare aux Vacoas. Coral reefs: corals built reefs making lagoons; example Blue Bay. 2 marks per idea with example; clear order."
      }
    ]
  },
  {
    "id": "climate-mauritius",
    "grade": 6,
    "title": "Weather and climate of Mauritius",
    "summary": "The difference between weather and climate, our two seasons, the trade winds, and staying safe in a cyclone.",
    "sections": [
      {
        "title": "Weather, climate and our seasons",
        "body": "**Weather** is what the air is like on one day: sunny, rainy, windy. **Climate** is the usual weather of a place over many years.\n\nMauritius has a **tropical** climate with two seasons:\n\n- **Summer** (November to April): hot and humid, 25–33 °C on the coast, heavy rain, the cyclone season.\n- **Winter** (May to October): cooler and drier, 17–24 °C on the coast.\n\nThe **south-east trade winds** blow most of the year. The **windward** east and south-east and the **central plateau** get the most rain; the **leeward** west coast (Port Louis, Flic en Flac) is drier and sunnier."
      },
      {
        "title": "Cyclones and safety",
        "body": "A **tropical cyclone** is a huge spinning storm with very strong winds and heavy rain. It forms over warm seas, mostly between **January and March**.\n\nMauritius Meteorological Services issues **cyclone warnings**:\n\n- **Class I**: 36 to 48 hours before gusts of 120 km/h may hit\n- **Class II**: about 12 hours before\n- **Class III**: issued so that there are, where possible, 6 hours of daylight before gusts of 120 km/h arrive\n- **Class IV**: gusts of 120 km/h are being felt\n\nBe ready: store drinking water, food and a torch, charge phones, bring in loose objects, stay indoors, and listen to the radio. Never go out in the **eye** of the cyclone: the winds return from the other side."
      },
      {
        "title": "Measuring the weather",
        "body": "Weather forecasters use **instruments** to measure the weather every day. You can make simple ones at home or at school.\n\n| Instrument | What it measures | Unit |\n|---|---|---|\n| **Thermometer** | temperature | degrees Celsius (°C) |\n| **Rain gauge** | rainfall | millimetres (mm) |\n| **Wind vane** | wind direction | compass points |\n| **Anemometer** | wind speed | km/h |\n| **Barometer** | air pressure | hectopascals (hPa) |\n\n**Tips for a home weather station:**\n- Put the thermometer in the **shade**, about 1 m above the ground, so the sun does not heat it directly.\n- Put the rain gauge in an **open space**, away from trees and roofs.\n- Read your instruments at the **same time every day** and write the results in a table.\n\nA **wind is named after the direction it comes from**. A south-east wind blows *from* the south-east *towards* the north-west. Falling air pressure often warns that a storm or cyclone is coming."
      },
      {
        "title": "Why some places get more rain",
        "body": "The **south-east trade winds** blow over the warm Indian Ocean and pick up **water vapour** (moisture). When this moist air reaches Mauritius:\n\n1. It is pushed **up** over the hills and the central plateau.\n2. As it rises, it **cools**.\n3. Cool air cannot hold as much water vapour, so the vapour turns into tiny droplets and forms **clouds**.\n4. The clouds drop **rain** on the windward side and on the plateau.\n5. The air that comes down the other side, towards the **west**, is drier. This drier area is in the **rain shadow**.\n\nThis is called **relief rainfall**. It explains why **Curepipe** and the plateau are often misty and wet, while **Flic en Flac**, **Tamarin** and **Port Louis** are sunny and dry. The plateau gets several times more rain than the west coast in a year.\n\n**Height and temperature:** temperature drops as you go higher, so the plateau is a few degrees cooler than the coast. People in Curepipe wear a jacket in winter when the coast is still warm.\n\n**Summer rain:** in summer, heavy afternoon showers and **thunderstorms** are common, and the island can have **flash floods** when a lot of rain falls quickly. Never cross a flooded road or river."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Reading a rainfall table.** These are example figures for one month:\n\n| Place | Rainfall (mm) |\n|---|---|\n| Curepipe | 300 |\n| Port Louis | 60 |\n\n- Which place is wetter? **Curepipe**.\n- How much more rain? 300 − 60 = **240 mm**.\n- Why? Curepipe is on the **plateau**: moist trade winds rise, cool and drop rain (relief rainfall). Port Louis is in the **rain shadow** on the west.\n\n**Example 2: Weather or climate?**\n- *“Tomorrow will be windy in Mahébourg.”* → **weather** (one day).\n- *“Rodrigues is usually drier than Mauritius.”* → **climate** (over many years).\n\n**Example 3: Find the average temperature.** A pupil recorded 24, 26, 25, 27 and 28 °C over five days.\n- Add: 24 + 26 + 25 + 27 + 28 = 130.\n- Divide by the number of days: 130 ÷ 5 = **26 °C**.\n\n**Example 4: Model answer – Why are cyclones dangerous?**\n> *Cyclones bring very strong winds that can break trees and roofs. They bring heavy rain that causes floods and landslides. The sea can rise and flood the coast. People can be hurt by flying objects.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up weather and climate.** Weather = one day or a few days; climate = the usual pattern over many years.\n- **Naming a wind by where it goes.** A south-east wind comes **from** the south-east.\n- **Thinking the west is wet.** The west coast is the **driest** part; the plateau is the wettest.\n- **Going outside in the eye of a cyclone.** The calm will end and strong winds return from the other direction.\n- **Putting a thermometer in the sun.** It must be in the shade to measure the air temperature.\n- **Forgetting units.** Rainfall is in **mm**, temperature in **°C**."
      }
    ],
    "facts": [
      {
        "name": "Weather vs climate",
        "note": "Weather is day to day; climate is the average over many years."
      },
      {
        "name": "Seasons",
        "note": "Summer November–April (hot, wet, cyclones); winter May–October (cooler, drier)."
      },
      {
        "name": "Trade winds",
        "note": "South-east winds; the east and the plateau are wetter, the west drier."
      },
      {
        "name": "Relief rainfall",
        "note": "Moist air rises over high land, cools, forms clouds and rains; the far side is a dry rain shadow."
      },
      {
        "name": "Weather instruments",
        "note": "Thermometer (temperature), rain gauge (rainfall), wind vane (direction), anemometer (wind speed), barometer (pressure)."
      },
      {
        "name": "Naming winds",
        "note": "A wind is named after the direction it blows from."
      }
    ],
    "quiz": [
      {
        "q": "'It is raining in Curepipe today' describes…",
        "options": [
          "weather",
          "climate",
          "a season",
          "a cyclone"
        ],
        "answer": 0,
        "why": "It is about one day: weather."
      },
      {
        "q": "Which part of Mauritius is usually driest?",
        "options": [
          "The central plateau",
          "The west coast",
          "The east coast",
          "The south"
        ],
        "answer": 1,
        "why": "The west is sheltered from the south-east trade winds."
      },
      {
        "q": "When is the main cyclone season?",
        "options": [
          "June to August",
          "September to October",
          "January to March",
          "Only in May"
        ],
        "answer": 2,
        "why": "Cyclones are most common in summer, especially January to March."
      },
      {
        "q": "During the eye of a cyclone you should…",
        "options": [
          "go outside to check damage",
          "go to the beach",
          "open all windows",
          "stay indoors"
        ],
        "answer": 3,
        "why": "Strong winds return after the eye passes."
      },
      {
        "q": "Which instrument measures rainfall?",
        "options": [
          "Thermometer",
          "Wind vane",
          "Rain gauge",
          "Barometer"
        ],
        "answer": 2,
        "why": "A rain gauge collects and measures rain in millimetres."
      },
      {
        "q": "A south-east wind blows…",
        "options": [
          "towards the south-east",
          "from the north-west",
          "only in winter",
          "from the south-east"
        ],
        "answer": 3,
        "why": "Winds are named after the direction they come from."
      },
      {
        "q": "Why does the central plateau get so much rain?",
        "options": [
          "Moist air rises over it, cools and forms rain clouds",
          "It is near the sea",
          "It has many rivers",
          "It is very hot"
        ],
        "answer": 0,
        "why": "This is relief rainfall: rising air cools and its water vapour turns to rain."
      },
      {
        "q": "The dry area on the far side of the hills is called the…",
        "options": [
          "eye",
          "rain shadow",
          "lagoon",
          "plateau"
        ],
        "answer": 1,
        "why": "Air coming down the far side has already lost its rain, making a rain shadow."
      },
      {
        "q": "Temperatures over five days were 22, 24, 23, 25 and 26 °C. What is the average?",
        "options": [
          "23 °C",
          "25 °C",
          "24 °C",
          "26 °C"
        ],
        "answer": 2,
        "why": "22 + 24 + 23 + 25 + 26 = 120, and 120 ÷ 5 = 24."
      },
      {
        "q": "Where should you place a thermometer to measure air temperature?",
        "options": [
          "In direct sunlight",
          "Inside a car",
          "On a black roof",
          "In the shade, about 1 m above the ground"
        ],
        "answer": 3,
        "why": "In the shade, the sun does not heat the thermometer directly."
      }
    ],
    "written": {
      "prompt": "Make a cyclone safety checklist for your family with at least eight items. Then explain why the west coast of Mauritius is drier than the central plateau.",
      "outline": "Checklist includes water, food, torch, radio, batteries, charged phones, medicines, securing objects, staying indoors. Explanation: south-east trade winds bring moist air; it rises over the plateau and rains; the west is sheltered (leeward)."
    },
    "cards": [
      [
        "Mauritius summer months?",
        "November to April."
      ],
      [
        "Which warning class means gusts are being felt?",
        "Class IV."
      ],
      [
        "Windward or leeward: the drier side?",
        "Leeward."
      ],
      [
        "What does an anemometer measure?",
        "Wind speed."
      ],
      [
        "What is relief rainfall?",
        "Rain made when moist air rises over high land and cools."
      ],
      [
        "Which side of Mauritius is in the rain shadow?",
        "The west."
      ],
      [
        "Weather or climate: 'Mauritius has hot wet summers'?",
        "Climate."
      ]
    ],
    "practice": [
      {
        "prompt": "Say whether each sentence describes weather or climate: (a) It is foggy in Curepipe this morning. (b) Rodrigues is usually drier than Mauritius. (c) A cyclone warning class II is in force today. (d) Winters in Mauritius are cool and dry.",
        "outline": "(a) weather (b) climate (c) weather (d) climate. One mark each. Bonus mark if the pupil explains: weather is day to day, climate is the usual pattern over many years."
      },
      {
        "prompt": "Using a labelled diagram, explain why the central plateau of Mauritius gets much more rain than the west coast. Use the words: trade winds, moisture, rise, cool, clouds, rain shadow.",
        "outline": "Diagram shows the sea in the east, arrows of south-east trade winds, air rising over the plateau, clouds and rain on the plateau, dry air descending to the west (rain shadow). Explanation: winds pick up moisture over the ocean; air rises over high land; it cools; vapour condenses into clouds; rain falls; air reaching the west is dry. Up to 6 marks for using all six terms correctly, 2 for a clear labelled diagram."
      }
    ]
  },
  {
    "id": "republic-islands",
    "grade": 6,
    "title": "The Republic of Mauritius: Rodrigues, Agaléga and the outer islands",
    "summary": "The islands that make up our Republic, where they are and how people live there.",
    "sections": [
      {
        "title": "The islands of the Republic",
        "body": "The **Republic of Mauritius** is more than one island:\n\n- **Mauritius**: the main island, about 1 865 km², with about 1.2 million people.\n- **Rodrigues**: about 560 km east, about 108 km², about 43 000 people. It has its own **Rodrigues Regional Assembly** (since 2002) and Port Mathurin is its main town.\n- **Agaléga**: two small islands about 1 000 km north, with a few hundred people, known for coconuts.\n- **St Brandon** (Cargados Carajos): coral islets north-east, used for fishing.\n\nMauritius also claims the **Chagos Archipelago** and **Tromelin**.\n\nTogether, the islands give Mauritius a huge **Exclusive Economic Zone** in the ocean, about 2.3 million km²."
      },
      {
        "title": "Life in Rodrigues",
        "body": "Rodrigues is **hillier and drier** than Mauritius, surrounded by a large lagoon.\n\n- People live from **fishing** (including octopus), **farming** (maize, beans, onions, chillies, livestock) and **tourism**.\n- Famous foods include **octopus**, **honey** and **lime pickles**.\n- The **François Leguat Giant Tortoise and Cave Reserve** protects tortoises like those that once lived there.\n- Rodrigues is a leader in **plastic bag bans** and protecting its marine parks.\n\nThe island is reached by plane (about 1½ hours) or by ship."
      },
      {
        "title": "Agaléga, St Brandon and the islands we claim",
        "body": "**Agaléga** is made of two low coral islands, **North Island** and **South Island**, about 1 000 km north of Mauritius. A few hundred people live there. For a long time the main work was **coconut** growing and making **copra** (dried coconut) and coconut oil. Supplies arrive by ship, and there is an airstrip.\n\n**St Brandon** (also called **Cargados Carajos Shoals**) is a group of small sandy and coral islets about 400 km north-east of Mauritius. Hardly anyone lives there all the time; **fishermen** stay for periods to catch fish. Its reefs and seabirds make it an important place for nature.\n\n**The Chagos Archipelago** is a group of islands far to the north-east. It was separated from Mauritius by Britain in **1965**, before independence, and its people, the **Chagossians**, were made to leave their islands. Mauritius has always said the Chagos belongs to it. In **2019**, the **International Court of Justice** gave an opinion supporting Mauritius.\n\n**Tromelin** is a tiny island to the north-west. It is run by France, but Mauritius claims it."
      },
      {
        "title": "The ocean around us",
        "body": "Because the Republic is spread over many islands, Mauritius looks after a huge area of sea. The **Exclusive Economic Zone (EEZ)** reaches up to **200 nautical miles** (about 370 km) from each coast. Inside its EEZ, Mauritius decides who may **fish**, look for **resources** or carry out **research**.\n\n**Comparing land and sea:**\n\n| | Area |\n|---|---|\n| Land of the main island | about 1 865 km² |\n| Exclusive Economic Zone | about 2.3 million km² |\n\nThe sea is more than **1 000 times** bigger than the main island. This is why people call Mauritius a **large ocean state**, not just a small island.\n\n**Why the ocean matters:**\n- **Food:** fish, octopus and seafood\n- **Jobs:** fishing, seafood factories, tourism, the port\n- **Nature:** coral reefs, turtles, whales and dolphins\n- **Trade:** ships carry goods to and from Port Louis\n\nLooking after the sea means stopping **over-fishing**, keeping it **clean** and protecting **marine parks**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Compare two islands.** Use the facts to complete a table.\n\n| | Mauritius | Rodrigues |\n|---|---|---|\n| Area | about 1 865 km² | about 108 km² |\n| People | about 1.2 million | about 43 000 |\n| Main town | Port Louis | Port Mathurin |\n| Landscape | plateau, mountains, plains | hilly, drier, big lagoon |\n\n**How many times bigger is Mauritius?** 1 865 ÷ 108 ≈ **17 times**.\n\n**Example 2: Distance on a map.** On a map with scale 1 cm : 100 km, Rodrigues is about 5.6 cm east of Mauritius. 5.6 × 100 = **560 km**.\n\n**Example 3: Model answer – Why does Rodrigues have its own Regional Assembly?**\n> *Rodrigues is far from Mauritius, so it is easier for people living there to decide many local matters themselves, such as roads, farming, fishing and tourism. Since 2002 the Rodrigues Regional Assembly has done this, while Rodrigues stays part of the Republic.*\n\n✔ Gives a reason (distance) ✔ Gives examples ✔ Gives the date."
      },
      {
        "title": "Common mistakes",
        "body": "- **Calling Réunion part of the Republic.** Réunion belongs to **France**.\n- **Thinking Rodrigues is a separate country.** It is part of the **Republic of Mauritius**, with its own Regional Assembly for local matters.\n- **Mixing up Agaléga and St Brandon.** Agaléga = two islands, ~1 000 km **north**, coconuts. St Brandon = islets **north-east**, fishing.\n- **Forgetting the sea.** The Republic is mostly **ocean**: the EEZ is huge.\n- **Writing the wrong capital.** Port Mathurin is the main town of **Rodrigues**; Port Louis is the capital of the **Republic**."
      }
    ],
    "facts": [
      {
        "name": "Rodrigues",
        "note": "About 560 km east of Mauritius; Regional Assembly since 2002; capital Port Mathurin."
      },
      {
        "name": "Agaléga",
        "note": "Two islands about 1 000 km north of Mauritius."
      },
      {
        "name": "Exclusive Economic Zone",
        "note": "The sea area where a country controls fishing and resources."
      },
      {
        "name": "St Brandon",
        "note": "Cargados Carajos Shoals: islets north-east of Mauritius used by fishermen."
      },
      {
        "name": "Chagos Archipelago",
        "note": "Separated from Mauritius by Britain in 1965; claimed by Mauritius; ICJ opinion in 2019 supported Mauritius."
      },
      {
        "name": "Large ocean state",
        "note": "Mauritius's sea area (EEZ) is over 1 000 times bigger than its land."
      }
    ],
    "quiz": [
      {
        "q": "What is the main town of Rodrigues?",
        "options": [
          "Port Mathurin",
          "Port Louis",
          "Mahébourg",
          "Rose-Hill"
        ],
        "answer": 0,
        "why": "Port Mathurin is Rodrigues's main town."
      },
      {
        "q": "Rodrigues has its own…",
        "options": [
          "currency",
          "Regional Assembly",
          "President",
          "flag of a different country"
        ],
        "answer": 1,
        "why": "The Rodrigues Regional Assembly was set up in 2002."
      },
      {
        "q": "Which islands lie about 1 000 km north of Mauritius?",
        "options": [
          "Rodrigues",
          "Réunion",
          "Agaléga",
          "Seychelles"
        ],
        "answer": 2,
        "why": "Agaléga is to the north."
      },
      {
        "q": "Why is the Exclusive Economic Zone important?",
        "options": [
          "It is where people vote",
          "It is a tourist hotel",
          "It is a mountain range",
          "Mauritius controls fishing and sea resources there"
        ],
        "answer": 3,
        "why": "Countries control resources in their EEZ."
      },
      {
        "q": "What is Agaléga best known for?",
        "options": [
          "Coconuts",
          "Sugar factories",
          "Tall mountains",
          "Big cities"
        ],
        "answer": 0,
        "why": "Agaléga's main crop has long been coconuts, for copra and oil."
      },
      {
        "q": "Which country runs Réunion?",
        "options": [
          "Mauritius",
          "France",
          "Madagascar",
          "India"
        ],
        "answer": 1,
        "why": "Réunion is a French department."
      },
      {
        "q": "About how far from the coast does an Exclusive Economic Zone reach?",
        "options": [
          "2 km",
          "20 km",
          "200 nautical miles",
          "2 000 nautical miles"
        ],
        "answer": 2,
        "why": "An EEZ reaches up to 200 nautical miles (about 370 km) from the coast."
      },
      {
        "q": "When was the Chagos Archipelago separated from Mauritius?",
        "options": [
          "1835",
          "1968",
          "1992",
          "1965"
        ],
        "answer": 3,
        "why": "Britain separated the Chagos from Mauritius in 1965, before independence."
      },
      {
        "q": "Mauritius is about 1 865 km² and Rodrigues about 108 km². About how many times bigger is Mauritius?",
        "options": [
          "About 17 times",
          "About 2 times",
          "About 100 times",
          "About 1 000 times"
        ],
        "answer": 0,
        "why": "1 865 ÷ 108 is about 17."
      },
      {
        "q": "Who mainly uses the islets of St Brandon?",
        "options": [
          "Sugar farmers",
          "Fishermen",
          "Factory workers",
          "Bankers"
        ],
        "answer": 1,
        "why": "St Brandon has very few residents and is used mainly for fishing."
      }
    ],
    "written": {
      "prompt": "Imagine you are visiting Rodrigues for a week. Write a postcard (80–100 words) to a friend in Mauritius describing three ways life there is different from life on the main island.",
      "outline": "Postcard format; three accurate differences (drier/hillier, smaller population, fishing/octopus, farming, giant tortoise reserve, quieter, ban on plastic bags); descriptive language."
    },
    "cards": [
      [
        "Distance from Mauritius to Rodrigues?",
        "About 560 km east."
      ],
      [
        "Two islands of the Republic besides Mauritius?",
        "Rodrigues and Agaléga (also St Brandon)."
      ],
      [
        "Famous Rodrigues food?",
        "Octopus, honey or lime pickles."
      ],
      [
        "What is St Brandon also called?",
        "Cargados Carajos Shoals."
      ],
      [
        "Agaléga's two islands?",
        "North Island and South Island."
      ],
      [
        "Why is Mauritius called a large ocean state?",
        "Its sea area (EEZ) is huge compared with its land."
      ],
      [
        "Who runs Tromelin, which Mauritius claims?",
        "France."
      ]
    ],
    "practice": [
      {
        "prompt": "Match each island to its description: (a) Rodrigues (b) Agaléga (c) St Brandon (d) Réunion. Descriptions: 1. French island south-west of Mauritius. 2. Coral islets used by fishermen. 3. Has its own Regional Assembly. 4. Two islands about 1 000 km north, known for coconuts.",
        "outline": "(a) 3 (b) 4 (c) 2 (d) 1. One mark each."
      },
      {
        "prompt": "‘Mauritius is a small country.’ Do you agree? Write a paragraph of 8–10 sentences, using facts about the islands of the Republic and the Exclusive Economic Zone.",
        "outline": "Gives land facts (main island ~1 865 km², ~1.2 million people; Rodrigues, Agaléga, St Brandon, claims to Chagos and Tromelin). Explains the EEZ (up to 200 nautical miles, ~2.3 million km², more than 1 000 times the land). Explains why the sea matters (fishing, jobs, nature, trade). Reaches a conclusion, e.g. small in land but large in ocean. Up to 4 marks for accurate facts, 4 for explanation, 2 for a clear conclusion."
      }
    ]
  },
  {
    "id": "mauritius-history",
    "grade": 6,
    "title": "The history of Mauritius: from Dutch to independence",
    "summary": "The Dutch, French and British periods, slavery and indenture, and independence in 1968.",
    "sections": [
      {
        "title": "Settlers and colonies",
        "body": "Arab and Portuguese sailors knew the island, but nobody lived there. \n\n- **Dutch (1638–1710)**: named it after **Prince Maurice of Nassau**. They brought sugar cane and deer, and cut ebony trees. The dodo became extinct.\n- **French (1715–1810)**: called it *Isle de France*. Governor **Mahé de La Bourdonnais** built **Port Louis** as a port. Many **enslaved people** were brought from Africa and Madagascar.\n- **British (1810–1968)**: took the island after the **Battle of Grand Port** (1810), which the French won, and a later British attack. They kept French laws and language."
      },
      {
        "title": "Abolition, indenture and independence",
        "body": "**Slavery was abolished in 1835**. 1 February is a public holiday that remembers it.\n\nFrom **1834**, **indentured labourers** came, mostly from India, to work on the sugar estates. They arrived at the **Aapravasi Ghat** in Port Louis, now a UNESCO World Heritage Site. **Le Morne** mountain, a symbol of resistance to slavery, is also a World Heritage Site. 2 November remembers the arrival of indentured labourers.\n\nMauritius became **independent on 12 March 1968**, with **Sir Seewoosagur Ramgoolam** as first Prime Minister, and a **republic on 12 March 1992**."
      },
      {
        "title": "Life under each colony",
        "body": "**The Dutch (1598 and 1638–1710).** Dutch sailors landed in **1598** and named the island after **Prince Maurice of Nassau**. They settled at **Grand Port** in 1638. They cut down **ebony** trees to sell the wood, and brought **sugar cane**, **deer** and pigs. Rats and other animals from their ships ate the eggs of birds. The **dodo**, a large bird that could not fly, had died out by the late 1600s. Life was hard, with cyclones and droughts, and the Dutch left in **1710**.\n\n**The French (1715–1810).** The French claimed the island in 1715 and named it **Isle de France**. Governor **Mahé de La Bourdonnais** (from 1735) made **Port Louis** a busy port and naval base, with shipyards, roads, a hospital and the first sugar mill. **Pierre Poivre** later brought spices and plants to the garden at **Pamplemousses**. The colony grew rich, but its farms and port depended on the work of **enslaved people**.\n\n**The British (1810–1968).** In August **1810** the French won the **Battle of Grand Port**, the only French naval victory shown on the Arc de Triomphe in Paris. But in December 1810 a large British army landed in the north at **Cap Malheureux**, and the French surrendered. The **Treaty of Paris (1814)** confirmed British rule. The British changed the name back to **Mauritius**, but let people keep their **French language, laws and religion**. Under the British, **sugar** became the main crop."
      },
      {
        "title": "The road to independence",
        "body": "For most of British rule, only a few rich people could vote. Workers on sugar estates had low pay and few rights.\n\n- **1936:** the **Mauritius Labour Party** was founded to defend workers.\n- **1937 and 1943:** strikes and protests on sugar estates. In **1943**, at Belle Vue Harel, a young worker, **Anjalay Coopen**, was killed when police fired on strikers. She is remembered as a heroine of the workers' struggle.\n- **1959:** the first general election with **universal adult suffrage**: all adults could vote.\n- **1967:** an election was held on the question of independence; the parties in favour won.\n- **12 March 1968:** **independence**. The Union Jack came down and the four-coloured flag went up. **Sir Seewoosagur Ramgoolam** (SSR) became the first Prime Minister. He is often called the **Father of the Nation**.\n- **12 March 1992:** Mauritius became a **republic**, with its own President as head of state instead of the British Queen."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Putting events in order (a timeline).**\n\n| Year | Event |\n|---|---|\n| 1598 | Dutch sailors land and name the island |\n| 1638 | Dutch settle at Grand Port |\n| 1715 | French claim Isle de France |\n| 1735 | La Bourdonnais becomes governor |\n| 1810 | British take the island |\n| 1835 | Slavery is abolished |\n| 1968 | Independence |\n| 1992 | Republic |\n\n**Tip:** count the gaps. From 1968 to 1992 is 1992 − 1968 = **24 years**.\n\n**Example 2: How many years did the French rule?** 1810 − 1715 = **95 years**.\n\n**Example 3: Model answer – Why is La Bourdonnais important?**\n> *Mahé de La Bourdonnais was a French governor from 1735. He turned Port Louis into a busy port with shipyards and roads. Port Louis is still our capital and main port today.*\n\n✔ Who, when, what he did, and why it still matters.\n\n**Example 4: Cause and effect.** *Why did the dodo die out?* Cause: people hunted it and animals brought by ships (rats, pigs, monkeys) ate its eggs. Effect: by the late 1600s there were no dodos left."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying the French won Mauritius in the Battle of Grand Port.** The French **won the battle**, but the British **took the island** a few months later.\n- **Mixing up 1968 and 1992.** Independence = **1968**; Republic = **1992**. Both happened on **12 March**.\n- **Saying people lived on the island before the Dutch.** It was **uninhabited**; Arab and Portuguese sailors only visited.\n- **Thinking the British brought French culture.** French language and laws stayed from the **French** period; the British allowed them to continue.\n- **Writing dates without events, or events without dates.** In history answers, give **both**."
      }
    ],
    "facts": [
      {
        "name": "Independence",
        "note": "12 March 1968; republic on 12 March 1992."
      },
      {
        "name": "Abolition of slavery",
        "note": "1835, remembered on 1 February."
      },
      {
        "name": "World Heritage Sites",
        "note": "Aapravasi Ghat (indenture) and Le Morne Cultural Landscape (resistance to slavery)."
      },
      {
        "name": "Dutch period",
        "note": "Landed 1598; settled 1638–1710; named the island after Prince Maurice of Nassau."
      },
      {
        "name": "Battle of Grand Port",
        "note": "August 1810: a French naval victory, but the British took the island in December 1810."
      },
      {
        "name": "Universal suffrage",
        "note": "1959: the first election in which all adults could vote."
      },
      {
        "name": "Father of the Nation",
        "note": "Sir Seewoosagur Ramgoolam, first Prime Minister (1968)."
      }
    ],
    "quiz": [
      {
        "q": "Who named the island Mauritius?",
        "options": [
          "The French",
          "The Dutch",
          "The British",
          "The Portuguese"
        ],
        "answer": 1,
        "why": "The Dutch named it after Prince Maurice of Nassau."
      },
      {
        "q": "When did Mauritius become independent?",
        "options": [
          "1835",
          "1910",
          "1968",
          "1992"
        ],
        "answer": 2,
        "why": "12 March 1968."
      },
      {
        "q": "Who built Port Louis as a port?",
        "options": [
          "Mahé de La Bourdonnais",
          "Prince Maurice",
          "Seewoosagur Ramgoolam",
          "Napoleon"
        ],
        "answer": 0,
        "why": "The French governor La Bourdonnais developed Port Louis."
      },
      {
        "q": "What is the Aapravasi Ghat?",
        "options": [
          "A mountain",
          "Where indentured labourers arrived",
          "A beach",
          "A sugar mill"
        ],
        "answer": 1,
        "why": "It was the immigration depot for indentured labourers."
      },
      {
        "q": "What did the French call the island?",
        "options": [
          "Mauritius",
          "Cirne",
          "Isle de France",
          "Isle Bourbon"
        ],
        "answer": 2,
        "why": "Under French rule it was called Isle de France."
      },
      {
        "q": "In which year did the British take the island?",
        "options": [
          "1598",
          "1715",
          "1835",
          "1810"
        ],
        "answer": 3,
        "why": "The British landed at Cap Malheureux and took the island in December 1810."
      },
      {
        "q": "What was special about the 1959 election?",
        "options": [
          "All adults could vote for the first time",
          "It was the first election under the French",
          "It made Mauritius a republic",
          "Only landowners voted"
        ],
        "answer": 0,
        "why": "1959 brought universal adult suffrage."
      },
      {
        "q": "How many years were there between independence (1968) and becoming a republic (1992)?",
        "options": [
          "14",
          "24",
          "34",
          "44"
        ],
        "answer": 1,
        "why": "1992 − 1968 = 24."
      },
      {
        "q": "Who brought spices and plants to the garden at Pamplemousses?",
        "options": [
          "Prince Maurice",
          "Seewoosagur Ramgoolam",
          "Pierre Poivre",
          "Anjalay Coopen"
        ],
        "answer": 2,
        "why": "Pierre Poivre, a French administrator, developed the garden with spices."
      },
      {
        "q": "Why did the dodo become extinct?",
        "options": [
          "A volcano erupted",
          "It flew away",
          "Cyclones",
          "Hunting and animals brought by ships"
        ],
        "answer": 3,
        "why": "People hunted it and rats, pigs and monkeys ate its eggs."
      }
    ],
    "written": {
      "prompt": "Put these in order and write one sentence about each: British rule begins, the Dutch arrive, independence, abolition of slavery, the French build Port Louis.",
      "outline": "Dutch arrive (1638) → French build Port Louis (1700s, La Bourdonnais) → British rule (1810) → abolition of slavery (1835) → independence (1968). One accurate sentence each."
    },
    "cards": [
      [
        "Dates of French rule",
        "1715 to 1810."
      ],
      [
        "First Prime Minister of Mauritius",
        "Sir Seewoosagur Ramgoolam."
      ],
      [
        "What does Le Morne remind us of?",
        "Resistance to slavery."
      ],
      [
        "Year the Dutch first landed?",
        "1598."
      ],
      [
        "Who confirmed British rule in 1814?",
        "The Treaty of Paris."
      ],
      [
        "Who was Anjalay Coopen?",
        "A worker killed during the 1943 strike at Belle Vue Harel."
      ],
      [
        "Where did the British land in 1810?",
        "Cap Malheureux, in the north."
      ]
    ],
    "practice": [
      {
        "prompt": "Write the correct date next to each event: (a) Independence (b) Mauritius becomes a republic (c) The British take the island (d) The French claim the island (e) The Dutch first land.",
        "outline": "(a) 1968 (12 March) (b) 1992 (12 March) (c) 1810 (d) 1715 (e) 1598. One mark each."
      },
      {
        "prompt": "Compare the French and British periods in Mauritius. Write about who ruled, the main changes each brought, and what each period left behind that we can still see today.",
        "outline": "French 1715–1810: Isle de France; La Bourdonnais built Port Louis; Pamplemousses garden (Poivre); slavery grew; left French language, laws, place names. British 1810–1968: took island 1810, Treaty of Paris 1814; renamed Mauritius; kept French laws and language; sugar became main crop; abolition 1835; indentured labour; English as official language. Up to 4 marks for each period, 2 for clear comparison words (both, whereas, however)."
      }
    ]
  },
  {
    "id": "slavery-indenture",
    "grade": 6,
    "title": "Slavery and indenture: Le Morne and the Aapravasi Ghat",
    "summary": "How enslaved Africans and Malagasy, and later indentured labourers from India, shaped Mauritius, and the two World Heritage Sites that remember them.",
    "sections": [
      {
        "title": "Slavery",
        "body": "Under the **Dutch**, **French** and then **British**, many thousands of people were brought to Mauritius by force as **enslaved people**, mostly from **Madagascar, Mozambique and East Africa**, and some from India. They had no freedom and worked on plantations, in ports and in houses.\n\nSome escaped and lived in hiding in the mountains: they were called **maroons**. **Le Morne Brabant** mountain became a symbol of their resistance. It was made a **UNESCO World Heritage Site in 2008**.\n\nSlavery was **abolished on 1 February 1835**. Mauritius remembers this every year on **Abolition of Slavery Day, 1 February**."
      },
      {
        "title": "Indentured labour",
        "body": "After slavery ended, plantation owners needed workers. From **1834**, about **450 000 indentured labourers**, mostly from **India**, came to Mauritius on contracts. Others came from China, Madagascar and elsewhere.\n\nThey arrived at the **Aapravasi Ghat** immigration depot in Port Louis. Work was hard, pay was low, and many stayed after their contracts ended, buying land and building villages.\n\nThe Aapravasi Ghat became a **UNESCO World Heritage Site in 2006**. **2 November**, the day the first labourers arrived in 1834, is a public holiday.\n\nThe descendants of enslaved and indentured people are a large part of the Mauritian nation today."
      },
      {
        "title": "Life under slavery",
        "body": "Enslaved people were treated as **property**, not as people. They could be bought, sold and separated from their families. Under the French, rules called the **Code Noir** set out how enslaved people were controlled and punished.\n\nMost worked from early morning to night: cutting cane, building roads and the port, carrying goods, and working in houses. Food and clothing were poor, punishments were harsh, and many died young.\n\nEven so, enslaved people kept their **culture alive**. Songs and dances in the evening became the **séga**, with instruments such as the **ravanne** (drum), **maravanne** (shaker) and **triangle**. Stories, beliefs and words from Africa and Madagascar became part of **Kreol Morisien**.\n\n**Resistance** took many forms: working slowly, escaping (**marronage**), and keeping one's own culture. A well-known story says that when soldiers climbed Le Morne in 1835 to announce freedom, the maroons thought they had come to capture them, and some jumped from the cliffs rather than be taken. Whether every detail is true or not, the story shows how much people valued freedom.\n\n**After abolition** (1835), former slaves had to work for some years as **apprentices** for their former owners, until **1839**. Owners were paid **compensation** for losing their slaves; the freed people received nothing. Many left the estates to live as fishermen, craftsmen and small farmers."
      },
      {
        "title": "The journey and life of indentured labourers",
        "body": "An **indenture** is a **contract**. Labourers agreed to work, usually for **five years**, on a sugar estate in return for wages, food and housing.\n\n**The journey:** labourers travelled for weeks by ship, mainly from ports such as **Calcutta (Kolkata)**, **Madras (Chennai)** and **Bombay (Mumbai)**. On arrival, they climbed the **16 steps** of the **Aapravasi Ghat** (*immigration depot* in Hindi), were registered, and then sent to estates.\n\n**Life on the estates:** work was long and tiring and pay was low. Wages could be cut for being ill or absent, and labourers needed a **pass** to leave the estate. Some called it a *new system of slavery*. Over time, laws improved their conditions.\n\n**Building a new life:** after their contracts, many labourers stayed. They saved money, bought small plots of land in the **Grand Morcellement** (the sale of estate land in pieces, from the late 1800s), grew cane and vegetables, and built **villages**, temples, mosques and schools. Their languages, festivals and food, such as **Bhojpuri**, **Divali** and **dholl puri**, are part of Mauritius today."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Analysing a picture source.** *Look at a photo of the 16 steps at the Aapravasi Ghat.*\n- **What I see:** old stone steps leading up from the harbour to a building.\n- **What it tells me:** this is where indentured labourers first set foot in Mauritius after their sea journey.\n- **What I would like to know:** How did they feel? How many people climbed these steps in one day?\n\n**Example 2: Compare slavery and indenture.**\n\n| | Slavery | Indenture |\n|---|---|---|\n| Free choice? | No: taken by force | Signed a contract (often with little real choice) |\n| Paid? | No | Low wages |\n| How long? | For life | Usually 5 years |\n| Could leave the estate? | No | Only with a pass |\n| Rights | Treated as property | Some rights by law |\n\n**Example 3: Model answer – Why did planters bring indentured labourers?**\n> *When slavery was abolished in 1835, many freed people left the estates. The sugar planters still needed many workers, so from 1834 they brought labourers from India on contracts.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying indentured labourers were slaves.** They had **contracts and wages**, though life was very hard. Do not mix the two systems.\n- **Mixing up the two sites.** **Le Morne** = slavery and maroon resistance (2008). **Aapravasi Ghat** = indenture (2006).\n- **Mixing up the dates 1834 and 1835.** Indentured labour began in **1834**; slavery was abolished in **1835**.\n- **Saying everyone came from India.** Most indentured labourers did, but some came from **China, Madagascar** and other places; enslaved people came mostly from **Madagascar and East Africa**.\n- **Using unkind words about any group.** Write about history **factually and respectfully**."
      }
    ],
    "facts": [
      {
        "name": "Abolition of slavery",
        "note": "1 February 1835 in Mauritius, remembered every 1 February."
      },
      {
        "name": "Le Morne Brabant",
        "note": "Symbol of maroon resistance; UNESCO World Heritage Site, 2008."
      },
      {
        "name": "Aapravasi Ghat",
        "note": "Immigration depot in Port Louis for indentured labourers; UNESCO World Heritage Site, 2006."
      },
      {
        "name": "Maroon",
        "note": "An enslaved person who escaped and lived in hiding, often in the mountains."
      },
      {
        "name": "Indenture",
        "note": "A work contract, usually for five years, on a sugar estate."
      },
      {
        "name": "Apprenticeship",
        "note": "After 1835, freed people had to keep working for former owners until 1839."
      }
    ],
    "quiz": [
      {
        "q": "When was slavery abolished in Mauritius?",
        "options": [
          "1835",
          "1715",
          "1968",
          "1810"
        ],
        "answer": 0,
        "why": "Slavery was abolished on 1 February 1835."
      },
      {
        "q": "What was a 'maroon'?",
        "options": [
          "A sugar factory",
          "An enslaved person who escaped",
          "A ship captain",
          "A colour of flag"
        ],
        "answer": 1,
        "why": "Maroons escaped and hid in the mountains."
      },
      {
        "q": "Where did indentured labourers arrive in Port Louis?",
        "options": [
          "Le Morne",
          "Champ de Mars",
          "Aapravasi Ghat",
          "Caudan"
        ],
        "answer": 2,
        "why": "The Aapravasi Ghat immigration depot."
      },
      {
        "q": "Most indentured labourers came from…",
        "options": [
          "France",
          "Australia",
          "Brazil",
          "India"
        ],
        "answer": 3,
        "why": "About 450 000 came, mostly from India."
      },
      {
        "q": "What is an indenture?",
        "options": [
          "A type of ship",
          "A work contract",
          "A festival",
          "A sugar mill"
        ],
        "answer": 1,
        "why": "Indentured labourers signed contracts to work for a set time."
      },
      {
        "q": "How long was a typical indenture contract?",
        "options": [
          "One month",
          "For life",
          "Five years",
          "Fifty years"
        ],
        "answer": 2,
        "why": "Contracts were usually for five years."
      },
      {
        "q": "Which music and dance grew from the culture of enslaved people?",
        "options": [
          "Ballet",
          "Opera",
          "Bhangra",
          "Séga"
        ],
        "answer": 3,
        "why": "Séga was born in the songs and dances of enslaved Africans and Malagasy."
      },
      {
        "q": "Who was paid compensation when slavery ended?",
        "options": [
          "The slave owners",
          "The freed people",
          "The indentured labourers",
          "Nobody"
        ],
        "answer": 0,
        "why": "Owners were paid compensation; the freed people received nothing."
      },
      {
        "q": "Until which year did freed people have to work as apprentices?",
        "options": [
          "1835",
          "1839",
          "1968",
          "1810"
        ],
        "answer": 1,
        "why": "The apprenticeship system lasted until 1839."
      },
      {
        "q": "Why did planters bring indentured labourers to Mauritius?",
        "options": [
          "To build ships",
          "To fight wars",
          "To work on sugar estates after slavery ended",
          "To run schools"
        ],
        "answer": 2,
        "why": "Planters needed workers on the sugar estates."
      }
    ],
    "written": {
      "prompt": "Why do you think it is important that Le Morne and the Aapravasi Ghat are World Heritage Sites? Write a paragraph of 6–8 sentences using facts from this lesson.",
      "outline": "Explains each site's meaning (maroon resistance; arrival of indentured labourers), gives dates, and argues they help us remember suffering and courage, understand the origins of Mauritians and teach future generations."
    },
    "cards": [
      [
        "Abolition of Slavery Day?",
        "1 February."
      ],
      [
        "Year Le Morne became a World Heritage Site?",
        "2008."
      ],
      [
        "What does 2 November remember?",
        "The arrival of indentured labourers in 1834."
      ],
      [
        "How many steps at the Aapravasi Ghat?",
        "16."
      ],
      [
        "What does 'Aapravasi Ghat' mean?",
        "Immigration depot."
      ],
      [
        "What was the Code Noir?",
        "French rules that controlled enslaved people."
      ],
      [
        "Name two séga instruments",
        "Ravanne and maravanne (also the triangle)."
      ]
    ],
    "practice": [
      {
        "prompt": "Say whether each sentence is about slavery or indenture: (a) Workers signed a five-year contract. (b) People were bought and sold. (c) Workers arrived at the Aapravasi Ghat. (d) People escaped to Le Morne. (e) Workers needed a pass to leave the estate.",
        "outline": "(a) indenture (b) slavery (c) indenture (d) slavery (e) indenture. One mark each."
      },
      {
        "prompt": "Imagine you are an indentured labourer who arrived in Mauritius in 1850. Write a diary entry (120–150 words) about your journey, your arrival at the Aapravasi Ghat and your first weeks on a sugar estate.",
        "outline": "Accurate details: long sea journey from an Indian port; climbing the steps of the Aapravasi Ghat; registration; sent to a sugar estate; hard work cutting cane, low pay, need for a pass; feelings of missing home and hope for land later. Diary form (date, first person, feelings). Up to 5 marks for historical accuracy, 3 for feelings and description, 2 for diary format."
      }
    ]
  },
  {
    "id": "people-cultures",
    "grade": 6,
    "title": "One people, many cultures",
    "summary": "The origins of Mauritians, our languages, festivals and foods, and what living together in harmony means.",
    "sections": [
      {
        "title": "Where Mauritians come from",
        "body": "Mauritius had **no native people**. Everyone came from somewhere else: **Africa, Madagascar, India, China and Europe**.\n\nThat is why we have many **languages**:\n\n- **Kreol Morisien**: spoken by almost everyone at home\n- **English**: the official language of Parliament and many written laws\n- **French**: widely used in newspapers, business and daily life\n- **Bhojpuri, Hindi, Tamil, Telugu, Marathi, Urdu, Mandarin, Hakka** and others: ancestral languages taught in schools\n\nThe national motto is ***Stella Clavisque Maris Indici***: *Star and Key of the Indian Ocean*."
      },
      {
        "title": "Festivals, food and harmony",
        "body": "Mauritians celebrate each other's festivals, and many are public holidays: **Divali, Eid-ul-Fitr, Chinese Spring Festival, Christmas, Thaipoosam Cavadee, Maha Shivaratree, Ganesh Chaturthi, Ougadi** and **Assumption**.\n\nOur food mixes cultures too: **dholl puri** and **farata** (Indian), **mine frite** and **boulettes** (Chinese), **rougaille** and **cari** (Creole and French), and **gato piment**. Our music mixes them as well: the **séga typique**, born among enslaved Africans and Malagasy, was listed by UNESCO in 2014.\n\nLiving in harmony means **respecting** others' beliefs, **joining in** celebrations and **standing up** against unfair treatment."
      },
      {
        "title": "Festivals through the year",
        "body": "Many Mauritian festivals follow the **moon calendar**, so their dates change a little each year. Here is a guide to roughly when they happen:\n\n| Festival | Community / meaning | Usually around |\n|---|---|---|\n| **Chinese Spring Festival** | Chinese New Year: red decorations, firecrackers, wax cake (*gato la cire*) | January–February |\n| **Thaipoosam Cavadee** | Tamil festival: devotees carry a decorated **cavadee** to the temple after fasting | January–February |\n| **Maha Shivaratree** | Hindu festival: pilgrims walk to **Grand Bassin** (Ganga Talao) | February–March |\n| **Ougadi** | Telugu New Year | March–April |\n| **Eid-ul-Fitr** | Muslim festival at the end of the fasting month of **Ramadan** | changes each year |\n| **Ganesh Chaturthi** | Hindu festival honouring Lord Ganesh | August–September |\n| **Assumption** | Catholic feast of the Virgin Mary | 15 August |\n| **Père Laval pilgrimage** | Christians visit the tomb of Father Laval at **Sainte-Croix** | early September |\n| **Divali** | Festival of lights: clay lamps (*diyas*), sweets shared with neighbours | October–November |\n| **Christmas** | Christian festival of the birth of Jesus | 25 December |\n\nWe also share **national** holidays such as **New Year**, **1 February** (abolition of slavery), **12 March** (National Day), **1 May** (Labour Day) and **2 November** (arrival of indentured labourers)."
      },
      {
        "title": "Unity in diversity",
        "body": "**Diversity** means *being different*. **Unity** means *being together as one*. Mauritius is a good example of **unity in diversity**: people of different origins, religions and languages live, study and work side by side.\n\n**What helps us live together:**\n- **Our Constitution** protects everyone's rights and says people must not be treated unfairly because of their race, religion or place of origin.\n- **School:** children of all backgrounds learn together.\n- **Sharing:** neighbours exchange cakes at Divali, Eid and Christmas.\n- **Mixed traditions:** a wedding may mix music, food and clothes from several cultures.\n- **National symbols** that belong to everyone: the flag, the anthem, our sports teams.\n\n**Things that can harm harmony:** **prejudice** (judging someone before knowing them), **stereotypes** (thinking everyone in a group is the same) and **discrimination** (treating people unfairly). We fight these by **listening**, **asking respectful questions** and **speaking up** when someone is treated badly.\n\n**Being a good citizen** means being proud of your own culture *and* respecting everyone else's."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Model answer – Describe a festival.**\n> *Divali is the Hindu festival of lights. It takes place in October or November. Families clean their homes and light clay lamps called diyas to celebrate the victory of light over darkness. They make sweets such as gulab jamun and share them with neighbours of all religions.*\n\n✔ What it celebrates ✔ when ✔ two customs ✔ how others are included.\n\n**Example 2: Origin of a word or dish.** *Where does* farata *come from?* It comes from Indian cooking (paratha). *Mine frite* comes from Chinese cooking. *Rougaille* comes from Creole and French cooking. This shows how our food **mixes** cultures.\n\n**Example 3: Spot the stereotype.** *“All people from the north are fishermen.”* This is a **stereotype**, because it says everyone in a group is the same. A fairer sentence: *“Some people in the north work as fishermen.”*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying Mauritius had native people.** It had **none**; all Mauritians' ancestors came from elsewhere.\n- **Thinking English is everyone's home language.** English is the official language of Parliament; most people speak **Kreol Morisien** at home.\n- **Mixing up festivals.** Cavadee is **Tamil**; Maha Shivaratree involves the pilgrimage to **Grand Bassin**; Spring Festival is **Chinese** New Year.\n- **Giving fixed dates for moon-calendar festivals.** Say *usually in October or November*, not a fixed day.\n- **Writing about other cultures unkindly.** Describe customs **respectfully and accurately**."
      }
    ],
    "facts": [
      {
        "name": "Origins",
        "note": "Mauritians' ancestors came from Africa, Madagascar, India, China and Europe."
      },
      {
        "name": "Kreol Morisien",
        "note": "The language spoken by almost all Mauritians."
      },
      {
        "name": "Motto",
        "note": "Stella Clavisque Maris Indici: Star and Key of the Indian Ocean."
      },
      {
        "name": "Unity in diversity",
        "note": "Different peoples, religions and languages living together as one nation."
      },
      {
        "name": "Grand Bassin",
        "note": "Crater lake visited by pilgrims during Maha Shivaratree."
      },
      {
        "name": "Stereotype",
        "note": "The unfair idea that everyone in a group is the same."
      }
    ],
    "quiz": [
      {
        "q": "Did Mauritius have native people when explorers arrived?",
        "options": [
          "No, it was uninhabited",
          "Yes, many",
          "Yes, only in Rodrigues",
          "We do not know"
        ],
        "answer": 0,
        "why": "Mauritius was uninhabited."
      },
      {
        "q": "Which language do almost all Mauritians speak?",
        "options": [
          "Spanish",
          "Kreol Morisien",
          "German",
          "Swahili"
        ],
        "answer": 1,
        "why": "Kreol Morisien is spoken by nearly everyone."
      },
      {
        "q": "What does the national motto mean?",
        "options": [
          "Land of sugar",
          "Peace and unity",
          "Star and Key of the Indian Ocean",
          "Island of the dodo"
        ],
        "answer": 2,
        "why": "Stella Clavisque Maris Indici."
      },
      {
        "q": "Sega typique was listed by UNESCO in…",
        "options": [
          "1968",
          "1835",
          "2002",
          "2014"
        ],
        "answer": 3,
        "why": "It was inscribed as Intangible Cultural Heritage in 2014."
      },
      {
        "q": "Which festival is called the festival of lights?",
        "options": [
          "Divali",
          "Cavadee",
          "Assumption",
          "Spring Festival"
        ],
        "answer": 0,
        "why": "During Divali families light clay lamps (diyas)."
      },
      {
        "q": "Pilgrims walk to Grand Bassin for…",
        "options": [
          "Christmas",
          "Maha Shivaratree",
          "Eid-ul-Fitr",
          "Ougadi"
        ],
        "answer": 1,
        "why": "Grand Bassin is the place of pilgrimage for Maha Shivaratree."
      },
      {
        "q": "Eid-ul-Fitr marks the end of…",
        "options": [
          "the sugar harvest",
          "the school year",
          "Ramadan",
          "winter"
        ],
        "answer": 2,
        "why": "Eid-ul-Fitr celebrates the end of the fasting month of Ramadan."
      },
      {
        "q": "'Everyone in that group is lazy.' This sentence is an example of…",
        "options": [
          "harmony",
          "a fact",
          "unity",
          "a stereotype"
        ],
        "answer": 3,
        "why": "It unfairly says everyone in a group is the same."
      },
      {
        "q": "Which document protects the rights of all Mauritians?",
        "options": [
          "The Constitution",
          "A newspaper",
          "A school timetable",
          "A map"
        ],
        "answer": 0,
        "why": "The Constitution is the highest law and protects everyone's rights."
      },
      {
        "q": "What is wax cake (gato la cire) linked with?",
        "options": [
          "Divali",
          "Chinese Spring Festival",
          "Christmas",
          "Cavadee"
        ],
        "answer": 1,
        "why": "Wax cake is a traditional sweet of the Chinese Spring Festival."
      }
    ],
    "written": {
      "prompt": "Choose a festival celebrated by a community different from your own. Find out and write (a) what it celebrates, (b) when it happens, (c) two customs or foods, and (d) how you could take part respectfully.",
      "outline": "Accurate meaning, timing, two customs/foods; a respectful way to join in (greeting, visiting, sharing food, learning about it)."
    },
    "cards": [
      [
        "Five places Mauritians' ancestors came from?",
        "Africa, Madagascar, India, China, Europe."
      ],
      [
        "Official language of Parliament?",
        "English."
      ],
      [
        "A dish from Chinese-Mauritian tradition?",
        "Mine frite, boulettes."
      ],
      [
        "What is a cavadee?",
        "A decorated frame carried to the temple during Thaipoosam Cavadee."
      ],
      [
        "What does diversity mean?",
        "Being different, having variety."
      ],
      [
        "Where is Père Laval's tomb?",
        "Sainte-Croix (Port Louis)."
      ],
      [
        "Five public holidays shared by all?",
        "New Year, 1 February, 12 March, 1 May, 2 November."
      ]
    ],
    "practice": [
      {
        "prompt": "Match the festival to its community: (a) Cavadee (b) Spring Festival (c) Eid-ul-Fitr (d) Christmas (e) Ougadi. Communities: Muslim, Christian, Tamil, Chinese, Telugu.",
        "outline": "(a) Tamil (b) Chinese (c) Muslim (d) Christian (e) Telugu. One mark each."
      },
      {
        "prompt": "‘Mauritius is an example of unity in diversity.’ Explain what this means and give at least four examples from languages, festivals, food and daily life. End with two things young people can do to keep this harmony.",
        "outline": "Defines unity (together as one) and diversity (many origins, religions, languages). Examples: languages (Kreol, English, French, ancestral languages); festivals shared and public holidays; mixed food (dholl puri, mine frite, rougaille); school, sharing cakes, mixed weddings, national symbols, Constitution. Two actions: respect, learn about others, avoid stereotypes, speak up against unfairness, join celebrations. Up to 2 marks for definitions, 4 for examples, 2 for actions, 2 for clear writing."
      }
    ]
  },
  {
    "id": "government",
    "grade": 6,
    "title": "How Mauritius is governed",
    "summary": "Our democracy: elections, the National Assembly, the Prime Minister and the President, and our national symbols.",
    "sections": [
      {
        "title": "Democracy and Parliament",
        "body": "Mauritius is a **democracy**: citizens aged **18 and over** vote in **general elections**, held at least every **five years**.\n\n- The country is divided into **21 constituencies**: 20 on the main island elect **3 members** each and Rodrigues elects **2**. That makes **62** elected members.\n- Up to **8 'best losers'** may be added so that all communities are fairly represented.\n- These members form the **National Assembly** (Parliament), which **makes laws**.\n\nThe leader of the party or group with the most seats usually becomes **Prime Minister**, the **head of government**. The Prime Minister chooses ministers to run areas like health and education."
      },
      {
        "title": "The Republic and its symbols",
        "body": "Mauritius became **independent on 12 March 1968** and a **Republic on 12 March 1992**. That is why **12 March** is **National Day**.\n\nThe **President** is the **head of state**, elected by the National Assembly.\n\nThe courts, led by the **Supreme Court**, are **independent** and make sure laws are followed.\n\n**National symbols:**\n- The **flag**: four horizontal bands of **red, blue, yellow and green**\n- The national anthem, **Motherland**\n- The national flower, the **Trochetia boutoniana** (boucle d'oreille)\n- The **dodo** and the **sambar deer** on the coat of arms"
      },
      {
        "title": "The three powers of the State",
        "body": "In a democracy, power is shared between **three branches**, so that no one person or group has all the power.\n\n| Branch | Its job | Who |\n|---|---|---|\n| **Legislature** | makes laws | the **National Assembly** |\n| **Executive** | runs the country and carries out laws | the **Prime Minister** and the **Cabinet** of ministers |\n| **Judiciary** | judges cases and explains the law | the **courts**, led by the **Supreme Court** and the Chief Justice |\n\nThe **Constitution** is the **highest law** of Mauritius. Every other law must agree with it. It sets out how the country is run and protects our **fundamental rights**, such as the right to life, freedom of expression, freedom of religion and protection from discrimination.\n\n**The Opposition:** members of the National Assembly who are not in government form the Opposition, led by the **Leader of the Opposition**. They question the government and suggest other ideas. The **Speaker** chairs the meetings of the Assembly and keeps order."
      },
      {
        "title": "How a law is made, and local government",
        "body": "**From bill to law:**\n1. A minister prepares a **bill** (a written idea for a law).\n2. The bill is read and **debated** in the National Assembly. Members can suggest changes.\n3. Members **vote**. If most agree, the bill is passed.\n4. The **President** signs it (gives **assent**), and it becomes an **Act**, a law.\n5. The **police** and **courts** make sure people follow it.\n\n**Local government** looks after the needs of towns and villages, such as markets, street lights, sports grounds, libraries and rubbish collection.\n- **Municipal councils** run the city of **Port Louis** and the towns of **Beau Bassin-Rose Hill, Quatre Bornes, Vacoas-Phoenix** and **Curepipe**.\n- **District councils** and **village councils** look after the rural areas.\n- Rodrigues has the **Rodrigues Regional Assembly**.\n\n**Citizens' responsibilities:** obey the laws, pay taxes, respect others' rights, look after public property, and **vote** when you are 18."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Count the seats.** The 20 constituencies on the main island each elect **3** members, and Rodrigues elects **2**.\n- 20 × 3 = 60\n- 60 + 2 = **62 elected members**\n- With up to 8 best losers, the most is 62 + 8 = **70 members**.\n\n**Example 2: Which branch?**\n- *A judge decides a case in court* → **judiciary**.\n- *The Minister of Education opens a new school* → **executive**.\n- *Members vote on a new road-safety bill* → **legislature**.\n\n**Example 3: Model answer – Why is it good to have elections every five years?**\n> *Elections let citizens choose who governs them. If people are not happy with the government, they can vote for someone else at the next election. This means leaders must listen to the people.*\n\n**Example 4: Meaning of the flag.**\n\n| Colour | What it stands for |\n|---|---|\n| Red | the struggle for freedom and independence |\n| Blue | the Indian Ocean |\n| Yellow | the light of independence shining over the island |\n| Green | agriculture and the island's green nature |"
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up the President and the Prime Minister.** The **President** is **head of state** (signs laws, represents the nation). The **Prime Minister** is **head of government** (leads the ministers).\n- **Saying the President makes the laws.** The **National Assembly** makes laws; the President gives assent.\n- **Forgetting the courts are independent.** Judges do not take orders from the government.\n- **Getting the flag order wrong.** From the top: **red, blue, yellow, green**.\n- **Thinking 12 March is only Independence Day.** It is also the day Mauritius became a **Republic** (1992)."
      }
    ],
    "facts": [
      {
        "name": "National Assembly",
        "note": "Parliament: 62 elected members plus up to 8 best losers; it makes laws."
      },
      {
        "name": "12 March",
        "note": "Independence (1968) and Republic Day (1992): National Day."
      },
      {
        "name": "Flag",
        "note": "Red, blue, yellow and green horizontal bands."
      },
      {
        "name": "Three branches",
        "note": "Legislature (makes laws), executive (runs the country), judiciary (courts)."
      },
      {
        "name": "Constitution",
        "note": "The highest law of Mauritius; it protects fundamental rights."
      },
      {
        "name": "Bill and Act",
        "note": "A bill is a proposed law; once passed and signed by the President it becomes an Act."
      },
      {
        "name": "Flag meaning",
        "note": "Red: struggle for freedom; blue: Indian Ocean; yellow: light of independence; green: agriculture and nature."
      }
    ],
    "quiz": [
      {
        "q": "At what age can Mauritians vote?",
        "options": [
          "18",
          "16",
          "21",
          "25"
        ],
        "answer": 0,
        "why": "Citizens aged 18 and over can vote."
      },
      {
        "q": "Who is the head of government?",
        "options": [
          "The President",
          "The Prime Minister",
          "The Chief Justice",
          "The Mayor"
        ],
        "answer": 1,
        "why": "The Prime Minister leads the government."
      },
      {
        "q": "What are the colours of the Mauritian flag, from top to bottom?",
        "options": [
          "Blue, red, green, yellow",
          "Green, yellow, blue, red",
          "Red, blue, yellow, green",
          "Red, white, blue, green"
        ],
        "answer": 2,
        "why": "Red, blue, yellow, green."
      },
      {
        "q": "When did Mauritius become a Republic?",
        "options": [
          "1968",
          "1835",
          "2002",
          "1992"
        ],
        "answer": 3,
        "why": "12 March 1992."
      },
      {
        "q": "Which branch of the State makes laws?",
        "options": [
          "The courts",
          "The police",
          "The legislature (National Assembly)",
          "The army"
        ],
        "answer": 2,
        "why": "The National Assembly is the legislature and makes laws."
      },
      {
        "q": "What is the highest law of Mauritius?",
        "options": [
          "A district rule",
          "A school rule",
          "A council by-law",
          "The Constitution"
        ],
        "answer": 3,
        "why": "Every other law must agree with the Constitution."
      },
      {
        "q": "What does the blue band of the flag stand for?",
        "options": [
          "The Indian Ocean",
          "Agriculture",
          "Independence",
          "The struggle for freedom"
        ],
        "answer": 0,
        "why": "Blue represents the Indian Ocean around us."
      },
      {
        "q": "Who chairs meetings of the National Assembly?",
        "options": [
          "The President",
          "The Speaker",
          "The Chief Justice",
          "The mayor"
        ],
        "answer": 1,
        "why": "The Speaker keeps order in the Assembly."
      },
      {
        "q": "If 20 constituencies elect 3 members each and Rodrigues elects 2, how many are elected?",
        "options": [
          "60",
          "70",
          "62",
          "23"
        ],
        "answer": 2,
        "why": "20 × 3 = 60, plus 2 = 62."
      },
      {
        "q": "Which of these is a job of a municipal council?",
        "options": [
          "Making the Constitution",
          "Judging criminal cases",
          "Electing the President",
          "Running markets and street lights"
        ],
        "answer": 3,
        "why": "Local councils look after local services like markets and lighting."
      }
    ],
    "written": {
      "prompt": "Explain to a younger child, in 6–8 simple sentences, how a law is made and who chooses the people who make it.",
      "outline": "Citizens aged 18+ vote in general elections; members of the National Assembly are elected; they discuss and vote on bills; a bill that passes becomes law (assented by the President); courts make sure laws are followed."
    },
    "cards": [
      [
        "Head of state?",
        "The President."
      ],
      [
        "How often are general elections held?",
        "At least every five years."
      ],
      [
        "National flower?",
        "Trochetia boutoniana (boucle d'oreille)."
      ],
      [
        "What is a bill?",
        "A written idea for a new law."
      ],
      [
        "Who leads the courts?",
        "The Chief Justice (Supreme Court)."
      ],
      [
        "Three branches of the State?",
        "Legislature, executive, judiciary."
      ],
      [
        "What does the red band of the flag mean?",
        "The struggle for freedom and independence."
      ]
    ],
    "practice": [
      {
        "prompt": "Write P (President), PM (Prime Minister), NA (National Assembly) or C (courts): (a) head of government (b) makes laws (c) head of state (d) decides if someone broke the law (e) signs a bill to make it law.",
        "outline": "(a) PM (b) NA (c) P (d) C (e) P. One mark each."
      },
      {
        "prompt": "Explain why power in Mauritius is shared between the legislature, the executive and the judiciary. Describe what each does, with an example, and say what could go wrong if one person had all three powers.",
        "outline": "Legislature (National Assembly) makes laws, e.g. votes on a bill; executive (PM and Cabinet) runs the country, e.g. a minister runs schools or hospitals; judiciary (courts) judges cases, e.g. a judge decides a theft case. If one person had all power they could make unfair laws, ignore them, and punish people without fair trial; no one could stop them. Up to 6 marks for the three branches with examples, 3 for the danger explained, 1 for clear structure."
      }
    ]
  },
  {
    "id": "economy-g6",
    "grade": 6,
    "title": "How Mauritians earn a living",
    "summary": "The main jobs and industries of Mauritius, from sugar cane to tourism and technology.",
    "sections": [
      {
        "title": "From sugar to many industries",
        "body": "For about 200 years, Mauritius depended on **sugar cane**. It still covers much farmland, and the cane is now also used to make **electricity** (from bagasse) and **rum**.\n\nSince the 1970s, Mauritius has **diversified** (spread out) into many sectors:\n\n- **Textiles and manufacturing**: clothes, jewellery, medical devices\n- **Tourism**: hotels, guides, restaurants; over a million visitors a year\n- **Financial services**: banks, insurance, offshore business in **Ebène**\n- **ICT**: call centres, software, web services\n- **The ocean economy**: fishing, seafood processing, the **Port Louis** port\n\nThe currency is the **Mauritian rupee (Rs)**."
      },
      {
        "title": "Primary, secondary and tertiary jobs",
        "body": "Jobs can be grouped into three sectors:\n\n| Sector | What it does | Examples |\n|---|---|---|\n| **Primary** | takes raw materials from nature | farming, fishing, quarrying |\n| **Secondary** | makes goods | sugar factories, textile mills, building |\n| **Tertiary** | provides services | teachers, nurses, bankers, hotel staff |\n\nToday most Mauritians work in the **tertiary** sector. Mauritius is classed as an **upper-middle-income** country, and education is free from primary to university level in public institutions."
      },
      {
        "title": "How the economy changed",
        "body": "**The sugar island.** For most of the 1800s and 1900s, sugar was almost everything. Cane was grown on large **estates**, crushed in **sugar factories**, and the sugar was shipped from Port Louis to Europe. When the price of sugar fell, or a cyclone damaged the crop, the whole country suffered. Depending on **one product** is risky.\n\n**Diversification after independence.**\n- **1970s:** an **Export Processing Zone (EPZ)** gave advantages to factories that made goods for export. Thousands of jobs were created, many for women, making **clothes** (shirts, pullovers, T-shirts).\n- **1980s–1990s:** **tourism** grew fast. Beaches, lagoons and friendly people attracted visitors from Europe, Asia and Africa.\n- **1990s–2000s:** **financial services** and **ICT** developed, especially in **Ebène Cybercity**.\n- **Today:** new areas include the **ocean economy**, **medical services**, **renewable energy** and **property**.\n\n**Trade:** Mauritius **exports** (sells abroad) things like clothes, sugar, fish products and services. It **imports** (buys from abroad) most of its **fuel**, much of its **food** (such as rice and flour), cars, machines and medicines. A small island with few natural resources needs trade to live."
      },
      {
        "title": "Resources, jobs and money",
        "body": "**Resources** are things we can use to make goods or provide services.\n- **Natural resources:** fertile soil, sun, rain, the sea, beaches.\n- **Human resources:** people and their skills. Because Mauritius has few minerals, its **people** are its greatest resource. That is why **education** matters so much.\n\n**Goods and services:**\n- A **good** is something you can touch: a bag of sugar, a shirt, a fishing net.\n- A **service** is something done for you: a haircut, a bus ride, a lesson.\n\n**Earning and spending:** people earn **wages** or a **salary** for their work. Families use their money on **needs** (food, housing, water, electricity, school) and **wants** (toys, outings). Sensible families make a **budget**: a plan of money coming **in** and going **out**, and they try to **save** some.\n\n**Taxes:** the government collects taxes and uses them for public services: schools, hospitals, roads, police and pensions."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Sort the jobs.**\n\n| Job | Sector | Reason |\n|---|---|---|\n| Cane cutter | Primary | takes a raw material from the land |\n| Worker in a clothes factory | Secondary | makes a product |\n| Nurse | Tertiary | provides a service |\n| Fisherman in Rodrigues | Primary | takes fish from the sea |\n| Baker | Secondary | turns flour into bread |\n| Tour guide | Tertiary | provides a service to tourists |\n\n**Example 2: The journey of sugar (a production chain).** Cane is grown and cut (**primary**) → crushed and made into sugar in a factory (**secondary**) → transported, sold in a shop, advertised (**tertiary**). One product gives jobs in all three sectors.\n\n**Example 3: A simple family budget (example figures).** Money in: Rs 30 000. Money out: food Rs 12 000, bills Rs 6 000, transport Rs 4 000, school things Rs 3 000.\n- Total out: 12 000 + 6 000 + 4 000 + 3 000 = **Rs 25 000**.\n- Left to save: 30 000 − 25 000 = **Rs 5 000**.\n\n**Example 4: Model answer – Why did Mauritius diversify?**\n> *Depending only on sugar was risky, because a cyclone or a fall in sugar prices could ruin the economy. New industries like textiles and tourism created more jobs and brought in more money.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Putting a baker or factory worker in the tertiary sector.** Making things is **secondary**.\n- **Thinking all farm jobs are secondary.** Growing and harvesting are **primary**.\n- **Saying Mauritius makes everything it needs.** It **imports** most fuel and much food.\n- **Mixing up imports and exports.** **Ex**ports **ex**it the country; **im**ports come **in**.\n- **Mixing up goods and services.** A good can be touched; a service is done for you.\n- **Forgetting reasons.** When you sort a job, say **why** it belongs to that sector."
      }
    ],
    "facts": [
      {
        "name": "Diversification",
        "note": "Spreading the economy over many industries, not just sugar."
      },
      {
        "name": "Three sectors",
        "note": "Primary (raw materials), secondary (making goods), tertiary (services)."
      },
      {
        "name": "Bagasse",
        "note": "Crushed sugar-cane fibre burned to make electricity."
      },
      {
        "name": "Export Processing Zone",
        "note": "From the 1970s, factories making goods for export, especially clothes; created many jobs."
      },
      {
        "name": "Imports and exports",
        "note": "Exports are sold abroad; imports are bought from abroad."
      },
      {
        "name": "Goods and services",
        "note": "A good can be touched (sugar, shirt); a service is done for you (haircut, lesson)."
      },
      {
        "name": "Budget",
        "note": "A plan of money coming in and going out."
      }
    ],
    "quiz": [
      {
        "q": "A fisherman works in the…",
        "options": [
          "primary sector",
          "secondary sector",
          "tertiary sector",
          "public holiday sector"
        ],
        "answer": 0,
        "why": "Fishing takes raw materials from nature."
      },
      {
        "q": "A hotel receptionist works in the…",
        "options": [
          "primary sector",
          "tertiary sector",
          "secondary sector",
          "farming sector"
        ],
        "answer": 1,
        "why": "She provides a service."
      },
      {
        "q": "What is bagasse used for?",
        "options": [
          "Making clothes",
          "Building roads",
          "Making electricity",
          "Feeding fish"
        ],
        "answer": 2,
        "why": "Sugar-cane fibre is burned to produce electricity."
      },
      {
        "q": "Ebène is known for…",
        "options": [
          "sugar fields",
          "volcanoes",
          "fishing boats",
          "financial services and ICT"
        ],
        "answer": 3,
        "why": "Ebène CyberCity hosts banks and ICT firms."
      },
      {
        "q": "What is an export?",
        "options": [
          "Something sold to another country",
          "Something bought from another country",
          "A tax",
          "A type of job"
        ],
        "answer": 0,
        "why": "Exports leave the country to be sold abroad."
      },
      {
        "q": "In which sector does a baker work?",
        "options": [
          "Primary",
          "Secondary",
          "Tertiary",
          "None"
        ],
        "answer": 1,
        "why": "A baker makes a product (bread) from raw materials, so it is secondary."
      },
      {
        "q": "Why was it risky for Mauritius to depend only on sugar?",
        "options": [
          "Sugar is not sweet",
          "Nobody liked sugar",
          "A cyclone or low prices could ruin the economy",
          "Sugar cane grows too fast"
        ],
        "answer": 2,
        "why": "Depending on one product means one problem can hurt the whole country."
      },
      {
        "q": "Which of these is a service?",
        "options": [
          "A bag of rice",
          "A pair of shoes",
          "A fishing net",
          "A bus ride"
        ],
        "answer": 3,
        "why": "A service is something done for you, like transport."
      },
      {
        "q": "A family earns Rs 25 000 and spends Rs 21 000. How much can it save?",
        "options": [
          "Rs 4 000",
          "Rs 46 000",
          "Rs 6 000",
          "Rs 3 000"
        ],
        "answer": 0,
        "why": "25 000 − 21 000 = 4 000."
      },
      {
        "q": "What did the Export Processing Zone mainly produce in the 1970s?",
        "options": [
          "Cars",
          "Clothes",
          "Oil",
          "Computers"
        ],
        "answer": 1,
        "why": "EPZ factories mostly made textiles and clothes for export."
      }
    ],
    "written": {
      "prompt": "Ask three adults you know what their jobs are. Sort each job into the primary, secondary or tertiary sector, and explain your choice. Then write which sector you would like to work in and why.",
      "outline": "Three jobs correctly sorted with a reason each; a personal choice with a clear reason."
    },
    "cards": [
      [
        "Primary sector examples?",
        "Farming, fishing, quarrying."
      ],
      [
        "Which sector employs most Mauritians?",
        "The tertiary (services) sector."
      ],
      [
        "Currency of Mauritius?",
        "The Mauritian rupee (Rs)."
      ],
      [
        "What is diversification?",
        "Spreading the economy over many industries."
      ],
      [
        "What does EPZ stand for?",
        "Export Processing Zone."
      ],
      [
        "Name two things Mauritius imports",
        "Fuel and food (e.g. rice, flour); also cars and machines."
      ],
      [
        "Needs or wants: food and water?",
        "Needs."
      ]
    ],
    "practice": [
      {
        "prompt": "Sort these jobs into primary, secondary and tertiary: farmer, teacher, tailor, fisherman, bus driver, sugar factory worker.",
        "outline": "Primary: farmer, fisherman. Secondary: tailor, sugar factory worker. Tertiary: teacher, bus driver. One mark each."
      },
      {
        "prompt": "Describe how the economy of Mauritius has changed since independence. Explain why the changes happened and give two advantages of having many industries.",
        "outline": "Before: depended on sugar. Changes: EPZ/textiles (1970s), tourism, financial services and ICT (Ebène), ocean economy and others. Why: sugar alone was risky (cyclones, prices); need for jobs for a growing population. Advantages: more jobs, more money for the country, less risk if one industry has problems, more choice of careers. Up to 4 marks for changes in order, 2 for reasons, 2 for advantages, 2 for clear writing."
      }
    ]
  },
  {
    "id": "environment",
    "grade": 6,
    "title": "Caring for our environment",
    "summary": "Natural resources, pollution, endangered species of Mauritius, and how to protect them.",
    "sections": [
      {
        "title": "Threats to the environment",
        "body": "- **Pollution**: plastic waste on beaches and in the lagoon, smoke from vehicles, chemicals running into rivers.\n- **Deforestation**: less than 5% of Mauritius still has native forest.\n- **Invasive species**: plants such as Chinese guava and animals such as rats push out native species.\n- **Climate change**: rising sea levels, coral bleaching and stronger storms."
      },
      {
        "title": "Protecting nature",
        "body": "Mauritius protects species such as the **pink pigeon**, the **Mauritius kestrel** and the **echo parakeet**, which were once close to extinction, in places like the **Black River Gorges National Park** and the **Île aux Aigrettes** nature reserve.\n\nWhat we can do: **reduce, reuse, recycle**; use less plastic; save water and electricity; never leave litter on beaches; plant native trees; respect marine parks such as **Blue Bay**."
      },
      {
        "title": "Our natural heritage",
        "body": "Mauritius was once covered in **forest**, with **ebony** and many plants and animals found **nowhere else** in the world. Species found only in one place are called **endemic** species.\n\nWhen people arrived, they cut forests for **timber** and to plant **sugar cane**, and brought animals such as **rats, monkeys, cats** and **pigs** which ate eggs and young birds. Many species became **extinct**, including the **dodo** and the **giant tortoises** of Mauritius.\n\n**Comeback stories:**\n- In **1974**, only **four Mauritius kestrels** were known in the wild. Careful breeding and protection helped the numbers grow to hundreds.\n- The **pink pigeon** and **echo parakeet** were also saved from very small numbers.\n- On **Île aux Aigrettes** and **Round Island**, invasive animals and plants were removed so native ones could recover.\n\nGroups such as the **Mauritian Wildlife Foundation** and the **National Parks and Conservation Service** do this work."
      },
      {
        "title": "Land, sea and climate",
        "body": "**Our lagoons and reefs** protect the coast from waves, give food to fish and attract tourists. They are harmed by:\n- **pollution** from rubbish, sewage and farm chemicals,\n- **coral bleaching** when the sea becomes too warm,\n- people **walking on coral** or taking shells and coral,\n- **over-fishing**, and **oil spills**. In **2020**, the ship **MV Wakashio** ran aground on the reef near **Pointe d'Esny**, and spilled oil damaged the lagoon and mangroves. Many volunteers helped to clean it.\n\n**Mangroves** are trees that grow in salty water along the shore. Their roots protect the coast from erosion and give shelter to baby fish and crabs. Mauritius has replanted mangroves in several places.\n\n**Water and energy:** most of our electricity is made by burning **imported fuel and coal**, which adds to **climate change**. Cleaner sources include **solar panels**, **wind**, **hydro-electricity** and **bagasse**. Saving water is important too, especially in the dry season, when reservoirs can run low.\n\n**Waste:** most rubbish goes to the landfill at **Mare Chicose**. Mauritius has banned many **plastic bags** and **single-use plastic** items to reduce waste. Food and garden waste can be turned into **compost**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Problem → cause → solution.**\n\n| Problem | Cause | Solution |\n|---|---|---|\n| Plastic on beaches | litter, plastic bottles | carry a reusable bottle, take rubbish home |\n| Loss of native forest | cutting trees, invasive plants | plant native trees, remove invasive plants |\n| Coral bleaching | warmer seas (climate change) | save energy, protect reefs, use clean energy |\n| Fewer fish | over-fishing | respect fishing rules and marine parks |\n\n**Example 2: Saving water (example figures).** A dripping tap wastes about 10 litres a day. In one week: 10 × 7 = **70 litres**. Fixing it saves water and money.\n\n**Example 3: Model answer – Why should we protect the pink pigeon?**\n> *The pink pigeon is endemic: it lives only in Mauritius. If it disappears here, it is gone forever, like the dodo. It also helps the forest by eating fruits and spreading seeds.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Thinking extinct means rare.** **Extinct** = none left anywhere. **Endangered** = few left, at risk.\n- **Confusing native and invasive.** **Native/endemic** species belong here; **invasive** species came from elsewhere and cause harm.\n- **Saying recycling is the only answer.** **Reduce** comes first: use less in the first place.\n- **Thinking coral is a rock.** Coral is made by **living animals**; do not stand on it.\n- **Forgetting that small actions add up.** Turning off lights and taps everywhere saves a lot."
      }
    ],
    "facts": [
      {
        "name": "Endangered birds saved",
        "note": "Pink pigeon, Mauritius kestrel and echo parakeet."
      },
      {
        "name": "The 3 Rs",
        "note": "Reduce, reuse, recycle."
      },
      {
        "name": "Protected areas",
        "note": "Black River Gorges National Park, Île aux Aigrettes, Blue Bay Marine Park."
      },
      {
        "name": "Endemic species",
        "note": "A species found naturally in only one place, e.g. the pink pigeon in Mauritius."
      },
      {
        "name": "Mauritius kestrel",
        "note": "Only four were known in the wild in 1974; saved by conservation."
      },
      {
        "name": "Mangroves",
        "note": "Trees growing in salty water that protect coasts and shelter young fish."
      }
    ],
    "quiz": [
      {
        "q": "Which bird was saved from near extinction in Mauritius?",
        "options": [
          "Dodo",
          "Mauritius kestrel",
          "Eagle",
          "Penguin"
        ],
        "answer": 1,
        "why": "The kestrel recovered thanks to conservation."
      },
      {
        "q": "What are the 3 Rs?",
        "options": [
          "Read, write, rest",
          "Reduce, reuse, recycle",
          "Run, rest, repeat",
          "Rain, river, reef"
        ],
        "answer": 1,
        "why": "Reduce, reuse, recycle."
      },
      {
        "q": "What harms coral reefs?",
        "options": [
          "Coral bleaching and pollution",
          "Fish",
          "Sand",
          "Moonlight"
        ],
        "answer": 0,
        "why": "Warm seas and pollution damage coral."
      },
      {
        "q": "What is an invasive species?",
        "options": [
          "A native plant",
          "A species from elsewhere that pushes out local ones",
          "An extinct bird",
          "A protected fish"
        ],
        "answer": 1,
        "why": "Invasive species spread and harm native ones."
      },
      {
        "q": "What does 'endemic' mean?",
        "options": [
          "Very common",
          "Found naturally in only one place",
          "Dangerous",
          "Brought from abroad"
        ],
        "answer": 1,
        "why": "Endemic species live naturally in only one place."
      },
      {
        "q": "How many Mauritius kestrels were known in the wild in 1974?",
        "options": [
          "About 400",
          "About 40",
          "Four",
          "None"
        ],
        "answer": 2,
        "why": "Only four were known, before conservation saved them."
      },
      {
        "q": "Why are mangroves useful?",
        "options": [
          "They make sugar",
          "They cause floods",
          "They are invasive",
          "They protect the coast and shelter young fish"
        ],
        "answer": 3,
        "why": "Mangrove roots hold the shore and give shelter to sea life."
      },
      {
        "q": "Which of the 3 Rs should come first?",
        "options": [
          "Reduce",
          "Reuse",
          "Recycle",
          "None"
        ],
        "answer": 0,
        "why": "Using less in the first place makes the least waste."
      },
      {
        "q": "A dripping tap wastes 10 litres a day. How much in a week?",
        "options": [
          "17 litres",
          "70 litres",
          "700 litres",
          "10 litres"
        ],
        "answer": 1,
        "why": "10 × 7 = 70 litres."
      },
      {
        "q": "In 2020 the MV Wakashio caused…",
        "options": [
          "a cyclone",
          "a forest fire",
          "an oil spill near Pointe d'Esny",
          "a drought"
        ],
        "answer": 2,
        "why": "The ship ran aground on the reef and spilled oil into the lagoon."
      }
    ],
    "written": {
      "prompt": "Write a short speech (100 words) for your neighbours explaining two problems facing the Mauritian environment and three things families can do to help.",
      "outline": "Two real problems (e.g. plastic pollution, deforestation, invasive species, coral bleaching); three practical actions (reduce plastic, recycle, save water/electricity, plant native trees, no litter); persuasive tone."
    },
    "cards": [
      [
        "Name a nature reserve island",
        "Île aux Aigrettes."
      ],
      [
        "What is coral bleaching?",
        "Coral turning white, often because the sea is too warm."
      ],
      [
        "Name a Mauritian marine park",
        "Blue Bay Marine Park."
      ],
      [
        "Extinct or endangered: the dodo?",
        "Extinct."
      ],
      [
        "What does endemic mean?",
        "Found naturally in only one place."
      ],
      [
        "Name two clean energy sources",
        "Solar and wind (also hydro, bagasse)."
      ],
      [
        "What are mangroves?",
        "Trees growing in salty water along the shore."
      ]
    ],
    "practice": [
      {
        "prompt": "Write E (endemic), I (invasive) or X (extinct): (a) dodo (b) pink pigeon (c) Chinese guava (d) rats (e) Mauritius kestrel.",
        "outline": "(a) X (b) E (c) I (d) I (e) E. One mark each."
      },
      {
        "prompt": "Choose ONE environmental problem in Mauritius (for example plastic pollution, coral bleaching or loss of forest). Explain its causes, its effects on nature and people, and suggest three solutions: one for families, one for schools and one for the government.",
        "outline": "Problem clearly named. At least two causes (e.g. litter, warm seas, cutting trees, invasive species). At least two effects on nature (animals die, reefs lose colour, species disappear) and on people (fewer fish, fewer tourists, floods). Three realistic solutions for different groups (reduce plastic at home; clean-up or tree planting at school; laws, bans, protected areas, clean energy). Up to 2 for causes, 3 for effects, 3 for solutions, 2 for organisation."
      }
    ]
  },
  {
    "id": "africa-indian-ocean",
    "grade": 6,
    "title": "Mauritius in Africa and the Indian Ocean",
    "summary": "Our neighbours, the continents and oceans of the world, and the regional groups Mauritius belongs to.",
    "sections": [
      {
        "title": "Our place in the world",
        "body": "There are **seven continents**: Africa, Asia, Europe, North America, South America, Australia (Oceania) and Antarctica. There are **five oceans**: Pacific, Atlantic, **Indian**, Southern and Arctic.\n\nMauritius is an **African** country in the **south-west Indian Ocean**, about **2 000 km** off the east coast of Africa.\n\nOur nearest neighbours:\n- **Réunion** (a French department), about 175 km south-west\n- **Madagascar**, about 800 km west\n- **Seychelles** and **Comoros** to the north\n\nTogether with Réunion and Rodrigues, Mauritius is one of the **Mascarene Islands**."
      },
      {
        "title": "Working together",
        "body": "Mauritius is a member of many organisations:\n\n- **African Union (AU)**: all African countries working for peace and development\n- **SADC** (Southern African Development Community): trade and cooperation in southern Africa\n- **COMESA**: a common market for eastern and southern Africa\n- **Indian Ocean Commission (IOC)**: Mauritius, Madagascar, Seychelles, Comoros and Réunion (France); its headquarters is in **Ebène, Mauritius**\n- **United Nations** and the **Commonwealth**\n\nThese help with **trade**, **fighting pollution and illegal fishing**, **cyclone warnings** and **education**."
      },
      {
        "title": "Finding places: latitude and longitude",
        "body": "To find any place on Earth, geographers use imaginary lines drawn on maps and globes.\n\n- The **Equator** is a line round the middle of the Earth at **0°**. It splits the Earth into the **Northern** and **Southern Hemispheres**.\n- Lines of **latitude** run **east–west**, parallel to the Equator. They tell us how far **north or south** a place is.\n- Lines of **longitude** run from the **North Pole to the South Pole**. They tell us how far **east or west** a place is. The **Prime Meridian** (0°) passes through Greenwich in London.\n- The **Tropic of Capricorn** is a line of latitude about 23° south of the Equator.\n\n**Mauritius** is at about **20° South** and **57° East**. That means it is in the **Southern Hemisphere**, just north of the **Tropic of Capricorn**, and east of the Prime Meridian. This position is why our climate is **tropical** and why our summer is in **December**, when it is winter in Europe.\n\nMauritius time is **4 hours ahead** of Greenwich (UTC+4), because it is east of the Prime Meridian."
      },
      {
        "title": "Getting to know Africa",
        "body": "**Africa** is the **second-largest continent**, with **54 countries**. Mauritius is one of them.\n\n| Feature | Name |\n|---|---|\n| Longest river | the **Nile** |\n| Largest hot desert | the **Sahara** |\n| Highest mountain | **Kilimanjaro** (Tanzania) |\n| Largest island | **Madagascar** |\n\nAfrica has hot deserts, rainforests, savannah grasslands with lions and elephants, great lakes such as **Lake Victoria**, and busy cities such as **Cairo**, **Lagos**, **Nairobi** and **Johannesburg**.\n\n**Our links with Africa:**\n- Many Mauritians have ancestors from **Mozambique**, **East Africa** and **Madagascar**.\n- We **trade** with African countries, especially **South Africa**, **Madagascar** and **Kenya**.\n- Mauritian banks and companies work in many African countries.\n- Students from Africa study in Mauritius, and Mauritians study in Africa.\n\n**Other Indian Ocean groups:** the **Indian Ocean Rim Association (IORA)** links countries around the whole Indian Ocean, from South Africa to India and Australia; its secretariat is in Mauritius."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Describe the location of Madagascar.**\n> *Madagascar is a large island in the Indian Ocean, off the south-east coast of Africa. It lies west of Mauritius, about 800 km away.*\n\n✔ Ocean ✔ continent ✔ direction from Mauritius ✔ distance.\n\n**Example 2: Using latitude.** *Which hemisphere is Mauritius in?* Mauritius is at about **20° South**, so it is in the **Southern Hemisphere**. Its seasons are opposite to those of France, which is in the Northern Hemisphere.\n\n**Example 3: Time difference.** It is **8 a.m.** in London (UTC+0). Mauritius is 4 hours ahead: 8 + 4 = **12 noon** in Mauritius.\n\n**Example 4: Model answer – Why does Mauritius belong to the Indian Ocean Commission?**\n> *The islands of the south-west Indian Ocean share the same sea and the same problems, like cyclones, pollution and illegal fishing. By working together they can share weather warnings, protect fish and trade more easily.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying Mauritius is part of Asia** because it is in the Indian Ocean. Mauritius is an **African** country.\n- **Calling Réunion a country.** It is part of **France**.\n- **Mixing up latitude and longitude.** Latitude lines go **across** (like the rungs of a *ladder* — lat-itude); longitude lines are **long**, from pole to pole.\n- **Forgetting the hemisphere.** Mauritius is **south** of the Equator.\n- **Mixing up the Indian Ocean and India.** The ocean is named after India, but it touches Africa, Asia and Australia.\n- **Writing 'Seychelles is south of Mauritius'.** Seychelles is to the **north**."
      }
    ],
    "facts": [
      {
        "name": "Mascarene Islands",
        "note": "Mauritius, Réunion and Rodrigues."
      },
      {
        "name": "Indian Ocean Commission",
        "note": "Mauritius, Madagascar, Seychelles, Comoros and Réunion; based in Ebène."
      },
      {
        "name": "Continent",
        "note": "Mauritius is part of Africa."
      },
      {
        "name": "Location of Mauritius",
        "note": "About 20° S, 57° E: Southern Hemisphere, just north of the Tropic of Capricorn."
      },
      {
        "name": "Africa",
        "note": "Second-largest continent with 54 countries; longest river the Nile; highest mountain Kilimanjaro."
      },
      {
        "name": "Latitude and longitude",
        "note": "Latitude: how far north or south of the Equator; longitude: how far east or west of the Prime Meridian."
      }
    ],
    "quiz": [
      {
        "q": "Which continent does Mauritius belong to?",
        "options": [
          "Africa",
          "Asia",
          "Australia",
          "Europe"
        ],
        "answer": 0,
        "why": "Mauritius is an African country."
      },
      {
        "q": "Which island is closest to Mauritius?",
        "options": [
          "Madagascar",
          "Réunion",
          "Seychelles",
          "Sri Lanka"
        ],
        "answer": 1,
        "why": "Réunion is about 175 km away."
      },
      {
        "q": "Where is the Indian Ocean Commission based?",
        "options": [
          "Antananarivo",
          "Victoria",
          "Ebène",
          "Saint-Denis"
        ],
        "answer": 2,
        "why": "Its headquarters is in Ebène, Mauritius."
      },
      {
        "q": "How many oceans are there?",
        "options": [
          "Three",
          "Four",
          "Seven",
          "Five"
        ],
        "answer": 3,
        "why": "Pacific, Atlantic, Indian, Southern, Arctic."
      },
      {
        "q": "In which hemisphere is Mauritius?",
        "options": [
          "Northern",
          "Western",
          "Southern",
          "Arctic"
        ],
        "answer": 2,
        "why": "Mauritius is about 20° south of the Equator."
      },
      {
        "q": "Which is the longest river in Africa?",
        "options": [
          "The Congo",
          "The Niger",
          "The Zambezi",
          "The Nile"
        ],
        "answer": 3,
        "why": "The Nile is the longest river in Africa."
      },
      {
        "q": "Lines of latitude tell us how far a place is…",
        "options": [
          "north or south of the Equator",
          "east or west of London",
          "above sea level",
          "from the sea"
        ],
        "answer": 0,
        "why": "Latitude measures distance north or south of the Equator."
      },
      {
        "q": "It is 9 a.m. in London (UTC+0). What time is it in Mauritius (UTC+4)?",
        "options": [
          "5 a.m.",
          "1 p.m.",
          "9 p.m.",
          "11 a.m."
        ],
        "answer": 1,
        "why": "9 + 4 = 13:00, which is 1 p.m."
      },
      {
        "q": "Which is Africa's largest island?",
        "options": [
          "Mauritius",
          "Réunion",
          "Madagascar",
          "Rodrigues"
        ],
        "answer": 2,
        "why": "Madagascar is by far the largest island near Africa."
      },
      {
        "q": "How many countries are there in Africa?",
        "options": [
          "12",
          "27",
          "100",
          "54"
        ],
        "answer": 3,
        "why": "Africa has 54 countries."
      }
    ],
    "written": {
      "prompt": "On a blank map of the Indian Ocean (draw or print one), label Mauritius, Rodrigues, Réunion, Madagascar, Seychelles, Comoros and the coast of Africa. Then write three sentences on why Mauritius cooperates with its neighbours.",
      "outline": "Islands placed in roughly correct positions; three reasons such as trade, protecting the ocean and fish, cyclone warnings, sharing ideas and education."
    },
    "cards": [
      [
        "Seven continents?",
        "Africa, Asia, Europe, North America, South America, Australia/Oceania, Antarctica."
      ],
      [
        "Which country does Réunion belong to?",
        "France."
      ],
      [
        "What does SADC stand for?",
        "Southern African Development Community."
      ],
      [
        "What is the Equator?",
        "An imaginary line round the middle of the Earth at 0°."
      ],
      [
        "Highest mountain in Africa?",
        "Kilimanjaro."
      ],
      [
        "Latitude and longitude of Mauritius?",
        "About 20° S, 57° E."
      ],
      [
        "Mauritius time compared with London?",
        "4 hours ahead (UTC+4)."
      ]
    ],
    "practice": [
      {
        "prompt": "Name: (a) the continent Mauritius belongs to; (b) the ocean around Mauritius; (c) the French island nearest Mauritius; (d) the largest hot desert in Africa; (e) the line at 0° latitude.",
        "outline": "(a) Africa (b) Indian Ocean (c) Réunion (d) Sahara (e) Equator. One mark each."
      },
      {
        "prompt": "Describe the location of Mauritius as fully as you can, using: continent, ocean, hemisphere, latitude and longitude, neighbouring islands with directions and distances. Then explain two ways in which this location affects life in Mauritius.",
        "outline": "Africa; south-west Indian Ocean; Southern Hemisphere; about 20° S, 57° E, just north of the Tropic of Capricorn; Réunion ~175 km SW, Madagascar ~800 km W, Rodrigues ~560 km E, Seychelles to the north; ~2 000 km from Africa. Effects: tropical climate and cyclones; summer in December; island needs imports and trade by sea/air; tourism thanks to lagoons; cooperation with neighbours (IOC, SADC). Up to 6 marks for location, 4 for two explained effects."
      }
    ]
  },
  {
    "id": "psac-revision-hg",
    "grade": 6,
    "title": "PSAC revision: our country",
    "summary": "Key dates, places and skills from the year, with tips for map, source and long-answer questions.",
    "sections": [
      {
        "title": "Key dates and places",
        "body": "| Date | Event |\n|---|---|\n| 1598 | The Dutch land and name the island after Prince Maurice |\n| 1715–1810 | French rule (Isle de France); Port Louis built by Mahé de La Bourdonnais |\n| 1810 | The British take the island |\n| 1835 | Abolition of slavery |\n| 1834 onwards | Indentured labourers arrive at the Aapravasi Ghat |\n| 12 March 1968 | Independence |\n| 12 March 1992 | Mauritius becomes a Republic |\n\n**Places to know:** Port Louis (capital), the central plateau, Piton de la Petite Rivière Noire (highest peak, 828 m), Grand River South East (longest river), Le Morne, Mahébourg, Rodrigues."
      },
      {
        "title": "Answering skills",
        "body": "**Map questions:** use the **key**, the **compass** (N, S, E, W, NE…) and the **scale**. Give grid references with the **horizontal (easting) first**.\n\n**Picture or source questions:** describe what you **see**, then say what it **tells you** about the past.\n\n**Long answers:** make one clear point per sentence and give an **example** or a **date**: *The economy diversified, for example into tourism and textiles.*\n\n**Revision tip:** make a timeline on a long strip of paper and stick it on the wall."
      },
      {
        "title": "Geography checklist",
        "body": "**Location:** Mauritius is an African island in the south-west Indian Ocean, about 20° S, 57° E, part of the **Mascarene Islands**. The Republic includes **Rodrigues**, **Agaléga** and **St Brandon**.\n\n**Landscape:** volcanic island; **central plateau**; mountain ranges (**Moka**, **Black River**); old craters (**Trou aux Cerfs**, **Grand Bassin**); coral reefs and **lagoons**; longest river **Grand River South East**.\n\n**Climate:** tropical. Summer **November–April** (hot, wet, cyclones). Winter **May–October** (cooler, drier). South-east trade winds bring **relief rainfall** to the plateau; the west is in the **rain shadow**.\n\n**People and economy:** ancestors from Africa, Madagascar, India, China and Europe; sectors **primary, secondary, tertiary**; diversification from sugar to textiles, tourism, finance, ICT and the ocean economy.\n\n**Government:** democracy; elections every 5 years; **National Assembly** makes laws; **Prime Minister** = head of government; **President** = head of state; **Constitution** = highest law.\n\n**Environment:** endemic species (pink pigeon, kestrel, echo parakeet); threats (pollution, invasive species, coral bleaching); the **3 Rs**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: A source question.** *Source: a photo of a sugar factory chimney standing alone in a cane field, with no factory around it.*\n- **What I see:** an old stone chimney in a field of cane.\n- **What it tells me:** there was once a sugar factory here. Many small factories closed and their work moved to a few big modern ones.\n- **Link to the lesson:** sugar was the main industry for a long time.\n\n**Example 2: A map question.** *A hotel is in square 45 21 and a beach in square 46 21. Which direction is the beach from the hotel?* The first number (easting) goes up by 1, so the beach is **one square to the east**. Answer: **east**.\n\n**Example 3: A long answer, planned with P–E–E (Point, Example, Explain).**\n*Question: Why is 12 March important?*\n- **Point:** 12 March is our National Day.\n- **Example:** On 12 March 1968 Mauritius became independent, and on 12 March 1992 it became a republic.\n- **Explain:** Since independence, Mauritians have chosen their own government, so the day celebrates freedom and unity.\n\n**Example 4: A calculation.** *How many years did slavery continue under British rule before abolition?* 1835 − 1810 = **25 years**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up similar dates:** 1810 (British) and 1835 (abolition); 1834 (indenture begins) and 1835; 1968 (independence) and 1992 (republic).\n- **Mixing up the World Heritage Sites:** Aapravasi Ghat (2006, indenture) and Le Morne (2008, slavery and resistance).\n- **Leaving out units:** km, mm, °C.\n- **Not reading the source.** Use what you can **see** in the picture or text, not just what you remember.\n- **Writing one long sentence.** Use short sentences, one idea each.\n- **Skipping questions.** Try every question; a partly right answer can still earn marks."
      },
      {
        "title": "Exam tips and a revision plan",
        "body": "**Before the exam:**\n- Make **flashcards** for dates, places and key words, and test yourself every day.\n- Draw a **blank map** of Mauritius from memory and add districts, mountains, rivers and towns.\n- Ask someone to give you **mixed questions**.\n\n**A 4-week plan:**\n\n| Week | Topics |\n|---|---|\n| 1 | Map skills, location, landscape, climate |\n| 2 | History: Dutch, French, British; slavery and indenture |\n| 3 | People and cultures; government; economy |\n| 4 | Environment; Africa and the Indian Ocean; past questions |\n\n**In the exam:**\n- Read each question **twice** and underline the key words (*describe*, *explain*, *name*, *compare*).\n- **Name** = a short answer. **Describe** = say what it is like. **Explain** = give reasons (use *because*).\n- Check how many **marks** a question gets: 2 marks usually means 2 points.\n- Leave a few minutes to **check** spelling of place names."
      }
    ],
    "facts": [
      {
        "name": "Port Louis",
        "note": "Capital of Mauritius, built up under the French governor Mahé de La Bourdonnais."
      },
      {
        "name": "Highest peak",
        "note": "Piton de la Petite Rivière Noire, 828 m."
      },
      {
        "name": "Grid references",
        "note": "Give the horizontal (easting) number first, then the vertical."
      },
      {
        "name": "P–E–E",
        "note": "Point, Example, Explain: a plan for long answers."
      },
      {
        "name": "Command words",
        "note": "Name = short answer; describe = say what it is like; explain = give reasons."
      },
      {
        "name": "Key dates",
        "note": "1598 Dutch land; 1715 French; 1810 British; 1834 indenture; 1835 abolition; 1968 independence; 1992 republic."
      }
    ],
    "quiz": [
      {
        "q": "Who named the island 'Mauritius'?",
        "options": [
          "The Dutch",
          "The French",
          "The British",
          "The Portuguese"
        ],
        "answer": 0,
        "why": "The Dutch named it after Prince Maurice of Nassau in 1598."
      },
      {
        "q": "When did the British take Mauritius?",
        "options": [
          "1598",
          "1810",
          "1715",
          "1968"
        ],
        "answer": 1,
        "why": "The British captured the island in 1810."
      },
      {
        "q": "What is the highest mountain in Mauritius?",
        "options": [
          "Le Pouce",
          "Pieter Both",
          "Piton de la Petite Rivière Noire",
          "Le Morne Brabant"
        ],
        "answer": 2,
        "why": "It is 828 m high."
      },
      {
        "q": "In a grid reference, which number comes first?",
        "options": [
          "The vertical (northing)",
          "The larger number",
          "It does not matter",
          "The horizontal (easting)"
        ],
        "answer": 3,
        "why": "Along the corridor, then up the stairs."
      },
      {
        "q": "When was slavery abolished in Mauritius?",
        "options": [
          "1835",
          "1810",
          "1968",
          "1598"
        ],
        "answer": 0,
        "why": "Slavery was abolished on 1 February 1835."
      },
      {
        "q": "Which World Heritage Site is linked with indentured labour?",
        "options": [
          "Le Morne",
          "Aapravasi Ghat",
          "Trou aux Cerfs",
          "Pamplemousses"
        ],
        "answer": 1,
        "why": "Indentured labourers arrived at the Aapravasi Ghat."
      },
      {
        "q": "In an exam, the word 'explain' asks you to…",
        "options": [
          "give a one-word answer",
          "draw a map",
          "give reasons",
          "copy the question"
        ],
        "answer": 2,
        "why": "Explain means give reasons, often using 'because'."
      },
      {
        "q": "Which side of Mauritius is driest?",
        "options": [
          "The east",
          "The central plateau",
          "The south-east",
          "The west"
        ],
        "answer": 3,
        "why": "The west is in the rain shadow of the south-east trade winds."
      },
      {
        "q": "Who is the head of state of Mauritius?",
        "options": [
          "The President",
          "The Prime Minister",
          "The Speaker",
          "The Chief Justice"
        ],
        "answer": 0,
        "why": "The President is head of state; the Prime Minister is head of government."
      },
      {
        "q": "How many years passed between the British taking the island and the abolition of slavery?",
        "options": [
          "15",
          "25",
          "35",
          "133"
        ],
        "answer": 1,
        "why": "1835 − 1810 = 25."
      }
    ],
    "written": {
      "prompt": "Make a timeline of Mauritian history from 1598 to 1992 with at least seven events. For three of them, write one sentence on why the event was important.",
      "outline": "Seven correctly dated events in order; three clear sentences on importance (e.g., abolition freed enslaved people; indenture changed the population; independence brought self-government)."
    },
    "cards": [
      [
        "Year of independence?",
        "1968."
      ],
      [
        "Who ruled Mauritius 1715–1810?",
        "The French."
      ],
      [
        "Longest river?",
        "Grand River South East."
      ],
      [
        "What does P–E–E stand for?",
        "Point, Example, Explain."
      ],
      [
        "Year Mauritius became a republic?",
        "1992."
      ],
      [
        "Year the Aapravasi Ghat became a World Heritage Site?",
        "2006."
      ],
      [
        "Head of government?",
        "The Prime Minister."
      ]
    ],
    "practice": [
      {
        "prompt": "Answer briefly: (a) Name the capital of Mauritius. (b) Name the highest peak. (c) In which months is summer? (d) What is the head of state called? (e) Name one endemic bird of Mauritius.",
        "outline": "(a) Port Louis (b) Piton de la Petite Rivière Noire (828 m) (c) November to April (d) the President (e) pink pigeon, Mauritius kestrel or echo parakeet. One mark each."
      },
      {
        "prompt": "‘The history of Mauritius explains why it is a country of many cultures.’ Explain this statement using at least four historical events and examples of languages, festivals or food today. Use P–E–E.",
        "outline": "Events: uninhabited island; Dutch and French settlers from Europe; enslaved people from Madagascar and Africa; indentured labourers from India from 1834; Chinese traders and workers; British rule kept French language. Links today: Kreol Morisien, French, English, ancestral languages; festivals (Divali, Cavadee, Spring Festival, Christmas, Eid); food (dholl puri, mine frite, rougaille). Uses P–E–E paragraphs. Up to 4 marks for events with dates, 4 for links to today, 2 for structure."
      }
    ]
  }
];
