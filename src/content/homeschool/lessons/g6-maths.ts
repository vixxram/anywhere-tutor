import type { HsLesson } from "../types";

// Grade 6 maths: the full year, one lesson per unit of the year plan, in order.

export const g6Maths: HsLesson[] = [
  {
    id: "place-value",
    grade: 6,
    title: "Whole numbers: place value, rounding and the four operations",
    summary: "Reading and writing large numbers, rounding them sensibly, and choosing the right operation to solve a problem.",
    sections: [
      {
        title: "Place value up to millions",
        body: "Each place is worth **ten times** the place on its right.\n\n| Millions | Hundred thousands | Ten thousands | Thousands | Hundreds | Tens | Ones |\n|---|---|---|---|---|---|---|\n| 1 | 2 | 6 | 5 | 0 | 4 | 3 |\n\nThis number is **1 265 043**: one million, two hundred and sixty-five thousand and forty-three. The 6 is worth 60 000.\n\n**Rounding:** look at the digit just to the right of the place you are rounding to. If it is **5 or more, round up**; if it is 4 or less, round down.\n\n- 47 382 to the nearest thousand → **47 000** (the hundreds digit is 3)\n- 47 682 to the nearest thousand → **48 000** (the hundreds digit is 6)\n\n**Writing numbers in words and figures:** split the figures into groups of three from the right. 4 090 305 is *four million, ninety thousand, three hundred and five*. A **zero** is a place holder: it keeps the other digits in the right places, so never leave it out.\n\n**Comparing and ordering:** first count the digits (more digits means a bigger whole number). If they have the same number of digits, compare from the left: 1 009 990 is smaller than 1 010 000 because at the ten thousands place 0 is less than 1."
      },
      {
        title: "The four operations and BODMAS",
        body: "When a calculation has several operations, work in this order: **B**rackets, **O**rders (powers), **D**ivision and **M**ultiplication (left to right), **A**ddition and **S**ubtraction (left to right).\n\n- 6 + 4 × 3 = 6 + 12 = **18** (not 30)\n- (6 + 4) × 3 = 10 × 3 = **30**\n\n**Checking with estimates:** round each number first. 398 × 21 is about 400 × 20 = 8 000, so an answer of 8 358 is sensible and 835 is not.\n\n**Word problems:** *altogether* and *total* usually mean add; *difference* and *how many more* mean subtract; *each* and *shared equally* point to multiply or divide."
      },
      {
        title: "Written methods: long multiplication and division",
        body: "**Long multiplication** (36 × 47):\n\n| Step | Working |\n|---|---|\n| 36 × 7 | 252 |\n| 36 × 40 | 1 440 (remember the 0 for the tens) |\n| Add | 252 + 1 440 = **1 692** |\n\n**Estimate first:** 40 × 50 = 2 000, so 1 692 is sensible.\n\n**Long or short division** (1 092 ÷ 12): 12 into 109 goes 9 times (108), remainder 1. Bring down the 2 to make 12. 12 into 12 goes 1 time. Answer **91**. Check by multiplying back: 91 × 12 = 1 092 ✓.\n\n**Remainders in problems:** think about what the question asks.\n- *How many buses are needed?* Round **up**: a part-full bus still goes.\n- *How many full boxes can be packed?* Round **down**: a part-full box does not count."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Rounding in two ways.** Round 2 685 470 to (a) the nearest ten thousand, (b) the nearest million.\n\n- (a) The ten thousands digit is 8. The digit to its right (thousands) is 5, so round up: **2 690 000**.\n- (b) The millions digit is 2. The digit to its right (hundred thousands) is 6, so round up: **3 000 000**.\n\n**Example 2: Order of operations.** Work out 48 ÷ (6 + 2) × 3.\n\n- Brackets first: 6 + 2 = 8.\n- Division and multiplication from left to right: 48 ÷ 8 = 6, then 6 × 3 = **18**.\n\n**Example 3: A packing problem.** A farmer in Pamplemousses packs 2 450 pineapples into boxes of 24. How many full boxes, and how many pineapples are left over?\n\n- 2 450 ÷ 24: 24 × 100 = 2 400, leaving 50. 24 × 2 = 48, leaving 2.\n- So 2 450 ÷ 24 = 102 remainder 2.\n- **102 full boxes**, with **2 pineapples** left over.\n- Check: 102 × 24 + 2 = 2 448 + 2 = 2 450 ✓\n\n**Example 4: Two steps.** A school hall has 28 rows of 35 chairs. 815 people come to a concert. How many chairs are empty?\n\n- Chairs: 28 × 35 = 980.\n- Empty: 980 − 815 = **165 chairs**.\n- Estimate: 30 × 35 = 1 050, minus about 800 is about 250, so 165 is reasonable because we rounded 28 up."
      },
      {
        title: "Common mistakes",
        body: "- **Leaving out zeros.** *Four hundred and six thousand and twenty* is 406 020, not 40 620. Write the groups of three: 406 | 020.\n- **Looking at the wrong digit when rounding.** Find the place you are rounding to, then look **one place to the right** only.\n- **Working left to right when BODMAS says otherwise.** In 7 + 3 × 6, multiply first: 7 + 18 = 25, not 60.\n- **Forgetting the zero in long multiplication.** When you multiply by the tens digit, write a 0 in the ones column first.\n- **Ignoring the remainder.** Decide whether the question needs you to round up (buses, trips) or down (full boxes).\n- **Not lining up columns.** Ones under ones, tens under tens, or the answer will be wrong."
      }
    ],
    facts: [
      {
        name: "Place value",
        note: "Each place is worth ten times the place to its right."
      },
      {
        name: "Rounding",
        note: "Look at the next digit to the right: 5 or more rounds up, 4 or less rounds down."
      },
      {
        name: "BODMAS",
        note: "Brackets, Orders, Division and Multiplication, Addition and Subtraction."
      },
      {
        name: "Estimating",
        note: "Round each number to an easy number, then calculate, to check if an answer is sensible."
      },
      {
        name: "Remainders in problems",
        note: "Round up when everything must fit (buses); round down for full groups (boxes)."
      },
      {
        name: "Place holder zero",
        note: "A zero keeps other digits in their places: 406 020 has no thousands and no tens."
      }
    ],
    quiz: [
      {
        q: "What is the value of the 7 in 3 472 015?",
        options: [
          "70 000",
          "7 000",
          "700",
          "700 000"
        ],
        answer: 0,
        why: "The 7 is in the ten thousands place, so it is worth 70 000."
      },
      {
        q: "Round 86 549 to the nearest hundred.",
        options: [
          "86 600",
          "86 500",
          "87 000",
          "86 550"
        ],
        answer: 1,
        why: "The tens digit is 4, so round down: 86 500."
      },
      {
        q: "What is 20 − 8 ÷ 2?",
        options: [
          "6",
          "14",
          "16",
          "12"
        ],
        answer: 2,
        why: "Divide first: 8 ÷ 2 = 4, then 20 − 4 = 16."
      },
      {
        q: "A bus carries 48 pupils. How many buses are needed for 300 pupils?",
        options: [
          "6",
          "6.25",
          "5",
          "7"
        ],
        answer: 3,
        why: "300 ÷ 48 = 6 remainder 12. The 12 extra pupils still need a bus, so 7 buses."
      },
      {
        q: "Write four hundred and six thousand and twenty in figures.",
        options: [
          "406 020",
          "406 200",
          "40 620",
          "4 060 020"
        ],
        answer: 0,
        why: "406 thousands then 020 for the hundreds, tens and ones."
      },
      {
        q: "Round 3 649 999 to the nearest million.",
        options: [
          "3 000 000",
          "4 000 000",
          "3 600 000",
          "3 650 000"
        ],
        answer: 1,
        why: "The hundred thousands digit is 6, which is 5 or more, so round up."
      },
      {
        q: "What is 7 + 3 × (10 − 4)?",
        options: [
          "60",
          "42",
          "25",
          "16"
        ],
        answer: 2,
        why: "Brackets: 6; multiply: 3 × 6 = 18; add: 7 + 18 = 25."
      },
      {
        q: "What is 46 × 25?",
        options: [
          "1 050",
          "1 250",
          "920",
          "1 150"
        ],
        answer: 3,
        why: "46 × 25 = 46 × 100 ÷ 4 = 4 600 ÷ 4 = 1 150."
      },
      {
        q: "Which number is the largest?",
        options: [
          "1 010 000",
          "1 009 990",
          "1 001 999",
          "999 999"
        ],
        answer: 0,
        why: "Compare from the left: at the ten thousands place 1 010 000 has a 1 and the others have 0."
      },
      {
        q: "Pens come 12 to a box. How many full boxes can be made from 150 pens?",
        options: [
          "13",
          "12",
          "12.5",
          "11"
        ],
        answer: 1,
        why: "150 ÷ 12 = 12 remainder 6, and a box with 6 pens is not full."
      }
    ],
    written: {
      prompt: "A shop sold 1 248 bottles of water on Saturday and 976 on Sunday. Each bottle costs Rs 18. (a) How many bottles were sold altogether? (b) How much money did the shop take? Show your working and an estimate to check.",
      outline: "(a) 1 248 + 976 = 2 224 bottles. (b) 2 224 × 18 = Rs 40 032. Estimate: about 2 200 × 20 = 44 000, so the answer is sensible. Working shown for both parts."
    },
    practice: [
      {
        prompt: "(a) Write 2 507 340 in words. (b) Round 2 507 340 to the nearest thousand. (c) Round it to the nearest hundred thousand.",
        outline: "(a) Two million, five hundred and seven thousand, three hundred and forty. (b) 2 507 000 (hundreds digit 3, round down). (c) 2 500 000 (ten thousands digit 0, round down). 1 mark each part."
      },
      {
        prompt: "A school orders 1 350 exercise books. They come in packs of 25, and each pack costs Rs 410. (a) How many packs are needed? (b) What is the total cost? (c) The books are shared equally among 27 classes. How many books does each class get? Show your working and one estimate.",
        outline: "(a) 1 350 ÷ 25 = 54 packs. (b) 54 × 410 = Rs 22 140 (estimate 50 × 400 = 20 000). (c) 1 350 ÷ 27 = 50 books. Method marks for correct operations, accuracy marks for each answer, 1 mark for a sensible estimate."
      }
    ],
    cards: [
      [
        "What does BODMAS stand for?",
        "Brackets, Orders, Division, Multiplication, Addition, Subtraction."
      ],
      [
        "When do you round up?",
        "When the next digit is 5 or more."
      ],
      [
        "Value of 4 in 41 000?",
        "40 000 (forty thousand)."
      ],
      [
        "Round 5 501 to the nearest thousand",
        "6 000 (the hundreds digit is 5, so round up)."
      ],
      [
        "Estimate 512 × 19",
        "About 500 × 20 = 10 000."
      ],
      [
        "Buses for 130 pupils, 40 per bus?",
        "4 buses: 130 ÷ 40 = 3 remainder 10, so round up."
      ],
      [
        "7 + 3 × 6 = ?",
        "25 (multiply first)."
      ]
    ]
  },
  {
    id: "factors-multiples",
    grade: 6,
    title: "Factors, multiples, primes, HCF and LCM",
    summary: "How numbers are built from factors, how to spot prime numbers, and how to find the highest common factor and lowest common multiple.",
    sections: [
      {
        title: "Factors, multiples and primes",
        body: "A **factor** divides a number exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.\n\nA **multiple** is in a number's times table. Multiples of 6: 6, 12, 18, 24, 30…\n\nA **prime number** has exactly two factors: 1 and itself. The primes under 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. **1 is not prime** (it has only one factor) and **2 is the only even prime**.\n\n**Quick divisibility tests:**\n- by 2: the last digit is even\n- by 3: the digits add up to a multiple of 3 (231 → 2 + 3 + 1 = 6 ✓)\n- by 5: the last digit is 0 or 5\n- by 9: the digits add up to a multiple of 9\n\nMore tests:\n- by 4: the last two digits make a number divisible by 4 (316 → 16 ✓)\n- by 6: divisible by both 2 and 3\n- by 10: the last digit is 0\n\n**Finding all the factors** of a number: work in **factor pairs**. For 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Stop when the pairs meet. Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36."
      },
      {
        title: "HCF and LCM",
        body: "The **highest common factor (HCF)** is the biggest number that divides two numbers exactly.\n\nHCF of 18 and 24: factors of 18 are 1, 2, 3, **6**, 9, 18; factors of 24 are 1, 2, 3, 4, **6**, 8, 12, 24. HCF = **6**.\n\nThe **lowest common multiple (LCM)** is the smallest number in both times tables.\n\nLCM of 4 and 6: multiples of 4 are 4, 8, **12**…; multiples of 6 are 6, **12**… LCM = **12**.\n\n**Where they help:** HCF for cutting things into the largest equal pieces; LCM for finding when two repeating events happen together, and for common denominators in fractions."
      },
      {
        title: "Prime factors, square and cube numbers",
        body: "Every whole number bigger than 1 can be written as a **product of prime factors**. Use a **factor tree**: split the number into any factor pair, and keep splitting until every branch ends in a prime.\n\n60 → 6 × 10 → (2 × 3) × (2 × 5). So **60 = 2 × 2 × 3 × 5**.\n\n**Using prime factors for HCF and LCM** (24 and 36):\n- 24 = 2 × 2 × 2 × 3\n- 36 = 2 × 2 × 3 × 3\n- HCF: multiply the primes they share: 2 × 2 × 3 = **12**\n- LCM: use each prime the greatest number of times it appears: 2 × 2 × 2 × 3 × 3 = **72**\n\nA **square number** is a number times itself: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. We write 7 × 7 = 7² = 49. The **square root** goes back: √49 = 7.\n\nA **cube number** is a number times itself three times: 1, 8, 27, 64, 125. We write 5 × 5 × 5 = 5³."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Factor tree.** Write 84 as a product of prime factors.\n\n- 84 = 4 × 21\n- 4 = 2 × 2 and 21 = 3 × 7\n- **84 = 2 × 2 × 3 × 7** (check: 4 × 21 = 84 ✓)\n\n**Example 2: Cutting ribbon (HCF).** Mia has two ribbons, 36 cm and 48 cm long. She cuts both into pieces of the same length, as long as possible, with nothing left over. How long is each piece, and how many pieces are there?\n\n- We need the biggest number that divides 36 and 48: the HCF.\n- Factors of 36: 1, 2, 3, 4, 6, 9, **12**, 18, 36. Factors of 48: 1, 2, 3, 4, 6, 8, **12**, 16, 24, 48.\n- HCF = **12 cm**. Pieces: 36 ÷ 12 = 3 and 48 ÷ 12 = 4, so **7 pieces**.\n\n**Example 3: Flashing lights (LCM).** One light flashes every 6 seconds and another every 8 seconds. They flash together now. When do they next flash together?\n\n- Multiples of 6: 6, 12, 18, **24**. Multiples of 8: 8, 16, **24**.\n- LCM = **24 seconds** later.\n\n**Example 4: Is it prime?** Is 91 prime?\n\n- Not even, digits add to 10 (not a multiple of 3), does not end in 0 or 5.\n- Try 7: 7 × 13 = 91. So 91 is **not prime**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying 1 is prime.** A prime needs exactly two different factors; 1 has only one.\n- **Mixing up factors and multiples.** Factors are small and go *into* the number; multiples are big and come *out of* the times table.\n- **Mixing up HCF and LCM.** Sharing or cutting into the biggest equal parts → HCF. Things happening together again → LCM.\n- **Stopping a factor tree too early.** 60 = 2 × 2 × 15 is not finished, because 15 = 3 × 5.\n- **Missing factor pairs.** Work in pairs from 1 upwards so you do not skip one.\n- **Thinking all odd numbers are prime.** 9, 15, 21, 27 and 91 are odd but not prime."
      }
    ],
    facts: [
      {
        name: "Prime number",
        note: "Has exactly two factors, 1 and itself. 1 is not prime; 2 is the only even prime."
      },
      {
        name: "HCF",
        note: "The highest number that divides both numbers exactly."
      },
      {
        name: "LCM",
        note: "The lowest number that is a multiple of both numbers."
      },
      {
        name: "Square number",
        note: "A number multiplied by itself: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100."
      },
      {
        name: "Prime factors",
        note: "Every whole number above 1 is a product of primes: 60 = 2 × 2 × 3 × 5."
      },
      {
        name: "Divisible by 4",
        note: "The last two digits make a number divisible by 4."
      }
    ],
    quiz: [
      {
        q: "Which of these is a prime number?",
        options: [
          "29",
          "21",
          "27",
          "33"
        ],
        answer: 0,
        why: "29 has only the factors 1 and 29. 21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11."
      },
      {
        q: "What is the HCF of 12 and 30?",
        options: [
          "3",
          "6",
          "60",
          "2"
        ],
        answer: 1,
        why: "6 is the largest number dividing both 12 and 30 exactly."
      },
      {
        q: "What is the LCM of 3 and 8?",
        options: [
          "11",
          "16",
          "24",
          "48"
        ],
        answer: 2,
        why: "3 and 8 share no factors, so their LCM is 3 × 8 = 24."
      },
      {
        q: "Is 471 divisible by 3?",
        options: [
          "No, because it ends in 1",
          "No, because it is odd",
          "Yes, because 471 is prime",
          "Yes, because 4 + 7 + 1 = 12"
        ],
        answer: 3,
        why: "The digit sum is 12, a multiple of 3, so 471 is divisible by 3 (471 = 3 × 157)."
      },
      {
        q: "Which is the prime factorisation of 36?",
        options: [
          "4 × 9",
          "2 × 18",
          "2 × 2 × 3 × 3",
          "6 × 6"
        ],
        answer: 2,
        why: "Only this one is written using prime numbers alone."
      },
      {
        q: "How many factors does 16 have?",
        options: [
          "4",
          "6",
          "8",
          "5"
        ],
        answer: 3,
        why: "1, 2, 4, 8 and 16: five factors."
      },
      {
        q: "Which of these is a square number?",
        options: [
          "81",
          "27",
          "50",
          "18"
        ],
        answer: 0,
        why: "9 × 9 = 81."
      },
      {
        q: "What is the LCM of 6 and 9?",
        options: [
          "54",
          "18",
          "3",
          "36"
        ],
        answer: 1,
        why: "Multiples of 6: 6, 12, 18; multiples of 9: 9, 18. The first in both is 18."
      },
      {
        q: "Which number is divisible by 9?",
        options: [
          "4 526",
          "3 215",
          "4 527",
          "1 001"
        ],
        answer: 2,
        why: "4 + 5 + 2 + 7 = 18, a multiple of 9."
      },
      {
        q: "Two ropes, 30 m and 45 m long, are cut into equal pieces as long as possible with nothing left over. How long is each piece?",
        options: [
          "5 m",
          "90 m",
          "3 m",
          "15 m"
        ],
        answer: 3,
        why: "The HCF of 30 and 45 is 15."
      }
    ],
    written: {
      prompt: "One bus leaves Port Louis every 12 minutes and another every 18 minutes. Both leave together at 7:00 am. When will they next leave together? Explain how you worked it out.",
      outline: "Find the LCM of 12 and 18. Multiples of 12: 12, 24, 36; multiples of 18: 18, 36. LCM = 36 minutes, so the next time is 7:36 am. Mentions LCM and lists multiples or uses prime factors."
    },
    practice: [
      {
        prompt: "(a) List all the factors of 36. (b) Which of these factors are prime numbers? (c) Write 36 as a product of prime factors.",
        outline: "(a) 1, 2, 3, 4, 6, 9, 12, 18, 36 (all nine needed). (b) 2 and 3. (c) 2 × 2 × 3 × 3 (or 2² × 3²). 1 mark each part."
      },
      {
        prompt: "Mrs Appadoo has 48 mangoes and 72 lychees. She makes identical gift bags, using all the fruit, with as many bags as possible. (a) How many bags can she make? (b) How many mangoes and how many lychees go in each bag? (c) Explain whether you used the HCF or the LCM, and why.",
        outline: "(a) HCF of 48 and 72 = 24 bags (by listing factors or prime factors: 48 = 2×2×2×2×3, 72 = 2×2×2×3×3, HCF = 2×2×2×3 = 24). (b) 48 ÷ 24 = 2 mangoes, 72 ÷ 24 = 3 lychees. (c) HCF, because we share into the largest number of equal groups with nothing left over."
      }
    ],
    cards: [
      [
        "Factors of 20?",
        "1, 2, 4, 5, 10, 20."
      ],
      [
        "Is 1 a prime number?",
        "No: a prime has exactly two factors, and 1 has only one."
      ],
      [
        "HCF or LCM: when two events happen together again?",
        "LCM."
      ],
      [
        "Prime factors of 12",
        "2 × 2 × 3."
      ],
      [
        "First five square numbers",
        "1, 4, 9, 16, 25."
      ],
      [
        "√64 = ?",
        "8."
      ],
      [
        "Test for divisibility by 4",
        "The last two digits make a number divisible by 4."
      ]
    ]
  },
  {
    id: "fractions",
    grade: 6,
    title: "Fractions: equivalent, adding and subtracting",
    summary: "What a fraction means, how to find equal fractions, and how to add and subtract fractions with different denominators.",
    sections: [
      {
        title: "What a fraction means",
        body: "A fraction shows **part of a whole**. In ¾ the bottom number (the **denominator**) says the whole is cut into 4 equal parts; the top number (the **numerator**) says we take 3 of them.\n\n**Equivalent fractions** are equal in value. Multiply or divide the top and bottom by the same number:\n\n- ½ = 2/4 = 3/6 = 4/8\n- 6/9 = 2/3 (divide both by 3)\n\nDividing top and bottom by their highest common factor gives the **simplest form**.\n\n**Improper fractions and mixed numbers:** an **improper fraction** has a numerator bigger than (or equal to) its denominator, like 7/4. A **mixed number** has a whole part and a fraction, like 1¾.\n\n- Improper → mixed: 17/5 → 17 ÷ 5 = 3 remainder 2 → **3 2/5**\n- Mixed → improper: 2¾ → 2 × 4 + 3 = 11 → **11/4**\n\n**Comparing fractions:** change them to the same denominator, then compare numerators. 3/5 or 5/8? LCM of 5 and 8 is 40: 24/40 and 25/40, so **5/8 is bigger**."
      },
      {
        title: "Adding and subtracting fractions",
        body: "You can only add or subtract fractions with the **same denominator**.\n\n1. Find a common denominator (the lowest common multiple of the denominators).\n2. Change each fraction to an equivalent fraction with that denominator.\n3. Add or subtract the numerators. Keep the denominator.\n4. Simplify.\n\n**Example:** ⅔ + ¼. The LCM of 3 and 4 is 12. ⅔ = 8/12 and ¼ = 3/12. So 8/12 + 3/12 = **11/12**.\n\n**Mixed numbers** such as 2½ can be changed to improper fractions first: 2½ = 5/2.\n\n**Adding and subtracting mixed numbers:** you can deal with the whole numbers and the fractions separately, then put them together. If the fraction part comes to more than 1, carry the extra whole. If you cannot take away the fractions (for example 3¼ − 1⅔, where ¼ is smaller than ⅔), it is safest to change both to improper fractions first.\n\n**Finding what is left:** a whole is always 1 = 2/2 = 3/3 = 12/12. So if 7/12 of a pizza is eaten, 12/12 − 7/12 = 5/12 is left."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Subtracting.** Work out 5/6 − 1/4.\n\n- LCM of 6 and 4 is 12.\n- 5/6 = 10/12 and 1/4 = 3/12.\n- 10/12 − 3/12 = **7/12** (cannot be simplified).\n\n**Example 2: Adding mixed numbers.** Work out 2⅓ + 1¾.\n\n- Add the wholes: 2 + 1 = 3.\n- Add the fractions: ⅓ + ¾ = 4/12 + 9/12 = 13/12 = 1 1/12.\n- Total: 3 + 1 1/12 = **4 1/12**.\n\n**Example 3: Subtracting mixed numbers.** Work out 3¼ − 1⅔.\n\n- Change to improper fractions: 13/4 − 5/3.\n- Common denominator 12: 39/12 − 20/12 = 19/12.\n- As a mixed number: **1 7/12**.\n\n**Example 4: Ordering.** Put 1/2, 3/8, 5/6 and 2/3 in order, smallest first.\n\n- LCM of 2, 8, 6 and 3 is 24.\n- 1/2 = 12/24, 3/8 = 9/24, 5/6 = 20/24, 2/3 = 16/24.\n- Order: **3/8, 1/2, 2/3, 5/6**."
      },
      {
        title: "Fractions in everyday problems",
        body: "Fractions are everywhere: half an hour, a quarter of a cake, ¾ of a bottle.\n\n**Time:** 1 hour = 60 minutes, so 20 minutes = 20/60 = **⅓ of an hour** and 45 minutes = 45/60 = **¾ of an hour**.\n\n**The whole is 1:** if ⅖ of a class walk to school, then 1 − ⅖ = **⅗** do not walk.\n\n**Bar models help.** To show 2/3 + 1/4 of a garden, draw one long bar for the whole garden, split it into 12 equal parts (the common denominator), shade 8 parts for 2/3 and 3 parts for 1/4. You can see that 11 of 12 parts are used and 1/12 is left."
      },
      {
        title: "Common mistakes",
        body: "- **Adding the denominators.** ½ + ⅓ is not 2/5. Make the denominators the same first: 3/6 + 2/6 = 5/6.\n- **Changing only the top or only the bottom.** To make an equivalent fraction, do the same to **both** numbers.\n- **Forgetting to simplify.** 6/8 should be written as 3/4.\n- **Leaving an improper answer when a mixed number is clearer.** 13/12 is better written as 1 1/12 in a word problem.\n- **Thinking a bigger denominator means a bigger fraction.** 1/8 is smaller than 1/4, because the whole is cut into more pieces.\n- **Mixed number slips.** In 2¾ → improper, multiply the whole by the denominator and then **add** the numerator: 2 × 4 + 3 = 11."
      }
    ],
    facts: [
      {
        name: "Denominator",
        note: "The bottom number: how many equal parts the whole is cut into."
      },
      {
        name: "Equivalent fractions",
        note: "Multiply or divide numerator and denominator by the same number."
      },
      {
        name: "Adding fractions",
        note: "Use a common denominator, add the numerators, keep the denominator, simplify."
      },
      {
        name: "Improper fraction",
        note: "The numerator is equal to or bigger than the denominator, like 7/4."
      },
      {
        name: "Mixed number",
        note: "A whole number and a fraction, like 1¾ (= 7/4)."
      },
      {
        name: "Comparing fractions",
        note: "Change to a common denominator, then compare the numerators."
      }
    ],
    quiz: [
      {
        q: "Which fraction is equal to 3/4?",
        options: [
          "6/8",
          "4/3",
          "3/8",
          "6/12"
        ],
        answer: 0,
        why: "Multiply top and bottom of 3/4 by 2: 6/8."
      },
      {
        q: "What is 2/5 + 1/5?",
        options: [
          "3/10",
          "3/5",
          "2/25",
          "1/5"
        ],
        answer: 1,
        why: "Same denominator: add the numerators, 2 + 1 = 3, so 3/5."
      },
      {
        q: "What is 1/2 + 1/3?",
        options: [
          "2/5",
          "1/6",
          "5/6",
          "2/6"
        ],
        answer: 2,
        why: "Common denominator 6: 3/6 + 2/6 = 5/6."
      },
      {
        q: "Write 12/18 in its simplest form.",
        options: [
          "6/9",
          "2/3",
          "4/6",
          "3/2"
        ],
        answer: 1,
        why: "The highest common factor of 12 and 18 is 6: 12÷6 = 2, 18÷6 = 3."
      },
      {
        q: "Write 17/5 as a mixed number.",
        options: [
          "3 2/5",
          "2 3/5",
          "3 1/5",
          "5 2/3"
        ],
        answer: 0,
        why: "17 ÷ 5 = 3 remainder 2, so 3 2/5."
      },
      {
        q: "Write 2¾ as an improper fraction.",
        options: [
          "9/4",
          "11/4",
          "10/4",
          "23/4"
        ],
        answer: 1,
        why: "2 × 4 + 3 = 11, so 11/4."
      },
      {
        q: "Which fraction is the largest?",
        options: [
          "2/3",
          "5/8",
          "3/4",
          "7/12"
        ],
        answer: 2,
        why: "With denominator 24: 18/24, 16/24, 15/24 and 14/24."
      },
      {
        q: "What is 5/6 − 1/4?",
        options: [
          "4/2",
          "1/2",
          "4/12",
          "7/12"
        ],
        answer: 3,
        why: "10/12 − 3/12 = 7/12."
      },
      {
        q: "What is 1½ + 2⅔?",
        options: [
          "4 1/6",
          "3 3/5",
          "3 1/6",
          "4 5/6"
        ],
        answer: 0,
        why: "1 + 2 = 3 and 3/6 + 4/6 = 7/6 = 1 1/6, so 4 1/6."
      },
      {
        q: "What fraction of an hour is 20 minutes?",
        options: [
          "1/2",
          "1/3",
          "1/5",
          "2/3"
        ],
        answer: 1,
        why: "20/60 simplifies to 1/3."
      }
    ],
    written: {
      prompt: "Priya ate 1/3 of a pizza and her brother ate 1/4 of the same pizza. What fraction of the pizza did they eat altogether, and what fraction is left? Show your working.",
      outline: "Common denominator 12. 1/3 = 4/12, 1/4 = 3/12. Eaten: 4/12 + 3/12 = 7/12. Left: 12/12 − 7/12 = 5/12. Clear working and both answers stated."
    },
    practice: [
      {
        prompt: "Put these fractions in order, smallest first: 1/2, 3/8, 5/6, 2/3. Show how you compared them.",
        outline: "Common denominator 24: 12/24, 9/24, 20/24, 16/24. Order: 3/8, 1/2, 2/3, 5/6. 1 mark for converting, 1 for the correct order."
      },
      {
        prompt: "A water tank is 5/6 full. On Monday, water equal to 1/3 of the full tank is used. On Tuesday, water equal to 1/4 of the full tank is used. (a) What fraction of the tank is full now? (b) The full tank holds 1 200 litres. How many litres are left?",
        outline: "(a) 5/6 − 1/3 − 1/4 = 10/12 − 4/12 − 3/12 = 3/12 = 1/4. (b) 1/4 of 1 200 = 300 litres. Method mark for a common denominator of 12; answer simplified; units in (b)."
      }
    ],
    cards: [
      [
        "What does the denominator tell you?",
        "How many equal parts the whole is divided into."
      ],
      [
        "How do you make an equivalent fraction?",
        "Multiply or divide the top and bottom by the same number."
      ],
      [
        "What must be the same before adding fractions?",
        "The denominators."
      ],
      [
        "What is an improper fraction?",
        "One where the numerator is equal to or bigger than the denominator, like 9/4."
      ],
      [
        "Change 3⅕ to an improper fraction",
        "16/5."
      ],
      [
        "Simplify 15/20",
        "3/4 (divide both by 5)."
      ],
      [
        "How do you compare 3/5 and 5/8?",
        "Use a common denominator (40): 24/40 and 25/40, so 5/8 is bigger."
      ]
    ]
  },
  {
    id: "fractions-multiply",
    grade: 6,
    title: "Multiplying and dividing fractions",
    summary: "Finding a fraction of an amount, multiplying fractions together, and dividing by a fraction by turning it upside down.",
    sections: [
      {
        title: "Fraction of an amount and multiplying",
        body: "**A fraction of an amount:** divide by the denominator, then multiply by the numerator.\n\n¾ of Rs 240: 240 ÷ 4 = 60, then 60 × 3 = **Rs 180**.\n\n**Multiplying fractions:** multiply the tops, multiply the bottoms, then simplify.\n\n⅔ × ⅘ = (2 × 4)/(3 × 5) = **8/15**\n\n**Mixed numbers:** change them to improper fractions first. 1½ × ⅓ = 3/2 × 1/3 = 3/6 = **½**.\n\nTip: *of* means multiply. ½ of ⅓ is ½ × ⅓ = ⅙.\n\n**Cancelling first** makes the numbers smaller. In 4/9 × 3/8, 4 and 8 share the factor 4, and 3 and 9 share the factor 3: 4/9 × 3/8 = 1/3 × 1/2 = **1/6**.\n\n**Finding the whole from a part:** if ⅖ of a number is 18, then ⅕ is 18 ÷ 2 = 9, and the whole (5/5) is 9 × 5 = **45**."
      },
      {
        title: "Dividing fractions",
        body: "To divide by a fraction, **keep, change, flip**:\n\n1. **Keep** the first fraction.\n2. **Change** ÷ to ×.\n3. **Flip** the second fraction (swap top and bottom).\n\n¾ ÷ ½ = ¾ × 2/1 = 6/4 = **1½**\n\nThis makes sense: there are one and a half halves in three quarters.\n\n**Dividing a whole number:** 6 ÷ ⅓ = 6 × 3 = **18**, because each whole has three thirds."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Mixed numbers.** Work out 2½ × 1⅓.\n\n- Change to improper fractions: 5/2 × 4/3.\n- Multiply: 20/6. Simplify: 10/3.\n- As a mixed number: **3⅓**.\n\n**Example 2: A fraction of a measurement.** A bag holds 2 kg of rice. How many grams is ⅜ of the bag?\n\n- 2 kg = 2 000 g.\n- 2 000 ÷ 8 = 250, then 250 × 3 = **750 g**.\n\n**Example 3: Dividing mixed numbers.** Work out 2⅔ ÷ 1⅓.\n\n- Improper fractions: 8/3 ÷ 4/3.\n- Keep, change, flip: 8/3 × 3/4 = 24/12 = **2**.\n- Check: two lots of 1⅓ is 2⅔ ✓\n\n**Example 4: Two steps.** Leena has Rs 600. She spends ⅓ on books and then ¾ of what is left on a school bag. How much does she have left?\n\n- Books: ⅓ of 600 = Rs 200. Left: 600 − 200 = Rs 400.\n- Bag: ¾ of 400 = Rs 300. Left: 400 − 300 = **Rs 100**.\n- Notice: the bag is ¾ of what was *left*, not ¾ of Rs 600."
      },
      {
        title: "Why the rules work",
        body: "**Multiplying makes it smaller (with proper fractions).** ½ × ⅓ means *half of a third*. Cut a cake into thirds, then cut one third in half: the piece is **⅙** of the cake. Multiplying by a fraction less than 1 always gives a smaller answer.\n\n**Dividing makes it bigger (with proper fractions).** 3 ÷ ¼ asks *how many quarters fit into 3?* Each whole has 4 quarters, so 3 wholes have **12**. Dividing by a fraction less than 1 gives a bigger answer.\n\n**The reciprocal.** Flipping a fraction gives its **reciprocal**: the reciprocal of 2/5 is 5/2, and the reciprocal of 4 (= 4/1) is ¼. A number times its reciprocal is 1: 2/5 × 5/2 = 10/10 = 1. Dividing by a number is the same as multiplying by its reciprocal.\n\n**A quick check.** Before you divide, estimate: 4½ ÷ ¾ asks how many three-quarter pieces fit into about four and a half. Each piece is a bit less than 1, so the answer should be a bit more than 4½. The exact answer, 6, fits."
      },
      {
        title: "Common mistakes",
        body: "- **Flipping the wrong fraction.** Keep the **first** fraction; flip only the one you divide by.\n- **Multiplying mixed numbers part by part.** 2½ × 1⅓ is not 2 × 1 plus ½ × ⅓. Change to improper fractions first.\n- **Using common denominators to multiply.** You do not need them: just multiply tops and bottoms.\n- **Using the wrong total in two-step problems.** Read carefully: *of what is left* means the new amount.\n- **Forgetting units.** ⅜ of 2 kg is 750 **g** (or 0.75 kg), not just 750.\n- **Not simplifying.** 20/6 should become 10/3 or 3⅓."
      },
      {
        title: "Key vocabulary",
        body: "- **Numerator** and **denominator**: the top and bottom numbers of a fraction.\n- **Improper fraction**: top bigger than bottom, like 9/4. **Mixed number**: like 2¼.\n- **Product**: the answer to a multiplication. **Quotient**: the answer to a division.\n- **Reciprocal**: the fraction turned upside down.\n- **Simplest form**: top and bottom have no common factor except 1."
      }
    ],
    facts: [
      {
        name: "Fraction of an amount",
        note: "Divide by the denominator, multiply by the numerator."
      },
      {
        name: "Multiplying fractions",
        note: "Multiply numerators, multiply denominators, simplify."
      },
      {
        name: "Dividing fractions",
        note: "Keep the first, change ÷ to ×, flip the second."
      },
      {
        name: "Reciprocal",
        note: "Turn the fraction upside down: the reciprocal of 2/5 is 5/2."
      },
      {
        name: "Finding the whole",
        note: "If ⅖ is 18, then ⅕ is 9 and the whole is 45."
      },
      {
        name: "Cancelling",
        note: "Divide a top and a bottom number by a common factor before multiplying."
      }
    ],
    quiz: [
      {
        q: "What is ⅖ of 35?",
        options: [
          "14",
          "7",
          "21",
          "10"
        ],
        answer: 0,
        why: "35 ÷ 5 = 7, and 7 × 2 = 14."
      },
      {
        q: "What is ⅓ × ¾?",
        options: [
          "4/7",
          "3/12 = ¼",
          "1/7",
          "9/4"
        ],
        answer: 1,
        why: "1 × 3 = 3 and 3 × 4 = 12, so 3/12 = ¼."
      },
      {
        q: "What is ½ ÷ ¼?",
        options: [
          "⅛",
          "½",
          "2",
          "4"
        ],
        answer: 2,
        why: "½ × 4/1 = 4/2 = 2. There are two quarters in a half."
      },
      {
        q: "What is 4 ÷ ⅔?",
        options: [
          "8/3",
          "2⅔",
          "12",
          "6"
        ],
        answer: 3,
        why: "4 × 3/2 = 12/2 = 6."
      },
      {
        q: "What is 2/3 of 45?",
        options: [
          "15",
          "20",
          "30",
          "90"
        ],
        answer: 2,
        why: "45 ÷ 3 = 15, and 15 × 2 = 30."
      },
      {
        q: "What is 1½ × ⅔?",
        options: [
          "1⅓",
          "2/6",
          "3/5",
          "1"
        ],
        answer: 3,
        why: "3/2 × 2/3 = 6/6 = 1."
      },
      {
        q: "What is ⅗ ÷ 3?",
        options: [
          "1/5",
          "9/5",
          "1 4/5",
          "3/8"
        ],
        answer: 0,
        why: "⅗ × ⅓ = 3/15 = 1/5."
      },
      {
        q: "⅖ of a number is 18. What is the number?",
        options: [
          "36",
          "45",
          "7.2",
          "90"
        ],
        answer: 1,
        why: "⅕ is 9, so the whole is 9 × 5 = 45."
      },
      {
        q: "Work out 4/9 × 3/8, cancelling first.",
        options: [
          "7/17",
          "12/17",
          "1/6",
          "1/3"
        ],
        answer: 2,
        why: "Cancel to 1/3 × 1/2 = 1/6."
      },
      {
        q: "How many ¼ kg packets can be filled from 3 kg of sugar?",
        options: [
          "3/4",
          "7",
          "4",
          "12"
        ],
        answer: 3,
        why: "3 ÷ ¼ = 3 × 4 = 12."
      }
    ],
    written: {
      prompt: "A ribbon is 4½ m long. Amira cuts it into pieces that are each ¾ m long. How many pieces does she get? Show each step.",
      outline: "4½ = 9/2. 9/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6 pieces. Shows conversion to an improper fraction and keep–change–flip."
    },
    practice: [
      {
        prompt: "Work out: (a) ¾ of 60 (b) ⅔ × 9/10 (c) 5/6 ÷ 5/12. Give each answer in its simplest form.",
        outline: "(a) 60 ÷ 4 × 3 = 45. (b) 18/30 = 3/5. (c) 5/6 × 12/5 = 60/30 = 2. 1 mark each, method shown."
      },
      {
        prompt: "A farmer has 3¾ hectares of land. He plants sugar cane on ⅔ of it. He divides the rest into plots of ¼ hectare each for vegetables. (a) How many hectares are sugar cane? (b) How many vegetable plots does he make? Show every step.",
        outline: "(a) ⅔ × 15/4 = 30/12 = 2½ hectares. (b) Rest: 3¾ − 2½ = 1¼ hectares; 1¼ ÷ ¼ = 5/4 × 4 = 5 plots. Marks: improper fraction, multiplication, subtraction, keep–change–flip, final answers."
      }
    ],
    cards: [
      [
        "What does 'of' mean in ⅔ of 12?",
        "Multiply: ⅔ × 12 = 8."
      ],
      [
        "Keep, change, flip is for…",
        "Dividing by a fraction."
      ],
      [
        "⅗ × 10 = ?",
        "6."
      ],
      [
        "Reciprocal of 2/5?",
        "5/2."
      ],
      [
        "⅖ of a number is 18. The number?",
        "45."
      ],
      [
        "2½ × 4 = ?",
        "10."
      ],
      [
        "Does dividing by ½ make a number bigger or smaller?",
        "Bigger: 5 ÷ ½ = 10."
      ]
    ]
  },
  {
    id: "decimals-percentages",
    grade: 6,
    title: "Decimals and percentages",
    summary: "Place value after the decimal point, and how fractions, decimals and percentages are three ways to show the same amount.",
    sections: [
      {
        title: "Decimal place value",
        body: "After the decimal point the places are **tenths**, **hundredths** and **thousandths**.\n\nIn 4.375: 4 ones, 3 tenths, 7 hundredths, 5 thousandths.\n\nTo **compare decimals**, line up the decimal points and compare digit by digit from the left: 0.45 is bigger than 0.405, because 5 hundredths is more than 0 hundredths.\n\nTo **multiply by 10, 100 or 1000**, move the digits 1, 2 or 3 places to the left: 3.6 × 100 = 360.\n\n**Adding and subtracting decimals:** line up the decimal points, fill gaps with zeros, then work as usual.\n\n- 4.6 + 12.75 → 4.60 + 12.75 = **17.35**\n- 8 − 2.65 → 8.00 − 2.65 = **5.35**\n\n**Multiplying a decimal by a whole number:** ignore the point, multiply, then put the point back with the same number of decimal places. 324 × 6 = 1 944, so 3.24 × 6 = **19.44**.\n\n**Dividing by 10, 100 or 1 000:** move the digits 1, 2 or 3 places to the right: 45 ÷ 100 = 0.45.\n\n**Rounding decimals:** to one decimal place, look at the hundredths digit. 7.46 → **7.5**; 3.749 → **3.7**."
      },
      {
        title: "Fractions, decimals and percentages",
        body: "**Per cent** means *out of 100*. So 35% = 35/100 = 0.35.\n\n| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 3/4 | 0.75 | 75% |\n| 1/10 | 0.1 | 10% |\n| 1/5 | 0.2 | 20% |\n\n**Finding a percentage of an amount:** 10% of Rs 450 is Rs 45 (divide by 10). So 30% is 3 × 45 = **Rs 135**."
      },
      {
        title: "Solving percentage problems",
        body: "**Building percentages from 10% and 1%:**\n\n| Percentage | How to find it of Rs 640 |\n|---|---|\n| 50% | halve it: Rs 320 |\n| 10% | divide by 10: Rs 64 |\n| 5% | half of 10%: Rs 32 |\n| 1% | divide by 100: Rs 6.40 |\n| 15% | 10% + 5%: Rs 96 |\n\n**Writing one number as a percentage of another:** make a fraction, then change it to *out of 100*. Ravi scored 18 out of 25: 18/25 = 72/100 = **72%**.\n\n**Increase and decrease:**\n- A price goes **up** by 20%: find 20% and **add** it.\n- A price goes **down** by 20% (a discount): find 20% and **subtract** it.\n\n**Fractions to decimals:** divide the top by the bottom. 1/8 = 1 ÷ 8 = **0.125**; 3/20 = 15/100 = **0.15**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: A harder percentage.** Find 12% of Rs 350.\n\n- 10% = Rs 35 and 1% = Rs 3.50, so 2% = Rs 7.\n- 12% = 35 + 7 = **Rs 42**.\n\n**Example 2: Test score.** Anjali scored 34 out of 40. What percentage is that?\n\n- 34/40 = 17/20 = 85/100 = **85%**.\n\n**Example 3: Increase.** A bus ticket costs Rs 250. The price rises by 20%. What is the new price?\n\n- 10% = Rs 25, so 20% = Rs 50.\n- New price: 250 + 50 = **Rs 300**.\n\n**Example 4: Ordering mixed forms.** Put 0.62, ⅗ and 58% in order, smallest first.\n\n- Change all to decimals: 0.62, ⅗ = 0.6, 58% = 0.58.\n- Order: **58%, ⅗, 0.62**."
      },
      {
        title: "Common mistakes",
        body: "- **Thinking a longer decimal is bigger.** 0.405 is smaller than 0.5. Compare tenths first.\n- **Not lining up the decimal points** when adding or subtracting.\n- **Writing 0.7 as 7%.** 0.7 = 0.70 = **70%**. Multiply a decimal by 100 to get the percentage.\n- **Forgetting the last step in a discount.** 15% off Rs 800 is Rs 120 *off*: the sale price is Rs 680, not Rs 120.\n- **Thinking 1/8 = 0.8.** Divide: 1 ÷ 8 = 0.125.\n- **Losing the decimal point when multiplying.** Count the decimal places in the question; the answer has the same number."
      },
      {
        title: "Percentages in daily life",
        body: "You meet percentages every day in Mauritius: a **discount** in a shop sale, the **interest** a bank adds to savings, or a **test score**.\n\n- **Discount:** money taken off a price. *20% off Rs 450* means Rs 90 off, so you pay Rs 360.\n- **Interest:** money added to savings. If a bank adds 5% a year to Rs 2 000, after one year there is Rs 2 100.\n- **100% is the whole amount.** If 35% of a class walk to school, then 65% do not.\n\nA quick check: a percentage **less than 100%** of an amount must be smaller than the amount."
      }
    ],
    facts: [
      {
        name: "Per cent",
        note: "Means out of 100: 25% = 25/100 = 0.25."
      },
      {
        name: "10% of an amount",
        note: "Divide the amount by 10."
      },
      {
        name: "Multiplying by 100",
        note: "Digits move two places to the left: 2.35 × 100 = 235."
      },
      {
        name: "Rounding decimals",
        note: "To one decimal place, look at the hundredths digit: 5 or more rounds up."
      },
      {
        name: "As a percentage",
        note: "Make a fraction, then change it to a fraction out of 100: 18/25 = 72/100 = 72%."
      },
      {
        name: "Increase and decrease",
        note: "Find the percentage, then add it (increase) or subtract it (decrease)."
      }
    ],
    quiz: [
      {
        q: "What is 0.7 as a percentage?",
        options: [
          "7%",
          "70%",
          "0.7%",
          "700%"
        ],
        answer: 1,
        why: "0.7 = 70/100 = 70%."
      },
      {
        q: "Which is the largest?",
        options: [
          "0.5",
          "0.45",
          "0.405",
          "0.054"
        ],
        answer: 0,
        why: "Compare tenths: 0.5 has 5 tenths, the others have 4 or 0."
      },
      {
        q: "What is 25% of Rs 200?",
        options: [
          "Rs 25",
          "Rs 50",
          "Rs 75",
          "Rs 100"
        ],
        answer: 1,
        why: "25% is a quarter; a quarter of 200 is 50."
      },
      {
        q: "What is 3/5 as a decimal?",
        options: [
          "0.35",
          "0.6",
          "3.5",
          "0.53"
        ],
        answer: 1,
        why: "3/5 = 6/10 = 0.6."
      },
      {
        q: "What is 4.6 + 12.75?",
        options: [
          "17.35",
          "16.81",
          "17.81",
          "59.35"
        ],
        answer: 0,
        why: "Line up the points: 4.60 + 12.75 = 17.35."
      },
      {
        q: "Round 7.46 to one decimal place.",
        options: [
          "7.4",
          "7.5",
          "7.0",
          "7.46"
        ],
        answer: 1,
        why: "The hundredths digit is 6, so round up to 7.5."
      },
      {
        q: "What is 18 out of 25 as a percentage?",
        options: [
          "18%",
          "43%",
          "72%",
          "75%"
        ],
        answer: 2,
        why: "18/25 = 72/100 = 72%."
      },
      {
        q: "What is 3.24 × 6?",
        options: [
          "18.24",
          "19.24",
          "1.944",
          "19.44"
        ],
        answer: 3,
        why: "324 × 6 = 1 944, with two decimal places: 19.44."
      },
      {
        q: "What is 5% of Rs 640?",
        options: [
          "Rs 32",
          "Rs 64",
          "Rs 3.20",
          "Rs 320"
        ],
        answer: 0,
        why: "10% is Rs 64, so 5% is half of that: Rs 32."
      },
      {
        q: "What is 1/8 as a decimal?",
        options: [
          "0.8",
          "0.125",
          "0.18",
          "1.8"
        ],
        answer: 1,
        why: "1 ÷ 8 = 0.125."
      }
    ],
    written: {
      prompt: "A school bag costs Rs 800. In a sale the price is reduced by 15%. How much does the bag cost in the sale? Show your working.",
      outline: "10% of 800 = 80; 5% = 40; 15% = 120. Sale price 800 − 120 = Rs 680. Working shown, answer with units."
    },
    practice: [
      {
        prompt: "(a) Write 0.35 as a fraction in its simplest form and as a percentage. (b) Write 40% as a decimal and as a fraction in its simplest form. (c) Put 0.62, 3/5 and 58% in order, smallest first.",
        outline: "(a) 35/100 = 7/20; 35%. (b) 0.4; 2/5. (c) 58% (0.58), 3/5 (0.6), 0.62. 2 marks per part."
      },
      {
        prompt: "A shop buys a fan for Rs 1 200. It sells the fan for 25% more than it paid. Later, in a sale, the selling price is reduced by 10%. (a) What was the first selling price? (b) What is the sale price? (c) How much profit does the shop make if it sells the fan in the sale?",
        outline: "(a) 25% of 1 200 = 300, so Rs 1 500. (b) 10% of 1 500 = 150, so Rs 1 350. (c) 1 350 − 1 200 = Rs 150 profit. Note the 10% is of Rs 1 500, not Rs 1 200. Method and answer marks for each part."
      }
    ],
    cards: [
      [
        "What does per cent mean?",
        "Out of 100."
      ],
      [
        "1/4 as a decimal and a percentage",
        "0.25 and 25%."
      ],
      [
        "How do you find 10% of an amount?",
        "Divide it by 10."
      ],
      [
        "Adding decimals: first step?",
        "Line up the decimal points."
      ],
      [
        "1/8 as a decimal?",
        "0.125."
      ],
      [
        "Round 3.749 to one decimal place",
        "3.7."
      ],
      [
        "How do you find 5% of an amount?",
        "Find 10%, then halve it."
      ]
    ]
  },
  {
    id: "money-ratio",
    grade: 6,
    title: "Money, ratio and simple problems",
    summary: "Working with rupees and cents, sharing in a ratio, and solving everyday shopping problems step by step.",
    sections: [
      {
        title: "Money in rupees and cents",
        body: "Rs 1 = 100 cents, so **Rs 12.75** means 12 rupees and 75 cents.\n\nLine up the decimal points when you add or subtract money:\n\n```\n  Rs 45.60\n+ Rs 12.75\n  Rs 58.35\n```\n\n**Change:** if a snack costs Rs 37.50 and you pay with a Rs 50 note, your change is 50.00 − 37.50 = **Rs 12.50**.\n\n**Best buy:** compare the price of one unit. 6 eggs for Rs 42 is Rs 7 each; 10 eggs for Rs 65 is Rs 6.50 each, so the 10 eggs are better value."
      },
      {
        title: "Ratio and sharing",
        body: "A **ratio** compares amounts. If a juice is 1 part syrup to 4 parts water, the ratio is **1 : 4**.\n\nSimplify a ratio like a fraction: 6 : 9 = 2 : 3 (divide both by 3).\n\n**Sharing in a ratio:** share Rs 600 between Ravi and Mia in the ratio 2 : 3.\n\n1. Total parts: 2 + 3 = 5.\n2. One part: 600 ÷ 5 = Rs 120.\n3. Ravi gets 2 × 120 = **Rs 240**; Mia gets 3 × 120 = **Rs 360**.\n\nCheck: 240 + 360 = 600 ✓\n\n**Ratios and fractions:** if boys and girls are in the ratio 2 : 3, there are 5 parts, so **2/5** of the class are boys and **3/5** are girls. (Not 2/3!)\n\n**Three-part ratios work the same way.** Share Rs 900 in the ratio 2 : 3 : 4: there are 9 parts, one part is Rs 100, so the shares are Rs 200, Rs 300 and Rs 400.\n\n**When you know one share:** boys to girls is 4 : 5 and there are 20 boys. 4 parts = 20, so 1 part = 5, and girls = 5 × 5 = **25**."
      },
      {
        title: "Proportion: the unitary method",
        body: "Two amounts are in **proportion** if they grow at the same rate: twice as many pens cost twice as much.\n\nThe **unitary method** means *find one first*:\n\n1. Find the value of **one** item (divide).\n2. Multiply to find the value of the number you need.\n\n**Example:** 5 pens cost Rs 60. How much do 8 pens cost?\n\n- 1 pen: 60 ÷ 5 = Rs 12\n- 8 pens: 12 × 8 = **Rs 96**\n\n**Recipes** work the same way. A recipe for 4 people uses 300 g of rice. For 1 person: 75 g. For 10 people: **750 g**.\n\nAlways ask: *should the answer be bigger or smaller?* More pens cost more, so the answer must be more than Rs 60."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Shopping bill and change.** Sara buys 3 notebooks at Rs 35.50 each and 2 pens at Rs 12.75 each. She pays with a Rs 200 note. How much change does she get?\n\n- Notebooks: 3 × 35.50 = Rs 106.50\n- Pens: 2 × 12.75 = Rs 25.50\n- Total: 106.50 + 25.50 = Rs 132.00\n- Change: 200.00 − 132.00 = **Rs 68.00**\n\n**Example 2: Unitary method.** 3 kg of tomatoes cost Rs 135. How much do 5 kg cost?\n\n- 1 kg: 135 ÷ 3 = Rs 45\n- 5 kg: 45 × 5 = **Rs 225**\n\n**Example 3: Three-part ratio.** Ravi, Mia and Sam share Rs 2 400 in the ratio 3 : 4 : 5.\n\n- Total parts: 3 + 4 + 5 = 12. One part: 2 400 ÷ 12 = Rs 200.\n- Ravi Rs 600, Mia Rs 800, Sam **Rs 1 000**. Check: 600 + 800 + 1 000 = 2 400 ✓\n\n**Example 4: Best buy.** A 500 g packet of biscuits costs Rs 85 and a 750 g packet costs Rs 120. Which is better value?\n\n- Price per 250 g: 85 ÷ 2 = Rs 42.50 and 120 ÷ 3 = Rs 40.\n- The **750 g packet** is better value."
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up the order.** Boys : girls = 2 : 3 is not the same as girls : boys. Keep the order the question uses.\n- **Dividing by one number of the ratio.** To share in 2 : 3, divide by the **total** parts (5), not by 2 or 3.\n- **Turning 2 : 3 into 2/3.** The fraction of the whole is 2/5, because there are 5 parts altogether.\n- **Not lining up decimal points** with money, or writing Rs 12.5 instead of **Rs 12.50**.\n- **Skipping the \"one\" step** in proportion questions. Find the cost of one first.\n- **Not simplifying fully.** 12 : 18 simplifies to 2 : 3, not 6 : 9."
      }
    ],
    facts: [
      {
        name: "Rupees and cents",
        note: "Rs 1 = 100 cents. Line up decimal points to add or subtract."
      },
      {
        name: "Best buy",
        note: "Compare the price of one item or one unit."
      },
      {
        name: "Sharing in a ratio",
        note: "Add the parts, find one part, multiply for each share."
      },
      {
        name: "Unitary method",
        note: "Find the value of one, then multiply for the number you need."
      },
      {
        name: "Ratio and fractions",
        note: "In the ratio 2 : 3 there are 5 parts, so the first share is 2/5 of the total."
      },
      {
        name: "Three-part ratio",
        note: "Add all the parts, find one part, then multiply for each share."
      }
    ],
    quiz: [
      {
        q: "You buy items for Rs 23.40 and Rs 15.85. What is the total?",
        options: [
          "Rs 39.25",
          "Rs 38.25",
          "Rs 38.15",
          "Rs 39.15"
        ],
        answer: 0,
        why: "23.40 + 15.85 = 39.25."
      },
      {
        q: "Simplify the ratio 12 : 18.",
        options: [
          "6 : 9",
          "2 : 3",
          "3 : 2",
          "4 : 6"
        ],
        answer: 1,
        why: "Divide both by the HCF, 6: 2 : 3."
      },
      {
        q: "Share 40 sweets in the ratio 3 : 5. How many does the larger share get?",
        options: [
          "15",
          "24",
          "25",
          "20"
        ],
        answer: 2,
        why: "8 parts, one part = 5 sweets, so 5 × 5 = 25."
      },
      {
        q: "Which is the better buy?",
        options: [
          "1 L of milk for Rs 48",
          "They cost the same per litre",
          "You cannot tell",
          "2 L of milk for Rs 90"
        ],
        answer: 3,
        why: "Rs 90 ÷ 2 = Rs 45 per litre, cheaper than Rs 48."
      },
      {
        q: "5 pens cost Rs 60. How much do 8 pens cost?",
        options: [
          "Rs 72",
          "Rs 480",
          "Rs 96",
          "Rs 104"
        ],
        answer: 2,
        why: "One pen costs Rs 12, and 12 × 8 = 96."
      },
      {
        q: "The ratio of boys to girls in a class is 2 : 3. What fraction of the class are girls?",
        options: [
          "2/3",
          "3/2",
          "2/5",
          "3/5"
        ],
        answer: 3,
        why: "There are 5 parts and 3 of them are girls."
      },
      {
        q: "Share Rs 900 in the ratio 2 : 3 : 4. What is the smallest share?",
        options: [
          "Rs 200",
          "Rs 100",
          "Rs 300",
          "Rs 450"
        ],
        answer: 0,
        why: "9 parts, one part = Rs 100, smallest share = 2 × 100."
      },
      {
        q: "What is the change from Rs 500 for a bill of Rs 327.75?",
        options: [
          "Rs 173.25",
          "Rs 172.25",
          "Rs 182.25",
          "Rs 172.75"
        ],
        answer: 1,
        why: "500.00 − 327.75 = 172.25."
      },
      {
        q: "Boys and girls are in the ratio 4 : 5. There are 20 boys. How many girls are there?",
        options: [
          "16",
          "45",
          "25",
          "20"
        ],
        answer: 2,
        why: "4 parts = 20, so 1 part = 5 and 5 parts = 25."
      },
      {
        q: "Write 250 cents in rupees.",
        options: [
          "Rs 25",
          "Rs 0.25",
          "Rs 2.05",
          "Rs 2.50"
        ],
        answer: 3,
        why: "100 cents = Rs 1, so 250 cents = Rs 2.50."
      }
    ],
    written: {
      prompt: "Mum gives Rs 1 400 to share between Kavi, aged 9, and his sister, aged 12, in the ratio of their ages. How much does each child get? Show your working and check your answer.",
      outline: "Ratio 9 : 12 simplifies to 3 : 4, so 7 parts. One part = 1 400 ÷ 7 = Rs 200. Kavi gets 3 × 200 = Rs 600; his sister gets 4 × 200 = Rs 800. Check: 600 + 800 = 1 400."
    },
    practice: [
      {
        prompt: "A recipe for 4 people uses 300 g of rice and 2 onions. How much rice and how many onions are needed for 10 people? Show your working.",
        outline: "For 1 person: 75 g rice, ½ onion. For 10 people: 750 g rice and 5 onions. Method mark for finding one first (or scaling by 2.5)."
      },
      {
        prompt: "Ravi, Mia and Sam share Rs 2 400 in the ratio 3 : 4 : 5. (a) How much does each get? (b) Mia spends 3/8 of her share. How much does she have left? (c) Write the ratio of Ravi's money to Mia's money now, in its simplest form.",
        outline: "(a) 12 parts, one part Rs 200: Ravi Rs 600, Mia Rs 800, Sam Rs 1 000. (b) 3/8 of 800 = 300, left Rs 500. (c) 600 : 500 = 6 : 5. Marks for total parts, each share, the fraction step and simplifying."
      }
    ],
    cards: [
      [
        "How many cents in Rs 1?",
        "100."
      ],
      [
        "First step to share in a ratio?",
        "Add the parts of the ratio."
      ],
      [
        "Simplify 10 : 15",
        "2 : 3."
      ],
      [
        "Boys : girls = 2 : 3. Fraction that are boys?",
        "2/5."
      ],
      [
        "What is the unitary method?",
        "Find the value of one, then multiply."
      ],
      [
        "Rs 3.05 in cents?",
        "305 cents."
      ],
      [
        "Share Rs 60 in the ratio 1 : 2 : 3",
        "Rs 10, Rs 20, Rs 30."
      ]
    ]
  },
  {
    id: "measures-time",
    grade: 6,
    title: "Length, mass, capacity and time",
    summary: "Metric units and how to convert between them, and working out times and durations using the 24-hour clock.",
    sections: [
      {
        title: "Metric units",
        body: "| Measure | Units |\n|---|---|\n| Length | 10 mm = 1 cm, 100 cm = 1 m, 1 000 m = 1 km |\n| Mass | 1 000 g = 1 kg, 1 000 kg = 1 tonne |\n| Capacity | 1 000 ml = 1 L |\n\n**Converting:** to a *smaller* unit, multiply; to a *bigger* unit, divide.\n\n- 3.5 km = 3.5 × 1 000 = **3 500 m**\n- 750 g = 750 ÷ 1 000 = **0.75 kg**\n- 2 L 250 ml = **2 250 ml**\n\nAlways change to the **same unit** before adding or comparing.\n\n**Mixed units:** 2.4 m + 85 cm. Change both to centimetres: 240 cm + 85 cm = **325 cm** (= 3.25 m).\n\n**Reading scales:** count how many small marks lie between two numbered marks, and work out what one mark is worth. If 0 and 100 g have 5 gaps between them, each mark is worth 20 g.\n\n**Choosing units:** use mm for an ant, cm for a book, m for a classroom, km for the road from Curepipe to Port Louis; g for an egg, kg for a bag of rice, tonnes for a lorry."
      },
      {
        title: "Time and the 24-hour clock",
        body: "Times after midday add 12 to the hour: 3:45 pm = **15:45**; midnight is 00:00.\n\n**Durations:** count on in steps. A train leaves Rose-Hill at 08:47 and arrives at 10:15.\n\n- 08:47 → 09:00 is 13 minutes\n- 09:00 → 10:00 is 1 hour\n- 10:00 → 10:15 is 15 minutes\n\nTotal: **1 hour 28 minutes**.\n\nRemember: 1 hour = 60 minutes, so do not subtract times like ordinary decimals."
      },
      {
        title: "Timetables and simple speed",
        body: "**Reading a timetable:** find the row for your stop and the column for your bus, and read across. Use the 24-hour clock to avoid mixing up am and pm.\n\n**Speed** tells you how far something goes in one unit of time.\n\n- **Speed = distance ÷ time** (for example km per hour, km/h)\n- **Distance = speed × time**\n- **Time = distance ÷ speed**\n\nA car travels 150 km in 3 hours: speed = 150 ÷ 3 = **50 km/h**.\n\nA cyclist rides at 12 km/h for 2½ hours: distance = 12 × 2.5 = **30 km**.\n\n**Hours as decimals:** 1.5 h = 1 h 30 min (half of 60 is 30), 0.25 h = 15 min, 0.75 h = 45 min. Do not read 1.5 h as 1 h 50 min!"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Mixed units.** Add 2.4 m, 85 cm and 1 m 30 cm.\n\n- In centimetres: 240 + 85 + 130 = 455 cm.\n- Answer: **455 cm = 4.55 m**.\n\n**Example 2: Capacity.** How many 250 ml glasses can be filled from a 1.5 L bottle of juice?\n\n- 1.5 L = 1 500 ml.\n- 1 500 ÷ 250 = **6 glasses**.\n\n**Example 3: Journey time.** A bus leaves Curepipe at 07:50 and reaches Port Louis at 09:05. How long is the journey?\n\n- 07:50 → 08:00 = 10 min; 08:00 → 09:00 = 1 h; 09:00 → 09:05 = 5 min.\n- Total: **1 h 15 min**.\n\n**Example 4: Multiplying time.** A lesson lasts 2 h 45 min. How long are 3 lessons?\n\n- 3 × 2 h = 6 h and 3 × 45 min = 135 min = 2 h 15 min.\n- Total: **8 h 15 min**."
      },
      {
        title: "Common mistakes",
        body: "- **Multiplying when you should divide.** Going to a **bigger** unit (g → kg) gives a **smaller** number: divide.\n- **Adding different units.** Change everything to the same unit first.\n- **Treating time like decimals.** 1.5 hours is 1 h 30 min, and 09:05 − 07:50 is not 1.15 hours.\n- **Thinking 1 m = 1 000 cm.** 1 m = 100 cm; 1 km = 1 000 m.\n- **Mixing up 12 am and 12 pm.** 12 noon is 12:00; midnight is 00:00.\n- **Forgetting units in the answer:** write km/h, ml, kg, minutes."
      },
      {
        title: "Calendar facts",
        body: "- 1 minute = 60 seconds; 1 hour = 60 minutes; 1 day = 24 hours.\n- 1 week = 7 days; 1 year = 12 months = 365 days (366 in a **leap year**, which comes every 4 years, when February has 29 days).\n- Months with 30 days: April, June, September, November. February has 28 (or 29). All the others have 31.\n\n**Counting days:** from 25 March to 4 April is 6 days to the end of March plus 4 days in April = **10 days**."
      }
    ],
    facts: [
      {
        name: "Converting units",
        note: "To a smaller unit multiply; to a bigger unit divide (by 10, 100 or 1 000)."
      },
      {
        name: "24-hour clock",
        note: "Add 12 to afternoon hours: 7 pm = 19:00."
      },
      {
        name: "Durations",
        note: "Count on to the next hour, then whole hours, then the remaining minutes."
      },
      {
        name: "Speed",
        note: "Speed = distance ÷ time; distance = speed × time; time = distance ÷ speed."
      },
      {
        name: "Decimal hours",
        note: "0.25 h = 15 min, 0.5 h = 30 min, 0.75 h = 45 min."
      },
      {
        name: "Mass units",
        note: "1 kg = 1 000 g; 1 tonne = 1 000 kg."
      }
    ],
    quiz: [
      {
        q: "How many metres are in 4.2 km?",
        options: [
          "4 200 m",
          "42 m",
          "420 m",
          "42 000 m"
        ],
        answer: 0,
        why: "4.2 × 1 000 = 4 200 m."
      },
      {
        q: "Write 1 750 g in kilograms.",
        options: [
          "17.5 kg",
          "1.75 kg",
          "0.175 kg",
          "175 kg"
        ],
        answer: 1,
        why: "1 750 ÷ 1 000 = 1.75 kg."
      },
      {
        q: "What is 9:20 pm on the 24-hour clock?",
        options: [
          "09:20",
          "19:20",
          "21:20",
          "20:20"
        ],
        answer: 2,
        why: "9 + 12 = 21, so 21:20."
      },
      {
        q: "A film starts at 14:35 and lasts 1 h 50 min. When does it end?",
        options: [
          "15:85",
          "16:15",
          "16:05",
          "16:25"
        ],
        answer: 3,
        why: "14:35 + 1 h = 15:35, + 25 min = 16:00, + 25 min = 16:25."
      },
      {
        q: "How many 250 ml glasses can be filled from 1.5 L?",
        options: [
          "6",
          "4",
          "60",
          "15"
        ],
        answer: 0,
        why: "1.5 L = 1 500 ml, and 1 500 ÷ 250 = 6."
      },
      {
        q: "What is 2.4 m + 85 cm?",
        options: [
          "2.89 m",
          "325 cm",
          "109 cm",
          "3.25 cm"
        ],
        answer: 1,
        why: "240 cm + 85 cm = 325 cm."
      },
      {
        q: "How long is 1.5 hours in hours and minutes?",
        options: [
          "1 h 50 min",
          "1 h 5 min",
          "1 h 30 min",
          "1 h 15 min"
        ],
        answer: 2,
        why: "Half an hour is 30 minutes."
      },
      {
        q: "A car travels 150 km in 3 hours. What is its average speed?",
        options: [
          "450 km/h",
          "153 km/h",
          "45 km/h",
          "50 km/h"
        ],
        answer: 3,
        why: "Speed = distance ÷ time = 150 ÷ 3 = 50 km/h."
      },
      {
        q: "What is 00:30 on the 12-hour clock?",
        options: [
          "12:30 am",
          "12:30 pm",
          "0:30 pm",
          "3:00 am"
        ],
        answer: 0,
        why: "00:30 is half an hour after midnight, which is 12:30 am."
      },
      {
        q: "Which is the heaviest?",
        options: [
          "2 050 g",
          "2.1 kg",
          "2 kg 9 g",
          "1 999 g"
        ],
        answer: 1,
        why: "In grams: 2 100, 2 050, 2 009 and 1 999."
      }
    ],
    written: {
      prompt: "A recipe needs 1.2 kg of flour, 350 g of sugar and 250 g of butter. (a) What is the total mass in grams? (b) The cake goes in the oven at 15:40 and bakes for 55 minutes. When should it come out?",
      outline: "(a) 1 200 + 350 + 250 = 1 800 g (1.8 kg). (b) 15:40 + 20 min = 16:00, + 35 min = 16:35. Converts to the same unit before adding."
    },
    practice: [
      {
        prompt: "Convert: (a) 3.25 km to metres (b) 450 cm to metres (c) 2 L 75 ml to millilitres (d) 6 500 g to kilograms.",
        outline: "(a) 3 250 m (b) 4.5 m (c) 2 075 ml (d) 6.5 kg. 1 mark each."
      },
      {
        prompt: "A bus leaves a village at 06:45 and travels 48 km to the city at an average speed of 32 km/h. (a) How long does the journey take? (b) At what time does it arrive? (c) On the way back it leaves the city at 16:20 and takes the same time. When does it get back to the village?",
        outline: "(a) 48 ÷ 32 = 1.5 h = 1 h 30 min. (b) 06:45 + 1 h 30 min = 08:15. (c) 16:20 + 1 h 30 min = 17:50. Marks: speed formula, converting 1.5 h correctly, both times in 24-hour form."
      }
    ],
    cards: [
      [
        "1 L = ? ml",
        "1 000 ml."
      ],
      [
        "Smaller unit: multiply or divide?",
        "Multiply."
      ],
      [
        "6:15 pm on the 24-hour clock?",
        "18:15."
      ],
      [
        "Speed formula",
        "Speed = distance ÷ time."
      ],
      [
        "0.75 hours = ? minutes",
        "45 minutes."
      ],
      [
        "1 m = ? cm",
        "100 cm."
      ],
      [
        "1 tonne = ? kg",
        "1 000 kg."
      ]
    ]
  },
  {
    id: "area-perimeter",
    grade: 6,
    title: "Perimeter and area",
    summary: "The distance around a shape and the space inside it, for rectangles, squares and triangles.",
    sections: [
      {
        title: "Perimeter",
        body: "The **perimeter** is the total distance around the outside of a shape. Add the lengths of all the sides.\n\n- Rectangle: perimeter = 2 × (length + width)\n- Square: perimeter = 4 × side\n\nA rectangle 8 cm long and 5 cm wide has perimeter 2 × (8 + 5) = **26 cm**. Perimeter is measured in units of length: mm, cm, m, km.\n\n**Missing sides:** in an L-shape, some sides are not labelled. Use the sides you know: the two short horizontal sides must add up to the long horizontal side, and the same for the vertical sides.\n\n**Working backwards:** a square has perimeter 36 cm, so each side is 36 ÷ 4 = **9 cm**."
      },
      {
        title: "Area",
        body: "The **area** is the amount of flat space inside a shape. It is measured in **square units**: cm², m².\n\n- Rectangle: area = length × width\n- Square: area = side × side\n- Triangle: area = ½ × base × height\n\nThe 8 cm by 5 cm rectangle has area 8 × 5 = **40 cm²**. A triangle with base 6 cm and height 4 cm has area ½ × 6 × 4 = **12 cm²**.\n\nFor an L-shape, split it into rectangles, find each area, and add them.\n\n**Parallelogram:** area = base × **perpendicular** height (the height at right angles to the base, not the slanting side). Base 9 cm, height 5 cm → **45 cm²**.\n\n**Working backwards:** a rectangle has area 72 cm² and length 9 cm, so its width is 72 ÷ 9 = **8 cm**.\n\n**Square units:** 1 m = 100 cm, so 1 m² = 100 cm × 100 cm = **10 000 cm²**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: L-shaped room.** A rectangle 10 m by 8 m has a 4 m by 3 m rectangle cut out of one corner. Find the area and the perimeter of the shape that is left.\n\n- Area: 10 × 8 = 80 m²; corner: 4 × 3 = 12 m²; shape = 80 − 12 = **68 m²**.\n- Perimeter: cutting a corner moves two sides inwards but does not change their total length, so the perimeter is still 2 × (10 + 8) = **36 m**. (Check by adding all six sides: 10 + 5 + 6 + 3 + 4 + 8 = 36.)\n\n**Example 2: Missing side.** A rectangle has area 72 cm² and length 9 cm. Find its perimeter.\n\n- Width: 72 ÷ 9 = 8 cm.\n- Perimeter: 2 × (9 + 8) = **34 cm**.\n\n**Example 3: Triangle.** A right-angled triangle has shorter sides 6 cm and 8 cm. Find its area.\n\n- The two shorter sides meet at the right angle, so one is the base and the other is the height.\n- Area = ½ × 6 × 8 = **24 cm²**.\n\n**Example 4: Tiling.** A floor is 4 m by 3 m. How many square tiles of side 50 cm are needed?\n\n- 50 cm = 0.5 m. Along the length: 4 ÷ 0.5 = 8 tiles. Along the width: 3 ÷ 0.5 = 6 tiles.\n- Tiles: 8 × 6 = **48**."
      },
      {
        title: "Common mistakes",
        body: "- **Wrong units.** Perimeter is in cm or m; area is in **cm² or m²**.\n- **Forgetting the ½** in the triangle formula.\n- **Using the slanting side as the height.** The height must be at right angles to the base.\n- **Mixing units.** Change everything to cm (or everything to m) before you multiply.\n- **Missing sides in compound shapes.** Label every side before adding them for the perimeter.\n- **Mixing up area and perimeter.** *Fencing, border, frame, walk around* → perimeter. *Carpet, paint, grass, tiles* → area."
      },
      {
        title: "Going further: same perimeter, different area",
        body: "Shapes with the **same perimeter** can have **different areas**. Take 20 m of fencing and make rectangles:\n\n| Length | Width | Perimeter | Area |\n|---|---|---|---|\n| 9 m | 1 m | 20 m | 9 m² |\n| 7 m | 3 m | 20 m | 21 m² |\n| 5 m | 5 m | 20 m | 25 m² |\n\nThe **square** gives the biggest area. A long thin shape has a small area for the same fence. This is why a farmer who wants the most grass for a given length of fence chooses a shape close to a square."
      }
    ],
    facts: [
      {
        name: "Perimeter of a rectangle",
        note: "2 × (length + width)."
      },
      {
        name: "Area of a rectangle",
        note: "length × width, in square units."
      },
      {
        name: "Area of a triangle",
        note: "½ × base × height."
      },
      {
        name: "Area of a parallelogram",
        note: "Base × perpendicular height."
      },
      {
        name: "Compound shapes",
        note: "Split into rectangles and triangles, find each area, then add (or subtract a cut-out)."
      },
      {
        name: "Square metres",
        note: "1 m² = 10 000 cm²."
      }
    ],
    quiz: [
      {
        q: "A square has sides of 6 cm. What is its perimeter?",
        options: [
          "12 cm",
          "24 cm",
          "36 cm",
          "36 cm²"
        ],
        answer: 1,
        why: "4 × 6 = 24 cm."
      },
      {
        q: "A rectangle is 7 m by 3 m. What is its area?",
        options: [
          "10 m²",
          "20 m²",
          "21 m²",
          "21 m"
        ],
        answer: 2,
        why: "7 × 3 = 21, in square metres."
      },
      {
        q: "A triangle has base 10 cm and height 5 cm. Its area is:",
        options: [
          "50 cm²",
          "25 cm²",
          "15 cm²",
          "30 cm²"
        ],
        answer: 1,
        why: "½ × 10 × 5 = 25 cm²."
      },
      {
        q: "Which unit is used for area?",
        options: [
          "cm",
          "km",
          "cm²",
          "kg"
        ],
        answer: 2,
        why: "Area is measured in square units."
      },
      {
        q: "A rectangle has area 72 cm² and length 9 cm. What is its width?",
        options: [
          "63 cm",
          "81 cm",
          "8 cm",
          "18 cm"
        ],
        answer: 2,
        why: "Width = area ÷ length = 72 ÷ 9 = 8 cm."
      },
      {
        q: "What is the area of a parallelogram with base 9 cm and height 5 cm?",
        options: [
          "22.5 cm²",
          "28 cm²",
          "14 cm²",
          "45 cm²"
        ],
        answer: 3,
        why: "Base × height = 9 × 5 = 45 cm²."
      },
      {
        q: "How many square tiles of side 50 cm cover a floor 4 m by 3 m?",
        options: [
          "48",
          "12",
          "24",
          "96"
        ],
        answer: 0,
        why: "8 tiles along and 6 across: 8 × 6 = 48."
      },
      {
        q: "A square has a perimeter of 36 cm. What is its area?",
        options: [
          "36 cm²",
          "81 cm²",
          "9 cm²",
          "144 cm²"
        ],
        answer: 1,
        why: "Each side is 9 cm, and 9 × 9 = 81 cm²."
      },
      {
        q: "A right-angled triangle has shorter sides of 6 cm and 8 cm. What is its area?",
        options: [
          "48 cm²",
          "14 cm²",
          "24 cm²",
          "28 cm²"
        ],
        answer: 2,
        why: "½ × 6 × 8 = 24 cm²."
      },
      {
        q: "A 10 m by 8 m rectangle has a 4 m by 3 m rectangle cut from one corner. What area is left?",
        options: [
          "80 m²",
          "12 m²",
          "62 m²",
          "68 m²"
        ],
        answer: 3,
        why: "80 − 12 = 68 m²."
      }
    ],
    written: {
      prompt: "A garden is a rectangle 12 m long and 8 m wide. A fence goes all the way round it, and grass covers all of it. How much fencing is needed, and what area of grass is there? Show your working and use the right units.",
      outline: "Perimeter 2 × (12 + 8) = 40 m of fencing. Area 12 × 8 = 96 m² of grass. Correct units for each (m and m²)."
    },
    practice: [
      {
        prompt: "A rectangle is 14 cm long and 6 cm wide. (a) Find its perimeter and its area. (b) A square has the same perimeter as the rectangle. Find the length of its side and its area. (c) Which shape has the bigger area?",
        outline: "(a) P = 40 cm, A = 84 cm². (b) Side 40 ÷ 4 = 10 cm, area 100 cm². (c) The square. Units correct (cm and cm²)."
      },
      {
        prompt: "A bedroom is 5 m long and 4 m wide. Carpet costs Rs 450 per m². A wooden strip is fixed along the bottom of every wall except across a doorway 1 m wide; it costs Rs 120 per metre. Find the total cost of the carpet and the wooden strip.",
        outline: "Carpet: area 20 m² × 450 = Rs 9 000. Strip: perimeter 18 m − 1 m = 17 m × 120 = Rs 2 040. Total Rs 11 040. Marks for area, perimeter, subtracting the doorway, each cost and the total."
      }
    ],
    cards: [
      [
        "What is perimeter?",
        "The total distance around the outside of a shape."
      ],
      [
        "Area of a triangle",
        "½ × base × height."
      ],
      [
        "Units of area",
        "Square units, such as cm² or m²."
      ],
      [
        "Area of a parallelogram",
        "Base × perpendicular height."
      ],
      [
        "Square with area 49 cm²: side?",
        "7 cm."
      ],
      [
        "1 m² = ? cm²",
        "10 000 cm²."
      ],
      [
        "Fencing: area or perimeter?",
        "Perimeter."
      ]
    ]
  },
  {
    id: "angles-shapes",
    grade: 6,
    title: "Angles, triangles and quadrilaterals",
    summary: "Naming and measuring angles, and the properties of triangles and four-sided shapes.",
    sections: [
      {
        title: "Angles",
        body: "Angles are measured in **degrees (°)** with a protractor.\n\n| Type | Size |\n|---|---|\n| Acute | less than 90° |\n| Right | exactly 90° |\n| Obtuse | between 90° and 180° |\n| Straight | 180° |\n| Reflex | more than 180° |\n\n**Angle facts:**\n- Angles on a straight line add up to **180°**.\n- Angles around a point add up to **360°**.\n\nIf two angles on a line are 65° and *x*, then *x* = 180° − 65° = **115°**.\n\n**Using a protractor:**\n1. Put the centre cross exactly on the **vertex** (the corner of the angle).\n2. Line up the 0° line with one arm of the angle.\n3. Count round from **0** on that same scale to the other arm.\n\nFirst decide if the angle is acute or obtuse, so you read the right scale: an acute angle cannot be 130°.\n\n**Vertically opposite angles:** when two straight lines cross, the angles opposite each other are **equal**."
      },
      {
        title: "Triangles and quadrilaterals",
        body: "The angles in a **triangle** add up to **180°**.\n\n- **Equilateral:** 3 equal sides, every angle 60°.\n- **Isosceles:** 2 equal sides and 2 equal angles.\n- **Scalene:** no equal sides.\n- **Right-angled:** one angle of 90°.\n\nThe angles in a **quadrilateral** add up to **360°**.\n\n- **Square:** 4 equal sides, 4 right angles.\n- **Rectangle:** opposite sides equal, 4 right angles.\n- **Parallelogram:** opposite sides equal and parallel.\n- **Rhombus:** 4 equal sides, opposite sides parallel.\n- **Trapezium:** one pair of parallel sides.\n\n**Diagonals** (lines joining opposite corners):\n- Square and rhombus: diagonals cross at **right angles**.\n- Square and rectangle: diagonals are **equal in length**.\n- In a parallelogram, **opposite angles are equal**, and two angles next to each other add up to **180°**."
      },
      {
        title: "Key vocabulary",
        body: "- **Vertex** (plural *vertices*): the point where two arms of an angle, or two sides of a shape, meet.\n- **Parallel lines**: always the same distance apart; they never meet. Marked with matching arrows.\n- **Perpendicular lines**: meet at a right angle (90°). Marked with a small square in the corner.\n- **Diagonal**: a straight line joining two corners that are not next to each other.\n- **Regular shape**: all sides equal and all angles equal (an equilateral triangle, a square).\n- **Polygon**: a flat shape with straight sides: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), octagon (8)."
      },
      {
        title: "Lines of symmetry",
        body: "A **line of symmetry** splits a shape into two halves that are mirror images. If you folded along it, the halves would match exactly.\n\n| Shape | Lines of symmetry |\n|---|---|\n| Square | 4 |\n| Rectangle (not a square) | 2 |\n| Equilateral triangle | 3 |\n| Isosceles triangle | 1 |\n| Scalene triangle | 0 |\n| Rhombus (not a square) | 2 (its diagonals) |\n| Parallelogram (not a rectangle or rhombus) | 0 |\n\nLook around: many Mauritian flags, kites and window grilles use symmetry. To check, imagine a mirror on the line."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Around a point.** Three angles meet at a point: 120°, 95° and *x*. Find *x*.\n\n- Angles around a point add up to 360°.\n- *x* = 360° − 120° − 95° = **145°**.\n\n**Example 2: Right-angled triangle.** One angle is 90° and another is 35°. Find the third.\n\n- 180° − 90° − 35° = **55°**.\n\n**Example 3: Isosceles triangle.** The two base angles are each 65°. Find the top angle.\n\n- 65° + 65° = 130°; 180° − 130° = **50°**.\n\n**Example 4: Parallelogram.** One angle of a parallelogram is 70°. Find the other three.\n\n- The opposite angle is equal: **70°**.\n- Angles next to each other add up to 180°: 180° − 70° = **110°**, and its opposite is also **110°**.\n- Check: 70 + 110 + 70 + 110 = 360° ✓"
      },
      {
        title: "Common mistakes",
        body: "- **Reading the wrong scale on the protractor.** Estimate first: is it more or less than 90°?\n- **Guessing from the picture.** Diagrams are often *not drawn to scale*; use angle facts, not your eyes.\n- **Using 180° for a quadrilateral.** Triangle = 180°, quadrilateral = 360°.\n- **Mixing up which angles are equal in an isosceles triangle.** The equal angles are the two at the ends of the third (unequal) side.\n- **Calling every four-sided shape a square.** Check the sides *and* the angles.\n- **Forgetting that a reflex angle is more than 180°.** Measure the small angle and subtract it from 360°."
      }
    ],
    facts: [
      {
        name: "Angles on a straight line",
        note: "Add up to 180°."
      },
      {
        name: "Angles in a triangle",
        note: "Add up to 180°."
      },
      {
        name: "Angles in a quadrilateral",
        note: "Add up to 360°."
      },
      {
        name: "Angles around a point",
        note: "Add up to 360°."
      },
      {
        name: "Vertically opposite angles",
        note: "Where two straight lines cross, opposite angles are equal."
      },
      {
        name: "Lines of symmetry",
        note: "Square 4, rectangle 2, equilateral triangle 3, isosceles triangle 1."
      }
    ],
    quiz: [
      {
        q: "An angle of 135° is…",
        options: [
          "obtuse",
          "acute",
          "right",
          "reflex"
        ],
        answer: 0,
        why: "It is between 90° and 180°."
      },
      {
        q: "Two angles of a triangle are 50° and 70°. What is the third?",
        options: [
          "70°",
          "60°",
          "80°",
          "120°"
        ],
        answer: 1,
        why: "180 − 50 − 70 = 60°."
      },
      {
        q: "Which shape has exactly one pair of parallel sides?",
        options: [
          "Rhombus",
          "Rectangle",
          "Trapezium",
          "Parallelogram"
        ],
        answer: 2,
        why: "A trapezium has exactly one pair of parallel sides."
      },
      {
        q: "Three angles of a quadrilateral are 90°, 90° and 100°. What is the fourth?",
        options: [
          "90°",
          "70°",
          "100°",
          "80°"
        ],
        answer: 3,
        why: "360 − 90 − 90 − 100 = 80°."
      },
      {
        q: "Three angles around a point are 120°, 95° and x. What is x?",
        options: [
          "145°",
          "65°",
          "215°",
          "35°"
        ],
        answer: 0,
        why: "360 − 120 − 95 = 145°."
      },
      {
        q: "A right-angled triangle has an angle of 35°. What is the third angle?",
        options: [
          "35°",
          "55°",
          "145°",
          "65°"
        ],
        answer: 1,
        why: "180 − 90 − 35 = 55°."
      },
      {
        q: "How many lines of symmetry does a rectangle (not a square) have?",
        options: [
          "4",
          "1",
          "2",
          "0"
        ],
        answer: 2,
        why: "One across the middle and one down the middle; the diagonals are not lines of symmetry."
      },
      {
        q: "One angle of a parallelogram is 70°. What size is an angle next to it?",
        options: [
          "70°",
          "290°",
          "20°",
          "110°"
        ],
        answer: 3,
        why: "Neighbouring angles in a parallelogram add up to 180°."
      },
      {
        q: "An angle of 250° is…",
        options: [
          "reflex",
          "obtuse",
          "straight",
          "acute"
        ],
        answer: 0,
        why: "It is more than 180°."
      },
      {
        q: "Which shape has four equal sides and diagonals that cross at right angles, but need not have right angles?",
        options: [
          "Rectangle",
          "Rhombus",
          "Trapezium",
          "Parallelogram"
        ],
        answer: 1,
        why: "A rhombus has four equal sides and perpendicular diagonals."
      }
    ],
    written: {
      prompt: "An isosceles triangle has one angle of 40° between its two equal sides. Find the other two angles and explain each step.",
      outline: "The other two angles are equal. 180 − 40 = 140; 140 ÷ 2 = 70°. Both are 70°. States the triangle angle sum and that the base angles of an isosceles triangle are equal."
    },
    practice: [
      {
        prompt: "Name the type of each angle: 45°, 90°, 120°, 180° and 300°. Then use a protractor to draw an angle of 45° and an angle of 120°, and label them.",
        outline: "Acute, right, obtuse, straight, reflex (1 mark each). Drawings within 2° of the size, labelled (1 mark each)."
      },
      {
        prompt: "In a quadrilateral ABCD, angle C = 100° and angle D = 60°. Angle B is 40° bigger than angle A. Find angles A and B, explaining each step.",
        outline: "A + B = 360 − 100 − 60 = 200°. Take away the extra 40°: 160 ÷ 2 = 80, so A = 80° and B = 120°. Check: 80 + 120 + 100 + 60 = 360°. Marks for the 360° fact, the sum 200°, each angle and the check."
      }
    ],
    cards: [
      [
        "Angles around a point add to?",
        "360°."
      ],
      [
        "Name: 4 equal sides, no right angles",
        "Rhombus."
      ],
      [
        "Each angle of an equilateral triangle?",
        "60°."
      ],
      [
        "Angles in a quadrilateral add to?",
        "360°."
      ],
      [
        "Lines of symmetry in a square?",
        "4."
      ],
      [
        "Two straight lines cross: what is true of opposite angles?",
        "They are equal."
      ],
      [
        "Isosceles triangle, top angle 40°: base angles?",
        "70° each."
      ]
    ]
  },
  {
    id: "volume-solids",
    grade: 6,
    title: "3-D shapes and volume",
    summary: "Faces, edges and vertices of solids, their nets, and the volume of cubes and cuboids.",
    sections: [
      {
        title: "Solids and nets",
        body: "A 3-D shape has **faces** (flat surfaces), **edges** (where faces meet) and **vertices** (corners).\n\n| Solid | Faces | Edges | Vertices |\n|---|---|---|---|\n| Cube | 6 | 12 | 8 |\n| Cuboid | 6 | 12 | 8 |\n| Square-based pyramid | 5 | 8 | 5 |\n| Triangular prism | 5 | 9 | 6 |\n\nA **net** is the flat shape you fold to make the solid. A cube's net is made of 6 squares, for example a cross shape.\n\nCylinders, cones and spheres have curved surfaces.\n\n**Prisms** have the same shape all the way through: a cuboid is a rectangular prism, and a tent shape with triangular ends is a triangular prism. **Pyramids** rise to a point.\n\n**A useful check (Euler's rule):** for these solids, faces + vertices − edges = 2. Cube: 6 + 8 − 12 = 2 ✓. Triangular prism: 5 + 6 − 9 = 2 ✓.\n\n**Nets of a cuboid:** you need 6 rectangles in 3 matching pairs (top and bottom, front and back, two ends). Not every arrangement of 6 squares folds into a cube: always imagine folding it."
      },
      {
        title: "Volume of cubes and cuboids",
        body: "**Volume** is the space inside a solid, measured in **cubic units** such as cm³ or m³.\n\n**Volume of a cuboid = length × width × height**\n\nA box 10 cm long, 6 cm wide and 4 cm high: 10 × 6 × 4 = **240 cm³**.\n\nA **cube** of side 5 cm: 5 × 5 × 5 = **125 cm³**.\n\n**Capacity link:** 1 000 cm³ = 1 litre. A tank 50 cm × 40 cm × 30 cm holds 60 000 cm³ = **60 litres**.\n\n**Counting cubes:** a cuboid built from 1 cm cubes, 5 long, 3 wide and 2 high, has 5 × 3 = 15 cubes in each layer and 2 layers: **30 cm³**.\n\n**Working backwards:** if the volume is 360 cm³ and the base is 10 cm by 6 cm, the height is 360 ÷ (10 × 6) = 360 ÷ 60 = **6 cm**.\n\n**Small units:** 1 cm³ holds exactly **1 ml**."
      },
      {
        title: "Going further: surface area",
        body: "The **surface area** is the total area of all the faces: how much card you need to make the box. It is measured in **square units** (cm²).\n\nFor a **cube** of side 3 cm: each face is 3 × 3 = 9 cm², and there are 6 faces, so the surface area is 6 × 9 = **54 cm²**.\n\nFor a **cuboid** 5 cm × 4 cm × 2 cm, add the three pairs of faces:\n- top and bottom: 2 × (5 × 4) = 40 cm²\n- front and back: 2 × (5 × 2) = 20 cm²\n- two ends: 2 × (4 × 2) = 16 cm²\n- total: **76 cm²**\n\nRemember: **volume** fills the inside (cm³); **surface area** wraps the outside (cm²)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Fitting cubes.** How many 2 cm cubes fit into a box 10 cm × 8 cm × 6 cm?\n\n- Along the length: 10 ÷ 2 = 5. Across: 8 ÷ 2 = 4. Up: 6 ÷ 2 = 3.\n- Cubes: 5 × 4 × 3 = **60**.\n\n**Example 2: Water tank.** A tank is 80 cm long, 50 cm wide and 40 cm high. How many litres does it hold when full, and when it is ¾ full?\n\n- Volume: 80 × 50 × 40 = 160 000 cm³ = **160 L** (divide by 1 000).\n- ¾ full: 160 ÷ 4 × 3 = **120 L**.\n\n**Example 3: Missing length.** A box has a volume of 480 cm³, a length of 12 cm and a height of 5 cm. How wide is it?\n\n- Length × height = 12 × 5 = 60.\n- Width = 480 ÷ 60 = **8 cm**."
      },
      {
        title: "Common mistakes",
        body: "- **Adding the lengths instead of multiplying.** Volume = length × width × height.\n- **Wrong units.** Volume is in **cm³ or m³**, area in cm², length in cm.\n- **Mixed units.** Change 1.2 m to 120 cm before multiplying with other lengths in cm.\n- **Thinking 1 L = 100 cm³.** It is **1 000 cm³**.\n- **Cubing wrongly.** 3³ = 3 × 3 × 3 = 27, not 3 × 3 = 9 and not 3 + 3 + 3 = 9.\n- **Mixing up edges and vertices.** Edges are the lines; vertices are the corners."
      }
    ],
    facts: [
      {
        name: "Volume of a cuboid",
        note: "Length × width × height, in cubic units."
      },
      {
        name: "Cube",
        note: "6 faces, 12 edges, 8 vertices."
      },
      {
        name: "Capacity",
        note: "1 000 cm³ = 1 litre."
      },
      {
        name: "Millilitres",
        note: "1 cm³ holds 1 ml."
      },
      {
        name: "Surface area",
        note: "The total area of all the faces, in square units."
      },
      {
        name: "Euler's rule",
        note: "Faces + vertices − edges = 2 for solids like cubes, prisms and pyramids."
      }
    ],
    quiz: [
      {
        q: "How many edges does a cuboid have?",
        options: [
          "12",
          "6",
          "8",
          "10"
        ],
        answer: 0,
        why: "A cuboid has 12 edges."
      },
      {
        q: "What is the volume of a cuboid 8 cm × 5 cm × 3 cm?",
        options: [
          "16 cm³",
          "120 cm³",
          "40 cm³",
          "96 cm³"
        ],
        answer: 1,
        why: "8 × 5 × 3 = 120 cm³."
      },
      {
        q: "A cube has volume 27 cm³. How long is each side?",
        options: [
          "9 cm",
          "13.5 cm",
          "3 cm",
          "6 cm"
        ],
        answer: 2,
        why: "3 × 3 × 3 = 27."
      },
      {
        q: "How many litres is 5 000 cm³?",
        options: [
          "50 L",
          "0.5 L",
          "500 L",
          "5 L"
        ],
        answer: 3,
        why: "1 000 cm³ = 1 L, so 5 000 cm³ = 5 L."
      },
      {
        q: "A cuboid has volume 360 cm³. Its base is 10 cm by 6 cm. What is its height?",
        options: [
          "36 cm",
          "60 cm",
          "6 cm",
          "344 cm"
        ],
        answer: 2,
        why: "360 ÷ (10 × 6) = 360 ÷ 60 = 6 cm."
      },
      {
        q: "How many 2 cm cubes fit into a box 10 cm × 8 cm × 6 cm?",
        options: [
          "480",
          "240",
          "24",
          "60"
        ],
        answer: 3,
        why: "5 × 4 × 3 = 60 cubes."
      },
      {
        q: "Which unit is used for volume?",
        options: [
          "cm³",
          "cm²",
          "cm",
          "kg"
        ],
        answer: 0,
        why: "Volume is measured in cubic units."
      },
      {
        q: "How many faces does a triangular prism have?",
        options: [
          "6",
          "5",
          "9",
          "3"
        ],
        answer: 1,
        why: "2 triangles and 3 rectangles: 5 faces."
      },
      {
        q: "What is the volume of a cube with sides of 4 cm?",
        options: [
          "16 cm³",
          "12 cm³",
          "64 cm³",
          "48 cm³"
        ],
        answer: 2,
        why: "4 × 4 × 4 = 64 cm³."
      },
      {
        q: "How many cm³ of water does a 2 L bottle hold?",
        options: [
          "200 cm³",
          "20 cm³",
          "20 000 cm³",
          "2 000 cm³"
        ],
        answer: 3,
        why: "1 L = 1 000 cm³, so 2 L = 2 000 cm³."
      }
    ],
    written: {
      prompt: "A fish tank is 60 cm long, 30 cm wide and 40 cm high. (a) What is its volume in cm³? (b) How many litres of water does it hold when full? (c) It is filled to 30 cm deep. How many litres is that?",
      outline: "(a) 60 × 30 × 40 = 72 000 cm³. (b) 72 litres. (c) 60 × 30 × 30 = 54 000 cm³ = 54 litres. Uses the volume formula and 1 000 cm³ = 1 L."
    },
    practice: [
      {
        prompt: "A box is 15 cm long, 10 cm wide and 8 cm high. (a) Find its volume. (b) How many litres would it hold if it were filled with water?",
        outline: "(a) 15 × 10 × 8 = 1 200 cm³. (b) 1 200 ÷ 1 000 = 1.2 L. Units needed in both answers."
      },
      {
        prompt: "A rainwater tank is 1.2 m long, 80 cm wide and 50 cm high. (a) Find its volume in cm³. (b) How many litres does it hold when full? (c) A family uses 40 litres a day from the tank. How many days will a full tank last?",
        outline: "(a) Change 1.2 m to 120 cm: 120 × 80 × 50 = 480 000 cm³. (b) 480 L. (c) 480 ÷ 40 = 12 days. Marks for converting units first, the volume formula, ÷ 1 000 and the division."
      }
    ],
    cards: [
      [
        "Volume of a cuboid?",
        "Length × width × height."
      ],
      [
        "1 litre = ? cm³",
        "1 000 cm³."
      ],
      [
        "What is a net?",
        "The flat shape that folds into a 3-D solid."
      ],
      [
        "1 cm³ = ? ml",
        "1 ml."
      ],
      [
        "Surface area of a cube of side 3 cm",
        "6 × 9 = 54 cm²."
      ],
      [
        "Faces + vertices − edges = ?",
        "2."
      ],
      [
        "Volume or surface area: card to make a box?",
        "Surface area."
      ]
    ]
  },
  {
    id: "data-averages",
    grade: 6,
    title: "Data and averages",
    summary: "Reading tables and bar charts, and finding the mean, median, mode and range of a set of numbers.",
    sections: [
      {
        title: "Reading data",
        body: "Data can be shown in **tables**, **bar charts**, **pictograms** and **line graphs**. Always read the **title**, the **labels** on each axis and the **scale** before you answer.\n\nOn a bar chart, the height of each bar shows how many. On a line graph, the line shows how something changes over time, for example the temperature in Port Louis each month.\n\n**Pictograms** need a **key**: if one picture stands for 4 cars, half a picture stands for 2 cars, so 3½ pictures show 14 cars.\n\n**Pie charts** show how a whole is split. Half the circle is half of the total; a quarter of the circle is a quarter. If 40 pupils are shown and a quarter of the circle is *volleyball*, then 10 pupils chose volleyball."
      },
      {
        title: "Mean, median, mode and range",
        body: "For the marks 4, 7, 7, 8, 9:\n\n- **Mean** (average): add them and divide by how many: (4 + 7 + 7 + 8 + 9) ÷ 5 = 35 ÷ 5 = **7**\n- **Median**: the middle value when in order: **7**\n- **Mode**: the most common value: **7**\n- **Range**: largest minus smallest: 9 − 4 = **5**\n\nIf there is an even number of values, the median is halfway between the two middle values."
      },
      {
        title: "Collecting and showing data",
        body: "**Tally charts** help you count as you go. Each mark is one; the fifth mark crosses the other four, making a gate of 5, which is quick to count.\n\nA **frequency table** shows how many times each value appears:\n\n| Number of brothers and sisters | Tally | Frequency |\n|---|---|---|\n| 0 | three marks | 3 |\n| 1 | a gate and three | 8 |\n| 2 | a gate and one | 6 |\n| 3 | three marks | 3 |\n\nFrom this table: 3 + 8 + 6 + 3 = **20 pupils** were asked, and the **mode** is **1** (the value with the highest frequency).\n\n**Drawing a good bar chart:**\n- a title, and labels on both axes\n- an even scale that starts at 0\n- bars of the same width with equal gaps\n\n**Choosing a graph:** bar chart to compare groups; line graph for something that changes over time; pie chart to show parts of a whole."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Even number of values.** Find the mean, median and range of 4, 9, 6, 11, 7, 5.\n\n- Mean: 4 + 9 + 6 + 11 + 7 + 5 = 42; 42 ÷ 6 = **7**.\n- Median: in order 4, 5, **6, 7**, 9, 11. The middle two are 6 and 7, so the median is **6.5**.\n- Range: 11 − 4 = **7**. There is **no mode** (each value appears once).\n\n**Example 2: A missing value.** The mean of five numbers is 12. Four of them are 10, 15, 9 and 14. Find the fifth.\n\n- Total of all five: 5 × 12 = 60.\n- Total of the four: 10 + 15 + 9 + 14 = 48.\n- Fifth number: 60 − 48 = **12**.\n\n**Example 3: From a frequency table.** Using the table above, how many brothers and sisters do the 20 pupils have altogether?\n\n- 0 × 3 + 1 × 8 + 2 × 6 + 3 × 3 = 0 + 8 + 12 + 9 = **29**."
      },
      {
        title: "Common mistakes",
        body: "- **Not putting the values in order** before finding the median.\n- **Dividing by the wrong number** for the mean: divide by *how many values* there are, including any zeros.\n- **Giving the frequency instead of the value** for the mode. In 6, 6, 8, 8, 8 the mode is 8, not 3.\n- **Giving the biggest value as the range.** Range = biggest − smallest.\n- **Misreading the scale** on a graph: check what each small square is worth.\n- **Forgetting the key** on a pictogram, or treating half a picture as 1."
      },
      {
        title: "Which average should I use?",
        body: "- The **mean** uses every value, so it is a good all-round average, but one very large or very small value can pull it a long way.\n- The **median** is not upset by one unusual value. For the marks 2, 15, 16, 17, 18 the median (16) describes a typical pupil better than the mean (13.6).\n- The **mode** is the only average you can use for things that are not numbers, such as favourite fruits or colours of cars.\n- The **range** is not an average: it tells you how **spread out** the data are. A small range means the values are close together."
      }
    ],
    facts: [
      {
        name: "Mean",
        note: "Total of the values divided by the number of values."
      },
      {
        name: "Median",
        note: "The middle value when the values are in order."
      },
      {
        name: "Range",
        note: "Largest value minus smallest value."
      },
      {
        name: "Mode",
        note: "The value that appears most often (there can be no mode, or more than one)."
      },
      {
        name: "Frequency",
        note: "How many times a value appears."
      },
      {
        name: "Pictogram key",
        note: "Tells you how many each picture stands for."
      }
    ],
    quiz: [
      {
        q: "What is the mean of 2, 4, 6 and 8?",
        options: [
          "4",
          "5",
          "6",
          "20"
        ],
        answer: 1,
        why: "2 + 4 + 6 + 8 = 20; 20 ÷ 4 = 5."
      },
      {
        q: "What is the mode of 3, 5, 5, 6, 9?",
        options: [
          "3",
          "5",
          "6",
          "9"
        ],
        answer: 1,
        why: "5 appears most often."
      },
      {
        q: "What is the range of 12, 4, 9, 15?",
        options: [
          "11",
          "3",
          "15",
          "4"
        ],
        answer: 0,
        why: "15 − 4 = 11."
      },
      {
        q: "What is the median of 1, 3, 8, 10, 12?",
        options: [
          "3",
          "6.8",
          "8",
          "10"
        ],
        answer: 2,
        why: "In order, the middle (third) value is 8."
      },
      {
        q: "What is the median of 4, 9, 6, 11, 7, 5?",
        options: [
          "6.5",
          "7",
          "6",
          "9"
        ],
        answer: 0,
        why: "In order: 4, 5, 6, 7, 9, 11. Halfway between 6 and 7 is 6.5."
      },
      {
        q: "The mean of five numbers is 12. What is their total?",
        options: [
          "12",
          "60",
          "17",
          "2.4"
        ],
        answer: 1,
        why: "Total = mean × number of values = 12 × 5 = 60."
      },
      {
        q: "In a pictogram one symbol stands for 4 cars. How many cars do 3½ symbols show?",
        options: [
          "12",
          "16",
          "14",
          "7"
        ],
        answer: 2,
        why: "3 × 4 = 12, plus half of 4 = 2, so 14."
      },
      {
        q: "What is the mode of 6, 6, 8, 8, 8, 10?",
        options: [
          "6",
          "10",
          "3",
          "8"
        ],
        answer: 3,
        why: "8 appears most often (three times)."
      },
      {
        q: "A pie chart shows 40 pupils. A quarter of the circle is volleyball. How many pupils chose volleyball?",
        options: [
          "10",
          "4",
          "25",
          "20"
        ],
        answer: 0,
        why: "A quarter of 40 is 10."
      },
      {
        q: "Which graph is best for showing how the temperature changes over a month?",
        options: [
          "Pictogram",
          "Line graph",
          "Tally chart",
          "Pie chart"
        ],
        answer: 1,
        why: "Line graphs show change over time."
      }
    ],
    written: {
      prompt: "Five friends scored 12, 15, 9, 15 and 14 in a spelling test. Find the mean, median, mode and range of their scores. Show your working.",
      outline: "In order 9, 12, 14, 15, 15. Mean 65 ÷ 5 = 13. Median 14. Mode 15. Range 15 − 9 = 6. Working shown for the mean."
    },
    practice: [
      {
        prompt: "The rainfall, in mm, on six days in Curepipe was: 12, 0, 8, 25, 0, 15. Find the mean, the median, the mode and the range.",
        outline: "Total 60, mean 60 ÷ 6 = 10 mm. In order 0, 0, 8, 12, 15, 25: median (8 + 12) ÷ 2 = 10 mm. Mode 0 mm. Range 25 − 0 = 25 mm. Zeros must be counted when dividing."
      },
      {
        prompt: "(a) The mean mark of 4 pupils is 15. A fifth pupil joins and the mean of all 5 becomes 16. What mark did the fifth pupil get? (b) Five pupils scored 2, 15, 16, 17 and 18. Find the mean and the median, and explain which one better describes a typical pupil.",
        outline: "(a) 4 × 15 = 60; 5 × 16 = 80; fifth mark 80 − 60 = 20. (b) Mean 68 ÷ 5 = 13.6; median 16. The median is better, because the one very low mark (2) pulls the mean down. Marks for each total, each average and the reason."
      }
    ],
    cards: [
      [
        "How do you find the mean?",
        "Add all the values, then divide by how many there are."
      ],
      [
        "What is the mode?",
        "The value that appears most often."
      ],
      [
        "What is the range?",
        "Largest value minus smallest value."
      ],
      [
        "Median of an even number of values?",
        "Halfway between the two middle values."
      ],
      [
        "A tally 'gate' stands for…",
        "5."
      ],
      [
        "Mode of 2, 3, 3, 7?",
        "3."
      ],
      [
        "Best graph for change over time?",
        "A line graph."
      ]
    ]
  },
  {
    id: "psac-revision-maths",
    grade: 6,
    title: "PSAC revision: problem solving",
    summary: "A step-by-step way to tackle word problems, with mixed practice from the whole year.",
    sections: [
      {
        title: "Four steps for any problem",
        body: "1. **Read** the question twice. Underline the numbers and what you must find.\n2. **Plan.** Which operation, formula or diagram will help? Drawing a bar model often makes it clear.\n3. **Work it out** neatly, one step per line, with units.\n4. **Check.** Is the answer sensible? Estimate, or work backwards.\n\n**Example:** A school has 540 pupils. ⅓ walk to school and 25% come by bus. The rest come by car. How many come by car?\n\n- Walk: 540 ÷ 3 = 180\n- Bus: 25% of 540 = 135\n- Car: 540 − 180 − 135 = **225**"
      },
      {
        title: "Exam tips",
        body: "- Show your working: method marks can be earned even if the final answer slips.\n- Write units (cm, kg, Rs, minutes) with every answer.\n- In multiple-step questions, label each part: *Walk =*, *Bus =*.\n- If you are stuck, move on and come back later.\n- Leave 5 minutes at the end to check answers by estimating.\n\nCommon slips to watch: forgetting to convert units, mixing up area and perimeter, and subtracting times as if an hour had 100 minutes."
      },
      {
        title: "The year on one page",
        body: "| Topic | Key method |\n|---|---|\n| Place value and rounding | Look one digit to the right: 5 or more rounds up |\n| Order of operations | BODMAS: brackets, orders, ÷ and ×, + and − |\n| HCF and LCM | HCF: biggest equal sharing. LCM: when things happen together |\n| Fractions | Common denominator to add or subtract; multiply tops and bottoms; keep–change–flip to divide |\n| Percentages | Build from 10% and 1%; increase = add, decrease = subtract |\n| Ratio and proportion | Add the parts, find one part; unitary method: find one first |\n| Measures | Smaller unit: multiply. Bigger unit: divide. 1 h = 60 min |\n| Speed | Speed = distance ÷ time |\n| Perimeter and area | Around (cm) and inside (cm²); triangle = ½ × base × height |\n| Volume | l × w × h (cm³); 1 000 cm³ = 1 L |\n| Angles | Line 180°, point 360°, triangle 180°, quadrilateral 360° |\n| Averages | Mean, median (middle), mode (most), range (biggest − smallest) |\n\nCover the right-hand column and test yourself on each row."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Fractions and percentages.** A shop has 480 mangoes. It sells ⅜ of them on Monday and 25% of the rest on Tuesday. How many are left?\n\n- Monday: 480 ÷ 8 × 3 = 180. Rest: 480 − 180 = 300.\n- Tuesday: 25% of 300 = 75. Left: 300 − 75 = **225 mangoes**.\n\n**Example 2: Area and cost.** A wall is 4 m by 2.5 m. One litre of paint covers 5 m², and each 1-litre tin costs Rs 275. How much does it cost to paint the wall once?\n\n- Area: 4 × 2.5 = 10 m². Paint: 10 ÷ 5 = 2 litres.\n- Cost: 2 × 275 = **Rs 550**.\n\n**Example 3: Speed and time.** Mia cycles 18 km at 12 km/h. She sets off at 08:20. When does she arrive?\n\n- Time: 18 ÷ 12 = 1.5 h = 1 h 30 min.\n- Arrival: 08:20 + 1 h 30 min = **09:50**.\n\n**Example 4: Ratio and mean.** Three numbers are in the ratio 1 : 2 : 3 and their mean is 20. Find them.\n\n- Total: 3 × 20 = 60. Parts: 1 + 2 + 3 = 6. One part: 60 ÷ 6 = 10.\n- The numbers are **10, 20 and 30**."
      },
      {
        title: "Common mistakes",
        body: "- **Using the wrong whole.** *25% of the rest* means of what is left, not of the starting amount.\n- **Stopping one step too early.** Re-read the question: did it ask how many are sold, or how many are **left**?\n- **Unit slips.** Change everything to the same unit (cm or m, g or kg) before calculating.\n- **Time as decimals.** 1.5 h is 1 h 30 min.\n- **Area or perimeter?** Fencing is perimeter; carpet and paint are area.\n- **Not checking.** Put your answer back into the question, or estimate, before moving on."
      }
    ],
    facts: [
      {
        name: "Problem-solving steps",
        note: "Read, plan, work it out, check."
      },
      {
        name: "Bar model",
        note: "A drawing of bars split into parts, to see fractions and ratios."
      },
      {
        name: "Checking",
        note: "Estimate, or work backwards from the answer."
      },
      {
        name: "Of the rest",
        note: "When a question says 'of the rest' or 'of what is left', work out the new amount first."
      },
      {
        name: "Units check",
        note: "Change to the same units before calculating, and write units in every answer."
      },
      {
        name: "Key formulas",
        note: "Rectangle area l × w; triangle ½ × b × h; cuboid volume l × w × h; speed = distance ÷ time."
      }
    ],
    quiz: [
      {
        q: "A pen costs Rs 15 and a book costs four times as much. What do 2 books and 3 pens cost?",
        options: [
          "Rs 165",
          "Rs 120",
          "Rs 105",
          "Rs 180"
        ],
        answer: 0,
        why: "Book = Rs 60. 2 × 60 + 3 × 15 = 120 + 45 = 165."
      },
      {
        q: "What is the perimeter of a square with area 49 cm²?",
        options: [
          "14 cm",
          "28 cm",
          "49 cm",
          "7 cm"
        ],
        answer: 1,
        why: "Side = 7 cm, perimeter = 4 × 7 = 28 cm."
      },
      {
        q: "The mean of 4, 7, 9 and x is 7. What is x?",
        options: [
          "7",
          "6",
          "8",
          "28"
        ],
        answer: 2,
        why: "Total must be 4 × 7 = 28. 28 − 4 − 7 − 9 = 8."
      },
      {
        q: "20% of a class of 35 pupils wear glasses. How many do not?",
        options: [
          "7",
          "15",
          "20",
          "28"
        ],
        answer: 3,
        why: "20% of 35 = 7 wear glasses, so 35 − 7 = 28 do not."
      },
      {
        q: "A shop has 480 mangoes. It sells 3/8 of them. How many are left?",
        options: [
          "180",
          "360",
          "300",
          "120"
        ],
        answer: 2,
        why: "3/8 of 480 = 180 sold, so 480 − 180 = 300 left."
      },
      {
        q: "What is 0.25 × 48?",
        options: [
          "1.2",
          "192",
          "24",
          "12"
        ],
        answer: 3,
        why: "0.25 is a quarter, and a quarter of 48 is 12."
      },
      {
        q: "A cyclist rides 18 km at 12 km/h. How long does it take?",
        options: [
          "1 h 30 min",
          "1 h 50 min",
          "6 h",
          "1 h 18 min"
        ],
        answer: 0,
        why: "18 ÷ 12 = 1.5 hours = 1 h 30 min."
      },
      {
        q: "Three numbers are in the ratio 1 : 2 : 3 and their mean is 20. What is the largest?",
        options: [
          "20",
          "30",
          "60",
          "10"
        ],
        answer: 1,
        why: "Total 60, 6 parts, one part 10, largest 3 × 10 = 30."
      },
      {
        q: "A cube has sides of 10 cm. How many litres does it hold?",
        options: [
          "10 L",
          "100 L",
          "1 L",
          "1 000 L"
        ],
        answer: 2,
        why: "10 × 10 × 10 = 1 000 cm³ = 1 L."
      },
      {
        q: "What is the LCM of 4, 6 and 8?",
        options: [
          "48",
          "2",
          "12",
          "24"
        ],
        answer: 3,
        why: "24 is the smallest number in the 4, 6 and 8 times tables."
      }
    ],
    written: {
      prompt: "A garden is a rectangle 12 m by 8 m. A path 1 m wide runs all the way round the inside edge, and the rest is grass. Find the area of the grass. Draw a diagram and show your working.",
      outline: "Grass is (12 − 2) × (8 − 2) = 10 × 6 = 60 m². Path area = 96 − 60 = 36 m² (optional). Diagram shows the path on both sides of each dimension."
    },
    practice: [
      {
        prompt: "Work out: (a) 3 456 + 2 789 (b) 52 × 34 (c) 2/3 + 1/6 (d) 15% of Rs 300.",
        outline: "(a) 6 245 (b) 1 768 (c) 4/6 + 1/6 = 5/6 (d) Rs 45. 1 mark each, with working shown for (b) and (c)."
      },
      {
        prompt: "A rectangular field is 60 m long and 40 m wide. 3/5 of it is planted with sugar cane, 25% of the rest with vegetables, and the remainder is grass. (a) Find the area of each part. (b) A fence goes all the way round the field and costs Rs 85 per metre. Find the cost of the fence.",
        outline: "(a) Field 2 400 m². Sugar cane 3/5 × 2 400 = 1 440 m². Rest 960 m²; vegetables 25% of 960 = 240 m²; grass 960 − 240 = 720 m². Check 1 440 + 240 + 720 = 2 400. (b) Perimeter 2 × (60 + 40) = 200 m; cost 200 × 85 = Rs 17 000."
      }
    ],
    cards: [
      [
        "The four problem-solving steps?",
        "Read, plan, work it out, check."
      ],
      [
        "Why show working?",
        "Method marks can be earned even if the answer is wrong."
      ],
      [
        "Area vs perimeter?",
        "Area: space inside (cm²). Perimeter: distance around (cm)."
      ],
      [
        "LCM of 4, 6 and 8?",
        "24."
      ],
      [
        "'25% of the rest' means…",
        "25% of what is left, not of the starting amount."
      ],
      [
        "1 000 cm³ = ?",
        "1 litre."
      ],
      [
        "Angles in a triangle and a quadrilateral?",
        "180° and 360°."
      ]
    ]
  }
];
