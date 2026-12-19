import type { HsLesson } from "../types";

// Grade 11 biology: the full year, one lesson per unit of the year plan, in order.

export const g11Biology: HsLesson[] = [
  {
    id: "inheritance",
    grade: 11,
    title: "Inheritance and genetics",
    summary: "DNA, genes and alleles, dominant and recessive, and genetic crosses with Punnett squares.",
    sections: [
      {
        title: "Genes and alleles",
        body: "**DNA** carries the genetic code. A **gene** is a section of DNA that codes for a protein. Genes are on **chromosomes**; human body cells have **46 chromosomes (23 pairs)**; sex cells (gametes) have 23.\n\n**Alleles** are different versions of a gene.\n- **Dominant** allele (capital letter, e.g. B): shows even if only one copy.\n- **Recessive** allele (small letter, b): shows only with two copies.\n- **Homozygous**: two same alleles (BB or bb). **Heterozygous**: different (Bb).\n- **Genotype**: the alleles; **phenotype**: the visible feature."
      },
      {
        title: "Genetic crosses",
        body: "Use a **Punnett square**. Two heterozygous parents, Bb × Bb (B = brown eyes, b = blue):\n\n| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nRatio **3 brown : 1 blue**. Probability of blue = **1/4 (25%)**.\n\n**Sex determination**: females XX, males XY. Each child has a **50%** chance of being a boy or a girl.\n\n**Variation** comes from genes, the environment, or both."
      }
    ],
    facts: [
      {
        name: "Allele",
        note: "A different version of the same gene."
      },
      {
        name: "Dominant and recessive",
        note: "Dominant shows with one copy; recessive needs two copies."
      },
      {
        name: "Human chromosomes",
        note: "46 in body cells (23 pairs); 23 in gametes."
      }
    ],
    quiz: [
      {
        q: "An organism with genotype Tt is:",
        options: [
          "homozygous dominant",
          "heterozygous",
          "homozygous recessive",
          "a gamete"
        ],
        answer: 1,
        why: "Two different alleles."
      },
      {
        q: "Bb × bb. Probability of bb?",
        options: [
          "0%",
          "25%",
          "50%",
          "100%"
        ],
        answer: 2,
        why: "Half the offspring are bb."
      },
      {
        q: "How many chromosomes in a human sperm cell?",
        options: [
          "46",
          "23",
          "92",
          "22"
        ],
        answer: 1,
        why: "Gametes have half: 23."
      },
      {
        q: "Phenotype means:",
        options: [
          "the alleles",
          "the visible characteristic",
          "the DNA code",
          "the chromosome number"
        ],
        answer: 1,
        why: "Phenotype is what you see."
      }
    ],
    written: {
      prompt: "In pea plants, tall (T) is dominant to short (t). A heterozygous tall plant is crossed with a short plant. Draw a Punnett square and give the expected ratio of tall to short offspring. Explain your answer using the words genotype, phenotype, dominant and recessive.",
      outline: "Tt × tt. Offspring: Tt, Tt, tt, tt. Ratio 1 tall : 1 short (50%). Tall phenotype needs at least one dominant T; short needs two recessive t. Terms used correctly."
    },
    cards: [
      [
        "Genotype vs phenotype",
        "Genotype: alleles. Phenotype: visible feature."
      ],
      [
        "Sex chromosomes of a male",
        "XY."
      ],
      [
        "Ratio from Aa × Aa",
        "3 dominant : 1 recessive."
      ]
    ]
  },
  {
    id: "cell-division",
    grade: 11,
    title: "Mitosis, meiosis and chromosomes",
    summary: "How chromosomes carry genes, how cells divide by mitosis for growth and by meiosis to make gametes.",
    sections: [
      {
        title: "Chromosomes, genes and DNA",
        body: "The **nucleus** contains **chromosomes**, long threads of **DNA**. A **gene** is a length of DNA that codes for one protein, and so controls one characteristic.\n\n- Human body cells have **46 chromosomes** in **23 pairs**. One of each pair came from each parent.\n- A cell with two sets of chromosomes is **diploid** (2n = 46).\n- **Gametes** (sperm and egg cells) have **one set**: they are **haploid** (n = 23).\n- At fertilisation, two haploid gametes fuse to make a diploid **zygote**: 23 + 23 = 46.\n\nOne pair are the **sex chromosomes**: **XX** in females, **XY** in males. Every egg carries an X; half the sperm carry X and half carry Y, so each child has a **50% chance** of being a boy or a girl.\n\n**DNA structure:** two strands twisted into a **double helix**, joined by pairs of **bases**: **A pairs with T** and **C pairs with G**. The order of bases is the code for the order of amino acids in a protein."
      },
      {
        title: "Mitosis",
        body: "**Mitosis** is cell division that makes **two genetically identical** diploid cells.\n\nBefore dividing, each chromosome **copies itself**. During mitosis the copies are pulled to opposite ends of the cell, and the cell splits, so each new cell gets a full, identical set.\n\n**Mitosis is used for:**\n- **growth** (a baby grows from one zygote to trillions of cells)\n- **repair** of damaged tissue (healing a grazed knee)\n- **replacing** worn-out cells (skin, the lining of the gut)\n- **asexual reproduction** (new sugar-cane plants grown from stem cuttings are clones of the parent)\n\n**Stem cells** are unspecialised cells that can divide by mitosis and then **differentiate** into specialised cells. They are found in embryos and in some adult tissues such as bone marrow, which makes new blood cells.\n\nWhen mitosis goes out of control, cells divide again and again and form a **tumour**: this is how **cancer** begins."
      },
      {
        title: "Meiosis",
        body: "**Meiosis** is cell division that makes **gametes**. It happens in the **testes** and **ovaries** (and in anthers and ovules in plants).\n\n- The chromosome number is **halved**: diploid → haploid.\n- One cell divides **twice** to give **four** cells.\n- The new cells are **genetically different** from each other and from the parent, because chromosome pairs are shuffled and swap sections.\n\n| | Mitosis | Meiosis |\n|---|---|---|\n| Number of divisions | 1 | 2 |\n| Cells produced | 2 | 4 |\n| Chromosome number | stays diploid (46) | halved to haploid (23) |\n| Genetically | identical | different (variation) |\n| Used for | growth, repair, asexual reproduction | making gametes |\n\n**Why meiosis matters:** without halving, the chromosome number would double in each generation. The shuffling also creates **variation**, which helps a species survive changes in its environment."
      }
    ],
    facts: [
      {
        name: "Gene",
        note: "A length of DNA on a chromosome that codes for a protein."
      },
      {
        name: "Diploid and haploid",
        note: "Diploid cells have two sets of chromosomes (46 in humans); haploid gametes have one set (23)."
      },
      {
        name: "Mitosis",
        note: "One division giving two genetically identical diploid cells; for growth, repair and asexual reproduction."
      },
      {
        name: "Meiosis",
        note: "Two divisions giving four genetically different haploid gametes."
      },
      {
        name: "Base pairing",
        note: "In DNA, A pairs with T and C pairs with G."
      }
    ],
    quiz: [
      {
        q: "How many chromosomes are in a human sperm cell?",
        options: [
          "46",
          "23",
          "92",
          "22"
        ],
        answer: 1,
        why: "Gametes are haploid: 23 chromosomes."
      },
      {
        q: "Which process repairs a cut in the skin?",
        options: [
          "Meiosis",
          "Fertilisation",
          "Mitosis",
          "Mutation"
        ],
        answer: 2,
        why: "Mitosis makes identical cells for growth and repair."
      },
      {
        q: "One strand of DNA reads A T G C. What is the matching strand?",
        options: [
          "T A C G",
          "A T G C",
          "G C A T",
          "C G T A"
        ],
        answer: 0,
        why: "A pairs with T and G pairs with C."
      },
      {
        q: "What is true of the cells produced by meiosis?",
        options: [
          "Two identical diploid cells",
          "Four identical diploid cells",
          "Two different haploid cells",
          "Four genetically different haploid cells"
        ],
        answer: 3,
        why: "Meiosis gives four haploid cells that differ genetically."
      }
    ],
    written: {
      prompt: "(a) Explain why gametes must be haploid. (b) Give three differences between mitosis and meiosis. (c) Explain why the chance of a baby being a girl is 50%. Use a genetic diagram.",
      outline: "(a) At fertilisation two gametes fuse; if each is haploid (23), the zygote is diploid (46), keeping the chromosome number constant each generation. (b) Any three: mitosis one division, meiosis two; mitosis 2 cells, meiosis 4; mitosis diploid, meiosis haploid; mitosis identical, meiosis genetically different; mitosis for growth/repair, meiosis for gametes. (c) Parents XX × XY; eggs all X; sperm X or Y in equal numbers; offspring XX, XX, XY, XY: 2 in 4 = 50% girls."
    },
    cards: [
      [
        "Human diploid number",
        "46 (23 pairs)."
      ],
      [
        "Mitosis produces…",
        "Two genetically identical diploid cells."
      ],
      [
        "Meiosis produces…",
        "Four genetically different haploid gametes."
      ],
      [
        "Sex chromosomes of a male",
        "XY."
      ]
    ]
  },
  {
    id: "variation-selection",
    grade: 11,
    title: "Variation and natural selection",
    summary: "The causes and kinds of variation, mutation, and how natural and artificial selection change populations.",
    sections: [
      {
        title: "Variation and mutation",
        body: "**Variation** is the differences between individuals of the same species.\n\n| | Continuous | Discontinuous |\n|---|---|---|\n| Values | any value in a range | a few distinct groups |\n| Examples | height, mass, leaf length | blood group, tongue rolling |\n| Graph | histogram, bell-shaped curve | bar chart |\n| Cause | many genes **and** the environment | usually one or a few genes |\n\n**Genetic** variation comes from genes (eye colour, blood group). **Environmental** variation comes from conditions (a scar, a language you speak, the size of a plant given more fertiliser). Many features depend on both: height depends on genes and on diet.\n\nA **mutation** is a **change in a gene or chromosome**. It is the **only source of new alleles**. Most mutations are harmless or harmful; a few are helpful. Mutations happen at random, but their rate is increased by **ionising radiation** (X-rays, gamma rays, UV) and some **chemicals**, such as those in tobacco smoke.\n\n**Example:** sickle-cell anaemia is caused by a mutation in the gene for haemoglobin."
      },
      {
        title: "Natural selection",
        body: "Charles Darwin explained how species change over time. The steps:\n\n1. **Variation:** individuals in a population differ, partly because of genes.\n2. **Overproduction:** more young are produced than the environment can support.\n3. **Struggle for survival:** they **compete** for food, space and mates, and face predators and disease.\n4. **Survival of the fittest:** individuals with features **better adapted** to the environment are more likely to survive.\n5. **Reproduction:** the survivors breed and pass on their **alleles**.\n6. Over many generations, the helpful alleles become **more common** in the population.\n\n**Antibiotic resistance** is natural selection we can watch. A random mutation makes one bacterium resistant. When an antibiotic is used, the other bacteria die but the resistant one survives and multiplies. Soon most of the population is resistant.\n\nTo slow this: take antibiotics **only when prescribed**, **finish the course**, and never use them for viral infections such as colds and flu."
      },
      {
        title: "Artificial selection",
        body: "In **artificial selection (selective breeding)**, **humans** choose which individuals breed, to bring out features useful to us.\n\n1. Choose parents with the desired feature.\n2. Breed them.\n3. Select the best offspring and breed them.\n4. Repeat for many generations.\n\n**Examples:**\n- **Sugar-cane** varieties bred in Mauritius for high sugar content, disease resistance and tolerance of drought or cyclone winds.\n- Dairy cattle that give more milk.\n- Wheat and rice with higher yields.\n- Dog breeds.\n\n| | Natural selection | Artificial selection |\n|---|---|---|\n| Who selects | the environment | humans |\n| Feature favoured | helps survival and reproduction | useful to humans |\n| Speed | usually slow | faster |\n\nA **drawback** of selective breeding is reduced genetic variation, which can leave a whole crop open to a new disease."
      }
    ],
    facts: [
      {
        name: "Continuous vs discontinuous variation",
        note: "Continuous: any value in a range (height), many genes plus environment. Discontinuous: distinct groups (blood group), few genes."
      },
      {
        name: "Mutation",
        note: "A change in a gene or chromosome; the source of new alleles; rate increased by ionising radiation and some chemicals."
      },
      {
        name: "Natural selection",
        note: "Variation, overproduction, competition, survival of the best adapted, reproduction, passing on alleles."
      },
      {
        name: "Antibiotic resistance",
        note: "A resistant mutant survives antibiotic treatment and multiplies, so resistance spreads."
      },
      {
        name: "Artificial selection",
        note: "Humans choose parents with desired features and breed them over many generations."
      }
    ],
    quiz: [
      {
        q: "Which is an example of discontinuous variation?",
        options: [
          "Height",
          "Body mass",
          "Blood group",
          "Hand span"
        ],
        answer: 2,
        why: "Blood group falls into distinct groups (A, B, AB, O)."
      },
      {
        q: "What is the original source of new alleles?",
        options: [
          "Mutation",
          "Natural selection",
          "Mitosis",
          "Selective breeding"
        ],
        answer: 0,
        why: "Only mutation creates new alleles."
      },
      {
        q: "Why should a patient finish a course of antibiotics?",
        options: [
          "To kill viruses as well",
          "To make the antibiotic cheaper",
          "To cause mutations",
          "To kill all the bacteria so resistant ones are less likely to survive"
        ],
        answer: 3,
        why: "Stopping early leaves the toughest bacteria alive to multiply."
      },
      {
        q: "In selective breeding, who chooses which individuals reproduce?",
        options: [
          "The environment",
          "Humans",
          "Predators",
          "The offspring"
        ],
        answer: 1,
        why: "Humans pick parents with features useful to them."
      }
    ],
    written: {
      prompt: "A new antibiotic was used to treat a bacterial infection in a hospital. After a few years it no longer worked against that bacterium. (a) Use the idea of natural selection to explain how the population became resistant. (b) Suggest two ways to slow the spread of resistance. (c) Explain why antibiotics should not be used to treat influenza.",
      outline: "(a) Variation in the population; a random mutation gave one/some bacteria resistance; antibiotic killed the non-resistant bacteria; resistant ones survived (less competition) and reproduced; passed the resistance allele to offspring; over many generations most bacteria were resistant. (b) Any two: only prescribe antibiotics when needed; patients finish the course; do not use them for viral infections; good hygiene/hand washing in hospitals; use different antibiotics in rotation. (c) Influenza is caused by a virus; antibiotics only act on bacteria; using them would not help and would encourage resistance."
    },
    cards: [
      [
        "Continuous variation is shown on a…",
        "Histogram."
      ],
      [
        "What is a mutation?",
        "A change in a gene or chromosome."
      ],
      [
        "Selective breeding is also called…",
        "Artificial selection."
      ],
      [
        "Do antibiotics kill viruses?",
        "No, only bacteria."
      ]
    ]
  },
  {
    id: "coordination",
    grade: 11,
    title: "Nerves, hormones and the eye",
    summary: "How the nervous system and hormones coordinate the body, how reflexes work, and how the eye focuses and controls light.",
    sections: [
      {
        title: "The nervous system and reflexes",
        body: "The **central nervous system (CNS)** is the **brain** and **spinal cord**. Nerves carry **electrical impulses** to and from it.\n\n**Three types of neurone:**\n- **sensory** neurones carry impulses from **receptors** to the CNS\n- **relay** neurones (in the CNS) connect sensory and motor neurones\n- **motor** neurones carry impulses from the CNS to **effectors** (muscles or glands)\n\nThe gap between two neurones is a **synapse**. An impulse arriving at the end of one neurone releases a **chemical (neurotransmitter)**, which **diffuses** across the gap and starts an impulse in the next neurone. Synapses make sure impulses go **one way only**.\n\nA **reflex action** is a **fast, automatic** response that protects the body, such as pulling your hand off a hot pan.\n\n**Reflex arc:** stimulus → **receptor** (in skin) → **sensory neurone** → **relay neurone** (spinal cord) → **motor neurone** → **effector** (muscle) → response.\n\nThe brain is told afterwards, which is why you feel the pain just after your hand has moved."
      },
      {
        title: "The eye",
        body: "| Part | Job |\n|---|---|\n| **Cornea** | transparent front; does most of the bending (refraction) of light |\n| **Iris** | coloured muscle; controls the size of the **pupil** |\n| **Lens** | fine focusing |\n| **Retina** | contains light receptors: **rods** (dim light, black and white) and **cones** (colour, bright light) |\n| **Fovea** | most cones; sharpest vision |\n| **Optic nerve** | carries impulses to the brain |\n| **Blind spot** | where the optic nerve leaves; no receptors |\n\n**Pupil reflex:** in **bright** light, the **circular** muscles of the iris contract and the radial muscles relax, so the pupil gets **smaller**, protecting the retina. In dim light the **radial** muscles contract and the pupil **widens**.\n\n**Accommodation (focusing):**\n- **Near object:** ciliary muscles **contract**, suspensory ligaments **slacken**, the lens becomes **fatter** and bends light more.\n- **Distant object:** ciliary muscles **relax**, ligaments are pulled **tight**, the lens becomes **thinner**."
      },
      {
        title: "Hormones",
        body: "A **hormone** is a **chemical** made by an **endocrine gland**, carried in the **blood plasma**, that changes the activity of **target organs**, and is then broken down by the liver.\n\n| Gland | Hormone | Effect |\n|---|---|---|\n| Adrenal | **adrenaline** | prepares the body for action |\n| Pancreas | **insulin** (and glucagon) | controls blood glucose |\n| Testes | **testosterone** | male secondary sexual characteristics |\n| Ovaries | **oestrogen** | female secondary sexual characteristics, menstrual cycle |\n\n**Adrenaline** is released in fear or excitement (say, just before a race). It increases **heart rate** and **breathing rate**, widens the pupils, and raises **blood glucose** so muscles have more fuel for respiration.\n\n| | Nervous system | Hormones |\n|---|---|---|\n| Signal | electrical impulse | chemical |\n| Carried by | neurones | blood |\n| Speed | very fast | slower |\n| Effect lasts | a short time | often longer |\n| Target | precise area | can affect many organs |"
      }
    ],
    facts: [
      {
        name: "Reflex arc",
        note: "Receptor → sensory neurone → relay neurone → motor neurone → effector."
      },
      {
        name: "Synapse",
        note: "A gap between neurones; a chemical diffuses across it so impulses pass in one direction only."
      },
      {
        name: "Pupil reflex",
        note: "Bright light: circular muscles contract, pupil narrows. Dim light: radial muscles contract, pupil widens."
      },
      {
        name: "Accommodation",
        note: "Near object: ciliary muscles contract, ligaments slacken, lens fatter. Distant object: ciliary muscles relax, ligaments tight, lens thinner."
      },
      {
        name: "Hormone",
        note: "A chemical made by an endocrine gland, carried in the blood to target organs."
      }
    ],
    quiz: [
      {
        q: "Which neurone carries impulses from a receptor to the spinal cord?",
        options: [
          "Motor neurone",
          "Relay neurone",
          "Optic neurone",
          "Sensory neurone"
        ],
        answer: 3,
        why: "Sensory neurones carry impulses from receptors to the CNS."
      },
      {
        q: "Which part of the eye does most of the refraction of light?",
        options: [
          "Cornea",
          "Lens",
          "Retina",
          "Iris"
        ],
        answer: 0,
        why: "The curved cornea bends light the most; the lens fine-tunes the focus."
      },
      {
        q: "When you look at a distant object, the ciliary muscles:",
        options: [
          "contract and the lens gets fatter",
          "relax and the lens gets thinner",
          "contract and the lens gets thinner",
          "relax and the lens gets fatter"
        ],
        answer: 1,
        why: "Relaxed ciliary muscles let the ligaments pull the lens thin."
      },
      {
        q: "Which hormone increases heart rate in a frightening situation?",
        options: [
          "Insulin",
          "Oestrogen",
          "Adrenaline",
          "Testosterone"
        ],
        answer: 2,
        why: "Adrenaline prepares the body for action."
      }
    ],
    written: {
      prompt: "Mila touches a hot iron and pulls her hand away before she feels pain. (a) Name this type of response and state two of its features. (b) Describe the pathway of the impulse from stimulus to response. (c) Explain how an impulse crosses a synapse. (d) Give two differences between nervous and hormonal control.",
      outline: "(a) Reflex action; fast, automatic/involuntary, protective. (b) Heat detected by receptors in skin; impulse along sensory neurone to spinal cord; relay neurone; motor neurone; effector muscle in arm contracts, pulling hand away. (c) Impulse reaches end of neurone; chemical (neurotransmitter) released; diffuses across the gap; binds to next neurone and starts a new impulse. (d) Any two: electrical vs chemical; neurones vs blood; faster vs slower; short-lived vs longer-lasting; precise vs widespread."
    },
    cards: [
      [
        "Parts of the CNS",
        "Brain and spinal cord."
      ],
      [
        "What do rods and cones do?",
        "Rods: dim light; cones: colour vision."
      ],
      [
        "Pupil in bright light",
        "Circular muscles contract; pupil gets smaller."
      ],
      [
        "Three effects of adrenaline",
        "Faster heart rate, faster breathing, higher blood glucose."
      ]
    ]
  },
  {
    id: "homeostasis-g11",
    grade: 11,
    title: "Homeostasis and temperature control",
    summary: "How the body keeps its internal conditions steady by negative feedback, controlling temperature and blood glucose.",
    sections: [
      {
        title: "Homeostasis and negative feedback",
        body: "**Homeostasis** is the **maintenance of a constant internal environment**. Cells work best when conditions around them stay within narrow limits.\n\nThings the body keeps steady include:\n- **body temperature** (about **37 °C**), so enzymes work at their best\n- **blood glucose** concentration, so cells have fuel but water balance is not upset\n- **water content** of the blood (controlled by the kidneys)\n\nHomeostasis works by **negative feedback**:\n1. A **receptor** detects a change from the normal level.\n2. A **control centre** (in the brain or a gland) is alerted.\n3. **Effectors** act to bring the level **back** towards normal.\n4. When the level is normal again, the correction is switched off.\n\nThink of a water heater with a thermostat: when the water gets too hot the heater switches off; when it cools, it switches on again. The body works the same way, but with many receptors and effectors at once."
      },
      {
        title: "Temperature control",
        body: "The **hypothalamus** in the brain monitors the temperature of the blood. Skin receptors also send information.\n\n| Too hot (a summer afternoon in Port Louis) | Too cold (a winter night on the central plateau) |\n|---|---|\n| **Sweating**: water evaporates from the skin, taking heat away | Sweating stops |\n| **Vasodilation**: arterioles supplying the skin capillaries **widen**, so more blood flows near the surface and loses heat by radiation | **Vasoconstriction**: arterioles **narrow**, so less blood flows near the surface and heat is kept in |\n| Hairs lie flat | Hairs stand up (small effect in humans) |\n| Less activity | **Shivering**: muscles contract rapidly and respiration releases heat |\n\nThe skin's **fatty layer** insulates the body.\n\n**Note:** in vasodilation, the blood vessels do not move closer to the surface; more blood flows through the capillaries that are already there. Saying \"capillaries move\" loses the mark.\n\nIn very humid weather, sweat evaporates slowly, so cooling is less effective. That is why drinking water and resting in the shade matter during heat waves."
      },
      {
        title: "Blood glucose and diabetes",
        body: "The **pancreas** monitors blood glucose.\n\n- **Too high** (after a meal): the pancreas releases **insulin**. The **liver** converts glucose into **glycogen** for storage, and cells take up more glucose. Blood glucose falls.\n- **Too low** (after exercise or fasting): the pancreas releases **glucagon**. The liver converts glycogen back into **glucose**. Blood glucose rises.\n\n**Diabetes** is a condition in which blood glucose is not controlled properly. It is a **common condition in Mauritius**, so it is worth understanding.\n\n- **Type 1:** the pancreas makes little or no insulin. Treated with **insulin injections**, matched to diet and activity.\n- **Type 2:** the body's cells stop responding properly to insulin. Strongly linked to **excess body weight**, too little exercise and diets high in sugar. Managed by **healthy eating**, **exercise** and sometimes medicines.\n\nSigns include feeling very thirsty, passing urine often, tiredness and glucose in the urine. Untreated, it can damage the eyes, kidneys, nerves and blood vessels."
      }
    ],
    facts: [
      {
        name: "Homeostasis",
        note: "The maintenance of a constant internal environment."
      },
      {
        name: "Negative feedback",
        note: "A change from the normal level triggers a response that brings it back towards normal."
      },
      {
        name: "Cooling the body",
        note: "Sweating and vasodilation (arterioles to skin widen, more heat lost by radiation)."
      },
      {
        name: "Warming the body",
        note: "Shivering and vasoconstriction (arterioles to skin narrow, less heat lost)."
      },
      {
        name: "Insulin and glucagon",
        note: "Insulin lowers blood glucose (glucose → glycogen in liver); glucagon raises it (glycogen → glucose)."
      }
    ],
    quiz: [
      {
        q: "Which part of the brain monitors blood temperature?",
        options: [
          "Cerebellum",
          "Medulla",
          "Cerebrum",
          "Hypothalamus"
        ],
        answer: 3,
        why: "The hypothalamus is the body's thermostat."
      },
      {
        q: "What happens to the arterioles in the skin when the body is too hot?",
        options: [
          "They narrow",
          "They widen",
          "They move closer to the surface",
          "They close completely"
        ],
        answer: 1,
        why: "Vasodilation lets more blood flow near the skin to lose heat."
      },
      {
        q: "Which hormone lowers blood glucose?",
        options: [
          "Insulin",
          "Glucagon",
          "Adrenaline",
          "Oestrogen"
        ],
        answer: 0,
        why: "Insulin causes the liver to store glucose as glycogen."
      },
      {
        q: "Why does shivering help warm the body?",
        options: [
          "It narrows blood vessels",
          "It stops sweating",
          "Muscle contractions release heat from respiration",
          "It traps air with hairs"
        ],
        answer: 2,
        why: "Rapid muscle contraction increases respiration, which releases heat."
      }
    ],
    written: {
      prompt: "Ravi runs a race at midday in summer. (a) Explain how his body prevents his temperature rising too high. Refer to sweating and blood flow. (b) After the race his blood glucose is low. Explain how it is returned to normal. (c) Explain why this control is described as negative feedback.",
      outline: "(a) Hypothalamus detects rise in blood temperature; sweat glands produce more sweat; water evaporates, taking heat (latent heat) from skin; arterioles supplying skin capillaries dilate (vasodilation); more blood flows near the surface, losing heat by radiation. (b) Pancreas detects low glucose; releases glucagon; liver converts glycogen to glucose; released into blood; glucose rises. (c) A change from the normal level causes a response that reverses the change, returning the level to normal; the response then stops."
    },
    cards: [
      [
        "Normal human body temperature",
        "About 37 °C."
      ],
      [
        "What is vasoconstriction?",
        "Narrowing of arterioles to the skin, reducing heat loss."
      ],
      [
        "Glucagon effect",
        "Liver converts glycogen to glucose; blood glucose rises."
      ],
      [
        "Type 1 diabetes treatment",
        "Insulin injections, with diet control."
      ]
    ]
  },
  {
    id: "reproduction-plants-g11",
    grade: 11,
    title: "Reproduction in plants",
    summary: "Asexual and sexual reproduction in plants: flower structure, pollination, fertilisation, seeds and germination.",
    sections: [
      {
        title: "Asexual and sexual reproduction",
        body: "**Asexual reproduction** needs **one parent** and no gametes. The offspring are **clones**: genetically identical to the parent.\n- **Sugar cane** is planted from **stem cuttings** (setts).\n- Potatoes grow from **tubers**; strawberries send out **runners**; onions form **bulbs**.\n\n**Sexual reproduction** involves the fusion of **two gametes** (male and female) to form a zygote. The offspring show **variation**.\n\n| | Asexual | Sexual |\n|---|---|---|\n| Advantages | fast; one parent; good features kept exactly | variation, so some may survive disease or change; seeds spread to new places |\n| Disadvantages | no variation: one disease can wipe out the whole crop; overcrowding | slower; needs pollination, which may fail |\n\nFarmers often use asexual methods to keep the features of a good variety, but breeders use sexual reproduction to create new varieties."
      },
      {
        title: "Flowers and pollination",
        body: "| Part | Job |\n|---|---|\n| **Sepals** | protect the flower in bud |\n| **Petals** | attract insects (colour, scent) |\n| **Stamen** = anther + filament | the **anther** makes **pollen** (male gametes) |\n| **Carpel** = stigma + style + ovary | the **stigma** receives pollen; the **ovary** contains **ovules** (female gametes) |\n| **Nectary** | makes sugary nectar for insects |\n\n**Pollination** is the transfer of pollen from an **anther** to a **stigma**.\n- **Self-pollination:** within the same flower or plant; less variation.\n- **Cross-pollination:** to another plant of the same species; more variation.\n\n| Insect-pollinated (e.g. hibiscus) | Wind-pollinated (e.g. grasses, sugar cane, maize) |\n|---|---|\n| large, brightly coloured, scented petals | small, dull petals or none |\n| nectar | no nectar |\n| anthers and stigma inside the flower | anthers and feathery stigmas hang outside |\n| small amounts of sticky or spiky pollen | huge amounts of light, smooth pollen |"
      },
      {
        title: "Fertilisation, seeds and germination",
        body: "After pollination, a **pollen tube** grows from the pollen grain down through the **style** to the **ovule**. The male nucleus travels down it and **fuses** with the female nucleus in the ovule: this is **fertilisation**.\n\nAfterwards:\n- the **ovule** becomes the **seed**\n- the **ovary** becomes the **fruit**\n- petals and stamens wither and fall\n\nFruits help **disperse** seeds away from the parent, reducing competition: by animals (mango, litchi), wind (winged seeds) or water (coconut).\n\n**Germination** is when a seed starts to grow. It needs:\n1. **water**: to activate enzymes and swell the seed\n2. **oxygen**: for respiration, to release energy\n3. a **suitable temperature**: for enzymes to work\n\nLight is **not** needed for germination itself; the seed uses its **food store** until the first leaves can photosynthesise.\n\n**Experiment:** set up tubes of cress seeds with one condition missing in each (dry cotton wool; boiled cooled water with an oil layer to keep out oxygen; in a fridge). Only the control tube with all three germinates."
      }
    ],
    facts: [
      {
        name: "Asexual reproduction",
        note: "One parent, no gametes, offspring genetically identical (clones)."
      },
      {
        name: "Pollination",
        note: "Transfer of pollen from an anther to a stigma."
      },
      {
        name: "Fertilisation in plants",
        note: "A pollen tube grows to the ovule; the male nucleus fuses with the female nucleus."
      },
      {
        name: "After fertilisation",
        note: "Ovule becomes the seed; ovary becomes the fruit."
      },
      {
        name: "Conditions for germination",
        note: "Water, oxygen and a suitable temperature."
      }
    ],
    quiz: [
      {
        q: "Which part of the flower produces pollen?",
        options: [
          "Stigma",
          "Ovary",
          "Anther",
          "Sepal"
        ],
        answer: 2,
        why: "The anther, at the top of the stamen, makes pollen."
      },
      {
        q: "After fertilisation, the ovary develops into the:",
        options: [
          "seed",
          "fruit",
          "pollen tube",
          "petal"
        ],
        answer: 1,
        why: "The ovary becomes the fruit; the ovule becomes the seed."
      },
      {
        q: "Which is a feature of a wind-pollinated flower?",
        options: [
          "Feathery stigmas hanging outside the flower",
          "Large, scented petals",
          "Plenty of nectar",
          "Sticky pollen"
        ],
        answer: 0,
        why: "Feathery stigmas trap pollen carried by the wind."
      },
      {
        q: "Which condition is NOT needed for germination?",
        options: [
          "Water",
          "Oxygen",
          "Warmth",
          "Light"
        ],
        answer: 3,
        why: "Seeds use their food store; light is not needed to germinate."
      }
    ],
    written: {
      prompt: "Sugar cane is usually planted from stem cuttings, but plant breeders also grow it from seed. (a) Name the type of reproduction when cuttings are used and state one advantage and one disadvantage for a farmer. (b) Sugar-cane flowers are wind-pollinated. Give three features you would expect them to have. (c) Describe what happens from pollination to the formation of a seed.",
      outline: "(a) Asexual; advantage: quick / all plants identical, keeping the good features of the variety / no pollination needed. Disadvantage: no variation, so a disease could affect the whole crop. (b) Any three: small/no petals; no nectar or scent; anthers hanging outside; feathery stigmas outside; large amounts of light, smooth pollen. (c) Pollen lands on stigma; pollen tube grows down style to ovule; male nucleus passes down tube; fuses with female nucleus in ovule (fertilisation); zygote forms; ovule develops into seed (ovary into fruit)."
    },
    cards: [
      [
        "Male parts of a flower",
        "Stamen: anther and filament."
      ],
      [
        "Female parts of a flower",
        "Carpel: stigma, style and ovary."
      ],
      [
        "Ovule becomes…",
        "The seed."
      ],
      [
        "Three needs for germination",
        "Water, oxygen, suitable temperature."
      ]
    ]
  },
  {
    id: "reproduction-humans-g11",
    grade: 11,
    title: "Reproduction in humans",
    summary: "The reproductive systems, the menstrual cycle and its hormones, fertilisation, pregnancy and protecting sexual health.",
    sections: [
      {
        title: "Reproductive systems and gametes",
        body: "**Male system:**\n- **testes**: make **sperm** and the hormone testosterone; held in the scrotum, slightly cooler than the body\n- **sperm duct**: carries sperm to the urethra\n- **prostate gland** and seminal vesicles: add fluid containing nutrients (semen)\n- **urethra** and **penis**\n\n**Female system:**\n- **ovaries**: release an **egg** (ovum) about once a month and make oestrogen and progesterone\n- **oviduct** (fallopian tube): where **fertilisation** happens; cilia move the egg along\n- **uterus**: where the fetus develops; muscular wall\n- **cervix** and **vagina**\n\n| | Sperm | Egg |\n|---|---|---|\n| Size | very small | much larger |\n| Number | millions | usually one a month |\n| Movement | swims with a **tail** (flagellum); mitochondria give energy | moved by cilia in the oviduct |\n| Special features | **acrosome** with enzymes to digest the egg's outer layer | **energy store** in the cytoplasm; jelly coat that changes after fertilisation so only one sperm enters |\n\nBoth are **haploid**, made by meiosis."
      },
      {
        title: "The menstrual cycle",
        body: "The cycle lasts about **28 days**, controlled by **hormones**.\n\n| Days (approx.) | What happens |\n|---|---|\n| 1–5 | **menstruation**: the uterus lining breaks down and leaves the body |\n| 6–13 | the lining **thickens** again |\n| about 14 | **ovulation**: an egg is released from an ovary |\n| 15–28 | the lining is kept thick, ready for a fertilised egg; if none arrives, the cycle starts again |\n\n**Hormones:**\n- **FSH** (from the pituitary gland): makes an egg **mature** in the ovary and stimulates oestrogen.\n- **Oestrogen** (ovaries): makes the uterus lining **thicken**.\n- **LH** (pituitary): triggers **ovulation**.\n- **Progesterone** (ovaries, after ovulation): **maintains** the lining. If no pregnancy occurs, progesterone falls and menstruation begins.\n\nAt **puberty**, testosterone and oestrogen cause **secondary sexual characteristics**: in boys a deeper voice and facial hair; in girls breast development and the start of periods; in both, growth of body hair and a growth spurt."
      },
      {
        title: "Fertilisation, pregnancy and health",
        body: "**Fertilisation** happens in the **oviduct** when a sperm nucleus fuses with the egg nucleus, forming a **zygote**. It divides by **mitosis** into a ball of cells (embryo) that **implants** in the uterus lining.\n\nThe **placenta** connects the fetus to the mother through the **umbilical cord**.\n- **Into the fetus:** oxygen, glucose, amino acids, water, antibodies.\n- **Out of the fetus:** carbon dioxide and urea.\n- The mother's and fetus's blood **do not mix**, protecting the fetus from her blood pressure and blood group differences.\n- Some harmful things can cross, such as nicotine, alcohol and some viruses, which is why pregnant women are advised not to smoke or drink.\n\nThe fetus is protected by **amniotic fluid** in the amniotic sac. Birth happens after about **9 months**: the muscles of the uterus contract and the cervix widens.\n\n**Sexual health:** **sexually transmitted infections (STIs)** such as HIV, which damages the immune system, are passed in body fluids. They can be prevented by using **condoms**, limiting partners, and getting tested. Other **birth control** methods include hormonal pills and implants; only condoms also protect against STIs."
      }
    ],
    facts: [
      {
        name: "Fertilisation in humans",
        note: "Fusion of sperm and egg nuclei in the oviduct, forming a diploid zygote."
      },
      {
        name: "Menstrual cycle hormones",
        note: "FSH matures an egg; oestrogen thickens the lining; LH triggers ovulation; progesterone maintains the lining."
      },
      {
        name: "Ovulation",
        note: "Release of an egg from an ovary, around day 14 of a 28-day cycle."
      },
      {
        name: "Placenta",
        note: "Exchanges oxygen and nutrients (to fetus) and CO₂ and urea (from fetus) without the bloods mixing."
      },
      {
        name: "Preventing STIs",
        note: "Condoms act as a barrier to body fluids and reduce the spread of HIV and other STIs."
      }
    ],
    quiz: [
      {
        q: "Where does fertilisation normally take place?",
        options: [
          "Uterus",
          "Ovary",
          "Vagina",
          "Oviduct"
        ],
        answer: 3,
        why: "The sperm meets the egg in the oviduct."
      },
      {
        q: "Which hormone triggers ovulation?",
        options: [
          "LH",
          "Progesterone",
          "Testosterone",
          "Insulin"
        ],
        answer: 0,
        why: "A surge of LH from the pituitary causes the egg to be released."
      },
      {
        q: "What passes from the fetus to the mother across the placenta?",
        options: [
          "Oxygen",
          "Glucose",
          "Carbon dioxide",
          "Antibodies"
        ],
        answer: 2,
        why: "Waste CO₂ (and urea) move from fetus to mother."
      },
      {
        q: "What is the acrosome of a sperm for?",
        options: [
          "Swimming",
          "Digesting a way into the egg",
          "Storing food",
          "Carrying oxygen"
        ],
        answer: 1,
        why: "The acrosome holds enzymes that break down the egg's outer layer."
      }
    ],
    written: {
      prompt: "(a) Describe the roles of oestrogen and progesterone in the menstrual cycle. (b) Explain why menstruation does not happen during pregnancy. (c) Describe three ways in which the placenta is adapted to its function. (d) Explain why pregnant women are advised not to smoke.",
      outline: "(a) Oestrogen: causes repair/thickening of the uterus lining (and stimulates LH release). Progesterone: maintains the thick lining after ovulation. (b) Progesterone stays high in pregnancy (made by the placenta later), so the lining is maintained and does not break down. (c) Any three: large surface area (villi); thin barrier/short diffusion distance; good blood supply on both sides maintaining concentration gradients; keeps maternal and fetal blood separate. (d) Nicotine and carbon monoxide cross the placenta; less oxygen reaches the fetus; risk of low birth mass, premature birth or miscarriage."
    },
    cards: [
      [
        "Where are sperm made?",
        "In the testes."
      ],
      [
        "What happens at ovulation?",
        "An egg is released from an ovary."
      ],
      [
        "Job of FSH",
        "Matures an egg in the ovary."
      ],
      [
        "What does the umbilical cord do?",
        "Connects the fetus to the placenta, carrying blood."
      ]
    ]
  },
  {
    id: "drugs",
    grade: 11,
    title: "Drugs and their effects",
    summary: "What drugs are, how medicines and antibiotics help, and the health effects of alcohol, tobacco and misused drugs.",
    sections: [
      {
        title: "Medicinal drugs",
        body: "A **drug** is any substance taken into the body that **changes or affects chemical reactions** in the body.\n\n**Medicinal drugs** relieve symptoms or treat disease. Examples: painkillers such as paracetamol, and **antibiotics**.\n\n**Antibiotics** kill **bacteria** or stop them growing, often by damaging their cell walls. They **do not work on viruses**, because viruses have no cell wall and reproduce inside our own cells. So antibiotics will not cure a cold, flu or dengue fever.\n\n**Antibiotic resistance** is a growing problem (see the natural selection lesson). Each of us can help:\n- use antibiotics **only when a doctor prescribes them**\n- take the **full course**, even if you feel better\n- never share antibiotics or use left-over tablets\n\n**Using medicines safely:**\n- follow the dose on the label or from the pharmacist\n- check the expiry date\n- tell the doctor about other medicines you take\n- keep medicines away from young children\n\nAn **overdose** of even a common medicine such as paracetamol can seriously damage the liver."
      },
      {
        title: "Alcohol and tobacco",
        body: "**Alcohol (ethanol)** is a **depressant**: it **slows down** the nervous system.\n- **Short term:** slower **reaction times**, poor coordination and judgement. This is why drink-driving causes road accidents and is against the law.\n- **Long term:** heavy drinking damages the **liver** (cirrhosis), the brain and the heart, and can lead to **addiction**.\n- The **liver** breaks alcohol down; this takes time, so coffee or a cold shower do not make a person sober.\n- Alcohol in pregnancy can harm the developing baby.\n\n**Tobacco smoke** contains:\n| Substance | Effect |\n|---|---|\n| **Nicotine** | highly **addictive**; raises heart rate and blood pressure |\n| **Tar** | causes **lung cancer** and other cancers; coats the airways |\n| **Carbon monoxide** | binds to **haemoglobin** so blood carries **less oxygen**; strains the heart |\n| Smoke particles | irritate airways |\n\nSmoking damages the **cilia** in the airways, so mucus and germs build up, causing a \"smoker's cough\" and **chronic bronchitis**. It causes **emphysema** (damaged alveoli, less surface area for gas exchange) and greatly raises the risk of **heart disease** and **stroke**. Passive smoking harms people nearby, especially children."
      },
      {
        title: "Misused drugs and getting help",
        body: "Some drugs are illegal because they are harmful and **addictive**. **Heroin** is a powerful **depressant** made from the opium poppy. Like other misused drugs, it affects the **synapses** in the brain, which is why the body comes to depend on it.\n\n**Addiction** means the person feels they **cannot manage without** the drug.\n- **Tolerance:** the body gets used to the drug, so the person needs more for the same effect.\n- **Withdrawal symptoms:** unpleasant physical and mental symptoms when the drug is stopped, which make it hard to quit.\n\n**Wider harms of misused drugs:**\n- risk of **overdose**, which can stop breathing\n- **sharing needles** spreads **HIV** and **hepatitis**\n- damage to health, schoolwork, jobs, relationships and family life\n- **unknown contents**: street drugs are often mixed with other dangerous substances, so the effects are unpredictable\n- links to crime and legal penalties\n\n**Protective choices:** it is fine to say no; spend time with friends who respect that; take part in sport and activities. Anyone worried about themselves or a friend should **talk to a trusted adult**, a doctor or a school counsellor. Addiction is a medical condition, and treatment and support services exist in Mauritius."
      }
    ],
    facts: [
      {
        name: "Drug",
        note: "Any substance taken into the body that modifies or affects chemical reactions in the body."
      },
      {
        name: "Antibiotics",
        note: "Kill bacteria or stop their growth; do not work against viruses. Take only when prescribed and finish the course."
      },
      {
        name: "Alcohol",
        note: "A depressant: slows reaction time and impairs judgement; long-term heavy use damages the liver (cirrhosis) and brain."
      },
      {
        name: "Tobacco smoke",
        note: "Nicotine is addictive; tar causes cancer and damages cilia; carbon monoxide reduces oxygen carried by haemoglobin."
      },
      {
        name: "Addiction",
        note: "Dependence on a drug, with tolerance (needing more) and withdrawal symptoms when it is stopped."
      }
    ],
    quiz: [
      {
        q: "Why do antibiotics not cure influenza?",
        options: [
          "Influenza is caused by a virus",
          "Influenza is caused by bacteria that are too small",
          "Antibiotics only work on fungi",
          "Influenza only lasts a few days"
        ],
        answer: 0,
        why: "Antibiotics act on bacteria; viruses are not affected."
      },
      {
        q: "Which substance in tobacco smoke reduces the oxygen-carrying capacity of the blood?",
        options: [
          "Tar",
          "Nicotine",
          "Smoke particles",
          "Carbon monoxide"
        ],
        answer: 3,
        why: "Carbon monoxide binds to haemoglobin in place of oxygen."
      },
      {
        q: "Alcohol is described as a depressant because it:",
        options: [
          "makes people sad",
          "slows down the nervous system",
          "speeds up reactions",
          "kills bacteria"
        ],
        answer: 1,
        why: "Depressants slow nerve activity, lengthening reaction times."
      },
      {
        q: "What is meant by tolerance to a drug?",
        options: [
          "Being allergic to it",
          "Feeling ill when it is stopped",
          "Needing more of it to get the same effect",
          "Being able to stop easily"
        ],
        answer: 2,
        why: "The body adapts, so a larger dose is needed for the same effect."
      }
    ],
    written: {
      prompt: "A health leaflet for teenagers says: \"Smoking harms your lungs, your heart and the people around you.\" (a) Explain how tar damages the gas exchange system. (b) Explain how carbon monoxide affects the body. (c) Explain why many smokers find it hard to stop. (d) Give one reason why smoking near children is harmful.",
      outline: "(a) Tar damages/paralyses cilia, so mucus and trapped particles and bacteria are not removed: smoker's cough, bronchitis and infections; tar contains carcinogens causing lung cancer; damage to alveolar walls (emphysema) reduces surface area for gas exchange, causing breathlessness. (b) Carbon monoxide combines with haemoglobin, so blood carries less oxygen; heart must work harder; raises risk of heart disease. (c) Nicotine is addictive; withdrawal symptoms (cravings, irritability) when stopping. (d) Passive smoking: children breathe in the same harmful chemicals, increasing risk of asthma and chest infections."
    },
    cards: [
      [
        "Do antibiotics kill viruses?",
        "No: only bacteria."
      ],
      [
        "Addictive substance in tobacco",
        "Nicotine."
      ],
      [
        "Main organ damaged by heavy drinking",
        "The liver (cirrhosis)."
      ],
      [
        "Two features of addiction",
        "Tolerance and withdrawal symptoms."
      ]
    ]
  },
  {
    id: "ecology-g11",
    grade: 11,
    title: "Energy flow, nutrient cycles and populations",
    summary: "How energy flows through food chains, how carbon and nitrogen are recycled, and how populations grow.",
    sections: [
      {
        title: "Energy flow and food chains",
        body: "Energy enters most ecosystems as **light**, captured by **producers** (plants, algae) in photosynthesis. It passes to **consumers** when they eat.\n\nseaweed → sea urchin → fish → shark\n\nEach stage is a **trophic level**. Interlinked food chains form a **food web**.\n\nOnly about **10%** of the energy at one level is passed to the next. The rest is lost through:\n- **respiration** (released as heat)\n- parts not eaten (roots, bones) or not digested (passed out in **faeces**)\n- **excretion** (urea)\n\n**Worked example:** grass captures 20 000 kJ. Grasshoppers get about 2 000 kJ, and birds about **200 kJ**.\n\nThis is why food chains rarely have more than **four or five** levels, and why it is more **efficient** for humans to eat plants than animals that ate plants: less energy is lost.\n\n**Pyramids:**\n- **Pyramid of numbers**: can be odd shapes (one tree supports thousands of insects).\n- **Pyramid of biomass**: the mass of living material at each level; usually a true pyramid.\n- **Pyramid of energy**: always a true pyramid."
      },
      {
        title: "The carbon and nitrogen cycles",
        body: "Unlike energy, **chemical elements are recycled**. **Decomposers** (bacteria and fungi) are essential.\n\n**Carbon cycle:**\n- **Photosynthesis** removes CO₂ from the air into plants.\n- **Feeding** passes carbon compounds to animals.\n- **Respiration** by plants, animals and decomposers returns CO₂ to the air.\n- **Decomposition** of dead matter and waste releases CO₂.\n- **Fossilisation**: some carbon is locked away in coal, oil and gas.\n- **Combustion** of fossil fuels and wood releases CO₂.\n\n**Nitrogen cycle:** plants need nitrogen to make **proteins**, but cannot use N₂ gas directly.\n- **Nitrogen-fixing bacteria** (in soil and in root nodules of **legumes** such as beans and peas) turn N₂ into compounds plants can use. Lightning also fixes some nitrogen.\n- **Decomposers** break down proteins in dead matter and urea into **ammonium** compounds.\n- **Nitrifying bacteria** convert ammonium into **nitrates**, which plants absorb through their roots.\n- **Denitrifying bacteria** in waterlogged, airless soils turn nitrates back into N₂.\n\nThis is why farmers rotate crops with legumes, and why waterlogged soil is less fertile."
      },
      {
        title: "Populations",
        body: "A **population** is all the organisms of **one species** in an area. A **community** is all the populations in an area. An **ecosystem** is the community plus its non-living environment.\n\nA population grows when births exceed deaths. Its size is limited by **food supply**, **predation**, **disease** and space.\n\n**Sigmoid (S-shaped) growth curve**, e.g. yeast in a flask:\n1. **Lag phase**: few individuals, slow growth while they adjust.\n2. **Log (exponential) phase**: plenty of food and space, rapid growth; numbers double regularly.\n3. **Stationary phase**: limiting factors take effect; births ≈ deaths.\n4. **Death phase**: food runs out or waste builds up; deaths exceed births.\n\n**Worked example:** bacteria double every 20 minutes. Starting with 100, after 1 hour (3 doublings) there are 100 × 2 × 2 × 2 = **800**.\n\nThe **human population** has grown very fast in the last two centuries, thanks to better food supply, medicine and sanitation, which have lowered death rates."
      }
    ],
    facts: [
      {
        name: "Energy transfer",
        note: "About 10% of energy passes from one trophic level to the next; most is lost as heat from respiration, in waste, or in uneaten parts."
      },
      {
        name: "Pyramid of energy",
        note: "Always a true pyramid; pyramids of numbers can be inverted."
      },
      {
        name: "Carbon cycle",
        note: "Photosynthesis removes CO₂; respiration, decomposition and combustion return it."
      },
      {
        name: "Nitrogen cycle bacteria",
        note: "Nitrogen-fixing: N₂ → nitrogen compounds; nitrifying: ammonium → nitrates; denitrifying: nitrates → N₂."
      },
      {
        name: "Sigmoid growth curve",
        note: "Lag, log (exponential), stationary and death phases."
      }
    ],
    quiz: [
      {
        q: "Producers capture 50 000 kJ. About how much reaches the secondary consumers?",
        options: [
          "5 000 kJ",
          "50 kJ",
          "500 kJ",
          "25 000 kJ"
        ],
        answer: 2,
        why: "10% of 50 000 = 5 000 for primary; 10% of that = 500 kJ."
      },
      {
        q: "Which process removes carbon dioxide from the air?",
        options: [
          "Photosynthesis",
          "Respiration",
          "Combustion",
          "Decomposition"
        ],
        answer: 0,
        why: "Plants take in CO₂ for photosynthesis."
      },
      {
        q: "What do nitrifying bacteria do?",
        options: [
          "Turn nitrates into nitrogen gas",
          "Fix nitrogen gas",
          "Break down proteins into amino acids",
          "Turn ammonium compounds into nitrates"
        ],
        answer: 3,
        why: "Nitrifying bacteria convert ammonium to nitrates for plants."
      },
      {
        q: "In which phase of a sigmoid curve are births roughly equal to deaths?",
        options: [
          "Lag",
          "Stationary",
          "Log",
          "Death"
        ],
        answer: 1,
        why: "Limiting factors balance births and deaths in the stationary phase."
      }
    ],
    written: {
      prompt: "In a lagoon food chain, phytoplankton → zooplankton → small fish → barracuda, the phytoplankton capture 100 000 kJ of energy per m² per year. (a) Calculate the energy reaching the barracuda if 10% is transferred at each stage. (b) Give three ways energy is lost between trophic levels. (c) Explain why the food chain has only four levels. (d) Describe the role of decomposers in the carbon cycle.",
      outline: "(a) 100 000 → 10 000 → 1 000 → 100 kJ per m² per year. (b) Any three: respiration releases heat; movement; not all parts eaten; not all food digested (faeces); excretion. (c) So much energy is lost at each level that too little remains to support another level. (d) Decomposers (bacteria, fungi) break down dead organisms and waste; they respire, releasing carbon as CO₂ into the air (or water), which producers can use again in photosynthesis."
    },
    cards: [
      [
        "Fraction of energy passed on per level",
        "About 10%."
      ],
      [
        "Which bacteria live in legume root nodules?",
        "Nitrogen-fixing bacteria."
      ],
      [
        "Four phases of the sigmoid curve",
        "Lag, log, stationary, death."
      ],
      [
        "Define population",
        "All the organisms of one species in an area."
      ]
    ]
  },
  {
    id: "human-impact",
    grade: 11,
    title: "Human impact on ecosystems",
    summary: "How farming, deforestation, pollution and overfishing harm ecosystems, and how conservation protects species.",
    sections: [
      {
        title: "Food production and habitat loss",
        body: "Growing more food has benefits and costs.\n\n**Monocultures** (one crop over a large area, such as sugar cane) are efficient to farm but:\n- reduce **biodiversity**\n- let **pests** spread quickly, increasing pesticide use\n\n**Pesticides** kill pests but can harm other species. Some build up along food chains (**bioaccumulation**), reaching high levels in top predators.\n\n**Deforestation** clears forests for farming, building and timber. Effects:\n- **loss of habitats** and extinction of species\n- **soil erosion**: without roots, rain washes soil away, sometimes into rivers and lagoons\n- **flooding**, because less water is taken up and held\n- more **CO₂** in the air (less photosynthesis; trees are often burned)\n- disruption of the water cycle\n\nMauritius is a clear example: after people settled, most of the island's original forest was cleared, mainly for sugar cane. Only a small fraction of native forest remains today, much of it in the Black River Gorges National Park."
      },
      {
        title: "Pollution",
        body: "| Pollutant | Effect |\n|---|---|\n| **Fertiliser** run-off | **eutrophication**: algal bloom → plants die → decomposers use up oxygen → fish die |\n| **Untreated sewage** | adds nutrients (eutrophication) and harmful bacteria |\n| **Plastics** | non-biodegradable; entangle or are swallowed by turtles, seabirds and fish; microplastics enter food chains |\n| **Sulfur dioxide** | acid rain, which damages leaves and acidifies lakes |\n| **Carbon dioxide and methane** | enhanced greenhouse effect and climate change |\n\n**Climate change** threatens island ecosystems: warmer seas cause **coral bleaching** (corals expel the algae that feed them), and rising sea levels threaten beaches and coastal mangroves.\n\n**Oil spills** coat seabirds' feathers and smother coastal life. In 2020 the bulk carrier *MV Wakashio* ran aground off Pointe d'Esny in south-east Mauritius and spilled fuel oil near the lagoon and mangroves, showing how a single event can damage a sensitive ecosystem."
      },
      {
        title: "Conservation",
        body: "**Conservation** protects species and habitats so that biodiversity is kept for the future.\n\n**Why conserve?** To keep food webs stable, protect sources of food and medicines, keep the beauty that supports tourism, and because we have a responsibility to other species.\n\n**Methods:**\n- **protected areas**: national parks and marine parks (e.g. Blue Bay Marine Park)\n- **captive breeding** and **release** of endangered species\n- **removing invasive species** (such as strawberry guava and some introduced animals) and replanting **native** plants\n- **seed banks** to store seeds of rare plants\n- laws on **fishing**: quotas, closed seasons, larger net mesh so young fish escape\n- education, recycling and reducing waste\n\n**A Mauritian success story:** the **Mauritius kestrel**, the **pink pigeon** and the **echo parakeet** were all close to extinction. Captive breeding, protecting nesting sites and restoring habitat, such as on the islet of Île aux Aigrettes, have helped their numbers recover. The **dodo**, by contrast, became extinct in the 17th century after people arrived and introduced animals that raided its nests."
      }
    ],
    facts: [
      {
        name: "Effects of deforestation",
        note: "Habitat loss and extinction, soil erosion, flooding, more CO₂ in the air."
      },
      {
        name: "Eutrophication",
        note: "Nutrient run-off → algal bloom → death of plants → decomposers use up oxygen → aquatic animals die."
      },
      {
        name: "Monoculture",
        note: "One crop over a large area: efficient but reduces biodiversity and lets pests spread."
      },
      {
        name: "Conservation methods",
        note: "Protected areas, captive breeding, removing invasive species, seed banks, fishing quotas and education."
      },
      {
        name: "Overfishing control",
        note: "Quotas, closed seasons, protected areas and larger net mesh sizes."
      }
    ],
    quiz: [
      {
        q: "Why does deforestation increase soil erosion?",
        options: [
          "Trees make the soil acidic",
          "There are no roots to hold the soil when it rains",
          "Animals dig more",
          "It increases photosynthesis"
        ],
        answer: 1,
        why: "Roots bind soil; without them rain washes it away."
      },
      {
        q: "In eutrophication, what directly causes fish to die?",
        options: [
          "Lack of dissolved oxygen",
          "Poisonous fertiliser",
          "Too much light",
          "Too many fish"
        ],
        answer: 0,
        why: "Decomposers use up the oxygen in the water."
      },
      {
        q: "Which measure helps young fish escape fishing nets?",
        options: [
          "Shorter nets",
          "Fishing at night",
          "Larger net mesh size",
          "More boats"
        ],
        answer: 2,
        why: "Bigger holes let small, young fish swim through."
      },
      {
        q: "Which Mauritian bird has been saved from near-extinction by captive breeding?",
        options: [
          "The dodo",
          "The house sparrow",
          "The common myna",
          "The pink pigeon"
        ],
        answer: 3,
        why: "Captive breeding and habitat work helped the pink pigeon recover."
      }
    ],
    written: {
      prompt: "Much of the native forest of Mauritius was cleared for agriculture. (a) Give three effects of deforestation on the environment. (b) Explain how clearing forest can affect the lagoons downstream. (c) Describe three conservation measures that help endangered species in Mauritius.",
      outline: "(a) Any three: loss of habitat; extinction/loss of biodiversity; soil erosion; flooding; increased CO₂/less photosynthesis; disruption of water cycle. (b) Soil eroded from bare land washes into rivers and lagoons; water becomes cloudy so less light for coral and seagrass; sediment smothers coral; any fertiliser carried can cause eutrophication. (c) Any three: protected areas/national parks (e.g. Black River Gorges); captive breeding and release (pink pigeon, kestrel); removal of invasive plants/animals; replanting native species; restoration of islets (Île aux Aigrettes); laws against hunting/collecting; education."
    },
    cards: [
      [
        "What is bioaccumulation?",
        "Build-up of a toxic substance along a food chain."
      ],
      [
        "Three effects of deforestation",
        "Habitat loss, soil erosion, more CO₂."
      ],
      [
        "What causes coral bleaching?",
        "Warmer seas make corals expel their algae."
      ],
      [
        "Name two endangered Mauritian birds helped by conservation",
        "Mauritius kestrel and pink pigeon (also echo parakeet)."
      ]
    ]
  },
  {
    id: "biotech",
    grade: 11,
    title: "Biotechnology and genetic engineering",
    summary: "How microorganisms are used to make food, fuel and medicines, and how genes can be moved between organisms.",
    sections: [
      {
        title: "Using microorganisms",
        body: "**Biotechnology** uses living organisms, especially **microorganisms**, to make useful products. Bacteria and yeast are ideal: they **reproduce quickly**, are easy to grow, and have **no ethical concerns** about using them.\n\n**Yeast** respires **anaerobically**: glucose → ethanol + carbon dioxide.\n- **Bread:** CO₂ makes the dough **rise**; the ethanol evaporates during baking.\n- **Ethanol (biofuel):** yeast ferments sugars, such as those in molasses from sugar cane; the ethanol is separated by distillation.\n\n**Bacteria** turn milk into **yoghurt**: they convert lactose into **lactic acid**, which thickens the milk and preserves it.\n\n**Enzymes from microorganisms:**\n- **Biological washing powders** contain **proteases** and **lipases**, which digest protein and fat stains at low temperatures, saving energy.\n- **Pectinase** breaks down cell walls in fruit, so **more juice** is extracted and it is clearer.\n- **Lactase** makes lactose-free milk.\n\n**Penicillin** is an antibiotic made by the fungus *Penicillium*, grown in large fermenters."
      },
      {
        title: "Industrial fermenters",
        body: "A **fermenter** is a large steel tank where conditions are controlled so microorganisms grow as fast as possible.\n\n| Feature | Purpose |\n|---|---|\n| **Nutrient inlet** | supplies glucose and other nutrients |\n| **Air supply** (sterile) | provides oxygen for aerobic respiration |\n| **Stirring paddles** | mix nutrients and microorganisms; spread heat evenly |\n| **Water jacket** | removes heat made by respiration, keeping the **optimum temperature** |\n| **pH and temperature probes** | monitor conditions so they can be adjusted |\n| **Sterilised by steam** before use | stops **contamination** by other microbes that would compete or make harmful products |\n| **Outlet / tap** | to collect the product |\n\n**Penicillin production:** the fungus grows first; penicillin is made once nutrients start to run low. The liquid is filtered off and the penicillin is purified.\n\nWhy temperature must be controlled: too cold, enzymes work slowly; too hot, enzymes are **denatured** and the microorganisms die."
      },
      {
        title: "Genetic engineering",
        body: "**Genetic engineering** means **changing the genetic material** of an organism by **removing, changing or inserting** genes, often from another species.\n\n**Making human insulin with bacteria:**\n1. The **human insulin gene** is cut from human DNA using **restriction enzymes**, leaving **sticky ends**.\n2. A **plasmid** (a small ring of DNA from a bacterium) is cut open with the **same** restriction enzyme.\n3. The gene is joined into the plasmid using **DNA ligase**. This is now **recombinant DNA**.\n4. The plasmid is put back into a bacterium.\n5. The bacteria multiply in a **fermenter** and each one makes **human insulin**, which is extracted and purified for people with diabetes.\n\n**Genetically modified (GM) crops** include crops resistant to insect pests, crops tolerant of herbicides, and **Golden Rice**, which makes a substance the body turns into **vitamin A**.\n\n| Possible benefits | Concerns |\n|---|---|\n| higher yields, less pesticide use | genes may spread to wild plants |\n| better nutrition | reduced biodiversity |\n| plentiful, cheap medicines | cost of seed to farmers; long-term effects need monitoring |"
      }
    ],
    facts: [
      {
        name: "Why use microorganisms",
        note: "They reproduce quickly, are easy to grow, and raise few ethical concerns."
      },
      {
        name: "Anaerobic respiration in yeast",
        note: "Glucose → ethanol + carbon dioxide; used in bread and biofuel production."
      },
      {
        name: "Fermenter conditions",
        note: "Sterile, optimum temperature (water jacket), pH monitored, nutrients and oxygen supplied, stirred."
      },
      {
        name: "Genetic engineering",
        note: "Changing an organism's genetic material by removing, altering or inserting genes."
      },
      {
        name: "Enzymes in genetic engineering",
        note: "Restriction enzymes cut DNA leaving sticky ends; DNA ligase joins the gene into the plasmid."
      }
    ],
    quiz: [
      {
        q: "Which enzyme joins a gene into a plasmid?",
        options: [
          "Restriction enzyme",
          "Amylase",
          "Protease",
          "DNA ligase"
        ],
        answer: 3,
        why: "Ligase joins the sticky ends of the gene and plasmid."
      },
      {
        q: "Why does bread dough rise?",
        options: [
          "Yeast makes carbon dioxide",
          "Yeast makes ethanol",
          "Bacteria make lactic acid",
          "Flour absorbs water"
        ],
        answer: 0,
        why: "CO₂ from yeast respiration forms bubbles in the dough."
      },
      {
        q: "Why does a fermenter have a water jacket?",
        options: [
          "To add nutrients",
          "To keep the pH constant",
          "To remove heat and keep the temperature at the optimum",
          "To sterilise the contents"
        ],
        answer: 2,
        why: "Respiration releases heat; the cooling water stops enzymes denaturing."
      },
      {
        q: "What is a plasmid?",
        options: [
          "A type of enzyme",
          "A small ring of DNA found in bacteria",
          "A protein made by yeast",
          "A type of fungus"
        ],
        answer: 1,
        why: "Plasmids are small circular DNA molecules used as vectors."
      }
    ],
    written: {
      prompt: "Most insulin used by people with diabetes is now made by genetically modified bacteria. (a) Describe the steps used to produce these bacteria. (b) Explain why bacteria are suitable for this. (c) State two conditions that must be controlled in the fermenter and explain why. (d) Give one advantage of this insulin over insulin extracted from animals.",
      outline: "(a) Insulin gene cut from human DNA with restriction enzyme (sticky ends); plasmid cut with same restriction enzyme; gene inserted into plasmid and joined with DNA ligase (recombinant DNA); plasmid taken up by bacterium; bacteria grown in a fermenter; insulin extracted and purified. (b) Reproduce rapidly; easy to grow; plasmids are easy to modify; same genetic code so they make the human protein. (c) Any two: temperature (optimum for enzymes; too high denatures); pH (enzymes work best at optimum); oxygen supply (aerobic respiration); sterile conditions (avoid contamination); nutrient supply. (d) Identical to human insulin so fewer side effects/allergic reactions; can be made in large amounts; no ethical/religious concerns about animal sources."
    },
    cards: [
      [
        "Products of anaerobic respiration in yeast",
        "Ethanol and carbon dioxide."
      ],
      [
        "Job of restriction enzymes",
        "Cut DNA at specific places, leaving sticky ends."
      ],
      [
        "Enzymes in biological washing powder",
        "Proteases and lipases."
      ],
      [
        "What is Golden Rice?",
        "GM rice that provides a source of vitamin A."
      ]
    ]
  },
  {
    id: "revision-g11-biology",
    grade: 11,
    title: "SC revision",
    summary: "A final review of the key ideas of School Certificate biology, with tips for the long-answer and data questions.",
    sections: [
      {
        title: "Core ideas checklist",
        body: "**Cells and transport**\n- Plant cells have a **cell wall**, **chloroplasts** and a large **vacuole**; animal cells do not.\n- **Diffusion**: net movement from high to low concentration. **Osmosis**: water through a partially permeable membrane from dilute to concentrated solution. **Active transport**: against a concentration gradient, using energy from respiration.\n\n**Nutrition and respiration**\n- Enzymes are protein catalysts; they have an **optimum** temperature and pH and are **denatured** by heat.\n- Photosynthesis: carbon dioxide + water → glucose + oxygen (light, chlorophyll).\n- Aerobic respiration: glucose + oxygen → carbon dioxide + water (+ energy).\n- Anaerobic in muscles: glucose → lactic acid (oxygen debt).\n\n**Transport and gas exchange**\n- The heart: right side pumps to the lungs, left side (thicker wall) to the body.\n- Arteries: thick, elastic walls, high pressure. Veins: valves, low pressure. Capillaries: one cell thick for exchange.\n- Alveoli: large surface area, thin walls, good blood supply, moist.\n\n**Disease and immunity**\n- White blood cells: **phagocytes** engulf pathogens; **lymphocytes** make **antibodies**.\n- **Vaccination** gives immunity without the disease."
      },
      {
        title: "Exam skills",
        body: "**Reading data:**\n- Describe the **trend** first (\"as temperature rises, the rate increases\"), then quote **numbers with units** from the graph.\n- Mention the **peak** and where the pattern changes.\n- **Calculate** percentage change = (new − old) ÷ old × 100.\n\n**Worked example:** a plant's mass rose from 40 g to 50 g. Percentage change = (50 − 40) ÷ 40 × 100 = **25%**.\n\n**Explaining:** link the observation to a biological reason. Example: \"Above 40 °C the rate falls **because** the enzyme's active site changes shape (it is denatured), so the substrate no longer fits.\"\n\n**Experiments:** state the **independent** variable, the **dependent** variable, **control variables**, how to measure, repeats, and a **control** experiment.\n\n**Using the right words:** say \"**net movement**\" in diffusion, \"**partially permeable membrane**\" in osmosis, \"**active site**\" and \"**denatured**\" for enzymes, \"**alleles**\" in genetics. Never say an enzyme is \"killed\".\n\n**Drawing:** use a sharp pencil, clear single lines, no shading, label lines with a ruler, and give the magnification if asked: magnification = image size ÷ actual size."
      }
    ],
    facts: [
      {
        name: "Osmosis",
        note: "Net movement of water molecules from a dilute to a more concentrated solution through a partially permeable membrane."
      },
      {
        name: "Aerobic respiration",
        note: "Glucose + oxygen → carbon dioxide + water, releasing energy."
      },
      {
        name: "Photosynthesis",
        note: "Carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll."
      },
      {
        name: "Magnification",
        note: "Magnification = image size ÷ actual size."
      },
      {
        name: "Percentage change",
        note: "(new value − original value) ÷ original value × 100."
      }
    ],
    quiz: [
      {
        q: "Which process needs energy from respiration?",
        options: [
          "Diffusion",
          "Osmosis",
          "Active transport",
          "Evaporation"
        ],
        answer: 2,
        why: "Active transport moves substances against a concentration gradient using energy."
      },
      {
        q: "A cell drawing is 60 mm long; the real cell is 0.02 mm. Magnification?",
        options: [
          "× 3 000",
          "× 1 200",
          "× 300",
          "× 30"
        ],
        answer: 0,
        why: "60 ÷ 0.02 = 3 000."
      },
      {
        q: "Why does the left ventricle have a thicker wall than the right?",
        options: [
          "It holds more blood",
          "It pumps deoxygenated blood",
          "It receives blood from the lungs",
          "It pumps blood all round the body at high pressure"
        ],
        answer: 3,
        why: "The left ventricle must push blood through the whole body."
      },
      {
        q: "Which white blood cells produce antibodies?",
        options: [
          "Phagocytes",
          "Lymphocytes",
          "Red blood cells",
          "Platelets"
        ],
        answer: 1,
        why: "Lymphocytes make antibodies specific to an antigen."
      }
    ],
    written: {
      prompt: "Zoé places potato cylinders, each of mass 2.50 g, in sugar solutions of different concentration for one hour. In pure water the mass becomes 2.75 g; in a concentrated solution it becomes 2.20 g. (a) Calculate the percentage change in mass for each. (b) Explain both results using the term osmosis. (c) Name two variables she should control. (d) Suggest how she could find the concentration at which there is no change in mass.",
      outline: "(a) Water: (2.75 − 2.50) ÷ 2.50 × 100 = +10%. Concentrated: (2.20 − 2.50) ÷ 2.50 × 100 = −12%. (b) In water, the solution outside is more dilute than the cell contents, so water enters the cells by osmosis through the partially permeable membrane: mass increases. In concentrated solution, water leaves the cells by osmosis: mass decreases. (c) Any two: size/surface area of cylinders; time; temperature; volume of solution; same potato. (d) Use a range of concentrations, plot percentage change against concentration, and read where the line crosses zero change."
    },
    cards: [
      [
        "Define diffusion",
        "Net movement of particles from high to low concentration."
      ],
      [
        "What does denatured mean?",
        "The enzyme's active site has changed shape so the substrate no longer fits."
      ],
      [
        "Job of phagocytes",
        "Engulf and digest pathogens."
      ],
      [
        "Magnification formula",
        "Image size ÷ actual size."
      ]
    ]
  }
];
