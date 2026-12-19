import type { HsLesson } from "../types";

// Grade 8 science: the full year, one lesson per unit of the year plan, in order.

export const g8Science: HsLesson[] = [
  {
    "id": "nutrition-g8",
    "grade": 8,
    "title": "Food, digestion and enzymes",
    "summary": "Follow food through the digestive system and learn how enzymes break large food molecules into small ones the body can absorb.",
    "sections": [
      {
        "title": "Nutrients and the digestive system",
        "body": "Food contains **nutrients**: carbohydrates, proteins, fats (lipids), vitamins, minerals, fibre and water. Large molecules such as **starch**, **proteins** and **fats** are too big to pass into the blood, so they must be **digested**: broken down into small, soluble molecules.\n\n**The journey of food**\n\n| Organ | What happens |\n|---|---|\n| **Mouth** | teeth chew (mechanical digestion); saliva contains amylase |\n| **Oesophagus** | muscles push food down by **peristalsis** |\n| **Stomach** | churns food; acid kills bacteria; protease starts digesting protein |\n| **Small intestine** | most digestion finishes here; small molecules are **absorbed** into the blood through **villi** |\n| **Large intestine** | water is absorbed |\n| **Rectum / anus** | faeces (undigested food, mainly fibre) are stored and removed |\n\nThe **liver** makes **bile**, stored in the gall bladder, which breaks fat into small droplets. The **pancreas** makes several enzymes and releases them into the small intestine."
      },
      {
        "title": "Enzymes",
        "body": "**Enzymes** are proteins that act as **biological catalysts**: they speed up reactions without being used up.\n\n| Enzyme | Breaks down | Into |\n|---|---|---|\n| **Amylase** | starch | sugars (maltose, then glucose) |\n| **Protease** | proteins | amino acids |\n| **Lipase** | fats | fatty acids and glycerol |\n\n**Lock and key**: each enzyme has an **active site** that fits only one type of molecule (its substrate), like a key fits one lock.\n\n**Factors affecting enzymes**\n\n- **Temperature**: human enzymes work best at about **37 °C**. Above about 45 °C the active site changes shape and the enzyme is **denatured** (it stops working for good).\n- **pH**: stomach protease works best in acid (about pH 2); most enzymes in the small intestine prefer about pH 7–8.\n\n**Food test reminder**: iodine turns from orange-brown to **blue-black** with starch. If you chew bread for a few minutes, it starts to taste sweet as amylase turns starch into sugar."
      },
      {
        "title": "A balanced diet and food tests",
        "body": "A **balanced diet** contains all the nutrients in the right amounts.\n\n| Nutrient | Job in the body | Good sources |\n|---|---|---|\n| **Carbohydrates** (starch, sugars) | main source of energy | rice, bread, farata, potatoes |\n| **Proteins** | growth and repair | fish, lentils (dholl), eggs, chicken |\n| **Fats** | stored energy, insulation | oil, butter, nuts |\n| **Vitamins** (e.g. C) | keep you healthy; vitamin C prevents scurvy | oranges, guavas, chillies |\n| **Minerals** (e.g. iron, calcium) | iron for red blood cells; calcium for bones and teeth | spinach (brède), milk |\n| **Fibre** | helps food move through the gut | vegetables, wholemeal bread |\n| **Water** | needed for all reactions in cells | drinking water |\n\n**Deficiency diseases**: lack of vitamin C → **scurvy**; lack of iron → **anaemia** (tiredness); lack of calcium or vitamin D → weak bones (**rickets**).\n\n**Food tests**\n\n| Test for | Reagent | Positive result |\n|---|---|---|\n| **Starch** | iodine solution | orange-brown → **blue-black** |\n| **Glucose** (reducing sugar) | Benedict's solution, heat in a water bath | blue → **green, yellow or brick-red** |\n| **Protein** | biuret solution | blue → **purple** |\n| **Fat** | shake with ethanol, then add water | **cloudy white emulsion** |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: following a meal through the gut**\n\n*Where is a mouthful of rice (starch) digested?*\n\n1. **Mouth**: teeth break it up (mechanical digestion); **salivary amylase** starts turning starch into sugar.\n2. **Stomach**: acid stops amylase working; the stomach mainly digests protein.\n3. **Small intestine**: amylase from the **pancreas** finishes digesting starch to sugars (maltose, then glucose).\n4. **Absorption**: glucose passes through the thin walls of the **villi** into the blood.\n\n**Example 2: reading an enzyme experiment**\n\n*Amylase was mixed with starch at different temperatures. Time for the starch to disappear:*\n\n| Temperature (°C) | 20 | 30 | 40 | 50 | 60 |\n|---|---|---|---|---|---|\n| Time (min) | 10 | 6 | 3 | 7 | never |\n\n- **Optimum** temperature: about **40 °C** (shortest time).\n- At 20 °C the reaction is slow because particles move slowly and collide less often.\n- At 60 °C the enzyme is **denatured**: its active site has changed shape, so starch no longer fits.\n- **Rate** at 40 °C = 1 ÷ 3 ≈ **0.33 per minute**; at 20 °C = 1 ÷ 10 = **0.1 per minute**. So the reaction at 40 °C is about **3.3 times faster**.\n\n**Example 3: energy in food**\n\n*A snack contains 12 g of fat. Fat gives about 37 kJ per gram. Energy from fat?*\n\n12 × 37 = **444 kJ**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"Enzymes are killed.\"** Enzymes are not alive: say they are **denatured**.\n2. **\"Digestion happens only in the stomach.\"** Most digestion and almost all absorption happen in the **small intestine**.\n3. **Mixing up the products**: proteins → **amino acids**; fats → **fatty acids and glycerol**; starch → **sugars (glucose)**.\n4. **Thinking bile is an enzyme**: bile **emulsifies** fats (breaks them into small droplets) to give lipase a bigger surface area; it digests nothing itself.\n5. **Iodine test colours**: the positive result is **blue-black**, not just \"blue\". Benedict's needs **heating**.\n6. **Low temperature**: at low temperature enzymes work **slowly** but are **not** denatured; they work again when warmed."
      }
    ],
    "facts": [
      {
        "name": "Digestion",
        "note": "Breaking large insoluble food molecules into small soluble ones that can be absorbed."
      },
      {
        "name": "Enzyme",
        "note": "A protein that speeds up a reaction (biological catalyst) and is not used up."
      },
      {
        "name": "Amylase, protease, lipase",
        "note": "Starch → sugars; proteins → amino acids; fats → fatty acids and glycerol."
      },
      {
        "name": "Denatured",
        "note": "An enzyme whose active site has changed shape (e.g. by high temperature) so it no longer works."
      },
      {
        "name": "Villi",
        "note": "Finger-like folds in the small intestine that give a large surface area for absorption."
      },
      {
        "name": "Food tests",
        "note": "Starch: iodine → blue-black. Glucose: Benedict's + heat → brick-red. Protein: biuret → purple. Fat: ethanol → cloudy emulsion."
      },
      {
        "name": "Deficiency diseases",
        "note": "No vitamin C → scurvy; no iron → anaemia; no calcium or vitamin D → rickets."
      }
    ],
    "quiz": [
      {
        "q": "Which enzyme digests starch?",
        "options": [
          "Protease",
          "Lipase",
          "Amylase",
          "Bile"
        ],
        "answer": 2,
        "why": "Amylase breaks starch into sugars."
      },
      {
        "q": "Where are most digested food molecules absorbed into the blood?",
        "options": [
          "Small intestine",
          "Stomach",
          "Large intestine",
          "Oesophagus"
        ],
        "answer": 0,
        "why": "The small intestine has villi that absorb digested food."
      },
      {
        "q": "Proteins are broken down into…",
        "options": [
          "glucose",
          "fatty acids",
          "glycerol",
          "amino acids"
        ],
        "answer": 3,
        "why": "Protease breaks proteins into amino acids."
      },
      {
        "q": "What happens to most human enzymes at 70 °C?",
        "options": [
          "They work faster for ever",
          "They are denatured",
          "They turn into starch",
          "Nothing changes"
        ],
        "answer": 1,
        "why": "High temperature changes the active site's shape so the enzyme stops working."
      },
      {
        "q": "Which reagent is used to test for protein?",
        "options": [
          "Benedict's solution",
          "iodine solution",
          "biuret solution",
          "limewater"
        ],
        "answer": 2,
        "why": "Biuret solution turns from blue to purple when protein is present."
      },
      {
        "q": "Which nutrient is mainly for growth and repair?",
        "options": [
          "carbohydrate",
          "fat",
          "fibre",
          "protein"
        ],
        "answer": 3,
        "why": "Proteins build and repair body tissues."
      },
      {
        "q": "A food turns iodine blue-black. It contains…",
        "options": [
          "protein",
          "fat",
          "starch",
          "glucose"
        ],
        "answer": 2,
        "why": "Iodine turns blue-black with starch."
      },
      {
        "q": "What does bile do?",
        "options": [
          "It digests proteins.",
          "It absorbs water.",
          "It is an enzyme that digests starch.",
          "It emulsifies fats into small droplets."
        ],
        "answer": 3,
        "why": "Bile breaks fat into droplets, giving lipase a larger surface area; it is not an enzyme."
      },
      {
        "q": "A lack of vitamin C causes…",
        "options": [
          "scurvy",
          "anaemia",
          "rickets",
          "diabetes"
        ],
        "answer": 0,
        "why": "Vitamin C deficiency causes scurvy (bleeding gums, slow healing)."
      },
      {
        "q": "Starch disappears in 4 min at 37 °C and in 12 min at 25 °C. How many times faster is the reaction at 37 °C?",
        "options": [
          "2 times",
          "3 times",
          "4 times",
          "8 times"
        ],
        "answer": 1,
        "why": "Rate is proportional to 1/time: 12 ÷ 4 = 3 times faster."
      }
    ],
    "written": {
      "prompt": "Kavi mixes starch solution with amylase in test tubes at 20 °C, 37 °C and 60 °C. Every minute he tests a drop with iodine. Predict which tube loses its starch first and which may never lose it. Explain your predictions using the words 'active site' and 'denatured'.",
      "outline": "37 °C loses starch first (iodine stays orange-brown soonest) because it is near the enzyme's best temperature; 20 °C slower because particles move and collide less; 60 °C may never lose starch because the enzyme is denatured: the active site changes shape so starch no longer fits. Mentions iodine blue-black = starch present."
    },
    "cards": [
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
      ],
      [
        "Test for glucose?",
        "Benedict's solution + heat: blue → brick-red"
      ],
      [
        "Why are villi good at absorbing?",
        "large surface area, thin walls, good blood supply"
      ]
    ],
    "practice": [
      {
        "prompt": "Copy and complete: a) Starch is digested by ___ into ___. b) Proteins are digested by ___ into ___. c) Fats are digested by ___ into ___ and ___. d) Digested food is absorbed in the ___.",
        "outline": "a) amylase, sugars/glucose (maltose accepted) b) protease, amino acids c) lipase, fatty acids, glycerol d) small intestine (villi). 1 mark per blank: /8."
      },
      {
        "prompt": "Leena tests four foods. Food A: iodine blue-black, biuret blue. Food B: iodine orange-brown, biuret purple, ethanol test cloudy. Food C: Benedict's brick-red after heating. (a) State the nutrients in each food. (b) Suggest which food could be dholl (lentils) and which could be a ripe banana; give reasons. (c) Explain why Benedict's must be heated but iodine need not. (d) Leena's pepsin (a stomach protease) works best at pH 2. Predict what happens if she tests it at pH 8 and explain.",
        "outline": "(a) A: starch, no protein; B: protein and fat; C: glucose/reducing sugar (3). (b) Dholl is rich in protein — B (or A if pupil argues starch; credit reasoning); ripe banana contains sugar — C (2). (c) The Benedict's reaction only happens at high temperature (about 80–100 °C water bath); iodine reacts with starch at room temperature (2). (d) Little or no digestion of protein: at pH 8 the active site changes shape, so the enzyme is denatured or works very slowly (3). Total /10."
      }
    ]
  },
  {
    "id": "respiration-g8",
    "grade": 8,
    "title": "Respiration and gas exchange",
    "summary": "Understand respiration as the release of energy from glucose in every cell, and how the lungs exchange oxygen and carbon dioxide.",
    "sections": [
      {
        "title": "Respiration releases energy",
        "body": "**Respiration** is a chemical reaction in **every living cell** that releases **energy** from food. It is not the same as breathing.\n\n**Aerobic respiration** (with oxygen), mainly in the **mitochondria**:\n\n**glucose + oxygen → carbon dioxide + water** (+ energy released)\n\nThe energy is used for muscle contraction, growth, keeping warm (about 37 °C) and active transport.\n\n**Anaerobic respiration** (without enough oxygen):\n\n- In **muscles** during hard exercise: **glucose → lactic acid** (+ a little energy). Lactic acid causes tiredness and cramp; afterwards you keep breathing hard to repay the **oxygen debt**.\n- In **yeast**: **glucose → ethanol + carbon dioxide** (+ energy). This is **fermentation**, used to make bread rise.\n\n| | Aerobic | Anaerobic |\n|---|---|---|\n| Oxygen needed? | yes | no |\n| Energy released | a lot | a little |\n| Products (humans) | CO₂ + water | lactic acid |"
      },
      {
        "title": "Breathing and gas exchange",
        "body": "Air travels: **nose/mouth → trachea → bronchi → bronchioles → alveoli**.\n\n**Breathing in (inhaling)**: intercostal muscles pull the ribs **up and out**; the **diaphragm contracts and flattens**; the chest volume increases, pressure falls, and air rushes in. **Breathing out** is the reverse.\n\n**Gas exchange** happens in the **alveoli** (tiny air sacs). Oxygen **diffuses** from the air into the blood; carbon dioxide diffuses from the blood into the air.\n\n**Alveoli are adapted** by having:\n\n- a huge **surface area** (millions of alveoli)\n- **thin walls**, one cell thick, for a short diffusion distance\n- a rich **blood supply**\n- a **moist** lining so gases dissolve\n\n| Gas | Inhaled air | Exhaled air |\n|---|---|---|\n| Oxygen | about 21% | about 16% |\n| Carbon dioxide | about 0.04% | about 4% |\n| Nitrogen | about 78% | about 78% |\n\n**Smoking** damages the alveoli and the cilia that clean the airways, and tar can cause lung cancer."
      },
      {
        "title": "The breathing system",
        "body": "Air travels: **nose/mouth → trachea (windpipe) → bronchi → bronchioles → alveoli**.\n\n- The **trachea** is held open by rings of **cartilage**.\n- Cells lining the airways make **mucus** that traps dust and microbes; tiny hairs called **cilia** sweep it upwards.\n- Around the lungs are the **ribs**, the **intercostal muscles** between them, and the **diaphragm** underneath.\n\n**Breathing in (inhaling)**: intercostal muscles contract → ribs move **up and out**; diaphragm contracts → **flattens**. Chest volume **increases**, pressure inside **falls**, air rushes **in**.\n\n**Breathing out (exhaling)**: muscles relax → ribs move **down and in**; diaphragm **domes up**. Volume **decreases**, pressure **rises**, air is pushed **out**.\n\n**Inhaled and exhaled air** (approximate):\n\n| Gas | Inhaled | Exhaled |\n|---|---|---|\n| Oxygen | 21 % | 16 % |\n| Carbon dioxide | 0.04 % | 4 % |\n| Nitrogen | 78 % | 78 % |\n| Water vapour | variable | saturated |\n\n**Test for carbon dioxide**: bubble it through **limewater**, which turns **milky (cloudy)**.\n\n**Smoking** damages the lungs: tar coats the alveoli and cilia, carbon monoxide reduces the oxygen the blood can carry, and nicotine is addictive. It causes bronchitis, emphysema and lung cancer."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: from air to muscle cell**\n\n*Describe how an oxygen molecule reaches a leg muscle.*\n\n1. Breathed in through the trachea, bronchi and bronchioles to an **alveolus**.\n2. **Diffuses** across the thin alveolus wall and capillary wall into the blood (from high concentration to low concentration).\n3. Carried by **red blood cells** (haemoglobin) through the heart to the leg.\n4. Diffuses into the muscle cell, where it is used in the **mitochondria** for aerobic respiration.\n\n**Example 2: calculating a change**\n\n*Priya's resting pulse is 72 beats per minute. After skipping, it is 126. Percentage increase?*\n\nIncrease = 126 − 72 = 54. Percentage = 54 ÷ 72 × 100 = **75 %**.\n\n**Example 3: aerobic vs anaerobic**\n\n| | Aerobic | Anaerobic (muscles) |\n|---|---|---|\n| Oxygen needed? | yes | no |\n| Products | carbon dioxide + water | lactic acid |\n| Energy released | a lot | a little |\n| When? | all the time | during hard, short bursts |\n\nAfter a sprint, you keep breathing hard to repay the **oxygen debt**: extra oxygen is used to break down the lactic acid.\n\n**Example 4: yeast experiment**\n\n*Yeast and sugar in warm water are sealed in a flask joined to limewater. After 20 minutes the limewater is milky.* Conclusion: yeast respires (ferments) and releases **carbon dioxide**. Bakers use this gas to make dough rise."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"Respiration is breathing.\"** Respiration is a **chemical reaction in cells** that releases energy; breathing is the **movement of air**.\n2. **\"Respiration makes energy.\"** Energy cannot be made: respiration **releases** energy stored in glucose.\n3. **\"Plants don't respire.\"** All living cells respire, including plant cells, day and night.\n4. **Backwards pressure**: when chest volume increases, pressure **falls**, so air flows **in**.\n5. **\"We breathe out only carbon dioxide.\"** Exhaled air is still about 16 % oxygen and mostly nitrogen.\n6. **Mixing up the products**: muscles make **lactic acid**; yeast makes **ethanol and carbon dioxide**."
      }
    ],
    "facts": [
      {
        "name": "Aerobic respiration",
        "note": "Glucose + oxygen → carbon dioxide + water, releasing a lot of energy; in mitochondria."
      },
      {
        "name": "Anaerobic respiration in muscles",
        "note": "Glucose → lactic acid, releasing a little energy."
      },
      {
        "name": "Fermentation in yeast",
        "note": "Glucose → ethanol + carbon dioxide."
      },
      {
        "name": "Alveoli adaptations",
        "note": "Large surface area, thin walls, good blood supply, moist lining."
      },
      {
        "name": "Respiration vs breathing",
        "note": "Respiration releases energy in cells; breathing moves air in and out of the lungs."
      },
      {
        "name": "Test for carbon dioxide",
        "note": "Limewater turns milky (cloudy)."
      },
      {
        "name": "Oxygen debt",
        "note": "Extra oxygen needed after hard exercise to break down lactic acid."
      }
    ],
    "quiz": [
      {
        "q": "What are the products of aerobic respiration?",
        "options": [
          "Glucose and oxygen",
          "Lactic acid only",
          "Carbon dioxide and water",
          "Ethanol and oxygen"
        ],
        "answer": 2,
        "why": "Glucose + oxygen → carbon dioxide + water."
      },
      {
        "q": "When you breathe in, the diaphragm…",
        "options": [
          "relaxes and domes upward",
          "contracts and flattens",
          "stops moving",
          "pushes the ribs down"
        ],
        "answer": 1,
        "why": "Contraction flattens it, increasing chest volume."
      },
      {
        "q": "Why do your legs ache after a long sprint?",
        "options": [
          "Lactic acid builds up",
          "Too much oxygen",
          "Glucose turns to water",
          "Alveoli close"
        ],
        "answer": 0,
        "why": "Anaerobic respiration in muscles makes lactic acid."
      },
      {
        "q": "Exhaled air contains about how much carbon dioxide?",
        "options": [
          "0.04%",
          "21%",
          "78%",
          "4%"
        ],
        "answer": 3,
        "why": "CO₂ rises from about 0.04% to about 4% because cells release it."
      },
      {
        "q": "Which gas turns limewater milky?",
        "options": [
          "nitrogen",
          "oxygen",
          "carbon dioxide",
          "hydrogen"
        ],
        "answer": 2,
        "why": "Carbon dioxide reacts with limewater to form a cloudy precipitate."
      },
      {
        "q": "During exhaling, the volume of the chest…",
        "options": [
          "increases",
          "doubles",
          "stays the same",
          "decreases"
        ],
        "answer": 3,
        "why": "Muscles relax, ribs move down and in, the diaphragm domes up: volume decreases."
      },
      {
        "q": "Which structures sweep mucus out of the airways?",
        "options": [
          "alveoli",
          "red blood cells",
          "cilia",
          "intercostal muscles"
        ],
        "answer": 2,
        "why": "Tiny hairs called cilia move mucus and trapped dirt upwards."
      },
      {
        "q": "A resting pulse of 60 rises to 90 during exercise. What is the percentage increase?",
        "options": [
          "30 %",
          "33 %",
          "150 %",
          "50 %"
        ],
        "answer": 3,
        "why": "Increase 30; 30 ÷ 60 × 100 = 50 %."
      },
      {
        "q": "Which substance in cigarette smoke reduces how much oxygen the blood can carry?",
        "options": [
          "carbon monoxide",
          "tar",
          "nicotine",
          "water vapour"
        ],
        "answer": 0,
        "why": "Carbon monoxide binds to haemoglobin in red blood cells instead of oxygen."
      },
      {
        "q": "Which is the correct order for air entering the lungs?",
        "options": [
          "bronchi, trachea, alveoli, bronchioles",
          "trachea, bronchi, bronchioles, alveoli",
          "alveoli, bronchioles, bronchi, trachea",
          "trachea, alveoli, bronchi, bronchioles"
        ],
        "answer": 1,
        "why": "Air passes from the trachea to the bronchi, bronchioles and finally the alveoli."
      }
    ],
    "written": {
      "prompt": "Priya counts her breaths: 15 per minute at rest and 33 per minute after running. (a) Calculate the increase in breaths per minute. (b) Explain why her breathing rate goes up, using the word equation for aerobic respiration. (c) Explain why she keeps breathing fast for a few minutes after stopping.",
      "outline": "(a) 33 − 15 = 18 more breaths per minute. (b) Muscles need more energy, so more aerobic respiration: glucose + oxygen → carbon dioxide + water; more oxygen must be taken in and more CO₂ removed. (c) Some anaerobic respiration made lactic acid; extra oxygen (oxygen debt) is needed to break it down."
    },
    "cards": [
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
      ],
      [
        "Path of air into the lungs?",
        "nose → trachea → bronchi → bronchioles → alveoli"
      ],
      [
        "What happens when you breathe in?",
        "intercostals contract, ribs up and out, diaphragm flattens, volume up, pressure down"
      ],
      [
        "Test for CO₂?",
        "limewater turns milky"
      ]
    ],
    "practice": [
      {
        "prompt": "Copy and complete the word equations: a) Aerobic respiration: glucose + ___ → ___ + ___ (+ energy). b) Anaerobic respiration in muscles: glucose → ___ (+ a little energy). c) Fermentation in yeast: glucose → ___ + ___ (+ a little energy).",
        "outline": "a) oxygen → carbon dioxide + water (3). b) lactic acid (1). c) ethanol + carbon dioxide (2). Total /6."
      },
      {
        "prompt": "Kavi measures the volume of air he breathes. At rest: 12 breaths per minute, 0.5 litres each. While running: 30 breaths per minute, 2.0 litres each. (a) Calculate the volume of air breathed per minute at rest and while running. (b) How many times more air does he breathe while running? (c) Explain why his body needs this extra air. (d) Describe how the diaphragm and intercostal muscles produce a breath in. (e) Explain two ways the alveoli are adapted for gas exchange.",
        "outline": "(a) Rest: 12 × 0.5 = 6 L/min; running: 30 × 2.0 = 60 L/min (2). (b) 60 ÷ 6 = 10 times (1). (c) Muscles respire faster to release more energy, so they need more oxygen and must remove more carbon dioxide (2). (d) Intercostals contract, ribs move up and out; diaphragm contracts and flattens; volume increases, pressure falls, air flows in (3). (e) Any two: large surface area, thin walls (one cell thick) so short diffusion distance, rich blood supply keeps concentration gradient, moist lining dissolves gases (2). Total /10."
      }
    ]
  },
  {
    "id": "microbes",
    "grade": 8,
    "title": "Micro-organisms and disease",
    "summary": "Meet the main types of micro-organisms, learn how some cause disease and spread, and how the body and medicine defend against them.",
    "sections": [
      {
        "title": "Types of micro-organisms",
        "body": "**Micro-organisms** (microbes) are living things too small to see without a microscope.\n\n| Type | Features | Useful example | Harmful example |\n|---|---|---|---|\n| **Bacteria** | single cells with no nucleus | making yoghurt; decomposing waste | food poisoning, cholera |\n| **Viruses** | much smaller; can only reproduce inside living cells | used in some vaccines | flu, measles, dengue |\n| **Fungi** | include yeasts and moulds | yeast in bread; penicillin from a mould | athlete's foot |\n| **Protists** | single cells with a nucleus | plankton feeding fish | malaria parasite |\n\nMicrobes that cause disease are called **pathogens**.\n\n**How diseases spread**\n\n- **Air**: droplets from coughs and sneezes (flu, colds)\n- **Water and food**: contaminated water or undercooked food (cholera, food poisoning)\n- **Contact**: touching infected people or surfaces\n- **Vectors**: animals that carry pathogens, such as the **Aedes mosquito**, which spreads **dengue**. In Mauritius, removing standing water from pots, tyres and gutters helps stop mosquitoes breeding."
      },
      {
        "title": "Defence, vaccines and antibiotics",
        "body": "**The body's barriers**\n\n- **Skin** blocks microbes.\n- **Mucus and cilia** in the airways trap and sweep out microbes.\n- **Stomach acid** kills many microbes in food.\n\n**White blood cells** fight pathogens that get in:\n\n- some **engulf** (swallow) microbes;\n- others make **antibodies**, which stick to a specific microbe and help destroy it.\n\n**Vaccination**: a vaccine contains dead or weakened pathogens (or parts of them). White blood cells make antibodies and **memory cells**, so if the real pathogen arrives, the body responds fast and you do not become ill.\n\n**Antibiotics** (such as penicillin, discovered by Alexander Fleming in 1928) kill **bacteria** but **not viruses**. Taking antibiotics when not needed, or not finishing the course, helps **resistant bacteria** develop.\n\n**Growth of bacteria**: in good conditions some bacteria divide every 20 minutes. Starting from 1 bacterium: after 20 min → 2, 40 min → 4, 60 min → 8, 2 hours → **64**. This is why food must be kept cool."
      },
      {
        "title": "Useful microbes and growing bacteria",
        "body": "Not all microbes are harmful. Many are **useful**:\n\n| Microbe | Use |\n|---|---|\n| **Yeast** (fungus) | bread (carbon dioxide makes dough rise), fermented drinks |\n| **Bacteria** (*Lactobacillus*) | yoghurt and cheese: turn milk sugar into lactic acid |\n| **Decomposer bacteria and fungi** | break down dead material, recycle nutrients in soil and compost |\n| **Bacteria in sewage works** | clean waste water |\n| **Fungus *Penicillium*** | makes the antibiotic penicillin |\n\n**Growing bacteria safely (aseptic technique)**\n\n1. Sterilise the inoculating loop in a flame until red hot; let it cool.\n2. Open the Petri dish lid only slightly; spread the sample on the **agar** (nutrient jelly).\n3. Tape the lid in two places (not sealed all round, so oxygen gets in and harmful anaerobic bacteria do not grow).\n4. Incubate at **25 °C** in school (not 37 °C, which would favour human pathogens).\n5. Never open a dish after incubation; dispose of it safely.\n\n**How diseases spread**\n\n- **Air** (droplets from coughs and sneezes): flu, colds, tuberculosis.\n- **Water and food**: cholera, food poisoning (*Salmonella*).\n- **Direct contact**: athlete's foot (fungus).\n- **Vectors**: mosquitoes carry dengue and malaria."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: bacterial growth**\n\n*A bacterium divides every 30 minutes. Starting with 1 cell, how many after 3 hours?*\n\n3 hours = 180 min; 180 ÷ 30 = **6 divisions**. Number = 2⁶ = **64 bacteria**.\n\n| Time (min) | 0 | 30 | 60 | 90 | 120 | 150 | 180 |\n|---|---|---|---|---|---|---|---|\n| Bacteria | 1 | 2 | 4 | 8 | 16 | 32 | 64 |\n\n**Example 2: an antibiotic investigation**\n\n*Paper discs soaked in antibiotics A, B and C are placed on agar covered with bacteria. After incubation, clear zones around the discs have diameters: A 12 mm, B 25 mm, C 0 mm.*\n\n- **B** is the most effective: the biggest clear zone means most bacteria killed.\n- **C** has no effect: these bacteria may be **resistant** to C.\n- A **control** disc soaked in sterile water should show **no** clear zone.\n\n**Example 3: how a vaccine works**\n\n1. A dead or weakened form of the pathogen (or part of it) is injected.\n2. White blood cells recognise its **antigens** and make **antibodies**.\n3. **Memory cells** remain in the blood.\n4. If the real pathogen enters later, memory cells make antibodies **quickly**, before you become ill: you are **immune**.\n\n**Example 4: preventing resistance**\n\n*Why must you finish a course of antibiotics?* If you stop early, the most resistant bacteria may survive and multiply, producing a population that the antibiotic can no longer kill."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"All microbes are germs.\"** Most microbes are harmless or useful; only **pathogens** cause disease.\n2. **\"Antibiotics cure colds and flu.\"** These are **viral**; antibiotics only kill **bacteria**.\n3. **\"Viruses are tiny bacteria.\"** Viruses are much smaller, have no cell structure and can only reproduce **inside living cells**.\n4. **\"A vaccine contains medicine.\"** It contains a harmless form of the pathogen that trains the immune system.\n5. **Doubling errors**: after *n* divisions there are **2ⁿ** cells, not 2 × *n*.\n6. **Unsafe practice**: never incubate school cultures at 37 °C or seal dishes completely."
      }
    ],
    "facts": [
      {
        "name": "Pathogen",
        "note": "A micro-organism that causes disease."
      },
      {
        "name": "Four types of microbe",
        "note": "Bacteria, viruses, fungi and protists."
      },
      {
        "name": "Vector",
        "note": "An animal that carries a pathogen between hosts, e.g. the Aedes mosquito for dengue."
      },
      {
        "name": "Vaccine",
        "note": "Dead or weakened pathogen (or part of one) that makes the body produce antibodies and memory cells."
      },
      {
        "name": "Antibiotics",
        "note": "Medicines that kill bacteria; they do not work against viruses."
      },
      {
        "name": "Aseptic technique",
        "note": "Sterilise equipment, open dishes briefly, tape the lid, incubate at 25 °C to avoid growing pathogens."
      },
      {
        "name": "Useful microbes",
        "note": "Yeast for bread; bacteria for yoghurt; decomposers recycle nutrients; Penicillium makes penicillin."
      }
    ],
    "quiz": [
      {
        "q": "Antibiotics are NOT effective against…",
        "options": [
          "bacteria causing food poisoning",
          "viruses such as flu",
          "bacteria in wounds",
          "bacteria causing cholera"
        ],
        "answer": 1,
        "why": "Antibiotics kill bacteria, not viruses."
      },
      {
        "q": "Which microbe is used to make bread rise?",
        "options": [
          "A virus",
          "A protist",
          "Yeast (a fungus)",
          "Cholera bacteria"
        ],
        "answer": 2,
        "why": "Yeast respires and releases carbon dioxide, which makes dough rise."
      },
      {
        "q": "A bacterium divides every 20 minutes. Starting from one, how many are there after 1 hour?",
        "options": [
          "3",
          "6",
          "16",
          "8"
        ],
        "answer": 3,
        "why": "1 → 2 → 4 → 8 after three divisions."
      },
      {
        "q": "What do white blood cells make to target a specific pathogen?",
        "options": [
          "Antibodies",
          "Enzymes for digestion",
          "Red blood cells",
          "Antibiotics"
        ],
        "answer": 0,
        "why": "Antibodies are made by white blood cells and match a specific microbe."
      },
      {
        "q": "Which microbe is used to make yoghurt?",
        "options": [
          "bacteria",
          "viruses",
          "protists",
          "mosquitoes"
        ],
        "answer": 0,
        "why": "Lactobacillus bacteria turn milk sugar into lactic acid."
      },
      {
        "q": "Why are school bacterial cultures incubated at 25 °C, not 37 °C?",
        "options": [
          "Agar melts at 37 °C.",
          "To avoid growing human pathogens.",
          "Bacteria die at 37 °C.",
          "It is cheaper."
        ],
        "answer": 1,
        "why": "37 °C is body temperature, ideal for harmful bacteria that grow in humans."
      },
      {
        "q": "Cholera is mainly spread by…",
        "options": [
          "mosquito bites",
          "coughing",
          "dirty water",
          "touching skin"
        ],
        "answer": 2,
        "why": "Cholera bacteria are spread in water contaminated with sewage."
      },
      {
        "q": "A bacterium divides every 15 minutes. Starting from one cell, how many cells after 1 hour?",
        "options": [
          "4",
          "8",
          "60",
          "16"
        ],
        "answer": 3,
        "why": "60 ÷ 15 = 4 divisions; 2⁴ = 16."
      },
      {
        "q": "On an antibiotic plate, the largest clear zone shows…",
        "options": [
          "the antibiotic that killed the most bacteria",
          "the place with the most bacteria",
          "a resistant strain",
          "a contaminated disc"
        ],
        "answer": 0,
        "why": "The clear zone is where bacteria were killed; bigger means more effective."
      },
      {
        "q": "What do memory cells do after vaccination?",
        "options": [
          "They kill all viruses at once.",
          "They make antibodies quickly if the pathogen returns.",
          "They make the vaccine.",
          "They cause the disease."
        ],
        "answer": 1,
        "why": "Memory cells allow a fast, large antibody response to a later infection."
      }
    ],
    "written": {
      "prompt": "After heavy summer rains, there is a rise in dengue cases in a village. (a) Name the vector that spreads dengue. (b) Explain why rain increases cases. (c) Suggest three things families can do to reduce the spread. (d) Explain why antibiotics would not cure dengue.",
      "outline": "(a) Aedes mosquito. (b) Rain leaves standing water where mosquitoes lay eggs, so more mosquitoes carry the virus. (c) Any three: empty water from pots, tyres, gutters; cover water containers; use nets/repellent; wear long sleeves; cooperate with spraying. (d) Dengue is caused by a virus; antibiotics only kill bacteria."
    },
    "cards": [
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
      ],
      [
        "Viruses vs bacteria?",
        "Viruses: tiny, no cell, reproduce only in living cells; bacteria: single cells, killed by antibiotics"
      ],
      [
        "Why finish antibiotics?",
        "to stop resistant bacteria surviving and multiplying"
      ],
      [
        "Three useful microbes?",
        "yeast (bread), Lactobacillus (yoghurt), decomposers (recycling)"
      ]
    ],
    "practice": [
      {
        "prompt": "Match each disease to how it spreads: influenza, cholera, athlete's foot, malaria. Ways: by a vector, by contaminated water, by droplets in the air, by direct contact.",
        "outline": "Influenza — droplets in the air; cholera — contaminated water; athlete's foot — direct contact; malaria — vector (Anopheles mosquito). 1 mark each: /4."
      },
      {
        "prompt": "A doctor wants to compare two antibiotics, X and Y. (a) Describe how to set up a fair agar-plate test, including safety steps. (b) Clear zones: X = 8 mm, 10 mm, 9 mm; Y = 20 mm, 18 mm, 22 mm. Calculate the mean for each. (c) Which antibiotic should the doctor choose? Explain. (d) A patient feels better after 3 days of a 7-day course and stops. Explain why this may be a problem.",
        "outline": "(a) Same agar and same bacteria spread evenly; same size discs soaked in same concentration; control disc with sterile water; sterilise loop, tape lid, incubate at 25 °C, same time (4). (b) X = 27 ÷ 3 = 9 mm; Y = 60 ÷ 3 = 20 mm (2). (c) Y: larger clear zone, kills more bacteria (2). (d) Some bacteria, often the most resistant, survive and multiply; infection returns and resistance spreads (2). Total /10."
      }
    ]
  },
  {
    "id": "human-reproduction",
    "grade": 8,
    "title": "Human reproduction and growing up",
    "summary": "Learn the parts and jobs of the reproductive systems, the changes of puberty, and how a baby develops from fertilisation to birth.",
    "sections": [
      {
        "title": "Puberty and the reproductive systems",
        "body": "**Puberty** is the stage, usually between about 10 and 16 years, when the body becomes able to reproduce. It is controlled by **hormones**: mainly **oestrogen** in girls and **testosterone** in boys. Everyone starts at a different time, and that is normal.\n\n**Changes in puberty**\n\n- Both: growth spurt, body hair, sweat and skin oils increase (spots), strong emotions.\n- Girls: breasts develop, hips widen, **periods (menstruation)** begin.\n- Boys: voice deepens, shoulders broaden, facial hair, sperm production begins.\n\n| Female organ | Job | Male organ | Job |\n|---|---|---|---|\n| **Ovaries** | release an egg (ovum); make hormones | **Testes** | make sperm and testosterone |\n| **Oviduct** (fallopian tube) | carries the egg; fertilisation happens here | **Sperm duct** | carries sperm |\n| **Uterus** (womb) | where a baby develops | **Glands** | add fluid to make semen |\n| **Cervix and vagina** | entrance to the uterus; birth canal | **Urethra / penis** | carry semen out of the body |\n\n**Menstrual cycle**: about **28 days**. The uterus lining thickens; an egg is released around **day 14** (**ovulation**); if the egg is not fertilised, the lining breaks down and leaves the body as a period."
      },
      {
        "title": "From fertilisation to birth",
        "body": "**Fertilisation** happens when the nucleus of a **sperm cell** joins the nucleus of an **egg cell** in the oviduct. The fertilised egg is called a **zygote**.\n\n**Development**\n\n1. The zygote divides again and again to form a ball of cells, an **embryo**.\n2. The embryo **implants** in the thick lining of the uterus.\n3. From about 8 weeks it is called a **fetus**; organs keep developing.\n4. **Gestation** (pregnancy) lasts about **40 weeks** (9 months).\n\n**Support for the fetus**\n\n- The **placenta** lets oxygen and nutrients pass from the mother's blood to the fetus, and carbon dioxide and wastes pass back. The two bloods do not mix.\n- The **umbilical cord** links the fetus to the placenta.\n- The **amniotic fluid** cushions and protects the fetus.\n\nHarmful substances such as **alcohol, nicotine** and some drugs can also cross the placenta, which is why pregnant women are advised to avoid them.\n\n**Birth**: muscles of the uterus contract and push the baby out through the cervix and vagina."
      },
      {
        "title": "The reproductive organs and their jobs",
        "body": "**Male reproductive system**\n\n| Organ | Job |\n|---|---|\n| **Testes** | make **sperm** and the hormone **testosterone** |\n| **Scrotum** | sac that holds the testes slightly cooler than the body |\n| **Sperm duct** | carries sperm from the testes |\n| **Glands** (prostate, seminal vesicles) | add fluid to make **semen** |\n| **Urethra** | tube through the penis that carries semen or urine out |\n\n**Female reproductive system**\n\n| Organ | Job |\n|---|---|\n| **Ovaries** | contain eggs; release one egg about once a month; make **oestrogen** |\n| **Oviducts** (fallopian tubes) | carry the egg; fertilisation happens here |\n| **Uterus** (womb) | where the baby develops; thick lining |\n| **Cervix** | ring of muscle at the entrance to the uterus |\n| **Vagina** | where sperm are deposited; the birth canal |\n\n**Sex cells (gametes) are adapted to their job**\n\n- **Sperm**: a **tail** to swim, many **mitochondria** to release energy, an **acrosome** at the head containing enzymes to get into the egg.\n- **Egg**: much larger, with a store of **food** (cytoplasm) for the early embryo.\n\nEach gamete carries **half** the genetic information; at fertilisation the nuclei join, so the baby gets half its genes from each parent.\n\n**Growing up is different for everyone**: puberty can start anywhere from about 8 to 14 years. Changes happen at different times and speeds, and this is normal. Talk to a parent, school nurse or doctor about any worries."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: dating the menstrual cycle**\n\n*A cycle lasts 28 days and day 1 is the first day of a period. Describe what happens.*\n\n| Days | Event |\n|---|---|\n| 1–5 | **period**: the uterus lining breaks down and leaves the body |\n| 6–13 | the lining thickens again; an egg matures in the ovary |\n| about 14 | **ovulation**: an egg is released |\n| 15–28 | the lining stays thick; if no fertilisation, it breaks down → next period |\n\n**Example 2: calculating a due date**\n\n*A pregnancy lasts about 40 weeks. A mother is 18 weeks pregnant. How many weeks remain, and about how many days?*\n\n40 − 18 = **22 weeks**; 22 × 7 = **154 days**.\n\n**Example 3: the placenta**\n\n*Explain why the fetus needs the placenta and why the bloods do not mix.*\n\n- **In** to the fetus (by diffusion): **oxygen, glucose, amino acids, antibodies**.\n- **Out** from the fetus: **carbon dioxide and urea** (waste).\n- The bloods stay separate because the mother's **blood pressure** and **blood group** may be different; mixing could harm the fetus.\n- Harmful substances such as **nicotine, alcohol** and some **viruses** can also cross, which is why a pregnant woman should avoid smoking and alcohol.\n\n**Example 4: twins**\n\n- **Identical twins**: one egg fertilised by one sperm; the embryo splits in two → same genes.\n- **Non-identical twins**: two eggs fertilised by two different sperm → genes as different as ordinary brothers and sisters."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"Fertilisation happens in the uterus.\"** It usually happens in the **oviduct**; the embryo then implants in the uterus.\n2. **Mixing up ovary and uterus**: the ovary **releases eggs**; the uterus is where the baby **grows**.\n3. **\"The mother's blood flows into the baby.\"** The bloods **do not mix**; substances cross the placenta by diffusion.\n4. **\"Sperm are made in the penis.\"** Sperm are made in the **testes**.\n5. **Calling every stage a baby**: zygote (fertilised egg) → **embryo** (ball of cells, first weeks) → **fetus** (from about 8–9 weeks, when organs have formed).\n6. **\"Puberty should happen at the same time for everyone.\"** Timing varies a lot and is normal."
      }
    ],
    "facts": [
      {
        "name": "Puberty",
        "note": "Body changes, controlled by hormones (oestrogen, testosterone), that make reproduction possible."
      },
      {
        "name": "Fertilisation",
        "note": "Joining of the nuclei of a sperm and an egg, usually in the oviduct."
      },
      {
        "name": "Menstrual cycle",
        "note": "About 28 days; ovulation around day 14; a period happens if the egg is not fertilised."
      },
      {
        "name": "Placenta",
        "note": "Organ where oxygen and nutrients pass to the fetus and wastes pass back; bloods do not mix."
      },
      {
        "name": "Gestation",
        "note": "Pregnancy lasts about 40 weeks (9 months) in humans."
      },
      {
        "name": "Gametes",
        "note": "Sex cells (sperm and egg), each carrying half the genetic information."
      },
      {
        "name": "Amniotic fluid",
        "note": "Liquid in the amniotic sac that cushions and protects the fetus."
      }
    ],
    "quiz": [
      {
        "q": "Where does fertilisation usually happen?",
        "options": [
          "Ovary",
          "Oviduct",
          "Vagina",
          "Cervix"
        ],
        "answer": 1,
        "why": "The sperm meets the egg in the oviduct (fallopian tube)."
      },
      {
        "q": "Which hormone causes most puberty changes in boys?",
        "options": [
          "Testosterone",
          "Oestrogen",
          "Insulin",
          "Adrenaline"
        ],
        "answer": 0,
        "why": "Testosterone, made in the testes, drives male puberty changes."
      },
      {
        "q": "What is the job of the placenta?",
        "options": [
          "Make sperm",
          "Store urine",
          "Release eggs",
          "Pass oxygen and nutrients to the fetus"
        ],
        "answer": 3,
        "why": "The placenta is the exchange organ between mother and fetus."
      },
      {
        "q": "In a 28-day cycle, ovulation usually happens around…",
        "options": [
          "day 1",
          "day 28",
          "day 14",
          "day 7"
        ],
        "answer": 2,
        "why": "The egg is usually released mid-cycle, about day 14."
      },
      {
        "q": "Where are sperm made?",
        "options": [
          "testes",
          "sperm duct",
          "urethra",
          "prostate gland"
        ],
        "answer": 0,
        "why": "Sperm are made in the testes, which also make testosterone."
      },
      {
        "q": "Why does a sperm cell have many mitochondria?",
        "options": [
          "to store food",
          "to release energy for swimming",
          "to carry genes",
          "to make hormones"
        ],
        "answer": 1,
        "why": "Mitochondria carry out respiration, releasing energy for the tail to move."
      },
      {
        "q": "Which substance passes from the fetus to the mother through the placenta?",
        "options": [
          "oxygen",
          "glucose",
          "carbon dioxide",
          "antibodies"
        ],
        "answer": 2,
        "why": "Waste carbon dioxide (and urea) passes from the fetus to the mother's blood."
      },
      {
        "q": "Identical twins form when…",
        "options": [
          "two eggs are fertilised by two sperm",
          "one egg is fertilised by two sperm",
          "two eggs are fertilised by one sperm",
          "one fertilised egg splits into two embryos"
        ],
        "answer": 3,
        "why": "One zygote splits, so both embryos have the same genes."
      },
      {
        "q": "In a 28-day cycle, on which days does the period usually happen?",
        "options": [
          "days 1–5",
          "days 10–14",
          "days 14–20",
          "days 25–28"
        ],
        "answer": 0,
        "why": "Day 1 of the cycle is the first day of the period, which lasts about 5 days."
      },
      {
        "q": "A mother is 31 weeks pregnant. About how many weeks remain until the due date at 40 weeks?",
        "options": [
          "11",
          "9",
          "7",
          "71"
        ],
        "answer": 1,
        "why": "40 − 31 = 9 weeks."
      }
    ],
    "written": {
      "prompt": "(a) Describe the path of an egg from release to implantation, naming each organ. (b) A pregnancy lasts about 40 weeks. If a baby is due in week 40 and the mother is now in week 26, how many weeks remain, and about how many months is that (use 4 weeks per month)? (c) Explain why a pregnant woman should not smoke.",
      "outline": "(a) Egg released from the ovary (ovulation) → moves along the oviduct → fertilised there by a sperm → zygote divides into an embryo → implants in the uterus lining. (b) 40 − 26 = 14 weeks; 14 ÷ 4 = 3.5 months. (c) Nicotine and other harmful chemicals cross the placenta into the fetus's blood; can reduce growth/oxygen supply."
    },
    "cards": [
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
      ],
      [
        "Adaptations of a sperm cell?",
        "tail, many mitochondria, acrosome with enzymes"
      ],
      [
        "What crosses the placenta to the fetus?",
        "oxygen, glucose, amino acids, antibodies (and harmful nicotine, alcohol)"
      ],
      [
        "Zygote, embryo, fetus?",
        "fertilised egg → ball of cells → fetus once organs form (about 8–9 weeks)"
      ]
    ],
    "practice": [
      {
        "prompt": "Name the organ: a) where eggs are stored and released; b) where the baby develops; c) where fertilisation happens; d) where sperm are made; e) the ring of muscle at the entrance to the uterus.",
        "outline": "a) ovary b) uterus c) oviduct d) testis/testes e) cervix. 1 mark each: /5."
      },
      {
        "prompt": "(a) Compare a sperm cell and an egg cell: give two differences in structure and explain how each helps the cell do its job. (b) Explain why the baby looks a bit like both parents. (c) A baby is born at 37 weeks instead of 40. How many days early is this? (d) Explain two ways the placenta is adapted to its job.",
        "outline": "(a) Sperm small with a tail to swim to the egg; egg large with food store for early embryo; sperm has many mitochondria for energy; acrosome enzymes to penetrate egg (4). (b) Each gamete carries half the genetic information; the nuclei join, so the baby has genes from both parents (2). (c) 3 weeks × 7 = 21 days (2). (d) Large surface area (villi) for diffusion; thin barrier; close to mother's blood supply; keeps bloods separate (2). Total /10."
      }
    ]
  },
  {
    "id": "acids-bases",
    "grade": 8,
    "title": "Acids, alkalis and neutralisation",
    "summary": "The pH scale, indicators, everyday acids and alkalis, and what happens when they react.",
    "sections": [
      {
        "title": "The pH scale",
        "body": "The **pH scale** runs from **0 to 14**.\n- **pH below 7: acid** (lemon juice pH 2, vinegar pH 3)\n- **pH 7: neutral** (pure water)\n- **pH above 7: alkali** (soap pH 9–10, bleach pH 12)\n\n**Indicators** change colour to show pH. **Litmus** turns red in acid and blue in alkali. **Universal indicator** shows a range of colours: red (strong acid), green (neutral), purple (strong alkali).\n\nStrong acids and alkalis are **corrosive**: wear goggles.\n\n**Universal indicator colours**\n\n| pH | 0–2 | 3–6 | 7 | 8–11 | 12–14 |\n|---|---|---|---|---|---|\n| Colour | red | orange/yellow | green | blue | purple |\n| Type | strong acid | weak acid | neutral | weak alkali | strong alkali |\n\n**Everyday acids and alkalis**: acids — lemon juice, vinegar, tamarind, fizzy drinks, stomach acid (hydrochloric acid); alkalis — soap, toothpaste, baking soda, oven cleaner, bleach.\n\nA **base** is any substance that neutralises an acid; an **alkali** is a base that **dissolves in water**. So all alkalis are bases, but not all bases are alkalis (copper oxide is a base that does not dissolve).\n\n**Hazard symbol**: the **corrosive** symbol shows a liquid eating into a hand and a surface. If acid splashes on skin, wash with plenty of cold water."
      },
      {
        "title": "Neutralisation",
        "body": "When an acid reacts with an alkali, they cancel out: **neutralisation**.\n\n**acid + alkali → salt + water**\n\nhydrochloric acid + sodium hydroxide → sodium chloride + water\n\nEveryday uses:\n- **Indigestion tablets** (alkali) neutralise extra stomach acid.\n- Farmers add **lime** to acidic soil.\n- **Toothpaste** is slightly alkaline to neutralise acid made by bacteria on teeth.\n- Bee stings are acidic: rub with a mild alkali such as baking soda.\n\n**Naming salts**: the first part comes from the **metal** in the base; the second from the **acid**.\n\n| Acid | Salt ending | Example |\n|---|---|---|\n| hydrochloric acid | **chloride** | sodium chloride |\n| sulfuric acid | **sulfate** | copper sulfate |\n| nitric acid | **nitrate** | potassium nitrate |\n\n**Other reactions of acids**\n\n- acid + **metal oxide** → salt + water (*copper oxide + sulfuric acid → copper sulfate + water*)\n- acid + **carbonate** → salt + water + **carbon dioxide** (*calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide*). The fizzing gas turns limewater milky."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: following a neutralisation with pH**\n\n*Hydrochloric acid is placed in a beaker with universal indicator. Sodium hydroxide is added 2 cm³ at a time.*\n\n| Alkali added (cm³) | 0 | 4 | 8 | 10 | 12 | 16 |\n|---|---|---|---|---|---|---|\n| pH | 1 | 2 | 4 | 7 | 10 | 12 |\n| Colour | red | red | orange | green | blue | purple |\n\n- The solution is **neutral** (green, pH 7) after **10 cm³**.\n- Adding more alkali makes it **alkaline**.\n- To make pure salt crystals, you would mix exactly 10 cm³ of alkali with the same volume of acid (without indicator), then **evaporate** some of the water and leave to crystallise.\n\n**Example 2: naming the salt**\n\n*Magnesium hydroxide reacts with hydrochloric acid.* Metal = magnesium; acid = hydrochloric → **chloride**. Salt: **magnesium chloride**.\nWord equation: *magnesium hydroxide + hydrochloric acid → magnesium chloride + water*.\n\n**Example 3: soil**\n\n*A farmer's soil has pH 5, but sugar cane grows best around pH 6–7. What should the farmer do?*\nAdd a base such as **lime** (calcium hydroxide) or powdered **limestone** (calcium carbonate) to **neutralise** some of the acid and **raise** the pH. Then test again with indicator.\n\n**Example 4: making an indicator**\n\nRed cabbage or purple flowers boiled in water give a coloured juice that changes colour in acids and alkalis: a natural indicator."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"pH 9 is a strong acid.\"** Numbers **above 7** are **alkalis**; the **lower** the pH, the stronger the acid.\n2. **Litmus colours reversed**: acid turns blue litmus **red**; alkali turns red litmus **blue**.\n3. **\"Neutralisation always gives pH 7.\"** Only if exactly the right amounts are mixed; too much alkali gives pH above 7.\n4. **\"Salt means only table salt.\"** In chemistry, a **salt** is any compound formed when the hydrogen of an acid is replaced by a metal (sodium chloride, copper sulfate…).\n5. **Wrong salt name**: sulfuric acid → **sulfate**, not sulfide; hydrochloric acid → **chloride**.\n6. **Tasting or touching to test**: never; always use an **indicator** and wear **goggles**."
      }
    ],
    "facts": [
      {
        "name": "pH scale",
        "note": "0–6 acid, 7 neutral, 8–14 alkali."
      },
      {
        "name": "Neutralisation",
        "note": "Acid + alkali → salt + water."
      },
      {
        "name": "Litmus",
        "note": "Red in acid, blue in alkali."
      },
      {
        "name": "Universal indicator",
        "note": "Red (pH 0–2), orange/yellow (3–6), green (7), blue (8–11), purple (12–14)."
      },
      {
        "name": "Acid + carbonate",
        "note": "Acid + carbonate → salt + water + carbon dioxide."
      },
      {
        "name": "Salt names",
        "note": "Hydrochloric acid → chlorides; sulfuric acid → sulfates; nitric acid → nitrates."
      }
    ],
    "quiz": [
      {
        "q": "A solution has pH 3. It is:",
        "options": [
          "neutral",
          "an acid",
          "an alkali",
          "water"
        ],
        "answer": 1,
        "why": "Below 7 is acidic."
      },
      {
        "q": "What are the products of neutralisation?",
        "options": [
          "Salt and water",
          "Acid and gas",
          "Oxygen",
          "Sugar and water"
        ],
        "answer": 0,
        "why": "Acid + alkali → salt + water."
      },
      {
        "q": "Universal indicator turns green in:",
        "options": [
          "strong acid",
          "neutral solution",
          "strong alkali",
          "vinegar"
        ],
        "answer": 1,
        "why": "Green shows pH 7."
      },
      {
        "q": "Why do farmers add lime to soil?",
        "options": [
          "To make it acidic",
          "To neutralise acidic soil",
          "To add water",
          "To kill insects"
        ],
        "answer": 1,
        "why": "Lime is a base that neutralises acid."
      },
      {
        "q": "Which salt is made from sodium hydroxide and sulfuric acid?",
        "options": [
          "sodium nitrate",
          "sodium chloride",
          "sodium sulfate",
          "sodium sulfide"
        ],
        "answer": 2,
        "why": "Sulfuric acid makes sulfates; the metal comes from sodium hydroxide."
      },
      {
        "q": "Which gas is given off when an acid reacts with a carbonate?",
        "options": [
          "hydrogen",
          "chlorine",
          "oxygen",
          "carbon dioxide"
        ],
        "answer": 3,
        "why": "Acid + carbonate → salt + water + carbon dioxide."
      },
      {
        "q": "A solution turns universal indicator purple. Its pH is about…",
        "options": [
          "2",
          "7",
          "13",
          "5"
        ],
        "answer": 2,
        "why": "Purple shows a strong alkali, pH 12–14."
      },
      {
        "q": "Which of these is an acid found in the kitchen?",
        "options": [
          "baking soda",
          "soap",
          "toothpaste",
          "vinegar"
        ],
        "answer": 3,
        "why": "Vinegar contains ethanoic acid, pH about 3."
      },
      {
        "q": "What is the difference between a base and an alkali?",
        "options": [
          "An alkali is a base that dissolves in water.",
          "A base is always a gas.",
          "Alkalis have pH below 7.",
          "There is no difference."
        ],
        "answer": 0,
        "why": "All alkalis are bases, but only soluble bases are called alkalis."
      },
      {
        "q": "10 cm³ of alkali neutralises 10 cm³ of acid. How much alkali is needed for 25 cm³ of the same acid?",
        "options": [
          "10 cm³",
          "25 cm³",
          "35 cm³",
          "50 cm³"
        ],
        "answer": 1,
        "why": "The amounts are in proportion: 25 cm³ of acid needs 25 cm³ of alkali."
      }
    ],
    "written": {
      "prompt": "Explain how an indigestion tablet works. Use the words acid, alkali, neutralisation and pH in your answer.",
      "outline": "Stomach makes hydrochloric acid; too much causes indigestion; tablet contains an alkali/base; it neutralises the acid forming salt and water; pH rises towards 7."
    },
    "cards": [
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
      ],
      [
        "Base vs alkali?",
        "An alkali is a base that dissolves in water."
      ],
      [
        "Acid + carbonate → ?",
        "salt + water + carbon dioxide"
      ],
      [
        "Salt from hydrochloric acid ends in…?",
        "-chloride"
      ],
      [
        "Universal indicator in strong acid?",
        "red (pH 0–2)"
      ]
    ],
    "practice": [
      {
        "prompt": "Complete the word equations and name the salt: a) sodium hydroxide + hydrochloric acid → ___ + ___ b) potassium hydroxide + nitric acid → ___ + ___ c) copper oxide + sulfuric acid → ___ + ___ d) calcium carbonate + hydrochloric acid → ___ + ___ + ___",
        "outline": "a) sodium chloride + water b) potassium nitrate + water c) copper sulfate + water d) calcium chloride + water + carbon dioxide. 1 mark per correct product: /9."
      },
      {
        "prompt": "Ravi has three unlabelled liquids: P, Q and R. With universal indicator, P turns red, Q turns green and R turns blue. (a) Give the approximate pH of each and say whether it is acid, alkali or neutral. (b) Which could be lemon juice, which pure water and which soap solution? (c) Ravi adds R slowly to P until the colour is green. Name the type of reaction and the two products. (d) Explain, with a word equation, how adding chalk (calcium carbonate) to acidic lake water raises its pH, and describe how you would test for the gas produced.",
        "outline": "(a) P pH 1–3, acid; Q pH 7, neutral; R pH 8–11, alkali (3). (b) P lemon juice, Q pure water, R soap (1). (c) Neutralisation; salt + water (2). (d) calcium carbonate + acid → calcium salt + water + carbon dioxide; the acid is used up so pH rises (2); bubble gas through limewater, which turns milky (2). Total /10."
      }
    ]
  },
  {
    "id": "metals-reactivity",
    "grade": 8,
    "title": "Metals and the reactivity series",
    "summary": "Compare how metals react with oxygen, water and acids, place them in the reactivity series and predict displacement reactions.",
    "sections": [
      {
        "title": "Reactions of metals",
        "body": "**Metals** are usually shiny, strong, good conductors of heat and electricity, malleable and ductile. They react in three main ways:\n\n**1. With oxygen**: metal + oxygen → metal oxide\n*magnesium + oxygen → magnesium oxide* (bright white flame)\n\n**2. With water**: metal + water → metal hydroxide + hydrogen\n*sodium + water → sodium hydroxide + hydrogen* (fizzes, melts into a ball)\n\n**3. With dilute acid**: metal + acid → salt + hydrogen\n*zinc + hydrochloric acid → zinc chloride + hydrogen*\n\n**Test for hydrogen**: a lit splint gives a **squeaky pop**.\n\n**The reactivity series** (most to least reactive)\n\n| Metal | Reaction with water / acid |\n|---|---|\n| Potassium, sodium | violent with cold water |\n| Calcium | steady with cold water |\n| Magnesium | fast with acid, very slow with water |\n| Aluminium, zinc, iron | react with acid |\n| (Hydrogen) | |\n| Copper, silver, gold | no reaction with dilute acid |\n\nMemory aid: **P**lease **S**end **C**ats **M**onkeys **A**nd **Z**ebras **I**n **H**ot **C**ountries **S**igned **G**ordon."
      },
      {
        "title": "Displacement and uses",
        "body": "A **more reactive metal displaces a less reactive metal** from a solution of its compound.\n\n*iron + copper sulfate → iron sulfate + copper*\n\nA steel nail dipped in blue copper sulfate solution becomes coated with pink-brown copper, and the solution turns pale green.\n\n**No reaction** if the metal is less reactive: *copper + zinc sulfate → no reaction*.\n\n**Extracting metals**: metals below **carbon** in the series (zinc, iron, copper) can be extracted from their oxides by heating with carbon. Metals above carbon, such as aluminium, need **electrolysis**, which uses a lot of electricity.\n\n**Corrosion**: iron **rusts** when it meets both **water and oxygen**. Near the sea in Mauritius, salty air speeds up rusting. Prevention: paint, oil, plastic coating, or **galvanising** (coating with zinc, which is more reactive and corrodes first).\n\n**Why gold is found pure**: it is so unreactive that it does not combine with other elements."
      },
      {
        "title": "Properties of metals and extraction",
        "body": "**Physical properties of metals**: shiny, good **conductors** of heat and electricity, **malleable** (can be hammered into shape), **ductile** (can be drawn into wires), usually strong with high melting points, and **sonorous** (ring when hit). Mercury is a liquid at room temperature; sodium and potassium are soft enough to cut with a knife.\n\n**Non-metals** are usually dull, brittle when solid, and poor conductors (graphite, a form of carbon, is an exception: it conducts electricity).\n\n**Metals and oxygen**: metal + oxygen → metal oxide. *magnesium + oxygen → magnesium oxide* (bright white flame). Metal oxides are **bases**.\n\n**Extracting metals from ores** depends on reactivity:\n\n| Position in series | Method | Examples |\n|---|---|---|\n| Above carbon | **electrolysis** (expensive, uses lots of electricity) | potassium, sodium, aluminium |\n| Below carbon | **heat the oxide with carbon** (reduction) | zinc, iron, copper |\n| Very unreactive | found **native** (as the metal itself) | gold, silver |\n\n*iron oxide + carbon → iron + carbon dioxide* (in a blast furnace).\n\n**Recycling** metals such as aluminium cans saves energy, saves ores and reduces mining and waste."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: predicting displacement**\n\n*Will zinc react with copper sulfate solution?*\n\n1. Find both metals in the series: **zinc** is **above** copper.\n2. Zinc is more reactive, so it **displaces** copper.\n3. *zinc + copper sulfate → zinc sulfate + copper*\n4. Observations: a **brown/pink coating** of copper forms on the zinc; the **blue** colour of the solution fades.\n\n*Will copper react with zinc sulfate?* Copper is **below** zinc → **no reaction**.\n\n**Example 2: ordering metals from experiments**\n\n| Metal | + cold water | + dilute acid |\n|---|---|---|\n| A | fizzes quickly | dangerous: not tested |\n| B | no reaction | fizzes slowly |\n| C | very slow bubbles | fizzes quickly |\n| D | no reaction | no reaction |\n\nOrder (most → least reactive): **A, C, B, D**. A could be sodium, C calcium or magnesium, B iron or zinc, D copper.\n\n**Example 3: temperature rise**\n\n*Equal masses of four metal powders are added to copper sulfate solution. Temperature rise: magnesium 25 °C, zinc 9 °C, iron 5 °C, silver 0 °C.* The bigger the temperature rise, the more reactive the metal; silver is below copper, so no reaction.\n\n**Example 4: protecting iron**\n\n*How does painting a gate stop rust?* Paint is a **barrier** that keeps out **water and oxygen**. **Galvanising** (a zinc coating) also works even if scratched, because zinc is more reactive and corrodes **instead of** the iron (**sacrificial protection**)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"All metals react with acid.\"** Copper, silver and gold are below hydrogen and do **not** react with dilute acids.\n2. **Displacement backwards**: only a **more** reactive metal displaces a less reactive one.\n3. **\"Rust needs only water\"** (or only air): iron needs **both** water and oxygen. Salt water (sea spray) makes rusting **faster**.\n4. **\"Hydrogen test: glowing splint relights.\"** That is **oxygen**. Hydrogen gives a **squeaky pop** with a **lighted** splint.\n5. **Forgetting the salt**: metal + acid gives a **salt** and hydrogen, not just hydrogen.\n6. **Putting sodium or potassium in acid**: far too dangerous; these react violently even with water."
      }
    ],
    "facts": [
      {
        "name": "Metal + acid",
        "note": "Metal + acid → salt + hydrogen."
      },
      {
        "name": "Metal + water",
        "note": "Reactive metal + water → metal hydroxide + hydrogen."
      },
      {
        "name": "Reactivity series",
        "note": "K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au: most to least reactive."
      },
      {
        "name": "Displacement",
        "note": "A more reactive metal pushes a less reactive metal out of its compound."
      },
      {
        "name": "Rusting",
        "note": "Iron needs both water and oxygen to rust; galvanising with zinc protects it."
      },
      {
        "name": "Properties of metals",
        "note": "Shiny, conduct heat and electricity, malleable, ductile, sonorous, usually high melting points."
      },
      {
        "name": "Extraction",
        "note": "Metals above carbon: electrolysis; below carbon: heat oxide with carbon; gold and silver found native."
      },
      {
        "name": "Sacrificial protection",
        "note": "A more reactive metal (e.g. zinc) corrodes instead of iron, protecting it."
      }
    ],
    "quiz": [
      {
        "q": "Which gas is made when magnesium reacts with hydrochloric acid?",
        "options": [
          "Oxygen",
          "Carbon dioxide",
          "Chlorine",
          "Hydrogen"
        ],
        "answer": 3,
        "why": "Metal + acid → salt + hydrogen."
      },
      {
        "q": "Which pair will react?",
        "options": [
          "Zinc + copper sulfate",
          "Copper + zinc sulfate",
          "Silver + iron sulfate",
          "Gold + magnesium sulfate"
        ],
        "answer": 0,
        "why": "Zinc is more reactive than copper, so it displaces it."
      },
      {
        "q": "Which metal is most reactive?",
        "options": [
          "Iron",
          "Calcium",
          "Copper",
          "Zinc"
        ],
        "answer": 1,
        "why": "Calcium is highest of these in the reactivity series."
      },
      {
        "q": "Iron does not rust in…",
        "options": [
          "damp sea air",
          "a puddle of rainwater",
          "dry air with no water",
          "salty water"
        ],
        "answer": 2,
        "why": "Rusting needs both water and oxygen."
      },
      {
        "q": "What do you see when zinc is placed in blue copper sulfate solution?",
        "options": [
          "The solution turns red.",
          "Nothing happens.",
          "A brown coating forms and the blue colour fades.",
          "Zinc dissolves and the blue colour deepens."
        ],
        "answer": 2,
        "why": "Zinc displaces copper, which coats the zinc; blue copper ions are used up."
      },
      {
        "q": "Which metal is extracted from its oxide by heating with carbon?",
        "options": [
          "sodium",
          "potassium",
          "aluminium",
          "iron"
        ],
        "answer": 3,
        "why": "Iron is below carbon in the reactivity series, so carbon can remove the oxygen."
      },
      {
        "q": "Metals can be drawn into wires. This property is called…",
        "options": [
          "malleable",
          "sonorous",
          "ductile",
          "brittle"
        ],
        "answer": 2,
        "why": "Ductile means it can be pulled into wires."
      },
      {
        "q": "Why do cars rust faster in coastal areas?",
        "options": [
          "There is less oxygen.",
          "The sun is stronger.",
          "There is no rain.",
          "Salt in sea spray speeds up rusting."
        ],
        "answer": 3,
        "why": "Salt water speeds up the reaction of iron with water and oxygen."
      },
      {
        "q": "Which metal could protect an iron pipe by sacrificial protection?",
        "options": [
          "magnesium",
          "copper",
          "silver",
          "gold"
        ],
        "answer": 0,
        "why": "Magnesium is more reactive than iron, so it corrodes first."
      },
      {
        "q": "Which pair gives NO reaction?",
        "options": [
          "magnesium + copper sulfate",
          "copper + silver nitrate",
          "iron + copper sulfate",
          "copper + zinc sulfate"
        ],
        "answer": 3,
        "why": "Copper is less reactive than zinc, so it cannot displace it."
      }
    ],
    "written": {
      "prompt": "Mila puts pieces of metals X, Y and Z into dilute acid. X fizzes quickly, Y does not react, Z fizzes slowly. (a) Place X, Y and Z in order of reactivity. (b) Write a word equation if X is magnesium and the acid is hydrochloric acid. (c) Describe the test for the gas. (d) Predict whether Y could displace Z from a solution of Z sulfate, and explain.",
      "outline": "(a) X > Z > Y. (b) magnesium + hydrochloric acid → magnesium chloride + hydrogen. (c) Lit splint gives a squeaky pop. (d) No: Y is less reactive than Z, and only a more reactive metal displaces a less reactive one."
    },
    "cards": [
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
      ],
      [
        "Extraction above carbon?",
        "electrolysis"
      ],
      [
        "Sacrificial protection?",
        "a more reactive metal corrodes instead of iron (e.g. zinc)"
      ],
      [
        "Malleable / ductile?",
        "hammered into shape / drawn into wires"
      ]
    ],
    "practice": [
      {
        "prompt": "Write word equations for: a) calcium + water b) zinc + hydrochloric acid c) magnesium + oxygen d) magnesium + copper sulfate.",
        "outline": "a) calcium + water → calcium hydroxide + hydrogen b) zinc + hydrochloric acid → zinc chloride + hydrogen c) magnesium + oxygen → magnesium oxide d) magnesium + copper sulfate → magnesium sulfate + copper. 2 marks each (1 per product): /8."
      },
      {
        "prompt": "A student adds four metals to copper sulfate solution (same volume, same mass of powder) and records the temperature rise: W 2 °C, X 0 °C, Y 18 °C, Z 7 °C. (a) Arrange the metals from most to least reactive. (b) Which metal is less reactive than copper? Explain. (c) State three control variables. (d) Explain why aluminium, which is more reactive than iron, is used for window frames without rusting away. (e) Suggest why aluminium is extracted by electrolysis and not with carbon.",
        "outline": "(a) Y, Z, W, X (2). (b) X: no temperature rise means no displacement, so X is below copper (2). (c) Any three: volume and concentration of copper sulfate, mass of metal, particle size/powder, starting temperature, type of container (2). (d) Aluminium forms a thin protective oxide layer that stops further reaction (2). (e) Aluminium is more reactive than carbon, so carbon cannot remove oxygen from aluminium oxide (2). Total /10."
      }
    ]
  },
  {
    "id": "atoms-g8",
    "grade": 8,
    "title": "Atoms, symbols and formulae",
    "summary": "Describe the structure of the atom, use chemical symbols for elements, and read formulae to count the atoms in compounds.",
    "sections": [
      {
        "title": "Atoms and elements",
        "body": "All matter is made of **atoms**. An atom has a tiny central **nucleus** with **electrons** around it in shells.\n\n| Particle | Where | Charge | Relative mass |\n|---|---|---|---|\n| **Proton** | nucleus | +1 | 1 |\n| **Neutron** | nucleus | 0 | 1 |\n| **Electron** | shells | −1 | almost 0 (about 1/1840) |\n\nAn atom has **equal numbers of protons and electrons**, so it has no overall charge.\n\n- **Atomic number** = number of protons. It identifies the element.\n- **Mass number** = protons + neutrons.\n\n**Example**: sodium has atomic number 11 and mass number 23. It has **11 protons**, **11 electrons** and 23 − 11 = **12 neutrons**.\n\nAn **element** contains only one type of atom. There are 118 known elements, arranged in the **Periodic Table**.\n\n**Symbols**: one capital letter, sometimes followed by a small letter: H (hydrogen), O (oxygen), C (carbon), Ca (calcium), Cl (chlorine), Na (sodium, from Latin *natrium*), Fe (iron, from *ferrum*), Cu (copper), K (potassium)."
      },
      {
        "title": "Compounds and formulae",
        "body": "A **compound** contains two or more elements **chemically joined**. Its properties are different from those of its elements: sodium (a reactive metal) and chlorine (a poisonous gas) form **sodium chloride**, table salt.\n\nA **mixture** has substances not chemically joined, which can be separated by physical means (sea water, air).\n\n**Reading a formula**: the small number after a symbol tells you how many atoms of that element; it applies only to the symbol just before it.\n\n| Substance | Formula | Atoms |\n|---|---|---|\n| Water | H₂O | 2 H + 1 O = **3** |\n| Carbon dioxide | CO₂ | 1 C + 2 O = **3** |\n| Calcium carbonate (limestone, coral) | CaCO₃ | 1 Ca + 1 C + 3 O = **5** |\n| Sulfuric acid | H₂SO₄ | 2 H + 1 S + 4 O = **7** |\n| Glucose | C₆H₁₂O₆ | 6 + 12 + 6 = **24** |\n\nA number in front multiplies the whole formula: **3H₂O** = 3 molecules = 6 H atoms + 3 O atoms.\n\n**Naming**: a compound of a metal and one non-metal ends in **-ide** (sodium chloride, magnesium oxide); with oxygen as well it often ends in **-ate** (copper sulfate, calcium carbonate)."
      },
      {
        "title": "Electron shells and the periodic table",
        "body": "Electrons are arranged in **shells** around the nucleus.\n\n- 1st shell holds up to **2** electrons.\n- 2nd shell holds up to **8**.\n- 3rd shell holds up to **8** (for the first 20 elements).\n\n| Element | Atomic number | Electron arrangement |\n|---|---|---|\n| Hydrogen (H) | 1 | 1 |\n| Carbon (C) | 6 | 2,4 |\n| Oxygen (O) | 8 | 2,6 |\n| Sodium (Na) | 11 | 2,8,1 |\n| Chlorine (Cl) | 17 | 2,8,7 |\n| Calcium (Ca) | 20 | 2,8,8,2 |\n\n**The periodic table** lists elements in order of **atomic number**.\n\n- **Groups** are the vertical **columns**: elements in the same group have the same number of outer electrons and **similar properties** (e.g. Group 1: lithium, sodium, potassium — soft, very reactive metals).\n- **Periods** are the horizontal **rows**: the period number equals the number of occupied shells.\n- **Metals** are on the **left** and centre; **non-metals** on the **right**.\n- **Group 0** (helium, neon, argon) are unreactive **noble gases** with full outer shells.\n\n**Isotopes**: atoms of the same element with the **same number of protons** but **different numbers of neutrons** (carbon-12 and carbon-14)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: particles in an atom**\n\n*Sodium: atomic number 11, mass number 23.*\n\n- Protons = **11**; electrons = **11** (equal in a neutral atom).\n- Neutrons = 23 − 11 = **12**.\n- Electron arrangement: **2,8,1** → Group 1 (1 outer electron), Period 3 (3 shells).\n\n**Example 2: counting atoms in a formula**\n\n*How many atoms of each element in Ca(OH)₂?*\n\n- Ca: 1\n- The bracket is multiplied by 2: O: 1 × 2 = **2**; H: 1 × 2 = **2**.\n- Total = 1 + 2 + 2 = **5 atoms**.\n\n*And in 3H₂O?* The big number multiplies everything: H = 3 × 2 = **6**, O = 3 × 1 = **3**; total **9 atoms**.\n\n**Example 3: naming compounds**\n\n| Formula | Elements | Name |\n|---|---|---|\n| MgO | magnesium, oxygen | magnesium **oxide** |\n| NaCl | sodium, chlorine | sodium **chloride** |\n| CuSO₄ | copper, sulfur, oxygen | copper **sulfate** |\n| CaCO₃ | calcium, carbon, oxygen | calcium **carbonate** |\n\n**Example 4: element, compound or mixture?**\n\n- **Oxygen gas, O₂**: element (only one kind of atom), even though atoms are joined.\n- **Water, H₂O**: compound (two elements chemically joined).\n- **Air**: mixture (N₂, O₂, CO₂… not chemically joined; can be separated).\n- **Sea water**: mixture of water and dissolved salts; separated by evaporation or distillation."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mixing up atomic and mass number**: the **smaller** number (atomic number) gives protons; the bigger one is protons + neutrons.\n2. **Wrong capital letters**: *CO* (carbon monoxide) ≠ *Co* (cobalt). The second letter of a symbol is **always small**.\n3. **Brackets in formulae**: in Ca(OH)₂ the 2 multiplies **both** O and H.\n4. **\"Oxygen O₂ is a compound.\"** It contains only oxygen atoms, so it is an **element** (a molecule of an element).\n5. **Shells**: the first shell takes only **2** electrons; sodium is 2,8,1 — not 8,3.\n6. **Compound vs mixture**: a compound has a **fixed** ratio and **new properties**; a mixture can have any amounts and keeps the properties of its parts."
      }
    ],
    "facts": [
      {
        "name": "Subatomic particles",
        "note": "Proton (+1, mass 1, nucleus), neutron (0, mass 1, nucleus), electron (−1, tiny mass, shells)."
      },
      {
        "name": "Atomic number",
        "note": "Number of protons; equals number of electrons in an atom."
      },
      {
        "name": "Mass number",
        "note": "Protons + neutrons; neutrons = mass number − atomic number."
      },
      {
        "name": "Compound",
        "note": "Two or more elements chemically joined, with new properties."
      },
      {
        "name": "-ide and -ate",
        "note": "-ide: two elements (sodium chloride); -ate: includes oxygen (calcium carbonate)."
      },
      {
        "name": "Electron shells",
        "note": "First shell holds 2 electrons; second and third hold up to 8 (for the first 20 elements)."
      },
      {
        "name": "Groups and periods",
        "note": "Group = column, same number of outer electrons, similar properties; period = row, number of shells."
      },
      {
        "name": "Isotopes",
        "note": "Atoms of one element with the same number of protons but different numbers of neutrons."
      }
    ],
    "quiz": [
      {
        "q": "How many atoms are in one molecule of H₂SO₄?",
        "options": [
          "3",
          "6",
          "7",
          "8"
        ],
        "answer": 2,
        "why": "2 H + 1 S + 4 O = 7."
      },
      {
        "q": "Which particle has a negative charge?",
        "options": [
          "Electron",
          "Proton",
          "Neutron",
          "Nucleus"
        ],
        "answer": 0,
        "why": "Electrons carry a charge of −1."
      },
      {
        "q": "An atom has mass number 27 and atomic number 13. How many neutrons?",
        "options": [
          "13",
          "27",
          "40",
          "14"
        ],
        "answer": 3,
        "why": "27 − 13 = 14 neutrons."
      },
      {
        "q": "What is the chemical symbol for iron?",
        "options": [
          "I",
          "Fe",
          "Ir",
          "In"
        ],
        "answer": 1,
        "why": "Fe comes from the Latin 'ferrum'."
      },
      {
        "q": "What is the electron arrangement of chlorine (atomic number 17)?",
        "options": [
          "2,8,7",
          "2,7,8",
          "8,8,1",
          "2,8,6,1"
        ],
        "answer": 0,
        "why": "2 in the first shell, 8 in the second, 7 in the third: total 17."
      },
      {
        "q": "Elements in the same group of the periodic table have the same…",
        "options": [
          "mass number",
          "number of outer electrons",
          "number of neutrons",
          "number of shells"
        ],
        "answer": 1,
        "why": "Same number of outer electrons gives similar chemical properties."
      },
      {
        "q": "How many atoms are in Ca(OH)₂?",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 2,
        "why": "1 Ca + 2 O + 2 H = 5 atoms."
      },
      {
        "q": "Which is a mixture?",
        "options": [
          "water",
          "carbon dioxide",
          "sodium chloride",
          "air"
        ],
        "answer": 3,
        "why": "Air contains different gases not chemically joined."
      },
      {
        "q": "Carbon-12 and carbon-14 are isotopes. They have different numbers of…",
        "options": [
          "neutrons",
          "protons",
          "electrons",
          "elements"
        ],
        "answer": 0,
        "why": "Isotopes have the same protons but different numbers of neutrons."
      },
      {
        "q": "Which of these is an element?",
        "options": [
          "CO",
          "Co",
          "CO₂",
          "H₂O"
        ],
        "answer": 1,
        "why": "Co (cobalt) is a single element; CO, CO₂ and H₂O are compounds."
      }
    ],
    "written": {
      "prompt": "(a) Carbon has atomic number 6 and mass number 12. State the numbers of protons, neutrons and electrons, and explain why the atom has no overall charge. (b) Count the atoms of each element in 2CO₂ and in CaCO₃. (c) Explain the difference between a compound and a mixture, with one example of each.",
      "outline": "(a) 6 protons, 6 neutrons (12 − 6), 6 electrons; positive and negative charges are equal (+6 and −6) so they cancel. (b) 2CO₂: 2 C, 4 O (6 atoms); CaCO₃: 1 Ca, 1 C, 3 O (5 atoms). (c) Compound: elements chemically joined, new properties, hard to separate (e.g. water, salt); mixture: not chemically joined, separable by physical means (e.g. air, sea water, sand and salt)."
    },
    "cards": [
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
      ],
      [
        "Electron arrangement of sodium?",
        "2,8,1"
      ],
      [
        "Group vs period?",
        "group = column (same outer electrons); period = row (number of shells)"
      ],
      [
        "Isotopes?",
        "same protons, different neutrons"
      ]
    ],
    "practice": [
      {
        "prompt": "Count the atoms of each element: a) NaOH b) H₂SO₄ c) 2NH₃ d) Mg(NO₃)₂",
        "outline": "a) Na 1, O 1, H 1 (3 atoms) b) H 2, S 1, O 4 (7) c) N 2, H 6 (8) d) Mg 1, N 2, O 6 (9). 1 mark each for correct counts: /4 (accept totals with breakdown)."
      },
      {
        "prompt": "Magnesium has atomic number 12 and mass number 24. Fluorine has atomic number 9 and mass number 19. (a) Give the numbers of protons, neutrons and electrons in each atom. (b) Write the electron arrangement of each. (c) State the group and period of magnesium, and explain how you know. (d) Magnesium and fluorine form magnesium fluoride, MgF₂. Count the atoms in one unit and explain why magnesium fluoride is a compound and not a mixture. (e) Is magnesium a metal or a non-metal? Give one property you would expect.",
        "outline": "(a) Mg: 12 p, 12 n, 12 e; F: 9 p, 10 n, 9 e (3). (b) Mg 2,8,2; F 2,7 (2). (c) Group 2 (2 outer electrons), Period 3 (3 shells) (2). (d) 3 atoms (1 Mg, 2 F); elements chemically joined in a fixed ratio with new properties (2). (e) Metal; e.g. conducts electricity, shiny, malleable (1). Total /10."
      }
    ]
  },
  {
    "id": "rocks",
    "grade": 8,
    "title": "Rocks and the rock cycle",
    "summary": "Classify igneous, sedimentary and metamorphic rocks by how they form, and follow the processes that link them in the rock cycle.",
    "sections": [
      {
        "title": "Three types of rock",
        "body": "| Type | How it forms | Features | Examples |\n|---|---|---|---|\n| **Igneous** | molten rock (magma or lava) **cools and crystallises** | hard, interlocking crystals, no fossils | basalt, granite |\n| **Sedimentary** | layers of sediment are **compacted and cemented** | layers, grains, may contain fossils, often soft | sandstone, limestone, shale |\n| **Metamorphic** | existing rock is changed by **heat and pressure** without melting | hard, crystals often in bands, no fossils | marble (from limestone), slate (from shale) |\n\n**Crystal size in igneous rock** depends on cooling rate:\n\n- **Slow** cooling underground (intrusive) → **large** crystals, e.g. granite.\n- **Fast** cooling at the surface (extrusive) → **small** crystals, e.g. basalt.\n\nMauritius is a **volcanic island**, so much of its rock is **basalt**, the dark igneous rock seen in cliffs, field walls and the stone piles in sugar cane fields.\n\n**Limestone** is made mainly of calcium carbonate, often from shells and coral skeletons."
      },
      {
        "title": "Weathering and the rock cycle",
        "body": "**Weathering** breaks rock down where it is:\n\n- **Physical**: freeze–thaw (water expands as it freezes in cracks), or heating and cooling by day and night.\n- **Chemical**: rainwater is slightly acidic and slowly dissolves rocks such as limestone.\n- **Biological**: plant roots grow into cracks; burrowing animals.\n\n**Erosion** carries the pieces away by rivers, waves, wind or ice. They are **deposited** as sediment, often at the bottom of the sea.\n\n**The rock cycle**\n\n1. Rocks at the surface are **weathered** and **eroded**.\n2. Sediment is **deposited** in layers.\n3. Layers are **compacted** and **cemented** → **sedimentary rock**.\n4. Buried deep, heat and pressure change it → **metamorphic rock**.\n5. Even deeper, it **melts** to form magma.\n6. Magma **cools** → **igneous rock**.\n7. **Uplift** brings rocks back to the surface, and the cycle continues.\n\nThe cycle is very slow: a 1 m layer of sediment may take tens of thousands of years to build up."
      },
      {
        "title": "Soil, fossils and the rocks of Mauritius",
        "body": "**Soil** forms when weathered rock fragments mix with **humus** (decayed plant and animal matter), air and water. Soil types differ in particle size:\n\n| Soil | Particles | Drainage |\n|---|---|---|\n| **Sandy** | large | drains quickly, few nutrients |\n| **Clay** | very small | holds water, can become waterlogged |\n| **Loam** | mixture | good drainage and nutrients: best for crops |\n\n**Fossils** are the remains or traces of living things preserved in **sedimentary** rock. A dead organism is buried quickly in sediment; hard parts (shells, bones) are slowly replaced by minerals. Fossils help scientists learn about past life and the age of rock layers: in undisturbed layers, **lower layers are older**.\n\n**Mauritius** is a **volcanic** island. Most of its rock is **basalt**, an igneous rock formed from cooled lava; this is why many soils are dark and many fields contain black volcanic stones that farmers pile into heaps or walls. Around the coast, **coral reefs** and white **coral sand** are made of calcium carbonate from coral and shells, material that can form limestone-type sedimentary rock over long periods.\n\n**Uses of rocks**: basalt for building stones and road gravel; limestone for cement and to make lime; marble for decoration; slate for roofing."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: identifying a rock**\n\n*A rock has interlocking crystals, no layers and no fossils, and the crystals are large enough to see.*\n- Interlocking crystals → igneous (or metamorphic).\n- No layers or banding and large crystals → **intrusive igneous**, cooled slowly underground → e.g. **granite**.\n\n**Example 2: porous or not?**\n\n*Three rock samples are weighed dry, soaked in water for a day, then weighed again.*\n\n| Rock | Dry mass (g) | Wet mass (g) | Water absorbed (g) | % increase |\n|---|---|---|---|---|\n| Sandstone | 50 | 56 | 6 | 12 % |\n| Granite | 60 | 60 | 0 | 0 % |\n| Chalk | 40 | 48 | 8 | 20 % |\n\n% increase = water absorbed ÷ dry mass × 100. Chalk is the most **porous** (sedimentary, gaps between grains); granite is **non-porous** (interlocking crystals).\n\n**Example 3: freeze-thaw weathering**\n\n1. Water seeps into a crack in the rock.\n2. At night it **freezes** and **expands** by about 10 %.\n3. This widens the crack; by day the ice **melts**.\n4. Repeated many times, pieces break off.\n\n(This happens in cold mountains; in Mauritius, weathering is more often caused by **plant roots**, **rain**, **heating and cooling**, and **waves** on the coast.)\n\n**Example 4: sediment and time**\n\n*A layer of mud builds up at 0.5 mm per year. How long to build a 30 cm layer?*\n30 cm = 300 mm; 300 ÷ 0.5 = **600 years**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Weathering vs erosion**: weathering breaks rock **where it is**; erosion **moves** the pieces (by water, wind, ice).\n2. **\"Metamorphic rock forms by melting.\"** It forms by heat and pressure **without melting**. If it melts, it becomes magma → igneous rock.\n3. **Crystal size backwards**: **slow** cooling (underground) → **large** crystals; **fast** cooling (lava at the surface) → **small** crystals.\n4. **\"All rocks contain fossils.\"** Fossils are found almost only in **sedimentary** rocks.\n5. **Unit errors in rate questions**: convert metres and centimetres to millimetres before dividing.\n6. **\"The rock cycle has one direction.\"** Any rock type can turn into any other by different routes."
      }
    ],
    "facts": [
      {
        "name": "Igneous rock",
        "note": "Forms when magma or lava cools; interlocking crystals; e.g. basalt, granite."
      },
      {
        "name": "Sedimentary rock",
        "note": "Forms from layers of sediment compacted and cemented; may contain fossils; e.g. limestone, sandstone."
      },
      {
        "name": "Metamorphic rock",
        "note": "Forms when rock is changed by heat and pressure without melting; e.g. marble, slate."
      },
      {
        "name": "Crystal size",
        "note": "Slow cooling gives large crystals; fast cooling gives small crystals."
      },
      {
        "name": "Weathering vs erosion",
        "note": "Weathering breaks rock in place; erosion carries the pieces away."
      },
      {
        "name": "Porous rock",
        "note": "Has gaps between grains that can hold water or air; most sedimentary rocks are porous, igneous rocks usually are not."
      },
      {
        "name": "Law of superposition",
        "note": "In undisturbed sedimentary layers, the lowest layers are the oldest."
      }
    ],
    "quiz": [
      {
        "q": "Which rock type may contain fossils?",
        "options": [
          "Igneous",
          "Metamorphic",
          "Sedimentary",
          "Magma"
        ],
        "answer": 2,
        "why": "Fossils are preserved in layers of sediment."
      },
      {
        "q": "Marble is formed from…",
        "options": [
          "limestone changed by heat and pressure",
          "cooled lava",
          "compacted sand",
          "granite melting"
        ],
        "answer": 0,
        "why": "Marble is metamorphosed limestone."
      },
      {
        "q": "Basalt has very small crystals because it…",
        "options": [
          "contains fossils",
          "was squashed",
          "is made of shells",
          "cooled quickly at the surface"
        ],
        "answer": 3,
        "why": "Fast cooling gives crystals little time to grow."
      },
      {
        "q": "Plant roots splitting a rock is an example of…",
        "options": [
          "erosion",
          "biological weathering",
          "deposition",
          "melting"
        ],
        "answer": 1,
        "why": "Living things break rock in place: biological weathering."
      },
      {
        "q": "Which soil drains water fastest?",
        "options": [
          "sandy soil",
          "clay soil",
          "loam",
          "waterlogged soil"
        ],
        "answer": 0,
        "why": "Large sand particles leave large gaps for water to drain through."
      },
      {
        "q": "In undisturbed rock layers, which layer is usually the oldest?",
        "options": [
          "the top layer",
          "the bottom layer",
          "the middle layer",
          "they are all the same age"
        ],
        "answer": 1,
        "why": "Sediments are laid down on top of older ones, so the lowest layer is oldest."
      },
      {
        "q": "Granite has large crystals because the magma…",
        "options": [
          "cooled quickly at the surface",
          "was squeezed by pressure",
          "cooled slowly underground",
          "was weathered"
        ],
        "answer": 2,
        "why": "Slow cooling gives the crystals time to grow large."
      },
      {
        "q": "A rock weighs 80 g dry and 92 g after soaking. What is the percentage increase in mass?",
        "options": [
          "12 %",
          "92 %",
          "13 %",
          "15 %"
        ],
        "answer": 3,
        "why": "Water absorbed 12 g; 12 ÷ 80 × 100 = 15 %."
      },
      {
        "q": "Which process breaks rock when water freezes in cracks?",
        "options": [
          "freeze-thaw weathering",
          "erosion by wind",
          "compaction",
          "cementation"
        ],
        "answer": 0,
        "why": "Water expands as it freezes, forcing cracks wider."
      },
      {
        "q": "Why is most rock in Mauritius basalt?",
        "options": [
          "The island formed from coral.",
          "The island was formed by volcanoes.",
          "Basalt forms from sand in lagoons.",
          "It was brought by ships."
        ],
        "answer": 1,
        "why": "Mauritius is a volcanic island; basalt forms when lava cools."
      }
    ],
    "written": {
      "prompt": "(a) Explain how a grain of sand from an eroded basalt cliff could end up as part of a metamorphic rock. Name each process in order. (b) A layer of sediment builds up at 2 mm per year. How many years would it take to form a 1 m layer?",
      "outline": "(a) Weathering breaks the basalt; erosion carries grains (rivers/waves); deposition in layers on the sea floor; compaction and cementation → sedimentary rock (e.g. sandstone); burial with heat and pressure (without melting) → metamorphic rock. (b) 1 m = 1000 mm; 1000 ÷ 2 = 500 years."
    },
    "cards": [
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
      ],
      [
        "Porous rock?",
        "has gaps that hold water; e.g. sandstone, chalk"
      ],
      [
        "Which rocks contain fossils?",
        "sedimentary rocks"
      ],
      [
        "Best soil for crops?",
        "loam: mix of sand, clay and humus"
      ]
    ],
    "practice": [
      {
        "prompt": "Classify each rock as igneous, sedimentary or metamorphic, and give one reason: a) basalt b) limestone c) marble d) sandstone e) granite f) slate.",
        "outline": "a) igneous — crystals, formed from cooled lava b) sedimentary — layers/fossils, made from shells c) metamorphic — from limestone by heat and pressure d) sedimentary — grains cemented together e) igneous — large interlocking crystals f) metamorphic — from mudstone/shale by pressure. 1 mark type + 1 mark reason: /12 (accept /6 for types only at lower level)."
      },
      {
        "prompt": "A cliff of limestone near the coast is slowly worn away. (a) Explain two ways the limestone can be weathered, one physical and one chemical. (b) Explain how the pieces could become a new sedimentary rock (name each step). (c) The cliff loses 3 cm per year. How many years until it has retreated 15 m? (d) A fossil shell is found in the lowest layer of the cliff and a different shell in the top layer. Which is older? Explain.",
        "outline": "(a) Physical: waves hurling stones, heating and cooling, plant roots (2); chemical: rainwater is slightly acidic and reacts with/dissolves calcium carbonate (2). (b) Erosion/transport by rivers or sea → deposition in layers → compaction by layers above → cementation (3). (c) 15 m = 1500 cm; 1500 ÷ 3 = 500 years (2). (d) Lower shell: lower layers were deposited first (1). Total /10."
      }
    ]
  },
  {
    "id": "forces",
    "grade": 8,
    "title": "Forces and motion",
    "summary": "Types of forces, balanced and unbalanced forces, speed, and friction.",
    "sections": [
      {
        "title": "What forces do",
        "body": "A **force** is a push or a pull, measured in **newtons (N)**. Forces can change an object's **speed**, **direction** or **shape**.\n\nTypes of force: **gravity** (weight), **friction**, **air resistance** (drag), **upthrust** (in water), **magnetic**, **tension**.\n\n**Weight = mass × gravitational field strength**. On Earth, g ≈ 10 N/kg, so a 50 kg person weighs about **500 N**. Mass (kg) stays the same everywhere; weight changes on the Moon.\n\n**Contact and non-contact forces**\n\n| Contact forces (objects touch) | Non-contact forces (act at a distance) |\n|---|---|\n| friction, air resistance, upthrust, tension, normal reaction (support force) | gravity, magnetic force, electrostatic force |\n\n**Force diagrams**: draw each force as an **arrow** starting on the object. The arrow points in the **direction** of the force and its **length** shows its **size**. Label each arrow with its name and value (e.g. *weight 500 N*).\n\n**Measuring force**: a **newtonmeter** (force meter) contains a spring that stretches more when a bigger force pulls it.\n\n**Mass and weight compared**\n\n| | Mass | Weight |\n|---|---|---|\n| Meaning | amount of matter | force of gravity on the mass |\n| Unit | kilogram (kg) | newton (N) |\n| Measured with | balance | newtonmeter |\n| On the Moon | same | about one sixth (g ≈ 1.6 N/kg) |"
      },
      {
        "title": "Balanced forces and speed",
        "body": "- **Balanced forces** (equal and opposite): the object stays still or keeps moving at the **same speed**.\n- **Unbalanced forces**: the object **speeds up, slows down or changes direction**.\n\n**Speed = distance ÷ time**. A bus travelling 60 km in 1.5 hours has speed 60 ÷ 1.5 = **40 km/h**.\n\n**Friction** acts against motion. It is useful (brakes, shoe grip) but also wastes energy as heat. Lubricants such as oil reduce it.\n\n**Resultant force**: add forces in the same direction; subtract forces in opposite directions.\n\n*A car's engine gives 3000 N forward; friction and air resistance give 1200 N backward.* Resultant = 3000 − 1200 = **1800 N forward**, so the car **speeds up**.\n\n**Distance–time graphs**\n\n- a **straight sloping line** = constant speed (steeper = faster);\n- a **horizontal line** = stationary;\n- speed = **gradient** = distance ÷ time.\n\n**Units of speed**: m/s and km/h. To convert km/h to m/s, divide by 3.6 (e.g. 72 km/h = 20 m/s)."
      },
      {
        "title": "Friction, air resistance and Hooke's law",
        "body": "**Friction** happens when two surfaces rub. Rough surfaces give more friction.\n\n- **Useful**: brakes, tyre grip on wet roads, walking without slipping, striking a match.\n- **Unwanted**: wears out moving parts, wastes energy as heat in machines.\n- **Reduce** friction with lubricants (oil, grease), ball bearings, smooth surfaces; **increase** it with treads and rough surfaces.\n\n**Air resistance (drag)** grows as speed increases. **Streamlined** shapes (fish, racing cyclists, aeroplanes) reduce drag.\n\n**Terminal velocity** of a skydiver:\n\n1. Just after jumping: weight > air resistance → speeds up.\n2. As speed rises, air resistance grows.\n3. When air resistance = weight, forces are **balanced** → constant speed (**terminal velocity**).\n4. Parachute opens: air resistance much bigger → slows down to a new, lower terminal velocity.\n\n**Springs and Hooke's law**: the **extension** of a spring is **proportional** to the force on it, up to the **limit of proportionality**.\nExtension = stretched length − original length.\n*If 2 N stretches a spring by 4 cm, 5 N stretches it by 10 cm* (2 cm per newton)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: weight**\n\n*Kavi has a mass of 45 kg. Find his weight on Earth (g = 10 N/kg) and on the Moon (g = 1.6 N/kg).*\n- Earth: W = m × g = 45 × 10 = **450 N**.\n- Moon: W = 45 × 1.6 = **72 N**. His mass is still **45 kg**.\n\n**Example 2: speed with unit conversion**\n\n*A runner covers 400 m in 50 s. Find her speed in m/s and km/h.*\n- Speed = 400 ÷ 50 = **8 m/s**.\n- 8 × 3.6 = **28.8 km/h**.\n\n**Example 3: rearranging the speed formula**\n\n*The Metro Express travels at an average 40 km/h. How long to travel 10 km?*\ntime = distance ÷ speed = 10 ÷ 40 = 0.25 h = **15 minutes**.\n*How far in 45 minutes?* distance = speed × time = 40 × 0.75 = **30 km**.\n\n**Example 4: resultant force**\n\n*A boat: engine 900 N forward, water resistance 900 N backward.* Resultant = **0 N**: forces balanced, the boat moves at **constant speed**.\n*The engine is switched off*: resultant = 900 N backward → the boat **slows down**.\n\n**Example 5: spring**\n\n| Force (N) | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| Length (cm) | 10 | 12 | 14 | 16 | 18 |\n| Extension (cm) | 0 | 2 | 4 | 6 | 8 |\n\nExtension rises by 2 cm per newton → proportional (Hooke's law)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using kg for weight**: weight is a force, measured in **newtons**.\n2. **\"No force means no motion.\"** With balanced forces, a moving object **keeps moving** at constant speed.\n3. **Mixing units**: convert minutes to hours (÷ 60) or km to m before calculating; 45 min = 0.75 h, not 0.45 h.\n4. **Length instead of extension**: in spring questions, subtract the **original length**.\n5. **Arrows without labels** in force diagrams: always name and size each force.\n6. **\"Friction is always bad.\"** Without friction, you could not walk, and brakes would not work."
      }
    ],
    "facts": [
      {
        "name": "Unit of force",
        "note": "The newton (N)."
      },
      {
        "name": "Weight",
        "note": "Weight = mass × g; g ≈ 10 N/kg on Earth."
      },
      {
        "name": "Speed",
        "note": "Speed = distance ÷ time."
      },
      {
        "name": "Resultant force",
        "note": "Single force with the same effect as all the forces together; zero resultant = balanced forces."
      },
      {
        "name": "Hooke's law",
        "note": "Extension of a spring is proportional to the force, up to the limit of proportionality."
      },
      {
        "name": "Terminal velocity",
        "note": "Constant top speed reached when air resistance equals weight."
      }
    ],
    "quiz": [
      {
        "q": "What is the unit of force?",
        "options": [
          "kilogram",
          "newton",
          "metre",
          "joule"
        ],
        "answer": 1,
        "why": "Forces are measured in newtons."
      },
      {
        "q": "A car goes 120 km in 2 hours. Speed?",
        "options": [
          "240 km/h",
          "60 km/h",
          "122 km/h",
          "30 km/h"
        ],
        "answer": 1,
        "why": "120 ÷ 2 = 60 km/h."
      },
      {
        "q": "If the forces on a moving car are balanced, the car:",
        "options": [
          "stops at once",
          "speeds up",
          "moves at a steady speed",
          "turns"
        ],
        "answer": 2,
        "why": "Balanced forces: no change in motion."
      },
      {
        "q": "A 40 kg child's weight on Earth is about:",
        "options": [
          "4 N",
          "40 N",
          "400 N",
          "4000 N"
        ],
        "answer": 2,
        "why": "40 × 10 = 400 N."
      },
      {
        "q": "Which of these is a non-contact force?",
        "options": [
          "air resistance",
          "friction",
          "magnetic force",
          "tension"
        ],
        "answer": 2,
        "why": "Magnetic forces act at a distance without touching."
      },
      {
        "q": "An engine pushes a car with 2500 N; resistive forces are 1000 N. What is the resultant force?",
        "options": [
          "3500 N forward",
          "2500 N forward",
          "1000 N backward",
          "1500 N forward"
        ],
        "answer": 3,
        "why": "Forces in opposite directions are subtracted: 2500 − 1000 = 1500 N forward."
      },
      {
        "q": "A spring is 8 cm long. With a 3 N weight it is 14 cm long. What is the extension?",
        "options": [
          "14 cm",
          "8 cm",
          "6 cm",
          "22 cm"
        ],
        "answer": 2,
        "why": "Extension = 14 − 8 = 6 cm."
      },
      {
        "q": "A skydiver falls at terminal velocity. Which is true?",
        "options": [
          "Weight is greater than air resistance.",
          "There is no air resistance.",
          "Air resistance is greater than weight.",
          "Weight equals air resistance."
        ],
        "answer": 3,
        "why": "At terminal velocity the forces are balanced, so speed is constant."
      },
      {
        "q": "A horizontal line on a distance–time graph means the object is…",
        "options": [
          "stationary",
          "speeding up",
          "moving at constant speed",
          "slowing down"
        ],
        "answer": 0,
        "why": "Distance does not change, so the object is not moving."
      },
      {
        "q": "A bus travels at 30 km/h for 20 minutes. How far does it go?",
        "options": [
          "600 km",
          "10 km",
          "1.5 km",
          "15 km"
        ],
        "answer": 1,
        "why": "20 min = 1/3 h; 30 × 1/3 = 10 km."
      }
    ],
    "written": {
      "prompt": "A cyclist rides 18 km to Curepipe in 45 minutes. Calculate the average speed in km/h. Then explain, using balanced and unbalanced forces, what happens when she stops pedalling on a flat road.",
      "outline": "45 min = 0.75 h; 18 ÷ 0.75 = 24 km/h. When she stops pedalling, friction and air resistance are unbalanced (no driving force), so she slows down and eventually stops."
    },
    "cards": [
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
      ],
      [
        "Hooke's law?",
        "extension ∝ force, up to the limit of proportionality"
      ],
      [
        "Terminal velocity?",
        "constant speed when air resistance = weight"
      ],
      [
        "Resultant force?",
        "same direction: add; opposite: subtract"
      ],
      [
        "Slope of distance–time graph?",
        "speed (steeper = faster)"
      ]
    ],
    "practice": [
      {
        "prompt": "Calculate: a) the weight of a 60 kg person on Earth (g = 10 N/kg); b) the speed of a car that travels 150 km in 2.5 h; c) the time for a cyclist at 12 km/h to travel 18 km; d) the extension of a spring that is 5 cm long unloaded and 9 cm long when loaded.",
        "outline": "a) 60 × 10 = 600 N b) 150 ÷ 2.5 = 60 km/h c) 18 ÷ 12 = 1.5 h (90 min) d) 9 − 5 = 4 cm. 2 marks each (1 method, 1 answer with unit): /8."
      },
      {
        "prompt": "A skydiver of mass 70 kg jumps from a plane. (a) Calculate her weight (g = 10 N/kg). (b) Describe and explain how her speed changes from the jump until she reaches terminal velocity, using the words weight, air resistance, balanced and unbalanced. (c) At one moment her air resistance is 400 N. Calculate the resultant force and state its direction. (d) Explain what happens to her speed when the parachute opens, and why she reaches a new, lower terminal velocity.",
        "outline": "(a) 70 × 10 = 700 N (1). (b) At first weight > air resistance → unbalanced, speeds up; air resistance increases with speed; when equal to weight → balanced → constant speed (terminal velocity) (4). (c) 700 − 400 = 300 N downwards (2). (d) Larger area → air resistance much greater than weight → resultant upwards → slows down; as speed falls, air resistance falls until it equals weight again at a lower speed (3). Total /10."
      }
    ]
  },
  {
    "id": "pressure",
    "grade": 8,
    "title": "Pressure in solids, liquids and gases",
    "summary": "Calculate pressure from force and area, and explain how pressure acts in liquids and gases, including atmospheric pressure.",
    "sections": [
      {
        "title": "Pressure on surfaces",
        "body": "**Pressure** is how concentrated a force is: the force acting on each unit of area.\n\n**pressure = force ÷ area**   **P = F / A**\n\n- Force in **newtons (N)**, area in **m²** → pressure in **pascals (Pa)**; 1 Pa = 1 N/m².\n- Area in cm² → pressure in N/cm².\n\n**Worked example**: a box weighing 600 N rests on a base of 2 m².\nP = 600 ÷ 2 = **300 Pa**.\n\n**Worked example**: Jean weighs 500 N. Each shoe has an area of 125 cm², so both shoes cover 250 cm².\nP = 500 ÷ 250 = **2 N/cm²**. Standing on one foot halves the area, so the pressure doubles to 4 N/cm².\n\n**Small area → large pressure**: knives, nails, needles, stiletto heels.\n**Large area → small pressure**: snowshoes, wide tractor tyres, camel's feet, a lying-down position on thin ice.\n\nRearranged: **F = P × A** and **A = F ÷ P**."
      },
      {
        "title": "Pressure in liquids and gases",
        "body": "**Liquids**\n\n- Pressure **increases with depth**, because there is more liquid above pushing down.\n- Pressure acts **in all directions**.\n- Denser liquids give greater pressure at the same depth.\n\n**p = h × ρ × g** (depth × density × gravitational field strength). With water (ρ = 1000 kg/m³) and g = 10 N/kg, at 5 m depth: p = 5 × 1000 × 10 = **50,000 Pa** extra pressure. That is why divers in the lagoon feel pressure on their ears, and why a dam is **thicker at the bottom**.\n\n**Hydraulics**: liquids cannot be squashed, so pressure applied at one point is passed through the liquid. Car brakes and hydraulic jacks use a small force on a small piston to make a large force on a large piston.\n\n**Gases**: gas particles move fast and **collide** with the container walls; each collision is a tiny push. More collisions per second → more pressure. Heating a gas or squashing it into a smaller volume increases its pressure.\n\n**Atmospheric pressure** at sea level is about **100,000 Pa** (100 kPa). It decreases with height, as there is less air above. A drinking straw works because you lower the pressure inside and the atmosphere pushes the drink up."
      },
      {
        "title": "Pressure in everyday life",
        "body": "**Reducing pressure** (spread the force over a **large area**):\n\n- wide tyres on tractors and sugar-cane lorries so they do not sink in soft fields;\n- snowshoes, camel feet, a wide strap on a heavy school bag;\n- building foundations spread the weight of a house.\n\n**Increasing pressure** (concentrate the force on a **small area**):\n\n- sharp knives, needles, drawing pins, nails, football boot studs.\n\n**Hydraulics**: liquids **cannot be compressed** and pass pressure on **equally** in all directions. A small force on a small piston produces a **large force** on a large piston (car brakes, car jacks).\n\n*Example*: 100 N on a piston of 2 cm² gives pressure 50 N/cm². On a piston of 40 cm², force = 50 × 40 = **2000 N**.\n\n**Atmospheric pressure in action**\n\n- drinking through a straw (you lower the pressure in your mouth; the atmosphere pushes the drink up);\n- a suction hook sticks to a tile;\n- **barometers** measure air pressure; **low pressure** systems such as **tropical cyclones** bring strong winds and heavy rain."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: P = F ÷ A**\n\n*A box weighing 600 N rests on a face measuring 0.5 m × 0.4 m. Pressure?*\n- Area = 0.5 × 0.4 = **0.2 m²**.\n- P = 600 ÷ 0.2 = **3000 Pa**.\n\n**Example 2: rearranging**\n\n*A table leg exerts 50 000 Pa over 0.002 m². What force does it push with?*\nF = P × A = 50 000 × 0.002 = **100 N**.\n\n**Example 3: pressure in a liquid**\n\n*Pressure from the water on a diver at 12 m in sea water (ρ = 1030 kg/m³, g = 10 N/kg)?*\np = h × ρ × g = 12 × 1030 × 10 = **123 600 Pa** (about 124 kPa), on top of atmospheric pressure (about 100 000 Pa). Total ≈ **224 kPa**.\n\n**Example 4: hydraulic jack**\n\n*Small piston 5 cm², large piston 200 cm². A mechanic pushes with 150 N.*\n- Pressure = 150 ÷ 5 = **30 N/cm²**.\n- Force on large piston = 30 × 200 = **6000 N**: enough to lift part of a car.\n\n**Example 5: units**\n\n1 m² = 100 cm × 100 cm = **10 000 cm²**. So 1 N/cm² = **10 000 Pa**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Multiplying instead of dividing**: P = F **÷** A. A bigger area gives a **smaller** pressure.\n2. **Area units**: 1 m² = **10 000 cm²**, not 100 cm².\n3. **Using mass as force**: convert kg to N first (× 10).\n4. **\"Liquid pressure acts only downwards.\"** It acts in **all directions** and depends on **depth**, not on the shape of the container.\n5. **\"Suction pulls.\"** It is the **atmosphere pushing** from outside where pressure is higher.\n6. **Gas pressure when heated**: particles move **faster** and hit the walls **harder and more often**, so pressure **increases**."
      }
    ],
    "facts": [
      {
        "name": "Pressure formula",
        "note": "P = F ÷ A; pascal (Pa) = N/m²."
      },
      {
        "name": "Liquid pressure",
        "note": "Increases with depth and density, acts in all directions; p = hρg."
      },
      {
        "name": "Gas pressure",
        "note": "Caused by particles colliding with the walls; rises with temperature or smaller volume."
      },
      {
        "name": "Atmospheric pressure",
        "note": "About 100,000 Pa at sea level; decreases with height."
      },
      {
        "name": "Hydraulics",
        "note": "Liquids are incompressible and transmit pressure equally; small force on small piston → large force on large piston."
      },
      {
        "name": "Area conversion",
        "note": "1 m² = 10 000 cm², so 1 N/cm² = 10 000 Pa."
      }
    ],
    "quiz": [
      {
        "q": "A force of 800 N acts on 4 m². What is the pressure?",
        "options": [
          "3,200 Pa",
          "804 Pa",
          "0.005 Pa",
          "200 Pa"
        ],
        "answer": 3,
        "why": "P = 800 ÷ 4 = 200 Pa."
      },
      {
        "q": "Why does a sharp knife cut better than a blunt one?",
        "options": [
          "It is heavier",
          "It has a smaller area, so greater pressure",
          "It has more force",
          "It is made of better metal"
        ],
        "answer": 1,
        "why": "The same force on a smaller area gives greater pressure."
      },
      {
        "q": "Why is a dam built thicker at the bottom?",
        "options": [
          "Water pressure is greatest at the bottom",
          "To look strong",
          "Water is lighter at the bottom",
          "Fish live there"
        ],
        "answer": 0,
        "why": "Liquid pressure increases with depth."
      },
      {
        "q": "What happens to the pressure of a gas in a sealed can when it is heated?",
        "options": [
          "It falls",
          "It stays the same",
          "It increases",
          "It becomes zero"
        ],
        "answer": 2,
        "why": "Particles move faster and hit the walls more often and harder."
      },
      {
        "q": "A brick weighing 40 N rests on 0.01 m². What pressure does it exert?",
        "options": [
          "400 Pa",
          "0.4 Pa",
          "4000 Pa",
          "40 Pa"
        ],
        "answer": 2,
        "why": "P = 40 ÷ 0.01 = 4000 Pa."
      },
      {
        "q": "Why do sugar-cane lorries have many wide tyres?",
        "options": [
          "To go faster",
          "To spread the weight and reduce pressure on soft ground",
          "To increase pressure",
          "To reduce air resistance"
        ],
        "answer": 1,
        "why": "A larger area gives a smaller pressure, so the wheels sink less."
      },
      {
        "q": "A hydraulic system: 20 N on a 2 cm² piston. What force acts on a 50 cm² piston?",
        "options": [
          "40 N",
          "100 N",
          "500 N",
          "1000 N"
        ],
        "answer": 2,
        "why": "Pressure = 10 N/cm²; 10 × 50 = 500 N."
      },
      {
        "q": "How many cm² are in 1 m²?",
        "options": [
          "100",
          "1000",
          "100 000",
          "10 000"
        ],
        "answer": 3,
        "why": "1 m² = 100 cm × 100 cm = 10 000 cm²."
      },
      {
        "q": "What is the water pressure at a depth of 5 m in fresh water (ρ = 1000 kg/m³, g = 10 N/kg)?",
        "options": [
          "50 000 Pa",
          "5000 Pa",
          "500 Pa",
          "500 000 Pa"
        ],
        "answer": 0,
        "why": "p = hρg = 5 × 1000 × 10 = 50 000 Pa."
      },
      {
        "q": "When you drink through a straw, what pushes the liquid up?",
        "options": [
          "your tongue",
          "atmospheric pressure",
          "gravity",
          "the straw"
        ],
        "answer": 1,
        "why": "You lower the air pressure in the straw; the higher atmospheric pressure pushes the drink up."
      }
    ],
    "written": {
      "prompt": "A girl weighing 450 N stands on soft sand. (a) Her two feet cover 300 cm² in total. Calculate the pressure in N/cm². (b) She lies on a towel covering 4,500 cm². Calculate the new pressure. (c) Explain why she sinks less when lying down. (d) Calculate the extra water pressure on a diver at 3 m depth (ρ = 1000 kg/m³, g = 10 N/kg).",
      "outline": "(a) P = 450 ÷ 300 = 1.5 N/cm². (b) P = 450 ÷ 4,500 = 0.1 N/cm². (c) Same force spread over a much larger area gives lower pressure, so the sand is pushed down less. (d) p = 3 × 1000 × 10 = 30,000 Pa."
    },
    "cards": [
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
      ],
      [
        "Hydraulics rule?",
        "pressure is the same throughout the liquid: F₁/A₁ = F₂/A₂"
      ],
      [
        "1 m² in cm²?",
        "10 000 cm²"
      ]
    ],
    "practice": [
      {
        "prompt": "Calculate the pressure: a) 200 N on 4 m² b) 90 N on 0.03 m² c) 500 N on 25 cm² (answer in N/cm²) d) the water pressure at 2 m depth in a swimming pool (ρ = 1000 kg/m³, g = 10 N/kg).",
        "outline": "a) 200 ÷ 4 = 50 Pa b) 90 ÷ 0.03 = 3000 Pa c) 500 ÷ 25 = 20 N/cm² d) 2 × 1000 × 10 = 20 000 Pa. 2 marks each (method + answer with unit): /8."
      },
      {
        "prompt": "A car hydraulic brake has a master piston of area 2 cm² and a wheel piston of area 8 cm². (a) The driver's foot pushes the master piston with 60 N. Calculate the pressure in the brake fluid. (b) Calculate the force on the wheel piston. (c) Explain why air bubbles in the brake fluid make the brakes less effective. (d) A 1200 kg car rests on four tyres, each with 150 cm² of contact with the road. Calculate the pressure on the road in N/cm² and in Pa (g = 10 N/kg).",
        "outline": "(a) 60 ÷ 2 = 30 N/cm² (2). (b) 30 × 8 = 240 N (2). (c) Air (a gas) can be compressed, so part of the push squashes the bubbles instead of being passed on to the wheel (2). (d) Weight 12 000 N; area 4 × 150 = 600 cm²; pressure = 12 000 ÷ 600 = 20 N/cm² = 200 000 Pa (4). Total /10."
      }
    ]
  },
  {
    "id": "magnetism",
    "grade": 8,
    "title": "Magnets and electromagnets",
    "summary": "Describe magnetic poles, materials and fields, and build and improve an electromagnet, with its everyday uses.",
    "sections": [
      {
        "title": "Magnets and magnetic fields",
        "body": "A **magnet** has a **north pole (N)** and a **south pole (S)**, where its force is strongest.\n\n- **Like poles repel** (N–N, S–S).\n- **Unlike poles attract** (N–S).\n\n**Magnetic materials** are attracted to a magnet: **iron, nickel, cobalt** and **steel** (mostly iron). Most metals, such as copper, aluminium, gold and silver, are **not** magnetic. Only **repulsion** proves that an object is a magnet; a piece of iron is attracted to both poles.\n\n**Magnetic field**: the region around a magnet where a magnetic material feels a force.\n\n- Shown by **field lines** that go from **N to S** outside the magnet.\n- Lines are **closest together** where the field is **strongest** (at the poles).\n- Found with iron filings or a plotting compass.\n\n**The Earth's magnetic field**: the Earth acts like a giant bar magnet. A compass needle is a small magnet that lines up with this field, so its north pole points north. Sailors and fishermen have used compasses for navigation for centuries."
      },
      {
        "title": "Electromagnets",
        "body": "An **electric current** in a wire creates a **magnetic field** around it. Coiling the wire into a **solenoid** concentrates the field. Adding an **iron core** makes an **electromagnet**.\n\n**Making it stronger**\n\n| Change | Effect |\n|---|---|\n| More **turns** of wire on the coil | stronger |\n| Larger **current** | stronger |\n| Soft **iron core** inside | much stronger |\n\n**Example results** (paper clips picked up):\n\n| Turns | Clips |\n|---|---|\n| 10 | 4 |\n| 20 | 8 |\n| 30 | 12 |\n\nDoubling the turns from 10 to 20 doubles the clips from 4 to 8.\n\n**Advantage over a permanent magnet**: an electromagnet can be **switched on and off**, and its strength can be changed.\n\n**Uses**\n\n- **Scrapyard cranes**: lift steel, then drop it when the current is switched off.\n- **Electric bells** and **relays** (a small current switches a larger circuit).\n- **Loudspeakers**, electric motors, MRI scanners in hospitals.\n- **Maglev trains** float on magnetic fields."
      },
      {
        "title": "Plotting fields and the Earth's magnetism",
        "body": "**Showing a magnetic field**\n\n- **Iron filings** sprinkled on paper over a magnet line up along the field lines.\n- A **plotting compass** moved around a magnet shows the **direction** of the field at each point; join the arrows to draw field lines.\n\nRules for field lines: they go from **N to S** outside the magnet, **never cross**, and are **closest** where the field is **strongest** (at the poles).\n\n**Between two magnets**: with **unlike poles** facing, lines go straight across (attraction); with **like poles** facing, lines push apart and there is a **neutral point** where the fields cancel.\n\n**The Earth as a magnet**: the Earth's core behaves like a giant bar magnet. A compass needle is a small magnet; its **north-seeking pole** points towards the Earth's **geographic North**. (So the Earth's magnetic pole near the geographic North Pole is actually a magnetic **south** pole.) Sailors and hikers use compasses to navigate.\n\n**Making and destroying magnets**\n\n- Make a magnet: **stroke** a steel needle many times in one direction with one pole of a magnet, or place it in a **coil** with direct current.\n- Demagnetise: **heat** it strongly, **hammer** it, or put it in a coil with alternating current and pull it out slowly.\n- **Iron** is magnetically **soft** (magnetised and demagnetised easily → electromagnet cores); **steel** is **hard** (keeps its magnetism → permanent magnets)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: which is the magnet?**\n\n*Ravi has three iron-coloured bars, P, Q and R. He brings each end of one bar near each end of another.*\n\n| Pair tested | What happens |\n|---|---|\n| P and Q | three pairs of ends attract, **one pair repels** |\n| P and R | **all four** pairs of ends attract |\n\n1. Repulsion happens only between **two like poles**, so **P and Q are both magnets**.\n2. P is a magnet. If R were also a magnet, one pair of ends would repel. Every pair attracts, so **R is a magnetic material (e.g. iron) but not a magnet**.\n3. Lesson: attraction alone proves nothing; **only repulsion proves** an object is a magnet.\n\n*Simpler test*: hang each bar from a thread. A magnet always settles pointing **north–south**; an unmagnetised iron bar does not.\n\n**Example 2: electromagnet investigation**\n\n| Turns | 10 | 20 | 30 | 40 |\n|---|---|---|---|---|\n| Clips picked up | 4 | 8 | 12 | 16 |\n\n- Clips ÷ turns = 0.4 each time → clips are **directly proportional** to turns.\n- Prediction for 25 turns: 25 × 0.4 = **10 clips**.\n- Independent variable: number of turns. Dependent: number of clips. Control: current, size of core, type of clip.\n\n**Example 3: the electric bell**\n\n1. Switch closed → current flows → the electromagnet becomes magnetic.\n2. It attracts the iron **armature**; the hammer hits the gong.\n3. The armature moves away from the contact → circuit **breaks** → electromagnet switches off.\n4. A spring pulls the armature back → circuit completes → the cycle repeats many times a second.\n\n**Example 4: the field around a wire**\n\nA current in a straight wire produces **circular** field lines around the wire. Winding the wire into a **coil** (solenoid) concentrates the field; the field pattern looks like a bar magnet's."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"All metals are magnetic.\"** Only **iron, nickel, cobalt** (and steel, which contains iron) are attracted. Aluminium, copper and gold are not.\n2. **Attraction as proof**: a magnet attracts any iron object, so attraction does not prove both are magnets; only **repulsion** does.\n3. **Field arrows the wrong way**: outside a magnet, arrows go **from N to S**.\n4. **Crossing field lines**: lines never cross.\n5. **Iron vs steel**: iron for **electromagnet cores** (loses magnetism quickly); steel for **permanent** magnets.\n6. **\"More voltage always means a stronger electromagnet.\"** It is the **current** that matters; more turns, more current or an iron core make it stronger."
      }
    ],
    "facts": [
      {
        "name": "Pole rule",
        "note": "Like poles repel; unlike poles attract."
      },
      {
        "name": "Magnetic materials",
        "note": "Iron, nickel, cobalt and steel."
      },
      {
        "name": "Field lines",
        "note": "Go from north to south outside a magnet; closer lines mean a stronger field."
      },
      {
        "name": "Electromagnet strength",
        "note": "Increase the number of turns, the current, or add an iron core."
      },
      {
        "name": "Test for a magnet",
        "note": "Only repulsion proves an object is a magnet."
      },
      {
        "name": "Soft and hard magnetic materials",
        "note": "Iron is soft (easily magnetised and demagnetised); steel is hard (keeps its magnetism)."
      },
      {
        "name": "Earth's magnetic field",
        "note": "The Earth acts like a giant bar magnet; a compass's north-seeking pole points to geographic North."
      }
    ],
    "quiz": [
      {
        "q": "Which metal is magnetic?",
        "options": [
          "Copper",
          "Aluminium",
          "Gold",
          "Nickel"
        ],
        "answer": 3,
        "why": "Iron, nickel and cobalt are the magnetic metals."
      },
      {
        "q": "Two north poles are brought together. They…",
        "options": [
          "repel",
          "attract",
          "do nothing",
          "become south poles"
        ],
        "answer": 0,
        "why": "Like poles repel."
      },
      {
        "q": "Which change makes an electromagnet weaker?",
        "options": [
          "Adding an iron core",
          "Adding more turns",
          "Reducing the current",
          "Using a bigger battery"
        ],
        "answer": 2,
        "why": "Less current gives a weaker magnetic field."
      },
      {
        "q": "Why do scrapyard cranes use electromagnets, not permanent magnets?",
        "options": [
          "They are cheaper",
          "They can be switched off to drop the load",
          "They attract copper",
          "They do not need electricity"
        ],
        "answer": 1,
        "why": "Switching off the current releases the steel."
      },
      {
        "q": "Why is soft iron used as the core of an electromagnet?",
        "options": [
          "It loses its magnetism quickly when the current stops.",
          "It is the cheapest metal.",
          "It keeps its magnetism for ever.",
          "It is not magnetic."
        ],
        "answer": 0,
        "why": "Soft iron magnetises and demagnetises easily, so the electromagnet can be switched off."
      },
      {
        "q": "Which tool shows the direction of a magnetic field at a point?",
        "options": [
          "iron filings",
          "a plotting compass",
          "a newtonmeter",
          "a thermometer"
        ],
        "answer": 1,
        "why": "The compass needle lines up with the field and shows its direction."
      },
      {
        "q": "Where is the magnetic field of a bar magnet strongest?",
        "options": [
          "in the middle",
          "far from the magnet",
          "at the poles",
          "it is the same everywhere"
        ],
        "answer": 2,
        "why": "Field lines are closest together at the poles."
      },
      {
        "q": "An electromagnet picks up 5 clips with 10 turns. If clips are proportional to turns, how many with 30 turns?",
        "options": [
          "30",
          "10",
          "20",
          "15"
        ],
        "answer": 3,
        "why": "0.5 clips per turn; 30 × 0.5 = 15 clips."
      },
      {
        "q": "How can you destroy a magnet's magnetism?",
        "options": [
          "heat it strongly",
          "paint it",
          "cool it in a fridge",
          "wrap it in paper"
        ],
        "answer": 0,
        "why": "Strong heating (or hammering) jumbles the tiny magnetic regions."
      },
      {
        "q": "What shape are the field lines around a straight wire carrying current?",
        "options": [
          "straight lines parallel to the wire",
          "circles around the wire",
          "lines from N to S only",
          "there is no field"
        ],
        "answer": 1,
        "why": "A current in a straight wire produces circular field lines around it."
      }
    ],
    "written": {
      "prompt": "Ravi wraps wire around a nail and connects it to a battery. With 15 turns it picks up 6 paper clips. (a) Predict how many clips it picks up with 45 turns, assuming the pattern is proportional. (b) Name the independent and dependent variables and two control variables. (c) Give two other ways he could make it stronger. (d) Describe one use of an electromagnet and why it is suited to that job.",
      "outline": "(a) 45 ÷ 15 = 3 times the turns, so 3 × 6 = 18 clips. (b) Independent: number of turns; dependent: number of clips; controls: same current/battery, same nail, same size of clips, same wire. (c) Increase the current; use a soft iron core (or a thicker core). (d) e.g. scrapyard crane: can be switched off to drop steel; or relay/electric bell with correct reason."
    },
    "cards": [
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
      ],
      [
        "Iron or steel for permanent magnets?",
        "steel (magnetically hard)"
      ],
      [
        "How to show field lines?",
        "iron filings or a plotting compass"
      ],
      [
        "Field around a straight wire?",
        "concentric circles"
      ]
    ],
    "practice": [
      {
        "prompt": "Sort these into magnetic and non-magnetic: iron nail, copper wire, aluminium can, steel paper clip, nickel coin, plastic ruler, gold ring, cobalt.",
        "outline": "Magnetic: iron nail, steel paper clip, nickel coin, cobalt (4). Non-magnetic: copper wire, aluminium can, plastic ruler, gold ring (4). Total /8. (Note: many real coins are alloys; accept the stated material.)"
      },
      {
        "prompt": "A scrapyard uses an electromagnet to separate metals. (a) Explain why it can separate steel cans from aluminium cans. (b) Explain why an electromagnet is better than a permanent magnet for this job. (c) The crane's electromagnet lifts 600 kg with a current of 20 A. If the lifting force is proportional to the current, what mass could it lift with 30 A? (d) Give two other ways to make the electromagnet stronger. (e) Draw (or describe) the field lines between two magnets with N facing N.",
        "outline": "(a) Steel contains iron and is magnetic; aluminium is not, so only steel cans are lifted (2). (b) It can be switched off to drop the scrap; strength can be changed (2). (c) 600 × 30 ÷ 20 = 900 kg (2). (d) More turns of wire; iron core / bigger core (2). (e) Lines curve away from each other, from each N pole outwards, with a neutral point in the middle where no lines pass (2). Total /10."
      }
    ]
  },
  {
    "id": "revision-g8-science",
    "grade": 8,
    "title": "Year revision: science skills",
    "summary": "Practise the scientific skills used across Grade 8: planning fair tests, handling data, drawing graphs and drawing conclusions.",
    "sections": [
      {
        "title": "Planning a fair test",
        "body": "**Variables**\n\n- **Independent variable**: the one you **change**.\n- **Dependent variable**: the one you **measure**.\n- **Control variables**: the ones you **keep the same** so the test is fair.\n\n**Example**: *Does temperature affect how fast sugar dissolves?*\n\n| Variable | Example |\n|---|---|\n| Independent | water temperature (20, 40, 60, 80 °C) |\n| Dependent | time for sugar to dissolve (s) |\n| Control | mass of sugar, volume of water, stirring, type of sugar |\n\n**Hypothesis**: a testable prediction with a reason. *As temperature increases, sugar dissolves faster, because water particles move faster and collide more with the sugar.*\n\n**Reliable and accurate results**\n\n- **Repeat** each measurement (at least 3 times) and calculate the **mean**.\n- Spot and leave out **anomalous** results (ones that do not fit the pattern).\n- Use equipment with a suitable **resolution** (e.g. a measuring cylinder, not a beaker, for volume).\n\n**Safety**: goggles, tie hair back, stand when heating, wipe spills, never taste chemicals."
      },
      {
        "title": "Data, graphs and conclusions",
        "body": "**Calculating a mean**\n\nTimes for sugar to dissolve at 40 °C: 52 s, 48 s, 71 s, 50 s.\n\n71 s is **anomalous**. Mean of the others = (52 + 48 + 50) ÷ 3 = 150 ÷ 3 = **50 s**.\n\n**Tables**: independent variable in the first column; units in the headings, not in each cell: *Temperature (°C)*.\n\n**Choosing a graph**\n\n- **Bar chart**: when the independent variable is in **categories** (types of metal, food groups).\n- **Line graph**: when both variables are **numbers** (temperature, time). Draw a line or curve of best fit.\n\n**Drawing a line graph**: independent variable on the **x-axis**, dependent on the **y-axis**, even scales, labelled axes with units, points plotted with small crosses.\n\n**Conclusions**: describe the **pattern** and explain it with science.\n*As temperature increased from 20 °C to 80 °C, the dissolving time decreased from 120 s to 30 s. This is because particles move faster at higher temperatures.*\n\n**Evaluation**: suggest improvements: more repeats, a wider range, smaller intervals, better control of a variable."
      },
      {
        "title": "Key ideas of the year",
        "body": "**Biology**\n\n| Topic | Must know |\n|---|---|\n| Nutrition | nutrients and food tests; enzymes amylase, protease, lipase; villi; denaturing |\n| Respiration | aerobic and anaerobic word equations; breathing mechanism; alveoli |\n| Microbes | bacteria, viruses, fungi, protists; vaccines and antibiotics; useful microbes |\n| Reproduction | organs, gametes, menstrual cycle, placenta |\n\n**Chemistry**\n\n| Topic | Must know |\n|---|---|\n| Acids and alkalis | pH, indicators, neutralisation, naming salts |\n| Metals | reactivity series, displacement, rusting, extraction |\n| Atoms | protons, neutrons, electrons; formulae; periodic table |\n| Rocks | three rock types; rock cycle; weathering and erosion |\n\n**Physics**\n\n| Topic | Must know |\n|---|---|\n| Forces | W = m × g; speed = d ÷ t; balanced/unbalanced; Hooke's law |\n| Pressure | P = F ÷ A; p = hρg; hydraulics; atmospheric pressure |\n| Magnetism | poles, fields, electromagnets and their uses |\n\n**Formula triangle tip**: for any formula A = B × C, cover the quantity you want: B = A ÷ C, C = A ÷ B."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: writing a hypothesis and a method**\n\n*Question: does the temperature of water affect how quickly sugar dissolves?*\n\n- **Hypothesis**: *The higher the temperature, the faster the sugar dissolves, because the particles move faster.*\n- **Independent variable**: water temperature (20, 40, 60, 80 °C).\n- **Dependent variable**: time to dissolve (s).\n- **Control variables**: mass of sugar (5 g), volume of water (100 cm³), type of sugar, stirring.\n- **Method**: heat water to each temperature; add sugar; start the stopwatch; stir at the same rate; stop when no crystals are visible; repeat 3 times.\n\n**Example 2: processing data**\n\n| Temp (°C) | Trial 1 (s) | Trial 2 (s) | Trial 3 (s) | Mean (s) |\n|---|---|---|---|---|\n| 20 | 120 | 118 | 122 | 120 |\n| 40 | 80 | 84 | 82 | 82 |\n| 60 | 50 | 48 | 70 | 49 |\n| 80 | 30 | 32 | 31 | 31 |\n\n- At 60 °C, **70 s** is **anomalous** (far from the others) → mean = (50 + 48) ÷ 2 = **49 s**.\n- At 20 °C: (120 + 118 + 122) ÷ 3 = **120 s**.\n- **Range** of trials at 40 °C: 80 to 84 s.\n- **Conclusion**: as temperature increases, dissolving time **decreases**; the sugar dissolves faster. This **supports** the hypothesis.\n\n**Example 3: drawing a line graph**\n\n1. Independent variable on the **x-axis**, dependent on the **y-axis**.\n2. Choose scales that use more than half the grid; label axes with **units**.\n3. Plot points with small crosses; draw a **smooth line of best fit** (do not join dot to dot).\n\n**Example 4: evaluating**\n\n*How could the experiment be improved?* Use a water bath to keep temperatures steady; use a light sensor to detect when the sugar has dissolved, instead of judging by eye."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Changing more than one variable**: the test is not fair; change **only** the independent variable.\n2. **Including an anomaly in the mean**: identify it, explain it, and leave it out.\n3. **Graphs without units or titles**; uneven scales.\n4. **Joining points dot to dot** on a line graph instead of a line of best fit.\n5. **A conclusion that only repeats data**: state the **pattern** (*as X increases, Y …*) and explain it with science.\n6. **Confusing accuracy and precision**: **accurate** = close to the true value; **precise** = repeat results close to each other."
      }
    ],
    "facts": [
      {
        "name": "Independent variable",
        "note": "The variable you change."
      },
      {
        "name": "Dependent variable",
        "note": "The variable you measure."
      },
      {
        "name": "Control variables",
        "note": "Variables kept the same for a fair test."
      },
      {
        "name": "Mean",
        "note": "Add the repeat results (leaving out anomalies) and divide by how many there are."
      },
      {
        "name": "Bar chart vs line graph",
        "note": "Bar chart for categories; line graph when both variables are numbers."
      },
      {
        "name": "Hypothesis",
        "note": "A testable prediction with a scientific reason: as X increases, Y will … because …"
      },
      {
        "name": "Accurate vs precise",
        "note": "Accurate: close to the true value. Precise: repeated results are close together."
      },
      {
        "name": "Range",
        "note": "The lowest to the highest value in a set of repeat results."
      }
    ],
    "quiz": [
      {
        "q": "Leena tests how the length of a wire affects its resistance. The dependent variable is…",
        "options": [
          "the length of the wire",
          "the resistance",
          "the type of wire",
          "the room temperature"
        ],
        "answer": 1,
        "why": "Resistance is what she measures."
      },
      {
        "q": "Results: 12 s, 14 s, 13 s. What is the mean?",
        "options": [
          "12 s",
          "14 s",
          "39 s",
          "13 s"
        ],
        "answer": 3,
        "why": "(12 + 14 + 13) ÷ 3 = 39 ÷ 3 = 13 s."
      },
      {
        "q": "Which graph suits 'number of students choosing each favourite fruit'?",
        "options": [
          "Bar chart",
          "Line graph",
          "Scatter graph",
          "No graph is possible"
        ],
        "answer": 0,
        "why": "Fruit types are categories, so a bar chart is used."
      },
      {
        "q": "Why are measurements repeated?",
        "options": [
          "To use more equipment",
          "To make the test last longer",
          "To spot anomalies and make results more reliable",
          "To change the independent variable"
        ],
        "answer": 2,
        "why": "Repeats show whether results are consistent and allow a mean."
      },
      {
        "q": "Which is a good hypothesis?",
        "options": [
          "The more turns on the coil, the more clips the electromagnet lifts, because the magnetic field is stronger.",
          "Electromagnets are interesting.",
          "I will use 10 clips.",
          "The coil is made of copper."
        ],
        "answer": 0,
        "why": "A hypothesis is a testable prediction with a scientific reason."
      },
      {
        "q": "Repeat results: 48 s, 50 s, 71 s, 49 s. What is the mean, leaving out the anomaly?",
        "options": [
          "54.5 s",
          "49 s",
          "50 s",
          "71 s"
        ],
        "answer": 1,
        "why": "71 s is anomalous; (48 + 50 + 49) ÷ 3 = 49 s."
      },
      {
        "q": "Results that are very close to each other on repeating are…",
        "options": [
          "accurate",
          "anomalous",
          "precise",
          "invalid"
        ],
        "answer": 2,
        "why": "Precision describes how close repeat results are to each other."
      },
      {
        "q": "On a line graph, the line should be…",
        "options": [
          "drawn dot to dot",
          "always straight",
          "drawn without plotting points",
          "a smooth line of best fit"
        ],
        "answer": 3,
        "why": "A line of best fit shows the overall pattern."
      },
      {
        "q": "To find a dissolving time accurately, which is the best improvement?",
        "options": [
          "Use a sensor to detect when the sugar has dissolved.",
          "Guess the time.",
          "Use different amounts of sugar.",
          "Use only one trial."
        ],
        "answer": 0,
        "why": "A sensor removes human judgement error, improving accuracy."
      },
      {
        "q": "Calculate: a force of 300 N on an area of 0.5 m² gives a pressure of…",
        "options": [
          "150 Pa",
          "600 Pa",
          "300.5 Pa",
          "0.0017 Pa"
        ],
        "answer": 1,
        "why": "P = F ÷ A = 300 ÷ 0.5 = 600 Pa."
      }
    ],
    "written": {
      "prompt": "Zoé investigates how the number of turns on an electromagnet affects how many paper clips it picks up. Results: 10 turns: 5, 4, 6 clips; 20 turns: 9, 10, 11 clips; 30 turns: 15, 14, 22 clips. (a) Identify the anomalous result. (b) Calculate the mean for each number of turns, ignoring the anomaly. (c) Write a conclusion. (d) Suggest one improvement.",
      "outline": "(a) 22 clips at 30 turns. (b) 10 turns: (5 + 4 + 6) ÷ 3 = 5; 20 turns: (9 + 10 + 11) ÷ 3 = 10; 30 turns: (15 + 14) ÷ 2 = 14.5. (c) As the number of turns increases, the number of clips increases (roughly proportionally); more turns make a stronger magnetic field. (d) e.g. repeat the anomalous reading, test more values (40, 50 turns), keep current constant with an ammeter, use identical clips."
    },
    "cards": [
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
      ],
      [
        "Accurate vs precise?",
        "accurate: near the true value; precise: repeats close together"
      ],
      [
        "How to handle an anomaly?",
        "identify it, leave it out of the mean, suggest a reason"
      ]
    ],
    "practice": [
      {
        "prompt": "For the question \"Does the length of a pendulum affect how long it takes to swing?\": a) name the independent and dependent variables; b) name three control variables; c) write a hypothesis.",
        "outline": "a) IV: length of string; DV: time for one swing (or 10 swings) (2). b) Any three: mass of bob, angle of release, same stopwatch/person, same string type (3). c) e.g. The longer the pendulum, the longer each swing takes (1, plus 1 for any reason). Total /7."
      },
      {
        "prompt": "Leena measures the temperature of 200 cm³ of water every 2 minutes as it cools in a cup. Results: 0 min 80 °C, 2 min 68 °C, 4 min 59 °C, 6 min 61 °C, 8 min 46 °C, 10 min 41 °C. (a) Which result is anomalous? Suggest a reason. (b) Calculate the average rate of cooling over the 10 minutes in °C per minute. (c) Describe how to plot these results on a graph. (d) Write a conclusion. (e) Suggest how she could test whether a lid reduces heat loss, keeping it a fair test.",
        "outline": "(a) 61 °C at 6 min — it should be lower than 59 °C; e.g. misread thermometer or stirred/touched cup (2). (b) (80 − 41) ÷ 10 = 3.9 °C per minute (2). (c) Time on x-axis, temperature on y-axis, units and suitable scales, crosses, smooth curve of best fit ignoring anomaly (2). (d) The water cools quickly at first, then more slowly as it gets closer to room temperature (2). (e) Two identical cups, same volume and starting temperature, one with lid, one without; record temperature at the same times (2). Total /10."
      }
    ]
  }
];
