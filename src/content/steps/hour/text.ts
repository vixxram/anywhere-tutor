// The words of the Activity Hour printables: titles, instructions, riddles, puzzle pictures. English only for now; keep it here, not in the components.
import type { Part } from "./types";

export const HOUR_TEXT = {
  name: "Activity Hour",
  brand: "NuLekol Prof Lakaz",
  day: (n: number) => `Day ${n}`,
  unit: (n: number, t: string) => `Weeks ${n * 2 - 1} and ${n * 2}: ${t}`,
  nameLine: "Name", dateLine: "Date",
  minutes: (n: number) => `${n} min`,
  need: "You need", needAdult: "Has a step for an adult", steps: "What to do", why: "What happens, and why",
  see: "Think and talk", answers: "Answers", answer: "Answer", planTitle: "Your hour", planHow: "One hour, five short parts. Stop for a stretch or a drink between them.",
  tip: "For the parent", say: { en: "One minute of English", fr: "One minute of French" }, sayHow: "Say each word together three times. Then use one in a sentence.",
  warmTitle: "Warm up", endTitle: "Look back", endAsk: ["Today I learnt", "I am proud of", "I want to ask"], rate: "Colour a star for each part you finished.",
  parts: { today: "Today", maths: "Maths", english: "English", french: "French", discover: "Discover" } as Record<Part, string>,
  cut: "Cut-out page: print on one side only", colour: "Colour me in!", draw: "Draw it here", think: "Talk about it",
  rule: "Remember", example: "Example", key: "Find the letters", own: "Now write your own", start: "Start", finish: "Finish",
  trueFalse: ["Right", "Wrong"], fix: "Put it right", meaning: "Word and meaning", useIt: "Choose three words. Write a sentence with each.", drawIt: "Choose three words and draw them.",
  starters: "Ways to start", bank: "Useful words", check: "Check your work", jumbles: "Put the words in order", learn: "Look, cover, write, check", choose: "Circle the right word",
  prices: "What you know", work: "Work it out here", goesHere: "Stick the cards in the right column.", writeHere: "Write each word in the right column.", numberThem: "Write 1 to {n} in the boxes, or cut out the strips and stick them in order.",
  numberOnly: "Write 1 to {n} in the boxes to show the right order.",
  fold: "fold", glue: "glue", top: "Top", secret: "Secret letters", shiftKey: "Code", plainKey: "Real",
} as const;

export const OPENER_TEXT = {
  title: "Two weeks of activities", chart: "My stamp chart", chartHow: "Colour a badge, or stick a star on it, after each day.",
  col: ["Day", "Maths", "Language", "Discover"], shop: "Get ready: things to collect for these two weeks", always: "Every day: a pencil, a rubber, coloured pencils, scissors, glue and a ruler. For the board games: a dice and two buttons.",
  done: "I did it!", cert: (t: string) => `finished all ten days of "${t}"`, signed: "Signed", well: "Well done",
} as const;

export const MATHS_TEXT = {
  learn: { title: "Learn and try", how: "Read the box together. Look at the example, then try." },
  code: { title: "Crack the code", how: "Work out each answer. Then find it under the lines and write its letter there. What does it say?" },
  board: { title: "Race to the finish", how: "For 2 players. Roll a dice and move. Say the answer to stay on the square. A wrong answer goes back 2 squares. Play twice." },
  detective: { title: "Maths detective", how: "Somebody did this homework in a hurry. Tick what is right. Put right what is wrong." },
  life: { title: "Maths in real life", how: "Maths in real life. Read the story and the facts. Show your working, then write the answer." },
  lines: { title: "Join the partners", how: "Draw a line from each question to its answer. Use a different colour for each." },
  memory: { title: "Memory pairs", how: "Cut out the cards. Lay them face down, questions on the left, shaded answers on the right. Turn over one of each. Keep the pairs. Play it three times." },
  trail: { title: "Treasure trail", how: "Begin at the star. Work out the answer, find the box that has it, and write that box's letter. Go on until every box is used. The letters spell a word." },
  mixed: { title: "Mixed practice", how: "Some of today's skill and some from before. Read each question twice." },
  check: { title: "Show what you can do", how: "Work alone and take your time. Mark it together afterwards." },
} as const;

export const LANG_TEXT = {
  words: { title: "Words of the week", how: "Read each word aloud. Draw a line from the word to its meaning. Then use three of them." },
  wordsPre: { title: "Words of the week", how: "Say each word together. Colour the pictures. Then find something like it at home." },
  gaps: { title: "Language point", how: "Read the box. Circle the right words. Then write two sentences of your own." },
  gapsPre: { title: "Listen and circle", how: "Read each question aloud. Your child circles the answer." },
  story: { title: "Read and understand", how: "Read the text twice: once together, once alone. Then answer." },
  storyPre: { title: "Story time", how: "Read the story aloud with your finger under the words. Read it again and stop: your child says the next word." },
  play: { title: "Word play", how: "Find the words across and down. Then put the sentences in order." },
  letters: { title: "My letters", how: "Start at dot 1 and follow the dotted line to the arrow. Say the sound as you write. Then colour the pictures that start with it." },
  write: { title: "Write", how: "Talk about your ideas first. Then write. Read your work aloud at the end." },
  drawTell: { title: "Draw and tell", how: "Talk about it first. Your child draws, then tells you about the picture. Write down what they say, in their words." },
  own: { en: "Write two sentences of your own that follow the rule.", fr: "Écris deux phrases avec la règle." },
  think: { en: "In your own words: what did you like or learn in this text? Why?", fr: "Avec tes mots : qu'est-ce que tu as aimé ou appris dans ce texte ? Pourquoi ?" },
  drawStory: "Draw your favourite part of the story.",
  check: {
    en: [["A capital letter at the start", "A full stop at the end"], ["Capital letters and full stops", "Joining words: and, but, because", "I read it aloud"], ["A clear beginning, middle and end", "Strong verbs and exact nouns", "Commas and full stops", "Spelling of five hard words checked"]],
    fr: [["Une majuscule au début", "Un point à la fin"], ["Majuscules et points", "Les accents", "J'ai relu à voix haute"], ["Un début, un milieu et une fin", "Les accords : pluriel, féminin", "Les accents et la ponctuation", "Cinq mots difficiles vérifiés"]],
  },
} as const;

export const DISCOVER_TEXT = {
  fact: { how: "Read it together, then talk. Point, ask and guess." , older: "Read the page. Underline three facts you did not know. Then answer." },
  lab: { how: "Get everything ready first. Guess what will happen before you start." },
  sort: { how: "Say each word. Where does it belong?" },
  make: { how: "Do the steps one at a time." },
  cutout: { how: "Colour it before you cut. Cut along the thick lines and fold along the dotted ones." },
  mark: { how: "This page is to write and colour on. Keep it flat, or put it up on the wall." },
  order: { how: "What comes first? What comes next?" },
  out: { how: "Take this page and a pencil with you." },
  show: { how: "Use everything you found out in these two weeks. Then show your page to somebody and explain it." },
  guess: "My guess", drawSaw: "Draw what you saw", learnt: "What I found out",
} as const;

export const WARM = {
  sums: { t: "Eight quick questions from before. No help, no hurry.", h: "Eight quick questions from work already done." },
  move: [
    "Stand up. Touch your head, your knees and your toes. Do it five times, faster each time.", "Hop on one foot and count to five. Now the other foot.", "Be a tree in the wind. Sway slowly, then fast, then stop!",
    "Clap this: slow, slow, quick quick quick. Now you make one up.", "Walk like a crab, then a cat, then an elephant.", "Look around. Find something red, something round and something soft.",
    "Sing \"One, two, buckle my shoe\" and do the actions.", "Reach up high like a coconut tree. Curl up small like a shell. Five times.", "Freeze game: dance, and when the grown-up says stop, do not move!",
    "Count to ten while you march. Lift your knees up high.", "Roll a ball or a sock to each other. Say a number each time.", "Close your eyes and listen for one minute. What did you hear?",
    "Say your name with a clap for each beat. Now clap for everyone at home.", "Draw a big circle in the air with your hand. Now a line. Now a wave.", "Tiptoe to the door and back without a sound.",
    "Sing \"Un éléphant qui se balançait\" and sway like an elephant.", "Make a happy face, a sad face, a cross face and a surprised face.", "Jump forward three times and back three times. Count each jump.",
    "Simon says: touch your nose, touch your elbow, touch the floor!", "Wiggle your fingers, shake your hands, stretch each finger. Ready to draw!",
  ],
} as const;

/** Riddles for the code page. The answer has at most ten different letters. */
export const RIDDLES: [string, string][] = [
  ["What has hands but cannot clap?", "A CLOCK"], ["What gets wetter the more it dries?", "A TOWEL"], ["What has teeth but cannot bite?", "A COMB"], ["What has a neck but no head?", "A BOTTLE"],
  ["What goes up when rain comes down?", "AN UMBRELLA"], ["What has keys but opens no door?", "A PIANO"], ["What has one eye but cannot see?", "A NEEDLE"], ["What can you catch but never throw?", "A COLD"],
  ["What is full of holes but holds water?", "A SPONGE"], ["What has legs but cannot walk?", "A TABLE"], ["What runs but never walks?", "A RIVER"], ["What must be broken before you use it?", "AN EGG"],
  ["What has ears but cannot hear?", "CORN"], ["What goes up but never comes down?", "YOUR AGE"], ["What is always in front of you but cannot be seen?", "THE FUTURE"], ["What has words but never speaks?", "A BOOK"],
  ["What building has the most stories?", "A LIBRARY"], ["What has a bed but never sleeps?", "A RIVER"], ["What belongs to you but others use it more?", "YOUR NAME"], ["What can travel the world from a corner?", "A STAMP"],
  ["What has a face and two hands but no arms?", "A WATCH"], ["What has cities and rivers but no people?", "A MAP"], ["What do you make when you take one more step?", "FOOTPRINTS"], ["What is broken the moment you say its name?", "SILENCE"],
  ["Which animal carries its house?", "A SNAIL"], ["Which bird of Mauritius will never fly again?", "THE DODO"], ["What is black when clean and white when dirty?", "A BLACKBOARD"], ["What has roots nobody sees and is taller than trees?", "A MOUNTAIN"],
  ["What flies without wings?", "TIME"], ["What follows you all day and leaves at night?", "A SHADOW"], ["What has a tail and a head but no body?", "A COIN"], ["What gets bigger the more you take away?", "A HOLE"],
];
/** Words of eight letters, for the treasure trail. */
export const TRAIL_WORDS = ["TREASURE", "DOLPHINS", "MOUNTAIN", "CHAMPION", "ELEPHANT", "BIRTHDAY", "SUNSHINE", "NOTEBOOK", "SANDWICH", "KANGAROO", "AIRPLANE", "RAINBOWS", "HEDGEHOG", "FOOTBALL"];

export const PUZZLE_TEXT = {
  maze: { title: "Find the way", how: "Go from the top to the bottom without crossing a wall. Use your finger first, then a pencil." },
  sudoku: { title: "Number square", how: (n: number) => `Write the numbers 1 to ${n}. Each number comes once in every row, once in every column and once in every thick box.` },
  pixels: { title: "Hidden picture", how: "Colour each square with the colour of its number. What do you see?", sums: "Work out each square. Colour it with the colour of its answer. What do you see?", answer: (n: string) => `It is ${n}.` },
  mirror: { title: "The other half", how: "The thick line is a mirror. Colour the squares on the right so both sides match." },
  spy: { title: "I spy", how: "How many can you find? Count each kind and write the number. Then colour them." },
  dots: { title: "Dot to dot", how: (s: number) => (s === 1 ? "Start at 1. Join the dots in order. What is it? Colour it in." : `Count in ${s}s. Join the dots in order, then go back to the first one. What is it?`) },
  robot: { title: "Program the robot", how: "Write arrows in the boxes to take the robot to its goal. One arrow is one square. It cannot enter a grey square. Can you find a shorter way?", answer: (w: string) => `One short way: ${w}` },
  nonogram: { title: "Picture logic", how: "The numbers say how many squares in a row to colour, in order. \"3 1\" means 3 together, at least one gap, then 1. Mark empty squares with a dot. What appears?" },
  coords: { title: "Plot the picture", how: "The first number goes across, the second goes up. Plot each point and join it to the one before. Join the last point to the first. What is it?" },
  cipher: { title: "Secret message", how: (n: number) => `Each letter has moved ${n} places on in the alphabet. Fill in the code strip, then read the message. After that, write a secret message of your own.` },
  pyramids: { title: "Number pyramids", how: "Each brick is the sum of the two bricks under it. Fill in every brick." },
  magic: { title: "Magic squares", how: "Every row, column and diagonal adds up to the same number. Find the missing numbers." },
} as const;

/** Pictures on squares: "." is empty, 1 to 3 are colours. Some are the same on both sides (for the mirror). */
export const PICTURES: { name: string; colours: string[]; rows: string[] }[] = [
  { name: "a heart", colours: ["red"], rows: ["..........", ".11....11.", "1111..1111", "1111111111", "1111111111", "1111111111", ".11111111.", "..111111..", "...1111...", "....11...."] },
  { name: "a fish", colours: ["orange", "black"], rows: ["..........", "...1111...", "1.1111111.", "1111111211", "1111111111", "1111111111", "1111111111", "1.1111111.", "...1111...", ".........."] },
  { name: "a house", colours: ["red", "yellow", "brown"], rows: ["....11....", "...1111...", "..111111..", ".11111111.", "1111111111", ".22222222.", ".2.2332.2.", ".2.2332.2.", ".22233222.", ".22233222."] },
  { name: "a boat", colours: ["blue", "brown", "red"], rows: ["....3.....", "....33....", "....333...", "....3333..", "....2.....", "....2.....", "2222222222", ".22222222.", "..222222..", "1111111111"] },
  { name: "a flower", colours: ["pink", "yellow", "green"], rows: ["...1111...", "..111111..", ".11122111.", ".11222211.", ".11122111.", "..111111..", "...1331...", ".33.33.33.", "..333333..", "....33...."] },
  { name: "a butterfly", colours: ["purple", "black"], rows: ["..2....2..", "11.2..2.11", "1111221111", "1111221111", ".11122111.", "..112211..", ".11122111.", "1111221111", "111.22.111", ".1......1."] },
  { name: "a tree", colours: ["green", "brown"], rows: ["....11....", "...1111...", "..111111..", ".11111111.", "1111111111", "1111111111", ".11111111.", "....22....", "....22....", "...2222..."] },
  { name: "a rocket", colours: ["red", "blue", "orange"], rows: ["....11....", "...1111...", "...1111...", "...1221...", "...1221...", "...1111...", "..111111..", ".11111111.", "...3333...", "....33...."] },
  { name: "an apple", colours: ["red", "green", "brown"], rows: [".....3....", "....3.22..", "....322...", ".111.1111.", "1111111111", "1111111111", "1111111111", "1111111111", ".11111111.", "..111.11.."] },
  { name: "a cat", colours: ["orange", "black", "pink"], rows: ["1........1", "11......11", "1111111111", "1111111111", "1121111211", "1121111211", "1111331111", "1111111111", ".11111111.", "...1111..."] },
  { name: "a mushroom", colours: ["red", "yellow", "brown"], rows: ["...1111...", ".11111111.", "1112112111", "1111111111", "1211111121", "1111221111", "...3333...", "...3333...", "...3333...", "..333333.."] },
  { name: "an umbrella", colours: ["blue", "brown"], rows: ["....11....", "..111111..", ".11111111.", "1111111111", "1111111111", "1.11..11.1", ".....2....", ".....2....", "...2.2....", "...222...."] },
  { name: "a crab", colours: ["red", "black"], rows: ["11......11", "1........1", "11.2..2.11", ".1.1..1.1.", "..111111..", ".11111111.", "1111111111", ".11111111.", "1.111111.1", "1.1....1.1"] },
  { name: "a cup of tea", colours: ["blue", "brown"], rows: ["..1..1....", "...1..1...", "..1..1....", "..........", "2222222...", "2222222222", "2222222..2", "2222222222", ".22222....", "1111111..."] },
  { name: "a star", colours: ["yellow"], rows: ["....11....", "....11....", "...1111...", "1111111111", ".11111111.", "..111111..", "..111111..", ".111..111.", ".11....11.", "1........1"] },
  { name: "a turtle", colours: ["green", "brown", "black"], rows: ["..........", "...2222...", "..222222..", ".22222222.", ".222222221", ".222222211", "1222222211", "1111111111", ".11....11.", ".11....11."] },
];

/** Shapes to draw point by point, on a 24 by 24 square. The last point joins the first. */
export const POLYGONS: { name: string; pts: [number, number][] }[] = [
  { name: "a house", pts: [[4, 22], [4, 11], [1, 11], [12, 2], [23, 11], [20, 11], [20, 22]] },
  { name: "a star", pts: [[12, 1], [15, 9], [23, 9], [17, 14], [19, 22], [12, 17], [5, 22], [7, 14], [1, 9], [9, 9]] },
  { name: "a fish", pts: [[1, 7], [6, 11], [12, 6], [19, 8], [23, 12], [19, 16], [12, 18], [6, 13], [1, 17], [3, 12]] },
  { name: "a boat", pts: [[2, 17], [11, 17], [11, 2], [20, 17], [23, 17], [18, 22], [6, 22]] },
  { name: "a kite", pts: [[12, 1], [20, 9], [13, 19], [16, 23], [8, 23], [11, 19], [4, 9]] },
  { name: "a tree", pts: [[12, 1], [18, 8], [15, 8], [20, 14], [17, 14], [22, 20], [14, 20], [14, 23], [10, 23], [10, 20], [2, 20], [7, 14], [4, 14], [9, 8], [6, 8]] },
  { name: "a rocket", pts: [[12, 1], [16, 6], [16, 15], [20, 20], [16, 19], [14, 21], [14, 23], [10, 23], [10, 21], [8, 19], [4, 20], [8, 15], [8, 6]] },
  { name: "a crown", pts: [[2, 20], [1, 6], [7, 13], [12, 3], [17, 13], [23, 6], [22, 20]] },
  { name: "an arrow", pts: [[1, 9], [13, 9], [13, 4], [23, 12], [13, 20], [13, 15], [1, 15]] },
  { name: "a cat", pts: [[3, 2], [8, 6], [16, 6], [21, 2], [22, 13], [19, 19], [14, 22], [10, 22], [5, 19], [2, 13]] },
  { name: "a bird", pts: [[1, 8], [5, 5], [8, 6], [11, 10], [17, 2], [17, 10], [23, 9], [19, 15], [13, 18], [13, 22], [10, 22], [10, 18], [5, 14], [4, 9]] },
  { name: "a car", pts: [[1, 18], [1, 12], [5, 11], [8, 6], [16, 6], [19, 11], [23, 12], [23, 18], [20, 18], [19, 20], [16, 20], [15, 18], [9, 18], [8, 20], [5, 20], [4, 18]] },
];

export const ICONS = {
  pairs: [["🐢", "🌊"], ["🐝", "🌸"], ["🐶", "🦴"], ["🐒", "🍌"], ["🚌", "🏫"], ["🐰", "🥕"], ["🐦", "🪺"], ["🚀", "🌙"], ["🐟", "🪸"], ["🚗", "🏠"], ["🐭", "🧀"], ["⛵", "🏝️"]] as [string, string][],
  sets: [["🐢", "🐟", "🦀", "🐚", "🐙", "🐬", "🪸"], ["🍎", "🍌", "🍍", "🥭", "🍇", "🍓", "🥥"], ["🚗", "🚌", "🚲", "⛵", "✈️", "🚂", "🚁"], ["🐶", "🐱", "🐰", "🐔", "🐄", "🐐", "🦆"], ["🌸", "🌳", "🦋", "🐝", "🐞", "🐌", "🍄"], ["⚽", "🧸", "🪁", "🥁", "🎈", "🪀", "🎨"]],
  count: ["🐢", "🍍", "🐟", "⭐", "🌸", "🚗", "🐦", "🥭", "🎈", "🐚", "🐞", "🍌", "🦋", "🐰", "🍓"],
  big: ["🐘", "🏠", "🚌", "🌳", "🐄", "🚚"], small: ["🐜", "🔑", "🐞", "🐚", "🍓", "🐭"],
};

/** Messages for the secret code, six for each grade from Grade 4 (level 5). */
export const MESSAGES: string[] = [
  "Look under the big mango tree", "The dodo could not fly", "Bees dance to tell friends where flowers are", "Port Louis is the capital of Mauritius", "Meet me at the beach at four", "A good friend listens first",
  "The moon has no light of its own", "Practice makes the hard things easy", "Rodrigues lies east of Mauritius", "Drink water before you feel thirsty", "Every volcano was once hot rock", "Kind words cost nothing",
  "Coral is an animal and not a plant", "Turn off the tap and save water", "The answer is hidden in the question", "Sound cannot travel through empty space", "Mistakes are proof that you are trying", "Light is faster than sound",
  "Julius Caesar used this code for his letters", "The ebony tree grows very slowly", "Plants make their own food from light", "Your heart beats about a hundred thousand times a day", "Read the question twice and answer once", "The ocean covers most of our planet",
  "Energy is never lost but it changes form", "Le Morne stands for freedom", "A cell is the smallest unit of life", "Great things are done by small steps", "Think before you click", "Every contour line joins points of equal height",
];

export const PRE_TEXT: Record<string, { title: string; how: string }> = {
  numbers: { title: "Write the numbers", how: "Start at dot 1 and follow the dotted line to the arrow. Say the number each time. Count and colour the pictures." },
  howmany: { title: "How many?", how: "Touch each picture and count aloud. Circle the right number." },
  colourn: { title: "Colour that many", how: "Read the number. Colour that many pictures and leave the rest white." },
  frames: { title: "Fill the frame", how: "Draw one dot in each square until you reach the number. Buttons or beans work too." },
  groupline: { title: "Join the number", how: "Count each group. Draw a line to its number." },
  odd: { title: "Which one is different?", how: "Look along each row. Circle the one that is not the same. Say why." },
  pattern: { title: "What comes next?", how: "Say the pattern aloud. Draw what comes next in the empty boxes." },
  sizes: { title: "Big and small", how: "Look at both pictures in each box." },
  more: { title: "More or fewer?", how: "Count both sides. Lay buttons on the pictures if it helps." },
  shapes: { title: "Shapes", how: "Say each name. Trace the big shape with your finger, then a crayon. Draw it yourself, then find one at home." },
  steps: { title: "Stepping stones", how: "Start at 1. Colour the stones in counting order to cross the river. You may go up, down or sideways." },
  gapsn: { title: "The missing number", how: "Count along each train. Write the number that is missing." },
  sumadd: { title: "Put together", how: "Count one group, then go on counting the other. Write how many altogether." },
  sumsub: { title: "Take away", how: "Cross out the ones that go away. Count what is left. Write it." },
  numcards: { title: "Number cards", how: "Cut out the cards. Match each number to its pictures. Then hide one card: which is missing?" },
  long: { title: "Long and short", how: "Look at the lines from one end to the other." },
  coins: { title: "Count the rupees", how: "Add up the coins in each purse. Use real coins to help." },
  board: { title: "Counting race", how: "For 2 players. Roll a dice and move that many squares, counting aloud. Say or do what the square shows. First to the flag wins." },
};
export const PRE_ASK = { big: "Circle the big one in each box.", small: "Circle the small one in each box.", more: "Circle the side with more.", fewer: "Circle the side with fewer.", long: "Colour the longest one in each box red and the shortest one blue." } as const;

export const BOOK_TEXT = {
  ages: (a: string) => `Ages ${a}`,
  sub: "120 days. One hour a day. Maths, English, French, and something to discover and make.",
  belongs: "This book belongs to",
  toc: (n: string) => `${n}: the 120 days`,
  guideTitle: "How to use these pages",
  guide: [
    { t: "One hour, one day", d: "Print the pages of one day. The first page is your plan: what to get ready, what to do and how long each part takes. The other pages are for your child." },
    { t: "Two weeks, one theme", d: "Every theme lasts ten school days. The page before Day 1 of a theme lists everything to collect. The twelve themes follow the twelve units of Prof Lakaz, so maths, English and French match the daily sheets on the website." },
    { t: "What a day looks like", d: "5 minutes to warm up, 20 minutes of maths, 15 minutes of language (English one day, French the next), 15 minutes to discover or make something, and 5 minutes to look back. Day 5 has a cut-out page. Days 2 and 9 are experiments. Day 10 is a page to show to the family." },
    { t: "Too easy or too hard?", d: "Stop when the time is up, even if the page is not finished. If a page is much too hard, do half of it together. If maths is too hard for a whole week, print the grade below: the grade on the cover matters less than the smile." },
    { t: "Printing", d: "Use A4 paper at 100% size. The pages work in black and white. Print pages with scissors on them on one side only. The answers are at the end of each theme: keep them apart." },
    { t: "Staying safe", d: "Steps marked Adult need you: anything hot, sharp or outside. Read an experiment before you start. Check for allergies when food is used. Small parts and strings are not for children under three." },
  ],
} as const;
