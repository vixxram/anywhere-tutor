import type { HsLesson } from "../types";

// Grade 9 science: the full year, one lesson per unit of the year plan, in order.

export const g9Science: HsLesson[] = [
  {
    "id": "genetics-g9",
    "grade": 9,
    "title": "Variation, inheritance and DNA",
    "summary": "Why living things differ, how DNA, genes and chromosomes carry inherited information, and how to predict simple inheritance.",
    "sections": [
      {
        "title": "Variation",
        "body": "**Variation** is the differences between individuals of the same species.\n\n- **Genetic (inherited) variation**: passed on from parents, e.g. blood group, natural eye colour, attached or free earlobes.\n- **Environmental variation**: caused by surroundings and lifestyle, e.g. scars, language spoken, a suntan.\n- Many features depend on **both**: height depends on genes and on diet.\n\n**Two types of variation**:\n\n| Type | Values | Example | Graph |\n|---|---|---|---|\n| **Continuous** | any value in a range | height, mass, hand span | histogram, bell-shaped curve |\n| **Discontinuous** | a few distinct groups | blood group (A, B, AB, O), tongue rolling | bar chart |\n\nVariation matters because it lets some individuals survive changes in the environment better than others: this is the basis of **natural selection**."
      },
      {
        "title": "DNA, genes and inheritance",
        "body": "- The **nucleus** of a cell contains **chromosomes**, long threads made of **DNA**.\n- A **gene** is a short section of DNA that carries the instructions for one characteristic (by coding for a protein).\n- Human body cells have **46 chromosomes** (23 pairs); sex cells (sperm and egg) have **23**. At fertilisation they join to give 46 again, half from each parent.\n- DNA is a **double helix**: two twisted strands joined by four bases, **A, T, C, G** (A pairs with T, C pairs with G).\n\n**Alleles** are different versions of a gene. A **dominant** allele (capital letter, **B**) shows even if only one copy is present; a **recessive** allele (**b**) shows only with two copies (**bb**).\n\n**Punnett square**: two parents **Bb × Bb**:\n\n| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nResult: 3 in 4 (75 %) show the dominant feature, 1 in 4 (25 %) the recessive one."
      },
      {
        "title": "Sex determination, mutation and selection",
        "body": "**Boy or girl?** One of the 23 pairs of human chromosomes is the pair of **sex chromosomes**.\n\n- Females have **XX**; every egg carries an **X**.\n- Males have **XY**; half the sperm carry an **X** and half carry a **Y**.\n\n| | X | X |\n|---|---|---|\n| **X** | XX | XX |\n| **Y** | XY | XY |\n\nSo each baby has a **1 in 2 (50 %)** chance of being a boy or a girl. It is the **sperm** that decides.\n\n**Mutations** are random changes in DNA. Most have no effect, a few are harmful (they can cause genetic disorders), and very rarely one is helpful. The risk of mutation rises with exposure to **ionising radiation** (X-rays, gamma rays), **UV light** and some chemicals such as those in tobacco smoke.\n\n**Natural selection** (Darwin's idea):\n1. Individuals of a species **vary**.\n2. More are born than can survive; they **compete** for food, space and mates.\n3. Those with useful features **survive and reproduce**.\n4. They pass on the useful **alleles**, so over many generations the species changes.\n\nExample: bacteria that are **resistant to an antibiotic** survive treatment and multiply, so always finish a course of antibiotics.\n\n**Selective breeding** is when humans choose parents with useful features, e.g. sugar cane varieties bred for more sugar and resistance to disease, or cows bred for more milk."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a monohybrid cross.** Brown fur (B) is dominant to white fur (b) in guinea pigs. Two **Bb** guinea pigs have 12 babies. How many are expected to be white?\n\n1. Gametes from each parent: **B** or **b**.\n2. Punnett square gives BB, Bb, Bb, bb.\n3. White needs **bb**: 1 out of 4.\n4. 1/4 × 12 = **3 white** (and 9 brown).\n\n**Example 2: genotype or phenotype?** A plant has the alleles **Tt** and is tall.\n- **Genotype** = the alleles: **Tt** (**heterozygous**: two different alleles).\n- **Phenotype** = what it looks like: **tall**.\n- A **tt** plant is **homozygous recessive** and short; **TT** is **homozygous dominant** and tall.\n\n**Example 3: working backwards.** Two tall plants have some short offspring. What are the parents' genotypes?\n- Short = **tt**, so each parent must have given a **t**.\n- Both parents are tall, so each also has a **T**.\n- Both parents are **Tt**. Expected ratio: 3 tall : 1 short.\n\n**Example 4: reading variation data.** Hand spans in a class range from 16 cm to 22 cm, with most around 19 cm. This is **continuous variation**, shown in a **histogram**, and is affected by both genes and environment (e.g. diet as a child)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing up gene and allele.** A gene is the instruction for a feature (e.g. eye colour); alleles are its **versions** (e.g. brown or blue).\n- **Thinking ratios are certain.** 3 : 1 is a **probability**. A family with four children can easily have no child with the recessive feature.\n- **Writing the alleles in the wrong order or case.** Always use the **same letter**: capital for dominant, small for recessive (Bb, not Bc). Write the capital first.\n- **Saying \"dominant means more common\".** Dominant only means it **shows** with one copy; a dominant allele can be rare.\n- **Forgetting the gametes.** Each gamete carries **one** allele of each gene; put one along each side of the square.\n- **Confusing the types of variation.** Ask: can it take **any value** (continuous) or only **set groups** (discontinuous)?"
      },
      {
        "title": "Exam tips",
        "body": "- For a genetic cross, always show: **parents' genotypes → gametes → Punnett square → ratio or percentage**. Marks are given for each step.\n- Use the key words **genotype, phenotype, homozygous, heterozygous** correctly; examiners look for them.\n- When asked to \"explain\" variation, say **what kind** (genetic or environmental, continuous or discontinuous) **and give a reason**.\n- In natural selection answers, use the sequence **variation → competition → survival of the best adapted → reproduction → alleles passed on**."
      }
    ],
    "facts": [
      {
        "name": "Gene",
        "note": "A section of DNA on a chromosome that codes for one characteristic."
      },
      {
        "name": "Chromosome number",
        "note": "Human body cells 46 (23 pairs); sex cells 23."
      },
      {
        "name": "Continuous vs discontinuous",
        "note": "Continuous: any value in a range (height). Discontinuous: distinct groups (blood group)."
      },
      {
        "name": "Dominant / recessive",
        "note": "A dominant allele shows with one copy; a recessive allele only with two copies."
      },
      {
        "name": "Sex chromosomes",
        "note": "Female XX, male XY; the sperm decides the sex; 50 % chance of each."
      },
      {
        "name": "Genotype / phenotype",
        "note": "Genotype: the alleles an organism has (e.g. Tt). Phenotype: the feature that shows (e.g. tall)."
      },
      {
        "name": "Homozygous / heterozygous",
        "note": "Homozygous: two identical alleles (TT or tt). Heterozygous: two different alleles (Tt)."
      },
      {
        "name": "Mutation",
        "note": "A random change in DNA; more likely with ionising radiation, UV light or certain chemicals."
      },
      {
        "name": "Natural selection",
        "note": "Variation → competition → best adapted survive and reproduce → their alleles become more common."
      }
    ],
    "quiz": [
      {
        "q": "Which is an example of discontinuous variation?",
        "options": [
          "Height",
          "Body mass",
          "Blood group",
          "Hand span"
        ],
        "answer": 2,
        "why": "Blood group falls into a few distinct groups."
      },
      {
        "q": "How many chromosomes are in a human egg cell?",
        "options": [
          "23",
          "46",
          "92",
          "12"
        ],
        "answer": 0,
        "why": "Sex cells carry half the usual number: 23."
      },
      {
        "q": "Parents Bb × bb. What fraction of children are expected to be bb?",
        "options": [
          "1/4",
          "3/4",
          "0",
          "1/2"
        ],
        "answer": 3,
        "why": "The square gives Bb, Bb, bb, bb: 2 out of 4 = 1/2."
      },
      {
        "q": "A gene is…",
        "options": [
          "a whole chromosome",
          "a section of DNA",
          "a type of cell",
          "the cell nucleus"
        ],
        "answer": 1,
        "why": "A gene is a short section of DNA coding for one feature."
      },
      {
        "q": "Which pair of sex chromosomes does a human male have?",
        "options": [
          "XY",
          "XX",
          "YY",
          "X only"
        ],
        "answer": 0,
        "why": "Males have one X and one Y chromosome."
      },
      {
        "q": "A plant has the genotype Tt. It is described as…",
        "options": [
          "homozygous dominant",
          "heterozygous",
          "homozygous recessive",
          "a mutation"
        ],
        "answer": 1,
        "why": "Two different alleles means heterozygous."
      },
      {
        "q": "Two Bb parents have 20 offspring. About how many are expected to show the recessive feature?",
        "options": [
          "10",
          "15",
          "5",
          "20"
        ],
        "answer": 2,
        "why": "1/4 are bb: 1/4 × 20 = 5."
      },
      {
        "q": "Which is an example of environmental variation in humans?",
        "options": [
          "Blood group",
          "Natural eye colour",
          "Tongue rolling",
          "A pierced ear"
        ],
        "answer": 3,
        "why": "A pierced ear is caused by something done to the body, not by genes."
      },
      {
        "q": "Farmers choose the sugar cane plants with the most sugar to breed from. This is…",
        "options": [
          "selective breeding",
          "natural selection",
          "mutation",
          "fertilisation"
        ],
        "answer": 0,
        "why": "Humans choosing the parents is selective breeding."
      },
      {
        "q": "Which increases the risk of mutations?",
        "options": [
          "Drinking water",
          "Ultraviolet light",
          "Eating fruit",
          "Sleeping"
        ],
        "answer": 1,
        "why": "UV light (like X-rays and gamma rays) can damage DNA."
      }
    ],
    "written": {
      "prompt": "In pea plants, the allele for tall stems (T) is dominant over the allele for short stems (t). A tall plant (Tt) is crossed with a short plant (tt). (a) Draw a Punnett square for the cross. (b) What percentage of the offspring are expected to be short? (c) If 60 seeds grow, about how many short plants do you expect? (d) Explain why the actual number may differ slightly.",
      "outline": "(a) Square with gametes T, t and t, t giving Tt, Tt, tt, tt. (b) 2 out of 4 = 50 % short. (c) 50 % of 60 = 30 short plants. (d) Fertilisation is random, so ratios are probabilities; real numbers vary by chance, especially in small samples."
    },
    "cards": [
      [
        "What is DNA's shape?",
        "A double helix."
      ],
      [
        "Allele?",
        "A different version of the same gene."
      ],
      [
        "Bb × Bb: ratio dominant : recessive?",
        "3 : 1."
      ],
      [
        "Example of environmental variation?",
        "A scar, or the language you speak."
      ],
      [
        "Genotype vs phenotype?",
        "Genotype: the alleles (e.g. Tt). Phenotype: the feature seen (e.g. tall)."
      ],
      [
        "Who decides the sex of a baby?",
        "The father's sperm: it carries an X or a Y."
      ],
      [
        "Mutation?",
        "A random change in DNA."
      ],
      [
        "Steps of natural selection?",
        "Variation, competition, survival of the best adapted, reproduction, alleles passed on."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Explain the difference between continuous and discontinuous variation, giving one human example of each. (b) Which type of graph should be used to show each type? (c) Name one feature that is affected by both genes and the environment.",
        "outline": "(a) Continuous: any value within a range, e.g. height/mass/hand span (1 mark for idea, 1 for example). Discontinuous: distinct groups with no in-between, e.g. blood group/tongue rolling (1 + 1). (b) Continuous: histogram (or line graph); discontinuous: bar chart (1 each). (c) Height, body mass, skin colour or similar (1). Total 7."
      },
      {
        "prompt": "In humans, the ability to roll the tongue (R) is dominant to not being able to (r). A man who cannot roll his tongue and a woman who can have a child who cannot. (a) Give the genotypes of the man, the woman and the child, with reasons. (b) Draw a Punnett square for the parents and state the probability that their next child can roll the tongue. (c) Use a second Punnett square to show why the chance of this child being a girl is 50 %. (d) Explain why a recessive feature can 'skip' a generation.",
        "outline": "(a) Man rr (cannot roll so must be homozygous recessive); child rr (recessive feature shows only with two copies); woman Rr (she can roll, so has R, but must have given an r to the child). (b) Rr × rr square: Rr, Rr, rr, rr; probability of rolling = 2/4 = 1/2 (50 %). (c) XX × XY square giving XX, XX, XY, XY: 2/4 = 50 % girls. (d) Two parents can both carry the recessive allele without showing it (heterozygous); their child can get one from each and show it, while the parents (and perhaps grandparents) did not. Award marks for correct genotypes, a correct square, the probability, and a clear explanation using 'carrier/heterozygous'."
      }
    ]
  },
  {
    "id": "nervous-system",
    "grade": 9,
    "title": "The nervous system and senses",
    "summary": "How receptors, nerves, the brain and spinal cord let us respond quickly, including reflex actions and how the eye works.",
    "sections": [
      {
        "title": "Stimulus to response",
        "body": "The **nervous system** carries fast electrical messages called **impulses**.\n\n**The pathway**: **stimulus → receptor → sensory neurone → central nervous system (CNS) → motor neurone → effector → response**.\n\n- **Receptors** detect stimuli: light (eyes), sound (ears), chemicals (nose, tongue), touch, pressure, temperature (skin).\n- The **CNS** is the **brain** and **spinal cord**; it coordinates the response.\n- **Effectors** are **muscles** (which contract) or **glands** (which release substances).\n- Neurones join at small gaps called **synapses**, crossed by chemical messengers.\n\n**Reflex actions** are **automatic and very fast** and protect us: pulling your hand off a hot pan, blinking, the pupil narrowing in bright light. In a **reflex arc** the impulse goes through a **relay neurone** in the spinal cord, so the response happens before the brain is aware of the pain.\n\n**Example**: Kavi touches a hot iron. Heat receptors in the skin → sensory neurone → relay neurone in spinal cord → motor neurone → arm muscle contracts → hand pulls away."
      },
      {
        "title": "The eye",
        "body": "| Part | Job |\n|---|---|\n| **Cornea** | clear front layer; bends (refracts) light |\n| **Iris** | coloured muscle; controls the size of the pupil |\n| **Pupil** | hole that lets light in |\n| **Lens** | focuses light onto the retina |\n| **Retina** | contains light receptors (rods and cones) |\n| **Optic nerve** | carries impulses to the brain |\n\n**Pupil reflex**: in **bright** light the iris makes the pupil **smaller** to protect the retina; in **dim** light the pupil gets **larger** to let more light in.\n\n**Rods** work in dim light (black and white); **cones** detect colour in bright light.\n\n**Looking after your senses**: wear sunglasses in the strong tropical sun, keep music at a safe volume, and never look straight at the Sun."
      },
      {
        "title": "The brain, hormones and other senses",
        "body": "**The brain** has main parts with different jobs:\n\n| Part | Job |\n|---|---|\n| **Cerebrum** (large, folded) | thinking, memory, language, voluntary movement |\n| **Cerebellum** (at the back) | balance and muscle coordination |\n| **Medulla** (brain stem) | automatic actions: heartbeat and breathing rate |\n\n**Voluntary actions** are under conscious control (writing, kicking a ball) and go through the brain. **Reflex actions** are automatic.\n\n**The ear**: sound waves make the **eardrum** vibrate; three tiny bones pass the vibrations to the **cochlea**, where receptors send impulses along the **auditory nerve**. The **semicircular canals** help with balance. Loud sounds (above about 85 decibels for a long time) can damage the receptors for good.\n\n**Skin**: has receptors for touch, pressure, pain, heat and cold; the fingertips and lips have the most.\n\n**Nervous v hormonal control**: the body also uses **hormones**, chemicals carried in the **blood** from **glands** (e.g. adrenaline from the adrenal glands, insulin from the pancreas).\n\n| | Nervous | Hormonal |\n|---|---|---|\n| Message | electrical impulse | chemical in the blood |\n| Speed | very fast | slower |\n| Effect lasts | a short time | longer |\n| Target | a precise place | can affect many organs |\n\n**Drugs and the nervous system**: alcohol slows reaction times (one reason drink-driving is dangerous); caffeine speeds up the nervous system."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: label the pathway.** Ravi hears the school bell and stands up.\n- Stimulus: **sound**; receptor: **in the ear (cochlea)**; coordinator: **brain**; effector: **leg muscles**; response: **standing up**.\n- This is **voluntary**: he decides to stand.\n\n**Example 2: reaction time calculation.** In a ruler-drop test, Anjali's mean catching distance gives reaction times of 0.21 s, 0.19 s and 0.20 s.\n- Mean = (0.21 + 0.19 + 0.20) ÷ 3 = 0.60 ÷ 3 = **0.20 s**.\n- After a strong coffee her mean time is 0.17 s. Change = 0.20 − 0.17 = **0.03 s faster**.\n\n**Example 3: explain the pupil reflex.** In bright light:\n1. Light receptors in the **retina** detect the bright light.\n2. Impulses travel to the brain along the **optic nerve**, then out along motor neurones.\n3. **Circular muscles** of the iris contract and radial muscles relax.\n4. The **pupil gets smaller**, so less light enters and the retina is protected.\n\n**Example 4: reflex or voluntary?** Coughing when food goes down the wrong way: **reflex** (automatic, protective). Answering a question in class: **voluntary**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying \"the message goes along the nerve to the brain\" in a reflex.** In a simple reflex arc the impulse goes through a **relay neurone in the spinal cord**; the brain finds out afterwards.\n- **Calling the stimulus a receptor.** The **stimulus** is the change (heat); the **receptor** detects it (heat receptors in the skin).\n- **Saying \"the pupil contracts\".** The **iris muscles** contract; the **pupil** gets **smaller**.\n- **Forgetting glands are effectors.** Effectors are **muscles or glands**.\n- **Confusing neurones and nerves.** A neurone is one cell; a **nerve** is a bundle of many neurones.\n- **Writing that hormones travel in nerves.** Hormones travel in the **blood**."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the pathway in order and use **all** the key words: stimulus, receptor, sensory neurone, relay neurone, motor neurone, effector, response.\n- For \"explain why reflexes are useful\", say they are **fast** and **automatic**, so they **protect** the body from harm.\n- Label diagrams of the eye with ruled lines that touch the right part; one label per line.\n- In a reaction-time experiment, mention **repeats**, a **mean** and keeping other factors (same hand, same ruler) the same."
      }
    ],
    "facts": [
      {
        "name": "Reflex arc",
        "note": "Receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector."
      },
      {
        "name": "CNS",
        "note": "The central nervous system: brain and spinal cord."
      },
      {
        "name": "Effector",
        "note": "A muscle or gland that carries out the response."
      },
      {
        "name": "Pupil reflex",
        "note": "Bright light: pupil smaller. Dim light: pupil larger."
      },
      {
        "name": "Parts of the brain",
        "note": "Cerebrum: thinking and voluntary actions; cerebellum: balance and coordination; medulla: heartbeat and breathing."
      },
      {
        "name": "Nervous v hormonal",
        "note": "Nerves: fast electrical impulses, short effect. Hormones: chemicals in the blood, slower, longer effect."
      },
      {
        "name": "Voluntary action",
        "note": "A conscious action controlled by the brain, e.g. writing."
      },
      {
        "name": "Synapse",
        "note": "Gap between neurones; crossed by chemical messengers."
      }
    ],
    "quiz": [
      {
        "q": "Which is an effector?",
        "options": [
          "The retina",
          "A muscle",
          "A sensory neurone",
          "The skin's heat receptor"
        ],
        "answer": 1,
        "why": "Effectors (muscles or glands) carry out the response."
      },
      {
        "q": "Which part of the eye focuses light onto the retina?",
        "options": [
          "Iris",
          "Optic nerve",
          "Pupil",
          "Lens"
        ],
        "answer": 3,
        "why": "The lens changes shape to focus light."
      },
      {
        "q": "In a reflex arc, the relay neurone is found in the…",
        "options": [
          "spinal cord",
          "muscle",
          "skin",
          "retina"
        ],
        "answer": 0,
        "why": "The relay neurone links sensory and motor neurones in the spinal cord."
      },
      {
        "q": "Walking from a dark room into bright sunlight, the pupils…",
        "options": [
          "get larger",
          "stay the same",
          "get smaller",
          "close completely"
        ],
        "answer": 2,
        "why": "The iris narrows the pupil to protect the retina."
      },
      {
        "q": "Which part of the brain controls balance?",
        "options": [
          "Cerebellum",
          "Cerebrum",
          "Medulla",
          "Spinal cord"
        ],
        "answer": 0,
        "why": "The cerebellum coordinates muscles and balance."
      },
      {
        "q": "Hormones are carried around the body by…",
        "options": [
          "nerves",
          "the blood",
          "the spinal cord",
          "the lymph only"
        ],
        "answer": 1,
        "why": "Hormones are chemicals carried in the blood."
      },
      {
        "q": "Which is a voluntary action?",
        "options": [
          "Blinking when dust hits the eye",
          "The knee-jerk",
          "Writing your name",
          "Pupil narrowing in sunlight"
        ],
        "answer": 2,
        "why": "Writing is a conscious decision made by the brain."
      },
      {
        "q": "Three reaction times are 0.25 s, 0.23 s and 0.24 s. The mean is…",
        "options": [
          "0.23 s",
          "0.25 s",
          "0.72 s",
          "0.24 s"
        ],
        "answer": 3,
        "why": "0.72 ÷ 3 = 0.24 s."
      },
      {
        "q": "Which part of the ear contains the receptors for sound?",
        "options": [
          "Cochlea",
          "Eardrum",
          "Ear lobe",
          "Ear canal"
        ],
        "answer": 0,
        "why": "Receptors in the cochlea turn vibrations into impulses."
      },
      {
        "q": "Why is driving after drinking alcohol dangerous?",
        "options": [
          "It makes the pupils larger",
          "It slows reaction times",
          "It speeds up the heart",
          "It improves balance"
        ],
        "answer": 1,
        "why": "Alcohol slows the nervous system, so the driver reacts too late."
      }
    ],
    "written": {
      "prompt": "Leena steps barefoot on a sharp stone on the beach at Le Morne and lifts her foot at once. (a) Name the stimulus, the receptor and the effector. (b) Describe the path of the impulse. (c) Give two reasons why this response is a reflex. (d) Why is it useful that the impulse does not have to go to the brain first?",
      "outline": "(a) Stimulus: sharp stone / pressure or pain; receptor: pain/pressure receptors in the skin of the foot; effector: leg muscle. (b) Receptor → sensory neurone → relay neurone in spinal cord → motor neurone → muscle contracts. (c) Automatic (not thought about), very fast, protective. (d) The shorter path is faster, so less injury happens."
    },
    "cards": [
      [
        "The two parts of the CNS?",
        "Brain and spinal cord."
      ],
      [
        "Job of the iris?",
        "Controls the size of the pupil."
      ],
      [
        "Gap between two neurones?",
        "A synapse."
      ],
      [
        "Cones detect…?",
        "Colour (in bright light)."
      ],
      [
        "Cerebellum controls…?",
        "Balance and muscle coordination."
      ],
      [
        "Medulla controls…?",
        "Heartbeat and breathing rate."
      ],
      [
        "Nerve vs neurone?",
        "A neurone is one nerve cell; a nerve is a bundle of neurones."
      ],
      [
        "How do hormones travel?",
        "In the blood."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the parts of the eye that (i) control the size of the pupil, (ii) focus light, (iii) carry impulses to the brain. (b) Describe what happens to the pupil when you walk from bright sunshine into a dark room, and why.",
        "outline": "(a)(i) iris (ii) lens (cornea also accepted with lens) (iii) optic nerve: 1 each. (b) Pupil gets larger/widens (1) so more light enters the eye (1) so you can see in dim light / enough light reaches the retina (1). Total 6."
      },
      {
        "prompt": "Compare the nervous system and the hormonal system as ways of controlling the body. In your answer, use the example of being frightened by a dog: explain the reflex that makes you jump back and the role of adrenaline. Then suggest why the body needs both systems.",
        "outline": "Comparison (up to 4): nervous uses electrical impulses along neurones, hormonal uses chemicals in the blood; nervous is faster; nervous effect is short, hormonal longer; nervous targets precise places, hormones can affect several organs. Example (up to 3): sight/sound of dog detected by receptors, impulses via sensory neurone to CNS, motor neurone to leg muscles, which contract (jump back). Adrenaline released from adrenal glands into blood (1), increases heart and breathing rate / gets body ready for action (1). Why both (1–2): nerves for instant precise responses; hormones for longer-lasting, body-wide changes (e.g. growth, blood sugar). Max 10."
      }
    ]
  },
  {
    "id": "plants-transport",
    "grade": 9,
    "title": "Transport in plants",
    "summary": "How water and minerals rise through xylem, how sugars move in phloem, and what speeds up or slows down transpiration.",
    "sections": [
      {
        "title": "Xylem and phloem",
        "body": "Plants have two kinds of transport tissue, grouped in **vascular bundles** (the veins of a leaf).\n\n| | **Xylem** | **Phloem** |\n|---|---|---|\n| Carries | water and mineral ions | sugars (sucrose) and amino acids |\n| Direction | **upwards** only, roots → leaves | **up and down**, from leaves to where needed |\n| Cells | dead, hollow tubes strengthened with **lignin** | living cells with sieve plates |\n\n**Water uptake**: **root hair cells** have a large surface area. Water enters them by **osmosis**; mineral ions such as nitrate enter by **active transport**, which needs energy.\n\nThe movement of sugar in the phloem is called **translocation**. In sugar cane, sugar made in the leaves is moved down the phloem and stored in the stem: that is what is crushed at the sugar mill."
      },
      {
        "title": "Transpiration",
        "body": "**Transpiration** is the loss of water vapour from the leaves, mostly through the **stomata** (tiny pores on the underside, opened and closed by **guard cells**). As water evaporates, more is pulled up the xylem: the **transpiration stream**.\n\n**Factors that increase the rate**:\n\n- **Higher temperature**: faster evaporation.\n- **More wind**: moist air is blown away.\n- **Lower humidity**: drier air outside the leaf.\n- **More light**: stomata open wider.\n\n**Measuring it with a potometer**: the air bubble in the tube moves as the shoot takes up water.\n\n**Worked example**: the bubble moves **24 mm in 4 minutes** in still air, and **60 mm in 4 minutes** with a fan.\n- Still air: 24 ÷ 4 = **6 mm/min**.\n- Fan: 60 ÷ 4 = **15 mm/min**, which is 2.5 times faster.\n\nWhen water is short, guard cells close the stomata and the plant **wilts** less, but it also takes in less carbon dioxide."
      },
      {
        "title": "Inside the leaf, stem and root",
        "body": "**Where are xylem and phloem?**\n\n- **Root**: xylem and phloem are in the **centre**, which helps the root resist being pulled.\n- **Stem**: vascular bundles are arranged in a **ring** near the edge, with **xylem on the inside** and **phloem on the outside**; this helps the stem resist bending in the wind.\n- **Leaf**: vascular bundles form the **veins**, which also support the leaf.\n\n**The path of water**: soil → root hair cell (osmosis) → across the root cortex → **xylem** in the root → xylem in the stem → xylem in the leaf vein → leaf cells → evaporates into the air spaces → diffuses out through the **stomata** as water vapour.\n\n**How the water rises**: water molecules stick together (**cohesion**). As water evaporates from the leaf, the column of water in the xylem is **pulled** up, like drinking through a straw. This is why a tall tree such as a banyan can lift water many metres with no pump.\n\n**Why plants need water**: for **photosynthesis**, to keep cells firm (**turgid**) so the plant stays upright, to **cool** the leaves by evaporation, and to carry **minerals** (nitrate for proteins, magnesium for chlorophyll).\n\n**Guard cells**: in daylight they take in water, swell and curve apart, **opening** the stoma so carbon dioxide can enter for photosynthesis. When the plant is short of water they become **flaccid** and the stoma **closes**.\n\n**Showing the xylem**: stand a stick of celery or a white flower in water with food dye. After a few hours the colour shows in the veins: the dye has travelled up the **xylem**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: potometer with a capillary tube.** A bubble moves **36 mm in 3 minutes**. Rate = 36 ÷ 3 = **12 mm/min**.\nIf the tube has a cross-section of **0.5 mm²**, the volume taken up per minute = 12 × 0.5 = **6 mm³/min**.\n\n**Example 2: mass loss of a potted plant.** A potted plant (pot covered in a plastic bag so only the leaves lose water) has a mass of **250.0 g**; after 5 hours it is **242.5 g**.\n- Water lost = 250.0 − 242.5 = **7.5 g**.\n- Rate = 7.5 ÷ 5 = **1.5 g per hour**.\n\n**Example 3: explaining a result.** Why do leaves with petroleum jelly on the **lower** surface lose much less water than leaves with jelly on the upper surface?\n- Most **stomata** are on the **lower** surface.\n- Jelly blocks them, so water vapour cannot diffuse out.\n- The upper surface has few stomata and a waxy **cuticle**, so blocking it makes little difference.\n\n**Example 4: osmosis or active transport?** Nitrate ions are **more concentrated in the root hair** than in the soil, yet still enter. They must move **against** the concentration gradient, so this is **active transport**, which uses energy from **respiration**. (This is why waterlogged soil, with little oxygen, harms roots.)"
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying xylem carries food.** Xylem carries **water and minerals**; **phloem** carries sugars.\n- **Saying \"transpiration is the plant sweating\".** It is the **evaporation** of water from leaf cells followed by **diffusion** of vapour out of the stomata.\n- **Forgetting the units of rate.** Write mm/min, g/h, etc., and divide **distance (or mass) by time**, not the other way round.\n- **Mixing up humidity.** **Higher** humidity means **slower** transpiration, because the air is already moist.\n- **Thinking phloem only flows down.** Phloem carries sugar to wherever it is needed: down to roots and up to growing buds and fruits.\n- **Saying minerals enter by osmosis.** Osmosis is only for **water**; minerals enter by **active transport** (or diffusion)."
      },
      {
        "title": "Exam tips",
        "body": "- In \"explain\" questions on rate, link the factor to **evaporation** and **diffusion** of water vapour, then to more water being **pulled up the xylem**.\n- When describing a potometer experiment, mention cutting the shoot **under water** (to keep air out of the xylem), letting it **settle**, and **repeating** readings.\n- Use comparative words: \"**the higher the temperature, the faster** the rate\".\n- Read graph values carefully and quote numbers **with units** when you describe a trend."
      }
    ],
    "facts": [
      {
        "name": "Xylem",
        "note": "Dead tubes with lignin; carry water and minerals upwards from the roots."
      },
      {
        "name": "Phloem",
        "note": "Living cells; carry sugars up and down the plant (translocation)."
      },
      {
        "name": "Transpiration",
        "note": "Evaporation of water vapour from leaves through the stomata."
      },
      {
        "name": "Rate factors",
        "note": "Faster with higher temperature, more wind, lower humidity and more light."
      },
      {
        "name": "Translocation",
        "note": "Movement of sugars and amino acids through the phloem to where they are needed."
      },
      {
        "name": "Guard cells",
        "note": "Pairs of cells that open the stoma when turgid and close it when flaccid."
      },
      {
        "name": "Transpiration stream",
        "note": "Water pulled up the xylem from roots to leaves as water evaporates from the leaves."
      },
      {
        "name": "Vascular bundle",
        "note": "Group of xylem and phloem; forms the veins of a leaf; a ring near the edge of a stem."
      }
    ],
    "quiz": [
      {
        "q": "Which tissue carries sugar from the leaves to the stem of sugar cane?",
        "options": [
          "Phloem",
          "Xylem",
          "Root hair",
          "Guard cell"
        ],
        "answer": 0,
        "why": "Phloem carries sugars by translocation."
      },
      {
        "q": "Water enters root hair cells by…",
        "options": [
          "translocation",
          "active transport",
          "transpiration",
          "osmosis"
        ],
        "answer": 3,
        "why": "Water moves into the root hair by osmosis."
      },
      {
        "q": "A potometer bubble moves 45 mm in 5 minutes. The rate is…",
        "options": [
          "5 mm/min",
          "9 mm/min",
          "40 mm/min",
          "225 mm/min"
        ],
        "answer": 1,
        "why": "45 ÷ 5 = 9 mm/min."
      },
      {
        "q": "Which condition slows transpiration?",
        "options": [
          "A hot day",
          "A windy day",
          "High humidity",
          "Bright light"
        ],
        "answer": 2,
        "why": "Moist air outside the leaf reduces evaporation."
      },
      {
        "q": "In a stem, where are the vascular bundles found?",
        "options": [
          "Only in the root tip",
          "Scattered in the soil",
          "In a ring near the edge",
          "Only in the leaves"
        ],
        "answer": 2,
        "why": "In a young stem they form a ring near the outside."
      },
      {
        "q": "A potted plant loses 6 g of water in 4 hours. The rate of water loss is…",
        "options": [
          "24 g/h",
          "0.67 g/h",
          "10 g/h",
          "1.5 g/h"
        ],
        "answer": 3,
        "why": "6 ÷ 4 = 1.5 g per hour."
      },
      {
        "q": "Why does celery in coloured water show coloured lines in its stalk?",
        "options": [
          "The dye travels up the xylem",
          "The dye is made by the phloem",
          "The dye enters through the stomata",
          "The leaves absorb the dye from the air"
        ],
        "answer": 0,
        "why": "Water and the dye rise through the xylem vessels."
      },
      {
        "q": "Which surface of a typical leaf has the most stomata?",
        "options": [
          "The upper surface",
          "The lower surface",
          "Both have none",
          "The edge only"
        ],
        "answer": 1,
        "why": "Most stomata are underneath, where it is cooler and shaded."
      },
      {
        "q": "Which is NOT a reason a plant needs water?",
        "options": [
          "Photosynthesis",
          "Keeping cells turgid",
          "Making oxygen in the roots from soil",
          "Carrying minerals"
        ],
        "answer": 2,
        "why": "Oxygen is made in photosynthesis in the leaves, not from soil water in the roots."
      },
      {
        "q": "When a plant is short of water, its guard cells…",
        "options": [
          "swell and open the stomata",
          "turn into xylem",
          "make more sugar",
          "become flaccid and close the stomata"
        ],
        "answer": 3,
        "why": "Closing the stomata reduces water loss."
      }
    ],
    "written": {
      "prompt": "A student uses a potometer on a leafy shoot. The bubble moves 30 mm in 5 minutes in a cool room, and 72 mm in 6 minutes next to a heater. (a) Calculate both rates in mm/min. (b) How many times faster is the rate near the heater? (c) Explain the result using the words evaporation, stomata and xylem. (d) State one variable that must be kept the same.",
      "outline": "(a) Cool: 30 ÷ 5 = 6 mm/min; heater: 72 ÷ 6 = 12 mm/min. (b) 12 ÷ 6 = 2 times faster. (c) Higher temperature gives water molecules more energy, so water evaporates faster from the leaf and diffuses out through the stomata; more water is pulled up the xylem to replace it. (d) Same shoot / same number of leaves / same light / same air movement / same humidity."
    },
    "cards": [
      [
        "What strengthens xylem?",
        "Lignin."
      ],
      [
        "Pores on the underside of a leaf?",
        "Stomata."
      ],
      [
        "Minerals enter root hairs by…?",
        "Active transport."
      ],
      [
        "What does phloem carry?",
        "Sugars (sucrose) and amino acids, up and down the plant."
      ],
      [
        "Four factors that speed up transpiration?",
        "Higher temperature, more wind, lower humidity, more light."
      ],
      [
        "How is a stoma opened?",
        "Guard cells take in water, swell and curve apart."
      ],
      [
        "Why cut a shoot under water for a potometer?",
        "To stop air bubbles blocking the xylem."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the tissue that carries water up a plant and the tissue that carries sugar. (b) Give two differences between these two tissues. (c) Name the process by which water enters a root hair cell.",
        "outline": "(a) Xylem (1); phloem (1). (b) Any two: xylem is dead cells/phloem living; xylem has lignin; xylem carries water and minerals/phloem sugars; xylem only upwards/phloem up and down (2). (c) Osmosis (1). Total 5."
      },
      {
        "prompt": "Two identical leafy shoots are placed in potometers. Shoot A is in still air at 25 °C; shoot B is in front of a fan at 25 °C. In 10 minutes the bubble moves 40 mm for A and 95 mm for B. (a) Calculate the rate for each shoot. (b) By what percentage is B's rate higher than A's? (c) Explain the difference. (d) Suggest how the results would change if both shoots were put in a very humid greenhouse, and why. (e) Give two reasons why a potometer measures water uptake, not exactly water loss.",
        "outline": "(a) A: 40 ÷ 10 = 4 mm/min; B: 95 ÷ 10 = 9.5 mm/min (2). (b) (9.5 − 4) ÷ 4 × 100 = 137.5 % higher (accept 138 %) (2). (c) Wind blows away the moist air near the leaf, keeping a steep concentration gradient, so water vapour diffuses out of the stomata faster; more water pulled up the xylem (3). (d) Both rates fall (1); humid air reduces the concentration gradient so less diffusion/evaporation (1). (e) Some water is used in photosynthesis; some keeps cells turgid/is stored; leaks at joints (any 2). Max 11."
      }
    ]
  },
  {
    "id": "ecology-g9",
    "grade": 9,
    "title": "Ecology: cycles and human impact",
    "summary": "How carbon and water cycle through ecosystems, and how pollution, deforestation and invasive species affect life, with Mauritian examples.",
    "sections": [
      {
        "title": "The carbon and water cycles",
        "body": "Materials are **recycled** in ecosystems; energy is not (it flows in from the Sun and is lost as heat).\n\n**The carbon cycle**:\n\n- **Photosynthesis** takes carbon dioxide **out** of the air into plants.\n- **Respiration** (by plants, animals and decomposers) puts CO₂ **back**.\n- **Feeding** passes carbon along food chains.\n- **Decomposers** (bacteria and fungi) break down dead matter and release CO₂.\n- **Combustion** of fossil fuels (petrol, diesel, coal) releases carbon stored for millions of years.\n\n**The water cycle**: evaporation from the sea → condensation into clouds → precipitation (rain) → run-off in rivers and soaking into the ground → back to the sea. Plants add water vapour by transpiration.\n\nIn Mauritius, rain on the central plateau feeds reservoirs such as **Mare aux Vacoas** and the **Midlands Dam**, which supply drinking water."
      },
      {
        "title": "Human impact on ecosystems",
        "body": "| Impact | Effect | What helps |\n|---|---|---|\n| **Burning fossil fuels** | more CO₂, global warming, coral bleaching | renewable energy, public transport |\n| **Deforestation** | loss of habitat, soil erosion, less CO₂ absorbed | protecting and replanting forests |\n| **Fertiliser run-off** | algae grow in rivers and lagoons (**eutrophication**), oxygen falls, fish die | careful use of fertiliser |\n| **Plastic waste** | animals swallow or get trapped in it | reduce, reuse, recycle |\n| **Invasive species** | e.g. strawberry guava and privet crowd out native forest | weeding and restoring native plants |\n\nMauritius has lost most of its native forest since settlement. Conservation has saved some species from near extinction: the **Mauritius kestrel**, the **pink pigeon** and the **echo parakeet**. The **Black River Gorges National Park** and **Île aux Aigrettes** protect native habitats."
      },
      {
        "title": "Food chains, pyramids and the nitrogen cycle",
        "body": "**Energy flow**: Sun → **producer** (plant) → **primary consumer** (herbivore) → **secondary consumer** → **tertiary consumer**.\n\nAt each step much energy is **lost** in respiration, movement, heat and undigested waste: only about **10 %** passes on. That is why food chains are short (rarely more than 4 or 5 links).\n\n**Pyramid of numbers** shows how many organisms are at each level; a **pyramid of biomass** shows the mass of living material and is almost always a true pyramid shape.\n\nLagoon example: **algae and seagrass → parrotfish → barracuda**. Lots of algae support fewer parrotfish, which support even fewer barracuda.\n\n**The nitrogen cycle** (in outline): plants need nitrogen for **proteins**.\n- **Nitrogen-fixing bacteria** (in soil and in root nodules of beans and peas) turn nitrogen gas into compounds plants can use.\n- Lightning also fixes some nitrogen.\n- Plants take up **nitrates** from the soil; animals get nitrogen by eating plants.\n- **Decomposers** turn dead matter and waste into **ammonia**; **nitrifying bacteria** turn it into nitrates.\n- **Denitrifying bacteria** (in waterlogged soil) turn nitrates back into nitrogen gas.\n\n**Coral reefs** in the Mauritian lagoons depend on tiny algae living inside the coral. When the sea becomes too warm, the coral expels them and turns white: **coral bleaching**. Reefs protect the coast from waves and are nurseries for fish."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: energy transfer.** Grass captures **20 000 kJ**; the goats eating it store **2 000 kJ** in their bodies.\n- Efficiency of transfer = 2 000 ÷ 20 000 × 100 = **10 %**.\n- If a predator gets 10 % of the goats' energy: 10 % of 2 000 = **200 kJ**.\n\n**Example 2: following a carbon atom.** A carbon atom in CO₂ → taken in by a cane leaf in **photosynthesis** → part of a glucose molecule → stored as sucrose in the stem → eaten by a person → released as CO₂ in **respiration** → back into the air.\n\n**Example 3: explaining eutrophication step by step.**\n1. Rain washes nitrate fertiliser from fields into a river.\n2. Algae grow quickly (**algal bloom**) and cover the surface.\n3. Light cannot reach plants underneath; they die.\n4. **Decomposers** feed on the dead plants and algae and multiply.\n5. Their **respiration** uses up the oxygen in the water.\n6. Fish and other animals **suffocate** and die.\n\n**Example 4: reading a data table.** Live coral cover at a reef site fell from **40 %** to **25 %** after a hot summer. Percentage decrease = (40 − 25) ÷ 40 × 100 = **37.5 %**. A likely cause is **bleaching** due to high sea temperatures."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying energy is recycled.** Only **materials** (carbon, nitrogen, water) are recycled; energy **flows** and is lost as heat.\n- **Arrows the wrong way.** In a food chain the arrow means \"**is eaten by**\" and points **to the eater**: grass → goat.\n- **Saying fish die in eutrophication because of the fertiliser.** They die from **lack of oxygen**, used up by **decomposers'** respiration.\n- **Forgetting decomposers.** They are the key link that returns carbon and nitrogen to the air and soil.\n- **Mixing up global warming and the ozone layer.** Extra CO₂ traps heat (global warming); ozone damage is a different problem caused by other gases.\n- **Vague answers about humans.** Name the **cause**, the **effect** and a **solution**, e.g. \"fertiliser run-off → algal bloom → buffer strips of plants along rivers\"."
      },
      {
        "title": "Exam tips",
        "body": "- In cycle questions name the **process** for each step: photosynthesis, feeding, respiration, decomposition, combustion.\n- In human impact questions use **local examples** when allowed (lagoons, native forest, kestrel, pink pigeon) and always give a **solution**.\n- For a calculation of efficiency or percentage change, write the **formula first**, then the numbers, then the unit (%)."
      }
    ],
    "facts": [
      {
        "name": "Carbon cycle",
        "note": "Photosynthesis removes CO₂; respiration, decomposition and combustion release it."
      },
      {
        "name": "Decomposers",
        "note": "Bacteria and fungi that break down dead matter and recycle nutrients."
      },
      {
        "name": "Eutrophication",
        "note": "Fertiliser run-off causes algae growth, oxygen loss and death of aquatic life."
      },
      {
        "name": "Invasive species",
        "note": "Introduced species that spread and harm native ones, e.g. strawberry guava in Mauritian forests."
      },
      {
        "name": "Energy transfer",
        "note": "Only about 10 % of energy passes from one feeding level to the next; the rest is lost, mainly as heat."
      },
      {
        "name": "Nitrogen fixation",
        "note": "Bacteria in soil and root nodules turn nitrogen gas into compounds plants can use."
      },
      {
        "name": "Coral bleaching",
        "note": "When the sea is too warm, coral expels its algae and turns white; it may die."
      },
      {
        "name": "Producer",
        "note": "An organism that makes its own food by photosynthesis; the start of every food chain."
      }
    ],
    "quiz": [
      {
        "q": "Which process removes carbon dioxide from the air?",
        "options": [
          "Respiration",
          "Combustion",
          "Decomposition",
          "Photosynthesis"
        ],
        "answer": 3,
        "why": "Plants take in CO₂ to make glucose."
      },
      {
        "q": "Which organisms are decomposers?",
        "options": [
          "Bacteria and fungi",
          "Grass and trees",
          "Birds and bats",
          "Fish and crabs"
        ],
        "answer": 0,
        "why": "Bacteria and fungi break down dead material."
      },
      {
        "q": "Fertiliser washing into a lagoon can cause…",
        "options": [
          "more oxygen in the water",
          "eutrophication",
          "less algae",
          "cleaner water"
        ],
        "answer": 1,
        "why": "Extra nutrients make algae grow; oxygen then falls."
      },
      {
        "q": "Which bird was saved from near extinction in Mauritius?",
        "options": [
          "The dodo",
          "The ostrich",
          "The Mauritius kestrel",
          "The penguin"
        ],
        "answer": 2,
        "why": "Conservation work brought the kestrel back from a handful of birds."
      },
      {
        "q": "About what percentage of energy passes from one feeding level to the next?",
        "options": [
          "100 %",
          "50 %",
          "10 %",
          "0 %"
        ],
        "answer": 2,
        "why": "Most energy is lost in respiration, movement and heat; about 10 % is passed on."
      },
      {
        "q": "In a food chain, the arrow means…",
        "options": [
          "eats",
          "lives near",
          "is bigger than",
          "is eaten by"
        ],
        "answer": 3,
        "why": "The arrow points from food to eater, showing energy flow."
      },
      {
        "q": "In eutrophication, fish die mainly because…",
        "options": [
          "decomposers use up the oxygen",
          "the fertiliser poisons them",
          "the water gets colder",
          "algae eat the fish"
        ],
        "answer": 0,
        "why": "Decomposers feeding on dead algae respire and use up the oxygen."
      },
      {
        "q": "Nitrogen-fixing bacteria are found in the root nodules of…",
        "options": [
          "sugar cane",
          "beans and peas",
          "pine trees",
          "mushrooms"
        ],
        "answer": 1,
        "why": "Legumes such as beans and peas have nodules with these bacteria."
      },
      {
        "q": "Plants make 15 000 kJ available; herbivores store 1 500 kJ. Efficiency?",
        "options": [
          "1 %",
          "15 %",
          "10 %",
          "90 %"
        ],
        "answer": 2,
        "why": "1 500 ÷ 15 000 × 100 = 10 %."
      },
      {
        "q": "Which gas from burning fossil fuels adds most to global warming?",
        "options": [
          "Oxygen",
          "Nitrogen",
          "Argon",
          "Carbon dioxide"
        ],
        "answer": 3,
        "why": "Carbon dioxide traps heat in the atmosphere."
      }
    ],
    "written": {
      "prompt": "Explain how a carbon atom in the carbon dioxide of the air could become part of a fish in a lagoon and later return to the air. Then describe two ways human activity in Mauritius harms lagoon ecosystems, and one action that would reduce each harm.",
      "outline": "Path: CO₂ taken in by seaweed/algae in photosynthesis → glucose → eaten by a fish (feeding) → fish respires (CO₂ released) or dies and decomposers break it down, releasing CO₂. Harms (any two): fertiliser run-off from fields causing eutrophication; plastic and litter; sewage; warming water causing coral bleaching; damage by boats/anchors; oil spills. A sensible matching action for each (less fertiliser, buffer strips, recycling, beach clean-ups, treated sewage, mooring buoys, renewable energy)."
    },
    "cards": [
      [
        "Is energy recycled in ecosystems?",
        "No: it flows through and is lost as heat. Materials are recycled."
      ],
      [
        "Three processes that release CO₂?",
        "Respiration, decomposition, combustion."
      ],
      [
        "Two endemic Mauritian birds saved by conservation?",
        "Pink pigeon, echo parakeet (also the Mauritius kestrel)."
      ],
      [
        "Food chain arrow means…?",
        "\"Is eaten by\": it shows the direction of energy flow."
      ],
      [
        "Why are food chains short?",
        "Energy is lost at each level, so little is left for top predators."
      ],
      [
        "Steps of eutrophication?",
        "Fertiliser → algae bloom → plants die → decomposers multiply → oxygen used up → fish die."
      ],
      [
        "Coral bleaching cause?",
        "Sea water too warm: coral expels its algae and turns white."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write a food chain with four organisms from a Mauritian lagoon or forest. (b) Label the producer and the secondary consumer. (c) Explain why there are fewer organisms at the top of the chain.",
        "outline": "(a) Any correct chain with arrows pointing to the eater, e.g. algae → parrotfish → barracuda → shark, or plant → insect → bird → kestrel (2). (b) Producer = first organism (1); secondary consumer = third (1). (c) Energy is lost at each level (respiration/heat/waste), only about 10 % passed on, so less energy supports fewer organisms (2). Total 6."
      },
      {
        "prompt": "A river runs through sugar cane fields into a lagoon. After heavy rain in summer, scientists recorded: dissolved oxygen in the lagoon fell from 8.0 mg/L to 3.2 mg/L and several dead fish were found. (a) Calculate the percentage fall in oxygen. (b) Explain, step by step, how the heavy rain could have led to the fish deaths. (c) Suggest two actions farmers could take to prevent this. (d) Explain one other way humans affect the carbon cycle and its effect on the lagoon's corals.",
        "outline": "(a) (8.0 − 3.2) ÷ 8.0 × 100 = 60 % (2). (b) Rain washes fertiliser (nitrates/phosphates) into river and lagoon; algal bloom; blocks light, plants die; decomposers multiply; their respiration uses oxygen; fish suffocate (up to 5). (c) Use less fertiliser / apply in dry weather / not before heavy rain / leave strips of vegetation along rivers / use organic or slow-release fertiliser (2). (d) Burning fossil fuels (or deforestation) adds CO₂ → global warming → warmer sea → coral bleaching (accept: more CO₂ dissolves and makes sea more acidic) (2). Max 11."
      }
    ]
  },
  {
    "id": "periodic-table-g9",
    "grade": 9,
    "title": "The Periodic Table",
    "summary": "How the Periodic Table is arranged, how electron arrangement explains it, and the properties of Groups 1, 7 and 0.",
    "sections": [
      {
        "title": "How the table is arranged",
        "body": "The **Periodic Table** lists the elements in order of **atomic number** (number of protons).\n\n- **Groups** are the vertical columns. Elements in the same group have the **same number of outer electrons**, so they react in similar ways.\n- **Periods** are the horizontal rows. The period number equals the **number of electron shells**.\n- **Metals** are on the left and centre; **non-metals** on the right. The staircase line separates them.\n\n**Electron arrangement**: shells fill in order 2, 8, 8…\n\n| Element | Atomic number | Arrangement | Group | Period |\n|---|---|---|---|---|\n| Sodium (Na) | 11 | 2, 8, 1 | 1 | 3 |\n| Magnesium (Mg) | 12 | 2, 8, 2 | 2 | 3 |\n| Chlorine (Cl) | 17 | 2, 8, 7 | 7 | 3 |\n| Argon (Ar) | 18 | 2, 8, 8 | 0 | 3 |\n\nMendeleev arranged elements by their properties in 1869 and left **gaps** for elements not yet discovered; when they were found, his predictions proved right."
      },
      {
        "title": "Groups 1, 7 and 0",
        "body": "**Group 1: the alkali metals** (lithium, sodium, potassium)\n- Soft, low density, stored in oil.\n- React with water to make **hydrogen** and an **alkaline** hydroxide: *sodium + water → sodium hydroxide + hydrogen*.\n- **More reactive going down** the group: the outer electron is further from the nucleus and lost more easily.\n\n**Group 7: the halogens** (fluorine, chlorine, bromine, iodine)\n- Non-metals made of pairs of atoms (Cl₂).\n- Colour darkens and melting point rises going down: chlorine is a green gas, bromine a red-brown liquid, iodine a grey-black solid.\n- **Less reactive going down**. A more reactive halogen **displaces** a less reactive one: *chlorine + potassium bromide → potassium chloride + bromine*.\n- Chlorine is used to make water safe to drink and in swimming pools.\n\n**Group 0: the noble gases** (helium, neon, argon)\n- Full outer shell, so **unreactive**.\n- Uses: helium in balloons, argon in light bulbs, neon in signs."
      },
      {
        "title": "Atoms, metals and non-metals",
        "body": "**Inside the atom**:\n\n| Particle | Where | Relative mass | Charge |\n|---|---|---|---|\n| **Proton** | nucleus | 1 | +1 |\n| **Neutron** | nucleus | 1 | 0 |\n| **Electron** | shells | almost 0 (1/1840) | −1 |\n\n- **Atomic number** = number of **protons** (= number of electrons in a neutral atom).\n- **Mass number** = protons + neutrons. So **neutrons = mass number − atomic number**.\n- Example: sodium, ²³₁₁Na, has 11 protons, 11 electrons and 23 − 11 = **12 neutrons**.\n\n**Metals v non-metals**:\n\n| Metals | Non-metals |\n|---|---|\n| shiny, good conductors of heat and electricity | dull, poor conductors (except graphite) |\n| malleable and ductile | brittle when solid |\n| high melting points (except mercury) | low melting points; many are gases |\n| oxides are **basic** | oxides are **acidic** |\n| form **positive ions** by losing electrons | form **negative ions** by gaining electrons |\n\n**Transition metals** (the central block: iron, copper, zinc, nickel) are hard and dense, have **coloured compounds** (copper sulfate is blue) and are often **catalysts** (iron in making ammonia).\n\n**Why groups react alike**: reactions involve the **outer electrons**. Group 1 atoms lose their **one** outer electron to form **+1 ions** (Na⁺); Group 7 atoms gain **one** electron to form **−1 ions** (Cl⁻). Both end with a full outer shell like a noble gas."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: from atomic number to position.** Element X has atomic number 16.\n- Electron arrangement: 2, 8, **6**.\n- **6 outer electrons → Group 6**; **3 shells → Period 3**. X is **sulfur**, a non-metal.\n\n**Example 2: protons, neutrons, electrons.** Chlorine has atomic number 17 and mass number 35.\n- Protons = **17**; electrons = **17**; neutrons = 35 − 17 = **18**.\n- A chloride ion Cl⁻ has gained one electron: **18 electrons**.\n\n**Example 3: predicting a property.** Rubidium is below potassium in Group 1. Predict how it reacts with water.\n- Same group → **same type of reaction**: rubidium + water → rubidium hydroxide + hydrogen.\n- Further down → **more reactive**: it reacts even more violently than potassium.\n\n**Example 4: halogen displacement.** Chlorine water is added to potassium iodide solution.\n- Chlorine is **more reactive** than iodine, so it **displaces** it.\n- chlorine + potassium iodide → potassium chloride + iodine.\n- **Observation**: the colourless solution turns **brown** as iodine forms.\n\n**Example 5: predicting a trend.** Astatine is below iodine in Group 7. Predict: a **dark solid**, with a **higher melting point** and **less reactive** than iodine."
      },
      {
        "title": "Common mistakes",
        "body": "- **Ordering by mass.** The modern table is ordered by **atomic number**, not atomic mass.\n- **Mixing up groups and periods.** Groups go **down** (columns); periods go **across** (rows).\n- **Wrong trends.** Group 1 gets **more** reactive going down; Group 7 gets **less** reactive going down. Learn both separately.\n- **Saying the outer electron is \"weaker\".** Say it is **further from the nucleus** and **shielded** by more inner shells, so it is **less strongly attracted**.\n- **Writing chlorine as Cl in equations.** Halogens are diatomic: **Cl₂, Br₂, I₂**.\n- **Forgetting Group 0 is also called Group 8 or 18.** They are the noble gases with full outer shells."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the first **20 elements** and their electron arrangements; many questions use them.\n- When explaining a trend, give **the trend + the reason in terms of electrons**.\n- Describe observations you could **see**: fizzing, floating, melting into a ball, colour of flame, colour change of solution.\n- In \"predict\" questions, use the **pattern** in the group and say which way the property changes."
      }
    ],
    "facts": [
      {
        "name": "Group",
        "note": "Column; same number of outer electrons, similar reactions."
      },
      {
        "name": "Period",
        "note": "Row; period number = number of electron shells."
      },
      {
        "name": "Group 1 trend",
        "note": "Alkali metals get more reactive down the group."
      },
      {
        "name": "Group 7 trend",
        "note": "Halogens get less reactive down the group; a more reactive halogen displaces a less reactive one."
      },
      {
        "name": "Atomic and mass number",
        "note": "Atomic number = protons; mass number = protons + neutrons; neutrons = mass number − atomic number."
      },
      {
        "name": "Ions of Groups 1 and 7",
        "note": "Group 1 atoms lose one electron (+1 ion); Group 7 atoms gain one electron (−1 ion)."
      },
      {
        "name": "Transition metals",
        "note": "Central block; hard, dense, coloured compounds, often catalysts."
      },
      {
        "name": "Noble gases",
        "note": "Group 0; full outer shell; unreactive."
      }
    ],
    "quiz": [
      {
        "q": "An element has electron arrangement 2, 8, 3. Which group is it in?",
        "options": [
          "Group 2",
          "Group 3",
          "Group 8",
          "Group 0"
        ],
        "answer": 1,
        "why": "It has 3 outer electrons, so it is in Group 3 (aluminium)."
      },
      {
        "q": "Which is the most reactive alkali metal of these?",
        "options": [
          "Lithium",
          "Sodium",
          "Potassium",
          "All the same"
        ],
        "answer": 2,
        "why": "Reactivity increases down Group 1; potassium is lowest here."
      },
      {
        "q": "Why are noble gases unreactive?",
        "options": [
          "They have a full outer shell",
          "They are metals",
          "They are liquids",
          "They have no protons"
        ],
        "answer": 0,
        "why": "A full outer shell means they do not need to gain or lose electrons."
      },
      {
        "q": "Which mixture will react?",
        "options": [
          "Bromine + potassium chloride",
          "Iodine + potassium chloride",
          "Iodine + potassium bromide",
          "Chlorine + potassium iodide"
        ],
        "answer": 3,
        "why": "Chlorine is more reactive than iodine, so it displaces it."
      },
      {
        "q": "An atom has mass number 27 and atomic number 13. How many neutrons does it have?",
        "options": [
          "14",
          "13",
          "27",
          "40"
        ],
        "answer": 0,
        "why": "27 − 13 = 14 neutrons."
      },
      {
        "q": "Which property is typical of a non-metal?",
        "options": [
          "Shiny surface",
          "Poor conductor of electricity",
          "Malleable",
          "Forms basic oxides"
        ],
        "answer": 1,
        "why": "Most non-metals are poor conductors (graphite is an exception)."
      },
      {
        "q": "Which element is in Period 2 and Group 6?",
        "options": [
          "Sulfur",
          "Carbon",
          "Oxygen",
          "Neon"
        ],
        "answer": 2,
        "why": "Oxygen is 2, 6: two shells, six outer electrons."
      },
      {
        "q": "Chlorine water is added to potassium bromide solution. What is seen?",
        "options": [
          "No change",
          "A white precipitate",
          "Bubbles of hydrogen",
          "The solution turns orange-brown"
        ],
        "answer": 3,
        "why": "Chlorine displaces bromine, which colours the solution orange-brown."
      },
      {
        "q": "Copper sulfate solution is blue. This is typical of…",
        "options": [
          "transition metal compounds",
          "noble gases",
          "alkali metals",
          "halogens"
        ],
        "answer": 0,
        "why": "Transition metals form coloured compounds."
      },
      {
        "q": "What ion does a sodium atom form?",
        "options": [
          "Na⁻",
          "Na⁺",
          "Na²⁺",
          "Na²⁻"
        ],
        "answer": 1,
        "why": "Sodium loses its one outer electron to form a +1 ion."
      }
    ],
    "written": {
      "prompt": "Potassium (atomic number 19) is in Group 1. (a) Write its electron arrangement and state its period. (b) Describe what you would see when a small piece is added to water, and name the two products. (c) Explain why potassium is more reactive than sodium. (d) Give one safety precaution.",
      "outline": "(a) 2, 8, 8, 1; period 4 (four shells). (b) Floats, moves around quickly, fizzes, melts into a ball, lilac flame; products potassium hydroxide and hydrogen. (c) Its outer electron is further from the nucleus (more shells, more shielding), so it is lost more easily. (d) Tiny piece, safety screen/goggles, tongs, store under oil."
    },
    "cards": [
      [
        "Order of the Periodic Table?",
        "By atomic number (number of protons)."
      ],
      [
        "Colour and state of bromine at room temperature?",
        "Red-brown liquid."
      ],
      [
        "Products of sodium + water?",
        "Sodium hydroxide and hydrogen."
      ],
      [
        "Neutrons = ?",
        "Mass number − atomic number."
      ],
      [
        "Why are Group 1 metals more reactive further down?",
        "The outer electron is further from the nucleus and more shielded, so it is lost more easily."
      ],
      [
        "Why are halogens less reactive further down?",
        "The extra electron is gained less easily because the outer shell is further from the nucleus."
      ],
      [
        "Three properties of transition metals?",
        "Hard and dense, coloured compounds, used as catalysts."
      ]
    ],
    "practice": [
      {
        "prompt": "Magnesium has atomic number 12 and mass number 24. (a) State the number of protons, neutrons and electrons. (b) Write its electron arrangement. (c) State its group and period, and explain how you know.",
        "outline": "(a) 12 protons, 12 neutrons, 12 electrons (3). (b) 2, 8, 2 (1). (c) Group 2 because 2 outer electrons (1); Period 3 because 3 shells (1). Total 6."
      },
      {
        "prompt": "The table gives melting points of some halogens: fluorine −220 °C, chlorine −101 °C, bromine −7 °C, iodine 114 °C. (a) Describe the trend and state the physical state of each at 25 °C. (b) Predict the state of astatine at 25 °C. (c) A student adds bromine water to potassium chloride solution and to potassium iodide solution. Predict what happens in each, write a word equation for any reaction, and explain using reactivity. (d) Explain why chlorine is more reactive than bromine.",
        "outline": "(a) Melting point increases down the group (1); at 25 °C fluorine gas, chlorine gas, bromine liquid (25 > −7 but below its boiling point), iodine solid (2). (b) Solid (1). (c) With KCl: no reaction, bromine less reactive than chlorine (2). With KI: reaction, solution turns darker brown; bromine + potassium iodide → potassium bromide + iodine; bromine more reactive than iodine (3). (d) Chlorine's outer shell is closer to the nucleus / fewer shells, less shielding, so it attracts an extra electron more strongly (2). Max 11."
      }
    ]
  },
  {
    "id": "chemical-reactions-g9",
    "grade": 9,
    "title": "Chemical reactions and equations",
    "summary": "Writing word and balanced symbol equations, using conservation of mass, and recognising common types of reaction.",
    "sections": [
      {
        "title": "Equations and conservation of mass",
        "body": "In a **chemical reaction**, atoms are **rearranged** to make new substances. No atoms are made or destroyed, so the **total mass stays the same**: this is the **law of conservation of mass**.\n\n**Word equation**: *magnesium + oxygen → magnesium oxide*\n\n**Balancing a symbol equation**:\n\n1. Write the formulas: Mg + O₂ → MgO\n2. Count atoms: left 1 Mg, 2 O; right 1 Mg, 1 O.\n3. Put **numbers in front** (never change the small numbers in a formula): Mg + O₂ → **2**MgO, then **2**Mg + O₂ → 2MgO.\n4. Check: 2 Mg and 2 O on each side. ✓\n\n**State symbols**: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.\n\n**Mass example**: 4.8 g of magnesium reacts with 3.2 g of oxygen. Mass of magnesium oxide = 4.8 + 3.2 = **8.0 g**.\n\nIf a gas escapes from an open flask, the mass on the balance **seems** to fall, but the atoms have simply left as gas."
      },
      {
        "title": "Types of reaction",
        "body": "| Type | What happens | Example |\n|---|---|---|\n| **Combustion** | burning in oxygen | methane + oxygen → carbon dioxide + water |\n| **Oxidation** | gaining oxygen | iron + oxygen → iron oxide (rust also needs water) |\n| **Thermal decomposition** | breaking down by heat | calcium carbonate → calcium oxide + carbon dioxide |\n| **Neutralisation** | acid + base → salt + water | HCl + NaOH → NaCl + H₂O |\n| **Displacement** | a more reactive metal pushes out a less reactive one | zinc + copper sulfate → zinc sulfate + copper |\n\n**Signs of a chemical reaction**: a gas is given off (fizzing), a colour change, a precipitate forms, the temperature changes.\n\n**Exothermic** reactions give out heat (burning, neutralisation); **endothermic** reactions take it in (thermal decomposition, dissolving some salts in cold packs).\n\n**Balanced example**: CH₄ + 2O₂ → CO₂ + 2H₂O. Check: C 1 = 1; H 4 = 4; O 4 = 2 + 2. ✓"
      },
      {
        "title": "Acids, bases and salts",
        "body": "**The pH scale** runs from 0 to 14:\n- **pH below 7**: acidic (lemon juice about 2, vinegar about 3).\n- **pH 7**: neutral (pure water).\n- **pH above 7**: alkaline (soap, toothpaste, bleach).\n\n**Universal indicator** goes red in strong acid, green when neutral and purple in strong alkali. **Litmus** turns red in acid and blue in alkali.\n\n**Neutralisation**: acid + base → salt + water. A **base** is a metal oxide or hydroxide; an **alkali** is a base that dissolves in water.\n\n**Making salts**: the first part of the name comes from the metal, the second from the acid.\n\n| Acid | Salt ending | Example |\n|---|---|---|\n| hydrochloric acid | **chloride** | sodium chloride |\n| sulfuric acid | **sulfate** | copper sulfate |\n| nitric acid | **nitrate** | potassium nitrate |\n\n**Other acid reactions**:\n- acid + metal → salt + **hydrogen** (test: a lighted splint gives a **squeaky pop**).\n- acid + carbonate → salt + water + **carbon dioxide** (test: turns **limewater milky**).\n\n**Everyday neutralisation**: indigestion tablets neutralise excess stomach acid; farmers add **lime** to acidic soils; toothpaste neutralises acids made by bacteria on teeth."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: balancing.** Balance Na + Cl₂ → NaCl.\n1. Right side has 1 Cl; left has 2. Put **2** in front of NaCl: Na + Cl₂ → 2NaCl.\n2. Now 2 Na on the right. Put **2** in front of Na: **2Na + Cl₂ → 2NaCl**.\n3. Check: Na 2 = 2; Cl 2 = 2 ✓.\n\n**Example 2: a harder balance.** Fe₂O₃ + CO → Fe + CO₂.\n1. Iron: 2 on the left → **2Fe**.\n2. Oxygen: Fe₂O₃ has 3 O to remove; each CO takes one O to become CO₂, so use **3CO** and **3CO₂**.\n3. **Fe₂O₃ + 3CO → 2Fe + 3CO₂**. Check: Fe 2 = 2; C 3 = 3; O 3 + 3 = 6 and 3 × 2 = 6 ✓.\n\n**Example 3: conservation of mass in a closed flask.** 50.0 g of acid in a sealed flask with 2.0 g of marble chips. The total mass after the reaction is **52.0 g**: nothing has escaped. If the flask is **open**, the balance reads less, e.g. 51.1 g, because **0.9 g of CO₂** has escaped.\n\n**Example 4: naming the salt.** Magnesium + sulfuric acid → **magnesium sulfate + hydrogen**. Copper oxide + hydrochloric acid → **copper chloride + water**. Calcium carbonate + nitric acid → **calcium nitrate + water + carbon dioxide**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Changing formulas to balance.** Never change H₂O to H₂O₂; only change the **big numbers in front**.\n- **Forgetting diatomic gases.** Hydrogen, oxygen, nitrogen and the halogens are written **H₂, O₂, N₂, Cl₂**.\n- **Saying mass is lost when a gas forms.** The mass has **left the container**; total mass is conserved.\n- **Mixing up the gas tests.** Hydrogen: **squeaky pop**. Carbon dioxide: **limewater milky**. Oxygen: **relights a glowing splint**.\n- **Calling every base an alkali.** Only **soluble** bases are alkalis (copper oxide is a base but not an alkali).\n- **Calling melting or dissolving a chemical reaction.** These are **physical changes**: no new substance is made and they are easy to reverse."
      },
      {
        "title": "Exam tips",
        "body": "- After balancing, always **count every element on both sides** and write the check.\n- Add **state symbols** when asked: they are often worth a separate mark.\n- For \"describe a test\", give **what you do** and **what you see**.\n- When naming salts, check the acid: **hydrochloric → chloride, sulfuric → sulfate, nitric → nitrate**."
      }
    ],
    "facts": [
      {
        "name": "Conservation of mass",
        "note": "Total mass of reactants = total mass of products."
      },
      {
        "name": "Balancing rule",
        "note": "Change only the numbers in front of formulas, never the formulas themselves."
      },
      {
        "name": "Neutralisation",
        "note": "Acid + base → salt + water."
      },
      {
        "name": "Exothermic / endothermic",
        "note": "Exothermic gives out heat; endothermic takes in heat."
      },
      {
        "name": "pH scale",
        "note": "Below 7 acidic, 7 neutral, above 7 alkaline."
      },
      {
        "name": "Salt names",
        "note": "Hydrochloric acid → chlorides; sulfuric acid → sulfates; nitric acid → nitrates."
      },
      {
        "name": "Gas tests",
        "note": "Hydrogen: squeaky pop. Carbon dioxide: limewater turns milky. Oxygen: relights a glowing splint."
      },
      {
        "name": "Acid reactions",
        "note": "Acid + metal → salt + hydrogen; acid + carbonate → salt + water + carbon dioxide."
      }
    ],
    "quiz": [
      {
        "q": "Balance: H₂ + O₂ → H₂O. The numbers are…",
        "options": [
          "2, 1, 2",
          "1, 1, 1",
          "1, 2, 2",
          "2, 2, 1"
        ],
        "answer": 0,
        "why": "2H₂ + O₂ → 2H₂O: 4 H and 2 O on each side."
      },
      {
        "q": "10 g of calcium carbonate is heated and gives 5.6 g of calcium oxide. Mass of CO₂ given off?",
        "options": [
          "5.6 g",
          "15.6 g",
          "10 g",
          "4.4 g"
        ],
        "answer": 3,
        "why": "10 − 5.6 = 4.4 g."
      },
      {
        "q": "Which is a sign of a chemical reaction?",
        "options": [
          "Ice melting",
          "Sugar dissolving",
          "A gas being given off",
          "Water boiling"
        ],
        "answer": 2,
        "why": "A new gas means a new substance; the others are physical changes."
      },
      {
        "q": "Zinc + copper sulfate → zinc sulfate + copper is…",
        "options": [
          "decomposition",
          "displacement",
          "combustion",
          "neutralisation"
        ],
        "answer": 1,
        "why": "More reactive zinc displaces copper."
      },
      {
        "q": "Which gas turns limewater milky?",
        "options": [
          "Hydrogen",
          "Oxygen",
          "Carbon dioxide",
          "Nitrogen"
        ],
        "answer": 2,
        "why": "Carbon dioxide reacts with limewater to make a white solid."
      },
      {
        "q": "What salt forms when zinc reacts with sulfuric acid?",
        "options": [
          "Zinc chloride",
          "Zinc nitrate",
          "Zinc oxide",
          "Zinc sulfate"
        ],
        "answer": 3,
        "why": "Sulfuric acid makes sulfates."
      },
      {
        "q": "Balance: Na + Cl₂ → NaCl. The numbers are…",
        "options": [
          "2, 1, 2",
          "1, 1, 1",
          "1, 2, 2",
          "2, 2, 1"
        ],
        "answer": 0,
        "why": "2Na + Cl₂ → 2NaCl: 2 Na and 2 Cl on each side."
      },
      {
        "q": "A solution turns universal indicator purple. Its pH is about…",
        "options": [
          "2",
          "13",
          "7",
          "5"
        ],
        "answer": 1,
        "why": "Purple shows a strong alkali, pH about 13."
      },
      {
        "q": "Why do farmers add lime to some fields?",
        "options": [
          "To make the soil more acidic",
          "To kill insects",
          "To neutralise acidic soil",
          "To add nitrogen"
        ],
        "answer": 2,
        "why": "Lime is a base that neutralises acids in the soil."
      },
      {
        "q": "Which is a physical change, not a chemical reaction?",
        "options": [
          "Burning paper",
          "Iron rusting",
          "Baking a cake",
          "Salt dissolving in water"
        ],
        "answer": 3,
        "why": "Dissolving makes no new substance and can be reversed by evaporation."
      }
    ],
    "written": {
      "prompt": "Kavi burns 2.4 g of magnesium ribbon in a crucible and finds the product has a mass of 4.0 g. (a) Write the word equation and the balanced symbol equation with state symbols. (b) What mass of oxygen reacted? (c) Explain why the mass increased, using the idea of conservation of mass. (d) Is the reaction exothermic or endothermic? How do you know?",
      "outline": "(a) magnesium + oxygen → magnesium oxide; 2Mg(s) + O₂(g) → 2MgO(s). (b) 4.0 − 2.4 = 1.6 g of oxygen. (c) Oxygen atoms from the air combined with the magnesium; no atoms were created, the mass of the added oxygen is now in the product; total mass of reactants (2.4 + 1.6) equals mass of product 4.0 g. (d) Exothermic: it gives out heat and bright light."
    },
    "cards": [
      [
        "State symbol (aq)?",
        "Aqueous: dissolved in water."
      ],
      [
        "Products of burning methane?",
        "Carbon dioxide and water."
      ],
      [
        "Thermal decomposition of calcium carbonate gives…?",
        "Calcium oxide and carbon dioxide."
      ],
      [
        "Test for hydrogen?",
        "Lighted splint: squeaky pop."
      ],
      [
        "Acid + carbonate → ?",
        "Salt + water + carbon dioxide."
      ],
      [
        "Alkali?",
        "A base that dissolves in water."
      ],
      [
        "pH of a neutral solution?",
        "7."
      ]
    ],
    "practice": [
      {
        "prompt": "Balance these equations: (a) Ca + O₂ → CaO (b) N₂ + H₂ → NH₃ (c) Al + O₂ → Al₂O₃.",
        "outline": "(a) 2Ca + O₂ → 2CaO (b) N₂ + 3H₂ → 2NH₃ (c) 4Al + 3O₂ → 2Al₂O₃. 2 marks each (1 for partly right). Check atoms: (c) Al 4 = 4, O 6 = 6. Total 6."
      },
      {
        "prompt": "A student adds 2.5 g of calcium carbonate to 60.0 g of hydrochloric acid in an open flask on a balance. At the end the reading is 61.4 g. (a) Write the word equation and the balanced symbol equation (CaCO₃ + HCl → …). (b) Calculate the mass of carbon dioxide given off. (c) Explain why the reading fell, and how the experiment could show that mass is conserved. (d) Describe a test to show the gas is carbon dioxide. (e) Name the salt in the flask and suggest how solid crystals could be obtained.",
        "outline": "(a) calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide (1); CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ (2). (b) 62.5 − 61.4 = 1.1 g (2). (c) CO₂ escaped into the air; use a sealed flask (or balloon over the neck) and the total mass would stay 62.5 g (2). (d) Bubble through limewater; it turns milky/cloudy (2). (e) Calcium chloride (1); filter off excess solid, warm to evaporate some water, leave to crystallise (1–2). Max 12."
      }
    ]
  },
  {
    "id": "rates-g9",
    "grade": 9,
    "title": "How fast? Rates of reaction",
    "summary": "Measuring how fast a reaction goes, and using collision theory to explain the effects of temperature, concentration, surface area and catalysts.",
    "sections": [
      {
        "title": "Measuring the rate",
        "body": "The **rate of reaction** is how quickly reactants are used up or products are formed.\n\n**Ways to measure it**:\n\n- collect a **gas** in a gas syringe and record the volume every 10 seconds;\n- measure the **loss of mass** as a gas escapes from a flask on a balance;\n- time how long a **precipitate** takes to hide a cross under the flask.\n\n**Mean rate = amount of product ÷ time**.\n\n**Worked example**: marble chips and hydrochloric acid give **60 cm³** of carbon dioxide in **30 s**. Mean rate = 60 ÷ 30 = **2 cm³/s**.\n\n**Reading a graph** of volume against time:\n\n- the line is **steepest at the start** (most reactant particles);\n- it gets **less steep** as reactants are used up;\n- it becomes **flat** when the reaction stops.\n\nA steeper line means a **faster** reaction. If the same amounts of reactant are used, the final volume of gas is the same, however fast the reaction."
      },
      {
        "title": "Collision theory",
        "body": "Particles react only when they **collide** with enough energy (the **activation energy**). Anything that makes **successful collisions** more frequent increases the rate.\n\n| Factor | Effect | Why |\n|---|---|---|\n| **Higher temperature** | faster | particles move faster, collide more often and with more energy |\n| **Higher concentration** (or gas pressure) | faster | more particles in the same volume, so more collisions |\n| **Larger surface area** (powder instead of lumps) | faster | more particles exposed to collisions |\n| **Catalyst** | faster | provides a route with lower activation energy; not used up |\n\n**Everyday examples**:\n\n- Food lasts longer in a **fridge**: lower temperature slows the reactions of decay.\n- Chopped vegetables cook faster than whole ones (larger surface area).\n- **Enzymes** are biological catalysts, e.g. amylase in saliva breaks down starch.\n- Car catalytic converters change harmful gases faster."
      },
      {
        "title": "Planning a fair rates experiment",
        "body": "**Example investigation**: how does the **concentration** of hydrochloric acid affect the rate of its reaction with marble chips (calcium carbonate)?\n\n- **Independent variable** (what you change): acid concentration.\n- **Dependent variable** (what you measure): volume of CO₂ in a gas syringe every 10 s, or time to collect 50 cm³.\n- **Control variables** (kept the same): volume of acid, mass **and size** of marble chips, temperature, type of flask.\n\n**Method in outline**:\n1. Measure 50 cm³ of acid with a measuring cylinder into a conical flask.\n2. Weigh 5.0 g of marble chips.\n3. Add the chips, quickly fit the bung connected to the gas syringe and start the stopwatch.\n4. Record the volume every 10 s until it stops changing.\n5. Repeat with other concentrations; repeat each one and calculate a **mean**.\n\n**The disappearing cross**: sodium thiosulfate + hydrochloric acid makes a yellow **precipitate** of sulfur. Time how long until a cross drawn under the flask disappears. **Rate ∝ 1 ÷ time**: a shorter time means a faster reaction.\n\n**Safety**: wear **eye protection**; acids are irritants; do not breathe in the gases from the thiosulfate reaction (work in a ventilated room).\n\n**Rates in industry and daily life**: factories use **catalysts** and higher temperatures to make products quickly and save energy; flour dust and coal dust can **explode** because the fine powder has a huge surface area."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: rate at different times.** Gas collected: 0 s: 0 cm³; 10 s: 24 cm³; 20 s: 40 cm³; 30 s: 48 cm³.\n- 0–10 s: 24 ÷ 10 = **2.4 cm³/s**.\n- 10–20 s: (40 − 24) ÷ 10 = **1.6 cm³/s**.\n- 20–30 s: (48 − 40) ÷ 10 = **0.8 cm³/s**.\n- The rate **falls** because acid particles are used up, so there are fewer collisions.\n\n**Example 2: rate from mass loss.** A flask loses **1.2 g** of CO₂ in **4 minutes**. Mean rate = 1.2 ÷ 4 = **0.3 g/min**.\n\n**Example 3: disappearing cross.** At 20 °C the cross disappears after **80 s**; at 40 °C after **20 s**.\n- Relative rate = 1 ÷ time: 1/80 = **0.0125 s⁻¹** and 1/20 = **0.05 s⁻¹**.\n- The reaction at 40 °C is 0.05 ÷ 0.0125 = **4 times faster**.\n\n**Example 4: sketching graphs.** The same reaction is repeated with **powdered** marble (same mass).\n- The new curve is **steeper at the start** (larger surface area).\n- It levels off **sooner**.\n- It reaches the **same final volume**, because the amounts of reactants are the same.\n\n**Example 5: catalyst evidence.** 1 g of manganese(IV) oxide speeds up the decomposition of hydrogen peroxide. After filtering and drying, **1 g** is still there: a catalyst is **not used up**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying particles collide \"more\" without saying \"more often\" or \"with more energy\".** Say **more frequent** collisions, and for temperature also **more collisions with energy above the activation energy**.\n- **Saying a catalyst gives particles more energy.** It provides a different route with **lower activation energy**.\n- **Thinking a faster reaction makes more product.** It makes the same amount **sooner**; the final amount depends on the reactants.\n- **Saying \"bigger pieces have a bigger surface area\".** For the same mass, **smaller** pieces (powder) have a **larger** surface area.\n- **Mixing up time and rate.** A **longer time** means a **slower** rate.\n- **Reading the rate from the height of the graph.** The rate is the **gradient** (steepness), not how high the line is."
      },
      {
        "title": "Exam tips",
        "body": "- Use the full collision-theory chain: **factor → more frequent / more energetic collisions → more successful collisions per second → faster rate**.\n- When asked to sketch a new curve, keep the **same final value** unless the amount of reactant changes.\n- In planning answers, name the **three kinds of variable** and say how you would make the test **fair** and **reliable** (repeats, mean)."
      }
    ],
    "facts": [
      {
        "name": "Mean rate",
        "note": "Amount of product formed ÷ time taken (e.g. cm³/s)."
      },
      {
        "name": "Collision theory",
        "note": "Particles must collide with at least the activation energy to react."
      },
      {
        "name": "Factors",
        "note": "Temperature, concentration (or pressure), surface area and catalysts change the rate."
      },
      {
        "name": "Catalyst",
        "note": "Speeds up a reaction by lowering the activation energy; not used up."
      },
      {
        "name": "Activation energy",
        "note": "The minimum energy particles need when they collide for a reaction to happen."
      },
      {
        "name": "Rate from time",
        "note": "Relative rate = 1 ÷ time taken; shorter time means faster reaction."
      },
      {
        "name": "Gradient",
        "note": "On a product–time graph, the rate is the steepness (gradient) of the line."
      },
      {
        "name": "Enzyme",
        "note": "A biological catalyst; a protein that speeds up reactions in living things."
      }
    ],
    "quiz": [
      {
        "q": "A reaction makes 90 cm³ of gas in 45 s. Mean rate?",
        "options": [
          "0.5 cm³/s",
          "2 cm³/s",
          "45 cm³/s",
          "135 cm³/s"
        ],
        "answer": 1,
        "why": "90 ÷ 45 = 2 cm³/s."
      },
      {
        "q": "Why does powdered marble react faster than lumps?",
        "options": [
          "Larger surface area",
          "Higher temperature",
          "It is a catalyst",
          "Less concentrated acid"
        ],
        "answer": 0,
        "why": "More particles are exposed to collisions."
      },
      {
        "q": "A catalyst works by…",
        "options": [
          "being used up",
          "raising the temperature",
          "adding more reactant",
          "lowering the activation energy"
        ],
        "answer": 3,
        "why": "It provides a route needing less energy."
      },
      {
        "q": "On a volume–time graph, where is the reaction fastest?",
        "options": [
          "At the end",
          "Where the line is flat",
          "At the start",
          "Halfway, always"
        ],
        "answer": 2,
        "why": "The line is steepest at the start, when most reactant is present."
      },
      {
        "q": "The cross disappears in 50 s. The relative rate (1 ÷ time) is…",
        "options": [
          "0.02 s⁻¹",
          "50 s⁻¹",
          "0.5 s⁻¹",
          "2 s⁻¹"
        ],
        "answer": 0,
        "why": "1 ÷ 50 = 0.02."
      },
      {
        "q": "Powder and lumps of the same mass of marble react with the same acid. Compared with lumps, the powder gives…",
        "options": [
          "more gas in total",
          "the same total volume of gas, faster",
          "less gas in total",
          "no gas"
        ],
        "answer": 1,
        "why": "Surface area changes the rate, not the amount of product."
      },
      {
        "q": "Why does raising the temperature speed up a reaction?",
        "options": [
          "It lowers the activation energy",
          "It adds more particles",
          "Particles collide more often and with more energy",
          "It makes the particles bigger"
        ],
        "answer": 2,
        "why": "Faster particles collide more often and more collisions succeed."
      },
      {
        "q": "A flask loses 2.4 g of gas in 6 minutes. The mean rate is…",
        "options": [
          "14.4 g/min",
          "2.5 g/min",
          "0.25 g/min",
          "0.4 g/min"
        ],
        "answer": 3,
        "why": "2.4 ÷ 6 = 0.4 g/min."
      },
      {
        "q": "In an experiment on acid concentration, which is a control variable?",
        "options": [
          "Temperature of the acid",
          "Acid concentration",
          "Volume of gas made",
          "Time taken"
        ],
        "answer": 0,
        "why": "Temperature must stay the same so only concentration changes."
      },
      {
        "q": "Why can fine flour dust explode in a mill?",
        "options": [
          "Flour is a catalyst",
          "The dust has a huge surface area",
          "Flour has a high activation energy",
          "Dust is very cold"
        ],
        "answer": 1,
        "why": "A huge surface area allows extremely fast burning."
      }
    ],
    "written": {
      "prompt": "Priya reacts magnesium ribbon with hydrochloric acid and records the hydrogen: 0 s: 0 cm³; 20 s: 30 cm³; 40 s: 48 cm³; 60 s: 56 cm³; 80 s: 60 cm³; 100 s: 60 cm³. (a) Calculate the mean rate over the first 20 s and from 20 s to 40 s. (b) Explain why the rate decreases. (c) When did the reaction stop? (d) Predict and explain the effect of using warmer acid.",
      "outline": "(a) 30 ÷ 20 = 1.5 cm³/s; (48 − 30) ÷ 20 = 0.9 cm³/s. (b) Reactants are used up, so there are fewer particles to collide and fewer successful collisions per second. (c) Between 60 s and 80 s / by 80 s, when the volume stopped increasing at 60 cm³. (d) Faster rate (steeper curve), same final volume if amounts are unchanged; particles move faster, collide more often and more collisions have enough energy."
    },
    "cards": [
      [
        "Activation energy?",
        "The minimum energy particles need to react when they collide."
      ],
      [
        "Why does a fridge slow food decay?",
        "Lower temperature slows the reactions."
      ],
      [
        "Biological catalysts are called…?",
        "Enzymes."
      ],
      [
        "Four factors that change the rate?",
        "Temperature, concentration (or pressure), surface area, catalyst."
      ],
      [
        "Does a catalyst get used up?",
        "No: the same mass is left at the end."
      ],
      [
        "Rate from a graph?",
        "The gradient: steeper = faster."
      ],
      [
        "Independent variable?",
        "The one you change on purpose."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State four factors that affect the rate of a reaction. (b) For one of them, explain its effect using collision theory.",
        "outline": "(a) Temperature, concentration (or pressure), surface area/particle size, catalyst (4). (b) e.g. higher concentration → more particles in the same volume → more frequent collisions → more successful collisions per second → faster (3). Total 7."
      },
      {
        "prompt": "Lina times how long it takes for a cross to disappear when sodium thiosulfate reacts with acid at different temperatures: 20 °C: 96 s; 30 °C: 48 s; 40 °C: 25 s; 50 °C: 12 s. (a) Calculate the relative rate (1 ÷ time) at each temperature, to 3 decimal places. (b) Describe the pattern, using numbers. (c) Explain the pattern using collision theory and activation energy. (d) State two variables she must keep constant. (e) Suggest one reason why the 40 °C result does not exactly fit the pattern, and how she could improve reliability.",
        "outline": "(a) 0.010, 0.021, 0.040, 0.083 s⁻¹ (2; 1 if one error). (b) Rate roughly doubles for every 10 °C rise (e.g. 0.010 → 0.021) (2). (c) Particles have more kinetic energy, move faster, collide more often; a greater proportion of collisions have energy ≥ activation energy, so more successful collisions per second (3). (d) Volume and concentration of thiosulfate and of acid, same cross/flask, same observer (2). (e) Temperature fell during the reaction / reaction time judged by eye / timing error (1); repeat each and take the mean, use a water bath (1). Max 11."
      }
    ]
  },
  {
    "id": "materials-g9",
    "grade": 9,
    "title": "Materials: polymers, ceramics and composites",
    "summary": "The structure, properties and uses of polymers, ceramics and composites, and how to choose and dispose of materials responsibly.",
    "sections": [
      {
        "title": "Polymers and ceramics",
        "body": "**Polymers** are very long molecules made by joining many small molecules called **monomers**: *many ethene molecules → poly(ethene)*.\n\n- **Properties**: light, waterproof, easy to shape, electrical **insulators**, do not rust.\n- **Uses**: bags and bottles (poly(ethene)), water pipes (PVC), rope and clothing (nylon, polyester).\n- **Thermosoftening** polymers melt when heated and can be remoulded; **thermosetting** polymers stay hard (pan handles, plug sockets).\n- **Problem**: most are **not biodegradable**; they last for hundreds of years in landfills and the sea.\n\n**Ceramics** are made by heating clay or sand to high temperatures: pottery, bricks, tiles, porcelain and **glass**.\n\n- **Properties**: hard, high melting point, resistant to chemicals, good **heat and electrical insulators**, but **brittle** (they shatter).\n- **Uses**: sinks and toilets, floor tiles, electrical insulators on power lines, oven dishes."
      },
      {
        "title": "Composites and choosing materials",
        "body": "A **composite** combines two or more materials to get better properties than either alone: usually a **reinforcement** held in a **matrix**.\n\n| Composite | Made of | Useful property |\n|---|---|---|\n| **Reinforced concrete** | steel rods in concrete | strong when squashed **and** stretched |\n| **Fibreglass** | glass fibres in resin | light, strong, waterproof (boats) |\n| **Carbon fibre** | carbon fibres in resin | very strong and light (bicycles, aircraft) |\n| **Plywood** | thin wood layers glued at angles | strong in all directions |\n\n**Choosing a material**: think of **properties** (strength, density, cost, corrosion, insulation) and **impact** (energy to make it, recycling).\n\n**Example**: a fishing boat in Mauritius is often made of **fibreglass**: it does not rot or rust in salt water and is light. Houses are built of **reinforced concrete** to stand up to cyclones.\n\n**Disposal**: reduce, reuse, recycle. Since 2021 Mauritius has banned many single-use plastic items such as straws and cutlery."
      },
      {
        "title": "Metals, alloys and corrosion",
        "body": "Polymers, ceramics and composites are compared with the most common engineering material: **metals**.\n\n- Metals are strong, **malleable** (can be hammered into shape), **ductile** (can be drawn into wires) and good **conductors**.\n- An **alloy** is a mixture of a metal with other elements. Alloys are usually **harder** than pure metals, because different-sized atoms stop the layers sliding.\n\n| Alloy | Made from | Use |\n|---|---|---|\n| **Steel** | iron + a little carbon | buildings, cars, reinforcing rods |\n| **Stainless steel** | iron + chromium + nickel | sinks, cutlery, surgical tools |\n| **Brass** | copper + zinc | taps, door handles, musical instruments |\n| **Duralumin** | aluminium + copper | aircraft parts (light and strong) |\n\n**Corrosion**: iron **rusts** when it meets **both water and oxygen**. Salty sea air, as on the coast of Mauritius, makes rusting faster. Ways to prevent it:\n- a **barrier**: paint, oil, grease or plastic coating;\n- **galvanising**: coating with zinc (corrugated iron roofs);\n- using **stainless steel** or **aluminium**, which forms a protective oxide layer.\n\n**Comparing material families**:\n\n| | Metals | Polymers | Ceramics | Composites |\n|---|---|---|---|---|\n| Density | high | low | medium | low to medium |\n| Conduct electricity? | yes | no | no | depends |\n| Brittle? | no | no | **yes** | usually not |\n| Corrode / rot? | many rust | no | no | little |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: choosing from data.** A material is needed for a lightweight bicycle frame.\n\n| Material | Density (g/cm³) | Strength (relative) | Cost |\n|---|---|---|---|\n| Steel | 7.8 | high | low |\n| Aluminium alloy | 2.7 | medium | medium |\n| Carbon fibre | 1.6 | very high | high |\n\nFor a **racing** bike, **carbon fibre**: lowest density and highest strength, cost is less important. For a cheap everyday bike, **steel**: strong and cheap, though heavy.\n\n**Example 2: density check.** A 40 cm³ sample has mass 108 g. Density = 108 ÷ 40 = **2.7 g/cm³**, matching **aluminium**.\n\n**Example 3: explaining a use.** Why are electrical cables made of copper wire covered in PVC?\n- **Copper**: very good **conductor**, **ductile** (easily drawn into wire).\n- **PVC**: **insulator**, flexible and waterproof, so it prevents shocks.\n\n**Example 4: explaining a composite.** Why is reinforced concrete better than concrete alone for a building that must withstand cyclones?\n- Concrete is strong when **squashed** (compression) but cracks when **stretched** (tension).\n- **Steel** rods are strong in **tension**.\n- Together the composite resists both forces."
      },
      {
        "title": "Common mistakes",
        "body": "- **Calling an alloy a compound.** An alloy is a **mixture**; the elements are not chemically bonded in fixed amounts.\n- **Saying \"ceramics are weak\".** They are **hard** and strong when squashed but **brittle**: they shatter when hit or bent.\n- **Saying all plastics melt.** **Thermosetting** polymers do not soften when heated.\n- **Forgetting that rusting needs both water and oxygen.** Remove either one and iron does not rust.\n- **Choosing a material with one reason.** Give **several properties** linked to the use, and consider **cost** and **environmental impact**.\n- **Confusing biodegradable and recyclable.** Biodegradable: broken down by microorganisms. Recyclable: can be collected and made into new products."
      },
      {
        "title": "Exam tips",
        "body": "- In \"suggest a material\" questions, use the pattern **property → why it matters for this use**.\n- Read data tables carefully and **quote figures** (e.g. \"density 1.6 g/cm³, the lowest\").\n- For environmental questions mention **raw materials, energy to make, life span and disposal** (landfill, burning, recycling)."
      }
    ],
    "facts": [
      {
        "name": "Polymer",
        "note": "Long chain molecule made by joining many monomers."
      },
      {
        "name": "Ceramic",
        "note": "Hard, heat-resistant, insulating but brittle material made by heating clay or sand."
      },
      {
        "name": "Composite",
        "note": "A reinforcement in a matrix, combining the best properties of both."
      },
      {
        "name": "Thermosoftening vs thermosetting",
        "note": "Thermosoftening melts and can be remoulded; thermosetting stays hard when heated."
      },
      {
        "name": "Alloy",
        "note": "A mixture of a metal with other elements; usually harder than the pure metal (e.g. steel, brass)."
      },
      {
        "name": "Rusting",
        "note": "Iron reacting with water and oxygen; prevented by paint, oil, galvanising or using stainless steel."
      },
      {
        "name": "Galvanising",
        "note": "Coating iron or steel with zinc to stop rusting."
      },
      {
        "name": "Biodegradable",
        "note": "Can be broken down by microorganisms; most plastics are not."
      }
    ],
    "quiz": [
      {
        "q": "Which is a composite?",
        "options": [
          "Glass",
          "Poly(ethene)",
          "Copper",
          "Reinforced concrete"
        ],
        "answer": 3,
        "why": "It combines steel rods and concrete."
      },
      {
        "q": "A main disadvantage of ceramics is that they are…",
        "options": [
          "brittle",
          "good conductors",
          "low melting",
          "soft"
        ],
        "answer": 0,
        "why": "Ceramics shatter when hit."
      },
      {
        "q": "Poly(ethene) is made from many molecules of…",
        "options": [
          "methane",
          "glucose",
          "ethene",
          "ethanol"
        ],
        "answer": 2,
        "why": "Ethene monomers join to form poly(ethene)."
      },
      {
        "q": "Why is fibreglass good for boats?",
        "options": [
          "It conducts heat",
          "It is light and does not rot or rust",
          "It is very heavy",
          "It dissolves in water"
        ],
        "answer": 1,
        "why": "Light, strong and unaffected by salt water."
      },
      {
        "q": "Brass is an alloy of…",
        "options": [
          "iron and carbon",
          "aluminium and copper",
          "copper and zinc",
          "iron and chromium"
        ],
        "answer": 2,
        "why": "Brass is copper mixed with zinc."
      },
      {
        "q": "What two things does iron need to rust?",
        "options": [
          "Salt and heat",
          "Light and air",
          "Carbon dioxide and water",
          "Water and oxygen"
        ],
        "answer": 3,
        "why": "Without either water or oxygen, iron does not rust."
      },
      {
        "q": "Why are alloys usually harder than pure metals?",
        "options": [
          "Different-sized atoms stop the layers sliding",
          "They contain more electrons",
          "They are compounds",
          "They are always heated"
        ],
        "answer": 0,
        "why": "The different atoms disrupt the regular layers."
      },
      {
        "q": "A sample of mass 156 g has a volume of 20 cm³. Its density is…",
        "options": [
          "3 120 g/cm³",
          "7.8 g/cm³",
          "0.13 g/cm³",
          "176 g/cm³"
        ],
        "answer": 1,
        "why": "156 ÷ 20 = 7.8 g/cm³ (iron or steel)."
      },
      {
        "q": "Which material would shatter if a hammer hit it?",
        "options": [
          "Steel",
          "Rubber",
          "A ceramic tile",
          "Nylon"
        ],
        "answer": 2,
        "why": "Ceramics are brittle."
      },
      {
        "q": "Galvanising means coating iron with…",
        "options": [
          "paint",
          "plastic",
          "copper",
          "zinc"
        ],
        "answer": 3,
        "why": "A zinc coating protects the iron from rusting."
      }
    ],
    "written": {
      "prompt": "A company wants to make outdoor benches for the waterfront in Port Louis. It is comparing hardwood, steel and recycled plastic. (a) Give one advantage and one disadvantage of each. (b) Recommend one material and justify it using at least three properties. (c) Explain one environmental benefit of using recycled plastic.",
      "outline": "(a) Wood: natural, looks good / can rot, termites, needs varnish. Steel: very strong / rusts in salty air, gets hot in sun, needs paint. Recycled plastic: does not rot or rust, light, needs little maintenance / may soften or fade in strong sun, can look less natural. (b) Sensible choice justified with three properties (corrosion resistance, strength, maintenance, cost, heat). (c) Keeps plastic waste out of landfill and the sea; less new raw material and energy used."
    },
    "cards": [
      [
        "Monomer?",
        "A small molecule that joins with others to make a polymer."
      ],
      [
        "Two composites?",
        "Reinforced concrete, fibreglass (also carbon fibre, plywood)."
      ],
      [
        "Main weakness of ceramics?",
        "Brittle."
      ],
      [
        "Steel is iron plus…?",
        "A little carbon."
      ],
      [
        "Thermosetting polymer?",
        "Stays hard when heated; cannot be remelted (e.g. plug sockets)."
      ],
      [
        "Ways to stop rust?",
        "Paint, oil/grease, plastic coating, galvanising, stainless steel."
      ],
      [
        "Why copper for wires?",
        "Excellent conductor and ductile."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Give two properties of ceramics and one use that depends on each. (b) State one disadvantage of ceramics. (c) Explain what a composite material is, with an example.",
        "outline": "(a) e.g. hard/resists scratching → floor tiles; high melting point/heat-resistant → oven dishes; electrical insulator → insulators on power lines; resists chemicals → sinks/toilets (2 × 2). (b) Brittle/shatters (1). (c) Two or more materials combined to give better properties (1); example such as reinforced concrete/fibreglass (1). Total 7."
      },
      {
        "prompt": "A boat builder in Mahébourg must choose between steel, wood and fibreglass for a small fishing boat. (a) For each, give one advantage and one disadvantage in this use. (b) Recommend a material, using at least three properties. (c) A steel anchor chain rusts. Explain why it rusts faster in the sea than on land, and suggest two ways to protect it. (d) Explain one environmental problem with disposing of old fibreglass boats.",
        "outline": "(a) Steel: strong/cheap but heavy and rusts in salt water; wood: renewable, easy to repair but can rot, needs maintenance, absorbs water; fibreglass: light, strong, waterproof, does not rot or rust but harder to recycle/more costly to repair (up to 6). (b) Fibreglass: low density so floats well and uses less fuel; does not corrode/rot; strong; can be moulded to shape (3). (c) Water and oxygen are always present; salt speeds up rusting (2); galvanise, paint/coat, grease, use stainless steel (2). (d) Not biodegradable, cannot easily be recycled, ends in landfill, burning releases harmful fumes/dust (1–2). Max 14."
      }
    ]
  },
  {
    "id": "energy",
    "grade": 9,
    "title": "Energy: stores, transfers and resources",
    "summary": "Energy stores and transfers, conservation of energy, efficiency and renewable energy in Mauritius.",
    "sections": [
      {
        "title": "Stores and transfers",
        "body": "Energy is measured in **joules (J)**; 1 kilojoule (kJ) = 1 000 J. It is held in **stores**:\n\n| Store | Example |\n|---|---|\n| **Kinetic** | a moving bus, wind |\n| **Gravitational potential** | water held behind a dam, a coconut high in a tree |\n| **Chemical** | food, fuel, batteries |\n| **Elastic** | a stretched catapult or spring |\n| **Thermal** (internal) | a hot cup of tea |\n| **Nuclear** | the nucleus of uranium atoms; the Sun |\n\nEnergy is **transferred** between stores by **heating**, by **forces doing work**, by **electricity**, and by **light and sound** (waves).\n\n**Examples of transfers**:\n- A torch: **chemical** (battery) → electrical → **light** (useful) + **thermal** (wasted).\n- A falling coconut: **gravitational potential** → **kinetic** (→ thermal and sound when it lands).\n- A cyclist braking: **kinetic** → **thermal** in the brakes.\n\n**Conservation of energy:** energy cannot be created or destroyed, only transferred. Some energy is always wasted, usually as heat, which spreads out into the surroundings (it is **dissipated**).\n\n**Efficiency = useful energy out ÷ total energy in × 100%**. A bulb that turns 20 J of every 100 J into light is 20% efficient. No device can be more than 100 % efficient.\n\n**Sankey diagrams** show energy transfers as arrows whose **width** is proportional to the amount of energy: the useful arrow goes straight on, the wasted arrow bends away.\n\n**Heat transfer**: thermal energy moves by **conduction** (through solids, especially metals), **convection** (in liquids and gases, as warm fluid rises) and **radiation** (infrared, needs no medium). Insulation (wool, trapped air, double glazing) slows these transfers."
      },
      {
        "title": "Energy resources",
        "body": "**Non-renewable**: coal, oil, natural gas (fossil fuels) and nuclear fuel. Fossil fuels will run out and release carbon dioxide when burned, which adds to climate change. They are reliable and produce a lot of energy on demand.\n\n**Renewable**: solar, wind, hydro, biomass, waves, tides and geothermal. They will not run out and release little or no carbon dioxide while working, but many depend on the weather or the season.\n\n| Resource | Advantage | Disadvantage |\n|---|---|---|\n| **Solar** | free sunlight, good in a sunny climate | no output at night; needs land or roof space |\n| **Wind** | no fuel cost | depends on wind; noise and visual impact |\n| **Hydroelectric** | can be switched on quickly | needs rivers and dams; floods land |\n| **Biomass (bagasse)** | uses waste from sugar cane | only available in the crop season; needs land |\n| **Fossil fuels** | reliable, on demand | pollution, CO₂, must be imported by Mauritius |\n\nMauritius uses **bagasse** (the fibre left after crushing sugar cane) as biomass in power stations, as well as **solar farms**, **wind farms** and **hydroelectric** stations. Much of its electricity still comes from imported coal and oil, and the country aims to increase its share of renewable energy.\n\n**Generating electricity**: in most power stations, a fuel heats water into **steam**, which turns a **turbine**, which turns a **generator**. Wind and hydro turn the turbine directly; **solar cells** turn light straight into electricity.\n\nSaving energy at home: switch off lights, use LED bulbs, use a solar water heater."
      },
      {
        "title": "Power and paying for electricity",
        "body": "**Power** is how fast energy is transferred, measured in **watts (W)**: 1 W = 1 J per second.\n\n**Power = energy ÷ time**, so **energy = power × time** (E = P × t, with E in J, P in W, t in s).\n\nFor electricity bills, energy is measured in **kilowatt-hours (kWh)**: energy (kWh) = power (kW) × time (h). One kWh is called one **unit**.\n\n**Cost = number of units × price per unit.** (Prices change, so questions will always give you a price.)\n\n**Example**: a 2 kW water heater used for 3 hours uses 2 × 3 = **6 kWh**. At a price of Rs 5 per unit (an example price), cost = 6 × 5 = **Rs 30**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: efficiency.** An electric motor is given **500 J** and lifts a load, giving **350 J** of useful gravitational potential energy.\n- Efficiency = 350 ÷ 500 × 100 = **70 %**.\n- Wasted energy = 500 − 350 = **150 J** (as heat and sound).\n\n**Example 2: energy from power.** A 60 W lamp is on for 5 minutes. Time = 5 × 60 = 300 s. Energy = 60 × 300 = **18 000 J** (18 kJ).\n\n**Example 3: cost.** A 1.5 kW iron is used for 40 minutes each day for 30 days.\n- Time = 40 ÷ 60 = 2/3 h per day; total = 30 × 2/3 = **20 h**.\n- Energy = 1.5 × 20 = **30 kWh**.\n- At an example price of Rs 6 per unit: 30 × 6 = **Rs 180**.\n\n**Example 4: comparing bulbs.** An old filament bulb (60 W) and an LED (8 W) give the same light. In 1 000 hours the filament uses 0.06 × 1 000 = **60 kWh**; the LED uses 0.008 × 1 000 = **8 kWh**. The LED saves **52 kWh**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Saying energy is \"used up\" or \"lost\".** It is **transferred** to less useful stores, usually as heat spread out in the surroundings.\n- **Forgetting to convert units.** For joules use **watts and seconds**; for bills use **kilowatts and hours**.\n- **Giving an efficiency above 100 %.** Check you divided **useful** by **total**, not the other way round.\n- **Calling electricity a store.** Electricity is a way of **transferring** energy.\n- **Saying renewable resources cause no pollution at all.** Making and building them has some impact; they produce little CO₂ **while running**.\n- **Confusing power and energy.** Power is the **rate**: how many joules **per second**."
      },
      {
        "title": "Exam tips",
        "body": "- Write the formula, substitute with units, then give the answer with its **unit** (J, W, kWh, %).\n- In discussion questions on energy resources, balance **advantages and disadvantages** and end with a **justified conclusion**; link to Mauritius (imported fuel, sunshine, cane industry, cyclones and land space)."
      }
    ],
    "facts": [
      {
        "name": "Conservation of energy",
        "note": "Energy cannot be created or destroyed, only transferred."
      },
      {
        "name": "Efficiency",
        "note": "Useful energy out ÷ total energy in × 100%."
      },
      {
        "name": "Bagasse",
        "note": "Sugar cane fibre burned to make electricity in Mauritius: a renewable biomass fuel."
      },
      {
        "name": "Power",
        "note": "Rate of energy transfer: P = E ÷ t; unit watt (W) = 1 J/s."
      },
      {
        "name": "Kilowatt-hour",
        "note": "Energy (kWh) = power (kW) × time (h); cost = units × price per unit."
      },
      {
        "name": "Heat transfer",
        "note": "Conduction (solids), convection (liquids and gases), radiation (infrared, no medium needed)."
      },
      {
        "name": "Renewable resource",
        "note": "One that will not run out: solar, wind, hydro, biomass, waves, tides, geothermal."
      }
    ],
    "quiz": [
      {
        "q": "What is the unit of energy?",
        "options": [
          "watt",
          "newton",
          "joule",
          "volt"
        ],
        "answer": 2,
        "why": "Energy is measured in joules."
      },
      {
        "q": "A motor uses 200 J and gives 150 J of useful energy. Efficiency?",
        "options": [
          "50%",
          "75%",
          "133%",
          "25%"
        ],
        "answer": 1,
        "why": "150 ÷ 200 × 100 = 75%."
      },
      {
        "q": "Which is renewable?",
        "options": [
          "Coal",
          "Oil",
          "Bagasse",
          "Natural gas"
        ],
        "answer": 2,
        "why": "Bagasse comes from sugar cane, which can be grown again."
      },
      {
        "q": "A ball held high has energy in its:",
        "options": [
          "kinetic store",
          "gravitational potential store",
          "nuclear store",
          "elastic store"
        ],
        "answer": 1,
        "why": "Height gives gravitational potential energy."
      },
      {
        "q": "A 100 W lamp is on for 10 s. How much energy does it transfer?",
        "options": [
          "1 000 J",
          "10 J",
          "110 J",
          "0.1 J"
        ],
        "answer": 0,
        "why": "E = P × t = 100 × 10 = 1 000 J."
      },
      {
        "q": "A 3 kW heater is used for 2 hours. How many kWh?",
        "options": [
          "1.5 kWh",
          "6 kWh",
          "5 kWh",
          "6 000 kWh"
        ],
        "answer": 1,
        "why": "3 kW × 2 h = 6 kWh."
      },
      {
        "q": "Which transfer happens in a falling coconut?",
        "options": [
          "Kinetic → chemical",
          "Thermal → nuclear",
          "Gravitational potential → kinetic",
          "Elastic → chemical"
        ],
        "answer": 2,
        "why": "As it falls, height is lost and speed is gained."
      },
      {
        "q": "Heat travels through a metal spoon mainly by…",
        "options": [
          "convection",
          "radiation",
          "evaporation",
          "conduction"
        ],
        "answer": 3,
        "why": "Conduction is heat transfer through solids."
      },
      {
        "q": "Which is a disadvantage of solar power?",
        "options": [
          "It produces no electricity at night",
          "It releases lots of CO₂",
          "The fuel must be imported",
          "It will run out soon"
        ],
        "answer": 0,
        "why": "Solar cells need light."
      },
      {
        "q": "In a power station, steam is used to turn the…",
        "options": [
          "solar cell",
          "turbine",
          "battery",
          "transformer only"
        ],
        "answer": 1,
        "why": "Steam turns the turbine, which turns the generator."
      }
    ],
    "written": {
      "prompt": "Should Mauritius use more renewable energy? Give two advantages and two disadvantages of renewable sources for the island, and your conclusion.",
      "outline": "Advantages: no fuel imports, less carbon dioxide, plenty of sun/wind, bagasse from sugar industry. Disadvantages: weather-dependent, land use, cost of setup, storage, cyclone risk to wind turbines. Reasoned conclusion."
    },
    "cards": [
      [
        "Name four energy stores",
        "Kinetic, gravitational potential, chemical, thermal (also elastic, nuclear)."
      ],
      [
        "What is bagasse?",
        "Sugar cane fibre, burned to make electricity."
      ],
      [
        "Formula for efficiency",
        "Useful energy out ÷ total energy in × 100%."
      ],
      [
        "Power formula?",
        "P = E ÷ t (watts = joules ÷ seconds)."
      ],
      [
        "1 kWh is…?",
        "The energy used by a 1 kW appliance in 1 hour (one unit)."
      ],
      [
        "Three ways heat travels?",
        "Conduction, convection, radiation."
      ],
      [
        "Sankey diagram?",
        "Arrow diagram; arrow width shows the amount of energy."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Name the main energy transfer in: (i) a battery-powered torch, (ii) a car braking to a stop. (b) A kettle is given 2 000 J and 1 800 J heats the water. Calculate its efficiency and the energy wasted.",
        "outline": "(a)(i) chemical → (electrical) → light and thermal (1–2); (ii) kinetic → thermal (in brakes) (and sound) (1–2). (b) 1 800 ÷ 2 000 × 100 = 90 % (2); 200 J wasted (1). Total 7."
      },
      {
        "prompt": "A family in Rose-Hill uses a 2.5 kW electric water heater for 1.5 hours every day. (a) Calculate the energy used per day in kWh and in joules. (b) Using an example price of Rs 7 per unit, calculate the cost for a 30-day month. (c) They replace it with a solar water heater and keep a 0.5 kW electric backup that runs 1 hour a day. Calculate the monthly saving at the same price. (d) Discuss whether more Mauritian homes should use solar water heaters, giving advantages and disadvantages.",
        "outline": "(a) 2.5 × 1.5 = 3.75 kWh (2); 3.75 × 3 600 000 = 13 500 000 J (1.35 × 10⁷ J) (2). (b) 3.75 × 30 = 112.5 kWh; × 7 = Rs 787.50 (2). (c) Backup: 0.5 × 1 × 30 = 15 kWh → Rs 105; saving = 787.50 − 105 = Rs 682.50 (2). (d) Advantages: free sunlight, lower bills, less fossil fuel imported, less CO₂; disadvantages: installation cost, less hot water on cloudy days/winter, roof space, cyclone damage risk; justified conclusion (3–4). Max 14."
      }
    ]
  },
  {
    "id": "electricity-g9",
    "grade": 9,
    "title": "Current, voltage and resistance",
    "summary": "Measuring current and voltage, using V = I × R, and working out values in series and parallel circuits.",
    "sections": [
      {
        "title": "Current, voltage and resistance",
        "body": "- **Current (I)** is the flow of charge, measured in **amperes (A)** with an **ammeter** placed **in series**.\n- **Voltage (V)** (potential difference) is the energy push given to the charge, measured in **volts (V)** with a **voltmeter** placed **in parallel** across a component.\n- **Resistance (R)** is how hard it is for current to flow, measured in **ohms (Ω)**.\n\n**Ohm's law**: **V = I × R**, so I = V ÷ R and R = V ÷ I.\n\n**Worked examples**:\n\n- A lamp has 12 V across it and 2 A through it. R = 12 ÷ 2 = **6 Ω**.\n- A 3 Ω resistor with 1.5 A: V = 1.5 × 3 = **4.5 V**.\n\nFor a fixed resistor at constant temperature, current is **directly proportional** to voltage: the I–V graph is a straight line through the origin. A filament lamp's graph curves, because its resistance rises as it gets hotter.\n\n**Power**: P = V × I. A 230 V kettle drawing 8 A uses 230 × 8 = **1 840 W**."
      },
      {
        "title": "Series and parallel circuits",
        "body": "| | **Series** | **Parallel** |\n|---|---|---|\n| Current | the **same** everywhere | **splits** between branches; branch currents add up to the total |\n| Voltage | **shared** between components | the **same** across each branch |\n| Resistance | **adds up**: R = R₁ + R₂ | total is **less** than the smallest branch |\n| One lamp breaks | all go out | others stay on |\n\n**Series example**: a 12 V battery with resistors of 2 Ω and 4 Ω in series.\n- Total R = 2 + 4 = 6 Ω.\n- I = 12 ÷ 6 = **2 A** (through both).\n- V across 2 Ω = 2 × 2 = **4 V**; across 4 Ω = 2 × 4 = **8 V**; 4 + 8 = 12 V ✓.\n\n**Parallel example**: a 6 V battery with a 3 Ω and a 6 Ω resistor in parallel.\n- Each has 6 V. I₁ = 6 ÷ 3 = **2 A**; I₂ = 6 ÷ 6 = **1 A**; total = **3 A**.\n\nHouse wiring is in **parallel**, so each appliance gets the full 230 V and can be switched on its own."
      },
      {
        "title": "Charge, symbols and electrical safety",
        "body": "**Charge and current**: current is the rate of flow of **charge**, measured in **coulombs (C)**.\n\n**Charge = current × time**: **Q = I × t** (C = A × s). A current of 2 A for 30 s moves 2 × 30 = **60 C**.\n\nIn metal wires the moving charges are **electrons**, which flow from − to +. By convention, **conventional current** is drawn from **+ to −**.\n\n**Circuit symbols to know**: cell, battery, open and closed switch, lamp, fixed resistor, **variable resistor**, ammeter (A in a circle), voltmeter (V in a circle), fuse, diode, **LDR** (light-dependent resistor) and **thermistor**.\n\n- An **LDR**'s resistance **falls** as light gets **brighter** (used in automatic street lights).\n- A **thermistor**'s resistance **falls** as it gets **hotter** (used in thermostats and fire alarms).\n- A **diode** lets current flow in **one direction** only.\n\n**Mains safety** (in Mauritius the mains supply is about **230 V**):\n- **Live wire** (brown) carries the high voltage; **neutral** (blue) completes the circuit; **earth** (green and yellow) is a safety wire.\n- A **fuse** is a thin wire in the live line that **melts** if the current is too large, breaking the circuit.\n- The **earth wire** connects a metal case to the ground: if a fault makes the case live, a large current flows to earth and blows the fuse.\n- A **circuit breaker** does the same job as a fuse but can be **reset**.\n- Never touch switches with wet hands, and do not overload multi-plug adaptors.\n\n**Choosing a fuse**: work out the normal current with **I = P ÷ V**, then choose the fuse rating **just above** it (common ratings 3 A, 5 A, 13 A)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Ohm's law rearranged.** A 24 Ω heater has a current of 0.5 A. V = I × R = 0.5 × 24 = **12 V**.\n\n**Example 2: series circuit with three resistors.** A 9 V battery with 1 Ω, 2 Ω and 6 Ω in series.\n- Total R = 1 + 2 + 6 = **9 Ω**.\n- I = 9 ÷ 9 = **1 A**.\n- Voltages: 1 V, 2 V and 6 V; total 1 + 2 + 6 = 9 V ✓.\n\n**Example 3: parallel circuit.** A 12 V supply with a 4 Ω and a 12 Ω resistor in parallel.\n- I₁ = 12 ÷ 4 = **3 A**; I₂ = 12 ÷ 12 = **1 A**; total = **4 A**.\n- Total resistance = V ÷ I = 12 ÷ 4 = **3 Ω**, which is less than the smallest (4 Ω) ✓.\n\n**Example 4: choosing a fuse.** Fuses come in 3 A, 5 A and 13 A.\n- A 2 300 W kettle on 230 V: I = 2 300 ÷ 230 = **10 A**. The next rating above is **13 A**.\n- A 460 W television: I = 460 ÷ 230 = **2 A**. Choose **3 A**. (A 13 A fuse would let a dangerous fault current flow without melting.)\n\n**Example 5: charge.** A phone charger supplies 1.5 A for 2 hours. t = 2 × 3 600 = 7 200 s; Q = 1.5 × 7 200 = **10 800 C**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Putting the voltmeter in series.** Voltmeters go **in parallel**, across the component; ammeters go **in series**.\n- **Thinking current is \"used up\" by a lamp.** In a series circuit the current is the **same** everywhere; it is **energy** that is transferred.\n- **Adding resistances in parallel.** In parallel the total resistance is **less than** the smallest branch.\n- **Forgetting to change minutes or hours into seconds** in Q = I × t and E = P × t.\n- **Choosing a fuse below the normal current.** It must be **just above** the normal working current.\n- **Mixing up the wires.** Brown = **live**, blue = **neutral**, green/yellow = **earth**."
      },
      {
        "title": "Exam tips",
        "body": "- Use a **formula triangle** or write the formula and rearrange it before substituting.\n- In circuit calculations, **check** your answer: series voltages add up to the supply; parallel currents add up to the total.\n- Draw circuit diagrams with a **ruler**, straight wires, no gaps and correct symbols.\n- For safety questions explain **how** the device works (fuse melts → circuit broken → no current) not just its name."
      }
    ],
    "facts": [
      {
        "name": "Ohm's law",
        "note": "V = I × R (volts = amperes × ohms)."
      },
      {
        "name": "Meters",
        "note": "Ammeter in series; voltmeter in parallel."
      },
      {
        "name": "Series rules",
        "note": "Same current; voltages add up to the supply; R total = R₁ + R₂."
      },
      {
        "name": "Parallel rules",
        "note": "Same voltage across each branch; branch currents add up to the total."
      },
      {
        "name": "Charge",
        "note": "Q = I × t; charge in coulombs (C), current in amps (A), time in seconds (s)."
      },
      {
        "name": "LDR and thermistor",
        "note": "LDR resistance falls in brighter light; thermistor resistance falls as temperature rises."
      },
      {
        "name": "Fuse",
        "note": "Thin wire in the live line that melts if the current is too large; rating just above the normal current."
      },
      {
        "name": "Mains wiring colours",
        "note": "Live brown, neutral blue, earth green and yellow."
      }
    ],
    "quiz": [
      {
        "q": "A 9 V supply drives 3 A through a resistor. Its resistance is…",
        "options": [
          "27 Ω",
          "6 Ω",
          "0.33 Ω",
          "3 Ω"
        ],
        "answer": 3,
        "why": "R = V ÷ I = 9 ÷ 3 = 3 Ω."
      },
      {
        "q": "Resistors of 5 Ω and 7 Ω in series have a total resistance of…",
        "options": [
          "12 Ω",
          "2 Ω",
          "35 Ω",
          "less than 5 Ω"
        ],
        "answer": 0,
        "why": "In series, resistances add: 5 + 7 = 12 Ω."
      },
      {
        "q": "How is a voltmeter connected?",
        "options": [
          "In series",
          "In parallel across the component",
          "Anywhere in the circuit",
          "Only next to the battery"
        ],
        "answer": 1,
        "why": "It compares energy on each side of the component."
      },
      {
        "q": "In a parallel circuit, branch currents are 0.5 A and 1.5 A. The total current is…",
        "options": [
          "0.5 A",
          "1 A",
          "2 A",
          "0.75 A"
        ],
        "answer": 2,
        "why": "Branch currents add: 0.5 + 1.5 = 2 A."
      },
      {
        "q": "A current of 3 A flows for 20 s. How much charge flows?",
        "options": [
          "6.7 C",
          "23 C",
          "60 C",
          "0.15 C"
        ],
        "answer": 2,
        "why": "Q = I × t = 3 × 20 = 60 C."
      },
      {
        "q": "What happens to an LDR's resistance in bright light?",
        "options": [
          "It rises",
          "It stays the same",
          "It becomes infinite",
          "It falls"
        ],
        "answer": 3,
        "why": "More light means lower resistance in an LDR."
      },
      {
        "q": "Which wire is brown in a mains plug?",
        "options": [
          "Live",
          "Neutral",
          "Earth",
          "None"
        ],
        "answer": 0,
        "why": "The live wire is brown."
      },
      {
        "q": "A 6 Ω and a 3 Ω resistor are in parallel on 6 V. The total current is…",
        "options": [
          "1 A",
          "3 A",
          "0.67 A",
          "9 A"
        ],
        "answer": 1,
        "why": "6 ÷ 6 = 1 A and 6 ÷ 3 = 2 A; total 3 A."
      },
      {
        "q": "A 460 W appliance runs on 230 V. What is the normal current?",
        "options": [
          "0.5 A",
          "690 A",
          "2 A",
          "4 A"
        ],
        "answer": 2,
        "why": "I = P ÷ V = 460 ÷ 230 = 2 A."
      },
      {
        "q": "What is the job of the earth wire?",
        "options": [
          "To carry the normal current",
          "To switch the appliance on",
          "To make the appliance more efficient",
          "To carry current safely to ground if a metal case becomes live"
        ],
        "answer": 3,
        "why": "A large current flows to earth and the fuse blows."
      }
    ],
    "written": {
      "prompt": "A 12 V battery is connected in series with a 4 Ω resistor and an 8 Ω resistor. (a) Draw the circuit with an ammeter measuring the current and a voltmeter across the 8 Ω resistor. (b) Calculate the total resistance and the current. (c) Calculate the voltage across each resistor and check that they add up. (d) The resistors are then connected in parallel to the same battery. Calculate the current in each branch and the total current.",
      "outline": "(a) Correct symbols; ammeter in series; voltmeter in parallel across 8 Ω. (b) R = 4 + 8 = 12 Ω; I = 12 ÷ 12 = 1 A. (c) 1 × 4 = 4 V; 1 × 8 = 8 V; 4 + 8 = 12 V ✓. (d) 12 ÷ 4 = 3 A; 12 ÷ 8 = 1.5 A; total 4.5 A. Units throughout."
    },
    "cards": [
      [
        "Unit of resistance?",
        "The ohm (Ω)."
      ],
      [
        "V = I × R: find I when V = 10 V, R = 5 Ω",
        "I = 2 A."
      ],
      [
        "Why is house wiring in parallel?",
        "Each appliance gets full voltage and can be switched separately."
      ],
      [
        "Power formula?",
        "P = V × I."
      ],
      [
        "Q = ?",
        "Q = I × t (charge = current × time)."
      ],
      [
        "Thermistor?",
        "A resistor whose resistance falls as temperature rises."
      ],
      [
        "Live wire colour?",
        "Brown."
      ],
      [
        "How does a fuse protect?",
        "It melts if the current is too large, breaking the circuit."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) A torch lamp has 6 V across it and 0.3 A through it. Calculate its resistance. (b) Calculate the power of the lamp. (c) How much charge passes through it in 1 minute?",
        "outline": "(a) R = V ÷ I = 6 ÷ 0.3 = 20 Ω (2). (b) P = V × I = 6 × 0.3 = 1.8 W (2). (c) Q = I × t = 0.3 × 60 = 18 C (2). Total 6."
      },
      {
        "prompt": "A 12 V battery is connected to a 6 Ω resistor in series with two 12 Ω resistors that are in parallel with each other. (a) Calculate the combined resistance of the two parallel resistors (two equal resistors in parallel have half the resistance of one). (b) Calculate the total resistance and the current from the battery. (c) Calculate the voltage across the 6 Ω resistor and across the parallel pair. (d) Calculate the current in each 12 Ω resistor. (e) A thermistor replaces the 6 Ω resistor. Explain what happens to the current as the room gets hotter.",
        "outline": "(a) 12 ÷ 2 = 6 Ω (1). (b) 6 + 6 = 12 Ω (1); I = 12 ÷ 12 = 1 A (1). (c) 6 Ω: V = 1 × 6 = 6 V; parallel pair: 1 × 6 = 6 V; check 6 + 6 = 12 V (2). (d) 6 ÷ 12 = 0.5 A each; 0.5 + 0.5 = 1 A ✓ (2). (e) Thermistor resistance falls as temperature rises (1), so total resistance falls and current increases (1). Max 9."
      }
    ]
  },
  {
    "id": "waves-g9",
    "grade": 9,
    "title": "Waves and the electromagnetic spectrum",
    "summary": "Describing waves by amplitude, wavelength and frequency, using v = f × λ, and the uses and dangers of each part of the electromagnetic spectrum.",
    "sections": [
      {
        "title": "Describing waves",
        "body": "A **wave** transfers **energy** from place to place without transferring matter.\n\n- **Transverse** waves: vibrations are at **right angles** to the direction of travel (water ripples, light, all electromagnetic waves).\n- **Longitudinal** waves: vibrations are **along** the direction of travel, with compressions and rarefactions (**sound**).\n\n**Key terms**:\n\n- **Amplitude**: the maximum height from the middle (rest) position; bigger amplitude = more energy (louder sound, taller wave).\n- **Wavelength (λ)**: distance from one crest to the next, in metres.\n- **Frequency (f)**: number of waves per second, in **hertz (Hz)**.\n\n**Wave equation**: **speed = frequency × wavelength**, **v = f × λ**.\n\n**Worked examples**:\n\n- Waves on a lagoon: f = 0.5 Hz, λ = 4 m. v = 0.5 × 4 = **2 m/s**.\n- Sound in air at 340 m/s with f = 170 Hz: λ = 340 ÷ 170 = **2 m**.\n\nSound needs a medium (it cannot travel through a vacuum); light can travel through space."
      },
      {
        "title": "The electromagnetic spectrum",
        "body": "All **electromagnetic (EM) waves** are transverse and travel at the same speed in a vacuum: **300 000 000 m/s** (3 × 10⁸ m/s). From **longest wavelength / lowest frequency** to **shortest / highest**:\n\n| Wave | Use | Danger |\n|---|---|---|\n| **Radio** | radio, TV, communication | very low risk |\n| **Microwaves** | cooking, mobile phones, satellites | heating of body tissue |\n| **Infrared** | remote controls, heaters, thermal cameras | burns |\n| **Visible light** | seeing, optical fibres, photography | very bright light can damage eyes |\n| **Ultraviolet** | killing germs, security marks | sunburn, skin cancer, eye damage |\n| **X-rays** | images of bones, airport scanners | damage to cells, cancer |\n| **Gamma rays** | killing cancer cells, sterilising equipment | damage to cells, cancer |\n\n**Memory aid**: *Raging Martians Invaded Venus Using X-ray Guns*.\n\nHigher frequency means **more energy** and more danger. With a high UV index in Mauritius, especially in summer, use sunscreen, a hat and shade around midday."
      },
      {
        "title": "Reflection, refraction and sound",
        "body": "**Reflection**: when a wave hits a surface it bounces back.\n- **Law of reflection**: **angle of incidence = angle of reflection**, both measured from the **normal** (a line at 90° to the surface).\n- A flat mirror gives an image that is the same size, upright, laterally inverted (left and right swapped) and as far behind the mirror as the object is in front.\n\n**Refraction**: a wave **changes speed and direction** when it passes into a different medium at an angle.\n- Light going from air into glass or water **slows down** and bends **towards the normal**.\n- Going from water into air it **speeds up** and bends **away from the normal**. That is why a lagoon looks **shallower** than it really is, and a straw in a glass looks bent.\n- Along the normal (at 90°) the wave slows but does **not** change direction.\n- White light is split into a **spectrum** (red, orange, yellow, green, blue, indigo, violet) by a prism: **dispersion**. Raindrops do this to make a rainbow.\n\n**Sound**:\n- Made by **vibrating** objects; needs a medium.\n- **Pitch** depends on **frequency** (higher frequency → higher pitch). Humans hear about **20 Hz to 20 000 Hz**. Above that is **ultrasound**, used in pregnancy scans and by bats.\n- **Loudness** depends on **amplitude**.\n- Sound travels fastest in **solids**, slower in liquids and slowest in gases (about **340 m/s** in air, about 1 500 m/s in sea water).\n- An **echo** is reflected sound. Distance = speed × time ÷ 2 (the sound goes there **and back**)."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: wave equation rearranged.** A sound has wavelength 0.5 m in air (v = 340 m/s). Frequency f = v ÷ λ = 340 ÷ 0.5 = **680 Hz**.\n\n**Example 2: counting waves.** 12 waves pass a buoy in the lagoon in 4 s, and the distance between crests is 1.5 m.\n- f = 12 ÷ 4 = **3 Hz**.\n- v = f × λ = 3 × 1.5 = **4.5 m/s**.\n\n**Example 3: echo sounding.** A fishing boat sends an ultrasound pulse down; the echo returns after **0.4 s**. Speed in sea water = 1 500 m/s.\n- Distance there and back = 1 500 × 0.4 = 600 m.\n- Depth = 600 ÷ 2 = **300 m**.\n\n**Example 4: thunder and lightning.** You hear thunder **3 s** after seeing the flash. Light arrives almost instantly, so distance ≈ 340 × 3 = **1 020 m** (about 1 km).\n\n**Example 5: EM wave wavelength.** A microwave oven uses waves of frequency 2 500 000 000 Hz (2.5 × 10⁹ Hz). λ = 3 × 10⁸ ÷ 2.5 × 10⁹ = **0.12 m** (12 cm)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Measuring angles from the surface.** Always measure from the **normal**.\n- **Thinking amplitude is crest to trough.** Amplitude is from the **middle line** to a crest: **half** of crest-to-trough height.\n- **Forgetting to halve echo distances.** The sound travels **there and back**.\n- **Saying sound travels through space.** Sound needs **particles**; space is a vacuum.\n- **Saying higher frequency EM waves travel faster.** All EM waves travel at the **same speed** in a vacuum; higher frequency means **shorter wavelength**.\n- **Unit slips.** Convert km to m, MHz to Hz (1 MHz = 1 000 000 Hz) before using v = f × λ."
      },
      {
        "title": "Exam tips",
        "body": "- Learn the **order of the EM spectrum** and one **use** and one **danger** for each.\n- Draw ray diagrams with a **ruler**, arrows on rays, and a dashed **normal**.\n- For \"explain why the pool looks shallow\", use the words **refraction**, **speeds up**, **bends away from the normal**, and **the brain assumes light travels in straight lines**."
      }
    ],
    "facts": [
      {
        "name": "Wave equation",
        "note": "v = f × λ (speed = frequency × wavelength)."
      },
      {
        "name": "Transverse vs longitudinal",
        "note": "Transverse: vibrations at right angles (light). Longitudinal: vibrations along the direction (sound)."
      },
      {
        "name": "EM spectrum order",
        "note": "Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma (increasing frequency and energy)."
      },
      {
        "name": "Speed of EM waves",
        "note": "3 × 10⁸ m/s in a vacuum, the same for all of them."
      },
      {
        "name": "Law of reflection",
        "note": "Angle of incidence = angle of reflection, measured from the normal."
      },
      {
        "name": "Refraction",
        "note": "Change of speed and direction when a wave enters a new medium at an angle; into a denser medium, light bends towards the normal."
      },
      {
        "name": "Echo",
        "note": "Reflected sound; distance = speed × time ÷ 2."
      },
      {
        "name": "Hearing range",
        "note": "About 20 Hz to 20 000 Hz; above 20 000 Hz is ultrasound."
      }
    ],
    "quiz": [
      {
        "q": "A wave has frequency 5 Hz and wavelength 3 m. Its speed is…",
        "options": [
          "15 m/s",
          "8 m/s",
          "1.67 m/s",
          "0.6 m/s"
        ],
        "answer": 0,
        "why": "v = f × λ = 5 × 3 = 15 m/s."
      },
      {
        "q": "Which EM wave has the highest frequency?",
        "options": [
          "Radio",
          "Visible light",
          "Ultraviolet",
          "Gamma rays"
        ],
        "answer": 3,
        "why": "Gamma rays are at the high-frequency end of the spectrum."
      },
      {
        "q": "Sound is a … wave.",
        "options": [
          "transverse",
          "electromagnetic",
          "longitudinal",
          "gamma"
        ],
        "answer": 2,
        "why": "Sound vibrations move along the direction of travel."
      },
      {
        "q": "Which EM wave is used in TV remote controls?",
        "options": [
          "X-rays",
          "Infrared",
          "Gamma rays",
          "Ultraviolet"
        ],
        "answer": 1,
        "why": "Remote controls send pulses of infrared."
      },
      {
        "q": "The angle of incidence on a mirror is 35°. The angle of reflection is…",
        "options": [
          "35°",
          "55°",
          "70°",
          "145°"
        ],
        "answer": 0,
        "why": "Angle of incidence equals angle of reflection."
      },
      {
        "q": "Light passes from air into water at an angle. It…",
        "options": [
          "speeds up and bends away from the normal",
          "slows down and bends towards the normal",
          "does not change",
          "is all reflected"
        ],
        "answer": 1,
        "why": "Water is denser, so light slows and bends towards the normal."
      },
      {
        "q": "An echo from a cliff returns after 2 s. Sound travels at 340 m/s. How far away is the cliff?",
        "options": [
          "680 m",
          "170 m",
          "340 m",
          "1 360 m"
        ],
        "answer": 2,
        "why": "340 × 2 = 680 m there and back; ÷ 2 = 340 m."
      },
      {
        "q": "Which property of a sound wave decides its pitch?",
        "options": [
          "Amplitude",
          "Speed",
          "Medium",
          "Frequency"
        ],
        "answer": 3,
        "why": "Higher frequency gives a higher pitch."
      },
      {
        "q": "In which material does sound travel fastest?",
        "options": [
          "Steel",
          "Air",
          "Water",
          "A vacuum"
        ],
        "answer": 0,
        "why": "Particles in solids are closest together; sound cannot travel in a vacuum at all."
      },
      {
        "q": "Sound of frequency 40 000 Hz is called…",
        "options": [
          "infrasound",
          "ultrasound",
          "ultraviolet",
          "microwave"
        ],
        "answer": 1,
        "why": "Above about 20 000 Hz is ultrasound, too high for humans to hear."
      }
    ],
    "written": {
      "prompt": "(a) A radio station broadcasts at a frequency of 100 000 000 Hz (100 MHz). Radio waves travel at 300 000 000 m/s. Calculate the wavelength. (b) Explain two differences between sound waves and radio waves. (c) Name the EM wave used to see broken bones, explain why it is useful and give one precaution taken by hospital staff.",
      "outline": "(a) λ = v ÷ f = 300 000 000 ÷ 100 000 000 = 3 m. (b) Sound is longitudinal, radio transverse; sound needs a medium, radio can travel through a vacuum; sound is much slower (about 340 m/s in air vs 3 × 10⁸ m/s). (c) X-rays: they pass through soft tissue but are absorbed by bone, giving a shadow image. Precaution: staff stand behind a lead screen or leave the room; lead aprons; limit exposure."
    },
    "cards": [
      [
        "Unit of frequency?",
        "Hertz (Hz)."
      ],
      [
        "Amplitude?",
        "Maximum distance from the rest position."
      ],
      [
        "EM wave between infrared and ultraviolet?",
        "Visible light."
      ],
      [
        "The normal?",
        "A line drawn at 90° to the surface where the ray hits."
      ],
      [
        "Why does a lagoon look shallower than it is?",
        "Light refracts away from the normal as it leaves the water."
      ],
      [
        "Echo depth formula?",
        "Depth = speed × time ÷ 2."
      ],
      [
        "What decides loudness?",
        "Amplitude."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) State the difference between transverse and longitudinal waves, giving one example of each. (b) A wave has frequency 4 Hz and wavelength 2.5 m. Calculate its speed.",
        "outline": "(a) Transverse: vibrations at right angles to direction of travel, e.g. light/water ripples (2); longitudinal: vibrations along the direction of travel, e.g. sound (2). (b) v = 4 × 2.5 = 10 m/s (2). Total 6."
      },
      {
        "prompt": "A research boat near Mauritius uses sonar. (a) Explain why ultrasound, not audible sound, is used. (b) The echo from the sea bed returns after 1.6 s; sound travels at 1 500 m/s in sea water. Calculate the depth. (c) The frequency of the ultrasound is 50 000 Hz. Calculate its wavelength in sea water in cm. (d) Explain why the same signal would have a different wavelength in air but the same frequency. (e) Describe and explain what happens to a ray of light as it passes from the air into the sea at an angle, and why a diver looking up sees the boat in a slightly wrong position.",
        "outline": "(a) Ultrasound is above human hearing so does not disturb people/gives sharper echoes/short wavelength gives detail (1). (b) 1 500 × 1.6 = 2 400 m; ÷ 2 = 1 200 m (2). (c) λ = 1 500 ÷ 50 000 = 0.03 m = 3 cm (2). (d) Frequency is set by the source; speed is lower in air (about 340 m/s), so λ = v ÷ f is smaller (2). (e) Light slows and bends towards the normal entering water (2); the eye/brain assumes light travels in straight lines, so the boat appears higher/in a different place than it really is (1). Max 10."
      }
    ]
  },
  {
    "id": "revision-g9-science",
    "grade": 9,
    "title": "End of lower secondary revision",
    "summary": "Linking the key ideas of biology, chemistry and physics from Grades 7 to 9, and practising calculations and exam answers.",
    "sections": [
      {
        "title": "Key ideas across the sciences",
        "body": "**Biology**\n\n- Cells: nucleus, cytoplasm, membrane; plant cells also have a wall, chloroplasts and a vacuole.\n- **Photosynthesis**: carbon dioxide + water → glucose + oxygen (light, chlorophyll).\n- **Respiration**: glucose + oxygen → carbon dioxide + water (+ energy).\n- Genes and DNA; reflexes; transport in plants; food chains and cycles.\n\n**Chemistry**\n\n- Particles: solids, liquids, gases; atoms (protons, neutrons, electrons).\n- The Periodic Table: groups and periods; Groups 1, 7, 0.\n- Balanced equations, conservation of mass; acids and bases (pH 7 neutral).\n- Rates and collision theory; materials.\n\n**Physics**\n\n- Forces, speed = distance ÷ time; energy stores and transfers.\n- Electricity: V = I × R, series and parallel.\n- Waves: v = f × λ; the EM spectrum."
      },
      {
        "title": "Calculations and exam technique",
        "body": "**Formula toolkit**:\n\n| Quantity | Formula | Units |\n|---|---|---|\n| Speed | distance ÷ time | m/s |\n| Density | mass ÷ volume | g/cm³ |\n| Ohm's law | V = I × R | V, A, Ω |\n| Wave speed | v = f × λ | m/s, Hz, m |\n| Rate of reaction | amount ÷ time | cm³/s |\n| Efficiency | useful output ÷ total input × 100 | % |\n\n**Mixed examples**:\n\n- Metro Express travels 13 km in 20 minutes: 13 000 m ÷ 1 200 s ≈ **10.8 m/s**.\n- A block of mass 54 g has volume 20 cm³: density = 54 ÷ 20 = **2.7 g/cm³** (aluminium).\n- A motor uses 200 J and gives 150 J of useful kinetic energy: efficiency = 150 ÷ 200 × 100 = **75 %**.\n\n**Exam technique**:\n\n- Read the **command word**: *state* (short fact), *describe* (what happens), *explain* (why, using science), *calculate* (show working and units).\n- In calculations write the **formula**, **substitute**, give the **answer with units**.\n- For a 4-mark answer, make four separate points."
      },
      {
        "title": "Practical skills and data",
        "body": "**Variables**: **independent** (what you change), **dependent** (what you measure), **control** (kept the same so the test is **fair**).\n\n**Accuracy, precision and reliability**:\n- **Accurate**: close to the true value.\n- **Precise**: repeat readings are close to each other.\n- **Repeatable / reliable**: you get similar results when you repeat; take **at least three repeats** and calculate a **mean**, leaving out obvious **anomalies**.\n\n**Tables and graphs**:\n- Put the **independent variable in the first column** and on the **x-axis**.\n- Headings include **units**: Time / s, Volume / cm³.\n- Use a **line graph** when both variables are continuous; a **bar chart** for categories.\n- Draw a **smooth curve or straight line of best fit**, not dot-to-dot.\n\n**Describing a graph**: give the **trend** (\"as temperature increases, the rate increases\"), quote **numbers** from the graph, and mention any change in pattern (e.g. \"levels off after 60 s\").\n\n**Hazards and safety**: acids and alkalis (goggles), heating (tie back hair, use tongs), electricity (dry hands, low voltage), glass (handle carefully).\n\n**Link map of big ideas**:\n\n| Idea | Where it appears |\n|---|---|\n| **Particles** | states of matter, diffusion, rates, pressure |\n| **Energy** | food chains, reactions (exo/endothermic), circuits, waves |\n| **Cells and DNA** | genetics, nervous system, plant transport |\n| **Conservation** | mass in reactions, energy in transfers |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: mean and anomaly.** Times for a ruler drop: 0.22 s, 0.21 s, 0.35 s, 0.23 s.\n- 0.35 s is an **anomaly** (far from the others), so leave it out.\n- Mean = (0.22 + 0.21 + 0.23) ÷ 3 = 0.66 ÷ 3 = **0.22 s**.\n\n**Example 2: genetics.** Brown eyes (B) are dominant to blue (b). Bb × bb: offspring Bb, Bb, bb, bb → **50 % blue-eyed**.\n\n**Example 3: chemistry.** Balance Mg + HCl → MgCl₂ + H₂: **Mg + 2HCl → MgCl₂ + H₂**. Check: Mg 1 = 1; H 2 = 2; Cl 2 = 2 ✓. Test the gas: **squeaky pop**.\n\n**Example 4: physics, two steps.** A 230 V heater draws 5 A for 2 minutes.\n- Power = 230 × 5 = **1 150 W**.\n- Energy = 1 150 × 120 = **138 000 J** (138 kJ).\n\n**Example 5: density with rearranging.** A piece of wood has density 0.6 g/cm³ and volume 50 cm³. Mass = density × volume = 0.6 × 50 = **30 g**. Since 0.6 < 1.0 g/cm³ (water), it **floats**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Missing units** in answers and table headings: a number without a unit often loses a mark.\n- **Rounding too early** in a two-step calculation; keep full figures until the end.\n- **Describing instead of explaining.** \"The rate goes up\" describes; \"because particles collide more often\" explains.\n- **Vague words** such as \"it\" or \"the stuff\"; name the substance, organ or particle.\n- **Confusing similar terms**: respiration/breathing, mass/weight, current/voltage, xylem/phloem, gene/allele.\n- **Ignoring the number of marks.** A 3-mark question needs **three** separate points."
      },
      {
        "title": "Exam tips",
        "body": "- **Plan your time**: about one minute per mark; leave time to check.\n- Highlight the **command word** and the **key data** in the question.\n- For long answers, write in **short clear sentences** using scientific words.\n- Revise actively: make **flashcards**, draw **mind maps** linking topics, and do **past-style questions** under timed conditions."
      }
    ],
    "facts": [
      {
        "name": "Photosynthesis",
        "note": "Carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll."
      },
      {
        "name": "Density",
        "note": "Density = mass ÷ volume."
      },
      {
        "name": "Efficiency",
        "note": "Useful energy output ÷ total energy input × 100 %."
      },
      {
        "name": "Command words",
        "note": "State, describe, explain, calculate each ask for a different kind of answer."
      },
      {
        "name": "Fair test",
        "note": "Change only the independent variable; keep all control variables the same."
      },
      {
        "name": "Mean",
        "note": "Add the repeat readings (leaving out anomalies) and divide by how many there are."
      },
      {
        "name": "Wave and electricity formulas",
        "note": "v = f × λ; V = I × R; P = V × I; Q = I × t; E = P × t."
      },
      {
        "name": "Graph rules",
        "note": "Independent variable on the x-axis; labels with units; smooth line of best fit."
      }
    ],
    "quiz": [
      {
        "q": "A stone has mass 75 g and volume 25 cm³. Its density is…",
        "options": [
          "3 g/cm³",
          "50 g/cm³",
          "100 g/cm³",
          "0.33 g/cm³"
        ],
        "answer": 0,
        "why": "75 ÷ 25 = 3 g/cm³."
      },
      {
        "q": "Which gas do plants give out in photosynthesis?",
        "options": [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Hydrogen"
        ],
        "answer": 1,
        "why": "Photosynthesis produces glucose and oxygen."
      },
      {
        "q": "A lamp is given 400 J and produces 80 J of light. Efficiency?",
        "options": [
          "80 %",
          "5 %",
          "20 %",
          "320 %"
        ],
        "answer": 2,
        "why": "80 ÷ 400 × 100 = 20 %."
      },
      {
        "q": "A solution has pH 3. It is…",
        "options": [
          "neutral",
          "a strong alkali",
          "a weak alkali",
          "acidic"
        ],
        "answer": 3,
        "why": "pH below 7 is acidic."
      },
      {
        "q": "Readings 4.1 s, 4.3 s, 6.9 s, 4.2 s. Which is the anomaly?",
        "options": [
          "4.1 s",
          "4.3 s",
          "6.9 s",
          "4.2 s"
        ],
        "answer": 2,
        "why": "6.9 s is far from the others."
      },
      {
        "q": "In an investigation, the variable you measure is the…",
        "options": [
          "independent variable",
          "control variable",
          "anomaly",
          "dependent variable"
        ],
        "answer": 3,
        "why": "The dependent variable depends on what you change."
      },
      {
        "q": "A 12 V lamp has a current of 2 A. Its power is…",
        "options": [
          "24 W",
          "6 W",
          "14 W",
          "0.17 W"
        ],
        "answer": 0,
        "why": "P = V × I = 12 × 2 = 24 W."
      },
      {
        "q": "Which is the correct table heading?",
        "options": [
          "Time (seconds taken by me)",
          "Time / s",
          "Time",
          "s"
        ],
        "answer": 1,
        "why": "A clear quantity with its unit."
      },
      {
        "q": "A wave has speed 20 m/s and frequency 4 Hz. Its wavelength is…",
        "options": [
          "80 m",
          "0.2 m",
          "5 m",
          "24 m"
        ],
        "answer": 2,
        "why": "λ = v ÷ f = 20 ÷ 4 = 5 m."
      },
      {
        "q": "Which word pair is matched correctly?",
        "options": [
          "Xylem – sugar",
          "Phloem – water",
          "Gene – a whole chromosome",
          "Alkali – soluble base"
        ],
        "answer": 3,
        "why": "An alkali is a base that dissolves in water."
      }
    ],
    "written": {
      "prompt": "Answer all parts, showing working. (a) A cyclist rides 18 km in 1.5 hours. Calculate the average speed in km/h. (b) A heater on a 230 V supply has a resistance of 46 Ω. Calculate the current. (c) Explain why a plant left in a dark cupboard for several days stops growing. (d) Explain, using particles, why sugar dissolves faster in hot tea than in cold water.",
      "outline": "(a) 18 ÷ 1.5 = 12 km/h. (b) I = V ÷ R = 230 ÷ 46 = 5 A. (c) No light, so no photosynthesis; no glucose made; the plant uses up its stores in respiration and cannot make new material for growth. (d) In hot tea the particles have more energy and move faster, so water particles collide with the sugar more often and with more energy, breaking it up and spreading it faster."
    },
    "cards": [
      [
        "Word equation for respiration?",
        "Glucose + oxygen → carbon dioxide + water (+ energy)."
      ],
      [
        "Three steps for a calculation?",
        "Formula, substitute, answer with units."
      ],
      [
        "'Explain' asks you to…?",
        "Give reasons using science, not just describe."
      ],
      [
        "Independent variable goes on which axis?",
        "The x-axis."
      ],
      [
        "Anomaly?",
        "A result that does not fit the pattern; leave it out of the mean."
      ],
      [
        "Describe vs explain?",
        "Describe = what happens; explain = why, using science."
      ],
      [
        "Accurate vs precise?",
        "Accurate: close to the true value. Precise: repeats close together."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write the word equations for photosynthesis and for respiration. (b) State one way the two processes are linked in an ecosystem. (c) Calculate the density of a 90 g stone with a volume of 30 cm³ and say whether it floats in water.",
        "outline": "(a) carbon dioxide + water → glucose + oxygen (light, chlorophyll) (1); glucose + oxygen → carbon dioxide + water (+ energy) (1). (b) Products of one are reactants of the other / photosynthesis removes CO₂ and respiration returns it (1). (c) 90 ÷ 30 = 3 g/cm³ (2); sinks, because 3 > 1 g/cm³ (1). Total 6."
      },
      {
        "prompt": "A student investigates how the length of a wire affects its resistance. Results: 20 cm: 1.0 Ω; 40 cm: 2.1 Ω; 60 cm: 2.9 Ω; 80 cm: 4.0 Ω; 100 cm: 5.0 Ω. (a) Name the independent, dependent and two control variables. (b) Describe the relationship, using the data. (c) Predict the resistance of a 50 cm wire. (d) For the 100 cm wire, calculate the current when connected to 1.5 V, and the power. (e) Explain why the wire might heat up and how this could affect the results, and suggest an improvement.",
        "outline": "(a) Independent: length; dependent: resistance; control: thickness/diameter, material, temperature, same voltage (any two) (3). (b) Resistance increases as length increases; directly proportional (doubling length doubles resistance, e.g. 20 → 40 cm: 1.0 → 2.1 Ω, about 0.05 Ω per cm) (2). (c) About 2.5 Ω (1). (d) I = 1.5 ÷ 5.0 = 0.3 A (2); P = 1.5 × 0.3 = 0.45 W (1). (e) Current heats the wire; resistance of a metal rises with temperature, so readings increase; use small current/switch off between readings/repeat and take mean (2). Max 11."
      }
    ]
  }
];
