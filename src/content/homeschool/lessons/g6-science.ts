import type { HsLesson } from "../types";

// Grade 6 science: the full year, one lesson per unit of the year plan, in order.

export const g6Science: HsLesson[] = [
  {
    id: "living-things",
    grade: 6,
    title: "Living things and how we group them",
    summary: "The seven life processes, the main groups of living things, the five vertebrate groups, and how scientists sort living things using keys.",
    sections: [
      {
        title: "What makes something alive?",
        body: "All living things carry out **seven life processes**. Remember them with **MRS GREN**:\n\n- **M**ovement: animals walk, swim or fly; plants turn their leaves towards light.\n- **R**espiration: releasing energy from food inside the body's cells.\n- **S**ensitivity: noticing and responding to the surroundings (light, sound, touch).\n- **G**rowth: getting bigger over time.\n- **R**eproduction: making new living things of the same kind.\n- **E**xcretion: getting rid of waste made by the body.\n- **N**utrition: taking in or making food.\n\nA car moves and uses fuel, but it does not grow or reproduce, so it is **not alive**.\n\nThings can be put in three groups:\n\n| Group | Meaning | Examples |\n|---|---|---|\n| **Living** | alive now | a mango tree, a cat, you |\n| **Once living (dead)** | was alive but has died, or came from a living thing | a dry leaf, wood, cotton, a shell |\n| **Never lived** | was never alive | a rock, water, plastic, glass |\n\nA seed may look lifeless, but it is alive: it is **resting** until it has water and warmth to grow."
      },
      {
        title: "Grouping living things",
        body: "Scientists **classify** living things by their features.\n\n- **Plants** make their own food using sunlight.\n  - **Flowering plants** have flowers and make seeds: mango, sugar cane, hibiscus.\n  - **Non-flowering plants** do not: ferns and mosses (spores), pine trees (cones).\n- **Animals** eat other living things.\n  - **Vertebrates** have a backbone: fish, amphibians, reptiles, birds, mammals.\n  - **Invertebrates** have no backbone: insects, spiders, snails, worms, crabs.\n- **Fungi** (mushrooms, moulds) feed on dead matter.\n- **Micro-organisms** are too small to see without a microscope.\n\nA **branching key** asks yes/no questions to identify a living thing: *Does it have a backbone? → Does it have feathers? → bird.*"
      },
      {
        title: "The five vertebrate groups and invertebrates",
        body: "| Group | Body covering | Breathes with | Young | Mauritian example |\n|---|---|---|---|---|\n| **Fish** | wet scales | gills | eggs in water | parrotfish, tilapia |\n| **Amphibians** | moist skin, no scales | gills when young, then lungs and skin | jelly-covered eggs in water | frogs and toads |\n| **Reptiles** | dry scales | lungs | eggs with leathery shells, laid on land | geckos, giant tortoises, sea turtles |\n| **Birds** | feathers | lungs | eggs with hard shells | Mauritius kestrel, pink pigeon, fody |\n| **Mammals** | hair or fur | lungs | usually born alive, fed on milk | fruit bat, deer, dolphin, humans |\n\nWhales and dolphins live in the sea but are **mammals**: they breathe air with lungs and feed their babies milk.\n\n**Invertebrates** are the largest group of animals. Some important groups:\n\n- **Insects**: 6 legs, 3 body parts (butterfly, ant, bee).\n- **Spiders**: 8 legs, 2 body parts.\n- **Crustaceans**: hard shell, many legs, often live in water (crab, shrimp).\n- **Molluscs**: soft body, often with a shell (snail, octopus).\n- **Worms**: long soft body, no legs (earthworm)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Is it alive?**\n\n*A mushroom grows on a fallen log. Is the mushroom alive? Is the log alive?*\n\n- The mushroom **grows**, **reproduces** (makes spores) and takes in **nutrition** from the log. It is **living** (a fungus).\n- The log was once part of a tree but no longer grows or respires. It is **once living**.\n\n**Example 2: Which vertebrate group?**\n\n*An animal has dry scales, breathes with lungs and lays leathery eggs on a beach.*\n\n1. Dry scales → not a fish (fish have wet scales and gills).\n2. Lungs and leathery eggs on land → **reptile**. (It could be a sea turtle.)\n\n**Example 3: Using a branching key.**\n\n1. Does it have a backbone? **Yes** → go to 2. **No** → go to 4.\n2. Does it have feathers? **Yes** → bird. **No** → go to 3.\n3. Does it have fur? **Yes** → mammal. **No** → reptile.\n4. Does it have six legs? **Yes** → insect. **No** → spider.\n\n*A fruit bat:* backbone **yes** → feathers **no** → fur **yes** → **mammal**. (Bats fly, but they are not birds!)"
      },
      {
        title: "Common mistakes",
        body: "1. **Thinking anything that moves is alive.** Wind, cars and rivers move but do not carry out all seven life processes.\n2. **Thinking plants are not alive** because they do not walk. Plants grow, respire, reproduce and respond to light.\n3. **Calling bats birds** because they fly. Bats have fur and feed their young milk: they are **mammals**.\n4. **Calling whales and dolphins fish.** They breathe air with lungs: they are mammals.\n5. **Calling spiders insects.** Spiders have 8 legs and 2 body parts; insects have 6 legs and 3 body parts.\n6. **Writing a key question that is not yes/no**, like 'What colour is it?'. Each question must split the group into two using a feature you can see."
      }
    ],
    facts: [
      {
        name: "MRS GREN",
        note: "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."
      },
      {
        name: "Vertebrates",
        note: "Animals with a backbone: fish, amphibians, reptiles, birds, mammals."
      },
      {
        name: "Branching key",
        note: "Yes/no questions used to identify a living thing."
      },
      {
        name: "Invertebrates",
        note: "Animals without a backbone: insects, spiders, crustaceans, molluscs, worms."
      },
      {
        name: "Mammals",
        note: "Have hair or fur, breathe with lungs, and feed their young on milk."
      },
      {
        name: "Insects",
        note: "Six legs and three body parts (head, thorax, abdomen)."
      }
    ],
    quiz: [
      {
        q: "Which life process means 'getting rid of waste'?",
        options: ["Excretion", "Nutrition", "Sensitivity", "Respiration"],
        answer: 0,
        why: "Excretion removes waste made by the body."
      },
      {
        q: "Which animal is an invertebrate?",
        options: ["Gecko", "Octopus", "Tilapia", "Bat"],
        answer: 1,
        why: "An octopus has no backbone."
      },
      {
        q: "The Mauritius kestrel has feathers and a backbone. It is a…",
        options: ["mammal", "reptile", "bird", "amphibian"],
        answer: 2,
        why: "Feathers mean it is a bird."
      },
      {
        q: "Why is fire not a living thing?",
        options: ["It does not move", "It is hot", "It is orange", "It cannot reproduce or respire like an organism"],
        answer: 3,
        why: "Fire does not carry out all seven life processes."
      },
      {
        q: "A dolphin breathes air and feeds its baby milk. It is a…",
        options: ["mammal", "fish", "reptile", "amphibian"],
        answer: 0,
        why: "Breathing air with lungs and feeding young milk are features of mammals."
      },
      {
        q: "Which of these is 'once living'?",
        options: ["A pebble", "A wooden chair", "A glass bottle", "A plastic cup"],
        answer: 1,
        why: "Wood came from a tree that was once alive."
      },
      {
        q: "How many legs does an insect have?",
        options: ["4", "8", "6", "10"],
        answer: 2,
        why: "All insects have six legs and three body parts."
      },
      {
        q: "Which group has moist skin and lays jelly-covered eggs in water?",
        options: ["Reptiles", "Birds", "Fish", "Amphibians"],
        answer: 3,
        why: "Amphibians such as frogs have moist skin and lay eggs in water."
      },
      {
        q: "Which is a good question for a branching key?",
        options: ["Does it have a shell?", "Is it pretty?", "What is its name?", "How old is it?"],
        answer: 0,
        why: "A key question must have a yes/no answer about a feature you can check."
      },
      {
        q: "A fern makes its own food but has no flowers. It is a…",
        options: ["fungus", "non-flowering plant", "flowering plant", "invertebrate"],
        answer: 1,
        why: "Ferns are plants that reproduce with spores, not flowers."
      }
    ],
    written: {
      prompt: "Make a branching key to identify these five animals: dodo, giant tortoise, butterfly, tenrec, frog. Draw it or write it as numbered yes/no questions.",
      outline: "Yes/no questions using real features (backbone? feathers? shell? hair/fur? moist skin?); each animal reached by one path; e.g. backbone no → butterfly; feathers → dodo; shell → tortoise; fur → tenrec; moist skin → frog."
    },
    practice: [
      {
        prompt: "Sort these into three groups (living, once living, never lived): a coconut tree, a sea shell, a stone, a hen, a cotton T-shirt, a metal spoon. Give one reason for the hen.",
        outline: "Living: coconut tree, hen. Once living: sea shell, cotton T-shirt. Never lived: stone, metal spoon. 1 mark each (6). Reason for the hen: it carries out the life processes, e.g. it grows, eats, lays eggs (reproduces), moves (1 mark)."
      },
      {
        prompt: "A student says: 'A bat is a bird because it flies, and a whale is a fish because it lives in the sea.' Explain why the student is wrong, using the features of each vertebrate group. Then name the group of each animal correctly.",
        outline: "Bat: has fur, feeds young on milk, gives birth to live young → mammal, not bird (birds have feathers and lay hard-shelled eggs). Whale: breathes air with lungs (comes up to breathe), feeds young on milk → mammal, not fish (fish breathe with gills and have scales). Point: we group animals by body features, not by where they live or how they move. 2 marks per animal for features, 1 mark each for correct group, 1 mark for the general point (7)."
      }
    ],
    cards: [
      ["What does MRS GREN stand for?", "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."],
      ["Five vertebrate groups?", "Fish, amphibians, reptiles, birds, mammals."],
      ["How do plants get food?", "They make it using sunlight (photosynthesis)."],
      ["Insect or spider: 8 legs?", "Spider (insects have 6)."],
      ["Is a bat a bird or a mammal?", "A mammal: it has fur and feeds its young milk."],
      ["What covers a reptile's body?", "Dry scales."],
      ["Give two non-flowering plants.", "Ferns, mosses (also pine trees)."]
    ]
  },
  {
    id: "plants",
    grade: 6,
    title: "Plants: parts, photosynthesis and life cycle",
    summary: "What each part of a flowering plant does, how plants make their own food, what they need to grow, and how they reproduce.",
    sections: [
      {
        title: "Parts of a plant and their jobs",
        body: "- **Roots** hold the plant in the soil and take in **water and minerals**. Tiny **root hairs** give a big surface to absorb water.\n- The **stem** holds the plant up and carries water and food around it, through thin tubes.\n- **Leaves** make food for the plant. They are flat and wide to catch as much light as possible.\n- **Flowers** are for reproduction: they make seeds.\n\nPlants make their food by **photosynthesis**. Leaves use **sunlight** to turn **carbon dioxide** (from the air) and **water** (from the roots) into **sugar** (food), giving out **oxygen**. The green substance that traps light is **chlorophyll**.\n\nWe can write it as a **word equation**:\n\n**carbon dioxide + water → sugar + oxygen** (using light energy and chlorophyll)\n\nCarbon dioxide enters the leaf through tiny holes called **stomata** on the underside of the leaf. Some water escapes from the leaves as water vapour; this is called **transpiration**, and it helps pull water up the stem.\n\nThe sugar made in the leaves gives the plant energy and is used to build new parts. Extra food is often **stored**: in sugar cane stems, in potato and cassava (manioc) roots, and in seeds."
      },
      {
        title: "Life cycle of a flowering plant",
        body: "1. **Pollination**: pollen moves from the stamen (male part) to the stigma (female part), carried by insects, birds or wind.\n2. **Fertilisation**: pollen joins with an ovule, which becomes a **seed**. The **ovary** around it grows into a **fruit**.\n3. **Seed dispersal**: seeds are spread by wind, water, animals or by bursting pods. A coconut floats on the sea!\n4. **Germination**: the seed starts to grow when it has water, warmth and air.\n5. The young plant grows, flowers, and the cycle starts again.\n\n**Parts of a flower:**\n\n| Part | Job |\n|---|---|\n| **Petals** | brightly coloured, often scented, to attract insects |\n| **Stamen** (anther + filament) | male part: makes **pollen** |\n| **Carpel** (stigma, style, ovary) | female part: the sticky **stigma** catches pollen; the **ovary** holds the ovules |\n| **Sepals** | protect the flower when it is a bud |\n\n**Seed dispersal** examples: wind (light seeds with 'wings' or fluff, like the seeds of the casuarina, or *filao*, tree), animals (birds and fruit bats eat fruit and drop the seeds; some seeds have hooks that stick to fur), water (coconut), bursting (pea and bean pods)."
      },
      {
        title: "What plants need to grow well",
        body: "A plant needs:\n\n- **light**: for photosynthesis. A plant kept in the dark turns pale yellow and weak.\n- **water**: for photosynthesis and to keep the plant firm. Without it, the plant **wilts** (droops).\n- **air**: carbon dioxide for photosynthesis.\n- **minerals** from the soil: for healthy growth. Farmers add **fertiliser** to give extra minerals.\n- **a suitable temperature**: most plants grow badly if it is too cold or too hot.\n- **space**: plants that are too close compete for light and water.\n\nA seed does **not** need light to germinate, because it uses its stored food at first. Once the first leaves open, the young plant needs light to make food.\n\nPlants matter to us: they give us **food** (rice, vegetables, fruit, sugar from sugar cane), **oxygen** to breathe, **wood**, **medicines** and **shade**. In Mauritius, native forests are home to rare plants found nowhere else."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Explaining a result.**\n\n*Two bean plants get the same water. Plant A is on a sunny windowsill; plant B is in a cupboard. After a week, B is pale and thin. Why?*\n\n1. B had **no light**.\n2. Without light, B could not carry out **photosynthesis**, so it could not make food or chlorophyll.\n3. **Answer:** Plant B is pale and weak because it had no light, so it could not make its own food.\n\n**Example 2: Matching dispersal to the seed.**\n\n| Seed or fruit | Feature | Dispersal |\n|---|---|---|\n| Coconut | big, hollow, waterproof husk | water |\n| Guava | sweet, juicy fruit | animals (birds, bats) eat it |\n| Dandelion | fluffy 'parachute' | wind |\n| Bean pod | pod dries and twists | bursts open |\n\n**Example 3: A fair test on germination.**\n\n*Question: Do seeds need water to germinate?*\n\n- Change: water (dish A wet cotton wool, dish B dry cotton wool).\n- Keep the same: type and number of seeds, temperature, place.\n- Measure: how many seeds germinate after 5 days.\n- Expected result: seeds in A germinate; seeds in B do not. **Conclusion:** seeds need water to germinate."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying plants take in food through their roots.** Roots take in **water and minerals**; plants **make** their food in their leaves.\n2. **Mixing up the gases.** In photosynthesis, plants take in **carbon dioxide** and give out **oxygen**.\n3. **Mixing up pollination and fertilisation.** Pollination is pollen *moving* to the stigma; fertilisation is pollen *joining* the ovule.\n4. **Thinking seeds need light to germinate.** They need water, warmth and air; light is needed after the leaves appear.\n5. **Forgetting that the fruit comes from the ovary** and holds the seeds.\n6. **Changing two things at once** in a plant experiment, so you cannot tell which one made the difference."
      }
    ],
    facts: [
      {
        name: "Photosynthesis",
        note: "Carbon dioxide + water, with sunlight and chlorophyll, make sugar and oxygen."
      },
      {
        name: "Roots",
        note: "Anchor the plant and absorb water and minerals."
      },
      {
        name: "Germination needs",
        note: "Water, warmth and air."
      },
      {
        name: "Stamen and carpel",
        note: "Stamen is the male part (makes pollen); carpel is the female part (stigma, style, ovary)."
      },
      {
        name: "Seed dispersal",
        note: "Seeds spread by wind, water, animals or bursting pods, so new plants do not compete with the parent."
      },
      {
        name: "Plant needs",
        note: "Light, water, air, minerals, a suitable temperature and space."
      }
    ],
    quiz: [
      {
        q: "Which part of a plant takes in water?",
        options: ["Leaves", "Flowers", "Roots", "Seeds"],
        answer: 2,
        why: "Roots absorb water and minerals from the soil."
      },
      {
        q: "Which gas do plants give out in photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Smoke"],
        answer: 1,
        why: "Photosynthesis releases oxygen."
      },
      {
        q: "What carries pollen between flowers?",
        options: ["Roots", "Insects and wind", "Soil", "Leaves"],
        answer: 1,
        why: "Insects, birds and wind carry pollen."
      },
      {
        q: "How is a coconut seed dispersed?",
        options: ["By floating on water", "By wind", "By exploding", "It is not dispersed"],
        answer: 0,
        why: "Coconuts can float across the sea to new shores."
      },
      {
        q: "Which part of the flower makes pollen?",
        options: ["Petal", "Sepal", "Stamen", "Stigma"],
        answer: 2,
        why: "The stamen is the male part and makes pollen."
      },
      {
        q: "Why are many petals brightly coloured?",
        options: ["To store water", "To make seeds", "To catch sunlight", "To attract insects"],
        answer: 3,
        why: "Bright, scented petals attract insects that carry pollen."
      },
      {
        q: "What does the ovary become after fertilisation?",
        options: ["The fruit", "The root", "The petal", "The pollen"],
        answer: 0,
        why: "The ovary grows into a fruit that holds the seeds."
      },
      {
        q: "A plant kept in a dark cupboard turns yellow because…",
        options: ["it has too much water", "it cannot photosynthesise without light", "it is too cold", "the soil is too rich"],
        answer: 1,
        why: "Without light, it cannot make food or chlorophyll."
      },
      {
        q: "Where is extra food stored in sugar cane?",
        options: ["In the flowers", "In the leaves only", "In the stem", "In the pollen"],
        answer: 2,
        why: "Sugar cane stores sugar in its thick stem."
      },
      {
        q: "Which is NOT needed for a seed to germinate?",
        options: ["Water", "Warmth", "Air", "Light"],
        answer: 3,
        why: "Seeds use their stored food at first, so they can germinate in the dark."
      }
    ],
    written: {
      prompt: "Explain how a plant makes its own food. Name what the plant needs, where it happens, and what is made.",
      outline: "Photosynthesis happens in leaves; needs sunlight, carbon dioxide from air, water from roots, chlorophyll; makes sugar (food) and gives out oxygen."
    },
    practice: [
      {
        prompt: "Draw and label a flowering plant with: roots, stem, leaf, flower. Next to each label, write the job of that part in one short sentence.",
        outline: "Four correct labels (4 marks). Jobs: roots hold the plant and take in water and minerals; stem holds the plant up and carries water and food; leaf makes food by photosynthesis; flower makes seeds for reproduction (4 marks)."
      },
      {
        prompt: "Plan a fair test to find out whether bean plants grow taller with fertiliser. Say what you will change, what you will measure, what you will keep the same, and what result you would expect. Explain why you would use several plants in each group.",
        outline: "Change: fertiliser or no fertiliser (1). Measure: height of each plant in cm after e.g. 3 weeks (1). Keep the same: type of bean, pot size, soil, amount of water, light, temperature (any 3 = 3). Expected result: plants with fertiliser grow taller because they get more minerals (2). Several plants per group: one plant might be unusual; an average is more reliable (2). Total 9."
      }
    ],
    cards: [
      ["What is photosynthesis?", "How plants use sunlight to make sugar from carbon dioxide and water, giving out oxygen."],
      ["What is pollination?", "Pollen moving from the stamen to the stigma."],
      ["What does a seed need to germinate?", "Water, warmth and air."],
      ["Word equation for photosynthesis?", "carbon dioxide + water → sugar + oxygen (with light and chlorophyll)."],
      ["What is chlorophyll?", "The green substance in leaves that traps light."],
      ["What does the ovary become?", "The fruit."],
      ["Four ways seeds are dispersed?", "Wind, water, animals, bursting pods."]
    ]
  },
  {
    id: "animals-habitats",
    grade: 6,
    title: "Animals, habitats and food chains",
    summary: "How animals and plants are adapted to where they live, how energy passes along food chains and webs, and how we can protect habitats in Mauritius.",
    sections: [
      {
        title: "Habitats and adaptation",
        body: "A **habitat** is the place where a living thing lives: a forest, a coral reef, a pond, a mountain. A good habitat gives a living thing **food, water, shelter** and a place to **reproduce**.\n\nLiving things are **adapted** to their habitat: they have features that help them survive there.\n\n- Fish have **gills** to breathe in water and **fins** to swim.\n- The **Mauritius fody** has a short, strong beak for eating seeds and insects.\n- Plants in dry places have thick leaves that store water.\n- **Sea turtles** have flippers for swimming long distances.\n- **Fruit bats** have wings and good eyesight and smell to find ripe fruit at night.\n- **Crabs** on rocky shores have hard shells that protect them from waves and predators.\n- Many animals have **camouflage**: colours that help them hide, like a green gecko on a leaf.\n\nWhen a habitat changes quickly, for example when forests are cut down, animals may not adapt in time. Mauritius has lost many native species this way.\n\n**Mauritius and its wildlife:**\n\n- The **dodo** lived only in Mauritius and became **extinct** in the late 1600s, after people arrived with animals such as rats, pigs and monkeys, and its forest home was cleared.\n- The **Mauritius kestrel** and the **pink pigeon** almost disappeared too, but **conservation** work (breeding birds and protecting their forest) helped their numbers grow again.\n- Animals and plants brought in from other countries (**invasive species**), such as rats, monkeys and strawberry guava, can harm native wildlife."
      },
      {
        title: "Food chains",
        body: "A **food chain** shows what eats what. The arrows show the **direction energy flows**.\n\n*sea grass → parrotfish → shark*\n\n- **Producers** (plants) make food from sunlight.\n- **Consumers** eat other living things.\n  - **Herbivores** eat only plants.\n  - **Carnivores** eat only animals.\n  - **Omnivores** eat both.\n- A **predator** hunts **prey**.\n\nMany food chains linked together make a **food web**. If one animal disappears, the others in the web are affected."
      },
      {
        title: "Energy, decomposers and food webs",
        body: "All the energy in a food chain starts with the **Sun**. The producer traps light energy and stores it as food. Each animal gets energy by eating.\n\nWe can name each link:\n\n| Link | Name | Example |\n|---|---|---|\n| 1st | producer | algae |\n| 2nd | primary consumer (herbivore) | sea urchin |\n| 3rd | secondary consumer | crab |\n| 4th | tertiary consumer (top predator) | octopus |\n\nAt each step, animals **use up energy** moving, keeping warm and growing, so less energy is passed on. That is why food chains are short (usually 3 to 5 links) and there are **fewer top predators** than plants.\n\n**Decomposers** (fungi, bacteria, some worms) break down dead plants, animals and waste. They return **minerals** to the soil so new plants can grow. Without them, dead things would pile up.\n\nIn a **food web**, if one living thing is removed, the effects spread:\n\n- its **predators** lose food and may decrease;\n- its **prey** may increase, because nothing is eating them;\n- other animals that share its food may be affected."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Building and labelling a food chain.**\n\n*Living things: caterpillar, fody, mango leaf, Mauritius kestrel.*\n\n1. Find the producer (it makes its own food): **mango leaf**.\n2. What eats it? **caterpillar** (herbivore, primary consumer).\n3. What eats the caterpillar? **fody** (secondary consumer).\n4. What eats the fody? **kestrel** (top predator).\n\n**Answer:** mango leaf → caterpillar → fody → kestrel.\n\n**Example 2: Predicting a change.**\n\n*In the chain algae → sea urchin → triggerfish, people catch too many triggerfish. What happens?*\n\n- With fewer triggerfish, fewer sea urchins are eaten, so **sea urchins increase**.\n- More sea urchins eat more algae, so **algae decrease**.\n\n**Example 3: Explaining an adaptation.**\n\n*How is a parrotfish adapted to life on a coral reef?*\n\n- **Gills** take oxygen from water.\n- **Fins** and a streamlined body help it swim between corals.\n- A strong, beak-like mouth scrapes algae off rocks and coral."
      },
      {
        title: "Common mistakes",
        body: "1. **Drawing the arrows the wrong way.** The arrow points **to the eater**: grass → goat means the goat eats the grass.\n2. **Starting a food chain with an animal or the Sun.** A food chain starts with a **producer** (a plant or algae). The Sun gives the energy but is not a living link.\n3. **Saying an animal 'chooses' to adapt.** Adaptations are features a living thing is born with, built up over many, many generations.\n4. **Mixing up predator and prey.** The predator hunts; the prey is hunted.\n5. **Forgetting decomposers.** They are part of every habitat and recycle minerals.\n6. **Only giving one effect** when a living thing is removed from a web. Think about its predators *and* its prey."
      }
    ],
    facts: [
      {
        name: "Habitat",
        note: "The natural home of a plant or animal."
      },
      {
        name: "Producer",
        note: "A plant: it makes its own food and starts every food chain."
      },
      {
        name: "Food chain arrows",
        note: "Point from the food to the eater, showing energy flow."
      },
      {
        name: "Adaptation",
        note: "A feature that helps a living thing survive in its habitat, e.g. gills, camouflage."
      },
      {
        name: "Decomposers",
        note: "Fungi and bacteria that break down dead matter and return minerals to the soil."
      },
      {
        name: "Extinct",
        note: "A species that no longer exists anywhere, like the dodo."
      }
    ],
    quiz: [
      {
        q: "In 'grass → goat → human', the producer is…",
        options: ["the grass", "the human", "the goat", "the Sun"],
        answer: 0,
        why: "Grass makes its own food from sunlight."
      },
      {
        q: "An animal that eats both plants and animals is…",
        options: ["a herbivore", "an omnivore", "a carnivore", "a producer"],
        answer: 1,
        why: "Omnivores eat both."
      },
      {
        q: "What do the arrows in a food chain show?",
        options: ["Who is bigger", "Where animals live", "The direction energy flows", "Who is faster"],
        answer: 2,
        why: "Energy flows from food to eater."
      },
      {
        q: "Gills are an adaptation for…",
        options: ["flying", "digging", "seeing at night", "breathing in water"],
        answer: 3,
        why: "Gills take oxygen from water."
      },
      {
        q: "Where does all the energy in a food chain first come from?",
        options: ["The Sun", "The soil", "Water", "The top predator"],
        answer: 0,
        why: "Producers trap the Sun's light energy and store it as food."
      },
      {
        q: "Which living things break down dead leaves and return minerals to the soil?",
        options: ["Herbivores", "Decomposers", "Predators", "Producers"],
        answer: 1,
        why: "Decomposers such as fungi and bacteria recycle dead matter."
      },
      {
        q: "A green gecko is hard to see on a leaf. This adaptation is called…",
        options: ["hibernation", "migration", "camouflage", "pollination"],
        answer: 2,
        why: "Camouflage is colouring that helps an animal hide."
      },
      {
        q: "In 'algae → sea urchin → triggerfish', what happens to sea urchins if triggerfish are overfished?",
        options: ["They disappear", "They stay the same", "They decrease", "They increase"],
        answer: 3,
        why: "Fewer predators eat them, so their numbers grow."
      },
      {
        q: "The dodo is described as extinct. This means…",
        options: ["none are left alive anywhere", "it lives only in zoos", "it is a type of fish", "it has moved to another island"],
        answer: 0,
        why: "An extinct species no longer exists anywhere."
      },
      {
        q: "Why are there fewer top predators than plants in a habitat?",
        options: ["Predators are lazy", "Energy is used up at each step of the chain", "Plants eat predators", "Predators live longer"],
        answer: 1,
        why: "Less energy reaches each higher link, so fewer animals can be supported."
      }
    ],
    written: {
      prompt: "Write a food chain of four living things found on a Mauritian coral reef. Label the producer, herbivore and carnivores. Then explain what might happen if the fish in the middle of your chain were overfished.",
      outline: "A correct 4-link chain starting with a producer (algae/sea grass); labels correct; explains that predators would lose food and decrease, and the producer might overgrow."
    },
    practice: [
      {
        prompt: "Look at this food chain: leaf → snail → bird → cat. a) Name the producer. b) Name the herbivore. c) Name the top predator. d) What does an arrow mean?",
        outline: "a) leaf b) snail c) cat d) the arrow points to the eater / shows the direction energy flows (e.g. the snail eats the leaf). 1 mark each (4)."
      },
      {
        prompt: "Rats were brought to Mauritius on ships. Rats eat birds' eggs and fruit. Using the ideas of food webs and habitats, explain two ways rats could harm native birds such as the pink pigeon, and suggest two things people can do to protect these birds.",
        outline: "Harm (2 × 2 marks): rats eat eggs and chicks, so fewer young birds survive; rats eat fruit and seeds that the birds also eat, so there is less food (competition). Protection (2 × 1 mark): control rats on islands or in forests; protect and replant native forest; breed birds in captivity and release them; keep forests free of invasive plants. Clear sentences (1). Total 7."
      }
    ],
    cards: [
      ["What starts every food chain?", "A producer (a green plant or algae)."],
      ["Predator vs prey?", "The predator hunts; the prey is hunted."],
      ["What is a food web?", "Many food chains linked together."],
      ["What is an adaptation?", "A feature that helps a living thing survive in its habitat."],
      ["What do decomposers do?", "Break down dead things and return minerals to the soil."],
      ["When did the dodo become extinct?", "In the late 1600s."],
      ["What is an invasive species?", "A living thing brought from elsewhere that harms native wildlife."]
    ]
  },
  {
    id: "human-body",
    grade: 6,
    title: "The human body: digestion and circulation",
    summary: "How teeth and the digestive system break food down, and how the heart, blood vessels and lungs carry oxygen and food around the body.",
    sections: [
      {
        title: "The digestive system",
        body: "Digestion breaks food into tiny pieces the body can use.\n\n1. **Mouth**: teeth chew; saliva starts to break down food.\n2. **Oesophagus** (food pipe): carries food to the stomach. Muscles squeeze the food along, so you can even swallow upside down!\n3. **Stomach**: churns food with acid and juices. The acid also kills many germs.\n4. **Small intestine**: food is broken down further and **absorbed into the blood**. It is about 6 metres long in an adult and folded up to fit inside you.\n5. **Large intestine**: water is taken back; waste is formed.\n6. Waste leaves the body.\n\nThe **liver** and **pancreas** help too: they make juices that pour into the small intestine to break down fats and other foods.\n\nA **balanced diet** has carbohydrates (energy), proteins (growth), fats, vitamins and minerals, fibre and water. **Fibre** cannot be digested, but it helps food move through the intestines."
      },
      {
        title: "The heart and blood",
        body: "The **heart** is a muscle that pumps blood around the body. **Arteries** carry blood away from the heart; **veins** carry it back.\n\nBlood carries **oxygen** from the lungs and **food** from the small intestine to every part of the body, and takes away **carbon dioxide** and waste.\n\nExercise makes your heart beat faster, to send more oxygen to your muscles. Regular exercise keeps the heart healthy.\n\nThe heart is about the size of your fist and sits in your chest, protected by the **ribs**. It beats all the time, even when you sleep. Blood is a liquid with **red blood cells** (which carry oxygen) and **white blood cells** (which fight germs).\n\nTo keep your heart healthy: be active every day, eat less salt and fatty food, and never smoke."
      },
      {
        title: "Teeth, lungs and the pulse",
        body: "**Teeth** start digestion by breaking food into small pieces.\n\n| Type | Shape | Job |\n|---|---|---|\n| **Incisors** (front) | flat, sharp edge | biting and cutting |\n| **Canines** | pointed | tearing |\n| **Premolars and molars** (back) | wide and bumpy | chewing and grinding |\n\nChildren have 20 **milk teeth**; adults have up to 32 **permanent teeth**. Sugar left on teeth is turned into acid by bacteria, which causes **tooth decay**.\n\n**The lungs and circulation work together.** When you breathe in, air goes down the **windpipe** into the **lungs**. Oxygen passes from the lungs into the blood. The heart pumps this oxygen-rich blood to the body. Blood returns to the heart carrying carbon dioxide, which is pumped to the lungs and breathed out.\n\n**Blood vessels:**\n\n- **arteries**: thick, stretchy walls; carry blood away from the heart;\n- **veins**: thinner walls; carry blood back to the heart;\n- **capillaries**: very thin tubes that reach every cell, where oxygen and food pass out of the blood.\n\nEach heartbeat pushes blood into the arteries. You can feel this as your **pulse** on your wrist or neck. A child's resting pulse is usually around 70 to 100 beats per minute."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Calculating a pulse rate.**\n\n*Riya counts 21 beats in 15 seconds. What is her pulse in beats per minute?*\n\n1. One minute = 60 seconds = 4 × 15 seconds.\n2. 21 × 4 = **84 beats per minute**.\n\n**Example 2: Reading results.**\n\n| Activity | Pulse (beats per minute) |\n|---|---|\n| Sitting | 80 |\n| Walking | 100 |\n| Running for 2 minutes | 140 |\n| 5 minutes after running | 90 |\n\n- **Pattern:** the harder the exercise, the faster the pulse.\n- **Why:** working muscles need more oxygen and food, so the heart pumps faster.\n- After resting, the pulse goes back down towards 80.\n- Increase from sitting to running: 140 − 80 = **60 beats per minute**.\n\n**Example 3: Tracing a journey.**\n\n*Where does the oxygen in the air you breathe go, to reach your leg muscle?*\n\nnose/mouth → windpipe → lungs → blood → heart → artery → capillaries in the leg muscle."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying food is absorbed in the stomach.** Most digested food is absorbed in the **small intestine**.\n2. **Mixing up arteries and veins.** Remember: **A**rteries go **A**way from the heart.\n3. **Thinking the oesophagus goes to the lungs.** The oesophagus carries food to the stomach; the **windpipe** carries air to the lungs.\n4. **Saying the heart makes blood.** The heart **pumps** blood; it does not make it.\n5. **Forgetting units** when giving a pulse: write *beats per minute*.\n6. **Forgetting to multiply** when you count for 15 seconds: × 4 to get one minute (or × 2 for 30 seconds)."
      }
    ],
    facts: [
      {
        name: "Small intestine",
        note: "Where digested food is absorbed into the blood."
      },
      {
        name: "Arteries and veins",
        note: "Arteries carry blood away from the heart; veins carry it back."
      },
      {
        name: "Balanced diet",
        note: "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water."
      },
      {
        name: "Order of digestion",
        note: "Mouth → oesophagus → stomach → small intestine → large intestine."
      },
      {
        name: "Types of teeth",
        note: "Incisors cut, canines tear, premolars and molars grind."
      },
      {
        name: "Pulse",
        note: "The beat of blood in the arteries; measured in beats per minute."
      }
    ],
    quiz: [
      {
        q: "Where is digested food absorbed into the blood?",
        options: ["Mouth", "Stomach", "Small intestine", "Large intestine"],
        answer: 2,
        why: "The small intestine absorbs digested food."
      },
      {
        q: "Which blood vessels carry blood away from the heart?",
        options: ["Veins", "Arteries", "Nerves", "Muscles"],
        answer: 1,
        why: "Arteries carry blood away from the heart."
      },
      {
        q: "Which nutrient helps the body grow and repair?",
        options: ["Carbohydrates", "Proteins", "Fibre", "Water"],
        answer: 1,
        why: "Proteins are for growth and repair."
      },
      {
        q: "Why does your heart beat faster when you run?",
        options: ["To send more oxygen to the muscles", "To digest food", "To cool you down", "To make you sleepy"],
        answer: 0,
        why: "Working muscles need more oxygen."
      },
      {
        q: "Which teeth are best for grinding food?",
        options: ["Incisors", "Canines", "Molars", "Milk teeth only"],
        answer: 2,
        why: "Molars are wide and bumpy, for chewing and grinding."
      },
      {
        q: "Tom counts 20 beats in 15 seconds. His pulse is…",
        options: ["20 beats per minute", "35 beats per minute", "60 beats per minute", "80 beats per minute"],
        answer: 3,
        why: "20 × 4 = 80 beats per minute."
      },
      {
        q: "What carries food from the mouth to the stomach?",
        options: ["The oesophagus", "The windpipe", "An artery", "The large intestine"],
        answer: 0,
        why: "The oesophagus is the food pipe."
      },
      {
        q: "Where does oxygen pass into the blood?",
        options: ["In the stomach", "In the lungs", "In the heart", "In the large intestine"],
        answer: 1,
        why: "Oxygen passes from the air in the lungs into the blood."
      },
      {
        q: "What is the main job of the large intestine?",
        options: ["Chewing food", "Pumping blood", "Taking back water", "Making saliva"],
        answer: 2,
        why: "It takes water back into the body and forms waste."
      },
      {
        q: "Which tiny blood vessels reach every cell?",
        options: ["Arteries", "Veins", "Nerves", "Capillaries"],
        answer: 3,
        why: "Capillaries are very thin and pass oxygen and food to cells."
      }
    ],
    written: {
      prompt: "Describe the journey of a piece of bread from your mouth until its food reaches your blood. Name each part of the digestive system in order.",
      outline: "Mouth (teeth, saliva) → oesophagus → stomach (churning, acid) → small intestine (absorbed into blood). Correct order and one job for each part."
    },
    practice: [
      {
        prompt: "Match each type of tooth to its job: incisors, canines, molars. Then give two ways to keep your teeth healthy.",
        outline: "Incisors: biting and cutting; canines: tearing; molars: chewing and grinding (3 marks). Two of: brush twice a day with fluoride toothpaste, eat fewer sugary foods and drinks, visit the dentist, drink water (2 marks)."
      },
      {
        prompt: "Kavi measured his pulse: sitting 76, after jogging 124, after 3 minutes of rest 92 (beats per minute). a) By how much did his pulse go up when he jogged? b) Explain why it went up, using the words heart, oxygen and muscles. c) Why was it still above 76 after 3 minutes of rest? d) Suggest how to make the results more reliable.",
        outline: "a) 124 − 76 = 48 beats per minute (2). b) Muscles work harder and need more oxygen (and food); the heart beats faster to pump more blood carrying oxygen to them (3). c) The body is still recovering / muscles still need extra oxygen; the pulse takes time to return to normal (1). d) Repeat the measurements and take an average, or measure for a full minute (1). Total 7."
      }
    ],
    cards: [
      ["What does the heart do?", "Pumps blood around the body."],
      ["What does the large intestine do?", "Takes back water and forms waste."],
      ["What do carbohydrates give us?", "Energy."],
      ["Arteries or veins: away from the heart?", "Arteries (A for Away)."],
      ["What are capillaries?", "Very thin blood vessels that reach every cell."],
      ["Job of canine teeth?", "Tearing food."],
      ["15-second pulse count → beats per minute?", "Multiply by 4."]
    ]
  },
  {
    id: "health-hygiene",
    grade: 6,
    title: "Health, hygiene and a balanced diet",
    summary: "The food groups and why we need each one, how germs spread and how to stop them, and everyday habits that keep the body healthy.",
    sections: [
      {
        title: "A balanced diet",
        body: "A **balanced diet** has the right amounts of each food group:\n\n| Food group | Job | Examples |\n|---|---|---|\n| Carbohydrates | energy | rice, bread, farata, potatoes |\n| Proteins | growth and repair | fish, eggs, lentils (dholl), chicken |\n| Fats | stored energy, warmth | oil, butter, nuts |\n| Vitamins and minerals | keep us healthy | fruit, vegetables, milk |\n| Fibre | helps digestion | vegetables, wholemeal bread |\n| Water | every body process | 6–8 glasses a day |\n\nSome vitamins and minerals and what they do:\n\n- **Vitamin C** (oranges, guavas, pineapple, tomatoes): healthy skin and gums, helps fight infection.\n- **Calcium** (milk, yoghurt, small fish with bones): strong bones and teeth.\n- **Iron** (green leafy vegetables, lentils, meat): healthy blood.\n\nA simple guide is the **healthy plate**: about half vegetables and fruit, a quarter starchy food (rice, bread), a quarter protein (fish, dholl, egg), with water to drink.\n\nToo much sugar, salt and fat can lead to tooth decay, obesity, diabetes and heart disease, which are common health problems in Mauritius."
      },
      {
        title: "Hygiene and germs",
        body: "**Germs** (bacteria and viruses) are tiny micro-organisms that can cause illness.\n\nGood hygiene habits:\n\n- **Wash your hands** with soap for 20 seconds before eating and after the toilet.\n- Cover coughs and sneezes with a tissue or your elbow.\n- Brush your teeth twice a day.\n- Keep food covered and store it in the fridge.\n- Drink safe, clean water.\n\n**Exercise and sleep** matter too: at least an hour of activity a day and 9–11 hours of sleep for children your age."
      },
      {
        title: "How diseases spread and how we stop them",
        body: "Germs can spread in different ways:\n\n| How it spreads | Example | How to stop it |\n|---|---|---|\n| **Through the air** (coughs, sneezes) | colds, flu | cover your mouth, stay home when ill, open windows |\n| **By touch** (hands, shared objects) | colds, eye infections | wash hands, do not share towels or cups |\n| **In dirty water or food** | diarrhoea, food poisoning | boil or filter water, cook food well, cover food from flies |\n| **By mosquito bites** | dengue, chikungunya | remove standing water, use nets and repellent |\n\n**Mosquitoes** lay their eggs in still water: old tyres, flower-pot saucers, blocked gutters, empty tins. Emptying these every week stops them breeding, especially in the hot, rainy summer.\n\n**Vaccines** train the body to fight a disease before you catch it. Children in Mauritius receive vaccines at health centres and at school.\n\n**Harmful substances:** smoking damages the lungs and heart; alcohol and drugs harm the brain and body. Saying no to them is part of staying healthy. Medicines are only safe when an adult gives them in the right amount."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Is this meal balanced?**\n\n*Lunch: white rice, fried chicken, a fizzy drink.*\n\n| Item | Food group |\n|---|---|\n| rice | carbohydrate |\n| fried chicken | protein (and fat from frying) |\n| fizzy drink | sugar, no vitamins |\n\n- Missing: **vegetables or fruit** (vitamins, minerals, fibre).\n- Too much: fat and sugar.\n- **Better meal:** rice, grilled chicken or fish, a salad or cooked vegetables (brèdes), and water.\n\n**Example 2: Sugar in a drink.**\n\n*A drink label says it has 36 g of sugar. One teaspoon of sugar is about 4 g. How many teaspoons is that?*\n\n36 ÷ 4 = **9 teaspoons** of sugar. That is a lot for one drink, so water is the healthier choice.\n\n**Example 3: Explaining a hygiene rule.**\n\n*Why should you wash your hands after feeding your pet and before eating?*\n\nYour hands may pick up germs from the animal. If you then eat, the germs can enter your mouth and make you ill. Soap and water remove most of the germs."
      },
      {
        title: "Common mistakes",
        body: "1. **Thinking 'fat' foods are all bad.** We need a small amount of fat for energy and warmth; the problem is **too much**.\n2. **Mixing up carbohydrates and proteins.** Rice and bread = carbohydrates (energy); fish, eggs and dholl = proteins (growth).\n3. **Thinking fruit juice counts as much as water.** Juice has a lot of natural sugar; water is best for thirst.\n4. **Rinsing hands quickly without soap.** Use soap and rub for about 20 seconds, including between fingers.\n5. **Thinking germs can be seen.** Hands can look clean and still carry germs.\n6. **Forgetting mosquito breeding sites** like flower-pot saucers and old tyres."
      }
    ],
    facts: [
      {
        name: "Carbohydrates",
        note: "Give energy: rice, bread, potatoes."
      },
      {
        name: "Proteins",
        note: "For growth and repair: fish, eggs, lentils."
      },
      {
        name: "Handwashing",
        note: "Soap and water for 20 seconds removes most germs."
      },
      {
        name: "Calcium",
        note: "Mineral for strong bones and teeth: milk, yoghurt."
      },
      {
        name: "Mosquito-borne diseases",
        note: "Dengue and chikungunya; stop mosquitoes breeding by removing still water."
      },
      {
        name: "Vaccine",
        note: "Trains the body to fight a disease before you catch it."
      }
    ],
    quiz: [
      {
        q: "Which food is mainly protein?",
        options: ["Lentils", "Rice", "Butter", "Apple"],
        answer: 0,
        why: "Lentils (dholl) are rich in protein."
      },
      {
        q: "What is the main job of carbohydrates?",
        options: ["Growth", "Energy", "Fighting germs", "Strong bones"],
        answer: 1,
        why: "Carbohydrates are the body's main energy source."
      },
      {
        q: "Which habit best stops germs spreading?",
        options: ["Eating quickly", "Drinking fizzy drinks", "Washing hands with soap", "Staying up late"],
        answer: 2,
        why: "Soap removes germs from the hands."
      },
      {
        q: "Which helps digestion?",
        options: ["Salt", "Sugar", "Fat", "Fibre"],
        answer: 3,
        why: "Fibre keeps food moving through the gut."
      },
      {
        q: "Which mineral is needed for strong bones and teeth?",
        options: ["Calcium", "Iron", "Sugar", "Salt"],
        answer: 0,
        why: "Calcium, found in milk and yoghurt, builds bones and teeth."
      },
      {
        q: "How can you stop mosquitoes breeding around your home?",
        options: ["Leave buckets of water outside", "Empty containers of still water", "Plant more flowers", "Keep the lights on"],
        answer: 1,
        why: "Mosquitoes lay eggs in still water."
      },
      {
        q: "Which fruit is rich in vitamin C?",
        options: ["Bread", "Rice", "Guava", "Butter"],
        answer: 2,
        why: "Guavas, oranges and pineapple are rich in vitamin C."
      },
      {
        q: "A drink has 28 g of sugar. A teaspoon holds 4 g. How many teaspoons is that?",
        options: ["4", "5", "6", "7"],
        answer: 3,
        why: "28 ÷ 4 = 7 teaspoons."
      },
      {
        q: "What does a vaccine do?",
        options: ["Trains the body to fight a disease", "Cures a broken bone", "Gives you energy", "Cleans your teeth"],
        answer: 0,
        why: "A vaccine prepares the body's defences before you meet the germ."
      },
      {
        q: "On a healthy plate, about half should be…",
        options: ["meat", "vegetables and fruit", "sweets", "fried food"],
        answer: 1,
        why: "Vegetables and fruit give vitamins, minerals and fibre."
      }
    ],
    written: {
      prompt: "Plan a balanced lunch box for a school day. List what is in it and name the food group of each item. Explain why your lunch is balanced and which drink you chose.",
      outline: "Includes carbohydrate, protein, fruit/vegetable, and water or milk; each item's group named correctly; explanation mentions energy, growth, vitamins and limiting sugar."
    },
    practice: [
      {
        prompt: "Write the food group of each food: bread, fish, banana, butter, dholl, water. Then say which two foods give the most energy.",
        outline: "bread: carbohydrate; fish: protein; banana: vitamins and minerals (fruit; accept carbohydrate as well); butter: fat; dholl: protein; water: water (6 marks). Most energy: bread and butter (carbohydrate and fat) (2 marks)."
      },
      {
        prompt: "After heavy summer rain, several people in a village get dengue fever. Explain how the disease spreads, why it is more common after rain in summer, and give three things families can do to protect themselves.",
        outline: "Spread: mosquitoes bite an infected person and then bite others (2). After rain in summer: more still water where mosquitoes lay eggs; warm weather helps them breed (2). Three actions: empty or cover containers of water, clean gutters, remove old tyres/tins, use mosquito nets, repellent, cover arms and legs, help clean the neighbourhood (3). Total 7."
      }
    ],
    cards: [
      ["Food group for growth and repair?", "Proteins."],
      ["How long to wash hands?", "About 20 seconds with soap."],
      ["Two problems from too much sugar?", "Tooth decay, obesity or diabetes."],
      ["What is fibre for?", "It helps food move through the intestines."],
      ["Two diseases spread by mosquitoes in Mauritius?", "Dengue and chikungunya."],
      ["What does vitamin C help?", "Healthy skin and gums, and fighting infection."],
      ["Four ways germs spread?", "Air, touch, dirty water or food, insect bites."]
    ]
  },
  {
    id: "matter",
    grade: 6,
    title: "Solids, liquids and gases",
    summary: "The three states of matter and their particles, how materials change state, dissolving and separating mixtures, and reversible and irreversible changes.",
    sections: [
      {
        title: "Three states of matter",
        body: "Everything around us is made of **matter**: anything that has mass and takes up space. Matter comes in three **states**.\n\n- **Solids** keep their shape and volume: ice, wood, stone.\n- **Liquids** take the shape of their container but keep their volume: water, oil, milk.\n- **Gases** spread out to fill any space: air, steam, carbon dioxide.\n\nThe particles in a solid are close and fixed; in a liquid close but moving; in a gas far apart and moving fast.\n\n| | Solid | Liquid | Gas |\n|---|---|---|---|\n| Shape | fixed | takes shape of container | fills the container |\n| Volume | fixed | fixed | changes, can be squashed |\n| Can it flow? | no | yes | yes |\n| Particles | packed tightly in rows, vibrate in place | close together, slide past each other | far apart, move fast in all directions |\n\nSome solids, like sand and sugar, can be **poured**, but each tiny grain is still a solid with its own shape.\n\nGases are real matter even though we often cannot see them: a balloon gets bigger when you blow air into it, and a 'flat' tyre gets hard when air is pumped in."
      },
      {
        title: "Changing state",
        body: "- **Melting**: solid → liquid (ice melts at 0 °C)\n- **Freezing**: liquid → solid\n- **Evaporation / boiling**: liquid → gas (water boils at 100 °C)\n- **Condensation**: gas → liquid (water droplets on a cold glass)\n\nHeating gives particles more energy so they move more; cooling takes energy away.\n\n**Evaporation** happens at the surface of a liquid at any temperature. It is faster when it is **warm**, **windy**, and when the liquid is **spread out** (a big surface). That is why washing dries quickly on a sunny, breezy day.\n\n**Boiling** happens all through the liquid, with bubbles of gas, at the boiling point.\n\nThese are **reversible** changes: you can change them back. **Irreversible** changes make new materials and cannot be undone: burning wood, cooking an egg, rusting iron.\n\nThe **water cycle** uses evaporation and condensation: the sun evaporates sea water, it condenses into clouds, and falls as rain."
      },
      {
        title: "Dissolving and separating mixtures",
        body: "When sugar is stirred into tea it seems to disappear. It has **dissolved**: it has broken into particles too small to see, spread through the water. The result is a **solution**.\n\n- A substance that dissolves is **soluble**: sugar, salt.\n- A substance that does not dissolve is **insoluble**: sand, chalk, oil.\n- Dissolving is faster in **warm** water, with **stirring**, and with **smaller** pieces.\n\nDissolving is a **reversible** change: if you evaporate the water, the salt or sugar is left behind. Salt has been made this way from sea water in salt pans in Mauritius.\n\n**Ways to separate mixtures:**\n\n| Method | Separates | Example |\n|---|---|---|\n| **Sieving** | big solid pieces from small ones | stones from sand |\n| **Filtering** | an insoluble solid from a liquid | sand from water |\n| **Evaporating** | a dissolved solid from a liquid | salt from salt water |\n| **Using a magnet** | iron or steel from other materials | iron filings from sand |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Separating a mixture step by step.**\n\n*You have a mixture of sand, salt and iron filings. How can you get back each one?*\n\n1. Pass a **magnet** over the dry mixture: the iron filings stick to it.\n2. Add **water** and stir: the salt **dissolves**, the sand does not.\n3. **Filter**: the sand stays in the filter paper; the salt solution passes through.\n4. **Evaporate** the water (leave it in the sun or heat gently): the salt is left.\n\n**Example 2: Reversible or irreversible?**\n\n| Change | Type | Reason |\n|---|---|---|\n| Ice cream melting | reversible | it can be frozen again |\n| Toasting bread | irreversible | a new material forms |\n| Salt dissolving | reversible | evaporate the water to get it back |\n| Burning paper | irreversible | ash and smoke are new materials |\n\n**Example 3: Reading temperatures.**\n\n*Water in a pan is heated from 20 °C. It starts to boil at 100 °C. How much did its temperature rise?*\n\n100 − 20 = **80 °C**. While it boils, the temperature stays at 100 °C; the extra heat turns the water into steam."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying dissolved sugar has disappeared.** It is still there: the water tastes sweet, and the mass is the same.\n2. **Mixing up melting and dissolving.** Melting needs heat and one substance (ice → water); dissolving needs a solid and a liquid (sugar in tea).\n3. **Thinking sand is a liquid** because it pours. Each grain is a solid.\n4. **Thinking the droplets on a cold can come from inside it.** They come from **water vapour in the air** that condenses on the cold surface.\n5. **Trying to filter salt out of salt water.** Dissolved salt passes through the filter; you must **evaporate** the water.\n6. **Forgetting °C** when writing temperatures."
      }
    ],
    facts: [
      {
        name: "Melting point of ice",
        note: "0 °C."
      },
      {
        name: "Boiling point of water",
        note: "100 °C at sea level."
      },
      {
        name: "Irreversible change",
        note: "Makes a new material and cannot be undone: burning, cooking, rusting."
      },
      {
        name: "Soluble / insoluble",
        note: "Soluble substances dissolve (salt, sugar); insoluble ones do not (sand, chalk)."
      },
      {
        name: "Filtering",
        note: "Separates an insoluble solid from a liquid, e.g. sand from water."
      },
      {
        name: "Evaporation speed",
        note: "Faster when warm, windy and when the liquid is spread out."
      }
    ],
    quiz: [
      {
        q: "Which is a gas?",
        options: ["Ice", "Steam", "Sand", "Juice"],
        answer: 1,
        why: "Steam is water as a gas."
      },
      {
        q: "Water droplets forming on a cold glass is called:",
        options: ["Melting", "Evaporation", "Condensation", "Freezing"],
        answer: 2,
        why: "Water vapour turns back into liquid: condensation."
      },
      {
        q: "Which change is irreversible?",
        options: ["Melting chocolate", "Freezing water", "Cooking an egg", "Dissolving sugar"],
        answer: 2,
        why: "A cooked egg cannot become raw again."
      },
      {
        q: "At what temperature does water boil?",
        options: ["0 °C", "37 °C", "50 °C", "100 °C"],
        answer: 3,
        why: "Water boils at 100 °C."
      },
      {
        q: "In which state are particles far apart and moving fast?",
        options: ["Solid", "Liquid", "Gas", "All three"],
        answer: 2,
        why: "Gas particles are spread out and move quickly in all directions."
      },
      {
        q: "How can you get salt back from salt water?",
        options: ["Use a magnet", "Use a sieve", "Filter it", "Evaporate the water"],
        answer: 3,
        why: "The water evaporates and the salt is left behind."
      },
      {
        q: "Which of these is insoluble in water?",
        options: ["Sand", "Sugar", "Salt", "Instant coffee"],
        answer: 0,
        why: "Sand does not dissolve; it sinks to the bottom."
      },
      {
        q: "Washing dries fastest on a day that is…",
        options: ["cold and still", "warm and windy", "cold and wet", "cloudy and still"],
        answer: 1,
        why: "Warmth and wind speed up evaporation."
      },
      {
        q: "Which method separates iron filings from sand?",
        options: ["Filtering", "Evaporating", "Using a magnet", "Boiling"],
        answer: 2,
        why: "Iron is magnetic; sand is not."
      },
      {
        q: "A liquid has a fixed…",
        options: ["shape", "colour", "temperature", "volume"],
        answer: 3,
        why: "A liquid keeps its volume but takes the shape of its container."
      }
    ],
    written: {
      prompt: "Explain the water cycle in Mauritius in four or five sentences. Use the words evaporation, condensation and rain.",
      outline: "Sun heats sea/rivers; water evaporates into water vapour; vapour rises and cools; condensation forms clouds; water falls as rain and flows back to the sea. Correct use of the three words."
    },
    practice: [
      {
        prompt: "Sort into solids, liquids and gases: milk, stone, steam, coconut oil (on a hot day), air, sugar. Then name the change of state when ice cream drips in the sun.",
        outline: "Solids: stone, sugar. Liquids: milk, coconut oil (liquid on a hot day). Gases: steam, air. 1 mark each (6). Ice cream dripping: melting (1)."
      },
      {
        prompt: "Leena drops salt and sand into a glass of water by mistake. Describe, step by step, how she can get back dry sand and dry salt. Name the equipment and explain why each step works.",
        outline: "Stir so all the salt dissolves (1). Filter using filter paper and funnel: sand is insoluble and stays in the paper; salt solution passes through (2). Dry the sand in the sun / leave it to dry (1). Evaporate the water from the solution in a dish (sun or gentle heating): salt is left because only the water evaporates (2). Equipment named: funnel, filter paper, dish, (heat source) (1). Total 7."
      }
    ],
    cards: [
      ["Solid → liquid", "Melting."],
      ["Gas → liquid", "Condensation."],
      ["Give two irreversible changes", "Burning wood, cooking an egg (also rusting)."],
      ["What is a solution?", "A liquid with a substance dissolved in it, e.g. salt water."],
      ["How do you separate sand from water?", "Filter it."],
      ["Particles in a solid?", "Packed tightly, vibrating in place."],
      ["Three things that make sugar dissolve faster?", "Warm water, stirring, smaller pieces."]
    ]
  },
  {
    id: "water-cycle",
    grade: 6,
    title: "Water: the water cycle and saving water",
    summary: "How water moves between the sea, the sky and the land, how rain is measured, how water is made safe to drink, and why Mauritius must use water wisely.",
    sections: [
      {
        title: "The water cycle",
        body: "Water is always moving in a cycle:\n\n1. **Evaporation:** the Sun heats water in the sea, rivers and lakes. It turns into **water vapour** and rises.\n2. **Condensation:** high up, the vapour cools and turns into tiny droplets, forming **clouds**.\n3. **Precipitation:** the droplets join and fall as **rain**.\n4. **Collection:** rain runs into rivers, soaks into the ground or fills reservoirs, and flows back to the sea.\n\nPlants add water vapour to the air too, from their leaves (**transpiration**). Water that soaks into the ground and is stored in rocks is called **groundwater**; in Mauritius some of our water is pumped up from boreholes.\n\nThe water on Earth is used again and again: the water you drink today may once have been in the ocean, a cloud or a river far away. Most of the Earth's water is salty sea water; only a small part is fresh water we can drink.\n\nIn Mauritius, the **central plateau** gets much more rain than the coasts, because moist south-east trade winds rise over the high land and cool."
      },
      {
        title: "Saving water",
        body: "Mauritius stores water in **reservoirs** such as Mare aux Vacoas, Midlands and Bagatelle. In the dry season (around September to December) levels can fall and water cuts happen.\n\nWays to save water at home:\n\n- Turn off the tap while brushing your teeth.\n- Take short showers instead of baths.\n- Fix dripping taps.\n- Collect rainwater for the garden.\n- Water plants in the evening, when less evaporates.\n- Use a bucket, not a hose, to wash the car.\n- Reuse water from washing vegetables to water plants.\n\nKeeping rivers clean matters too: rubbish and chemicals pollute the water we drink, and plastic washed into the lagoon harms fish, turtles and coral."
      },
      {
        title: "Measuring rain and making water safe",
        body: "**Rainfall** is measured with a **rain gauge**: a container with a funnel that collects rain. The depth of water collected is measured in **millimetres (mm)**. The gauge should be placed in an open space, away from trees and buildings, and read at the same time each day.\n\n**Making water safe to drink.** Water from rivers and reservoirs can contain mud, tiny living things and germs. At a **water treatment plant** it is cleaned in steps:\n\n1. **Screening:** big objects like leaves and rubbish are removed.\n2. **Settling:** mud and small bits sink to the bottom.\n3. **Filtering:** water passes through layers of sand and gravel to trap tiny particles.\n4. **Disinfecting:** a small amount of **chlorine** kills germs.\n\nAt home, if water may not be safe (for example after a cyclone or a flood), **boil** it before drinking.\n\n**Water pollution** comes from rubbish, sewage, chemicals from farms (fertilisers and pesticides) and oil. Polluted water can make people ill and kill fish and plants."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Reading rainfall results.**\n\n*A class measured rain for one week (example data):*\n\n| Day | Mon | Tue | Wed | Thu | Fri |\n|---|---|---|---|---|---|\n| Rain (mm) | 12 | 0 | 8 | 25 | 5 |\n\n- Total: 12 + 0 + 8 + 25 + 5 = **50 mm**.\n- Wettest day: **Thursday** (25 mm).\n- Mean (average): 50 ÷ 5 = **10 mm per day**.\n\n**Example 2: How much water can you save?**\n\n*Suppose a running tap uses about 6 litres a minute. Ravi brushes his teeth for 2 minutes, twice a day, with the tap running.*\n\n- Each time: 6 × 2 = 12 litres.\n- Each day: 12 × 2 = **24 litres**.\n- In a week: 24 × 7 = **168 litres** that could be saved by turning off the tap.\n\n**Example 3: Explaining a fact.**\n\n*Why is it wetter in Curepipe than in Port-Louis?*\n\nCurepipe is on the high central plateau. Moist trade winds from the sea are forced to **rise** over the high land; the air **cools**, the water vapour **condenses** into clouds and falls as **rain**. Port-Louis is on the lower, sheltered west coast, so it gets less rain."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying clouds are made of water vapour.** Water vapour is an invisible gas; clouds are tiny **liquid droplets** formed by condensation.\n2. **Mixing up evaporation and condensation.** Evaporation: liquid → gas (heating). Condensation: gas → liquid (cooling).\n3. **Forgetting the Sun** as the energy that drives the water cycle.\n4. **Drawing the cycle with no arrows** or arrows going the wrong way: water rises as vapour, falls as rain.\n5. **Thinking clear water is always safe.** Germs are too small to see; water must be treated or boiled.\n6. **Forgetting units**: rainfall in mm, water used in litres."
      }
    ],
    facts: [
      {
        name: "Evaporation",
        note: "Liquid water turns to water vapour when heated."
      },
      {
        name: "Condensation",
        note: "Water vapour cools and turns back into liquid droplets: clouds."
      },
      {
        name: "Precipitation",
        note: "Water falling from clouds as rain, hail or snow."
      },
      {
        name: "Rain gauge",
        note: "Collects rain; rainfall is measured in millimetres (mm)."
      },
      {
        name: "Water treatment",
        note: "Screening, settling, filtering, then chlorine to kill germs."
      },
      {
        name: "Relief rain",
        note: "Moist winds rise over high land, cool and condense, so the central plateau is wetter."
      }
    ],
    quiz: [
      {
        q: "What forms when water vapour cools high in the sky?",
        options: ["Clouds", "Rivers", "Wind", "Salt"],
        answer: 0,
        why: "Condensation forms the droplets that make clouds."
      },
      {
        q: "Which stage is rain?",
        options: ["Evaporation", "Precipitation", "Condensation", "Collection"],
        answer: 1,
        why: "Precipitation is water falling from clouds."
      },
      {
        q: "Mare aux Vacoas is…",
        options: ["a mountain", "a beach", "a reservoir", "a river mouth"],
        answer: 2,
        why: "It is one of Mauritius's main reservoirs."
      },
      {
        q: "Which saves the most water?",
        options: ["A bath", "Leaving the tap running", "Washing the car daily", "A short shower"],
        answer: 3,
        why: "A short shower uses far less water than a bath."
      },
      {
        q: "What instrument measures rainfall?",
        options: ["A rain gauge", "A thermometer", "A compass", "A forcemeter"],
        answer: 0,
        why: "A rain gauge collects rain so its depth can be measured in mm."
      },
      {
        q: "In water treatment, what is added to kill germs?",
        options: ["Sugar", "Chlorine", "Sand", "Salt"],
        answer: 1,
        why: "A small amount of chlorine disinfects the water."
      },
      {
        q: "Rain on four days: 6 mm, 10 mm, 0 mm, 4 mm. What is the total?",
        options: ["16 mm", "18 mm", "20 mm", "24 mm"],
        answer: 2,
        why: "6 + 10 + 0 + 4 = 20 mm."
      },
      {
        q: "What drives the water cycle?",
        options: ["The Moon", "The wind only", "Fish", "Heat from the Sun"],
        answer: 3,
        why: "The Sun's heat evaporates water and starts the cycle."
      },
      {
        q: "After a cyclone, what should you do if tap water may be unsafe?",
        options: ["Boil it before drinking", "Add sugar", "Drink it quickly", "Put it in the fridge"],
        answer: 0,
        why: "Boiling kills germs in the water."
      },
      {
        q: "Water given off by plant leaves is called…",
        options: ["condensation", "transpiration", "precipitation", "germination"],
        answer: 1,
        why: "Transpiration is the loss of water vapour from leaves."
      }
    ],
    written: {
      prompt: "Draw and label the water cycle. Then write three sentences explaining why the central plateau of Mauritius is wetter than the coast.",
      outline: "Diagram with evaporation, condensation, precipitation, collection and arrows; explanation that moist trade winds rise over high land, cool, condense and fall as rain."
    },
    practice: [
      {
        prompt: "Give the correct word for each: a) liquid water turning into a gas; b) water vapour turning into droplets; c) water falling from clouds; d) water running into rivers and the sea.",
        outline: "a) evaporation b) condensation c) precipitation d) collection (accept run-off). 1 mark each (4)."
      },
      {
        prompt: "A family uses a hose to wash their car every week. Suppose the hose uses 15 litres a minute and they wash for 10 minutes; with a bucket they would use 2 buckets of 10 litres. a) How much water do they use with the hose each week? b) How much would they save each week with buckets? c) How much in 4 weeks? d) Give two other ways the family could save water, and explain why saving water matters in Mauritius in the dry season.",
        outline: "a) 15 × 10 = 150 litres (1). b) Bucket: 2 × 10 = 20 litres; saving 150 − 20 = 130 litres (2). c) 130 × 4 = 520 litres (1). d) Two sensible ways, e.g. fix dripping taps, short showers, collect rainwater (2); dry season Sept–Dec, reservoir levels fall, water cuts, rain is limited (1). Total 7."
      }
    ],
    cards: [
      ["Four stages of the water cycle?", "Evaporation, condensation, precipitation, collection."],
      ["What heats the water to start the cycle?", "The Sun."],
      ["One way to save water?", "Turn off the tap while brushing your teeth."],
      ["Rainfall is measured in…", "Millimetres (mm), with a rain gauge."],
      ["Why is chlorine added to drinking water?", "To kill germs."],
      ["Are clouds water vapour?", "No: they are tiny liquid droplets."],
      ["Name two reservoirs in Mauritius.", "Mare aux Vacoas, Midlands (also Bagatelle)."]
    ]
  },
  {
    id: "forces-g6",
    grade: 6,
    title: "Forces: pushes, pulls, friction and magnets",
    summary: "What forces do, mass and weight, balanced and unbalanced forces, friction, air and water resistance, floating, and how magnets attract and repel.",
    sections: [
      {
        title: "Forces and friction",
        body: "A **force** is a **push** or a **pull**. Forces can make things start moving, stop, speed up, slow down, change direction or change shape.\n\nForces are measured in **newtons (N)** with a forcemeter.\n\n- **Gravity** pulls everything towards the Earth. It gives us our **weight**.\n- **Friction** acts between surfaces and slows things down. Rough surfaces make more friction. Friction is useful (shoe grips, brakes) but wastes energy in machines.\n- **Air resistance** and **water resistance** are friction from air and water. **Streamlined** shapes, like a fish or a racing car, reduce them.\n\n**Reducing friction:** oil or grease on moving parts, smooth surfaces, wheels and ball bearings.\n\n**Increasing friction:** rough soles, tyre treads, sand on a slippery path. Friction between your hands rubbing together also makes **heat**.\n\nA **parachute** has a large surface, so air resistance is big and it falls slowly."
      },
      {
        title: "Magnets",
        body: "A magnet has a **north pole** and a **south pole**.\n\n- **Opposite poles attract** (N and S pull together).\n- **Like poles repel** (N and N push apart).\n\nMagnets attract **magnetic materials**: iron, steel, nickel and cobalt. They do **not** attract wood, plastic, copper, aluminium or paper.\n\nThe pull of a magnet is strongest at its **poles**. A magnet can work **without touching** and even through paper, plastic, wood or water.\n\nThe Earth acts like a giant magnet, so a **compass** needle points north. Magnets are used in fridge doors, speakers, motors and for sorting cans in recycling."
      },
      {
        title: "Mass, weight, balanced forces and floating",
        body: "**Mass** is the amount of matter in an object, measured in **kilograms (kg)**. **Weight** is the pull of gravity on that mass, a force measured in **newtons (N)**.\n\nOn Earth, each kilogram weighs about **10 N**. So a 3 kg bag of rice weighs about 3 × 10 = 30 N. On the Moon, gravity is weaker, so you would weigh less, but your mass would be the same.\n\n**Balanced and unbalanced forces.** Forces are shown with **arrows**: the direction of the arrow shows the direction of the force, and a longer arrow means a bigger force.\n\n- If two forces are **equal and opposite**, they are **balanced**: a still object stays still, a moving object keeps the same speed. *Two children pulling a rope equally hard: the rope does not move.*\n- If one force is **bigger**, the forces are **unbalanced**: the object speeds up, slows down or changes direction.\n\n**Floating and sinking.** Water pushes up on objects with a force called **upthrust**.\n\n- If upthrust **equals** the weight, the object **floats** (a boat, a coconut).\n- If the weight is **bigger** than the upthrust, the object **sinks** (a stone).\n\nA steel ship floats because its shape pushes aside a lot of water, giving a big upthrust."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Mass to weight.**\n\n*A school bag has a mass of 4.5 kg. What is its weight on Earth?*\n\nWeight ≈ mass × 10 = 4.5 × 10 = **45 N**.\n\n**Example 2: Balanced or unbalanced?**\n\n*A boat engine pushes forward with 500 N. Water resistance pushes back with 500 N.*\n\nThe forces are equal and opposite → **balanced** → the boat moves at a **steady speed**.\n\n*If the engine force rises to 700 N:* 700 − 500 = 200 N forward → **unbalanced** → the boat **speeds up**.\n\n**Example 3: A friction investigation.**\n\n*A toy car is released down the same slope onto different floors (example results):*\n\n| Surface | Distance travelled (cm) |\n|---|---|\n| Carpet | 40 |\n| Wood | 95 |\n| Tiles | 120 |\n\n- **Most friction:** carpet (shortest distance).\n- **Conclusion:** the rougher the surface, the more friction, and the shorter the distance the car travels.\n- Keep the same: car, slope height, release point.\n\n**Example 4: Magnets.**\n\n*A magnet picks up a steel pin but not a 'silver' coloured drink can.* The pin contains **iron**; the can is **aluminium**, which is not magnetic. Not all metals are magnetic!"
      },
      {
        title: "Common mistakes",
        body: "1. **Mixing up mass and weight.** Mass is in **kg**; weight is a force in **N**.\n2. **Thinking all metals are magnetic.** Only iron, steel, nickel and cobalt are; copper, aluminium, gold and silver are not.\n3. **Thinking a moving object must have an unbalanced force on it.** An object moving at a steady speed has **balanced** forces.\n4. **Saying friction is always bad.** Without friction we could not walk, hold a pencil or stop a bicycle.\n5. **Thinking heavy objects always sink.** Shape matters: a big steel ship floats because of a large upthrust.\n6. **Drawing force arrows without direction**, or the same length for different-sized forces."
      }
    ],
    facts: [
      {
        name: "Force",
        note: "A push or a pull, measured in newtons (N)."
      },
      {
        name: "Friction",
        note: "A force between surfaces that slows movement."
      },
      {
        name: "Magnetic poles",
        note: "Like poles repel; opposite poles attract."
      },
      {
        name: "Mass and weight",
        note: "Mass in kg; weight in N. On Earth, 1 kg weighs about 10 N."
      },
      {
        name: "Balanced forces",
        note: "Equal and opposite: no change in motion (still stays still, moving keeps the same speed)."
      },
      {
        name: "Upthrust",
        note: "The upward push of water; an object floats when upthrust equals its weight."
      }
    ],
    quiz: [
      {
        q: "What unit are forces measured in?",
        options: ["Newtons", "Kilograms", "Metres", "Litres"],
        answer: 0,
        why: "The newton (N)."
      },
      {
        q: "Which surface gives the most friction?",
        options: ["Ice", "Sandpaper", "Polished floor", "Glass"],
        answer: 1,
        why: "Sandpaper is the roughest."
      },
      {
        q: "Two north poles are brought together. They…",
        options: ["attract", "do nothing", "repel", "become south poles"],
        answer: 2,
        why: "Like poles repel."
      },
      {
        q: "Which object would a magnet pick up?",
        options: ["A copper coin", "An aluminium can", "A plastic spoon", "A steel paper clip"],
        answer: 3,
        why: "Steel contains iron, which is magnetic."
      },
      {
        q: "About how much does a 6 kg bag weigh on Earth?",
        options: ["6 N", "16 N", "60 N", "600 N"],
        answer: 2,
        why: "6 kg × 10 N per kg = 60 N."
      },
      {
        q: "Why does a parachute fall slowly?",
        options: ["It has no weight", "Gravity stops", "It is magnetic", "Its large surface makes big air resistance"],
        answer: 3,
        why: "A large surface pushes against a lot of air."
      },
      {
        q: "A car moves at a steady speed on a straight road. The forces on it are…",
        options: ["balanced", "unbalanced", "zero", "only gravity"],
        answer: 0,
        why: "Equal and opposite forces keep the speed the same."
      },
      {
        q: "What is the upward push of water on a floating object called?",
        options: ["Friction", "Upthrust", "Gravity", "Magnetism"],
        answer: 1,
        why: "Upthrust pushes up; when it equals the weight, the object floats."
      },
      {
        q: "Which is a way to reduce friction?",
        options: ["Adding sand", "Rough soles", "Oil on moving parts", "Tyre treads"],
        answer: 2,
        why: "Oil lets surfaces slide over each other more easily."
      },
      {
        q: "A tug-of-war team pulls with 400 N; the other team pulls with 300 N. What happens?",
        options: ["Nothing moves", "The 300 N team wins", "The rope breaks", "The rope moves towards the 400 N team"],
        answer: 3,
        why: "400 − 300 = 100 N unbalanced force towards the stronger team."
      }
    ],
    written: {
      prompt: "Plan a fair test to find which shoe sole has the most grip (friction). Say what you will change, what you will measure, and what you will keep the same.",
      outline: "Change: type of shoe/sole. Measure: force on a forcemeter to start the shoe sliding (or slope angle). Keep the same: surface, mass in the shoe, how it is pulled. Repeat readings for reliability."
    },
    practice: [
      {
        prompt: "Sort these into magnetic and not magnetic: iron nail, plastic ruler, steel scissors, copper wire, aluminium foil, nickel. Then say what happens when a north pole is brought near a south pole.",
        outline: "Magnetic: iron nail, steel scissors, nickel. Not magnetic: plastic ruler, copper wire, aluminium foil. 1 mark each (6). N near S: they attract / pull together (1)."
      },
      {
        prompt: "A fishing boat has a mass of 800 kg. a) What is its weight on Earth in newtons? b) The boat floats. How big is the upthrust? Explain. c) Its engine pushes it forward with 1 200 N, and water resistance is 900 N. Is it speeding up, slowing down or moving steadily? Show your working. d) Suggest why fishing boats have a pointed front.",
        outline: "a) 800 × 10 = 8 000 N (2). b) 8 000 N, because a floating object has upthrust equal to its weight (2). c) 1 200 − 900 = 300 N forward, unbalanced, so it speeds up (2). d) A pointed, streamlined front reduces water resistance (1). Total 7."
      }
    ],
    cards: [
      ["What gives us weight?", "Gravity."],
      ["Why are racing cars streamlined?", "To reduce air resistance."],
      ["Four magnetic metals?", "Iron, steel, nickel, cobalt."],
      ["Mass or weight: measured in newtons?", "Weight."],
      ["About how much does 1 kg weigh on Earth?", "About 10 N."],
      ["When does an object float?", "When upthrust equals its weight."],
      ["What do balanced forces do to a moving object?", "It keeps moving at the same speed in the same direction."]
    ]
  },
  {
    id: "electricity",
    grade: 6,
    title: "Electricity and circuits",
    summary: "Simple circuits and their symbols, what changes how bright a bulb is, conductors and insulators, where our electricity comes from, and staying safe.",
    sections: [
      {
        title: "Simple circuits",
        body: "A **circuit** is a complete loop that electricity flows round. A simple circuit has a **cell** (battery), **wires** and a **component** such as a bulb or buzzer.\n\nIf there is a **gap** in the circuit, electricity cannot flow and the bulb will not light. A **switch** opens and closes the gap.\n\nAdding **more cells** makes a bulb brighter. Adding **more bulbs** in a row makes each bulb dimmer.\n\nThe flow of electricity round a circuit is called the **current**. The cell gives the 'push' that makes the current flow; this push is measured in **volts (V)**. A small cell is often 1.5 V.\n\nOther things that change a circuit:\n\n- A **buzzer** sounds louder and a **motor** spins faster with more cells.\n- **Longer** or **thinner** wires let less current through, so a bulb is a little dimmer.\n- Too many cells can make a bulb **blow**: its thin wire (filament) melts and breaks the circuit."
      },
      {
        title: "Conductors, insulators and safety",
        body: "**Conductors** let electricity pass through: metals such as copper, iron and aluminium. **Graphite** (pencil 'lead') and **water with salt or dirt in it** also conduct.\n\n**Insulators** do not: plastic, rubber, wood, glass. Wires are copper inside plastic, so we can touch them safely.\n\n**Safety:**\n- Never touch sockets or plugs with wet hands.\n- Never push objects into sockets.\n- Stay away from fallen power lines, especially after a cyclone.\n- Do not plug too many things into one socket: it can overheat and start a fire.\n- Never fly kites near power lines.\n- Mains electricity can kill; batteries are safe for experiments."
      },
      {
        title: "Circuit symbols and where electricity comes from",
        body: "Scientists draw circuits with **symbols** so that everyone can read them.\n\n| Component | How the symbol looks |\n|---|---|\n| Cell | a long thin line and a short thick line side by side |\n| Battery | two or more cells joined |\n| Bulb | a circle with a cross inside |\n| Switch (open) | a line with a gap, the end lifted |\n| Switch (closed) | a straight line across the gap |\n| Buzzer | a half circle on a line |\n| Motor | a circle with M inside |\n| Wire | a straight line |\n\nCircuit diagrams are drawn with **straight lines** and **square corners**, using a ruler.\n\n**Where does our electricity come from?** Most electricity in Mauritius is made in **power stations** that burn fuels such as oil and coal. Some comes from **renewable** sources that will not run out: **bagasse** (the fibres left after crushing sugar cane), **hydroelectric** stations on rivers and reservoirs, **solar** panels and **wind**. Burning fuels releases carbon dioxide and pollution, so **saving electricity** helps the environment: switch off lights and fans when you leave a room, use LED bulbs, and unplug chargers."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Will the bulb light?**\n\n| Circuit | Lights? | Why |\n|---|---|---|\n| Cell, bulb, wires in a full loop | **yes** | complete circuit |\n| Both wires on the same end of the cell | **no** | the loop must go from one end of the cell to the other |\n| A plastic ruler between two wires | **no** | plastic is an insulator, so there is a gap |\n| A steel spoon between two wires | **yes** | steel is a conductor |\n| Switch open | **no** | gap in the circuit |\n\n**Example 2: Brighter or dimmer?**\n\n*Circuit A: 1 cell, 1 bulb. Circuit B: 2 cells, 1 bulb. Circuit C: 1 cell, 2 bulbs in a row.*\n\n- Brightest: **B** (more cells = more push for one bulb).\n- Dimmest: **C** (the push of one cell is shared by two bulbs).\n\n**Example 3: Testing materials.**\n\n*To test if a material conducts, put it in a gap in a working circuit.* If the bulb lights, it is a **conductor**; if not, an **insulator**. Results: aluminium foil ✔, coin ✔, pencil graphite ✔ (dimly), rubber ✘, paper ✘, wood ✘.\n\n**Example 4: Cells in a row.**\n\n*Three 1.5 V cells are joined end to end. What is the total push?* 3 × 1.5 = **4.5 V**."
      },
      {
        title: "Common mistakes",
        body: "1. **Thinking electricity is 'used up' in the bulb.** The current flows all the way round; the cell's energy is turned into light and heat.\n2. **Connecting both wires to the same end** of the cell. One wire must go to each end.\n3. **Thinking all metals are magnetic because they conduct.** Copper and aluminium conduct but are not magnetic.\n4. **Drawing pictures instead of symbols** in a circuit diagram, or drawing wavy wires.\n5. **Thinking pure water and wet hands are safe.** Tap water and wet skin conduct well enough to be dangerous with mains electricity.\n6. **Forgetting that a switch must be in the loop** to control the bulb."
      }
    ],
    facts: [
      {
        name: "Complete circuit",
        note: "Electricity flows only around a complete loop with no gaps."
      },
      {
        name: "Conductors",
        note: "Metals such as copper let electricity through."
      },
      {
        name: "Insulators",
        note: "Plastic, rubber, wood and glass do not let electricity through."
      },
      {
        name: "Volts",
        note: "The push of a cell; a small cell is often 1.5 V."
      },
      {
        name: "Renewable energy",
        note: "Sources that will not run out: sun, wind, water, bagasse."
      },
      {
        name: "Brightness",
        note: "More cells = brighter bulb; more bulbs in a row = dimmer bulbs."
      }
    ],
    quiz: [
      {
        q: "Which material is a good conductor?",
        options: ["Plastic", "Copper", "Rubber", "Wood"],
        answer: 1,
        why: "Copper is a metal and conducts electricity."
      },
      {
        q: "What does a switch do?",
        options: ["Makes electricity", "Opens and closes a gap in the circuit", "Stores electricity", "Makes the bulb brighter"],
        answer: 1,
        why: "A switch breaks or completes the circuit."
      },
      {
        q: "What happens if you add another cell?",
        options: ["The bulb is brighter", "The bulb goes out", "Nothing", "The bulb is dimmer"],
        answer: 0,
        why: "More cells push more electricity through the bulb."
      },
      {
        q: "Why are wires covered in plastic?",
        options: ["To look nice", "Plastic is an insulator, so they are safe to touch", "To make them conduct better", "To keep them cool"],
        answer: 1,
        why: "Plastic insulates."
      },
      {
        q: "What does a circle with a cross inside stand for in a circuit diagram?",
        options: ["A bulb", "A cell", "A switch", "A motor"],
        answer: 0,
        why: "The bulb symbol is a circle with a cross."
      },
      {
        q: "Bagasse, used to make electricity in Mauritius, comes from…",
        options: ["coal mines", "sugar cane", "sea water", "old tyres"],
        answer: 1,
        why: "Bagasse is the fibre left after sugar cane is crushed."
      },
      {
        q: "Two bulbs are put in a row with one cell. Compared with one bulb, each bulb is…",
        options: ["brighter", "the same", "dimmer", "off"],
        answer: 2,
        why: "The cell's push is shared between two bulbs."
      },
      {
        q: "Four 1.5 V cells are joined end to end. What is the total?",
        options: ["1.5 V", "4 V", "5.5 V", "6 V"],
        answer: 3,
        why: "4 × 1.5 = 6 V."
      },
      {
        q: "Which is the safest thing to do after a cyclone?",
        options: ["Keep away from fallen power lines", "Touch wires to see if they are live", "Move power lines with a stick", "Play near broken poles"],
        answer: 0,
        why: "Fallen lines may still carry deadly mains electricity."
      },
      {
        q: "Which object would make a bulb light if placed in a gap in the circuit?",
        options: ["A rubber band", "Aluminium foil", "A wooden stick", "A paper strip"],
        answer: 1,
        why: "Aluminium is a metal, so it conducts."
      }
    ],
    written: {
      prompt: "Draw or describe a circuit with a cell, a switch and a bulb. Explain what happens when the switch is open and when it is closed, and why.",
      outline: "Complete loop: cell, wires, switch, bulb. Switch open: gap, no current, bulb off. Switch closed: complete circuit, current flows, bulb lights."
    },
    practice: [
      {
        prompt: "Sort these into conductors and insulators: steel key, plastic pen, copper wire, glass marble, aluminium foil, rubber eraser. Then give one reason why the inside of a wire is copper.",
        outline: "Conductors: steel key, copper wire, aluminium foil. Insulators: plastic pen, glass marble, rubber eraser. 1 mark each (6). Copper is a good conductor and bends easily (1)."
      },
      {
        prompt: "Sam builds a circuit with one cell, one bulb and a switch, but the bulb does not light when he closes the switch. Give four different possible reasons and say how he could test each one. Then explain how he could make the bulb brighter, and one danger of going too far.",
        outline: "Four reasons with tests (4 × 1.5 = 6): cell is flat (try a new cell); bulb is broken/filament gone (try the bulb in a working circuit); loose connection or gap (check and tighten each joint); both wires on the same end of the cell (check one wire goes to each end); broken wire (swap the wire). Brighter: add another cell (1). Danger: too many cells can blow the bulb / make wires hot (1). Total 8."
      }
    ],
    cards: [
      ["What is an insulator?", "A material that does not let electricity through, e.g. plastic."],
      ["Why might a bulb not light?", "There is a gap in the circuit, or the cell or bulb is broken."],
      ["Two safety rules", "No wet hands near sockets; keep away from fallen power lines."],
      ["Symbol for a bulb?", "A circle with a cross inside."],
      ["What is bagasse?", "Sugar cane fibre burned to make electricity."],
      ["Push of a cell is measured in…", "Volts (V)."],
      ["Two ways to save electricity?", "Switch off lights and fans; use LED bulbs."]
    ]
  },
  {
    id: "light-sound",
    grade: 6,
    title: "Light, shadows and sound",
    summary: "How light travels, how we see, how mirrors reflect and shadows form, and how sounds are made by vibrations and travel to our ears.",
    sections: [
      {
        title: "Light and shadows",
        body: "**Light sources** give out light: the Sun, a lamp, a fire. The Moon is **not** a light source; it reflects sunlight.\n\nLight travels in **straight lines**. We see an object when light from it enters our eyes.\n\n- **Transparent** materials let light through (clear glass).\n- **Translucent** materials let some through (frosted glass, tissue paper).\n- **Opaque** materials block light (wood, metal) and make **shadows**.\n\nA shadow is longest when the light source is low, so shadows are long in the early morning and evening and shortest at midday.\n\nA shadow has the same **outline** as the object, but no colour or detail. Moving the object **closer to the light** makes its shadow **bigger**; moving it away makes the shadow smaller.\n\n**Never look straight at the Sun**: it can damage your eyes."
      },
      {
        title: "Sound",
        body: "Sounds are made when objects **vibrate**. A guitar string, a drum skin and your vocal cords all vibrate.\n\nSound travels as vibrations through a **medium**: solids, liquids and gases. It travels fastest through solids and **cannot travel through a vacuum** (empty space), so there is no sound in space.\n\n- **Pitch** is how high or low a sound is. Short, tight or thin strings vibrate faster and give a **higher** pitch.\n- **Volume** is how loud it is. Bigger vibrations make **louder** sounds.\n\nIn a wind instrument (a flute, a bottle you blow across), the **air inside** vibrates: a shorter column of air gives a higher pitch. On a drum, a tighter or smaller skin gives a higher pitch.\n\nWe hear when sound vibrations reach the ear and make the **eardrum** vibrate; the brain turns this into the sound we hear.\n\nLoud sounds can damage hearing; ear defenders protect workers."
      },
      {
        title: "How we see, reflection, and light versus sound",
        body: "**How we see.** Light travels from a source to an object, **bounces off** (reflects from) the object, and travels in a straight line **into our eyes**. We see a book because light from a lamp or the Sun reflects off it into our eyes. In a completely dark room, we see nothing.\n\n**Reflection.** Smooth, shiny surfaces such as **mirrors**, still water and polished metal reflect light well and give a clear **image**. A mirror reflects light at the **same angle** as it arrives. In a mirror, your image is **reversed** left to right.\n\nUses of mirrors: car rear-view mirrors, dentists' mirrors, and **periscopes** (two mirrors that let you see over a wall).\n\nLight-coloured and shiny surfaces reflect more light; dark, dull surfaces **absorb** more light and get warmer. That is why white clothes feel cooler in the Mauritian summer.\n\n**Light is much faster than sound.** In a thunderstorm, the lightning and thunder happen at the same moment, but you **see** the flash first and **hear** the thunder later. Sound travels about **1 km every 3 seconds** in air; light arrives almost instantly."
      },
      {
        title: "Worked examples",
        body: "**Example 1: How far away is the storm?**\n\n*Aryan sees lightning, then counts 12 seconds before he hears the thunder. About how far away is the storm?*\n\n1. Sound travels about 1 km every 3 seconds.\n2. 12 ÷ 3 = **4 km**.\n\n**Example 2: Shadow length during the day.**\n\n*A stick's shadow was measured (example results):*\n\n| Time | 8 am | 10 am | 12 noon | 2 pm | 4 pm |\n|---|---|---|---|---|---|\n| Shadow (cm) | 90 | 40 | 15 | 40 | 85 |\n\n- **Shortest** at noon, when the Sun is highest.\n- **Pattern:** the higher the Sun in the sky, the shorter the shadow.\n- Difference between 8 am and noon: 90 − 15 = **75 cm**.\n\n**Example 3: Changing pitch.**\n\n*Four bottles have different amounts of water. You tap each one with a spoon.*\n\nWhen you **tap** the glass, the glass and water vibrate: more water makes slower vibrations → **lower** pitch. When you **blow** across the top, the air vibrates: more water means a shorter air column → **higher** pitch.\n\n**Example 4: Explaining how you see a tree.** Light from the Sun hits the tree, reflects off it, and travels in straight lines into your eyes."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying light comes out of our eyes.** Light goes **into** our eyes from objects.\n2. **Calling the Moon or a mirror a light source.** They only reflect light.\n3. **Thinking a shadow shows colour or detail.** A shadow is just a dark area where light is blocked.\n4. **Mixing up pitch and volume.** Pitch = high or low; volume = loud or soft.\n5. **Thinking sound travels in space.** Space is a vacuum, with nothing to carry vibrations.\n6. **Forgetting that thunder comes from lightning.** They happen together; we hear thunder later because sound is slower."
      }
    ],
    facts: [
      {
        name: "Light travels",
        note: "In straight lines; opaque objects block it and make shadows."
      },
      {
        name: "Sound",
        note: "Made by vibrations; cannot travel through a vacuum."
      },
      {
        name: "Pitch",
        note: "Faster vibrations make a higher pitch."
      },
      {
        name: "How we see",
        note: "Light reflects off objects and travels into our eyes."
      },
      {
        name: "Reflection",
        note: "Smooth, shiny surfaces like mirrors bounce light back at the same angle."
      },
      {
        name: "Thunder distance",
        note: "Sound travels about 1 km every 3 seconds: seconds ÷ 3 = distance in km."
      }
    ],
    quiz: [
      {
        q: "Which is a light source?",
        options: ["A candle flame", "The Moon", "A mirror", "A white wall"],
        answer: 0,
        why: "A flame gives out its own light."
      },
      {
        q: "Frosted glass is…",
        options: ["transparent", "translucent", "opaque", "a light source"],
        answer: 1,
        why: "It lets some light through but you cannot see clearly."
      },
      {
        q: "When is your shadow shortest?",
        options: ["Early morning", "Evening", "Midday", "At night"],
        answer: 2,
        why: "The Sun is highest at midday."
      },
      {
        q: "How do you make a guitar note higher?",
        options: ["Loosen the string", "Use a longer string", "Pluck more gently", "Tighten the string"],
        answer: 3,
        why: "A tighter string vibrates faster, giving a higher pitch."
      },
      {
        q: "How do we see a book on a table?",
        options: ["Light comes from our eyes to the book", "The book gives out its own light", "Light reflects off the book into our eyes", "Sound bounces off the book"],
        answer: 2,
        why: "Light from a source reflects off the book and enters our eyes."
      },
      {
        q: "You count 6 seconds between lightning and thunder. The storm is about…",
        options: ["6 km away", "18 km away", "3 km away", "2 km away"],
        answer: 3,
        why: "6 ÷ 3 = 2 km."
      },
      {
        q: "What makes a sound louder?",
        options: ["Bigger vibrations", "Faster vibrations", "A vacuum", "A longer string"],
        answer: 0,
        why: "Volume depends on the size of the vibrations."
      },
      {
        q: "Which surface reflects light best?",
        options: ["Black cloth", "A mirror", "Wood", "Cardboard"],
        answer: 1,
        why: "Smooth, shiny surfaces like mirrors reflect light well."
      },
      {
        q: "Moving a toy closer to a torch makes its shadow…",
        options: ["smaller", "coloured", "bigger", "disappear"],
        answer: 2,
        why: "Closer to the light, the toy blocks more light, so the shadow is bigger."
      },
      {
        q: "Why do we see lightning before we hear thunder?",
        options: ["Lightning happens first", "Thunder is quieter", "Our eyes are closer", "Light travels much faster than sound"],
        answer: 3,
        why: "Both happen together, but light reaches us almost instantly."
      }
    ],
    written: {
      prompt: "Explain, in five or six sentences, how you hear a friend calling you from across the garden. Use the words vibrate, air, travel and ear.",
      outline: "Vocal cords vibrate; vibrations pass through the air; sound travels to the listener; the eardrum vibrates; the brain recognises the sound. Uses all four words correctly."
    },
    practice: [
      {
        prompt: "Sort into transparent, translucent and opaque: clear plastic bottle, tissue paper, book, window glass, frosted bathroom window, wooden door. Which ones make a dark shadow?",
        outline: "Transparent: clear plastic bottle, window glass. Translucent: tissue paper, frosted window. Opaque: book, wooden door. 1 mark each (6). Dark shadow: the opaque ones, book and wooden door (1)."
      },
      {
        prompt: "During a storm in Vacoas, Mia counts 15 seconds between a flash of lightning and the thunder. Ten minutes later, she counts 6 seconds. a) How far away was the storm each time? b) Is the storm coming closer or moving away? Explain. c) Explain why she sees the flash before she hears the thunder. d) Give one safety rule for a thunderstorm.",
        outline: "a) 15 ÷ 3 = 5 km; 6 ÷ 3 = 2 km (2). b) Coming closer, because the time gap is shorter / distance fell from 5 km to 2 km (2). c) Light travels much faster than sound, so the light arrives almost at once while the sound takes time (2). d) e.g. stay indoors, keep away from tall trees and open fields, do not swim (1). Total 7."
      }
    ],
    cards: [
      ["Why can't sound travel in space?", "There is no medium (it is a vacuum)."],
      ["Opaque means…", "Lets no light through."],
      ["Bigger vibrations make a sound…", "Louder."],
      ["How do we see objects?", "Light reflects off them into our eyes."],
      ["Lightning–thunder gap of 9 seconds: how far?", "About 3 km (9 ÷ 3)."],
      ["Pitch or volume: high or low?", "Pitch."],
      ["Is the Moon a light source?", "No: it reflects sunlight."]
    ]
  },
  {
    id: "earth-space",
    grade: 6,
    title: "The Earth, the Sun and the Moon",
    summary: "Why we have day and night, years and seasons, why the Moon seems to change shape, and the planets of the Solar System.",
    sections: [
      {
        title: "Day, night and years",
        body: "The **Earth spins** on its axis once every **24 hours**. The side facing the Sun has **day**; the side facing away has **night**. The Sun seems to rise in the **east** and set in the **west**.\n\nThe Sun does not really move across the sky: it **seems** to move because the Earth is turning. In the same way, trees seem to move past you when you are in a moving bus.\n\nWhen it is midday in Mauritius, it is night on the other side of the world. That is why countries have different **time zones**.\n\nThe Earth **orbits** (travels round) the Sun once every **365¼ days**: one **year**. Every four years we add a day, 29 February, to make a **leap year**.\n\nThe Earth's axis is **tilted**, which gives us seasons. Mauritius is in the **southern hemisphere**, so our summer is from November to April and our winter from May to October. When our half of the Earth leans **towards** the Sun, the Sun climbs higher in the sky, days are **longer** and it is warmer (summer). When it leans **away**, days are **shorter** and cooler (winter). Countries in the northern hemisphere, like France, have the opposite seasons."
      },
      {
        title: "The Moon and the Solar System",
        body: "The **Moon** orbits the Earth about once a month (it takes about **29½ days** to go from one full moon to the next). We see the part lit by the Sun, so its shape seems to change: **new moon, crescent, half (quarter), gibbous, full moon**, and back again. These are the **phases of the Moon**.\n\nThe Moon has no light of its own; one half is always lit by the Sun. At **new moon** the lit half faces away from us, so we see almost nothing; at **full moon** the whole lit half faces us.\n\nThe **Solar System** is the Sun and everything that orbits it. The eight planets, in order from the Sun:\n\n**M**ercury, **V**enus, **E**arth, **M**ars, **J**upiter, **S**aturn, **U**ranus, **N**eptune\n\n*My Very Easy Method Just Speeds Up Naming.*\n\nThe Sun is a **star**, much bigger than the Earth."
      },
      {
        title: "Sun, Earth and Moon: sizes and facts",
        body: "| Body | What it is | Facts |\n|---|---|---|\n| **Sun** | a star: a huge ball of very hot gas | gives out light and heat; over 100 times wider than the Earth |\n| **Earth** | a planet | the only planet known to have life; has liquid water and air we can breathe |\n| **Moon** | Earth's natural satellite | about a quarter of the Earth's width; no air; reflects sunlight |\n\nThe Sun, Earth and Moon are all roughly **spheres** (ball-shaped).\n\n**Inner planets** (Mercury, Venus, Earth, Mars) are small and **rocky**. **Outer planets** (Jupiter, Saturn, Uranus, Neptune) are huge and made mostly of **gas** or ice. **Jupiter** is the largest planet; **Mercury** is the smallest and closest to the Sun. **Venus** is the hottest, because its thick clouds trap heat.\n\nThe Sun's **gravity** holds the planets in their orbits; the Earth's gravity holds the Moon in its orbit.\n\nThe Moon's pull also causes the **tides**: the sea rises and falls about twice a day. You can see this in the lagoons of Mauritius, where reefs and sandbanks appear at low tide."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Length of a day.**\n\n*On a summer day in Mauritius, the Sun rises at 5:30 am and sets at 6:45 pm (example times). How long is the daylight?*\n\n1. From 5:30 am to 5:30 pm = **12 hours**.\n2. From 5:30 pm to 6:45 pm = **1 hour 15 minutes**.\n3. Total: **13 hours 15 minutes**.\n\nIn winter the day is shorter, because our half of the Earth leans away from the Sun.\n\n**Example 2: Leap years.**\n\n*Is 2028 a leap year?* Leap years come every 4 years; 2028 ÷ 4 = 507 exactly, so **yes**. 2027 ÷ 4 = 506.75 → **not** a leap year.\n\n**Example 3: Ordering the Moon's phases.**\n\nFrom new moon: **new moon → crescent → half (first quarter) → gibbous → full moon → gibbous → half (last quarter) → crescent → new moon**.\n\n**Example 4: Explaining sunrise.**\n\n*Why does the Sun 'rise' in the east?* The Earth spins from west to east. As Mauritius turns towards the Sun in the morning, the Sun comes into view over the **eastern** horizon. The Sun itself has not moved."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying the Sun moves round the Earth.** The Earth spins (day and night) and orbits the Sun (a year).\n2. **Thinking seasons happen because the Earth is closer to the Sun.** They are caused by the **tilt** of the Earth's axis.\n3. **Thinking the Earth's shadow causes the Moon's phases.** The phases come from how much of the Moon's lit half we can see.\n4. **Calling the Moon a light source.** It reflects sunlight.\n5. **Mixing up spinning and orbiting.** Spinning (rotating) on its axis = 1 day; orbiting the Sun = 1 year.\n6. **Thinking December is winter everywhere.** In Mauritius (southern hemisphere) December is summer."
      }
    ],
    facts: [
      {
        name: "Day and night",
        note: "Caused by the Earth spinning once every 24 hours."
      },
      {
        name: "A year",
        note: "The time for the Earth to orbit the Sun: 365¼ days."
      },
      {
        name: "Phases of the Moon",
        note: "The changing shape we see as the Moon orbits the Earth (about 29½ days from full moon to full moon)."
      },
      {
        name: "Seasons",
        note: "Caused by the tilt of the Earth's axis; Mauritius has summer from November to April."
      },
      {
        name: "Planets in order",
        note: "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."
      },
      {
        name: "Leap year",
        note: "366 days, every four years, with 29 February."
      }
    ],
    quiz: [
      {
        q: "What causes day and night?",
        options: ["The Earth spinning on its axis", "The Sun orbiting the Earth", "The Moon blocking the Sun", "Clouds"],
        answer: 0,
        why: "The Earth turns once every 24 hours."
      },
      {
        q: "How long does the Earth take to orbit the Sun?",
        options: ["24 hours", "365¼ days", "28 days", "12 hours"],
        answer: 1,
        why: "That is one year."
      },
      {
        q: "Which planet is closest to the Sun?",
        options: ["Venus", "Mars", "Mercury", "Earth"],
        answer: 2,
        why: "Mercury is the first planet."
      },
      {
        q: "In Mauritius, December is…",
        options: ["winter", "autumn", "spring", "summer"],
        answer: 3,
        why: "Mauritius is in the southern hemisphere, so December is summer."
      },
      {
        q: "Which is the largest planet?",
        options: ["Jupiter", "Saturn", "Earth", "Neptune"],
        answer: 0,
        why: "Jupiter is the biggest planet in the Solar System."
      },
      {
        q: "What causes the seasons?",
        options: ["The Moon's phases", "The tilt of the Earth's axis", "The Earth spinning", "Clouds blocking the Sun"],
        answer: 1,
        why: "The tilt makes each hemisphere lean towards or away from the Sun during the year."
      },
      {
        q: "The Sun rises at 6:00 am and sets at 5:30 pm. How long is the daylight?",
        options: ["10 h 30 min", "11 h", "11 h 30 min", "12 h 30 min"],
        answer: 2,
        why: "6:00 am to 5:30 pm is 11 hours 30 minutes."
      },
      {
        q: "Which year is a leap year?",
        options: ["2025", "2026", "2027", "2028"],
        answer: 3,
        why: "2028 divides exactly by 4."
      },
      {
        q: "What is the Sun?",
        options: ["A star", "A planet", "A moon", "A comet"],
        answer: 0,
        why: "The Sun is a star: a huge ball of hot gas that gives out light."
      },
      {
        q: "What mainly causes the tides in the sea?",
        options: ["The wind", "The pull of the Moon", "Rain", "Ships"],
        answer: 1,
        why: "The Moon's gravity pulls on the oceans, making the sea rise and fall."
      }
    ],
    written: {
      prompt: "Watch the Moon for a week (or look up photos) and draw its shape each night. Then explain in your own words why the Moon seems to change shape.",
      outline: "Drawings in a sensible sequence; explanation that the Moon does not make light, it reflects sunlight, and as it orbits the Earth we see different amounts of its lit half."
    },
    practice: [
      {
        prompt: "Complete each sentence: a) The Earth spins once every ___ hours. b) The Earth orbits the Sun once every ___ days. c) The planet after Earth is ___. d) The Sun rises in the ___ and sets in the ___.",
        outline: "a) 24 b) 365¼ (accept 365) c) Mars d) east, west. 1 mark per blank (5)."
      },
      {
        prompt: "Your cousin in France says: 'In December it is cold and dark early here, so it must be cold in Mauritius too.' Write a short reply (5–6 sentences) explaining why Mauritius has summer in December, using the words axis, tilt, hemisphere and daylight. Then work out how much longer a 13 h 10 min summer day is than a 10 h 55 min winter day.",
        outline: "Earth's axis is tilted (1); France is in the northern hemisphere, Mauritius in the southern (1); in December the southern hemisphere leans towards the Sun (1), so the Sun is higher, daylight is longer and it is warmer (1); the northern hemisphere leans away, so France has winter (1). Calculation: 13 h 10 min − 10 h 55 min = 2 h 15 min (2). Total 7."
      }
    ],
    cards: [
      ["The order of the planets?", "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."],
      ["Is the Sun a planet or a star?", "A star."],
      ["What is a leap year?", "A year with 366 days, every four years."],
      ["What causes the seasons?", "The tilt of the Earth's axis."],
      ["Spinning or orbiting: gives day and night?", "Spinning (once every 24 hours)."],
      ["What causes the tides?", "Mainly the pull of the Moon."],
      ["Largest planet?", "Jupiter."]
    ]
  },
  {
    id: "psac-revision-science",
    grade: 6,
    title: "PSAC revision: thinking like a scientist",
    summary: "Fair tests, measuring with the right equipment, working out averages, reading results and writing clear conclusions, with practice from the whole year.",
    sections: [
      {
        title: "Fair tests and variables",
        body: "In a **fair test** you change **only one thing** at a time.\n\n- **Independent variable:** what you change.\n- **Dependent variable:** what you measure.\n- **Control variables:** what you keep the same.\n\n*Question: Does the amount of water affect how tall a bean plant grows?*\n\n- Change: amount of water each day\n- Measure: height of the plant after two weeks\n- Keep the same: type of bean, soil, pot size, light, temperature\n\nRepeat the test and take an **average** to make results **reliable**.\n\nBefore you start, write a **prediction**: what you think will happen and **why**, using science you know. *I predict that plants given more water will grow taller, because plants need water for photosynthesis.*\n\nThink about **safety** too: hot water, glass, sharp tools and electricity need care and an adult nearby."
      },
      {
        title: "Results and conclusions",
        body: "Record results in a **table** with units in the headings. Show them in a **bar chart** (for groups) or a **line graph** (for changes over time).\n\nA good **conclusion** answers the question using the results:\n\n*The more water the bean plant got, the taller it grew, up to 50 ml a day. With 100 ml, it grew less, because the soil was waterlogged.*\n\nLook for **patterns** (*the more…, the more…*) and results that do not fit (**anomalies**), and suggest how to improve the test.\n\nA good graph has: a **title**, both **axes labelled with units**, an even **scale**, and points or bars plotted accurately with a ruler and sharp pencil."
      },
      {
        title: "Measuring and the year at a glance",
        body: "**Choose the right equipment and unit:**\n\n| To measure | Use | Unit |\n|---|---|---|\n| Length, height | ruler, tape measure | mm, cm, m |\n| Mass | balance or scales | g, kg |\n| Volume of a liquid | measuring cylinder or jug | ml, l |\n| Temperature | thermometer | °C |\n| Time | stopwatch, clock | s, min |\n| Force | forcemeter | N |\n| Rainfall | rain gauge | mm |\n\nRead a measuring cylinder at **eye level**, at the bottom of the curved water surface.\n\n**The year in one table:**\n\n| Topic | Big ideas to remember |\n|---|---|\n| Living things | MRS GREN; vertebrates and invertebrates; keys |\n| Plants | parts and jobs; photosynthesis; pollination, dispersal, germination |\n| Habitats | adaptation; food chains start with a producer; arrows show energy flow |\n| Human body | digestion order; heart, arteries, veins; balanced diet; hygiene |\n| Materials | solids, liquids, gases; changes of state; dissolving; separating |\n| Water | evaporation, condensation, precipitation, collection |\n| Forces | push or pull in N; friction; magnets; mass and weight |\n| Electricity | complete circuits; conductors and insulators; safety |\n| Light and sound | light in straight lines; shadows; vibrations; pitch and volume |\n| Earth and space | spin = day, orbit = year, tilt = seasons; Moon phases; planets |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Working out an average (mean).**\n\n*A ball was dropped three times from the same height. It bounced 42 cm, 45 cm and 48 cm.*\n\n1. Add: 42 + 45 + 48 = 135.\n2. Divide by the number of results: 135 ÷ 3 = **45 cm**.\n\n**Example 2: Spotting an anomaly.**\n\n*Time for sugar to dissolve (s): 30, 32, 70, 31.*\n\n- 70 s does not fit the pattern: it is an **anomaly** (maybe the water was not stirred).\n- Leave it out and repeat: mean of the others = (30 + 32 + 31) ÷ 3 = 93 ÷ 3 = **31 s**.\n\n**Example 3: Writing a full conclusion.**\n\n*Results: a toy car went 120 cm on tiles, 95 cm on wood and 40 cm on carpet.*\n\n> **Conclusion:** The rougher the surface, the shorter the distance the car travelled. The car went furthest on tiles (120 cm) and least far on carpet (40 cm). This is because rougher surfaces have more **friction**, which slows the car down.\n\nA top answer has three parts: the **pattern**, **numbers** from the results, and a **scientific reason**.\n\n**Example 4: Identifying variables.**\n\n*Does the temperature of water change how fast salt dissolves?*\n\n- Independent: water temperature. Dependent: time to dissolve. Control: amount of salt, amount of water, stirring, type of salt."
      },
      {
        title: "Common mistakes",
        body: "1. **Changing more than one thing** at a time: then you cannot tell which change made the difference.\n2. **Forgetting units** in table headings and answers: write *Height (cm)*, *Time (s)*.\n3. **Writing a conclusion with no evidence**: always quote numbers from the results.\n4. **Mixing up the variables**: you *change* the independent, *measure* the dependent.\n5. **Drawing a line graph for groups** (like types of shoe): use a bar chart for categories.\n6. **Dividing by the wrong number** when finding an average: divide by how many results you added."
      }
    ],
    facts: [
      {
        name: "Fair test",
        note: "Change one variable, measure one, keep all others the same."
      },
      {
        name: "Reliable results",
        note: "Repeat the test and take an average."
      },
      {
        name: "Conclusion",
        note: "Answers the question using a pattern in the results."
      },
      {
        name: "Mean (average)",
        note: "Add all the results, then divide by how many there are."
      },
      {
        name: "Prediction",
        note: "What you think will happen and why, written before the test."
      },
      {
        name: "Bar chart or line graph",
        note: "Bar chart for groups (categories); line graph for change over time or measured steps."
      }
    ],
    quiz: [
      {
        q: "In a test of which paper towel soaks up most water, what do you change?",
        options: ["The type of paper towel", "The amount of water", "The size of the towel", "The time"],
        answer: 0,
        why: "The type of towel is the independent variable."
      },
      {
        q: "Why repeat a test?",
        options: ["To make it longer", "To make results more reliable", "To change the answer", "To use more equipment"],
        answer: 1,
        why: "Averages reduce the effect of odd results."
      },
      {
        q: "Which graph best shows a plant's height each day?",
        options: ["Pie chart", "Pictogram", "Line graph", "Venn diagram"],
        answer: 2,
        why: "Line graphs show change over time."
      },
      {
        q: "An 'anomaly' is…",
        options: ["the best result", "the question", "the conclusion", "a result that does not fit the pattern"],
        answer: 3,
        why: "It stands out from the others."
      },
      {
        q: "What is the mean of 12, 15 and 18?",
        options: ["12", "14", "15", "45"],
        answer: 2,
        why: "12 + 15 + 18 = 45, and 45 ÷ 3 = 15."
      },
      {
        q: "Which equipment measures the volume of a liquid?",
        options: ["Thermometer", "Forcemeter", "Balance", "Measuring cylinder"],
        answer: 3,
        why: "A measuring cylinder measures volume in ml."
      },
      {
        q: "In a test of how temperature affects dissolving, what do you measure?",
        options: ["The time for the solid to dissolve", "The water temperature", "The size of the cup", "The type of spoon"],
        answer: 0,
        why: "The dependent variable is what you measure: the dissolving time."
      },
      {
        q: "Which pair is a correct food chain order?",
        options: ["shark → parrotfish → sea grass", "sea grass → parrotfish → shark", "parrotfish → sea grass → shark", "sea grass → shark → parrotfish"],
        answer: 1,
        why: "Food chains start with a producer and arrows point to the eater."
      },
      {
        q: "Which unit is used for force?",
        options: ["kilograms", "litres", "newtons", "degrees Celsius"],
        answer: 2,
        why: "Force is measured in newtons (N)."
      },
      {
        q: "Which of these is a good scientific conclusion?",
        options: ["It worked.", "The car was fun.", "Carpet is bad.", "The rougher the surface, the shorter the distance, because of more friction."],
        answer: 3,
        why: "It gives the pattern and a scientific reason."
      }
    ],
    written: {
      prompt: "Ice cubes were placed in four places and timed until they melted: fridge 95 min, classroom 32 min, sunny window 14 min, outside in shade 25 min. Draw a results table, say which place was warmest, and write a conclusion.",
      outline: "Table with place and time (minutes); sunny window warmest because the ice melted fastest; conclusion: the warmer the place, the faster ice melts; may suggest repeating or using the same size of ice cube."
    },
    practice: [
      {
        prompt: "Riya wants to find out if the size of a parachute changes how long it takes to fall. a) What should she change? b) What should she measure? c) Name three things she must keep the same.",
        outline: "a) the size (area) of the parachute (1). b) the time it takes to fall, in seconds (1). c) any three of: drop height, mass hanging under it, material, length of strings, same person timing, no wind/indoors (3). Total 5."
      },
      {
        prompt: "A class tested how far a toy car rolled after leaving ramps of different heights. Ramp 10 cm: 52, 48, 50 cm. Ramp 20 cm: 98, 102, 100 cm. Ramp 30 cm: 150, 146, 90 cm. a) Work out the mean distance for the 10 cm and 20 cm ramps. b) Which result is an anomaly? What should the class do about it? c) Work out a sensible mean for the 30 cm ramp. d) Write a conclusion with a pattern, numbers and a reason. e) Which type of graph would you draw?",
        outline: "a) 10 cm: (52 + 48 + 50) ÷ 3 = 50 cm; 20 cm: (98 + 102 + 100) ÷ 3 = 100 cm (2). b) 90 cm on the 30 cm ramp; leave it out and/or repeat that run (2). c) (150 + 146) ÷ 2 = 148 cm (1). d) The higher the ramp, the further the car rolled (e.g. 50 cm from 10 cm, about 148 cm from 30 cm); a higher ramp gives the car more speed/energy at the bottom (2). e) Line graph (ramp height is a measured number) — accept bar chart with a reason (1). Total 8."
      }
    ],
    cards: [
      ["Variable you change?", "Independent variable."],
      ["Variable you measure?", "Dependent variable."],
      ["Bar chart or line graph for change over time?", "Line graph."],
      ["How do you work out a mean?", "Add the results, divide by how many there are."],
      ["Three parts of a top conclusion?", "Pattern, numbers from the results, scientific reason."],
      ["What should a table heading include?", "The quantity and its unit, e.g. Time (s)."],
      ["Equipment to measure temperature?", "A thermometer (°C)."]
    ]
  },
];
