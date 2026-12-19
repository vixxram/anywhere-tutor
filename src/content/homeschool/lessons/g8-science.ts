import type { HsLesson } from "../types";

// Grade 8 science: the full year, one lesson per unit of the year plan, in order.

export const g8Science: HsLesson[] = [
  {
    id: "nutrition-g8",
    grade: 8,
    title: "Food, digestion and enzymes",
    summary: "Follow food through the digestive system and learn how enzymes break large food molecules into small ones the body can absorb.",
    sections: [
      {
        title: "Nutrients and the digestive system",
        body: "Food contains **nutrients**: carbohydrates, proteins, fats (lipids), vitamins, minerals, fibre and water. Large molecules such as **starch**, **proteins** and **fats** are too big to pass into the blood, so they must be **digested**: broken down into small, soluble molecules.\n\n**The journey of food**\n\n| Organ | What happens |\n|---|---|\n| **Mouth** | teeth chew (mechanical digestion); saliva contains amylase |\n| **Oesophagus** | muscles push food down by **peristalsis** |\n| **Stomach** | churns food; acid kills bacteria; protease starts digesting protein |\n| **Small intestine** | most digestion finishes here; small molecules are **absorbed** into the blood through **villi** |\n| **Large intestine** | water is absorbed |\n| **Rectum / anus** | faeces (undigested food, mainly fibre) are stored and removed |\n\nThe **liver** makes **bile**, stored in the gall bladder, which breaks fat into small droplets. The **pancreas** makes several enzymes and releases them into the small intestine."
      },
      {
        title: "Enzymes",
        body: "**Enzymes** are proteins that act as **biological catalysts**: they speed up reactions without being used up.\n\n| Enzyme | Breaks down | Into |\n|---|---|---|\n| **Amylase** | starch | sugars (maltose, then glucose) |\n| **Protease** | proteins | amino acids |\n| **Lipase** | fats | fatty acids and glycerol |\n\n**Lock and key**: each enzyme has an **active site** that fits only one type of molecule (its substrate), like a key fits one lock.\n\n**Factors affecting enzymes**\n\n- **Temperature**: human enzymes work best at about **37 °C**. Above about 45 °C the active site changes shape and the enzyme is **denatured** (it stops working for good).\n- **pH**: stomach protease works best in acid (about pH 2); most enzymes in the small intestine prefer about pH 7–8.\n\n**Food test reminder**: iodine turns from orange-brown to **blue-black** with starch. If you chew bread for a few minutes, it starts to taste sweet as amylase turns starch into sugar."
      }
    ],
    facts: [
      {
        name: "Digestion",
        note: "Breaking large insoluble food molecules into small soluble ones that can be absorbed."
      },
      {
        name: "Enzyme",
        note: "A protein that speeds up a reaction (biological catalyst) and is not used up."
      },
      {
        name: "Amylase, protease, lipase",
        note: "Starch → sugars; proteins → amino acids; fats → fatty acids and glycerol."
      },
      {
        name: "Denatured",
        note: "An enzyme whose active site has changed shape (e.g. by high temperature) so it no longer works."
      },
      {
        name: "Villi",
        note: "Finger-like folds in the small intestine that give a large surface area for absorption."
      }
    ],
    quiz: [
      {
        q: "Which enzyme digests starch?",
        options: [
          "Protease",
          "Lipase",
          "Amylase",
          "Bile"
        ],
        answer: 2,
        why: "Amylase breaks starch into sugars."
      },
      {
        q: "Where are most digested food molecules absorbed into the blood?",
        options: [
          "Small intestine",
          "Stomach",
          "Large intestine",
          "Oesophagus"
        ],
        answer: 0,
        why: "The small intestine has villi that absorb digested food."
      },
      {
        q: "Proteins are broken down into…",
        options: [
          "glucose",
          "fatty acids",
          "glycerol",
          "amino acids"
        ],
        answer: 3,
        why: "Protease breaks proteins into amino acids."
      },
      {
        q: "What happens to most human enzymes at 70 °C?",
        options: [
          "They work faster for ever",
          "They are denatured",
          "They turn into starch",
          "Nothing changes"
        ],
        answer: 1,
        why: "High temperature changes the active site's shape so the enzyme stops working."
      }
    ],
    written: {
      prompt: "Kavi mixes starch solution with amylase in test tubes at 20 °C, 37 °C and 60 °C. Every minute he tests a drop with iodine. Predict which tube loses its starch first and which may never lose it. Explain your predictions using the words 'active site' and 'denatured'.",
      outline: "37 °C loses starch first (iodine stays orange-brown soonest) because it is near the enzyme's best temperature; 20 °C slower because particles move and collide less; 60 °C may never lose starch because the enzyme is denatured: the active site changes shape so starch no longer fits. Mentions iodine blue-black = starch present."
    },
    cards: [
      [
        "Three digestive enzymes and their products?",
        "Amylase → sugars; protease → amino acids; lipase → fatty acids + glycerol."
      ],
      [
        "What does bile do?",
        "Breaks fat into small droplets (emulsifies it); made in the liver."
      ],
      [
        "Best temperature for human enzymes?",
        "About 37 °C."
      ],
      [
        "What is peristalsis?",
        "Waves of muscle contraction that push food along the gut."
      ]
    ]
  },
  {
    id: "respiration-g8",
    grade: 8,
    title: "Respiration and gas exchange",
    summary: "Understand respiration as the release of energy from glucose in every cell, and how the lungs exchange oxygen and carbon dioxide.",
    sections: [
      {
        title: "Respiration releases energy",
        body: "**Respiration** is a chemical reaction in **every living cell** that releases **energy** from food. It is not the same as breathing.\n\n**Aerobic respiration** (with oxygen), mainly in the **mitochondria**:\n\n**glucose + oxygen → carbon dioxide + water** (+ energy released)\n\nThe energy is used for muscle contraction, growth, keeping warm (about 37 °C) and active transport.\n\n**Anaerobic respiration** (without enough oxygen):\n\n- In **muscles** during hard exercise: **glucose → lactic acid** (+ a little energy). Lactic acid causes tiredness and cramp; afterwards you keep breathing hard to repay the **oxygen debt**.\n- In **yeast**: **glucose → ethanol + carbon dioxide** (+ energy). This is **fermentation**, used to make bread rise.\n\n| | Aerobic | Anaerobic |\n|---|---|---|\n| Oxygen needed? | yes | no |\n| Energy released | a lot | a little |\n| Products (humans) | CO₂ + water | lactic acid |"
      },
      {
        title: "Breathing and gas exchange",
        body: "Air travels: **nose/mouth → trachea → bronchi → bronchioles → alveoli**.\n\n**Breathing in (inhaling)**: intercostal muscles pull the ribs **up and out**; the **diaphragm contracts and flattens**; the chest volume increases, pressure falls, and air rushes in. **Breathing out** is the reverse.\n\n**Gas exchange** happens in the **alveoli** (tiny air sacs). Oxygen **diffuses** from the air into the blood; carbon dioxide diffuses from the blood into the air.\n\n**Alveoli are adapted** by having:\n\n- a huge **surface area** (millions of alveoli)\n- **thin walls**, one cell thick, for a short diffusion distance\n- a rich **blood supply**\n- a **moist** lining so gases dissolve\n\n| Gas | Inhaled air | Exhaled air |\n|---|---|---|\n| Oxygen | about 21% | about 16% |\n| Carbon dioxide | about 0.04% | about 4% |\n| Nitrogen | about 78% | about 78% |\n\n**Smoking** damages the alveoli and the cilia that clean the airways, and tar can cause lung cancer."
      }
    ],
    facts: [
      {
        name: "Aerobic respiration",
        note: "Glucose + oxygen → carbon dioxide + water, releasing a lot of energy; in mitochondria."
      },
      {
        name: "Anaerobic respiration in muscles",
        note: "Glucose → lactic acid, releasing a little energy."
      },
      {
        name: "Fermentation in yeast",
        note: "Glucose → ethanol + carbon dioxide."
      },
      {
        name: "Alveoli adaptations",
        note: "Large surface area, thin walls, good blood supply, moist lining."
      },
      {
        name: "Respiration vs breathing",
        note: "Respiration releases energy in cells; breathing moves air in and out of the lungs."
      }
    ],
    quiz: [
      {
        q: "What are the products of aerobic respiration?",
        options: [
          "Glucose and oxygen",
          "Lactic acid only",
          "Carbon dioxide and water",
          "Ethanol and oxygen"
        ],
        answer: 2,
        why: "Glucose + oxygen → carbon dioxide + water."
      },
      {
        q: "When you breathe in, the diaphragm…",
        options: [
          "relaxes and domes upward",
          "contracts and flattens",
          "stops moving",
          "pushes the ribs down"
        ],
        answer: 1,
        why: "Contraction flattens it, increasing chest volume."
      },
      {
        q: "Why do your legs ache after a long sprint?",
        options: [
          "Lactic acid builds up",
          "Too much oxygen",
          "Glucose turns to water",
          "Alveoli close"
        ],
        answer: 0,
        why: "Anaerobic respiration in muscles makes lactic acid."
      },
      {
        q: "Exhaled air contains about how much carbon dioxide?",
        options: [
          "0.04%",
          "21%",
          "78%",
          "4%"
        ],
        answer: 3,
        why: "CO₂ rises from about 0.04% to about 4% because cells release it."
      }
    ],
    written: {
      prompt: "Priya counts her breaths: 15 per minute at rest and 33 per minute after running. (a) Calculate the increase in breaths per minute. (b) Explain why her breathing rate goes up, using the word equation for aerobic respiration. (c) Explain why she keeps breathing fast for a few minutes after stopping.",
      outline: "(a) 33 − 15 = 18 more breaths per minute. (b) Muscles need more energy, so more aerobic respiration: glucose + oxygen → carbon dioxide + water; more oxygen must be taken in and more CO₂ removed. (c) Some anaerobic respiration made lactic acid; extra oxygen (oxygen debt) is needed to break it down."
    },
    cards: [
      [
        "Word equation for aerobic respiration?",
        "Glucose + oxygen → carbon dioxide + water (+ energy)."
      ],
      [
        "Where in the cell does aerobic respiration happen?",
        "Mitochondria."
      ],
      [
        "Four adaptations of alveoli?",
        "Large surface area, thin walls, good blood supply, moist."
      ]
    ]
  },
  {
    id: "microbes",
    grade: 8,
    title: "Micro-organisms and disease",
    summary: "Meet the main types of micro-organisms, learn how some cause disease and spread, and how the body and medicine defend against them.",
    sections: [
      {
        title: "Types of micro-organisms",
        body: "**Micro-organisms** (microbes) are living things too small to see without a microscope.\n\n| Type | Features | Useful example | Harmful example |\n|---|---|---|---|\n| **Bacteria** | single cells with no nucleus | making yoghurt; decomposing waste | food poisoning, cholera |\n| **Viruses** | much smaller; can only reproduce inside living cells | used in some vaccines | flu, measles, dengue |\n| **Fungi** | include yeasts and moulds | yeast in bread; penicillin from a mould | athlete's foot |\n| **Protists** | single cells with a nucleus | plankton feeding fish | malaria parasite |\n\nMicrobes that cause disease are called **pathogens**.\n\n**How diseases spread**\n\n- **Air**: droplets from coughs and sneezes (flu, colds)\n- **Water and food**: contaminated water or undercooked food (cholera, food poisoning)\n- **Contact**: touching infected people or surfaces\n- **Vectors**: animals that carry pathogens, such as the **Aedes mosquito**, which spreads **dengue**. In Mauritius, removing standing water from pots, tyres and gutters helps stop mosquitoes breeding."
      },
      {
        title: "Defence, vaccines and antibiotics",
        body: "**The body's barriers**\n\n- **Skin** blocks microbes.\n- **Mucus and cilia** in the airways trap and sweep out microbes.\n- **Stomach acid** kills many microbes in food.\n\n**White blood cells** fight pathogens that get in:\n\n- some **engulf** (swallow) microbes;\n- others make **antibodies**, which stick to a specific microbe and help destroy it.\n\n**Vaccination**: a vaccine contains dead or weakened pathogens (or parts of them). White blood cells make antibodies and **memory cells**, so if the real pathogen arrives, the body responds fast and you do not become ill.\n\n**Antibiotics** (such as penicillin, discovered by Alexander Fleming in 1928) kill **bacteria** but **not viruses**. Taking antibiotics when not needed, or not finishing the course, helps **resistant bacteria** develop.\n\n**Growth of bacteria**: in good conditions some bacteria divide every 20 minutes. Starting from 1 bacterium: after 20 min → 2, 40 min → 4, 60 min → 8, 2 hours → **64**. This is why food must be kept cool."
      }
    ],
    facts: [
      {
        name: "Pathogen",
        note: "A micro-organism that causes disease."
      },
      {
        name: "Four types of microbe",
        note: "Bacteria, viruses, fungi and protists."
      },
      {
        name: "Vector",
        note: "An animal that carries a pathogen between hosts, e.g. the Aedes mosquito for dengue."
      },
      {
        name: "Vaccine",
        note: "Dead or weakened pathogen (or part of one) that makes the body produce antibodies and memory cells."
      },
      {
        name: "Antibiotics",
        note: "Medicines that kill bacteria; they do not work against viruses."
      }
    ],
    quiz: [
      {
        q: "Antibiotics are NOT effective against…",
        options: [
          "bacteria causing food poisoning",
          "viruses such as flu",
          "bacteria in wounds",
          "bacteria causing cholera"
        ],
        answer: 1,
        why: "Antibiotics kill bacteria, not viruses."
      },
      {
        q: "Which microbe is used to make bread rise?",
        options: [
          "A virus",
          "A protist",
          "Yeast (a fungus)",
          "Cholera bacteria"
        ],
        answer: 2,
        why: "Yeast respires and releases carbon dioxide, which makes dough rise."
      },
      {
        q: "A bacterium divides every 20 minutes. Starting from one, how many are there after 1 hour?",
        options: [
          "3",
          "6",
          "16",
          "8"
        ],
        answer: 3,
        why: "1 → 2 → 4 → 8 after three divisions."
      },
      {
        q: "What do white blood cells make to target a specific pathogen?",
        options: [
          "Antibodies",
          "Enzymes for digestion",
          "Red blood cells",
          "Antibiotics"
        ],
        answer: 0,
        why: "Antibodies are made by white blood cells and match a specific microbe."
      }
    ],
    written: {
      prompt: "After heavy summer rains, there is a rise in dengue cases in a village. (a) Name the vector that spreads dengue. (b) Explain why rain increases cases. (c) Suggest three things families can do to reduce the spread. (d) Explain why antibiotics would not cure dengue.",
      outline: "(a) Aedes mosquito. (b) Rain leaves standing water where mosquitoes lay eggs, so more mosquitoes carry the virus. (c) Any three: empty water from pots, tyres, gutters; cover water containers; use nets/repellent; wear long sleeves; cooperate with spraying. (d) Dengue is caused by a virus; antibiotics only kill bacteria."
    },
    cards: [
      [
        "What is a pathogen?",
        "A microbe that causes disease."
      ],
      [
        "How does a vaccine protect you?",
        "It makes white blood cells produce antibodies and memory cells without you becoming ill."
      ],
      [
        "Who discovered penicillin, and when?",
        "Alexander Fleming, 1928."
      ]
    ]
  },
  {
    id: "human-reproduction",
    grade: 8,
    title: "Human reproduction and growing up",
    summary: "Learn the parts and jobs of the reproductive systems, the changes of puberty, and how a baby develops from fertilisation to birth.",
    sections: [
      {
        title: "Puberty and the reproductive systems",
        body: "**Puberty** is the stage, usually between about 10 and 16 years, when the body becomes able to reproduce. It is controlled by **hormones**: mainly **oestrogen** in girls and **testosterone** in boys. Everyone starts at a different time, and that is normal.\n\n**Changes in puberty**\n\n- Both: growth spurt, body hair, sweat and skin oils increase (spots), strong emotions.\n- Girls: breasts develop, hips widen, **periods (menstruation)** begin.\n- Boys: voice deepens, shoulders broaden, facial hair, sperm production begins.\n\n| Female organ | Job | Male organ | Job |\n|---|---|---|---|\n| **Ovaries** | release an egg (ovum); make hormones | **Testes** | make sperm and testosterone |\n| **Oviduct** (fallopian tube) | carries the egg; fertilisation happens here | **Sperm duct** | carries sperm |\n| **Uterus** (womb) | where a baby develops | **Glands** | add fluid to make semen |\n| **Cervix and vagina** | entrance to the uterus; birth canal | **Urethra / penis** | carry semen out of the body |\n\n**Menstrual cycle**: about **28 days**. The uterus lining thickens; an egg is released around **day 14** (**ovulation**); if the egg is not fertilised, the lining breaks down and leaves the body as a period."
      },
      {
        title: "From fertilisation to birth",
        body: "**Fertilisation** happens when the nucleus of a **sperm cell** joins the nucleus of an **egg cell** in the oviduct. The fertilised egg is called a **zygote**.\n\n**Development**\n\n1. The zygote divides again and again to form a ball of cells, an **embryo**.\n2. The embryo **implants** in the thick lining of the uterus.\n3. From about 8 weeks it is called a **fetus**; organs keep developing.\n4. **Gestation** (pregnancy) lasts about **40 weeks** (9 months).\n\n**Support for the fetus**\n\n- The **placenta** lets oxygen and nutrients pass from the mother's blood to the fetus, and carbon dioxide and wastes pass back. The two bloods do not mix.\n- The **umbilical cord** links the fetus to the placenta.\n- The **amniotic fluid** cushions and protects the fetus.\n\nHarmful substances such as **alcohol, nicotine** and some drugs can also cross the placenta, which is why pregnant women are advised to avoid them.\n\n**Birth**: muscles of the uterus contract and push the baby out through the cervix and vagina."
      }
    ],
    facts: [
      {
        name: "Puberty",
        note: "Body changes, controlled by hormones (oestrogen, testosterone), that make reproduction possible."
      },
      {
        name: "Fertilisation",
        note: "Joining of the nuclei of a sperm and an egg, usually in the oviduct."
      },
      {
        name: "Menstrual cycle",
        note: "About 28 days; ovulation around day 14; a period happens if the egg is not fertilised."
      },
      {
        name: "Placenta",
        note: "Organ where oxygen and nutrients pass to the fetus and wastes pass back; bloods do not mix."
      },
      {
        name: "Gestation",
        note: "Pregnancy lasts about 40 weeks (9 months) in humans."
      }
    ],
    quiz: [
      {
        q: "Where does fertilisation usually happen?",
        options: [
          "Ovary",
          "Oviduct",
          "Vagina",
          "Cervix"
        ],
        answer: 1,
        why: "The sperm meets the egg in the oviduct (fallopian tube)."
      },
      {
        q: "Which hormone causes most puberty changes in boys?",
        options: [
          "Testosterone",
          "Oestrogen",
          "Insulin",
          "Adrenaline"
        ],
        answer: 0,
        why: "Testosterone, made in the testes, drives male puberty changes."
      },
      {
        q: "What is the job of the placenta?",
        options: [
          "Make sperm",
          "Store urine",
          "Release eggs",
          "Pass oxygen and nutrients to the fetus"
        ],
        answer: 3,
        why: "The placenta is the exchange organ between mother and fetus."
      },
      {
        q: "In a 28-day cycle, ovulation usually happens around…",
        options: [
          "day 1",
          "day 28",
          "day 14",
          "day 7"
        ],
        answer: 2,
        why: "The egg is usually released mid-cycle, about day 14."
      }
    ],
    written: {
      prompt: "(a) Describe the path of an egg from release to implantation, naming each organ. (b) A pregnancy lasts about 40 weeks. If a baby is due in week 40 and the mother is now in week 26, how many weeks remain, and about how many months is that (use 4 weeks per month)? (c) Explain why a pregnant woman should not smoke.",
      outline: "(a) Egg released from the ovary (ovulation) → moves along the oviduct → fertilised there by a sperm → zygote divides into an embryo → implants in the uterus lining. (b) 40 − 26 = 14 weeks; 14 ÷ 4 = 3.5 months. (c) Nicotine and other harmful chemicals cross the placenta into the fetus's blood; can reduce growth/oxygen supply."
    },
    cards: [
      [
        "What does the ovary do?",
        "Releases eggs and makes hormones."
      ],
      [
        "Embryo becomes a fetus at about…",
        "8 weeks."
      ],
      [
        "What protects and cushions the fetus?",
        "The amniotic fluid."
      ]
    ]
  },
  {
    id: "acids-bases",
    grade: 8,
    title: "Acids, alkalis and neutralisation",
    summary: "The pH scale, indicators, everyday acids and alkalis, and what happens when they react.",
    sections: [
      {
        title: "The pH scale",
        body: "The **pH scale** runs from **0 to 14**.\n- **pH below 7: acid** (lemon juice pH 2, vinegar pH 3)\n- **pH 7: neutral** (pure water)\n- **pH above 7: alkali** (soap pH 9–10, bleach pH 12)\n\n**Indicators** change colour to show pH. **Litmus** turns red in acid and blue in alkali. **Universal indicator** shows a range of colours: red (strong acid), green (neutral), purple (strong alkali).\n\nStrong acids and alkalis are **corrosive**: wear goggles."
      },
      {
        title: "Neutralisation",
        body: "When an acid reacts with an alkali, they cancel out: **neutralisation**.\n\n**acid + alkali → salt + water**\n\nhydrochloric acid + sodium hydroxide → sodium chloride + water\n\nEveryday uses:\n- **Indigestion tablets** (alkali) neutralise extra stomach acid.\n- Farmers add **lime** to acidic soil.\n- **Toothpaste** is slightly alkaline to neutralise acid made by bacteria on teeth.\n- Bee stings are acidic: rub with a mild alkali such as baking soda."
      }
    ],
    facts: [
      {
        name: "pH scale",
        note: "0–6 acid, 7 neutral, 8–14 alkali."
      },
      {
        name: "Neutralisation",
        note: "Acid + alkali → salt + water."
      },
      {
        name: "Litmus",
        note: "Red in acid, blue in alkali."
      }
    ],
    quiz: [
      {
        q: "A solution has pH 3. It is:",
        options: [
          "neutral",
          "an acid",
          "an alkali",
          "water"
        ],
        answer: 1,
        why: "Below 7 is acidic."
      },
      {
        q: "What are the products of neutralisation?",
        options: [
          "Salt and water",
          "Acid and gas",
          "Oxygen",
          "Sugar and water"
        ],
        answer: 0,
        why: "Acid + alkali → salt + water."
      },
      {
        q: "Universal indicator turns green in:",
        options: [
          "strong acid",
          "neutral solution",
          "strong alkali",
          "vinegar"
        ],
        answer: 1,
        why: "Green shows pH 7."
      },
      {
        q: "Why do farmers add lime to soil?",
        options: [
          "To make it acidic",
          "To neutralise acidic soil",
          "To add water",
          "To kill insects"
        ],
        answer: 1,
        why: "Lime is a base that neutralises acid."
      }
    ],
    written: {
      prompt: "Explain how an indigestion tablet works. Use the words acid, alkali, neutralisation and pH in your answer.",
      outline: "Stomach makes hydrochloric acid; too much causes indigestion; tablet contains an alkali/base; it neutralises the acid forming salt and water; pH rises towards 7."
    },
    cards: [
      [
        "pH of pure water",
        "7 (neutral)."
      ],
      [
        "Acid + alkali →",
        "Salt + water."
      ],
      [
        "Colour of litmus in alkali",
        "Blue."
      ]
    ]
  },
  {
    id: "metals-reactivity",
    grade: 8,
    title: "Metals and the reactivity series",
    summary: "Compare how metals react with oxygen, water and acids, place them in the reactivity series and predict displacement reactions.",
    sections: [
      {
        title: "Reactions of metals",
        body: "**Metals** are usually shiny, strong, good conductors of heat and electricity, malleable and ductile. They react in three main ways:\n\n**1. With oxygen**: metal + oxygen → metal oxide\n*magnesium + oxygen → magnesium oxide* (bright white flame)\n\n**2. With water**: metal + water → metal hydroxide + hydrogen\n*sodium + water → sodium hydroxide + hydrogen* (fizzes, melts into a ball)\n\n**3. With dilute acid**: metal + acid → salt + hydrogen\n*zinc + hydrochloric acid → zinc chloride + hydrogen*\n\n**Test for hydrogen**: a lit splint gives a **squeaky pop**.\n\n**The reactivity series** (most to least reactive)\n\n| Metal | Reaction with water / acid |\n|---|---|\n| Potassium, sodium | violent with cold water |\n| Calcium | steady with cold water |\n| Magnesium | fast with acid, very slow with water |\n| Aluminium, zinc, iron | react with acid |\n| (Hydrogen) | |\n| Copper, silver, gold | no reaction with dilute acid |\n\nMemory aid: **P**lease **S**end **C**ats **M**onkeys **A**nd **Z**ebras **I**n **H**ot **C**ountries **S**igned **G**ordon."
      },
      {
        title: "Displacement and uses",
        body: "A **more reactive metal displaces a less reactive metal** from a solution of its compound.\n\n*iron + copper sulfate → iron sulfate + copper*\n\nA steel nail dipped in blue copper sulfate solution becomes coated with pink-brown copper, and the solution turns pale green.\n\n**No reaction** if the metal is less reactive: *copper + zinc sulfate → no reaction*.\n\n**Extracting metals**: metals below **carbon** in the series (zinc, iron, copper) can be extracted from their oxides by heating with carbon. Metals above carbon, such as aluminium, need **electrolysis**, which uses a lot of electricity.\n\n**Corrosion**: iron **rusts** when it meets both **water and oxygen**. Near the sea in Mauritius, salty air speeds up rusting. Prevention: paint, oil, plastic coating, or **galvanising** (coating with zinc, which is more reactive and corrodes first).\n\n**Why gold is found pure**: it is so unreactive that it does not combine with other elements."
      }
    ],
    facts: [
      {
        name: "Metal + acid",
        note: "Metal + acid → salt + hydrogen."
      },
      {
        name: "Metal + water",
        note: "Reactive metal + water → metal hydroxide + hydrogen."
      },
      {
        name: "Reactivity series",
        note: "K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au: most to least reactive."
      },
      {
        name: "Displacement",
        note: "A more reactive metal pushes a less reactive metal out of its compound."
      },
      {
        name: "Rusting",
        note: "Iron needs both water and oxygen to rust; galvanising with zinc protects it."
      }
    ],
    quiz: [
      {
        q: "Which gas is made when magnesium reacts with hydrochloric acid?",
        options: [
          "Oxygen",
          "Carbon dioxide",
          "Chlorine",
          "Hydrogen"
        ],
        answer: 3,
        why: "Metal + acid → salt + hydrogen."
      },
      {
        q: "Which pair will react?",
        options: [
          "Zinc + copper sulfate",
          "Copper + zinc sulfate",
          "Silver + iron sulfate",
          "Gold + magnesium sulfate"
        ],
        answer: 0,
        why: "Zinc is more reactive than copper, so it displaces it."
      },
      {
        q: "Which metal is most reactive?",
        options: [
          "Iron",
          "Calcium",
          "Copper",
          "Zinc"
        ],
        answer: 1,
        why: "Calcium is highest of these in the reactivity series."
      },
      {
        q: "Iron does not rust in…",
        options: [
          "damp sea air",
          "a puddle of rainwater",
          "dry air with no water",
          "salty water"
        ],
        answer: 2,
        why: "Rusting needs both water and oxygen."
      }
    ],
    written: {
      prompt: "Mila puts pieces of metals X, Y and Z into dilute acid. X fizzes quickly, Y does not react, Z fizzes slowly. (a) Place X, Y and Z in order of reactivity. (b) Write a word equation if X is magnesium and the acid is hydrochloric acid. (c) Describe the test for the gas. (d) Predict whether Y could displace Z from a solution of Z sulfate, and explain.",
      outline: "(a) X > Z > Y. (b) magnesium + hydrochloric acid → magnesium chloride + hydrogen. (c) Lit splint gives a squeaky pop. (d) No: Y is less reactive than Z, and only a more reactive metal displaces a less reactive one."
    },
    cards: [
      [
        "Test for hydrogen?",
        "Lit splint: squeaky pop."
      ],
      [
        "Iron nail in copper sulfate: what do you see?",
        "Pink-brown copper coats the nail; blue solution turns pale green."
      ],
      [
        "Two conditions for rusting?",
        "Water and oxygen."
      ],
      [
        "Why is aluminium extracted by electrolysis?",
        "It is more reactive than carbon."
      ]
    ]
  },
  {
    id: "atoms-g8",
    grade: 8,
    title: "Atoms, symbols and formulae",
    summary: "Describe the structure of the atom, use chemical symbols for elements, and read formulae to count the atoms in compounds.",
    sections: [
      {
        title: "Atoms and elements",
        body: "All matter is made of **atoms**. An atom has a tiny central **nucleus** with **electrons** around it in shells.\n\n| Particle | Where | Charge | Relative mass |\n|---|---|---|---|\n| **Proton** | nucleus | +1 | 1 |\n| **Neutron** | nucleus | 0 | 1 |\n| **Electron** | shells | −1 | almost 0 (about 1/1840) |\n\nAn atom has **equal numbers of protons and electrons**, so it has no overall charge.\n\n- **Atomic number** = number of protons. It identifies the element.\n- **Mass number** = protons + neutrons.\n\n**Example**: sodium has atomic number 11 and mass number 23. It has **11 protons**, **11 electrons** and 23 − 11 = **12 neutrons**.\n\nAn **element** contains only one type of atom. There are 118 known elements, arranged in the **Periodic Table**.\n\n**Symbols**: one capital letter, sometimes followed by a small letter: H (hydrogen), O (oxygen), C (carbon), Ca (calcium), Cl (chlorine), Na (sodium, from Latin *natrium*), Fe (iron, from *ferrum*), Cu (copper), K (potassium)."
      },
      {
        title: "Compounds and formulae",
        body: "A **compound** contains two or more elements **chemically joined**. Its properties are different from those of its elements: sodium (a reactive metal) and chlorine (a poisonous gas) form **sodium chloride**, table salt.\n\nA **mixture** has substances not chemically joined, which can be separated by physical means (sea water, air).\n\n**Reading a formula**: the small number after a symbol tells you how many atoms of that element; it applies only to the symbol just before it.\n\n| Substance | Formula | Atoms |\n|---|---|---|\n| Water | H₂O | 2 H + 1 O = **3** |\n| Carbon dioxide | CO₂ | 1 C + 2 O = **3** |\n| Calcium carbonate (limestone, coral) | CaCO₃ | 1 Ca + 1 C + 3 O = **5** |\n| Sulfuric acid | H₂SO₄ | 2 H + 1 S + 4 O = **7** |\n| Glucose | C₆H₁₂O₆ | 6 + 12 + 6 = **24** |\n\nA number in front multiplies the whole formula: **3H₂O** = 3 molecules = 6 H atoms + 3 O atoms.\n\n**Naming**: a compound of a metal and one non-metal ends in **-ide** (sodium chloride, magnesium oxide); with oxygen as well it often ends in **-ate** (copper sulfate, calcium carbonate)."
      }
    ],
    facts: [
      {
        name: "Subatomic particles",
        note: "Proton (+1, mass 1, nucleus), neutron (0, mass 1, nucleus), electron (−1, tiny mass, shells)."
      },
      {
        name: "Atomic number",
        note: "Number of protons; equals number of electrons in an atom."
      },
      {
        name: "Mass number",
        note: "Protons + neutrons; neutrons = mass number − atomic number."
      },
      {
        name: "Compound",
        note: "Two or more elements chemically joined, with new properties."
      },
      {
        name: "-ide and -ate",
        note: "-ide: two elements (sodium chloride); -ate: includes oxygen (calcium carbonate)."
      }
    ],
    quiz: [
      {
        q: "How many atoms are in one molecule of H₂SO₄?",
        options: [
          "3",
          "6",
          "7",
          "8"
        ],
        answer: 2,
        why: "2 H + 1 S + 4 O = 7."
      },
      {
        q: "Which particle has a negative charge?",
        options: [
          "Electron",
          "Proton",
          "Neutron",
          "Nucleus"
        ],
        answer: 0,
        why: "Electrons carry a charge of −1."
      },
      {
        q: "An atom has mass number 27 and atomic number 13. How many neutrons?",
        options: [
          "13",
          "27",
          "40",
          "14"
        ],
        answer: 3,
        why: "27 − 13 = 14 neutrons."
      },
      {
        q: "What is the chemical symbol for iron?",
        options: [
          "I",
          "Fe",
          "Ir",
          "In"
        ],
        answer: 1,
        why: "Fe comes from the Latin 'ferrum'."
      }
    ],
    written: {
      prompt: "(a) Carbon has atomic number 6 and mass number 12. State the numbers of protons, neutrons and electrons, and explain why the atom has no overall charge. (b) Count the atoms of each element in 2CO₂ and in CaCO₃. (c) Explain the difference between a compound and a mixture, with one example of each.",
      outline: "(a) 6 protons, 6 neutrons (12 − 6), 6 electrons; positive and negative charges are equal (+6 and −6) so they cancel. (b) 2CO₂: 2 C, 4 O (6 atoms); CaCO₃: 1 Ca, 1 C, 3 O (5 atoms). (c) Compound: elements chemically joined, new properties, hard to separate (e.g. water, salt); mixture: not chemically joined, separable by physical means (e.g. air, sea water, sand and salt)."
    },
    cards: [
      [
        "Neutrons = ?",
        "Mass number − atomic number."
      ],
      [
        "Symbol for sodium? Why?",
        "Na, from the Latin 'natrium'."
      ],
      [
        "Atoms in CO₂?",
        "3 (1 carbon, 2 oxygen)."
      ]
    ]
  },
  {
    id: "rocks",
    grade: 8,
    title: "Rocks and the rock cycle",
    summary: "Classify igneous, sedimentary and metamorphic rocks by how they form, and follow the processes that link them in the rock cycle.",
    sections: [
      {
        title: "Three types of rock",
        body: "| Type | How it forms | Features | Examples |\n|---|---|---|---|\n| **Igneous** | molten rock (magma or lava) **cools and crystallises** | hard, interlocking crystals, no fossils | basalt, granite |\n| **Sedimentary** | layers of sediment are **compacted and cemented** | layers, grains, may contain fossils, often soft | sandstone, limestone, shale |\n| **Metamorphic** | existing rock is changed by **heat and pressure** without melting | hard, crystals often in bands, no fossils | marble (from limestone), slate (from shale) |\n\n**Crystal size in igneous rock** depends on cooling rate:\n\n- **Slow** cooling underground (intrusive) → **large** crystals, e.g. granite.\n- **Fast** cooling at the surface (extrusive) → **small** crystals, e.g. basalt.\n\nMauritius is a **volcanic island**, so much of its rock is **basalt**, the dark igneous rock seen in cliffs, field walls and the stone piles in sugar cane fields.\n\n**Limestone** is made mainly of calcium carbonate, often from shells and coral skeletons."
      },
      {
        title: "Weathering and the rock cycle",
        body: "**Weathering** breaks rock down where it is:\n\n- **Physical**: freeze–thaw (water expands as it freezes in cracks), or heating and cooling by day and night.\n- **Chemical**: rainwater is slightly acidic and slowly dissolves rocks such as limestone.\n- **Biological**: plant roots grow into cracks; burrowing animals.\n\n**Erosion** carries the pieces away by rivers, waves, wind or ice. They are **deposited** as sediment, often at the bottom of the sea.\n\n**The rock cycle**\n\n1. Rocks at the surface are **weathered** and **eroded**.\n2. Sediment is **deposited** in layers.\n3. Layers are **compacted** and **cemented** → **sedimentary rock**.\n4. Buried deep, heat and pressure change it → **metamorphic rock**.\n5. Even deeper, it **melts** to form magma.\n6. Magma **cools** → **igneous rock**.\n7. **Uplift** brings rocks back to the surface, and the cycle continues.\n\nThe cycle is very slow: a 1 m layer of sediment may take tens of thousands of years to build up."
      }
    ],
    facts: [
      {
        name: "Igneous rock",
        note: "Forms when magma or lava cools; interlocking crystals; e.g. basalt, granite."
      },
      {
        name: "Sedimentary rock",
        note: "Forms from layers of sediment compacted and cemented; may contain fossils; e.g. limestone, sandstone."
      },
      {
        name: "Metamorphic rock",
        note: "Forms when rock is changed by heat and pressure without melting; e.g. marble, slate."
      },
      {
        name: "Crystal size",
        note: "Slow cooling gives large crystals; fast cooling gives small crystals."
      },
      {
        name: "Weathering vs erosion",
        note: "Weathering breaks rock in place; erosion carries the pieces away."
      }
    ],
    quiz: [
      {
        q: "Which rock type may contain fossils?",
        options: [
          "Igneous",
          "Metamorphic",
          "Sedimentary",
          "Magma"
        ],
        answer: 2,
        why: "Fossils are preserved in layers of sediment."
      },
      {
        q: "Marble is formed from…",
        options: [
          "limestone changed by heat and pressure",
          "cooled lava",
          "compacted sand",
          "granite melting"
        ],
        answer: 0,
        why: "Marble is metamorphosed limestone."
      },
      {
        q: "Basalt has very small crystals because it…",
        options: [
          "contains fossils",
          "was squashed",
          "is made of shells",
          "cooled quickly at the surface"
        ],
        answer: 3,
        why: "Fast cooling gives crystals little time to grow."
      },
      {
        q: "Plant roots splitting a rock is an example of…",
        options: [
          "erosion",
          "biological weathering",
          "deposition",
          "melting"
        ],
        answer: 1,
        why: "Living things break rock in place: biological weathering."
      }
    ],
    written: {
      prompt: "(a) Explain how a grain of sand from an eroded basalt cliff could end up as part of a metamorphic rock. Name each process in order. (b) A layer of sediment builds up at 2 mm per year. How many years would it take to form a 1 m layer?",
      outline: "(a) Weathering breaks the basalt; erosion carries grains (rivers/waves); deposition in layers on the sea floor; compaction and cementation → sedimentary rock (e.g. sandstone); burial with heat and pressure (without melting) → metamorphic rock. (b) 1 m = 1000 mm; 1000 ÷ 2 = 500 years."
    },
    cards: [
      [
        "Three rock types?",
        "Igneous, sedimentary, metamorphic."
      ],
      [
        "Main rock of Mauritius?",
        "Basalt (volcanic, igneous)."
      ],
      [
        "Slate comes from…",
        "Shale (or mudstone) changed by heat and pressure."
      ]
    ]
  },
  {
    id: "forces",
    grade: 8,
    title: "Forces and motion",
    summary: "Types of forces, balanced and unbalanced forces, speed, and friction.",
    sections: [
      {
        title: "What forces do",
        body: "A **force** is a push or a pull, measured in **newtons (N)**. Forces can change an object's **speed**, **direction** or **shape**.\n\nTypes of force: **gravity** (weight), **friction**, **air resistance** (drag), **upthrust** (in water), **magnetic**, **tension**.\n\n**Weight = mass × gravitational field strength**. On Earth, g ≈ 10 N/kg, so a 50 kg person weighs about **500 N**. Mass (kg) stays the same everywhere; weight changes on the Moon."
      },
      {
        title: "Balanced forces and speed",
        body: "- **Balanced forces** (equal and opposite): the object stays still or keeps moving at the **same speed**.\n- **Unbalanced forces**: the object **speeds up, slows down or changes direction**.\n\n**Speed = distance ÷ time**. A bus travelling 60 km in 1.5 hours has speed 60 ÷ 1.5 = **40 km/h**.\n\n**Friction** acts against motion. It is useful (brakes, shoe grip) but also wastes energy as heat. Lubricants such as oil reduce it."
      }
    ],
    facts: [
      {
        name: "Unit of force",
        note: "The newton (N)."
      },
      {
        name: "Weight",
        note: "Weight = mass × g; g ≈ 10 N/kg on Earth."
      },
      {
        name: "Speed",
        note: "Speed = distance ÷ time."
      }
    ],
    quiz: [
      {
        q: "What is the unit of force?",
        options: [
          "kilogram",
          "newton",
          "metre",
          "joule"
        ],
        answer: 1,
        why: "Forces are measured in newtons."
      },
      {
        q: "A car goes 120 km in 2 hours. Speed?",
        options: [
          "240 km/h",
          "60 km/h",
          "122 km/h",
          "30 km/h"
        ],
        answer: 1,
        why: "120 ÷ 2 = 60 km/h."
      },
      {
        q: "If the forces on a moving car are balanced, the car:",
        options: [
          "stops at once",
          "speeds up",
          "moves at a steady speed",
          "turns"
        ],
        answer: 2,
        why: "Balanced forces: no change in motion."
      },
      {
        q: "A 40 kg child's weight on Earth is about:",
        options: [
          "4 N",
          "40 N",
          "400 N",
          "4000 N"
        ],
        answer: 2,
        why: "40 × 10 = 400 N."
      }
    ],
    written: {
      prompt: "A cyclist rides 18 km to Curepipe in 45 minutes. Calculate the average speed in km/h. Then explain, using balanced and unbalanced forces, what happens when she stops pedalling on a flat road.",
      outline: "45 min = 0.75 h; 18 ÷ 0.75 = 24 km/h. When she stops pedalling, friction and air resistance are unbalanced (no driving force), so she slows down and eventually stops."
    },
    cards: [
      [
        "Mass vs weight",
        "Mass is the amount of matter (kg); weight is the force of gravity on it (N)."
      ],
      [
        "Effect of unbalanced forces",
        "Speeding up, slowing down or changing direction."
      ],
      [
        "One useful and one unwanted effect of friction",
        "Useful: brakes grip. Unwanted: wears parts and wastes energy as heat."
      ]
    ]
  },
  {
    id: "pressure",
    grade: 8,
    title: "Pressure in solids, liquids and gases",
    summary: "Calculate pressure from force and area, and explain how pressure acts in liquids and gases, including atmospheric pressure.",
    sections: [
      {
        title: "Pressure on surfaces",
        body: "**Pressure** is how concentrated a force is: the force acting on each unit of area.\n\n**pressure = force ÷ area**   **P = F / A**\n\n- Force in **newtons (N)**, area in **m²** → pressure in **pascals (Pa)**; 1 Pa = 1 N/m².\n- Area in cm² → pressure in N/cm².\n\n**Worked example**: a box weighing 600 N rests on a base of 2 m².\nP = 600 ÷ 2 = **300 Pa**.\n\n**Worked example**: Jean weighs 500 N. Each shoe has an area of 125 cm², so both shoes cover 250 cm².\nP = 500 ÷ 250 = **2 N/cm²**. Standing on one foot halves the area, so the pressure doubles to 4 N/cm².\n\n**Small area → large pressure**: knives, nails, needles, stiletto heels.\n**Large area → small pressure**: snowshoes, wide tractor tyres, camel's feet, a lying-down position on thin ice.\n\nRearranged: **F = P × A** and **A = F ÷ P**."
      },
      {
        title: "Pressure in liquids and gases",
        body: "**Liquids**\n\n- Pressure **increases with depth**, because there is more liquid above pushing down.\n- Pressure acts **in all directions**.\n- Denser liquids give greater pressure at the same depth.\n\n**p = h × ρ × g** (depth × density × gravitational field strength). With water (ρ = 1000 kg/m³) and g = 10 N/kg, at 5 m depth: p = 5 × 1000 × 10 = **50,000 Pa** extra pressure. That is why divers in the lagoon feel pressure on their ears, and why a dam is **thicker at the bottom**.\n\n**Hydraulics**: liquids cannot be squashed, so pressure applied at one point is passed through the liquid. Car brakes and hydraulic jacks use a small force on a small piston to make a large force on a large piston.\n\n**Gases**: gas particles move fast and **collide** with the container walls; each collision is a tiny push. More collisions per second → more pressure. Heating a gas or squashing it into a smaller volume increases its pressure.\n\n**Atmospheric pressure** at sea level is about **100,000 Pa** (100 kPa). It decreases with height, as there is less air above. A drinking straw works because you lower the pressure inside and the atmosphere pushes the drink up."
      }
    ],
    facts: [
      {
        name: "Pressure formula",
        note: "P = F ÷ A; pascal (Pa) = N/m²."
      },
      {
        name: "Liquid pressure",
        note: "Increases with depth and density, acts in all directions; p = hρg."
      },
      {
        name: "Gas pressure",
        note: "Caused by particles colliding with the walls; rises with temperature or smaller volume."
      },
      {
        name: "Atmospheric pressure",
        note: "About 100,000 Pa at sea level; decreases with height."
      }
    ],
    quiz: [
      {
        q: "A force of 800 N acts on 4 m². What is the pressure?",
        options: [
          "3,200 Pa",
          "804 Pa",
          "0.005 Pa",
          "200 Pa"
        ],
        answer: 3,
        why: "P = 800 ÷ 4 = 200 Pa."
      },
      {
        q: "Why does a sharp knife cut better than a blunt one?",
        options: [
          "It is heavier",
          "It has a smaller area, so greater pressure",
          "It has more force",
          "It is made of better metal"
        ],
        answer: 1,
        why: "The same force on a smaller area gives greater pressure."
      },
      {
        q: "Why is a dam built thicker at the bottom?",
        options: [
          "Water pressure is greatest at the bottom",
          "To look strong",
          "Water is lighter at the bottom",
          "Fish live there"
        ],
        answer: 0,
        why: "Liquid pressure increases with depth."
      },
      {
        q: "What happens to the pressure of a gas in a sealed can when it is heated?",
        options: [
          "It falls",
          "It stays the same",
          "It increases",
          "It becomes zero"
        ],
        answer: 2,
        why: "Particles move faster and hit the walls more often and harder."
      }
    ],
    written: {
      prompt: "A girl weighing 450 N stands on soft sand. (a) Her two feet cover 300 cm² in total. Calculate the pressure in N/cm². (b) She lies on a towel covering 4,500 cm². Calculate the new pressure. (c) Explain why she sinks less when lying down. (d) Calculate the extra water pressure on a diver at 3 m depth (ρ = 1000 kg/m³, g = 10 N/kg).",
      outline: "(a) P = 450 ÷ 300 = 1.5 N/cm². (b) P = 450 ÷ 4,500 = 0.1 N/cm². (c) Same force spread over a much larger area gives lower pressure, so the sand is pushed down less. (d) p = 3 × 1000 × 10 = 30,000 Pa."
    },
    cards: [
      [
        "Pressure formula and unit?",
        "P = F ÷ A, in pascals (N/m²)."
      ],
      [
        "Two ways to increase pressure on a surface?",
        "Increase the force or decrease the area."
      ],
      [
        "Atmospheric pressure at sea level?",
        "About 100,000 Pa (100 kPa)."
      ],
      [
        "What causes gas pressure?",
        "Particles colliding with the walls of the container."
      ]
    ]
  },
  {
    id: "magnetism",
    grade: 8,
    title: "Magnets and electromagnets",
    summary: "Describe magnetic poles, materials and fields, and build and improve an electromagnet, with its everyday uses.",
    sections: [
      {
        title: "Magnets and magnetic fields",
        body: "A **magnet** has a **north pole (N)** and a **south pole (S)**, where its force is strongest.\n\n- **Like poles repel** (N–N, S–S).\n- **Unlike poles attract** (N–S).\n\n**Magnetic materials** are attracted to a magnet: **iron, nickel, cobalt** and **steel** (mostly iron). Most metals, such as copper, aluminium, gold and silver, are **not** magnetic. Only **repulsion** proves that an object is a magnet; a piece of iron is attracted to both poles.\n\n**Magnetic field**: the region around a magnet where a magnetic material feels a force.\n\n- Shown by **field lines** that go from **N to S** outside the magnet.\n- Lines are **closest together** where the field is **strongest** (at the poles).\n- Found with iron filings or a plotting compass.\n\n**The Earth's magnetic field**: the Earth acts like a giant bar magnet. A compass needle is a small magnet that lines up with this field, so its north pole points north. Sailors and fishermen have used compasses for navigation for centuries."
      },
      {
        title: "Electromagnets",
        body: "An **electric current** in a wire creates a **magnetic field** around it. Coiling the wire into a **solenoid** concentrates the field. Adding an **iron core** makes an **electromagnet**.\n\n**Making it stronger**\n\n| Change | Effect |\n|---|---|\n| More **turns** of wire on the coil | stronger |\n| Larger **current** | stronger |\n| Soft **iron core** inside | much stronger |\n\n**Example results** (paper clips picked up):\n\n| Turns | Clips |\n|---|---|\n| 10 | 4 |\n| 20 | 8 |\n| 30 | 12 |\n\nDoubling the turns from 10 to 20 doubles the clips from 4 to 8.\n\n**Advantage over a permanent magnet**: an electromagnet can be **switched on and off**, and its strength can be changed.\n\n**Uses**\n\n- **Scrapyard cranes**: lift steel, then drop it when the current is switched off.\n- **Electric bells** and **relays** (a small current switches a larger circuit).\n- **Loudspeakers**, electric motors, MRI scanners in hospitals.\n- **Maglev trains** float on magnetic fields."
      }
    ],
    facts: [
      {
        name: "Pole rule",
        note: "Like poles repel; unlike poles attract."
      },
      {
        name: "Magnetic materials",
        note: "Iron, nickel, cobalt and steel."
      },
      {
        name: "Field lines",
        note: "Go from north to south outside a magnet; closer lines mean a stronger field."
      },
      {
        name: "Electromagnet strength",
        note: "Increase the number of turns, the current, or add an iron core."
      },
      {
        name: "Test for a magnet",
        note: "Only repulsion proves an object is a magnet."
      }
    ],
    quiz: [
      {
        q: "Which metal is magnetic?",
        options: [
          "Copper",
          "Aluminium",
          "Gold",
          "Nickel"
        ],
        answer: 3,
        why: "Iron, nickel and cobalt are the magnetic metals."
      },
      {
        q: "Two north poles are brought together. They…",
        options: [
          "repel",
          "attract",
          "do nothing",
          "become south poles"
        ],
        answer: 0,
        why: "Like poles repel."
      },
      {
        q: "Which change makes an electromagnet weaker?",
        options: [
          "Adding an iron core",
          "Adding more turns",
          "Reducing the current",
          "Using a bigger battery"
        ],
        answer: 2,
        why: "Less current gives a weaker magnetic field."
      },
      {
        q: "Why do scrapyard cranes use electromagnets, not permanent magnets?",
        options: [
          "They are cheaper",
          "They can be switched off to drop the load",
          "They attract copper",
          "They do not need electricity"
        ],
        answer: 1,
        why: "Switching off the current releases the steel."
      }
    ],
    written: {
      prompt: "Ravi wraps wire around a nail and connects it to a battery. With 15 turns it picks up 6 paper clips. (a) Predict how many clips it picks up with 45 turns, assuming the pattern is proportional. (b) Name the independent and dependent variables and two control variables. (c) Give two other ways he could make it stronger. (d) Describe one use of an electromagnet and why it is suited to that job.",
      outline: "(a) 45 ÷ 15 = 3 times the turns, so 3 × 6 = 18 clips. (b) Independent: number of turns; dependent: number of clips; controls: same current/battery, same nail, same size of clips, same wire. (c) Increase the current; use a soft iron core (or a thicker core). (d) e.g. scrapyard crane: can be switched off to drop steel; or relay/electric bell with correct reason."
    },
    cards: [
      [
        "Three magnetic elements?",
        "Iron, nickel, cobalt."
      ],
      [
        "Direction of field lines outside a magnet?",
        "From north to south."
      ],
      [
        "Three ways to strengthen an electromagnet?",
        "More turns, more current, iron core."
      ]
    ]
  },
  {
    id: "revision-g8-science",
    grade: 8,
    title: "Year revision: science skills",
    summary: "Practise the scientific skills used across Grade 8: planning fair tests, handling data, drawing graphs and drawing conclusions.",
    sections: [
      {
        title: "Planning a fair test",
        body: "**Variables**\n\n- **Independent variable**: the one you **change**.\n- **Dependent variable**: the one you **measure**.\n- **Control variables**: the ones you **keep the same** so the test is fair.\n\n**Example**: *Does temperature affect how fast sugar dissolves?*\n\n| Variable | Example |\n|---|---|\n| Independent | water temperature (20, 40, 60, 80 °C) |\n| Dependent | time for sugar to dissolve (s) |\n| Control | mass of sugar, volume of water, stirring, type of sugar |\n\n**Hypothesis**: a testable prediction with a reason. *As temperature increases, sugar dissolves faster, because water particles move faster and collide more with the sugar.*\n\n**Reliable and accurate results**\n\n- **Repeat** each measurement (at least 3 times) and calculate the **mean**.\n- Spot and leave out **anomalous** results (ones that do not fit the pattern).\n- Use equipment with a suitable **resolution** (e.g. a measuring cylinder, not a beaker, for volume).\n\n**Safety**: goggles, tie hair back, stand when heating, wipe spills, never taste chemicals."
      },
      {
        title: "Data, graphs and conclusions",
        body: "**Calculating a mean**\n\nTimes for sugar to dissolve at 40 °C: 52 s, 48 s, 71 s, 50 s.\n\n71 s is **anomalous**. Mean of the others = (52 + 48 + 50) ÷ 3 = 150 ÷ 3 = **50 s**.\n\n**Tables**: independent variable in the first column; units in the headings, not in each cell: *Temperature (°C)*.\n\n**Choosing a graph**\n\n- **Bar chart**: when the independent variable is in **categories** (types of metal, food groups).\n- **Line graph**: when both variables are **numbers** (temperature, time). Draw a line or curve of best fit.\n\n**Drawing a line graph**: independent variable on the **x-axis**, dependent on the **y-axis**, even scales, labelled axes with units, points plotted with small crosses.\n\n**Conclusions**: describe the **pattern** and explain it with science.\n*As temperature increased from 20 °C to 80 °C, the dissolving time decreased from 120 s to 30 s. This is because particles move faster at higher temperatures.*\n\n**Evaluation**: suggest improvements: more repeats, a wider range, smaller intervals, better control of a variable."
      }
    ],
    facts: [
      {
        name: "Independent variable",
        note: "The variable you change."
      },
      {
        name: "Dependent variable",
        note: "The variable you measure."
      },
      {
        name: "Control variables",
        note: "Variables kept the same for a fair test."
      },
      {
        name: "Mean",
        note: "Add the repeat results (leaving out anomalies) and divide by how many there are."
      },
      {
        name: "Bar chart vs line graph",
        note: "Bar chart for categories; line graph when both variables are numbers."
      }
    ],
    quiz: [
      {
        q: "Leena tests how the length of a wire affects its resistance. The dependent variable is…",
        options: [
          "the length of the wire",
          "the resistance",
          "the type of wire",
          "the room temperature"
        ],
        answer: 1,
        why: "Resistance is what she measures."
      },
      {
        q: "Results: 12 s, 14 s, 13 s. What is the mean?",
        options: [
          "12 s",
          "14 s",
          "39 s",
          "13 s"
        ],
        answer: 3,
        why: "(12 + 14 + 13) ÷ 3 = 39 ÷ 3 = 13 s."
      },
      {
        q: "Which graph suits 'number of students choosing each favourite fruit'?",
        options: [
          "Bar chart",
          "Line graph",
          "Scatter graph",
          "No graph is possible"
        ],
        answer: 0,
        why: "Fruit types are categories, so a bar chart is used."
      },
      {
        q: "Why are measurements repeated?",
        options: [
          "To use more equipment",
          "To make the test last longer",
          "To spot anomalies and make results more reliable",
          "To change the independent variable"
        ],
        answer: 2,
        why: "Repeats show whether results are consistent and allow a mean."
      }
    ],
    written: {
      prompt: "Zoé investigates how the number of turns on an electromagnet affects how many paper clips it picks up. Results: 10 turns: 5, 4, 6 clips; 20 turns: 9, 10, 11 clips; 30 turns: 15, 14, 22 clips. (a) Identify the anomalous result. (b) Calculate the mean for each number of turns, ignoring the anomaly. (c) Write a conclusion. (d) Suggest one improvement.",
      outline: "(a) 22 clips at 30 turns. (b) 10 turns: (5 + 4 + 6) ÷ 3 = 5; 20 turns: (9 + 10 + 11) ÷ 3 = 10; 30 turns: (15 + 14) ÷ 2 = 14.5. (c) As the number of turns increases, the number of clips increases (roughly proportionally); more turns make a stronger magnetic field. (d) e.g. repeat the anomalous reading, test more values (40, 50 turns), keep current constant with an ammeter, use identical clips."
    },
    cards: [
      [
        "Independent vs dependent variable?",
        "Independent: you change it. Dependent: you measure it."
      ],
      [
        "What is an anomalous result?",
        "A result that does not fit the pattern."
      ],
      [
        "Which axis for the independent variable?",
        "The x-axis (horizontal)."
      ],
      [
        "When do you use a bar chart?",
        "When the independent variable is in categories."
      ]
    ]
  }
];
