import type { HsLesson } from "../types";

// Grade 12 biology: the full year, one lesson per unit of the year plan, in order.

export const g12Biology: HsLesson[] = [
  {
    "id": "cell-structure-as",
    "grade": 12,
    "title": "Cell structure and microscopy",
    "summary": "Using light and electron microscopes, calculating magnification and actual size, and the structure of eukaryotic cells, prokaryotic cells and viruses.",
    "sections": [
      {
        "title": "Microscopes, magnification and resolution",
        "body": "**Magnification** is how many times larger the image is than the real object:\n\n**magnification = image size ÷ actual size**\n\nAlways convert to the same units first: **1 mm = 1 000 µm** and **1 µm = 1 000 nm**.\n\n*Worked example:* a mitochondrion is 15 mm long on an electron micrograph at ×30 000. Image size = 15 × 1 000 = 15 000 µm. Actual size = 15 000 ÷ 30 000 = **0.5 µm**.\n\n**Resolution** is the ability to tell two points apart as separate. Magnifying an image more does not add detail once the resolution limit is reached.\n\n| | Light microscope | Electron microscope |\n|---|---|---|\n| Radiation | light | beam of electrons |\n| Resolution | about 200 nm | about 0.5 nm (TEM) |\n| Specimens | can be living | dead, in a vacuum |\n\nElectrons have a much **shorter wavelength** than light, so they resolve much smaller structures such as ribosomes and membranes.\n\n**Measuring cells:** an **eyepiece graticule** is calibrated against a **stage micrometer**. If 40 eyepiece units line up with 100 µm, then 1 eyepiece unit = 100 ÷ 40 = **2.5 µm** at that objective."
      },
      {
        "title": "Organelles of eukaryotic cells",
        "body": "- **Nucleus**: holds DNA as chromatin; the **nuclear envelope** has pores; the **nucleolus** makes ribosomes.\n- **Rough endoplasmic reticulum (RER)**: membranes studded with ribosomes; makes and transports proteins.\n- **Smooth ER**: makes lipids and steroids.\n- **Golgi body**: modifies proteins (for example adds carbohydrate) and packages them into **vesicles**, some for secretion and some as **lysosomes**.\n- **Mitochondria**: double membrane, folded **cristae**; site of aerobic respiration, making **ATP**.\n- **Ribosomes**: **80S** in the cytoplasm of eukaryotes; site of protein synthesis.\n- **Centrioles**: in animal cells; organise the spindle in cell division.\n- **Microvilli**: folds of the cell surface membrane that increase surface area.\n\nPlant cells also have a **cellulose cell wall**, **chloroplasts** (photosynthesis), a **large permanent vacuole** and **plasmodesmata** linking neighbouring cells.\n\n**ATP** is the universal energy currency: cells make it in respiration and use it for active transport, muscle contraction and building molecules."
      },
      {
        "title": "Prokaryotes and viruses",
        "body": "**Prokaryotic cells** (bacteria) are much smaller and simpler:\n\n| Feature | Prokaryote | Eukaryote |\n|---|---|---|\n| Size | about 1–5 µm | about 10–100 µm |\n| DNA | circular, free in cytoplasm; plasmids | linear, in a nucleus, with histones |\n| Ribosomes | 70S | 80S |\n| Membrane-bound organelles | none | many |\n| Cell wall | peptidoglycan | cellulose (plants) or none (animals) |\n\n**Viruses** are not cells. A virus is a **nucleic acid** core (DNA or RNA) inside a **protein coat (capsid)**; some also have an outer envelope of membrane. They have no ribosomes and no metabolism, so they can only reproduce **inside a host cell**, using its ribosomes and enzymes."
      },
      {
        "title": "More organelles, ATP and cell organisation",
        "body": "**Chloroplasts** have a double membrane (envelope), stacks of flattened membranes called **thylakoids** (grana) where light is absorbed, and a fluid **stroma** containing enzymes, starch grains, **70S ribosomes** and a small **circular DNA**. Mitochondria also contain circular DNA and 70S ribosomes, which is evidence that both organelles came from bacteria long ago.\n\n**Cell surface membrane:** controls what enters and leaves; carries receptors for cell signalling.\n\n**Microtubules** are hollow tubes of the protein **tubulin**. They form the cytoskeleton, the spindle in cell division, and the inside of **cilia** and **flagella** (the 9 + 2 arrangement). **Centrioles** are made of microtubules too.\n\n**Cilia** beat to move fluid or mucus over a surface, as in the trachea.\n\n**ATP (adenosine triphosphate)** is the universal **energy currency**. It is made in **mitochondria** (respiration) and chloroplasts (photosynthesis). When ATP is hydrolysed to **ADP + phosphate**, energy is released in small, manageable amounts for active transport, muscle contraction, protein synthesis and cell division.\n\n**From cells to organisms:** cells with the same job form a **tissue** (e.g. ciliated epithelium); tissues work together in an **organ** (e.g. the lung); organs form **organ systems**.\n\n**Plant vs animal cell summary:**\n\n| Structure | Plant | Animal |\n|---|---|---|\n| cell wall (cellulose) | yes | no |\n| chloroplasts | in green tissues | no |\n| large permanent vacuole | yes, with tonoplast | small, temporary vacuoles only |\n| centrioles | no (most plants) | yes |\n| plasmodesmata | yes | no |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – actual size from a micrograph.** A chloroplast is 36 mm long in a micrograph at ×6 000.\n1. Convert to µm: 36 mm = 36 000 µm.\n2. Actual size = image ÷ magnification = 36 000 ÷ 6 000 = **6 µm**.\n\n**Example 2 – magnification from a scale bar.** A scale bar 20 mm long is labelled 5 µm.\n1. 20 mm = 20 000 µm.\n2. Magnification = 20 000 ÷ 5 = **×4 000**.\n\n**Example 3 – calibrating a graticule.** 25 eyepiece units match 10 divisions of a stage micrometer, each division 10 µm.\n1. 10 divisions = 100 µm.\n2. One eyepiece unit = 100 ÷ 25 = **4 µm**.\n3. A nucleus measuring 3 eyepiece units is 3 × 4 = **12 µm** across.\nRecalibrate whenever you change the objective lens, because the stage micrometer then looks a different size.\n\n**Example 4 – identifying a cell.** A cell has a cell wall, 70S ribosomes, circular DNA and no nucleus. It is a **prokaryote** (a bacterium). If it had a cell wall, chloroplasts and a nucleus, it would be a plant cell.\n\n**Example 5 – choosing a microscope.** To see the cristae inside a mitochondrion (about 20 nm apart) you need an **electron microscope**: the light microscope cannot resolve points closer than about 200 nm."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mixing units.** Convert image and actual sizes to the **same unit** before dividing.\n2. **Confusing magnification with resolution.** Making an image bigger does not show more detail beyond the resolution limit.\n3. **Saying ribosomes are made in the nucleus by the nucleus.** They are assembled from parts made in the **nucleolus**.\n4. **Giving prokaryotes mitochondria or a nucleus.** They have neither; respiration happens on the cell membrane.\n5. **Calling viruses cells or saying antibiotics kill them.** Viruses are not cells and have no structures for antibiotics to target.\n6. **Forgetting to recalibrate** the eyepiece graticule at each magnification.\n\n**Exam tips**\n\n- Learn the formula triangle **I = A × M** and write it down before every calculation.\n- Give answers in **sensible units**: µm for cells and organelles, nm for ribosomes and membranes.\n- When identifying organelles in an electron micrograph, use **features**: double membrane with cristae (mitochondrion); stacks of membranes (chloroplast); flattened sacs with vesicles at the edges (Golgi).\n- In \"compare\" questions, make **matched points**: \"prokaryotes have 70S ribosomes, but eukaryotes have 80S ribosomes in their cytoplasm\"."
      }
    ],
    "facts": [
      {
        "name": "Magnification",
        "note": "Magnification = image size ÷ actual size, with both in the same units (1 mm = 1 000 µm; 1 µm = 1 000 nm)."
      },
      {
        "name": "Resolution",
        "note": "The ability to distinguish two points as separate: about 200 nm for a light microscope, about 0.5 nm for a TEM."
      },
      {
        "name": "Graticule calibration",
        "note": "Length of one eyepiece unit = length on the stage micrometer ÷ number of eyepiece units lined up with it."
      },
      {
        "name": "Prokaryote features",
        "note": "No nucleus or membrane-bound organelles, circular DNA, plasmids, 70S ribosomes, peptidoglycan wall."
      },
      {
        "name": "Virus",
        "note": "Nucleic acid in a protein capsid; not a cell; reproduces only inside host cells."
      },
      {
        "name": "ATP",
        "note": "Adenosine triphosphate: the universal energy currency; hydrolysed to ADP + phosphate to release energy in small amounts."
      },
      {
        "name": "Microtubules",
        "note": "Hollow tubes of tubulin forming the cytoskeleton, spindle, centrioles and the inside of cilia."
      },
      {
        "name": "Chloroplast structure",
        "note": "Double membrane, thylakoids in grana, stroma with enzymes, starch, 70S ribosomes and circular DNA."
      }
    ],
    "quiz": [
      {
        "q": "A cell measures 24 mm on a drawing at ×400. What is its actual length?",
        "options": [
          "6 µm",
          "60 µm",
          "600 µm",
          "0.6 µm"
        ],
        "answer": 1,
        "why": "24 mm = 24 000 µm, and 24 000 ÷ 400 = 60 µm."
      },
      {
        "q": "Which organelle modifies proteins and packages them into vesicles?",
        "options": [
          "Mitochondrion",
          "Ribosome",
          "Smooth ER",
          "Golgi body"
        ],
        "answer": 3,
        "why": "The Golgi body modifies proteins and buds off vesicles."
      },
      {
        "q": "Why does an electron microscope have a much higher resolution than a light microscope?",
        "options": [
          "Electrons have a much shorter wavelength than light",
          "It uses stronger glass lenses",
          "The specimens are stained",
          "The specimens are alive"
        ],
        "answer": 0,
        "why": "Resolution depends on wavelength; electrons have a far shorter one."
      },
      {
        "q": "Which of these is found in prokaryotic cells?",
        "options": [
          "A nuclear envelope",
          "Mitochondria",
          "70S ribosomes",
          "A Golgi body"
        ],
        "answer": 2,
        "why": "Prokaryotes have 70S ribosomes and no membrane-bound organelles."
      },
      {
        "q": "A scale bar 20 mm long represents 5 µm. The magnification is:",
        "options": [
          "×4 000",
          "×4",
          "×400",
          "×100"
        ],
        "answer": 0,
        "why": "20 000 µm ÷ 5 µm = 4 000."
      },
      {
        "q": "Which of these is found in chloroplasts and mitochondria but not in the cytoplasm of eukaryotic cells?",
        "options": [
          "80S ribosomes",
          "70S ribosomes",
          "Histones",
          "A nuclear envelope"
        ],
        "answer": 1,
        "why": "Both organelles contain bacterial-type 70S ribosomes and circular DNA."
      },
      {
        "q": "25 eyepiece units match 100 µm. One eyepiece unit is:",
        "options": [
          "0.25 µm",
          "25 µm",
          "4 µm",
          "40 µm"
        ],
        "answer": 2,
        "why": "100 ÷ 25 = 4 µm."
      },
      {
        "q": "Which structure is made of microtubules?",
        "options": [
          "Ribosome",
          "Golgi body",
          "Lysosome",
          "Centriole"
        ],
        "answer": 3,
        "why": "Centrioles are cylinders of microtubules that help organise the spindle."
      },
      {
        "q": "Hydrolysis of ATP produces:",
        "options": [
          "ADP and phosphate, releasing energy",
          "glucose and oxygen",
          "AMP and water, using energy",
          "ADP and carbon dioxide"
        ],
        "answer": 0,
        "why": "ATP + H₂O → ADP + Pᵢ, releasing a small amount of energy."
      },
      {
        "q": "A chloroplast is 36 mm long in a micrograph at ×6 000. Its actual length is:",
        "options": [
          "0.6 µm",
          "6 µm",
          "60 µm",
          "6 mm"
        ],
        "answer": 1,
        "why": "36 000 µm ÷ 6 000 = 6 µm."
      }
    ],
    "written": {
      "prompt": "An eyepiece graticule is calibrated with a stage micrometer: 40 eyepiece units line up with 100 µm. A cheek cell measures 24 eyepiece units. (a) Calculate the length of one eyepiece unit and the actual length of the cell. (b) A photograph of the same cell is printed 30 mm long. Calculate the magnification of the photograph. (c) Explain why ribosomes cannot be seen in this cell with a light microscope.",
      "outline": "(a) 1 eyepiece unit = 100 ÷ 40 = 2.5 µm; cell = 24 × 2.5 = 60 µm. (b) 30 mm = 30 000 µm; magnification = 30 000 ÷ 60 = ×500. (c) Ribosomes are about 20–25 nm across, far smaller than the light microscope's resolution of about 200 nm, so they cannot be distinguished however much the image is magnified; an electron microscope (shorter wavelength) is needed. Working and units shown."
    },
    "cards": [
      [
        "Magnification formula",
        "Magnification = image size ÷ actual size."
      ],
      [
        "Magnification vs resolution",
        "Magnification is how much bigger the image is; resolution is how much detail can be told apart."
      ],
      [
        "Three features of all prokaryotes",
        "No nucleus, circular DNA, 70S ribosomes (also no membrane-bound organelles)."
      ],
      [
        "Why viruses are not cells",
        "No cytoplasm, ribosomes or metabolism; they reproduce only inside host cells."
      ],
      [
        "Function of the nucleolus",
        "Makes ribosomal RNA and assembles ribosomes."
      ],
      [
        "Why is ATP a good energy currency?",
        "Releases energy in small amounts, is easily hydrolysed and made, and is soluble."
      ],
      [
        "Evidence that mitochondria came from bacteria",
        "Circular DNA and 70S ribosomes; double membrane."
      ],
      [
        "Order of organisation",
        "Cell → tissue → organ → organ system → organism."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the organelle described: (i) double membrane with folded inner membrane; (ii) stacks of flattened sacs that package proteins into vesicles. (b) A mitochondrion is 3 µm long and appears 45 mm long in a micrograph. Calculate the magnification.",
        "outline": "(a)(i) Mitochondrion [1]; (ii) Golgi body [1]. (b) 45 mm = 45 000 µm [1]; 45 000 ÷ 3 = ×15 000 [1]. Total 4."
      },
      {
        "prompt": "A student looks at onion epidermis cells with a light microscope and at a liver cell in an electron micrograph. (a) List three structures visible in the liver micrograph that would not be visible in the light microscope image, and explain why. (b) Explain how the RER, Golgi body and vesicles work together to secrete an enzyme. (c) Give three differences, other than size, between a bacterium and a liver cell. (d) Explain why the liver cell has many mitochondria.",
        "outline": "(a) Any three: ribosomes, cristae, RER membranes, Golgi detail, nuclear pores [1]; these are smaller than about 200 nm [1]; electrons have shorter wavelength so higher resolution [1]. (b) Ribosomes on RER make the protein [1]; it enters the RER and is transported in vesicles to Golgi [1]; Golgi modifies (e.g. adds carbohydrate) and packages it into secretory vesicles [1]; vesicles fuse with cell surface membrane, exocytosis [1]. (c) Any three: no nucleus vs nucleus; 70S vs 80S ribosomes; circular vs linear DNA; peptidoglycan wall vs no wall; no membrane-bound organelles; plasmids [3]. (d) Liver cells are very active, needing much ATP for processes like protein synthesis and active transport; mitochondria make ATP by aerobic respiration [1]. Total 11."
      }
    ]
  },
  {
    "id": "biomolecules-as",
    "grade": 12,
    "title": "Biological molecules",
    "summary": "Carbohydrates, lipids, proteins and water: their structures, the bonds that hold them together, their functions and the food tests.",
    "sections": [
      {
        "title": "Carbohydrates",
        "body": "**Monosaccharides** such as glucose (C₆H₁₂O₆) are the building blocks. Glucose exists as **α-glucose** and **β-glucose**, which differ in the position of the –OH on carbon 1.\n\nTwo monosaccharides join by a **condensation** reaction (water removed) to form a **glycosidic bond**. **Hydrolysis** (water added) breaks it.\n\n- **Maltose** = glucose + glucose; **sucrose** = glucose + fructose; **lactose** = glucose + galactose.\n\n**Polysaccharides:**\n\n| | Monomer | Structure | Role |\n|---|---|---|---|\n| **Amylose** (starch) | α-glucose | 1,4 bonds, coils into a helix | compact energy store in plants |\n| **Amylopectin** (starch) | α-glucose | 1,4 and 1,6 bonds, branched | quick release from many ends |\n| **Glycogen** | α-glucose | more branched than amylopectin | energy store in animals (liver, muscle) |\n| **Cellulose** | β-glucose | straight chains, alternate units flipped; hydrogen bonds between chains form **microfibrils** | strong plant cell walls |\n\nStarch and glycogen are **insoluble**, so they do not affect the water potential of cells."
      },
      {
        "title": "Lipids and proteins",
        "body": "A **triglyceride** is one **glycerol** joined to three **fatty acids** by **ester bonds**. Saturated fatty acids have no C=C double bonds; unsaturated ones have at least one. Triglycerides store about twice as much energy per gram as carbohydrate and also insulate and protect organs. In a **phospholipid**, one fatty acid is replaced by a phosphate group, giving a **hydrophilic head** and **hydrophobic tails**.\n\n**Proteins** are chains of **amino acids** joined by **peptide bonds** (condensation). Each amino acid has an amine group, a carboxyl group and a variable **R group**.\n\n- **Primary structure**: the sequence of amino acids.\n- **Secondary**: α-helix or β-pleated sheet, held by hydrogen bonds.\n- **Tertiary**: the 3D folding, held by hydrogen bonds, **ionic bonds**, **disulfide bonds** (between cysteines) and hydrophobic interactions.\n- **Quaternary**: more than one polypeptide.\n\n**Haemoglobin** is a **globular** protein: four chains, each with an iron-containing **haem** group. **Collagen** is a **fibrous** protein: three chains wound in a triple helix, giving great tensile strength."
      },
      {
        "title": "Water and the food tests",
        "body": "Water is **polar** and forms **hydrogen bonds**, which gives it useful properties:\n- a good **solvent** for ions and polar molecules (transport in blood and xylem);\n- a high **specific heat capacity**, so temperature changes slowly (stable habitats such as lagoons);\n- a high **latent heat of vaporisation**, so sweating cools us well in a hot Mauritian summer.\n\n**Food tests:**\n\n| Test for | Method | Positive result |\n|---|---|---|\n| Reducing sugar | heat with **Benedict's** solution | blue → green → yellow → **brick-red** |\n| Non-reducing sugar | boil with dilute HCl, neutralise, then Benedict's | brick-red only after hydrolysis |\n| Starch | **iodine** solution | orange-brown → **blue-black** |\n| Lipid | shake with **ethanol**, then add water | **milky-white emulsion** |\n| Protein | **biuret** reagent | blue → **purple** |\n\nThe Benedict's test is **semi-quantitative**: the more reducing sugar, the further the colour moves towards red."
      },
      {
        "title": "Haemoglobin and collagen: globular and fibrous proteins",
        "body": "**Globular proteins** are curled into a compact ball, with **hydrophilic R groups on the outside**, so they are **soluble** and often have metabolic roles (enzymes, antibodies, hormones such as insulin).\n\n**Haemoglobin** (globular):\n- **quaternary structure** of **four polypeptides**: two α-globin and two β-globin chains\n- each chain holds a **haem group** (a **prosthetic group**) containing an **Fe²⁺ ion**, which binds one O₂ molecule\n- so each haemoglobin carries up to **four O₂**\n- hydrophobic R groups point inwards, keeping the shape; hydrophilic ones outside make it soluble in red cell cytoplasm\n\n**Sickle cell anaemia:** one amino acid change in the β chain (glutamic acid → valine) puts a hydrophobic R group on the surface. Haemoglobin molecules stick together at low oxygen, red cells become sickle-shaped and block capillaries. This shows how a change in **primary structure** can change **function**.\n\n**Fibrous proteins** form long strands, are **insoluble** and have structural roles.\n\n**Collagen** (fibrous):\n- three polypeptide chains wound into a **triple helix**\n- every third amino acid is **glycine**, the smallest, allowing a tight coil\n- **hydrogen bonds** hold the chains together; **covalent cross-links** join neighbouring molecules into **fibrils**, which group into **fibres**\n- staggered ends mean there are no weak points: great **tensile strength**\n- found in skin, tendons, bone and blood vessel walls\n\n**Phospholipids in membranes:** the hydrophilic phosphate heads face water and the hydrophobic fatty acid tails face each other, forming a **bilayer**.\n\n**Saturated vs unsaturated:** C=C double bonds put **kinks** in the chain, so unsaturated fats pack less closely and are liquid oils at room temperature."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – how many water molecules?** A polypeptide of 150 amino acids forms by condensation. How many water molecules are released?\nEach peptide bond releases one water; 150 amino acids have **149** peptide bonds, so **149 water molecules**.\n\n**Example 2 – semi-quantitative Benedict's.** Five glucose standards (0, 0.25, 0.5, 1.0, 2.0%) give colours from blue to brick-red. An unknown gives an orange colour between the 0.5% and 1.0% standards, so its concentration is about **0.5–1.0%**. Using a **colorimeter** on the filtrate after removing the precipitate gives a number instead of a colour judgement, and you read the unknown off a **calibration curve**.\n\n**Example 3 – triglyceride formation.** One glycerol + three fatty acids → triglyceride + **3H₂O**. Three ester bonds form, each by condensation.\n\n**Example 4 – explaining a structure (model answer).** \"Explain why glycogen is a good energy store in muscle.\"\n- It is **insoluble**, so it does not affect the water potential of the cell.\n- It is **compact**, storing a lot of glucose in a small space.\n- It is **highly branched** with many ends, so enzymes can hydrolyse it quickly to release glucose for respiration during exercise.\n- It is too **large** to leave the cell.\n\n**Example 5 – reading a food test result.** A sample turns purple with biuret, stays blue with Benedict's and gives no emulsion with ethanol. It contains **protein**, no reducing sugar and no lipid. If boiling with HCl and neutralising then gives a brick-red precipitate, it also contains a **non-reducing sugar** such as sucrose."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mixing up condensation and hydrolysis.** Condensation releases water and makes a bond; hydrolysis uses water and breaks a bond.\n2. **Calling all sugars reducing.** Sucrose is **non-reducing**: it must be hydrolysed first.\n3. **Saying cellulose is made of α-glucose.** It is **β-glucose**, with alternate units flipped.\n4. **Describing quaternary structure for every protein.** Only proteins made of **more than one polypeptide chain** have it; myoglobin has a single chain.\n5. **Forgetting to neutralise** before the second Benedict's test.\n6. **Writing \"fats contain more energy because they are bigger\".** They store more energy per gram because they have more C–H bonds and less oxygen.\n\n**Exam tips**\n\n- Name the **bond** and the **reaction** every time: \"a glycosidic bond forms by condensation\".\n- For structure–function questions, give a **feature** and then **link** it to the **function** with \"so\" or \"which means\".\n- When drawing α- and β-glucose, put the **–OH on carbon 1 below** the ring for α and **above** for β.\n- For protein structure, name the **bonds at each level**: peptide (primary), hydrogen (secondary), hydrogen, ionic, disulfide and hydrophobic interactions (tertiary)."
      }
    ],
    "facts": [
      {
        "name": "Condensation and hydrolysis",
        "note": "Condensation joins monomers and releases water; hydrolysis uses water to break the bond."
      },
      {
        "name": "Bonds in biomolecules",
        "note": "Glycosidic (sugars), ester (triglycerides), peptide (amino acids)."
      },
      {
        "name": "Protein structure",
        "note": "Primary = sequence; secondary = helix or sheet (hydrogen bonds); tertiary = 3D shape (hydrogen, ionic, disulfide, hydrophobic); quaternary = several chains."
      },
      {
        "name": "Food tests",
        "note": "Benedict's (brick-red), iodine (blue-black), emulsion (milky), biuret (purple)."
      },
      {
        "name": "Haemoglobin",
        "note": "Globular protein, quaternary structure: 2 α and 2 β chains, each with a haem group containing Fe²⁺; carries up to 4 O₂."
      },
      {
        "name": "Collagen",
        "note": "Fibrous protein: triple helix with glycine every third amino acid; cross-links form fibrils and fibres with high tensile strength."
      },
      {
        "name": "Glycogen as a store",
        "note": "Insoluble (no osmotic effect), compact, highly branched for rapid hydrolysis."
      }
    ],
    "quiz": [
      {
        "q": "Which bond joins fatty acids to glycerol in a triglyceride?",
        "options": [
          "Glycosidic",
          "Peptide",
          "Ester",
          "Disulfide"
        ],
        "answer": 2,
        "why": "Fatty acids are joined to glycerol by ester bonds."
      },
      {
        "q": "Which polysaccharide is made of β-glucose?",
        "options": [
          "Cellulose",
          "Amylose",
          "Glycogen",
          "Amylopectin"
        ],
        "answer": 0,
        "why": "Cellulose is a polymer of β-glucose."
      },
      {
        "q": "A solution stays blue with Benedict's but turns brick-red after boiling with acid, neutralising and testing again. It contains:",
        "options": [
          "only a reducing sugar",
          "protein",
          "starch",
          "a non-reducing sugar such as sucrose"
        ],
        "answer": 3,
        "why": "Acid hydrolysis releases reducing monosaccharides from a non-reducing sugar."
      },
      {
        "q": "Which bond forms only between the R groups of two cysteine amino acids?",
        "options": [
          "Hydrogen bond",
          "Disulfide bond",
          "Ionic bond",
          "Peptide bond"
        ],
        "answer": 1,
        "why": "Disulfide bonds form between the sulfur atoms of cysteines."
      },
      {
        "q": "How many water molecules are released when 150 amino acids join into one polypeptide?",
        "options": [
          "150",
          "151",
          "149",
          "300"
        ],
        "answer": 2,
        "why": "There are 149 peptide bonds, and each releases one water molecule."
      },
      {
        "q": "Every third amino acid in collagen is:",
        "options": [
          "cysteine",
          "valine",
          "glutamic acid",
          "glycine"
        ],
        "answer": 3,
        "why": "Glycine is the smallest amino acid, allowing the chains to coil tightly."
      },
      {
        "q": "The iron in a haem group is present as:",
        "options": [
          "Fe²⁺",
          "Fe³⁺",
          "Fe atoms",
          "FeO"
        ],
        "answer": 0,
        "why": "The Fe²⁺ ion binds an oxygen molecule reversibly."
      },
      {
        "q": "Which property makes globular proteins soluble?",
        "options": [
          "Hydrophobic R groups on the outside",
          "Hydrophilic R groups on the outside",
          "A triple helix",
          "Many disulfide bonds between molecules"
        ],
        "answer": 1,
        "why": "Hydrophilic groups face the water, so the protein dissolves."
      },
      {
        "q": "How many ester bonds are in one triglyceride?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 2,
        "why": "Each of the three fatty acids joins glycerol by one ester bond."
      },
      {
        "q": "Which food test result shows protein?",
        "options": [
          "Benedict's turns brick-red",
          "Iodine turns blue-black",
          "Ethanol gives a milky emulsion",
          "Biuret turns purple"
        ],
        "answer": 3,
        "why": "Biuret reagent reacts with peptide bonds to give a purple colour."
      }
    ],
    "written": {
      "prompt": "Starch, glycogen and cellulose are all polymers of glucose. Compare their structures and explain how each structure suits its function.",
      "outline": "Starch: α-glucose; amylose 1,4 bonds, helical, compact; amylopectin 1,4 and 1,6, branched; insoluble so no osmotic effect; plant energy store. Glycogen: α-glucose, 1,4 and 1,6, more branched, so many ends for rapid hydrolysis to glucose; compact; animal energy store in liver and muscle. Cellulose: β-glucose, alternate units inverted, straight unbranched chains, hydrogen bonds between parallel chains form microfibrils; high tensile strength for cell walls; not easily digested. Clear comparison points."
    },
    "cards": [
      [
        "Monomers of sucrose",
        "Glucose and fructose."
      ],
      [
        "Difference between amylopectin and glycogen",
        "Both α-glucose with 1,4 and 1,6 bonds; glycogen is more branched."
      ],
      [
        "Globular vs fibrous protein example",
        "Haemoglobin (globular, soluble); collagen (fibrous, strong)."
      ],
      [
        "Why water is a good coolant in sweat",
        "High latent heat of vaporisation: evaporation removes a lot of heat."
      ],
      [
        "Prosthetic group in haemoglobin",
        "Haem, containing an Fe²⁺ ion."
      ],
      [
        "Why collagen is strong",
        "Triple helix, H bonds, covalent cross-links, staggered fibrils."
      ],
      [
        "Sickle cell change",
        "Glutamic acid replaced by valine in the β chain."
      ],
      [
        "Why unsaturated fats are liquid",
        "C=C kinks stop the chains packing closely."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Draw a diagram to show how two α-glucose molecules join to form maltose. Name the bond and the reaction. (b) Describe how you would test a solution for a reducing sugar.",
        "outline": "(a) Two rings joined C1–O–C4 with water removed [2]; 1,4 glycosidic bond [1]; condensation [1]. (b) Add equal volume of Benedict's solution, heat in water bath at about 80–100 °C [1]; positive: blue to green/yellow/orange/brick-red precipitate [1]. Total 6."
      },
      {
        "prompt": "(a) Compare the structures of haemoglobin and collagen. (b) Explain how the structure of collagen suits its role in tendons. (c) Explain how a single base change in DNA can lead to sickle-shaped red blood cells. (d) Explain why a lipid is a better long-term energy store for a migrating bird than glycogen.",
        "outline": "(a) Both proteins with quaternary structure / more than one chain [1]; haemoglobin globular, collagen fibrous [1]; haemoglobin 4 chains, collagen 3 chains [1]; haemoglobin has haem prosthetic group, collagen none [1]; haemoglobin soluble, collagen insoluble [1]. (b) Triple helix held by H bonds [1]; cross-links between molecules / fibrils staggered [1]; high tensile strength so tendon does not stretch or break [1]. (c) Changes one codon, so one amino acid changes (glutamic acid → valine) [1]; hydrophobic R group on surface makes Hb molecules stick together at low O₂ [1]; fibres distort the red cell [1]. (d) More energy per gram, so lighter for the same energy [1]; insoluble and compact [1]; releases metabolic water [1]. Total 14."
      }
    ]
  },
  {
    "id": "enzymes-as",
    "grade": 12,
    "title": "Enzymes",
    "summary": "How enzymes lower activation energy, the factors that affect their rate, Vmax and Km, inhibitors, and immobilised enzymes.",
    "sections": [
      {
        "title": "How enzymes work",
        "body": "**Enzymes** are **globular proteins** that act as biological **catalysts**. They speed up reactions by **lowering the activation energy** and are not used up.\n\nThe substrate fits into the **active site**, a region whose shape depends on the enzyme's **tertiary structure**, forming an **enzyme–substrate complex**, then an enzyme–product complex.\n\n- **Lock and key** model: the active site is exactly complementary to the substrate.\n- **Induced fit** model: the active site changes shape slightly as the substrate binds, putting strain on bonds. This is the better model.\n\nEnzymes can act **inside cells** (intracellular, such as catalase breaking down hydrogen peroxide) or **outside cells** (extracellular, such as amylase in saliva).\n\n**Measuring rate:** measure product formed or substrate used per unit time. *Example:* catalase releases 36 cm³ of oxygen in the first 2 minutes: rate = 36 ÷ 2 = **18 cm³ min⁻¹**, or 18 ÷ 60 = **0.3 cm³ s⁻¹**. Use the **initial rate**, when substrate is not yet limiting."
      },
      {
        "title": "Factors affecting rate: Vmax and Km",
        "body": "- **Temperature**: higher temperature gives more kinetic energy and more successful collisions, up to the **optimum** (about 37–40 °C for many human enzymes). Above it, hydrogen and ionic bonds break, the active site changes shape and the enzyme is **denatured**.\n- **pH**: changes the charges on R groups, disrupting ionic and hydrogen bonds. Pepsin works best near pH 2; most enzymes near pH 7.\n- **Enzyme concentration**: more active sites, faster rate, if substrate is in excess.\n- **Substrate concentration**: rate rises, then levels off at **Vmax** when all active sites are occupied.\n\n**Km** (the Michaelis–Menten constant) is the **substrate concentration at which the rate is half of Vmax**. A **low Km** means a **high affinity**: the enzyme reaches half its maximum rate at a low substrate concentration.\n\n| Enzyme | Km | Affinity |\n|---|---|---|\n| A | 2 mmol dm⁻³ | higher |\n| B | 8 mmol dm⁻³ | lower |"
      },
      {
        "title": "Inhibitors and immobilised enzymes",
        "body": "**Competitive inhibitors** have a shape similar to the substrate and bind to the **active site**. Adding more substrate outcompetes them: **Vmax is unchanged**, but **Km increases**.\n\n**Non-competitive inhibitors** bind **elsewhere** on the enzyme (an allosteric site), changing the shape of the active site. Adding more substrate does not help: **Vmax falls**.\n\nInhibition can be **reversible** or **irreversible**; many drugs and poisons work as enzyme inhibitors.\n\n**Immobilised enzymes** are trapped in a material such as **alginate beads**. Advantages:\n- the enzyme can be **reused**, saving cost;\n- the **product is not contaminated** with enzyme;\n- immobilised enzymes are often **more stable** at higher temperatures and extreme pH.\n\nThey are used, for example, to make lactose-free milk with lactase. Comparing free and immobilised enzymes is a common practical question."
      },
      {
        "title": "Investigating enzymes in the lab",
        "body": "**Three classic practicals:**\n\n| Enzyme | Substrate → product | What to measure |\n|---|---|---|\n| catalase (in potato or liver) | hydrogen peroxide → water + oxygen | volume of O₂ in a gas syringe or by water displacement, per minute |\n| amylase | starch → maltose | time for iodine to stop turning blue-black (sample at intervals on a spotting tile) |\n| trypsin (protease) | milk protein (casein) → amino acids | time for cloudy milk to clear, or a colorimeter reading |\n\n**Planning a fair test:**\n- **Independent variable:** e.g. temperature at five values (20, 30, 40, 50, 60 °C) using thermostatic water baths.\n- **Dependent variable:** e.g. volume of oxygen in 2 minutes.\n- **Standardised variables:** enzyme concentration and volume, substrate concentration and volume, pH (use a **buffer**), time.\n- **Control:** use **boiled (denatured) enzyme** to show the reaction needs active enzyme.\n- **Equilibrate** both solutions at the test temperature before mixing.\n- Repeat at least three times; calculate a mean; identify anomalies.\n\n**Why initial rate?** At the start, substrate concentration is known and highest; later, substrate is used up and product may inhibit, so the rate falls. Find the initial rate from the **gradient of the tangent** at t = 0.\n\n**Rate from time:** if you measure the time for an end point, **rate = 1 ÷ time** (units s⁻¹).\n\n**Cofactors:** some enzymes need non-protein helpers. **Coenzymes** are organic (e.g. NAD); inorganic ions such as Cl⁻ activate salivary amylase.\n\n**End-product inhibition:** in a metabolic pathway, the final product inhibits an enzyme early in the pathway (non-competitively), so the cell does not make more than it needs."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – rate from end-point times.** Amylase takes 40 s at 35 °C and 125 s at 20 °C to digest the starch.\n- Rate at 35 °C = 1 ÷ 40 = **0.025 s⁻¹**.\n- Rate at 20 °C = 1 ÷ 125 = **0.008 s⁻¹**.\n- The rate is about **3 times** faster at 35 °C.\n\n**Example 2 – reading Km from a graph.** Vmax is 12 µmol min⁻¹. Half Vmax is 6 µmol min⁻¹. Reading across to the curve and down gives a substrate concentration of **2.5 mmol dm⁻³**: that is Km.\n\n**Example 3 – identifying inhibition.** With an inhibitor present, the rate at high substrate concentration still reaches the same Vmax, but more substrate is needed to reach half Vmax. This is **competitive inhibition**: Vmax unchanged, Km increased.\n\n**Example 4 – explaining denaturation (model answer).** \"At 70 °C the enzyme molecules vibrate so much that **hydrogen and ionic bonds** in the tertiary structure **break**. The shape of the **active site** changes, so the substrate is no longer **complementary** and cannot form enzyme–substrate complexes. This is **denaturation** and it is **permanent**.\"\n\n**Example 5 – percentage inhibition.** The rate without inhibitor is 8.0 cm³ min⁻¹; with inhibitor it is 5.0 cm³ min⁻¹. Inhibition = (8.0 − 5.0) ÷ 8.0 × 100 = **37.5%**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **\"Enzymes are killed.\"** Enzymes are not alive; they are **denatured**.\n2. **Saying low temperature denatures enzymes.** At low temperature the enzyme is **inactive** (few collisions) but not denatured; it works again if warmed.\n3. **Saying the active site \"matches\" the substrate.** Use **complementary**.\n4. **Mixing up Km and Vmax.** Km is a substrate **concentration**; Vmax is a **rate**.\n5. **Forgetting the buffer** when planning: pH must be controlled.\n6. **Saying competitive inhibitors lower Vmax.** They do not: enough substrate outcompetes them.\n\n**Exam tips**\n\n- When describing a graph, give the **trend**, the **optimum** with its value and units, and **quote figures**.\n- When explaining, use the chain: **kinetic energy → collisions → enzyme–substrate complexes → rate**, or **bonds break → active site shape changes → fewer complexes**.\n- For planning questions, name the **IV, DV, standardised variables, control and repeats**, and say **how** each is controlled.\n- Compare Km values carefully: **lower Km = higher affinity**."
      }
    ],
    "facts": [
      {
        "name": "Enzyme",
        "note": "A globular protein catalyst that lowers activation energy; the active site is complementary to the substrate."
      },
      {
        "name": "Induced fit",
        "note": "The active site changes shape slightly as the substrate binds."
      },
      {
        "name": "Km",
        "note": "Substrate concentration at which the rate is half Vmax; low Km means high affinity."
      },
      {
        "name": "Competitive vs non-competitive",
        "note": "Competitive: binds the active site, Vmax unchanged, Km up. Non-competitive: binds elsewhere, Vmax down."
      },
      {
        "name": "Rate from end-point time",
        "note": "Rate = 1 ÷ time taken (s⁻¹)."
      },
      {
        "name": "Cofactors",
        "note": "Non-protein helpers: coenzymes (organic, e.g. NAD) or inorganic ions (e.g. Cl⁻ for amylase)."
      },
      {
        "name": "End-product inhibition",
        "note": "The final product of a pathway inhibits an early enzyme, controlling how much product is made."
      }
    ],
    "quiz": [
      {
        "q": "What is Km?",
        "options": [
          "The maximum rate of reaction",
          "The temperature at which the enzyme denatures",
          "The time taken to reach Vmax",
          "The substrate concentration at which the rate is half of Vmax"
        ],
        "answer": 3,
        "why": "That is the definition of the Michaelis–Menten constant."
      },
      {
        "q": "Adding more substrate overcomes the effect of which inhibitor?",
        "options": [
          "Non-competitive",
          "Competitive",
          "Both types",
          "Neither type"
        ],
        "answer": 1,
        "why": "Extra substrate outcompetes a competitive inhibitor for the active site."
      },
      {
        "q": "Above the optimum temperature the rate falls because:",
        "options": [
          "substrate molecules move more slowly",
          "the enzyme runs out of ATP",
          "bonds holding the tertiary structure break and the active site changes shape",
          "the enzyme becomes an inhibitor"
        ],
        "answer": 2,
        "why": "The enzyme denatures, so the substrate no longer fits."
      },
      {
        "q": "Enzyme A has Km = 2 mmol dm⁻³; enzyme B has Km = 8 mmol dm⁻³. Which has the higher affinity for its substrate?",
        "options": [
          "Enzyme A",
          "Enzyme B",
          "They are equal",
          "It cannot be known without the temperature"
        ],
        "answer": 0,
        "why": "A lower Km means higher affinity."
      },
      {
        "q": "An amylase reaction takes 40 s to reach its end point. The rate is:",
        "options": [
          "0.025 s⁻¹",
          "40 s⁻¹",
          "0.40 s⁻¹",
          "2.5 s⁻¹"
        ],
        "answer": 0,
        "why": "Rate = 1 ÷ 40 = 0.025 s⁻¹."
      },
      {
        "q": "What is the best control for an enzyme experiment?",
        "options": [
          "No substrate and no enzyme",
          "Boiled enzyme with the substrate",
          "Double the enzyme concentration",
          "A higher temperature"
        ],
        "answer": 1,
        "why": "Boiled enzyme is denatured, showing that active enzyme causes the change."
      },
      {
        "q": "At 5 °C, an enzyme works slowly because:",
        "options": [
          "the enzyme is denatured",
          "the active site has changed shape permanently",
          "molecules have little kinetic energy, so few enzyme–substrate complexes form",
          "the substrate is used up"
        ],
        "answer": 2,
        "why": "Low temperature reduces collisions but does not denature the enzyme."
      },
      {
        "q": "Rate without inhibitor 8.0, with inhibitor 5.0 cm³ min⁻¹. The percentage inhibition is:",
        "options": [
          "62.5%",
          "3.0%",
          "60%",
          "37.5%"
        ],
        "answer": 3,
        "why": "(8.0 − 5.0) ÷ 8.0 × 100 = 37.5%."
      },
      {
        "q": "Which variable must be controlled with a buffer?",
        "options": [
          "pH",
          "Temperature",
          "Substrate concentration",
          "Volume of gas"
        ],
        "answer": 0,
        "why": "Buffers keep pH constant."
      },
      {
        "q": "In end-product inhibition, the product of a pathway:",
        "options": [
          "activates every enzyme in the pathway",
          "inhibits an enzyme early in the pathway",
          "denatures the final enzyme",
          "acts as a substrate for the first enzyme"
        ],
        "answer": 1,
        "why": "This feedback stops the cell making too much product."
      }
    ],
    "written": {
      "prompt": "(a) An enzyme reaction releases 36 cm³ of oxygen in the first 2 minutes. Calculate the initial rate in cm³ min⁻¹ and in cm³ s⁻¹. (b) Sketch and explain how the rate changes with substrate concentration (i) with no inhibitor, (ii) with a competitive inhibitor, (iii) with a non-competitive inhibitor. Refer to Vmax and Km.",
      "outline": "(a) 36 ÷ 2 = 18 cm³ min⁻¹; 18 ÷ 60 = 0.3 cm³ s⁻¹. (b)(i) Rate rises then plateaus at Vmax when all active sites are occupied; enzyme concentration becomes limiting. (ii) Curve lower at low substrate concentration but reaches the same Vmax at high concentration, because substrate outcompetes inhibitor for the active site; Km increases. (iii) Curve plateaus at a lower Vmax because inhibitor binds elsewhere and changes the active site shape for some enzyme molecules; more substrate cannot restore it. Labelled sketch."
    },
    "cards": [
      [
        "What is Vmax?",
        "The maximum rate, when all active sites are occupied."
      ],
      [
        "Low Km means…",
        "High affinity of the enzyme for its substrate."
      ],
      [
        "Three advantages of immobilised enzymes",
        "Reusable, product not contaminated, more stable."
      ],
      [
        "Why initial rate is used",
        "Later the substrate runs low and slows the reaction."
      ],
      [
        "Control for an enzyme experiment",
        "Boiled (denatured) enzyme."
      ],
      [
        "Low temperature vs high temperature effect",
        "Low: inactive, reversible. High: denatured, permanent."
      ],
      [
        "Coenzyme",
        "An organic non-protein molecule that an enzyme needs, e.g. NAD."
      ],
      [
        "Why equilibrate solutions before mixing?",
        "So the reaction starts at the chosen temperature."
      ]
    ],
    "practice": [
      {
        "prompt": "Catalase in potato breaks down hydrogen peroxide. (a) Write a word equation for the reaction. (b) Name the dependent variable and two variables to standardise if you investigate the effect of temperature.",
        "outline": "(a) Hydrogen peroxide → water + oxygen [1]. (b) DV: volume of oxygen produced in a fixed time (or rate of O₂ production) [1]; any two of: concentration/volume of H₂O₂, mass/surface area of potato, pH (buffer), time [2]. Total 4."
      },
      {
        "prompt": "A student measures the initial rate of an enzyme reaction at different substrate concentrations, with and without substance X. Without X, Vmax = 20 units and the rate is 10 units at 4 mmol dm⁻³. With X, Vmax = 20 units and the rate is 10 units at 12 mmol dm⁻³. (a) State Km with and without X. (b) Identify the type of inhibition, with reasons. (c) Explain how X reduces the rate at low substrate concentration. (d) Plan an experiment to find the optimum pH of this enzyme, including the control and how you would make the results reliable.",
        "outline": "(a) Without X: 4 mmol dm⁻³ [1]; with X: 12 mmol dm⁻³ [1]. (b) Competitive [1]: Vmax unchanged [1], Km increased [1]. (c) X has a similar shape to substrate and binds to the active site [1], so fewer enzyme–substrate complexes form [1]; at low substrate there is less competition from substrate [1]. (d) Use buffers at a range of pH e.g. 4–10 [1]; same enzyme and substrate concentrations/volumes and temperature (water bath) [1]; measure initial rate [1]; control with boiled enzyme [1]; repeat 3 times and calculate mean, narrow range around optimum [1]. Total 13."
      }
    ]
  },
  {
    "id": "membranes",
    "grade": 12,
    "title": "Cell membranes and transport",
    "summary": "The fluid mosaic model, diffusion, osmosis, facilitated diffusion and active transport.",
    "sections": [
      {
        "title": "The fluid mosaic model",
        "body": "The **cell surface membrane** is a **phospholipid bilayer**: hydrophilic heads face outwards to water, hydrophobic tails face inwards.\n\nIt is a **fluid mosaic**: phospholipids move (fluid) and many **proteins** are scattered through it (mosaic).\n- **Channel and carrier proteins**: transport.\n- **Glycoproteins and glycolipids**: cell recognition and signalling.\n- **Cholesterol**: regulates fluidity.\n\nThe membrane is **partially permeable**.\n\n**Roles of each component:**\n\n| Component | Role |\n|---|---|\n| phospholipids | form the bilayer; the hydrophobic core stops ions and polar molecules passing freely |\n| cholesterol | sits between phospholipids; **reduces fluidity** at high temperature and stops the membrane becoming too rigid at low temperature; adds stability |\n| channel proteins | water-filled pores for specific ions (some are gated) |\n| carrier proteins | change shape to move specific molecules; used in facilitated diffusion and active transport |\n| glycoproteins | receptors for hormones and other signals; antigens for cell recognition |\n| glycolipids | cell recognition; help cells stick together to form tissues |\n\nThe membrane is about **7 nm** thick, too thin to see clearly with a light microscope. Membranes also surround organelles, creating separate compartments for different reactions.\n\n**Cell signalling:** a signal molecule (a **ligand**, such as a hormone) binds to a **specific receptor** on the outside of the membrane, because the shapes are complementary. This changes the receptor and starts a chain of events inside the cell, often involving a **second messenger** such as cyclic AMP, which amplifies the signal. Lipid-soluble steroid hormones pass through the membrane and bind to receptors inside the cell."
      },
      {
        "title": "Movement across membranes",
        "body": "- **Diffusion**: net movement down a concentration gradient; passive. Small non-polar molecules (O₂, CO₂).\n- **Facilitated diffusion**: down the gradient through **channel or carrier proteins**; passive. Glucose, ions.\n- **Osmosis**: net movement of **water** from higher to lower **water potential** (ψ) through a partially permeable membrane.\n- **Active transport**: **against** the gradient using carrier proteins and **ATP**. E.g. root hair cells taking up mineral ions.\n\nRate of diffusion depends on surface area, concentration gradient, diffusion distance and temperature.\n\n**Bulk transport** moves large amounts or large particles, using **ATP**:\n- **Endocytosis:** the membrane folds around a substance and pinches off as a vesicle. **Phagocytosis** takes in solids (a phagocyte engulfing bacteria); **pinocytosis** takes in liquids.\n- **Exocytosis:** vesicles fuse with the cell surface membrane and release their contents, e.g. secreting digestive enzymes or hormones.\n\n**Investigating surface area to volume ratio:** agar cubes stained with an indicator are placed in acid. The colour change spreads inwards. Smaller cubes change colour completely in less time because they have a **larger surface area to volume ratio**."
      },
      {
        "title": "Water potential in animal and plant cells",
        "body": "**Water potential (ψ)** is the tendency of water to move out of a solution. It is measured in **kilopascals (kPa)**.\n- Pure water has the **highest** water potential: **0 kPa**.\n- Adding solutes **lowers** ψ, making it **negative**. A more concentrated solution has a **more negative** water potential.\n- Water always moves **from higher (less negative) ψ to lower (more negative) ψ**.\n\n**Animal cells** (no cell wall):\n\n| Solution compared with cell | Water movement | Result for a red blood cell |\n|---|---|---|\n| higher ψ (dilute) | into the cell | swells and **bursts** (haemolysis) |\n| equal ψ | no net movement | normal shape |\n| lower ψ (concentrated) | out of the cell | shrinks, becomes **crenated** |\n\n**Plant cells** (cellulose wall):\n\n| Solution compared with cell | Result |\n|---|---|\n| higher ψ | water enters; the protoplast pushes on the wall; cell becomes **turgid** and does **not** burst |\n| lower ψ | water leaves; the cell becomes **flaccid**; if more water leaves, the membrane pulls away from the wall: **plasmolysis** |\n\nAt **incipient plasmolysis** about half the cells are plasmolysed; here the water potential of the solution is roughly equal to that of the cells.\n\n**Why turgor matters:** turgid cells support the stems and leaves of non-woody plants; wilting happens when cells lose turgor on a hot afternoon.\n\n**Comparing transport:**\n\n| Process | Energy (ATP)? | Proteins? | Direction |\n|---|---|---|---|\n| diffusion | no | no | down gradient |\n| facilitated diffusion | no | channel or carrier | down gradient |\n| osmosis | no | (aquaporins help) | high ψ → low ψ |\n| active transport | yes | carrier | against gradient |\n| endo/exocytosis | yes | — | bulk |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – predicting water movement.** Cell A has ψ = −400 kPa and cell B has ψ = −700 kPa. Water moves **from A to B**, because −400 is higher (less negative) than −700.\n\n**Example 2 – surface area to volume.** For agar cubes of side 1 cm and 3 cm:\n- 1 cm cube: SA = 6 cm², V = 1 cm³, ratio **6 : 1**.\n- 3 cm cube: SA = 54 cm², V = 27 cm³, ratio **2 : 1**.\nThe small cube changes colour all the way through first because acid has less distance to travel and more surface per unit volume.\n\n**Example 3 – finding the water potential of potato tissue.** Potato cylinders are placed in sucrose solutions; percentage change in mass is plotted against concentration. The line crosses **zero change** at 0.30 mol dm⁻³. At this concentration there is no net osmosis, so the potato cells have the **same water potential** as 0.30 mol dm⁻³ sucrose solution.\n\n**Example 4 – explaining active transport (model answer).** \"Root hair cells take up nitrate ions from soil where the concentration is lower than inside the cell. Carrier proteins in the membrane bind the ions and use energy from **ATP** hydrolysis to change shape, moving the ions **against their concentration gradient**. The cells have many **mitochondria** to supply ATP.\"\n\n**Example 5 – a poison test.** Cyanide stops respiration. Uptake of potassium ions by cells falls sharply when cyanide is added, but uptake of oxygen by diffusion does not. This shows potassium uptake is by **active transport**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Writing about water concentration** instead of **water potential**. Use ψ and say \"from higher to lower water potential\".\n2. **Thinking −200 kPa is lower than −800 kPa.** −200 is the **higher** water potential.\n3. **Saying plant cells burst** in pure water. The cell wall stops them; they become turgid.\n4. **Calling facilitated diffusion active.** It uses proteins but **no ATP**.\n5. **Saying osmosis is the movement of solute.** Osmosis is only about **water**.\n6. **Forgetting cholesterol's job.** It regulates fluidity and stability; it is not a transport protein."
      },
      {
        "title": "Exam tips",
        "body": "- In osmosis answers, state **which side has the higher water potential**, the **direction** of net water movement and the **partially permeable membrane**.\n- For membrane diagrams, label phospholipid head and tails, channel protein, carrier protein, glycoprotein, glycolipid and cholesterol.\n- Use the word **net** when describing diffusion and osmosis: molecules move both ways.\n- When asked to explain uptake against a gradient, mention **carrier proteins, ATP and mitochondria**."
      }
    ],
    "facts": [
      {
        "name": "Fluid mosaic model",
        "note": "Phospholipid bilayer with proteins scattered through it; components can move."
      },
      {
        "name": "Osmosis",
        "note": "Water moves from higher to lower water potential across a partially permeable membrane."
      },
      {
        "name": "Active transport",
        "note": "Against a concentration gradient, using carrier proteins and ATP."
      },
      {
        "name": "Water potential",
        "note": "Pure water is 0 kPa; solutes make ψ negative; water moves from higher to lower water potential."
      },
      {
        "name": "Plasmolysis",
        "note": "In a solution of lower water potential, a plant cell loses water and the membrane pulls away from the cell wall."
      },
      {
        "name": "Endocytosis and exocytosis",
        "note": "Bulk transport into (endo) or out of (exo) the cell in vesicles; both need ATP."
      },
      {
        "name": "Cell signalling",
        "note": "A ligand binds a specific complementary receptor on the membrane, starting a response inside the cell, often via a second messenger."
      }
    ],
    "quiz": [
      {
        "q": "Which process needs ATP?",
        "options": [
          "Diffusion",
          "Osmosis",
          "Facilitated diffusion",
          "Active transport"
        ],
        "answer": 3,
        "why": "It moves substances against the gradient."
      },
      {
        "q": "Phospholipid tails are:",
        "options": [
          "hydrophilic",
          "hydrophobic",
          "charged",
          "proteins"
        ],
        "answer": 1,
        "why": "Fatty acid tails repel water."
      },
      {
        "q": "A plant cell in pure water will:",
        "options": [
          "become flaccid",
          "become turgid",
          "burst",
          "plasmolyse"
        ],
        "answer": 1,
        "why": "Water enters by osmosis; the wall stops bursting."
      },
      {
        "q": "What does cholesterol do in the membrane?",
        "options": [
          "Transport glucose",
          "Regulate fluidity",
          "Make ATP",
          "Recognise cells"
        ],
        "answer": 1,
        "why": "It stabilises the membrane."
      },
      {
        "q": "Cell A has ψ = −400 kPa and cell B has ψ = −700 kPa. Water moves:",
        "options": [
          "from B to A",
          "in neither direction",
          "from A to B",
          "only if ATP is used"
        ],
        "answer": 2,
        "why": "Water moves from higher (less negative) to lower water potential."
      },
      {
        "q": "The water potential of pure water is:",
        "options": [
          "100 kPa",
          "−100 kPa",
          "1 kPa",
          "0 kPa"
        ],
        "answer": 3,
        "why": "Pure water has the highest possible water potential, defined as zero."
      },
      {
        "q": "A red blood cell in a concentrated salt solution will:",
        "options": [
          "shrink and become crenated",
          "swell and burst",
          "stay the same",
          "become turgid"
        ],
        "answer": 0,
        "why": "Water leaves by osmosis to the solution of lower water potential."
      },
      {
        "q": "A phagocyte engulfing a bacterium is an example of:",
        "options": [
          "exocytosis",
          "endocytosis",
          "facilitated diffusion",
          "osmosis"
        ],
        "answer": 1,
        "why": "The membrane surrounds the bacterium and forms a vesicle."
      },
      {
        "q": "The surface area to volume ratio of a 3 cm cube is:",
        "options": [
          "3 : 1",
          "6 : 1",
          "2 : 1",
          "1 : 2"
        ],
        "answer": 2,
        "why": "54 cm² ÷ 27 cm³ = 2."
      },
      {
        "q": "Uptake of an ion stops when a respiratory poison is added. The ion is taken up by:",
        "options": [
          "diffusion",
          "osmosis",
          "facilitated diffusion",
          "active transport"
        ],
        "answer": 3,
        "why": "Active transport needs ATP from respiration."
      }
    ],
    "written": {
      "prompt": "Red blood cells are placed in three solutions: pure water, a solution with the same water potential as the cells, and a concentrated salt solution. Predict and explain what happens in each.",
      "outline": "Pure water: higher ψ outside, water enters by osmosis, cell swells and bursts (haemolysis; no cell wall). Same ψ: no net movement, no change. Concentrated salt: lower ψ outside, water leaves, cell shrinks (crenated)."
    },
    "cards": [
      [
        "Diffusion vs facilitated diffusion",
        "Both passive; facilitated uses channel or carrier proteins."
      ],
      [
        "Role of glycoproteins",
        "Cell recognition and signalling."
      ],
      [
        "Four factors affecting diffusion rate",
        "Surface area, concentration gradient, distance, temperature."
      ],
      [
        "Plasmolysis",
        "Membrane pulls away from the cell wall as the cell loses water."
      ],
      [
        "Water potential of pure water",
        "0 kPa (the highest)."
      ],
      [
        "Exocytosis",
        "Vesicles fuse with the cell membrane to release contents; needs ATP."
      ],
      [
        "Role of glycolipids",
        "Cell recognition and helping cells stick together."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name two components of the cell surface membrane, other than phospholipids, and give the function of each. (b) Explain why oxygen can diffuse straight through the bilayer but glucose cannot.",
        "outline": "(a) Any two with functions, e.g. cholesterol – regulates fluidity [2]; glycoprotein – receptor/cell recognition [2]; carrier protein – transports specific molecules. (b) Oxygen is small and non-polar, so passes through the hydrophobic core [1]; glucose is large and polar, so needs channel/carrier proteins (facilitated diffusion) [1]. Total 6."
      },
      {
        "prompt": "Amina places strips of red onion epidermis in sucrose solutions and counts the percentage of plasmolysed cells: 0.2 mol dm⁻³: 0%; 0.4: 10%; 0.5: 50%; 0.6: 85%; 0.8: 100%. (a) Explain what happens to a cell in the 0.8 mol dm⁻³ solution. (b) Explain why none plasmolysed at 0.2 mol dm⁻³. (c) Estimate the concentration with the same water potential as the cells, with a reason. (d) Suggest why not all cells plasmolyse at the same concentration. (e) Describe how a cell signalling molecule such as a hormone can affect a cell without entering it.",
        "outline": "(a) Solution has lower water potential than the cell [1]; water leaves by osmosis through the partially permeable membrane [1]; protoplast shrinks and membrane pulls away from the wall: plasmolysis [1]. (b) Solution has higher or equal ψ, so cells gain or do not lose water; cells turgid [1]. (c) About 0.5 mol dm⁻³ [1]; 50% plasmolysed is incipient plasmolysis, where ψ of solution ≈ ψ of cells [1]. (d) Cells have different solute concentrations / water potentials [1]. (e) Hormone binds a specific complementary receptor on the membrane [1]; receptor changes shape and activates a response inside, e.g. a second messenger [1]; signal amplified, leading to changes such as enzyme activation [1]. Total 10."
      }
    ]
  },
  {
    "id": "cell-cycle-as",
    "grade": 12,
    "title": "The mitotic cell cycle",
    "summary": "Chromosome structure, the stages of the cell cycle and mitosis, the mitotic index, stem cells and cancer.",
    "sections": [
      {
        "title": "Chromosomes and the cell cycle",
        "body": "In eukaryotes, DNA is wound around **histone** proteins to form **chromatin**. Before division each chromosome is copied, so it consists of two identical **sister chromatids** joined at the **centromere**.\n\n**Telomeres** are repeated, non-coding base sequences at the ends of chromosomes. Each time DNA is replicated, a little of the end is lost; telomeres stop **genes near the ends being lost**.\n\nThe **cell cycle**:\n1. **Interphase**: **G1** (growth, organelles made), **S** (DNA replicated), **G2** (more growth, checks for errors). Most of the cycle is interphase.\n2. **Mitosis**: the nucleus divides.\n3. **Cytokinesis**: the cytoplasm divides.\n\n**Mitosis** produces **genetically identical** daughter cells with the same chromosome number. It is used for **growth**, **repair and replacement** of tissues, **asexual reproduction** and the **clonal expansion** of lymphocytes in an immune response.\n\n**Stem cells** are unspecialised cells that can divide by mitosis and **differentiate** into specialised cells, for example in bone marrow, where they replace blood cells."
      },
      {
        "title": "The stages of mitosis",
        "body": "| Stage | What happens |\n|---|---|\n| **Prophase** | chromosomes condense and become visible as two chromatids; nuclear envelope breaks down; centrioles move to the poles and the **spindle** forms |\n| **Metaphase** | chromosomes line up on the **equator**, attached to spindle fibres by their centromeres |\n| **Anaphase** | centromeres divide; **sister chromatids are pulled to opposite poles** |\n| **Telophase** | chromatids reach the poles; nuclear envelopes re-form; chromosomes uncoil |\n\n**Mitotic index** = number of cells in mitosis ÷ total number of cells counted.\n\n*Worked example:* in a root tip squash, 20 of 400 cells are in mitosis: index = 20 ÷ 400 = **0.05** (5%). A high index shows a region of rapid growth, such as just behind a root tip.\n\n**Cancer** is uncontrolled mitosis. **Mutations** in genes that control the cell cycle allow cells to divide repeatedly, forming a **tumour**. **Carcinogens** such as ultraviolet light and chemicals in tobacco smoke increase the chance of these mutations, which is why sun protection matters under strong tropical sunshine."
      },
      {
        "title": "DNA content, cell cycle control and stem cells",
        "body": "**Chromosome number and DNA mass through the cycle** (human cell, 46 chromosomes):\n\n| Stage | Chromosomes | Chromatids per chromosome | Relative DNA mass |\n|---|---|---|---|\n| G1 | 46 | 1 | 1 |\n| after S | 46 | 2 | 2 |\n| metaphase | 46 | 2 | 2 |\n| after anaphase (each pole) | 46 | 1 | 1 per new cell |\n\nA graph of DNA mass per cell against time is flat in G1, **doubles** during S, stays doubled through G2 and mitosis, then **halves** at cytokinesis.\n\n**Checkpoints:** the cycle is controlled by proteins that check the cell is ready to move on: at the end of G1 (enough growth, DNA undamaged), at the end of G2 (DNA copied correctly) and at metaphase (all chromosomes attached to the spindle). Faulty checkpoints let damaged cells divide.\n\n**Cancer:** mutations in genes that control the cycle can cause **uncontrolled mitosis**, forming a **tumour**. A **benign** tumour stays in one place; a **malignant** tumour invades nearby tissue and can spread (**metastasis**) through blood or lymph. **Carcinogens** increase the mutation rate: UV light (skin cancer, a risk under strong tropical sun), tobacco smoke, X-rays and some chemicals.\n\n**Stem cells** can divide by mitosis many times and can **differentiate** into specialised cells. **Totipotent** cells (early embryo) can form any cell type; **pluripotent** cells can form most types; **multipotent** adult stem cells, such as those in bone marrow, form a limited range (e.g. blood cells). Stem cells replace cells lost through wear, such as skin and blood cells.\n\n**Telomeres again:** in most body cells telomeres shorten with each division, which limits how many times a cell can divide. Stem cells and many cancer cells keep their telomeres long."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – mitotic index.** In a garlic root tip, 36 of 240 cells are in mitosis.\nMitotic index = 36 ÷ 240 = **0.15 (15%)**.\n\n**Example 2 – time in each stage.** A cell cycle lasts 20 hours. In a sample of 500 cells, 25 are in prophase.\n1. Fraction in prophase = 25 ÷ 500 = 0.05.\n2. Time in prophase = 0.05 × 20 h = **1 hour**.\nThis works because the fraction of cells in a stage is proportional to the time spent in it.\n\n**Example 3 – identifying a stage from a description.** \"Chromosomes are V-shaped, moving towards opposite poles, centromeres first.\" This is **anaphase**: the spindle fibres shorten and pull the chromatids by their centromeres.\n\n**Example 4 – DNA content.** A cell has 12 arbitrary units of DNA in G1. How much is in metaphase, and in each daughter cell?\n- After S phase, DNA doubles: **24 units** at metaphase.\n- Each daughter cell receives **12 units**.\n\n**Example 5 – preparing a root tip squash (outline).** Cut 5 mm from the root tip; warm in **hydrochloric acid** to separate cells; stain with a DNA stain (e.g. toluidine blue or acetic orcein); place on a slide, add a coverslip and **squash** gently to make a single layer of cells; view at high power."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Confusing chromosomes and chromatids.** After S phase, each **chromosome** has **two chromatids**; the chromosome number does not double until the chromatids separate.\n2. **Saying DNA replicates during mitosis.** It replicates in **S phase** of interphase.\n3. **Calling interphase a resting phase.** The cell is busy growing, making proteins and copying DNA.\n4. **Putting the stages in the wrong order.** Use **PMAT**: prophase, metaphase, anaphase, telophase.\n5. **Saying \"chromosomes line up in the middle\"** without the spindle: they line up on the **equator**, attached to spindle fibres by their **centromeres**.\n6. **Saying cancer is caused by a virus or is catching.** Most cancers come from **mutations** in cell-cycle genes."
      },
      {
        "title": "Exam tips",
        "body": "- When identifying stages on a photograph, give **evidence**: \"chromosomes on the equator, so metaphase\".\n- Show working for the mitotic index and give it as a **decimal or a percentage** as asked.\n- In \"explain why genetically identical\" answers, mention **semi-conservative replication** in S phase and **separation of sister chromatids** in anaphase.\n- Use the right words: **spindle fibres (microtubules)**, **centromere**, **sister chromatids**, **equator**, **poles**."
      }
    ],
    "facts": [
      {
        "name": "Cell cycle",
        "note": "Interphase (G1, S, G2), then mitosis, then cytokinesis; DNA is replicated in S phase."
      },
      {
        "name": "Mitosis stages",
        "note": "Prophase, metaphase, anaphase, telophase (PMAT)."
      },
      {
        "name": "Mitotic index",
        "note": "Cells in mitosis ÷ total cells counted."
      },
      {
        "name": "Telomeres",
        "note": "Repeated non-coding sequences at chromosome ends that stop genes being lost during replication."
      },
      {
        "name": "Cancer",
        "note": "Uncontrolled mitosis caused by mutations in genes that control the cell cycle."
      },
      {
        "name": "Stem cell",
        "note": "An unspecialised cell that can divide repeatedly by mitosis and differentiate into specialised cells."
      },
      {
        "name": "DNA mass in the cycle",
        "note": "Doubles in S phase; halves when the cell divides at cytokinesis."
      },
      {
        "name": "Benign and malignant tumours",
        "note": "Benign tumours stay in one place; malignant tumours invade tissues and can spread (metastasis)."
      }
    ],
    "quiz": [
      {
        "q": "In which phase is DNA replicated?",
        "options": [
          "S phase of interphase",
          "Prophase",
          "Anaphase",
          "Cytokinesis"
        ],
        "answer": 0,
        "why": "S stands for synthesis: DNA is copied then."
      },
      {
        "q": "In a root tip, 45 of 300 cells are in mitosis. What is the mitotic index?",
        "options": [
          "0.45",
          "0.15",
          "0.05",
          "1.5"
        ],
        "answer": 1,
        "why": "45 ÷ 300 = 0.15."
      },
      {
        "q": "Sister chromatids separate and move to opposite poles during:",
        "options": [
          "prophase",
          "metaphase",
          "anaphase",
          "telophase"
        ],
        "answer": 2,
        "why": "In anaphase centromeres divide and chromatids are pulled apart."
      },
      {
        "q": "What is the role of telomeres?",
        "options": [
          "To attach chromosomes to the spindle",
          "To make histone proteins",
          "To hold sister chromatids together",
          "To stop genes near the chromosome ends being lost during replication"
        ],
        "answer": 3,
        "why": "Telomeres are sacrificed instead of genes when DNA is replicated."
      },
      {
        "q": "A cell has 12 units of DNA in G1. How much DNA does it have at metaphase?",
        "options": [
          "24 units",
          "6 units",
          "12 units",
          "48 units"
        ],
        "answer": 0,
        "why": "DNA doubles during S phase and stays doubled until the cell divides."
      },
      {
        "q": "In a 20-hour cycle, 25 of 500 cells are in prophase. Time spent in prophase:",
        "options": [
          "5 hours",
          "1 hour",
          "25 minutes",
          "2 hours"
        ],
        "answer": 1,
        "why": "25 ÷ 500 = 0.05; 0.05 × 20 h = 1 h."
      },
      {
        "q": "Chromosomes line up on the equator of the spindle during:",
        "options": [
          "prophase",
          "anaphase",
          "metaphase",
          "telophase"
        ],
        "answer": 2,
        "why": "In metaphase chromosomes attach to spindle fibres by their centromeres at the equator."
      },
      {
        "q": "A malignant tumour differs from a benign tumour because it:",
        "options": [
          "grows by meiosis",
          "is made of dead cells",
          "never contains mutations",
          "can invade tissues and spread to other parts of the body"
        ],
        "answer": 3,
        "why": "Malignant cells can break away and spread (metastasis)."
      },
      {
        "q": "Why is a root tip warmed in hydrochloric acid when making a squash?",
        "options": [
          "To separate the cells",
          "To stain the chromosomes",
          "To kill bacteria",
          "To speed up mitosis"
        ],
        "answer": 0,
        "why": "Acid breaks down the material holding cells together so they spread into a single layer."
      },
      {
        "q": "Adult bone marrow stem cells that form only blood cells are described as:",
        "options": [
          "totipotent",
          "multipotent",
          "pluripotent",
          "differentiated"
        ],
        "answer": 1,
        "why": "They can form a limited range of cell types."
      }
    ],
    "written": {
      "prompt": "(a) Describe the behaviour of chromosomes during each stage of mitosis. (b) Explain why the two daughter cells are genetically identical. (c) A student counts 400 cells in a root tip and finds 20 in mitosis. Calculate the mitotic index and give it as a percentage.",
      "outline": "(a) Prophase: condense, visible as two chromatids, envelope breaks down, spindle forms. Metaphase: line up on equator, centromeres attached to spindle. Anaphase: centromeres divide, chromatids pulled to opposite poles. Telophase: chromosomes at poles uncoil, envelopes re-form. (b) DNA replicated semi-conservatively in S phase, so sister chromatids are identical copies; one chromatid of each chromosome goes to each pole. (c) 20 ÷ 400 = 0.05 = 5%."
    },
    "cards": [
      [
        "Order of mitosis stages",
        "Prophase, metaphase, anaphase, telophase."
      ],
      [
        "What happens in metaphase?",
        "Chromosomes line up on the equator, attached to the spindle by their centromeres."
      ],
      [
        "Define stem cell",
        "An unspecialised cell that can divide and differentiate into specialised cells."
      ],
      [
        "Four uses of mitosis",
        "Growth, repair, asexual reproduction, clonal expansion of lymphocytes."
      ],
      [
        "Totipotent",
        "Can form any cell type, including placenta (e.g. early embryo cells)."
      ],
      [
        "When does DNA content double?",
        "S phase of interphase."
      ],
      [
        "Carcinogen",
        "A factor that increases the chance of cancer-causing mutations, e.g. UV light, tobacco smoke."
      ],
      [
        "Metastasis",
        "Spread of cancer cells from a malignant tumour to other parts of the body."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State what happens during G1, S and G2. (b) A cell is seen with chromosomes in the middle of the cell, each attached to spindle fibres. Name the stage and give the next stage.",
        "outline": "(a) G1: cell growth, organelles and proteins made [1]; S: DNA replication [1]; G2: further growth, checking DNA, making spindle proteins [1]. (b) Metaphase [1]; anaphase [1]. Total 5."
      },
      {
        "prompt": "A student counts cells in an onion root tip: interphase 410, prophase 45, metaphase 20, anaphase 10, telophase 15. The full cell cycle takes 24 hours. (a) Calculate the mitotic index. (b) Calculate the time spent in metaphase, in minutes. (c) Sketch a graph of DNA mass per cell over two cell cycles and explain its shape. (d) Explain how a mutation in a gene that controls the cell cycle can lead to cancer, and suggest why skin cancer risk is higher for outdoor workers in a tropical country.",
        "outline": "(a) Cells in mitosis = 45 + 20 + 10 + 15 = 90 [1]; total 500; index = 90 ÷ 500 = 0.18 [1]. (b) 20 ÷ 500 = 0.04 × 24 h = 0.96 h [1] = 57.6 minutes (≈ 58 min) [1]. (c) Flat, then doubles in S phase, stays high through G2 and mitosis, halves at cytokinesis, repeated [2]; doubling = replication, halving = division into two cells [1]. (d) Mutation alters a protein controlling the cycle / checkpoints [1]; cells divide repeatedly and uncontrollably by mitosis [1]; forms a tumour [1]; UV light in strong sunlight is a carcinogen / increases mutation rate in skin cells [1]. Total 12."
      }
    ]
  },
  {
    "id": "protein-synthesis",
    "grade": 12,
    "title": "DNA replication and protein synthesis",
    "summary": "The structure of DNA, semi-conservative replication, transcription and translation.",
    "sections": [
      {
        "title": "DNA and replication",
        "body": "**DNA** is a **double helix** of two antiparallel polynucleotide strands. Each nucleotide: a **deoxyribose** sugar, a **phosphate** and a **base**. Bases pair by hydrogen bonds: **A–T** (2 bonds) and **C–G** (3 bonds).\n\n**Semi-conservative replication**:\n1. **DNA helicase** breaks hydrogen bonds and unwinds the helix.\n2. Free nucleotides pair with the exposed bases.\n3. **DNA polymerase** joins nucleotides (5′ to 3′).\n4. Each new molecule has **one old and one new strand**.\n\n**Nucleotide structure:** a pentose sugar, a phosphate group and a nitrogenous base. Nucleotides join by **condensation** to form **phosphodiester bonds** between the sugar of one and the phosphate of the next, making a **sugar–phosphate backbone**.\n\n| Bases | Type | Rings |\n|---|---|---|\n| adenine (A), guanine (G) | **purines** | two rings |\n| cytosine (C), thymine (T), uracil (U) | **pyrimidines** | one ring |\n\nA purine always pairs with a pyrimidine, so the helix has a constant width. The two strands are **antiparallel**: one runs 5′ → 3′, the other 3′ → 5′.\n\n**More detail on replication:** DNA polymerase can add nucleotides only to the **3′ end** of a growing strand. So one new strand (the **leading strand**) is made continuously, while the other (the **lagging strand**) is made in short pieces called **Okazaki fragments**, joined by **DNA ligase**."
      },
      {
        "title": "Transcription and translation",
        "body": "**Transcription** (nucleus): RNA polymerase copies a gene into **mRNA**. In RNA, **uracil (U)** replaces thymine.\n\n**Translation** (ribosome): the mRNA is read in **codons** (triplets). **tRNA** molecules carry specific amino acids; their **anticodons** pair with codons. Peptide bonds join amino acids into a polypeptide.\n\nThe genetic code is **universal**, **degenerate** (several codons for one amino acid) and **non-overlapping**. A **mutation** changes the base sequence and may change the protein.\n\n**Transcription in more detail:**\n1. The gene's DNA unwinds; hydrogen bonds break.\n2. **RNA polymerase** moves along the **template strand**, joining free RNA nucleotides that pair with it (A–U, T–A, C–G, G–C).\n3. The mRNA copy (the **primary transcript**) leaves the DNA, which rewinds.\n4. In eukaryotes, non-coding **introns** are cut out and the coding **exons** are joined (**splicing**), giving mature mRNA, which leaves through a **nuclear pore**.\n\n**Translation in more detail:**\n1. mRNA attaches to a **ribosome**. The start codon is **AUG**.\n2. A tRNA with the complementary **anticodon** brings its specific amino acid (tRNA is loaded with its amino acid using ATP).\n3. A second tRNA binds the next codon; a **peptide bond** forms between the two amino acids.\n4. The ribosome moves along one codon; the first tRNA leaves and is reused.\n5. This continues until a **stop codon** (UAA, UAG or UGA), which has no tRNA, so the polypeptide is released.\n\n**One gene, one polypeptide:** a gene is a sequence of DNA nucleotides that codes for one polypeptide."
      },
      {
        "title": "Gene mutations and their effects",
        "body": "A **gene mutation** is a change in the base sequence of DNA. Mutations happen randomly, more often in the presence of **mutagens** such as UV light, X-rays and some chemicals.\n\n| Type | What happens | Typical effect |\n|---|---|---|\n| **substitution** | one base replaced by another | changes one codon; may change one amino acid, none (silent), or create a stop codon |\n| **deletion** | a base is lost | **frameshift**: every codon after it changes |\n| **insertion** | an extra base is added | **frameshift**, as above |\n\n**Why a substitution may have no effect:** the code is **degenerate**, so the new codon may code for the same amino acid (e.g. GAA and GAG both code for glutamic acid). The change may also be in a non-coding region (an intron).\n\n**Why frameshifts are usually serious:** all codons downstream are read wrongly, so many amino acids change, or an early stop codon appears. The protein usually cannot fold properly and does not work.\n\n**Sickle cell anaemia** is caused by a **substitution**: in the gene for the β-globin chain, the DNA triplet CTT becomes CAT, so the mRNA codon GAA becomes GUA, and **glutamic acid is replaced by valine**. This changes the haemoglobin's shape and behaviour.\n\n**RNA vs DNA:**\n\n| | DNA | RNA |\n|---|---|---|\n| sugar | deoxyribose | ribose |\n| bases | A, T, C, G | A, **U**, C, G |\n| strands | two (double helix) | one |\n| length | very long | shorter |\n| types | one | mRNA, tRNA, rRNA |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – from DNA to amino acids.** DNA template strand: TAC GGA CTT.\n1. mRNA (complementary, U for A): **AUG CCU GAA**.\n2. tRNA anticodons: **UAC GGA CUU**.\n3. Using a codon table: AUG = methionine (start), CCU = proline, GAA = glutamic acid.\n\n**Example 2 – counting.** A polypeptide has 300 amino acids. How many bases in the mRNA coding region (excluding the stop codon)? 300 × 3 = **900 bases**. Including the stop codon: **903**.\n\n**Example 3 – base percentages.** A DNA sample has 22% adenine. What are the others?\n1. A = T, so T = **22%**.\n2. A + T = 44%, so C + G = 56%.\n3. C = G = **28%** each.\n\n**Example 4 – effect of a deletion.** mRNA AUG GCA UUU CCA becomes AUG GAU UUC CA... after deleting the C of codon 2. Every codon after the deletion is different, so the amino acid sequence changes from that point: a **frameshift**.\n\n**Example 5 – evidence for semi-conservative replication (Meselson and Stahl).** Bacteria grown in heavy nitrogen (¹⁵N) were moved to light nitrogen (¹⁴N). After one generation, all DNA had **intermediate** density (one heavy, one light strand). After two generations, half was intermediate and half light. This fits **semi-conservative** replication and rules out conservative replication."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using T in mRNA.** RNA has **uracil**, never thymine.\n2. **Mixing up codon and anticodon.** Codons are on **mRNA**; anticodons are on **tRNA**.\n3. **Saying ribosomes make amino acids.** Ribosomes join amino acids that tRNA brings; amino acids come from food or are made in metabolism.\n4. **Saying \"DNA leaves the nucleus\".** DNA stays in the nucleus; **mRNA** leaves through nuclear pores.\n5. **Saying all mutations are harmful.** Many are silent or neutral; a few are beneficial.\n6. **Confusing helicase and polymerase.** Helicase unwinds and breaks hydrogen bonds; DNA polymerase joins nucleotides into a new strand."
      },
      {
        "title": "Exam tips",
        "body": "- In \"describe transcription/translation\" answers, name **every enzyme and molecule**: RNA polymerase, template strand, mRNA, codon, ribosome, tRNA, anticodon, peptide bond, ATP.\n- Use the codon table carefully; write the triplets in groups of three before translating.\n- Explain the effect of a mutation in steps: **base sequence → codon → amino acid sequence → protein shape → function**.\n- Remember **purines pair with pyrimidines**: A with T (or U), G with C."
      }
    ],
    "facts": [
      {
        "name": "Base pairing",
        "note": "A–T and C–G in DNA; A–U in RNA."
      },
      {
        "name": "Semi-conservative replication",
        "note": "Each new DNA molecule keeps one original strand."
      },
      {
        "name": "Codon",
        "note": "Three mRNA bases coding for one amino acid."
      },
      {
        "name": "Gene mutation types",
        "note": "Substitution (may change one amino acid or none), deletion and insertion (frameshift, change all following codons)."
      },
      {
        "name": "Purines and pyrimidines",
        "note": "Purines (A, G) have two rings; pyrimidines (C, T, U) have one; a purine always pairs with a pyrimidine."
      },
      {
        "name": "Introns and exons",
        "note": "Introns are non-coding sections cut out of the primary transcript; exons are joined to make mature mRNA."
      },
      {
        "name": "Stop codons",
        "note": "UAA, UAG and UGA end translation; AUG is the start codon (methionine)."
      }
    ],
    "quiz": [
      {
        "q": "Complementary DNA strand to ATCG:",
        "options": [
          "TAGC",
          "UAGC",
          "GCTA",
          "ATCG"
        ],
        "answer": 0,
        "why": "A–T, T–A, C–G, G–C."
      },
      {
        "q": "Where does translation take place?",
        "options": [
          "Nucleus",
          "Ribosome",
          "Mitochondrion",
          "Golgi"
        ],
        "answer": 1,
        "why": "Ribosomes build proteins."
      },
      {
        "q": "Which enzyme unwinds DNA?",
        "options": [
          "DNA polymerase",
          "Helicase",
          "Ligase",
          "Amylase"
        ],
        "answer": 1,
        "why": "Helicase breaks hydrogen bonds."
      },
      {
        "q": "How many bases code for one amino acid?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 2,
        "why": "A triplet codon."
      },
      {
        "q": "A DNA sample has 22% adenine. The percentage of guanine is:",
        "options": [
          "22%",
          "56%",
          "28%",
          "44%"
        ],
        "answer": 2,
        "why": "A + T = 44%, so C + G = 56%, and G = 28%."
      },
      {
        "q": "The mRNA codon transcribed from the DNA template triplet TAC is:",
        "options": [
          "ATG",
          "UAC",
          "TAC",
          "AUG"
        ],
        "answer": 3,
        "why": "Complementary bases with U replacing T: T→A, A→U, C→G."
      },
      {
        "q": "Which mutation causes a frameshift?",
        "options": [
          "Deletion of one base",
          "Substitution of one base",
          "A silent substitution",
          "Substitution of three bases in one codon"
        ],
        "answer": 0,
        "why": "Removing one base shifts the reading frame of every later codon."
      },
      {
        "q": "In eukaryotes, introns are:",
        "options": [
          "coding sections joined into mRNA",
          "non-coding sections removed from the primary transcript",
          "the anticodons on tRNA",
          "the enzymes that join exons"
        ],
        "answer": 1,
        "why": "Splicing removes introns and joins exons."
      },
      {
        "q": "Which enzyme joins Okazaki fragments?",
        "options": [
          "DNA helicase",
          "RNA polymerase",
          "DNA ligase",
          "Amylase"
        ],
        "answer": 2,
        "why": "Ligase forms the missing phosphodiester bonds between fragments."
      },
      {
        "q": "The bond that joins nucleotides in a strand is:",
        "options": [
          "a peptide bond",
          "a hydrogen bond",
          "a glycosidic bond",
          "a phosphodiester bond"
        ],
        "answer": 3,
        "why": "It links the sugar of one nucleotide to the phosphate of the next."
      }
    ],
    "written": {
      "prompt": "Describe how the base sequence of a gene is used to make a polypeptide. Include transcription and translation, and the roles of mRNA, tRNA and ribosomes.",
      "outline": "Transcription: DNA unwinds; RNA polymerase builds mRNA complementary to template strand (U for T); mRNA leaves nucleus. Translation: ribosome reads codons; tRNA anticodons pair, bring specific amino acids; peptide bonds form; stop codon ends chain."
    },
    "cards": [
      [
        "Base in RNA instead of thymine",
        "Uracil."
      ],
      [
        "What does degenerate mean for the code?",
        "More than one codon can code for the same amino acid."
      ],
      [
        "Role of DNA polymerase",
        "Joins new nucleotides into a strand."
      ],
      [
        "Frameshift mutation",
        "An insertion or deletion that changes every codon after it."
      ],
      [
        "Start codon",
        "AUG (methionine)."
      ],
      [
        "Purines",
        "Adenine and guanine (two rings)."
      ],
      [
        "What is splicing?",
        "Removing introns and joining exons to make mature mRNA."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give three differences between DNA and mRNA. (b) A DNA template strand reads TAC CGT AAA. Write the mRNA sequence and the tRNA anticodons.",
        "outline": "(a) Any three: deoxyribose vs ribose; T vs U; double vs single strand; long vs short [3]. (b) mRNA AUG GCA UUU [1]; anticodons UAC CGU AAA [1]. Total 5."
      },
      {
        "prompt": "In sickle cell anaemia, one base in the gene for β-globin is changed: the DNA template triplet CTT becomes CAT. (a) Name this type of mutation. (b) Give the mRNA codons before and after the change, and explain the effect on the polypeptide, using GAA = glutamic acid and GUA = valine. (c) Explain why this change affects the function of haemoglobin. (d) Explain why the deletion of a single base near the start of a gene usually has a much bigger effect than this substitution. (e) Describe the Meselson and Stahl experiment and explain how its results support semi-conservative replication.",
        "outline": "(a) Substitution [1]. (b) GAA → GUA [1]; glutamic acid replaced by valine at one position; rest of chain unchanged [1]. (c) Valine is hydrophobic, changing the surface of Hb [1]; molecules stick together into fibres at low O₂ [1]; red cells become sickle-shaped and carry less O₂ / block capillaries [1]. (d) Frameshift [1]; all following codons change, many amino acids change or early stop codon [1]; protein cannot fold to the correct shape / non-functional [1]. (e) Bacteria grown in ¹⁵N then moved to ¹⁴N; DNA centrifuged [1]; generation 1: all intermediate [1]; generation 2: half intermediate, half light [1]; each new molecule has one old and one new strand [1]. Total 13."
      }
    ]
  },
  {
    "id": "transport-plants-as",
    "grade": 12,
    "title": "Transport in plants",
    "summary": "The structure of xylem and phloem, how water moves from soil to leaf, transpiration and how sugars are translocated.",
    "sections": [
      {
        "title": "Xylem, phloem and the pathway of water",
        "body": "**Xylem vessel elements** are dead, hollow cells joined end to end with no end walls, strengthened by **lignin**, with **pits** for sideways movement. They carry water and mineral ions upwards.\n\n**Phloem sieve tube elements** are living cells with **sieve plates** and little cytoplasm. Each has a **companion cell** (many mitochondria, linked by **plasmodesmata**) that loads sugars.\n\n**Water from soil to leaf:**\n1. Water enters **root hair cells** by osmosis (down a water potential gradient).\n2. It crosses the cortex by the **apoplast** pathway (through cell walls) and the **symplast** pathway (through cytoplasm and plasmodesmata).\n3. At the **endodermis**, the waterproof **Casparian strip** (suberin) blocks the apoplast, so water must pass through cytoplasm. This lets the plant control which ions enter the xylem.\n4. Water moves up the xylem by **cohesion–tension**: water evaporates from mesophyll cell walls and diffuses out of **stomata** (**transpiration**). This pulls water up as a continuous column, because water molecules stick together by hydrogen bonds (**cohesion**) and to the vessel walls (**adhesion**)."
      },
      {
        "title": "Transpiration and xerophytes",
        "body": "Transpiration increases with **light** (stomata open), higher **temperature**, lower **humidity** and more **wind** (humid air is blown away, keeping the gradient steep).\n\nA **potometer** measures **water uptake**, which is close to the transpiration rate.\n\n*Worked example:* an air bubble moves 45 mm in 6 minutes along a capillary with a cross-sectional area of 0.8 mm². Volume = 45 × 0.8 = 36 mm³. Rate = 36 ÷ 6 = **6 mm³ min⁻¹**.\n\n**Xerophytes** are plants adapted to dry conditions:\n- thick waxy **cuticle**;\n- **sunken stomata** and **hairs** that trap humid air;\n- **rolled leaves** (as in marram grass) that keep stomata inside a humid space;\n- fewer, smaller stomata, or reduced leaves (spines in cacti).\n\nEach adaptation reduces the water potential gradient between leaf and air, or the area from which water evaporates."
      },
      {
        "title": "Translocation in the phloem",
        "body": "**Translocation** moves **assimilates** such as **sucrose** and amino acids from a **source** (where they are made or released, such as leaves) to a **sink** (where they are used or stored, such as roots, fruits and growing tips). Sugar cane is a famous example of a plant whose stem is a sucrose sink.\n\n**Loading at the source:**\n1. Companion cells use **ATP** to pump **hydrogen ions** out by active transport.\n2. Hydrogen ions diffuse back in through **co-transporter proteins**, carrying sucrose with them.\n3. Sucrose passes into the sieve tube through plasmodesmata.\n\n**Mass flow:** the high sucrose concentration lowers the water potential in the sieve tube, so water enters by **osmosis**, raising the **hydrostatic pressure**. At the sink, sucrose is removed and water leaves, so pressure is lower. Sap flows from high to low pressure, and can move **up or down** the plant, unlike xylem."
      },
      {
        "title": "Plant tissues in section and the forces that move water",
        "body": "**Where the tissues are** (as seen in transverse sections under a light microscope):\n\n| Organ | Xylem and phloem arrangement |\n|---|---|\n| **root** | xylem in a central **star or X shape**, phloem between its arms; surrounded by the endodermis and pericycle |\n| **stem** (dicot) | **vascular bundles in a ring**, xylem towards the centre, phloem towards the outside, cambium between |\n| **leaf** | vascular bundle in the **midrib**, xylem on the upper side, phloem below |\n\n**Why plants need transport systems:** large, multicellular plants have a small surface area to volume ratio, and their leaves (sugar makers) and roots (water absorbers) are far apart.\n\n**How water moves up the xylem:**\n1. **Transpiration** removes water vapour from the leaf through open stomata. Water evaporates from the walls of **spongy mesophyll** cells into air spaces, then diffuses out down a water vapour potential gradient.\n2. Water is drawn from the xylem into the leaf cells to replace it, creating **tension** (negative pressure) in the xylem.\n3. Water molecules stick together by **hydrogen bonds** (**cohesion**) and to the lignified xylem walls (**adhesion**), so a continuous column is pulled up: the **cohesion–tension** mechanism.\n4. **Root pressure** (from active pumping of ions into the xylem, followed by osmosis) gives a small extra push, mainly at night.\n\nEvidence for tension: tree trunks get slightly **narrower** during the day when transpiration is fastest; when a xylem vessel is cut, air is **drawn in**, not water forced out.\n\n**Mineral ions** such as nitrate and magnesium are taken up by **active transport** into root hair cells and travel up in the xylem.\n\n**Comparing xylem and phloem:**\n\n| Feature | Xylem vessel element | Phloem sieve tube element |\n|---|---|---|\n| living? | dead | living |\n| end walls | none | sieve plates |\n| walls | lignified | cellulose |\n| carries | water and mineral ions, up only | sucrose and amino acids, up or down |\n| how | cohesion–tension (passive) | mass flow driven by active loading |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – potometer rate.** A bubble moves 30 mm in 4 minutes in a capillary of radius 0.5 mm.\n1. Cross-sectional area = πr² = 3.14 × 0.5² = 0.785 mm².\n2. Volume = 30 × 0.785 = 23.6 mm³.\n3. Rate = 23.6 ÷ 4 = **5.9 mm³ min⁻¹**.\n\n**Example 2 – rate per unit leaf area.** If the shoot in Example 1 has a total leaf area of 50 cm², the rate per unit area is 5.9 ÷ 50 = **0.12 mm³ min⁻¹ cm⁻²**. This lets you compare shoots of different sizes.\n\n**Example 3 – setting up a potometer fairly (key steps).**\n- Cut the shoot **under water** so no air enters the xylem.\n- Fit the shoot into the tubing under water; make joints **airtight** (petroleum jelly).\n- Dry the leaves; let the shoot **acclimatise** for a few minutes.\n- Change **one** condition at a time (e.g. a fan for wind) and keep light and temperature constant.\n\n**Example 4 – explaining a xerophyte feature (model answer).** \"Marram grass has rolled leaves with stomata inside the roll and hairs on the inner surface. Water vapour that leaves the stomata is **trapped** in the space, so the **water vapour potential gradient** between leaf and air is reduced. Less water diffuses out, so **transpiration is reduced**.\"\n\n**Example 5 – source and sink.** In a sugar cane plant in the growing season, mature leaves are **sources** and the stem storage tissue and growing tips are **sinks**. A young leaf that is still growing is a **sink** until it photosynthesises enough to export sugar."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying water is \"sucked up\" by the roots.** It is **pulled** up by transpiration (cohesion–tension).\n2. **Calling transpiration the same as evaporation.** Transpiration is the loss of water vapour from the **leaves** (mostly through stomata); evaporation happens from cell walls into air spaces first.\n3. **Saying phloem carries glucose.** It carries mainly **sucrose**.\n4. **Saying a potometer measures transpiration.** It measures **water uptake**; some water is used in photosynthesis and to keep cells turgid.\n5. **Mixing up apoplast and symplast.** Apoplast = through cell walls and spaces; symplast = through cytoplasm and plasmodesmata.\n6. **Forgetting that companion cells use ATP** to load sucrose; translocation is an **active** process overall.\n\n**Exam tips**\n\n- For \"explain how water moves up\", build the chain: **evaporation → water potential gradient across leaf → tension in xylem → cohesion and adhesion → continuous column**.\n- For each environmental factor, explain its effect on the **water vapour potential gradient** or on **stomatal opening**.\n- Know how to **draw low-power plans** of root, stem and leaf sections: tissue outlines only, no individual cells, correct proportions.\n- Use the terms **source**, **sink**, **mass flow**, **hydrostatic pressure** and **co-transport** in translocation answers."
      }
    ],
    "facts": [
      {
        "name": "Cohesion–tension",
        "note": "Transpiration pulls a continuous column of water up the xylem; cohesion and adhesion come from hydrogen bonding."
      },
      {
        "name": "Casparian strip",
        "note": "Band of suberin in endodermal cell walls that blocks the apoplast pathway."
      },
      {
        "name": "Factors increasing transpiration",
        "note": "More light, higher temperature, lower humidity, more wind."
      },
      {
        "name": "Translocation",
        "note": "Mass flow of sucrose in phloem from source to sink, after active loading by proton–sucrose co-transport."
      },
      {
        "name": "Root pressure",
        "note": "Active pumping of ions into the xylem lowers ψ, water follows by osmosis, giving a small push upwards."
      },
      {
        "name": "Xylem and phloem in a root",
        "note": "Xylem forms a central X or star; phloem lies between its arms."
      },
      {
        "name": "Potometer",
        "note": "Measures water uptake; rate = distance moved × cross-sectional area (πr²) ÷ time."
      }
    ],
    "quiz": [
      {
        "q": "The Casparian strip is made of:",
        "options": [
          "lignin",
          "suberin",
          "cellulose",
          "starch"
        ],
        "answer": 1,
        "why": "Suberin is the waterproof substance in the Casparian strip."
      },
      {
        "q": "A potometer bubble moves 40 mm in 5 min in a capillary of cross-sectional area 0.5 mm². What is the rate of water uptake?",
        "options": [
          "4 mm³ min⁻¹",
          "8 mm³ min⁻¹",
          "20 mm³ min⁻¹",
          "10 mm³ min⁻¹"
        ],
        "answer": 0,
        "why": "Volume = 40 × 0.5 = 20 mm³; 20 ÷ 5 = 4 mm³ min⁻¹."
      },
      {
        "q": "Which change would increase the rate of transpiration?",
        "options": [
          "Higher humidity",
          "Closing the stomata",
          "A lower temperature",
          "Moving air (wind)"
        ],
        "answer": 3,
        "why": "Wind removes humid air, keeping the water potential gradient steep."
      },
      {
        "q": "Sucrose is loaded into companion cells by:",
        "options": [
          "simple diffusion",
          "osmosis",
          "co-transport with hydrogen ions",
          "phagocytosis"
        ],
        "answer": 2,
        "why": "Hydrogen ions pumped out with ATP diffuse back in with sucrose."
      },
      {
        "q": "A bubble moves 30 mm in 4 min in a capillary of radius 0.5 mm. The rate of water uptake is about:",
        "options": [
          "5.9 mm³ min⁻¹",
          "7.5 mm³ min⁻¹",
          "3.8 mm³ min⁻¹",
          "23.6 mm³ min⁻¹"
        ],
        "answer": 0,
        "why": "Area = 3.14 × 0.25 = 0.785 mm²; 30 × 0.785 ÷ 4 = 5.9 mm³ min⁻¹."
      },
      {
        "q": "In a transverse section of a dicot stem, vascular bundles are arranged:",
        "options": [
          "as a central X",
          "in a ring",
          "only in the midrib",
          "scattered in the epidermis"
        ],
        "answer": 1,
        "why": "Dicot stems have a ring of bundles near the outside."
      },
      {
        "q": "Water molecules stick to each other because of:",
        "options": [
          "peptide bonds",
          "lignin",
          "hydrogen bonds (cohesion)",
          "ionic bonds with sucrose"
        ],
        "answer": 2,
        "why": "Polar water molecules form hydrogen bonds, giving cohesion."
      },
      {
        "q": "Why must a potometer shoot be cut under water?",
        "options": [
          "To kill bacteria",
          "To open the stomata",
          "To keep the leaves dry",
          "To stop air entering the xylem"
        ],
        "answer": 3,
        "why": "An air bubble would break the water column."
      },
      {
        "q": "Which is a sink?",
        "options": [
          "A developing fruit",
          "A mature photosynthesising leaf",
          "A root hair absorbing water",
          "A stoma"
        ],
        "answer": 0,
        "why": "A fruit uses and stores sugars brought to it."
      },
      {
        "q": "Which feature belongs to phloem sieve tubes but not xylem vessels?",
        "options": [
          "Lignified walls",
          "Sieve plates",
          "No end walls",
          "Dead cells"
        ],
        "answer": 1,
        "why": "Sieve tubes are living cells with perforated end walls called sieve plates."
      }
    ],
    "written": {
      "prompt": "Explain how water moves from the soil, through a plant, and out into the air on a hot, dry, windy afternoon. Explain why the rate of movement is high in these conditions.",
      "outline": "Osmosis into root hair (lower water potential inside); apoplast and symplast across cortex; Casparian strip forces water into symplast at endodermis; enters xylem; transpiration: evaporation from mesophyll walls, diffusion out of stomata; tension pulls continuous column; cohesion (hydrogen bonds) and adhesion. Hot: more kinetic energy, faster evaporation and diffusion; dry: steep water potential gradient from leaf to air; windy: humid air removed from around stomata; stomata open in light."
    },
    "cards": [
      [
        "Apoplast vs symplast",
        "Apoplast: through cell walls. Symplast: through cytoplasm and plasmodesmata."
      ],
      [
        "Source and sink",
        "Source: where assimilates are made or released. Sink: where they are used or stored."
      ],
      [
        "Three xerophyte adaptations",
        "Thick cuticle, sunken stomata, rolled leaves with hairs."
      ],
      [
        "Why xylem vessels have lignin",
        "To strengthen and waterproof them so they do not collapse under tension."
      ],
      [
        "Cohesion",
        "Water molecules attracted to each other by hydrogen bonds."
      ],
      [
        "Adhesion",
        "Water molecules attracted to the xylem walls."
      ],
      [
        "Evidence for tension in xylem",
        "Trunks narrow by day; cut xylem draws air in."
      ],
      [
        "Potometer measures…",
        "Water uptake (close to transpiration)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two structural differences between xylem vessel elements and phloem sieve tube elements. (b) Explain why the rate of transpiration increases on a windy day.",
        "outline": "(a) Any two: dead vs living; no end walls vs sieve plates; lignified vs cellulose walls; no companion cells vs companion cells [2]. (b) Wind removes humid air from around the leaf [1], keeping a steep water vapour potential gradient [1], so water vapour diffuses out of stomata faster [1]. Total 5."
      },
      {
        "prompt": "A student uses a potometer to compare a shoot in still air and in moving air. In still air the bubble moves 18 mm in 5 min; with a fan it moves 42 mm in 5 min. The capillary radius is 0.4 mm. (a) Calculate the rate of water uptake in each case (mm³ min⁻¹). (b) Calculate the percentage increase. (c) Explain why water uptake is not exactly equal to transpiration. (d) Describe how sucrose is loaded into phloem at the source and explain how it reaches a sink in the root.",
        "outline": "(a) Area = 3.14 × 0.16 = 0.502 mm² [1]; still: 18 × 0.502 ÷ 5 = 1.81 mm³ min⁻¹ [1]; fan: 42 × 0.502 ÷ 5 = 4.22 mm³ min⁻¹ [1]. (b) (4.22 − 1.81) ÷ 1.81 × 100 = 133% [1]. (c) Some water used in photosynthesis / to keep cells turgid / produced in respiration [1]. (d) Companion cells pump H⁺ out by active transport using ATP [1]; H⁺ diffuses back through co-transporter carrying sucrose [1]; sucrose enters sieve tube through plasmodesmata [1]; water enters by osmosis, raising hydrostatic pressure [1]; at sink sucrose removed (used/stored), water leaves, lower pressure [1]; mass flow from high to low pressure [1]. Total 11."
      }
    ]
  },
  {
    "id": "transport-mammals-as",
    "grade": 12,
    "title": "Transport in mammals",
    "summary": "Blood vessels, tissue fluid, how haemoglobin carries oxygen and carbon dioxide, and how the heart beats and is controlled.",
    "sections": [
      {
        "title": "Blood vessels, tissue fluid and blood",
        "body": "Mammals have a **closed, double circulation**: blood passes through the heart twice in each circuit (pulmonary and systemic).\n\n| Vessel | Structure | Reason |\n|---|---|---|\n| **Artery** | thick wall with **elastic tissue** and smooth muscle; narrow lumen | withstands and evens out high pressure |\n| **Vein** | thin wall, wide lumen, **valves** | low pressure; valves stop backflow |\n| **Capillary** | wall one cell thick (endothelium) | short diffusion distance |\n\n**Tissue fluid** forms at the arterial end of capillaries, where **hydrostatic pressure** pushes plasma (without large proteins) out. At the venous end, pressure is lower and the plasma proteins lower the water potential, so most fluid returns by osmosis. The excess drains into **lymph** vessels.\n\n**Red blood cells** are biconcave (large surface area), have **no nucleus** (more room for **haemoglobin**) and are flexible enough to squeeze through capillaries. White cells (phagocytes and lymphocytes) defend the body."
      },
      {
        "title": "Carrying oxygen and carbon dioxide",
        "body": "Each **haemoglobin** molecule carries up to **four O₂** molecules. The **oxygen dissociation curve** is **S-shaped**: once the first O₂ binds, the shape changes and the next ones bind more easily. So Hb is nearly saturated in the lungs (high partial pressure of O₂) but releases O₂ quickly in respiring tissues.\n\nMost **carbon dioxide** is carried as **hydrogencarbonate ions**:\n1. CO₂ enters red cells; **carbonic anhydrase** catalyses CO₂ + H₂O → H₂CO₃.\n2. H₂CO₃ → H⁺ + HCO₃⁻; HCO₃⁻ diffuses into plasma, and **chloride ions move in** to balance the charge (the **chloride shift**).\n3. H⁺ combines with Hb to form **haemoglobinic acid**, making Hb release its O₂.\n\nThis is the **Bohr shift**: at high CO₂ the curve moves **to the right**, so more oxygen is released exactly where tissues are respiring fast. Some CO₂ also binds Hb as carbaminohaemoglobin.\n\nAt high altitude, the body makes more red cells to make up for lower partial pressure of oxygen."
      },
      {
        "title": "The heart and the cardiac cycle",
        "body": "**Cardiac cycle:**\n- **Atrial systole**: atria contract, pushing blood into the ventricles through open **atrioventricular valves**.\n- **Ventricular systole**: ventricles contract; AV valves close; **semilunar valves** open and blood enters the arteries.\n- **Diastole**: muscle relaxes; semilunar valves close; the heart refills.\n\nValves open and close because of **pressure differences**. The **left ventricle** wall is thicker because it pumps blood around the whole body.\n\n**Control (myogenic heartbeat):**\n1. The **sinoatrial node (SAN)**, the pacemaker, sends a wave of excitation across the atria, which contract.\n2. The **atrioventricular node (AVN)** delays the wave briefly so the atria finish emptying.\n3. **Purkyne tissue** carries the wave down the septum to the **apex**, so the ventricles contract **from the bottom up**, squeezing blood into the arteries.\n\n**Cardiac output = heart rate × stroke volume.** *Example:* 75 beats min⁻¹ × 80 cm³ = **6 000 cm³ min⁻¹** (6 dm³ min⁻¹)."
      },
      {
        "title": "Fetal haemoglobin, altitude and pressure changes",
        "body": "**Partial pressure of oxygen (pO₂)** is measured in kPa. In the lungs it is about **13 kPa**; in resting tissues about **5 kPa**; in very active muscle it can fall to **2 kPa** or less.\n\n**Reading the dissociation curve:**\n- At 13 kPa, Hb is about **97–98% saturated**.\n- At 5 kPa, about **70%** in typical textbook curves.\n- So about a quarter of the oxygen is unloaded at rest; much more in active muscle.\n\n**Fetal haemoglobin** has a **higher affinity** for oxygen than adult haemoglobin: its curve lies to the **left**. In the placenta, where pO₂ is low, fetal Hb can take oxygen from the mother's Hb.\n\n**High altitude:** the air has a lower pO₂, so Hb is less saturated in the lungs. Over weeks, the body makes **more red blood cells**, so more oxygen can be carried per dm³ of blood.\n\n**Carbon monoxide** binds to haem far more strongly than oxygen (forming carboxyhaemoglobin), so less oxygen is carried. Cigarette smoke contains carbon monoxide.\n\n**Pressure changes in the left side of the heart:**\n- When **ventricular pressure > atrial pressure**, the AV (bicuspid) valve **closes**.\n- When **ventricular pressure > aortic pressure**, the semilunar valve **opens**.\n- When ventricular pressure falls **below aortic pressure**, the semilunar valve **closes**.\n- When ventricular pressure falls **below atrial pressure**, the AV valve **opens** and filling begins.\n\n**ECG:** the **P wave** shows excitation of the atria; the **QRS complex** shows excitation spreading through the ventricles; the **T wave** shows the ventricles recovering.\n\n**Blood cells to recognise:** red cells (biconcave, no nucleus); **neutrophils** (lobed nucleus); **lymphocytes** (large round nucleus filling most of the cell); **monocytes** (largest, kidney-shaped nucleus, become macrophages)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – cardiac output.** Stroke volume 70 cm³, heart rate 72 beats min⁻¹.\nCardiac output = 70 × 72 = 5040 cm³ min⁻¹ = **5.04 dm³ min⁻¹**.\n\n**Example 2 – heart rate from an ECG.** On an ECG trace, one cardiac cycle (R peak to R peak) takes 0.80 s.\nHeart rate = 60 ÷ 0.80 = **75 beats min⁻¹**.\n\n**Example 3 – oxygen unloaded.** Each 100 cm³ of fully saturated blood carries 20 cm³ of O₂. In the lungs Hb is 98% saturated; in a muscle it is 30% saturated.\n1. Carried in lungs: 0.98 × 20 = 19.6 cm³.\n2. Left in muscle: 0.30 × 20 = 6.0 cm³.\n3. Unloaded: 19.6 − 6.0 = **13.6 cm³ per 100 cm³ of blood**.\n\n**Example 4 – explaining the Bohr shift (model answer).** \"Respiring muscles produce more CO₂. CO₂ enters red cells and, catalysed by carbonic anhydrase, forms carbonic acid, which releases H⁺. H⁺ binds to haemoglobin, lowering its affinity for oxygen. The curve shifts **right**, so at the same pO₂ more oxygen is released to the muscles that need it.\"\n\n**Example 5 – tissue fluid and swelling.** If blood pressure in capillaries is unusually **high**, more fluid is forced out at the arterial end and less returns, so tissue fluid builds up (swelling, called **oedema**)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying arteries carry oxygenated blood and veins deoxygenated.** Arteries carry blood **away from the heart**; the pulmonary artery carries deoxygenated blood.\n2. **Saying the heart's contraction is started by the brain.** Cardiac muscle is **myogenic**: the SAN starts each beat. Nerves only change the rate.\n3. **Mixing up left and right** on heart diagrams. The heart is drawn as if facing you, so the left side is on the right of the page.\n4. **Saying a right shift increases affinity.** A **right shift lowers affinity**, so more O₂ is unloaded.\n5. **Forgetting the units of cardiac output**: cm³ min⁻¹ or dm³ min⁻¹.\n6. **Saying valves are opened by muscles.** Valves open and close because of **pressure differences**.\n\n**Exam tips**\n\n- When interpreting pressure graphs, find where two lines **cross**: that is where a valve opens or closes.\n- Describe dissociation curves with **numbers** read from the graph, with units.\n- Relate structure to function: **thick elastic wall** → withstands and smooths pressure; **valves** → prevent backflow; **one-cell-thick wall** → short diffusion distance.\n- For the cardiac cycle, use the right names: **atrial systole, ventricular systole, diastole**, **atrioventricular valves**, **semilunar valves**."
      }
    ],
    "facts": [
      {
        "name": "Tissue fluid",
        "note": "Forced out at the arterial end by hydrostatic pressure; mostly returns at the venous end by osmosis; excess becomes lymph."
      },
      {
        "name": "Bohr shift",
        "note": "High CO₂ moves the oxygen dissociation curve to the right, so haemoglobin releases more oxygen."
      },
      {
        "name": "Chloride shift",
        "note": "Chloride ions enter red cells as hydrogencarbonate ions leave, keeping the charge balanced."
      },
      {
        "name": "Heartbeat control",
        "note": "SAN → atria contract → AVN delay → Purkyne tissue → ventricles contract from the apex."
      },
      {
        "name": "Cardiac output",
        "note": "Cardiac output = heart rate × stroke volume."
      },
      {
        "name": "Fetal haemoglobin",
        "note": "Higher affinity for oxygen than adult Hb; its curve lies to the left, so it can take O₂ from the mother's blood."
      },
      {
        "name": "ECG waves",
        "note": "P: atrial excitation; QRS: ventricular excitation; T: ventricles recover."
      },
      {
        "name": "Partial pressures of oxygen",
        "note": "About 13 kPa in the lungs, about 5 kPa in resting tissues, lower in active muscle."
      }
    ],
    "quiz": [
      {
        "q": "Which vessels have valves?",
        "options": [
          "Arteries",
          "Capillaries",
          "Veins",
          "Arterioles"
        ],
        "answer": 2,
        "why": "Veins carry low-pressure blood, so valves prevent backflow."
      },
      {
        "q": "A high carbon dioxide concentration in a tissue causes:",
        "options": [
          "the curve to move left",
          "haemoglobin to bind oxygen more tightly",
          "red cells to burst",
          "haemoglobin to release oxygen more readily"
        ],
        "answer": 3,
        "why": "This is the Bohr shift: the curve moves right."
      },
      {
        "q": "Which structure is the heart's pacemaker?",
        "options": [
          "Sinoatrial node",
          "Atrioventricular node",
          "Purkyne tissue",
          "Bicuspid valve"
        ],
        "answer": 0,
        "why": "The SAN starts each wave of excitation."
      },
      {
        "q": "Heart rate is 75 beats per minute and stroke volume is 80 cm³. What is the cardiac output?",
        "options": [
          "155 cm³ min⁻¹",
          "6 000 cm³ min⁻¹",
          "600 cm³ min⁻¹",
          "60 000 cm³ min⁻¹"
        ],
        "answer": 1,
        "why": "75 × 80 = 6 000 cm³ min⁻¹."
      },
      {
        "q": "Stroke volume 70 cm³ and heart rate 72 beats min⁻¹. Cardiac output is:",
        "options": [
          "142 cm³ min⁻¹",
          "0.97 dm³ min⁻¹",
          "5.04 dm³ min⁻¹",
          "50.4 dm³ min⁻¹"
        ],
        "answer": 2,
        "why": "70 × 72 = 5040 cm³ min⁻¹ = 5.04 dm³ min⁻¹."
      },
      {
        "q": "One cardiac cycle on an ECG lasts 0.80 s. The heart rate is:",
        "options": [
          "80 beats min⁻¹",
          "48 beats min⁻¹",
          "125 beats min⁻¹",
          "75 beats min⁻¹"
        ],
        "answer": 3,
        "why": "60 ÷ 0.80 = 75."
      },
      {
        "q": "Compared with adult haemoglobin, fetal haemoglobin's dissociation curve is:",
        "options": [
          "to the left",
          "to the right",
          "identical",
          "a straight line"
        ],
        "answer": 0,
        "why": "Fetal Hb has a higher affinity for oxygen."
      },
      {
        "q": "The semilunar valve in the aorta closes when:",
        "options": [
          "atrial pressure exceeds ventricular pressure",
          "ventricular pressure falls below aortic pressure",
          "the SAN fires",
          "ventricular pressure exceeds aortic pressure"
        ],
        "answer": 1,
        "why": "Blood would flow back into the ventricle, pushing the valve shut."
      },
      {
        "q": "Which white blood cell has a lobed nucleus?",
        "options": [
          "Lymphocyte",
          "Red blood cell",
          "Neutrophil",
          "Monocyte"
        ],
        "answer": 2,
        "why": "Neutrophils have a nucleus with several lobes."
      },
      {
        "q": "Carbon monoxide reduces oxygen transport because it:",
        "options": [
          "destroys red blood cells",
          "increases heart rate",
          "shifts the curve to the right",
          "binds to haemoglobin more strongly than oxygen"
        ],
        "answer": 3,
        "why": "Carboxyhaemoglobin cannot carry oxygen."
      }
    ],
    "written": {
      "prompt": "(a) Explain how a heartbeat is started and coordinated so that the ventricles contract after the atria. (b) At rest, Ravi's heart rate is 60 beats min⁻¹ and his stroke volume is 70 cm³. During a run, his heart rate is 120 beats min⁻¹ and stroke volume is 100 cm³. Calculate his cardiac output in dm³ min⁻¹ in each case and the factor by which it increases.",
      "outline": "(a) Myogenic; SAN in right atrium sends wave of excitation across atria; atria contract; non-conducting tissue stops the wave reaching ventricles directly; AVN delays it (atria empty first); Purkyne tissue/bundle of His carries it down the septum to the apex; ventricles contract from the base upwards, pushing blood into arteries. (b) Rest: 60 × 70 = 4 200 cm³ = 4.2 dm³ min⁻¹. Run: 120 × 100 = 12 000 cm³ = 12 dm³ min⁻¹. Increase: 12 ÷ 4.2 ≈ 2.9 times (about three times)."
    },
    "cards": [
      [
        "Why red blood cells have no nucleus",
        "More space for haemoglobin to carry oxygen."
      ],
      [
        "Role of carbonic anhydrase",
        "Catalyses CO₂ + H₂O → carbonic acid in red blood cells."
      ],
      [
        "Why the AVN delays the impulse",
        "So the atria finish emptying before the ventricles contract."
      ],
      [
        "Why the left ventricle wall is thicker",
        "It pumps blood around the whole body at higher pressure."
      ],
      [
        "P wave on an ECG",
        "Excitation of the atria."
      ],
      [
        "Effect of high altitude on blood over weeks",
        "More red blood cells made."
      ],
      [
        "pO₂ in the lungs",
        "About 13 kPa."
      ],
      [
        "Oedema",
        "Build-up of tissue fluid, e.g. when capillary blood pressure is high."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Describe the route of blood from the vena cava to the aorta, naming the chambers and valves. (b) Explain why the wall of the left ventricle is thicker than the right.",
        "outline": "(a) Vena cava → right atrium → tricuspid (AV) valve → right ventricle → semilunar valve → pulmonary artery → lungs → pulmonary vein → left atrium → bicuspid (AV) valve → left ventricle → semilunar valve → aorta [4: deduct for each error]. (b) Left ventricle pumps blood around the whole body (systemic) [1], needs higher pressure to overcome greater resistance; right only pumps to the nearby lungs [1]. Total 6."
      },
      {
        "prompt": "100 cm³ of fully saturated blood carries 20 cm³ of oxygen. A dissociation curve shows 98% saturation at 13 kPa, 70% at 5 kPa and 25% at 2 kPa. (a) Calculate the volume of O₂ released per 100 cm³ of blood to (i) resting tissue at 5 kPa, (ii) active muscle at 2 kPa. (b) Explain the shape of the curve. (c) Explain how increased CO₂ in active muscle increases oxygen delivery further, including the role of carbonic anhydrase and the chloride shift. (d) Explain why a person who moves to a high-altitude city produces more red blood cells.",
        "outline": "(a)(i) 19.6 − 14.0 = 5.6 cm³ [1]; (ii) 19.6 − 5.0 = 14.6 cm³ [1]. (b) S-shaped [1]; binding of first O₂ changes Hb shape, making it easier for others to bind (cooperative binding) [1]; steep middle part means small fall in pO₂ releases much O₂ [1]. (c) CO₂ + H₂O → H₂CO₃, catalysed by carbonic anhydrase [1]; H₂CO₃ → H⁺ + HCO₃⁻ [1]; H⁺ binds Hb forming haemoglobinic acid, lowering affinity, curve shifts right (Bohr shift) [1]; HCO₃⁻ diffuses out, Cl⁻ moves in to balance charge [1]. (d) Lower pO₂ in the air, so Hb less saturated in lungs [1]; more red cells carry more O₂ per volume of blood [1]. Total 11."
      }
    ]
  },
  {
    "id": "gas-exchange-as",
    "grade": 12,
    "title": "Gas exchange",
    "summary": "The structure of the human gas exchange system, the roles of its tissues, and how alveoli are adapted for efficient gas exchange.",
    "sections": [
      {
        "title": "The airways and their tissues",
        "body": "Air passes through the **trachea**, two **bronchi**, many **bronchioles** and finally the **alveoli**.\n\n| Tissue | Trachea | Bronchi | Bronchioles | Alveoli |\n|---|---|---|---|---|\n| **Cartilage** | C-shaped rings | plates | none | none |\n| **Ciliated epithelium** | yes | yes | larger ones | no |\n| **Goblet cells** | yes | yes | larger ones | no |\n| **Smooth muscle** | yes | yes | yes | no |\n| **Elastic fibres** | yes | yes | yes | yes |\n\n**Roles:**\n- **Cartilage** holds the trachea and bronchi open when air pressure inside falls during inhalation.\n- **Goblet cells** secrete **mucus**, which traps dust and pathogens.\n- **Cilia** beat to sweep mucus up to the throat, where it is swallowed.\n- **Smooth muscle** contracts or relaxes to change airway diameter, controlling air flow.\n- **Elastic fibres** stretch when we breathe in and **recoil** to help push air out.\n\nTobacco smoke damages this system: tar paralyses cilia, so mucus builds up and infections become more likely."
      },
      {
        "title": "Why alveoli are efficient",
        "body": "Large, active organisms have a **small surface area to volume ratio**, so diffusion across the body surface is not enough.\n\n*Worked example:* a 1 cm cube has SA = 6 cm² and V = 1 cm³ (ratio 6 : 1). A 2 cm cube has SA = 24 cm² and V = 8 cm³ (ratio 3 : 1). As size increases, the ratio falls.\n\n**Fick's law:** rate of diffusion ∝ (surface area × concentration difference) ÷ thickness of the surface.\n\nAlveoli match every part of it:\n- **Huge surface area**: hundreds of millions of alveoli in the two lungs.\n- **Thin barrier**: alveolar walls of **squamous epithelium**, one cell thick, pressed against capillary endothelium, one cell thick: a **short diffusion distance**.\n- **Steep gradient**: **ventilation** brings fresh air in and the **blood flow** carries oxygenated blood away, keeping O₂ high in the alveolus and low in the blood.\n- A thin layer of **moisture** lets gases dissolve; **surfactant** stops alveoli collapsing.\n- **Elastic fibres** let alveoli stretch and recoil.\n\nThe narrow capillaries also slow red blood cells and press them against the wall, shortening the path further."
      },
      {
        "title": "Ventilation and the effects of smoking",
        "body": "**Ventilation** keeps the concentration gradients steep by changing the air in the alveoli.\n\n**Breathing in (inspiration)** – active:\n- external **intercostal muscles contract**, moving the ribs **up and out**\n- the **diaphragm contracts** and flattens\n- the volume of the thorax **increases**, pressure **falls** below atmospheric, and air flows **in**\n\n**Breathing out (expiration)** – mostly passive at rest:\n- intercostal muscles and diaphragm relax\n- **elastic fibres recoil**, the volume of the thorax decreases, pressure **rises**, air flows **out**\n- during forced breathing out, internal intercostals contract\n\n**Lung volumes:** **tidal volume** is the volume breathed in or out in one normal breath (about 0.5 dm³ at rest). **Vital capacity** is the largest volume that can be breathed out after the deepest breath in. **Ventilation rate** = tidal volume × breathing rate.\n\n**Smoking and the gas exchange system:**\n\n| Component of smoke | Effect |\n|---|---|\n| **tar** | coats the airways; paralyses and destroys **cilia**; goblet cells make more mucus, which collects and is coughed up; contains **carcinogens** (lung cancer) |\n| **carbon monoxide** | binds to haemoglobin, reducing oxygen transport |\n| **nicotine** | addictive; raises heart rate and blood pressure; makes platelets stickier (risk of clots) |\n\n**Chronic bronchitis:** mucus builds up, bacteria multiply, airways become inflamed and narrowed, causing a persistent cough.\n\n**Emphysema:** phagocytes entering the inflamed lungs release **elastase**, which breaks down **elastic fibres**. Alveolar walls break down, leaving fewer, larger air spaces with a **smaller surface area**, and the lungs cannot recoil well. People become breathless and their blood is poorly oxygenated. Together these are called **COPD** (chronic obstructive pulmonary disease)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – ventilation rate.** Tidal volume 0.50 dm³, 15 breaths per minute.\nVentilation rate = 0.50 × 15 = **7.5 dm³ min⁻¹**.\n\n**Example 2 – SA : V and organism size.** A single-celled organism is a sphere of radius 10 µm. SA = 4πr² = 4 × 3.14 × 100 = 1256 µm²; V = 4/3 πr³ = 4/3 × 3.14 × 1000 = 4187 µm³. Ratio ≈ **0.3 : 1**. For a sphere of radius 20 µm, the ratio is ≈ **0.15 : 1** (it halves when the radius doubles, because SA/V = 3/r). Large animals need specialised exchange surfaces.\n\n**Example 3 – identifying airway tissue.** A micrograph shows a section with a **ring of cartilage**, ciliated epithelium and goblet cells. It is the **trachea** (or a bronchus if the cartilage is in plates). A section with smooth muscle and elastic fibres but **no cartilage** is a **bronchiole**.\n\n**Example 4 – explaining breathlessness in emphysema (model answer).** \"Elastic fibres in the alveolar walls are destroyed, so alveoli burst and merge. This **reduces the surface area** for diffusion, so less oxygen enters the blood per minute. The lungs also lose their **elastic recoil**, so air is not pushed out fully, and the concentration gradient is less steep. The person breathes faster to compensate.\"\n\n**Example 5 – Fick's law ratio.** If the surface area halves and the thickness of the barrier doubles, the rate of diffusion becomes ½ × ½ = **one quarter** of the original."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying the lungs \"suck in\" air.** Air moves in because **pressure in the thorax falls** below atmospheric pressure.\n2. **Saying alveoli have cilia or cartilage.** They have neither; they have squamous epithelium and elastic fibres.\n3. **Saying cartilage contracts.** Cartilage supports; **smooth muscle** contracts.\n4. **Mixing up tar and carbon monoxide.** Tar damages airways and causes cancer; CO reduces oxygen carriage.\n5. **Writing \"alveoli walls are thin so oxygen moves faster\".** Say **short diffusion distance**, so the **rate** of diffusion is higher.\n6. **Forgetting the blood supply** when explaining a steep gradient: blood carries oxygen away continually."
      },
      {
        "title": "Exam tips",
        "body": "- When explaining efficiency, use **Fick's law** and name each feature: **large surface area, thin barrier, steep gradient** (and how it is maintained).\n- Learn the tissue table and be ready to **identify** airways from micrographs by cartilage, muscle and cilia.\n- For smoking questions, link **each component** of smoke to a **specific effect**.\n- Use data carefully: give units for volumes (dm³) and rates (dm³ min⁻¹)."
      }
    ],
    "facts": [
      {
        "name": "Fick's law",
        "note": "Rate of diffusion ∝ surface area × concentration difference ÷ thickness of the exchange surface."
      },
      {
        "name": "Cartilage",
        "note": "Present in trachea (C-rings) and bronchi (plates); absent from bronchioles; keeps airways open."
      },
      {
        "name": "Goblet cells and cilia",
        "note": "Goblet cells secrete mucus to trap particles; cilia sweep mucus up to the throat."
      },
      {
        "name": "Elastic fibres",
        "note": "Stretch on inhalation and recoil to help expel air."
      },
      {
        "name": "Inspiration",
        "note": "External intercostals and diaphragm contract; thorax volume increases; pressure falls; air flows in."
      },
      {
        "name": "Emphysema",
        "note": "Elastase from phagocytes destroys elastic fibres; alveoli break down, reducing surface area and recoil."
      },
      {
        "name": "Ventilation rate",
        "note": "Tidal volume × breathing rate (dm³ min⁻¹)."
      }
    ],
    "quiz": [
      {
        "q": "Which tissue is present in the trachea but absent from bronchioles?",
        "options": [
          "Smooth muscle",
          "Elastic fibres",
          "Ciliated epithelium",
          "Cartilage"
        ],
        "answer": 3,
        "why": "Bronchioles have no cartilage."
      },
      {
        "q": "What is the role of goblet cells?",
        "options": [
          "Beat to move mucus",
          "Contract to narrow the airway",
          "Secrete mucus that traps particles",
          "Carry out gas exchange"
        ],
        "answer": 2,
        "why": "Goblet cells secrete mucus."
      },
      {
        "q": "What is the surface area to volume ratio of a 3 cm cube?",
        "options": [
          "3 : 1",
          "2 : 1",
          "1 : 1",
          "6 : 1"
        ],
        "answer": 1,
        "why": "SA = 6 × 9 = 54 cm², V = 27 cm³, so 54 : 27 = 2 : 1."
      },
      {
        "q": "Elastic fibres in the alveoli:",
        "options": [
          "recoil to help push air out during expiration",
          "produce surfactant",
          "trap dust",
          "make the walls thicker"
        ],
        "answer": 0,
        "why": "They stretch on breathing in and recoil on breathing out."
      },
      {
        "q": "Tidal volume 0.50 dm³ and 15 breaths per minute give a ventilation rate of:",
        "options": [
          "7.5 dm³ min⁻¹",
          "30 dm³ min⁻¹",
          "0.033 dm³ min⁻¹",
          "15.5 dm³ min⁻¹"
        ],
        "answer": 0,
        "why": "0.50 × 15 = 7.5 dm³ min⁻¹."
      },
      {
        "q": "During inspiration, the diaphragm:",
        "options": [
          "relaxes and domes upwards",
          "contracts and flattens",
          "is pulled up by the ribs",
          "does not move"
        ],
        "answer": 1,
        "why": "Its contraction increases the volume of the thorax."
      },
      {
        "q": "Which component of cigarette smoke reduces oxygen transport by binding to haemoglobin?",
        "options": [
          "Tar",
          "Nicotine",
          "Carbon monoxide",
          "Water vapour"
        ],
        "answer": 2,
        "why": "CO forms carboxyhaemoglobin."
      },
      {
        "q": "In emphysema, the enzyme that breaks down elastic fibres is:",
        "options": [
          "amylase",
          "carbonic anhydrase",
          "lipase",
          "elastase"
        ],
        "answer": 3,
        "why": "Phagocytes release elastase in inflamed lungs."
      },
      {
        "q": "Surface area halves and barrier thickness doubles. The rate of diffusion becomes:",
        "options": [
          "one quarter of the original",
          "the same",
          "half the original",
          "four times the original"
        ],
        "answer": 0,
        "why": "Rate ∝ area ÷ thickness: ½ ÷ 2 = ¼."
      },
      {
        "q": "A section has smooth muscle and elastic fibres but no cartilage. It is:",
        "options": [
          "the trachea",
          "a bronchiole",
          "a bronchus",
          "an alveolus"
        ],
        "answer": 1,
        "why": "Bronchioles lack cartilage but have smooth muscle."
      }
    ],
    "written": {
      "prompt": "Using Fick's law, explain how the structure of the alveoli and the processes of ventilation and blood flow make gas exchange in the lungs efficient. Then explain why a mammal cannot rely on diffusion across its body surface.",
      "outline": "States Fick's law. Large surface area (many alveoli, folded). Short diffusion distance (squamous epithelium and capillary endothelium both one cell thick; capillaries close to alveoli). Steep gradient maintained by ventilation (fresh air) and circulation (blood carries O₂ away, brings CO₂). Moist lining; surfactant; elastic fibres. Mammals large with small SA:V ratio, high metabolic rate, long diffusion distances to inner cells; worked SA:V comparison."
    },
    "cards": [
      [
        "Where is cartilage found in the airways?",
        "Trachea (C-shaped rings) and bronchi (plates)."
      ],
      [
        "Three features of an efficient exchange surface",
        "Large surface area, thin barrier, steep concentration gradient."
      ],
      [
        "How is the concentration gradient kept steep in the lungs?",
        "Ventilation brings fresh air; blood flow carries oxygen away."
      ],
      [
        "Role of smooth muscle in bronchioles",
        "Changes the diameter of the airway to control air flow."
      ],
      [
        "Tidal volume",
        "Volume of air breathed in or out in one normal breath."
      ],
      [
        "Effect of tar on cilia",
        "Paralyses and destroys them; mucus builds up."
      ],
      [
        "Vital capacity",
        "Maximum volume breathed out after the deepest breath in."
      ],
      [
        "Why expiration is passive at rest",
        "Muscles relax and elastic fibres recoil."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Describe how air is drawn into the lungs. (b) State two effects of tar on the airways.",
        "outline": "(a) External intercostal muscles contract, ribs up and out [1]; diaphragm contracts and flattens [1]; thorax volume increases, pressure falls below atmospheric [1]; air flows in [1]. (b) Any two: paralyses/destroys cilia; more mucus from goblet cells; contains carcinogens; inflammation/narrowing of airways [2]. Total 6."
      },
      {
        "prompt": "A lifelong smoker develops COPD. (a) Explain how smoking leads to chronic bronchitis. (b) Explain how emphysema develops and why it causes breathlessness, using Fick's law. (c) A healthy person's tidal volume is 0.50 dm³ at 12 breaths min⁻¹; the smoker's is 0.35 dm³ at 20 breaths min⁻¹. Calculate both ventilation rates and comment. (d) Explain why nicotine and carbon monoxide together increase the risk of heart disease.",
        "outline": "(a) Tar paralyses cilia, goblet cells produce more mucus [1]; mucus accumulates, bacteria multiply, infection [1]; airways inflamed and narrowed, persistent cough [1]. (b) Phagocytes enter inflamed lungs and release elastase [1]; elastic fibres destroyed, alveolar walls break, fewer larger air spaces [1]; smaller surface area reduces diffusion rate [1]; loss of recoil, stale air not expelled, gradient less steep [1]. (c) Healthy 6.0 dm³ min⁻¹ [1]; smoker 7.0 dm³ min⁻¹ [1]; smoker breathes faster but shallower to compensate for poor gas exchange; much air ventilates dead space [1]. (d) Nicotine raises heart rate/blood pressure and makes platelets sticky, increasing clot risk [1]; CO reduces O₂ supply to heart muscle and damages artery lining [1]. Total 12."
      }
    ]
  },
  {
    "id": "infectious-diseases",
    "grade": 12,
    "title": "Infectious diseases",
    "summary": "The causes, spread and control of cholera, malaria, tuberculosis, measles and HIV/AIDS, and how antibiotics work and resistance develops.",
    "sections": [
      {
        "title": "Pathogens, transmission and control",
        "body": "A **pathogen** is an organism that causes disease. An **infectious disease** is caused by a pathogen and can be passed from person to person.\n\n| Disease | Pathogen (type) | Transmission | Control |\n|---|---|---|---|\n| **Cholera** | *Vibrio cholerae* (bacterium) | water or food contaminated with faeces | clean water, sewage treatment, oral rehydration |\n| **Malaria** | *Plasmodium* (protoctist) | bite of an infected female *Anopheles* mosquito (**vector**) | bed nets, insecticides, draining stagnant water, drugs |\n| **Tuberculosis (TB)** | *Mycobacterium tuberculosis* and *M. bovis* (bacteria) | airborne droplets; *M. bovis* in unpasteurised milk | BCG vaccine, contact tracing, long courses of several drugs |\n| **Measles** | morbillivirus (virus) | airborne droplets | vaccination with very high coverage |\n| **HIV/AIDS** | HIV (retrovirus) | sexual contact, infected blood, mother to child | condoms, screened blood, antiretroviral drugs |\n\nMosquito-borne disease matters in Mauritius too: health services screen travellers for imported malaria, and campaigns against stagnant water also target the *Aedes* mosquitoes that spread dengue."
      },
      {
        "title": "Antibiotics and resistance",
        "body": "An **antibiotic** is a substance that kills bacteria or stops their growth without harming human cells. It targets structures found in bacteria only, so antibiotics **do not work against viruses**, which have no cell wall and use the host's ribosomes.\n\n**Penicillin** stops the enzymes that make **cross-links in the peptidoglycan cell wall**. As the bacterium grows, its wall weakens; water enters by **osmosis** and the cell bursts.\n\n**How resistance spreads:**\n1. A random **mutation** gives one bacterium resistance (for example an enzyme that breaks penicillin down).\n2. When the antibiotic is used, non-resistant bacteria die: a **selection pressure**.\n3. The resistant bacterium survives and **reproduces**, passing on the allele.\n4. Resistance genes on **plasmids** can also pass between bacteria, even between species.\n\nExamples include **MRSA** and multi-drug-resistant TB.\n\n**Reducing resistance:** prescribe antibiotics only when needed, **finish the full course**, avoid antibiotics for viral infections, limit their routine use in farm animals, and keep good hygiene in hospitals."
      },
      {
        "title": "How each disease harms the body, and why control is hard",
        "body": "**Cholera:** *Vibrio cholerae* multiplies in the small intestine and releases a **toxin**. The toxin makes intestinal cells pump **chloride ions** into the gut; water follows by **osmosis**, causing severe watery diarrhoea and **dehydration**. **Oral rehydration therapy** (water with glucose and salts) replaces water and ions and saves most patients.\n\n**Malaria:** *Plasmodium* is carried in the salivary glands of an infected female *Anopheles* mosquito. After a bite it enters the **liver**, multiplies, then invades **red blood cells**, which burst in cycles, causing fever and anaemia. Control is difficult because:\n- *Plasmodium* has become **resistant** to some drugs, and mosquitoes to some insecticides\n- the parasite lives **inside cells**, hidden from the immune system, and changes its antigens\n- there is still no fully effective vaccine for all, although newer vaccines help some children\n- mosquitoes breed in any small pool of stagnant water, including old tyres and blocked drains\n\n**Tuberculosis:** the bacteria are inhaled and taken up by macrophages in the lungs, where they can survive. TB may stay **dormant** for years and become active when the immune system is weakened, for example by **HIV**, poor diet or old age. Treatment needs **several drugs for at least six months**; stopping early helps resistant strains (MDR-TB) to develop.\n\n**Measles:** spreads easily by droplets; can cause severe illness in malnourished children. A **two-dose vaccine** gives long-lasting protection; very high coverage (around 95%) is needed to stop outbreaks.\n\n**HIV/AIDS:** HIV infects **T helper cells**. As their number falls, the immune system fails, and the person develops **AIDS**, with **opportunistic infections** such as TB and pneumonia. There is no cure, but **antiretroviral drugs** keep the virus at low levels; condoms, screening of blood, and treating pregnant mothers prevent spread.\n\n**Social and economic factors** affect the spread of all these diseases: overcrowding, poor sanitation, poverty, lack of health care, and movement of people. Islands such as Mauritius stay watchful about mosquito-borne diseases because travellers can bring infections in, and the warm, humid climate suits mosquitoes."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – reading incidence data.** A district records 120 new TB cases in a year in a population of 400 000.\nIncidence = 120 ÷ 400 000 × 100 000 = **30 per 100 000 people per year**. Using \"per 100 000\" lets us compare areas of different population.\n\n**Example 2 – resistance over time.** In a hospital, 5% of *Staphylococcus* samples were resistant to an antibiotic in year 1 and 40% in year 6. Percentage increase in the proportion = (40 − 5) ÷ 5 × 100 = **700%**. A likely cause is heavy use of that antibiotic, giving a strong **selection pressure**.\n\n**Example 3 – choosing a control measure (model answer).** \"Suggest why bed nets treated with insecticide are effective against malaria.\" *Anopheles* mosquitoes feed mainly at **night**, so the net is a **physical barrier** while people sleep; the insecticide **kills** mosquitoes that land on it, reducing the vector population.\n\n**Example 4 – explaining why antibiotics do not affect human cells.** Penicillin targets enzymes that build **peptidoglycan cell walls**. Human cells have **no cell wall**, so they are not affected. Other antibiotics target **70S ribosomes**; human cytoplasmic ribosomes are **80S**.\n\n**Example 5 – classifying.** Cholera: bacterium, water-borne. Malaria: protoctist, vector-borne. Measles: virus, airborne. TB: bacterium, airborne (and milk). HIV: virus, body fluids."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying the mosquito causes malaria.** The **pathogen** is *Plasmodium*; the mosquito is the **vector**.\n2. **Saying bacteria \"become immune\" to antibiotics.** They become **resistant** through random **mutation** and **selection**; immunity is about the body's defence.\n3. **Saying the antibiotic causes the mutation.** Mutations are **random**; the antibiotic only **selects** resistant bacteria.\n4. **Saying HIV and AIDS are the same.** HIV is the **virus**; AIDS is the **syndrome** that develops when T helper cells are depleted.\n5. **Using antibiotics for viral infections.** They have no effect on viruses and increase resistance in bacteria.\n6. **Giving vague control measures.** Say exactly how a measure breaks the chain of **transmission**."
      },
      {
        "title": "Exam tips",
        "body": "- For each disease, learn a **five-column summary**: pathogen, type, transmission, effect on body, control.\n- In resistance questions, use the sequence **mutation → selection pressure → survival → reproduction → allele frequency increases**, and mention **plasmids** for spread between bacteria.\n- When describing data, give the **trend**, quote **figures with units**, and note any **anomaly**.\n- \"Suggest\" questions about control need a measure **and** the reason it works."
      }
    ],
    "facts": [
      {
        "name": "Pathogen types",
        "note": "Cholera and TB: bacteria. Malaria: protoctist (Plasmodium). Measles and HIV: viruses."
      },
      {
        "name": "Vector",
        "note": "An organism that carries a pathogen between hosts, such as the female Anopheles mosquito."
      },
      {
        "name": "Penicillin",
        "note": "Inhibits cross-linking in the peptidoglycan cell wall, so growing bacteria burst by osmosis."
      },
      {
        "name": "Antibiotic resistance",
        "note": "Random mutation, selection by antibiotic use, survival and reproduction; spread also via plasmids."
      },
      {
        "name": "Cholera toxin",
        "note": "Makes intestinal cells secrete Cl⁻; water follows by osmosis, causing diarrhoea and dehydration; treated with oral rehydration."
      },
      {
        "name": "HIV and AIDS",
        "note": "HIV infects T helper cells; when they are depleted, AIDS develops with opportunistic infections such as TB."
      },
      {
        "name": "Incidence",
        "note": "Number of new cases in a population in a given time, often per 100 000 people per year."
      }
    ],
    "quiz": [
      {
        "q": "Malaria is caused by:",
        "options": [
          "a protoctist (Plasmodium)",
          "a bacterium",
          "a virus",
          "a fungus"
        ],
        "answer": 0,
        "why": "Plasmodium is a single-celled protoctist."
      },
      {
        "q": "Which disease is spread mainly through contaminated water?",
        "options": [
          "Measles",
          "TB",
          "HIV/AIDS",
          "Cholera"
        ],
        "answer": 3,
        "why": "Vibrio cholerae is taken in with water or food contaminated with faeces."
      },
      {
        "q": "Why are antibiotics useless against measles?",
        "options": [
          "Measles is caused by a protoctist",
          "Viruses have no cell wall or bacterial ribosomes for antibiotics to target",
          "The virus is too large",
          "Antibiotics only work in water"
        ],
        "answer": 1,
        "why": "Antibiotics target bacterial structures that viruses lack."
      },
      {
        "q": "Penicillin kills bacteria by:",
        "options": [
          "blocking mRNA",
          "breaking down DNA",
          "preventing cross-links forming in the cell wall",
          "attacking white blood cells"
        ],
        "answer": 2,
        "why": "The weakened wall bursts by osmosis."
      },
      {
        "q": "Which cells does HIV infect?",
        "options": [
          "Red blood cells",
          "B plasma cells",
          "T helper cells",
          "Neutrophils"
        ],
        "answer": 2,
        "why": "HIV destroys T helper cells, weakening the whole immune response."
      },
      {
        "q": "Cholera causes dehydration because its toxin:",
        "options": [
          "destroys red blood cells",
          "blocks the airways",
          "infects the liver",
          "makes gut cells secrete chloride ions, so water follows by osmosis"
        ],
        "answer": 3,
        "why": "Water moves into the gut lumen down a water potential gradient."
      },
      {
        "q": "120 new cases in a population of 400 000. Incidence per 100 000 is:",
        "options": [
          "30",
          "3",
          "300",
          "0.03"
        ],
        "answer": 0,
        "why": "120 ÷ 400 000 × 100 000 = 30."
      },
      {
        "q": "Why can TB be hard to treat?",
        "options": [
          "It is caused by a virus",
          "Treatment needs several drugs for many months, and resistant strains exist",
          "It has no symptoms ever",
          "Antibiotics kill human cells"
        ],
        "answer": 1,
        "why": "Long courses are often stopped early, and MDR-TB strains resist several drugs."
      },
      {
        "q": "Antibiotics that target 70S ribosomes do not harm human cells because:",
        "options": [
          "human cells have no ribosomes",
          "human cells have cell walls",
          "human cytoplasmic ribosomes are 80S",
          "antibiotics cannot enter human blood"
        ],
        "answer": 2,
        "why": "The antibiotic binds the bacterial ribosome type only."
      },
      {
        "q": "A disease spread by a vector is:",
        "options": [
          "cholera",
          "measles",
          "tuberculosis",
          "malaria"
        ],
        "answer": 3,
        "why": "Malaria is carried by the female Anopheles mosquito."
      }
    ],
    "written": {
      "prompt": "(a) Explain how a population of bacteria can become resistant to an antibiotic. (b) Suggest four measures that a country's health service could take to slow the spread of antibiotic resistance, explaining each.",
      "outline": "(a) Random mutation produces resistance allele; antibiotic acts as selection pressure; susceptible bacteria killed; resistant survive, reproduce by binary fission, pass on allele; frequency of allele increases; plasmid transfer spreads it. (b) Prescribe only when necessary (not for viruses); patients complete course; restrict use in livestock; hospital hygiene/isolation of infected patients; use different antibiotics/combinations; develop new antibiotics; each explained in terms of reducing selection pressure or transmission."
    },
    "cards": [
      [
        "Pathogen and vector of malaria",
        "Plasmodium; female Anopheles mosquito."
      ],
      [
        "Two bacteria that cause TB",
        "Mycobacterium tuberculosis and Mycobacterium bovis."
      ],
      [
        "Why finish an antibiotic course?",
        "To kill all the bacteria, so the most resistant are not left to survive and multiply."
      ],
      [
        "How is measles spread?",
        "Airborne droplets; controlled by vaccination."
      ],
      [
        "Oral rehydration therapy",
        "Water with glucose and salts to replace losses in cholera."
      ],
      [
        "Opportunistic infection",
        "Infection that takes hold when the immune system is weak, e.g. TB in AIDS."
      ],
      [
        "Why antibiotic resistance spreads fast",
        "Bacteria reproduce quickly and share plasmids."
      ],
      [
        "Three reasons malaria is hard to control",
        "Drug and insecticide resistance; parasite inside cells; mosquitoes breed in any stagnant water."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the pathogen and describe how cholera is transmitted. (b) Suggest two ways a town can reduce the spread of cholera.",
        "outline": "(a) Vibrio cholerae (bacterium) [1]; water or food contaminated with faeces of infected people [1]. (b) Any two with reasons: sewage treatment; clean piped / chlorinated water; boiling water; hand-washing and food hygiene; health education [2]. Total 4."
      },
      {
        "prompt": "(a) Explain why malaria is common in some tropical regions but rare in places where mosquitoes are controlled. (b) Describe the effects of HIV on the immune system and explain why people with HIV are more likely to develop TB. (c) Data from one hospital show that resistance of a bacterium to an antibiotic rose from 4% to 32% over five years while use of the antibiotic doubled. Calculate how many times the proportion of resistant samples increased, and explain the link with antibiotic use. (d) Explain why doctors are asked not to prescribe antibiotics for colds.",
        "outline": "(a) Warm, humid climate and stagnant water suit Anopheles breeding [1]; people infected act as reservoirs [1]; where breeding sites are drained, nets and insecticides used, the vector population is small, so transmission is broken [1]. (b) HIV infects and destroys T helper cells [1]; fewer B cells activated and fewer T killer cells, weaker response [1]; dormant TB bacteria can become active / new infections not controlled [1]. (c) 32 ÷ 4 = 8 times [1]; more use gives stronger selection pressure [1]; resistant bacteria survive and reproduce, passing on resistance allele / plasmids [1]. (d) Colds are caused by viruses, which antibiotics do not affect [1]; unnecessary use selects for resistant bacteria [1]. Total 11."
      }
    ]
  },
  {
    "id": "immunity-as",
    "grade": 12,
    "title": "Immunity",
    "summary": "Phagocytes, B and T lymphocytes, antibodies, primary and secondary responses, types of immunity, vaccination and monoclonal antibodies.",
    "sections": [
      {
        "title": "Phagocytes and lymphocytes",
        "body": "An **antigen** is a molecule, usually a protein or glycoprotein, that triggers an immune response. The body recognises its own antigens (**self**) and responds to foreign ones (**non-self**).\n\n**Phagocytes** (non-specific): **neutrophils** arrive first and are short-lived; **macrophages** live longer and **present antigens** to lymphocytes.\n\n**Phagocytosis:** the phagocyte is attracted by chemicals (chemotaxis), engulfs the pathogen into a **phagosome**, **lysosomes** fuse with it and **hydrolytic enzymes** digest it.\n\n**Lymphocytes** (specific), made in bone marrow:\n- **B lymphocytes** mature in the bone marrow. When a B cell with a matching receptor meets its antigen, it divides by mitosis (**clonal selection and expansion**) into **plasma cells**, which secrete antibodies, and **memory cells**.\n- **T lymphocytes** mature in the **thymus**. **T helper cells** release **cytokines** that stimulate B cells and phagocytes; **T killer cells** destroy infected body cells.\n\nThe **primary response** to a new antigen is slow (days) and small. In a **secondary response**, memory cells divide quickly, producing **more antibody, faster**, often before symptoms appear."
      },
      {
        "title": "Antibodies and types of immunity",
        "body": "An **antibody** is a Y-shaped protein of **four polypeptide chains** (two heavy, two light) held by **disulfide bonds**. The **variable regions** form two **antigen-binding sites** with a shape complementary to one antigen; the **constant region** binds to phagocytes; the **hinge** gives flexibility.\n\nAntibodies **agglutinate** pathogens (clump them), **neutralise** toxins, and **mark** pathogens for phagocytes.\n\n| | Natural | Artificial |\n|---|---|---|\n| **Active** (own memory cells, long-lasting) | catching the disease | vaccination |\n| **Passive** (antibodies given, short-lived) | antibodies across the placenta or in breast milk | injected antibodies, such as antivenom |\n\n**Vaccines** contain antigens (weakened or dead pathogens, toxoids or parts of the pathogen) that cause a primary response and memory cells. When enough people are immune, transmission stops and even unvaccinated people are protected (**herd immunity**). Smallpox was eradicated worldwide this way.\n\n**Autoimmune disease:** in **myasthenia gravis**, antibodies block acetylcholine receptors at neuromuscular junctions, causing muscle weakness.\n\n**Monoclonal antibodies** (identical antibodies from one clone) are used in **diagnosis**, such as pregnancy tests, and in **treatment**, binding to specific cells."
      },
      {
        "title": "T cells, monoclonal antibodies and autoimmune disease",
        "body": "**More on T lymphocytes:**\n- **T helper cells** have receptors that bind to antigens presented by macrophages. They release **cytokines** that stimulate **B cells** to divide and become plasma cells, activate macrophages, and stimulate T killer cells.\n- **T killer (cytotoxic) cells** bind to body cells showing foreign antigens (for example cells infected by a virus) and kill them, e.g. by making holes in their membranes.\n- Memory T cells also form, giving a faster secondary response.\n\n**The primary and secondary responses:**\n\n| | Primary | Secondary |\n|---|---|---|\n| time to respond | days to weeks | a few days |\n| antibody level | lower | much higher |\n| cells involved | few matching lymphocytes need clonal selection | many **memory cells** already present |\n| symptoms | often ill | usually no symptoms |\n\n**Monoclonal antibodies** are many identical antibodies, all from one clone of plasma cells, so they bind to **one specific antigen**.\n\nHow they are made:\n1. A mouse is injected with the antigen; its B cells make plasma cells.\n2. Plasma cells are taken from the spleen and fused with **cancer (myeloma) cells**, which divide indefinitely, forming **hybridoma** cells.\n3. A hybridoma making the right antibody is selected and cloned; it makes large amounts of the antibody.\n\nUses: **diagnosis** (pregnancy tests detect the hormone hCG; tests for specific pathogens) and **treatment** (antibodies that bind to cancer cells and mark them for destruction, or carry drugs to them).\n\n**Autoimmune diseases** occur when the immune system attacks **self** antigens. In **myasthenia gravis**, antibodies bind to the receptors for the nerve transmitter at the junctions between nerves and muscles, so muscles are weak and tire easily.\n\n**Smallpox** was declared **eradicated** by the World Health Organization in 1980 after a global vaccination programme. It succeeded because the virus was **stable** (antigens did not change), there were **no animal hosts**, and infected people were easy to recognise, so **ring vaccination** of their contacts could be used."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – reading an antibody graph.** After a first injection, antibody concentration peaks at 10 arbitrary units at day 14. After a second injection of the same antigen at day 40, it peaks at 100 units by day 46.\n- Peak is **10 times** higher in the secondary response.\n- Time to peak after injection: 14 days (primary) vs **6 days** (secondary).\n- Explanation: memory B cells divide quickly into many plasma cells.\n\n**Example 2 – classifying immunity.** A fisherman stung by a stonefish in the lagoon is given **antivenom**. This is **passive, artificial** immunity: ready-made antibodies are injected, so protection is fast but short-lived, and no memory cells form.\n\n**Example 3 – herd immunity calculation.** A health service needs 95% measles vaccine coverage. In a district of 2 000 children, 1 820 have had two doses. Coverage = 1 820 ÷ 2 000 × 100 = **91%**, below the target, so an outbreak is possible.\n\n**Example 4 – why some vaccines need updating (model answer).** \"Influenza viruses mutate often, so their surface antigens change (**antigenic variation**). Memory cells from last year's vaccine do not recognise the new antigens, so a new vaccine is made each year.\"\n\n**Example 5 – a monoclonal pregnancy test.** Monoclonal antibodies on the test strip bind specifically to the hormone hCG in urine. A coloured line appears only if hCG is present, so the test is **specific** and **sensitive**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Saying antibodies kill pathogens directly.** They **agglutinate**, **neutralise** and **mark** pathogens; phagocytes destroy them.\n2. **Saying white blood cells \"eat\" pathogens** without naming phagocytosis, phagosome, lysosome and hydrolytic enzymes.\n3. **Mixing up plasma cells and memory cells.** Plasma cells secrete antibodies; memory cells stay in the blood for a fast secondary response.\n4. **Calling vaccination passive immunity.** It is **active** artificial immunity: your own cells make antibodies and memory cells.\n5. **Saying the vaccine contains antibodies.** It contains **antigens**.\n6. **Saying T helper cells make antibodies.** Only **plasma cells** (from B cells) secrete antibodies."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the full sequence: **antigen presentation → clonal selection → clonal expansion → plasma cells and memory cells**.\n- Label antibody diagrams: **variable region, constant region, heavy chain, light chain, disulfide bond, hinge, antigen-binding site**.\n- In comparison questions, say \"**faster**, **larger**, **longer-lasting**\" and quote data from the graph.\n- For vaccine questions, explain both **individual protection** (memory cells) and **herd immunity** (breaking transmission)."
      }
    ],
    "facts": [
      {
        "name": "Antigen",
        "note": "A molecule, usually protein or glycoprotein, that stimulates an immune response."
      },
      {
        "name": "B and T lymphocytes",
        "note": "B: mature in bone marrow, become plasma cells (antibodies) and memory cells. T: mature in thymus; helper cells release cytokines, killer cells destroy infected cells."
      },
      {
        "name": "Antibody structure",
        "note": "Four polypeptide chains held by disulfide bonds; variable regions form two antigen-binding sites."
      },
      {
        "name": "Types of immunity",
        "note": "Active (own antibodies and memory cells) or passive (antibodies received); natural or artificial."
      },
      {
        "name": "Monoclonal antibodies",
        "note": "Identical antibodies from one clone of hybridoma cells (plasma cell fused with myeloma cell); bind one specific antigen."
      },
      {
        "name": "T killer cells",
        "note": "Bind to and destroy body cells displaying foreign antigens, such as virus-infected cells."
      },
      {
        "name": "Autoimmune disease",
        "note": "The immune system attacks self antigens, e.g. myasthenia gravis."
      }
    ],
    "quiz": [
      {
        "q": "Which cells secrete antibodies?",
        "options": [
          "T helper cells",
          "Macrophages",
          "Plasma cells",
          "Neutrophils"
        ],
        "answer": 2,
        "why": "Plasma cells come from B lymphocytes and secrete antibodies."
      },
      {
        "q": "A baby receives antibodies in breast milk. This is:",
        "options": [
          "active natural immunity",
          "passive natural immunity",
          "active artificial immunity",
          "passive artificial immunity"
        ],
        "answer": 1,
        "why": "Antibodies are received, not made, and not by medical intervention."
      },
      {
        "q": "Why is the secondary response faster than the primary response?",
        "options": [
          "Memory cells already exist and divide quickly",
          "Antibodies from the first infection last for life",
          "The pathogen is weaker the second time",
          "Phagocytes become larger"
        ],
        "answer": 0,
        "why": "Memory cells specific to the antigen are already present."
      },
      {
        "q": "The antigen-binding site of an antibody is formed by:",
        "options": [
          "the constant region",
          "the hinge region",
          "the disulfide bonds",
          "the variable region"
        ],
        "answer": 3,
        "why": "Variable regions differ between antibodies and fit specific antigens."
      },
      {
        "q": "A hybridoma is made by fusing:",
        "options": [
          "a plasma cell with a myeloma (cancer) cell",
          "two T helper cells",
          "a red blood cell with a virus",
          "a macrophage with a bacterium"
        ],
        "answer": 0,
        "why": "The plasma cell gives the antibody; the myeloma cell gives endless division."
      },
      {
        "q": "Antivenom given after a stonefish sting provides:",
        "options": [
          "active natural immunity",
          "passive artificial immunity",
          "active artificial immunity",
          "passive natural immunity"
        ],
        "answer": 1,
        "why": "Ready-made antibodies are injected; no memory cells form."
      },
      {
        "q": "Which cells release cytokines that stimulate B cells?",
        "options": [
          "Red blood cells",
          "Plasma cells",
          "T helper cells",
          "Neutrophils"
        ],
        "answer": 2,
        "why": "T helper cells coordinate the specific response."
      },
      {
        "q": "1 820 of 2 000 children are vaccinated. The coverage is:",
        "options": [
          "9%",
          "95%",
          "82%",
          "91%"
        ],
        "answer": 3,
        "why": "1 820 ÷ 2 000 × 100 = 91%."
      },
      {
        "q": "Why must the influenza vaccine be changed often?",
        "options": [
          "The virus's antigens change through mutation",
          "Memory cells die within a week",
          "Antibodies are not proteins",
          "The vaccine contains antibiotics"
        ],
        "answer": 0,
        "why": "Antigenic variation means old memory cells no longer recognise the virus."
      },
      {
        "q": "Myasthenia gravis is an example of:",
        "options": [
          "an infectious bacterial disease",
          "an autoimmune disease",
          "a vitamin deficiency",
          "passive immunity"
        ],
        "answer": 1,
        "why": "Antibodies attack the body's own receptors at nerve–muscle junctions."
      }
    ],
    "written": {
      "prompt": "(a) Compare the primary and secondary immune responses to the same antigen. (b) Explain how vaccination gives long-term protection and why a high vaccination rate also protects people who cannot be vaccinated.",
      "outline": "(a) Primary: first exposure, lag of several days, clonal selection and expansion of specific B and T cells, smaller antibody concentration, symptoms likely; memory cells made. Secondary: memory cells respond, shorter lag, faster and larger antibody production, lasts longer, usually no symptoms. (b) Vaccine contains antigens; primary response without disease; memory cells remain for years; on infection, secondary response destroys pathogen quickly; active artificial immunity. Herd immunity: few susceptible hosts, so chain of transmission is broken; protects babies and people with weak immune systems."
    },
    "cards": [
      [
        "Where do T lymphocytes mature?",
        "In the thymus."
      ],
      [
        "Role of T helper cells",
        "Release cytokines that stimulate B cells and phagocytes."
      ],
      [
        "Example of passive artificial immunity",
        "An injection of antibodies, such as antivenom."
      ],
      [
        "What is herd immunity?",
        "Protection of a whole population when enough people are immune to break transmission."
      ],
      [
        "Hybridoma",
        "Plasma cell fused with a myeloma cell: makes one antibody and divides indefinitely."
      ],
      [
        "Role of T killer cells",
        "Destroy infected body cells showing foreign antigens."
      ],
      [
        "Why smallpox could be eradicated",
        "Stable antigens, no animal hosts, easy to recognise, ring vaccination."
      ],
      [
        "Antigenic variation",
        "A pathogen's antigens change, so memory cells no longer recognise it."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the type of immunity in each case: (i) a child recovers from measles; (ii) a baby feeds on breast milk. (b) Explain why the child is unlikely to catch measles again.",
        "outline": "(a)(i) Active natural [1]; (ii) passive natural [1]. (b) Memory B and T cells formed during the first infection [1]; on re-infection they quickly divide into plasma cells (secondary response) [1], producing many antibodies fast, before symptoms appear [1]. Total 5."
      },
      {
        "prompt": "(a) Describe how monoclonal antibodies against a specific antigen are produced. (b) Explain how a monoclonal antibody can be used in a diagnostic test. (c) Draw and label the structure of an antibody and explain how its structure relates to its function. (d) Explain why it has been possible to eradicate smallpox but not malaria.",
        "outline": "(a) Inject mouse with antigen [1]; B cells / plasma cells taken from spleen [1]; fused with myeloma cells to make hybridomas [1]; select hybridoma producing the required antibody and clone it [1]. (b) Antibody binds specifically to the antigen (e.g. hCG or a pathogen protein) [1]; attached to a dye or enzyme, a coloured result shows the antigen is present [1]. (c) Y shape, 2 heavy and 2 light chains, disulfide bonds, variable regions, constant region, hinge [2]; variable region forms complementary antigen-binding sites, so specific [1]; two binding sites allow agglutination [1]; hinge gives flexibility [1]. (d) Smallpox: stable antigens, no animal reservoir, easy to identify cases [1]; malaria: Plasmodium is a protoctist with changing antigens, hides inside cells, spread by a vector, no fully effective vaccine [1]. Total 13."
      }
    ]
  },
  {
    "id": "revision-as-biology",
    "grade": 12,
    "title": "AS revision",
    "summary": "How to answer AS Biology exam questions: command words, data and calculations, practical skills, and linking ideas across topics.",
    "sections": [
      {
        "title": "Command words and linking topics",
        "body": "Read the **command word** before you write:\n\n| Word | What to do |\n|---|---|\n| **State / Name** | a short answer, no explanation |\n| **Describe** | say what happens; with data, give the **trend** and quote figures with units |\n| **Explain** | give **reasons** or mechanisms (*because…*) |\n| **Suggest** | apply knowledge to an **unfamiliar** situation; more than one answer may be accepted |\n| **Compare** | give similarities **and** differences, each about both things |\n| **Calculate** | show working and give units |\n\n**Link the topics.** AS Biology is one story, not ten separate chapters:\n- **Proteins** connect enzymes, membrane channels, haemoglobin and antibodies: in each, the **tertiary structure** decides the function.\n- **Water potential** connects osmosis, tissue fluid and transport in plants.\n- **DNA and mitosis** connect protein synthesis, the cell cycle, cancer and clonal expansion of lymphocytes.\n\nMake one-page mind maps that join these links, then test yourself with past questions rather than rereading notes."
      },
      {
        "title": "Practical skills and data",
        "body": "**Variables:** the **independent** variable is the one you change; the **dependent** variable is the one you measure; **standardised** variables are kept the same (temperature, volume, time).\n\n**Results tables:** units go in the **column headings**, not after each number; record data to a consistent number of decimal places.\n\n**Graphs:** independent variable on the x-axis; label both axes with units; plot points with small crosses; join with straight lines between points or a line of best fit as the question asks.\n\n**Percentage change** = (final − initial) ÷ initial × 100.\n\n*Worked example:* a potato cylinder goes from 2.50 g to 2.20 g in salt solution. Change = −0.30 g; −0.30 ÷ 2.50 × 100 = **−12%**. Using percentage change lets you compare pieces with different starting masses.\n\n**Biological drawings:** use a sharp pencil, clear continuous lines, no shading, label lines that touch the structure, and draw large (at least half the space).\n\n**Reliability:** repeat readings, identify anomalies and calculate a mean; suggest one specific improvement rather than *“be more careful”*."
      },
      {
        "title": "A six-week revision plan",
        "body": "| Week | Topics | Self-test |\n|---|---|---|\n| 1 | Cell structure, microscopy, biological molecules | 10 magnification problems; draw α- and β-glucose, a peptide bond and a triglyceride |\n| 2 | Enzymes, membranes and transport | sketch Km/Vmax graphs with inhibitors; water potential problems |\n| 3 | Cell cycle, DNA and protein synthesis | describe mitosis from photos; translate a DNA sequence |\n| 4 | Transport in plants and mammals | potometer and cardiac output calculations; label a heart pressure graph |\n| 5 | Gas exchange, infectious diseases, immunity | tissue table; disease summary table; antibody diagram |\n| 6 | Whole papers under timed conditions | mark against schemes; redo lost marks |\n\n**Methods that work:**\n- **Retrieval practice:** close the notes and write or say what you remember, then check.\n- **Spaced repetition:** flashcards reviewed after 1, 3 and 7 days.\n- **Interleaving:** mix topics in a session (e.g. enzymes, then transport, then immunity), which is closer to a real paper.\n- **Diagrams from memory:** redraw the heart, an antibody, a membrane and the cell cycle until they are perfect.\n\n**Key calculations to master:** magnification, mitotic index, percentage change, rate (including 1/time), cardiac output, potometer volume (πr² × distance), surface area to volume ratio, and Km/Vmax from graphs. Give **units** and a sensible number of **significant figures**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 – describing data (model answer).** Data: enzyme rate at 20 °C 2.0, 30 °C 4.1, 40 °C 6.0, 50 °C 3.2, 60 °C 0.4 units.\n\"The rate **increases** from 2.0 units at 20 °C to a **peak of 6.0 units at 40 °C**, then **decreases** sharply to 0.4 units at 60 °C.\" (Describe first; explain only if asked.)\n\n**Example 2 – standard deviation thinking.** Two sets of potato cylinders have the same mean change (−8%) but set A ranges from −7% to −9% and set B from −2% to −14%. Set A is more **precise** (less spread), so its mean is more reliable. A larger standard deviation means more variation.\n\n**Example 3 – linking topics (model answer).** \"Explain how a change in one base can affect enzyme activity.\" A substitution changes one codon → one amino acid is different in the **primary structure** → bonds in the **tertiary structure** may form differently → the **active site** changes shape → the substrate is no longer complementary → fewer enzyme–substrate complexes → lower activity.\n\n**Example 4 – a planning answer.** \"Plan an investigation into the effect of sucrose concentration on the mass of potato cylinders.\"\n- IV: sucrose concentration 0.0, 0.2, 0.4, 0.6, 0.8, 1.0 mol dm⁻³ (made by dilution).\n- DV: percentage change in mass after 30 minutes.\n- Standardised: cylinder size and source, volume of solution, temperature, time; blot each cylinder dry in the same way before weighing.\n- Repeat three times per concentration and calculate means; plot percentage change against concentration and read where the line crosses zero.\n\n**Example 5 – the percentage calculation from the written question.** For 2.00 g → 2.40 g: (2.40 − 2.00) ÷ 2.00 × 100 = **+20%**. For 2.00 g → 1.80 g: **−10%**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Explaining when asked to describe.** \"Describe\" needs the pattern and figures, not reasons.\n2. **Leaving out units** in tables, graphs and answers.\n3. **Joining graph points with a smooth curve** when the question expects straight ruled lines (or the reverse); follow the instruction.\n4. **Using vague words** like \"it\", \"affects\" or \"energy\" without saying what or how.\n5. **Writing \"the enzyme dies\"** or \"the cell dies\" instead of the precise term (denatured, plasmolysed, lysed).\n6. **Ignoring the mark allocation.** A 4-mark answer usually needs four separate points."
      }
    ],
    "facts": [
      {
        "name": "Describe vs explain",
        "note": "Describe says what happens (with data); explain gives the reasons why."
      },
      {
        "name": "Percentage change",
        "note": "(final − initial) ÷ initial × 100."
      },
      {
        "name": "Results tables",
        "note": "Units in column headings; consistent decimal places; independent variable in the first column."
      },
      {
        "name": "Variables",
        "note": "Independent (changed), dependent (measured), standardised (kept constant)."
      },
      {
        "name": "Retrieval practice",
        "note": "Testing yourself from memory is more effective than rereading notes."
      },
      {
        "name": "Precision and spread",
        "note": "Repeats close together (small range or standard deviation) are precise; a more reliable mean."
      }
    ],
    "quiz": [
      {
        "q": "A potato cylinder's mass changes from 4.00 g to 4.60 g. What is the percentage change?",
        "options": [
          "+0.6%",
          "+15%",
          "+13%",
          "−15%"
        ],
        "answer": 1,
        "why": "0.60 ÷ 4.00 × 100 = +15%."
      },
      {
        "q": "In an exam, “suggest” means:",
        "options": [
          "recall a definition",
          "list words without detail",
          "apply your knowledge to an unfamiliar situation",
          "copy the data"
        ],
        "answer": 2,
        "why": "Suggest questions test application, and several answers may be accepted."
      },
      {
        "q": "In a results table, units should be written:",
        "options": [
          "after every number",
          "in a key below the table",
          "nowhere",
          "in the column headings"
        ],
        "answer": 3,
        "why": "Units belong in the headings so the cells contain only numbers."
      },
      {
        "q": "Which type of molecule links enzymes, antibodies, haemoglobin and channel proteins?",
        "options": [
          "Proteins",
          "Lipids",
          "Polysaccharides",
          "Nucleic acids"
        ],
        "answer": 0,
        "why": "All four are proteins whose shape decides their function."
      },
      {
        "q": "A mass changes from 2.00 g to 1.80 g. The percentage change is:",
        "options": [
          "−20%",
          "+10%",
          "−10%",
          "−0.20%"
        ],
        "answer": 2,
        "why": "(1.80 − 2.00) ÷ 2.00 × 100 = −10%."
      },
      {
        "q": "Two sets of results have the same mean, but set A has a much smaller range. Set A is:",
        "options": [
          "less reliable",
          "more biased",
          "anomalous",
          "more precise"
        ],
        "answer": 3,
        "why": "Results close together show less variation."
      },
      {
        "q": "A question asks you to 'describe' a graph. You should:",
        "options": [
          "give the trend and quote figures with units",
          "explain the reasons only",
          "draw a new graph",
          "state one word"
        ],
        "answer": 0,
        "why": "Describe means say what the data show, using numbers."
      },
      {
        "q": "Which formula gives the volume of water in a potometer capillary?",
        "options": [
          "2πr × distance moved",
          "πr² × distance moved",
          "distance ÷ time",
          "r² × time"
        ],
        "answer": 1,
        "why": "Cross-sectional area times length gives volume."
      },
      {
        "q": "A substitution in an enzyme's gene can lower its activity because:",
        "options": [
          "the enzyme becomes a lipid",
          "all codons change",
          "the active site may change shape",
          "the cell stops making ribosomes"
        ],
        "answer": 2,
        "why": "One amino acid change can alter the tertiary structure and the active site."
      },
      {
        "q": "Mixing topics within one study session is called:",
        "options": [
          "cramming",
          "highlighting",
          "rereading",
          "interleaving"
        ],
        "answer": 3,
        "why": "Interleaving builds flexible recall, as in a real exam."
      }
    ],
    "written": {
      "prompt": "Leena puts potato cylinders, each 2.00 g, into sucrose solutions for one hour. Final masses: 0.0 mol dm⁻³: 2.40 g; 0.2 mol dm⁻³: 2.20 g; 0.4 mol dm⁻³: 2.00 g; 0.6 mol dm⁻³: 1.80 g. (a) Calculate the percentage change in mass for each. (b) Explain the results in terms of water potential. (c) State the sucrose concentration with the same water potential as the potato cells. (d) Name two variables she should standardise.",
      "outline": "(a) +20%, +10%, 0%, −10%. (b) At 0.0 and 0.2 the solution has higher water potential than the cells, so water enters by osmosis and mass rises; at 0.6 the solution has lower water potential, water leaves, mass falls; the steeper the gradient, the larger the change. (c) 0.4 mol dm⁻³ (no net movement). (d) Any two: temperature, time, volume of solution, size/surface area of cylinders, same potato."
    },
    "cards": [
      [
        "Compare questions need…",
        "Similarities and differences, each referring to both things."
      ],
      [
        "Percentage change formula",
        "(final − initial) ÷ initial × 100."
      ],
      [
        "Three rules for biological drawings",
        "Clear continuous lines, no shading, label lines touching the structure."
      ],
      [
        "Why use percentage change in osmosis experiments?",
        "Pieces start at different masses, so it allows a fair comparison."
      ],
      [
        "Describe vs explain (data)",
        "Describe: trend with figures. Explain: reasons."
      ],
      [
        "Precise results",
        "Repeats close together; small spread."
      ],
      [
        "Spaced repetition",
        "Review after 1, 3 and 7 days."
      ],
      [
        "Chain from mutation to function",
        "Base → codon → amino acid → tertiary structure → shape → function."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Calculate the percentage change in mass for a potato cylinder that changes from 3.20 g to 2.88 g. (b) Explain this change in terms of water potential.",
        "outline": "(a) (2.88 − 3.20) ÷ 3.20 × 100 = −10% [2]. (b) Solution had a lower water potential than the potato cells [1]; water left the cells by osmosis through partially permeable membranes [1]. Total 4."
      },
      {
        "prompt": "Answer this linking question: (a) Explain how a polypeptide made on the rough ER of a plasma cell becomes an antibody released into the blood. (b) Describe the structure of the antibody and explain how a change in the DNA base sequence could stop it binding its antigen. (c) Explain how antibodies released after vaccination help protect against a pathogen carried in the blood, and why this protection is long-lasting. (d) Explain why the plasma cell has a large amount of rough ER and many mitochondria.",
        "outline": "(a) Ribosomes on RER translate mRNA into polypeptide [1]; polypeptide enters RER, folds; transported in vesicles to Golgi [1]; modified (e.g. glycosylated) and chains assembled [1]; secretory vesicles fuse with membrane, exocytosis [1]. (b) 4 polypeptides, 2 heavy 2 light, disulfide bonds, variable regions form antigen-binding sites [2]; mutation changes amino acid sequence of variable region [1]; tertiary structure / binding site shape changes, no longer complementary to antigen [1]. (c) Antibodies agglutinate pathogens, neutralise toxins, mark for phagocytosis [1]; memory cells remain [1]; secondary response faster and larger on re-infection [1]. (d) RER to make large amounts of antibody protein [1]; mitochondria supply ATP for protein synthesis and exocytosis [1]. Total 14."
      }
    ]
  }
];
