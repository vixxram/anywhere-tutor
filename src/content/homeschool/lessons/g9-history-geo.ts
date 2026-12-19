import type { HsLesson } from "../types";

// Grade 9 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g9HistoryGeo: HsLesson[] = [
  {
    id: "population",
    grade: 9,
    title: "Population and settlement",
    summary: "Population density, birth and death rates, migration, and how Mauritian towns grew.",
    sections: [
      {
        title: "Population",
        body: "**Population density = number of people ÷ area**. Mauritius has about 1.26 million people on about 1,865 km², a density of roughly **680 people per km²**, one of the highest in the world.\n\n- **Birth rate**: births per 1,000 people per year.\n- **Death rate**: deaths per 1,000 people per year.\n- **Natural increase** = birth rate − death rate.\n\nMauritius has a **low birth rate** and an **ageing population**: more older people and fewer children than in the past."
      },
      {
        title: "Migration and settlement",
        body: "**Migration** is moving from one place to another. **Push factors** make people leave (lack of jobs); **pull factors** attract them (jobs, schools, hospitals).\n\nMauritian settlement grew around **Port Louis** (the port) and along the **central plateau** towns: Beau Bassin-Rose Hill, Quatre Bornes, Vacoas-Phoenix and Curepipe, which have cooler air and good roads. Villages grew near **sugar estates**. Today **urbanisation** is spreading, with new **smart cities** and business parks."
      }
    ],
    facts: [
      {
        name: "Population density",
        note: "Number of people ÷ area (people per km²)."
      },
      {
        name: "Natural increase",
        note: "Birth rate minus death rate."
      },
      {
        name: "Push and pull factors",
        note: "Push: reasons to leave. Pull: reasons to move to a place."
      }
    ],
    quiz: [
      {
        q: "Population density is:",
        options: [
          "people × area",
          "people ÷ area",
          "area ÷ people",
          "births − deaths"
        ],
        answer: 1,
        why: "Number of people divided by area."
      },
      {
        q: "Birth rate 12, death rate 8 (per 1000). Natural increase?",
        options: [
          "20",
          "4",
          "1.5",
          "96"
        ],
        answer: 1,
        why: "12 − 8 = 4 per 1,000."
      },
      {
        q: "Which is a pull factor?",
        options: [
          "War",
          "Good jobs",
          "Drought",
          "Unemployment"
        ],
        answer: 1,
        why: "Jobs attract people."
      },
      {
        q: "An ageing population has:",
        options: [
          "more young children",
          "a growing share of older people",
          "no old people",
          "high birth rate"
        ],
        answer: 1,
        why: "The proportion of older people rises."
      }
    ],
    written: {
      prompt: "Mauritius has an ageing population. Explain what this means, give two reasons why it is happening, and two challenges it creates for the country.",
      outline: "Meaning: growing share of older people. Reasons: lower birth rate, longer life expectancy (better health care). Challenges: pension costs, health care demand, fewer workers; possible solutions optional."
    },
    cards: [
      [
        "Population of Mauritius (approx.)",
        "About 1.26 million."
      ],
      [
        "Define migration",
        "Moving from one place to live in another."
      ],
      [
        "What is urbanisation?",
        "A growing share of people living in towns and cities."
      ]
    ]
  },
  {
    id: "urbanisation",
    grade: 9,
    title: "Towns and urbanisation in Mauritius",
    summary: "What urbanisation is, why Mauritian towns grew along the Port Louis to Curepipe corridor, and the problems and solutions of urban growth.",
    sections: [
      {
        title: "How Mauritian towns grew",
        body: "**Urbanisation** is the growth in the **share** of people living in towns rather than in the countryside.\n\nMauritius has one **city**, **Port Louis**, the capital and main port, and four **towns**: **Beau Bassin-Rose Hill, Quatre Bornes, Vacoas-Phoenix** and **Curepipe**. Each is run by a **municipal council**; rural areas have **district and village councils**.\n\n**Why the towns grew where they are**:\n\n- **Port Louis** grew around the sheltered harbour from the 18th century: trade, government, port jobs.\n- In the 1860s **malaria** epidemics in Port Louis pushed many families to the cooler, healthier **central plateau**. The **railway** (opened in the 1860s) made it possible to live there and work in the capital.\n- The towns now form an almost continuous built-up area, a **conurbation**, along the road from Port Louis to Curepipe.\n\nBy the official definition, only around **four in ten** Mauritians live in the five municipal areas, but many villages (Goodlands, Triolet, Flacq, Mahébourg) are large and town-like."
      },
      {
        title: "Problems and solutions",
        body: "**Push and pull factors**: people are **pushed** from rural areas by fewer farm jobs (as sugar estates mechanised) and **pulled** to towns by offices, shops, schools and hospitals.\n\n**Problems of urban growth**:\n\n| Problem | Example |\n|---|---|\n| **Traffic congestion** | long queues into Port Louis at rush hour |\n| **Flooding** | concrete surfaces and blocked drains cause **flash floods** after heavy rain (Port Louis, March 2013) |\n| **Housing costs** | high land prices; overcrowding in some areas |\n| **Pollution and waste** | noise, exhaust fumes, litter |\n| **Loss of farmland** | cane fields turned into housing estates |\n\n**Responses**:\n\n- **Public transport**: the Metro Express and bus lanes.\n- **New planned centres**: business and housing hubs away from Port Louis, such as **Ebène Cybercity** and the **smart cities** (for example Côte d'Or).\n- **Better drains** and rules against building in flood zones.\n- **Social housing** projects and green spaces such as town gardens."
      }
    ],
    facts: [
      {
        name: "Urbanisation",
        note: "The growth in the proportion of a population living in towns."
      },
      {
        name: "Municipal areas",
        note: "Port Louis (city), Beau Bassin-Rose Hill, Quatre Bornes, Vacoas-Phoenix, Curepipe."
      },
      {
        name: "Conurbation",
        note: "Towns that have grown together into one built-up area, like Port Louis to Curepipe."
      },
      {
        name: "Push and pull factors",
        note: "Push: reasons to leave the countryside. Pull: attractions of the town."
      }
    ],
    quiz: [
      {
        q: "Which of these is a municipal town of Mauritius?",
        options: [
          "Quatre Bornes",
          "Grand Baie",
          "Flacq",
          "Mahébourg"
        ],
        answer: 0,
        why: "Quatre Bornes is one of the four towns with a municipal council."
      },
      {
        q: "Why did many families move to the central plateau in the 1860s?",
        options: [
          "To grow tea",
          "To escape malaria in Port Louis",
          "To work in hotels",
          "To use the Metro Express"
        ],
        answer: 1,
        why: "Malaria epidemics made the cooler plateau healthier."
      },
      {
        q: "Which is a pull factor towards towns?",
        options: [
          "Fewer farm jobs",
          "Floods in villages",
          "Mechanised sugar estates",
          "Office and shop jobs"
        ],
        answer: 3,
        why: "Jobs and services attract people to towns."
      },
      {
        q: "Concrete surfaces in towns increase the risk of…",
        options: [
          "drought",
          "cyclones",
          "flash floods",
          "earthquakes"
        ],
        answer: 2,
        why: "Rain cannot soak in, so it runs off quickly into drains."
      }
    ],
    written: {
      prompt: "Explain why the towns of Mauritius grew along the line from Port Louis to Curepipe. Then describe two problems caused by urban growth and suggest a solution for each.",
      outline: "Growth: Port Louis harbour, capital, trade and jobs; malaria epidemics in the 1860s pushed people to the healthier plateau; the railway let them commute; later roads and services joined the towns into a conurbation. Two problems (e.g. congestion, flooding, high housing costs, pollution, loss of farmland), each described with an example. A matching, realistic solution for each (Metro Express/bus lanes, better drains and zoning, social housing, new business centres like Ebène)."
    },
    cards: [
      [
        "The capital and only city of Mauritius?",
        "Port Louis."
      ],
      [
        "Urbanisation means…?",
        "A growing share of people living in towns."
      ],
      [
        "Two new planned centres outside Port Louis?",
        "Ebène Cybercity and the smart cities (e.g. Côte d'Or)."
      ]
    ]
  },
  {
    id: "transport",
    grade: 9,
    title: "Transport and the Metro Express",
    summary: "How people and goods move around Mauritius and abroad, why congestion grew, and how the Metro Express light rail changes travel.",
    sections: [
      {
        title: "Roads, ports and airports",
        body: "**Transport networks** link places so that people and goods can move. Mauritius depends on:\n\n- **Roads**: the **motorway** (M1 from Port Louis towards the south and the airport, M2 towards the north), main roads (A roads) and smaller B roads. Most journeys are by **bus**, **car** or **motorbike**.\n- **Port Louis harbour**: almost all imported and exported goods, such as fuel, food and containers, pass through it.\n- **Sir Seewoosagur Ramgoolam International Airport** at Plaine Magnien: tourists, business travellers, and high-value cargo such as fresh fish and flowers.\n- **Links to Rodrigues**: by plane or by ship from Port Louis.\n\n**Mauritius once had a railway**: lines opened from the 1860s carried sugar and passengers, but competition from buses and lorries led to its closure; the last trains ran in **1964**.\n\nAs incomes rose, the **number of cars** grew quickly. Roads became **congested**, especially between the plateau towns and Port Louis, causing lost time, stress and pollution."
      },
      {
        title: "The Metro Express",
        body: "The **Metro Express** is a modern **electric light rail** (tram) system. It opened in **January 2020** between Port Louis and Rose Hill and was extended in stages to **Curepipe**, through Beau Bassin, Quatre Bornes and Vacoas-Phoenix: about **26 km** of line.\n\n**Advantages**:\n\n- **Regular, timed service** that avoids road traffic.\n- **Less air pollution** in town centres (electric, no exhaust).\n- Can carry many more people per hour than cars on the same space.\n- Air-conditioned, accessible stations; linked to bus services.\n\n**Disadvantages and challenges**:\n\n- **High building cost**; years of roadworks disrupted shops and traffic.\n- Serves only the central corridor; people elsewhere still rely on buses and cars.\n- Electricity in Mauritius still comes largely from imported **coal and oil**, so it is not yet fully clean.\n\n**Example calculation**: if a bus journey from Curepipe to Port Louis takes 75 minutes at rush hour and the tram takes 45 minutes, a commuter saves **30 minutes** each way, or **5 hours** over a five-day week."
      }
    ],
    facts: [
      {
        name: "Metro Express",
        note: "Electric light rail opened in January 2020, linking Port Louis to Curepipe (about 26 km)."
      },
      {
        name: "Old railway",
        note: "Built from the 1860s for sugar and passengers; closed by 1964."
      },
      {
        name: "Port Louis harbour",
        note: "Handles almost all of Mauritius' sea trade in goods."
      },
      {
        name: "Congestion",
        note: "Too many vehicles for the road space, causing delays and pollution."
      }
    ],
    quiz: [
      {
        q: "When did the Metro Express begin carrying passengers?",
        options: [
          "1964",
          "2020",
          "1992",
          "2010"
        ],
        answer: 1,
        why: "The first section opened in January 2020."
      },
      {
        q: "Where is the international airport?",
        options: [
          "Port Louis",
          "Curepipe",
          "Grand Baie",
          "Plaine Magnien"
        ],
        answer: 3,
        why: "SSR International Airport is at Plaine Magnien in the south-east."
      },
      {
        q: "Most imported goods enter Mauritius through…",
        options: [
          "Port Louis harbour",
          "the Metro Express",
          "Rodrigues",
          "Le Morne"
        ],
        answer: 0,
        why: "Bulk goods, fuel and containers arrive by sea at Port Louis."
      },
      {
        q: "A commuter saves 20 minutes each way, 5 days a week. Weekly saving?",
        options: [
          "100 minutes",
          "1 hour",
          "200 minutes",
          "40 minutes"
        ],
        answer: 2,
        why: "20 × 2 × 5 = 200 minutes."
      }
    ],
    written: {
      prompt: "\"The Metro Express has solved traffic problems in Mauritius.\" How far do you agree? Give at least two arguments for and two against, and finish with your own judgement.",
      outline: "For: fast, regular, avoids road traffic; carries many passengers; fewer cars on the corridor; electric, less local pollution; links with buses. Against: covers only the Port Louis–Curepipe corridor; many areas still car-dependent; car numbers keep growing; high cost and disruption during building; electricity partly from fossil fuels. Balanced judgement (e.g. it has helped on the main corridor but has not solved congestion everywhere; needs more bus links, park-and-ride, extensions)."
    },
    cards: [
      [
        "Why was the old railway closed?",
        "Competition from buses and lorries; the last trains ran in 1964."
      ],
      [
        "Two benefits of an electric tram?",
        "No exhaust in town; regular service that avoids traffic."
      ],
      [
        "Main motorway from Port Louis to the airport?",
        "The M1."
      ]
    ]
  },
  {
    id: "fieldwork",
    grade: 9,
    title: "Geography fieldwork skills",
    summary: "Planning an enquiry, collecting data safely and fairly, presenting it in graphs and maps, and drawing conclusions you can trust.",
    sections: [
      {
        title: "Planning and collecting data",
        body: "Fieldwork follows an **enquiry process**:\n\n1. **Question or hypothesis**: a statement you can test. *Hypothesis: traffic in Rose Hill is heavier in the morning than at midday.*\n2. **Plan**: where, when, what equipment, risks.\n3. **Collect data**.\n4. **Present** it.\n5. **Analyse** and **conclude**.\n6. **Evaluate**: how reliable was it?\n\n**Primary data** is collected by you; **secondary data** comes from others (Statistics Mauritius, maps, newspapers).\n\n**Methods**:\n\n- **Traffic or pedestrian counts** (tally charts, same length of time at each site).\n- **Questionnaires** (short, clear questions; ask a range of people).\n- **Environmental quality surveys**: score litter, noise, greenery from −2 to +2.\n- **Field sketches** and **photos** with labels.\n- **Measurements**: beach width, river depth, temperature.\n\n**Sampling**: you cannot ask everyone, so choose a **sample**: **random**, **systematic** (every 10th person or every 50 m) or **stratified** (in proportion to groups).\n\n**Safety**: work in a group, tell an adult where you are, keep away from traffic and deep water."
      },
      {
        title: "Presenting and analysing",
        body: "**Choose the right graph**:\n\n- **Bar chart**: comparing categories (traffic at different sites).\n- **Line graph**: change over time (temperature through the day).\n- **Pie chart**: parts of a whole (how people travel to work).\n- **Located maps**: symbols or bars placed on a map.\n\n**Worked example**: Mila counts vehicles for 10 minutes at the same junction on five days: **42, 50, 38, 46, 54**.\n\n- **Mean** = (42 + 50 + 38 + 46 + 54) ÷ 5 = 230 ÷ 5 = **46**.\n- **Range** = 54 − 38 = **16**.\n- **Median** (order: 38, 42, 46, 50, 54) = **46**.\n\n**Pie chart angle**: 30 out of 120 people come by bus. Angle = 30 ÷ 120 × 360° = **90°**.\n\n**Conclusion**: say whether the hypothesis is **accepted** or **rejected**, using figures.\n\n**Evaluation**: what limited your results? (a small sample, one day of weather, a counting error). How could you improve? (more sites, repeat on more days)."
      }
    ],
    facts: [
      {
        name: "Hypothesis",
        note: "A statement that can be tested with data and accepted or rejected."
      },
      {
        name: "Primary vs secondary data",
        note: "Primary: collected yourself. Secondary: from published sources."
      },
      {
        name: "Sampling",
        note: "Random, systematic (regular intervals) or stratified (in proportion to groups)."
      },
      {
        name: "Pie chart angle",
        note: "Value ÷ total × 360°."
      }
    ],
    quiz: [
      {
        q: "Asking every 10th person who walks past is… sampling.",
        options: [
          "random",
          "stratified",
          "systematic",
          "secondary"
        ],
        answer: 2,
        why: "Choosing at regular intervals is systematic sampling."
      },
      {
        q: "Census figures from Statistics Mauritius are…",
        options: [
          "primary data",
          "secondary data",
          "a hypothesis",
          "a field sketch"
        ],
        answer: 1,
        why: "They were collected by someone else and published."
      },
      {
        q: "Mean of 12, 15, 18, 15?",
        options: [
          "15",
          "18",
          "12",
          "60"
        ],
        answer: 0,
        why: "60 ÷ 4 = 15."
      },
      {
        q: "45 out of 180 people walk to school. Angle on a pie chart?",
        options: [
          "45°",
          "180°",
          "25°",
          "90°"
        ],
        answer: 3,
        why: "45 ÷ 180 × 360 = 90°."
      }
    ],
    written: {
      prompt: "Plan a fieldwork enquiry to test the hypothesis \"The beach at Flic en Flac has more litter near the public car park than 500 m away.\" Describe your method, including sampling and safety, how you would present the results, and two ways to make your results more reliable.",
      outline: "Method: choose sites at set intervals (e.g. every 100 m from the car park to 500 m: systematic sampling); at each site count litter items in a fixed quadrat or 10 m × 2 m area, or use a litter score; same time of day; record in a table; photos. Safety: adult present, sun protection, gloves, no sharp items touched. Presentation: bar chart or line graph of litter against distance; map with located bars. Reliability: repeat on several days/weekday and weekend; more sites; same person scoring; larger quadrats; compare with another beach."
    },
    cards: [
      [
        "Six stages of an enquiry?",
        "Question, plan, collect, present, analyse/conclude, evaluate."
      ],
      [
        "Best graph for parts of a whole?",
        "Pie chart."
      ],
      [
        "Range?",
        "Highest value minus lowest value."
      ]
    ]
  },
  {
    id: "economy",
    grade: 9,
    title: "The Mauritian economy: from sugar to services",
    summary: "How the economy changed since independence: sugar, textiles, tourism, financial services and ICT.",
    sections: [
      {
        title: "Economic sectors",
        body: "- **Primary**: taking natural resources: farming (sugar cane, tea, vegetables), fishing.\n- **Secondary**: making things: textile factories, sugar mills, food processing.\n- **Tertiary**: services: tourism, banking, transport, education, health.\n- **Quaternary**: knowledge: ICT, research, business process outsourcing.\n\nAt independence (1968) Mauritius depended mostly on **sugar**. Today the **tertiary sector** is by far the largest part of the economy."
      },
      {
        title: "How the economy changed",
        body: "1. **1970s–80s**: the **Export Processing Zone (EPZ)** brought textile and clothing factories, creating many jobs.\n2. **Tourism** grew around beach hotels; visitors come mainly from Europe, Réunion, India and South Africa.\n3. **Financial services** and offshore business grew from the 1990s.\n4. **ICT and BPO** (call centres, software) from the 2000s, at places like **Ebène Cybercity**.\n5. **Ocean economy**: fishing, seafood processing and port services.\n\nThis **diversification** made the economy less dependent on one product."
      }
    ],
    facts: [
      {
        name: "Tertiary sector",
        note: "Services such as tourism, banking and education; the largest sector in Mauritius today."
      },
      {
        name: "Export Processing Zone",
        note: "Set up in the 1970s; brought textile factories and jobs."
      },
      {
        name: "Diversification",
        note: "Developing several industries so the economy does not depend on one product."
      }
    ],
    quiz: [
      {
        q: "Sugar cane farming is in which sector?",
        options: [
          "Primary",
          "Secondary",
          "Tertiary",
          "Quaternary"
        ],
        answer: 0,
        why: "Farming takes natural resources."
      },
      {
        q: "What did the EPZ bring to Mauritius?",
        options: [
          "Oil wells",
          "Textile factories",
          "Gold mines",
          "Car factories"
        ],
        answer: 1,
        why: "Textile and clothing factories."
      },
      {
        q: "Ebène Cybercity is linked to:",
        options: [
          "fishing",
          "ICT and business services",
          "sugar milling",
          "tea farming"
        ],
        answer: 1,
        why: "It is an ICT and business hub."
      },
      {
        q: "Diversification means:",
        options: [
          "relying on one product",
          "developing several industries",
          "closing factories",
          "exporting only sugar"
        ],
        answer: 1,
        why: "Spreading the economy across several sectors."
      }
    ],
    written: {
      prompt: "Explain why it was important for Mauritius to diversify its economy after independence. Use at least two examples of new industries.",
      outline: "Dependence on sugar was risky (price changes, cyclones, trade deals ending); diversification created jobs and stability; examples: EPZ textiles, tourism, financial services, ICT/BPO, ocean economy."
    },
    cards: [
      [
        "Four economic sectors",
        "Primary, secondary, tertiary, quaternary."
      ],
      [
        "Main export at independence",
        "Sugar."
      ],
      [
        "Give two tertiary industries in Mauritius",
        "Tourism and financial services."
      ]
    ]
  },
  {
    id: "independence-today",
    grade: 9,
    title: "Mauritius since 1968",
    summary: "How independent Mauritius built a stable democracy, became a republic and changed its economy and society from 1968 to today.",
    sections: [
      {
        title: "Building the new nation",
        body: "Mauritius became **independent** on **12 March 1968**, with **Sir Seewoosagur Ramgoolam** as the first **Prime Minister**. The British monarch remained Head of State, represented by a Governor-General.\n\n**Challenges in 1968**:\n\n- an economy depending almost entirely on **sugar**;\n- fast **population growth** and high **unemployment**;\n- tensions between communities, including riots shortly before independence;\n- many observers doubted the country could succeed.\n\n**Key steps**:\n\n- **1970**: the **Export Processing Zone (EPZ)** offered tax advantages to factories making goods, mostly **textiles and clothing**, for export. It created many jobs, especially for women.\n- **1975**: the **Sugar Protocol** with the European Community guaranteed a market and a good price for Mauritian sugar.\n- **1977**: **free secondary education**.\n- Investment in health, family planning, pensions and social welfare.\n\nBy the late 1980s, unemployment had fallen sharply and people spoke of a **Mauritian economic miracle**."
      },
      {
        title: "The Republic and modern Mauritius",
        body: "On **12 March 1992** Mauritius became a **Republic**: the Head of State is now a **President** elected by the National Assembly, while the **Prime Minister** leads the government.\n\n**Democracy**: governments have changed many times through **free elections**, peacefully. Prime ministers have included Sir Seewoosagur Ramgoolam, Sir Anerood Jugnauth, Navinchandra Ramgoolam, Paul Bérenger and Pravind Jugnauth.\n\n**Other changes**:\n\n| Area | Development |\n|---|---|\n| Economy | from sugar to textiles, **tourism**, **financial services**, ICT and the ocean economy |\n| Rodrigues | its own **Regional Assembly** since 2002 |\n| Society | free education, free public health care, universal old-age pension |\n| World | member of the Commonwealth, the African Union, SADC and the Indian Ocean Commission |\n\n**Continuing challenges**: an ageing population, climate change and rising seas, dependence on imported food and fuel, the cost of living, and the dispute over the **Chagos Archipelago**."
      }
    ],
    facts: [
      {
        name: "Independence",
        note: "12 March 1968; first Prime Minister Sir Seewoosagur Ramgoolam."
      },
      {
        name: "Republic",
        note: "12 March 1992; Head of State becomes a President elected by the National Assembly."
      },
      {
        name: "Export Processing Zone",
        note: "Set up in 1970; factories (mainly textiles) producing for export, creating many jobs."
      },
      {
        name: "Free secondary education",
        note: "Introduced in 1977."
      }
    ],
    quiz: [
      {
        q: "Who was the first Prime Minister of independent Mauritius?",
        options: [
          "Sir Anerood Jugnauth",
          "Paul Bérenger",
          "Sir Seewoosagur Ramgoolam",
          "Pravind Jugnauth"
        ],
        answer: 2,
        why: "Sir Seewoosagur Ramgoolam led Mauritius to independence in 1968."
      },
      {
        q: "In which year did Mauritius become a republic?",
        options: [
          "1968",
          "1977",
          "2002",
          "1992"
        ],
        answer: 3,
        why: "The Republic was proclaimed on 12 March 1992."
      },
      {
        q: "The Export Processing Zone mostly produced…",
        options: [
          "textiles and clothing",
          "oil",
          "cars",
          "rice"
        ],
        answer: 0,
        why: "Clothing factories were the heart of the EPZ."
      },
      {
        q: "Since 2002 Rodrigues has had its own…",
        options: [
          "currency",
          "Regional Assembly",
          "President",
          "army"
        ],
        answer: 1,
        why: "The Rodrigues Regional Assembly was set up in 2002."
      }
    ],
    written: {
      prompt: "\"Mauritius in 1968 faced a difficult future.\" Describe two problems the country faced at independence, and explain two policies that helped it to succeed in the following decades.",
      outline: "Problems (two): dependence on one crop (sugar) with changing prices; high unemployment and fast population growth; community tensions/riots; few natural resources; isolation. Policies (two, explained): EPZ from 1970 creating factory jobs and diversifying exports; Sugar Protocol 1975 securing income; free secondary education 1977 creating a skilled workforce; welfare and family planning; growth of tourism; stable democracy attracting investors. Good answers link each policy to a result."
    },
    cards: [
      [
        "Date of independence?",
        "12 March 1968."
      ],
      [
        "What changed in 1992?",
        "Mauritius became a Republic with a President as Head of State."
      ],
      [
        "What was the Sugar Protocol (1975)?",
        "A deal guaranteeing Mauritian sugar a market and price in Europe."
      ]
    ]
  },
  {
    id: "chagos",
    grade: 9,
    title: "The Chagos Archipelago",
    summary: "How the Chagos Islands were separated from Mauritius before independence, what happened to the Chagossians, and how international law has dealt with the dispute.",
    sections: [
      {
        title: "Separation and displacement",
        body: "The **Chagos Archipelago** is a group of coral atolls in the central Indian Ocean, about 2 000 km north-east of Mauritius. Its largest island is **Diego Garcia**. Under British rule, the islands were governed as part of the **colony of Mauritius**, and families there worked mainly on **coconut plantations**.\n\n**Key events**:\n\n- **November 1965**: during the negotiations for Mauritian independence, the United Kingdom **separated (excised)** the Chagos Islands from Mauritius and made them part of a new colony, the **British Indian Ocean Territory (BIOT)**.\n- **1966**: the UK agreed to make the islands available to the **United States** for defence purposes. A large **military base** was later built on Diego Garcia.\n- **1967–1973**: the islanders, the **Chagossians**, were **removed** from their homes. Most were taken to **Mauritius** and **Seychelles**, where many lived in great poverty.\n- **1968**: Mauritius became independent **without** the Chagos Islands.\n\nMauritius has always maintained that the separation broke the rules of **decolonisation**, which say a colony's territory should not be split up before independence."
      },
      {
        title: "International law and the dispute",
        body: "**2017**: the **UN General Assembly** asked the **International Court of Justice (ICJ)** in The Hague for an **advisory opinion** on the separation.\n\n**25 February 2019**: the ICJ gave its opinion. By **13 votes to 1**, it found that:\n\n- the decolonisation of Mauritius was **not lawfully completed** in 1968, because the Chagos Archipelago had been separated;\n- the UK should **end its administration** of the archipelago **as rapidly as possible**;\n- all UN member states should cooperate to complete the decolonisation.\n\n**22 May 2019**: the **UN General Assembly** adopted **resolution 73/295**, welcoming the opinion and **demanding** that the UK withdraw its administration **within six months**. A large majority of states voted in favour.\n\n**Later developments**: in **October 2024** the UK and Mauritius announced an agreement, and in **May 2025** they signed a treaty under which the UK recognises Mauritian sovereignty over the archipelago while the base on **Diego Garcia** continues to operate under a long lease. Check the latest news for how the treaty is being put into effect.\n\nThe **Chagossians** and their descendants continue to campaign for the right to **return** and for recognition of what they suffered."
      }
    ],
    facts: [
      {
        name: "Separation",
        note: "November 1965: the UK excised the Chagos Archipelago from Mauritius to create the British Indian Ocean Territory."
      },
      {
        name: "Chagossians",
        note: "The islanders, removed between 1967 and 1973, mostly to Mauritius and Seychelles."
      },
      {
        name: "ICJ advisory opinion",
        note: "25 February 2019: decolonisation of Mauritius not lawfully completed; UK to end its administration as rapidly as possible."
      },
      {
        name: "UNGA resolution 73/295",
        note: "22 May 2019: demanded UK withdrawal of its administration within six months."
      }
    ],
    quiz: [
      {
        q: "In which year were the Chagos Islands separated from Mauritius?",
        options: [
          "1968",
          "1965",
          "1992",
          "2019"
        ],
        answer: 1,
        why: "The UK excised them in November 1965, before independence."
      },
      {
        q: "What is the largest island of the Chagos Archipelago?",
        options: [
          "Rodrigues",
          "Agaléga",
          "Tromelin",
          "Diego Garcia"
        ],
        answer: 3,
        why: "Diego Garcia is the largest, and the site of the military base."
      },
      {
        q: "What did the ICJ say in its 2019 advisory opinion?",
        options: [
          "The decolonisation of Mauritius was not lawfully completed",
          "The UK owned the islands forever",
          "The islands belonged to Seychelles",
          "No decision could be made"
        ],
        answer: 0,
        why: "It found the separation meant decolonisation was not lawfully completed."
      },
      {
        q: "Where were most Chagossians taken when they were removed?",
        options: [
          "India and Sri Lanka",
          "France and Belgium",
          "Mauritius and Seychelles",
          "South Africa and Kenya"
        ],
        answer: 2,
        why: "Most were taken to Mauritius and Seychelles."
      }
    ],
    written: {
      prompt: "Using the key events from 1965 to 2019, explain why Mauritius argues that the Chagos Archipelago is part of its territory. Include the role of the International Court of Justice and the UN General Assembly, and the human impact on the Chagossians.",
      outline: "The islands were administered as part of colonial Mauritius; in November 1965, before independence, the UK excised them to create BIOT; under decolonisation rules a colony should not be divided before independence; 1967–1973 Chagossians removed to Mauritius and Seychelles, losing homes and livelihoods, many living in poverty; 2019 ICJ advisory opinion (13 to 1): decolonisation not lawfully completed, UK to end administration as rapidly as possible; May 2019 UNGA resolution 73/295 demanded withdrawal within six months. Clear chronology and accurate dates; later developments may be mentioned if accurate."
    },
    cards: [
      [
        "What does BIOT stand for?",
        "British Indian Ocean Territory."
      ],
      [
        "Date of the ICJ advisory opinion on Chagos?",
        "25 February 2019."
      ],
      [
        "What does 'excise' mean here?",
        "To cut out or separate a territory from a colony."
      ]
    ]
  },
  {
    id: "globalisation",
    grade: 9,
    title: "Globalisation and trade",
    summary: "What globalisation means, how Mauritius trades with the world, the role of trade agreements, and the benefits and risks of being an open economy.",
    sections: [
      {
        title: "A connected world",
        body: "**Globalisation** is the process by which countries become more **connected** through trade, investment, travel, communication and culture.\n\n**Drivers of globalisation**:\n\n- **Container shipping** and air freight make transport cheaper.\n- The **internet** and mobile phones allow instant communication and online services.\n- **Transnational corporations (TNCs)**: companies operating in many countries (hotel groups, fast-food chains, banks).\n- **Trade agreements** that lower tariffs (taxes on imports).\n\n**Mauritius and trade**:\n\n- **Exports**: clothing and textiles, **canned tuna** and fish products, **sugar**, plus services such as **tourism**, finance and ICT.\n- **Imports**: **fuel**, food (rice, flour, dairy), machinery, vehicles, medicines and raw materials such as cotton yarn.\n- A small island cannot produce everything, so trade is essential.\n\n**Trade balance** = value of exports − value of imports. If imports are larger, there is a **trade deficit**. *Example*: exports Rs 80 billion, imports Rs 200 billion → deficit of **Rs 120 billion**, paid for partly by tourism and other services."
      },
      {
        title: "Benefits, risks and trade blocs",
        body: "**Trade blocs and agreements** that Mauritius belongs to or uses:\n\n- **SADC** (Southern African Development Community)\n- **COMESA** (Common Market for Eastern and Southern Africa)\n- the **African Continental Free Trade Area (AfCFTA)**\n- the **Indian Ocean Commission** (with Seychelles, Madagascar, Comoros and France/Réunion)\n- trade deals with the **European Union**, **India**, **China** and the United States' **AGOA** scheme for African exports.\n\n| Benefits | Risks |\n|---|---|\n| jobs in export factories, hotels and offices | jobs lost when factories move to cheaper countries |\n| wider choice of goods for consumers | dependence on imported food and fuel |\n| foreign investment and new skills | prices hit by world events (fuel crises, pandemics) |\n| cultural exchange, tourism | local crafts and culture may be crowded out |\n\nWhen preferential sugar prices in Europe ended and textile quotas ended (2005), Mauritius had to **diversify** further. The **COVID-19 pandemic** closed borders in 2020 and showed how much tourism depends on global travel."
      }
    ],
    facts: [
      {
        name: "Globalisation",
        note: "Growing connections between countries through trade, investment, travel and communication."
      },
      {
        name: "Trade balance",
        note: "Exports minus imports; negative = trade deficit."
      },
      {
        name: "TNC",
        note: "Transnational corporation: a company operating in many countries."
      },
      {
        name: "Tariff",
        note: "A tax on imported goods; trade agreements reduce tariffs."
      }
    ],
    quiz: [
      {
        q: "A country exports Rs 50 billion and imports Rs 70 billion. Its trade balance is…",
        options: [
          "+Rs 20 billion",
          "Rs 120 billion",
          "−Rs 20 billion",
          "Rs 0"
        ],
        answer: 2,
        why: "50 − 70 = −20: a deficit of Rs 20 billion."
      },
      {
        q: "Which is a major Mauritian export?",
        options: [
          "Crude oil",
          "Canned tuna",
          "Cars",
          "Wheat"
        ],
        answer: 1,
        why: "Fish processing, especially canned tuna, is a major export."
      },
      {
        q: "A tariff is…",
        options: [
          "a tax on imports",
          "a type of ship",
          "a trade bloc",
          "a foreign company"
        ],
        answer: 0,
        why: "Tariffs are taxes charged on imported goods."
      },
      {
        q: "Which is a risk of globalisation for Mauritius?",
        options: [
          "More choice in shops",
          "Foreign investment",
          "Tourist spending",
          "Factories moving to cheaper countries"
        ],
        answer: 3,
        why: "Firms may relocate where wages are lower, cutting local jobs."
      }
    ],
    written: {
      prompt: "\"Globalisation has brought more benefits than problems to Mauritius.\" Discuss this statement, using at least two examples of benefits and two of problems, and reach a conclusion.",
      outline: "Benefits with examples: EPZ textile exports and jobs; tourism; foreign investment (hotels, ICT, finance); wider choice for consumers; trade agreements (SADC, AfCFTA, EU, AGOA). Problems with examples: factory closures when competition rose (end of textile quotas, 2005); loss of guaranteed sugar prices; dependence on imported fuel and food, price rises; tourism collapse during COVID-19 in 2020; cultural change. Conclusion that weighs both sides and is supported by the examples."
    },
    cards: [
      [
        "Three drivers of globalisation?",
        "Container shipping, the internet, transnational corporations (also trade agreements)."
      ],
      [
        "Two regional trade blocs Mauritius belongs to?",
        "SADC and COMESA (also AfCFTA)."
      ],
      [
        "Trade deficit?",
        "When imports are worth more than exports."
      ]
    ]
  },
  {
    id: "sustainable-development",
    grade: 9,
    title: "Sustainable development goals",
    summary: "What sustainable development means, the 17 UN Sustainable Development Goals, and how Mauritius works towards them.",
    sections: [
      {
        title: "What is sustainable development?",
        body: "**Sustainable development** is development that **meets the needs of people today without harming the ability of future generations to meet their own needs**.\n\nIt balances three **pillars**:\n\n- **Economic**: jobs, incomes, growth.\n- **Social**: health, education, equality, fairness.\n- **Environmental**: clean air and water, biodiversity, a stable climate.\n\nA project is sustainable only if it works on all three. *Example*: a new hotel may bring jobs (economic), but if it destroys a mangrove and blocks public access to the beach, it fails on the environmental and social pillars.\n\nIn **2015**, all UN member states adopted the **2030 Agenda** with **17 Sustainable Development Goals (SDGs)** to reach by **2030**. They apply to **every** country, rich or poor.\n\nSome goals:\n\n| SDG | Aim |\n|---|---|\n| 1 | No poverty |\n| 4 | Quality education |\n| 6 | Clean water and sanitation |\n| 7 | Affordable and clean energy |\n| 13 | Climate action |\n| 14 | Life below water |\n| 15 | Life on land |"
      },
      {
        title: "Mauritius and the SDGs",
        body: "Mauritius is a **Small Island Developing State (SIDS)**: small land area, distant from markets, very exposed to **cyclones**, **flooding** and **sea-level rise**. Its actions include:\n\n- **SDG 7 (clean energy)**: solar farms and rooftop solar panels, wind farms, and electricity from **bagasse** (sugar cane fibre) burnt at sugar factories. The country aims to raise the share of **renewable energy** greatly.\n- **SDG 14 (life below water)**: marine parks such as **Blue Bay** and **Balaclava**; rules on fishing nets and seasons.\n- **SDG 15 (life on land)**: restoring native forest in the **Black River Gorges National Park**; saving endemic birds.\n- **SDG 12 (responsible consumption)**: banning many plastic bags and single-use plastic items.\n- **SDG 4 (education)**: free education up to university level in public institutions.\n\n**Measuring progress**: indicators such as the percentage of electricity from renewables. *Example*: if 1 200 GWh out of 3 000 GWh came from renewables, the share is 1 200 ÷ 3 000 × 100 = **40 %**.\n\nYou can help too: save water and electricity, reduce waste, and take part in beach clean-ups and tree planting."
      }
    ],
    facts: [
      {
        name: "Sustainable development",
        note: "Meeting today's needs without harming future generations' ability to meet theirs."
      },
      {
        name: "Three pillars",
        note: "Economic, social and environmental."
      },
      {
        name: "SDGs",
        note: "17 goals adopted by the UN in 2015, to be met by 2030."
      },
      {
        name: "SIDS",
        note: "Small Island Developing State: small, remote, vulnerable to climate hazards (like Mauritius)."
      }
    ],
    quiz: [
      {
        q: "How many Sustainable Development Goals are there?",
        options: [
          "8",
          "10",
          "17",
          "30"
        ],
        answer: 2,
        why: "The 2030 Agenda has 17 goals."
      },
      {
        q: "Which SDG is about oceans and marine life?",
        options: [
          "SDG 14: Life below water",
          "SDG 4: Quality education",
          "SDG 1: No poverty",
          "SDG 7: Clean energy"
        ],
        answer: 0,
        why: "SDG 14 protects oceans, seas and marine resources."
      },
      {
        q: "Electricity from bagasse helps mainly with…",
        options: [
          "SDG 4",
          "SDG 1",
          "SDG 15",
          "SDG 7"
        ],
        answer: 3,
        why: "Bagasse is a renewable energy source: affordable and clean energy."
      },
      {
        q: "Which is NOT one of the three pillars of sustainability?",
        options: [
          "Economic",
          "Military",
          "Social",
          "Environmental"
        ],
        answer: 1,
        why: "The pillars are economic, social and environmental."
      }
    ],
    written: {
      prompt: "A developer plans a large housing estate on cane fields near a river in the south of Mauritius. Using the three pillars of sustainable development, explain the possible benefits and problems, and suggest three conditions that would make the project more sustainable.",
      outline: "Economic: construction jobs, homes, local shops vs loss of farmland/sugar income. Social: housing for families, schools, services vs traffic, loss of community spaces, affordability. Environmental: risk of flooding (concrete, run-off), river pollution, habitat loss, more car use. Conditions (three): keep a green buffer along the river and avoid flood zones; good drains and rainwater harvesting; solar panels; include affordable homes; bus/Metro links; plant native trees; waste and sewage treatment. Use of the term sustainable development and the three pillars."
    },
    cards: [
      [
        "Year the SDGs were adopted, and target year?",
        "2015; 2030."
      ],
      [
        "What is bagasse?",
        "Sugar cane fibre left after crushing, burnt to make electricity."
      ],
      [
        "SDG 13?",
        "Climate action."
      ]
    ]
  },
  {
    id: "marine-economy",
    grade: 9,
    title: "The ocean economy",
    summary: "Why the ocean matters to Mauritius, the activities of the ocean economy, and how to protect the sea from overuse and pollution.",
    sections: [
      {
        title: "A large ocean state",
        body: "Mauritius is a small island but a **large ocean state**. Its **Exclusive Economic Zone (EEZ)**, the sea area up to **200 nautical miles** from its coasts where it controls fishing and resources, covers about **2.3 million km²**, over a thousand times the land area. Mauritius and Seychelles also jointly manage an area of extended **continental shelf** on the **Mascarene Plateau**.\n\nThe **ocean economy** (or **blue economy**) means using the sea for growth **sustainably**. Its activities include:\n\n| Activity | Examples |\n|---|---|\n| **Fishing and seafood processing** | tuna landed and canned in Port Louis; the **seafood hub** |\n| **Aquaculture** | fish farming in sea cages |\n| **Coastal tourism** | hotels, diving, boat trips, dolphin watching |\n| **Port activities** | Port Louis as a container and transhipment port, ship fuel supply |\n| **Energy** | potential for wave, offshore wind and ocean thermal energy |\n| **Marine research** | new medicines, biotechnology |"
      },
      {
        title: "Threats and protection",
        body: "**Threats to the ocean**:\n\n- **Overfishing**: fish are caught faster than they can reproduce.\n- **Pollution**: plastics, sewage, fertiliser run-off, oil.\n- **Climate change**: warmer water causes **coral bleaching**; more acidic water weakens corals and shells; sea-level rise erodes beaches.\n- **Damage to reefs and mangroves** from anchors, trampling and coastal building.\n\n**Case study: the Wakashio oil spill (2020)**. In July 2020 the bulk carrier **MV Wakashio** ran aground on the reef near **Pointe d'Esny**, in the south-east. In August, about 1 000 tonnes of fuel oil leaked into the lagoon, close to the **Blue Bay Marine Park** and protected wetlands. Volunteers made floating barriers from **sugar cane leaves**, fabric and plastic bottles to hold back the oil. Fishing and tourism in the Mahébourg area suffered.\n\n**Protection**:\n\n- **Marine protected areas** (Blue Bay, Balaclava) and fishing reserves.\n- **Closed seasons** for octopus fishing (also used in Rodrigues).\n- **Mooring buoys** instead of anchors; rules on net sizes.\n- **Mangrove planting** to protect coasts and fish nurseries."
      }
    ],
    facts: [
      {
        name: "EEZ",
        note: "Sea area up to 200 nautical miles from the coast where a state controls resources; Mauritius has about 2.3 million km²."
      },
      {
        name: "Ocean (blue) economy",
        note: "Using the sea for jobs and growth while keeping it healthy."
      },
      {
        name: "Coral bleaching",
        note: "Corals lose their colourful algae when water is too warm, and may die."
      },
      {
        name: "Wakashio (2020)",
        note: "Bulk carrier grounded near Pointe d'Esny; oil spill in the south-east lagoon in August 2020."
      }
    ],
    quiz: [
      {
        q: "How far from the coast does an EEZ extend?",
        options: [
          "12 nautical miles",
          "200 nautical miles",
          "1 000 km",
          "50 km"
        ],
        answer: 1,
        why: "An EEZ extends up to 200 nautical miles."
      },
      {
        q: "Coral bleaching is mainly caused by…",
        options: [
          "sea water that is too warm",
          "too much rain",
          "earthquakes",
          "strong winter winds"
        ],
        answer: 0,
        why: "Warmer water makes corals expel the algae that feed them."
      },
      {
        q: "Where did the Wakashio run aground?",
        options: [
          "Grand Baie",
          "Port Mathurin",
          "Flic en Flac",
          "Near Pointe d'Esny"
        ],
        answer: 3,
        why: "It grounded on the reef near Pointe d'Esny in the south-east."
      },
      {
        q: "Which is an example of aquaculture?",
        options: [
          "Line fishing from a pirogue",
          "Diving tours",
          "Fish farming in sea cages",
          "Container shipping"
        ],
        answer: 2,
        why: "Aquaculture means farming fish or shellfish."
      }
    ],
    written: {
      prompt: "\"The ocean is the future of the Mauritian economy.\" Describe three ocean activities that create jobs and income, explain two threats to the marine environment, and suggest how Mauritius can grow its ocean economy sustainably.",
      outline: "Three activities with detail: fishing and the seafood hub (tuna canning, Port Louis); tourism (hotels, diving, boat trips); port services/transhipment; aquaculture; marine renewable energy. Two threats explained: overfishing, pollution (plastics, oil, e.g. Wakashio 2020), coral bleaching, coastal development. Sustainable growth: marine protected areas, quotas and closed seasons, mooring buoys, mangrove planting, oil spill preparedness, controlled aquaculture, renewable energy. Use of the term EEZ (about 2.3 million km²)."
    },
    cards: [
      [
        "Area of Mauritius' EEZ?",
        "About 2.3 million km²."
      ],
      [
        "Two marine parks in Mauritius?",
        "Blue Bay and Balaclava."
      ],
      [
        "Why plant mangroves?",
        "They protect coasts from erosion and are nurseries for young fish."
      ]
    ]
  },
  {
    id: "democracy",
    grade: 9,
    title: "Democracy, elections and the Constitution",
    summary: "How Mauritius is governed under its Constitution: the separation of powers, how general elections work, and the rights and duties of citizens.",
    sections: [
      {
        title: "The Constitution and separation of powers",
        body: "**Democracy** means government by the people, who choose their leaders in **free and fair elections**.\n\nThe **Constitution** of Mauritius (in force since independence on **12 March 1968**) is the **supreme law**: every other law must agree with it. It protects **fundamental rights**, such as freedom of expression, religion and assembly, protection from discrimination, and the right to life and liberty.\n\n**Separation of powers**:\n\n| Power | Who | Role |\n|---|---|---|\n| **Legislative** | the **National Assembly** | makes laws, approves the budget, questions ministers |\n| **Executive** | the **President** (Head of State), the **Prime Minister** and the **Cabinet** | runs the country, puts laws into action |\n| **Judicial** | the **courts**, led by the **Supreme Court** | interprets laws, settles disputes, protects rights |\n\nThe final court of appeal is the **Judicial Committee of the Privy Council** in London.\n\nSeparating powers prevents any one person or group from having **too much power**. Independent bodies like the **Ombudsman** and the **Electoral Supervisory Commission** add further checks."
      },
      {
        title: "Elections and citizenship",
        body: "**General elections** must be held at least every **five years**.\n\n- Mauritius is divided into **21 constituencies**: **20** on the main island, each electing **3** members, and **Rodrigues**, electing **2**. That gives **62** elected members: 20 × 3 + 2 = 62.\n- Up to **8** more seats go to **\"best losers\"**, so that all communities are fairly represented in the Assembly: a maximum of **70** members.\n- Citizens aged **18** or over who are registered can **vote**. The ballot is **secret**.\n- The President appoints as **Prime Minister** the member who has the support of a **majority** in the National Assembly.\n\nThere are also elections for **municipal**, **village** and **Rodrigues Regional Assembly** councils.\n\n**Rights and duties of citizens**:\n\n- **Rights**: to vote, to speak freely, to a fair trial, to education.\n- **Duties**: to obey the law, pay taxes, respect others' rights, and take part in civic life.\n\nYoung people can take part before 18 through student councils, clubs, volunteering, and by staying informed from reliable news sources."
      }
    ],
    facts: [
      {
        name: "Constitution",
        note: "Supreme law of Mauritius since 12 March 1968; protects fundamental rights."
      },
      {
        name: "Separation of powers",
        note: "Legislative (National Assembly), executive (President, PM, Cabinet), judicial (courts)."
      },
      {
        name: "Elected members",
        note: "20 constituencies × 3 + Rodrigues 2 = 62, plus up to 8 best losers (maximum 70)."
      },
      {
        name: "Voting age",
        note: "18 years; secret ballot; elections at least every five years."
      }
    ],
    quiz: [
      {
        q: "How many members are elected directly in a general election?",
        options: [
          "70",
          "60",
          "21",
          "62"
        ],
        answer: 3,
        why: "20 constituencies × 3 + 2 for Rodrigues = 62."
      },
      {
        q: "Which body makes the laws of Mauritius?",
        options: [
          "The National Assembly",
          "The Supreme Court",
          "The Ombudsman",
          "The police"
        ],
        answer: 0,
        why: "The National Assembly is the legislature."
      },
      {
        q: "What is the purpose of the best loser system?",
        options: [
          "To reward the losing party",
          "To make the Assembly smaller",
          "To ensure all communities are fairly represented",
          "To choose the President"
        ],
        answer: 2,
        why: "Up to 8 seats balance the representation of communities."
      },
      {
        q: "The minimum voting age in Mauritius is…",
        options: [
          "16",
          "18",
          "21",
          "25"
        ],
        answer: 1,
        why: "Registered citizens aged 18 or over may vote."
      }
    ],
    written: {
      prompt: "Explain what is meant by the separation of powers in Mauritius, naming the three powers and who holds each. Then explain why free and fair elections are important in a democracy, and describe two ways a 14-year-old can take part in civic life.",
      outline: "Legislative: National Assembly makes laws. Executive: President, Prime Minister and Cabinet govern and apply laws. Judicial: courts led by the Supreme Court (final appeal: Privy Council) interpret laws. Purpose: prevents abuse of power, checks and balances. Elections: citizens choose and can replace leaders peacefully; secret ballot; regular elections (at least every five years); governments are accountable. Participation: student council, volunteering, clubs, writing to a local councillor, beach clean-ups, informed discussion; learning about elections before voting at 18."
    },
    cards: [
      [
        "The supreme law of Mauritius?",
        "The Constitution."
      ],
      [
        "Number of constituencies?",
        "21 (20 on Mauritius, 1 in Rodrigues)."
      ],
      [
        "Final court of appeal for Mauritius?",
        "The Judicial Committee of the Privy Council."
      ],
      [
        "Maximum size of the National Assembly (elected and best losers)?",
        "70 members."
      ]
    ]
  },
  {
    id: "revision-g9-hg",
    grade: 9,
    title: "End of lower secondary revision",
    summary: "Linking the main history and geography themes of Grades 7 to 9, and practising source, data and extended-writing skills.",
    sections: [
      {
        title: "Key themes and dates",
        body: "**History timeline**:\n\n| Date | Event |\n|---|---|\n| 1598 | Dutch arrive and name the island after Prince Maurice |\n| 1715–1810 | French period: Port Louis founded, Mahé de La Bourdonnais |\n| 1810 | British take the island |\n| 1835 | Slavery abolished in Mauritius |\n| 1834–1920s | Indentured labourers arrive, mainly from India (Aapravasi Ghat) |\n| 1965 | Chagos Archipelago separated |\n| 1968 | Independence, 12 March |\n| 1992 | Republic, 12 March |\n\n**Geography themes**:\n\n- **Physical**: volcanic origin, central plateau, climate and cyclones, coral reefs and lagoons.\n- **Population**: growth, ageing, density, migration, urbanisation.\n- **Economy**: from sugar to textiles, tourism, finance, ICT and the ocean economy; globalisation.\n- **Environment**: sustainable development, SDGs, marine protection, climate change.\n- **Citizenship**: the Constitution, elections, rights and duties."
      },
      {
        title: "Skills for the exam",
        body: "**Using sources** (history):\n\n- **Primary** sources come from the time (a letter, a photo, a law); **secondary** sources are written later (a textbook).\n- Ask: **who** made it, **when**, **why**? Is it **reliable**? Does it show only one point of view?\n\n**Using data** (geography):\n\n- **Describe** a graph with **figures**: *Tourist arrivals rose from 600 000 to 900 000, an increase of 300 000, or 50 %.*\n- **Percentage change** = change ÷ original × 100: 300 000 ÷ 600 000 × 100 = **50 %**.\n- **Population density** = population ÷ area: a district of 250 km² with 150 000 people has 150 000 ÷ 250 = **600 people per km²**.\n- **Grid references**: four figures for a square, six figures for a point (eastings first, then northings: \"along the corridor, then up the stairs\").\n\n**Extended writing** (\"Explain\", \"How far do you agree?\"):\n\n- Use **PEEL** paragraphs: **P**oint, **E**vidence, **E**xplain, **L**ink back to the question.\n- Give **both sides** for \"how far\" questions, then a clear **judgement**.\n- Use precise dates, names and figures."
      }
    ],
    facts: [
      {
        name: "Key dates",
        note: "1835 abolition of slavery; 1965 Chagos separated; 1968 independence; 1992 Republic."
      },
      {
        name: "Primary vs secondary source",
        note: "Primary: from the time studied. Secondary: produced later about it."
      },
      {
        name: "Percentage change",
        note: "Change ÷ original value × 100."
      },
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link: a structure for each paragraph."
      }
    ],
    quiz: [
      {
        q: "In which year was slavery abolished in Mauritius?",
        options: [
          "1810",
          "1835",
          "1968",
          "1715"
        ],
        answer: 1,
        why: "Slavery was abolished in Mauritius in 1835."
      },
      {
        q: "Visitors rise from 400 000 to 500 000. Percentage increase?",
        options: [
          "20 %",
          "100 %",
          "10 %",
          "25 %"
        ],
        answer: 3,
        why: "100 000 ÷ 400 000 × 100 = 25 %."
      },
      {
        q: "A diary written by a sugar estate worker in 1850 is…",
        options: [
          "a primary source",
          "a secondary source",
          "a hypothesis",
          "a map"
        ],
        answer: 0,
        why: "It was produced at the time being studied."
      },
      {
        q: "In a grid reference, you give first…",
        options: [
          "the northing",
          "the height",
          "the easting",
          "the scale"
        ],
        answer: 2,
        why: "Eastings (along) come before northings (up)."
      }
    ],
    written: {
      prompt: "\"Mauritius has changed more since 1968 than in any earlier period of its history.\" How far do you agree? Use evidence from at least two earlier periods and from the period since independence.",
      outline: "Earlier change: Dutch and French settlement, building Port Louis, slavery and the plantation economy; British period, abolition of slavery (1835) and arrival of indentured labourers from 1834, transforming population and society. Since 1968: independence, Republic (1992), stable democracy; economic shift from sugar to EPZ textiles, tourism, finance, ICT; free education; urbanisation and Metro Express; Chagos dispute. PEEL paragraphs with accurate dates and evidence; both sides weighed; clear final judgement."
    },
    cards: [
      [
        "What does PEEL stand for?",
        "Point, Evidence, Explain, Link."
      ],
      [
        "Population density formula?",
        "Population ÷ area."
      ],
      [
        "Where did indentured labourers arrive in Port Louis?",
        "Aapravasi Ghat."
      ]
    ]
  }
];
