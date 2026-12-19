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
        body: "Each place is worth **ten times** the place on its right.\n\n| Millions | Hundred thousands | Ten thousands | Thousands | Hundreds | Tens | Ones |\n|---|---|---|---|---|---|---|\n| 1 | 2 | 6 | 5 | 0 | 4 | 3 |\n\nThis number is **1 265 043**: one million, two hundred and sixty-five thousand and forty-three. The 6 is worth 60 000.\n\n**Rounding:** look at the digit just to the right of the place you are rounding to. If it is **5 or more, round up**; if it is 4 or less, round down.\n\n- 47 382 to the nearest thousand → **47 000** (the hundreds digit is 3)\n- 47 682 to the nearest thousand → **48 000** (the hundreds digit is 6)"
      },
      {
        title: "The four operations and BODMAS",
        body: "When a calculation has several operations, work in this order: **B**rackets, **O**rders (powers), **D**ivision and **M**ultiplication (left to right), **A**ddition and **S**ubtraction (left to right).\n\n- 6 + 4 × 3 = 6 + 12 = **18** (not 30)\n- (6 + 4) × 3 = 10 × 3 = **30**\n\n**Checking with estimates:** round each number first. 398 × 21 is about 400 × 20 = 8 000, so an answer of 8 358 is sensible and 835 is not.\n\n**Word problems:** *altogether* and *total* usually mean add; *difference* and *how many more* mean subtract; *each* and *shared equally* point to multiply or divide."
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
      }
    ],
    written: {
      prompt: "A shop sold 1 248 bottles of water on Saturday and 976 on Sunday. Each bottle costs Rs 18. (a) How many bottles were sold altogether? (b) How much money did the shop take? Show your working and an estimate to check.",
      outline: "(a) 1 248 + 976 = 2 224 bottles. (b) 2 224 × 18 = Rs 40 032. Estimate: about 2 200 × 20 = 44 000, so the answer is sensible. Working shown for both parts."
    },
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
        body: "A **factor** divides a number exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.\n\nA **multiple** is in a number's times table. Multiples of 6: 6, 12, 18, 24, 30…\n\nA **prime number** has exactly two factors: 1 and itself. The primes under 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. **1 is not prime** (it has only one factor) and **2 is the only even prime**.\n\n**Quick divisibility tests:**\n- by 2: the last digit is even\n- by 3: the digits add up to a multiple of 3 (231 → 2 + 3 + 1 = 6 ✓)\n- by 5: the last digit is 0 or 5\n- by 9: the digits add up to a multiple of 9"
      },
      {
        title: "HCF and LCM",
        body: "The **highest common factor (HCF)** is the biggest number that divides two numbers exactly.\n\nHCF of 18 and 24: factors of 18 are 1, 2, 3, **6**, 9, 18; factors of 24 are 1, 2, 3, 4, **6**, 8, 12, 24. HCF = **6**.\n\nThe **lowest common multiple (LCM)** is the smallest number in both times tables.\n\nLCM of 4 and 6: multiples of 4 are 4, 8, **12**…; multiples of 6 are 6, **12**… LCM = **12**.\n\n**Where they help:** HCF for cutting things into the largest equal pieces; LCM for finding when two repeating events happen together, and for common denominators in fractions."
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
      }
    ],
    written: {
      prompt: "One bus leaves Port Louis every 12 minutes and another every 18 minutes. Both leave together at 7:00 am. When will they next leave together? Explain how you worked it out.",
      outline: "Find the LCM of 12 and 18. Multiples of 12: 12, 24, 36; multiples of 18: 18, 36. LCM = 36 minutes, so the next time is 7:36 am. Mentions LCM and lists multiples or uses prime factors."
    },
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
        body: "A fraction shows **part of a whole**. In ¾ the bottom number (the **denominator**) says the whole is cut into 4 equal parts; the top number (the **numerator**) says we take 3 of them.\n\n**Equivalent fractions** are equal in value. Multiply or divide the top and bottom by the same number:\n\n- ½ = 2/4 = 3/6 = 4/8\n- 6/9 = 2/3 (divide both by 3)\n\nDividing top and bottom by their highest common factor gives the **simplest form**."
      },
      {
        title: "Adding and subtracting fractions",
        body: "You can only add or subtract fractions with the **same denominator**.\n\n1. Find a common denominator (the lowest common multiple of the denominators).\n2. Change each fraction to an equivalent fraction with that denominator.\n3. Add or subtract the numerators. Keep the denominator.\n4. Simplify.\n\n**Example:** ⅔ + ¼. The LCM of 3 and 4 is 12. ⅔ = 8/12 and ¼ = 3/12. So 8/12 + 3/12 = **11/12**.\n\n**Mixed numbers** such as 2½ can be changed to improper fractions first: 2½ = 5/2."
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
      }
    ],
    written: {
      prompt: "Priya ate 1/3 of a pizza and her brother ate 1/4 of the same pizza. What fraction of the pizza did they eat altogether, and what fraction is left? Show your working.",
      outline: "Common denominator 12. 1/3 = 4/12, 1/4 = 3/12. Eaten: 4/12 + 3/12 = 7/12. Left: 12/12 − 7/12 = 5/12. Clear working and both answers stated."
    },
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
        body: "**A fraction of an amount:** divide by the denominator, then multiply by the numerator.\n\n¾ of Rs 240: 240 ÷ 4 = 60, then 60 × 3 = **Rs 180**.\n\n**Multiplying fractions:** multiply the tops, multiply the bottoms, then simplify.\n\n⅔ × ⅘ = (2 × 4)/(3 × 5) = **8/15**\n\n**Mixed numbers:** change them to improper fractions first. 1½ × ⅓ = 3/2 × 1/3 = 3/6 = **½**.\n\nTip: *of* means multiply. ½ of ⅓ is ½ × ⅓ = ⅙."
      },
      {
        title: "Dividing fractions",
        body: "To divide by a fraction, **keep, change, flip**:\n\n1. **Keep** the first fraction.\n2. **Change** ÷ to ×.\n3. **Flip** the second fraction (swap top and bottom).\n\n¾ ÷ ½ = ¾ × 2/1 = 6/4 = **1½**\n\nThis makes sense: there are one and a half halves in three quarters.\n\n**Dividing a whole number:** 6 ÷ ⅓ = 6 × 3 = **18**, because each whole has three thirds."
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
      }
    ],
    written: {
      prompt: "A ribbon is 4½ m long. Amira cuts it into pieces that are each ¾ m long. How many pieces does she get? Show each step.",
      outline: "4½ = 9/2. 9/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6 pieces. Shows conversion to an improper fraction and keep–change–flip."
    },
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
        body: "After the decimal point the places are **tenths**, **hundredths** and **thousandths**.\n\nIn 4.375: 4 ones, 3 tenths, 7 hundredths, 5 thousandths.\n\nTo **compare decimals**, line up the decimal points and compare digit by digit from the left: 0.45 is bigger than 0.405, because 5 hundredths is more than 0 hundredths.\n\nTo **multiply by 10, 100 or 1000**, move the digits 1, 2 or 3 places to the left: 3.6 × 100 = 360."
      },
      {
        title: "Fractions, decimals and percentages",
        body: "**Per cent** means *out of 100*. So 35% = 35/100 = 0.35.\n\n| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 3/4 | 0.75 | 75% |\n| 1/10 | 0.1 | 10% |\n| 1/5 | 0.2 | 20% |\n\n**Finding a percentage of an amount:** 10% of Rs 450 is Rs 45 (divide by 10). So 30% is 3 × 45 = **Rs 135**."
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
      }
    ],
    written: {
      prompt: "A school bag costs Rs 800. In a sale the price is reduced by 15%. How much does the bag cost in the sale? Show your working.",
      outline: "10% of 800 = 80; 5% = 40; 15% = 120. Sale price 800 − 120 = Rs 680. Working shown, answer with units."
    },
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
        body: "A **ratio** compares amounts. If a juice is 1 part syrup to 4 parts water, the ratio is **1 : 4**.\n\nSimplify a ratio like a fraction: 6 : 9 = 2 : 3 (divide both by 3).\n\n**Sharing in a ratio:** share Rs 600 between Ravi and Mia in the ratio 2 : 3.\n\n1. Total parts: 2 + 3 = 5.\n2. One part: 600 ÷ 5 = Rs 120.\n3. Ravi gets 2 × 120 = **Rs 240**; Mia gets 3 × 120 = **Rs 360**.\n\nCheck: 240 + 360 = 600 ✓"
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
      }
    ],
    written: {
      prompt: "Mum gives Rs 1 400 to share between Kavi, aged 9, and his sister, aged 12, in the ratio of their ages. How much does each child get? Show your working and check your answer.",
      outline: "Ratio 9 : 12 simplifies to 3 : 4, so 7 parts. One part = 1 400 ÷ 7 = Rs 200. Kavi gets 3 × 200 = Rs 600; his sister gets 4 × 200 = Rs 800. Check: 600 + 800 = 1 400."
    },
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
        body: "| Measure | Units |\n|---|---|\n| Length | 10 mm = 1 cm, 100 cm = 1 m, 1 000 m = 1 km |\n| Mass | 1 000 g = 1 kg, 1 000 kg = 1 tonne |\n| Capacity | 1 000 ml = 1 L |\n\n**Converting:** to a *smaller* unit, multiply; to a *bigger* unit, divide.\n\n- 3.5 km = 3.5 × 1 000 = **3 500 m**\n- 750 g = 750 ÷ 1 000 = **0.75 kg**\n- 2 L 250 ml = **2 250 ml**\n\nAlways change to the **same unit** before adding or comparing."
      },
      {
        title: "Time and the 24-hour clock",
        body: "Times after midday add 12 to the hour: 3:45 pm = **15:45**; midnight is 00:00.\n\n**Durations:** count on in steps. A train leaves Rose-Hill at 08:47 and arrives at 10:15.\n\n- 08:47 → 09:00 is 13 minutes\n- 09:00 → 10:00 is 1 hour\n- 10:00 → 10:15 is 15 minutes\n\nTotal: **1 hour 28 minutes**.\n\nRemember: 1 hour = 60 minutes, so do not subtract times like ordinary decimals."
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
      }
    ],
    written: {
      prompt: "A recipe needs 1.2 kg of flour, 350 g of sugar and 250 g of butter. (a) What is the total mass in grams? (b) The cake goes in the oven at 15:40 and bakes for 55 minutes. When should it come out?",
      outline: "(a) 1 200 + 350 + 250 = 1 800 g (1.8 kg). (b) 15:40 + 20 min = 16:00, + 35 min = 16:35. Converts to the same unit before adding."
    },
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
        body: "The **perimeter** is the total distance around the outside of a shape. Add the lengths of all the sides.\n\n- Rectangle: perimeter = 2 × (length + width)\n- Square: perimeter = 4 × side\n\nA rectangle 8 cm long and 5 cm wide has perimeter 2 × (8 + 5) = **26 cm**. Perimeter is measured in units of length: mm, cm, m, km."
      },
      {
        title: "Area",
        body: "The **area** is the amount of flat space inside a shape. It is measured in **square units**: cm², m².\n\n- Rectangle: area = length × width\n- Square: area = side × side\n- Triangle: area = ½ × base × height\n\nThe 8 cm by 5 cm rectangle has area 8 × 5 = **40 cm²**. A triangle with base 6 cm and height 4 cm has area ½ × 6 × 4 = **12 cm²**.\n\nFor an L-shape, split it into rectangles, find each area, and add them."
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
      }
    ],
    written: {
      prompt: "A garden is a rectangle 12 m long and 8 m wide. A fence goes all the way round it, and grass covers all of it. How much fencing is needed, and what area of grass is there? Show your working and use the right units.",
      outline: "Perimeter 2 × (12 + 8) = 40 m of fencing. Area 12 × 8 = 96 m² of grass. Correct units for each (m and m²)."
    },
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
        body: "Angles are measured in **degrees (°)** with a protractor.\n\n| Type | Size |\n|---|---|\n| Acute | less than 90° |\n| Right | exactly 90° |\n| Obtuse | between 90° and 180° |\n| Straight | 180° |\n| Reflex | more than 180° |\n\n**Angle facts:**\n- Angles on a straight line add up to **180°**.\n- Angles around a point add up to **360°**.\n\nIf two angles on a line are 65° and *x*, then *x* = 180° − 65° = **115°**."
      },
      {
        title: "Triangles and quadrilaterals",
        body: "The angles in a **triangle** add up to **180°**.\n\n- **Equilateral:** 3 equal sides, every angle 60°.\n- **Isosceles:** 2 equal sides and 2 equal angles.\n- **Scalene:** no equal sides.\n- **Right-angled:** one angle of 90°.\n\nThe angles in a **quadrilateral** add up to **360°**.\n\n- **Square:** 4 equal sides, 4 right angles.\n- **Rectangle:** opposite sides equal, 4 right angles.\n- **Parallelogram:** opposite sides equal and parallel.\n- **Rhombus:** 4 equal sides, opposite sides parallel.\n- **Trapezium:** one pair of parallel sides."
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
      }
    ],
    written: {
      prompt: "An isosceles triangle has one angle of 40° between its two equal sides. Find the other two angles and explain each step.",
      outline: "The other two angles are equal. 180 − 40 = 140; 140 ÷ 2 = 70°. Both are 70°. States the triangle angle sum and that the base angles of an isosceles triangle are equal."
    },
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
        body: "A 3-D shape has **faces** (flat surfaces), **edges** (where faces meet) and **vertices** (corners).\n\n| Solid | Faces | Edges | Vertices |\n|---|---|---|---|\n| Cube | 6 | 12 | 8 |\n| Cuboid | 6 | 12 | 8 |\n| Square-based pyramid | 5 | 8 | 5 |\n| Triangular prism | 5 | 9 | 6 |\n\nA **net** is the flat shape you fold to make the solid. A cube's net is made of 6 squares, for example a cross shape.\n\nCylinders, cones and spheres have curved surfaces."
      },
      {
        title: "Volume of cubes and cuboids",
        body: "**Volume** is the space inside a solid, measured in **cubic units** such as cm³ or m³.\n\n**Volume of a cuboid = length × width × height**\n\nA box 10 cm long, 6 cm wide and 4 cm high: 10 × 6 × 4 = **240 cm³**.\n\nA **cube** of side 5 cm: 5 × 5 × 5 = **125 cm³**.\n\n**Capacity link:** 1 000 cm³ = 1 litre. A tank 50 cm × 40 cm × 30 cm holds 60 000 cm³ = **60 litres**."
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
      }
    ],
    written: {
      prompt: "A fish tank is 60 cm long, 30 cm wide and 40 cm high. (a) What is its volume in cm³? (b) How many litres of water does it hold when full? (c) It is filled to 30 cm deep. How many litres is that?",
      outline: "(a) 60 × 30 × 40 = 72 000 cm³. (b) 72 litres. (c) 60 × 30 × 30 = 54 000 cm³ = 54 litres. Uses the volume formula and 1 000 cm³ = 1 L."
    },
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
        body: "Data can be shown in **tables**, **bar charts**, **pictograms** and **line graphs**. Always read the **title**, the **labels** on each axis and the **scale** before you answer.\n\nOn a bar chart, the height of each bar shows how many. On a line graph, the line shows how something changes over time, for example the temperature in Port Louis each month."
      },
      {
        title: "Mean, median, mode and range",
        body: "For the marks 4, 7, 7, 8, 9:\n\n- **Mean** (average): add them and divide by how many: (4 + 7 + 7 + 8 + 9) ÷ 5 = 35 ÷ 5 = **7**\n- **Median**: the middle value when in order: **7**\n- **Mode**: the most common value: **7**\n- **Range**: largest minus smallest: 9 − 4 = **5**\n\nIf there is an even number of values, the median is halfway between the two middle values."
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
      }
    ],
    written: {
      prompt: "Five friends scored 12, 15, 9, 15 and 14 in a spelling test. Find the mean, median, mode and range of their scores. Show your working.",
      outline: "In order 9, 12, 14, 15, 15. Mean 65 ÷ 5 = 13. Median 14. Mode 15. Range 15 − 9 = 6. Working shown for the mean."
    },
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
      }
    ],
    written: {
      prompt: "A garden is a rectangle 12 m by 8 m. A path 1 m wide runs all the way round the inside edge, and the rest is grass. Find the area of the grass. Draw a diagram and show your working.",
      outline: "Grass is (12 − 2) × (8 − 2) = 10 × 6 = 60 m². Path area = 96 − 60 = 36 m² (optional). Diagram shows the path on both sides of each dimension."
    },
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
      ]
    ]
  }
];
