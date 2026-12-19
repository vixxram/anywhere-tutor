import type { HsLesson } from "../types";

// Grade 7 history and geo: the full year, one lesson per unit of the year plan, in order.

export const g7HistoryGeo: HsLesson[] = [
  {
    "id": "earth-planet",
    "grade": 7,
    "title": "The Earth: structure, latitude and longitude",
    "summary": "The layers of the Earth, how lines of latitude and longitude locate any place, and how the Earth's movements give us day, night, seasons and time zones.",
    "sections": [
      {
        "title": "Our planet and its layers",
        "body": "The Earth is the third planet from the Sun. It is almost a sphere, about **12 700 km** across, and about **71 %** of its surface is covered by oceans.\n\nIt has layers, like an egg:\n\n| Layer | Description |\n|---|---|\n| **Crust** | thin, rocky outer skin: 5–10 km under oceans, up to about 70 km under mountains |\n| **Mantle** | very hot, partly molten rock that moves slowly |\n| **Outer core** | liquid iron and nickel |\n| **Inner core** | solid iron and nickel, around 5 000 °C or more |\n\n**Two movements:**\n\n- **Rotation**: the Earth spins on its **axis** once every **24 hours**, giving **day and night**.\n- **Revolution**: it travels round the Sun once every **365¼ days** (one year).\n\nThe axis is **tilted** (about 23.5°). This tilt gives us **seasons**: when the southern hemisphere leans towards the Sun (around December) it is summer in Mauritius."
      },
      {
        "title": "Latitude and longitude",
        "body": "**Lines of latitude** run east–west around the globe and measure how far **north or south** of the **Equator (0°)** a place is, up to 90° at the poles.\n\nImportant lines: the **Tropic of Cancer** (23.5° N), the **Tropic of Capricorn** (23.5° S), the **Arctic** and **Antarctic Circles**.\n\n**Lines of longitude** (meridians) run from pole to pole and measure how far **east or west** of the **Prime Meridian (0°)** through Greenwich, London, a place is, up to 180°.\n\nA place's position is given as **latitude, longitude**. **Mauritius** lies at about **20° S, 57.5° E**: in the southern hemisphere, just north of the Tropic of Capricorn, so it is **tropical**.\n\nOn a map, latitude and longitude form a **grid**. Each degree is split into 60 **minutes** (′) for more precise positions."
      },
      {
        "title": "Time zones",
        "body": "The Earth turns 360° in 24 hours, so it turns **15° every hour** (360 ÷ 24 = 15).\n\nPlaces **east** of Greenwich see the Sun earlier, so their clocks are **ahead**. Places west are **behind**.\n\n**Example:** a place at 60° E is 60 ÷ 15 = **4 hours ahead** of Greenwich (GMT). Mauritius uses **GMT + 4**. When it is 8:00 am in London (on GMT), it is **12:00 noon** in Port Louis.\n\nCountries adjust time zones to their borders, so the lines on a time-zone map are not straight. The **International Date Line**, near 180°, is where the date changes."
      },
      {
        "title": "Continents, oceans and Mauritius on the map",
        "body": "The Earth's surface is divided into **seven continents** (Africa, Asia, Europe, North America, South America, Australia/Oceania and Antarctica) and **five oceans** (Pacific, Atlantic, **Indian**, Southern and Arctic). The Pacific is the largest ocean.\n\n**Where is Mauritius?**\n\n- In the **south-west Indian Ocean**, in the **southern hemisphere** and the **eastern hemisphere**.\n- About **800 km east of Madagascar** and roughly 2 000 km from the coast of mainland Africa.\n- Part of the **Mascarene Islands** with **Réunion** (to the south-west) and **Rodrigues** (to the east). Rodrigues is part of the Republic of Mauritius.\n- The island is **volcanic**: it was built by volcanic eruptions millions of years ago, which is why it has a central plateau, old crater lakes such as **Grand Bassin** and **Trou aux Cerfs**, and dark basalt rock.\n\n**Hemispheres:** the **Equator** splits the Earth into the northern and southern hemispheres; the **Prime Meridian** and the 180° line split it into the eastern and western hemispheres.\n\n**Seasons and day length in Mauritius:** because of the tilt, in **December** the Sun is high in the sky at noon and days are longer (summer); in **June** the Sun is lower and days are shorter (winter). Near the Equator, day length hardly changes; near the poles it changes enormously, with 24-hour daylight in summer.\n\n**Using a globe and an atlas:** a **globe** is the most accurate model of the Earth's shape. A flat **world map** always stretches some areas: on many maps, Greenland looks as big as Africa, but Africa is really about 14 times larger. The atlas **index** gives places with their latitude and longitude so you can find them."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Time from longitude.** A city is at 45° E. How far ahead of Greenwich is its sun time?\n\n- The Earth turns 15° each hour.\n- 45 ÷ 15 = **3 hours ahead**.\n- When it is noon at Greenwich, it is **3:00 pm** there.\n\n**Example 2: West of Greenwich.** Rio de Janeiro is at about 45° W. 45 ÷ 15 = 3, and it is **west**, so its sun time is **3 hours behind** Greenwich.\n\n**Example 3: Mauritius and London.** A cricket match in London starts at 10:00 am GMT. Mauritius is GMT + 4, so it starts at 10 + 4 = **2:00 pm** in Mauritius.\n\n(When the UK uses summer time, GMT + 1, the gap is only 3 hours. Always check.)\n\n**Example 4: Comparing two places.** Mauritius uses GMT + 4 and India uses GMT + 5½. When it is 9:00 am in Port Louis, it is **10:30 am** in New Delhi.\n\n**Example 5: Reading a position.** A ship's position is 20° S, 57° E. Model answer: *It is 20° south of the Equator, in the southern hemisphere, and 57° east of the Prime Meridian, in the eastern hemisphere. This is very close to Mauritius.*\n\n**Example 6: Why 57.5° E but GMT + 4?** 57.5 ÷ 15 ≈ 3.8 hours. Countries round to a convenient whole or half hour for their **time zone**, so Mauritius uses GMT + 4."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up latitude and longitude.** Latitude lines are like the rungs of a **ladder** (flat, east–west); longitude lines run from pole to pole.\n- **Forgetting N/S or E/W.** \"20°\" alone is not a position; write **20° S**.\n- **Adding hours for places west of Greenwich.** East = **ahead** (add); west = **behind** (subtract).\n- **Saying seasons happen because the Earth is closer to the Sun.** Seasons are caused by the **tilt** of the axis.\n- **Mixing up rotation and revolution.** Rotation = spinning (day and night); revolution = orbit (one year).\n- **Saying the outer core is solid.** The **outer** core is liquid; the **inner** core is solid."
      }
    ],
    "facts": [
      {
        "name": "Latitude",
        "note": "Distance north or south of the Equator (0°), up to 90° at the poles."
      },
      {
        "name": "Longitude",
        "note": "Distance east or west of the Prime Meridian through Greenwich (0°), up to 180°."
      },
      {
        "name": "Position of Mauritius",
        "note": "About 20° S, 57.5° E, just north of the Tropic of Capricorn; time zone GMT + 4."
      },
      {
        "name": "Time and longitude",
        "note": "The Earth turns 15° per hour; each 15° east is one hour ahead."
      },
      {
        "name": "Layers of the Earth",
        "note": "Crust, mantle, outer core (liquid), inner core (solid)."
      },
      {
        "name": "Rotation and revolution",
        "note": "Rotation: one spin on the axis every 24 hours (day and night). Revolution: one orbit of the Sun every 365¼ days."
      },
      {
        "name": "Mascarene Islands",
        "note": "Mauritius, Réunion and Rodrigues, in the south-west Indian Ocean; Mauritius is volcanic, about 800 km east of Madagascar."
      },
      {
        "name": "Seasons",
        "note": "Caused by the tilt of the Earth's axis (about 23.5°); December is summer in the southern hemisphere."
      }
    ],
    "quiz": [
      {
        "q": "What is the latitude of the Equator?",
        "options": [
          "90°",
          "0°",
          "23.5°",
          "180°"
        ],
        "answer": 1,
        "why": "The Equator is the starting line for latitude: 0°."
      },
      {
        "q": "Which movement of the Earth causes day and night?",
        "options": [
          "Revolution round the Sun",
          "The tilt of the axis",
          "Rotation on its axis",
          "The Moon's orbit"
        ],
        "answer": 2,
        "why": "As the Earth spins once in 24 hours, each side faces the Sun and then turns away."
      },
      {
        "q": "A city is at 30° E. How many hours ahead of Greenwich is its sun time?",
        "options": [
          "2 hours",
          "3 hours",
          "30 hours",
          "1 hour"
        ],
        "answer": 0,
        "why": "30 ÷ 15 = 2 hours ahead."
      },
      {
        "q": "Which layer of the Earth is liquid?",
        "options": [
          "Crust",
          "Inner core",
          "Lithosphere",
          "Outer core"
        ],
        "answer": 3,
        "why": "The outer core is liquid iron and nickel; the inner core is solid."
      },
      {
        "q": "A town is at 75° E. How many hours ahead of Greenwich is its sun time?",
        "options": [
          "5 hours",
          "7.5 hours",
          "15 hours",
          "75 hours"
        ],
        "answer": 0,
        "why": "75 ÷ 15 = 5 hours ahead, because it is east."
      },
      {
        "q": "Which ocean surrounds Mauritius?",
        "options": [
          "Atlantic Ocean",
          "Indian Ocean",
          "Pacific Ocean",
          "Arctic Ocean"
        ],
        "answer": 1,
        "why": "Mauritius lies in the south-west Indian Ocean."
      },
      {
        "q": "Which island is NOT one of the Mascarene Islands?",
        "options": [
          "Réunion",
          "Rodrigues",
          "Madagascar",
          "Mauritius"
        ],
        "answer": 2,
        "why": "The Mascarenes are Mauritius, Réunion and Rodrigues; Madagascar is a much larger island to the west."
      },
      {
        "q": "It is 6:00 pm in Mauritius (GMT + 4). What time is it at Greenwich (GMT)?",
        "options": [
          "10:00 pm",
          "6:00 pm",
          "4:00 pm",
          "2:00 pm"
        ],
        "answer": 3,
        "why": "Greenwich is 4 hours behind, so 6 − 4 = 2:00 pm."
      },
      {
        "q": "What causes the seasons?",
        "options": [
          "The tilt of the Earth's axis",
          "The Earth's distance from the Moon",
          "The rotation of the Earth",
          "Clouds blocking the Sun"
        ],
        "answer": 0,
        "why": "The tilt makes each hemisphere lean towards the Sun for part of the year."
      },
      {
        "q": "Which line divides the Earth into northern and southern hemispheres?",
        "options": [
          "The Prime Meridian",
          "The Equator",
          "The Tropic of Capricorn",
          "The International Date Line"
        ],
        "answer": 1,
        "why": "The Equator is 0° latitude, halfway between the poles."
      }
    ],
    "written": {
      "prompt": "(a) Give the approximate latitude and longitude of Mauritius and explain what each number tells us. (b) Explain why it is summer in Mauritius in December but winter in Europe. (c) A football match starts at 3:00 pm in London (GMT). What time is it in Mauritius? Show your working.",
      "outline": "(a) About 20° S: 20° south of the Equator, southern hemisphere (1); about 57.5° E: east of the Prime Meridian at Greenwich (1). (b) The Earth's axis is tilted (1); in December the southern hemisphere leans towards the Sun, getting more direct sunlight and longer days (1), while the northern hemisphere leans away (1). (c) Mauritius is GMT + 4, so 3:00 pm + 4 h = 7:00 pm (2)."
    },
    "cards": [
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
      ],
      [
        "Name the Mascarene Islands.",
        "Mauritius, Réunion and Rodrigues."
      ],
      [
        "East of Greenwich: clocks ahead or behind?",
        "Ahead."
      ],
      [
        "How was Mauritius formed?",
        "By volcanic eruptions millions of years ago."
      ],
      [
        "Rotation vs revolution?",
        "Rotation: spin, 24 h. Revolution: orbit, one year."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the four layers of the Earth from the outside in, and say which one is liquid. (b) Name the line at 0° latitude and the line at 0° longitude.",
        "outline": "(a) Crust, mantle, outer core, inner core in the right order (2; 1 if one out of place); outer core is liquid (1). (b) Equator (1); Prime Meridian / Greenwich Meridian (1). Total 5."
      },
      {
        "prompt": "Leena lives in Mauritius (GMT + 4). Her cousin lives in Toronto, Canada, at about 79° W, which uses GMT − 5 in winter. (a) Explain why Toronto's clocks are behind Greenwich. (b) Leena wants to call at 8:00 pm Mauritius time. What time is it in Toronto? Show your working. (c) Is that a good time to call? Explain. (d) Explain why Toronto is cold in January while Mauritius is hot.",
        "outline": "(a) Toronto is west of the Prime Meridian (1); the Sun reaches it later, so its time is behind (1). (b) Difference = 4 + 5 = 9 hours (1); 8:00 pm − 9 h = 11:00 am in Toronto (1), same day (1). (c) Yes: late morning, people are awake (1). (d) In January the southern hemisphere leans towards the Sun / Sun high, longer days in Mauritius (1); northern hemisphere leans away, so Toronto has low Sun and short days = winter (1); seasons caused by tilt (1). Total 9."
      }
    ]
  },
  {
    "id": "weather-cyclones",
    "grade": 7,
    "title": "Weather, climate and cyclones",
    "summary": "The difference between weather and climate, how tropical cyclones form, and the Mauritian warning system.",
    "sections": [
      {
        "title": "Weather and climate",
        "body": "**Weather** is the condition of the air at a place on a given day: temperature, rainfall, wind, cloud, sunshine and humidity. It can change from hour to hour. **Climate** is the **average** weather of a place, worked out over at least **30 years**. \"It rained in Curepipe this morning\" is weather; \"Curepipe is cool and wet\" is climate.\n\nWeather is measured with instruments, often kept in a white, slatted box called a **Stevenson screen** so the Sun does not heat the thermometers directly:\n\n| Instrument | Measures | Unit |\n|---|---|---|\n| **Thermometer** (maximum–minimum) | temperature | °C |\n| **Rain gauge** | rainfall | mm |\n| **Barometer** | air pressure | hectopascals (hPa) or millibars |\n| **Anemometer** | wind speed | km/h |\n| **Wind vane** | wind direction | compass points |\n| **Hygrometer** | humidity (moisture in the air) | % |\n\nA wind is named after the direction it comes **from**: a south-east wind blows from the south-east.\n\nIn Mauritius, the **Mauritius Meteorological Services** at Vacoas forecasts the weather and issues warnings."
      },
      {
        "title": "Tropical cyclones",
        "body": "A **tropical cyclone** is a huge spinning storm of very low pressure, hundreds of kilometres across. It forms over **warm oceans (above about 26.5 °C)** in summer.\n\n**How it forms:**\n\n1. The sun heats the ocean; warm, moist air **rises** quickly.\n2. The rising air **cools** and its water vapour **condenses** into tall clouds, releasing heat that makes the air rise even faster.\n3. More air rushes in at the surface to replace it, and the Earth's rotation makes the whole system **spin**. In the southern hemisphere cyclones spin **clockwise**.\n4. The calm, clear centre is the **eye**; around it the **eye wall** has the strongest winds and heaviest rain.\n5. Over land or cold water the cyclone loses its supply of warm, moist air and **weakens**.\n\n**Dangers:** very strong gusts that damage roofs, trees and power lines; torrential rain and **flash floods**; landslides; and **storm surges** (the sea pushed onto low coasts).\n\nThe cyclone season in Mauritius is roughly **November to April**, with most cyclones from **January to March**. Cyclone **Carol** in **1960** caused enormous destruction and led to stronger, concrete houses being built.\n\nMauritius uses **cyclone warning classes I to IV**. Class I is the early warning; Class III and IV mean very dangerous winds are expected soon or are already happening: stay indoors. **Preparation**: store water, food, torches and batteries; secure loose objects; follow official bulletins on radio and television."
      },
      {
        "title": "The climate of Mauritius",
        "body": "Mauritius has a **tropical maritime climate**: warm all year, with the ocean keeping temperatures mild.\n\n**Two seasons:**\n\n| | Summer | Winter |\n|---|---|---|\n| Months | about November to April | about May to October |\n| Temperature | hot and humid | cooler and drier |\n| Rain | most rain; cyclone season | less rain, especially in the west |\n\n**The south-east trade winds** blow for most of the year from the south-east, off the ocean, carrying moisture.\n\n**Relief rainfall** explains why rain is so uneven:\n\n1. Moist air from the ocean meets the **east coast** and is forced **up** over the central plateau.\n2. As it rises it **cools**, the water vapour **condenses** into clouds, and rain falls on the **windward** (east) side and the plateau.\n3. The air sinks down the other side to the **west coast**, warming and drying. This **leeward** side lies in a **rain shadow**.\n\nSo the **central plateau** (Curepipe, Vacoas) is cool and very wet, and receives several times more rain than the dry, sunny **west coast** (Flic en Flac, Tamarin). Temperature also falls with **height**: the plateau, around 500–600 m above sea level, is several degrees cooler than the coast.\n\n**Other hazards:** heavy rain can cause flash floods in towns, and dry winters can lower the water in reservoirs."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Reading climate data.** These made-up figures are for a coastal weather station:\n\n| Month | Jan | Apr | Jul | Oct |\n|---|---|---|---|---|\n| Mean temperature (°C) | 27 | 25 | 21 | 23 |\n| Rainfall (mm) | 240 | 150 | 60 | 50 |\n\n- Hottest month shown: **January (27 °C)**.\n- **Temperature range** = highest − lowest = 27 − 21 = **6 °C**.\n- Total rainfall of the four months = 240 + 150 + 60 + 50 = **500 mm**.\n- Mean temperature of the four months = (27 + 25 + 21 + 23) ÷ 4 = 96 ÷ 4 = **24 °C**.\n- Pattern: hottest and wettest in summer (January), cooler and drier in winter (July).\n\n**Example 2: Explain the rain shadow.** \"Why is Tamarin drier than Curepipe?\" Model answer: *The south-east trade winds bring moist air from the ocean. It rises over the central plateau, cools and condenses, so rain falls around Curepipe. By the time the air sinks to the west coast at Tamarin it has lost most of its moisture and is warming, so little rain falls there.*\n\n**Example 3: Cyclone or not?** A storm forms over sea at 24 °C in July. Is it likely to become a cyclone? **No**: the water is below about 26.5 °C and it is winter, so there is not enough warm, moist air.\n\n**Example 4: Wind naming.** The wind vane points to the south-east, showing the wind comes from the south-east. It is a **south-east wind**: the trade wind."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using \"weather\" and \"climate\" as if they mean the same.** Weather is today; climate is the 30-year average.\n- **Naming winds by where they blow to.** Winds are named after where they come **from**.\n- **Saying cyclones spin anticlockwise in Mauritius.** In the southern hemisphere they spin **clockwise**.\n- **Thinking the eye is the most dangerous part.** The eye is calm; the strongest winds are in the eye wall. When the eye passes, the wind returns from the opposite direction, so stay inside.\n- **Forgetting the \"cooling and condensing\" step** when explaining rain.\n- **Saying a barometer measures rain.** A barometer measures air pressure; a rain gauge measures rain."
      }
    ],
    "facts": [
      {
        "name": "Weather vs climate",
        "note": "Weather is day to day; climate is the average over about 30 years."
      },
      {
        "name": "Cyclone formation",
        "note": "Over warm oceans above about 26.5 °C; spins clockwise in the southern hemisphere."
      },
      {
        "name": "Cyclone warnings in Mauritius",
        "note": "Classes I to IV, issued by the Mauritius Meteorological Services."
      },
      {
        "name": "Seasons of Mauritius",
        "note": "Summer about November–April (hot, humid, wet, cyclones); winter about May–October (cooler, drier)."
      },
      {
        "name": "Relief rainfall",
        "note": "Moist trade-wind air rises over the plateau, cools and condenses, giving rain on the windward east and plateau; the west lies in a rain shadow."
      },
      {
        "name": "Weather instruments",
        "note": "Thermometer (temperature), rain gauge (rain), barometer (pressure), anemometer (wind speed), wind vane (wind direction), hygrometer (humidity)."
      },
      {
        "name": "Cyclone Carol",
        "note": "A very destructive cyclone that struck Mauritius in 1960."
      }
    ],
    "quiz": [
      {
        "q": "Which instrument measures air pressure?",
        "options": [
          "Thermometer",
          "Barometer",
          "Rain gauge",
          "Anemometer"
        ],
        "answer": 1,
        "why": "A barometer measures air pressure."
      },
      {
        "q": "Cyclones form over:",
        "options": [
          "cold oceans",
          "deserts",
          "warm oceans",
          "mountains"
        ],
        "answer": 2,
        "why": "They need warm ocean water."
      },
      {
        "q": "The calm centre of a cyclone is the:",
        "options": [
          "eye",
          "wall",
          "tail",
          "core"
        ],
        "answer": 0,
        "why": "The eye is calm and clear."
      },
      {
        "q": "Climate is the average weather over about:",
        "options": [
          "1 week",
          "1 year",
          "30 years",
          "1000 years"
        ],
        "answer": 2,
        "why": "Climate uses long-term averages."
      },
      {
        "q": "Why is the west coast of Mauritius drier than the central plateau?",
        "options": [
          "It is closer to the Equator",
          "It has no rivers",
          "It is in a rain shadow on the leeward side",
          "The sea there is colder"
        ],
        "answer": 2,
        "why": "Air loses its moisture rising over the plateau and sinks dry on the west."
      },
      {
        "q": "From which direction do the trade winds usually blow over Mauritius?",
        "options": [
          "North-west",
          "North",
          "West",
          "South-east"
        ],
        "answer": 3,
        "why": "The south-east trade winds blow off the ocean for most of the year."
      },
      {
        "q": "Which instrument measures humidity?",
        "options": [
          "Hygrometer",
          "Anemometer",
          "Barometer",
          "Rain gauge"
        ],
        "answer": 0,
        "why": "A hygrometer measures the moisture in the air."
      },
      {
        "q": "The mean temperatures of four months are 26, 24, 20 and 22 °C. What is the mean?",
        "options": [
          "92 °C",
          "23 °C",
          "6 °C",
          "24 °C"
        ],
        "answer": 1,
        "why": "26 + 24 + 20 + 22 = 92; 92 ÷ 4 = 23 °C."
      },
      {
        "q": "Why does a cyclone weaken when it moves over land?",
        "options": [
          "The land pushes it back",
          "The eye fills with rain",
          "It loses its supply of warm, moist air",
          "It starts spinning the other way"
        ],
        "answer": 2,
        "why": "Warm ocean water is its fuel; without it the storm dies down."
      },
      {
        "q": "When are cyclones most common in Mauritius?",
        "options": [
          "June to August",
          "September to October",
          "All months equally",
          "January to March"
        ],
        "answer": 3,
        "why": "The peak of the summer cyclone season is January to March."
      }
    ],
    "written": {
      "prompt": "Write a family cyclone plan for Mauritius: what to prepare before the season, what to do at each stage of warning, and after the cyclone.",
      "outline": "Before: supplies (water, food, torch, batteries, medicine, radio), secure objects, check drains. During warnings: follow bulletins, stay indoors at class III/IV, keep away from windows. After: wait for all-clear, avoid fallen lines and flooded areas."
    },
    "cards": [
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
      ],
      [
        "What is a rain shadow?",
        "A dry area on the leeward side of high ground."
      ],
      [
        "Two seasons of Mauritius?",
        "Summer (about Nov–Apr) and winter (about May–Oct)."
      ],
      [
        "Where are the strongest winds in a cyclone?",
        "In the eye wall, around the eye."
      ],
      [
        "A wind is named after…?",
        "The direction it blows from."
      ],
      [
        "What is a storm surge?",
        "The sea pushed onto low coasts by a storm's winds and low pressure."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two differences between weather and climate. (b) Name the instrument used to measure: (i) wind speed, (ii) rainfall, (iii) air pressure.",
        "outline": "(a) Weather is day to day / climate is the average (1); weather over hours or days / climate over about 30 years (1). (b)(i) anemometer (1); (ii) rain gauge (1); (iii) barometer (1). Total 5."
      },
      {
        "prompt": "Explain, step by step, how a tropical cyclone forms and why it is dangerous for Mauritius. Then explain why the central plateau receives more rain than the west coast in normal weather. Use the words: condense, low pressure, eye, trade winds, leeward.",
        "outline": "Cyclone: warm ocean above about 26.5 °C (1); warm moist air rises, creating low pressure (1); air cools and condenses, forming tall clouds and releasing heat (1); air rushes in and the Earth's rotation makes it spin, clockwise in the southern hemisphere (1); calm eye with strongest winds in the eye wall (1). Dangers, any two: wind damage, flooding, landslides, storm surge (2). Rainfall: south-east trade winds bring moist air (1); forced up over the plateau, cools, condenses, rains (1); west is leeward, in the rain shadow, air sinking and drier (1). Total 10."
      }
    ]
  },
  {
    "id": "rivers-coasts",
    "grade": 7,
    "title": "Rivers and coasts of Mauritius",
    "summary": "How rivers flow from source to mouth and shape the land, how the sea shapes the coast, and how Mauritius uses and protects its rivers and beaches.",
    "sections": [
      {
        "title": "Rivers from source to mouth",
        "body": "A river starts at its **source**, often in high, rainy ground, and ends at its **mouth**, where it meets the sea. Smaller streams that join it are **tributaries**. The area of land drained by a river is its **drainage basin**; the high ground between two basins is the **watershed**.\n\nIn Mauritius most rivers start on the wet **central plateau** and flow outwards to the sea in all directions, like the spokes of a wheel. They are short and fast. The **Grand River South East** is the longest river, flowing to the east coast.\n\n**What rivers do:**\n\n- **Erosion**: wearing away rock and soil, especially in the steep upper course. This makes **V-shaped valleys** and **gorges**, such as the Black River Gorges.\n- **Transport**: carrying stones, sand and mud downstream.\n- **Deposition**: dropping material where the river slows, near the mouth.\n\nWhere a river flows over hard rock onto softer rock it can make a **waterfall**: Chamarel Falls, Tamarind Falls and Rochester Falls are well known."
      },
      {
        "title": "The coast",
        "body": "Waves shape the coast in two ways:\n\n- **Erosion**: waves smash into rock (**hydraulic action**) and grind it with sand and pebbles (**abrasion**). This forms **cliffs**, **headlands** and **bays**.\n- **Deposition**: in calm water, waves drop sand to form **beaches**.\n\nMost of the Mauritian coast is protected by a **coral reef**, so the lagoon inside it is calm and sandy beaches form, as at **Belle Mare** and **Flic en Flac**. Along parts of the **south coast** there is little or no reef, so big waves reach the shore and there are **cliffs** and blowholes, as at **Gris Gris** and **Le Souffleur**.\n\n**Problems:** many beaches are **eroding**. Causes include stronger storms, **rising sea level**, damage to the reef and buildings placed too close to the shore. Solutions include planting coastal vegetation, protecting the reef, rebuilding beaches with sand and keeping new buildings back from the high-water line."
      },
      {
        "title": "Using rivers wisely",
        "body": "Rivers and reservoirs supply **drinking water**, water for **irrigation** of sugar cane and vegetables, and a little **hydroelectric** power. Reservoirs such as **Mare aux Vacoas**, **Midlands** and **La Ferme** store rain from the wet season for the dry months.\n\nRivers can be harmed by **litter**, farm chemicals and waste water. In heavy rain, rivers and drains can overflow and cause **flash floods**, so never cross a flooded road or river.\n\n**Protecting rivers:** keep a strip of trees and plants along the banks (it holds the soil and filters run-off), do not throw rubbish into drains or rivers, use farm chemicals carefully, and treat waste water before it is released.\n\n**Saving water** matters too: in a dry winter the reservoirs can fall low and supply may be cut to a few hours a day in some areas. Store water safely in covered containers so mosquitoes cannot breed."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Describe a river's journey (model answer).**\n\n*The river begins at its **source** on the wet central plateau, where rainfall is heavy. In its upper course it flows quickly down steep slopes, so **erosion** is strong and it cuts a **V-shaped valley**. Several **tributaries** join it, so it carries more water. Lower down, the land is flatter and the river slows, so it **deposits** sand and mud. It reaches the sea at its **mouth**, where a gap in the reef may form because fresh, muddy water stops coral growing.*\n\nWhy it scores well: it follows the river **in order**, uses **key words in bold** correctly and gives **reasons** (\"so\", \"because\").\n\n**Example 2: Reading a map scale.** On a 1 : 25 000 map, a river is 12 cm long. Real length = 12 × 25 000 = 300 000 cm = **3 km**.\n\n**Example 3: Matching coast to process.**\n\n| Feature | Process | Place |\n|---|---|---|\n| Cliffs and blowholes | erosion by big waves (hydraulic action, abrasion) | Gris Gris, Le Souffleur |\n| Sandy beach | deposition in calm water | Belle Mare, Flic en Flac |\n\n**Example 4: Suggest solutions.** \"A hotel beach is losing sand.\" Answer: protect the **reef** (it breaks the waves), plant **coastal vegetation** whose roots hold the sand, avoid building **walls** that reflect waves and wash sand away, and keep new buildings **set back** from the shore."
      },
      {
        "title": "Key vocabulary",
        "body": "| Word | Meaning |\n|---|---|\n| **Source** | where a river begins |\n| **Mouth** | where a river meets the sea |\n| **Tributary** | a smaller stream that joins a larger river |\n| **Confluence** | the point where two rivers meet |\n| **Drainage basin** | the area of land drained by a river and its tributaries |\n| **Watershed** | the high ground that separates two drainage basins |\n| **Erosion** | the wearing away of rock and soil |\n| **Transport** | the carrying of material by water or waves |\n| **Deposition** | the dropping of material when water slows down |\n| **Hydraulic action** | the force of water forcing air into cracks and breaking rock |\n| **Abrasion** | rock worn away by sand and stones being thrown against it |\n| **Headland** | hard rock that sticks out into the sea |\n| **Bay** | a curved inlet where softer rock has been worn back |\n| **Run-off** | rainwater that flows over the ground into rivers |\n\n**The pattern of Mauritian rivers:** because they flow out from the central plateau in all directions, the pattern is called **radial drainage**, like the spokes of a bicycle wheel.\n\n**The water cycle links it all:** water **evaporates** from the ocean, **condenses** into clouds, falls as **rain** on the plateau, flows as run-off and in rivers back to the sea, or soaks into the ground as **groundwater**, which is pumped up from boreholes for drinking water."
      },
      {
        "title": "Common mistakes",
        "body": "- **Confusing source and mouth.** The source is the start (high up); the mouth is the end (at the sea).\n- **Saying rivers flow from the coast to the plateau.** Water flows **downhill**, from the plateau outwards.\n- **Mixing up erosion and deposition.** Erosion wears away; deposition drops material.\n- **Giving only causes, or only solutions,** when the question asks for both.\n- **Writing \"the sea erodes\"** without saying how: name **hydraulic action** or **abrasion**.\n- **Forgetting the scale conversion**: 100 000 cm = 1 km."
      }
    ],
    "facts": [
      {
        "name": "River words",
        "note": "Source (start), mouth (end), tributary (stream joining), drainage basin (area drained), watershed (high land between basins)."
      },
      {
        "name": "Rivers of Mauritius",
        "note": "Short and fast, flowing outwards from the central plateau; the longest is the Grand River South East."
      },
      {
        "name": "Coastal erosion",
        "note": "Hydraulic action and abrasion by waves form cliffs, headlands and bays."
      },
      {
        "name": "Reef and coast",
        "note": "The reef protects calm lagoons and beaches; where it is missing, as on parts of the south coast, waves form cliffs."
      },
      {
        "name": "Radial drainage",
        "note": "Rivers flowing outwards in all directions from high ground, like spokes of a wheel, as in Mauritius."
      },
      {
        "name": "Confluence",
        "note": "The point where two rivers or streams meet."
      },
      {
        "name": "Waterfalls of Mauritius",
        "note": "Examples include Chamarel Falls, Tamarind Falls and Rochester Falls."
      }
    ],
    "quiz": [
      {
        "q": "A small stream that joins a larger river is called a…",
        "options": [
          "mouth",
          "source",
          "watershed",
          "tributary"
        ],
        "answer": 3,
        "why": "A tributary flows into a bigger river."
      },
      {
        "q": "Why do most Mauritian rivers flow outwards in all directions?",
        "options": [
          "They begin on the high central plateau",
          "The sea pushes them",
          "They are all canals",
          "The wind blows them"
        ],
        "answer": 0,
        "why": "Water flows downhill from the high centre of the island to the coast."
      },
      {
        "q": "Why are there cliffs at Gris Gris rather than a calm lagoon?",
        "options": [
          "It never rains there",
          "There is no sand in the south",
          "There is little reef, so big waves hit the shore",
          "It is a river mouth"
        ],
        "answer": 2,
        "why": "Without a reef to break them, strong waves erode the coast into cliffs."
      },
      {
        "q": "Which process drops sand to build a beach?",
        "options": [
          "Erosion",
          "Deposition",
          "Abrasion",
          "Hydraulic action"
        ],
        "answer": 1,
        "why": "In calm water, waves lose energy and deposit sand."
      },
      {
        "q": "The pattern of Mauritian rivers flowing out from the plateau is called…",
        "options": [
          "radial drainage",
          "a delta",
          "a meander",
          "a watershed"
        ],
        "answer": 0,
        "why": "Radial means spreading out from a centre, like spokes."
      },
      {
        "q": "On a 1 : 50 000 map, a river is 8 cm long. How long is it really?",
        "options": [
          "40 km",
          "4 km",
          "400 m",
          "8 km"
        ],
        "answer": 1,
        "why": "8 × 50 000 = 400 000 cm = 4 km."
      },
      {
        "q": "Where two rivers meet is called a…",
        "options": [
          "source",
          "mouth",
          "confluence",
          "watershed"
        ],
        "answer": 2,
        "why": "A confluence is a meeting point of rivers."
      },
      {
        "q": "Which process happens mostly in the steep upper course of a river?",
        "options": [
          "Deposition",
          "Evaporation",
          "Condensation",
          "Erosion"
        ],
        "answer": 3,
        "why": "Fast-flowing water on steep slopes wears away rock and cuts V-shaped valleys."
      },
      {
        "q": "Why do trees along river banks help protect rivers?",
        "options": [
          "Their roots hold the soil and filter run-off",
          "They stop rain falling",
          "They make the river flow uphill",
          "They add salt to the water"
        ],
        "answer": 0,
        "why": "Roots stop soil washing in and filter chemicals from run-off."
      },
      {
        "q": "Waves throwing sand and pebbles against a cliff is called…",
        "options": [
          "deposition",
          "abrasion",
          "transport",
          "evaporation"
        ],
        "answer": 1,
        "why": "Abrasion grinds rock away using the material the waves carry."
      }
    ],
    "written": {
      "prompt": "(a) Describe the journey of a river in Mauritius from its source to its mouth, using at least four key words. (b) Many beaches in Mauritius are getting narrower. Give two causes and suggest two ways to protect them.",
      "outline": "(a) Source on the wet central plateau (1); flows fast downhill, eroding a V-shaped valley or gorge, possibly over a waterfall (1); joined by tributaries (1); slows near the coast and deposits sediment, reaching the sea at its mouth (1). (b) Causes, any two: rising sea level, stronger storms/cyclones, damaged reef, buildings too close to the shore, removing beach vegetation (2). Protection, any two: protect/restore the reef, plant coastal vegetation, build back from the shore, replenish sand, avoid trampling dunes (2)."
    },
    "cards": [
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
      ],
      [
        "What is a confluence?",
        "Where two rivers meet."
      ],
      [
        "What is radial drainage?",
        "Rivers flowing outwards from high ground in all directions."
      ],
      [
        "What is run-off?",
        "Rainwater flowing over the ground into rivers."
      ],
      [
        "What is a headland?",
        "Hard rock sticking out into the sea."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Define: tributary, drainage basin, deposition. (b) Name one Mauritian waterfall and one reservoir.",
        "outline": "(a) Tributary: smaller stream joining a larger river (1); drainage basin: area of land drained by a river (1); deposition: dropping of material when water slows (1). (b) Waterfall: Chamarel, Tamarind or Rochester Falls (1); reservoir: Mare aux Vacoas, Midlands or La Ferme (1). Total 5."
      },
      {
        "prompt": "Compare the coast at Gris Gris with the coast at Belle Mare. (a) Describe the main features of each. (b) Explain, using the processes of erosion and deposition, why they are so different. (c) Many Mauritian beaches are getting narrower. Evaluate two possible solutions, giving one advantage and one disadvantage of each.",
        "outline": "(a) Gris Gris: cliffs, rough waves, little or no lagoon (1); Belle Mare: wide sandy beach, calm lagoon (1). (b) Gris Gris has no protective reef, so big waves erode by hydraulic action and abrasion (2); Belle Mare is protected by the reef, so waves are gentle and deposit sand (2). (c) For each of two solutions, e.g. replanting coastal vegetation, protecting the reef, beach nourishment, set-back rules, sea walls (1 each = 2); advantage and disadvantage for each (1 each = 4), e.g. sea wall protects buildings but reflects waves and removes sand; sand nourishment is quick but must be repeated and is costly. Total 12."
      }
    ]
  },
  {
    "id": "reefs-lagoons",
    "grade": 7,
    "title": "Coral reefs and lagoons",
    "summary": "How coral reefs form and grow, why lagoons matter to Mauritius, the threats they face and how they are protected.",
    "sections": [
      {
        "title": "How coral reefs form",
        "body": "Coral looks like rock but is made by tiny animals called **coral polyps**. Each polyp builds a hard skeleton of **limestone** (calcium carbonate). Over thousands of years millions of skeletons build up into a **reef**.\n\nInside the polyps live tiny **algae**. The algae use sunlight to make food and share it with the coral, and give coral its colours.\n\n**Corals need:**\n\n- **warm** water, roughly 18–30 °C\n- **clear, shallow** water so sunlight reaches the algae\n- **salty**, clean water (fresh water and mud kill them)\n\nThat is why reefs grow in tropical seas, and why there are **gaps (passes)** in the reef where rivers bring fresh water and mud to the sea.\n\nMauritius is almost completely surrounded by a **fringing reef** close to the shore. Between the reef and the beach lies the **lagoon**: shallow, calm, sheltered water."
      },
      {
        "title": "Why reefs and lagoons matter",
        "body": "- **Coast protection**: the reef breaks the power of the waves, especially during cyclones.\n- **Beaches**: much of the white sand comes from broken coral and shells.\n- **Biodiversity**: reefs are home to fish, octopus, sea cucumbers, sea urchins and turtles.\n- **Fishing**: many families rely on the lagoon for food and income.\n- **Tourism**: snorkelling, diving, glass-bottom boats and beaches bring visitors.\n\n**Seagrass beds** and **mangroves** near the lagoon are nurseries for young fish.\n\nThe reef, the seagrass and the mangroves work as one system: the reef shelters the lagoon, the seagrass and mangroves trap mud that would cloud the water, and young fish grow in the shelter before moving out to the reef. Damage to one part harms the others."
      },
      {
        "title": "Threats and protection",
        "body": "| Threat | Effect |\n|---|---|\n| **Warmer seas** | corals lose their algae and turn white: **coral bleaching**; if it lasts, they die |\n| **Silt and farm chemicals** | cloud the water and feed harmful seaweed |\n| **Overfishing** | upsets the food web |\n| **Boats, anchors and trampling** | break coral |\n| **Oil spills** | coat and poison sea life; the **MV Wakashio** ran aground near Pointe d'Esny in 2020 and spilled oil into the south-east lagoon |\n\n**Protection:** **marine parks** at **Blue Bay** and **Balaclava**, fishing rules and closed seasons (for example for octopus), mooring buoys instead of anchors, coral **restoration** (growing young corals in nurseries and replanting them), and simple actions by everyone: do not touch or stand on coral, take litter home and use reef-safe sunscreen."
      },
      {
        "title": "Types of reef and life in the lagoon",
        "body": "**Three types of coral reef:**\n\n| Type | Description | Example |\n|---|---|---|\n| **Fringing reef** | grows close to the shore, with a narrow, shallow lagoon | most of Mauritius |\n| **Barrier reef** | grows further out, with a wide, deep lagoon between it and the land | the Great Barrier Reef, Australia |\n| **Atoll** | a ring of reef around a lagoon with no island in the middle (the volcano has sunk) | the Maldives, parts of the Chagos Archipelago |\n\nRodrigues is surrounded by a very wide, shallow lagoon, much larger compared with the island than the lagoons of Mauritius.\n\n**Zones from beach to open sea:** beach → **lagoon** (sand, seagrass, small coral patches) → **reef flat** → **reef crest**, where waves break (you can see the white line of surf) → **reef slope** dropping into deep ocean. Gaps in the reef are called **passes**: boats use them, and currents in them can be strong and dangerous for swimmers.\n\n**A lagoon food web:** seagrass and algae (producers) → sea urchins, parrotfish, sea cucumbers (herbivores and grazers) → octopus, small groupers (predators) → larger predators. **Parrotfish** scrape algae off coral and grind it up; much of the fine white sand is produced in this way, along with broken coral and shells.\n\n**Coral growth is slow:** many corals grow only a few millimetres to a few centimetres a year, so a broken coral may take many years to recover."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Explain a gap in the reef (model answer).** \"Why is there a pass in the reef opposite the mouth of a river?\" *Corals need clear, salty water. A river brings fresh water and mud into the sea. The fresh water lowers the salt level and the mud blocks sunlight from the algae inside the corals, so corals cannot grow there and a gap forms.*\n\n**Example 2: Interpreting data.** A diver counts living coral along the same 100 m line each year (made-up figures):\n\n| Year | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| Live coral cover (%) | 40 | 38 | 22 | 25 |\n\n- Biggest fall: from year 2 to year 3, 38 − 22 = **16 percentage points**.\n- A likely cause of a sudden drop: a **bleaching event** after very warm sea water, or a storm.\n- Year 4 shows a small **recovery** (+3), which is possible if the water cools and stays clean.\n\n**Example 3: Linking value to evidence.** \"Explain one way the reef is valuable.\" Point: *The reef protects the coast.* Evidence: *It breaks the waves before they reach the shore, even in cyclones.* Explain: *Without it, beaches and homes on the coast would be eroded much faster, as on the south coast where the reef is missing.*\n\n**Example 4: Classifying threats.** Natural: **cyclones**, very warm seas (made worse by climate change). Human: **overfishing**, **anchors**, **pollution**, **oil spills**, **silt** from building sites and farms."
      },
      {
        "title": "Common mistakes",
        "body": "- **Calling coral a plant or a rock.** Coral is made by **animals** (polyps) that live with algae.\n- **Saying bleached coral is dead.** It is stressed; it can recover if the water cools quickly, but it dies if the stress lasts.\n- **Mixing up the reef and the lagoon.** The reef is the coral barrier; the lagoon is the calm water inside it.\n- **Saying corals grow in deep water.** They need **shallow**, clear water so light reaches the algae.\n- **Listing threats without effects.** Say what each threat **does** to the coral or fish.\n- **Forgetting that fresh water harms coral.** That is why passes form at river mouths."
      }
    ],
    "facts": [
      {
        "name": "Coral polyp",
        "note": "A tiny animal that builds a limestone skeleton; algae living inside it make food from sunlight."
      },
      {
        "name": "Conditions for coral",
        "note": "Warm (about 18–30 °C), clear, shallow, salty, clean water."
      },
      {
        "name": "Fringing reef and lagoon",
        "note": "Mauritius is almost surrounded by a fringing reef; the calm shallow water inside it is the lagoon."
      },
      {
        "name": "Coral bleaching",
        "note": "When water is too warm, corals expel their algae and turn white; they may die."
      },
      {
        "name": "Types of reef",
        "note": "Fringing (close to shore, as in Mauritius), barrier (far out, wide lagoon), atoll (ring of reef with no central island)."
      },
      {
        "name": "Pass",
        "note": "A gap in the reef, often opposite a river mouth, where fresh water and mud stop coral growing."
      },
      {
        "name": "Marine parks of Mauritius",
        "note": "Blue Bay and Balaclava are marine parks protecting the lagoon and reef."
      }
    ],
    "quiz": [
      {
        "q": "What builds a coral reef?",
        "options": [
          "Volcanic lava",
          "Sand blown by wind",
          "Tiny animals called polyps",
          "Seaweed only"
        ],
        "answer": 2,
        "why": "Coral polyps build limestone skeletons that pile up into reefs."
      },
      {
        "q": "Why are there gaps in the reef near river mouths?",
        "options": [
          "Fresh water and mud stop coral growing",
          "Boats break them on purpose",
          "The water is too cold",
          "Fish eat the coral there"
        ],
        "answer": 0,
        "why": "Corals need clear, salty water, so they cannot grow where rivers pour out."
      },
      {
        "q": "Coral bleaching is mainly caused by…",
        "options": [
          "too much fresh water",
          "sea water that is too warm",
          "too many fish",
          "strong sunlight on beaches"
        ],
        "answer": 1,
        "why": "Warm water makes corals expel their algae and turn white."
      },
      {
        "q": "Which of these is a marine park in Mauritius?",
        "options": [
          "Pamplemousses",
          "Black River Gorges",
          "Le Morne",
          "Blue Bay"
        ],
        "answer": 3,
        "why": "Blue Bay (and Balaclava) are marine parks protecting reefs and lagoons."
      },
      {
        "q": "Which type of reef grows close to the shore with a narrow lagoon?",
        "options": [
          "Barrier reef",
          "Atoll",
          "Fringing reef",
          "Seamount"
        ],
        "answer": 2,
        "why": "Fringing reefs hug the coast, as around most of Mauritius."
      },
      {
        "q": "What is an atoll?",
        "options": [
          "A reef next to a river",
          "A type of mangrove",
          "A deep ocean trench",
          "A ring of reef around a lagoon with no island in the middle"
        ],
        "answer": 3,
        "why": "An atoll forms when the central volcanic island has sunk away."
      },
      {
        "q": "Where do the biggest waves break around a reef-protected coast?",
        "options": [
          "On the reef crest",
          "On the beach",
          "In the middle of the lagoon",
          "In the mangroves"
        ],
        "answer": 0,
        "why": "The reef crest takes the force of the waves, leaving the lagoon calm."
      },
      {
        "q": "Live coral cover falls from 45 % to 30 %. By how many percentage points has it fallen?",
        "options": [
          "75",
          "15",
          "30",
          "45"
        ],
        "answer": 1,
        "why": "45 − 30 = 15 percentage points."
      },
      {
        "q": "Which fish helps make white sand by grinding up coral and algae?",
        "options": [
          "Shark",
          "Tuna",
          "Parrotfish",
          "Flying fish"
        ],
        "answer": 2,
        "why": "Parrotfish scrape and grind coral as they eat algae."
      },
      {
        "q": "Which of these is a natural threat to coral reefs?",
        "options": [
          "Boat anchors",
          "Oil spills",
          "Overfishing",
          "Cyclones"
        ],
        "answer": 3,
        "why": "Cyclones are natural; the others are caused by people."
      }
    ],
    "written": {
      "prompt": "\"The coral reef is worth more to Mauritius than any hotel.\" Explain three ways the reef and lagoon are valuable, describe two threats to them, and suggest what your family can do to help.",
      "outline": "Value, any three: protects coast from waves and cyclones; source of beach sand; home to many species; fishing livelihoods; tourism income (3). Threats, any two explained: warming seas causing bleaching; silt/pollution from land; overfishing; anchors and trampling; oil spills such as Wakashio 2020 (2). Family actions, at least two: do not touch or walk on coral, take litter home, reef-safe sunscreen, respect fishing rules, avoid dumping waste in drains (2). Clear conclusion (1)."
    },
    "cards": [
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
      ],
      [
        "Three types of coral reef?",
        "Fringing, barrier, atoll."
      ],
      [
        "What is a pass in a reef?",
        "A gap, often opposite a river mouth."
      ],
      [
        "Where do waves break on a reef?",
        "On the reef crest."
      ],
      [
        "Can bleached coral recover?",
        "Yes, if the water cools quickly; if not, it dies."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) List three conditions corals need to grow. (b) Explain why coral reefs are important for fishing families in Mauritius.",
        "outline": "(a) Any three: warm water (about 18–30 °C), clear water, shallow water, salty/clean water (3). (b) Reef and lagoon are home to many fish, octopus and other sea life (1); seagrass and mangroves are nurseries for young fish (1); so families catch food and earn income from the lagoon (1). Total 6."
      },
      {
        "prompt": "In 2020 the MV Wakashio spilled oil into the south-east lagoon of Mauritius. (a) Explain how an oil spill harms corals, fish and seabirds. (b) Explain why damage to mangroves and seagrass also harms the reef. (c) Assess which is the bigger long-term threat to Mauritian reefs: oil spills or warmer seas. Give reasons for both sides and a conclusion.",
        "outline": "(a) Oil blocks light and coats coral, poisons sea life (1); fish and their eggs/young poisoned or suffocated (1); seabirds' feathers coated, cannot fly or keep warm (1). (b) Mangroves and seagrass are fish nurseries and trap mud (1); losing them means fewer young fish and cloudier water, which harms coral (1). (c) Oil spills: severe but local and occasional (1); warmer seas: affect all reefs, repeated bleaching, linked to climate change (1); conclusion with a reason, e.g. warmer seas are the bigger long-term threat because they are widespread and growing (1). Total 8."
      }
    ]
  },
  {
    "id": "early-explorers",
    "grade": 7,
    "title": "Arab, Portuguese and Dutch voyages in the Indian Ocean",
    "summary": "How sailors from Arabia, Portugal and the Netherlands came to know Mauritius, and what the Dutch did during the first settlement of the island.",
    "sections": [
      {
        "title": "Arab and Portuguese sailors",
        "body": "Long before Europeans arrived, **Arab** and Swahili sailors traded across the Indian Ocean in wooden ships called **dhows**. They used the **monsoon winds**, which blow one way for part of the year and the other way for the rest, to travel between East Africa, Arabia and India.\n\nThey probably knew the Mascarene islands. An early map from about 1502 shows islands with Arab names, one called **Dina Arobi**, thought to be Mauritius. But nobody settled, because the island was off the main trade routes and uninhabited.\n\nIn **1498** the Portuguese navigator **Vasco da Gama** sailed round Africa to India, opening a sea route for Europe. Portuguese ships reached the Mascarenes in the early 1500s, and the islands took the name **Mascarenes**, probably from the Portuguese captain **Pedro Mascarenhas**. The Portuguese used Mauritius only as a stopping place for water, food and wood, and **never settled** there."
      },
      {
        "title": "The Dutch period (1638–1710)",
        "body": "In **1598** a Dutch fleet sheltered in the south-east bay (today **Grand Port**). Admiral **Wybrand van Warwyck** named the island **Mauritius**, after **Prince Maurice of Nassau**, ruler of the Netherlands.\n\nThe **Dutch East India Company** (VOC) set up a settlement in **1638** at Vieux Grand Port, mainly to stop rivals using the island.\n\n**What the Dutch did:**\n\n- Cut down **ebony** trees and sold the valuable wood.\n- Brought **sugar cane** from Java, and **deer** from Java.\n- Brought **enslaved people**, many from Madagascar; some escaped into the forests.\n- Rats, pigs and monkeys arrived with ships; with hunting, they destroyed the **dodo**, which was extinct by the late 1600s.\n\nLife was hard: cyclones, droughts, fires and floods ruined crops, and the colony earned little. The Dutch left in 1658, returned in 1664, and finally **abandoned the island in 1710**."
      },
      {
        "title": "Why the Indian Ocean mattered",
        "body": "For centuries the **Indian Ocean** was one of the busiest trading areas in the world. Ships carried **spices** (pepper, cloves, cinnamon), **silk**, **cotton cloth**, **porcelain**, gold and ivory between East Africa, Arabia, Persia, India and South-East Asia.\n\n**Why Europeans wanted a sea route:** spices sold for very high prices in Europe. Overland routes were long and passed through many middlemen who each took a profit. A sea route round Africa would let European merchants buy directly in Asia.\n\n**Timeline of the early voyages:**\n\n| Date | Event |\n|---|---|\n| before 1500 | Arab and Swahili traders sail the Indian Ocean in dhows |\n| 1488 | Bartolomeu Dias (Portugal) sails round the Cape of Good Hope |\n| 1498 | Vasco da Gama reaches India by sea |\n| early 1500s | Portuguese ships visit the Mascarenes |\n| 1598 | The Dutch land and name the island Mauritius |\n| 1602 | The **Dutch East India Company (VOC)** is founded |\n| 1638 | The Dutch settle at Vieux Grand Port |\n| 1710 | The Dutch leave |\n\n**Why stop at Mauritius?** Sailing ships on long voyages needed places to collect **fresh water**, **food** (fish, birds, tortoises), and **wood** for repairs. Mauritius was uninhabited, had good harbours, rivers and forests, so it was a useful **stopover**. Sailors' journals from this time describe the island's thick forests, giant tortoises and the strange, flightless **dodo**.\n\nThe ruins of the Dutch fort at **Vieux Grand Port**, and the **Frederik Hendrik Museum** nearby, remind us of this period."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Model answer: why did the Dutch fail?**\n\n*The Dutch settlement failed for several reasons. Firstly (**P**), it made little money: (**E**) the VOC earned some profit from ebony, but its main trade was in Asia, (**E**) so the company did not want to spend much on a small, distant post. Secondly, nature made life hard: cyclones, droughts and floods destroyed crops, and rats ate stores of food. Thirdly, the colony was always short of people; enslaved people escaped into the forests and there were too few settlers to farm the land. In 1710 the VOC decided the island was not worth keeping.*\n\nWhy it works: each paragraph has a **Point**, **Evidence** (facts, dates) and an **Explanation** linking back to the question.\n\n**Example 2: Source analysis.** *Source A (a made-up example): a sailor's journal, 1601: \"We took many fat birds which could not fly, and great tortoises, enough to feed all the crew.\"*\n\n- **Origin:** a sailor who was there, writing at the time → **primary** source.\n- **Content:** sailors killed many flightless birds (probably dodos) and tortoises for food.\n- **Inference:** heavy hunting began soon after ships started visiting, long before settlement.\n- **Limitation:** one sailor, one visit; it does not tell us about the effect of rats and pigs.\n\n**Example 3: Counting years.** How long did the second Dutch settlement last (1664–1710)? 1710 − 1664 = **46 years**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying the Portuguese colonised Mauritius.** They only stopped there; they never settled.\n- **Saying the Dutch named the island after a place.** It was named after **Prince Maurice of Nassau**.\n- **Mixing up 1598 and 1638.** 1598: the Dutch land and name it; 1638: they settle.\n- **Blaming only hunting for the dodo's extinction.** Introduced animals (rats, pigs, monkeys) that ate eggs and forest clearance mattered too.\n- **Forgetting the gap** between the two Dutch settlements (1658–1664).\n- **Telling the story without explaining.** Use \"because\" and \"so\" to show causes and effects."
      }
    ],
    "facts": [
      {
        "name": "Monsoon winds",
        "note": "Seasonal winds that change direction, used by Arab sailors to trade across the Indian Ocean."
      },
      {
        "name": "Name 'Mauritius'",
        "note": "Given by the Dutch in 1598 after Prince Maurice of Nassau."
      },
      {
        "name": "Dutch settlement",
        "note": "Grand Port area, 1638–1658 and 1664–1710; ebony, sugar cane, deer and enslaved people."
      },
      {
        "name": "The dodo",
        "note": "Flightless endemic bird, extinct by the late 17th century because of hunting and introduced animals."
      },
      {
        "name": "Vasco da Gama",
        "note": "Portuguese navigator who reached India by sailing round Africa in 1498."
      },
      {
        "name": "Spice trade",
        "note": "Spices from Asia sold for high prices in Europe, which drove European voyages into the Indian Ocean."
      },
      {
        "name": "Dutch East India Company (VOC)",
        "note": "Dutch trading company founded in 1602 that ran the settlement in Mauritius."
      }
    ],
    "quiz": [
      {
        "q": "Who named the island Mauritius?",
        "options": [
          "The Portuguese",
          "The Dutch",
          "The French",
          "Arab traders"
        ],
        "answer": 1,
        "why": "The Dutch named it in 1598 after Prince Maurice of Nassau."
      },
      {
        "q": "Why did the Portuguese not settle in Mauritius?",
        "options": [
          "It was off their main routes; they used it only as a stopping place",
          "Other people already lived there",
          "The Dutch stopped them",
          "There was no fresh water"
        ],
        "answer": 0,
        "why": "They stopped for supplies but their trade was based elsewhere."
      },
      {
        "q": "Which of these did the Dutch bring to Mauritius?",
        "options": [
          "Tea",
          "Coffee from Brazil",
          "Sugar cane from Java",
          "Railways"
        ],
        "answer": 2,
        "why": "The Dutch brought sugar cane from Java."
      },
      {
        "q": "When did the Dutch finally leave Mauritius?",
        "options": [
          "1598",
          "1638",
          "1810",
          "1710"
        ],
        "answer": 3,
        "why": "They abandoned the island for good in 1710."
      },
      {
        "q": "Why did European countries want a sea route to Asia?",
        "options": [
          "To buy spices directly and make bigger profits",
          "To find a place for holidays",
          "To escape cold winters",
          "To find gold in Mauritius"
        ],
        "answer": 0,
        "why": "Spices were very valuable in Europe, and a sea route cut out middlemen."
      },
      {
        "q": "Why did ships stop at Mauritius before anyone lived there?",
        "options": [
          "To trade with local people",
          "To collect fresh water, food and wood",
          "To buy sugar",
          "To visit a Portuguese fort"
        ],
        "answer": 1,
        "why": "It was uninhabited but had water, forests and animals for food."
      },
      {
        "q": "How many years did the second Dutch settlement last (1664–1710)?",
        "options": [
          "36",
          "72",
          "46",
          "56"
        ],
        "answer": 2,
        "why": "1710 − 1664 = 46 years."
      },
      {
        "q": "A sailor's journal written in 1601 is a…",
        "options": [
          "secondary source",
          "modern textbook",
          "made-up story",
          "primary source"
        ],
        "answer": 3,
        "why": "It was written at the time by someone who was there."
      },
      {
        "q": "In which year was the Dutch East India Company founded?",
        "options": [
          "1602",
          "1498",
          "1715",
          "1835"
        ],
        "answer": 0,
        "why": "The VOC was founded in 1602."
      },
      {
        "q": "Which animals, brought by ships, helped wipe out the dodo?",
        "options": [
          "Dogs and cats only",
          "Rats, pigs and monkeys",
          "Horses and cows",
          "Lions and tigers"
        ],
        "answer": 1,
        "why": "Introduced animals ate dodo eggs and young."
      }
    ],
    "written": {
      "prompt": "Write a short account of the Dutch period in Mauritius (1638–1710). Include why they came, three things they did or introduced, the effect on the island's nature, and why they left.",
      "outline": "Why: VOC wanted a stopover and to keep rivals out (1). Three things, any three: cut ebony; introduced sugar cane and deer; brought enslaved people from Madagascar; settled at Grand Port (3). Nature: forests cleared, introduced animals and hunting led to the extinction of the dodo (2). Why they left: cyclones, droughts, little profit; left 1658, returned 1664, abandoned 1710 (2)."
    },
    "cards": [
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
      ],
      [
        "Who reached India by sea in 1498?",
        "Vasco da Gama."
      ],
      [
        "What does VOC stand for?",
        "The Dutch East India Company."
      ],
      [
        "Why was Mauritius a useful stopover?",
        "Fresh water, food, wood and good harbours."
      ],
      [
        "Gap between the Dutch settlements?",
        "1658–1664."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Put these events in order: Dutch settle at Grand Port; Vasco da Gama reaches India; the island is named Mauritius; the Dutch leave. Give the date of each. (b) Give two things the Dutch brought to Mauritius.",
        "outline": "(a) 1498 Vasco da Gama (1); 1598 named Mauritius (1); 1638 Dutch settle (1); 1710 Dutch leave (1). (b) Any two: sugar cane, deer, enslaved people, rats/pigs/monkeys arrived with ships (2). Total 6."
      },
      {
        "prompt": "\"The Dutch did more harm than good to Mauritius.\" How far do you agree? Use evidence about nature, people and the economy, and finish with a clear conclusion.",
        "outline": "Harm (up to 4): cut ebony forests; dodo and other animals extinct; introduced rats, pigs, monkeys; brought enslaved people by force; settlement made little lasting progress. Good/lasting effects (up to 3): named the island; brought sugar cane, which later became the main crop; brought deer; first settlement and first maps/records. Use of PEE with dates (2). Conclusion that weighs both sides with a reason (1). Total 10."
      }
    ]
  },
  {
    "id": "french-period",
    "grade": 7,
    "title": "Isle de France under the French",
    "summary": "How the French settled and developed the island from 1715 to 1810, the work of Mahé de La Bourdonnais, slavery, and how the British took the island.",
    "sections": [
      {
        "title": "Settlement and La Bourdonnais",
        "body": "In **1715** the French claimed the empty island and renamed it **Isle de France**. Settlers came from the neighbouring island of Bourbon (now Réunion) in **1721**. At first it was run by the **French East India Company**.\n\nThe most famous governor was **Bertrand-François Mahé de La Bourdonnais** (1735–1746). He:\n\n- made **Port Louis** the capital and built its **harbour** and **shipyards**\n- built roads, hospitals, warehouses and **Government House**\n- encouraged **sugar** production and set up an early sugar mill\n- created the garden at **Pamplemousses**\n\nIn **1767** the French king took over from the Company. **Pierre Poivre**, the intendant, brought **spice plants** (cloves, nutmeg) and developed the Pamplemousses garden.\n\nIsle de France became an important **naval base** on the route to India. During wars with Britain, **corsairs** such as Robert Surcouf sailed from Port Louis to capture British merchant ships."
      },
      {
        "title": "Slavery under the French",
        "body": "The colony's wealth depended on **enslaved people**, brought by force mainly from **Madagascar**, **Mozambique and East Africa**, and also from **India**. By the end of the French period, enslaved people formed the large majority of the population.\n\nThe **Code Noir** was the set of laws for enslaved people. It treated them as property and allowed harsh punishments.\n\nSome enslaved people escaped to the forests and mountains; they were called **maroons** (marrons). The mountain of **Le Morne** became a symbol of their resistance.\n\nThere were also **free people of colour** and a small number of free workers and artisans, some from India."
      },
      {
        "title": "The end of French rule",
        "body": "In **August 1810** the French navy won the **Battle of Grand Port** against a British squadron, a rare French naval victory in the Napoleonic Wars.\n\nBut in **December 1810** a large British force landed in the north near **Cap Malheureux** and marched on Port Louis. Governor **Decaen** surrendered.\n\nThe terms of surrender (the **capitulation**) allowed the settlers to keep their **laws, language, religion and property**. This is one reason French remains so widely used in Mauritius today. The **Treaty of Paris** (**1814**) confirmed that the island belonged to Britain."
      },
      {
        "title": "Life and work in Isle de France",
        "body": "**A port and a plantation colony.** Isle de France had two main roles:\n\n1. A **naval base and port** on the route to India. Ships were repaired in Port Louis, and goods from Asia, Africa and Europe were traded there.\n2. A **plantation colony** growing food crops, some sugar cane, coffee, cotton and spices, worked by enslaved people.\n\n**Who lived there?**\n\n| Group | Role |\n|---|---|\n| French officials and soldiers | ran the colony and defended it |\n| Settlers (colons) | owned land and enslaved people |\n| **Enslaved people** (the majority) | forced to work on estates, in the port and in homes |\n| Free people of colour | artisans, small traders, some landowners |\n| Indian workers and artisans | masons, carpenters, craftsmen, often in Port Louis |\n\n**The legacy of the French period:**\n\n- **Port Louis** as the capital and main port.\n- The **Pamplemousses garden**, today the Sir Seewoosagur Ramgoolam Botanical Garden.\n- The **French language**, and many **place names** (Curepipe, Pamplemousses, Flacq, Rivière Noire).\n- **Mauritian Creole**, which developed among enslaved and free people as a shared language, mostly from French words.\n- French **laws** (the Civil Code), kept after 1810.\n\n**The French Revolution (1789)** reached the island: the revolutionary government in France voted to abolish slavery in **1794**, but the colonists in Isle de France refused to apply it, and slavery continued."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Model answer to the La Bourdonnais question (one paragraph).**\n\n*I mostly agree that La Bourdonnais was the founder of modern Mauritius. He made **Port Louis** the capital and built its **harbour and shipyards**, which is still the island's main port today. He built **roads, hospitals and warehouses**, giving the colony its first real infrastructure, and he encouraged **sugar**, which became the main crop for two hundred years. However, the statement leaves out that this \"modern\" colony was built by the forced labour of **enslaved people**, whose work and suffering made his projects possible. So he was a founder, but not the only one.*\n\nWhy it scores well: it gives **three achievements** with detail, then a **counter-argument**, and ends with a **judgement**.\n\n**Example 2: Source analysis.** *Source B (a made-up example): a notice in a Port Louis newspaper of 1790, offering a reward for the return of \"a runaway named Jean, aged about 20, who fled from his master's estate\".*\n\n- Primary or secondary? **Primary**, made at the time.\n- What can we **infer**? Enslaved people ran away (**marronage**); owners treated them as property and offered rewards to recapture them.\n- What does it **not** tell us? Why Jean ran away, or how he lived afterwards: the source shows only the owner's view.\n\n**Example 3: Calculation.** La Bourdonnais was governor from 1735 to 1746: 1746 − 1735 = **11 years**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Writing \"Ile Maurice\" for the French name.** Under French rule the island was **Isle de France**.\n- **Saying the French won in 1810, so they kept the island.** They won the **Battle of Grand Port** (August) but lost the island in **December** 1810.\n- **Mixing up La Bourdonnais and Pierre Poivre.** La Bourdonnais built Port Louis; Poivre brought spice plants.\n- **Treating the Code Noir as protection for enslaved people.** It mainly treated them as property.\n- **Saying slavery ended under the French.** It continued until the British abolished it in **1835**.\n- **Forgetting the British landed at Cap Malheureux**, in the north, not at Grand Port."
      }
    ],
    "facts": [
      {
        "name": "Isle de France",
        "note": "French name for Mauritius, 1715–1810; settled from 1721."
      },
      {
        "name": "Mahé de La Bourdonnais",
        "note": "Governor 1735–1746; developed Port Louis as capital and port, roads, sugar and the Pamplemousses garden."
      },
      {
        "name": "Code Noir",
        "note": "French laws that treated enslaved people as property."
      },
      {
        "name": "End of French rule",
        "note": "Battle of Grand Port (French victory, August 1810); British landed at Cap Malheureux, December 1810; Treaty of Paris 1814."
      },
      {
        "name": "Pierre Poivre",
        "note": "French intendant who from 1767 brought spice plants (cloves, nutmeg) and developed the Pamplemousses garden."
      },
      {
        "name": "Maroons",
        "note": "Enslaved people who escaped to forests and mountains such as Le Morne; a symbol of resistance."
      },
      {
        "name": "French legacy",
        "note": "Port Louis, French language and place names, the Civil Code and Pamplemousses garden; Creole developed in this period."
      }
    ],
    "quiz": [
      {
        "q": "Which governor made Port Louis the capital and built its harbour?",
        "options": [
          "Decaen",
          "Pierre Poivre",
          "Mahé de La Bourdonnais",
          "Farquhar"
        ],
        "answer": 2,
        "why": "La Bourdonnais developed Port Louis as the capital and port from 1735."
      },
      {
        "q": "Who won the Battle of Grand Port in 1810?",
        "options": [
          "The French",
          "The British",
          "The Dutch",
          "The Portuguese"
        ],
        "answer": 0,
        "why": "The French navy defeated a British squadron there in August 1810."
      },
      {
        "q": "Where did the British land to capture the island in December 1810?",
        "options": [
          "Mahébourg",
          "Le Morne",
          "Port Louis harbour",
          "Near Cap Malheureux"
        ],
        "answer": 3,
        "why": "They landed in the north near Cap Malheureux."
      },
      {
        "q": "What did the capitulation of 1810 allow the settlers to keep?",
        "options": [
          "Their slaves' freedom",
          "Their laws, language, religion and property",
          "The island's French name",
          "Control of the navy"
        ],
        "answer": 1,
        "why": "The surrender terms protected their laws, language, religion and property."
      },
      {
        "q": "Which group made up the majority of the population by the end of the French period?",
        "options": [
          "French soldiers",
          "British officials",
          "Enslaved people",
          "Dutch settlers"
        ],
        "answer": 2,
        "why": "The colony's economy depended on large numbers of enslaved people."
      },
      {
        "q": "Which garden did La Bourdonnais create and Pierre Poivre develop?",
        "options": [
          "Curepipe Botanical Garden",
          "Grand Bassin",
          "Black River Gorges",
          "Pamplemousses"
        ],
        "answer": 3,
        "why": "The Pamplemousses garden is today the SSR Botanical Garden."
      },
      {
        "q": "What was a corsair?",
        "options": [
          "A captain allowed by the government to attack enemy merchant ships",
          "An enslaved person who escaped",
          "A sugar mill worker",
          "A French governor"
        ],
        "answer": 0,
        "why": "Corsairs such as Surcouf captured British merchant ships in wartime."
      },
      {
        "q": "How many years did La Bourdonnais govern (1735–1746)?",
        "options": [
          "9",
          "11",
          "21",
          "13"
        ],
        "answer": 1,
        "why": "1746 − 1735 = 11 years."
      },
      {
        "q": "Which language developed in Isle de France as a shared language?",
        "options": [
          "Bhojpuri",
          "Dutch",
          "Mauritian Creole",
          "Portuguese"
        ],
        "answer": 2,
        "why": "Creole grew among enslaved and free people, mainly from French words."
      },
      {
        "q": "Why did slavery continue in Isle de France after France voted to abolish it in 1794?",
        "options": [
          "There were no enslaved people left",
          "Britain had already taken the island",
          "The law said only Madagascar was free",
          "The colonists refused to apply the law"
        ],
        "answer": 3,
        "why": "Local colonists resisted the abolition decree, so slavery continued."
      }
    ],
    "written": {
      "prompt": "\"Mahé de La Bourdonnais was the founder of modern Mauritius.\" Do you agree? Use at least three of his achievements, and mention one important part of life in Isle de France that this statement leaves out.",
      "outline": "Achievements, any three: Port Louis as capital, harbour and shipyards; roads; hospitals and buildings such as Government House; sugar production; Pamplemousses garden (3). Judgement with reason, e.g. he laid foundations of the capital and economy (1). Left out: the colony was built on the forced labour of enslaved people from Madagascar, East Africa and India; Code Noir (2). Balanced conclusion (1)."
    },
    "cards": [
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
      ],
      [
        "Who brought spice plants to Isle de France?",
        "Pierre Poivre."
      ],
      [
        "What is marronage?",
        "Escaping from slavery into the forests and mountains."
      ],
      [
        "Who was Robert Surcouf?",
        "A French corsair who sailed from Port Louis."
      ],
      [
        "Name two French legacies in Mauritius.",
        "Port Louis as capital, French language and place names, the Civil Code, Creole."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the French name for Mauritius and the dates of French rule. (b) Name two things La Bourdonnais did and one thing Pierre Poivre did.",
        "outline": "(a) Isle de France (1); 1715 (claimed) / 1721 (settled) to 1810 (1). (b) La Bourdonnais, any two: Port Louis capital, harbour and shipyards, roads, hospitals, Government House, sugar, Pamplemousses garden (2). Poivre: spice plants / developed Pamplemousses garden (1). Total 5."
      },
      {
        "prompt": "Explain why the French lost Isle de France in 1810 even though they won the Battle of Grand Port, and explain why French language and culture remained strong in Mauritius after the British took over.",
        "outline": "Battle of Grand Port: French navy defeated a British squadron in August 1810 (1). Loss: Britain sent a much larger force (1); landed at Cap Malheureux in the north in December 1810 (1); marched on Port Louis, Governor Decaen surrendered (1); Britain wanted to stop corsairs attacking its ships to India (1). French culture remained: capitulation let settlers keep laws, language, religion and property (2); French-speaking planters still owned the land and ran estates (1); Treaty of Paris 1814 confirmed British rule but did not change this (1). Clear explanation using 'because/so' (1). Total 10."
      }
    ]
  },
  {
    "id": "british-period",
    "grade": 7,
    "title": "British Mauritius in the 19th century",
    "summary": "How British rule, the abolition of slavery, indentured labour from India and the sugar boom reshaped Mauritius in the 1800s.",
    "sections": [
      {
        "title": "British rule and the abolition of slavery",
        "body": "After 1810 the island took back the name **Mauritius**. The first British governor was **Robert Farquhar**. As agreed in 1810, the French-speaking settlers kept their laws, language and property, so French and later Creole remained the everyday languages.\n\nBritain **abolished slavery** across its empire, and in Mauritius it ended on **1 February 1835**. This date is now a public holiday.\n\n- Freed people were forced to stay on as **apprentices** for their former owners until **1839**.\n- The slave **owners**, not the enslaved, received **compensation** money from Britain.\n- Most freed people left the plantations as soon as they could, to work as fishermen, artisans or small planters."
      },
      {
        "title": "Indentured labour and the sugar boom",
        "body": "Planters wanted new workers for the sugar estates. From **1834**, labourers were brought from **India** under **indenture**: a contract to work for a fixed number of years for low wages.\n\n- They arrived at the immigration depot in Port Louis now called the **Aapravasi Ghat**, a **UNESCO World Heritage Site** since 2006.\n- Between 1834 and the early 1920s almost **half a million** indentured labourers arrived; smaller numbers came from China, Africa and elsewhere.\n- Conditions were often very hard: low pay, cramped camps, strict rules and penalties for leaving an estate.\n\nTheir descendants now form the largest part of the population.\n\nWith this labour, **sugar** dominated everything. By the mid-1800s Mauritius was one of the biggest sugar producers in the British Empire; cane covered most of the farmland."
      },
      {
        "title": "Changes later in the century",
        "body": "- **Railways** opened from **1864**, carrying sugar to Port Louis.\n- A severe **malaria epidemic** in **1867** killed many people in Port Louis; many families moved to the healthier central plateau, so towns such as **Curepipe**, **Rose Hill** and **Quatre Bornes** grew.\n- The **Suez Canal** opened in **1869**. Ships between Europe and Asia no longer needed to sail round Africa, so fewer called at Port Louis.\n- **Adolphe de Plevitz** helped Indian labourers send a petition about their treatment (1871), which led to a Royal Commission and some reforms.\n\nBy 1900 Mauritius was a multi-ethnic society built on sugar, with a small, wealthy group owning most of the land."
      },
      {
        "title": "A new society takes shape",
        "body": "By the end of the 19th century Mauritius had become a **plural society**: people of African, Malagasy, Indian, Chinese and European origin, with many religions and languages, living side by side.\n\n**After abolition (1835–1839):**\n\n- Freed people wanted to be truly free of the estates, where they had suffered. Many moved to the coast, the towns or small plots of land, working as **fishermen, dockers, artisans** and in other trades.\n- This left the estates short of labour, which planters solved with **indentured labour**.\n\n**Indentured labourers' lives:**\n\n- They signed contracts for usually **five years**, and many stayed after their contract ended.\n- From the 1870s many former labourers bought small plots of land when estates sold off parts of their land (the \"**grand morcellement**\"), becoming **small planters**. Villages grew around them.\n- They brought **languages** (such as Bhojpuri, Tamil, Telugu and Marathi), **religions** (Hinduism and Islam), festivals and food that are part of Mauritian life today.\n- The arrival of the first group in **1834** is remembered on **2 November** each year, a public holiday.\n\n**Chinese** traders arrived too and opened shops across the island. A small number of **free settlers** and officials came from Britain, while the French-speaking planter families kept most of the land.\n\n**Remembering:** the **Aapravasi Ghat** (arrival of indentured labourers) and **Le Morne Cultural Landscape** (resistance to slavery) are both **UNESCO World Heritage Sites**, telling two linked stories of forced and bound labour."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Explain a cause and consequence (model answer).** \"Explain how abolition led to indenture.\"\n\n*When slavery was abolished in 1835, freed people were made to work as apprentices until 1839. After that, most left the sugar estates, **because** they wanted to escape the place where they had been enslaved. Planters still needed many workers to grow and cut cane, **so** they turned to India, where British rule made recruitment possible. Labourers were brought under **indenture** contracts from 1834 and in large numbers after 1839. **As a result**, the population of Mauritius changed completely within a few decades.*\n\nKey skill: use **linking words** (because, so, as a result, therefore) to show the chain of causes.\n\n**Example 2: Source analysis.** *Source C (a made-up example): a planter writes in 1845, \"Our Indian labourers are well housed and content with their wages.\"*\n\n- **Origin:** a planter, at the time → primary.\n- **Purpose:** possibly to defend his estate from criticism or encourage more recruitment.\n- **Reliability:** may be **biased**; corroborate with labourers' petitions, official inquiries or immigration records.\n- **Usefulness:** it shows what planters **wanted** others to believe.\n\n**Example 3: Dates and centuries.** Slavery abolished in 1835 → **19th century**. The Aapravasi Ghat became a World Heritage Site in 2006 → **21st century**. Years between abolition (1835) and the railway (1864) = **29 years**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying enslaved people received compensation.** The **owners** received compensation; the freed people received nothing.\n- **Mixing up slavery and indenture.** Indentured labourers signed a contract for a fixed time and were paid (badly), but they were not owned. Conditions were still often very harsh.\n- **Saying the British changed the language and laws at once.** The capitulation let French laws and language continue.\n- **Saying only Indians came under indenture.** Most did, but smaller numbers came from China, Africa and elsewhere.\n- **Getting the century wrong.** The 1800s are the **19th** century.\n- **Forgetting the effects** of the 1867 malaria epidemic and the 1869 Suez Canal."
      }
    ],
    "facts": [
      {
        "name": "Abolition of slavery",
        "note": "1 February 1835 in Mauritius; apprenticeship until 1839; owners received compensation."
      },
      {
        "name": "Indenture",
        "note": "A contract to work for a fixed period, used to bring almost half a million labourers, mostly from India, from 1834."
      },
      {
        "name": "Aapravasi Ghat",
        "note": "Immigration depot in Port Louis where indentured labourers arrived; UNESCO World Heritage Site since 2006."
      },
      {
        "name": "Key dates",
        "note": "Railway 1864; malaria epidemic 1867; Suez Canal opened 1869."
      },
      {
        "name": "2 November",
        "note": "Public holiday remembering the arrival of indentured labourers in 1834."
      },
      {
        "name": "Plural society",
        "note": "A society of people of many origins, religions and languages living together, as Mauritius became in the 19th century."
      },
      {
        "name": "Grand morcellement",
        "note": "From the late 19th century, estates sold off plots of land and many former indentured labourers became small planters."
      }
    ],
    "quiz": [
      {
        "q": "When was slavery abolished in Mauritius?",
        "options": [
          "1810",
          "1 February 1835",
          "1867",
          "1968"
        ],
        "answer": 1,
        "why": "Slavery ended on 1 February 1835, now a public holiday."
      },
      {
        "q": "Where did indentured labourers arrive in Port Louis?",
        "options": [
          "Le Morne",
          "Caudan",
          "Aapravasi Ghat",
          "Champ de Mars"
        ],
        "answer": 2,
        "why": "The Aapravasi Ghat was the immigration depot."
      },
      {
        "q": "Why did towns on the central plateau grow after 1867?",
        "options": [
          "People moved there to escape malaria in Port Louis",
          "Sugar was only grown there",
          "The port moved there",
          "The railway ended there"
        ],
        "answer": 0,
        "why": "The 1867 malaria epidemic drove many families to the cooler, healthier plateau."
      },
      {
        "q": "Why did the Suez Canal (1869) affect Mauritius?",
        "options": [
          "It brought more tourists",
          "It made sugar more valuable",
          "It ended indenture",
          "Fewer ships needed to stop at Port Louis"
        ],
        "answer": 3,
        "why": "Ships could reach Asia without sailing round Africa, so they bypassed Mauritius."
      },
      {
        "q": "Who received compensation money when slavery was abolished?",
        "options": [
          "The slave owners",
          "The freed people",
          "The indentured labourers",
          "The French government"
        ],
        "answer": 0,
        "why": "Britain paid the owners for their 'loss of property'; freed people received nothing."
      },
      {
        "q": "Which date is a public holiday remembering the arrival of indentured labourers?",
        "options": [
          "1 February",
          "2 November",
          "12 March",
          "1 May"
        ],
        "answer": 1,
        "why": "The first group of indentured labourers arrived in 1834; 2 November commemorates this."
      },
      {
        "q": "How was indenture different from slavery?",
        "options": [
          "Labourers were owned for life",
          "Labourers chose their own hours freely",
          "Labourers had a contract for a fixed period and were paid",
          "Labourers were all from Britain"
        ],
        "answer": 2,
        "why": "Indenture was a contract labour system, though conditions were often harsh."
      },
      {
        "q": "In which century was slavery abolished in Mauritius?",
        "options": [
          "18th century",
          "20th century",
          "17th century",
          "19th century"
        ],
        "answer": 3,
        "why": "1835 is in the 1800s, which is the 19th century."
      },
      {
        "q": "Why did many freed people leave the sugar estates after 1839?",
        "options": [
          "They wanted to escape the place where they had been enslaved",
          "The estates were closed",
          "The British sent them to India",
          "They were paid too much"
        ],
        "answer": 0,
        "why": "Freedom meant choosing a new life away from the estates."
      },
      {
        "q": "Which UNESCO site in Mauritius is linked to resistance to slavery?",
        "options": [
          "Aapravasi Ghat",
          "Le Morne Cultural Landscape",
          "Pamplemousses garden",
          "Grand Bassin"
        ],
        "answer": 1,
        "why": "Maroons sheltered on Le Morne mountain; it is a symbol of resistance."
      }
    ],
    "written": {
      "prompt": "Explain how the abolition of slavery in 1835 led to the arrival of indentured labourers from India. Describe the conditions the labourers faced and explain why the Aapravasi Ghat is important today.",
      "outline": "Abolition 1835, apprenticeship to 1839; freed people left plantations (1). Planters needed workers for sugar estates (1); indenture from 1834: fixed-term contracts, mostly from India (1). Conditions, at least two: low wages, cramped camps, strict rules, penalties, long hours (2). Aapravasi Ghat: arrival depot, UNESCO World Heritage Site (2006), remembers the almost half a million who came and the roots of many Mauritian families (2). Clear chain of cause and effect (1)."
    },
    "cards": [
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
      ],
      [
        "What is a plural society?",
        "People of many origins, religions and languages living together."
      ],
      [
        "What happens on 2 November?",
        "Mauritius remembers the arrival of indentured labourers."
      ],
      [
        "Who received compensation in 1835?",
        "The slave owners."
      ],
      [
        "Two UNESCO World Heritage Sites in Mauritius?",
        "Aapravasi Ghat and Le Morne Cultural Landscape."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the date slavery was abolished in Mauritius. (b) What was apprenticeship and when did it end? (c) Give two reasons why the opening of the Suez Canal or the malaria epidemic changed Mauritius.",
        "outline": "(a) 1 February 1835 (1). (b) Freed people forced to keep working for former owners (1); ended in 1839 (1). (c) Suez Canal 1869: fewer ships called at Port Louis, trade fell (1). Malaria 1867: many people died in Port Louis; families moved to the plateau, towns such as Curepipe, Rose Hill and Quatre Bornes grew (1). Total 5."
      },
      {
        "prompt": "\"Sugar changed the people of Mauritius more than any other factor in the 19th century.\" How far do you agree? Use evidence on slavery, abolition, indenture and the growth of towns.",
        "outline": "For sugar (up to 4): estates needed huge labour forces; slavery and then indenture brought people from Africa, Madagascar and India; almost half a million indentured labourers; railways built to carry sugar; small planters after land sales. Other factors (up to 3): British abolition law (political decision); malaria epidemic 1867 moved people to the plateau; Suez Canal changed trade; French laws and language kept. Use of dates and PEE (2). Conclusion weighing factors with a reason (1). Total 10."
      }
    ]
  },
  {
    "id": "sources",
    "grade": 7,
    "title": "Working with historical sources",
    "summary": "The difference between primary and secondary sources, how to judge whether a source is reliable, and how historians build a picture of the past.",
    "sections": [
      {
        "title": "Primary and secondary sources",
        "body": "Historians find out about the past from **sources**: anything that gives information about it.\n\n- A **primary source** comes from the time being studied: a letter, a diary, a ship's log, an old photograph, a map, a coin, a building, a law, a newspaper of the time, or the memories of someone who was there (**oral history**).\n- A **secondary source** is made later by someone looking back: a textbook, a history website, a documentary, a museum display text.\n\n**Example:** an immigration register kept at the Aapravasi Ghat in 1850 is primary; a book about indenture written in 2010 is secondary.\n\nNeither type is automatically better. Primary sources give first-hand detail; secondary sources can bring many sources together and explain them.\n\n**Time words:** the 1800s are the **19th century**; the 1700s are the **18th century**. A **decade** is 10 years; a century is 100 years. Put events in order on a **timeline**."
      },
      {
        "title": "Is the source reliable?",
        "body": "Ask four questions, sometimes remembered as **NOP + C**:\n\n1. **Nature/origin**: who made it, and when? Were they there?\n2. **Purpose**: why was it made? To inform, to persuade, to sell, to defend themselves?\n3. **Content**: what does it actually say or show? Is it fact or opinion?\n4. **Corroboration**: do other sources agree?\n\nA source can be **biased**: it gives only one side because of the author's interests. A planter's letter in 1840 saying workers were happy on his estate may be biased because he wanted to avoid criticism.\n\nBut a biased source is still **useful**: it tells us what planters wanted others to believe.\n\n**Inference** means working out something the source does not say directly. A photo of a crowded workers' camp lets you infer that living conditions were hard."
      },
      {
        "title": "Evidence for Mauritian history",
        "body": "Historians of Mauritius use many kinds of evidence:\n\n| Type | Example | What it can tell us |\n|---|---|---|\n| **Written records** | ship registers, governors' reports, estate account books | dates, numbers, official views |\n| **Immigration records** | registers and photographs of indentured labourers | names, villages of origin, ages, ships |\n| **Maps and plans** | old maps of Port Louis or estates | how places changed |\n| **Buildings and ruins** | the Aapravasi Ghat, old sugar mill chimneys, Dutch fort ruins | how people lived and worked |\n| **Objects (artefacts)** | tools, coins, pottery found in digs | daily life, trade |\n| **Oral history** | interviews with older people, songs such as **sega** | memories and feelings missing from official records |\n| **Images** | paintings, photographs, engravings | clothes, work, places |\n\n**Archaeology** finds evidence buried in the ground. Digs at the Aapravasi Ghat and at Le Morne have helped historians learn about the lives of indentured labourers and maroons, people who left few written records of their own.\n\n**Silences in the record:** most written sources were made by officials and owners, who could read and write. Enslaved people and many labourers left few written records. Historians fill these gaps carefully with **oral history**, archaeology and **reading sources \"against the grain\"**: looking for what a source reveals by accident.\n\n**Fact and opinion:** a **fact** can be checked (\"The railway opened in 1864\"). An **opinion** is a view (\"The railway was the best thing to happen to the island\")."
      },
      {
        "title": "Worked examples",
        "body": "**Worked source analysis.** *Source D (a made-up example for practice): a photograph from about 1900 showing a row of small houses with tin roofs on a sugar estate, children standing outside.*\n\n1. **Primary or secondary?** Primary: taken at the time.\n2. **Content:** small houses close together, tin roofs, children outside.\n3. **Inference:** families lived in crowded housing on the estate; children were at home, perhaps not at school.\n4. **Purpose:** we do not know who took it; it might be for the estate owner's records or for a book about the colony.\n5. **Limitation:** it shows only one moment, one estate; it does not show how people felt.\n6. **Corroboration:** compare it with estate records, inquiry reports and family memories.\n\n**Comparing two sources (model paragraph):**\n\n*Source E (made up), a government report of 1875, says labourers' camps \"are generally clean\". Source F (made up), a labourer's petition of the same year, complains of \"huts that let in the rain\". They disagree because of their **purpose**: the report may defend the government's record, while the petition wants change. Source F is probably closer to labourers' experience, but both are useful: together they show that conditions were disputed.*\n\n**Century practice:** 1598 → 16th century; 1715 → 18th century; 1968 → 20th century. Rule: take the first two digits and **add one**."
      },
      {
        "title": "Common mistakes",
        "body": "- **\"Primary sources are always reliable.\"** A primary source can be biased or mistaken.\n- **\"A biased source is useless.\"** It is useful as evidence of what its author believed or wanted others to believe.\n- **Describing the source without inferring.** Say what the source **suggests**, not just what it shows.\n- **Getting centuries wrong.** The 1800s are the 19th century.\n- **Judging reliability only by age.** Think about **who**, **why** and **whether others agree**.\n- **Copying out long quotations.** Quote a few words and explain them."
      }
    ],
    "facts": [
      {
        "name": "Primary source",
        "note": "Created at the time being studied, e.g. a letter, photo, register or object."
      },
      {
        "name": "Secondary source",
        "note": "Created later by someone interpreting the past, e.g. a textbook or documentary."
      },
      {
        "name": "Bias",
        "note": "Showing only one side because of the author's views or interests."
      },
      {
        "name": "Corroboration",
        "note": "Checking a source against others to see whether they agree."
      },
      {
        "name": "Oral history",
        "note": "Evidence from people's spoken memories, songs and stories, often recorded in interviews."
      },
      {
        "name": "Inference",
        "note": "Working out something a source suggests but does not say directly."
      },
      {
        "name": "Fact and opinion",
        "note": "A fact can be checked; an opinion is a personal view or judgement."
      },
      {
        "name": "Centuries",
        "note": "Take the first two digits of the year and add one: 1835 is in the 19th century."
      }
    ],
    "quiz": [
      {
        "q": "Which of these is a primary source about the French period?",
        "options": [
          "A 2015 school textbook",
          "A documentary made in 2020",
          "A letter written by a settler in 1760",
          "A history website"
        ],
        "answer": 2,
        "why": "The letter was written at the time, so it is primary."
      },
      {
        "q": "Which century includes the year 1835?",
        "options": [
          "18th century",
          "19th century",
          "20th century",
          "17th century"
        ],
        "answer": 1,
        "why": "The 1800s are the 19th century."
      },
      {
        "q": "Checking a source against other sources is called…",
        "options": [
          "corroboration",
          "bias",
          "inference",
          "chronology"
        ],
        "answer": 0,
        "why": "Corroboration means seeing whether other evidence agrees."
      },
      {
        "q": "A sugar estate advertisement from 1880 says 'Our workers live in comfort'. Why should a historian be careful?",
        "options": [
          "It is a secondary source",
          "It is too old to read",
          "Adverts are always true",
          "It was written to persuade, so it may be biased"
        ],
        "answer": 3,
        "why": "Its purpose was to attract workers or buyers, so it may show only the good side."
      },
      {
        "q": "Which is an opinion rather than a fact?",
        "options": [
          "The railway opened in 1864",
          "Slavery was abolished in 1835",
          "The railway was the best thing to happen to Mauritius",
          "The Suez Canal opened in 1869"
        ],
        "answer": 2,
        "why": "'Best thing' is a judgement that cannot simply be checked."
      },
      {
        "q": "Why are there few written sources by enslaved people in Mauritius?",
        "options": [
          "They kept their records in Dutch",
          "All their records were sent to India",
          "They wrote only on stone",
          "Most were not allowed or able to learn to read and write"
        ],
        "answer": 3,
        "why": "Records were made mainly by owners and officials who could write."
      },
      {
        "q": "In which century is the year 1715?",
        "options": [
          "18th century",
          "17th century",
          "19th century",
          "16th century"
        ],
        "answer": 0,
        "why": "17 + 1 = 18th century."
      },
      {
        "q": "What is archaeology?",
        "options": [
          "Writing a history textbook",
          "Finding and studying objects and remains buried in the ground",
          "Interviewing grandparents",
          "Drawing a timeline"
        ],
        "answer": 1,
        "why": "Archaeologists dig up and study physical remains."
      },
      {
        "q": "A government report praises conditions it was responsible for. This could show…",
        "options": [
          "corroboration",
          "inference",
          "bias",
          "chronology"
        ],
        "answer": 2,
        "why": "The author has an interest in showing itself in a good light."
      },
      {
        "q": "Which source would best show how indentured labourers felt?",
        "options": [
          "An estate's account book",
          "A map of the estate",
          "A shipping timetable",
          "A recorded interview with a labourer's descendant about family stories"
        ],
        "answer": 3,
        "why": "Oral history gives personal experiences and feelings."
      }
    ],
    "written": {
      "prompt": "A historian studying indentured labour has (A) a governor's report from 1872 and (B) the memories of a grandmother, recorded in 1990, of her grandparents' stories. (a) Is each source primary or secondary? Explain. (b) Give one strength and one weakness of each source. (c) How could the historian check them?",
      "outline": "(a) A is primary, written at the time (1); B is oral history recorded much later, passed down; accept secondary or 'later oral source' with reason (1). (b) A: strength official, detailed, from the time; weakness may defend the government or planters (2). B: strength gives the labourers' point of view; weakness memories change over generations (2). (c) Corroborate with other sources: immigration registers, newspapers, Royal Commission, other family stories (2)."
    },
    "cards": [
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
      ],
      [
        "What is oral history?",
        "Evidence from spoken memories, songs and stories."
      ],
      [
        "Fact or opinion: 'Port Louis is the capital.'",
        "Fact."
      ],
      [
        "How do you find the century of a year?",
        "Take the first two digits and add one."
      ],
      [
        "Is a biased source useful?",
        "Yes: it shows what its author believed or wanted others to think."
      ]
    ],
    "practice": [
      {
        "prompt": "Say whether each is a primary or secondary source about the British period, and explain: (a) a coin minted in Mauritius in 1877, (b) a documentary about indenture made in 2015, (c) a governor's letter of 1840.",
        "outline": "(a) Primary: made at the time (2). (b) Secondary: made later, looking back (2). (c) Primary: written at the time by someone involved (2). Total 6."
      },
      {
        "prompt": "Source X (made up): a sugar estate owner's letter of 1860 says, \"Our workers are paid fairly and have no complaints.\" Source Y (made up): a petition signed by 200 labourers on the same estate in 1860 says, \"We are paid late and fined for being ill.\" (a) Why might the two sources disagree? (b) Which is more reliable for finding out about working conditions? Explain. (c) How could a historian check which is more accurate?",
        "outline": "(a) Different authors and purposes (1): owner wants to show estate in good light / avoid inquiry (1); labourers want conditions improved (1). (b) Reasoned choice, e.g. Y more reliable about labourers' experience as written by those affected and many signatures (2), but note it may also exaggerate to win change (1). (c) Corroborate: estate pay records, government inspectors' reports, court records, other estates' petitions, oral history (2). Total 8."
      }
    ]
  },
  {
    "id": "natural-resources",
    "grade": 7,
    "title": "Natural resources and their use",
    "summary": "Renewable and non-renewable resources, the resources Mauritius has and lacks, and how they can be used sustainably.",
    "sections": [
      {
        "title": "Types of resources",
        "body": "A **natural resource** is anything from nature that people use: water, soil, sunlight, minerals, forests, fish.\n\n- **Renewable** resources are replaced naturally if used carefully: sunlight, wind, water, forests, fish.\n- **Non-renewable** resources run out because they took millions of years to form: **oil, coal, natural gas** and metal ores.\n\nEven renewable resources can be **overused**: if fish are caught faster than they can breed, or forests cut faster than they grow, they run out too.\n\n**Sustainable development** means using resources to meet our needs today **without spoiling them for future generations**."
      },
      {
        "title": "Resources of Mauritius",
        "body": "Mauritius is small and has **no oil, coal or gas**, and very few minerals. Its resources are:\n\n| Resource | Use |\n|---|---|\n| **Fertile volcanic soil** | sugar cane, tea, vegetables, fruit |\n| **Rainfall, rivers, groundwater** | drinking water, irrigation, a little hydro power |\n| **Sunshine and wind** | solar panels and wind turbines |\n| **The ocean** | fishing, a huge Exclusive Economic Zone, tourism |\n| **Beaches, reefs, landscape** | tourism |\n| **Basalt rock** | stone and gravel for building |\n| **Bagasse** (cane fibre left after crushing) | burned in power stations to make electricity |\n\nBecause it lacks fossil fuels, Mauritius **imports** most of its energy as oil and coal. This is costly and adds to **climate change**, so the country is increasing **renewable** energy: solar farms, wind, hydro and bagasse.\n\nLagoon **coral sand** used to be dug for building; this was stopped to protect the lagoons."
      },
      {
        "title": "Using resources wisely",
        "body": "**At home:** fix leaking taps, collect rainwater, switch off lights, use solar water heaters.\n\n**Reduce, reuse, recycle:** less waste means fewer resources used and less sent to the landfill at **Mare Chicose**.\n\n**Example:** a tap dripping 5 litres a day wastes 5 × 365 = **1 825 litres** in a year.\n\n**Across the country:** protect forests on the plateau, because they help rain soak into the ground and feed rivers and reservoirs; respect fishing rules and closed seasons so fish stocks can recover; and keep good farmland for growing food rather than covering it with buildings."
      },
      {
        "title": "Water, land and the sea",
        "body": "**Water:** Mauritius gets plenty of rain on the plateau, but much of it runs quickly to the sea because rivers are short and steep. Water is stored in **reservoirs** and taken from **groundwater** through boreholes. The **Central Water Authority** supplies drinking water. Demand grows as the population, hotels and industry grow, and dry winters can cause shortages, so the country builds new dams and repairs leaking pipes.\n\n**Land:** Mauritius is small (about 1 865 km² for the main island), so land is a **scarce resource**. The same land is wanted for:\n\n- **farming**: sugar cane, vegetables, tea, fruit;\n- **housing** and new towns (\"smart cities\");\n- **roads**, the Metro Express and the airport;\n- **hotels** and golf courses;\n- **forests and nature reserves**.\n\nWhen good farmland is built on, it is lost for food production. Planners must decide how to share land fairly.\n\n**The sea:** the Republic of Mauritius controls a very large **Exclusive Economic Zone (EEZ)** of about 2.3 million km² of ocean around its islands, far larger than its land. This gives rights to fish and to explore the sea bed. The idea of using the ocean's resources sustainably is called the **ocean** or **blue economy**: fishing, seafood processing, port activities, marine tourism and, in future, ocean energy.\n\n**Soil** is a resource too: forests and grass cover protect it from being washed away by heavy rain (**soil erosion**), which also sends mud into rivers and lagoons."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Water saved.** A family replaces a dripping tap that wasted 6 litres a day. In a 30-day month they save 6 × 30 = **180 litres**; in a year, 6 × 365 = **2 190 litres**.\n\n**Example 2: Reading an energy mix (made-up figures).** A country makes its electricity from: coal 40 %, oil 35 %, bagasse 12 %, solar 8 %, hydro 3 %, wind 2 %.\n\n- Renewable share = 12 + 8 + 3 + 2 = **25 %**.\n- Fossil fuel share = 40 + 35 = **75 %** (check: 25 + 75 = 100 %).\n- A **pie chart** or a **divided bar** suits this data, because it shows parts of a whole.\n\n**Example 3: Classify resources.**\n\n| Resource | Type | Reason |\n|---|---|---|\n| Solar energy | renewable | the Sun shines every day |\n| Coal | non-renewable | took millions of years to form |\n| Fish | renewable, if not overfished | fish breed and replace themselves |\n| Basalt | non-renewable | quarried rock is not replaced |\n\n**Example 4: Model answer: why use more solar power?** *Mauritius should use more solar power **because** it has sunshine for most of the year, especially on the dry west coast. **This means** less money is spent importing oil and coal, and less carbon dioxide is released, **so** the country helps slow climate change and is less affected when world fuel prices rise.*"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying \"renewable\" means \"cannot run out\".** Renewable resources like fish and forests can run out if overused.\n- **Calling bagasse a fossil fuel.** It is plant waste from sugar cane, a **renewable** fuel.\n- **Forgetting Mauritius has no oil, coal or gas** of its own.\n- **Giving solutions without reasons.** Say **why** each one helps.\n- **Thinking only energy matters.** Land, water, soil and the sea are resources too.\n- **Leaving out units** in calculations (litres, %, km²)."
      }
    ],
    "facts": [
      {
        "name": "Renewable resource",
        "note": "Replaced naturally if used carefully: sun, wind, water, forests, fish."
      },
      {
        "name": "Non-renewable resource",
        "note": "Will run out: oil, coal, gas, metal ores."
      },
      {
        "name": "Sustainable development",
        "note": "Meeting today's needs without harming future generations' ability to meet theirs."
      },
      {
        "name": "Energy in Mauritius",
        "note": "No fossil fuels of its own; imports oil and coal; growing use of solar, wind, hydro and bagasse."
      },
      {
        "name": "Bagasse",
        "note": "The fibre left after crushing sugar cane; burned to make electricity; a renewable fuel."
      },
      {
        "name": "Exclusive Economic Zone",
        "note": "The sea area (about 2.3 million km² for Mauritius) where a country has rights to fish and use resources."
      },
      {
        "name": "Soil erosion",
        "note": "Soil washed or blown away, especially where plant cover is removed; it also muddies rivers and lagoons."
      }
    ],
    "quiz": [
      {
        "q": "Which of these is a non-renewable resource?",
        "options": [
          "Wind",
          "Sunlight",
          "Coal",
          "Fish"
        ],
        "answer": 2,
        "why": "Coal took millions of years to form and will run out."
      },
      {
        "q": "What is bagasse?",
        "options": [
          "Fibre left after crushing sugar cane",
          "A type of coral",
          "Imported oil",
          "Volcanic rock"
        ],
        "answer": 0,
        "why": "Bagasse is the cane fibre burned to make electricity."
      },
      {
        "q": "Why does Mauritius import most of its energy?",
        "options": [
          "It has too much rain",
          "It has no oil, coal or gas of its own",
          "Solar power is banned",
          "Its rivers are too long"
        ],
        "answer": 1,
        "why": "The island has no fossil fuel deposits."
      },
      {
        "q": "A leaking tap wastes 4 litres a day. How much is wasted in a year of 365 days?",
        "options": [
          "365 litres",
          "1 400 litres",
          "4 000 litres",
          "1 460 litres"
        ],
        "answer": 3,
        "why": "4 × 365 = 1 460 litres."
      },
      {
        "q": "Why is land a scarce resource in Mauritius?",
        "options": [
          "The island is small and land is needed for many uses",
          "There is no soil",
          "All land belongs to hotels",
          "It rains too much to build"
        ],
        "answer": 0,
        "why": "Farming, housing, roads, hotels and forests all compete for limited land."
      },
      {
        "q": "Electricity sources are 30 % coal, 40 % oil, 20 % bagasse and 10 % solar. What percentage is renewable?",
        "options": [
          "70 %",
          "30 %",
          "20 %",
          "10 %"
        ],
        "answer": 1,
        "why": "Bagasse 20 % + solar 10 % = 30 %."
      },
      {
        "q": "What is the 'blue economy'?",
        "options": [
          "Painting buildings blue",
          "Saving electricity at night",
          "Using the ocean's resources sustainably",
          "Importing more oil"
        ],
        "answer": 2,
        "why": "It covers fishing, ports, marine tourism and ocean energy."
      },
      {
        "q": "A tap drips 3 litres a day. How much water is wasted in a year of 365 days?",
        "options": [
          "365 litres",
          "1 825 litres",
          "109.5 litres",
          "1 095 litres"
        ],
        "answer": 3,
        "why": "3 × 365 = 1 095 litres."
      },
      {
        "q": "Which is the best way to reduce soil erosion on a slope?",
        "options": [
          "Keep plant cover and plant trees",
          "Remove all plants",
          "Plough straight down the slope",
          "Burn the grass"
        ],
        "answer": 0,
        "why": "Roots hold soil and plants shelter it from heavy rain."
      },
      {
        "q": "Which graph best shows the share of each energy source?",
        "options": [
          "Line graph",
          "Pie chart",
          "Climate graph",
          "Scatter graph"
        ],
        "answer": 1,
        "why": "A pie chart shows parts of a whole."
      }
    ],
    "written": {
      "prompt": "Mauritius wants to depend less on imported oil and coal. (a) Explain why this is a good aim, giving two reasons. (b) Describe three renewable energy sources Mauritius could use more, saying why each suits the island. (c) Suggest two ways your household could save resources.",
      "outline": "(a) Any two: imports are costly; prices change; they will run out; burning them causes climate change and pollution (2). (b) Solar: lots of sunshine all year (1); wind: steady trade winds, especially on exposed coasts (1); bagasse: by-product of sugar cane industry (1); also accept hydro or ocean energy with reason. (c) Any two sensible ways: switch off appliances, solar water heater, fix leaks, collect rainwater, recycle (2)."
    },
    "cards": [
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
      ],
      [
        "What is bagasse?",
        "Sugar cane fibre burned to make electricity."
      ],
      [
        "What is the EEZ?",
        "The sea area where a country has rights to fish and use resources."
      ],
      [
        "Name four uses competing for land.",
        "Farming, housing, roads, hotels (also forests)."
      ],
      [
        "What is soil erosion?",
        "Soil being washed or blown away."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Sort into renewable and non-renewable: wind, oil, forests, coal, sunlight, natural gas. (b) Give two resources Mauritius has and one use of each.",
        "outline": "(a) Renewable: wind, forests, sunlight (3 correct = 2 marks). Non-renewable: oil, coal, natural gas (3 correct = 2 marks). (b) Any two with correct use, e.g. volcanic soil – sugar cane; rain – drinking water; sunshine – solar panels; ocean – fishing/tourism; basalt – building; bagasse – electricity (2). Total 6."
      },
      {
        "prompt": "A government must choose how to use 50 hectares of farmland near a town: (A) build houses, (B) build a solar farm, (C) keep it for vegetable growing. (a) Give one advantage and one disadvantage of each option. (b) Which would you choose? Justify your answer using the idea of sustainable development.",
        "outline": "(a) For each option, one valid advantage and one disadvantage (1 each = 6), e.g. A: homes for growing population / loses farmland forever; B: renewable energy, less imported fuel / uses land that could grow food, panels need replacing; C: local food, jobs for farmers / less money, no new homes. (b) Clear choice (1); justification with reasons (1); links to meeting needs today without harming future generations (1); mentions a compromise or weighs alternatives (1). Total 10."
      }
    ]
  },
  {
    "id": "tourism",
    "grade": 7,
    "title": "Tourism in Mauritius",
    "summary": "Why visitors come to Mauritius, where they come from, how tourism helps and harms the island, and what sustainable tourism looks like.",
    "sections": [
      {
        "title": "Why tourists come",
        "body": "Tourism is one of the main pillars of the Mauritian economy. Before the 2020 pandemic, close to **1.4 million** tourists arrived in a year, more than the island's population.\n\n**Attractions:**\n\n- **Physical**: warm tropical climate, white beaches, calm **lagoons** and coral reefs, mountains, waterfalls, the Black River Gorges.\n- **Human**: luxury hotels, friendly people, many cultures, festivals, food, heritage sites such as **Le Morne** and the **Aapravasi Ghat**, both UNESCO World Heritage Sites.\n- **Access**: the international airport at **Plaine Magnien** and flights from Europe, Africa and Asia.\n\nThe main markets include **France**, **Réunion**, the **United Kingdom**, **South Africa**, **Germany** and **India**.\n\nMost hotels are on the coast, especially in the north (Grand Baie), the east (Belle Mare) and the west (Flic en Flac, Le Morne)."
      },
      {
        "title": "Benefits and problems",
        "body": "| Benefits | Problems |\n|---|---|\n| **Jobs** in hotels, restaurants, taxis, guiding, crafts | many jobs are **seasonal** or low-paid |\n| **Foreign currency** to pay for imports | some profit goes to foreign owners (**leakage**) |\n| better roads, airport and services | hotels can block public **access** to beaches |\n| markets for local farmers and artisans | **pressure on the environment**: reefs, water use, waste |\n| | dependence: in 2020 the borders closed and tourism almost stopped |\n\n**Example:** if a hotel of 200 rooms is 75 % full, 200 × 75 ÷ 100 = **150** rooms are occupied.\n\n**Sustainable tourism** aims to protect nature and culture and share the benefits with local people: limiting new buildings on the coast, saving water and energy in hotels, protecting marine parks, buying local food and crafts, **ecotourism** such as guided walks in nature reserves, and keeping public beaches open to all Mauritians."
      },
      {
        "title": "Types of tourism and the tourist industry",
        "body": "**Types of tourism in Mauritius:**\n\n| Type | What visitors do | Examples |\n|---|---|---|\n| **Beach (sun, sea and sand)** | relax, swim, water sports | Grand Baie, Belle Mare |\n| **Ecotourism** | explore nature with care | Black River Gorges, Île aux Aigrettes, Vallée de Ferney |\n| **Cultural and heritage** | visit historic sites, festivals, food | Aapravasi Ghat, Le Morne, Port Louis market |\n| **Weddings and honeymoons** | celebrate in a hotel or on the beach | many coastal hotels |\n| **Conference and business** | meetings, events | hotels with conference halls |\n| **Medical and wellness** | treatments, spas | clinics, spa hotels |\n\n**The tourist industry links to many jobs.** Besides hotels, it supports **direct** jobs (hotel staff, tour guides, taxi drivers) and **indirect** jobs (farmers and fishers selling food to hotels, builders, laundries, craft makers). This chain of spending is called the **multiplier effect**: money spent by a tourist is spent again by the workers and businesses who receive it.\n\n**Seasons:** many European visitors come in the **southern hemisphere summer and spring**, to escape their winter, so some months are busier than others. Visitors from Réunion and South Africa often come in school holidays.\n\n**Carrying capacity:** the number of visitors a place can take before it is damaged or spoiled. Too many boats over one coral patch, or too many walkers on one path, can harm the very attractions people come to see."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Occupancy.** A hotel has 160 rooms. On one night 120 are occupied. Occupancy = 120 ÷ 160 × 100 = **75 %**.\n\n**Example 2: Percentage change (made-up figures).** Arrivals at a small guest house were 800 in one year and 1 000 the next. Increase = 1 000 − 800 = 200. Percentage increase = 200 ÷ 800 × 100 = **25 %**.\n\n**Example 3: Reading a bar chart of visitors by country (made-up figures).** France 300, Réunion 150, UK 140, South Africa 110, Germany 100 (thousands).\n\n- Largest market: **France**.\n- France and Réunion together: 300 + 150 = **450 thousand**.\n- Total of the five: 300 + 150 + 140 + 110 + 100 = **800 thousand**.\n\n**Example 4: Model \"discuss\" paragraph.** *One benefit of tourism is jobs. Hotels, restaurants and tour companies employ many people, and farmers and fishers sell food to hotels through the multiplier effect. However, a problem is that many jobs are seasonal and some profits leave the country as leakage, for example when hotels are foreign-owned or import their food. Overall, tourism helps Mauritius most when hotels buy local products and train and promote Mauritian staff.*\n\nWhy it works: benefit + evidence, problem + evidence, then a **balanced conclusion with a suggestion**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Giving only benefits or only problems** when the question says \"discuss\".\n- **Mixing up physical and human attractions.** Beaches and climate are physical; hotels, food and festivals are human.\n- **Misusing \"leakage\".** It means tourist money leaving the country, not water leaking from hotels.\n- **Calculating percentages the wrong way round.** Occupancy = rooms used ÷ total rooms × 100.\n- **Vague suggestions** such as \"be more eco\". Say exactly what to do and why it helps.\n- **Forgetting indirect jobs** such as farmers, fishers and craft makers."
      }
    ],
    "facts": [
      {
        "name": "Importance",
        "note": "Tourism is a main pillar of the economy; close to 1.4 million arrivals a year before 2020."
      },
      {
        "name": "Main markets",
        "note": "France, Réunion, the United Kingdom, South Africa, Germany and India."
      },
      {
        "name": "Leakage",
        "note": "Tourist money that leaves the country, e.g. profits to foreign owners or paying for imports."
      },
      {
        "name": "Sustainable tourism",
        "note": "Tourism that protects the environment and culture and benefits local people over the long term."
      },
      {
        "name": "Multiplier effect",
        "note": "Tourist spending passes on through the economy as workers and suppliers spend their income."
      },
      {
        "name": "Carrying capacity",
        "note": "The number of visitors a place can take before it is damaged or the experience is spoiled."
      },
      {
        "name": "Ecotourism",
        "note": "Responsible travel to natural areas that protects the environment and benefits local people."
      }
    ],
    "quiz": [
      {
        "q": "Which is a human attraction for tourists?",
        "options": [
          "Coral reefs",
          "Warm climate",
          "Waterfalls",
          "Heritage sites such as the Aapravasi Ghat"
        ],
        "answer": 3,
        "why": "Heritage sites are made by people; the others are physical attractions."
      },
      {
        "q": "What is 'leakage' in tourism?",
        "options": [
          "Tourist money that leaves the country",
          "Water wasted by hotels",
          "Oil spilled by boats",
          "Tourists leaving early"
        ],
        "answer": 0,
        "why": "Leakage is income that flows out, e.g. to foreign owners or for imports."
      },
      {
        "q": "A hotel has 240 rooms and is 50 % full. How many rooms are occupied?",
        "options": [
          "50",
          "190",
          "120",
          "240"
        ],
        "answer": 2,
        "why": "50 % of 240 = 120."
      },
      {
        "q": "Which is an example of sustainable tourism?",
        "options": [
          "Building hotels on every beach",
          "A guided nature walk led by local guides",
          "Anchoring boats on coral",
          "Importing all hotel food"
        ],
        "answer": 1,
        "why": "It protects nature and gives income to local people."
      },
      {
        "q": "A hotel has 300 rooms and 210 are occupied. What is the occupancy rate?",
        "options": [
          "90 %",
          "30 %",
          "70 %",
          "63 %"
        ],
        "answer": 2,
        "why": "210 ÷ 300 × 100 = 70 %."
      },
      {
        "q": "A farmer sells vegetables to a hotel. This job is…",
        "options": [
          "a direct tourism job",
          "not linked to tourism",
          "an example of leakage",
          "an indirect tourism job"
        ],
        "answer": 3,
        "why": "The farmer earns from tourism without working in the hotel itself."
      },
      {
        "q": "What is carrying capacity?",
        "options": [
          "How many visitors a place can take before it is damaged",
          "The number of bags a tourist can bring",
          "The size of the airport",
          "How many rooms a hotel has"
        ],
        "answer": 0,
        "why": "Beyond it, the environment or visitors' experience suffers."
      },
      {
        "q": "Visitors rise from 500 to 600. What is the percentage increase?",
        "options": [
          "100 %",
          "20 %",
          "10 %",
          "16.7 %"
        ],
        "answer": 1,
        "why": "100 ÷ 500 × 100 = 20 %."
      },
      {
        "q": "Which is an example of ecotourism in Mauritius?",
        "options": [
          "A shopping trip in a mall",
          "A night in a casino",
          "A guided nature walk on Île aux Aigrettes",
          "A golf tournament"
        ],
        "answer": 2,
        "why": "It is a small-group visit to a protected natural area."
      },
      {
        "q": "Which is a human attraction?",
        "options": [
          "Warm climate",
          "Coral reefs",
          "Waterfalls",
          "Local food and festivals"
        ],
        "answer": 3,
        "why": "Food and festivals are made by people."
      }
    ],
    "written": {
      "prompt": "\"Tourism does more good than harm for Mauritius.\" Discuss this statement. Give at least two benefits and two problems, then give your own conclusion with one suggestion to make tourism more sustainable.",
      "outline": "Benefits, any two explained: jobs; foreign currency; infrastructure; markets for local goods (2). Problems, any two explained: environmental damage to reefs/beaches; water and energy use; leakage; seasonal/low-paid work; beach access; dependence shown in 2020 (2). Conclusion that weighs both sides (1). A realistic sustainability suggestion explained (1). Uses Mauritian examples (1)."
    },
    "cards": [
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
      ],
      [
        "What is the multiplier effect?",
        "Tourist money being spent again by workers and suppliers."
      ],
      [
        "Direct vs indirect tourism job?",
        "Direct: hotel worker. Indirect: farmer selling to the hotel."
      ],
      [
        "What is carrying capacity?",
        "The visitor limit before a place is damaged."
      ],
      [
        "Formula for occupancy?",
        "Rooms occupied ÷ total rooms × 100."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two physical and two human attractions of Mauritius. (b) A guest house has 20 rooms and 15 are full. Calculate the occupancy rate.",
        "outline": "(a) Physical, any two: beaches, lagoons, reefs, climate, mountains, waterfalls (2). Human, any two: hotels, food, festivals, heritage sites, culture, friendly people (2). (b) 15 ÷ 20 × 100 = 75 % (2). Total 6."
      },
      {
        "prompt": "A company plans a new 300-room hotel on a quiet beach in the south of Mauritius, near a fishing village. (a) Describe two ways the village could benefit. (b) Describe two problems the hotel could cause for the village and the lagoon. (c) Suggest three conditions the government should set before allowing it, and explain how each makes the project more sustainable.",
        "outline": "(a) Any two with explanation: jobs for local people, sales of fish/vegetables/crafts (multiplier effect), better roads and services (2 + 2). (b) Any two with explanation: loss of public beach access, pollution/waste into lagoon, damage to reef from boats, water shortages, rising land prices, cultural change (2 + 2). (c) Three conditions with explanation, e.g. keep public access to the beach, treat waste water, set back from the shore, hire and train local staff, buy local food, limit size or boat numbers (1 condition + 1 explanation each = 6). Total 14."
      }
    ]
  },
  {
    "id": "citizenship-g7",
    "grade": 7,
    "title": "Rights and responsibilities of a citizen",
    "summary": "What human rights and children's rights are, how the Constitution protects them, and the responsibilities that come with being a citizen of Mauritius.",
    "sections": [
      {
        "title": "Rights",
        "body": "A **right** is something every person is entitled to, simply because they are human. A **citizen** is a member of a country with rights and duties there.\n\n**Where our rights come from:**\n\n- The **Constitution of Mauritius** (1968), the country's highest law. Its chapter on **fundamental rights and freedoms** protects, for example, the right to **life**, personal **liberty**, freedom of **expression**, freedom of **conscience and religion**, freedom of **assembly**, and protection from **discrimination**.\n- The **Universal Declaration of Human Rights** (United Nations, **1948**).\n- The **UN Convention on the Rights of the Child** (1989), which Mauritius has signed. Children have the right to **education**, **health care**, **protection** from harm and exploitation, **play**, and to **be heard** in matters that affect them.\n\nThe **Ombudsperson for Children** in Mauritius looks into complaints about children's rights."
      },
      {
        "title": "Responsibilities",
        "body": "Rights come with **responsibilities** (duties). My rights end where they harm the rights of others.\n\n| Right | Matching responsibility |\n|---|---|\n| freedom of expression | speak respectfully; do not spread lies or hate |\n| education | attend, learn, respect teachers and classmates |\n| a clean environment | do not litter; save water and energy |\n| to vote (from age **18**) | find out about candidates and vote |\n| protection by the law | obey the law; pay taxes as an adult |\n\n**Being an active citizen** means taking part: helping neighbours, volunteering, joining a clean-up of a beach, respecting people of all cultures and religions, and voting in **elections**, held at least every **five years**.\n\nMauritius is a **democracy**: people choose their representatives, laws apply to everyone equally (**rule of law**), and courts are independent."
      },
      {
        "title": "How Mauritius is governed",
        "body": "Mauritius became **independent** on **12 March 1968** and a **republic** on **12 March 1992**. It is a **parliamentary democracy**.\n\n**Three branches of the state**, kept separate so no one holds all the power:\n\n| Branch | Who | Job |\n|---|---|---|\n| **Legislature** | the **National Assembly** (Parliament) | makes laws |\n| **Executive** | the **Prime Minister** and the **Cabinet** of ministers | runs the country and carries out laws |\n| **Judiciary** | the **courts**, led by the **Supreme Court** | judges whether laws are broken and settles disputes |\n\n**Key people:**\n\n- The **President** is the **head of state**, with mainly ceremonial duties, and is elected by the National Assembly.\n- The **Prime Minister** is the **head of government**, usually the leader of the party or alliance with a majority in the National Assembly.\n\n**Elections:** voters in each constituency elect members of the National Assembly at a **general election**, held at least every **five years**. Voting is by **secret ballot**, so nobody can see how you voted. Citizens can vote from age **18**.\n\n**Local government:** **municipal councils** run towns (such as Port Louis and Curepipe), and **district and village councils** run rural areas. They look after local roads, markets, street lighting, rubbish collection and sports grounds. **Rodrigues** has its own **Regional Assembly**, which manages many of the island's own affairs.\n\n**Rule of law:** everybody, including the government, must obey the law, and anyone accused of a crime has the right to a fair trial."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Right and responsibility (model answer).**\n\n*Right: freedom of expression. This comes from the Constitution of Mauritius, which protects the right to hold and share opinions. The responsibility that goes with it is to speak respectfully and not to spread lies or hate about others, online or offline. For example, I can post my view about a football match, but I must not post insults about a classmate.*\n\nWhy it works: it names the **right**, its **source**, a matching **responsibility** and a concrete **example**.\n\n**Example 2: Which branch?** Match each action to a branch.\n\n- Parliament votes for a new road-safety law → **legislature**.\n- A minister announces how the law will be put into practice → **executive**.\n- A magistrate fines a driver who broke the law → **judiciary**.\n\n**Example 3: Balancing rights.** A group wants to play loud music in a public garden at midnight. Their right: freedom of **assembly** and **expression**. Neighbours' right: **rest and a peaceful home**. A fair solution: allow the event but with a time limit and volume rules. **Rights have limits when they harm the rights of others.**\n\n**Example 4: Being an active citizen.** A class notices rubbish on a beach. Steps: plan a clean-up with the village council, ask an adult to organise safety, sort waste for recycling, and write to the council asking for more bins. This uses the **right to take part** and the **responsibility to care for the environment**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up the President and the Prime Minister.** The President is head of state; the Prime Minister leads the government.\n- **Saying independence was in 1992.** Independence: **1968**; republic: **1992**.\n- **Treating rights as having no limits.** Rights must be balanced against other people's rights.\n- **Confusing the branches.** Parliament makes laws; the government carries them out; courts judge.\n- **Writing a right without its source.** Name the Constitution or the UN Convention.\n- **Thinking citizenship is only about voting.** Volunteering, respecting others and caring for the environment count too."
      }
    ],
    "facts": [
      {
        "name": "Right",
        "note": "Something every person is entitled to; rights are protected by the Constitution and international agreements."
      },
      {
        "name": "Constitution of Mauritius",
        "note": "The highest law (1968); protects fundamental rights and freedoms such as life, liberty, expression and religion."
      },
      {
        "name": "Convention on the Rights of the Child",
        "note": "UN agreement of 1989 giving children rights to education, health, protection, play and to be heard."
      },
      {
        "name": "Responsibility",
        "note": "A duty that comes with a right, such as respecting others, obeying laws and voting."
      },
      {
        "name": "Independence and republic",
        "note": "Mauritius became independent on 12 March 1968 and a republic on 12 March 1992."
      },
      {
        "name": "Three branches",
        "note": "Legislature (National Assembly makes laws), executive (Prime Minister and Cabinet), judiciary (courts)."
      },
      {
        "name": "President and Prime Minister",
        "note": "The President is head of state; the Prime Minister is head of government."
      }
    ],
    "quiz": [
      {
        "q": "What is the highest law in Mauritius?",
        "options": [
          "The Constitution",
          "The Code Noir",
          "The school rules",
          "The Treaty of Paris"
        ],
        "answer": 0,
        "why": "The Constitution is the supreme law; other laws must agree with it."
      },
      {
        "q": "At what age can a citizen vote in Mauritian elections?",
        "options": [
          "16",
          "21",
          "25",
          "18"
        ],
        "answer": 3,
        "why": "Citizens can vote from 18."
      },
      {
        "q": "Which is a responsibility that goes with freedom of expression?",
        "options": [
          "Speaking as loudly as possible",
          "Never giving opinions",
          "Speaking respectfully and not spreading lies",
          "Only agreeing with others"
        ],
        "answer": 2,
        "why": "Free speech must not harm others through lies or hate."
      },
      {
        "q": "Which right is protected by the Convention on the Rights of the Child?",
        "options": [
          "The right to drive at 12",
          "The right to education",
          "The right to vote at 10",
          "The right to skip school"
        ],
        "answer": 1,
        "why": "Every child has the right to education."
      },
      {
        "q": "Which branch of the state makes laws?",
        "options": [
          "The legislature (National Assembly)",
          "The judiciary",
          "The police",
          "The municipal council"
        ],
        "answer": 0,
        "why": "The National Assembly debates and passes laws."
      },
      {
        "q": "When did Mauritius become a republic?",
        "options": [
          "1968",
          "1992",
          "1835",
          "1810"
        ],
        "answer": 1,
        "why": "Mauritius became a republic on 12 March 1992."
      },
      {
        "q": "Who is the head of government in Mauritius?",
        "options": [
          "The President",
          "The Chief Justice",
          "The Prime Minister",
          "The Mayor of Port Louis"
        ],
        "answer": 2,
        "why": "The Prime Minister leads the government; the President is head of state."
      },
      {
        "q": "Why is voting done by secret ballot?",
        "options": [
          "So votes are counted faster",
          "So only adults can vote",
          "So candidates do not know the date",
          "So people can vote freely without pressure"
        ],
        "answer": 3,
        "why": "Secrecy protects voters from being pressured or punished for their choice."
      },
      {
        "q": "Which body runs local services such as markets and street lights in a town?",
        "options": [
          "The municipal council",
          "The Supreme Court",
          "The United Nations",
          "The President's office"
        ],
        "answer": 0,
        "why": "Municipal councils manage town services."
      },
      {
        "q": "A court decides whether someone broke the law. This is the job of the…",
        "options": [
          "legislature",
          "judiciary",
          "executive",
          "electorate"
        ],
        "answer": 1,
        "why": "The judiciary is the system of courts and judges."
      }
    ],
    "written": {
      "prompt": "Choose three rights that you have as a young person in Mauritius. For each, explain where it comes from and describe a responsibility that goes with it. Then explain one way you could be an active citizen in your community.",
      "outline": "Three rights correctly named, e.g. education, expression, religion, protection, health (3). Source for each: Constitution of Mauritius and/or UN Convention on the Rights of the Child / Universal Declaration (1). A matching responsibility for each, explained (3). One realistic action as an active citizen, e.g. beach clean-up, helping a neighbour, school council, respecting others (1)."
    },
    "cards": [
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
      ],
      [
        "Three branches of the state?",
        "Legislature, executive, judiciary."
      ],
      [
        "Head of state vs head of government?",
        "President vs Prime Minister."
      ],
      [
        "Year Mauritius became a republic?",
        "1992."
      ],
      [
        "What does a municipal council do?",
        "Runs town services: markets, lighting, rubbish, local roads."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two rights protected by the Constitution of Mauritius. (b) Give two rights children have under the UN Convention on the Rights of the Child. (c) At what age can a citizen vote?",
        "outline": "(a) Any two: life, liberty, freedom of expression, conscience and religion, assembly, protection from discrimination (2). (b) Any two: education, health care, protection from harm, play, to be heard (2). (c) 18 (1). Total 5."
      },
      {
        "prompt": "Your village has no safe place for children to play, and traffic is fast on the main road. (a) Which rights of children are affected? (b) Which level of government would you contact, and why? (c) Plan three actions your class could take as active citizens, and explain the responsibility each shows.",
        "outline": "(a) Right to play (1); right to protection/safety (1); possibly health (1). (b) Village or district council (1) because it manages local roads, play areas and services (1). (c) Three realistic actions, e.g. petition or letter to the council, survey of families, presentation at a council meeting, road-safety posters, cleaning a site to propose as playground (1 each = 3); responsibility linked to each, e.g. respect for the law, peaceful participation, caring for the community (1 each = 3). Total 11."
      }
    ]
  },
  {
    "id": "revision-g7-hg",
    "grade": 7,
    "title": "Year revision: people and places",
    "summary": "A review of the Grade 7 year in geography and history, with skills for map reading, timelines and answering longer questions.",
    "sections": [
      {
        "title": "Geography recap",
        "body": "**The Earth:** layers (crust, mantle, outer and inner core); rotation (24 h, day and night) and revolution (365¼ days); tilt causes seasons. **Latitude** north/south of the Equator, **longitude** east/west of Greenwich. Mauritius is about **20° S, 57.5° E**, GMT + 4.\n\n**Weather and climate:** two seasons; south-east trade winds; wetter east and plateau, drier west; cyclones January–March.\n\n**Rivers and coasts:** source → tributaries → mouth; erosion, transport, deposition; rivers flow outwards from the plateau; reef-protected lagoons and beaches, cliffs in the south.\n\n**Reefs and lagoons:** polyps and algae; need warm, clear, shallow, salty water; threats (bleaching, silt, overfishing, oil) and marine parks at Blue Bay and Balaclava.\n\n**Resources and tourism:** renewable vs non-renewable; no fossil fuels; bagasse, solar and wind; tourism benefits and problems; sustainability.\n\n**Map skills to practise:** four- and six-figure grid references, compass directions, scale (1 cm on a 1 : 50 000 map = **500 m**)."
      },
      {
        "title": "History recap and exam skills",
        "body": "**Timeline:**\n\n| Date | Event |\n|---|---|\n| 1498 | Vasco da Gama reaches India |\n| 1598 | Dutch name the island Mauritius |\n| 1638–1710 | Dutch settlement (with a gap 1658–1664) |\n| 1715 / 1721 | French claim and settle Isle de France |\n| 1735–1746 | La Bourdonnais governor |\n| 1810 | Battle of Grand Port; British capture |\n| 1835 | Abolition of slavery |\n| 1834–early 1920s | Indentured labourers arrive |\n| 1867 / 1869 | Malaria epidemic; Suez Canal opens |\n| 1968 | Independence and the Constitution |\n\n**Sources:** primary vs secondary; origin, purpose, content, corroboration; bias.\n\n**Answering longer questions:** use **PEE**: make a **P**oint, give **E**vidence (a date, a name, a figure), then **E**xplain how it answers the question. For \"how far do you agree\" questions, give both sides, then a **conclusion** that says which side is stronger and why."
      },
      {
        "title": "Map skills",
        "body": "**Compass points:** N, NE, E, SE, S, SW, W, NW. Port Louis is on the **north-west** coast; Mahébourg is in the **south-east**.\n\n**Grid references:**\n\n- The lines going up the map (**eastings**) are numbered along the bottom; the lines going across (**northings**) are numbered up the side.\n- **Four-figure reference**: the easting, then the northing of the **bottom-left corner** of the square. Remember: **\"along the corridor, then up the stairs.\"**\n- **Six-figure reference**: imagine each square split into tenths and add a third digit to each part. In **245 367**, the easting is line **24** plus **5** tenths across, and the northing is line **36** plus **7** tenths up.\n\n**Scale:**\n\n| Scale | 1 cm on the map = |\n|---|---|\n| 1 : 25 000 | 250 m |\n| 1 : 50 000 | 500 m |\n| 1 : 100 000 | 1 km |\n\nTo measure a curved route, lay a piece of string along it, then measure the string against the scale.\n\n**Height on maps:** **contour lines** join places of the same height; lines close together mean a **steep** slope; far apart mean **gentle**. **Spot heights** give the height of a point; **trig points** are survey points on high ground. The highest point of Mauritius is **Piton de la Petite Rivière Noire** (about 828 m).\n\n**Symbols and key:** every map has a **key** explaining its symbols (roads, rivers, churches, temples, mosques, sugar mills)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Scale.** On a 1 : 25 000 map, two villages are 6 cm apart. Real distance = 6 × 25 000 = 150 000 cm = **1.5 km**.\n\n**Example 2: Time zones.** A match starts at 7:00 pm in Mauritius (GMT + 4). In London (GMT) it is 7 − 4 = **3:00 pm**.\n\n**Example 3: Timeline gaps.** How many years between the French claim (1715) and the British capture (1810)? 1810 − 1715 = **95 years**.\n\n**Example 4: PEE paragraph on sugar.**\n\n- **Point:** *Sugar shaped the people of Mauritius.*\n- **Evidence:** *After slavery was abolished in 1835, almost half a million indentured labourers were brought, mostly from India, to work on sugar estates.*\n- **Explain:** *This is why people of Indian origin form the largest part of the population today, so sugar changed who lives in Mauritius.*\n\n**Example 5: Answering \"how far do you agree\".** Plan:\n\n1. Introduction: say what you will argue.\n2. Paragraph agreeing (PEE).\n3. Paragraph disagreeing (PEE), e.g. tourism, independence, the reef.\n4. **Conclusion**: which side is stronger, and why."
      },
      {
        "title": "Common mistakes",
        "body": "- **Giving the northing before the easting.** Along the corridor first, then up the stairs.\n- **Forgetting to convert cm to km.** 100 000 cm = 1 km.\n- **Writing a list of facts with no explanation.** Every piece of evidence needs an \"Explain\" sentence.\n- **No conclusion** in a \"how far do you agree\" answer.\n- **Mixing up dates**: 1598 (named), 1638 (Dutch settle), 1715 (French claim), 1810 (British), 1835 (abolition), 1968 (independence).\n- **Not reading the question**: \"describe\" needs what; \"explain\" needs why."
      }
    ],
    "facts": [
      {
        "name": "Key history dates",
        "note": "1598 Dutch name; 1638 Dutch settle; 1715 French claim; 1810 British capture; 1835 abolition; 1968 independence."
      },
      {
        "name": "Map scale",
        "note": "On a 1 : 50 000 map, 1 cm represents 50 000 cm = 500 m."
      },
      {
        "name": "PEE paragraph",
        "note": "Point, Evidence, Explain."
      },
      {
        "name": "Key geography facts",
        "note": "Mauritius about 20° S, 57.5° E; fringing reef; rivers radiate from the central plateau; GMT + 4."
      },
      {
        "name": "Grid references",
        "note": "Read eastings (along) first, then northings (up): 'along the corridor, then up the stairs'."
      },
      {
        "name": "Contour lines",
        "note": "Lines joining points of equal height; close together means steep, far apart means gentle."
      },
      {
        "name": "Highest point of Mauritius",
        "note": "Piton de la Petite Rivière Noire, about 828 m."
      }
    ],
    "quiz": [
      {
        "q": "Put in order: (A) French settle, (B) Dutch name the island, (C) slavery abolished.",
        "options": [
          "A, B, C",
          "B, C, A",
          "B, A, C",
          "C, B, A"
        ],
        "answer": 2,
        "why": "Dutch name 1598, French settle 1721, abolition 1835."
      },
      {
        "q": "On a 1 : 50 000 map, two villages are 4 cm apart. How far apart are they really?",
        "options": [
          "2 km",
          "4 km",
          "20 km",
          "200 m"
        ],
        "answer": 0,
        "why": "4 × 500 m = 2 000 m = 2 km."
      },
      {
        "q": "Which of these is a renewable resource used for electricity in Mauritius?",
        "options": [
          "Coal",
          "Diesel",
          "Natural gas",
          "Bagasse"
        ],
        "answer": 3,
        "why": "Bagasse comes from sugar cane, which regrows each season."
      },
      {
        "q": "In a PEE paragraph, the second E stands for…",
        "options": [
          "Example",
          "Explain",
          "Ending",
          "Event"
        ],
        "answer": 1,
        "why": "Point, Evidence, Explain: you explain how the evidence answers the question."
      },
      {
        "q": "In a grid reference, which number comes first?",
        "options": [
          "The northing (up)",
          "The height",
          "The easting (along)",
          "The scale"
        ],
        "answer": 2,
        "why": "Along the corridor, then up the stairs."
      },
      {
        "q": "On a 1 : 25 000 map, a road is 8 cm long. How long is it really?",
        "options": [
          "20 km",
          "200 m",
          "8 km",
          "2 km"
        ],
        "answer": 3,
        "why": "8 × 25 000 = 200 000 cm = 2 km."
      },
      {
        "q": "Contour lines very close together show…",
        "options": [
          "a steep slope",
          "flat land",
          "a river",
          "a road"
        ],
        "answer": 0,
        "why": "The height changes quickly over a short distance."
      },
      {
        "q": "How many years passed between the French claim (1715) and the British capture (1810)?",
        "options": [
          "105",
          "95",
          "85",
          "115"
        ],
        "answer": 1,
        "why": "1810 − 1715 = 95 years."
      },
      {
        "q": "In which direction from Port Louis is Mahébourg?",
        "options": [
          "North-west",
          "North-east",
          "South-east",
          "West"
        ],
        "answer": 2,
        "why": "Port Louis is on the north-west coast; Mahébourg is in the south-east."
      },
      {
        "q": "What is the highest point of Mauritius?",
        "options": [
          "Le Pouce",
          "Le Morne Brabant",
          "Pieter Both",
          "Piton de la Petite Rivière Noire"
        ],
        "answer": 3,
        "why": "It rises to about 828 m in the south-west."
      }
    ],
    "written": {
      "prompt": "\"Sugar shaped the history and geography of Mauritius more than anything else.\" How far do you agree? Use evidence from at least two historical periods and one geography topic.",
      "outline": "History: Dutch brought cane from Java (1); French expanded sugar under La Bourdonnais, worked by enslaved people (1); after 1835 indentured labour came for the sugar estates, shaping today's population; railways built for sugar (2). Geography: cane on volcanic soils covers much farmland; bagasse for electricity (1). Other side: tourism, the sea, the port, the reef, trade routes also important (1). Clear conclusion using PEE (2)."
    },
    "cards": [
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
      ],
      [
        "Close contour lines mean…?",
        "A steep slope."
      ],
      [
        "1 cm on a 1 : 25 000 map = ?",
        "250 m."
      ],
      [
        "Highest point of Mauritius?",
        "Piton de la Petite Rivière Noire (about 828 m)."
      ],
      [
        "Eastings or northings first?",
        "Eastings (along), then northings (up)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give the dates of: the Dutch naming of Mauritius, the British capture, the abolition of slavery and independence. (b) On a 1 : 50 000 map, two towns are 7 cm apart. How far apart are they in km?",
        "outline": "(a) 1598, 1810, 1835, 1968 (1 each = 4). (b) 7 × 50 000 = 350 000 cm (1) = 3.5 km (1). Total 6."
      },
      {
        "prompt": "\"The sea has been more important to Mauritius than the land.\" How far do you agree? Use evidence from history (for example the early voyages, the port and the arrival of labourers) and geography (for example reefs, fishing, tourism, the EEZ and sugar cane farming).",
        "outline": "Sea important (up to 4): stopover on sea routes; Port Louis as naval base and port; people arrived by sea (enslaved, indentured); reefs and lagoons protect coast and support fishing; tourism built on beaches and lagoons; large EEZ and ocean economy. Land important (up to 3): fertile volcanic soil for sugar, which dominated the economy and shaped the population; rivers and reservoirs for water; plateau towns. Use of PEE with dates or facts (2). Balanced conclusion with reason (1). Total 10."
      }
    ]
  }
];
