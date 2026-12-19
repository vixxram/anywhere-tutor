import type { HsLesson } from "../types";

// Grade 13 biology: the full year, one lesson per unit of the year plan, in order.

export const g13Biology: HsLesson[] = [
  {
    "id": "energy-respiration-a2",
    "grade": 13,
    "title": "Energy and respiration",
    "summary": "Why cells need ATP, the four stages of aerobic respiration, anaerobic pathways and how the respiratory quotient reveals which substrate is being used.",
    "sections": [
      {
        "title": "ATP and the stages of aerobic respiration",
        "body": "**ATP** is the universal energy currency: hydrolysis of ATP → ADP + Pᵢ releases a small, manageable amount of energy (about 30.5 kJ mol⁻¹), and ATP is quickly made again.\n\n| Stage | Where | Main products (per glucose) |\n|---|---|---|\n| **Glycolysis** | cytoplasm | 2 pyruvate, net 2 ATP, 2 reduced NAD |\n| **Link reaction** | mitochondrial matrix | 2 acetyl CoA, 2 CO₂, 2 reduced NAD |\n| **Krebs cycle** | mitochondrial matrix | 4 CO₂, 6 reduced NAD, 2 reduced FAD, 2 ATP |\n| **Oxidative phosphorylation** | inner membrane (cristae) | most of the ATP, water |\n\n**Glycolysis:** glucose is **phosphorylated** (using 2 ATP), split into two **triose phosphate**, which are oxidised to pyruvate (making 4 ATP).\n\n**Krebs cycle:** acetyl (2C) joins **oxaloacetate (4C)** to form **citrate (6C)**, which is decarboxylated and dehydrogenated back to oxaloacetate.\n\n**Oxidative phosphorylation:** reduced NAD and FAD give electrons to the **electron transport chain**. Energy released pumps **H⁺ into the intermembrane space**. H⁺ flows back through **ATP synthase** (**chemiosmosis**), making ATP. **Oxygen is the final electron acceptor**, forming water."
      },
      {
        "title": "Anaerobic respiration and the respiratory quotient",
        "body": "Without oxygen, the electron transport chain stops, so reduced NAD cannot be reoxidised. Cells regenerate NAD so **glycolysis can continue** (2 ATP per glucose):\n- **Mammals:** pyruvate → **lactate** (creates an oxygen debt; lactate is later converted back in the liver).\n- **Yeast and plants:** pyruvate → **ethanol + CO₂**. Rice roots tolerate flooded fields partly through this pathway and through aerenchyma (air spaces).\n\n**Respiratory quotient (RQ) = CO₂ given out ÷ O₂ taken in**\n\n| Substrate | RQ |\n|---|---|\n| carbohydrate | 1.0 |\n| protein | about 0.9 |\n| lipid | about 0.7 |\n| anaerobic (yeast) | above 1 |\n\n**Worked example:** germinating seeds take in 2.5 cm³ O₂ and give out 1.75 cm³ CO₂ in an hour. RQ = 1.75 ÷ 2.5 = **0.70**, so they are respiring **lipid**.\n\nA **respirometer** measures O₂ uptake: soda lime absorbs CO₂, so the coloured liquid moves towards the seeds as O₂ is used. Lipids give more energy per gram than carbohydrates because they contain more hydrogen, so more reduced NAD forms."
      },
      {
        "title": "The stages in more detail",
        "body": "**Glycolysis** (cytoplasm, no oxygen needed):\n1. Glucose is **phosphorylated** twice, using 2 ATP, to **hexose bisphosphate**. This makes it more reactive and traps it in the cell.\n2. Hexose bisphosphate splits into **two triose phosphate** (3C).\n3. Each triose phosphate is **oxidised** (dehydrogenated): H is passed to **NAD**, giving reduced NAD.\n4. Each is converted to **pyruvate**, making 2 ATP by **substrate-level phosphorylation**.\nNet per glucose: 2 ATP, 2 reduced NAD, 2 pyruvate.\n\n**Link reaction** (matrix): pyruvate enters the mitochondrion by active transport; it is **decarboxylated** (CO₂ removed) and **dehydrogenated** (reduced NAD formed), and the 2C acetyl group joins **coenzyme A** to make acetyl CoA.\n\n**Krebs cycle** (matrix), **per turn** (one acetyl CoA):\n- acetyl (2C) + oxaloacetate (4C) → citrate (6C);\n- citrate loses **2 CO₂** in two decarboxylations;\n- **3 reduced NAD** and **1 reduced FAD** are formed by dehydrogenation;\n- **1 ATP** is made by substrate-level phosphorylation;\n- oxaloacetate is regenerated. One glucose gives **two turns**.\n\n**Mitochondrial structure suits function:** the folded **cristae** give a large surface for electron carriers and ATP synthase; the **intermembrane space** is small, so a steep H⁺ gradient builds quickly; the **matrix** holds Krebs cycle enzymes, mitochondrial DNA and ribosomes.\n\n**ATP yield:** each reduced NAD gives about 2.5 ATP and each reduced FAD about 1.5 ATP by oxidative phosphorylation, so aerobic respiration yields roughly **30–32 ATP per glucose**, compared with only **2** in anaerobic respiration.\n\n**Other respiratory substrates:**\n- **Lipids**: fatty acids are split into 2C units that enter as acetyl CoA; glycerol enters glycolysis as triose phosphate. Energy value about **39 kJ g⁻¹**.\n- **Proteins**: amino acids are deaminated in the liver; the rest enters the Krebs cycle. About **17 kJ g⁻¹**.\n- **Carbohydrates**: about **16 kJ g⁻¹**."
      },
      {
        "title": "Investigating respiration",
        "body": "**Simple respirometer:**\n- Two tubes: one with living organisms (seeds, woodlice), one **control** with the same volume of glass beads or boiled seeds. This corrects for changes in temperature and pressure.\n- **Soda lime or potassium hydroxide** absorbs CO₂, so any change in gas volume is due to **oxygen uptake**.\n- A drop of coloured liquid in a capillary tube moves towards the organisms as O₂ is used.\n- Volume of O₂ = **πr²l**, where r is the radius of the capillary bore and l the distance moved.\n- Keep the apparatus in a **water bath** to hold temperature constant, and allow time to equilibrate.\n\n**To find RQ:** run once with KOH (measures O₂ uptake), then once with water instead of KOH (measures O₂ uptake minus CO₂ output). CO₂ given out = first reading − second reading.\n\n**Redox indicators with yeast:** dehydrogenase enzymes pass hydrogen to an artificial acceptor such as **methylene blue** (blue → colourless) or **DCPIP** (blue → colourless). The faster the colour disappears, the faster the rate of respiration; rate can be expressed as 1 ÷ time. Variables to investigate: temperature, substrate (glucose, sucrose, lactose), or substrate concentration."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: RQ from an equation**\n\nGlucose: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. RQ = 6 ÷ 6 = **1.0**.\n\nTriolein (a lipid): C₅₇H₁₀₄O₆ + 80O₂ → 57CO₂ + 52H₂O. RQ = 57 ÷ 80 = **0.71**.\n\n**Example 2: respirometer calculation**\n\nThe capillary bore has radius 0.50 mm. The liquid moves 25 mm in 10 minutes, with 2.0 g of germinating seeds.\n- Volume = π × 0.50² × 25 = 3.14 × 0.25 × 25 = **19.6 mm³** of O₂\n- Rate = 19.6 ÷ 10 = 1.96 mm³ min⁻¹\n- Per gram: 1.96 ÷ 2.0 = **0.98 mm³ g⁻¹ min⁻¹**\n\n**Example 3: counting reduced coenzymes per glucose**\n\n| Stage | Reduced NAD | Reduced FAD | ATP (substrate level) | CO₂ |\n|---|---|---|---|---|\n| glycolysis | 2 | 0 | 2 (net) | 0 |\n| link (× 2) | 2 | 0 | 0 | 2 |\n| Krebs (× 2) | 6 | 2 | 2 | 4 |\n| **total** | **10** | **2** | **4** | **6** |\n\n**Example 4: explaining an anaerobic result**\n\nA sprinter's blood lactate rises from 1 to 12 mmol dm⁻³ during a race. During intense exercise, oxygen supply to muscles cannot keep up, so the ETC slows and reduced NAD accumulates. Pyruvate is reduced to lactate by **lactate dehydrogenase**, regenerating NAD so glycolysis can keep making 2 ATP per glucose. After the race, extra oxygen is taken in (the oxygen debt) to oxidise lactate back to pyruvate, and much of it is converted to glucose in the liver."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying energy is \"produced\" or \"made\".** Energy is **released** from respiratory substrates and used to make ATP.\n- **Putting the Krebs cycle on the cristae** or oxidative phosphorylation in the matrix. Krebs: matrix; ETC and ATP synthase: inner membrane.\n- **Saying anaerobic respiration happens \"because there is no oxygen at all\".** In muscles, it is that oxygen cannot be supplied fast enough.\n- **Forgetting the control tube** or the role of KOH in a respirometer.\n- **Counting per turn instead of per glucose.** One glucose gives two pyruvates, two acetyl CoA and two turns of the cycle.\n- **Saying oxygen pumps protons.** Oxygen is the final electron acceptor: it combines with electrons and H⁺ to form water, which keeps the chain moving."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the **sequence of names** with carbon numbers: glucose (6C) → triose phosphate (3C) → pyruvate (3C) → acetyl (2C) + oxaloacetate (4C) → citrate (6C).\n- For chemiosmosis, write the chain of events in order: electrons → energy → H⁺ pumped → gradient → diffusion through ATP synthase → ATP.\n- RQ answers: give the value to **2 significant figures** and name the substrate.\n- In respirometer questions, say **why** each step is done (KOH absorbs CO₂; control tube compensates for temperature and pressure)."
      }
    ],
    "facts": [
      {
        "name": "ATP",
        "note": "Universal energy currency; hydrolysis to ADP + Pᵢ releases energy in small, usable amounts."
      },
      {
        "name": "Sites of respiration",
        "note": "Glycolysis: cytoplasm; link reaction and Krebs cycle: matrix; oxidative phosphorylation: inner mitochondrial membrane."
      },
      {
        "name": "Chemiosmosis",
        "note": "Electron transport pumps H⁺ into the intermembrane space; H⁺ returns through ATP synthase, making ATP."
      },
      {
        "name": "Respiratory quotient",
        "note": "RQ = CO₂ produced ÷ O₂ used; carbohydrate 1.0, protein 0.9, lipid 0.7."
      },
      {
        "name": "Anaerobic respiration",
        "note": "Mammals make lactate; yeast makes ethanol and CO₂; both regenerate NAD so glycolysis continues."
      },
      {
        "name": "Link reaction",
        "note": "Pyruvate is decarboxylated and dehydrogenated and joined to coenzyme A to form acetyl CoA, in the matrix."
      },
      {
        "name": "Krebs cycle per turn",
        "note": "2 CO₂, 3 reduced NAD, 1 reduced FAD, 1 ATP; oxaloacetate (4C) + acetyl (2C) → citrate (6C)."
      },
      {
        "name": "Energy values",
        "note": "Carbohydrate about 16, protein about 17, lipid about 39 kJ g⁻¹."
      },
      {
        "name": "Respirometer",
        "note": "KOH/soda lime absorbs CO₂, so liquid movement shows O₂ uptake; volume = πr²l."
      }
    ],
    "quiz": [
      {
        "q": "Where does the Krebs cycle take place?",
        "options": [
          "Cytoplasm",
          "Mitochondrial matrix",
          "Inner mitochondrial membrane",
          "Intermembrane space"
        ],
        "answer": 1,
        "why": "The link reaction and Krebs cycle enzymes are in the matrix."
      },
      {
        "q": "What is the final electron acceptor in aerobic respiration?",
        "options": [
          "NAD",
          "Pyruvate",
          "Carbon dioxide",
          "Oxygen"
        ],
        "answer": 3,
        "why": "Oxygen accepts electrons and H⁺ at the end of the chain, forming water."
      },
      {
        "q": "Muscle cells take in 20 cm³ O₂ and release 20 cm³ CO₂. What is the substrate?",
        "options": [
          "Carbohydrate",
          "Lipid",
          "Protein",
          "Ethanol"
        ],
        "answer": 0,
        "why": "RQ = 20 ÷ 20 = 1.0, typical of carbohydrate."
      },
      {
        "q": "Why does pyruvate become lactate in an exercising muscle?",
        "options": [
          "To make more ATP in the Krebs cycle",
          "To store energy as fat",
          "To reoxidise reduced NAD so glycolysis continues",
          "To release carbon dioxide"
        ],
        "answer": 2,
        "why": "Converting pyruvate to lactate regenerates NAD, keeping glycolysis running."
      },
      {
        "q": "What happens to pyruvate in the link reaction?",
        "options": [
          "It is decarboxylated and dehydrogenated",
          "It is phosphorylated using ATP",
          "It is reduced to lactate",
          "It combines with oxaloacetate"
        ],
        "answer": 0,
        "why": "CO₂ and hydrogen are removed, and the acetyl group joins coenzyme A."
      },
      {
        "q": "Which molecule combines with acetyl CoA at the start of the Krebs cycle?",
        "options": [
          "Citrate",
          "Oxaloacetate",
          "Pyruvate",
          "RuBP"
        ],
        "answer": 1,
        "why": "Acetyl (2C) + oxaloacetate (4C) forms citrate (6C)."
      },
      {
        "q": "Triolein is respired: C₅₇H₁₀₄O₆ + 80O₂ → 57CO₂ + 52H₂O. What is the RQ?",
        "options": [
          "1.40",
          "1.00",
          "0.71",
          "0.91"
        ],
        "answer": 2,
        "why": "RQ = 57 ÷ 80 = 0.71."
      },
      {
        "q": "What is the role of potassium hydroxide in a respirometer?",
        "options": [
          "To supply oxygen",
          "To keep the temperature constant",
          "To kill microorganisms",
          "To absorb carbon dioxide"
        ],
        "answer": 3,
        "why": "With CO₂ absorbed, the volume change shows oxygen uptake only."
      },
      {
        "q": "Why does lipid release more energy per gram than carbohydrate?",
        "options": [
          "It contains more hydrogen atoms, so more reduced NAD forms and more ATP is made",
          "It is respired anaerobically",
          "It does not need oxygen",
          "It is broken down in the cytoplasm only"
        ],
        "answer": 0,
        "why": "More hydrogen means more electrons for the electron transport chain."
      },
      {
        "q": "A capillary has bore radius 0.5 mm and the liquid moves 20 mm. What volume of oxygen was used?",
        "options": [
          "31.4 mm³",
          "15.7 mm³",
          "62.8 mm³",
          "10.0 mm³"
        ],
        "answer": 1,
        "why": "πr²l = 3.14 × 0.25 × 20 = 15.7 mm³."
      }
    ],
    "written": {
      "prompt": "(a) Explain how the electron transport chain and chemiosmosis produce ATP. (b) Castor bean seeds in a respirometer used 3.0 cm³ of oxygen and gave out 2.1 cm³ of carbon dioxide. Calculate the RQ and identify the likely respiratory substrate. (c) Explain why the RQ of yeast in a sealed flask may rise above 1 over time.",
      "outline": "(a) Reduced NAD/FAD donate electrons to carriers in the inner membrane; energy released as electrons pass along is used to pump H⁺ into intermembrane space; H⁺ gradient; H⁺ diffuse back through ATP synthase; ADP + Pᵢ → ATP; O₂ final acceptor forming water. (b) RQ = 2.1 ÷ 3.0 = 0.70: lipid. (c) As O₂ runs out yeast respires anaerobically, producing CO₂ (and ethanol) without using O₂, so CO₂ out ÷ O₂ in exceeds 1."
    },
    "cards": [
      [
        "Net ATP from glycolysis",
        "2 ATP per glucose."
      ],
      [
        "RQ formula",
        "CO₂ produced ÷ O₂ used."
      ],
      [
        "RQ of lipid",
        "About 0.7."
      ],
      [
        "What is chemiosmosis?",
        "Flow of H⁺ down its gradient through ATP synthase, making ATP."
      ],
      [
        "Products of one turn of the Krebs cycle",
        "2 CO₂, 3 reduced NAD, 1 reduced FAD, 1 ATP."
      ],
      [
        "Why is glucose phosphorylated at the start of glycolysis?",
        "To make it more reactive and trap it in the cell."
      ],
      [
        "Volume of gas in a capillary",
        "πr²l."
      ],
      [
        "Approximate ATP per glucose: aerobic vs anaerobic",
        "About 30–32 vs 2."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State where each of these happens in a cell: glycolysis, the Krebs cycle, the electron transport chain. (b) Calculate the RQ for the complete respiration of glucose, C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. (c) Explain why the control tube in a respirometer contains glass beads of the same volume as the seeds.",
        "outline": "(a) Cytoplasm [1]; mitochondrial matrix [1]; inner mitochondrial membrane/cristae [1]. (b) 6 ÷ 6 = 1.0 [1]. (c) Compensates for changes in temperature and atmospheric pressure that would change gas volume; same volume so the comparison is fair [1]."
      },
      {
        "prompt": "Germinating seeds (5.0 g) were placed in a respirometer with KOH at 25 °C. The liquid moved 36 mm in 15 minutes along a capillary of bore radius 0.40 mm. With water in place of KOH, the liquid moved 10 mm in 15 minutes. (a) Calculate the rate of oxygen uptake in mm³ g⁻¹ h⁻¹. (b) Calculate the RQ and suggest the respiratory substrate. (c) Describe the role of NAD in respiration and explain what happens in yeast when oxygen runs out.",
        "outline": "(a) Volume = 3.14 × 0.40² × 36 = 3.14 × 0.16 × 36 = 18.1 mm³ in 15 min [1]; per hour = 72.3 mm³ [1]; per gram = 14.5 mm³ g⁻¹ h⁻¹ (accept 14–15) [1]. (b) O₂ uptake corresponds to 36 mm; net change without KOH 10 mm, so CO₂ released corresponds to 36 − 10 = 26 mm [1]; RQ = 26 ÷ 36 = 0.72 [1]; lipid [1]. (c) NAD is a coenzyme that accepts hydrogen in dehydrogenation reactions (glycolysis, link, Krebs) and carries it to the ETC [1]; without O₂ the ETC stops, reduced NAD cannot be reoxidised [1]; pyruvate is decarboxylated to ethanal, which is reduced to ethanol, regenerating NAD [1]; glycolysis continues, giving 2 ATP per glucose [1]."
      }
    ]
  },
  {
    "id": "photosynthesis-a2",
    "grade": 13,
    "title": "Photosynthesis",
    "summary": "The light-dependent and light-independent reactions, limiting factors, and how C4 plants such as sugar cane fix carbon efficiently in hot climates.",
    "sections": [
      {
        "title": "The two stages",
        "body": "**Light-dependent reactions** (thylakoid membranes of the chloroplast):\n- Light excites electrons in chlorophyll in **photosystem II** and **photosystem I**.\n- **Photolysis** of water at PSII: 2H₂O → 4H⁺ + 4e⁻ + O₂. This replaces lost electrons and releases oxygen.\n- Electrons pass along an electron transport chain; H⁺ is pumped into the thylakoid space and ATP is made by **chemiosmosis** (**photophosphorylation**).\n- **Non-cyclic:** uses PSII and PSI; makes **ATP and reduced NADP**.\n- **Cyclic:** PSI only; makes **ATP only**.\n\n**Light-independent reactions (Calvin cycle)** in the **stroma**:\n1. **RuBisCO** fixes CO₂ onto **ribulose bisphosphate (RuBP, 5C)**, giving two molecules of **glycerate 3-phosphate (GP, 3C)**.\n2. GP is reduced to **triose phosphate (TP)** using **ATP and reduced NADP**.\n3. Five of every six TP regenerate RuBP (using more ATP); one in six is used to make glucose, sucrose, starch, amino acids and lipids.\n\n**Pigments** can be separated by chromatography; Rf = distance moved by pigment ÷ distance moved by solvent."
      },
      {
        "title": "Limiting factors and C4 plants",
        "body": "A **limiting factor** is the factor in shortest supply that holds back the rate. The main ones are **light intensity, CO₂ concentration and temperature**. On a graph of rate against light intensity, where the curve levels off, something else (often CO₂) is limiting.\n\nGlasshouse growers in Mauritius can raise CO₂ and use shade cloth to keep temperatures suitable, so that no single factor holds back growth.\n\n**The problem with RuBisCO:** at high temperature and low CO₂ it also binds **oxygen**, wasting energy (photorespiration).\n\n**C4 plants**, including **sugar cane** and maize, avoid this:\n- In **mesophyll cells**, **PEP carboxylase** (which does not bind O₂) fixes CO₂ into a 4-carbon acid.\n- The 4C acid passes to tightly packed **bundle sheath cells**, where CO₂ is released at high concentration around RuBisCO.\n- The Calvin cycle runs in the bundle sheath, kept away from the oxygen-rich air spaces.\n\nThis is one reason sugar cane grows so well in the hot, bright Mauritian summer. Its optimum temperature is higher than that of C3 crops such as wheat."
      },
      {
        "title": "Chloroplasts and pigments",
        "body": "**Chloroplast structure:**\n- **Thylakoids** are flattened membrane sacs, stacked into **grana**; their membranes hold the photosystems, electron carriers and ATP synthase (site of the light-dependent stage).\n- The **stroma** is the fluid around them, containing Calvin cycle enzymes (including RuBisCO), starch grains, lipid droplets, circular DNA and 70S ribosomes.\n- The large surface area of the thylakoid membranes holds many photosystems; the small thylakoid space lets an H⁺ gradient build quickly.\n\n**Photosystems** are clusters of pigment molecules in the thylakoid membrane. **Accessory pigments** in the light-harvesting (antenna) complex absorb light and pass energy inwards to a **reaction centre** containing **chlorophyll a**, which loses an excited electron.\n\n| Pigment | Colour | Absorbs mainly |\n|---|---|---|\n| chlorophyll a | blue-green | red and blue-violet |\n| chlorophyll b | yellow-green | red and blue |\n| carotene | orange | blue-violet |\n| xanthophyll | yellow | blue-violet |\n\nHaving several pigments widens the range of wavelengths a plant can use.\n\n- An **absorption spectrum** shows how much light each pigment absorbs at each wavelength.\n- An **action spectrum** shows the **rate of photosynthesis** at each wavelength. The two have similar shapes, which is evidence that these pigments drive photosynthesis. Green light is absorbed least, which is why leaves look green.\n\n**Chromatography of pigments:** grind leaves with propanone, spot the extract on a strip of paper or TLC plate, and run it in a non-polar solvent. Each pigment has its own **Rf value**; carotene travels furthest (most soluble in the solvent)."
      },
      {
        "title": "Investigating photosynthesis",
        "body": "**Rate of oxygen production by pondweed:** count bubbles or collect gas in a capillary (photosynthometer). Add **sodium hydrogencarbonate** to supply CO₂, use a water bath to keep temperature constant, and change light intensity by moving the lamp (intensity ∝ 1/d²). Give the plant a few minutes to adjust before each reading.\n\n**The Hill reaction** uses **isolated chloroplasts** in a cold, isotonic buffer and the blue dye **DCPIP**. In the light, electrons from photolysis reduce DCPIP to colourless, in place of NADP. Faster decolourising means a faster light-dependent stage. Controls: chloroplasts kept in the dark; DCPIP with no chloroplasts.\n\n**What happens to Calvin cycle intermediates when conditions change:**\n\n| Change | GP | RuBP | Why |\n|---|---|---|---|\n| light switched off | **rises** | **falls** | no ATP or reduced NADP to turn GP into TP, but RuBP still fixes CO₂ until it runs out |\n| CO₂ concentration lowered | **falls** | **rises** | less CO₂ fixed, so less RuBP used, but RuBP is still regenerated from TP |\n\n**Interpreting limiting factor graphs:**\n- On a rising part of the curve, the factor on the x-axis is limiting.\n- On the plateau, another factor (CO₂, temperature, or the amount of chlorophyll/enzyme) is limiting.\n- Comparing curves at two CO₂ levels: the higher plateau shows that CO₂ was limiting at the lower level.\n\n**Calvin cycle bookkeeping:** to fix one CO₂ the cycle uses **3 ATP and 2 reduced NADP**. One glucose (6C) needs **6 turns**: 18 ATP and 12 reduced NADP."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Rf of a pigment**\n\nThe solvent front moves 9.0 cm; a yellow spot moves 6.3 cm. Rf = 6.3 ÷ 9.0 = **0.70**. Compare with known values to identify it.\n\n**Example 2: light intensity and distance**\n\nA lamp is moved from 20 cm to 40 cm. Distance doubles, so intensity changes by 1/2² = **one quarter**. From 40 cm to 10 cm: distance ÷ 4, intensity × 16.\n\n**Example 3: interpreting a graph**\n\nAt 0.04 % CO₂, the rate rises with light intensity up to 4 arbitrary units, then levels at 20 units of O₂. At 0.4 % CO₂, it rises further and levels at 48 units.\n- Below 4 units of light, **light is limiting** (both curves overlap).\n- On the 0.04 % plateau, **CO₂ is limiting**, because raising CO₂ increases the rate.\n- On the 0.4 % plateau, something else (perhaps temperature) is limiting.\n\n**Example 4: radioactive carbon**\n\nAlgae are given ¹⁴CO₂ for a few seconds, then killed. Radioactivity is found first in **GP**, then in **TP**, then in hexose and RuBP. This order shows the sequence of the Calvin cycle: CO₂ is fixed to RuBP forming GP, which is reduced to TP."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying light energy \"splits water\" directly.** Photolysis happens because PSII has lost electrons and becomes a strong oxidising agent; light is the source of energy for this.\n- **Putting the Calvin cycle in the thylakoids** or the light-dependent stage in the stroma.\n- **Saying the Calvin cycle happens \"in the dark\".** It runs in the light, because it needs ATP and reduced NADP from the light-dependent stage.\n- **Writing NAD for NADP** in photosynthesis (and NADP for NAD in respiration).\n- **Saying RuBisCO makes glucose.** It fixes CO₂ to RuBP; glucose is made later from TP.\n- **Describing a plateau without saying which factor is now limiting.**"
      },
      {
        "title": "Exam tips",
        "body": "- When asked about GP and RuBP levels, give the change **and** the reason for each in terms of what is still being made and what is being used.\n- Use the precise names: **glycerate 3-phosphate (GP)**, **triose phosphate (TP)**, **ribulose bisphosphate (RuBP)**.\n- For C4 questions, say where each enzyme is (mesophyll vs bundle sheath) and why RuBisCO is protected from oxygen.\n- In practical questions, describe how you will **keep CO₂ and temperature constant** and how long you will allow the plant to adjust."
      }
    ],
    "facts": [
      {
        "name": "Light-dependent reactions",
        "note": "Thylakoids; photolysis releases O₂; produce ATP and reduced NADP."
      },
      {
        "name": "Calvin cycle",
        "note": "Stroma; RuBisCO fixes CO₂ + RuBP → 2 GP; GP reduced to TP using ATP and reduced NADP; RuBP regenerated."
      },
      {
        "name": "Limiting factor",
        "note": "The factor in shortest supply that restricts the rate of photosynthesis."
      },
      {
        "name": "C4 plants",
        "note": "PEP carboxylase fixes CO₂ in mesophyll; CO₂ released to RuBisCO in bundle sheath cells; e.g. sugar cane, maize."
      },
      {
        "name": "Reaction centre pigment",
        "note": "Chlorophyll a; accessory pigments (chlorophyll b, carotene, xanthophyll) pass energy to it."
      },
      {
        "name": "Action spectrum",
        "note": "Rate of photosynthesis at each wavelength; similar shape to the absorption spectrum."
      },
      {
        "name": "Hill reaction",
        "note": "Isolated chloroplasts reduce DCPIP (blue to colourless) in the light, showing the light-dependent stage."
      },
      {
        "name": "Calvin cycle cost",
        "note": "Each CO₂ fixed uses 3 ATP and 2 reduced NADP; one glucose needs 6 turns."
      }
    ],
    "quiz": [
      {
        "q": "What are the products of non-cyclic photophosphorylation passed to the Calvin cycle?",
        "options": [
          "ATP and reduced NADP",
          "Glucose and oxygen",
          "RuBP and CO₂",
          "ATP only"
        ],
        "answer": 0,
        "why": "The Calvin cycle uses ATP and reduced NADP to reduce GP to TP."
      },
      {
        "q": "Which enzyme fixes carbon dioxide in the Calvin cycle?",
        "options": [
          "ATP synthase",
          "PEP carboxylase",
          "RuBisCO",
          "Amylase"
        ],
        "answer": 2,
        "why": "RuBisCO combines CO₂ with RuBP."
      },
      {
        "q": "The light is switched off. What happens at first to GP and RuBP?",
        "options": [
          "Both fall",
          "GP falls, RuBP rises",
          "Both rise",
          "GP rises, RuBP falls"
        ],
        "answer": 3,
        "why": "Without ATP and reduced NADP, GP is not reduced and builds up, while RuBP is still used but not regenerated."
      },
      {
        "q": "A pigment moves 4.2 cm while the solvent moves 8.4 cm. Its Rf value is:",
        "options": [
          "2.0",
          "0.50",
          "12.6",
          "0.42"
        ],
        "answer": 1,
        "why": "Rf = 4.2 ÷ 8.4 = 0.50."
      },
      {
        "q": "How many turns of the Calvin cycle are needed to make one glucose molecule?",
        "options": [
          "1",
          "3",
          "6",
          "12"
        ],
        "answer": 2,
        "why": "Each turn fixes one CO₂, and glucose has six carbons."
      },
      {
        "q": "The CO₂ concentration around a plant is suddenly lowered. What happens at first?",
        "options": [
          "GP rises and RuBP falls",
          "Both rise",
          "Both fall",
          "RuBP rises and GP falls"
        ],
        "answer": 3,
        "why": "Less CO₂ is fixed, so RuBP is used more slowly but still regenerated, while less GP is formed."
      },
      {
        "q": "Which pigment is found at the reaction centre of each photosystem?",
        "options": [
          "Chlorophyll a",
          "Chlorophyll b",
          "Carotene",
          "Xanthophyll"
        ],
        "answer": 0,
        "why": "Accessory pigments funnel energy to chlorophyll a, which loses an excited electron."
      },
      {
        "q": "In the Hill reaction, DCPIP mixed with isolated chloroplasts in the light changes:",
        "options": [
          "from colourless to blue",
          "from blue to colourless",
          "from orange to green",
          "from purple to colourless"
        ],
        "answer": 1,
        "why": "Electrons from photolysis reduce the blue DCPIP to its colourless form."
      },
      {
        "q": "What does an action spectrum show?",
        "options": [
          "The colour of each pigment",
          "The Rf value of each pigment",
          "The rate of photosynthesis at each wavelength of light",
          "The amount of chlorophyll in each leaf"
        ],
        "answer": 2,
        "why": "It plots rate against wavelength, and can be compared with absorption spectra."
      },
      {
        "q": "A lamp is moved from 20 cm to 40 cm from a plant. The light intensity becomes:",
        "options": [
          "half",
          "double",
          "four times as great",
          "one quarter"
        ],
        "answer": 3,
        "why": "Intensity ∝ 1/d²: doubling d gives 1/4."
      }
    ],
    "written": {
      "prompt": "(a) Describe the roles of RuBP, RuBisCO, ATP and reduced NADP in the Calvin cycle. (b) Sugar cane continues to photosynthesise rapidly on hot, bright days when C3 plants slow down. Explain how its leaf structure and biochemistry allow this.",
      "outline": "(a) RuBP (5C) is the CO₂ acceptor; RuBisCO catalyses CO₂ + RuBP → 2 GP; ATP provides energy and reduced NADP provides hydrogen to reduce GP to TP; ATP also used to regenerate RuBP from TP (5 of 6 TP). (b) C4 plant: PEP carboxylase in mesophyll fixes CO₂ (high affinity, no O₂ binding) into 4C compound; transported to bundle sheath cells (Kranz anatomy) and CO₂ released; high CO₂ concentration around RuBisCO, isolated from O₂, so little photorespiration; enzymes with higher optimum temperature; so rate stays high when stomata partly close in heat."
    },
    "cards": [
      [
        "Where is the Calvin cycle?",
        "In the stroma of the chloroplast."
      ],
      [
        "What is photolysis?",
        "Splitting of water by light energy: releases H⁺, electrons and O₂."
      ],
      [
        "Cyclic photophosphorylation makes…",
        "ATP only (PSI only)."
      ],
      [
        "Why is sugar cane a C4 plant?",
        "It first fixes CO₂ with PEP carboxylase into a 4-carbon acid."
      ],
      [
        "Where are the photosystems?",
        "In the thylakoid membranes."
      ],
      [
        "Light off: GP and RuBP?",
        "GP rises; RuBP falls."
      ],
      [
        "ATP and reduced NADP per CO₂ fixed",
        "3 ATP and 2 reduced NADP."
      ],
      [
        "Why do leaves look green?",
        "Green light is absorbed least and is reflected or transmitted."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the two main stages of photosynthesis and state where in the chloroplast each takes place. (b) A pigment moves 2.7 cm while the solvent moves 9.0 cm. Calculate its Rf. (c) Explain why plants contain several different photosynthetic pigments.",
        "outline": "(a) Light-dependent stage: thylakoid membranes/grana [1]; light-independent stage (Calvin cycle): stroma [1]. (b) 2.7 ÷ 9.0 = 0.30 [1]. (c) Different pigments absorb different wavelengths [1]; wider range of light energy captured and passed to chlorophyll a at the reaction centre [1]."
      },
      {
        "prompt": "(a) Describe an experiment using DCPIP and isolated chloroplasts to compare the rate of the light-dependent reactions at different light intensities. Include controls. (b) A plant in bright light is suddenly placed in the dark. Explain the changes in the concentrations of GP and RuBP that follow. (c) Explain, using the idea of limiting factors, why Mauritian growers might add CO₂ to a glasshouse on a bright day but not on a dull, cloudy one.",
        "outline": "(a) Grind leaves in cold, isotonic buffer, filter and centrifuge to isolate chloroplasts [1]; add DCPIP and place tubes at different distances from a lamp (intensity ∝ 1/d²) [1]; time how long for blue to disappear (or use colorimeter); rate = 1/time [1]; keep temperature constant/ice bath, same volumes [1]; controls: tube in dark, tube without chloroplasts [1]. (b) No ATP or reduced NADP from light-dependent stage [1]; GP not reduced to TP, so GP accumulates [1]; RuBP not regenerated but still used to fix CO₂, so RuBP falls [1]. (c) On a bright day light is not limiting, so CO₂ becomes the limiting factor and adding it raises the rate (and yield) [1]; on a dull day light limits the rate, so extra CO₂ would have little effect and waste money [1]."
      }
    ]
  },
  {
    "id": "homeostasis",
    "grade": 13,
    "title": "Homeostasis",
    "summary": "Negative feedback, control of blood glucose and body temperature.",
    "sections": [
      {
        "title": "Negative feedback",
        "body": "**Homeostasis** keeps the internal environment within narrow limits: temperature, blood glucose, water potential.\n\n**Negative feedback**: a change is detected by **receptors**, a **coordinator** (brain or gland) responds, and **effectors** bring the value back to the **set point**.\n\n**Blood glucose**:\n- Too high → pancreas β cells release **insulin** → liver and muscle cells take in glucose and store it as **glycogen**.\n- Too low → α cells release **glucagon** → liver breaks glycogen down to glucose.\n\n**Diabetes** (type 1: no insulin; type 2: cells respond poorly) is very common in Mauritius; diet and exercise matter."
      },
      {
        "title": "Temperature control",
        "body": "The **hypothalamus** detects blood temperature.\n\n**Too hot**: sweating (evaporation cools), **vasodilation** (more blood to skin surface), hairs lie flat.\n**Too cold**: shivering (muscle respiration releases heat), **vasoconstriction**, hairs raised, less sweating.\n\nThe **kidney** also controls water balance: **ADH** from the pituitary makes collecting ducts more permeable, so more water is reabsorbed when the body is short of water."
      },
      {
        "title": "The kidney: filtering and reabsorbing",
        "body": "The kidney **excretes urea** and controls the **water potential** of the blood. Urea comes from the liver, where excess amino acids are **deaminated**; the ammonia formed is converted to less toxic **urea** in the ornithine cycle.\n\nEach kidney contains about a million **nephrons**:\n\n| Region | What happens |\n|---|---|\n| **glomerulus and Bowman's capsule** | **ultrafiltration** |\n| **proximal convoluted tubule (PCT)** | **selective reabsorption** of all glucose and amino acids, most water and salts |\n| **loop of Henle** | builds a low water potential in the medulla |\n| **distal convoluted tubule (DCT)** | fine adjustment of salts and pH |\n| **collecting duct** | water reabsorbed, controlled by **ADH** |\n\n**Ultrafiltration:** the afferent arteriole is **wider** than the efferent arteriole, so blood pressure in the glomerulus is high. Water and small solutes (glucose, urea, salts, amino acids) are forced through the **pores in the capillary endothelium**, the **basement membrane** (the actual filter) and the gaps between **podocytes**. Blood cells and large proteins stay in the blood.\n\n**Selective reabsorption in the PCT:** the cells have **microvilli** (large surface area) and many **mitochondria** (ATP for active transport). Na⁺ is pumped out of the cells into the blood, so Na⁺ diffuses in from the filtrate through **co-transporter proteins**, carrying glucose or amino acids with it. Water follows by osmosis.\n\n**Loop of Henle:** the ascending limb actively pumps Na⁺ and Cl⁻ out but is impermeable to water, so the tissue fluid of the medulla gets a **very low water potential**. As filtrate passes down the collecting duct through this region, water can leave by osmosis, making concentrated urine."
      },
      {
        "title": "Hormones and cell signalling",
        "body": "**Osmoregulation with ADH (negative feedback):**\n1. Water potential of the blood falls (e.g. after sweating on a hot day).\n2. **Osmoreceptors in the hypothalamus** detect it.\n3. The **posterior pituitary** releases more **ADH** into the blood.\n4. ADH binds receptors on **collecting duct cells**; this triggers a cascade that makes vesicles containing **aquaporins** fuse with the cell surface membrane.\n5. The wall becomes more permeable; more water is reabsorbed into the blood; a **small volume of concentrated urine** forms.\n6. As water potential returns to normal, less ADH is released.\n\n**Glucagon and the second messenger (cAMP):**\n1. Glucagon binds a receptor on a liver cell membrane.\n2. This activates a **G protein**, which activates the enzyme **adenylyl cyclase**.\n3. Adenylyl cyclase converts ATP to **cyclic AMP (cAMP)**, the **second messenger**.\n4. cAMP activates **protein kinase A**, which starts an **enzyme cascade** ending with **glycogen phosphorylase**, which breaks glycogen down (**glycogenolysis**).\n5. Each step activates many molecules, so the signal is **amplified**: one hormone molecule leads to the release of thousands of glucose molecules.\nGlucagon also stimulates **gluconeogenesis** (making glucose from amino acids and glycerol).\n\n**Insulin** binds receptors on liver, muscle and fat cells; vesicles carrying **GLUT4** transporters move to the membrane, so more glucose enters; insulin also activates enzymes for **glycogenesis** (glucose → glycogen).\n\n**Testing for glucose:** test strips and biosensors use **glucose oxidase**, which turns glucose into gluconolactone and hydrogen peroxide; a second enzyme (peroxidase) makes the peroxide change the colour of a dye, or the biosensor gives a small electric current proportional to glucose concentration.\n\n**Homeostasis in plants:** in drought, roots and leaves make **abscisic acid (ABA)**. ABA binds receptors on **guard cells**, Ca²⁺ enters, ion channels open and **K⁺ leaves**; the water potential of the guard cells rises, water leaves by osmosis, the cells lose turgor and the **stomata close**, reducing water loss."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: how much water is reabsorbed?**\n\nFiltrate forms at 125 cm³ min⁻¹; urine forms at 1.0 cm³ min⁻¹.\nWater reabsorbed = (125 − 1.0) ÷ 125 × 100 = **99.2 %**.\n\n**Example 2: concentration of urea**\n\nUrea is 0.30 g dm⁻³ in plasma and 20 g dm⁻³ in urine. It is concentrated 20 ÷ 0.30 = **67 times**, because most of the water is reabsorbed while urea is not.\n\n**Example 3: explaining a glucose result**\n\nA person's urine tests positive for glucose. Normally all glucose is reabsorbed in the PCT by co-transporters. If blood glucose is very high (as in untreated diabetes), the filtrate contains more glucose than the **limited number of co-transporter proteins** can reabsorb, so the excess appears in the urine.\n\n**Example 4: a full negative feedback loop (temperature)**\n\nOn a hot afternoon in Port Louis, core temperature rises. **Thermoreceptors** in the hypothalamus detect this; nerve impulses go to effectors: **sweat glands** secrete more sweat (evaporation removes heat), **arterioles** to the skin dilate (more heat radiated), and erector muscles relax. Temperature falls back towards 37 °C, and the response is reduced."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying ADH \"makes the kidney reabsorb water\".** Be precise: ADH increases the permeability of the **collecting duct** by inserting **aquaporins**.\n- **Saying capillaries move.** In vasodilation, **arterioles** widen; capillaries do not move towards the skin.\n- **Confusing glycogen, glucagon and glycerol.** Glycogen = storage polysaccharide; glucagon = hormone; glycogenolysis = glycogen breakdown; gluconeogenesis = new glucose from non-carbohydrates.\n- **Saying insulin converts glucose to glycogen.** Insulin **stimulates enzymes** in cells that do this.\n- **Calling ultrafiltration \"active\".** It is driven by **blood pressure**; reabsorption in the PCT uses active transport.\n- **Leaving out the \"reduction of the response\"** when describing negative feedback."
      },
      {
        "title": "Exam tips",
        "body": "- Every homeostasis answer should name the **receptor, coordinator, effector and response**, and end with the return to the set point and the **switching off** of the response.\n- For kidney questions, link **structure to function**: microvilli → surface area; mitochondria → active transport; narrow efferent arteriole → high pressure.\n- Learn the cAMP cascade as a numbered list; examiners often ask for \"the role of cAMP\" or \"why the response is amplified\".\n- In data questions on urine or blood, quote values with units and compare them with normal ranges given in the question."
      }
    ],
    "facts": [
      {
        "name": "Negative feedback",
        "note": "A change triggers a response that reverses it, back to the set point."
      },
      {
        "name": "Insulin and glucagon",
        "note": "Insulin lowers blood glucose; glucagon raises it."
      },
      {
        "name": "Hypothalamus",
        "note": "Detects blood temperature and coordinates temperature control."
      },
      {
        "name": "Ultrafiltration",
        "note": "High pressure in the glomerulus forces small molecules through the endothelium, basement membrane and podocytes into the Bowman's capsule."
      },
      {
        "name": "Selective reabsorption",
        "note": "In the PCT: all glucose and amino acids (co-transport with Na⁺), most water and ions; microvilli and many mitochondria."
      },
      {
        "name": "ADH",
        "note": "Released by the posterior pituitary when blood water potential falls; adds aquaporins to collecting duct membranes."
      },
      {
        "name": "Second messenger",
        "note": "Glucagon → G protein → adenylyl cyclase → cAMP → protein kinase A → enzyme cascade → glycogenolysis."
      },
      {
        "name": "Abscisic acid",
        "note": "Plant stress hormone; in drought it makes guard cells lose K⁺ and water, closing stomata."
      }
    ],
    "quiz": [
      {
        "q": "Which hormone lowers blood glucose?",
        "options": [
          "Glucagon",
          "Adrenaline",
          "Insulin",
          "ADH"
        ],
        "answer": 2,
        "why": "Insulin promotes glucose uptake."
      },
      {
        "q": "Vasodilation in the skin helps to:",
        "options": [
          "keep warm",
          "lose heat",
          "store glucose",
          "make sweat"
        ],
        "answer": 1,
        "why": "More blood near the surface loses heat."
      },
      {
        "q": "ADH increases:",
        "options": [
          "sweating",
          "water reabsorption in the kidney",
          "insulin release",
          "heart rate"
        ],
        "answer": 1,
        "why": "It makes collecting ducts more permeable."
      },
      {
        "q": "Glycogen is stored mainly in the:",
        "options": [
          "brain",
          "liver and muscles",
          "kidney",
          "skin"
        ],
        "answer": 1,
        "why": "Liver and muscle cells store glycogen."
      },
      {
        "q": "Where does ultrafiltration take place?",
        "options": [
          "Between the glomerulus and the Bowman's capsule",
          "In the loop of Henle",
          "In the collecting duct",
          "In the ureter"
        ],
        "answer": 0,
        "why": "High blood pressure in the glomerulus forces filtrate into the capsule."
      },
      {
        "q": "How does ADH increase water reabsorption?",
        "options": [
          "It pumps Na⁺ out of the loop of Henle",
          "It causes aquaporins to be inserted into collecting duct cell membranes",
          "It raises blood pressure in the glomerulus",
          "It makes the liver produce more urea"
        ],
        "answer": 1,
        "why": "More aquaporins make the collecting duct more permeable to water."
      },
      {
        "q": "Which molecule acts as the second messenger when glucagon binds to a liver cell?",
        "options": [
          "Insulin",
          "ADP",
          "Cyclic AMP",
          "Glucose"
        ],
        "answer": 2,
        "why": "Adenylyl cyclase converts ATP to cAMP, which activates protein kinase A."
      },
      {
        "q": "Filtrate forms at 125 cm³ min⁻¹ and urine at 1.0 cm³ min⁻¹. What percentage of the filtrate's water is reabsorbed?",
        "options": [
          "0.8 %",
          "125 %",
          "12.4 %",
          "99.2 %"
        ],
        "answer": 3,
        "why": "(125 − 1) ÷ 125 × 100 = 99.2 %."
      },
      {
        "q": "How is glucose reabsorbed in the proximal convoluted tubule?",
        "options": [
          "By co-transport with Na⁺ ions",
          "By ultrafiltration",
          "By osmosis only",
          "By phagocytosis"
        ],
        "answer": 0,
        "why": "Na⁺ diffuses into the cells through co-transporters, carrying glucose with it."
      },
      {
        "q": "Why does abscisic acid make stomata close?",
        "options": [
          "It breaks down chlorophyll",
          "K⁺ leaves the guard cells, water follows by osmosis and the cells lose turgor",
          "It makes guard cells take in water",
          "It increases light absorption"
        ],
        "answer": 1,
        "why": "Loss of ions raises the guard cells' water potential, so water leaves and they become flaccid."
      }
    ],
    "written": {
      "prompt": "Describe and explain how blood glucose concentration is returned to normal after a meal rich in carbohydrates. Use the term negative feedback.",
      "outline": "Glucose rises after digestion/absorption; detected by β cells of islets of Langerhans; insulin secreted into blood; liver/muscle cells take up glucose (more channel proteins), convert to glycogen, respiration increases; level falls; insulin secretion decreases: negative feedback."
    },
    "cards": [
      [
        "Cells that release insulin",
        "β cells in the islets of Langerhans (pancreas)."
      ],
      [
        "Response to cold",
        "Shivering, vasoconstriction, hairs raised."
      ],
      [
        "Define homeostasis",
        "Keeping the internal environment within narrow limits."
      ],
      [
        "Why is the efferent arteriole narrower than the afferent?",
        "To keep blood pressure high in the glomerulus for ultrafiltration."
      ],
      [
        "Where are osmoreceptors?",
        "In the hypothalamus."
      ],
      [
        "Role of the loop of Henle",
        "Creates a low water potential in the medulla so water can be reabsorbed from the collecting duct."
      ],
      [
        "Why is a hormone signal amplified?",
        "Each step of the enzyme cascade activates many molecules."
      ],
      [
        "Enzyme used in glucose test strips",
        "Glucose oxidase (with peroxidase)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Describe how ultrafiltration happens in the kidney. (b) In one person, filtrate forms at 120 cm³ min⁻¹ and urine at 1.5 cm³ min⁻¹. Calculate the percentage of filtered water that is reabsorbed. (c) Explain why glucose may appear in the urine of a person with untreated diabetes.",
        "outline": "(a) Afferent arteriole wider than efferent, high hydrostatic pressure in glomerulus [1]; small molecules (water, glucose, urea, ions) forced through capillary endothelium, basement membrane (filter) and podocytes [1]; proteins and cells too large and stay in blood [1]. (b) (120 − 1.5) ÷ 120 × 100 = 98.75 % ≈ 98.8 % [1]. (c) Blood glucose very high, so filtrate contains more glucose than co-transporters in the PCT can reabsorb (carriers saturated) [1]."
      },
      {
        "prompt": "After running a race on a hot day, Anisha's blood water potential falls and her blood glucose concentration drops. (a) Describe how her body detects and corrects the fall in water potential. (b) Explain how glucagon brings about a rise in blood glucose, including the role of cAMP, and explain why the response is amplified. (c) Explain why both processes are examples of negative feedback.",
        "outline": "(a) Osmoreceptors in hypothalamus detect fall [1]; posterior pituitary releases more ADH [1]; ADH binds receptors on collecting duct cells, vesicles with aquaporins fuse with membrane [1]; more water reabsorbed by osmosis into blood (medulla low water potential); small volume of concentrated urine [1]. (b) α cells release glucagon; binds receptor on liver cells [1]; G protein activates adenylyl cyclase, ATP → cAMP [1]; cAMP activates protein kinase A, enzyme cascade activates glycogen phosphorylase; glycogenolysis, also gluconeogenesis [1]; each enzyme activates many molecules so a few hormone molecules release many glucose molecules [1]. (c) In each, the change is detected and the response reverses it, returning the value to the set point; as it returns, ADH/glucagon secretion is reduced [1]."
      }
    ]
  },
  {
    "id": "control-coordination",
    "grade": 13,
    "title": "Control and coordination",
    "summary": "How nerve impulses are generated and passed across synapses, how muscles contract, and how plants respond with electrical signals and hormones.",
    "sections": [
      {
        "title": "Nerve impulses and synapses",
        "body": "**Resting potential** (about **−70 mV**): the **Na⁺/K⁺ pump** moves 3 Na⁺ out for 2 K⁺ in, and the membrane is more permeable to K⁺, so the inside is negative.\n\n**Action potential:**\n1. A stimulus opens some Na⁺ channels; if the **threshold** is reached, many **voltage-gated Na⁺ channels** open: **depolarisation** to about +30 mV.\n2. Na⁺ channels close; **K⁺ channels open**, K⁺ leaves: **repolarisation**.\n3. Brief **hyperpolarisation**, then the resting potential is restored.\n\nThe **refractory period** ensures impulses travel **one way** and are separate. Action potentials are **all-or-nothing**: a stronger stimulus gives **more frequent** impulses, not bigger ones.\n\n**Myelinated neurones** conduct faster by **saltatory conduction**: the impulse jumps between **nodes of Ranvier**.\n\n**Cholinergic synapse:**\n- Impulse arrives → **Ca²⁺ channels open**, Ca²⁺ enters the presynaptic knob.\n- Vesicles release **acetylcholine** by exocytosis.\n- ACh binds receptors on the postsynaptic membrane → Na⁺ enters → new action potential.\n- **Acetylcholinesterase** breaks ACh down so the signal stops."
      },
      {
        "title": "Muscle contraction and plant responses",
        "body": "**Sliding filament model:** an action potential spreads along the muscle fibre and into **T-tubules**; the **sarcoplasmic reticulum releases Ca²⁺**. Ca²⁺ binds **troponin**, which moves **tropomyosin** to expose binding sites on **actin**. **Myosin heads** bind, pivot (power stroke) and detach using **ATP**. Actin slides past myosin; the **sarcomere shortens** (the I band and H zone get narrower; the A band stays the same).\n\n**Hormonal vs nervous control:**\n| Nervous | Hormonal |\n|---|---|\n| electrical impulses along neurones | chemicals in the blood |\n| very fast, short-lived | slower, longer-lasting |\n| precise target | can act on many tissues |\n\n**Plants** also coordinate responses:\n- The **Venus fly trap** closes when trigger hairs are touched twice in quick succession; action potentials cause rapid changes in cell turgor.\n- **Auxin (IAA)** promotes cell elongation by stimulating proton pumps; H⁺ acidifies the cell wall, activating **expansins** that loosen it.\n- **Gibberellin** triggers seed germination: it leads to **amylase** production, which breaks down starch in the endosperm into sugars for the embryo. Gibberellin also causes stem elongation."
      },
      {
        "title": "Receptors, neurones and synapses at work",
        "body": "**Sensory receptors are transducers**: they convert the energy of a stimulus into electrical energy. In a **chemoreceptor** of a taste bud, Na⁺ ions from salty food enter the receptor cell through channels, **depolarising** it. This **receptor (generator) potential** is **graded**: a stronger stimulus gives a bigger depolarisation. If it reaches the **threshold**, an action potential is set off in the sensory neurone. A stronger stimulus gives a **higher frequency** of action potentials.\n\n**Three types of neurone** in a reflex arc:\n- **sensory neurone**: from receptor to the central nervous system, cell body in a ganglion just outside the spinal cord;\n- **relay (intermediate) neurone**: inside the CNS, links sensory and motor neurones;\n- **motor neurone**: from the CNS to an effector (muscle or gland), cell body inside the CNS.\n\n**Speed of conduction** increases with:\n- **myelination** (saltatory conduction between nodes of Ranvier),\n- **larger axon diameter** (less resistance to ion flow inside the axon),\n- **higher temperature** (faster diffusion of ions), up to a point.\n\n**Roles of synapses:**\n- make impulses travel in **one direction** only (receptors are only on the postsynaptic side);\n- allow **integration**: several presynaptic neurones can converge on one postsynaptic neurone; their effects add up (**summation**) to reach threshold;\n- **filter out** weak, low-level stimuli;\n- allow one neurone to send signals to many others.\n\nThe **neuromuscular junction** is a synapse between a motor neurone and a muscle fibre; ACh released there depolarises the **motor end plate** and an action potential spreads through the fibre and T-tubules."
      },
      {
        "title": "Hormonal control of the menstrual cycle",
        "body": "The human menstrual cycle (about 28 days) is controlled by four hormones:\n\n| Hormone | Made by | Main effects |\n|---|---|---|\n| **FSH** | anterior pituitary | stimulates a **follicle** to develop in the ovary; follicle secretes oestrogen |\n| **oestrogen** | developing follicle | repairs and thickens the **endometrium** (uterus lining); at high levels stimulates the **LH surge** |\n| **LH** | anterior pituitary | the LH surge triggers **ovulation** (about day 14) and turns the empty follicle into the **corpus luteum** |\n| **progesterone** | corpus luteum | maintains the thick endometrium; **inhibits FSH and LH** (negative feedback) |\n\nIf no fertilisation occurs, the corpus luteum breaks down, progesterone falls, the endometrium is shed (**menstruation**), and the fall in progesterone allows FSH to rise again, starting a new cycle.\n\n**The combined contraceptive pill** contains synthetic oestrogen and progesterone. They **inhibit the secretion of FSH and LH** from the anterior pituitary (negative feedback), so **no follicle develops and no ovulation occurs**. It also thickens cervical mucus. The **morning-after pill** works mainly by delaying ovulation."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: speed of conduction**\n\nAn impulse travels 1.2 m from spinal cord to foot in 0.020 s. Speed = 1.2 ÷ 0.020 = **60 m s⁻¹**. A similar unmyelinated axon might conduct at about 1 m s⁻¹, so the journey would take over a second.\n\n**Example 2: reading an action potential trace**\n\nThe trace starts at −70 mV, rises to +30 mV at 1.0 ms, falls to −80 mV at 2.5 ms and is back at −70 mV at 4.0 ms.\n- 0–1.0 ms: **depolarisation**, voltage-gated Na⁺ channels open, Na⁺ diffuses in.\n- 1.0–2.5 ms: **repolarisation**, Na⁺ channels close, K⁺ channels open, K⁺ diffuses out.\n- around 2.5 ms: **hyperpolarisation**, K⁺ channels slow to close.\n- The whole event lasts about 4 ms, so the maximum frequency is limited by the **refractory period**.\n\n**Example 3: a drug at the synapse**\n\nCurare blocks ACh receptors on the motor end plate. ACh is still released, but cannot bind, so Na⁺ channels do not open and the muscle membrane is **not depolarised**. The muscle stays relaxed: **paralysis**. Compare organophosphates, which stop ACh being broken down and cause continuous contraction.\n\n**Example 4: sarcomere measurements**\n\nA relaxed sarcomere is 2.4 µm long and its A band is 1.6 µm. Total I band width = 2.4 − 1.6 = 0.8 µm (0.4 µm at each end). When it contracts to 2.0 µm, the A band stays 1.6 µm, so the I band falls to **0.4 µm** in total, and the H zone also narrows. This fits the sliding filament model: the filaments do not shorten; they slide past each other."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying the impulse \"travels across the synapse\".** A chemical neurotransmitter diffuses across; a new action potential starts in the postsynaptic neurone.\n- **Saying sodium \"flows out\" during depolarisation.** Na⁺ diffuses **in**; K⁺ diffuses **out** during repolarisation.\n- **Saying stronger stimuli give bigger action potentials.** Action potentials are all-or-nothing; strength is coded by **frequency**.\n- **Saying the filaments shorten.** Actin slides over myosin; the A band (myosin length) stays the same.\n- **Mixing up FSH and LH.** FSH: follicle growth. LH: ovulation and corpus luteum.\n- **Forgetting the role of ATP** in muscle: it is needed for the myosin head to **detach** from actin and to re-cock, and for pumping Ca²⁺ back into the sarcoplasmic reticulum."
      },
      {
        "title": "Exam tips",
        "body": "- For synapse questions, follow the sequence: **arrival → Ca²⁺ in → vesicles fuse → exocytosis → diffusion → binding → Na⁺ in → depolarisation → breakdown/reuptake**.\n- Use exact names: \"voltage-gated channels\", \"acetylcholinesterase\", \"troponin\", \"tropomyosin\", \"sarcoplasmic reticulum\".\n- In hormone graphs, link each peak to its cause and effect (\"the LH peak on day 13 triggers ovulation on day 14\").\n- When comparing nervous and hormonal control, give **paired** points (speed, duration, how transmitted, target)."
      }
    ],
    "facts": [
      {
        "name": "Resting potential",
        "note": "About −70 mV; maintained by the Na⁺/K⁺ pump and greater membrane permeability to K⁺."
      },
      {
        "name": "Action potential",
        "note": "Na⁺ in (depolarisation), K⁺ out (repolarisation); all-or-nothing; refractory period gives one-way travel."
      },
      {
        "name": "Cholinergic synapse",
        "note": "Ca²⁺ entry triggers acetylcholine release; ACh binds receptors; acetylcholinesterase removes it."
      },
      {
        "name": "Sliding filament",
        "note": "Ca²⁺ binds troponin, tropomyosin moves, myosin heads bind actin and pull it using ATP."
      },
      {
        "name": "Gibberellin",
        "note": "Stimulates amylase production in germinating seeds and stem elongation."
      },
      {
        "name": "Generator potential",
        "note": "Graded depolarisation of a receptor cell; if it reaches threshold an action potential follows."
      },
      {
        "name": "Speed of conduction",
        "note": "Faster with myelination, larger axon diameter and higher temperature."
      },
      {
        "name": "Menstrual cycle hormones",
        "note": "FSH: follicle growth; oestrogen: thickens endometrium and triggers LH surge; LH: ovulation; progesterone: maintains endometrium, inhibits FSH and LH."
      },
      {
        "name": "Contraceptive pill",
        "note": "Synthetic oestrogen and progesterone inhibit FSH and LH secretion, preventing follicle development and ovulation."
      }
    ],
    "quiz": [
      {
        "q": "Which ion floods into the axon during depolarisation?",
        "options": [
          "K⁺",
          "Ca²⁺",
          "Na⁺",
          "Cl⁻"
        ],
        "answer": 2,
        "why": "Voltage-gated Na⁺ channels open and Na⁺ diffuses in."
      },
      {
        "q": "An impulse travels 0.60 m along an axon in 0.010 s. What is its speed?",
        "options": [
          "6.0 m s⁻¹",
          "60 m s⁻¹",
          "0.006 m s⁻¹",
          "600 m s⁻¹"
        ],
        "answer": 1,
        "why": "Speed = 0.60 ÷ 0.010 = 60 m s⁻¹."
      },
      {
        "q": "What triggers the release of acetylcholine from the presynaptic knob?",
        "options": [
          "Entry of calcium ions",
          "Exit of sodium ions",
          "Breakdown by acetylcholinesterase",
          "Binding of ATP to myosin"
        ],
        "answer": 0,
        "why": "Ca²⁺ entering the knob causes vesicles to fuse with the membrane."
      },
      {
        "q": "During muscle contraction, which band stays the same length?",
        "options": [
          "I band",
          "H zone",
          "Sarcomere",
          "A band"
        ],
        "answer": 3,
        "why": "The A band is the length of the myosin filaments, which do not shorten."
      },
      {
        "q": "How does a myelin sheath speed up conduction?",
        "options": [
          "It slows ion movement so the impulse is stronger",
          "It lets Na⁺ enter all along the axon",
          "It allows saltatory conduction, with depolarisation only at the nodes of Ranvier",
          "It makes impulses travel in both directions"
        ],
        "answer": 2,
        "why": "Depolarisation can only happen at the gaps between myelin, so the impulse jumps from node to node."
      },
      {
        "q": "Which hormone triggers ovulation?",
        "options": [
          "FSH",
          "Oestrogen",
          "Progesterone",
          "LH"
        ],
        "answer": 3,
        "why": "A surge of LH from the anterior pituitary causes the follicle to release the egg."
      },
      {
        "q": "Curare blocks acetylcholine receptors at the neuromuscular junction. What is the effect?",
        "options": [
          "The muscle membrane cannot depolarise, so the muscle is paralysed in a relaxed state",
          "The muscle contracts continuously",
          "More acetylcholine is broken down",
          "Calcium cannot enter the presynaptic knob"
        ],
        "answer": 0,
        "why": "Without ACh binding, Na⁺ channels on the motor end plate stay closed."
      },
      {
        "q": "A sarcomere shortens from 2.4 µm to 2.0 µm; its A band is 1.6 µm. What is the total I band width after contraction?",
        "options": [
          "0.8 µm",
          "0.4 µm",
          "1.6 µm",
          "2.0 µm"
        ],
        "answer": 1,
        "why": "I band = sarcomere − A band = 2.0 − 1.6 = 0.4 µm."
      },
      {
        "q": "How does the combined contraceptive pill mainly prevent pregnancy?",
        "options": [
          "It kills sperm",
          "It increases FSH release",
          "It inhibits FSH and LH release, so no follicle develops and no ovulation occurs",
          "It removes the endometrium"
        ],
        "answer": 2,
        "why": "Synthetic hormones act by negative feedback on the anterior pituitary."
      },
      {
        "q": "What is a generator potential?",
        "options": [
          "An action potential in a motor neurone",
          "The resting potential of an axon",
          "A wave of muscle contraction",
          "A graded depolarisation of a receptor cell"
        ],
        "answer": 3,
        "why": "Its size depends on stimulus strength; it triggers an action potential if it reaches threshold."
      }
    ],
    "written": {
      "prompt": "(a) Describe how an impulse is passed across a cholinergic synapse. (b) Organophosphate insecticides inhibit acetylcholinesterase. Suggest and explain their effect on muscles of an insect. (c) Explain why myelinated neurones conduct impulses faster than unmyelinated ones.",
      "outline": "(a) Action potential reaches presynaptic knob; voltage-gated Ca²⁺ channels open, Ca²⁺ diffuses in; vesicles move and fuse with membrane; ACh released by exocytosis, diffuses across cleft; binds receptors on postsynaptic membrane; Na⁺ channels open, depolarisation; ACh broken down by acetylcholinesterase, products reabsorbed. (b) ACh not broken down, stays bound; postsynaptic membrane repeatedly depolarised; muscles contract continuously / cannot relax (paralysis). (c) Myelin insulates; depolarisation only at nodes of Ranvier; impulse jumps node to node (saltatory conduction), fewer depolarisations needed."
    },
    "cards": [
      [
        "Resting potential value",
        "About −70 mV."
      ],
      [
        "What does the refractory period do?",
        "Makes impulses one-way and separate."
      ],
      [
        "Role of Ca²⁺ in muscle",
        "Binds troponin, moving tropomyosin to expose actin binding sites."
      ],
      [
        "Gibberellin in seeds",
        "Switches on amylase production to break down starch."
      ],
      [
        "Three factors that increase speed of conduction",
        "Myelination, larger axon diameter, higher temperature."
      ],
      [
        "What does summation at a synapse mean?",
        "Effects of several impulses add together to reach threshold."
      ],
      [
        "Source and effect of progesterone",
        "Corpus luteum; maintains endometrium, inhibits FSH and LH."
      ],
      [
        "How is stimulus strength coded in a neurone?",
        "By the frequency of action potentials."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the three types of neurone in a reflex arc and give the function of each. (b) An impulse travels 0.90 m in 0.015 s. Calculate its speed. (c) State two features of a neurone that would make it conduct impulses faster.",
        "outline": "(a) Sensory: carries impulses from receptor to CNS [1]; relay: connects sensory to motor within the CNS [1]; motor: carries impulses from CNS to effector [1]. (b) 0.90 ÷ 0.015 = 60 m s⁻¹ [1]. (c) Any two: myelin sheath (saltatory conduction); larger diameter axon; higher temperature [1]."
      },
      {
        "prompt": "(a) Describe the roles of FSH, LH, oestrogen and progesterone in controlling the menstrual cycle, and explain how the combined pill prevents ovulation. (b) Explain how a muscle fibre contracts after an action potential arrives at the neuromuscular junction, including the roles of calcium ions and ATP. (c) Suggest why muscles cannot relax properly if ATP runs out.",
        "outline": "(a) FSH stimulates follicle development [1]; follicle secretes oestrogen, which thickens endometrium and (at high level) stimulates LH surge [1]; LH causes ovulation and corpus luteum formation [1]; progesterone maintains endometrium and inhibits FSH/LH [1]; pill's synthetic hormones inhibit FSH/LH secretion so no follicle matures, no ovulation [1]. (b) ACh depolarises motor end plate; action potential spreads along sarcolemma and T-tubules [1]; sarcoplasmic reticulum releases Ca²⁺ [1]; Ca²⁺ binds troponin, tropomyosin moves exposing binding sites on actin [1]; myosin heads bind, power stroke pulls actin towards centre [1]; ATP hydrolysed to detach and re-cock heads; cycle repeats; sarcomere shortens [1]. (c) Without ATP myosin heads cannot detach from actin, and Ca²⁺ cannot be pumped back into the sarcoplasmic reticulum, so the muscle stays contracted/rigid [1]."
      }
    ]
  },
  {
    "id": "inherited-change",
    "grade": 13,
    "title": "Inherited change",
    "summary": "How meiosis creates variation, and how to solve monohybrid, dihybrid, sex-linked, codominance and epistasis crosses.",
    "sections": [
      {
        "title": "Meiosis and variation",
        "body": "**Meiosis** makes **haploid** gametes from a diploid cell in two divisions. It produces genetic variation by:\n- **Crossing over** (prophase I): non-sister chromatids of homologous chromosomes exchange sections at **chiasmata**, giving new combinations of alleles.\n- **Independent assortment** (metaphase I): each homologous pair lines up independently, so a human can make 2²³ combinations of chromosomes.\n- **Random fertilisation**: any gamete can fuse with any other.\n\n**Key terms:**\n| Term | Meaning |\n|---|---|\n| gene | length of DNA coding for a polypeptide |\n| allele | an alternative form of a gene |\n| homozygous | two identical alleles (AA or aa) |\n| heterozygous | two different alleles (Aa) |\n| dominant | expressed in the heterozygote |\n| codominant | both alleles expressed (e.g. Iᴬ Iᴮ gives blood group AB) |\n\n**Test cross:** cross the organism showing the dominant phenotype with a **homozygous recessive**. All dominant offspring → parent was AA; about half recessive → parent was Aa."
      },
      {
        "title": "Genetic crosses",
        "body": "**Dihybrid cross:** two genes on **different chromosomes**. AaBb × AaBb gives the ratio **9 : 3 : 3 : 1**. A test cross AaBb × aabb gives **1 : 1 : 1 : 1**.\n\n**Linkage:** if two genes are on the **same chromosome**, they tend to be inherited together, so the parental combinations appear more often than expected; recombinants come from crossing over.\n\n**Sex linkage:** genes on the X chromosome. Haemophilia: Xᴴ normal, Xʰ affected.\n\nCarrier mother XᴴXʰ × normal father XᴴY:\n| | Xᴴ | Y |\n|---|---|---|\n| **Xᴴ** | XᴴXᴴ | XᴴY |\n| **Xʰ** | XᴴXʰ | XʰY |\n\nEach child has a 1 in 4 chance of being an affected son; **half of the sons** are affected and half of the daughters are carriers.\n\n**Epistasis:** one gene affects the expression of another. In some animals, a recessive pair at one gene (ee) prevents any pigment, whatever alleles are at the colour gene, changing the 9 : 3 : 3 : 1 ratio to 9 : 3 : 4.\n\n**Gene control:** genes can be switched on or off, e.g. the **lac operon** in bacteria and **transcription factors** in eukaryotes."
      },
      {
        "title": "Meiosis stage by stage",
        "body": "Meiosis has **two divisions**: meiosis I separates **homologous chromosomes** (a reduction division, 2n → n); meiosis II separates **sister chromatids**.\n\n| Stage | Key events |\n|---|---|\n| **prophase I** | chromosomes condense; homologues pair to form **bivalents**; **crossing over** at chiasmata; nuclear envelope breaks down; spindle forms |\n| **metaphase I** | bivalents line up on the equator; orientation of each pair is random (**independent assortment**) |\n| **anaphase I** | **homologous chromosomes** pulled to opposite poles |\n| **telophase I** | two haploid nuclei form; cytokinesis |\n| **prophase II / metaphase II** | new spindles; chromosomes line up individually; chromatids (different after crossing over) assort independently again |\n| **anaphase II** | **sister chromatids** separate |\n| **telophase II** | four haploid nuclei, all genetically different |\n\n**Why halving matters:** fertilisation of two haploid gametes restores the diploid number, keeping the chromosome number constant from generation to generation.\n\n**Mutation** is the original source of new alleles:\n- **gene mutations**: substitution, deletion or insertion of bases. A **substitution** may be silent (same amino acid), missense (one amino acid changes) or nonsense (a stop codon). Insertions and deletions cause a **frameshift**, usually with severe effects.\n- Examples: **sickle cell anaemia** (one base substitution in the β-globin gene: glutamic acid → valine; Hbˢ forms fibres at low oxygen); **albinism** (a faulty tyrosinase enzyme, so no melanin); **Huntington's disease** (a dominant allele with an expanded repeated sequence).\n\n**Gene control:**\n- **Prokaryotes, the lac operon**: structural genes for lactose-using enzymes share a promoter and an operator. With no lactose, a **repressor protein** binds the operator and blocks RNA polymerase. When lactose is present, it binds the repressor, changing its shape so it leaves the operator; the genes are **transcribed**.\n- **Eukaryotes, transcription factors**: proteins that bind DNA near a gene and switch transcription on or off. In germinating cereal seeds, **gibberellin** causes breakdown of **DELLA proteins**, freeing a transcription factor so that the **amylase** gene is transcribed."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a dihybrid cross set out in full**\n\nIn a plant, tall (T) is dominant to dwarf (t) and purple flowers (P) to white (p). Two TtPp plants are crossed.\n- Parental genotypes: TtPp × TtPp\n- Gametes (each parent): **TP, Tp, tP, tp** (from independent assortment)\n- A 4 × 4 Punnett square gives 16 combinations.\n- Phenotypes: **9 tall purple : 3 tall white : 3 dwarf purple : 1 dwarf white**.\n- Probability of a dwarf white plant (ttpp) = **1/16**.\n\n**Example 2: spotting linkage**\n\nA test cross AaBb × aabb gives 45 AB, 44 ab, 6 Ab and 5 aB (total 100). Expected for unlinked genes: 25 of each. The parental types (AB, ab) are far too common, so the genes are **linked** on the same chromosome. The 11 recombinants (Ab, aB) arose from **crossing over** in prophase I.\n\n**Example 3: sex linkage**\n\nRed–green colour blindness is X-linked recessive (Xᴮ normal, Xᵇ colour blind). A colour-blind man (XᵇY) and a woman who is homozygous normal (XᴮXᴮ):\n- Daughters: all **XᴮXᵇ** (carriers, normal vision).\n- Sons: all **XᴮY** (normal), because a son gets his X from his mother.\n\n**Example 4: number of gamete types**\n\nAn organism heterozygous for three unlinked genes (AaBbCc) can make 2³ = **8** genetically different gametes. In humans, with 23 pairs, independent assortment alone gives 2²³ ≈ 8.4 million combinations, before crossing over is counted."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to show gametes** in a genetic diagram, or circling them incorrectly. Examiners give a mark for gametes.\n- **Writing alleles with confusing letters** such as S/s or C/c, which look alike when handwritten. Choose clearly different upper and lower case letters, and give a key.\n- **Putting alleles on the Y chromosome** in sex-linked crosses. Write XᴴY, not XᴴYʰ.\n- **Saying crossing over happens between sister chromatids.** It is between **non-sister chromatids** of homologous chromosomes.\n- **Treating ratios as exact.** A 9 : 3 : 3 : 1 ratio is a probability; small samples vary (test with chi-squared).\n- **Confusing gene and allele**: \"the allele for tall stems\", not \"the gene for tall stems\"."
      },
      {
        "title": "Exam tips",
        "body": "- Set out every cross in the same order: **parental phenotypes → parental genotypes → gametes → offspring genotypes (Punnett square) → offspring phenotypes → ratio**.\n- In explanation questions on variation, link each process to its **stage**: crossing over (prophase I), independent assortment (metaphase I and II), random fertilisation.\n- For gene control, use the words **repressor, operator, promoter, RNA polymerase, transcription**.\n- When a ratio is unexpected, think of **linkage** (too many parental types), **epistasis** (9 : 3 : 4, 12 : 3 : 1, 9 : 7) or **lethal alleles** (2 : 1)."
      }
    ],
    "facts": [
      {
        "name": "Sources of variation in meiosis",
        "note": "Crossing over in prophase I, independent assortment in metaphase I, and random fertilisation."
      },
      {
        "name": "Dihybrid ratios",
        "note": "AaBb × AaBb gives 9 : 3 : 3 : 1; AaBb × aabb gives 1 : 1 : 1 : 1 (unlinked genes)."
      },
      {
        "name": "Sex linkage",
        "note": "Genes on the X chromosome; males have one X, so a single recessive allele is expressed."
      },
      {
        "name": "Codominance",
        "note": "Both alleles are expressed in the heterozygote, e.g. blood group AB."
      },
      {
        "name": "Test cross",
        "note": "Cross with a homozygous recessive to find whether a dominant phenotype is homozygous or heterozygous."
      },
      {
        "name": "Meiosis I and II",
        "note": "Meiosis I separates homologous chromosomes (reduction division); meiosis II separates sister chromatids."
      },
      {
        "name": "Lac operon",
        "note": "Repressor binds the operator without lactose; lactose binds the repressor, releasing it, so the structural genes are transcribed."
      },
      {
        "name": "Sickle cell mutation",
        "note": "A single base substitution in the β-globin gene changes glutamic acid to valine."
      },
      {
        "name": "Linkage",
        "note": "Genes on the same chromosome; parental combinations more frequent than expected; recombinants come from crossing over."
      }
    ],
    "quiz": [
      {
        "q": "In which stage of meiosis does crossing over occur?",
        "options": [
          "Metaphase I",
          "Anaphase II",
          "Telophase I",
          "Prophase I"
        ],
        "answer": 3,
        "why": "Homologous chromosomes pair up and exchange sections during prophase I."
      },
      {
        "q": "What ratio is expected from AaBb × aabb (genes unlinked)?",
        "options": [
          "9 : 3 : 3 : 1",
          "1 : 1 : 1 : 1",
          "3 : 1",
          "1 : 2 : 1"
        ],
        "answer": 1,
        "why": "AaBb makes four gamete types in equal numbers; aabb gives only ab."
      },
      {
        "q": "A carrier woman (XᴴXʰ) and an unaffected man have a son. What is the chance he has haemophilia?",
        "options": [
          "1/2",
          "1/4",
          "0",
          "1"
        ],
        "answer": 0,
        "why": "Sons get Y from the father and either Xᴴ or Xʰ from the mother: 1 in 2."
      },
      {
        "q": "A dihybrid cross gives 9 : 3 : 4 instead of 9 : 3 : 3 : 1. This suggests:",
        "options": [
          "sex linkage",
          "codominance",
          "epistasis",
          "mutation"
        ],
        "answer": 2,
        "why": "One gene masking the expression of another merges two classes into one."
      },
      {
        "q": "In which stage of meiosis do homologous chromosomes separate?",
        "options": [
          "Anaphase I",
          "Anaphase II",
          "Prophase I",
          "Telophase II"
        ],
        "answer": 0,
        "why": "Meiosis I is the reduction division: homologues go to opposite poles in anaphase I."
      },
      {
        "q": "A single base substitution in the β-globin gene changes glutamic acid to valine. Which condition results?",
        "options": [
          "Haemophilia",
          "Sickle cell anaemia",
          "Albinism",
          "Huntington's disease"
        ],
        "answer": 1,
        "why": "Haemoglobin S forms long fibres at low oxygen, distorting red cells."
      },
      {
        "q": "In the lac operon, what happens when lactose is present?",
        "options": [
          "The repressor binds more tightly to the operator",
          "RNA polymerase is destroyed",
          "Lactose binds the repressor, so RNA polymerase can transcribe the genes",
          "The structural genes are deleted"
        ],
        "answer": 2,
        "why": "The repressor changes shape and leaves the operator, so transcription can occur."
      },
      {
        "q": "AaBb × AaBb (unlinked genes). What is the probability of an aabb offspring?",
        "options": [
          "1/4",
          "3/16",
          "9/16",
          "1/16"
        ],
        "answer": 3,
        "why": "¼ (aa) × ¼ (bb) = 1/16."
      },
      {
        "q": "A colour-blind man (XᵇY) has children with a homozygous normal woman. What proportion of daughters are carriers?",
        "options": [
          "100 %",
          "50 %",
          "25 %",
          "0 %"
        ],
        "answer": 0,
        "why": "Every daughter receives the father's Xᵇ and a normal X from her mother."
      },
      {
        "q": "How many genetically different gametes can be made by AaBbCc (unlinked genes)?",
        "options": [
          "6",
          "8",
          "3",
          "9"
        ],
        "answer": 1,
        "why": "2³ = 8 combinations."
      }
    ],
    "written": {
      "prompt": "Priya has blood group A and her husband Ravi has blood group B. Their first child has blood group O. (a) Using the alleles Iᴬ, Iᴮ and Iᴼ, give the genotypes of Priya, Ravi and the child. (b) Draw a genetic diagram to show the possible blood groups of their future children and the probability of each. (c) Explain why blood group AB shows codominance.",
      "outline": "(a) Priya IᴬIᴼ, Ravi IᴮIᴼ, child IᴼIᴼ (each parent must carry Iᴼ). (b) Gametes Iᴬ, Iᴼ and Iᴮ, Iᴼ; Punnett square: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), IᴼIᴼ (O); each 1/4 (25 %). (c) In IᴬIᴮ both alleles are expressed: red cells carry both A and B antigens; neither is dominant."
    },
    "cards": [
      [
        "Two ways meiosis creates variation",
        "Crossing over and independent assortment."
      ],
      [
        "Dihybrid ratio for two heterozygotes",
        "9 : 3 : 3 : 1"
      ],
      [
        "Why are sex-linked conditions more common in males?",
        "Males have one X, so one recessive allele is enough."
      ],
      [
        "Epistasis",
        "One gene affects the expression of another gene."
      ],
      [
        "What happens in anaphase II?",
        "Sister chromatids separate."
      ],
      [
        "Effect of a frameshift mutation",
        "Changes every codon after the insertion/deletion, usually giving a non-functional protein."
      ],
      [
        "Role of the repressor in the lac operon",
        "Binds the operator to block transcription when lactose is absent."
      ],
      [
        "Sign of linkage in a test cross",
        "Too many parental types and few recombinants."
      ]
    ],
    "practice": [
      {
        "prompt": "In a plant, red flowers (R) are dominant to white (r). (a) Describe how a test cross would show whether a red-flowered plant is RR or Rr, giving the expected results. (b) Name two processes in meiosis that produce genetic variation and the stage of each.",
        "outline": "(a) Cross with a white (rr) plant [1]; if all offspring red, parent RR [1]; if about half red and half white (1 : 1), parent Rr [1]. (b) Crossing over in prophase I [1]; independent assortment of homologous chromosomes in metaphase I (or of chromatids in metaphase II) [1]."
      },
      {
        "prompt": "In fruit flies, grey body (G) is dominant to black (g) and long wings (L) to vestigial (l). A fly heterozygous for both genes is crossed with a black, vestigial fly. Offspring: 392 grey long, 380 black vestigial, 64 grey vestigial, 64 black long. (a) Write the genotypes of the parents and the expected ratio if the genes were unlinked. (b) Use the results to explain whether the genes are linked, and account for the grey vestigial and black long flies. (c) Calculate the percentage of recombinant offspring. (d) Explain how a transcription factor can control whether a gene is expressed in a eukaryotic cell.",
        "outline": "(a) GgLl × ggll [1]; expected 1 : 1 : 1 : 1 [1]. (b) Parental combinations (grey long, black vestigial) far more common than expected, so genes are linked on the same chromosome [1]; GL and gl alleles inherited together [1]; recombinants (grey vestigial, black long) formed by crossing over between non-sister chromatids in prophase I [1]. (c) (64 + 64) ÷ 900 × 100 = 14.2 % [1]. (d) Transcription factor is a protein that binds to a specific DNA sequence (promoter region) [1]; it helps or prevents RNA polymerase binding, switching transcription on or off [1]; e.g. gibberellin causes DELLA breakdown freeing a factor that switches on the amylase gene [1]."
      }
    ]
  },
  {
    "id": "selection-evolution",
    "grade": 13,
    "title": "Selection and evolution",
    "summary": "Continuous and discontinuous variation, natural and artificial selection, the Hardy–Weinberg principle and how new species form.",
    "sections": [
      {
        "title": "Variation and natural selection",
        "body": "**Discontinuous variation:** distinct categories, usually one or two genes, little environmental effect (blood groups). **Continuous variation:** a range of values, **many genes (polygenes)** plus the environment (height, leaf length).\n\n**Natural selection:**\n1. Populations show **variation**, partly caused by mutation.\n2. More offspring are produced than can survive: **competition**.\n3. Individuals with **advantageous alleles** are more likely to survive and **reproduce**.\n4. They pass these alleles on; the **allele frequency** rises over generations.\n\n**Types of selection:**\n| Type | Favours | Example |\n|---|---|---|\n| stabilising | the average | human birth mass |\n| directional | one extreme | antibiotic resistance in bacteria |\n| disruptive | both extremes | two beak sizes for two seed sizes |\n\n**Antibiotic resistance:** a random mutation gives resistance; the antibiotic kills the others; resistant bacteria multiply and can pass the gene on plasmids. Finishing a course and avoiding unnecessary antibiotics slows this.\n\n**Genetic drift** in a small population can change allele frequencies by chance, as on isolated islands."
      },
      {
        "title": "Hardy–Weinberg, artificial selection and speciation",
        "body": "**Hardy–Weinberg equations** (two alleles, frequencies p and q):\n\n**p + q = 1**  and  **p² + 2pq + q² = 1**\n\nwhere p² = homozygous dominant, 2pq = heterozygous, q² = homozygous recessive.\n\n**Worked example:** 4 % of a population show a recessive condition. q² = 0.04, so q = 0.2 and p = 0.8. Carriers: 2pq = 2 × 0.8 × 0.2 = **0.32 (32 %)**.\n\nThe principle assumes a large population, random mating, and no selection, mutation or migration.\n\n**Artificial selection:** people choose parents with desired features. Sugar cane breeders in Mauritius cross and select varieties for high sugar content and disease resistance; crops like modern maize and wheat have been bred in the same way.\n\n**Speciation:** a new species forms when populations become **reproductively isolated**:\n- **Allopatric:** a geographical barrier (sea, mountain) separates them; different selection pressures act; eventually they cannot interbreed.\n- **Sympatric:** in the same place, by behaviour, timing or **polyploidy** in plants.\n\nIsland species, like the dodo of Mauritius, often evolved without ground predators, which made them vulnerable when new animals arrived."
      },
      {
        "title": "Selection in action and evidence for evolution",
        "body": "**Selection pressures** are environmental factors that change the chances of survival: predation, disease, competition, climate, antibiotics, pesticides.\n\n**Sickle cell and malaria: heterozygote advantage.**\n- HbᴬHbᴬ: normal haemoglobin, but at risk of severe malaria.\n- HbᴬHbˢ: **sickle cell trait**, mild symptoms, and **more resistant to malaria**.\n- HbˢHbˢ: sickle cell anaemia, often fatal without treatment.\nIn regions where malaria is common, heterozygotes survive best, so **both alleles stay in the population** (balanced polymorphism). Where there is no malaria, the Hbˢ allele is selected against.\n\n**Chance effects in small populations:**\n- **Genetic drift**: allele frequencies change by chance from one generation to the next; strongest in small populations.\n- **Founder effect**: a few individuals start a new population (for example on an island) carrying only part of the original gene pool, so some alleles are rare or missing and others unusually common.\n- **Bottleneck**: a population is drastically reduced (by disaster or hunting), losing genetic diversity even if numbers later recover. The Mauritius kestrel passed through such a bottleneck.\n\n**Molecular evidence for evolution:** comparing **DNA base sequences**, **mitochondrial DNA**, or the **amino acid sequences** of common proteins such as cytochrome c. The fewer the differences, the more recently two species shared a common ancestor. Mitochondrial DNA is inherited through the mother only and mutates at a fairly steady rate, so it is used to trace human migration."
      },
      {
        "title": "Artificial selection and breeding",
        "body": "In **artificial selection** humans, not the environment, decide which individuals breed.\n\n**Dairy cattle:** cows with high milk yield are chosen; because bulls do not produce milk, a bull is chosen on the **milk yield of its mother and daughters (progeny testing)**. Semen from the best bulls is used by artificial insemination to breed from many cows.\n\n**Disease resistance in wheat:** a variety with high yield is crossed with one that resists a fungal disease; offspring with both features are selected for many generations.\n\n**Inbreeding and hybridisation in maize:**\n- **Inbreeding** (self-pollination over generations) makes plants **homozygous** and uniform, but they become weak (**inbreeding depression**) as harmful recessive alleles are expressed.\n- Crossing two different inbred lines gives **F1 hybrids** that are heterozygous, vigorous (**hybrid vigour**) and **uniform**, so they all ripen together and suit machine harvesting. Farmers must buy new hybrid seed each year, because the next generation is variable.\n\n**Sugar cane breeding:** sugar cane is propagated from stem cuttings, so a selected plant can be copied as a clone. Breeders cross different parent plants, grow thousands of seedlings, and select the few that combine high sugar content, disease resistance and suitability for local soils and rainfall.\n\n**Problems:** artificial selection **reduces genetic diversity**, which can make a crop more vulnerable to a new disease, and can cause welfare problems in animals bred for extreme traits."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Hardy–Weinberg from genotype counts**\n\nA sample of 1000 has 360 AA, 480 Aa and 160 aa.\n- Number of A alleles = 2(360) + 480 = 1200; a alleles = 2(160) + 480 = 800; total 2000.\n- p = 1200 ÷ 2000 = **0.6**; q = 800 ÷ 2000 = **0.4**.\n- Expected from Hardy–Weinberg: p² = 0.36 (360), 2pq = 0.48 (480), q² = 0.16 (160). The observed numbers match, so the population appears to be in equilibrium (no selection acting on this gene).\n\n**Example 2: carriers from the recessive phenotype**\n\n1 in 2500 newborns in a population has a recessive condition. q² = 1/2500 = 0.0004, so q = 0.02 and p = 0.98. Carriers: 2pq = 2 × 0.98 × 0.02 = **0.039**, about **1 in 26** people.\n\n**Example 3: explaining speciation**\n\nA population of birds is split when a few reach a distant island. Explanation:\n1. The island group is **geographically isolated**; no gene flow.\n2. It started with only some alleles (**founder effect**).\n3. **Different selection pressures** (food, predators, climate) act on each population; different **mutations** arise.\n4. Allele frequencies diverge over many generations.\n5. Eventually they cannot interbreed to produce fertile offspring even if they meet: **reproductive isolation**, so a new species has formed (**allopatric speciation**).\n\n**Example 4: directional selection with data**\n\nBefore an insecticide is used, 1 % of mosquitoes carry a resistance allele. After years of spraying, 70 % do. Spraying kills non-resistant insects; resistant ones survive and reproduce, passing the allele on, so its frequency rises: **directional selection**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying organisms \"adapt\" or \"mutate\" in response to the environment.** Mutations are random; the environment only selects among existing variation.\n- **Saying the antibiotic causes resistance.** It selects resistant bacteria that already exist.\n- **Forgetting 2pq.** Carriers are 2pq, not pq.\n- **Taking √ of the whole population fraction.** q² is the proportion of **homozygous recessive** individuals only.\n- **Describing speciation without reproductive isolation.** That is the defining step.\n- **Using \"survival of the fittest\" without explanation.** Say \"more likely to survive **and reproduce**, passing on their alleles\"."
      },
      {
        "title": "Exam tips",
        "body": "- In natural selection answers, include: **variation (mutation) → selection pressure → survival and reproduction → alleles passed on → change in allele frequency over generations**.\n- In Hardy–Weinberg calculations, write the equations, label p and q, and convert to numbers of individuals only at the end.\n- For speciation, name the type (allopatric or sympatric) and the **isolating mechanism** (geographical, behavioural, seasonal, polyploidy).\n- Use the term **allele frequency**, not \"gene frequency\"."
      }
    ],
    "facts": [
      {
        "name": "Natural selection",
        "note": "Variation, overproduction, competition, survival and reproduction of the best adapted, change in allele frequency."
      },
      {
        "name": "Hardy–Weinberg",
        "note": "p + q = 1; p² + 2pq + q² = 1; assumes large, randomly mating population with no selection, mutation or migration."
      },
      {
        "name": "Types of selection",
        "note": "Stabilising favours the mean; directional one extreme; disruptive both extremes."
      },
      {
        "name": "Allopatric speciation",
        "note": "Geographical isolation, different selection pressures, reproductive isolation."
      },
      {
        "name": "Heterozygote advantage",
        "note": "Sickle cell carriers (HbᴬHbˢ) resist malaria, so both alleles persist where malaria is common."
      },
      {
        "name": "Founder effect",
        "note": "A new population started by a few individuals carries only part of the original gene pool."
      },
      {
        "name": "Hybrid vigour",
        "note": "F1 hybrids of two inbred lines are heterozygous, vigorous and uniform, e.g. hybrid maize."
      },
      {
        "name": "Molecular evidence",
        "note": "Fewer differences in DNA or protein sequences mean a more recent common ancestor."
      }
    ],
    "quiz": [
      {
        "q": "Which is an example of directional selection?",
        "options": [
          "Human birth mass staying near average",
          "Two beak sizes in one finch population",
          "Bacteria becoming resistant to an antibiotic",
          "Blood groups in humans"
        ],
        "answer": 2,
        "why": "The population shifts towards the resistant extreme."
      },
      {
        "q": "If q = 0.3, what is the frequency of heterozygotes?",
        "options": [
          "0.09",
          "0.42",
          "0.49",
          "0.21"
        ],
        "answer": 1,
        "why": "p = 0.7; 2pq = 2 × 0.7 × 0.3 = 0.42."
      },
      {
        "q": "Height in humans is an example of:",
        "options": [
          "continuous variation",
          "discontinuous variation",
          "codominance",
          "sex linkage"
        ],
        "answer": 0,
        "why": "Many genes plus environment give a range of values."
      },
      {
        "q": "Which is needed for allopatric speciation?",
        "options": [
          "Polyploidy",
          "Random mating between groups",
          "No mutations",
          "A geographical barrier"
        ],
        "answer": 3,
        "why": "Allopatric speciation begins with populations separated by a physical barrier."
      },
      {
        "q": "In a population, 36 % of individuals are homozygous recessive (aa). What is the frequency of the dominant allele, p?",
        "options": [
          "0.36",
          "0.64",
          "0.4",
          "0.6"
        ],
        "answer": 2,
        "why": "q² = 0.36, so q = 0.6 and p = 1 − 0.6 = 0.4."
      },
      {
        "q": "Why is the sickle cell allele common in regions with malaria?",
        "options": [
          "Mutations are more frequent there",
          "Homozygous recessive people are protected",
          "Malaria causes the mutation",
          "Heterozygotes are more resistant to malaria and survive to reproduce"
        ],
        "answer": 3,
        "why": "Heterozygote advantage keeps both alleles in the population."
      },
      {
        "q": "What is the founder effect?",
        "options": [
          "A small group starting a new population carries only part of the original gene pool",
          "Selection favouring the average phenotype",
          "Breeding between two inbred lines",
          "A mutation that creates a new species"
        ],
        "answer": 0,
        "why": "Allele frequencies in the new population may differ greatly by chance."
      },
      {
        "q": "Which gives molecular evidence of how closely two species are related?",
        "options": [
          "Comparing their body sizes",
          "Comparing their DNA base sequences",
          "Comparing where they live",
          "Counting their offspring"
        ],
        "answer": 1,
        "why": "Fewer differences in sequences point to a more recent common ancestor."
      },
      {
        "q": "Why do farmers grow F1 hybrid maize?",
        "options": [
          "The seed can be saved and resown each year",
          "The plants are all homozygous recessive",
          "The plants show hybrid vigour and are uniform",
          "Hybrids need no water"
        ],
        "answer": 2,
        "why": "Heterozygous F1 plants are vigorous and ripen evenly, but the next generation varies."
      },
      {
        "q": "A sample has 360 AA, 480 Aa and 160 aa. What is the frequency of allele a?",
        "options": [
          "0.16",
          "0.48",
          "0.6",
          "0.4"
        ],
        "answer": 3,
        "why": "a alleles = 2(160) + 480 = 800 out of 2000 = 0.4."
      }
    ],
    "written": {
      "prompt": "In a population of 2000 people, 9 % have a recessive condition (aa). (a) Use the Hardy–Weinberg equations to calculate the frequencies of the two alleles and the number of carriers. (b) State two conditions needed for the equations to hold. (c) Explain how natural selection could change the allele frequencies if the condition reduced survival before reproduction.",
      "outline": "(a) q² = 0.09, q = 0.3, p = 0.7. 2pq = 0.42; carriers = 0.42 × 2000 = 840. (b) Any two: large population; random mating; no selection; no mutation; no migration. (c) aa individuals less likely to survive and reproduce; fewer a alleles passed on; q falls over generations (slowly, since a hides in heterozygotes, which are not selected against); allele frequency of A rises."
    },
    "cards": [
      [
        "Hardy–Weinberg equations",
        "p + q = 1 and p² + 2pq + q² = 1"
      ],
      [
        "Stabilising selection",
        "Favours the average; extremes are selected against."
      ],
      [
        "Allopatric vs sympatric",
        "Allopatric: separated by geography. Sympatric: same place."
      ],
      [
        "Artificial selection",
        "Humans choose which individuals breed for desired traits."
      ],
      [
        "Genetic bottleneck",
        "A sharp fall in population size that reduces genetic diversity."
      ],
      [
        "Progeny testing",
        "Judging a bull's genes by the milk yield of its daughters."
      ],
      [
        "Inbreeding depression",
        "Loss of vigour as harmful recessive alleles become homozygous."
      ],
      [
        "Why use mitochondrial DNA to trace ancestry?",
        "Inherited from the mother only and mutates at a fairly steady rate."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Explain how the frequency of an antibiotic-resistance allele in a bacterial population increases when an antibiotic is used. (b) Name this type of selection. (c) Give one way people can slow the spread of resistance.",
        "outline": "(a) Resistance allele arises by random mutation [1]; antibiotic kills susceptible bacteria (selection pressure) [1]; resistant bacteria survive and reproduce, passing on the allele (also by plasmids) [1]; allele frequency increases over generations [1]. (b) Directional selection [1]. (c) Complete the full course / avoid unnecessary antibiotic use / hygiene to prevent spread [1]."
      },
      {
        "prompt": "1 in 400 babies in a population has a recessive condition. (a) Calculate the frequencies of both alleles and the proportion of carriers. (b) Explain why the condition could become much more common in a small island population founded by a few families. (c) A plant breeder wants a high-yielding maize variety resistant to a fungal disease. Describe how inbreeding and hybridisation would be used, and explain one disadvantage of the method.",
        "outline": "(a) q² = 1/400 = 0.0025, q = 0.05 [1]; p = 0.95 [1]; 2pq = 2 × 0.95 × 0.05 = 0.095 (about 1 in 10.5) [1]. (b) Founder effect: if a founder carried the allele, its frequency in the small gene pool is high [1]; genetic drift and inbreeding (related partners) increase chance of homozygous recessive children [1]. (c) Self-pollinate selected lines for several generations to produce homozygous inbred lines (one high-yield, one resistant) [1]; cross the two inbred lines to give uniform, heterozygous F1 hybrids with hybrid vigour [1]; select F1 combinations with both traits [1]; disadvantage: new seed must be bought each year because F2 is variable / inbred lines show inbreeding depression / loss of genetic diversity [1]."
      }
    ]
  },
  {
    "id": "classification",
    "grade": 13,
    "title": "Classification, biodiversity and conservation",
    "summary": "How living things are classified, how biodiversity is measured in the field, and how Mauritius protects its endangered species.",
    "sections": [
      {
        "title": "Classification and measuring biodiversity",
        "body": "**Three domains:** **Bacteria**, **Archaea** and **Eukarya** (all eukaryotes). Eukarya are divided into four kingdoms: **Protoctista, Fungi, Plantae, Animalia**.\n\n**Taxonomic hierarchy:** domain, kingdom, phylum, class, order, family, genus, species. A species is named by the **binomial system**, e.g. *Homo sapiens*.\n\n**Viruses** are not placed in any domain: they are not cells. They are classified by their nucleic acid (DNA or RNA, single- or double-stranded).\n\n**Biodiversity** includes **ecosystem diversity, species diversity** (richness and evenness) and **genetic diversity** within a species.\n\n**Field methods:**\n- **Quadrats** placed at random for even habitats; a **transect** across a gradient (such as shore to inland).\n- **Mark–release–recapture** for mobile animals: N = (n₁ × n₂) ÷ m. If 40 crabs are marked, and a later sample of 50 includes 10 marked: N = 40 × 50 ÷ 10 = **200**.\n\n**Simpson's index of diversity:** D = 1 − Σ(n/N)². A value close to 1 means high diversity. Example: three species with 10, 10 and 20 individuals (N = 40): Σ(n/N)² = 0.0625 + 0.0625 + 0.25 = 0.375, so D = **0.625**."
      },
      {
        "title": "Conservation",
        "body": "**Threats** to biodiversity: habitat loss, invasive species, overexploitation, pollution and climate change.\n\n**Mauritius as an example:** the island's native forest has been reduced to a small fraction of its original area, and invasive plants such as strawberry guava compete with native trees. Introduced rats, monkeys and mongooses prey on native birds and eggs.\n\n**Conservation methods:**\n- **Protected areas**: the Black River Gorges National Park protects native upland forest.\n- **Island reserves**: Île aux Aigrettes and Round Island have been cleared of introduced animals and replanted with native species.\n- **Captive breeding and reintroduction**: the **Mauritius kestrel** fell to only a handful of wild birds in the 1970s; captive breeding and release helped it recover. The **pink pigeon** and **echo parakeet** were also saved from near extinction this way.\n- **Seed banks** and **botanic gardens** store genetic diversity.\n- **Assisted reproduction** (IVF, embryo transfer, frozen sperm) in zoos.\n\n**International agreements:** **CITES** controls trade in endangered species.\n\nReasons to conserve: ecosystem services (pollination, clean water, coastal protection by coral reefs), possible new medicines, and the moral value of species."
      },
      {
        "title": "Features of the domains and kingdoms",
        "body": "| Feature | Bacteria | Archaea | Eukarya |\n|---|---|---|---|\n| nucleus | no | no | yes |\n| membrane-bound organelles | no | no | yes |\n| cell wall | **peptidoglycan** | no peptidoglycan | cellulose, chitin or none |\n| ribosomes | 70S | 70S | 80S (70S in mitochondria and chloroplasts) |\n| membrane lipids | ester-linked, unbranched | **ether-linked, branched** | ester-linked |\n| histones with DNA | no | yes (some) | yes |\n\nArchaea often live in extreme places (hot springs, very salty water) but are also common in soil and the sea. They are more similar to eukaryotes in some molecular features, such as how they transcribe genes.\n\n**The four eukaryotic kingdoms:**\n- **Protoctista**: eukaryotes that do not fit the other kingdoms; mostly unicellular (e.g. *Plasmodium*, which causes malaria; *Amoeba*), some algae multicellular.\n- **Fungi**: cell walls of **chitin**; heterotrophic, feeding by **extracellular digestion** and absorption (saprotrophs or parasites); body made of thread-like **hyphae** (except yeasts); store glycogen.\n- **Plantae**: multicellular, **cellulose** cell walls, **chloroplasts**, autotrophic; store starch.\n- **Animalia**: multicellular, no cell walls, heterotrophic, usually with nervous coordination; store glycogen.\n\n**Viruses** are classified by their **genetic material**: DNA or RNA, single- or double-stranded. For example, HIV is a single-stranded RNA virus; the smallpox virus has double-stranded DNA.\n\nA **species** is a group of organisms with similar features that can **interbreed to produce fertile offspring**. Closely related species share a genus: the Mauritius kestrel is *Falco punctatus*, in the same genus as the peregrine falcon, *Falco peregrinus*."
      },
      {
        "title": "Sampling and linking species to their environment",
        "body": "**Random sampling** avoids bias: lay two tape measures at right angles and use random numbers as coordinates for each quadrat. Use it when a habitat looks **uniform**.\n\n**Systematic sampling** along a **transect** is used where conditions **change across** a habitat, such as from the high-tide line up a beach, or from a forest edge into the interior:\n- **line transect**: record species touching the line at regular intervals;\n- **belt transect**: place quadrats at regular intervals along the line.\n\n**Measuring plants in a quadrat:**\n- **species frequency**: percentage of quadrats in which a species is present;\n- **percentage cover**: proportion of the quadrat area covered (useful when individual plants are hard to count, as with grasses);\n- **abundance scales**: a ranked scale (such as Braun–Blanquet) for quick estimates.\n\n**Mark–release–recapture** assumptions:\n- marks do not harm the animals or make them more visible to predators, and do not wear off;\n- marked animals mix fully back into the population;\n- no significant births, deaths or migration between samples.\n\n**Correlation with abiotic factors:** measure a factor (light intensity, soil pH, salinity) in each quadrat, then use **Spearman's rank** (or Pearson's, for normally distributed data) to test whether species abundance is correlated with it. A correlation suggests, but does not prove, that the factor affects the distribution."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: mark–release–recapture**\n\n50 crabs on a Mauritian beach are marked with a dab of paint. Two days later, 40 are caught, 8 of them marked.\nN = (n₁ × n₂) ÷ m = 50 × 40 ÷ 8 = **250 crabs**.\nIf some paint had washed off, m would be too low and the estimate **too high**.\n\n**Example 2: Simpson's index for two habitats**\n\n| Species | Habitat X | Habitat Y |\n|---|---|---|\n| A | 10 | 25 |\n| B | 10 | 3 |\n| C | 10 | 2 |\n| **N** | **30** | **30** |\n\nX: each n/N = 1/3, (1/3)² = 0.111, Σ = 0.333, **D = 0.67**.\nY: (25/30)² = 0.694; (3/30)² = 0.010; (2/30)² = 0.004; Σ = 0.708, **D = 0.29**.\nSame **richness** (3 species), but X is far more **even**, so more diverse.\n\n**Example 3: species frequency and cover**\n\nA plant is found in 12 of 40 quadrats: frequency = 12 ÷ 40 × 100 = **30 %**. In one quadrat of 100 small squares, the plant covers 35 squares: **35 % cover**.\n\n**Example 4: choosing a method**\n\nTo study how plant species change from the shoreline into a coastal forest, use a **belt transect** with quadrats every 5 m, measuring light and soil salinity at each point, then test for correlation."
      },
      {
        "title": "Common mistakes",
        "body": "- **Writing species names wrongly.** The genus has a capital letter and the species name does not; underline or italicise both: *Falco punctatus*.\n- **Saying viruses belong to the Bacteria.** Viruses are not cells and are in no domain.\n- **Saying fungi are plants.** Fungi have chitin walls, no chloroplasts and are heterotrophic.\n- **Using random quadrats along a gradient.** Use a transect so the change is recorded systematically.\n- **Forgetting the assumptions** of mark–release–recapture, or reversing the formula.\n- **Saying a high Simpson's index means many individuals.** It means **many species, evenly represented**."
      },
      {
        "title": "Exam tips",
        "body": "- When classifying, give **features**, not examples: \"cell wall made of chitin\" scores; \"mushrooms\" does not.\n- In Simpson's calculations, set out a table with n, n/N and (n/N)² and give D to 2 decimal places.\n- For conservation questions, match the method to the threat: invasive predators → removal or island reserves; habitat loss → protected areas; tiny populations → captive breeding; loss of genetic diversity → seed and sperm banks.\n- When asked why biodiversity matters, give both **practical** (ecosystem services, medicines, food security) and **ethical** reasons."
      }
    ],
    "facts": [
      {
        "name": "Three domains",
        "note": "Bacteria, Archaea and Eukarya; Eukarya contains Protoctista, Fungi, Plantae and Animalia."
      },
      {
        "name": "Mark–release–recapture",
        "note": "Population estimate N = (n₁ × n₂) ÷ m, where m is the number of marked animals recaptured."
      },
      {
        "name": "Simpson's index",
        "note": "D = 1 − Σ(n/N)²; values nearer 1 mean higher diversity."
      },
      {
        "name": "Conservation methods",
        "note": "Protected areas, removal of invasive species, captive breeding and reintroduction, seed banks, CITES."
      },
      {
        "name": "Archaea vs Bacteria",
        "note": "Archaea lack peptidoglycan and have ether-linked branched membrane lipids; both have 70S ribosomes."
      },
      {
        "name": "Fungi",
        "note": "Eukaryotes with chitin cell walls, hyphae, heterotrophic nutrition by extracellular digestion."
      },
      {
        "name": "Transects",
        "note": "Systematic sampling along a line where conditions change across a habitat."
      },
      {
        "name": "MRR assumptions",
        "note": "Marks harmless and lasting; full mixing; no births, deaths or migration between samples."
      }
    ],
    "quiz": [
      {
        "q": "Which domain includes fungi?",
        "options": [
          "Bacteria",
          "Archaea",
          "Eukarya",
          "Protoctista"
        ],
        "answer": 2,
        "why": "Fungi are eukaryotes, so they are in the domain Eukarya."
      },
      {
        "q": "60 snails are marked. A second sample of 45 contains 9 marked snails. Estimate the population.",
        "options": [
          "300",
          "540",
          "2700",
          "114"
        ],
        "answer": 0,
        "why": "N = 60 × 45 ÷ 9 = 300."
      },
      {
        "q": "Why are viruses not placed in any domain?",
        "options": [
          "They have no proteins",
          "They contain only DNA",
          "They live only in the sea",
          "They are not made of cells"
        ],
        "answer": 3,
        "why": "The domain system classifies cellular organisms; viruses are non-cellular."
      },
      {
        "q": "A habitat has a Simpson's index of 0.15. This means:",
        "options": [
          "very high diversity",
          "low diversity",
          "15 species",
          "15 % of species are endangered"
        ],
        "answer": 1,
        "why": "D close to 0 shows low diversity, often one species dominating."
      },
      {
        "q": "Which feature is found in fungi but not in plants?",
        "options": [
          "Cell walls made of chitin",
          "Cell walls made of cellulose",
          "Chloroplasts",
          "80S ribosomes"
        ],
        "answer": 0,
        "why": "Fungal walls contain chitin; plant walls contain cellulose."
      },
      {
        "q": "How do Archaea differ from Bacteria?",
        "options": [
          "Archaea have a nucleus",
          "Archaea cell walls lack peptidoglycan",
          "Archaea have mitochondria",
          "Archaea are all multicellular"
        ],
        "answer": 1,
        "why": "Bacterial walls contain peptidoglycan; archaeal walls do not."
      },
      {
        "q": "Which assumption is needed for mark–release–recapture?",
        "options": [
          "All animals are the same age",
          "The population is very small",
          "Marks do not affect the animals' survival",
          "Animals are caught only once"
        ],
        "answer": 2,
        "why": "If marks made animals easier prey, fewer would be recaptured and the estimate would be wrong."
      },
      {
        "q": "Which method is best for sampling plants from the shoreline to inland?",
        "options": [
          "Random quadrats",
          "Mark–release–recapture",
          "Pitfall traps",
          "A belt transect"
        ],
        "answer": 3,
        "why": "A transect records how species change along an environmental gradient."
      },
      {
        "q": "50 snails are marked. A second sample of 40 contains 8 marked snails. Estimate the population.",
        "options": [
          "250",
          "400",
          "160",
          "2000"
        ],
        "answer": 0,
        "why": "N = 50 × 40 ÷ 8 = 250."
      },
      {
        "q": "A habitat contains two species with 10 individuals each. What is Simpson's index, D = 1 − Σ(n/N)²?",
        "options": [
          "0.25",
          "0.5",
          "0.75",
          "1.0"
        ],
        "answer": 1,
        "why": "Σ = 0.5² + 0.5² = 0.5, so D = 1 − 0.5 = 0.5."
      }
    ],
    "written": {
      "prompt": "Leena samples two areas of a Mauritian forest. Site A: five tree species with 8 individuals each. Site B: one species with 32 individuals and four species with 2 each. (a) Calculate Simpson's index of diversity, D = 1 − Σ(n/N)², for each site. (b) Compare the two sites and suggest a reason for the difference. (c) Describe two methods used in Mauritius to conserve endangered native species.",
      "outline": "(a) Both N = 40. Site A: each n/N = 0.2, (0.2)² = 0.04, Σ = 5 × 0.04 = 0.20, D = 0.80. Site B: (32/40)² = 0.64; (2/40)² = 0.0025 × 4 = 0.01; Σ = 0.65; D = 0.35. (b) Site A more diverse: species richness same but A is even; B dominated by one species, possibly an invasive plant such as strawberry guava. (c) Any two described: national park/protected areas (Black River Gorges); island reserves cleared of introduced animals and replanted (Île aux Aigrettes, Round Island); captive breeding and release (Mauritius kestrel, pink pigeon, echo parakeet); weeding invasive plants; seed banks."
    },
    "cards": [
      [
        "Taxonomic hierarchy",
        "Domain, kingdom, phylum, class, order, family, genus, species."
      ],
      [
        "Mark–release–recapture formula",
        "N = (n₁ × n₂) ÷ m"
      ],
      [
        "Three levels of biodiversity",
        "Ecosystem, species and genetic."
      ],
      [
        "A Mauritian bird saved by captive breeding",
        "Mauritius kestrel (also pink pigeon, echo parakeet)."
      ],
      [
        "Ribosome size in Bacteria and Archaea",
        "70S."
      ],
      [
        "Definition of a species",
        "Organisms with similar features that can interbreed to produce fertile offspring."
      ],
      [
        "How viruses are classified",
        "By type of nucleic acid (DNA or RNA) and whether it is single- or double-stranded."
      ],
      [
        "Species frequency",
        "Percentage of quadrats in which a species is present."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two features that distinguish fungi from plants. (b) 30 beetles are marked and released. Later, 45 are caught, 6 of them marked. Estimate the population size. (c) State two assumptions you made.",
        "outline": "(a) Any two: chitin (not cellulose) cell walls; no chloroplasts/heterotrophic; hyphae; store glycogen not starch [2]. (b) N = 30 × 45 ÷ 6 = 225 [1]. (c) Any two: marks do not affect survival or wear off; marked beetles mix fully; no births, deaths or migration between samples [2]."
      },
      {
        "prompt": "A student investigates how the distribution of a plant changes from a forest edge into the interior. (a) Describe how she should sample, including the method of recording abundance and one abiotic factor to measure. (b) Her results for two areas are: Area P: species A 18, B 2, C 2, D 2; Area Q: species A 6, B 6, C 6, D 6. Calculate Simpson's index for each and compare them. (c) Explain why removing invasive plants and animals is an important conservation method on islands such as Mauritius.",
        "outline": "(a) Belt transect from edge to interior [1]; quadrats at regular intervals, e.g. every 5 m [1]; record percentage cover or species frequency/count [1]; measure light intensity (light meter) or soil moisture/pH at each quadrat [1]. (b) P: N = 24; (18/24)² = 0.5625; 3 × (2/24)² = 3 × 0.00694 = 0.0208; Σ = 0.583; D = 0.42 [1]. Q: each (6/24)² = 0.0625 × 4 = 0.25; D = 0.75 [1]. Same richness, Q more even so more diverse [1]. (c) Island species evolved without these competitors/predators, so lack defences [1]; invasive plants (e.g. strawberry guava) outcompete native seedlings and introduced rats/monkeys eat eggs and fruit [1]; removing them lets native populations recover [1]."
      }
    ]
  },
  {
    "id": "genetic-technology",
    "grade": 13,
    "title": "Genetic technology",
    "summary": "How genes are cut, copied, inserted and analysed, and how these tools are used in medicine and agriculture.",
    "sections": [
      {
        "title": "Tools of genetic technology",
        "body": "**Recombinant DNA** is DNA made by joining pieces from different sources.\n\n**Making human insulin in bacteria:**\n1. Obtain the gene: isolate **mRNA** for insulin and use **reverse transcriptase** to make **cDNA** (no introns).\n2. Cut a **plasmid** with the same **restriction enzyme** to give complementary **sticky ends**.\n3. Join gene and plasmid with **DNA ligase**.\n4. Put the plasmid into bacteria (**transformation**).\n5. Identify transformed bacteria with **marker genes** (e.g. one coding for green fluorescent protein or antibiotic resistance).\n6. Grow them in fermenters and purify the insulin.\n\n**PCR (polymerase chain reaction)** copies DNA:\n| Step | Temperature | Event |\n|---|---|---|\n| denature | about 95 °C | strands separate |\n| anneal | about 55–65 °C | primers bind |\n| extend | about 72 °C | **Taq polymerase** builds new strands |\n\nEach cycle doubles the DNA: one molecule after n cycles gives **2ⁿ** copies (10 cycles → 1024).\n\n**Gel electrophoresis:** DNA is negatively charged (phosphate groups) so moves towards the **anode (+)**; **smaller fragments move further**."
      },
      {
        "title": "Uses and issues",
        "body": "**In medicine:**\n- **Genetic screening** for alleles such as those causing cystic fibrosis or haemophilia; prenatal and carrier testing.\n- **Gene therapy:** delivering a working allele into cells using **viral vectors** or **liposomes**. Somatic therapy affects only the patient; germ-line therapy would be inherited and is not allowed for humans in most countries.\n- **Microarrays** test thousands of genes at once, showing which genes are expressed.\n- **Bioinformatics** stores and compares sequences in databases.\n\n**In agriculture:**\n- **Herbicide-resistant** crops (e.g. resistant to glyphosate) so weeds can be sprayed without harming the crop.\n- **Insect-resistant Bt crops** making a protein toxic to certain insect larvae, reducing insecticide spraying.\n- **Vitamin A-enriched (Golden) rice** to reduce deficiency.\n\n**Issues to weigh:**\n| For | Against |\n|---|---|\n| higher yields, less spraying | gene flow to wild relatives |\n| medicines made cheaply | herbicide-resistant weeds |\n| early diagnosis | cost of seed; dependence on companies |\n| | ethical concerns about genetic information and privacy |"
      },
      {
        "title": "More about the tools",
        "body": "**Why cDNA?** Bacteria cannot remove **introns** from eukaryotic genes (they have no splicing machinery). Starting from the mature **mRNA** and using **reverse transcriptase** gives **cDNA** with only the coding sequence. Pancreatic β cells are a good source because they contain a lot of insulin mRNA.\n\n**Other ways to get a gene:** cut it from DNA with restriction enzymes, or **synthesise** it from the known amino acid sequence using a DNA synthesiser.\n\n**Extra pieces the gene needs:**\n- a **promoter**, so RNA polymerase can bind and transcribe it (bacterial promoters for bacteria, eukaryotic ones for plants or animals);\n- **sticky ends** that match the cut plasmid;\n- a **marker gene** to identify transformed cells. **GFP** (green fluorescent protein) glows under UV light; **β-glucuronidase (GUS)** turns a colourless substrate blue. Markers that do not rely on antibiotic resistance avoid spreading resistance genes.\n\n**Vectors:** plasmids for bacteria; **viruses** and **liposomes** for human cells; the bacterium ***Agrobacterium tumefaciens*** for many plants (it naturally transfers part of its Ti plasmid into plant cells).\n\n**DNA profiling:** some regions of DNA contain **short tandem repeats (STRs)** whose number of repeats varies between people. PCR copies these regions, and gel electrophoresis separates the fragments by length. Each band in a child's profile must come from **one of the two parents**. Profiles are used in forensic science, paternity cases, and identifying species.\n\n**Microarrays** carry thousands of short DNA probes in spots. Fluorescently labelled cDNA from a sample binds to complementary probes; the brightness of each spot shows how strongly each gene is being **expressed**, or which alleles are present.\n\n**Genetic engineering of animals:** for example GM salmon carrying a growth-hormone gene with a promoter that keeps it active all year, so they reach market size faster."
      },
      {
        "title": "Gene therapy and screening in practice",
        "body": "**Gene therapy** aims to treat a genetic disease by adding a working allele.\n- **SCID** (severe combined immunodeficiency): a faulty gene leaves children without working T and B lymphocytes. Bone marrow cells can be taken, given a working allele using a **viral vector**, and returned. Early trials saw some patients develop leukaemia because the vector inserted next to a cancer-related gene; newer vectors are safer.\n- **Cystic fibrosis**: trials delivered the normal CFTR allele to airway cells using **liposomes** or adenoviruses, sprayed into the lungs. Problems: the epithelial cells are replaced every few weeks, so treatment must be repeated; mucus blocks delivery; immune responses to viral vectors.\n\n**Somatic** therapy alters body cells and is not inherited; **germ-line** therapy (in eggs, sperm or early embryos) would be inherited and is not permitted for human treatment in most countries.\n\n**Genetic screening** tests for particular alleles:\n- **carrier testing** for couples with a family history;\n- **prenatal testing** (from amniotic fluid or placental cells);\n- **embryo testing** during IVF before implantation;\n- **testing for alleles that raise risk**, such as the BRCA1 and BRCA2 alleles linked to breast cancer.\n\n**Ethical questions:** who should have access to results (employers, insurers); the right *not* to know; decisions about pregnancy; the risk of discrimination; the cost and fairness of access to treatment. A genetic counsellor helps families understand results."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: PCR numbers**\n\nStarting with one molecule, after 30 cycles: 2³⁰ = 1 073 741 824, about **1.1 × 10⁹ copies** (in practice slightly fewer, as efficiency drops in later cycles).\n\n**Example 2: restriction fragments**\n\nA **linear** DNA molecule of 6000 base pairs (bp) is cut by an enzyme with sites at 1000 bp and 4000 bp. Fragments: 0–1000 (**1000 bp**), 1000–4000 (**3000 bp**), 4000–6000 (**2000 bp**). On a gel the 1000 bp fragment travels furthest, then 2000, then 3000.\n\nA **circular plasmid** of 6000 bp cut at the same two sites gives only **two** fragments: 3000 bp and 3000 bp (because the ends join round the circle). They would appear as one band.\n\n**Example 3: a paternity profile**\n\n| Band sizes (bp) | Mother | Child | Man X | Man Y |\n|---|---|---|---|---|\n| STR 1 | 120, 150 | 120, 180 | 140, 180 | 150, 160 |\n| STR 2 | 200, 220 | 220, 240 | 240, 260 | 210, 230 |\n\nEach band in the child not from the mother (180 and 240) is present in **Man X** but not Man Y, so Man X is very likely the father.\n\n**Example 4: identifying transformed bacteria**\n\nA plasmid carries the insulin gene and a GFP gene. After transformation, bacteria are spread on agar. Under UV light, colonies that glow green have taken up the plasmid; only these are grown on."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying restriction enzymes \"cut genes out\" anywhere.** They cut at a **specific recognition sequence**.\n- **Mixing up ligase and polymerase.** Ligase **joins** fragments; polymerase **builds** new strands from nucleotides.\n- **Saying DNA moves to the negative electrode.** DNA is negatively charged and moves towards the **positive** electrode (anode).\n- **Saying large fragments move furthest.** Smaller fragments move faster through the gel.\n- **Forgetting the promoter** when describing how an inserted gene is expressed.\n- **Using \"genetically modified\" and \"selectively bred\" interchangeably.** GM transfers specific genes, often between species; selective breeding only works with existing variation within a species."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the insulin story as a numbered list; examiners ask for it often and give a mark per step.\n- In PCR answers, give **temperatures** and **what happens** at each step, and say why Taq polymerase is used (stable at 95 °C).\n- For DNA profile questions, write the reasoning band by band.\n- In \"discuss\" questions about GM crops or gene therapy, give **both sides** and a short conclusion."
      }
    ],
    "facts": [
      {
        "name": "Restriction enzyme",
        "note": "Cuts DNA at a specific base sequence, often leaving sticky ends."
      },
      {
        "name": "DNA ligase",
        "note": "Joins sugar-phosphate backbones of DNA fragments, e.g. a gene into a plasmid."
      },
      {
        "name": "PCR",
        "note": "Denature ~95 °C, anneal primers ~55–65 °C, extend with Taq polymerase ~72 °C; DNA doubles each cycle."
      },
      {
        "name": "Gel electrophoresis",
        "note": "DNA moves towards the anode; smaller fragments travel further."
      },
      {
        "name": "Gene therapy",
        "note": "Inserting a working allele into a patient's cells using a viral vector or liposomes."
      },
      {
        "name": "Why cDNA",
        "note": "Bacteria cannot remove introns; cDNA made from mRNA by reverse transcriptase contains only the coding sequence."
      },
      {
        "name": "Promoter",
        "note": "DNA sequence where RNA polymerase binds; must be added so the inserted gene is transcribed."
      },
      {
        "name": "DNA profiling",
        "note": "PCR copies short tandem repeats; electrophoresis separates by length; each band in a child comes from a parent."
      },
      {
        "name": "Microarray",
        "note": "Thousands of DNA probes; labelled cDNA binding shows which genes are expressed."
      }
    ],
    "quiz": [
      {
        "q": "Starting from one DNA molecule, how many copies are there after 5 PCR cycles?",
        "options": [
          "10",
          "25",
          "32",
          "64"
        ],
        "answer": 2,
        "why": "2⁵ = 32."
      },
      {
        "q": "Why is Taq polymerase used in PCR?",
        "options": [
          "It is not denatured at high temperatures",
          "It cuts DNA at specific sites",
          "It joins sticky ends",
          "It makes cDNA from mRNA"
        ],
        "answer": 0,
        "why": "It comes from a bacterium living in hot springs, so it survives the 95 °C steps."
      },
      {
        "q": "In gel electrophoresis, which fragments travel furthest?",
        "options": [
          "The largest",
          "Those with the most guanine",
          "Positively charged ones",
          "The smallest"
        ],
        "answer": 3,
        "why": "Small fragments move through the gel more easily."
      },
      {
        "q": "Which enzyme makes cDNA from mRNA?",
        "options": [
          "DNA ligase",
          "Reverse transcriptase",
          "Restriction enzyme",
          "RNA polymerase"
        ],
        "answer": 1,
        "why": "Reverse transcriptase builds DNA from an RNA template."
      },
      {
        "q": "Why is cDNA, not genomic DNA, used to make human insulin in bacteria?",
        "options": [
          "cDNA is double-stranded",
          "Genomic DNA cannot be cut",
          "Bacteria cannot remove introns from eukaryotic genes",
          "cDNA contains extra promoters"
        ],
        "answer": 2,
        "why": "cDNA from mature mRNA has no introns, so bacteria can express it directly."
      },
      {
        "q": "Which sequence must be next to an inserted gene so that RNA polymerase can bind?",
        "options": [
          "A marker gene",
          "A sticky end",
          "An intron",
          "A promoter"
        ],
        "answer": 3,
        "why": "The promoter is where RNA polymerase attaches to start transcription."
      },
      {
        "q": "A linear DNA molecule of 6000 bp has one restriction site at 2000 bp. What fragments are produced?",
        "options": [
          "Two fragments: 2000 bp and 4000 bp",
          "One fragment of 6000 bp",
          "Three fragments of 2000 bp",
          "Two fragments of 3000 bp"
        ],
        "answer": 0,
        "why": "Cutting a linear molecule once gives two pieces either side of the site."
      },
      {
        "q": "In a paternity DNA profile, each band in the child must match:",
        "options": [
          "a band in the mother only",
          "a band in either the mother or the biological father",
          "a band in the father only",
          "every band in both parents"
        ],
        "answer": 1,
        "why": "Each STR allele in the child is inherited from one parent."
      },
      {
        "q": "What is Agrobacterium tumefaciens used for in genetic technology?",
        "options": [
          "Copying DNA in PCR",
          "Cutting DNA at sticky ends",
          "Inserting genes into plant cells",
          "Making cDNA from mRNA"
        ],
        "answer": 2,
        "why": "It naturally transfers part of its Ti plasmid into plant cells, carrying the new gene."
      },
      {
        "q": "What gives DNA its negative charge in gel electrophoresis?",
        "options": [
          "Its bases",
          "Its hydrogen bonds",
          "Its deoxyribose sugars",
          "Its phosphate groups"
        ],
        "answer": 3,
        "why": "Each nucleotide has a negatively charged phosphate in the backbone."
      }
    ],
    "written": {
      "prompt": "(a) Describe how the human insulin gene can be inserted into a bacterium and how bacteria that have taken up the gene are identified. (b) A forensic scientist starts with 4 molecules of DNA. How many molecules are there after 10 cycles of PCR? (c) Give one advantage and one concern of growing herbicide-resistant crops.",
      "outline": "(a) mRNA for insulin isolated from pancreatic cells; reverse transcriptase makes cDNA; add sticky ends / cut with same restriction enzyme as plasmid; complementary sticky ends join, DNA ligase seals; plasmid taken up by bacteria (heat shock/calcium ions); marker gene (e.g. GFP or antibiotic resistance) used to identify transformed bacteria; grow in fermenter, extract insulin. (b) 4 × 2¹⁰ = 4 × 1024 = 4096. (c) Advantage: weeds controlled with fewer, targeted sprays, higher yield. Concern: gene could spread to wild relatives creating resistant weeds; reduced biodiversity; reliance on one herbicide."
    },
    "cards": [
      [
        "Three PCR temperatures",
        "95 °C denature, 55–65 °C anneal, 72 °C extend."
      ],
      [
        "Role of a marker gene",
        "Shows which cells have taken up the recombinant plasmid."
      ],
      [
        "Direction DNA moves in a gel",
        "Towards the anode (positive), smallest furthest."
      ],
      [
        "What is cDNA?",
        "DNA copied from mRNA by reverse transcriptase; no introns."
      ],
      [
        "Marker gene that glows under UV light",
        "GFP (green fluorescent protein)."
      ],
      [
        "Vector for genes into plants",
        "Agrobacterium tumefaciens (Ti plasmid)."
      ],
      [
        "Somatic vs germ-line gene therapy",
        "Somatic: body cells, not inherited; germ-line: gametes/embryo, inherited."
      ],
      [
        "What are STRs used for?",
        "DNA profiling: the number of repeats differs between people."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Explain why a promoter must be included when a gene is inserted into a plasmid. (b) Starting with 2 molecules of DNA, how many are there after 8 PCR cycles? (c) Explain why smaller DNA fragments travel further in gel electrophoresis.",
        "outline": "(a) RNA polymerase binds to the promoter to start transcription; without it the gene would not be expressed [1]. (b) 2 × 2⁸ = 2 × 256 = 512 [1]. (c) Gel acts as a mesh/sieve [1]; smaller fragments meet less resistance and move faster towards the anode in the same time [1]."
      },
      {
        "prompt": "(a) Describe how gene therapy has been attempted for cystic fibrosis, and explain two reasons why it has been difficult. (b) A circular plasmid of 8000 bp has restriction sites at 500 bp and 3500 bp. Give the sizes of the fragments produced, and explain how many bands appear on a gel. (c) Discuss two ethical issues raised by genetic screening of adults for alleles that increase the risk of disease.",
        "outline": "(a) Normal CFTR allele inserted into liposomes or a harmless virus (vector) [1]; delivered as aerosol to airway epithelial cells [1]; difficulties: epithelial cells replaced so repeated treatment needed [1]; thick mucus blocks entry / immune response against viral vector / low efficiency of uptake [1]. (b) Fragments 3000 bp (500 to 3500) and 5000 bp (3500 round to 500) [2]; two bands, 3000 bp further from the well [1]. (c) Any two developed: privacy / insurers or employers might discriminate [1]; psychological effect of knowing a risk that may never develop, right not to know [1]; implications for relatives who did not consent; cost/access fairness [1]."
      }
    ]
  },
  {
    "id": "statistics-biology",
    "grade": 13,
    "title": "Statistics in biology",
    "summary": "Choosing and using the chi-squared test, t-test, Pearson's and Spearman's correlation, standard deviation and standard error.",
    "sections": [
      {
        "title": "Spread and comparing means",
        "body": "**Standard deviation (s)** measures the spread of data around the mean. About 68 % of normally distributed values lie within ±1 s of the mean.\n\n**Standard error of the mean:** **SM = s ÷ √n**. The true mean is likely (95 %) to lie within **±2 SM** of the sample mean. These are drawn as **error bars**: if the ±2 SM bars of two means **do not overlap**, the difference is probably significant.\n\n**Worked example:** s = 2.0 mm, n = 16 → SM = 2.0 ÷ 4 = **0.50 mm**.\n\n**The t-test** compares the **means of two samples** of continuous data that are roughly normally distributed:\n\nt = |x̄₁ − x̄₂| ÷ √(s₁²/n₁ + s₂²/n₂), with degrees of freedom = n₁ + n₂ − 2.\n\n**Using any test:**\n1. State the **null hypothesis** (no difference / no association).\n2. Calculate the statistic.\n3. Compare with the **critical value** at **p = 0.05**.\n4. If the calculated value is **greater** than the critical value, **reject the null hypothesis**: the difference is significant (less than a 5 % probability of being due to chance)."
      },
      {
        "title": "Chi-squared and correlation",
        "body": "**Chi-squared (χ²)** compares **observed** with **expected** counts in categories (for example, a genetic ratio):\n\n**χ² = Σ (O − E)² ÷ E**, degrees of freedom = number of categories − 1.\n\n**Worked example:** a cross expected 3 : 1 gave 110 tall and 50 short (total 160). Expected = 120 and 40.\n- (110 − 120)² ÷ 120 = 100 ÷ 120 = 0.83\n- (50 − 40)² ÷ 40 = 100 ÷ 40 = 2.50\n- χ² = **3.33**; df = 1; critical value at p = 0.05 is **3.84**.\n- 3.33 < 3.84: **accept the null hypothesis**: the results fit a 3 : 1 ratio.\n\n**Correlation** tests whether two variables are related (not whether one causes the other):\n- **Pearson's r** for data that are normally distributed with a linear relationship.\n- **Spearman's rank rs** for ranked or non-normal data: **rs = 1 − (6Σd²) ÷ (n(n² − 1))**.\n\nExample: n = 5, Σd² = 4 → rs = 1 − 24 ÷ 120 = **0.80**, a strong positive correlation. Values range from −1 to +1."
      },
      {
        "title": "Choosing and using the right test",
        "body": "| Question being asked | Type of data | Test |\n|---|---|---|\n| Do two **means** differ? | continuous, roughly normal, two samples | **t-test** |\n| Do **observed counts** fit an expected ratio? | counts in categories | **χ² (chi-squared)** |\n| Are two variables **correlated**? | both normally distributed, linear | **Pearson's r** |\n| Are two variables **correlated**? | ranked, or not normal | **Spearman's rs** |\n| How variable are the data? | continuous | **standard deviation** |\n| How reliable is a mean? | continuous | **standard error, ±2 SM** |\n\n**Calculating standard deviation** (sample formula):\n\n**s = √[ Σ(x − x̄)² ÷ (n − 1) ]**\n\n1. Find the mean x̄.\n2. Subtract the mean from each value and square the result.\n3. Add the squares, divide by n − 1, and take the square root.\n\n**Pearson's r** runs from −1 (perfect negative) through 0 (no linear correlation) to +1 (perfect positive). Compare the calculated value with the critical value for your number of pairs.\n\n**Spearman's rank:**\n1. Rank each variable separately (1 = smallest); tied values share the average rank.\n2. Find d, the difference in ranks for each pair, then d².\n3. rs = 1 − 6Σd² ÷ (n(n² − 1)).\n4. Compare |rs| with the critical value for n. Use at least **5 pairs** (ideally 10 or more).\n\n**Significance language:** \"p < 0.05\" means there is **less than a 5 % probability** that a difference (or correlation) this large would arise by chance if the null hypothesis were true. It never \"proves\" a hypothesis."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: standard deviation and standard error**\n\nLeaf lengths (cm): 4, 6, 8, 10, 12. Mean = 40 ÷ 5 = **8.0**.\n\n| x | x − x̄ | (x − x̄)² |\n|---|---|---|\n| 4 | −4 | 16 |\n| 6 | −2 | 4 |\n| 8 | 0 | 0 |\n| 10 | 2 | 4 |\n| 12 | 4 | 16 |\n\nΣ = 40; 40 ÷ (5 − 1) = 10; s = √10 = **3.16 cm**.\nSM = 3.16 ÷ √5 = **1.41 cm**; 95 % confidence interval ≈ 8.0 ± 2.8 cm.\n\n**Example 2: a t-test**\n\nLeaves in sun: mean 12.0 cm, s = 2.0, n = 10. Leaves in shade: mean 10.0 cm, s = 2.0, n = 10.\n- t = |12.0 − 10.0| ÷ √(2.0²/10 + 2.0²/10) = 2.0 ÷ √0.80 = 2.0 ÷ 0.894 = **2.24**\n- df = 10 + 10 − 2 = 18; critical value at p = 0.05 is 2.10.\n- 2.24 > 2.10: **reject the null hypothesis**; the difference is significant.\n\n**Example 3: Spearman's rank that is not significant**\n\nSix quadrats: light rank 1–6; plant cover ranks 2, 1, 4, 3, 6, 5.\nd = −1, 1, −1, 1, −1, 1 → Σd² = 6.\nrs = 1 − (6 × 6) ÷ (6 × 35) = 1 − 36 ÷ 210 = 1 − 0.171 = **0.83**.\nThe critical value for n = 6 at p = 0.05 is 0.886. 0.83 < 0.886, so although there is a positive trend, it is **not significant**; more quadrats are needed.\n\n**Example 4: reading error bars**\n\nMean enzyme activity at 30 °C is 45 ± 3 units (±2 SM) and at 35 °C is 48 ± 4 units. The bars overlap (42–48 and 44–52), so the difference is **probably not significant**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Dividing by n instead of n − 1** for a sample standard deviation.\n- **Using χ² on percentages or means.** It must be used on **actual counts**.\n- **Wrong degrees of freedom**: χ² uses categories − 1; the t-test uses n₁ + n₂ − 2.\n- **Ranking the two variables together** in Spearman's. Rank each one separately.\n- **Saying the hypothesis is \"proved\".** Say the null hypothesis is **rejected** or **accepted** at p = 0.05.\n- **Claiming correlation shows causation.** A third factor might affect both variables."
      },
      {
        "title": "Exam tips",
        "body": "- Always state the **null hypothesis** in full: \"There is no significant difference between the mean leaf lengths in sun and shade.\"\n- Show the critical value you used, the degrees of freedom and the probability level.\n- Write a conclusion in **two parts**: the statistical decision (\"reject the null hypothesis\") and what it means biologically (\"leaves in the sun are significantly longer\").\n- When asked to justify a test, name the **type of data** and the **question** (\"comparing two means of normally distributed continuous data\")."
      }
    ],
    "facts": [
      {
        "name": "Standard error",
        "note": "SM = s/√n; ±2 SM gives approximately 95 % confidence limits for the mean."
      },
      {
        "name": "Chi-squared",
        "note": "χ² = Σ(O − E)²/E; df = categories − 1; compares observed and expected frequencies."
      },
      {
        "name": "t-test",
        "note": "Compares two means of normally distributed continuous data; df = n₁ + n₂ − 2."
      },
      {
        "name": "Spearman's rank",
        "note": "rs = 1 − 6Σd²/(n(n² − 1)); for ranked or non-normal data; −1 to +1."
      },
      {
        "name": "Significance",
        "note": "If the calculated value exceeds the critical value at p = 0.05, reject the null hypothesis."
      },
      {
        "name": "Standard deviation",
        "note": "s = √[Σ(x − x̄)² ÷ (n − 1)]; measures spread around the mean."
      },
      {
        "name": "Pearson's r",
        "note": "Correlation coefficient for normally distributed, linearly related data; −1 to +1."
      },
      {
        "name": "Degrees of freedom",
        "note": "χ²: categories − 1; t-test: n₁ + n₂ − 2."
      }
    ],
    "quiz": [
      {
        "q": "Which test compares the mean leaf length of plants in sun and shade?",
        "options": [
          "Chi-squared",
          "Spearman's rank",
          "Pearson's correlation",
          "t-test"
        ],
        "answer": 3,
        "why": "The t-test compares two means of continuous data."
      },
      {
        "q": "A chi-squared test has five phenotype categories. How many degrees of freedom are there?",
        "options": [
          "4",
          "5",
          "6",
          "3"
        ],
        "answer": 0,
        "why": "df = number of categories − 1 = 4."
      },
      {
        "q": "s = 3.0 and n = 9. What is the standard error?",
        "options": [
          "0.33",
          "1.0",
          "3.0",
          "27"
        ],
        "answer": 1,
        "why": "SM = 3.0 ÷ √9 = 3.0 ÷ 3 = 1.0."
      },
      {
        "q": "n = 6 and Σd² = 7. What is Spearman's rs?",
        "options": [
          "0.98",
          "0.20",
          "0.80",
          "0.60"
        ],
        "answer": 2,
        "why": "rs = 1 − (6 × 7) ÷ (6 × 35) = 1 − 42 ÷ 210 = 0.80."
      },
      {
        "q": "Which test checks for a linear correlation between two normally distributed variables?",
        "options": [
          "Pearson's correlation",
          "Chi-squared",
          "t-test",
          "Standard error"
        ],
        "answer": 0,
        "why": "Pearson's r is for normally distributed data with a linear relationship."
      },
      {
        "q": "What is the mean of 4, 6, 8, 10 and 12?",
        "options": [
          "6",
          "8",
          "10",
          "40"
        ],
        "answer": 1,
        "why": "40 ÷ 5 = 8."
      },
      {
        "q": "Two samples of 10 and 12 are compared with a t-test. How many degrees of freedom are there?",
        "options": [
          "22",
          "21",
          "20",
          "11"
        ],
        "answer": 2,
        "why": "df = 10 + 12 − 2 = 20."
      },
      {
        "q": "What does a result that is significant at p = 0.05 mean?",
        "options": [
          "The hypothesis is proved",
          "95 % of the data are correct",
          "The sample size was 5 %",
          "There is less than a 5 % probability the result is due to chance"
        ],
        "answer": 3,
        "why": "p < 0.05 means a result this large would occur by chance less than 5 % of the time."
      },
      {
        "q": "rs = 0.83 for six pairs; the critical value is 0.886. What should you conclude?",
        "options": [
          "The correlation is not significant; accept the null hypothesis",
          "The correlation is significant",
          "There is a negative correlation",
          "The test cannot be used"
        ],
        "answer": 0,
        "why": "The calculated value is below the critical value."
      },
      {
        "q": "The ±2 SM error bars of two means overlap widely. What does this suggest?",
        "options": [
          "The difference is definitely significant",
          "The difference is probably not significant",
          "The data are not normally distributed",
          "The sample sizes are equal"
        ],
        "answer": 1,
        "why": "Overlapping 95 % confidence intervals suggest the means may not truly differ."
      }
    ],
    "written": {
      "prompt": "A dihybrid cross was expected to give a 9 : 3 : 3 : 1 ratio. Of 160 offspring, Kavi counted 96, 28, 26 and 10 in the four phenotype classes. (a) State the null hypothesis. (b) Calculate χ². (c) The critical value at p = 0.05 for 3 degrees of freedom is 7.82. State and explain your conclusion.",
      "outline": "(a) There is no significant difference between observed and expected numbers; any difference is due to chance. (b) Expected: 90, 30, 30, 10. (96 − 90)²/90 = 36/90 = 0.40; (28 − 30)²/30 = 4/30 = 0.13; (26 − 30)²/30 = 16/30 = 0.53; (10 − 10)²/10 = 0. χ² = 1.07 (1.06–1.07). (c) df = 3; 1.07 < 7.82, so accept the null hypothesis: the results fit 9 : 3 : 3 : 1; difference due to chance (probability greater than 0.05)."
    },
    "cards": [
      [
        "Chi-squared formula",
        "χ² = Σ(O − E)²/E"
      ],
      [
        "When to use Spearman's rank",
        "Testing correlation in ranked or non-normally distributed data."
      ],
      [
        "Standard error of the mean",
        "s ÷ √n"
      ],
      [
        "Calculated value > critical value means…",
        "Reject the null hypothesis: significant."
      ],
      [
        "Divide by what in a sample standard deviation?",
        "n − 1."
      ],
      [
        "Pearson or Spearman for ranked data?",
        "Spearman's rank."
      ],
      [
        "Minimum pairs for Spearman's rank",
        "At least 5 (ideally 10 or more)."
      ],
      [
        "Two-part conclusion for a statistical test",
        "Statistical decision, then its biological meaning."
      ]
    ],
    "practice": [
      {
        "prompt": "The masses (g) of five snails were 3, 5, 5, 7 and 10. (a) Calculate the mean. (b) Calculate the standard deviation, s = √[Σ(x − x̄)² ÷ (n − 1)]. (c) Calculate the standard error of the mean.",
        "outline": "(a) 30 ÷ 5 = 6.0 g [1]. (b) Deviations −3, −1, −1, 1, 4; squares 9, 1, 1, 1, 16; Σ = 28 [1]; 28 ÷ 4 = 7; s = √7 = 2.65 g [1]. (c) SM = 2.65 ÷ √5 = 2.65 ÷ 2.236 = 1.18 g [1]."
      },
      {
        "prompt": "A student measured the length of 10 limpet shells on an exposed rocky shore (mean 32.0 mm, s = 3.0 mm) and 10 on a sheltered shore (mean 28.5 mm, s = 4.0 mm). (a) State a null hypothesis and justify the use of a t-test. (b) Calculate t, using t = |x̄₁ − x̄₂| ÷ √(s₁²/n₁ + s₂²/n₂). (c) The critical value for 18 degrees of freedom at p = 0.05 is 2.10. Give a conclusion. (d) Suggest why a correlation between wave exposure and shell length would not prove that waves cause the difference.",
        "outline": "(a) No significant difference between mean shell lengths on the two shores [1]; comparing two means of continuous, (approximately) normally distributed data [1]. (b) s₁²/n₁ = 9/10 = 0.9; s₂²/n₂ = 16/10 = 1.6; sum 2.5; √2.5 = 1.58 [1]; t = 3.5 ÷ 1.58 = 2.21 [1]. (c) 2.21 > 2.10, reject null hypothesis [1]; limpets on the exposed shore are significantly longer; probability of difference due to chance < 5 % [1]. (d) Other factors differ between shores (food, predators, temperature, age of limpets) and could cause the difference; only a controlled experiment shows cause [1]."
      }
    ]
  },
  {
    "id": "practical-a2",
    "grade": 13,
    "title": "Planning, analysis and evaluation",
    "summary": "How to plan a fair investigation, process and present the results, and evaluate the method and conclusions, as tested in the A Level planning paper.",
    "sections": [
      {
        "title": "Planning an investigation",
        "body": "Start from a **testable hypothesis**: \"As light intensity increases, the rate of photosynthesis of pondweed increases.\"\n\n**Variables:**\n- **Independent:** what you change (light intensity, by distance of lamp).\n- **Dependent:** what you measure (volume of oxygen collected per minute).\n- **Standardised (controlled):** temperature (water bath), CO₂ (add the same mass of sodium hydrogencarbonate), same plant and length of stem, same time for each reading.\n\n**Range and intervals:** at least **five values** of the independent variable, e.g. lamp at 10, 15, 20, 25 and 30 cm. Light intensity is proportional to **1/d²**: moving the lamp from 10 cm to 20 cm reduces the intensity to **one quarter**.\n\n**Repeats:** at least three at each value, to spot anomalies and calculate a mean.\n\n**Control experiment:** shows the effect is caused by the independent variable, e.g. a boiled plant, or a tube with no plant.\n\n**Equipment detail:** name sizes and precision: 10 cm³ syringe, thermometer reading to 0.5 °C, stopwatch.\n\n**Risk assessment:** e.g. lamp gets hot: keep water away from the plug; use a heat shield."
      },
      {
        "title": "Analysis and evaluation",
        "body": "**Processing data:**\n- Calculate **means** (exclude anomalies, and say so).\n- Calculate **rates** (e.g. 12 cm³ in 4 min = **3.0 cm³ min⁻¹**) and **percentage changes**: (new − old) ÷ old × 100.\n- Plot the independent variable on the **x-axis**, with labelled axes and units; draw a smooth curve or line of best fit; add **error bars** (range or ±2 SM).\n\n**Conclusions:** describe the trend with figures, say whether it supports the hypothesis and link to biology. Use statistics where possible (a t-test, chi-squared or correlation coefficient).\n\n**Evaluation:**\n| Term | Meaning |\n|---|---|\n| **accurate** | close to the true value |\n| **precise** | repeated readings close together |\n| **reliable / repeatable** | the same results when repeated |\n| **valid** | measures what it claims, other variables controlled |\n\n**Sources of error:** **systematic** errors (thermometer always reads 1 °C high) shift every reading; **random** errors (judging an end point) cause scatter. Suggest specific improvements: a colorimeter instead of judging colour by eye; a data logger; a thermostatically controlled water bath; more repeats; smaller intervals near a peak."
      },
      {
        "title": "Making solutions and measuring precisely",
        "body": "**Proportional dilution** makes a range of concentrations from one stock solution. To make 10 cm³ of each from a 1.0 mol dm⁻³ stock:\n\n| Concentration / mol dm⁻³ | Stock / cm³ | Distilled water / cm³ |\n|---|---|---|\n| 1.0 | 10.0 | 0.0 |\n| 0.8 | 8.0 | 2.0 |\n| 0.6 | 6.0 | 4.0 |\n| 0.4 | 4.0 | 6.0 |\n| 0.2 | 2.0 | 8.0 |\n\nVolume of stock = (concentration wanted ÷ stock concentration) × final volume.\n\n**Serial dilution** gives a range over several orders of magnitude: take 1 cm³ of solution, add 9 cm³ water and mix (a 1 in 10 dilution), then repeat with the new solution: 1.0 → 0.1 → 0.01 → 0.001 mol dm⁻³. Useful for bacterial counts and for very dilute hormones or antibiotics.\n\n**Choosing apparatus:**\n\n| Apparatus | Typical uncertainty |\n|---|---|\n| 10 cm³ measuring cylinder | ±0.5 cm³ (wide; avoid for small volumes) |\n| 10 cm³ graduated pipette or syringe | ±0.1 cm³ |\n| burette | ±0.05 cm³ per reading |\n| digital balance (2 d.p.) | ±0.01 g |\n| thermometer (1 °C divisions) | ±0.5 °C |\n\n**Percentage error** = uncertainty ÷ measured value × 100. Measuring 5.0 cm³ in a 10 cm³ cylinder (±0.5 cm³) gives a 10 % error; with a syringe (±0.1 cm³) only 2 %.\n\n**Colorimetry:** select a filter of the complementary colour, zero the instrument with a blank (water or the solution without the coloured substance), then read absorbance or transmission. To turn readings into concentrations, first make a **calibration curve** from solutions of known concentration, then read unknowns off the curve."
      },
      {
        "title": "Writing a full method",
        "body": "A strong plan answers **\"what, how much, how, how many times, how safely\"**. For example, the effect of temperature on the activity of the enzyme catalase:\n\n1. **Apparatus**: boiling tubes, 10 cm³ syringes, thermostatically controlled water baths at 20, 30, 40, 50 and 60 °C, gas syringe or upturned measuring cylinder, stopwatch.\n2. **Preparation**: place 5.0 cm³ of hydrogen peroxide (same concentration, same pH buffer) and, separately, 1.0 cm³ of catalase solution in the water bath for **10 minutes to equilibrate**.\n3. **Measurement**: mix, start the stopwatch, record the volume of oxygen every 30 s for 3 minutes; calculate the **initial rate** from the gradient of the first part of the graph.\n4. **Repeats**: three at each temperature; calculate the mean and identify anomalies.\n5. **Control**: boiled (denatured) catalase at each temperature, to show oxygen comes from enzyme action.\n6. **Standardised variables**: concentration and volume of H₂O₂ and enzyme, pH (buffer), time of measurement.\n7. **Risks**: H₂O₂ is an irritant (eye protection, gloves); hot water (care at 60 °C).\n\n**Ethical points** with living organisms: use the minimum number, return animals to their habitat, avoid causing distress; use plant tissue or microorganisms where possible.\n\n**Data presentation:** a results table with the independent variable in the first column, units in the column headings (not in the cells), and a consistent number of decimal places matching the precision of the apparatus."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: dilution**\n\nTo make 20 cm³ of 0.25 mol dm⁻³ sucrose from a 1.0 mol dm⁻³ stock: (0.25 ÷ 1.0) × 20 = **5.0 cm³ stock + 15.0 cm³ water**.\n\n**Example 2: percentage error**\n\nA 20.0 cm³ volume measured with a ±0.5 cm³ cylinder: 0.5 ÷ 20.0 × 100 = **2.5 %**. Using a burette (two readings, ±0.10 cm³): 0.10 ÷ 20.0 × 100 = **0.5 %**.\n\n**Example 3: reading a calibration curve**\n\nKnown glucose solutions (0, 2, 4, 6, 8 mmol dm⁻³) are tested with Benedict's reagent; after filtering off the precipitate, the remaining blue solution is put in a colorimeter. Absorbance falls steadily as glucose rises (more Cu²⁺ is removed). An unknown with absorbance midway between the 4 and 6 mmol dm⁻³ standards is about **5 mmol dm⁻³**.\n\n**Example 4: evaluating results**\n\nRepeat readings at 40 °C: 12.0, 12.5, 18.5 cm³. The 18.5 is **anomalous**; exclude it and give the mean of the other two, **12.3 cm³** (12.25 rounded). Possible cause: the tubes were not equilibrated, or the enzyme was not measured accurately. Improvement: use a syringe instead of a measuring cylinder and allow 10 minutes in the water bath."
      },
      {
        "title": "Common mistakes",
        "body": "- **Vague variables**: \"amount of enzyme\" instead of \"volume and concentration of catalase solution\".\n- **Too few values** of the independent variable (fewer than five) or a range that misses the important part (e.g. not reaching the optimum).\n- **No equilibration time** before mixing at different temperatures.\n- **Units in table cells** or mixed numbers of decimal places in one column.\n- **Joining points dot-to-dot** when a line or smooth curve of best fit is expected.\n- **Unspecific improvements** like \"be more careful\" or \"use better equipment\". Name the equipment and say why it helps."
      },
      {
        "title": "Exam tips",
        "body": "- Planning answers are marked against a checklist: **IV with values, DV with how measured, standardised variables with how controlled, repeats, control, risk**. Make sure each one is visible, for example as a numbered list.\n- State a **hypothesis** that predicts a direction and gives a biological reason.\n- Choose a **statistical test** that fits the data and say what null hypothesis it would test.\n- In evaluation, separate **systematic** errors (affect all readings in one direction) from **random** errors (scatter)."
      }
    ],
    "facts": [
      {
        "name": "Variables",
        "note": "Independent (changed), dependent (measured), standardised (kept constant)."
      },
      {
        "name": "Light intensity",
        "note": "Proportional to 1/d², where d is the distance from the lamp."
      },
      {
        "name": "Percentage change",
        "note": "(new value − original value) ÷ original value × 100."
      },
      {
        "name": "Accuracy and precision",
        "note": "Accurate = close to true value; precise = repeated readings close together."
      },
      {
        "name": "Proportional dilution",
        "note": "Volume of stock = (concentration wanted ÷ stock concentration) × final volume."
      },
      {
        "name": "Serial dilution",
        "note": "Repeated 1 in 10 dilutions: 1.0 → 0.1 → 0.01 → 0.001."
      },
      {
        "name": "Percentage error",
        "note": "Uncertainty ÷ measured value × 100."
      },
      {
        "name": "Calibration curve",
        "note": "A graph from known concentrations used to convert readings for unknown samples into concentrations."
      }
    ],
    "quiz": [
      {
        "q": "A lamp is moved from 20 cm to 10 cm from a plant. The light intensity:",
        "options": [
          "halves",
          "doubles",
          "becomes four times greater",
          "stays the same"
        ],
        "answer": 2,
        "why": "Intensity ∝ 1/d²; halving d multiplies intensity by 2² = 4."
      },
      {
        "q": "In an investigation of temperature on enzyme activity, which is a standardised variable?",
        "options": [
          "Temperature",
          "Rate of reaction",
          "Time taken for colour change",
          "Enzyme concentration"
        ],
        "answer": 3,
        "why": "Enzyme concentration must be kept the same; temperature is the independent variable."
      },
      {
        "q": "A seedling grows from 40 mm to 50 mm. What is the percentage increase?",
        "options": [
          "25 %",
          "20 %",
          "10 %",
          "80 %"
        ],
        "answer": 0,
        "why": "(50 − 40) ÷ 40 × 100 = 25 %."
      },
      {
        "q": "Repeated readings are very close together but all 2 °C above the true value. They are:",
        "options": [
          "accurate and precise",
          "precise but not accurate",
          "accurate but not precise",
          "neither, they are random"
        ],
        "answer": 1,
        "why": "Close together = precise; consistently off = systematic error, not accurate."
      },
      {
        "q": "What volume of 1.0 mol dm⁻³ stock is needed to make 10 cm³ of a 0.4 mol dm⁻³ solution?",
        "options": [
          "0.4 cm³",
          "6.0 cm³",
          "4.0 cm³",
          "2.5 cm³"
        ],
        "answer": 2,
        "why": "(0.4 ÷ 1.0) × 10 = 4.0 cm³, made up to 10 cm³ with water."
      },
      {
        "q": "A 1.0 mol dm⁻³ solution undergoes three serial 1 in 10 dilutions. What is the final concentration?",
        "options": [
          "0.3 mol dm⁻³",
          "0.1 mol dm⁻³",
          "0.01 mol dm⁻³",
          "0.001 mol dm⁻³"
        ],
        "answer": 3,
        "why": "Each step divides by 10: 1.0 → 0.1 → 0.01 → 0.001."
      },
      {
        "q": "20.0 cm³ is measured with a ±0.5 cm³ measuring cylinder. What is the percentage error?",
        "options": [
          "2.5 %",
          "0.5 %",
          "25 %",
          "10 %"
        ],
        "answer": 0,
        "why": "0.5 ÷ 20.0 × 100 = 2.5 %."
      },
      {
        "q": "Why are enzyme and substrate solutions left in the water bath before mixing?",
        "options": [
          "To kill microorganisms",
          "So they reach the experimental temperature",
          "To dissolve the enzyme",
          "To change the pH"
        ],
        "answer": 1,
        "why": "Equilibrating ensures the reaction happens at the intended temperature from the start."
      },
      {
        "q": "What is a calibration curve used for?",
        "options": [
          "To choose the colour filter",
          "To find the optimum temperature",
          "To convert instrument readings for unknowns into concentrations",
          "To measure the volume of gas"
        ],
        "answer": 2,
        "why": "Known standards give a curve that unknown readings can be read from."
      },
      {
        "q": "Which is a suitable control for an enzyme investigation?",
        "options": [
          "Using more enzyme",
          "Using a higher temperature",
          "Using a different substrate",
          "Using boiled (denatured) enzyme solution"
        ],
        "answer": 3,
        "why": "It shows that the change measured is caused by active enzyme."
      }
    ],
    "written": {
      "prompt": "Plan an investigation into the effect of sucrose concentration on the rate of respiration of yeast. Include: the hypothesis, the independent, dependent and standardised variables, the range of concentrations, how you would measure the rate, a control, and one safety precaution.",
      "outline": "Hypothesis: rate of respiration increases with sucrose concentration (up to a point). IV: sucrose concentration, e.g. 0, 2, 4, 6, 8, 10 % (at least five, made by dilution of a 10 % stock). DV: volume of CO₂ per minute (gas syringe or counting bubbles), or time for methylene blue/DCPIP to decolourise. Standardised: temperature (water bath, e.g. 30 °C), volume and mass of yeast, volume of solution, pH (buffer), acclimatisation time. Repeat three times and calculate mean. Control: boiled yeast or no-sucrose tube. Safety: wear eye protection; care with hot water bath. Mention rate = volume ÷ time."
    },
    "cards": [
      [
        "Independent variable",
        "The variable you deliberately change."
      ],
      [
        "Why repeat readings?",
        "To spot anomalies and calculate a reliable mean."
      ],
      [
        "Systematic error",
        "An error that shifts every reading by the same amount."
      ],
      [
        "Purpose of a control",
        "Shows the result is caused by the independent variable."
      ],
      [
        "How to make a 1 in 10 dilution",
        "1 cm³ of solution + 9 cm³ of water, mixed."
      ],
      [
        "Uncertainty of a 10 cm³ measuring cylinder",
        "About ±0.5 cm³."
      ],
      [
        "Where do units go in a results table?",
        "In the column headings, not in the cells."
      ],
      [
        "Why equilibrate solutions?",
        "So they are at the experimental temperature before mixing."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Show how you would make 10 cm³ each of 0.2, 0.4, 0.6, 0.8 and 1.0 % starch solution from a 1.0 % stock. (b) Calculate the percentage error when 4.0 cm³ is measured using a syringe with an uncertainty of ±0.1 cm³. (c) Suggest why a syringe is better than a 10 cm³ measuring cylinder here.",
        "outline": "(a) Table: 2, 4, 6, 8, 10 cm³ stock with 8, 6, 4, 2, 0 cm³ water respectively [2]. (b) 0.1 ÷ 4.0 × 100 = 2.5 % [1]. (c) Smaller uncertainty (±0.1 vs ±0.5 cm³), so smaller percentage error for small volumes [1]."
      },
      {
        "prompt": "Plan an investigation into the effect of pH on the activity of amylase, using starch and iodine solution. Include: a hypothesis; the independent variable with values and how they are produced; how the dependent variable is measured and turned into a rate; at least four standardised variables and how each is controlled; repeats; a control; how you would present and analyse the results; and one risk with its precaution.",
        "outline": "Hypothesis: activity highest at an optimum pH (about 7), lower either side because of changes in ionisation of R-groups in the active site [1]. IV: pH 4, 5, 6, 7, 8, 9 using buffer solutions [1]. DV: time for starch to disappear — take a drop every 30 s onto iodine in a spotting tile until it stays orange-brown; rate = 1/time [2]. Standardised: temperature (water bath, e.g. 35 °C), concentration and volume of amylase, concentration and volume of starch, volume of buffer, equilibrate 5 min before mixing [2]. Repeats: three at each pH, mean, anomalies identified [1]. Control: boiled amylase at each pH [1]. Presentation: table with units in headings; graph of rate against pH, points joined with smooth curve, error bars [1]. Risk: iodine stains/irritant — eye protection; wipe spills [1]."
      }
    ]
  },
  {
    "id": "data-questions",
    "grade": 13,
    "title": "Answering data questions",
    "summary": "How to read graphs and tables, describe and explain trends, carry out calculations and use the command words correctly.",
    "sections": [
      {
        "title": "Describe, explain, compare and suggest",
        "body": "A large share of the A Level marks come from data you have never seen before. Read the **axes, units and labels** before anything else.\n\n**Command words:**\n| Word | What to do |\n|---|---|\n| **Describe** | Say what the data show: the trend, with **figures from the graph** (and units). No reasons. |\n| **Explain** | Give the **biological reasons** for the pattern. |\n| **Compare** | Give similarities **and** differences, with a comparative word (\"higher than\") and figures for both. |\n| **Suggest** | Apply your knowledge to an unfamiliar situation; more than one answer may be accepted. |\n| **Calculate** | Show working; give units and sensible significant figures. |\n\n**A full description** of a curve includes:\n- the overall trend (increases, then levels off)\n- the **key points**: where it peaks, starts to level, or changes gradient, quoted as coordinates\n- figures with units: \"rises from 5.0 to 8.0 mmol dm⁻³ between 0 and 30 minutes\"\n\n**Avoid** vague words like \"it goes up then down\". Do not explain when asked only to describe; you get no extra marks and lose time."
      },
      {
        "title": "Calculations from data",
        "body": "**Percentage change** = (final − initial) ÷ initial × 100. A rise from 40 to 50 is +25 %; a fall from 50 to 40 is −20 %.\n\n**Rate from a graph:** for a straight line, rate = change in y ÷ change in x. For a curve, draw a **tangent** at the point and find its gradient.\n\n**Worked example:** oxygen produced rises from 2 cm³ at 1 min to 14 cm³ at 5 min. Rate = (14 − 2) ÷ (5 − 1) = 12 ÷ 4 = **3.0 cm³ min⁻¹**.\n\n**Ratio:** simplify to 1 : n or n : 1, e.g. surface area to volume of a 2 cm cube: 24 : 8 = **3 : 1**.\n\n**Magnification** = image size ÷ actual size; convert units first (1 mm = 1000 µm).\n\n**Checks before moving on:**\n- Does the answer make sense? (A rate of 300 cm³ min⁻¹ from a pondweed is not plausible.)\n- Are the **units** given?\n- Is the number of **significant figures** no more than in the data?\n\n**Correlation vs cause:** two variables rising together does not prove one causes the other; say \"is correlated with\" unless an experiment controlled other variables."
      },
      {
        "title": "Reading unusual graphs and tables",
        "body": "**Before answering, spend 30 seconds on the data:**\n1. Read the **title**, the **axes** (what is plotted, against what) and the **units**.\n2. Check the **scale**: does it start at zero? Is it **logarithmic** (each major division ×10)?\n3. Look for a **key** when there are several lines, and note which line is which.\n4. Notice **error bars** or ranges, which show how variable the data are.\n\n**Logarithmic scales** compress very large ranges, such as bacterial numbers. A rise from 10² to 10⁶ is a **10 000-fold** increase, even though it looks like a short climb on the graph.\n\n**Two y-axes:** read each line against its **own** axis; examiners often test this.\n\n**Kite diagrams** show the abundance of each species along a transect: the width of the kite at each point shows how common the species is there.\n\n**Anomalous results** are values that do not fit the pattern. Identify them, say why (for example, a value much higher than its repeats), and leave them out of the mean.\n\n**Describing a relationship between two variables:**\n- \"As X increases, Y increases\" (positive correlation), or decreases;\n- say whether it is **proportional** (a straight line through the origin) or not;\n- note where the pattern **changes**: a peak, a plateau, or a change in gradient, with coordinates."
      },
      {
        "title": "Writing strong explanations",
        "body": "A good explanation links the data to biology in a **chain**: **observation → biological reason → effect**.\n\n**Example structure for an enzyme graph** (rate rises from 10 °C to a peak at 40 °C, then falls to zero at 60 °C):\n- **10–40 °C:** \"The rate increases because molecules have more **kinetic energy**, so there are more frequent **successful collisions** between enzyme and substrate, forming more **enzyme–substrate complexes** per second.\"\n- **Above 40 °C:** \"Hydrogen and ionic bonds in the enzyme break, the **tertiary structure** and the **shape of the active site** change, so the substrate no longer fits; the enzyme is **denatured**.\"\n\n**\"Suggest\" questions** have no single right answer. Use the clues in the question, give a reason, and offer more than one idea if the marks allow. For example: \"Suggest why the population fell in 2010\" → a new predator, disease, food shortage, or habitat loss, linked to any information given.\n\n**Linking to statistics:** if the question gives error bars or test results, say whether the difference is **significant** before drawing a firm conclusion.\n\n**Precise vocabulary** wins marks: *water potential*, *complementary shape*, *allele frequency*, *selection pressure*, *negative feedback*, *limiting factor*."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: magnification**\n\nAn image of a cell is 30 mm long; the actual cell is 15 µm. Convert: 30 mm = 30 000 µm. Magnification = 30 000 ÷ 15 = **× 2000**.\n\n**Example 2: a logarithmic growth curve**\n\nBacteria rise from 10² to 10⁶ cells cm⁻³ in 4 hours.\n- Increase = 10⁶ ÷ 10² = **10 000 times**.\n- Number of doublings: 2ⁿ = 10 000, so n ≈ 13.3.\n- Generation time ≈ 240 min ÷ 13.3 ≈ **18 minutes**.\n\n**Example 3: rate per unit**\n\nA root grows 18 mm in 6 hours. Rate = 18 ÷ 6 = **3.0 mm h⁻¹**. A pondweed releases 18 mm of gas in a capillary in 6 minutes: 3.0 mm min⁻¹ = **180 mm h⁻¹**.\n\n**Example 4: describe then compare**\n\n| Time / min | Person A glucose / mmol dm⁻³ | Person B glucose / mmol dm⁻³ |\n|---|---|---|\n| 0 | 5.0 | 7.0 |\n| 60 | 7.5 | 13.0 |\n| 120 | 5.5 | 12.0 |\n\n**Compare:** both rise after the drink; B starts higher (7.0 vs 5.0), peaks much higher (13.0 vs 7.5), and stays high at 120 min (12.0) while A returns almost to the start (5.5). **Suggest:** B may have diabetes: little insulin, or cells responding poorly to it."
      },
      {
        "title": "Common mistakes",
        "body": "- **Quoting figures without units**, or reading the wrong axis on a two-axis graph.\n- **Describing only the start and end** of a curve and missing the peak or plateau.\n- **Comparing without comparative words** or without figures for **both** sets.\n- **Calculating percentage change from the wrong starting value.** Always divide by the **original** value.\n- **Giving too many significant figures**, more than the data justify.\n- **Using \"it\" without saying what \"it\" is**: name the variable (\"the rate of photosynthesis\")."
      },
      {
        "title": "Exam tips",
        "body": "- Underline the **command word** and the **number of marks** before writing.\n- Quote **at least two data points** with units in any \"describe\" answer worth 3 or more marks.\n- Lay out calculations: formula, substitution, answer with units; you can earn method marks even with an arithmetic slip.\n- In \"explain\" answers, use the biology of the topic the data come from, even if the context is new to you."
      }
    ],
    "facts": [
      {
        "name": "Describe",
        "note": "State the trend with figures and units from the data; no explanation."
      },
      {
        "name": "Explain",
        "note": "Give biological reasons for the pattern in the data."
      },
      {
        "name": "Percentage change",
        "note": "(final − initial) ÷ initial × 100."
      },
      {
        "name": "Rate from a curve",
        "note": "Draw a tangent at the point; rate equals its gradient."
      },
      {
        "name": "Magnification",
        "note": "Image size ÷ actual size, in the same units (1 mm = 1000 µm)."
      },
      {
        "name": "Logarithmic scale",
        "note": "Each major division is ten times the previous one; used for very large ranges."
      },
      {
        "name": "Anomalous result",
        "note": "A value that does not fit the pattern; identify it and exclude it from the mean."
      },
      {
        "name": "Compare",
        "note": "Give similarities and differences, with comparative words and figures for both sets."
      }
    ],
    "quiz": [
      {
        "q": "A question says \"Describe the results\". What should you NOT do?",
        "options": [
          "Quote figures with units",
          "Give the overall trend",
          "Explain why the pattern happens",
          "Mention where the curve levels off"
        ],
        "answer": 2,
        "why": "Describe asks only for what the data show, not reasons."
      },
      {
        "q": "Blood glucose falls from 8.0 to 6.0 mmol dm⁻³. What is the percentage change?",
        "options": [
          "−33 %",
          "−25 %",
          "+25 %",
          "−2 %"
        ],
        "answer": 1,
        "why": "(6.0 − 8.0) ÷ 8.0 × 100 = −25 %."
      },
      {
        "q": "A tangent drawn to a curve passes through (0, 2) and (4, 10). What is the rate at that point?",
        "options": [
          "2",
          "8",
          "0.5",
          "3"
        ],
        "answer": 0,
        "why": "Gradient = (10 − 2) ÷ (4 − 0) = 8 ÷ 4 = 2."
      },
      {
        "q": "Which phrase is best for a \"compare\" question?",
        "options": [
          "Both go up",
          "A is high",
          "B changes",
          "Rate at 30 °C is 4.5, higher than 2.0 at 20 °C"
        ],
        "answer": 3,
        "why": "It uses figures for both and a comparative word."
      },
      {
        "q": "An image is 30 mm long and the real object is 15 µm. What is the magnification?",
        "options": [
          "× 2000",
          "× 2",
          "× 200",
          "× 20 000"
        ],
        "answer": 0,
        "why": "30 mm = 30 000 µm; 30 000 ÷ 15 = 2000."
      },
      {
        "q": "On a log scale, bacteria rise from 100 to 1 000 000 cells cm⁻³. How many times larger is the population?",
        "options": [
          "100 times",
          "10 000 times",
          "1 000 000 times",
          "6 times"
        ],
        "answer": 1,
        "why": "1 000 000 ÷ 100 = 10 000."
      },
      {
        "q": "A value falls from 80 to 60. What is the percentage change?",
        "options": [
          "+25 %",
          "−20 %",
          "−25 %",
          "−33 %"
        ],
        "answer": 2,
        "why": "(60 − 80) ÷ 80 × 100 = −25 %."
      },
      {
        "q": "What does a 'suggest' question expect?",
        "options": [
          "A definition learned by heart",
          "Only figures from the graph",
          "A repeat of the question",
          "A reasoned idea applying your knowledge to a new situation"
        ],
        "answer": 3,
        "why": "Suggest questions accept plausible, biologically sound reasons."
      },
      {
        "q": "What is an anomalous result?",
        "options": [
          "A value that does not fit the pattern of the others",
          "The highest value in a table",
          "The mean of the repeats",
          "A value with units"
        ],
        "answer": 0,
        "why": "It differs markedly from repeats or the trend, so it is excluded from the mean."
      },
      {
        "q": "A pondweed produces 18 mm of gas in a capillary in 6 minutes. What is the rate per hour?",
        "options": [
          "3 mm h⁻¹",
          "180 mm h⁻¹",
          "108 mm h⁻¹",
          "30 mm h⁻¹"
        ],
        "answer": 1,
        "why": "3.0 mm min⁻¹ × 60 = 180 mm h⁻¹."
      }
    ],
    "written": {
      "prompt": "Jean drank a glucose solution after fasting. His blood glucose concentration (mmol dm⁻³) was: 0 min 5.0; 30 min 8.0; 60 min 6.5; 120 min 5.0. (a) Describe the changes. (b) Calculate the percentage increase between 0 and 30 minutes. (c) Explain the changes between 30 and 120 minutes.",
      "outline": "(a) Rises from 5.0 to a peak of 8.0 at 30 min; then falls to 6.5 at 60 min and returns to 5.0 (starting value) by 120 min. Figures with units used. (b) (8.0 − 5.0) ÷ 5.0 × 100 = 60 %. (c) High glucose detected by β cells of the islets of Langerhans; insulin secreted; binds receptors on liver and muscle cells; more GLUT4 transporters in muscle cell membranes, more glucose uptake; glucose converted to glycogen (glycogenesis), increased respiration; glucose falls back to the set point (negative feedback)."
    },
    "cards": [
      [
        "Describe vs explain",
        "Describe: what happens, with figures. Explain: why it happens."
      ],
      [
        "How to find a rate on a curve",
        "Draw a tangent and calculate its gradient."
      ],
      [
        "Percentage change formula",
        "(final − initial) ÷ initial × 100"
      ],
      [
        "Correlation proves cause?",
        "No: it only shows the variables are related."
      ],
      [
        "First three things to check on a graph",
        "Axes and units, scale (log?), key."
      ],
      [
        "Explanation chain",
        "Observation → biological reason → effect."
      ],
      [
        "mm to µm",
        "× 1000."
      ],
      [
        "Two-axis graph trap",
        "Read each line against its own axis."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) A mitochondrion is 2.5 µm long and appears 50 mm long in a photograph. Calculate the magnification. (b) A population of beetles falls from 240 to 180. Calculate the percentage change. (c) State what you should do with an anomalous result when calculating a mean.",
        "outline": "(a) 50 mm = 50 000 µm [1]; 50 000 ÷ 2.5 = × 20 000 [1]. (b) (180 − 240) ÷ 240 × 100 = −25 % [1]. (c) Identify it and leave it out of the mean (and say so) [1]."
      },
      {
        "prompt": "The rate of an enzyme reaction (arbitrary units) was: 10 °C 8; 20 °C 16; 30 °C 30; 40 °C 42; 50 °C 20; 60 °C 0. (a) Describe the results. (b) Calculate the percentage increase in rate from 20 °C to 40 °C. (c) Explain the results between 10 °C and 40 °C and between 40 °C and 60 °C. (d) Suggest how the experiment could be improved to find the optimum temperature more precisely.",
        "outline": "(a) Rate increases from 8 at 10 °C to a peak of 42 at 40 °C [1]; then falls steeply to 20 at 50 °C and 0 at 60 °C [1]. (b) (42 − 16) ÷ 16 × 100 = 162.5 % (≈ 163 %) [1]. (c) Rising: more kinetic energy, more frequent successful collisions, more enzyme–substrate complexes formed [2]; falling: bonds (H, ionic) holding tertiary structure break, active site changes shape, substrate no longer fits, enzyme denatured; at 60 °C fully denatured [2]. (d) Take readings at smaller intervals between 35 °C and 50 °C (e.g. every 2 °C), with repeats [1]."
      }
    ]
  },
  {
    "id": "revision-a2-biology",
    "grade": 13,
    "title": "A Level Biology revision",
    "summary": "Linking the A Level topics together, revising efficiently and approaching the structured and planning papers with confidence.",
    "sections": [
      {
        "title": "Themes that link the course",
        "body": "The A Level papers test AS and A2 content together. Revise by **themes** as well as topics:\n\n- **ATP and membranes:** chemiosmosis in respiration and photosynthesis; active transport; the Na⁺/K⁺ pump in neurones.\n- **Proteins and shape:** enzymes, receptors, antibodies, channel proteins, haemoglobin; mutations change the sequence and so the shape.\n- **Control:** negative feedback in homeostasis (glucose, water, temperature), nerve impulses, hormones, plant growth regulators, gene control by transcription factors.\n- **Variation and evolution:** mutation, meiosis, Hardy–Weinberg, natural selection, speciation, classification and conservation.\n- **Data skills:** statistics tests, percentage change, rates and graphs appear in every paper.\n\n**Concept map:** draw one per theme with arrows labelled by process (\"insulin increases glucose uptake via GLUT4\").\n\n**Mixed practice:** answer questions from three different topics in one sitting. This trains you to recognise what a question is really testing."
      },
      {
        "title": "Exam approach",
        "body": "**Structured questions:**\n- Mark allocation tells you how many points to make: a 4-mark answer needs about four distinct points.\n- Use **precise terms**: \"water potential\", \"complementary shape\", \"voltage-gated channels\", \"allele frequency\".\n- Use figures from data and units.\n- For extended answers, plan in the margin with a few words, then write in a logical order.\n\n**Planning, analysis and evaluation paper:**\n- Name variables precisely, with units and how you will measure them.\n- Give a realistic range and interval and a control.\n- Choose the right statistical test and state the null hypothesis.\n\n**Common slips:**\n| Slip | Better |\n|---|---|\n| \"Energy is made\" | energy is **released** or **transferred** |\n| \"Enzymes are killed\" | enzymes are **denatured** |\n| \"Gene for blue eyes\" | **allele** for blue eyes |\n| \"Insulin turns glucose into glycogen\" | insulin **stimulates** cells to convert glucose |\n\n**Final weeks:** a timed paper each week, marked with the published mark scheme; keep a list of errors and turn each into a flashcard."
      },
      {
        "title": "Topic checklist",
        "body": "Tick each item only when you can explain it **without notes**.\n\n**Energy and respiration**\n- ATP structure and roles; glycolysis, link reaction, Krebs cycle and oxidative phosphorylation with sites and products; RQ; anaerobic respiration; respirometers.\n\n**Photosynthesis**\n- Chloroplast structure; photosystems and pigments; cyclic and non-cyclic photophosphorylation; Calvin cycle; limiting factors; C4 plants such as sugar cane.\n\n**Homeostasis**\n- Negative feedback; temperature control; kidney structure and function; ADH; insulin, glucagon and cAMP; glucose test strips and biosensors; ABA and stomata.\n\n**Control and coordination**\n- Receptors, neurones, action potentials, synapses; muscle contraction; menstrual cycle hormones and contraception; plant responses (auxin, gibberellin, Venus fly trap).\n\n**Inherited change**\n- Meiosis; genetic crosses (monohybrid, dihybrid, sex-linked, codominance, linkage, epistasis); mutations; lac operon; transcription factors.\n\n**Selection and evolution**\n- Variation; natural and artificial selection; Hardy–Weinberg; genetic drift, founder effect, bottlenecks; speciation; molecular evidence.\n\n**Classification, biodiversity and conservation**\n- Domains and kingdoms; viruses; sampling methods; Simpson's index; conservation methods and examples.\n\n**Genetic technology**\n- Recombinant DNA, PCR, electrophoresis, microarrays, profiling; gene therapy; screening; GM crops and animals; ethics.\n\n**Skills**\n- t-test, χ², Spearman's rank, Pearson's r, standard deviation and standard error; planning, analysis and evaluation."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a quick Hardy–Weinberg**\n\n16 % of a population show a recessive phenotype. q² = 0.16 → q = 0.4 → p = 0.6. Carriers = 2pq = **0.48**.\n\n**Example 2: chi-squared with a 1 : 1 ratio**\n\nA test cross expected 1 : 1 gave 58 and 42 (total 100). E = 50 each.\nχ² = (8² ÷ 50) + (8² ÷ 50) = 1.28 + 1.28 = **2.56**; df = 1; critical value 3.84. 2.56 < 3.84 → accept the null hypothesis: the results fit 1 : 1.\n\n**Example 3: linking topics in one answer**\n\n\"Explain why a person with type 1 diabetes may produce urine containing glucose and may feel thirsty.\"\n- No insulin → cells take up less glucose → **high blood glucose** (homeostasis).\n- Filtrate contains more glucose than **PCT co-transporters** can reabsorb → glucose in urine (kidney).\n- Glucose in the filtrate **lowers its water potential**, so less water is reabsorbed by osmosis → large volume of urine (water potential, from AS).\n- Blood water potential falls → **osmoreceptors** in the hypothalamus → thirst and ADH release (homeostasis).\n\n**Example 4: planning an 8-mark answer**\n\nQuestion: \"Describe how the structure of a chloroplast is adapted for photosynthesis.\" Plan in the margin: *thylakoids – SA – photosystems; grana; ATP synthase; small thylakoid space – gradient; stroma – enzymes, RuBisCO; DNA and ribosomes – make proteins; starch grains*. Then write one sentence per point, each linking **structure → function**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up similar words:** glycogen/glucagon, NAD/NADP, transcription/translation, chromatid/chromosome, gene/allele.\n- **Putting processes in the wrong place:** Krebs cycle (matrix), Calvin cycle (stroma), photolysis (thylakoid), ultrafiltration (glomerulus).\n- **Teleology**: \"the bacteria became resistant in order to survive\". Mutations are random; selection acts on them.\n- **Saying hormones are \"sent\" to targets.** They travel in the blood to all cells; only cells with receptors respond.\n- **Giving the answer to a different question** — for example, explaining when the command word is \"describe\".\n- **Leaving out units** in calculations and graph labels."
      },
      {
        "title": "Exam tips",
        "body": "- **Time:** roughly one minute per mark; leave a few minutes to check calculations.\n- **Extended answers:** plan briefly, then make one clear, precise point per mark, using the key term from the specification.\n- **Unfamiliar contexts** test familiar biology. Ask: which topic is this really about? (A new drug at a synapse is still a synapse question.)\n- **Last week before the exam:** rewrite your mistakes log as flashcards and test yourself daily; do one timed paper; sleep well before each exam."
      }
    ],
    "facts": [
      {
        "name": "Mark allocation",
        "note": "Roughly one distinct, precise point per mark."
      },
      {
        "name": "Energy wording",
        "note": "Energy is released or transferred, never made."
      },
      {
        "name": "Denaturation",
        "note": "Enzymes and other proteins are denatured (shape changed), not killed."
      },
      {
        "name": "Gene vs allele",
        "note": "A gene codes for a polypeptide; alleles are its alternative forms."
      },
      {
        "name": "Sites to remember",
        "note": "Krebs: matrix; Calvin cycle: stroma; photolysis: thylakoid; ultrafiltration: glomerulus/Bowman's capsule."
      },
      {
        "name": "Chi-squared critical value (1 df)",
        "note": "3.84 at p = 0.05."
      },
      {
        "name": "Teleology",
        "note": "Avoid saying organisms change 'in order to' survive; mutations are random and selection acts on them."
      }
    ],
    "quiz": [
      {
        "q": "Which process links photosynthesis and respiration?",
        "options": [
          "Glycolysis",
          "Photolysis",
          "Krebs cycle",
          "Chemiosmosis through ATP synthase"
        ],
        "answer": 3,
        "why": "Both make ATP as H⁺ flows through ATP synthase down a gradient."
      },
      {
        "q": "Which statement is written correctly?",
        "options": [
          "High temperature denatures the enzyme",
          "High temperature kills the enzyme",
          "Respiration makes energy",
          "The gene for red flowers is dominant to the gene for white"
        ],
        "answer": 0,
        "why": "Enzymes are denatured; energy is released; red and white are alleles of one gene."
      },
      {
        "q": "In a population, q² = 0.16. What is p?",
        "options": [
          "0.4",
          "0.6",
          "0.84",
          "0.36"
        ],
        "answer": 1,
        "why": "q = 0.4, so p = 1 − 0.4 = 0.6."
      },
      {
        "q": "Which hormone stimulates amylase production in germinating barley seeds?",
        "options": [
          "Auxin",
          "Insulin",
          "Gibberellin",
          "ADH"
        ],
        "answer": 2,
        "why": "Gibberellin switches on genes for amylase in the aleurone layer."
      },
      {
        "q": "Where does the Calvin cycle take place?",
        "options": [
          "Thylakoid membrane",
          "Mitochondrial matrix",
          "Stroma",
          "Cristae"
        ],
        "answer": 2,
        "why": "The light-independent reactions happen in the stroma of the chloroplast."
      },
      {
        "q": "Which hormone is released from the posterior pituitary when the blood's water potential falls?",
        "options": [
          "Insulin",
          "Glucagon",
          "FSH",
          "ADH"
        ],
        "answer": 3,
        "why": "ADH increases water reabsorption in the collecting ducts."
      },
      {
        "q": "How many degrees of freedom are there in a chi-squared test with four categories?",
        "options": [
          "3",
          "4",
          "5",
          "2"
        ],
        "answer": 0,
        "why": "df = categories − 1 = 3."
      },
      {
        "q": "Which enzyme joins DNA fragments together?",
        "options": [
          "Restriction enzyme",
          "DNA ligase",
          "Reverse transcriptase",
          "Taq polymerase"
        ],
        "answer": 1,
        "why": "Ligase seals the sugar–phosphate backbone."
      },
      {
        "q": "An RQ of 0.7 suggests that which substrate is being respired?",
        "options": [
          "Carbohydrate",
          "Protein",
          "Lipid",
          "Ethanol"
        ],
        "answer": 2,
        "why": "Lipids have an RQ of about 0.7."
      },
      {
        "q": "Which is an example of heterozygote advantage?",
        "options": [
          "Bacteria resistant to antibiotics",
          "Hybrid maize being uniform",
          "Peppered moths changing colour",
          "Sickle cell carriers being more resistant to malaria"
        ],
        "answer": 3,
        "why": "HbᴬHbˢ individuals survive malaria better than either homozygote in malarial regions."
      }
    ],
    "written": {
      "prompt": "\"ATP is central to life.\" Using examples from at least three different topics, explain how ATP is produced and how it is used in living organisms.",
      "outline": "Production: substrate-level phosphorylation in glycolysis and the Krebs cycle; oxidative phosphorylation by chemiosmosis (ETC, H⁺ gradient, ATP synthase) in mitochondria; photophosphorylation in chloroplast thylakoids. Uses (any three, explained): active transport (Na⁺/K⁺ pump restoring resting potential); muscle contraction (myosin heads detaching and re-cocking); Calvin cycle (reducing GP and regenerating RuBP); anabolic reactions such as protein synthesis; phosphorylating glucose in glycolysis. Properties: small, soluble, releases energy in small amounts, quickly regenerated. Linked correctly across topics."
    },
    "cards": [
      [
        "Name three processes that make ATP by chemiosmosis",
        "Oxidative phosphorylation, cyclic and non-cyclic photophosphorylation."
      ],
      [
        "How many points for a 4-mark answer?",
        "About four distinct, precise points."
      ],
      [
        "Gene or allele: 'the ___ for blue eyes'",
        "Allele."
      ],
      [
        "Best way to use past papers",
        "Timed, marked with the mark scheme, errors turned into flashcards."
      ],
      [
        "Time per mark in the exam",
        "About one minute."
      ],
      [
        "Glycogen vs glucagon",
        "Glycogen: storage polysaccharide; glucagon: hormone that raises blood glucose."
      ],
      [
        "Why might diabetic urine contain glucose?",
        "Filtered glucose exceeds what PCT co-transporters can reabsorb."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the site of each of these processes: the Krebs cycle, the Calvin cycle, ultrafiltration. (b) In a population, 25 % show a recessive phenotype. Calculate the frequency of carriers. (c) Give the meaning of 'negative feedback'.",
        "outline": "(a) Mitochondrial matrix [1]; chloroplast stroma [1]; glomerulus/Bowman's capsule [1]. (b) q² = 0.25, q = 0.5, p = 0.5 [1]; 2pq = 0.5 [1]. (c) A change from the set point is detected and triggers a response that reverses the change, returning it to the set point [1]."
      },
      {
        "prompt": "\"Cells communicate in many ways.\" Using examples from at least three different topics, explain how signals are passed to target cells and how the target cells respond. Include one example from plants.",
        "outline": "Credit up to 10 points, for example: nerve impulse at a cholinergic synapse — Ca²⁺ entry, ACh exocytosis, binding to receptors, Na⁺ channels open, depolarisation [2]; hormones in blood bind specific receptors — glucagon → G protein → adenylyl cyclase → cAMP → protein kinase cascade → glycogenolysis, amplification [2]; insulin → GLUT4 vesicles fuse with membrane → glucose uptake [1]; ADH → aquaporins in collecting duct [1]; menstrual cycle: FSH/LH on ovary, progesterone feedback on pituitary [1]; plant: ABA → guard cells lose K⁺ → stomata close; or gibberellin → DELLA breakdown → transcription factor → amylase gene; or auxin → proton pumps → expansins → elongation [2]; general point: only cells with complementary receptors respond; response switched off by enzymes or negative feedback [1]."
      }
    ]
  }
];
