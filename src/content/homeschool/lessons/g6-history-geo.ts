import type { HsLesson } from "../types";

// Grade 6 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g6HistoryGeo: HsLesson[] = [
  {
    id: "map-skills",
    grade: 6,
    title: "Map skills",
    summary: "Compass directions, scale, grid references, keys and symbols.",
    sections: [
      {
        title: "Directions and keys",
        body: "The **compass points** are North, East, South and West (*Never Eat Shredded Wheat*). Between them: North-East, South-East, South-West, North-West.\n\nMaps use **symbols** to show features. The **key** (or legend) explains what each symbol means: blue lines for rivers, green for forest, a cross for a church."
      },
      {
        title: "Scale and grid references",
        body: "The **scale** shows how distances on the map compare with real distances. On a scale of **1 cm : 1 km**, 4 cm on the map is 4 km on the ground.\n\n**Grid references** find a square on a map. Read **along the bottom first** (eastings), then **up the side** (northings): *along the corridor and up the stairs*. Square 34 52 is 34 along and 52 up."
      }
    ],
    facts: [
      {
        name: "Compass order",
        note: "North, East, South, West clockwise."
      },
      {
        name: "Grid references",
        note: "Along the bottom first, then up the side."
      },
      {
        name: "Scale",
        note: "Shows how map distance compares to real distance."
      }
    ],
    quiz: [
      {
        q: "Which direction is opposite to North-East?",
        options: [
          "South-East",
          "South-West",
          "North-West",
          "East"
        ],
        answer: 1,
        why: "Opposite of North is South, opposite of East is West."
      },
      {
        q: "On a 1 cm : 2 km map, 3 cm is:",
        options: [
          "3 km",
          "5 km",
          "6 km",
          "1.5 km"
        ],
        answer: 2,
        why: "3 × 2 = 6 km."
      },
      {
        q: "What explains the symbols on a map?",
        options: [
          "The scale",
          "The key",
          "The title",
          "The compass"
        ],
        answer: 1,
        why: "The key explains the symbols."
      },
      {
        q: "When reading a grid reference you go:",
        options: [
          "Up first, then along",
          "Along first, then up",
          "Diagonally",
          "Any order"
        ],
        answer: 1,
        why: "Along the corridor, then up the stairs."
      }
    ],
    written: {
      prompt: "Using a map of Mauritius, describe the journey from Port Louis to Mahébourg using compass directions, and say roughly how far it is if the map scale is 1 cm : 5 km and the two towns are 9 cm apart.",
      outline: "Mahébourg is south-east of Port Louis; travel south-east through/near the central plateau; 9 × 5 = 45 km straight-line distance. Correct compass terms and calculation."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "mauritius-geography",
    grade: 6,
    title: "The geography of Mauritius",
    summary: "Where Mauritius is, its districts, landforms, climate and the islands that belong to the Republic.",
    sections: [
      {
        title: "Location and landscape",
        body: "Mauritius is an island in the **south-west Indian Ocean**, about 2,000 km off the east coast of Africa, east of Madagascar. With Réunion it forms the **Mascarene Islands**.\n\nThe island was formed by **volcanoes**. It has a **central plateau** (around Curepipe), mountain ranges such as the **Moka** and **Black River** ranges, and a coastal plain. The highest point is **Piton de la Petite Rivière Noire** (828 m). A **coral reef** surrounds most of the island, making lagoons.\n\nThe Republic of Mauritius also includes **Rodrigues**, **Agaléga** and **St Brandon** (Cargados Carajos)."
      },
      {
        title: "Districts and climate",
        body: "Mauritius has **nine districts**: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems and Moka. **Port Louis** is the capital and main port.\n\nThe climate is **tropical**: a warm, wet **summer** (November to April), when **cyclones** can occur, and a cooler, drier **winter** (May to October). The central plateau is cooler and wetter than the coast."
      }
    ],
    facts: [
      {
        name: "Capital",
        note: "Port Louis, the capital and main port."
      },
      {
        name: "Highest point",
        note: "Piton de la Petite Rivière Noire, 828 m."
      },
      {
        name: "Districts",
        note: "Nine: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems, Moka."
      }
    ],
    quiz: [
      {
        q: "In which ocean is Mauritius?",
        options: [
          "Atlantic",
          "Pacific",
          "Indian",
          "Arctic"
        ],
        answer: 2,
        why: "Mauritius is in the south-west Indian Ocean."
      },
      {
        q: "How many districts does Mauritius have?",
        options: [
          "5",
          "7",
          "9",
          "12"
        ],
        answer: 2,
        why: "There are nine districts."
      },
      {
        q: "When is the cyclone season?",
        options: [
          "May to October",
          "November to April",
          "All year",
          "Never"
        ],
        answer: 1,
        why: "Cyclones occur in the summer, November to April."
      },
      {
        q: "Which island is part of the Republic of Mauritius?",
        options: [
          "Madagascar",
          "Réunion",
          "Rodrigues",
          "Seychelles"
        ],
        answer: 2,
        why: "Rodrigues is part of the Republic; Réunion is French."
      }
    ],
    written: {
      prompt: "Describe the landscape and climate of Mauritius in five sentences, as if explaining it to a visitor.",
      outline: "Volcanic island in the Indian Ocean; central plateau, mountains, coastal plain, coral reef and lagoons; tropical climate; hot wet summer Nov–Apr with cyclones, cooler drier winter May–Oct; plateau cooler and wetter."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "climate-mauritius",
    grade: 6,
    title: "Weather and climate of Mauritius",
    summary: "The difference between weather and climate, our two seasons, the trade winds, and staying safe in a cyclone.",
    sections: [
      {
        title: "Weather, climate and our seasons",
        body: "**Weather** is what the air is like on one day: sunny, rainy, windy. **Climate** is the usual weather of a place over many years.\n\nMauritius has a **tropical** climate with two seasons:\n\n- **Summer** (November to April): hot and humid, 25–33 °C on the coast, heavy rain, the cyclone season.\n- **Winter** (May to October): cooler and drier, 17–24 °C on the coast.\n\nThe **south-east trade winds** blow most of the year. The **windward** east and south-east and the **central plateau** get the most rain; the **leeward** west coast (Port Louis, Flic en Flac) is drier and sunnier."
      },
      {
        title: "Cyclones and safety",
        body: "A **tropical cyclone** is a huge spinning storm with very strong winds and heavy rain. It forms over warm seas, mostly between **January and March**.\n\nMauritius Meteorological Services issues **cyclone warnings**:\n\n- **Class I**: 36 to 48 hours before gusts of 120 km/h may hit\n- **Class II**: about 12 hours before\n- **Class III**: issued so that there are, where possible, 6 hours of daylight before gusts of 120 km/h arrive\n- **Class IV**: gusts of 120 km/h are being felt\n\nBe ready: store drinking water, food and a torch, charge phones, bring in loose objects, stay indoors, and listen to the radio. Never go out in the **eye** of the cyclone: the winds return from the other side."
      }
    ],
    facts: [
      {
        name: "Weather vs climate",
        note: "Weather is day to day; climate is the average over many years."
      },
      {
        name: "Seasons",
        note: "Summer November–April (hot, wet, cyclones); winter May–October (cooler, drier)."
      },
      {
        name: "Trade winds",
        note: "South-east winds; the east and the plateau are wetter, the west drier."
      }
    ],
    quiz: [
      {
        q: "'It is raining in Curepipe today' describes…",
        options: [
          "weather",
          "climate",
          "a season",
          "a cyclone"
        ],
        answer: 0,
        why: "It is about one day: weather."
      },
      {
        q: "Which part of Mauritius is usually driest?",
        options: [
          "The central plateau",
          "The west coast",
          "The east coast",
          "The south"
        ],
        answer: 1,
        why: "The west is sheltered from the south-east trade winds."
      },
      {
        q: "When is the main cyclone season?",
        options: [
          "June to August",
          "September to October",
          "January to March",
          "Only in May"
        ],
        answer: 2,
        why: "Cyclones are most common in summer, especially January to March."
      },
      {
        q: "During the eye of a cyclone you should…",
        options: [
          "go outside to check damage",
          "go to the beach",
          "open all windows",
          "stay indoors"
        ],
        answer: 3,
        why: "Strong winds return after the eye passes."
      }
    ],
    written: {
      prompt: "Make a cyclone safety checklist for your family with at least eight items. Then explain why the west coast of Mauritius is drier than the central plateau.",
      outline: "Checklist includes water, food, torch, radio, batteries, charged phones, medicines, securing objects, staying indoors. Explanation: south-east trade winds bring moist air; it rises over the plateau and rains; the west is sheltered (leeward)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "republic-islands",
    grade: 6,
    title: "The Republic of Mauritius: Rodrigues, Agaléga and the outer islands",
    summary: "The islands that make up our Republic, where they are and how people live there.",
    sections: [
      {
        title: "The islands of the Republic",
        body: "The **Republic of Mauritius** is more than one island:\n\n- **Mauritius**: the main island, about 1 865 km², with about 1.2 million people.\n- **Rodrigues**: about 560 km east, about 108 km², about 43 000 people. It has its own **Rodrigues Regional Assembly** (since 2002) and Port Mathurin is its main town.\n- **Agaléga**: two small islands about 1 000 km north, with a few hundred people, known for coconuts.\n- **St Brandon** (Cargados Carajos): coral islets north-east, used for fishing.\n\nMauritius also claims the **Chagos Archipelago** and **Tromelin**.\n\nTogether, the islands give Mauritius a huge **Exclusive Economic Zone** in the ocean, about 2.3 million km²."
      },
      {
        title: "Life in Rodrigues",
        body: "Rodrigues is **hillier and drier** than Mauritius, surrounded by a large lagoon.\n\n- People live from **fishing** (including octopus), **farming** (maize, beans, onions, chillies, livestock) and **tourism**.\n- Famous foods include **octopus**, **honey** and **lime pickles**.\n- The **François Leguat Giant Tortoise and Cave Reserve** protects tortoises like those that once lived there.\n- Rodrigues is a leader in **plastic bag bans** and protecting its marine parks.\n\nThe island is reached by plane (about 1½ hours) or by ship."
      }
    ],
    facts: [
      {
        name: "Rodrigues",
        note: "About 560 km east of Mauritius; Regional Assembly since 2002; capital Port Mathurin."
      },
      {
        name: "Agaléga",
        note: "Two islands about 1 000 km north of Mauritius."
      },
      {
        name: "Exclusive Economic Zone",
        note: "The sea area where a country controls fishing and resources."
      }
    ],
    quiz: [
      {
        q: "What is the main town of Rodrigues?",
        options: [
          "Port Mathurin",
          "Port Louis",
          "Mahébourg",
          "Rose-Hill"
        ],
        answer: 0,
        why: "Port Mathurin is Rodrigues's main town."
      },
      {
        q: "Rodrigues has its own…",
        options: [
          "currency",
          "Regional Assembly",
          "President",
          "flag of a different country"
        ],
        answer: 1,
        why: "The Rodrigues Regional Assembly was set up in 2002."
      },
      {
        q: "Which islands lie about 1 000 km north of Mauritius?",
        options: [
          "Rodrigues",
          "Réunion",
          "Agaléga",
          "Seychelles"
        ],
        answer: 2,
        why: "Agaléga is to the north."
      },
      {
        q: "Why is the Exclusive Economic Zone important?",
        options: [
          "It is where people vote",
          "It is a tourist hotel",
          "It is a mountain range",
          "Mauritius controls fishing and sea resources there"
        ],
        answer: 3,
        why: "Countries control resources in their EEZ."
      }
    ],
    written: {
      prompt: "Imagine you are visiting Rodrigues for a week. Write a postcard (80–100 words) to a friend in Mauritius describing three ways life there is different from life on the main island.",
      outline: "Postcard format; three accurate differences (drier/hillier, smaller population, fishing/octopus, farming, giant tortoise reserve, quieter, ban on plastic bags); descriptive language."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "mauritius-history",
    grade: 6,
    title: "The history of Mauritius: from Dutch to independence",
    summary: "The Dutch, French and British periods, slavery and indenture, and independence in 1968.",
    sections: [
      {
        title: "Settlers and colonies",
        body: "Arab and Portuguese sailors knew the island, but nobody lived there. \n\n- **Dutch (1638–1710)**: named it after **Prince Maurice of Nassau**. They brought sugar cane and deer, and cut ebony trees. The dodo became extinct.\n- **French (1715–1810)**: called it *Isle de France*. Governor **Mahé de La Bourdonnais** built **Port Louis** as a port. Many **enslaved people** were brought from Africa and Madagascar.\n- **British (1810–1968)**: took the island after the **Battle of Grand Port** (1810), which the French won, and a later British attack. They kept French laws and language."
      },
      {
        title: "Abolition, indenture and independence",
        body: "**Slavery was abolished in 1835**. 1 February is a public holiday that remembers it.\n\nFrom **1834**, **indentured labourers** came, mostly from India, to work on the sugar estates. They arrived at the **Aapravasi Ghat** in Port Louis, now a UNESCO World Heritage Site. **Le Morne** mountain, a symbol of resistance to slavery, is also a World Heritage Site. 2 November remembers the arrival of indentured labourers.\n\nMauritius became **independent on 12 March 1968**, with **Sir Seewoosagur Ramgoolam** as first Prime Minister, and a **republic on 12 March 1992**."
      }
    ],
    facts: [
      {
        name: "Independence",
        note: "12 March 1968; republic on 12 March 1992."
      },
      {
        name: "Abolition of slavery",
        note: "1835, remembered on 1 February."
      },
      {
        name: "World Heritage Sites",
        note: "Aapravasi Ghat (indenture) and Le Morne Cultural Landscape (resistance to slavery)."
      }
    ],
    quiz: [
      {
        q: "Who named the island Mauritius?",
        options: [
          "The French",
          "The Dutch",
          "The British",
          "The Portuguese"
        ],
        answer: 1,
        why: "The Dutch named it after Prince Maurice of Nassau."
      },
      {
        q: "When did Mauritius become independent?",
        options: [
          "1835",
          "1910",
          "1968",
          "1992"
        ],
        answer: 2,
        why: "12 March 1968."
      },
      {
        q: "Who built Port Louis as a port?",
        options: [
          "Mahé de La Bourdonnais",
          "Prince Maurice",
          "Seewoosagur Ramgoolam",
          "Napoleon"
        ],
        answer: 0,
        why: "The French governor La Bourdonnais developed Port Louis."
      },
      {
        q: "What is the Aapravasi Ghat?",
        options: [
          "A mountain",
          "Where indentured labourers arrived",
          "A beach",
          "A sugar mill"
        ],
        answer: 1,
        why: "It was the immigration depot for indentured labourers."
      }
    ],
    written: {
      prompt: "Put these in order and write one sentence about each: British rule begins, the Dutch arrive, independence, abolition of slavery, the French build Port Louis.",
      outline: "Dutch arrive (1638) → French build Port Louis (1700s, La Bourdonnais) → British rule (1810) → abolition of slavery (1835) → independence (1968). One accurate sentence each."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "slavery-indenture",
    grade: 6,
    title: "Slavery and indenture: Le Morne and the Aapravasi Ghat",
    summary: "How enslaved Africans and Malagasy, and later indentured labourers from India, shaped Mauritius, and the two World Heritage Sites that remember them.",
    sections: [
      {
        title: "Slavery",
        body: "Under the **Dutch**, **French** and then **British**, many thousands of people were brought to Mauritius by force as **enslaved people**, mostly from **Madagascar, Mozambique and East Africa**, and some from India. They had no freedom and worked on plantations, in ports and in houses.\n\nSome escaped and lived in hiding in the mountains: they were called **maroons**. **Le Morne Brabant** mountain became a symbol of their resistance. It was made a **UNESCO World Heritage Site in 2008**.\n\nSlavery was **abolished on 1 February 1835**. Mauritius remembers this every year on **Abolition of Slavery Day, 1 February**."
      },
      {
        title: "Indentured labour",
        body: "After slavery ended, plantation owners needed workers. From **1834**, about **450 000 indentured labourers**, mostly from **India**, came to Mauritius on contracts. Others came from China, Madagascar and elsewhere.\n\nThey arrived at the **Aapravasi Ghat** immigration depot in Port Louis. Work was hard, pay was low, and many stayed after their contracts ended, buying land and building villages.\n\nThe Aapravasi Ghat became a **UNESCO World Heritage Site in 2006**. **2 November**, the day the first labourers arrived in 1834, is a public holiday.\n\nThe descendants of enslaved and indentured people are a large part of the Mauritian nation today."
      }
    ],
    facts: [
      {
        name: "Abolition of slavery",
        note: "1 February 1835 in Mauritius, remembered every 1 February."
      },
      {
        name: "Le Morne Brabant",
        note: "Symbol of maroon resistance; UNESCO World Heritage Site, 2008."
      },
      {
        name: "Aapravasi Ghat",
        note: "Immigration depot in Port Louis for indentured labourers; UNESCO World Heritage Site, 2006."
      }
    ],
    quiz: [
      {
        q: "When was slavery abolished in Mauritius?",
        options: [
          "1835",
          "1715",
          "1968",
          "1810"
        ],
        answer: 0,
        why: "Slavery was abolished on 1 February 1835."
      },
      {
        q: "What was a 'maroon'?",
        options: [
          "A sugar factory",
          "An enslaved person who escaped",
          "A ship captain",
          "A colour of flag"
        ],
        answer: 1,
        why: "Maroons escaped and hid in the mountains."
      },
      {
        q: "Where did indentured labourers arrive in Port Louis?",
        options: [
          "Le Morne",
          "Champ de Mars",
          "Aapravasi Ghat",
          "Caudan"
        ],
        answer: 2,
        why: "The Aapravasi Ghat immigration depot."
      },
      {
        q: "Most indentured labourers came from…",
        options: [
          "France",
          "Australia",
          "Brazil",
          "India"
        ],
        answer: 3,
        why: "About 450 000 came, mostly from India."
      }
    ],
    written: {
      prompt: "Why do you think it is important that Le Morne and the Aapravasi Ghat are World Heritage Sites? Write a paragraph of 6–8 sentences using facts from this lesson.",
      outline: "Explains each site's meaning (maroon resistance; arrival of indentured labourers), gives dates, and argues they help us remember suffering and courage, understand the origins of Mauritians and teach future generations."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "people-cultures",
    grade: 6,
    title: "One people, many cultures",
    summary: "The origins of Mauritians, our languages, festivals and foods, and what living together in harmony means.",
    sections: [
      {
        title: "Where Mauritians come from",
        body: "Mauritius had **no native people**. Everyone came from somewhere else: **Africa, Madagascar, India, China and Europe**.\n\nThat is why we have many **languages**:\n\n- **Kreol Morisien**: spoken by almost everyone at home\n- **English**: the official language of Parliament and many written laws\n- **French**: widely used in newspapers, business and daily life\n- **Bhojpuri, Hindi, Tamil, Telugu, Marathi, Urdu, Mandarin, Hakka** and others: ancestral languages taught in schools\n\nThe national motto is ***Stella Clavisque Maris Indici***: *Star and Key of the Indian Ocean*."
      },
      {
        title: "Festivals, food and harmony",
        body: "Mauritians celebrate each other's festivals, and many are public holidays: **Divali, Eid-ul-Fitr, Chinese Spring Festival, Christmas, Thaipoosam Cavadee, Maha Shivaratree, Ganesh Chaturthi, Ougadi** and **Assumption**.\n\nOur food mixes cultures too: **dholl puri** and **farata** (Indian), **mine frite** and **boulettes** (Chinese), **rougaille** and **cari** (Creole and French), and **gato piment**. Our music mixes them as well: the **séga typique**, born among enslaved Africans and Malagasy, was listed by UNESCO in 2014.\n\nLiving in harmony means **respecting** others' beliefs, **joining in** celebrations and **standing up** against unfair treatment."
      }
    ],
    facts: [
      {
        name: "Origins",
        note: "Mauritians' ancestors came from Africa, Madagascar, India, China and Europe."
      },
      {
        name: "Kreol Morisien",
        note: "The language spoken by almost all Mauritians."
      },
      {
        name: "Motto",
        note: "Stella Clavisque Maris Indici: Star and Key of the Indian Ocean."
      }
    ],
    quiz: [
      {
        q: "Did Mauritius have native people when explorers arrived?",
        options: [
          "No, it was uninhabited",
          "Yes, many",
          "Yes, only in Rodrigues",
          "We do not know"
        ],
        answer: 0,
        why: "Mauritius was uninhabited."
      },
      {
        q: "Which language do almost all Mauritians speak?",
        options: [
          "Spanish",
          "Kreol Morisien",
          "German",
          "Swahili"
        ],
        answer: 1,
        why: "Kreol Morisien is spoken by nearly everyone."
      },
      {
        q: "What does the national motto mean?",
        options: [
          "Land of sugar",
          "Peace and unity",
          "Star and Key of the Indian Ocean",
          "Island of the dodo"
        ],
        answer: 2,
        why: "Stella Clavisque Maris Indici."
      },
      {
        q: "Sega typique was listed by UNESCO in…",
        options: [
          "1968",
          "1835",
          "2002",
          "2014"
        ],
        answer: 3,
        why: "It was inscribed as Intangible Cultural Heritage in 2014."
      }
    ],
    written: {
      prompt: "Choose a festival celebrated by a community different from your own. Find out and write (a) what it celebrates, (b) when it happens, (c) two customs or foods, and (d) how you could take part respectfully.",
      outline: "Accurate meaning, timing, two customs/foods; a respectful way to join in (greeting, visiting, sharing food, learning about it)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "government",
    grade: 6,
    title: "How Mauritius is governed",
    summary: "Our democracy: elections, the National Assembly, the Prime Minister and the President, and our national symbols.",
    sections: [
      {
        title: "Democracy and Parliament",
        body: "Mauritius is a **democracy**: citizens aged **18 and over** vote in **general elections**, held at least every **five years**.\n\n- The country is divided into **21 constituencies**: 20 on the main island elect **3 members** each and Rodrigues elects **2**. That makes **62** elected members.\n- Up to **8 'best losers'** may be added so that all communities are fairly represented.\n- These members form the **National Assembly** (Parliament), which **makes laws**.\n\nThe leader of the party or group with the most seats usually becomes **Prime Minister**, the **head of government**. The Prime Minister chooses ministers to run areas like health and education."
      },
      {
        title: "The Republic and its symbols",
        body: "Mauritius became **independent on 12 March 1968** and a **Republic on 12 March 1992**. That is why **12 March** is **National Day**.\n\nThe **President** is the **head of state**, elected by the National Assembly.\n\nThe courts, led by the **Supreme Court**, are **independent** and make sure laws are followed.\n\n**National symbols:**\n- The **flag**: four horizontal bands of **red, blue, yellow and green**\n- The national anthem, **Motherland**\n- The national flower, the **Trochetia boutoniana** (boucle d'oreille)\n- The **dodo** and the **sambar deer** on the coat of arms"
      }
    ],
    facts: [
      {
        name: "National Assembly",
        note: "Parliament: 62 elected members plus up to 8 best losers; it makes laws."
      },
      {
        name: "12 March",
        note: "Independence (1968) and Republic Day (1992): National Day."
      },
      {
        name: "Flag",
        note: "Red, blue, yellow and green horizontal bands."
      }
    ],
    quiz: [
      {
        q: "At what age can Mauritians vote?",
        options: [
          "18",
          "16",
          "21",
          "25"
        ],
        answer: 0,
        why: "Citizens aged 18 and over can vote."
      },
      {
        q: "Who is the head of government?",
        options: [
          "The President",
          "The Prime Minister",
          "The Chief Justice",
          "The Mayor"
        ],
        answer: 1,
        why: "The Prime Minister leads the government."
      },
      {
        q: "What are the colours of the Mauritian flag, from top to bottom?",
        options: [
          "Blue, red, green, yellow",
          "Green, yellow, blue, red",
          "Red, blue, yellow, green",
          "Red, white, blue, green"
        ],
        answer: 2,
        why: "Red, blue, yellow, green."
      },
      {
        q: "When did Mauritius become a Republic?",
        options: [
          "1968",
          "1835",
          "2002",
          "1992"
        ],
        answer: 3,
        why: "12 March 1992."
      }
    ],
    written: {
      prompt: "Explain to a younger child, in 6–8 simple sentences, how a law is made and who chooses the people who make it.",
      outline: "Citizens aged 18+ vote in general elections; members of the National Assembly are elected; they discuss and vote on bills; a bill that passes becomes law (assented by the President); courts make sure laws are followed."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "economy-g6",
    grade: 6,
    title: "How Mauritians earn a living",
    summary: "The main jobs and industries of Mauritius, from sugar cane to tourism and technology.",
    sections: [
      {
        title: "From sugar to many industries",
        body: "For about 200 years, Mauritius depended on **sugar cane**. It still covers much farmland, and the cane is now also used to make **electricity** (from bagasse) and **rum**.\n\nSince the 1970s, Mauritius has **diversified** (spread out) into many sectors:\n\n- **Textiles and manufacturing**: clothes, jewellery, medical devices\n- **Tourism**: hotels, guides, restaurants; over a million visitors a year\n- **Financial services**: banks, insurance, offshore business in **Ebène**\n- **ICT**: call centres, software, web services\n- **The ocean economy**: fishing, seafood processing, the **Port Louis** port\n\nThe currency is the **Mauritian rupee (Rs)**."
      },
      {
        title: "Primary, secondary and tertiary jobs",
        body: "Jobs can be grouped into three sectors:\n\n| Sector | What it does | Examples |\n|---|---|---|\n| **Primary** | takes raw materials from nature | farming, fishing, quarrying |\n| **Secondary** | makes goods | sugar factories, textile mills, building |\n| **Tertiary** | provides services | teachers, nurses, bankers, hotel staff |\n\nToday most Mauritians work in the **tertiary** sector. Mauritius is classed as an **upper-middle-income** country, and education is free from primary to university level in public institutions."
      }
    ],
    facts: [
      {
        name: "Diversification",
        note: "Spreading the economy over many industries, not just sugar."
      },
      {
        name: "Three sectors",
        note: "Primary (raw materials), secondary (making goods), tertiary (services)."
      },
      {
        name: "Bagasse",
        note: "Crushed sugar-cane fibre burned to make electricity."
      }
    ],
    quiz: [
      {
        q: "A fisherman works in the…",
        options: [
          "primary sector",
          "secondary sector",
          "tertiary sector",
          "public holiday sector"
        ],
        answer: 0,
        why: "Fishing takes raw materials from nature."
      },
      {
        q: "A hotel receptionist works in the…",
        options: [
          "primary sector",
          "tertiary sector",
          "secondary sector",
          "farming sector"
        ],
        answer: 1,
        why: "She provides a service."
      },
      {
        q: "What is bagasse used for?",
        options: [
          "Making clothes",
          "Building roads",
          "Making electricity",
          "Feeding fish"
        ],
        answer: 2,
        why: "Sugar-cane fibre is burned to produce electricity."
      },
      {
        q: "Ebène is known for…",
        options: [
          "sugar fields",
          "volcanoes",
          "fishing boats",
          "financial services and ICT"
        ],
        answer: 3,
        why: "Ebène CyberCity hosts banks and ICT firms."
      }
    ],
    written: {
      prompt: "Ask three adults you know what their jobs are. Sort each job into the primary, secondary or tertiary sector, and explain your choice. Then write which sector you would like to work in and why.",
      outline: "Three jobs correctly sorted with a reason each; a personal choice with a clear reason."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "environment",
    grade: 6,
    title: "Caring for our environment",
    summary: "Natural resources, pollution, endangered species of Mauritius, and how to protect them.",
    sections: [
      {
        title: "Threats to the environment",
        body: "- **Pollution**: plastic waste on beaches and in the lagoon, smoke from vehicles, chemicals running into rivers.\n- **Deforestation**: less than 5% of Mauritius still has native forest.\n- **Invasive species**: plants such as Chinese guava and animals such as rats push out native species.\n- **Climate change**: rising sea levels, coral bleaching and stronger storms."
      },
      {
        title: "Protecting nature",
        body: "Mauritius protects species such as the **pink pigeon**, the **Mauritius kestrel** and the **echo parakeet**, which were once close to extinction, in places like the **Black River Gorges National Park** and the **Île aux Aigrettes** nature reserve.\n\nWhat we can do: **reduce, reuse, recycle**; use less plastic; save water and electricity; never leave litter on beaches; plant native trees; respect marine parks such as **Blue Bay**."
      }
    ],
    facts: [
      {
        name: "Endangered birds saved",
        note: "Pink pigeon, Mauritius kestrel and echo parakeet."
      },
      {
        name: "The 3 Rs",
        note: "Reduce, reuse, recycle."
      },
      {
        name: "Protected areas",
        note: "Black River Gorges National Park, Île aux Aigrettes, Blue Bay Marine Park."
      }
    ],
    quiz: [
      {
        q: "Which bird was saved from near extinction in Mauritius?",
        options: [
          "Dodo",
          "Mauritius kestrel",
          "Eagle",
          "Penguin"
        ],
        answer: 1,
        why: "The kestrel recovered thanks to conservation."
      },
      {
        q: "What are the 3 Rs?",
        options: [
          "Read, write, rest",
          "Reduce, reuse, recycle",
          "Run, rest, repeat",
          "Rain, river, reef"
        ],
        answer: 1,
        why: "Reduce, reuse, recycle."
      },
      {
        q: "What harms coral reefs?",
        options: [
          "Coral bleaching and pollution",
          "Fish",
          "Sand",
          "Moonlight"
        ],
        answer: 0,
        why: "Warm seas and pollution damage coral."
      },
      {
        q: "What is an invasive species?",
        options: [
          "A native plant",
          "A species from elsewhere that pushes out local ones",
          "An extinct bird",
          "A protected fish"
        ],
        answer: 1,
        why: "Invasive species spread and harm native ones."
      }
    ],
    written: {
      prompt: "Write a short speech (100 words) for your neighbours explaining two problems facing the Mauritian environment and three things families can do to help.",
      outline: "Two real problems (e.g. plastic pollution, deforestation, invasive species, coral bleaching); three practical actions (reduce plastic, recycle, save water/electricity, plant native trees, no litter); persuasive tone."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "africa-indian-ocean",
    grade: 6,
    title: "Mauritius in Africa and the Indian Ocean",
    summary: "Our neighbours, the continents and oceans of the world, and the regional groups Mauritius belongs to.",
    sections: [
      {
        title: "Our place in the world",
        body: "There are **seven continents**: Africa, Asia, Europe, North America, South America, Australia (Oceania) and Antarctica. There are **five oceans**: Pacific, Atlantic, **Indian**, Southern and Arctic.\n\nMauritius is an **African** country in the **south-west Indian Ocean**, about **2 000 km** off the east coast of Africa.\n\nOur nearest neighbours:\n- **Réunion** (a French department), about 175 km south-west\n- **Madagascar**, about 800 km west\n- **Seychelles** and **Comoros** to the north\n\nTogether with Réunion and Rodrigues, Mauritius is one of the **Mascarene Islands**."
      },
      {
        title: "Working together",
        body: "Mauritius is a member of many organisations:\n\n- **African Union (AU)**: all African countries working for peace and development\n- **SADC** (Southern African Development Community): trade and cooperation in southern Africa\n- **COMESA**: a common market for eastern and southern Africa\n- **Indian Ocean Commission (IOC)**: Mauritius, Madagascar, Seychelles, Comoros and Réunion (France); its headquarters is in **Ebène, Mauritius**\n- **United Nations** and the **Commonwealth**\n\nThese help with **trade**, **fighting pollution and illegal fishing**, **cyclone warnings** and **education**."
      }
    ],
    facts: [
      {
        name: "Mascarene Islands",
        note: "Mauritius, Réunion and Rodrigues."
      },
      {
        name: "Indian Ocean Commission",
        note: "Mauritius, Madagascar, Seychelles, Comoros and Réunion; based in Ebène."
      },
      {
        name: "Continent",
        note: "Mauritius is part of Africa."
      }
    ],
    quiz: [
      {
        q: "Which continent does Mauritius belong to?",
        options: [
          "Africa",
          "Asia",
          "Australia",
          "Europe"
        ],
        answer: 0,
        why: "Mauritius is an African country."
      },
      {
        q: "Which island is closest to Mauritius?",
        options: [
          "Madagascar",
          "Réunion",
          "Seychelles",
          "Sri Lanka"
        ],
        answer: 1,
        why: "Réunion is about 175 km away."
      },
      {
        q: "Where is the Indian Ocean Commission based?",
        options: [
          "Antananarivo",
          "Victoria",
          "Ebène",
          "Saint-Denis"
        ],
        answer: 2,
        why: "Its headquarters is in Ebène, Mauritius."
      },
      {
        q: "How many oceans are there?",
        options: [
          "Three",
          "Four",
          "Seven",
          "Five"
        ],
        answer: 3,
        why: "Pacific, Atlantic, Indian, Southern, Arctic."
      }
    ],
    written: {
      prompt: "On a blank map of the Indian Ocean (draw or print one), label Mauritius, Rodrigues, Réunion, Madagascar, Seychelles, Comoros and the coast of Africa. Then write three sentences on why Mauritius cooperates with its neighbours.",
      outline: "Islands placed in roughly correct positions; three reasons such as trade, protecting the ocean and fish, cyclone warnings, sharing ideas and education."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "psac-revision-hg",
    grade: 6,
    title: "PSAC revision: our country",
    summary: "Key dates, places and skills from the year, with tips for map, source and long-answer questions.",
    sections: [
      {
        title: "Key dates and places",
        body: "| Date | Event |\n|---|---|\n| 1598 | The Dutch land and name the island after Prince Maurice |\n| 1715–1810 | French rule (Isle de France); Port Louis built by Mahé de La Bourdonnais |\n| 1810 | The British take the island |\n| 1835 | Abolition of slavery |\n| 1834 onwards | Indentured labourers arrive at the Aapravasi Ghat |\n| 12 March 1968 | Independence |\n| 12 March 1992 | Mauritius becomes a Republic |\n\n**Places to know:** Port Louis (capital), the central plateau, Piton de la Petite Rivière Noire (highest peak, 828 m), Grand River South East (longest river), Le Morne, Mahébourg, Rodrigues."
      },
      {
        title: "Answering skills",
        body: "**Map questions:** use the **key**, the **compass** (N, S, E, W, NE…) and the **scale**. Give grid references with the **horizontal (easting) first**.\n\n**Picture or source questions:** describe what you **see**, then say what it **tells you** about the past.\n\n**Long answers:** make one clear point per sentence and give an **example** or a **date**: *The economy diversified, for example into tourism and textiles.*\n\n**Revision tip:** make a timeline on a long strip of paper and stick it on the wall."
      }
    ],
    facts: [
      {
        name: "Port Louis",
        note: "Capital of Mauritius, built up under the French governor Mahé de La Bourdonnais."
      },
      {
        name: "Highest peak",
        note: "Piton de la Petite Rivière Noire, 828 m."
      },
      {
        name: "Grid references",
        note: "Give the horizontal (easting) number first, then the vertical."
      }
    ],
    quiz: [
      {
        q: "Who named the island 'Mauritius'?",
        options: [
          "The Dutch",
          "The French",
          "The British",
          "The Portuguese"
        ],
        answer: 0,
        why: "The Dutch named it after Prince Maurice of Nassau in 1598."
      },
      {
        q: "When did the British take Mauritius?",
        options: [
          "1598",
          "1810",
          "1715",
          "1968"
        ],
        answer: 1,
        why: "The British captured the island in 1810."
      },
      {
        q: "What is the highest mountain in Mauritius?",
        options: [
          "Le Pouce",
          "Pieter Both",
          "Piton de la Petite Rivière Noire",
          "Le Morne Brabant"
        ],
        answer: 2,
        why: "It is 828 m high."
      },
      {
        q: "In a grid reference, which number comes first?",
        options: [
          "The vertical (northing)",
          "The larger number",
          "It does not matter",
          "The horizontal (easting)"
        ],
        answer: 3,
        why: "Along the corridor, then up the stairs."
      }
    ],
    written: {
      prompt: "Make a timeline of Mauritian history from 1598 to 1992 with at least seven events. For three of them, write one sentence on why the event was important.",
      outline: "Seven correctly dated events in order; three clear sentences on importance (e.g., abolition freed enslaved people; indenture changed the population; independence brought self-government)."
    },
    cards: [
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
      ]
    ]
  }
];
