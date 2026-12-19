import type { HsStage } from "./types";

// Grade 6, the last year of primary school, ages 11 to 12. Leads to the Primary School
// Achievement Certificate (PSAC). Lessons follow the core PSAC subjects.

export const upperPrimary: HsStage = {
  id: "upper-primary",
  name: "Upper primary",
  ages: "11–12",
  grades: [6],
  milestone: "Primary School Achievement Certificate (PSAC) at the end of Grade 6",
  intro: "The last year of primary school: secure number skills, clear reading and writing in English and French, and the first steps in science and the history and geography of Mauritius.",
  subjects: [
    {
      id: "maths",
      lessons: [
        {
          id: "fractions",
          grade: 6,
          title: "Fractions: equivalent, adding and subtracting",
          summary: "What a fraction means, how to find equal fractions, and how to add and subtract fractions with different denominators.",
          sections: [
            {
              title: "What a fraction means",
              body: "A fraction shows **part of a whole**. In ¾ the bottom number (the **denominator**) says the whole is cut into 4 equal parts; the top number (the **numerator**) says we take 3 of them.\n\n**Equivalent fractions** are equal in value. Multiply or divide the top and bottom by the same number:\n\n- ½ = 2/4 = 3/6 = 4/8\n- 6/9 = 2/3 (divide both by 3)\n\nDividing top and bottom by their highest common factor gives the **simplest form**.",
            },
            {
              title: "Adding and subtracting fractions",
              body: "You can only add or subtract fractions with the **same denominator**.\n\n1. Find a common denominator (the lowest common multiple of the denominators).\n2. Change each fraction to an equivalent fraction with that denominator.\n3. Add or subtract the numerators. Keep the denominator.\n4. Simplify.\n\n**Example:** ⅔ + ¼. The LCM of 3 and 4 is 12. ⅔ = 8/12 and ¼ = 3/12. So 8/12 + 3/12 = **11/12**.\n\n**Mixed numbers** such as 2½ can be changed to improper fractions first: 2½ = 5/2.",
            },
          ],
          facts: [
            { name: "Denominator", note: "The bottom number: how many equal parts the whole is cut into." },
            { name: "Equivalent fractions", note: "Multiply or divide numerator and denominator by the same number." },
            { name: "Adding fractions", note: "Use a common denominator, add the numerators, keep the denominator, simplify." },
          ],
          quiz: [
            { q: "Which fraction is equal to 3/4?", options: ["6/8", "4/3", "3/8", "6/12"], answer: 0, why: "Multiply top and bottom of 3/4 by 2: 6/8." },
            { q: "What is 2/5 + 1/5?", options: ["3/10", "3/5", "2/25", "1/5"], answer: 1, why: "Same denominator: add the numerators, 2 + 1 = 3, so 3/5." },
            { q: "What is 1/2 + 1/3?", options: ["2/5", "1/6", "5/6", "2/6"], answer: 2, why: "Common denominator 6: 3/6 + 2/6 = 5/6." },
            { q: "Write 12/18 in its simplest form.", options: ["6/9", "2/3", "4/6", "3/2"], answer: 1, why: "The highest common factor of 12 and 18 is 6: 12÷6 = 2, 18÷6 = 3." },
          ],
          written: {
            prompt: "Priya ate 1/3 of a pizza and her brother ate 1/4 of the same pizza. What fraction of the pizza did they eat altogether, and what fraction is left? Show your working.",
            outline: "Common denominator 12. 1/3 = 4/12, 1/4 = 3/12. Eaten: 4/12 + 3/12 = 7/12. Left: 12/12 − 7/12 = 5/12. Clear working and both answers stated.",
          },
          cards: [
            ["What does the denominator tell you?", "How many equal parts the whole is divided into."],
            ["How do you make an equivalent fraction?", "Multiply or divide the top and bottom by the same number."],
            ["What must be the same before adding fractions?", "The denominators."],
          ],
        },
        {
          id: "decimals-percentages",
          grade: 6,
          title: "Decimals and percentages",
          summary: "Place value after the decimal point, and how fractions, decimals and percentages are three ways to show the same amount.",
          sections: [
            {
              title: "Decimal place value",
              body: "After the decimal point the places are **tenths**, **hundredths** and **thousandths**.\n\nIn 4.375: 4 ones, 3 tenths, 7 hundredths, 5 thousandths.\n\nTo **compare decimals**, line up the decimal points and compare digit by digit from the left: 0.45 is bigger than 0.405, because 5 hundredths is more than 0 hundredths.\n\nTo **multiply by 10, 100 or 1000**, move the digits 1, 2 or 3 places to the left: 3.6 × 100 = 360.",
            },
            {
              title: "Fractions, decimals and percentages",
              body: "**Per cent** means *out of 100*. So 35% = 35/100 = 0.35.\n\n| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 3/4 | 0.75 | 75% |\n| 1/10 | 0.1 | 10% |\n| 1/5 | 0.2 | 20% |\n\n**Finding a percentage of an amount:** 10% of Rs 450 is Rs 45 (divide by 10). So 30% is 3 × 45 = **Rs 135**.",
            },
          ],
          facts: [
            { name: "Per cent", note: "Means out of 100: 25% = 25/100 = 0.25." },
            { name: "10% of an amount", note: "Divide the amount by 10." },
            { name: "Multiplying by 100", note: "Digits move two places to the left: 2.35 × 100 = 235." },
          ],
          quiz: [
            { q: "What is 0.7 as a percentage?", options: ["7%", "70%", "0.7%", "700%"], answer: 1, why: "0.7 = 70/100 = 70%." },
            { q: "Which is the largest?", options: ["0.5", "0.45", "0.405", "0.054"], answer: 0, why: "Compare tenths: 0.5 has 5 tenths, the others have 4 or 0." },
            { q: "What is 25% of Rs 200?", options: ["Rs 25", "Rs 50", "Rs 75", "Rs 100"], answer: 1, why: "25% is a quarter; a quarter of 200 is 50." },
            { q: "What is 3/5 as a decimal?", options: ["0.35", "0.6", "3.5", "0.53"], answer: 1, why: "3/5 = 6/10 = 0.6." },
          ],
          written: {
            prompt: "A school bag costs Rs 800. In a sale the price is reduced by 15%. How much does the bag cost in the sale? Show your working.",
            outline: "10% of 800 = 80; 5% = 40; 15% = 120. Sale price 800 − 120 = Rs 680. Working shown, answer with units.",
          },
          cards: [
            ["What does per cent mean?", "Out of 100."],
            ["1/4 as a decimal and a percentage", "0.25 and 25%."],
            ["How do you find 10% of an amount?", "Divide it by 10."],
          ],
        },
        {
          id: "area-perimeter",
          grade: 6,
          title: "Perimeter and area",
          summary: "The distance around a shape and the space inside it, for rectangles, squares and triangles.",
          sections: [
            {
              title: "Perimeter",
              body: "The **perimeter** is the total distance around the outside of a shape. Add the lengths of all the sides.\n\n- Rectangle: perimeter = 2 × (length + width)\n- Square: perimeter = 4 × side\n\nA rectangle 8 cm long and 5 cm wide has perimeter 2 × (8 + 5) = **26 cm**. Perimeter is measured in units of length: mm, cm, m, km.",
            },
            {
              title: "Area",
              body: "The **area** is the amount of flat space inside a shape. It is measured in **square units**: cm², m².\n\n- Rectangle: area = length × width\n- Square: area = side × side\n- Triangle: area = ½ × base × height\n\nThe 8 cm by 5 cm rectangle has area 8 × 5 = **40 cm²**. A triangle with base 6 cm and height 4 cm has area ½ × 6 × 4 = **12 cm²**.\n\nFor an L-shape, split it into rectangles, find each area, and add them.",
            },
          ],
          facts: [
            { name: "Perimeter of a rectangle", note: "2 × (length + width)." },
            { name: "Area of a rectangle", note: "length × width, in square units." },
            { name: "Area of a triangle", note: "½ × base × height." },
          ],
          quiz: [
            { q: "A square has sides of 6 cm. What is its perimeter?", options: ["12 cm", "24 cm", "36 cm", "36 cm²"], answer: 1, why: "4 × 6 = 24 cm." },
            { q: "A rectangle is 7 m by 3 m. What is its area?", options: ["10 m²", "20 m²", "21 m²", "21 m"], answer: 2, why: "7 × 3 = 21, in square metres." },
            { q: "A triangle has base 10 cm and height 5 cm. Its area is:", options: ["50 cm²", "25 cm²", "15 cm²", "30 cm²"], answer: 1, why: "½ × 10 × 5 = 25 cm²." },
            { q: "Which unit is used for area?", options: ["cm", "km", "cm²", "kg"], answer: 2, why: "Area is measured in square units." },
          ],
          written: {
            prompt: "A garden is a rectangle 12 m long and 8 m wide. A fence goes all the way round it, and grass covers all of it. How much fencing is needed, and what area of grass is there? Show your working and use the right units.",
            outline: "Perimeter 2 × (12 + 8) = 40 m of fencing. Area 12 × 8 = 96 m² of grass. Correct units for each (m and m²).",
          },
          cards: [
            ["What is perimeter?", "The total distance around the outside of a shape."],
            ["Area of a triangle", "½ × base × height."],
            ["Units of area", "Square units, such as cm² or m²."],
          ],
        },
        {
          id: "data-averages",
          grade: 6,
          title: "Data and averages",
          summary: "Reading tables and bar charts, and finding the mean, median, mode and range of a set of numbers.",
          sections: [
            {
              title: "Reading data",
              body: "Data can be shown in **tables**, **bar charts**, **pictograms** and **line graphs**. Always read the **title**, the **labels** on each axis and the **scale** before you answer.\n\nOn a bar chart, the height of each bar shows how many. On a line graph, the line shows how something changes over time, for example the temperature in Port Louis each month.",
            },
            {
              title: "Mean, median, mode and range",
              body: "For the marks 4, 7, 7, 8, 9:\n\n- **Mean** (average): add them and divide by how many: (4 + 7 + 7 + 8 + 9) ÷ 5 = 35 ÷ 5 = **7**\n- **Median**: the middle value when in order: **7**\n- **Mode**: the most common value: **7**\n- **Range**: largest minus smallest: 9 − 4 = **5**\n\nIf there is an even number of values, the median is halfway between the two middle values.",
            },
          ],
          facts: [
            { name: "Mean", note: "Total of the values divided by the number of values." },
            { name: "Median", note: "The middle value when the values are in order." },
            { name: "Range", note: "Largest value minus smallest value." },
          ],
          quiz: [
            { q: "What is the mean of 2, 4, 6 and 8?", options: ["4", "5", "6", "20"], answer: 1, why: "2 + 4 + 6 + 8 = 20; 20 ÷ 4 = 5." },
            { q: "What is the mode of 3, 5, 5, 6, 9?", options: ["3", "5", "6", "9"], answer: 1, why: "5 appears most often." },
            { q: "What is the range of 12, 4, 9, 15?", options: ["11", "3", "15", "4"], answer: 0, why: "15 − 4 = 11." },
            { q: "What is the median of 1, 3, 8, 10, 12?", options: ["3", "6.8", "8", "10"], answer: 2, why: "In order, the middle (third) value is 8." },
          ],
          written: {
            prompt: "Five friends scored 12, 15, 9, 15 and 14 in a spelling test. Find the mean, median, mode and range of their scores. Show your working.",
            outline: "In order 9, 12, 14, 15, 15. Mean 65 ÷ 5 = 13. Median 14. Mode 15. Range 15 − 9 = 6. Working shown for the mean.",
          },
          cards: [
            ["How do you find the mean?", "Add all the values, then divide by how many there are."],
            ["What is the mode?", "The value that appears most often."],
            ["What is the range?", "Largest value minus smallest value."],
          ],
        },
      ],
    },
    {
      id: "english",
      lessons: [
        {
          id: "parts-of-speech",
          grade: 6,
          title: "Parts of speech",
          summary: "Nouns, verbs, adjectives, adverbs, pronouns and prepositions: what each word does in a sentence.",
          sections: [
            {
              title: "The main word classes",
              body: "- **Noun**: a person, place, thing or idea: *girl, Curepipe, table, happiness*. **Proper nouns** start with a capital letter: *Mauritius, Monday*.\n- **Verb**: an action or state: *run, think, is*.\n- **Adjective**: describes a noun: *a* ***tall*** *tree*.\n- **Adverb**: describes a verb, often ending in *-ly*: *she sang* ***softly***.\n- **Pronoun**: takes the place of a noun: *he, she, it, they, we*.\n- **Preposition**: shows position or time: *on, under, before, between*.\n- **Conjunction**: joins words or clauses: *and, but, because, although*.",
            },
            {
              title: "Finding them in a sentence",
              body: "*The* ***excited*** *(adjective)* ***children*** *(noun)* ***ran*** *(verb)* ***quickly*** *(adverb)* ***to*** *(preposition) the* ***beach*** *(noun)* ***because*** *(conjunction)* ***they*** *(pronoun) wanted to swim.*\n\nTip: ask what job the word is doing. *Run* is a verb in *I run*, but a noun in *a long run*.",
            },
          ],
          facts: [
            { name: "Noun", note: "Names a person, place, thing or idea." },
            { name: "Adverb", note: "Describes how, when or where an action happens; often ends in -ly." },
            { name: "Conjunction", note: "Joins words or clauses: and, but, because, although." },
          ],
          quiz: [
            { q: "In “The dog barked loudly”, which word is an adverb?", options: ["dog", "barked", "loudly", "The"], answer: 2, why: "Loudly tells us how the dog barked." },
            { q: "Which word is a proper noun?", options: ["city", "Port Louis", "river", "happy"], answer: 1, why: "Port Louis names a particular place and starts with capitals." },
            { q: "In “She smiled”, “She” is a:", options: ["noun", "pronoun", "verb", "adjective"], answer: 1, why: "She takes the place of a person's name." },
            { q: "Which word is a preposition?", options: ["under", "quickly", "blue", "jump"], answer: 0, why: "Under shows position." },
          ],
          written: {
            prompt: "Write two sentences about your favourite place in Mauritius. Then underline (or list) one noun, one verb, one adjective and one adverb you used.",
            outline: "Two correct sentences with capital letters and full stops. One correctly identified example each of noun, verb, adjective and adverb.",
          },
          cards: [
            ["What does an adjective do?", "Describes a noun."],
            ["Give three conjunctions", "and, but, because (also: although, so, or)."],
            ["What is a pronoun?", "A word that takes the place of a noun: he, she, it, they."],
          ],
        },
        {
          id: "punctuation",
          grade: 6,
          title: "Punctuation that makes sense",
          summary: "Capital letters, full stops, commas, question and exclamation marks, apostrophes and speech marks.",
          sections: [
            {
              title: "Ending and joining sentences",
              body: "Every sentence starts with a **capital letter** and ends with a **full stop (.)**, **question mark (?)** or **exclamation mark (!)**.\n\n**Commas (,)** separate items in a list: *We bought mangoes, lychees and pineapples.* They also follow an opening phrase: *After lunch, we went to the beach.*",
            },
            {
              title: "Apostrophes and speech marks",
              body: "**Apostrophes (')** do two jobs:\n- show a letter is missing: *do not → don't, it is → it's*\n- show ownership: *the girl's bag* (one girl), *the girls' bags* (more than one girl)\n\nNote: *its* (belonging to it) has **no** apostrophe: *The cat licked its paw.*\n\n**Speech marks (\" \")** go around the words someone says: *\"Can we go now?\" asked Ravi.* The punctuation of the speech goes **inside** the speech marks, and each new speaker starts a new line.",
            },
          ],
          facts: [
            { name: "Apostrophe for missing letters", note: "don't = do not; it's = it is." },
            { name: "Its / it's", note: "its = belonging to it; it's = it is." },
            { name: "Speech marks", note: "Go around the spoken words; the speech's punctuation stays inside them." },
          ],
          quiz: [
            { q: "Which is correct?", options: ["The dog wagged it's tail.", "The dog wagged its tail.", "The dog wagged its' tail.", "The dog wagged its's tail."], answer: 1, why: "Its (belonging to it) has no apostrophe." },
            { q: "Which sentence is punctuated correctly?", options: ["\"Where are you going?\" asked Mum.", "\"Where are you going\"? asked Mum.", "Where are you going? \"asked Mum.\"", "\"Where are you going asked Mum?\""], answer: 0, why: "The question mark belongs to the speech, so it goes inside the speech marks." },
            { q: "“The teachers' room” means a room belonging to:", options: ["one teacher", "more than one teacher", "nobody", "a pupil"], answer: 1, why: "The apostrophe after the s shows a plural owner." },
            { q: "What is missing: “we went to grand baie on saturday”", options: ["Commas", "Capital letters and a full stop", "An apostrophe", "Speech marks"], answer: 1, why: "We, Grand Baie and Saturday need capitals, and the sentence needs a full stop." },
          ],
          written: {
            prompt: "Write a short conversation (four lines) between two friends planning a picnic. Use speech marks, commas, a question mark and at least one apostrophe correctly.",
            outline: "Speech marks around spoken words with punctuation inside; new line for each speaker; at least one correct question mark, comma and apostrophe; capital letters at sentence starts.",
          },
          cards: [
            ["When does a sentence need a question mark?", "When it asks a question."],
            ["the girl's bag / the girls' bags", "One girl owns it / more than one girl own them."],
            ["Where does the punctuation of speech go?", "Inside the speech marks."],
          ],
        },
        {
          id: "reading-comprehension",
          grade: 6,
          title: "Reading for meaning",
          summary: "How to read a passage carefully, find facts, work out meanings from context, and answer in full sentences.",
          sections: [
            {
              title: "A strategy for any passage",
              body: "1. **Skim** the whole passage first to get the main idea.\n2. **Read the questions**, then read the passage again carefully.\n3. **Underline** the part of the text that answers each question.\n4. Answer in **full sentences**, using your own words where you can.\n\nThere are three kinds of question:\n- **Finding** questions: the answer is written in the text.\n- **Thinking** questions (inference): you use clues to work out what the writer means.\n- **Word** questions: you explain what a word means *in this passage*.",
            },
            {
              title: "Practice passage",
              body: "> *The dodo lived only on Mauritius. It was a large bird that could not fly, because it had no enemies on the island and no need to escape. When sailors arrived in the 1600s, they brought rats, pigs and monkeys that ate the dodo's eggs. By about 1680 the dodo had disappeared for ever.*\n\n- Finding: *Where did the dodo live?* It lived only on Mauritius.\n- Thinking: *Why did the dodo not need to fly?* It had no enemies on the island, so it never needed to escape.\n- Word: *What does “disappeared for ever” mean here?* It became extinct: no dodos were left anywhere.",
            },
          ],
          facts: [
            { name: "Skim and scan", note: "Skim for the main idea; scan for a particular fact." },
            { name: "Inference", note: "Working out what the writer means from clues in the text." },
            { name: "The dodo", note: "A flightless bird found only on Mauritius, extinct by about 1680." },
          ],
          quiz: [
            { q: "What should you do first with a new passage?", options: ["Answer the questions", "Skim it for the main idea", "Copy it out", "Look up every word"], answer: 1, why: "Skimming first gives you the main idea." },
            { q: "According to the passage, why did the dodo disappear?", options: ["It flew away", "Animals the sailors brought ate its eggs", "The island became too cold", "It had too many enemies before 1600"], answer: 1, why: "Rats, pigs and monkeys ate the dodo's eggs." },
            { q: "An inference question asks you to:", options: ["copy a sentence", "work out meaning from clues", "count the words", "give the title"], answer: 1, why: "Inference means reading between the lines." },
            { q: "How should you usually answer comprehension questions?", options: ["One word", "In full sentences", "With a drawing", "With a question"], answer: 1, why: "Full sentences show you understood." },
          ],
          written: {
            prompt: "Read the dodo passage again. In three or four full sentences, explain in your own words how people's arrival in Mauritius led to the end of the dodo.",
            outline: "Sailors arrived in the 1600s; they brought rats, pigs and monkeys; these ate dodo eggs; the dodo could not fly or escape; it was extinct by about 1680. Own words, full sentences, correct order of events.",
          },
          cards: [
            ["Three kinds of comprehension question", "Finding, thinking (inference) and word questions."],
            ["What does skim mean?", "Read quickly to get the main idea."],
            ["When did the dodo disappear?", "By about 1680."],
          ],
        },
        {
          id: "narrative-writing",
          grade: 6,
          title: "Writing a story",
          summary: "Plan and write a short story with a clear beginning, middle and end, interesting words and paragraphs.",
          sections: [
            {
              title: "Plan before you write",
              body: "A good story has:\n- **Beginning**: who, where and when. Hook the reader with an interesting first sentence.\n- **Middle**: a problem or adventure that builds up.\n- **End**: how the problem is solved and how the character feels.\n\nSpend five minutes making a plan: three boxes for beginning, middle and end, with key words in each.",
            },
            {
              title: "Make it interesting",
              body: "- Use **paragraphs**: start a new one when the time, place or speaker changes.\n- Use **the senses**: what the character sees, hears, smells, feels.\n- Choose **strong verbs**: *dashed* instead of *went quickly*.\n- Mix **short and long sentences**: *The lights went out. Somewhere in the dark house, a door creaked slowly open.*\n- **Show, don't tell**: instead of *She was scared*, write *Her hands shook as she reached for the door.*\n- Read your story again and check spelling and punctuation.",
            },
          ],
          facts: [
            { name: "Story structure", note: "Beginning (who, where, when), middle (problem), end (solution)." },
            { name: "New paragraph", note: "When the time, place, speaker or topic changes." },
            { name: "Show, don't tell", note: "Describe actions and details that show a feeling, instead of naming it." },
          ],
          quiz: [
            { q: "Which is the best story opening?", options: ["This is my story.", "One day I went out.", "The storm hit Mahébourg just as the fishing boats turned for home.", "I will write about a storm."], answer: 2, why: "It sets the place, the time and a problem, and makes us want to read on." },
            { q: "Which verb is the strongest?", options: ["went", "moved", "sprinted", "got"], answer: 2, why: "Sprinted shows exactly how the character moved." },
            { q: "When should you start a new paragraph?", options: ["Every sentence", "When the time, place or speaker changes", "Never", "Only at the end"], answer: 1, why: "Paragraphs show a change." },
            { q: "Which sentence “shows” rather than “tells”?", options: ["He was angry.", "He slammed the door and stamped up the stairs.", "He felt angry.", "He was very very angry."], answer: 1, why: "The actions show the anger." },
          ],
          written: {
            prompt: "Write a story of about 150 to 200 words called “The Lost Key”. Plan it first with a beginning, middle and end.",
            outline: "Clear beginning (characters, setting), middle (problem: the key is lost, search), end (resolution). Paragraphs; varied sentences; at least two strong verbs or sensory details; mostly correct spelling and punctuation; around the word count.",
          },
          cards: [
            ["Three parts of a story", "Beginning, middle and end."],
            ["Show, don't tell: example", "“Her hands shook” instead of “she was scared”."],
            ["Why mix short and long sentences?", "It changes the pace and keeps the reader interested."],
          ],
        },
      ],
    },
    {
      id: "french",
      lessons: [
        {
          id: "present-tense",
          grade: 6,
          title: "Le présent des verbes du premier groupe",
          summary: "How to conjugate regular -er verbs in the present tense, and the key irregular verbs être and avoir.",
          sections: [
            {
              title: "Les verbes en -er",
              body: "Most French verbs end in **-er** (verbes du premier groupe): *parler, jouer, manger, chanter*.\n\nTake off **-er** and add the endings:\n\n| | parler |\n|---|---|\n| je | parl**e** |\n| tu | parl**es** |\n| il / elle / on | parl**e** |\n| nous | parl**ons** |\n| vous | parl**ez** |\n| ils / elles | parl**ent** |\n\nNote: *manger* keeps an **e** with nous: *nous mangeons*.",
            },
            {
              title: "Être et avoir",
              body: "Two very important irregular verbs:\n\n| | être (to be) | avoir (to have) |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il / elle | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils / elles | sont | ont |\n\n*Je suis à l'école. Nous avons un chien.*",
            },
          ],
          facts: [
            { name: "Terminaisons -er au présent", note: "-e, -es, -e, -ons, -ez, -ent." },
            { name: "Être", note: "je suis, tu es, il est, nous sommes, vous êtes, ils sont." },
            { name: "Avoir", note: "j'ai, tu as, il a, nous avons, vous avez, ils ont." },
          ],
          quiz: [
            { q: "Nous ___ (jouer) au football.", options: ["jouons", "jouez", "jouent", "joue"], answer: 0, why: "Avec nous, la terminaison est -ons." },
            { q: "Elles ___ (être) contentes.", options: ["est", "sommes", "sont", "êtes"], answer: 2, why: "Être avec elles : sont." },
            { q: "Tu ___ (avoir) un vélo.", options: ["as", "a", "ai", "avez"], answer: 0, why: "Avoir avec tu : as." },
            { q: "Vous ___ (chanter) très bien.", options: ["chantons", "chantez", "chantent", "chantes"], answer: 1, why: "Avec vous, la terminaison est -ez." },
          ],
          written: {
            prompt: "Écris cinq phrases sur ta famille au présent. Utilise au moins trois verbes en -er différents, et les verbes être et avoir.",
            outline: "Cinq phrases correctes au présent; au moins trois verbes en -er bien conjugués; être et avoir utilisés correctement; majuscules et points.",
          },
          cards: [
            ["Terminaisons des verbes en -er au présent", "-e, -es, -e, -ons, -ez, -ent"],
            ["Être : nous / vous / ils", "nous sommes, vous êtes, ils sont"],
            ["Avoir : je / il / ils", "j'ai, il a, ils ont"],
          ],
        },
        {
          id: "accord-adjectif",
          grade: 6,
          title: "Le genre, le nombre et l'accord de l'adjectif",
          summary: "Masculine and feminine, singular and plural nouns, and how adjectives agree with them.",
          sections: [
            {
              title: "Masculin, féminin, singulier, pluriel",
              body: "Every French noun is **masculin** (*le, un*) or **féminin** (*la, une*): *le livre, la table*.\n\nTo make most nouns **plural**, add **-s**: *un chat → des chats*. Nouns ending in **-eau** take **-x**: *un bateau → des bateaux*. Most nouns ending in **-al** become **-aux**: *un cheval → des chevaux*.",
            },
            {
              title: "L'accord de l'adjectif",
              body: "An adjective **agrees** with its noun:\n\n- feminine: add **-e**: *un petit garçon → une petite fille*\n- plural: add **-s**: *des petits garçons, des petites filles*\n\nSome change more: *beau → belle, blanc → blanche, heureux → heureuse, gentil → gentille*.\n\nAdjectives that already end in **-e** do not change in the feminine: *un élève* ***calme***, *une élève* ***calme***.",
            },
          ],
          facts: [
            { name: "Féminin de l'adjectif", note: "En général, on ajoute -e : grand → grande." },
            { name: "Pluriel", note: "En général, on ajoute -s ; -eau → -eaux ; -al → -aux." },
            { name: "Adjectifs en -e", note: "Ne changent pas au féminin : calme, rapide." },
          ],
          quiz: [
            { q: "une maison ___ (grand)", options: ["grand", "grande", "grands", "grandes"], answer: 1, why: "Maison est féminin singulier : grande." },
            { q: "Le pluriel de « un oiseau » est :", options: ["des oiseaus", "des oiseaux", "des oiseau", "des oiseauxs"], answer: 1, why: "Les noms en -eau prennent -x." },
            { q: "des fleurs ___ (blanc)", options: ["blancs", "blanches", "blanc", "blanche"], answer: 1, why: "Fleurs est féminin pluriel ; blanc devient blanche, puis blanches." },
            { q: "Le féminin de « heureux » est :", options: ["heureuxe", "heureuse", "heureusse", "heureux"], answer: 1, why: "-eux devient -euse." },
          ],
          written: {
            prompt: "Décris ta maison ou ton quartier en cinq phrases. Utilise au moins six adjectifs bien accordés (masculin, féminin, singulier, pluriel).",
            outline: "Cinq phrases; au moins six adjectifs; accords en genre et en nombre corrects; déterminants corrects (le/la/les, un/une/des).",
          },
          cards: [
            ["beau au féminin", "belle"],
            ["un cheval au pluriel", "des chevaux"],
            ["Comment accorde-t-on un adjectif au féminin pluriel ?", "On ajoute -es : petites."],
          ],
        },
        {
          id: "la-phrase",
          grade: 6,
          title: "Les types de phrases et la ponctuation",
          summary: "Declarative, interrogative, exclamative and imperative sentences, and the negative form.",
          sections: [
            {
              title: "Quatre types de phrases",
              body: "- **Déclarative** : elle donne une information. *Il pleut à Curepipe.*\n- **Interrogative** : elle pose une question. *Est-ce que tu viens ?*\n- **Exclamative** : elle exprime une émotion. *Quelle belle plage !*\n- **Impérative** : elle donne un ordre ou un conseil. *Ferme la porte.*\n\nEn français, on met une **espace** avant ? ! et : .",
            },
            {
              title: "La forme négative",
              body: "Pour mettre une phrase à la forme négative, on entoure le verbe avec **ne ... pas** : *Je mange → Je* ***ne*** *mange* ***pas****.*\n\nDevant une voyelle, *ne* devient **n'** : *Il* ***n'****aime* ***pas*** *le poisson.*\n\nAutres négations : **ne ... jamais** (never), **ne ... plus** (no longer), **ne ... rien** (nothing).",
            },
          ],
          facts: [
            { name: "Phrase interrogative", note: "Pose une question et se termine par un point d'interrogation." },
            { name: "Forme négative", note: "ne ... pas autour du verbe ; n' devant une voyelle." },
            { name: "Phrase impérative", note: "Donne un ordre ou un conseil : Écoute bien." },
          ],
          quiz: [
            { q: "« Range ta chambre. » est une phrase :", options: ["déclarative", "interrogative", "exclamative", "impérative"], answer: 3, why: "Elle donne un ordre." },
            { q: "La forme négative de « Elle aime le riz » est :", options: ["Elle aime pas le riz.", "Elle n'aime pas le riz.", "Elle ne aime pas le riz.", "Elle aime ne pas le riz."], answer: 1, why: "ne devient n' devant aime, et pas se place après le verbe." },
            { q: "Quelle phrase est exclamative ?", options: ["Il fait beau.", "Fait-il beau ?", "Comme il fait beau !", "Regarde le ciel."], answer: 2, why: "Elle exprime une émotion et se termine par !" },
            { q: "« Je ne mange jamais de piment » veut dire :", options: ["I always eat chilli", "I never eat chilli", "I no longer eat chilli", "I eat nothing"], answer: 1, why: "ne ... jamais = never." },
          ],
          written: {
            prompt: "Écris quatre phrases sur le thème de la plage : une déclarative, une interrogative, une exclamative et une impérative. Puis mets la phrase déclarative à la forme négative.",
            outline: "Quatre types corrects avec la bonne ponctuation; forme négative correcte (ne/n' ... pas autour du verbe).",
          },
          cards: [
            ["Les quatre types de phrases", "déclarative, interrogative, exclamative, impérative"],
            ["ne ... plus", "no longer / not any more"],
            ["Négation devant une voyelle", "n' : Il n'est pas là."],
          ],
        },
        {
          id: "lecture-ecriture",
          grade: 6,
          title: "Écrire une lettre ou un message",
          summary: "How to write a short informal letter or email in French: greeting, paragraphs, closing.",
          sections: [
            {
              title: "La lettre amicale",
              body: "Une lettre à un ami ou à un membre de la famille contient :\n\n1. **Le lieu et la date** en haut à droite : *Rose-Hill, le 12 mars*\n2. **La formule d'appel** : *Cher Paul,* / *Chère Anaïs,*\n3. **Le corps** : des paragraphes courts. Donne des nouvelles, pose des questions.\n4. **La formule finale** : *À bientôt,* / *Grosses bises,* / *Amitiés,*\n5. **La signature**.",
            },
            {
              title: "Des phrases utiles",
              body: "- *J'espère que tu vas bien.*\n- *Je t'écris pour te raconter ...*\n- *Le week-end dernier, je suis allé(e) à ...*\n- *Et toi, qu'est-ce que tu fais ?*\n- *J'ai hâte de te voir.*\n\nAttention : *cher* (masculin) et *chère* (féminin).",
            },
          ],
          facts: [
            { name: "Formule d'appel", note: "Cher (masculin) / Chère (féminin) + prénom + virgule." },
            { name: "Formule finale", note: "À bientôt, Amitiés, Grosses bises, puis la signature." },
            { name: "Lieu et date", note: "En haut à droite : Rose-Hill, le 12 mars." },
          ],
          quiz: [
            { q: "Comment commence une lettre à ta cousine Marie ?", options: ["Cher Marie,", "Chère Marie,", "Bonjour Monsieur,", "Salut le monde"], answer: 1, why: "Marie est une fille : Chère." },
            { q: "Où écrit-on la date ?", options: ["En bas à gauche", "En haut à droite", "Au milieu", "Après la signature"], answer: 1, why: "Le lieu et la date vont en haut à droite." },
            { q: "Quelle est une formule finale ?", options: ["Cher Paul,", "J'espère que tu vas bien.", "À bientôt,", "Le 12 mars"], answer: 2, why: "À bientôt termine la lettre." },
            { q: "« J'ai hâte de te voir » veut dire :", options: ["I can't wait to see you", "I saw you", "I hate to see you", "I will not see you"], answer: 0, why: "Avoir hâte = to look forward to / can't wait." },
          ],
          written: {
            prompt: "Écris une lettre de 80 à 100 mots à un(e) ami(e) pour lui raconter tes dernières vacances à Maurice.",
            outline: "Lieu et date; formule d'appel correcte (cher/chère); deux paragraphes au moins; questions à l'ami(e); formule finale et signature; temps des verbes globalement corrects.",
          },
          cards: [
            ["Les 5 parties d'une lettre amicale", "Lieu et date, formule d'appel, corps, formule finale, signature."],
            ["Chère ou cher pour un garçon ?", "Cher."],
            ["Une phrase pour finir une lettre", "J'ai hâte de te voir. À bientôt !"],
          ],
        },
      ],
    },
    {
      id: "science",
      lessons: [
        {
          id: "plants",
          grade: 6,
          title: "Plants: parts, photosynthesis and life cycle",
          summary: "What each part of a flowering plant does, how plants make their own food, and how they reproduce.",
          sections: [
            {
              title: "Parts of a plant and their jobs",
              body: "- **Roots** hold the plant in the soil and take in **water and minerals**.\n- The **stem** holds the plant up and carries water and food around it.\n- **Leaves** make food for the plant.\n- **Flowers** are for reproduction: they make seeds.\n\nPlants make their food by **photosynthesis**. Leaves use **sunlight** to turn **carbon dioxide** (from the air) and **water** (from the roots) into **sugar** (food), giving out **oxygen**. The green substance that traps light is **chlorophyll**.",
            },
            {
              title: "Life cycle of a flowering plant",
              body: "1. **Pollination**: pollen moves from the stamen (male part) to the stigma (female part), carried by insects, birds or wind.\n2. **Fertilisation**: pollen joins with an ovule, which becomes a **seed**.\n3. **Seed dispersal**: seeds are spread by wind, water, animals or by bursting pods. A coconut floats on the sea!\n4. **Germination**: the seed starts to grow when it has water, warmth and air.\n5. The young plant grows, flowers, and the cycle starts again.",
            },
          ],
          facts: [
            { name: "Photosynthesis", note: "Carbon dioxide + water, with sunlight and chlorophyll, make sugar and oxygen." },
            { name: "Roots", note: "Anchor the plant and absorb water and minerals." },
            { name: "Germination needs", note: "Water, warmth and air." },
          ],
          quiz: [
            { q: "Which part of a plant takes in water?", options: ["Leaves", "Flowers", "Roots", "Seeds"], answer: 2, why: "Roots absorb water and minerals from the soil." },
            { q: "Which gas do plants give out in photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Smoke"], answer: 1, why: "Photosynthesis releases oxygen." },
            { q: "What carries pollen between flowers?", options: ["Roots", "Insects and wind", "Soil", "Leaves"], answer: 1, why: "Insects, birds and wind carry pollen." },
            { q: "How is a coconut seed dispersed?", options: ["By floating on water", "By wind", "By exploding", "It is not dispersed"], answer: 0, why: "Coconuts can float across the sea to new shores." },
          ],
          written: {
            prompt: "Explain how a plant makes its own food. Name what the plant needs, where it happens, and what is made.",
            outline: "Photosynthesis happens in leaves; needs sunlight, carbon dioxide from air, water from roots, chlorophyll; makes sugar (food) and gives out oxygen.",
          },
          cards: [
            ["What is photosynthesis?", "How plants use sunlight to make sugar from carbon dioxide and water, giving out oxygen."],
            ["What is pollination?", "Pollen moving from the stamen to the stigma."],
            ["What does a seed need to germinate?", "Water, warmth and air."],
          ],
        },
        {
          id: "human-body",
          grade: 6,
          title: "The human body: digestion and circulation",
          summary: "How food is broken down, and how the heart and blood carry oxygen and food around the body.",
          sections: [
            {
              title: "The digestive system",
              body: "Digestion breaks food into tiny pieces the body can use.\n\n1. **Mouth**: teeth chew; saliva starts to break down food.\n2. **Oesophagus** (food pipe): carries food to the stomach.\n3. **Stomach**: churns food with acid and juices.\n4. **Small intestine**: food is broken down further and **absorbed into the blood**.\n5. **Large intestine**: water is taken back; waste is formed.\n6. Waste leaves the body.\n\nA **balanced diet** has carbohydrates (energy), proteins (growth), fats, vitamins and minerals, fibre and water.",
            },
            {
              title: "The heart and blood",
              body: "The **heart** is a muscle that pumps blood around the body. **Arteries** carry blood away from the heart; **veins** carry it back.\n\nBlood carries **oxygen** from the lungs and **food** from the small intestine to every part of the body, and takes away **carbon dioxide** and waste.\n\nExercise makes your heart beat faster, to send more oxygen to your muscles. Regular exercise keeps the heart healthy.",
            },
          ],
          facts: [
            { name: "Small intestine", note: "Where digested food is absorbed into the blood." },
            { name: "Arteries and veins", note: "Arteries carry blood away from the heart; veins carry it back." },
            { name: "Balanced diet", note: "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water." },
          ],
          quiz: [
            { q: "Where is digested food absorbed into the blood?", options: ["Mouth", "Stomach", "Small intestine", "Large intestine"], answer: 2, why: "The small intestine absorbs digested food." },
            { q: "Which blood vessels carry blood away from the heart?", options: ["Veins", "Arteries", "Nerves", "Muscles"], answer: 1, why: "Arteries carry blood away from the heart." },
            { q: "Which nutrient helps the body grow and repair?", options: ["Carbohydrates", "Proteins", "Fibre", "Water"], answer: 1, why: "Proteins are for growth and repair." },
            { q: "Why does your heart beat faster when you run?", options: ["To send more oxygen to the muscles", "To digest food", "To cool you down", "To make you sleepy"], answer: 0, why: "Working muscles need more oxygen." },
          ],
          written: {
            prompt: "Describe the journey of a piece of bread from your mouth until its food reaches your blood. Name each part of the digestive system in order.",
            outline: "Mouth (teeth, saliva) → oesophagus → stomach (churning, acid) → small intestine (absorbed into blood). Correct order and one job for each part.",
          },
          cards: [
            ["What does the heart do?", "Pumps blood around the body."],
            ["What does the large intestine do?", "Takes back water and forms waste."],
            ["What do carbohydrates give us?", "Energy."],
          ],
        },
        {
          id: "matter",
          grade: 6,
          title: "Solids, liquids and gases",
          summary: "The three states of matter, how materials change state, and reversible and irreversible changes.",
          sections: [
            {
              title: "Three states of matter",
              body: "- **Solids** keep their shape and volume: ice, wood, stone.\n- **Liquids** take the shape of their container but keep their volume: water, oil, milk.\n- **Gases** spread out to fill any space: air, steam, carbon dioxide.\n\nThe particles in a solid are close and fixed; in a liquid close but moving; in a gas far apart and moving fast.",
            },
            {
              title: "Changing state",
              body: "- **Melting**: solid → liquid (ice melts at 0 °C)\n- **Freezing**: liquid → solid\n- **Evaporation / boiling**: liquid → gas (water boils at 100 °C)\n- **Condensation**: gas → liquid (water droplets on a cold glass)\n\nThese are **reversible** changes: you can change them back. **Irreversible** changes make new materials and cannot be undone: burning wood, cooking an egg, rusting iron.\n\nThe **water cycle** uses evaporation and condensation: the sun evaporates sea water, it condenses into clouds, and falls as rain.",
            },
          ],
          facts: [
            { name: "Melting point of ice", note: "0 °C." },
            { name: "Boiling point of water", note: "100 °C at sea level." },
            { name: "Irreversible change", note: "Makes a new material and cannot be undone: burning, cooking, rusting." },
          ],
          quiz: [
            { q: "Which is a gas?", options: ["Ice", "Steam", "Sand", "Juice"], answer: 1, why: "Steam is water as a gas." },
            { q: "Water droplets forming on a cold glass is called:", options: ["Melting", "Evaporation", "Condensation", "Freezing"], answer: 2, why: "Water vapour turns back into liquid: condensation." },
            { q: "Which change is irreversible?", options: ["Melting chocolate", "Freezing water", "Cooking an egg", "Dissolving sugar"], answer: 2, why: "A cooked egg cannot become raw again." },
            { q: "At what temperature does water boil?", options: ["0 °C", "37 °C", "50 °C", "100 °C"], answer: 3, why: "Water boils at 100 °C." },
          ],
          written: {
            prompt: "Explain the water cycle in Mauritius in four or five sentences. Use the words evaporation, condensation and rain.",
            outline: "Sun heats sea/rivers; water evaporates into water vapour; vapour rises and cools; condensation forms clouds; water falls as rain and flows back to the sea. Correct use of the three words.",
          },
          cards: [
            ["Solid → liquid", "Melting."],
            ["Gas → liquid", "Condensation."],
            ["Give two irreversible changes", "Burning wood, cooking an egg (also rusting)."],
          ],
        },
        {
          id: "electricity",
          grade: 6,
          title: "Electricity and circuits",
          summary: "Simple circuits, conductors and insulators, and staying safe with electricity.",
          sections: [
            {
              title: "Simple circuits",
              body: "A **circuit** is a complete loop that electricity flows round. A simple circuit has a **cell** (battery), **wires** and a **component** such as a bulb or buzzer.\n\nIf there is a **gap** in the circuit, electricity cannot flow and the bulb will not light. A **switch** opens and closes the gap.\n\nAdding **more cells** makes a bulb brighter. Adding **more bulbs** in a row makes each bulb dimmer.",
            },
            {
              title: "Conductors, insulators and safety",
              body: "**Conductors** let electricity pass through: metals such as copper, iron and aluminium.\n\n**Insulators** do not: plastic, rubber, wood, glass. Wires are copper inside plastic, so we can touch them safely.\n\n**Safety:**\n- Never touch sockets or plugs with wet hands.\n- Never push objects into sockets.\n- Stay away from fallen power lines, especially after a cyclone.\n- Mains electricity can kill; batteries are safe for experiments.",
            },
          ],
          facts: [
            { name: "Complete circuit", note: "Electricity flows only around a complete loop with no gaps." },
            { name: "Conductors", note: "Metals such as copper let electricity through." },
            { name: "Insulators", note: "Plastic, rubber, wood and glass do not let electricity through." },
          ],
          quiz: [
            { q: "Which material is a good conductor?", options: ["Plastic", "Copper", "Rubber", "Wood"], answer: 1, why: "Copper is a metal and conducts electricity." },
            { q: "What does a switch do?", options: ["Makes electricity", "Opens and closes a gap in the circuit", "Stores electricity", "Makes the bulb brighter"], answer: 1, why: "A switch breaks or completes the circuit." },
            { q: "What happens if you add another cell?", options: ["The bulb is brighter", "The bulb goes out", "Nothing", "The bulb is dimmer"], answer: 0, why: "More cells push more electricity through the bulb." },
            { q: "Why are wires covered in plastic?", options: ["To look nice", "Plastic is an insulator, so they are safe to touch", "To make them conduct better", "To keep them cool"], answer: 1, why: "Plastic insulates." },
          ],
          written: {
            prompt: "Draw or describe a circuit with a cell, a switch and a bulb. Explain what happens when the switch is open and when it is closed, and why.",
            outline: "Complete loop: cell, wires, switch, bulb. Switch open: gap, no current, bulb off. Switch closed: complete circuit, current flows, bulb lights.",
          },
          cards: [
            ["What is an insulator?", "A material that does not let electricity through, e.g. plastic."],
            ["Why might a bulb not light?", "There is a gap in the circuit, or the cell or bulb is broken."],
            ["Two safety rules", "No wet hands near sockets; keep away from fallen power lines."],
          ],
        },
      ],
    },
    {
      id: "history_geo",
      lessons: [
        {
          id: "mauritius-geography",
          grade: 6,
          title: "The geography of Mauritius",
          summary: "Where Mauritius is, its districts, landforms, climate and the islands that belong to the Republic.",
          sections: [
            {
              title: "Location and landscape",
              body: "Mauritius is an island in the **south-west Indian Ocean**, about 2,000 km off the east coast of Africa, east of Madagascar. With Réunion it forms the **Mascarene Islands**.\n\nThe island was formed by **volcanoes**. It has a **central plateau** (around Curepipe), mountain ranges such as the **Moka** and **Black River** ranges, and a coastal plain. The highest point is **Piton de la Petite Rivière Noire** (828 m). A **coral reef** surrounds most of the island, making lagoons.\n\nThe Republic of Mauritius also includes **Rodrigues**, **Agaléga** and **St Brandon** (Cargados Carajos).",
            },
            {
              title: "Districts and climate",
              body: "Mauritius has **nine districts**: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems and Moka. **Port Louis** is the capital and main port.\n\nThe climate is **tropical**: a warm, wet **summer** (November to April), when **cyclones** can occur, and a cooler, drier **winter** (May to October). The central plateau is cooler and wetter than the coast.",
            },
          ],
          facts: [
            { name: "Capital", note: "Port Louis, the capital and main port." },
            { name: "Highest point", note: "Piton de la Petite Rivière Noire, 828 m." },
            { name: "Districts", note: "Nine: Port Louis, Pamplemousses, Rivière du Rempart, Flacq, Grand Port, Savanne, Black River, Plaines Wilhems, Moka." },
          ],
          quiz: [
            { q: "In which ocean is Mauritius?", options: ["Atlantic", "Pacific", "Indian", "Arctic"], answer: 2, why: "Mauritius is in the south-west Indian Ocean." },
            { q: "How many districts does Mauritius have?", options: ["5", "7", "9", "12"], answer: 2, why: "There are nine districts." },
            { q: "When is the cyclone season?", options: ["May to October", "November to April", "All year", "Never"], answer: 1, why: "Cyclones occur in the summer, November to April." },
            { q: "Which island is part of the Republic of Mauritius?", options: ["Madagascar", "Réunion", "Rodrigues", "Seychelles"], answer: 2, why: "Rodrigues is part of the Republic; Réunion is French." },
          ],
          written: {
            prompt: "Describe the landscape and climate of Mauritius in five sentences, as if explaining it to a visitor.",
            outline: "Volcanic island in the Indian Ocean; central plateau, mountains, coastal plain, coral reef and lagoons; tropical climate; hot wet summer Nov–Apr with cyclones, cooler drier winter May–Oct; plateau cooler and wetter.",
          },
          cards: [
            ["What are the Mascarene Islands?", "Mauritius, Réunion and Rodrigues."],
            ["Why does Mauritius have lagoons?", "A coral reef surrounds most of the island."],
            ["Name three outer islands of the Republic", "Rodrigues, Agaléga, St Brandon."],
          ],
        },
        {
          id: "mauritius-history",
          grade: 6,
          title: "The history of Mauritius: from Dutch to independence",
          summary: "The Dutch, French and British periods, slavery and indenture, and independence in 1968.",
          sections: [
            {
              title: "Settlers and colonies",
              body: "Arab and Portuguese sailors knew the island, but nobody lived there. \n\n- **Dutch (1638–1710)**: named it after **Prince Maurice of Nassau**. They brought sugar cane and deer, and cut ebony trees. The dodo became extinct.\n- **French (1715–1810)**: called it *Isle de France*. Governor **Mahé de La Bourdonnais** built **Port Louis** as a port. Many **enslaved people** were brought from Africa and Madagascar.\n- **British (1810–1968)**: took the island after the **Battle of Grand Port** (1810), which the French won, and a later British attack. They kept French laws and language.",
            },
            {
              title: "Abolition, indenture and independence",
              body: "**Slavery was abolished in 1835**. 1 February is a public holiday that remembers it.\n\nFrom **1834**, **indentured labourers** came, mostly from India, to work on the sugar estates. They arrived at the **Aapravasi Ghat** in Port Louis, now a UNESCO World Heritage Site. **Le Morne** mountain, a symbol of resistance to slavery, is also a World Heritage Site. 2 November remembers the arrival of indentured labourers.\n\nMauritius became **independent on 12 March 1968**, with **Sir Seewoosagur Ramgoolam** as first Prime Minister, and a **republic on 12 March 1992**.",
            },
          ],
          facts: [
            { name: "Independence", note: "12 March 1968; republic on 12 March 1992." },
            { name: "Abolition of slavery", note: "1835, remembered on 1 February." },
            { name: "World Heritage Sites", note: "Aapravasi Ghat (indenture) and Le Morne Cultural Landscape (resistance to slavery)." },
          ],
          quiz: [
            { q: "Who named the island Mauritius?", options: ["The French", "The Dutch", "The British", "The Portuguese"], answer: 1, why: "The Dutch named it after Prince Maurice of Nassau." },
            { q: "When did Mauritius become independent?", options: ["1835", "1910", "1968", "1992"], answer: 2, why: "12 March 1968." },
            { q: "Who built Port Louis as a port?", options: ["Mahé de La Bourdonnais", "Prince Maurice", "Seewoosagur Ramgoolam", "Napoleon"], answer: 0, why: "The French governor La Bourdonnais developed Port Louis." },
            { q: "What is the Aapravasi Ghat?", options: ["A mountain", "Where indentured labourers arrived", "A beach", "A sugar mill"], answer: 1, why: "It was the immigration depot for indentured labourers." },
          ],
          written: {
            prompt: "Put these in order and write one sentence about each: British rule begins, the Dutch arrive, independence, abolition of slavery, the French build Port Louis.",
            outline: "Dutch arrive (1638) → French build Port Louis (1700s, La Bourdonnais) → British rule (1810) → abolition of slavery (1835) → independence (1968). One accurate sentence each.",
          },
          cards: [
            ["Dates of French rule", "1715 to 1810."],
            ["First Prime Minister of Mauritius", "Sir Seewoosagur Ramgoolam."],
            ["What does Le Morne remind us of?", "Resistance to slavery."],
          ],
        },
        {
          id: "map-skills",
          grade: 6,
          title: "Map skills",
          summary: "Compass directions, scale, grid references, keys and symbols.",
          sections: [
            {
              title: "Directions and keys",
              body: "The **compass points** are North, East, South and West (*Never Eat Shredded Wheat*). Between them: North-East, South-East, South-West, North-West.\n\nMaps use **symbols** to show features. The **key** (or legend) explains what each symbol means: blue lines for rivers, green for forest, a cross for a church.",
            },
            {
              title: "Scale and grid references",
              body: "The **scale** shows how distances on the map compare with real distances. On a scale of **1 cm : 1 km**, 4 cm on the map is 4 km on the ground.\n\n**Grid references** find a square on a map. Read **along the bottom first** (eastings), then **up the side** (northings): *along the corridor and up the stairs*. Square 34 52 is 34 along and 52 up.",
            },
          ],
          facts: [
            { name: "Compass order", note: "North, East, South, West clockwise." },
            { name: "Grid references", note: "Along the bottom first, then up the side." },
            { name: "Scale", note: "Shows how map distance compares to real distance." },
          ],
          quiz: [
            { q: "Which direction is opposite to North-East?", options: ["South-East", "South-West", "North-West", "East"], answer: 1, why: "Opposite of North is South, opposite of East is West." },
            { q: "On a 1 cm : 2 km map, 3 cm is:", options: ["3 km", "5 km", "6 km", "1.5 km"], answer: 2, why: "3 × 2 = 6 km." },
            { q: "What explains the symbols on a map?", options: ["The scale", "The key", "The title", "The compass"], answer: 1, why: "The key explains the symbols." },
            { q: "When reading a grid reference you go:", options: ["Up first, then along", "Along first, then up", "Diagonally", "Any order"], answer: 1, why: "Along the corridor, then up the stairs." },
          ],
          written: {
            prompt: "Using a map of Mauritius, describe the journey from Port Louis to Mahébourg using compass directions, and say roughly how far it is if the map scale is 1 cm : 5 km and the two towns are 9 cm apart.",
            outline: "Mahébourg is south-east of Port Louis; travel south-east through/near the central plateau; 9 × 5 = 45 km straight-line distance. Correct compass terms and calculation.",
          },
          cards: [
            ["Memory trick for compass points", "Never Eat Shredded Wheat."],
            ["What does a map key do?", "Explains the symbols."],
            ["1 cm : 1 km. 7 cm is ...", "7 km."],
          ],
        },
        {
          id: "environment",
          grade: 6,
          title: "Caring for our environment",
          summary: "Natural resources, pollution, endangered species of Mauritius, and how to protect them.",
          sections: [
            {
              title: "Threats to the environment",
              body: "- **Pollution**: plastic waste on beaches and in the lagoon, smoke from vehicles, chemicals running into rivers.\n- **Deforestation**: less than 5% of Mauritius still has native forest.\n- **Invasive species**: plants such as Chinese guava and animals such as rats push out native species.\n- **Climate change**: rising sea levels, coral bleaching and stronger storms.",
            },
            {
              title: "Protecting nature",
              body: "Mauritius protects species such as the **pink pigeon**, the **Mauritius kestrel** and the **echo parakeet**, which were once close to extinction, in places like the **Black River Gorges National Park** and the **Île aux Aigrettes** nature reserve.\n\nWhat we can do: **reduce, reuse, recycle**; use less plastic; save water and electricity; never leave litter on beaches; plant native trees; respect marine parks such as **Blue Bay**.",
            },
          ],
          facts: [
            { name: "Endangered birds saved", note: "Pink pigeon, Mauritius kestrel and echo parakeet." },
            { name: "The 3 Rs", note: "Reduce, reuse, recycle." },
            { name: "Protected areas", note: "Black River Gorges National Park, Île aux Aigrettes, Blue Bay Marine Park." },
          ],
          quiz: [
            { q: "Which bird was saved from near extinction in Mauritius?", options: ["Dodo", "Mauritius kestrel", "Eagle", "Penguin"], answer: 1, why: "The kestrel recovered thanks to conservation." },
            { q: "What are the 3 Rs?", options: ["Read, write, rest", "Reduce, reuse, recycle", "Run, rest, repeat", "Rain, river, reef"], answer: 1, why: "Reduce, reuse, recycle." },
            { q: "What harms coral reefs?", options: ["Coral bleaching and pollution", "Fish", "Sand", "Moonlight"], answer: 0, why: "Warm seas and pollution damage coral." },
            { q: "What is an invasive species?", options: ["A native plant", "A species from elsewhere that pushes out local ones", "An extinct bird", "A protected fish"], answer: 1, why: "Invasive species spread and harm native ones." },
          ],
          written: {
            prompt: "Write a short speech (100 words) for your neighbours explaining two problems facing the Mauritian environment and three things families can do to help.",
            outline: "Two real problems (e.g. plastic pollution, deforestation, invasive species, coral bleaching); three practical actions (reduce plastic, recycle, save water/electricity, plant native trees, no litter); persuasive tone.",
          },
          cards: [
            ["Name a nature reserve island", "Île aux Aigrettes."],
            ["What is coral bleaching?", "Coral turning white, often because the sea is too warm."],
            ["Name a Mauritian marine park", "Blue Bay Marine Park."],
          ],
        },
      ],
    },
  ],
};
