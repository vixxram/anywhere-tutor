import type { HsLesson } from "../types";

// Grade 7 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g7HistoryGeo: HsLesson[] = [
  {
    id: "earth-planet",
    grade: 7,
    title: "The Earth: structure, latitude and longitude",
    summary: "The layers of the Earth, how lines of latitude and longitude locate any place, and how the Earth's movements give us day, night, seasons and time zones.",
    sections: [
      {
        title: "Our planet and its layers",
        body: "The Earth is the third planet from the Sun. It is almost a sphere, about **12 700 km** across, and about **71 %** of its surface is covered by oceans.\n\nIt has layers, like an egg:\n\n| Layer | Description |\n|---|---|\n| **Crust** | thin, rocky outer skin: 5–10 km under oceans, up to about 70 km under mountains |\n| **Mantle** | very hot, partly molten rock that moves slowly |\n| **Outer core** | liquid iron and nickel |\n| **Inner core** | solid iron and nickel, around 5 000 °C or more |\n\n**Two movements:**\n\n- **Rotation**: the Earth spins on its **axis** once every **24 hours**, giving **day and night**.\n- **Revolution**: it travels round the Sun once every **365¼ days** (one year).\n\nThe axis is **tilted** (about 23.5°). This tilt gives us **seasons**: when the southern hemisphere leans towards the Sun (around December) it is summer in Mauritius."
      },
      {
        title: "Latitude and longitude",
        body: "**Lines of latitude** run east–west around the globe and measure how far **north or south** of the **Equator (0°)** a place is, up to 90° at the poles.\n\nImportant lines: the **Tropic of Cancer** (23.5° N), the **Tropic of Capricorn** (23.5° S), the **Arctic** and **Antarctic Circles**.\n\n**Lines of longitude** (meridians) run from pole to pole and measure how far **east or west** of the **Prime Meridian (0°)** through Greenwich, London, a place is, up to 180°.\n\nA place's position is given as **latitude, longitude**. **Mauritius** lies at about **20° S, 57.5° E**: in the southern hemisphere, just north of the Tropic of Capricorn, so it is **tropical**.\n\nOn a map, latitude and longitude form a **grid**. Each degree is split into 60 **minutes** (′) for more precise positions."
      },
      {
        title: "Time zones",
        body: "The Earth turns 360° in 24 hours, so it turns **15° every hour** (360 ÷ 24 = 15).\n\nPlaces **east** of Greenwich see the Sun earlier, so their clocks are **ahead**. Places west are **behind**.\n\n**Example:** a place at 60° E is 60 ÷ 15 = **4 hours ahead** of Greenwich (GMT). Mauritius uses **GMT + 4**. When it is 8:00 am in London (on GMT), it is **12:00 noon** in Port Louis.\n\nCountries adjust time zones to their borders, so the lines on a time-zone map are not straight. The **International Date Line**, near 180°, is where the date changes."
      }
    ],
    facts: [
      {
        name: "Latitude",
        note: "Distance north or south of the Equator (0°), up to 90° at the poles."
      },
      {
        name: "Longitude",
        note: "Distance east or west of the Prime Meridian through Greenwich (0°), up to 180°."
      },
      {
        name: "Position of Mauritius",
        note: "About 20° S, 57.5° E, just north of the Tropic of Capricorn; time zone GMT + 4."
      },
      {
        name: "Time and longitude",
        note: "The Earth turns 15° per hour; each 15° east is one hour ahead."
      },
      {
        name: "Layers of the Earth",
        note: "Crust, mantle, outer core (liquid), inner core (solid)."
      }
    ],
    quiz: [
      {
        q: "What is the latitude of the Equator?",
        options: [
          "90°",
          "0°",
          "23.5°",
          "180°"
        ],
        answer: 1,
        why: "The Equator is the starting line for latitude: 0°."
      },
      {
        q: "Which movement of the Earth causes day and night?",
        options: [
          "Revolution round the Sun",
          "The tilt of the axis",
          "Rotation on its axis",
          "The Moon's orbit"
        ],
        answer: 2,
        why: "As the Earth spins once in 24 hours, each side faces the Sun and then turns away."
      },
      {
        q: "A city is at 30° E. How many hours ahead of Greenwich is its sun time?",
        options: [
          "2 hours",
          "3 hours",
          "30 hours",
          "1 hour"
        ],
        answer: 0,
        why: "30 ÷ 15 = 2 hours ahead."
      },
      {
        q: "Which layer of the Earth is liquid?",
        options: [
          "Crust",
          "Inner core",
          "Lithosphere",
          "Outer core"
        ],
        answer: 3,
        why: "The outer core is liquid iron and nickel; the inner core is solid."
      }
    ],
    written: {
      prompt: "(a) Give the approximate latitude and longitude of Mauritius and explain what each number tells us. (b) Explain why it is summer in Mauritius in December but winter in Europe. (c) A football match starts at 3:00 pm in London (GMT). What time is it in Mauritius? Show your working.",
      outline: "(a) About 20° S: 20° south of the Equator, southern hemisphere (1); about 57.5° E: east of the Prime Meridian at Greenwich (1). (b) The Earth's axis is tilted (1); in December the southern hemisphere leans towards the Sun, getting more direct sunlight and longer days (1), while the northern hemisphere leans away (1). (c) Mauritius is GMT + 4, so 3:00 pm + 4 h = 7:00 pm (2)."
    },
    cards: [
      [
        "Lines of latitude measure…?",
        "Distance north or south of the Equator."
      ],
      [
        "Where is 0° longitude?",
        "The Prime Meridian through Greenwich, London."
      ],
      [
        "How many degrees does the Earth turn in one hour?",
        "15°."
      ],
      [
        "What causes the seasons?",
        "The tilt of the Earth's axis as it orbits the Sun."
      ]
    ]
  },
  {
    id: "weather-cyclones",
    grade: 7,
    title: "Weather, climate and cyclones",
    summary: "The difference between weather and climate, how tropical cyclones form, and the Mauritian warning system.",
    sections: [
      {
        title: "Weather and climate",
        body: "**Weather** is the condition of the air on a given day: temperature, rain, wind, cloud. **Climate** is the average weather over at least 30 years.\n\nWeather is measured with instruments: **thermometer** (temperature), **rain gauge** (rainfall), **barometer** (air pressure), **anemometer** (wind speed), **wind vane** (wind direction). In Mauritius, the **Mauritius Meteorological Services** at Vacoas forecasts the weather."
      },
      {
        title: "Tropical cyclones",
        body: "A **tropical cyclone** is a huge spinning storm of very low pressure. It forms over **warm oceans (above about 26.5 °C)** in summer. Warm, moist air rises, cools and forms tall clouds; more air rushes in and the Earth's rotation makes it spin. In the southern hemisphere cyclones spin **clockwise**. The calm centre is the **eye**.\n\nMauritius uses **cyclone warning classes I to IV**. Class III and IV mean very dangerous winds are expected soon or are already happening: stay indoors. **Preparation**: store water, food, torches and batteries; secure loose objects; follow official bulletins."
      }
    ],
    facts: [
      {
        name: "Weather vs climate",
        note: "Weather is day to day; climate is the average over about 30 years."
      },
      {
        name: "Cyclone formation",
        note: "Over warm oceans above about 26.5 °C; spins clockwise in the southern hemisphere."
      },
      {
        name: "Cyclone warnings in Mauritius",
        note: "Classes I to IV, issued by the Mauritius Meteorological Services."
      }
    ],
    quiz: [
      {
        q: "Which instrument measures air pressure?",
        options: [
          "Thermometer",
          "Barometer",
          "Rain gauge",
          "Anemometer"
        ],
        answer: 1,
        why: "A barometer measures air pressure."
      },
      {
        q: "Cyclones form over:",
        options: [
          "cold oceans",
          "deserts",
          "warm oceans",
          "mountains"
        ],
        answer: 2,
        why: "They need warm ocean water."
      },
      {
        q: "The calm centre of a cyclone is the:",
        options: [
          "eye",
          "wall",
          "tail",
          "core"
        ],
        answer: 0,
        why: "The eye is calm and clear."
      },
      {
        q: "Climate is the average weather over about:",
        options: [
          "1 week",
          "1 year",
          "30 years",
          "1000 years"
        ],
        answer: 2,
        why: "Climate uses long-term averages."
      }
    ],
    written: {
      prompt: "Write a family cyclone plan for Mauritius: what to prepare before the season, what to do at each stage of warning, and after the cyclone.",
      outline: "Before: supplies (water, food, torch, batteries, medicine, radio), secure objects, check drains. During warnings: follow bulletins, stay indoors at class III/IV, keep away from windows. After: wait for all-clear, avoid fallen lines and flooded areas."
    },
    cards: [
      [
        "What does an anemometer measure?",
        "Wind speed."
      ],
      [
        "Direction of cyclone spin in the southern hemisphere",
        "Clockwise."
      ],
      [
        "Highest cyclone warning class in Mauritius",
        "Class IV."
      ]
    ]
  },
  {
    id: "rivers-coasts",
    grade: 7,
    title: "Rivers and coasts of Mauritius",
    summary: "How rivers flow from source to mouth and shape the land, how the sea shapes the coast, and how Mauritius uses and protects its rivers and beaches.",
    sections: [
      {
        title: "Rivers from source to mouth",
        body: "A river starts at its **source**, often in high, rainy ground, and ends at its **mouth**, where it meets the sea. Smaller streams that join it are **tributaries**. The area of land drained by a river is its **drainage basin**; the high ground between two basins is the **watershed**.\n\nIn Mauritius most rivers start on the wet **central plateau** and flow outwards to the sea in all directions, like the spokes of a wheel. They are short and fast. The **Grand River South East** is the longest river, flowing to the east coast.\n\n**What rivers do:**\n\n- **Erosion**: wearing away rock and soil, especially in the steep upper course. This makes **V-shaped valleys** and **gorges**, such as the Black River Gorges.\n- **Transport**: carrying stones, sand and mud downstream.\n- **Deposition**: dropping material where the river slows, near the mouth.\n\nWhere a river flows over hard rock onto softer rock it can make a **waterfall**: Chamarel Falls, Tamarind Falls and Rochester Falls are well known."
      },
      {
        title: "The coast",
        body: "Waves shape the coast in two ways:\n\n- **Erosion**: waves smash into rock (**hydraulic action**) and grind it with sand and pebbles (**abrasion**). This forms **cliffs**, **headlands** and **bays**.\n- **Deposition**: in calm water, waves drop sand to form **beaches**.\n\nMost of the Mauritian coast is protected by a **coral reef**, so the lagoon inside it is calm and sandy beaches form, as at **Belle Mare** and **Flic en Flac**. Along parts of the **south coast** there is little or no reef, so big waves reach the shore and there are **cliffs** and blowholes, as at **Gris Gris** and **Le Souffleur**.\n\n**Problems:** many beaches are **eroding**. Causes include stronger storms, **rising sea level**, damage to the reef and buildings placed too close to the shore. Solutions include planting coastal vegetation, protecting the reef, rebuilding beaches with sand and keeping new buildings back from the high-water line."
      },
      {
        title: "Using rivers wisely",
        body: "Rivers and reservoirs supply **drinking water**, water for **irrigation** of sugar cane and vegetables, and a little **hydroelectric** power. Reservoirs such as **Mare aux Vacoas**, **Midlands** and **La Ferme** store rain from the wet season for the dry months.\n\nRivers can be harmed by **litter**, farm chemicals and waste water. In heavy rain, rivers and drains can overflow and cause **flash floods**, so never cross a flooded road or river.\n\n**Protecting rivers:** keep a strip of trees and plants along the banks (it holds the soil and filters run-off), do not throw rubbish into drains or rivers, use farm chemicals carefully, and treat waste water before it is released.\n\n**Saving water** matters too: in a dry winter the reservoirs can fall low and supply may be cut to a few hours a day in some areas. Store water safely in covered containers so mosquitoes cannot breed."
      }
    ],
    facts: [
      {
        name: "River words",
        note: "Source (start), mouth (end), tributary (stream joining), drainage basin (area drained), watershed (high land between basins)."
      },
      {
        name: "Rivers of Mauritius",
        note: "Short and fast, flowing outwards from the central plateau; the longest is the Grand River South East."
      },
      {
        name: "Coastal erosion",
        note: "Hydraulic action and abrasion by waves form cliffs, headlands and bays."
      },
      {
        name: "Reef and coast",
        note: "The reef protects calm lagoons and beaches; where it is missing, as on parts of the south coast, waves form cliffs."
      }
    ],
    quiz: [
      {
        q: "A small stream that joins a larger river is called a…",
        options: [
          "mouth",
          "source",
          "watershed",
          "tributary"
        ],
        answer: 3,
        why: "A tributary flows into a bigger river."
      },
      {
        q: "Why do most Mauritian rivers flow outwards in all directions?",
        options: [
          "They begin on the high central plateau",
          "The sea pushes them",
          "They are all canals",
          "The wind blows them"
        ],
        answer: 0,
        why: "Water flows downhill from the high centre of the island to the coast."
      },
      {
        q: "Why are there cliffs at Gris Gris rather than a calm lagoon?",
        options: [
          "It never rains there",
          "There is no sand in the south",
          "There is little reef, so big waves hit the shore",
          "It is a river mouth"
        ],
        answer: 2,
        why: "Without a reef to break them, strong waves erode the coast into cliffs."
      },
      {
        q: "Which process drops sand to build a beach?",
        options: [
          "Erosion",
          "Deposition",
          "Abrasion",
          "Hydraulic action"
        ],
        answer: 1,
        why: "In calm water, waves lose energy and deposit sand."
      }
    ],
    written: {
      prompt: "(a) Describe the journey of a river in Mauritius from its source to its mouth, using at least four key words. (b) Many beaches in Mauritius are getting narrower. Give two causes and suggest two ways to protect them.",
      outline: "(a) Source on the wet central plateau (1); flows fast downhill, eroding a V-shaped valley or gorge, possibly over a waterfall (1); joined by tributaries (1); slows near the coast and deposits sediment, reaching the sea at its mouth (1). (b) Causes, any two: rising sea level, stronger storms/cyclones, damaged reef, buildings too close to the shore, removing beach vegetation (2). Protection, any two: protect/restore the reef, plant coastal vegetation, build back from the shore, replenish sand, avoid trampling dunes (2)."
    },
    cards: [
      [
        "Where a river starts?",
        "Its source."
      ],
      [
        "Longest river in Mauritius?",
        "The Grand River South East."
      ],
      [
        "Two ways waves erode rock?",
        "Hydraulic action and abrasion."
      ],
      [
        "Name a Mauritian reservoir.",
        "Mare aux Vacoas, Midlands or La Ferme."
      ]
    ]
  },
  {
    id: "reefs-lagoons",
    grade: 7,
    title: "Coral reefs and lagoons",
    summary: "How coral reefs form and grow, why lagoons matter to Mauritius, the threats they face and how they are protected.",
    sections: [
      {
        title: "How coral reefs form",
        body: "Coral looks like rock but is made by tiny animals called **coral polyps**. Each polyp builds a hard skeleton of **limestone** (calcium carbonate). Over thousands of years millions of skeletons build up into a **reef**.\n\nInside the polyps live tiny **algae**. The algae use sunlight to make food and share it with the coral, and give coral its colours.\n\n**Corals need:**\n\n- **warm** water, roughly 18–30 °C\n- **clear, shallow** water so sunlight reaches the algae\n- **salty**, clean water (fresh water and mud kill them)\n\nThat is why reefs grow in tropical seas, and why there are **gaps (passes)** in the reef where rivers bring fresh water and mud to the sea.\n\nMauritius is almost completely surrounded by a **fringing reef** close to the shore. Between the reef and the beach lies the **lagoon**: shallow, calm, sheltered water."
      },
      {
        title: "Why reefs and lagoons matter",
        body: "- **Coast protection**: the reef breaks the power of the waves, especially during cyclones.\n- **Beaches**: much of the white sand comes from broken coral and shells.\n- **Biodiversity**: reefs are home to fish, octopus, sea cucumbers, sea urchins and turtles.\n- **Fishing**: many families rely on the lagoon for food and income.\n- **Tourism**: snorkelling, diving, glass-bottom boats and beaches bring visitors.\n\n**Seagrass beds** and **mangroves** near the lagoon are nurseries for young fish.\n\nThe reef, the seagrass and the mangroves work as one system: the reef shelters the lagoon, the seagrass and mangroves trap mud that would cloud the water, and young fish grow in the shelter before moving out to the reef. Damage to one part harms the others."
      },
      {
        title: "Threats and protection",
        body: "| Threat | Effect |\n|---|---|\n| **Warmer seas** | corals lose their algae and turn white: **coral bleaching**; if it lasts, they die |\n| **Silt and farm chemicals** | cloud the water and feed harmful seaweed |\n| **Overfishing** | upsets the food web |\n| **Boats, anchors and trampling** | break coral |\n| **Oil spills** | coat and poison sea life; the **MV Wakashio** ran aground near Pointe d'Esny in 2020 and spilled oil into the south-east lagoon |\n\n**Protection:** **marine parks** at **Blue Bay** and **Balaclava**, fishing rules and closed seasons (for example for octopus), mooring buoys instead of anchors, coral **restoration** (growing young corals in nurseries and replanting them), and simple actions by everyone: do not touch or stand on coral, take litter home and use reef-safe sunscreen."
      }
    ],
    facts: [
      {
        name: "Coral polyp",
        note: "A tiny animal that builds a limestone skeleton; algae living inside it make food from sunlight."
      },
      {
        name: "Conditions for coral",
        note: "Warm (about 18–30 °C), clear, shallow, salty, clean water."
      },
      {
        name: "Fringing reef and lagoon",
        note: "Mauritius is almost surrounded by a fringing reef; the calm shallow water inside it is the lagoon."
      },
      {
        name: "Coral bleaching",
        note: "When water is too warm, corals expel their algae and turn white; they may die."
      }
    ],
    quiz: [
      {
        q: "What builds a coral reef?",
        options: [
          "Volcanic lava",
          "Sand blown by wind",
          "Tiny animals called polyps",
          "Seaweed only"
        ],
        answer: 2,
        why: "Coral polyps build limestone skeletons that pile up into reefs."
      },
      {
        q: "Why are there gaps in the reef near river mouths?",
        options: [
          "Fresh water and mud stop coral growing",
          "Boats break them on purpose",
          "The water is too cold",
          "Fish eat the coral there"
        ],
        answer: 0,
        why: "Corals need clear, salty water, so they cannot grow where rivers pour out."
      },
      {
        q: "Coral bleaching is mainly caused by…",
        options: [
          "too much fresh water",
          "sea water that is too warm",
          "too many fish",
          "strong sunlight on beaches"
        ],
        answer: 1,
        why: "Warm water makes corals expel their algae and turn white."
      },
      {
        q: "Which of these is a marine park in Mauritius?",
        options: [
          "Pamplemousses",
          "Black River Gorges",
          "Le Morne",
          "Blue Bay"
        ],
        answer: 3,
        why: "Blue Bay (and Balaclava) are marine parks protecting reefs and lagoons."
      }
    ],
    written: {
      prompt: "\"The coral reef is worth more to Mauritius than any hotel.\" Explain three ways the reef and lagoon are valuable, describe two threats to them, and suggest what your family can do to help.",
      outline: "Value, any three: protects coast from waves and cyclones; source of beach sand; home to many species; fishing livelihoods; tourism income (3). Threats, any two explained: warming seas causing bleaching; silt/pollution from land; overfishing; anchors and trampling; oil spills such as Wakashio 2020 (2). Family actions, at least two: do not touch or walk on coral, take litter home, reef-safe sunscreen, respect fishing rules, avoid dumping waste in drains (2). Clear conclusion (1)."
    },
    cards: [
      [
        "What do the algae in coral do?",
        "Make food from sunlight and share it with the polyp."
      ],
      [
        "Type of reef around Mauritius?",
        "Mainly a fringing reef."
      ],
      [
        "Two marine parks in Mauritius?",
        "Blue Bay and Balaclava."
      ],
      [
        "What was the Wakashio?",
        "A ship that ran aground in 2020 and spilled oil in the south-east lagoon."
      ]
    ]
  },
  {
    id: "early-explorers",
    grade: 7,
    title: "Arab, Portuguese and Dutch voyages in the Indian Ocean",
    summary: "How sailors from Arabia, Portugal and the Netherlands came to know Mauritius, and what the Dutch did during the first settlement of the island.",
    sections: [
      {
        title: "Arab and Portuguese sailors",
        body: "Long before Europeans arrived, **Arab** and Swahili sailors traded across the Indian Ocean in wooden ships called **dhows**. They used the **monsoon winds**, which blow one way for part of the year and the other way for the rest, to travel between East Africa, Arabia and India.\n\nThey probably knew the Mascarene islands. An early map from about 1502 shows islands with Arab names, one called **Dina Arobi**, thought to be Mauritius. But nobody settled, because the island was off the main trade routes and uninhabited.\n\nIn **1498** the Portuguese navigator **Vasco da Gama** sailed round Africa to India, opening a sea route for Europe. Portuguese ships reached the Mascarenes in the early 1500s, and the islands took the name **Mascarenes**, probably from the Portuguese captain **Pedro Mascarenhas**. The Portuguese used Mauritius only as a stopping place for water, food and wood, and **never settled** there."
      },
      {
        title: "The Dutch period (1638–1710)",
        body: "In **1598** a Dutch fleet sheltered in the south-east bay (today **Grand Port**). Admiral **Wybrand van Warwyck** named the island **Mauritius**, after **Prince Maurice of Nassau**, ruler of the Netherlands.\n\nThe **Dutch East India Company** (VOC) set up a settlement in **1638** at Vieux Grand Port, mainly to stop rivals using the island.\n\n**What the Dutch did:**\n\n- Cut down **ebony** trees and sold the valuable wood.\n- Brought **sugar cane** from Java, and **deer** from Java.\n- Brought **enslaved people**, many from Madagascar; some escaped into the forests.\n- Rats, pigs and monkeys arrived with ships; with hunting, they destroyed the **dodo**, which was extinct by the late 1600s.\n\nLife was hard: cyclones, droughts, fires and floods ruined crops, and the colony earned little. The Dutch left in 1658, returned in 1664, and finally **abandoned the island in 1710**."
      }
    ],
    facts: [
      {
        name: "Monsoon winds",
        note: "Seasonal winds that change direction, used by Arab sailors to trade across the Indian Ocean."
      },
      {
        name: "Name 'Mauritius'",
        note: "Given by the Dutch in 1598 after Prince Maurice of Nassau."
      },
      {
        name: "Dutch settlement",
        note: "Grand Port area, 1638–1658 and 1664–1710; ebony, sugar cane, deer and enslaved people."
      },
      {
        name: "The dodo",
        note: "Flightless endemic bird, extinct by the late 17th century because of hunting and introduced animals."
      }
    ],
    quiz: [
      {
        q: "Who named the island Mauritius?",
        options: [
          "The Portuguese",
          "The Dutch",
          "The French",
          "Arab traders"
        ],
        answer: 1,
        why: "The Dutch named it in 1598 after Prince Maurice of Nassau."
      },
      {
        q: "Why did the Portuguese not settle in Mauritius?",
        options: [
          "It was off their main routes; they used it only as a stopping place",
          "Other people already lived there",
          "The Dutch stopped them",
          "There was no fresh water"
        ],
        answer: 0,
        why: "They stopped for supplies but their trade was based elsewhere."
      },
      {
        q: "Which of these did the Dutch bring to Mauritius?",
        options: [
          "Tea",
          "Coffee from Brazil",
          "Sugar cane from Java",
          "Railways"
        ],
        answer: 2,
        why: "The Dutch brought sugar cane from Java."
      },
      {
        q: "When did the Dutch finally leave Mauritius?",
        options: [
          "1598",
          "1638",
          "1810",
          "1710"
        ],
        answer: 3,
        why: "They abandoned the island for good in 1710."
      }
    ],
    written: {
      prompt: "Write a short account of the Dutch period in Mauritius (1638–1710). Include why they came, three things they did or introduced, the effect on the island's nature, and why they left.",
      outline: "Why: VOC wanted a stopover and to keep rivals out (1). Three things, any three: cut ebony; introduced sugar cane and deer; brought enslaved people from Madagascar; settled at Grand Port (3). Nature: forests cleared, introduced animals and hunting led to the extinction of the dodo (2). Why they left: cyclones, droughts, little profit; left 1658, returned 1664, abandoned 1710 (2)."
    },
    cards: [
      [
        "What are dhows?",
        "Wooden sailing ships used by Arab traders."
      ],
      [
        "Who was Mauritius named after?",
        "Prince Maurice of Nassau."
      ],
      [
        "First Dutch settlement year?",
        "1638."
      ],
      [
        "Where did the Dutch settle?",
        "Vieux Grand Port, in the south-east."
      ]
    ]
  },
  {
    id: "french-period",
    grade: 7,
    title: "Isle de France under the French",
    summary: "How the French settled and developed the island from 1715 to 1810, the work of Mahé de La Bourdonnais, slavery, and how the British took the island.",
    sections: [
      {
        title: "Settlement and La Bourdonnais",
        body: "In **1715** the French claimed the empty island and renamed it **Isle de France**. Settlers came from the neighbouring island of Bourbon (now Réunion) in **1721**. At first it was run by the **French East India Company**.\n\nThe most famous governor was **Bertrand-François Mahé de La Bourdonnais** (1735–1746). He:\n\n- made **Port Louis** the capital and built its **harbour** and **shipyards**\n- built roads, hospitals, warehouses and **Government House**\n- encouraged **sugar** production and set up an early sugar mill\n- created the garden at **Pamplemousses**\n\nIn **1767** the French king took over from the Company. **Pierre Poivre**, the intendant, brought **spice plants** (cloves, nutmeg) and developed the Pamplemousses garden.\n\nIsle de France became an important **naval base** on the route to India. During wars with Britain, **corsairs** such as Robert Surcouf sailed from Port Louis to capture British merchant ships."
      },
      {
        title: "Slavery under the French",
        body: "The colony's wealth depended on **enslaved people**, brought by force mainly from **Madagascar**, **Mozambique and East Africa**, and also from **India**. By the end of the French period, enslaved people formed the large majority of the population.\n\nThe **Code Noir** was the set of laws for enslaved people. It treated them as property and allowed harsh punishments.\n\nSome enslaved people escaped to the forests and mountains; they were called **maroons** (marrons). The mountain of **Le Morne** became a symbol of their resistance.\n\nThere were also **free people of colour** and a small number of free workers and artisans, some from India."
      },
      {
        title: "The end of French rule",
        body: "In **August 1810** the French navy won the **Battle of Grand Port** against a British squadron, a rare French naval victory in the Napoleonic Wars.\n\nBut in **December 1810** a large British force landed in the north near **Cap Malheureux** and marched on Port Louis. Governor **Decaen** surrendered.\n\nThe terms of surrender (the **capitulation**) allowed the settlers to keep their **laws, language, religion and property**. This is one reason French remains so widely used in Mauritius today. The **Treaty of Paris** (**1814**) confirmed that the island belonged to Britain."
      }
    ],
    facts: [
      {
        name: "Isle de France",
        note: "French name for Mauritius, 1715–1810; settled from 1721."
      },
      {
        name: "Mahé de La Bourdonnais",
        note: "Governor 1735–1746; developed Port Louis as capital and port, roads, sugar and the Pamplemousses garden."
      },
      {
        name: "Code Noir",
        note: "French laws that treated enslaved people as property."
      },
      {
        name: "End of French rule",
        note: "Battle of Grand Port (French victory, August 1810); British landed at Cap Malheureux, December 1810; Treaty of Paris 1814."
      }
    ],
    quiz: [
      {
        q: "Which governor made Port Louis the capital and built its harbour?",
        options: [
          "Decaen",
          "Pierre Poivre",
          "Mahé de La Bourdonnais",
          "Farquhar"
        ],
        answer: 2,
        why: "La Bourdonnais developed Port Louis as the capital and port from 1735."
      },
      {
        q: "Who won the Battle of Grand Port in 1810?",
        options: [
          "The French",
          "The British",
          "The Dutch",
          "The Portuguese"
        ],
        answer: 0,
        why: "The French navy defeated a British squadron there in August 1810."
      },
      {
        q: "Where did the British land to capture the island in December 1810?",
        options: [
          "Mahébourg",
          "Le Morne",
          "Port Louis harbour",
          "Near Cap Malheureux"
        ],
        answer: 3,
        why: "They landed in the north near Cap Malheureux."
      },
      {
        q: "What did the capitulation of 1810 allow the settlers to keep?",
        options: [
          "Their slaves' freedom",
          "Their laws, language, religion and property",
          "The island's French name",
          "Control of the navy"
        ],
        answer: 1,
        why: "The surrender terms protected their laws, language, religion and property."
      }
    ],
    written: {
      prompt: "\"Mahé de La Bourdonnais was the founder of modern Mauritius.\" Do you agree? Use at least three of his achievements, and mention one important part of life in Isle de France that this statement leaves out.",
      outline: "Achievements, any three: Port Louis as capital, harbour and shipyards; roads; hospitals and buildings such as Government House; sugar production; Pamplemousses garden (3). Judgement with reason, e.g. he laid foundations of the capital and economy (1). Left out: the colony was built on the forced labour of enslaved people from Madagascar, East Africa and India; Code Noir (2). Balanced conclusion (1)."
    },
    cards: [
      [
        "French name for Mauritius?",
        "Isle de France."
      ],
      [
        "Who brought spice plants to Pamplemousses?",
        "Pierre Poivre."
      ],
      [
        "What were maroons?",
        "Enslaved people who escaped to the forests and mountains."
      ],
      [
        "Which treaty confirmed British rule?",
        "The Treaty of Paris, 1814."
      ]
    ]
  },
  {
    id: "british-period",
    grade: 7,
    title: "British Mauritius in the 19th century",
    summary: "How British rule, the abolition of slavery, indentured labour from India and the sugar boom reshaped Mauritius in the 1800s.",
    sections: [
      {
        title: "British rule and the abolition of slavery",
        body: "After 1810 the island took back the name **Mauritius**. The first British governor was **Robert Farquhar**. As agreed in 1810, the French-speaking settlers kept their laws, language and property, so French and later Creole remained the everyday languages.\n\nBritain **abolished slavery** across its empire, and in Mauritius it ended on **1 February 1835**. This date is now a public holiday.\n\n- Freed people were forced to stay on as **apprentices** for their former owners until **1839**.\n- The slave **owners**, not the enslaved, received **compensation** money from Britain.\n- Most freed people left the plantations as soon as they could, to work as fishermen, artisans or small planters."
      },
      {
        title: "Indentured labour and the sugar boom",
        body: "Planters wanted new workers for the sugar estates. From **1834**, labourers were brought from **India** under **indenture**: a contract to work for a fixed number of years for low wages.\n\n- They arrived at the immigration depot in Port Louis now called the **Aapravasi Ghat**, a **UNESCO World Heritage Site** since 2006.\n- Between 1834 and the early 1920s almost **half a million** indentured labourers arrived; smaller numbers came from China, Africa and elsewhere.\n- Conditions were often very hard: low pay, cramped camps, strict rules and penalties for leaving an estate.\n\nTheir descendants now form the largest part of the population.\n\nWith this labour, **sugar** dominated everything. By the mid-1800s Mauritius was one of the biggest sugar producers in the British Empire; cane covered most of the farmland."
      },
      {
        title: "Changes later in the century",
        body: "- **Railways** opened from **1864**, carrying sugar to Port Louis.\n- A severe **malaria epidemic** in **1867** killed many people in Port Louis; many families moved to the healthier central plateau, so towns such as **Curepipe**, **Rose Hill** and **Quatre Bornes** grew.\n- The **Suez Canal** opened in **1869**. Ships between Europe and Asia no longer needed to sail round Africa, so fewer called at Port Louis.\n- **Adolphe de Plevitz** helped Indian labourers send a petition about their treatment (1871), which led to a Royal Commission and some reforms.\n\nBy 1900 Mauritius was a multi-ethnic society built on sugar, with a small, wealthy group owning most of the land."
      }
    ],
    facts: [
      {
        name: "Abolition of slavery",
        note: "1 February 1835 in Mauritius; apprenticeship until 1839; owners received compensation."
      },
      {
        name: "Indenture",
        note: "A contract to work for a fixed period, used to bring almost half a million labourers, mostly from India, from 1834."
      },
      {
        name: "Aapravasi Ghat",
        note: "Immigration depot in Port Louis where indentured labourers arrived; UNESCO World Heritage Site since 2006."
      },
      {
        name: "Key dates",
        note: "Railway 1864; malaria epidemic 1867; Suez Canal opened 1869."
      }
    ],
    quiz: [
      {
        q: "When was slavery abolished in Mauritius?",
        options: [
          "1810",
          "1 February 1835",
          "1867",
          "1968"
        ],
        answer: 1,
        why: "Slavery ended on 1 February 1835, now a public holiday."
      },
      {
        q: "Where did indentured labourers arrive in Port Louis?",
        options: [
          "Le Morne",
          "Caudan",
          "Aapravasi Ghat",
          "Champ de Mars"
        ],
        answer: 2,
        why: "The Aapravasi Ghat was the immigration depot."
      },
      {
        q: "Why did towns on the central plateau grow after 1867?",
        options: [
          "People moved there to escape malaria in Port Louis",
          "Sugar was only grown there",
          "The port moved there",
          "The railway ended there"
        ],
        answer: 0,
        why: "The 1867 malaria epidemic drove many families to the cooler, healthier plateau."
      },
      {
        q: "Why did the Suez Canal (1869) affect Mauritius?",
        options: [
          "It brought more tourists",
          "It made sugar more valuable",
          "It ended indenture",
          "Fewer ships needed to stop at Port Louis"
        ],
        answer: 3,
        why: "Ships could reach Asia without sailing round Africa, so they bypassed Mauritius."
      }
    ],
    written: {
      prompt: "Explain how the abolition of slavery in 1835 led to the arrival of indentured labourers from India. Describe the conditions the labourers faced and explain why the Aapravasi Ghat is important today.",
      outline: "Abolition 1835, apprenticeship to 1839; freed people left plantations (1). Planters needed workers for sugar estates (1); indenture from 1834: fixed-term contracts, mostly from India (1). Conditions, at least two: low wages, cramped camps, strict rules, penalties, long hours (2). Aapravasi Ghat: arrival depot, UNESCO World Heritage Site (2006), remembers the almost half a million who came and the roots of many Mauritian families (2). Clear chain of cause and effect (1)."
    },
    cards: [
      [
        "First British governor of Mauritius?",
        "Robert Farquhar."
      ],
      [
        "What was apprenticeship (1835–1839)?",
        "Freed people forced to keep working for former owners."
      ],
      [
        "What was indenture?",
        "A contract to work for a fixed number of years."
      ],
      [
        "Year of the malaria epidemic?",
        "1867."
      ]
    ]
  },
  {
    id: "sources",
    grade: 7,
    title: "Working with historical sources",
    summary: "The difference between primary and secondary sources, how to judge whether a source is reliable, and how historians build a picture of the past.",
    sections: [
      {
        title: "Primary and secondary sources",
        body: "Historians find out about the past from **sources**: anything that gives information about it.\n\n- A **primary source** comes from the time being studied: a letter, a diary, a ship's log, an old photograph, a map, a coin, a building, a law, a newspaper of the time, or the memories of someone who was there (**oral history**).\n- A **secondary source** is made later by someone looking back: a textbook, a history website, a documentary, a museum display text.\n\n**Example:** an immigration register kept at the Aapravasi Ghat in 1850 is primary; a book about indenture written in 2010 is secondary.\n\nNeither type is automatically better. Primary sources give first-hand detail; secondary sources can bring many sources together and explain them.\n\n**Time words:** the 1800s are the **19th century**; the 1700s are the **18th century**. A **decade** is 10 years; a century is 100 years. Put events in order on a **timeline**."
      },
      {
        title: "Is the source reliable?",
        body: "Ask four questions, sometimes remembered as **NOP + C**:\n\n1. **Nature/origin**: who made it, and when? Were they there?\n2. **Purpose**: why was it made? To inform, to persuade, to sell, to defend themselves?\n3. **Content**: what does it actually say or show? Is it fact or opinion?\n4. **Corroboration**: do other sources agree?\n\nA source can be **biased**: it gives only one side because of the author's interests. A planter's letter in 1840 saying workers were happy on his estate may be biased because he wanted to avoid criticism.\n\nBut a biased source is still **useful**: it tells us what planters wanted others to believe.\n\n**Inference** means working out something the source does not say directly. A photo of a crowded workers' camp lets you infer that living conditions were hard."
      }
    ],
    facts: [
      {
        name: "Primary source",
        note: "Created at the time being studied, e.g. a letter, photo, register or object."
      },
      {
        name: "Secondary source",
        note: "Created later by someone interpreting the past, e.g. a textbook or documentary."
      },
      {
        name: "Bias",
        note: "Showing only one side because of the author's views or interests."
      },
      {
        name: "Corroboration",
        note: "Checking a source against others to see whether they agree."
      }
    ],
    quiz: [
      {
        q: "Which of these is a primary source about the French period?",
        options: [
          "A 2015 school textbook",
          "A documentary made in 2020",
          "A letter written by a settler in 1760",
          "A history website"
        ],
        answer: 2,
        why: "The letter was written at the time, so it is primary."
      },
      {
        q: "Which century includes the year 1835?",
        options: [
          "18th century",
          "19th century",
          "20th century",
          "17th century"
        ],
        answer: 1,
        why: "The 1800s are the 19th century."
      },
      {
        q: "Checking a source against other sources is called…",
        options: [
          "corroboration",
          "bias",
          "inference",
          "chronology"
        ],
        answer: 0,
        why: "Corroboration means seeing whether other evidence agrees."
      },
      {
        q: "A sugar estate advertisement from 1880 says 'Our workers live in comfort'. Why should a historian be careful?",
        options: [
          "It is a secondary source",
          "It is too old to read",
          "Adverts are always true",
          "It was written to persuade, so it may be biased"
        ],
        answer: 3,
        why: "Its purpose was to attract workers or buyers, so it may show only the good side."
      }
    ],
    written: {
      prompt: "A historian studying indentured labour has (A) a governor's report from 1872 and (B) the memories of a grandmother, recorded in 1990, of her grandparents' stories. (a) Is each source primary or secondary? Explain. (b) Give one strength and one weakness of each source. (c) How could the historian check them?",
      outline: "(a) A is primary, written at the time (1); B is oral history recorded much later, passed down; accept secondary or 'later oral source' with reason (1). (b) A: strength official, detailed, from the time; weakness may defend the government or planters (2). B: strength gives the labourers' point of view; weakness memories change over generations (2). (c) Corroborate with other sources: immigration registers, newspapers, Royal Commission, other family stories (2)."
    },
    cards: [
      [
        "Primary or secondary: an old photograph from 1900?",
        "Primary."
      ],
      [
        "What is inference?",
        "Working out something a source suggests but does not state."
      ],
      [
        "Four questions to judge a source?",
        "Origin, purpose, content, corroboration."
      ],
      [
        "The 1700s are which century?",
        "The 18th century."
      ]
    ]
  },
  {
    id: "natural-resources",
    grade: 7,
    title: "Natural resources and their use",
    summary: "Renewable and non-renewable resources, the resources Mauritius has and lacks, and how they can be used sustainably.",
    sections: [
      {
        title: "Types of resources",
        body: "A **natural resource** is anything from nature that people use: water, soil, sunlight, minerals, forests, fish.\n\n- **Renewable** resources are replaced naturally if used carefully: sunlight, wind, water, forests, fish.\n- **Non-renewable** resources run out because they took millions of years to form: **oil, coal, natural gas** and metal ores.\n\nEven renewable resources can be **overused**: if fish are caught faster than they can breed, or forests cut faster than they grow, they run out too.\n\n**Sustainable development** means using resources to meet our needs today **without spoiling them for future generations**."
      },
      {
        title: "Resources of Mauritius",
        body: "Mauritius is small and has **no oil, coal or gas**, and very few minerals. Its resources are:\n\n| Resource | Use |\n|---|---|\n| **Fertile volcanic soil** | sugar cane, tea, vegetables, fruit |\n| **Rainfall, rivers, groundwater** | drinking water, irrigation, a little hydro power |\n| **Sunshine and wind** | solar panels and wind turbines |\n| **The ocean** | fishing, a huge Exclusive Economic Zone, tourism |\n| **Beaches, reefs, landscape** | tourism |\n| **Basalt rock** | stone and gravel for building |\n| **Bagasse** (cane fibre left after crushing) | burned in power stations to make electricity |\n\nBecause it lacks fossil fuels, Mauritius **imports** most of its energy as oil and coal. This is costly and adds to **climate change**, so the country is increasing **renewable** energy: solar farms, wind, hydro and bagasse.\n\nLagoon **coral sand** used to be dug for building; this was stopped to protect the lagoons."
      },
      {
        title: "Using resources wisely",
        body: "**At home:** fix leaking taps, collect rainwater, switch off lights, use solar water heaters.\n\n**Reduce, reuse, recycle:** less waste means fewer resources used and less sent to the landfill at **Mare Chicose**.\n\n**Example:** a tap dripping 5 litres a day wastes 5 × 365 = **1 825 litres** in a year.\n\n**Across the country:** protect forests on the plateau, because they help rain soak into the ground and feed rivers and reservoirs; respect fishing rules and closed seasons so fish stocks can recover; and keep good farmland for growing food rather than covering it with buildings."
      }
    ],
    facts: [
      {
        name: "Renewable resource",
        note: "Replaced naturally if used carefully: sun, wind, water, forests, fish."
      },
      {
        name: "Non-renewable resource",
        note: "Will run out: oil, coal, gas, metal ores."
      },
      {
        name: "Sustainable development",
        note: "Meeting today's needs without harming future generations' ability to meet theirs."
      },
      {
        name: "Energy in Mauritius",
        note: "No fossil fuels of its own; imports oil and coal; growing use of solar, wind, hydro and bagasse."
      }
    ],
    quiz: [
      {
        q: "Which of these is a non-renewable resource?",
        options: [
          "Wind",
          "Sunlight",
          "Coal",
          "Fish"
        ],
        answer: 2,
        why: "Coal took millions of years to form and will run out."
      },
      {
        q: "What is bagasse?",
        options: [
          "Fibre left after crushing sugar cane",
          "A type of coral",
          "Imported oil",
          "Volcanic rock"
        ],
        answer: 0,
        why: "Bagasse is the cane fibre burned to make electricity."
      },
      {
        q: "Why does Mauritius import most of its energy?",
        options: [
          "It has too much rain",
          "It has no oil, coal or gas of its own",
          "Solar power is banned",
          "Its rivers are too long"
        ],
        answer: 1,
        why: "The island has no fossil fuel deposits."
      },
      {
        q: "A leaking tap wastes 4 litres a day. How much is wasted in a year of 365 days?",
        options: [
          "365 litres",
          "1 400 litres",
          "4 000 litres",
          "1 460 litres"
        ],
        answer: 3,
        why: "4 × 365 = 1 460 litres."
      }
    ],
    written: {
      prompt: "Mauritius wants to depend less on imported oil and coal. (a) Explain why this is a good aim, giving two reasons. (b) Describe three renewable energy sources Mauritius could use more, saying why each suits the island. (c) Suggest two ways your household could save resources.",
      outline: "(a) Any two: imports are costly; prices change; they will run out; burning them causes climate change and pollution (2). (b) Solar: lots of sunshine all year (1); wind: steady trade winds, especially on exposed coasts (1); bagasse: by-product of sugar cane industry (1); also accept hydro or ocean energy with reason. (c) Any two sensible ways: switch off appliances, solar water heater, fix leaks, collect rainwater, recycle (2)."
    },
    cards: [
      [
        "Renewable or non-renewable: forests?",
        "Renewable, if not cut faster than they regrow."
      ],
      [
        "Main use of basalt in Mauritius?",
        "Stone and gravel for building."
      ],
      [
        "What does sustainable mean?",
        "Meeting today's needs without harming the future."
      ],
      [
        "Three Rs?",
        "Reduce, reuse, recycle."
      ]
    ]
  },
  {
    id: "tourism",
    grade: 7,
    title: "Tourism in Mauritius",
    summary: "Why visitors come to Mauritius, where they come from, how tourism helps and harms the island, and what sustainable tourism looks like.",
    sections: [
      {
        title: "Why tourists come",
        body: "Tourism is one of the main pillars of the Mauritian economy. Before the 2020 pandemic, close to **1.4 million** tourists arrived in a year, more than the island's population.\n\n**Attractions:**\n\n- **Physical**: warm tropical climate, white beaches, calm **lagoons** and coral reefs, mountains, waterfalls, the Black River Gorges.\n- **Human**: luxury hotels, friendly people, many cultures, festivals, food, heritage sites such as **Le Morne** and the **Aapravasi Ghat**, both UNESCO World Heritage Sites.\n- **Access**: the international airport at **Plaine Magnien** and flights from Europe, Africa and Asia.\n\nThe main markets include **France**, **Réunion**, the **United Kingdom**, **South Africa**, **Germany** and **India**.\n\nMost hotels are on the coast, especially in the north (Grand Baie), the east (Belle Mare) and the west (Flic en Flac, Le Morne)."
      },
      {
        title: "Benefits and problems",
        body: "| Benefits | Problems |\n|---|---|\n| **Jobs** in hotels, restaurants, taxis, guiding, crafts | many jobs are **seasonal** or low-paid |\n| **Foreign currency** to pay for imports | some profit goes to foreign owners (**leakage**) |\n| better roads, airport and services | hotels can block public **access** to beaches |\n| markets for local farmers and artisans | **pressure on the environment**: reefs, water use, waste |\n| | dependence: in 2020 the borders closed and tourism almost stopped |\n\n**Example:** if a hotel of 200 rooms is 75 % full, 200 × 75 ÷ 100 = **150** rooms are occupied.\n\n**Sustainable tourism** aims to protect nature and culture and share the benefits with local people: limiting new buildings on the coast, saving water and energy in hotels, protecting marine parks, buying local food and crafts, **ecotourism** such as guided walks in nature reserves, and keeping public beaches open to all Mauritians."
      }
    ],
    facts: [
      {
        name: "Importance",
        note: "Tourism is a main pillar of the economy; close to 1.4 million arrivals a year before 2020."
      },
      {
        name: "Main markets",
        note: "France, Réunion, the United Kingdom, South Africa, Germany and India."
      },
      {
        name: "Leakage",
        note: "Tourist money that leaves the country, e.g. profits to foreign owners or paying for imports."
      },
      {
        name: "Sustainable tourism",
        note: "Tourism that protects the environment and culture and benefits local people over the long term."
      }
    ],
    quiz: [
      {
        q: "Which is a human attraction for tourists?",
        options: [
          "Coral reefs",
          "Warm climate",
          "Waterfalls",
          "Heritage sites such as the Aapravasi Ghat"
        ],
        answer: 3,
        why: "Heritage sites are made by people; the others are physical attractions."
      },
      {
        q: "What is 'leakage' in tourism?",
        options: [
          "Tourist money that leaves the country",
          "Water wasted by hotels",
          "Oil spilled by boats",
          "Tourists leaving early"
        ],
        answer: 0,
        why: "Leakage is income that flows out, e.g. to foreign owners or for imports."
      },
      {
        q: "A hotel has 240 rooms and is 50 % full. How many rooms are occupied?",
        options: [
          "50",
          "190",
          "120",
          "240"
        ],
        answer: 2,
        why: "50 % of 240 = 120."
      },
      {
        q: "Which is an example of sustainable tourism?",
        options: [
          "Building hotels on every beach",
          "A guided nature walk led by local guides",
          "Anchoring boats on coral",
          "Importing all hotel food"
        ],
        answer: 1,
        why: "It protects nature and gives income to local people."
      }
    ],
    written: {
      prompt: "\"Tourism does more good than harm for Mauritius.\" Discuss this statement. Give at least two benefits and two problems, then give your own conclusion with one suggestion to make tourism more sustainable.",
      outline: "Benefits, any two explained: jobs; foreign currency; infrastructure; markets for local goods (2). Problems, any two explained: environmental damage to reefs/beaches; water and energy use; leakage; seasonal/low-paid work; beach access; dependence shown in 2020 (2). Conclusion that weighs both sides (1). A realistic sustainability suggestion explained (1). Uses Mauritian examples (1)."
    },
    cards: [
      [
        "Two UNESCO sites in Mauritius?",
        "Le Morne Cultural Landscape and the Aapravasi Ghat."
      ],
      [
        "Where is the international airport?",
        "Plaine Magnien, in the south-east."
      ],
      [
        "What is ecotourism?",
        "Nature-based tourism that protects the environment and helps local people."
      ],
      [
        "Why was 2020 hard for tourism?",
        "Borders closed during the pandemic and arrivals almost stopped."
      ]
    ]
  },
  {
    id: "citizenship-g7",
    grade: 7,
    title: "Rights and responsibilities of a citizen",
    summary: "What human rights and children's rights are, how the Constitution protects them, and the responsibilities that come with being a citizen of Mauritius.",
    sections: [
      {
        title: "Rights",
        body: "A **right** is something every person is entitled to, simply because they are human. A **citizen** is a member of a country with rights and duties there.\n\n**Where our rights come from:**\n\n- The **Constitution of Mauritius** (1968), the country's highest law. Its chapter on **fundamental rights and freedoms** protects, for example, the right to **life**, personal **liberty**, freedom of **expression**, freedom of **conscience and religion**, freedom of **assembly**, and protection from **discrimination**.\n- The **Universal Declaration of Human Rights** (United Nations, **1948**).\n- The **UN Convention on the Rights of the Child** (1989), which Mauritius has signed. Children have the right to **education**, **health care**, **protection** from harm and exploitation, **play**, and to **be heard** in matters that affect them.\n\nThe **Ombudsperson for Children** in Mauritius looks into complaints about children's rights."
      },
      {
        title: "Responsibilities",
        body: "Rights come with **responsibilities** (duties). My rights end where they harm the rights of others.\n\n| Right | Matching responsibility |\n|---|---|\n| freedom of expression | speak respectfully; do not spread lies or hate |\n| education | attend, learn, respect teachers and classmates |\n| a clean environment | do not litter; save water and energy |\n| to vote (from age **18**) | find out about candidates and vote |\n| protection by the law | obey the law; pay taxes as an adult |\n\n**Being an active citizen** means taking part: helping neighbours, volunteering, joining a clean-up of a beach, respecting people of all cultures and religions, and voting in **elections**, held at least every **five years**.\n\nMauritius is a **democracy**: people choose their representatives, laws apply to everyone equally (**rule of law**), and courts are independent."
      }
    ],
    facts: [
      {
        name: "Right",
        note: "Something every person is entitled to; rights are protected by the Constitution and international agreements."
      },
      {
        name: "Constitution of Mauritius",
        note: "The highest law (1968); protects fundamental rights and freedoms such as life, liberty, expression and religion."
      },
      {
        name: "Convention on the Rights of the Child",
        note: "UN agreement of 1989 giving children rights to education, health, protection, play and to be heard."
      },
      {
        name: "Responsibility",
        note: "A duty that comes with a right, such as respecting others, obeying laws and voting."
      }
    ],
    quiz: [
      {
        q: "What is the highest law in Mauritius?",
        options: [
          "The Constitution",
          "The Code Noir",
          "The school rules",
          "The Treaty of Paris"
        ],
        answer: 0,
        why: "The Constitution is the supreme law; other laws must agree with it."
      },
      {
        q: "At what age can a citizen vote in Mauritian elections?",
        options: [
          "16",
          "21",
          "25",
          "18"
        ],
        answer: 3,
        why: "Citizens can vote from 18."
      },
      {
        q: "Which is a responsibility that goes with freedom of expression?",
        options: [
          "Speaking as loudly as possible",
          "Never giving opinions",
          "Speaking respectfully and not spreading lies",
          "Only agreeing with others"
        ],
        answer: 2,
        why: "Free speech must not harm others through lies or hate."
      },
      {
        q: "Which right is protected by the Convention on the Rights of the Child?",
        options: [
          "The right to drive at 12",
          "The right to education",
          "The right to vote at 10",
          "The right to skip school"
        ],
        answer: 1,
        why: "Every child has the right to education."
      }
    ],
    written: {
      prompt: "Choose three rights that you have as a young person in Mauritius. For each, explain where it comes from and describe a responsibility that goes with it. Then explain one way you could be an active citizen in your community.",
      outline: "Three rights correctly named, e.g. education, expression, religion, protection, health (3). Source for each: Constitution of Mauritius and/or UN Convention on the Rights of the Child / Universal Declaration (1). A matching responsibility for each, explained (3). One realistic action as an active citizen, e.g. beach clean-up, helping a neighbour, school council, respecting others (1)."
    },
    cards: [
      [
        "Year of the Mauritian Constitution?",
        "1968."
      ],
      [
        "Year of the Universal Declaration of Human Rights?",
        "1948."
      ],
      [
        "What is the rule of law?",
        "Laws apply equally to everyone, including leaders."
      ],
      [
        "Who looks into complaints about children's rights?",
        "The Ombudsperson for Children."
      ]
    ]
  },
  {
    id: "revision-g7-hg",
    grade: 7,
    title: "Year revision: people and places",
    summary: "A review of the Grade 7 year in geography and history, with skills for map reading, timelines and answering longer questions.",
    sections: [
      {
        title: "Geography recap",
        body: "**The Earth:** layers (crust, mantle, outer and inner core); rotation (24 h, day and night) and revolution (365¼ days); tilt causes seasons. **Latitude** north/south of the Equator, **longitude** east/west of Greenwich. Mauritius is about **20° S, 57.5° E**, GMT + 4.\n\n**Weather and climate:** two seasons; south-east trade winds; wetter east and plateau, drier west; cyclones January–March.\n\n**Rivers and coasts:** source → tributaries → mouth; erosion, transport, deposition; rivers flow outwards from the plateau; reef-protected lagoons and beaches, cliffs in the south.\n\n**Reefs and lagoons:** polyps and algae; need warm, clear, shallow, salty water; threats (bleaching, silt, overfishing, oil) and marine parks at Blue Bay and Balaclava.\n\n**Resources and tourism:** renewable vs non-renewable; no fossil fuels; bagasse, solar and wind; tourism benefits and problems; sustainability.\n\n**Map skills to practise:** four- and six-figure grid references, compass directions, scale (1 cm on a 1 : 50 000 map = **500 m**)."
      },
      {
        title: "History recap and exam skills",
        body: "**Timeline:**\n\n| Date | Event |\n|---|---|\n| 1498 | Vasco da Gama reaches India |\n| 1598 | Dutch name the island Mauritius |\n| 1638–1710 | Dutch settlement (with a gap 1658–1664) |\n| 1715 / 1721 | French claim and settle Isle de France |\n| 1735–1746 | La Bourdonnais governor |\n| 1810 | Battle of Grand Port; British capture |\n| 1835 | Abolition of slavery |\n| 1834–early 1920s | Indentured labourers arrive |\n| 1867 / 1869 | Malaria epidemic; Suez Canal opens |\n| 1968 | Independence and the Constitution |\n\n**Sources:** primary vs secondary; origin, purpose, content, corroboration; bias.\n\n**Answering longer questions:** use **PEE**: make a **P**oint, give **E**vidence (a date, a name, a figure), then **E**xplain how it answers the question. For \"how far do you agree\" questions, give both sides, then a **conclusion** that says which side is stronger and why."
      }
    ],
    facts: [
      {
        name: "Key history dates",
        note: "1598 Dutch name; 1638 Dutch settle; 1715 French claim; 1810 British capture; 1835 abolition; 1968 independence."
      },
      {
        name: "Map scale",
        note: "On a 1 : 50 000 map, 1 cm represents 50 000 cm = 500 m."
      },
      {
        name: "PEE paragraph",
        note: "Point, Evidence, Explain."
      },
      {
        name: "Key geography facts",
        note: "Mauritius about 20° S, 57.5° E; fringing reef; rivers radiate from the central plateau; GMT + 4."
      }
    ],
    quiz: [
      {
        q: "Put in order: (A) French settle, (B) Dutch name the island, (C) slavery abolished.",
        options: [
          "A, B, C",
          "B, C, A",
          "B, A, C",
          "C, B, A"
        ],
        answer: 2,
        why: "Dutch name 1598, French settle 1721, abolition 1835."
      },
      {
        q: "On a 1 : 50 000 map, two villages are 4 cm apart. How far apart are they really?",
        options: [
          "2 km",
          "4 km",
          "20 km",
          "200 m"
        ],
        answer: 0,
        why: "4 × 500 m = 2 000 m = 2 km."
      },
      {
        q: "Which of these is a renewable resource used for electricity in Mauritius?",
        options: [
          "Coal",
          "Diesel",
          "Natural gas",
          "Bagasse"
        ],
        answer: 3,
        why: "Bagasse comes from sugar cane, which regrows each season."
      },
      {
        q: "In a PEE paragraph, the second E stands for…",
        options: [
          "Example",
          "Explain",
          "Ending",
          "Event"
        ],
        answer: 1,
        why: "Point, Evidence, Explain: you explain how the evidence answers the question."
      }
    ],
    written: {
      prompt: "\"Sugar shaped the history and geography of Mauritius more than anything else.\" How far do you agree? Use evidence from at least two historical periods and one geography topic.",
      outline: "History: Dutch brought cane from Java (1); French expanded sugar under La Bourdonnais, worked by enslaved people (1); after 1835 indentured labour came for the sugar estates, shaping today's population; railways built for sugar (2). Geography: cane on volcanic soils covers much farmland; bagasse for electricity (1). Other side: tourism, the sea, the port, the reef, trade routes also important (1). Clear conclusion using PEE (2)."
    },
    cards: [
      [
        "Year of independence?",
        "1968."
      ],
      [
        "Six-figure grid reference: which number comes first?",
        "Eastings (across) before northings (up)."
      ],
      [
        "What does a 'how far do you agree' answer need?",
        "Both sides and a reasoned conclusion."
      ],
      [
        "What were the 1834–1920s arrivals called?",
        "Indentured labourers."
      ]
    ]
  }
];
