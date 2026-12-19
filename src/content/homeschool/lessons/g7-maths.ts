import type { HsLesson } from "../types";

// Grade 7 maths: the full year, one lesson per unit of the year plan, in order.

export const g7Maths: HsLesson[] = [
  {
    "id": "integers",
    "grade": 7,
    "title": "Integers and the order of operations",
    "summary": "Working with positive and negative whole numbers, and doing calculations in the right order.",
    "sections": [
      {
        "title": "Negative numbers on the number line",
        "body": "**Integers** are the whole numbers and their negatives: … −3, −2, −1, 0, 1, 2, 3 …\n\nOn a number line, numbers get **bigger to the right** and **smaller to the left**, so −2 > −7 even though 7 is bigger than 2.\n\n**Adding and subtracting:**\n- Adding a positive number moves right: −4 + 6 = **2**\n- Subtracting a positive number moves left: 3 − 8 = **−5**\n- Subtracting a negative is the same as adding: 5 − (−3) = 5 + 3 = **8**\n- Adding a negative is the same as subtracting: 9 + (−4) = 9 − 4 = **5**\n\n**Real life:** temperatures, bank balances and heights below sea level. If a freezer is at −18 °C and the kitchen is at 27 °C, the difference is 27 − (−18) = **45 °C**."
      },
      {
        "title": "Multiplying, dividing and BODMAS",
        "body": "**Sign rules** for multiplying and dividing:\n\n| Signs | Answer | Example |\n|---|---|---|\n| same signs (+ +) or (− −) | positive | (−6) × (−4) = 24 |\n| different signs (+ −) or (− +) | negative | 20 ÷ (−5) = −4 |\n\nWith several operations, follow **BODMAS**: Brackets, Orders (powers), Division and Multiplication (left to right), Addition and Subtraction (left to right).\n\n**Worked example:** 12 − 3 × (2 − 6)\n1. Brackets: 2 − 6 = −4\n2. Multiply: 3 × (−4) = −12\n3. Subtract: 12 − (−12) = 12 + 12 = **24**\n\n**Watch out:** (−3)² = (−3) × (−3) = 9, but −3² means −(3 × 3) = −9. The brackets matter."
      },
      {
        "title": "Integers in real life and patterns of signs",
        "body": "**Why does negative × negative give a positive?** Look at the pattern:\n\n| Calculation | Answer |\n|---|---|\n| 3 × (−2) | −6 |\n| 2 × (−2) | −4 |\n| 1 × (−2) | −2 |\n| 0 × (−2) | 0 |\n| (−1) × (−2) | **2** |\n| (−2) × (−2) | **4** |\n\nEach answer goes **up by 2**, so the pattern continues into the positive numbers.\n\n**Powers of negative numbers:**\n- An **even** power of a negative number is **positive**: (−2)⁴ = 16.\n- An **odd** power of a negative number is **negative**: (−2)³ = −8.\n\n**Integers in context:**\n- **Height:** sea level is 0 m. A diver in the lagoon at **−8 m** is 8 m below the surface. The top of Le Pouce is well above 0.\n- **Money:** an overdraft is a negative balance; paying in money adds.\n- **Temperature:** the difference between two temperatures is *higher − lower*, even when one is negative.\n- **Lifts:** in a building with basements, floor −2 is two floors below the ground floor (0).\n\n**Checking with the number line:** for −5 + 8, start at −5 and move 8 to the right: you land on **3**. For −2 − 4, start at −2 and move 4 to the left: **−6**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Work out −8 + 3 − (−6).\n1. −8 + 3 = −5\n2. −5 − (−6) = −5 + 6 = **1**\n\n**Example 2:** Work out (−24) ÷ (−3) × (−2).\n1. Division and multiplication from **left to right**.\n2. (−24) ÷ (−3) = 8 (same signs → positive)\n3. 8 × (−2) = **−16** (different signs → negative)\n\n**Example 3:** Work out 5 + 2 × (−3)².\n1. Orders first: (−3)² = 9\n2. Multiply: 2 × 9 = 18\n3. Add: 5 + 18 = **23**\n\n**Example 4 (problem):** A diver is at −15 m. She swims up 6 m, then down 10 m. Where is she now?\n- −15 + 6 = −9\n- −9 − 10 = **−19 m**, so she is 19 m below the surface.\n\n**Example 5 (difference):** At night the temperature in Curepipe was 9 °C. In a freezer it is −18 °C. Difference = 9 − (−18) = 9 + 18 = **27 °C**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Treating −3² as 9.** Without brackets, only the 3 is squared: −3² = **−9**. With brackets, (−3)² = **9**.\n- **Using the sign rule for adding.** *Two negatives make a positive* is only for **multiplying and dividing**. −4 + (−5) = **−9**, not 9.\n- **Working from left to right without BODMAS.** 10 − 4 × 3 is 10 − 12 = **−2**, not 6 × 3 = 18.\n- **Thinking −9 is bigger than −2.** On the number line −9 is further **left**, so it is **smaller**.\n- **Losing the sign when subtracting a negative.** Change *− (−)* into *+* in one clear step.\n- **Doing division before an earlier multiplication.** × and ÷ have equal rank: work **left to right**."
      }
    ],
    "facts": [
      {
        "name": "Integer",
        "note": "A whole number that can be positive, negative or zero."
      },
      {
        "name": "Subtracting a negative",
        "note": "Subtracting a negative number is the same as adding: a − (−b) = a + b."
      },
      {
        "name": "Sign rule",
        "note": "Same signs multiply or divide to give a positive answer; different signs give a negative answer."
      },
      {
        "name": "BODMAS",
        "note": "Brackets, Orders, Division and Multiplication, Addition and Subtraction."
      },
      {
        "name": "Powers of negatives",
        "note": "An even power of a negative number is positive; an odd power is negative: (−2)⁴ = 16, (−2)³ = −8."
      }
    ],
    "quiz": [
      {
        "q": "What is −7 + 3?",
        "options": [
          "−4",
          "−10",
          "4",
          "10"
        ],
        "answer": 0,
        "why": "Start at −7 and move 3 to the right: −4."
      },
      {
        "q": "What is (−4) × (−5)?",
        "options": [
          "−20",
          "20",
          "−9",
          "9"
        ],
        "answer": 1,
        "why": "Two negative signs multiply to give a positive: 20."
      },
      {
        "q": "What is 18 − 3 × (2 − 5)?",
        "options": [
          "−45",
          "9",
          "27",
          "45"
        ],
        "answer": 2,
        "why": "Brackets give −3; 3 × (−3) = −9; 18 − (−9) = 27."
      },
      {
        "q": "The temperature rises from −3 °C to 5 °C. By how many degrees has it risen?",
        "options": [
          "2",
          "−8",
          "−2",
          "8"
        ],
        "answer": 3,
        "why": "5 − (−3) = 5 + 3 = 8 degrees."
      },
      {
        "q": "What is −12 ÷ 4?",
        "options": [
          "−3",
          "3",
          "−8",
          "−48"
        ],
        "answer": 0,
        "why": "Different signs give a negative answer: 12 ÷ 4 = 3, so −3."
      },
      {
        "q": "What is 6 − (−4)?",
        "options": [
          "2",
          "10",
          "−10",
          "−2"
        ],
        "answer": 1,
        "why": "Subtracting a negative is adding: 6 + 4 = 10."
      },
      {
        "q": "Which of these numbers is the smallest?",
        "options": [
          "3",
          "0",
          "−9",
          "−2"
        ],
        "answer": 2,
        "why": "−9 is furthest to the left on the number line."
      },
      {
        "q": "What is 2 + 3 × 4²?",
        "options": [
          "400",
          "146",
          "98",
          "50"
        ],
        "answer": 3,
        "why": "4² = 16, 3 × 16 = 48, and 2 + 48 = 50."
      },
      {
        "q": "A diver is at −15 m and swims up 6 m. Where is she now?",
        "options": [
          "−9 m",
          "−21 m",
          "9 m",
          "21 m"
        ],
        "answer": 0,
        "why": "−15 + 6 = −9."
      },
      {
        "q": "What is (−2)³?",
        "options": [
          "8",
          "−8",
          "−6",
          "6"
        ],
        "answer": 1,
        "why": "(−2) × (−2) × (−2) = 4 × (−2) = −8."
      }
    ],
    "written": {
      "prompt": "(a) Work out (−6) × 4 − (−10) ÷ 2, showing each step. (b) Ravi's bank balance is −Rs 350. He pays in Rs 1 200. What is his new balance?",
      "outline": "(a) Multiply and divide first: (−6) × 4 = −24 and (−10) ÷ 2 = −5. Then −24 − (−5) = −24 + 5 = −19. (b) −350 + 1 200 = Rs 850. Each step shown and the sign rules used correctly."
    },
    "cards": [
      [
        "5 − (−3) = ?",
        "8 (subtracting a negative means adding)."
      ],
      [
        "Negative × negative = ?",
        "Positive."
      ],
      [
        "Which is bigger: −2 or −9?",
        "−2 (it is further right on the number line)."
      ],
      [
        "(−3)² or −3²: which is 9?",
        "(−3)² = 9; −3² = −9."
      ],
      [
        "−12 ÷ (−4) = ?",
        "3"
      ],
      [
        "(−2)³ = ?",
        "−8 (odd power of a negative is negative)"
      ],
      [
        "−4 + (−5) = ?",
        "−9"
      ]
    ],
    "practice": [
      {
        "prompt": "Work out: (a) −9 + 4 (b) −3 − 7 (c) (−5) × (−6) (d) 36 ÷ (−9) (e) 10 − 4 × 3",
        "outline": "(a) −5 (b) −10 (c) 30 (d) −4 (e) 10 − 12 = −2. One mark each; in (e) the multiplication must be done first."
      },
      {
        "prompt": "At 6 a.m. the temperature on a mountain was −4 °C. It rose by 3 °C every hour until noon, then fell by 2 °C every hour until 8 p.m. (a) What was the temperature at noon? (b) What was it at 8 p.m.? (c) Write one calculation, using brackets or BODMAS, that gives the answer to (b).",
        "outline": "(a) 6 hours × 3 = 18; −4 + 18 = 14 °C. (b) 8 hours × 2 = 16; 14 − 16 = −2 °C. (c) −4 + 6 × 3 − 8 × 2 = −4 + 18 − 16 = −2. Marks: hours counted correctly (1 + 1), each answer with units (1 + 1), single calculation correct and evaluated with BODMAS (2)."
      }
    ]
  },
  {
    "id": "powers-roots",
    "grade": 7,
    "title": "Powers, squares and square roots",
    "summary": "Writing repeated multiplication as a power, and finding squares, cubes, square roots and cube roots.",
    "sections": [
      {
        "title": "Index notation, squares and cubes",
        "body": "A **power** is a short way to write repeated multiplication.\n\n2 × 2 × 2 × 2 × 2 = **2⁵**. The 2 is the **base** and the 5 is the **index** (or power). 2⁵ = **32**.\n\n- **Square** numbers: n² = n × n → 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144…\n- **Cube** numbers: n³ = n × n × n → 1, 8, 27, 64, 125, 216, 343, 512, 729, 1 000…\n\n**Common mistake:** 3² is 3 × 3 = **9**, not 3 × 2 = 6.\n\n**Powers of 10:** 10² = 100, 10³ = 1 000, 10⁶ = 1 000 000 (one million).\n\nIn BODMAS, powers (Orders) come before multiplying and adding: 2 × 3² = 2 × 9 = **18**, not 6² = 36."
      },
      {
        "title": "Square roots and cube roots",
        "body": "The **square root** undoes squaring. √49 = **7** because 7² = 49.\n\nThe **cube root** undoes cubing. ∛125 = **5** because 5³ = 125.\n\n**Estimating a square root:** find the square numbers on either side.\n\n√50: 7² = 49 and 8² = 64, so √50 is between 7 and 8, and very close to 7 (about 7.07).\n\n**Using roots in problems:**\n\nA square field has an area of 225 m². Each side is √225 = **15 m**, so the perimeter is 4 × 15 = **60 m**.\n\n| n | 11 | 12 | 13 | 14 | 15 |\n|---|---|---|---|---|---|\n| n² | 121 | 144 | 169 | 196 | 225 |\n\nLearning the squares up to 15² makes these questions quick."
      },
      {
        "title": "Factors, multiples and primes",
        "body": "**Factors** of a number divide into it exactly. Factors of 18: **1, 2, 3, 6, 9, 18** (find them in pairs: 1 × 18, 2 × 9, 3 × 6).\n\n**Multiples** of a number are in its times table. Multiples of 6: **6, 12, 18, 24, 30 …**\n\nA **prime number** has exactly **two** factors: 1 and itself. The primes below 30 are **2, 3, 5, 7, 11, 13, 17, 19, 23, 29**. Note: **1 is not prime** (only one factor) and **2 is the only even prime**.\n\n**Prime factorisation** writes a number as a product of primes, using index notation. Use a **factor tree**:\n\n72 → 8 × 9 → (2 × 2 × 2) × (3 × 3), so **72 = 2³ × 3²**.\n\n**HCF and LCM:**\n- **Highest Common Factor (HCF):** the biggest number that divides into both. HCF of 12 and 18 is **6**.\n- **Lowest Common Multiple (LCM):** the smallest number in both times tables. LCM of 4 and 6 is **12**.\n\n**Using prime factors:** 12 = 2² × 3 and 18 = 2 × 3².\n- HCF: take the **lowest** power of each shared prime: 2 × 3 = **6**.\n- LCM: take the **highest** power of every prime: 2² × 3² = **36**.\n\n**A square number** has every prime in its factorisation to an **even** power: 36 = 2² × 3², so √36 = 2 × 3 = 6."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Evaluate 2³ × 5².\n1. 2³ = 8 and 5² = 25\n2. 8 × 25 = **200**\n\n**Example 2:** Work out √64 + ∛64.\n1. √64 = 8 (8 × 8 = 64)\n2. ∛64 = 4 (4 × 4 × 4 = 64)\n3. 8 + 4 = **12**\n\n**Example 3:** Write 180 as a product of prime factors.\n- 180 = 10 × 18 = (2 × 5) × (2 × 9) = 2 × 5 × 2 × 3 × 3\n- In order with indices: **180 = 2² × 3² × 5**\n\n**Example 4 (problem):** Buses to Port Louis leave the station every 12 minutes; buses to Curepipe every 15 minutes. Both leave at 7:00. When do they next leave together?\n- We need the **LCM** of 12 and 15.\n- 12 = 2² × 3, 15 = 3 × 5 → LCM = 2² × 3 × 5 = 60.\n- They leave together again after 60 minutes, at **8:00**.\n\n**Example 5:** Estimate √90. 9² = 81 and 10² = 100, so √90 is between **9 and 10**, a little nearer 9 (about 9.5)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Multiplying the base by the index.** 5³ is 5 × 5 × 5 = **125**, not 15.\n- **Calling 1 a prime number.** A prime has **exactly two** factors; 1 has only one.\n- **Mixing up HCF and LCM.** The HCF is **at most** the smaller number; the LCM is **at least** the larger number.\n- **Halving instead of square-rooting.** √16 = **4**, not 8.\n- **Forgetting BODMAS with powers.** 3 + 2² = 3 + 4 = **7**, not 5² = 25.\n- **Stopping a factor tree too early.** Keep splitting until every branch ends in a **prime**."
      }
    ],
    "facts": [
      {
        "name": "Power (index)",
        "note": "aⁿ means a multiplied by itself n times; a is the base, n is the index."
      },
      {
        "name": "Square and square root",
        "note": "n² = n × n; √(n²) = n. Example: 12² = 144, √144 = 12."
      },
      {
        "name": "Cube and cube root",
        "note": "n³ = n × n × n; ∛(n³) = n. Example: 4³ = 64, ∛64 = 4."
      },
      {
        "name": "Order",
        "note": "Powers are worked out before multiplication, division, addition and subtraction (BODMAS)."
      },
      {
        "name": "Prime number",
        "note": "A number with exactly two factors, 1 and itself; 2 is the only even prime and 1 is not prime."
      },
      {
        "name": "HCF and LCM",
        "note": "HCF: largest number dividing both; LCM: smallest number both divide into. With prime factors, HCF uses lowest shared powers, LCM highest powers."
      }
    ],
    "quiz": [
      {
        "q": "What is 2⁵?",
        "options": [
          "10",
          "32",
          "25",
          "64"
        ],
        "answer": 1,
        "why": "2 × 2 × 2 × 2 × 2 = 32."
      },
      {
        "q": "What is √144?",
        "options": [
          "72",
          "14",
          "12",
          "24"
        ],
        "answer": 2,
        "why": "12 × 12 = 144, so √144 = 12."
      },
      {
        "q": "What is 3² + 4³?",
        "options": [
          "73",
          "25",
          "49",
          "18"
        ],
        "answer": 0,
        "why": "3² = 9 and 4³ = 64, so 9 + 64 = 73."
      },
      {
        "q": "Between which two whole numbers does √30 lie?",
        "options": [
          "3 and 4",
          "15 and 16",
          "6 and 7",
          "5 and 6"
        ],
        "answer": 3,
        "why": "5² = 25 and 6² = 36, and 30 is between them."
      },
      {
        "q": "Which of these is a prime number?",
        "options": [
          "21",
          "27",
          "29",
          "33"
        ],
        "answer": 2,
        "why": "29 has only the factors 1 and 29; the others divide by 3 (or 7)."
      },
      {
        "q": "What is 72 written as a product of prime factors?",
        "options": [
          "8 × 9",
          "2² × 3³",
          "2 × 36",
          "2³ × 3²"
        ],
        "answer": 3,
        "why": "72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3²."
      },
      {
        "q": "What is the HCF of 12 and 18?",
        "options": [
          "6",
          "3",
          "36",
          "216"
        ],
        "answer": 0,
        "why": "6 is the largest number that divides into both 12 and 18."
      },
      {
        "q": "What is the LCM of 4 and 6?",
        "options": [
          "24",
          "12",
          "2",
          "10"
        ],
        "answer": 1,
        "why": "12 is the smallest number in both the 4 and 6 times tables."
      },
      {
        "q": "What is √64 + ∛64?",
        "options": [
          "16",
          "8",
          "12",
          "20"
        ],
        "answer": 2,
        "why": "√64 = 8 and ∛64 = 4, so 8 + 4 = 12."
      },
      {
        "q": "What is 2³ × 5²?",
        "options": [
          "30",
          "100",
          "1 000",
          "200"
        ],
        "answer": 3,
        "why": "8 × 25 = 200."
      }
    ],
    "written": {
      "prompt": "Leena's square vegetable garden has an area of 196 m². (a) How long is each side? (b) She puts a fence all the way round. How many metres of fence does she need? (c) Fencing costs Rs 250 per metre. What is the total cost?",
      "outline": "(a) √196 = 14 m. (b) Perimeter = 4 × 14 = 56 m. (c) 56 × 250 = Rs 14 000. Shows that the side is found with the square root and that perimeter is four sides."
    },
    "cards": [
      [
        "5³ = ?",
        "125."
      ],
      [
        "√81 = ?",
        "9."
      ],
      [
        "What is the index in 7⁴?",
        "4 (the small raised number)."
      ],
      [
        "∛27 = ?",
        "3."
      ],
      [
        "Is 1 a prime number?",
        "No: a prime has exactly two factors."
      ],
      [
        "Prime factors of 60?",
        "2² × 3 × 5"
      ],
      [
        "HCF of 8 and 12?",
        "4"
      ],
      [
        "LCM of 6 and 9?",
        "18"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) List all the factors of 24. (b) Write down the first five multiples of 7. (c) Which numbers between 30 and 50 are prime? (d) Work out 4³ − √49.",
        "outline": "(a) 1, 2, 3, 4, 6, 8, 12, 24 (2 marks, 1 if one missing). (b) 7, 14, 21, 28, 35 (1). (c) 31, 37, 41, 43, 47 (2, 1 if one missing). (d) 64 − 7 = 57 (1)."
      },
      {
        "prompt": "(a) Write 84 and 120 as products of prime factors. (b) Use them to find the HCF and LCM of 84 and 120. (c) Lights on a stage flash every 84 seconds and every 120 seconds. They flash together at 20:00. After how many minutes will they next flash together?",
        "outline": "(a) 84 = 2² × 3 × 7; 120 = 2³ × 3 × 5 (1 + 1). (b) HCF = 2² × 3 = 12; LCM = 2³ × 3 × 5 × 7 = 840 (1 + 2). (c) LCM 840 seconds = 840 ÷ 60 = 14 minutes, i.e. at 20:14 (2). Factor trees or division shown."
      }
    ]
  },
  {
    "id": "fractions-decimals-g7",
    "grade": 7,
    "title": "Fractions, decimals and percentages in problems",
    "summary": "Changing between fractions, decimals and percentages, and using them to solve money and shopping problems.",
    "sections": [
      {
        "title": "Changing between the three forms",
        "body": "Fractions, decimals and percentages are three ways to write the same amount. **Percent** means *out of 100*.\n\n| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 3/4 | 0.75 | 75% |\n| 1/5 | 0.2 | 20% |\n| 1/8 | 0.125 | 12.5% |\n\n**Fraction → decimal:** divide the top by the bottom. 3/8 = 3 ÷ 8 = **0.375**.\n\n**Decimal → percentage:** multiply by 100. 0.375 = **37.5%**.\n\n**Percentage → fraction:** write over 100 and simplify. 65% = 65/100 = **13/20**.\n\n**Comparing:** to put 0.6, 5/8 and 62% in order, change all to decimals: 0.6, 0.625, 0.62 → 0.6 < 62% < 5/8."
      },
      {
        "title": "Percentages of amounts, increases and decreases",
        "body": "**Percentage of an amount:** 15% of Rs 2 400. Find 10% (240) and 5% (120), then add: **Rs 360**. Or 0.15 × 2 400 = 360.\n\n**Fraction of an amount:** 3/8 of Rs 4 000 = 4 000 ÷ 8 × 3 = **Rs 1 500**.\n\n**Increase by a percentage:** a Rs 500 bus pass goes up by 20%. 20% of 500 = 100, so the new price is **Rs 600**. (Quick way: × 1.2.)\n\n**Decrease (discount):** a Rs 1 200 school bag has 25% off. 25% of 1 200 = 300, so it costs **Rs 900**. (Quick way: × 0.75.)\n\n**One amount as a percentage of another:** Mila scored 42 out of 60. 42 ÷ 60 = 0.7 = **70%**.\n\nAlways check: a discount should make the price smaller, an increase bigger."
      },
      {
        "title": "Calculating with fractions and decimals",
        "body": "**Adding and subtracting fractions:** make the denominators the **same** first.\n- 2/3 + 1/4 = 8/12 + 3/12 = **11/12**\n- Mixed numbers: change to improper fractions. 1¾ − 5/6 = 7/4 − 5/6 = 21/12 − 10/12 = **11/12**\n\n**Multiplying fractions:** multiply tops, multiply bottoms, and **cancel** first to keep numbers small.\n- 3/5 × 10/21: cancel 3 with 21 (→ 1 and 7) and 10 with 5 (→ 2 and 1) → **2/7**\n\n**Dividing fractions:** keep the first, **flip** the second, multiply (*keep, change, flip*).\n- 3/4 ÷ 9/10 = 3/4 × 10/9 = 30/36 = **5/6**\n\n**Decimals:**\n- 2.4 × 0.3: work out 24 × 3 = 72; there are **two** decimal places in the question, so **0.72**.\n- 4.5 ÷ 0.09: multiply both by 100 to make the divisor whole: 450 ÷ 9 = **50**.\n\n**Recurring decimals:** some fractions never end: 1/3 = 0.333… (written 0.3̇), 2/3 = 0.666…, 1/9 = 0.111…\n\n**Profit and loss:**\n- Profit = selling price − cost price.\n- Percentage profit = profit ÷ **cost price** × 100."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (ordering):** Put 0.7, 2/3, 68% and 0.66 in order, smallest first.\n- Change all to decimals: 0.7, 0.667 (2 ÷ 3), 0.68, 0.66\n- Order: 0.66, 0.667, 0.68, 0.7 → **0.66, 2/3, 68%, 0.7**\n\n**Example 2 (fraction off):** A T-shirt costs Rs 640 and has ¼ off in a sale.\n- ¼ of 640 = 160\n- New price = 640 − 160 = **Rs 480** (or ¾ × 640 = 480)\n\n**Example 3 (profit):** A shop buys a fan for Rs 800 and sells it for Rs 1 000.\n- Profit = 1 000 − 800 = Rs 200\n- Percentage profit = 200 ÷ 800 × 100 = **25%**\n\n**Example 4 (two steps):** A Rs 2 000 school uniform goes up by 10%, then the new price is reduced by 10%.\n- Up 10%: 2 000 × 1.1 = 2 200\n- Down 10%: 2 200 × 0.9 = **Rs 1 980**\n- It is **not** back to Rs 2 000, because the second 10% is of a bigger number."
      },
      {
        "title": "Common mistakes",
        "body": "- **Adding denominators.** 1/2 + 1/3 is not 2/5. Use a common denominator: 3/6 + 2/6 = **5/6**.\n- **Flipping the wrong fraction when dividing.** Flip only the **second** fraction.\n- **Misplacing the decimal point.** Count the decimal places in the question: 0.3 × 0.2 = **0.06**, not 0.6.\n- **Finding profit as a percentage of the selling price.** Use the **cost price**.\n- **Thinking +10% then −10% gets you back.** It does not (see Example 4).\n- **Comparing fractions by their denominators.** 1/8 is **smaller** than 1/5, even though 8 > 5."
      }
    ],
    "facts": [
      {
        "name": "Percent",
        "note": "Means out of 100: 35% = 35/100 = 0.35."
      },
      {
        "name": "Fraction to decimal",
        "note": "Divide the numerator by the denominator: 3/8 = 0.375."
      },
      {
        "name": "Percentage change",
        "note": "Increase by p%: multiply by (1 + p/100). Decrease by p%: multiply by (1 − p/100)."
      },
      {
        "name": "As a percentage",
        "note": "To write a as a percentage of b: (a ÷ b) × 100."
      },
      {
        "name": "Dividing fractions",
        "note": "Keep the first fraction, change ÷ to ×, flip the second: a/b ÷ c/d = a/b × d/c."
      },
      {
        "name": "Percentage profit",
        "note": "Profit ÷ cost price × 100."
      }
    ],
    "quiz": [
      {
        "q": "What is 3/8 as a decimal?",
        "options": [
          "0.38",
          "0.83",
          "0.375",
          "0.325"
        ],
        "answer": 2,
        "why": "3 ÷ 8 = 0.375."
      },
      {
        "q": "What is 15% of Rs 2 400?",
        "options": [
          "Rs 160",
          "Rs 240",
          "Rs 300",
          "Rs 360"
        ],
        "answer": 3,
        "why": "10% is 240 and 5% is 120; 240 + 120 = 360."
      },
      {
        "q": "A price of Rs 500 goes up by 20%. What is the new price?",
        "options": [
          "Rs 600",
          "Rs 520",
          "Rs 700",
          "Rs 400"
        ],
        "answer": 0,
        "why": "20% of 500 is 100, and 500 + 100 = 600."
      },
      {
        "q": "What is 0.65 as a fraction in its simplest form?",
        "options": [
          "65/10",
          "13/20",
          "6/5",
          "13/25"
        ],
        "answer": 1,
        "why": "0.65 = 65/100; divide top and bottom by 5 to get 13/20."
      },
      {
        "q": "What is 2/3 + 1/4?",
        "options": [
          "3/7",
          "11/12",
          "3/12",
          "2/12"
        ],
        "answer": 1,
        "why": "8/12 + 3/12 = 11/12."
      },
      {
        "q": "What is 3/4 ÷ 9/10?",
        "options": [
          "27/40",
          "2/3",
          "5/6",
          "6/5"
        ],
        "answer": 2,
        "why": "3/4 × 10/9 = 30/36 = 5/6."
      },
      {
        "q": "What is 2.4 × 0.3?",
        "options": [
          "7.2",
          "0.072",
          "72",
          "0.72"
        ],
        "answer": 3,
        "why": "24 × 3 = 72, and there are two decimal places: 0.72."
      },
      {
        "q": "A shop buys a fan for Rs 800 and sells it for Rs 1 000. What is the percentage profit?",
        "options": [
          "25%",
          "20%",
          "200%",
          "80%"
        ],
        "answer": 0,
        "why": "Profit 200 ÷ cost 800 × 100 = 25%."
      },
      {
        "q": "Which of these is the largest?",
        "options": [
          "0.66",
          "0.7",
          "68%",
          "2/3"
        ],
        "answer": 1,
        "why": "As decimals: 0.66, 0.7, 0.68, 0.667, so 0.7 is largest."
      },
      {
        "q": "A Rs 640 T-shirt has ¼ off. What is the sale price?",
        "options": [
          "Rs 160",
          "Rs 600",
          "Rs 480",
          "Rs 636"
        ],
        "answer": 2,
        "why": "¼ of 640 = 160, and 640 − 160 = 480."
      }
    ],
    "written": {
      "prompt": "Kavi earns Rs 8 000 a month. He spends 3/8 of it on food and 20% of it on transport. (a) How much does he spend on food? (b) How much on transport? (c) How much is left, and what percentage of his pay is that?",
      "outline": "(a) 8 000 ÷ 8 × 3 = Rs 3 000. (b) 20% of 8 000 = Rs 1 600. (c) 8 000 − 3 000 − 1 600 = Rs 3 400; 3 400 ÷ 8 000 × 100 = 42.5%. Working shown for each part."
    },
    "cards": [
      [
        "1/8 as a percentage?",
        "12.5%."
      ],
      [
        "Quick way to take 25% off?",
        "Multiply by 0.75."
      ],
      [
        "How to write 18 out of 24 as a percentage?",
        "18 ÷ 24 × 100 = 75%."
      ],
      [
        "How do you divide by a fraction?",
        "Keep, change, flip: multiply by the reciprocal."
      ],
      [
        "1/3 as a decimal?",
        "0.333… (recurring)"
      ],
      [
        "Percentage profit formula?",
        "Profit ÷ cost price × 100"
      ],
      [
        "0.3 × 0.2 = ?",
        "0.06"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write 7/20 as a decimal and a percentage. (b) Write 0.08 as a fraction in its simplest form and as a percentage. (c) Write 45% as a fraction in its simplest form. (d) Find 12% of Rs 3 500.",
        "outline": "(a) 0.35, 35% (1 + 1). (b) 8/100 = 2/25, 8% (1 + 1). (c) 45/100 = 9/20 (1). (d) 0.12 × 3 500 = Rs 420 (1)."
      },
      {
        "prompt": "A shopkeeper buys 40 shirts at Rs 300 each. She sells 30 of them at Rs 450 each. She sells the other 10 in a sale at 20% off the Rs 450 price. (a) How much did the shirts cost her? (b) What is the sale price of one shirt? (c) How much money did she take altogether? (d) Find her profit and her percentage profit.",
        "outline": "(a) 40 × 300 = Rs 12 000. (b) 20% of 450 = 90; 450 − 90 = Rs 360. (c) 30 × 450 = 13 500; 10 × 360 = 3 600; total Rs 17 100. (d) Profit = 17 100 − 12 000 = Rs 5 100; 5 100 ÷ 12 000 × 100 = 42.5%. 2 marks each part for method and answer."
      }
    ]
  },
  {
    "id": "algebra-basics",
    "grade": 7,
    "title": "Algebra: expressions and simplifying",
    "summary": "Using letters for numbers, collecting like terms, substituting values and expanding brackets.",
    "sections": [
      {
        "title": "Letters for numbers",
        "body": "In algebra a letter stands for a number we do not know or that can change.\n\n- 3x means 3 × x\n- x² means x × x\n- a/2 means a ÷ 2\n\nAn **expression** is a group of terms, like 4x + 3y − 2. **Like terms** have the same letters and powers: 4x and 7x are like terms; 4x and 4y are not.\n\n**Simplify** by collecting like terms: 5a + 3b − 2a + b = **3a + 4b**."
      },
      {
        "title": "Substituting and expanding",
        "body": "**Substitute** means put a number in place of a letter. If x = 4: 3x + 5 = 3 × 4 + 5 = **17**.\n\nRemember the order of operations (**BODMAS**: Brackets, Orders, Division and Multiplication, Addition and Subtraction).\n\n**Expanding brackets**: multiply every term inside by the term outside.\n\n- 3(x + 4) = 3x + 12\n- 2(5y − 1) = 10y − 2\n- −(a − 3) = −a + 3"
      },
      {
        "title": "Writing expressions from words",
        "body": "Algebra lets us write a rule in a short way. Choose a letter for the unknown and translate the words.\n\n| Words | Expression |\n|---|---|\n| 5 more than n | n + 5 |\n| 4 less than n | n − 4 |\n| 3 times n | 3n |\n| n divided by 2 | n/2 |\n| twice n, plus 7 | 2n + 7 |\n| n added to 1, then all multiplied by 3 | 3(n + 1) |\n| the square of n | n² |\n\n**Watch the order:** *4 less than n* is **n − 4**, not 4 − n.\n\n**Examples in context:**\n- A pen costs *p* rupees. The cost of 4 pens and a Rs 20 ruler is **4p + 20**.\n- Aisha is *a* years old. Her brother is 3 years older: **a + 3**. In 5 years' time Aisha will be **a + 5**.\n- A bus has *s* seats and 12 seats are empty: **s − 12** people are seated.\n\n**Expression, equation or formula?**\n- **Expression:** no equals sign, e.g. 4p + 20.\n- **Equation:** has an equals sign and can be solved, e.g. 4p + 20 = 100.\n- **Formula:** a rule linking quantities, e.g. P = 2l + 2w."
      },
      {
        "title": "Multiplying terms and factorising",
        "body": "**Multiplying terms:** multiply the numbers, then write the letters (in alphabetical order).\n- 3a × 4b = **12ab**\n- 2x × 5x = 10x² (because x × x = x²)\n- −3y × 2 = **−6y**\n\n**Dividing terms:** 12y ÷ 4 = **3y**; 10ab ÷ 5a = **2b**.\n\n**Expanding and simplifying:** expand each bracket, then collect like terms.\n- 3(x + 2) + 2(x − 1) = 3x + 6 + 2x − 2 = **5x + 4**\n- 4(2a + 1) − 3(a − 2) = 8a + 4 − 3a + 6 = **5a + 10** (note: −3 × −2 = +6)\n\n**Factorising** is the reverse of expanding: take out the **highest common factor**.\n- 6x + 9 = **3(2x + 3)** (HCF of 6 and 9 is 3)\n- 10y − 15 = **5(2y − 3)**\n- 4a + 8ab = **4a(1 + 2b)**\n\n**Check** a factorisation by expanding it again: 3(2x + 3) = 6x + 9 ✓.\n\n**Substituting negative numbers:** use brackets. If x = −2: x² + 3x = (−2)² + 3 × (−2) = 4 − 6 = **−2**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Simplify 7m + 3n − 2m − 5n + 4.\n- m terms: 7m − 2m = 5m\n- n terms: 3n − 5n = −2n\n- Number: +4\n- Answer: **5m − 2n + 4**\n\n**Example 2:** If a = 3 and b = −4, find 2a² − ab.\n1. a² = 9, so 2a² = 18\n2. ab = 3 × (−4) = −12\n3. 18 − (−12) = 18 + 12 = **30**\n\n**Example 3:** Expand and simplify 5(2x − 1) − 2(3x + 4).\n1. 5(2x − 1) = 10x − 5\n2. −2(3x + 4) = −6x − 8\n3. 10x − 5 − 6x − 8 = **4x − 13**\n\n**Example 4:** Factorise 12p − 18.\n- HCF of 12 and 18 is 6\n- 12p ÷ 6 = 2p, 18 ÷ 6 = 3\n- Answer: **6(2p − 3)**\n\n**Example 5 (perimeter):** A triangle has sides x, x + 4 and 2x − 1 cm. Perimeter = x + x + 4 + 2x − 1 = **4x + 3 cm**. If x = 6, perimeter = 24 + 3 = **27 cm**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Collecting unlike terms.** 3x + 2y is **not** 5xy; it cannot be simplified.\n- **Forgetting to multiply every term in the bracket.** 3(x + 4) = 3x + **12**, not 3x + 4.\n- **Sign errors with a negative outside a bracket.** −2(x − 5) = −2x **+ 10**.\n- **Writing 2x² for (2x)².** (2x)² = 2x × 2x = **4x²**.\n- **Substituting without brackets.** If x = −3, x² = (−3)² = 9, not −9.\n- **Not taking out the highest factor.** 8a + 12 = 2(4a + 6) is not fully factorised; the answer is **4(2a + 3)**."
      }
    ],
    "facts": [
      {
        "name": "Like terms",
        "note": "Terms with exactly the same letters and powers, e.g. 4x and −2x."
      },
      {
        "name": "BODMAS",
        "note": "Brackets, Orders, Division/Multiplication, Addition/Subtraction."
      },
      {
        "name": "Expanding",
        "note": "Multiply each term inside the bracket by the term outside: a(b + c) = ab + ac."
      },
      {
        "name": "Factorising",
        "note": "Taking out the highest common factor, the reverse of expanding: 6x + 9 = 3(2x + 3)."
      },
      {
        "name": "Expression, equation, formula",
        "note": "Expression has no equals sign; equation can be solved; formula links quantities, e.g. P = 2l + 2w."
      },
      {
        "name": "Multiplying terms",
        "note": "Multiply the numbers and the letters: 3a × 4b = 12ab; x × x = x²."
      }
    ],
    "quiz": [
      {
        "q": "Simplify 6x + 2y − 4x + 5y",
        "options": [
          "2x + 7y",
          "10x + 7y",
          "2x + 3y",
          "9xy"
        ],
        "answer": 0,
        "why": "6x − 4x = 2x and 2y + 5y = 7y."
      },
      {
        "q": "If a = 3, what is 4a − 5?",
        "options": [
          "7",
          "17",
          "−1",
          "12"
        ],
        "answer": 0,
        "why": "4 × 3 − 5 = 12 − 5 = 7."
      },
      {
        "q": "Expand 5(2x − 3)",
        "options": [
          "10x − 3",
          "10x − 15",
          "7x − 8",
          "10x + 15"
        ],
        "answer": 1,
        "why": "5 × 2x = 10x and 5 × −3 = −15."
      },
      {
        "q": "Which pair are like terms?",
        "options": [
          "3x and 3y",
          "x² and x",
          "5ab and −2ab",
          "4 and 4x"
        ],
        "answer": 2,
        "why": "Both have exactly ab."
      },
      {
        "q": "Simplify 3a × 4b",
        "options": [
          "7ab",
          "12a + b",
          "34ab",
          "12ab"
        ],
        "answer": 3,
        "why": "Multiply the numbers (3 × 4 = 12) and write the letters: 12ab."
      },
      {
        "q": "Factorise 6x + 9",
        "options": [
          "3(2x + 3)",
          "6(x + 9)",
          "3(2x + 9)",
          "9(6x + 1)"
        ],
        "answer": 0,
        "why": "The HCF of 6 and 9 is 3: 3 × 2x = 6x and 3 × 3 = 9."
      },
      {
        "q": "Expand and simplify 3(x + 2) + 2(x − 1)",
        "options": [
          "5x + 1",
          "5x + 4",
          "5x + 8",
          "6x + 4"
        ],
        "answer": 1,
        "why": "3x + 6 + 2x − 2 = 5x + 4."
      },
      {
        "q": "A pen costs p rupees. Which expression gives the cost of 4 pens and a Rs 20 ruler?",
        "options": [
          "4 + p + 20",
          "24p",
          "4p + 20",
          "4(p + 20)"
        ],
        "answer": 2,
        "why": "4 pens cost 4p, plus Rs 20 for the ruler."
      },
      {
        "q": "If x = −2, what is x² + 3x?",
        "options": [
          "10",
          "−10",
          "2",
          "−2"
        ],
        "answer": 3,
        "why": "(−2)² + 3 × (−2) = 4 − 6 = −2."
      },
      {
        "q": "Simplify 12y ÷ 4",
        "options": [
          "3y",
          "8y",
          "48y",
          "3"
        ],
        "answer": 0,
        "why": "12 ÷ 4 = 3, so 3y."
      }
    ],
    "written": {
      "prompt": "A rectangle has length (2x + 3) cm and width x cm. Write and simplify an expression for its perimeter. Then find the perimeter when x = 5.",
      "outline": "Perimeter = 2(2x + 3) + 2x = 4x + 6 + 2x = 6x + 6. When x = 5: 6 × 5 + 6 = 36 cm. Working and units shown."
    },
    "cards": [
      [
        "What are like terms?",
        "Terms with the same letters and powers."
      ],
      [
        "Expand 4(x + 2)",
        "4x + 8"
      ],
      [
        "What does x² mean?",
        "x × x"
      ],
      [
        "Factorise 10y − 15",
        "5(2y − 3)"
      ],
      [
        "Write '4 less than n'",
        "n − 4"
      ],
      [
        "(2x)² = ?",
        "4x²"
      ],
      [
        "Expression or equation: 3x + 5 = 20?",
        "Equation (it has an equals sign)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Simplify 7p − 2p + 3. (b) Simplify 4a + 3b − a − 5b. (c) Expand 6(2m − 1). (d) If a = 5 and b = −2, find 3a + 4b.",
        "outline": "(a) 5p + 3 (b) 3a − 2b (c) 12m − 6 (d) 15 + (−8) = 7. One mark each, plus one for working in (d)."
      },
      {
        "prompt": "An adult ticket for a show costs x rupees. A child ticket costs Rs 50 less. (a) Write an expression for the cost of a child ticket. (b) Write and simplify an expression for the cost of tickets for 2 adults and 3 children. (c) Find the total cost when x = 200. (d) Factorise your answer to (b).",
        "outline": "(a) x − 50 (1). (b) 2x + 3(x − 50) = 2x + 3x − 150 = 5x − 150 (2). (c) 5 × 200 − 150 = 1 000 − 150 = Rs 850 (2). (d) 5(x − 30) (1)."
      }
    ]
  },
  {
    "id": "ratio-proportion",
    "grade": 7,
    "title": "Ratio and proportion",
    "summary": "Simplifying ratios, sharing in a ratio, and direct proportion with the unitary method.",
    "sections": [
      {
        "title": "Ratio",
        "body": "A **ratio** compares quantities. If a class has 12 boys and 18 girls, the ratio of boys to girls is 12 : 18, which simplifies (÷6) to **2 : 3**.\n\n**Sharing in a ratio:** Share Rs 500 between Ali and Bea in the ratio 2 : 3.\n- Total parts: 2 + 3 = 5\n- One part: 500 ÷ 5 = Rs 100\n- Ali gets 2 × 100 = **Rs 200**, Bea gets 3 × 100 = **Rs 300**."
      },
      {
        "title": "Direct proportion",
        "body": "Two quantities are in **direct proportion** when one doubles, the other doubles.\n\n**Unitary method:** find the value of **one**, then multiply.\n\n*5 pens cost Rs 75. How much do 8 pens cost?*\n- 1 pen: 75 ÷ 5 = Rs 15\n- 8 pens: 8 × 15 = **Rs 120**\n\nRecipes, maps and currency exchange all use proportion."
      },
      {
        "title": "More about ratios",
        "body": "**Same units first.** To simplify 40 cm : 2 m, change to the same unit: 40 cm : 200 cm = **1 : 5**.\n\n**Decimals and fractions in ratios:** multiply to make whole numbers. 1.5 : 2 → (× 2) → **3 : 4**. ½ : ⅓ → (× 6) → **3 : 2**.\n\n**Ratios and fractions:** if boys : girls = 3 : 4, there are 3 + 4 = 7 parts, so **3/7** of the class are boys and **4/7** are girls.\n\n**Three-part ratios:** share Rs 900 in the ratio 2 : 3 : 4.\n- Parts: 2 + 3 + 4 = 9; one part = 900 ÷ 9 = Rs 100\n- Shares: **Rs 200, Rs 300, Rs 400** (check: 200 + 300 + 400 = 900 ✓)\n\n**When you know one share:** boys : girls = 3 : 4 and there are 15 boys.\n- 3 parts = 15, so 1 part = 5\n- Girls = 4 × 5 = **20**; whole class = 7 × 5 = **35**\n\n**The form 1 : n:** divide both parts by the first. 4 : 10 = 1 : 2.5. Map scales are often written this way, e.g. **1 : 25 000**."
      },
      {
        "title": "Best buys and inverse proportion",
        "body": "**Best buys:** compare the price of the **same amount**.\n\n*Which is better value: 500 g of rice for Rs 60, or 1 kg for Rs 110?*\n- Price per 100 g: 60 ÷ 5 = **Rs 12**; 110 ÷ 10 = **Rs 11**\n- The 1 kg bag is better value.\n\n**Inverse proportion:** when one quantity goes **up**, the other goes **down** in the same proportion. Example: more workers → fewer days.\n\n*4 workers take 6 days to paint a school. How long would 8 workers take (working at the same rate)?*\n- Total work: 4 × 6 = **24 worker-days**\n- 8 workers: 24 ÷ 8 = **3 days**\n\n| Direct proportion | Inverse proportion |\n|---|---|\n| Both go up together | One goes up, the other down |\n| Divide, then multiply | Multiply, then divide |\n| pens and cost | workers and time; speed and time |\n\n**Test:** ask *If I double one, does the other double or halve?*"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Simplify 2.5 kg : 750 g.\n1. Same units: 2 500 g : 750 g\n2. Divide by 250: **10 : 3**\n\n**Example 2:** Orange juice and water are mixed in the ratio 1 : 4 to make 2 litres of drink. How much juice is needed?\n- Parts: 1 + 4 = 5; 2 000 ml ÷ 5 = 400 ml per part\n- Juice = **400 ml**, water = 1 600 ml\n\n**Example 3:** Mr Bhunjun shares Rs 1 400 between his two children in the ratio of their ages, 9 : 5.\n- Parts: 14; one part = 1 400 ÷ 14 = Rs 100\n- The older child gets **Rs 900**, the younger **Rs 500**.\n\n**Example 4 (currency, example rate):** If 1 euro = Rs 50, how many rupees for 35 euros? 35 × 50 = **Rs 1 750**. How many euros for Rs 4 000? 4 000 ÷ 50 = **80 euros**.\n\n**Example 5 (inverse):** A car at 60 km/h takes 2 hours for a journey. At 80 km/h: distance = 120 km, time = 120 ÷ 80 = **1.5 hours**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Mixing units.** Change 2 m to 200 cm *before* simplifying.\n- **Order matters.** Boys : girls = 2 : 3 is **not** the same as girls : boys = 2 : 3.\n- **Dividing by one part, not the total.** To share in 2 : 3, divide by **5**, not by 2 or 3.\n- **Writing 3 : 4 as the fraction 3/4 of the whole.** The fraction of the whole is **3/7**.\n- **Using direct proportion for an inverse problem.** More workers take **less** time.\n- **Not checking.** The shares should **add up** to the total."
      }
    ],
    "facts": [
      {
        "name": "Simplifying a ratio",
        "note": "Divide all parts by their highest common factor."
      },
      {
        "name": "Sharing in a ratio",
        "note": "Add the parts, find one part, multiply."
      },
      {
        "name": "Unitary method",
        "note": "Find the value of one, then multiply."
      },
      {
        "name": "Ratio and fraction",
        "note": "In the ratio a : b, the first part is a/(a + b) of the whole."
      },
      {
        "name": "Inverse proportion",
        "note": "As one quantity doubles, the other halves; their product stays the same."
      },
      {
        "name": "Best buy",
        "note": "Compare the price of the same amount, e.g. price per 100 g."
      }
    ],
    "quiz": [
      {
        "q": "Simplify 15 : 25",
        "options": [
          "3 : 5",
          "5 : 3",
          "1 : 2",
          "15 : 5"
        ],
        "answer": 0,
        "why": "Divide both by 5."
      },
      {
        "q": "Share 60 in the ratio 1 : 2",
        "options": [
          "20 and 40",
          "30 and 30",
          "10 and 50",
          "15 and 45"
        ],
        "answer": 0,
        "why": "3 parts, 20 each: 20 and 40."
      },
      {
        "q": "3 mangoes cost Rs 45. What do 7 cost?",
        "options": [
          "Rs 90",
          "Rs 105",
          "Rs 115",
          "Rs 135"
        ],
        "answer": 1,
        "why": "One costs Rs 15; 7 × 15 = 105."
      },
      {
        "q": "A recipe for 4 people uses 200 g of rice. For 6 people use:",
        "options": [
          "250 g",
          "300 g",
          "400 g",
          "600 g"
        ],
        "answer": 1,
        "why": "50 g per person × 6 = 300 g."
      },
      {
        "q": "Simplify 40 cm : 2 m",
        "options": [
          "20 : 1",
          "40 : 2",
          "1 : 5",
          "1 : 50"
        ],
        "answer": 2,
        "why": "40 cm : 200 cm = 1 : 5."
      },
      {
        "q": "Share Rs 900 in the ratio 2 : 3 : 4. What is the largest share?",
        "options": [
          "Rs 300",
          "Rs 200",
          "Rs 450",
          "Rs 400"
        ],
        "answer": 3,
        "why": "9 parts, so Rs 100 each; the largest is 4 × 100 = Rs 400."
      },
      {
        "q": "4 workers take 6 days to do a job. How long would 8 workers take at the same rate?",
        "options": [
          "3 days",
          "12 days",
          "2 days",
          "24 days"
        ],
        "answer": 0,
        "why": "Total 24 worker-days ÷ 8 workers = 3 days."
      },
      {
        "q": "Which is better value?",
        "options": [
          "500 g for Rs 60",
          "1 kg for Rs 110",
          "They are the same",
          "You cannot tell"
        ],
        "answer": 1,
        "why": "Per 100 g: Rs 12 for the small bag and Rs 11 for the 1 kg bag."
      },
      {
        "q": "Boys : girls = 3 : 4 and there are 15 boys. How many girls are there?",
        "options": [
          "12",
          "35",
          "20",
          "19"
        ],
        "answer": 2,
        "why": "3 parts = 15, so 1 part = 5 and girls = 4 × 5 = 20."
      },
      {
        "q": "Boys : girls = 3 : 4. What fraction of the class are boys?",
        "options": [
          "3/4",
          "4/7",
          "4/3",
          "3/7"
        ],
        "answer": 3,
        "why": "There are 7 parts and 3 are boys, so 3/7."
      }
    ],
    "written": {
      "prompt": "To make 12 gâteaux piments you need 150 g of split peas. How much do you need for 30 gâteaux piments? Show your method.",
      "outline": "One gâteau: 150 ÷ 12 = 12.5 g. 30 × 12.5 = 375 g. Or scale factor 30/12 = 2.5, 150 × 2.5 = 375 g. Method and units shown."
    },
    "cards": [
      [
        "Share Rs 100 in ratio 3 : 2",
        "Rs 60 and Rs 40."
      ],
      [
        "What is the unitary method?",
        "Find the value of one, then multiply."
      ],
      [
        "Direct proportion means ...",
        "When one quantity doubles, so does the other."
      ],
      [
        "Simplify 2.5 kg : 750 g",
        "10 : 3"
      ],
      [
        "What is inverse proportion?",
        "One quantity goes up as the other goes down (product stays the same)."
      ],
      [
        "Ratio 2 : 5: what fraction is the first part?",
        "2/7"
      ],
      [
        "How do you find a best buy?",
        "Compare the price of the same amount."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Simplify 18 : 24. (b) Simplify 250 g : 1 kg. (c) Share Rs 1 200 in the ratio 1 : 5. (d) 6 eggs cost Rs 54. How much do 10 eggs cost?",
        "outline": "(a) 3 : 4 (b) 250 : 1 000 = 1 : 4 (c) 6 parts, Rs 200 each: Rs 200 and Rs 1 000 (d) 1 egg = Rs 9; 10 eggs = Rs 90. One mark each, plus one for working in (c)."
      },
      {
        "prompt": "Concrete is made by mixing cement, sand and gravel in the ratio 1 : 2 : 4. (a) How much of each is needed for 350 kg of concrete? (b) A builder has 60 kg of sand. How much gravel should he use, and how much concrete will he make? (c) 3 workers take 8 hours to lay the concrete for a path. How long would 4 workers take at the same rate?",
        "outline": "(a) 7 parts; 350 ÷ 7 = 50 kg per part: cement 50 kg, sand 100 kg, gravel 200 kg (3). (b) 2 parts = 60 kg, 1 part = 30 kg: gravel 4 × 30 = 120 kg; concrete 7 × 30 = 210 kg (2). (c) 3 × 8 = 24 worker-hours; 24 ÷ 4 = 6 hours (2). Recognises (c) as inverse proportion."
      }
    ]
  },
  {
    "id": "sequences-g7",
    "grade": 7,
    "title": "Number patterns and sequences",
    "summary": "Spotting the rule in a pattern, continuing it, and finding the nth term of a linear sequence.",
    "sections": [
      {
        "title": "Term-to-term rules",
        "body": "A **sequence** is a list of numbers that follows a rule. Each number is a **term**.\n\nThe **term-to-term rule** tells you how to get from one term to the next.\n\n- 3, 7, 11, 15 … → **add 4** → next term 19\n- 40, 34, 28, 22 … → **subtract 6** → next term 16\n- 2, 6, 18, 54 … → **multiply by 3** → next term 162\n\nSome special sequences to know:\n- **Square numbers:** 1, 4, 9, 16, 25 … (the gaps go up by 2 each time: 3, 5, 7, 9)\n- **Triangular numbers:** 1, 3, 6, 10, 15 … (add 2, then 3, then 4 …)\n\nWhen the gap is always the same, the sequence is **linear** (also called arithmetic). Linear sequences make straight lines when drawn on a graph."
      },
      {
        "title": "The nth term of a linear sequence",
        "body": "The **nth term** is a formula that gives any term from its position *n*.\n\n**Example:** 5, 8, 11, 14 …\n1. The common difference is **3**, so the formula starts **3n**.\n2. 3n gives 3, 6, 9, 12. Each real term is **2 more**.\n3. nth term = **3n + 2**.\n\nCheck: n = 4 → 3 × 4 + 2 = 14 ✓\n\n**Using the nth term:**\n- The 10th term of 4n − 1 is 4 × 10 − 1 = **39**.\n- Is 50 in the sequence 3n + 2? Solve 3n + 2 = 50 → 3n = 48 → n = 16. A whole number, so **yes, it is the 16th term**.\n- Is 60 in 3n + 2? 3n = 58 → n = 19.33…, not a whole number, so **no**.\n\n**Patterns of shapes:** count the matchsticks or tiles in each picture, write the numbers as a sequence, then find the rule."
      },
      {
        "title": "Other sequences to recognise",
        "body": "**Decreasing linear sequences** have a **negative** common difference.\n- 20, 17, 14, 11 … → difference −3, so the formula starts **−3n**.\n- −3n gives −3, −6, −9 … Each term is 23 more, so nth term = **23 − 3n**.\n- Check n = 2: 23 − 6 = 17 ✓\n\n**Geometric sequences** multiply by the same number each time.\n- 1, 4, 16, 64 … (× 4)\n- 80, 40, 20, 10 … (× ½, or ÷ 2)\n\n**Fibonacci-type sequences:** add the two previous terms.\n- 1, 1, 2, 3, 5, 8, 13, 21 … The Fibonacci numbers appear in nature, for example in the spirals of pineapples and sunflower heads.\n\n**Sequences from a formula:** put n = 1, 2, 3 … into the nth term.\n- 5n − 3 → 2, 7, 12, 17 …\n- n² + 1 → 2, 5, 10, 17 …\n\n**How to tell which type:**\n\n| Look at | If… | Type |\n|---|---|---|\n| differences | all the same | linear |\n| ratios (÷) | all the same | geometric |\n| differences | go up by 2 | linked to square numbers |"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Find the nth term of 7, 11, 15, 19 …\n1. Difference = 4 → 4n\n2. 4n gives 4, 8, 12, 16; each term is 3 more\n3. nth term = **4n + 3**. Check n = 3: 12 + 3 = 15 ✓\n\n**Example 2:** Find the 50th term of 4n + 3. 4 × 50 + 3 = **203**.\n\n**Example 3:** How many terms of 7n + 1 are less than 50?\n- 7n + 1 < 50 → 7n < 49 → n < 7\n- So n = 1 to 6: **6 terms** (8, 15, 22, 29, 36, 43).\n\n**Example 4 (pattern):** Pattern 1 has 5 tiles, pattern 2 has 8, pattern 3 has 11.\n- Difference 3 → 3n; 3n gives 3, 6, 9, so add 2: **3n + 2**\n- Pattern 10: 3 × 10 + 2 = **32 tiles**\n- Which pattern uses 62 tiles? 3n + 2 = 62 → 3n = 60 → **n = 20**\n\n**Example 5:** What is the first negative term of 30, 26, 22 …?\n- nth term = 34 − 4n. We need 34 − 4n < 0, so 4n > 34, n > 8.5\n- n = 9: 34 − 36 = **−2**"
      },
      {
        "title": "Common mistakes",
        "body": "- **Writing n + 3 for a difference of 3.** The difference goes **in front of n**: 3n + something.\n- **Forgetting to adjust.** After writing 3n, compare with the real terms and add or subtract the gap.\n- **Not checking the formula.** Always test it on the first two or three terms.\n- **Using the term-to-term rule to find a far term.** Use the **nth term** for the 100th term, not 100 additions.\n- **Accepting a fraction for n.** If solving gives n = 19.3, the number is **not** in the sequence.\n- **Mixing up position and term.** n is the **position**; the term is the **value**."
      }
    ],
    "facts": [
      {
        "name": "Sequence",
        "note": "An ordered list of numbers that follows a rule; each number is a term."
      },
      {
        "name": "Linear sequence",
        "note": "The difference between terms is always the same (the common difference)."
      },
      {
        "name": "nth term",
        "note": "For a linear sequence: (common difference) × n + (first term − common difference)."
      },
      {
        "name": "Is a number in the sequence?",
        "note": "Set the nth term equal to the number and solve; it is a term only if n is a whole number."
      },
      {
        "name": "Geometric sequence",
        "note": "Each term is multiplied by the same number, e.g. 1, 4, 16, 64 (× 4)."
      },
      {
        "name": "Fibonacci sequence",
        "note": "Each term is the sum of the two before: 1, 1, 2, 3, 5, 8, 13 …"
      }
    ],
    "quiz": [
      {
        "q": "What is the next term of 3, 7, 11, 15, …?",
        "options": [
          "18",
          "20",
          "21",
          "19"
        ],
        "answer": 3,
        "why": "The rule is add 4: 15 + 4 = 19."
      },
      {
        "q": "What is the nth term of 5, 8, 11, 14, …?",
        "options": [
          "3n + 2",
          "5n + 3",
          "n + 3",
          "3n + 5"
        ],
        "answer": 0,
        "why": "The difference is 3, and 3n + 2 gives 5 when n = 1."
      },
      {
        "q": "What is the 10th term of the sequence 4n − 1?",
        "options": [
          "41",
          "39",
          "36",
          "40"
        ],
        "answer": 1,
        "why": "4 × 10 − 1 = 39."
      },
      {
        "q": "Which number is in the sequence 3n + 2?",
        "options": [
          "60",
          "45",
          "50",
          "31"
        ],
        "answer": 2,
        "why": "3n + 2 = 50 gives n = 16, a whole number. The others give n that is not whole."
      },
      {
        "q": "What is the nth term of 20, 17, 14, 11, …?",
        "options": [
          "23 − 3n",
          "3n + 17",
          "20 − 3n",
          "17 + 3n"
        ],
        "answer": 0,
        "why": "Difference −3 gives −3n; adding 23 gives 20, 17, 14 …"
      },
      {
        "q": "What is the next term of 1, 1, 2, 3, 5, 8, …?",
        "options": [
          "11",
          "13",
          "16",
          "10"
        ],
        "answer": 1,
        "why": "Add the two previous terms: 5 + 8 = 13."
      },
      {
        "q": "What is the first term of the sequence 5n − 3?",
        "options": [
          "5",
          "−3",
          "2",
          "8"
        ],
        "answer": 2,
        "why": "n = 1: 5 × 1 − 3 = 2."
      },
      {
        "q": "What is the term-to-term rule of 1, 4, 16, 64, …?",
        "options": [
          "Add 3",
          "Add 12",
          "Multiply by 3",
          "Multiply by 4"
        ],
        "answer": 3,
        "why": "Each term is 4 times the one before."
      },
      {
        "q": "How many terms of the sequence 7n + 1 are less than 50?",
        "options": [
          "6",
          "7",
          "8",
          "50"
        ],
        "answer": 0,
        "why": "7n + 1 < 50 gives n < 7, so n = 1 to 6."
      },
      {
        "q": "What is the nth term of 6, 11, 16, 21, …?",
        "options": [
          "n + 5",
          "5n + 1",
          "6n",
          "5n + 6"
        ],
        "answer": 1,
        "why": "Difference 5 gives 5n; 5n + 1 gives 6, 11, 16."
      }
    ],
    "written": {
      "prompt": "Zoé makes a row of squares with matchsticks. 1 square uses 4 matches, 2 squares use 7, and 3 squares use 10. (a) Find a formula for the number of matches needed for n squares. (b) How many matches are needed for 20 squares? (c) What is the longest row she can make with 100 matches?",
      "outline": "(a) The difference is 3, and 3n + 1 gives 4, 7, 10, so matches = 3n + 1. (b) 3 × 20 + 1 = 61 matches. (c) 3n + 1 = 100 → 3n = 99 → n = 33 squares (exactly 100 matches). Formula checked against the given terms."
    },
    "cards": [
      [
        "What is the common difference of 7, 12, 17, 22?",
        "5."
      ],
      [
        "nth term of 2, 4, 6, 8?",
        "2n."
      ],
      [
        "First four triangular numbers?",
        "1, 3, 6, 10."
      ],
      [
        "nth term of 20, 17, 14, 11?",
        "23 − 3n"
      ],
      [
        "What is a geometric sequence?",
        "Each term is multiplied by the same number."
      ],
      [
        "Next Fibonacci number after 13, 21?",
        "34"
      ],
      [
        "Is 40 in the sequence 3n + 2?",
        "No: 3n = 38 gives n = 12.67, not whole."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Write the next two terms of 4, 9, 14, 19, … (b) Write the next two terms of 50, 46, 42, … (c) Find the nth term of 4, 9, 14, 19, … (d) Use it to find the 20th term.",
        "outline": "(a) 24, 29 (b) 38, 34 (c) 5n − 1 (d) 5 × 20 − 1 = 99. One mark each, plus one for checking the formula in (c)."
      },
      {
        "prompt": "Tiles are laid in patterns. Pattern 1 uses 5 tiles, pattern 2 uses 8 tiles and pattern 3 uses 11 tiles. (a) Find a formula for the number of tiles in pattern n. (b) How many tiles are in pattern 10? (c) Which pattern uses 62 tiles? (d) Can any pattern use exactly 100 tiles? Explain. (e) A different sequence goes 30, 26, 22, … Find its first negative term.",
        "outline": "(a) 3n + 2 (2). (b) 32 (1). (c) 3n + 2 = 62 → n = 20 (1). (d) 3n + 2 = 100 → 3n = 98 → n = 32.67, not a whole number, so no (2). (e) nth term 34 − 4n; 34 − 4n < 0 → n > 8.5 → n = 9, term −2 (2)."
      }
    ]
  },
  {
    "id": "angles-lines",
    "grade": 7,
    "title": "Angles and parallel lines",
    "summary": "Using angle facts on straight lines, around a point and between parallel lines to find missing angles.",
    "sections": [
      {
        "title": "Basic angle facts",
        "body": "**Types of angle:** acute (less than 90°), right (90°), obtuse (between 90° and 180°), reflex (between 180° and 360°).\n\n**Four facts to use every time:**\n- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles (made where two lines cross) are **equal**.\n- Angles in a **triangle** add up to **180°**.\n\n**Example:** two angles on a straight line are 115° and *x*. Then *x* = 180° − 115° = **65°**.\n\n**Example:** three angles around a point are 90°, 140° and *y*. Then *y* = 360° − 90° − 140° = **130°**.\n\nAlways give a **reason** when you find an angle, e.g. *“angles on a straight line add up to 180°”*. In exams, reasons earn marks."
      },
      {
        "title": "Parallel lines",
        "body": "**Parallel lines** never meet (marked with arrows). A line that crosses them is a **transversal**. It makes three pairs of special angles:\n\n| Name | Shape to look for | Rule |\n|---|---|---|\n| **Corresponding** | F shape | equal |\n| **Alternate** | Z shape | equal |\n| **Co-interior** (allied) | C or U shape | add up to 180° |\n\n**Worked example:** a transversal crosses two parallel lines. One angle is 72°.\n- Its corresponding angle is **72°** (corresponding angles are equal).\n- Its alternate angle is **72°** (alternate angles are equal).\n- Its co-interior angle is 180° − 72° = **108°** (co-interior angles add up to 180°).\n\nThink of the railway lines of the Metro Express: the two rails are parallel, and a straight road crossing them makes these same angle pairs."
      },
      {
        "title": "Angles in triangles and quadrilaterals",
        "body": "**Special triangles:**\n\n| Triangle | Sides | Angles |\n|---|---|---|\n| **Equilateral** | all 3 equal | all 60° |\n| **Isosceles** | 2 equal | the 2 **base angles** (opposite the equal sides) are equal |\n| **Scalene** | all different | all different |\n| **Right-angled** | – | one angle is 90° |\n\n*Isosceles example:* the top angle is 40°. The two base angles share 180° − 40° = 140°, so each is **70°**.\n\n**Exterior angle of a triangle:** if you extend one side, the outside angle equals the **sum of the two interior opposite angles**. If the inside angles are 50° and 65°, the exterior angle at the third corner is 50° + 65° = **115°**. (Why? The third inside angle is 65°, and 180° − 65° = 115°.)\n\n**Quadrilaterals:** any four-sided shape can be cut into **two triangles** by a diagonal, so its angles add up to 2 × 180° = **360°**.\n\n*Example:* three angles are 90°, 85° and 110°. The fourth is 360° − 285° = **75°**.\n\n**Angles and algebra:** two angles on a straight line are 2x and 3x. Then 2x + 3x = 180, so 5x = 180 and **x = 36°**. The angles are 72° and 108°."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** In triangle ABC, angle A = 52° and angle B = 73°. Find angle C.\n- C = 180° − 52° − 73° = **55°** (angles in a triangle add to 180°)\n\n**Example 2:** Lines AB and CD are parallel, with A and C on the left. A transversal crosses AB at P and CD at Q. Angle BPQ = 58°.\n- Angle PQC = **58°** (alternate angles are equal: Z shape)\n- Angle PQD = 180° − 58° = **122°** (angles on a straight line)\n- Check: angle BPQ + angle PQD = 58° + 122° = 180° (co-interior angles) ✓\n\n**Example 3:** Two co-interior angles are (2x + 10)° and (x + 20)°.\n- 2x + 10 + x + 20 = 180 → 3x + 30 = 180 → 3x = 150 → **x = 50**\n- Angles: 110° and 70° (check: 180° ✓)\n\n**Example 4:** An isosceles triangle has a base angle of 35°. The other base angle is also 35°, so the top angle is 180° − 70° = **110°**.\n\n**How to write it:** *Angle x = 55° because angles in a triangle add up to 180°.* One line of working, one reason."
      },
      {
        "title": "Common mistakes",
        "body": "- **Measuring instead of calculating.** Diagrams are often *not drawn to scale*; use angle facts.\n- **Giving no reason.** Write the rule in words; short forms such as *alt. angles* are fine, but *Z angles* or *F angles* may lose marks.\n- **Mixing up alternate and co-interior.** Alternate (Z) are **equal**; co-interior (C) **add to 180°**.\n- **Using parallel-line rules when the lines are not parallel.** Look for the **arrows**.\n- **Picking the wrong base angles.** In an isosceles triangle, the equal angles are **opposite the equal sides**.\n- **Forgetting the last step in algebra.** After finding x, work out **each angle** if the question asks for them."
      }
    ],
    "facts": [
      {
        "name": "Straight line and point",
        "note": "Angles on a straight line add to 180°; angles around a point add to 360°."
      },
      {
        "name": "Vertically opposite angles",
        "note": "Where two straight lines cross, opposite angles are equal."
      },
      {
        "name": "Parallel lines",
        "note": "Corresponding angles are equal (F), alternate angles are equal (Z), co-interior angles add to 180° (C)."
      },
      {
        "name": "Triangle",
        "note": "The three angles of a triangle add up to 180°."
      },
      {
        "name": "Special triangles",
        "note": "Equilateral: all angles 60°. Isosceles: two equal base angles opposite the equal sides."
      },
      {
        "name": "Exterior angle",
        "note": "The exterior angle of a triangle equals the sum of the two interior opposite angles."
      },
      {
        "name": "Quadrilateral",
        "note": "The angles of any quadrilateral add up to 360°."
      }
    ],
    "quiz": [
      {
        "q": "Two angles on a straight line are 115° and x. What is x?",
        "options": [
          "65°",
          "75°",
          "245°",
          "115°"
        ],
        "answer": 0,
        "why": "Angles on a straight line add to 180°: 180 − 115 = 65°."
      },
      {
        "q": "Two parallel lines are crossed by a transversal. One co-interior angle is 72°. What is the other?",
        "options": [
          "72°",
          "18°",
          "108°",
          "288°"
        ],
        "answer": 2,
        "why": "Co-interior angles add up to 180°: 180 − 72 = 108°."
      },
      {
        "q": "Which pair of angles is equal and makes a Z shape?",
        "options": [
          "Co-interior",
          "Corresponding",
          "Angles on a line",
          "Alternate"
        ],
        "answer": 3,
        "why": "Alternate angles sit inside a Z shape and are equal."
      },
      {
        "q": "A triangle has angles 47° and 68°. What is the third angle?",
        "options": [
          "75°",
          "65°",
          "115°",
          "55°"
        ],
        "answer": 1,
        "why": "180 − 47 − 68 = 65°."
      },
      {
        "q": "An isosceles triangle has a top angle of 40°. What is each base angle?",
        "options": [
          "40°",
          "140°",
          "100°",
          "70°"
        ],
        "answer": 3,
        "why": "(180° − 40°) ÷ 2 = 70°."
      },
      {
        "q": "Three angles of a quadrilateral are 90°, 85° and 110°. What is the fourth?",
        "options": [
          "95°",
          "85°",
          "75°",
          "65°"
        ],
        "answer": 2,
        "why": "360° − 285° = 75°."
      },
      {
        "q": "Two interior angles of a triangle are 50° and 65°. What is the exterior angle at the third corner?",
        "options": [
          "65°",
          "115°",
          "130°",
          "50°"
        ],
        "answer": 1,
        "why": "The exterior angle equals the sum of the two interior opposite angles: 50° + 65° = 115°."
      },
      {
        "q": "What is each angle of an equilateral triangle?",
        "options": [
          "60°",
          "90°",
          "45°",
          "180°"
        ],
        "answer": 0,
        "why": "180° ÷ 3 = 60°."
      },
      {
        "q": "Which of these is a reflex angle?",
        "options": [
          "95°",
          "180°",
          "170°",
          "210°"
        ],
        "answer": 3,
        "why": "A reflex angle is between 180° and 360°."
      },
      {
        "q": "Two angles on a straight line are 2x and 3x. What is x?",
        "options": [
          "30°",
          "45°",
          "36°",
          "60°"
        ],
        "answer": 2,
        "why": "5x = 180°, so x = 36°."
      }
    ],
    "written": {
      "prompt": "Two straight lines cross. One of the four angles formed is 38°. (a) Find the other three angles, giving a reason for each. (b) Explain why the four angles add up to 360°.",
      "outline": "(a) The vertically opposite angle is 38° (vertically opposite angles are equal). Each of the other two is 180° − 38° = 142° (angles on a straight line add to 180°). (b) The four angles are around a point, so they add to 360°: 38 + 142 + 38 + 142 = 360. Reasons given in words."
    },
    "cards": [
      [
        "Corresponding angles: equal or add to 180°?",
        "Equal (F shape)."
      ],
      [
        "Co-interior angles add up to…?",
        "180° (C shape)."
      ],
      [
        "Angles around a point add up to…?",
        "360°."
      ],
      [
        "What is a transversal?",
        "A line that crosses two or more other lines."
      ],
      [
        "Angles in a quadrilateral add up to…?",
        "360°"
      ],
      [
        "Exterior angle of a triangle equals…?",
        "The sum of the two interior opposite angles."
      ],
      [
        "Base angles of an isosceles triangle?",
        "Equal (opposite the equal sides)."
      ],
      [
        "Alternate angles: shape and rule?",
        "Z shape; equal."
      ]
    ],
    "practice": [
      {
        "prompt": "Find the missing angle and give a reason: (a) a triangle has angles 52° and 73°; (b) two angles on a straight line are x and 87°; (c) the alternate angle to 64° between parallel lines; (d) the top angle of an isosceles triangle with base angles of 35°.",
        "outline": "(a) 55°, angles in a triangle add to 180° (b) 93°, angles on a straight line add to 180° (c) 64°, alternate angles are equal (d) 110°, angles in a triangle add to 180° with equal base angles. One mark for each angle, one for each reason."
      },
      {
        "prompt": "Lines AB and CD are parallel, with A and C on the left. A transversal crosses AB at P and CD at Q. Angle BPQ = 58°. (a) Find angle PQC. (b) Find angle PQD. (c) Find angle APQ. Give reasons. (d) Two other co-interior angles are (2x + 10)° and (x + 20)°. Find x and both angles.",
        "outline": "(a) 58°, alternate angles (2). (b) 122°, angles on a straight line or co-interior (2). (c) 122°, angles on a straight line at P (2). (d) 3x + 30 = 180, x = 50; angles 110° and 70° (3)."
      }
    ]
  },
  {
    "id": "constructions",
    "grade": 7,
    "title": "Constructing triangles with ruler and compasses",
    "summary": "Drawing accurate triangles from given sides and angles, and constructing perpendicular and angle bisectors.",
    "sections": [
      {
        "title": "Constructing triangles",
        "body": "You need a **sharp pencil**, a **ruler**, a pair of **compasses** and a **protractor**. Leave construction arcs showing: they prove your method.\n\n**Three sides (SSS)** – triangle with sides 7 cm, 6 cm and 5 cm:\n1. Draw the base AB = 7 cm.\n2. Open the compasses to 6 cm, put the point on A and draw an arc above the line.\n3. Open them to 5 cm, put the point on B and draw an arc that crosses the first.\n4. Call the crossing point C. Join AC and BC.\n\n**Two sides and the angle between (SAS):** draw one side, measure the angle with a protractor at one end, draw the second side along that line, then join the ends.\n\n**Two angles and the side between (ASA):** draw the side, measure an angle at each end, and extend the lines until they meet.\n\n**Can it be drawn?** The two shorter sides must add up to **more** than the longest side. 3 cm, 4 cm and 8 cm cannot make a triangle, because 3 + 4 = 7 < 8."
      },
      {
        "title": "Bisectors",
        "body": "**Perpendicular bisector of a line AB** (cuts it in half at 90°):\n1. Open the compasses to more than half of AB.\n2. With the point on A, draw arcs above and below the line.\n3. Keep the same radius; repeat from B.\n4. Join the two crossing points with a straight line.\n\nEvery point on the perpendicular bisector is the **same distance from A and from B**.\n\n**Angle bisector** (cuts an angle in half):\n1. With the point on the vertex, draw an arc crossing both arms.\n2. From each crossing point, draw arcs (same radius) that meet inside the angle.\n3. Join the vertex to where these arcs meet.\n\nEvery point on the angle bisector is the **same distance from both arms**.\n\n**Accuracy:** lengths should be within **1 mm** and angles within **1°**. Check by measuring your finished drawing."
      },
      {
        "title": "Constructing special angles and perpendiculars",
        "body": "With **only a ruler and compasses** you can make some angles exactly, without a protractor.\n\n**60°:** draw a line and mark a point A on it. With the compass point on A, draw an arc crossing the line at B. Keep the **same radius**, put the point on B and draw an arc crossing the first arc at C. Join AC. Angle CAB = **60°** (triangle ABC is equilateral).\n\n**30°:** construct 60°, then **bisect** it.\n\n**90°:** construct the perpendicular bisector of a line, or bisect a straight angle (180°).\n\n**45°:** construct 90°, then bisect it.\n\n**120°:** construct two 60° angles next to each other.\n\n**Perpendicular from a point P to a line:**\n1. With the point on P, draw an arc that cuts the line twice, at A and B.\n2. From A and from B, with the same radius, draw arcs that cross on the other side of the line.\n3. Join P to the crossing point. This line meets the line at 90° and gives the **shortest distance** from P to the line.\n\n**Scale drawings:** a plan of a room or garden is drawn to a **scale**, e.g. 1 cm : 2 m. A 9 m wall is drawn as 9 ÷ 2 = **4.5 cm**. Measure the drawing and multiply back to find real lengths."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (SAS):** Construct triangle ABC with AB = 6 cm, angle A = 50° and AC = 5 cm.\n1. Draw AB = 6 cm.\n2. At A, measure 50° with a protractor and draw a faint line.\n3. Measure 5 cm along it and mark C.\n4. Join BC. Measuring, **BC ≈ 4.7 cm**.\n\n**Example 2 (ASA with constructed angles):** PQ = 7 cm, angle P = 60°, angle Q = 45°.\n1. Draw PQ = 7 cm.\n2. Construct 60° at P (equilateral-triangle arcs).\n3. Construct 90° at Q, then bisect it for 45°.\n4. Extend the lines to meet at R.\n5. Angle R = 180° − 60° − 45° = **75°**. Measuring gives **PR ≈ 5.1 cm** and **QR ≈ 6.3 cm**.\n\n**Example 3 (scale drawing):** A rectangular classroom is 8 m by 6 m. Using 1 cm : 1 m, draw an 8 cm by 6 cm rectangle. The diagonal measures **10 cm**, so the real diagonal is **10 m**.\n\n**Example 4 (can it be drawn?):** Sides 4 cm, 4 cm and 9 cm: 4 + 4 = 8 < 9, so **no triangle**. Sides 5, 6, 10: 5 + 6 = 11 > 10, so **yes**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Changing the compass radius halfway.** For bisectors and 60°, keep the **same radius** for each pair of arcs.\n- **Rubbing out the arcs.** Arcs are your **evidence**: leave them.\n- **Reading the wrong scale on the protractor.** Start from the 0 that lies **on your line**.\n- **A blunt pencil.** Thick lines make 2–3 mm errors.\n- **Putting the angle in the wrong place in SAS.** The given angle must be **between** the two given sides.\n- **Forgetting to label.** Label all vertices and given lengths and angles."
      }
    ],
    "facts": [
      {
        "name": "SSS construction",
        "note": "Draw one side, then use compass arcs with the other two lengths from each end; the arcs meet at the third corner."
      },
      {
        "name": "Triangle inequality",
        "note": "The two shorter sides together must be longer than the longest side, or no triangle can be drawn."
      },
      {
        "name": "Perpendicular bisector",
        "note": "Cuts a line in half at right angles; every point on it is equally far from both ends."
      },
      {
        "name": "Angle bisector",
        "note": "Cuts an angle into two equal angles; every point on it is equally far from both arms."
      },
      {
        "name": "Constructing 60°",
        "note": "Arcs of the same radius from both ends of a line make an equilateral triangle, so each angle is 60°."
      },
      {
        "name": "Special angles",
        "note": "Bisect 60° for 30°; bisect 90° for 45°; two 60° angles make 120°."
      },
      {
        "name": "Scale drawing",
        "note": "Real length = drawing length × scale; e.g. 4.5 cm at 1 cm : 2 m is 9 m."
      }
    ],
    "quiz": [
      {
        "q": "Which set of lengths can NOT make a triangle?",
        "options": [
          "5 cm, 6 cm, 7 cm",
          "4 cm, 4 cm, 4 cm",
          "3 cm, 4 cm, 8 cm",
          "6 cm, 8 cm, 10 cm"
        ],
        "answer": 2,
        "why": "3 + 4 = 7, which is less than 8, so the two short sides cannot meet."
      },
      {
        "q": "Which tool do you use to draw arcs of a set length?",
        "options": [
          "Compasses",
          "Protractor",
          "Set square",
          "Ruler only"
        ],
        "answer": 0,
        "why": "Compasses keep a fixed radius, so the arc is the same distance from the point."
      },
      {
        "q": "A perpendicular bisector meets the line at what angle?",
        "options": [
          "45°",
          "180°",
          "60°",
          "90°"
        ],
        "answer": 3,
        "why": "Perpendicular means at right angles: 90°."
      },
      {
        "q": "An angle of 84° is bisected. What is each half?",
        "options": [
          "168°",
          "42°",
          "48°",
          "96°"
        ],
        "answer": 1,
        "why": "Bisecting cuts it into two equal parts: 84 ÷ 2 = 42°."
      },
      {
        "q": "Which angle is made by drawing an equilateral triangle with compasses?",
        "options": [
          "45°",
          "60°",
          "90°",
          "120°"
        ],
        "answer": 1,
        "why": "Every angle of an equilateral triangle is 60°."
      },
      {
        "q": "Bisecting a 60° angle gives…",
        "options": [
          "30°",
          "120°",
          "15°",
          "20°"
        ],
        "answer": 0,
        "why": "Half of 60° is 30°."
      },
      {
        "q": "How can you construct a 45° angle?",
        "options": [
          "Bisect 60°",
          "Bisect 30°",
          "Double 30°",
          "Bisect a 90° angle"
        ],
        "answer": 3,
        "why": "Half of 90° is 45°."
      },
      {
        "q": "In an SAS construction, where is the given angle?",
        "options": [
          "Anywhere",
          "Opposite the longest side",
          "Between the two given sides",
          "Always at the top"
        ],
        "answer": 2,
        "why": "SAS means side, included angle, side."
      },
      {
        "q": "Which set of lengths can make a triangle?",
        "options": [
          "2 cm, 3 cm, 6 cm",
          "5 cm, 6 cm, 10 cm",
          "1 cm, 2 cm, 3 cm",
          "4 cm, 4 cm, 9 cm"
        ],
        "answer": 1,
        "why": "5 + 6 = 11 is more than 10; the others fail the triangle inequality."
      },
      {
        "q": "A plan uses the scale 1 cm : 2 m. How long is a 9 m wall on the plan?",
        "options": [
          "4.5 cm",
          "18 cm",
          "9 cm",
          "2 cm"
        ],
        "answer": 0,
        "why": "9 ÷ 2 = 4.5 cm."
      }
    ],
    "written": {
      "prompt": "Describe, step by step, how to construct triangle PQR with PQ = 8 cm, PR = 6 cm and QR = 5 cm using a ruler and compasses. Then explain why a triangle with sides 8 cm, 2 cm and 5 cm cannot be drawn.",
      "outline": "Draw PQ = 8 cm with a ruler. Set the compasses to 6 cm, point on P, draw an arc. Set them to 5 cm, point on Q, draw an arc crossing the first. Label the crossing R and join PR and QR. Leave arcs showing. Second part: 2 + 5 = 7, which is less than 8, so the arcs would not meet."
    },
    "cards": [
      [
        "What does SSS mean?",
        "Three sides are given."
      ],
      [
        "Should you rub out construction arcs?",
        "No: leave them to show your method."
      ],
      [
        "Points on a perpendicular bisector are…?",
        "The same distance from both ends of the line."
      ],
      [
        "How do you construct 30°?",
        "Construct 60°, then bisect it."
      ],
      [
        "What does SAS mean?",
        "Two sides and the angle between them."
      ],
      [
        "Shortest distance from a point to a line?",
        "Along the perpendicular from the point."
      ],
      [
        "Scale 1 cm : 5 m. 3 cm on the plan is…?",
        "15 m"
      ]
    ],
    "practice": [
      {
        "prompt": "Construct triangle ABC with AB = 6 cm, angle A = 50° and AC = 5 cm. Measure and write down the length of BC and the size of angle B.",
        "outline": "Accurate drawing: AB = 6 cm (±1 mm), angle A = 50° (±1°), AC = 5 cm. BC ≈ 4.7 cm (accept 4.6–4.8). Angle B ≈ 54° (accept 53°–55°). 2 marks for the drawing, 1 for BC, 1 for angle B."
      },
      {
        "prompt": "Using only a ruler and compasses, construct triangle PQR with PQ = 7 cm, angle QPR = 60° and angle PQR = 45°. Leave all arcs. (a) Calculate angle PRQ. (b) Measure PR and QR. (c) Construct the perpendicular bisector of PQ and mark the point M where it meets PQ. How long is PM?",
        "outline": "60° constructed with equal-radius arcs (2); 45° by constructing 90° and bisecting (2); lines meet at R (1). (a) 180 − 60 − 45 = 75° (1). (b) PR ≈ 5.1 cm, QR ≈ 6.3 cm (accept ±1 mm) (2). (c) Correct bisector arcs, PM = 3.5 cm (2)."
      }
    ]
  },
  {
    "id": "perimeter-area-g7",
    "grade": 7,
    "title": "Area of triangles, parallelograms and circles",
    "summary": "Using formulas to find the area of triangles and parallelograms, and the circumference and area of circles.",
    "sections": [
      {
        "title": "Triangles and parallelograms",
        "body": "The **height** is always measured at **right angles (90°)** to the base, not along a sloping side.\n\n| Shape | Area formula |\n|---|---|\n| Rectangle | length × width |\n| Parallelogram | base × height |\n| Triangle | ½ × base × height |\n| Trapezium | ½ × (a + b) × height |\n\n**Why ½ for a triangle?** Two identical triangles fit together to make a parallelogram.\n\n**Examples:**\n- Triangle, base 10 cm, height 6 cm: ½ × 10 × 6 = **30 cm²**\n- Parallelogram, base 8 m, height 5 m: 8 × 5 = **40 m²**\n- Trapezium, parallel sides 6 cm and 10 cm, height 4 cm: ½ × 16 × 4 = **32 cm²**\n\n**Units:** area is in **square units** (cm², m²). Perimeter is a length (cm, m). Make sure all lengths use the same unit before you multiply."
      },
      {
        "title": "Circles",
        "body": "Parts of a circle: the **radius** (r) goes from the centre to the edge; the **diameter** (d) goes right across through the centre, so **d = 2r**. The **circumference** is the distance round the edge.\n\n**π (pi)** is about **3.14** or **22/7**.\n\n| Find | Formula |\n|---|---|\n| Circumference | C = πd = 2πr |\n| Area | A = πr² |\n\n**Example (π = 22/7):** a round table top has radius 7 dm.\n- Circumference = 2 × 22/7 × 7 = **44 dm**\n- Area = 22/7 × 7 × 7 = **154 dm²**\n\n**Example (π = 3.14):** a lawn is 12 m by 8 m with a circular pond of radius 2 m.\n- Lawn: 12 × 8 = 96 m²; pond: 3.14 × 2² = 12.56 m²\n- Grass left: 96 − 12.56 = **83.44 m²**\n\n**Common mistake:** r² means r × r, not 2 × r."
      },
      {
        "title": "Compound shapes, semicircles and units",
        "body": "**Compound shapes** are made of simpler shapes. Split them up, or find a big shape and **subtract** the missing part.\n\n*L-shape:* a 10 cm by 8 cm rectangle with a 4 cm by 3 cm corner cut out.\n- Area = 10 × 8 − 4 × 3 = 80 − 12 = **68 cm²**\n- Perimeter: the cut-out corner just moves two edges inwards, so the perimeter is still 2 × (10 + 8) = **36 cm**.\n\n**Semicircles and quarter circles:**\n- Area of a semicircle = ½πr²\n- Perimeter of a semicircle = ½ × 2πr **+ the diameter** (the straight edge)\n- A quarter circle: ¼πr² for area; ¼ × 2πr + 2r for perimeter\n\n**Working backwards:**\n- Triangle with area 24 cm² and base 8 cm: ½ × 8 × h = 24, so 4h = 24 and **h = 6 cm**.\n- Circle with circumference 44 cm (π = 22/7): d = 44 ÷ 22/7 = 44 × 7/22 = **14 cm**, so r = 7 cm.\n\n**Area units:** 1 m = 100 cm, but 1 m² = 100 × 100 = **10 000 cm²**. 1 cm² = 100 mm². 1 hectare = 10 000 m² (used for cane fields).\n\n**Wheels:** in one turn, a wheel travels **one circumference**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (trapezium):** parallel sides 5 cm and 9 cm, height 4 cm.\n- A = ½ × (5 + 9) × 4 = ½ × 14 × 4 = **28 cm²**\n\n**Example 2 (semicircle, π = 22/7):** radius 7 cm.\n- Area = ½ × 22/7 × 7 × 7 = ½ × 154 = **77 cm²**\n- Perimeter = ½ × 2 × 22/7 × 7 + 14 = 22 + 14 = **36 cm**\n\n**Example 3 (wheel):** a bicycle wheel has diameter 70 cm. How far does it go in 100 turns? (π = 22/7)\n- Circumference = 22/7 × 70 = 220 cm\n- 100 turns: 220 × 100 = 22 000 cm = **220 m**\n\n**Example 4 (garden, π = 22/7):** a rectangle 20 m by 14 m has a semicircle on each short end (diameter 14 m).\n- The two semicircles make one full circle of radius 7 m.\n- Perimeter = 20 + 20 + 22/7 × 14 = 40 + 44 = **84 m**\n- Area = 20 × 14 + 22/7 × 7² = 280 + 154 = **434 m²**\n\n**Example 5 (units):** 3.5 m² = 3.5 × 10 000 = **35 000 cm²**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using the slant side as the height.** The height must be **perpendicular** to the base.\n- **Mixing up radius and diameter.** If you are given the diameter, **halve it** before using πr².\n- **Forgetting the straight edge.** The perimeter of a semicircle includes the **diameter**.\n- **Converting area units by 100.** 1 m² = **10 000** cm², not 100 cm².\n- **Wrong units.** Area in cm² or m²; perimeter and circumference in cm or m.\n- **Rounding too early.** Keep full values (or use 22/7 exactly) until the last step."
      }
    ],
    "facts": [
      {
        "name": "Area of a triangle",
        "note": "½ × base × perpendicular height."
      },
      {
        "name": "Area of a parallelogram",
        "note": "base × perpendicular height."
      },
      {
        "name": "Circumference",
        "note": "C = πd = 2πr, with π ≈ 3.14 or 22/7."
      },
      {
        "name": "Area of a circle",
        "note": "A = πr²; r² means r × r."
      },
      {
        "name": "Area of a trapezium",
        "note": "½ × (sum of the parallel sides) × perpendicular height."
      },
      {
        "name": "Semicircle",
        "note": "Area ½πr²; perimeter πr + 2r (curved edge plus the diameter)."
      },
      {
        "name": "Area units",
        "note": "1 m² = 10 000 cm²; 1 cm² = 100 mm²; 1 hectare = 10 000 m²."
      }
    ],
    "quiz": [
      {
        "q": "A triangle has base 10 cm and height 6 cm. What is its area?",
        "options": [
          "60 cm²",
          "16 cm²",
          "32 cm²",
          "30 cm²"
        ],
        "answer": 3,
        "why": "½ × 10 × 6 = 30 cm²."
      },
      {
        "q": "A parallelogram has base 8 m and height 5 m. What is its area?",
        "options": [
          "40 m²",
          "20 m²",
          "26 m²",
          "13 m²"
        ],
        "answer": 0,
        "why": "Base × height = 8 × 5 = 40 m²."
      },
      {
        "q": "Using π = 22/7, what is the area of a circle with radius 7 cm?",
        "options": [
          "44 cm²",
          "154 cm²",
          "22 cm²",
          "308 cm²"
        ],
        "answer": 1,
        "why": "22/7 × 7 × 7 = 22 × 7 = 154 cm²."
      },
      {
        "q": "Using π = 22/7, what is the circumference of a circle with diameter 14 cm?",
        "options": [
          "154 cm",
          "88 cm",
          "44 cm",
          "22 cm"
        ],
        "answer": 2,
        "why": "C = πd = 22/7 × 14 = 44 cm."
      },
      {
        "q": "A trapezium has parallel sides 5 cm and 9 cm and height 4 cm. What is its area?",
        "options": [
          "36 cm²",
          "45 cm²",
          "28 cm²",
          "18 cm²"
        ],
        "answer": 2,
        "why": "½ × (5 + 9) × 4 = 28 cm²."
      },
      {
        "q": "How many cm² are there in 1 m²?",
        "options": [
          "100",
          "10 000",
          "1 000",
          "1 000 000"
        ],
        "answer": 1,
        "why": "1 m² = 100 cm × 100 cm = 10 000 cm²."
      },
      {
        "q": "A triangle has area 24 cm² and base 8 cm. What is its height?",
        "options": [
          "6 cm",
          "3 cm",
          "12 cm",
          "192 cm"
        ],
        "answer": 0,
        "why": "½ × 8 × h = 24 gives 4h = 24, so h = 6 cm."
      },
      {
        "q": "Using π = 22/7, what is the perimeter of a semicircle of radius 7 cm?",
        "options": [
          "22 cm",
          "44 cm",
          "29 cm",
          "36 cm"
        ],
        "answer": 3,
        "why": "Curved edge 22 cm plus diameter 14 cm = 36 cm."
      },
      {
        "q": "Using π = 22/7, a circle has circumference 88 cm. What is its radius?",
        "options": [
          "28 cm",
          "7 cm",
          "14 cm",
          "44 cm"
        ],
        "answer": 2,
        "why": "d = 88 × 7/22 = 28 cm, so r = 14 cm."
      },
      {
        "q": "Using π = 3.14, what is the area of a circle with diameter 10 cm?",
        "options": [
          "314 cm²",
          "78.5 cm²",
          "31.4 cm²",
          "15.7 cm²"
        ],
        "answer": 1,
        "why": "r = 5, so 3.14 × 25 = 78.5 cm²."
      }
    ],
    "written": {
      "prompt": "A rectangular lawn measures 12 m by 8 m. In the middle is a circular pond of radius 2 m. Using π = 3.14: (a) find the area of the lawn including the pond; (b) find the area of the pond; (c) find the area of grass; (d) grass seed costs Rs 50 per m². How much does seed for the grass cost?",
      "outline": "(a) 12 × 8 = 96 m². (b) 3.14 × 2 × 2 = 12.56 m². (c) 96 − 12.56 = 83.44 m². (d) 83.44 × 50 = Rs 4 172. Formulas written before numbers, units given."
    },
    "cards": [
      [
        "Area of a circle?",
        "πr²."
      ],
      [
        "Circumference of a circle?",
        "πd or 2πr."
      ],
      [
        "Diameter and radius?",
        "Diameter = 2 × radius."
      ],
      [
        "Area of a triangle?",
        "½ × base × height."
      ],
      [
        "Area of a trapezium?",
        "½ × (a + b) × h"
      ],
      [
        "Perimeter of a semicircle?",
        "πr + 2r (curved part plus diameter)"
      ],
      [
        "1 m² in cm²?",
        "10 000 cm²"
      ]
    ],
    "practice": [
      {
        "prompt": "Find the area of: (a) a parallelogram with base 12 cm and height 7 cm; (b) a triangle with base 15 cm and height 8 cm. (c) Using π = 22/7, find the circumference and area of a circle of radius 14 cm.",
        "outline": "(a) 12 × 7 = 84 cm² (b) ½ × 15 × 8 = 60 cm² (c) C = 2 × 22/7 × 14 = 88 cm; A = 22/7 × 14 × 14 = 616 cm². One mark each answer, one for units throughout."
      },
      {
        "prompt": "A garden is a rectangle 20 m long and 14 m wide, with a semicircle on each of the two short ends. Use π = 22/7. (a) Find the perimeter of the garden. (b) Find its area. (c) Turf costs Rs 120 per m². How much does it cost to cover the whole garden? (d) A wheel of diameter 70 cm is pushed once round the perimeter. About how many turns does it make?",
        "outline": "(a) Two semicircles = one circle of diameter 14: 22/7 × 14 = 44 m; perimeter = 20 + 20 + 44 = 84 m (2). (b) 20 × 14 + 22/7 × 7 × 7 = 280 + 154 = 434 m² (2). (c) 434 × 120 = Rs 52 080 (1). (d) Wheel circumference 22/7 × 70 = 220 cm = 2.2 m; 84 ÷ 2.2 ≈ 38.2, so about 38 turns (2)."
      }
    ]
  },
  {
    "id": "coordinates",
    "grade": 7,
    "title": "Coordinates and plotting",
    "summary": "Reading and plotting points in all four quadrants, and drawing simple straight-line graphs.",
    "sections": [
      {
        "title": "The four quadrants",
        "body": "A grid has a horizontal **x-axis** and a vertical **y-axis**. They cross at the **origin** (0, 0).\n\nA point is written **(x, y)**: go **across** first, then **up or down**. Remember: *along the corridor, then up the stairs*.\n\n| Quadrant | x | y | Example |\n|---|---|---|---|\n| First (top right) | + | + | (3, 4) |\n| Second (top left) | − | + | (−3, 4) |\n| Third (bottom left) | − | − | (−3, −4) |\n| Fourth (bottom right) | + | − | (3, −4) |\n\n- A point on the **x-axis** has y = 0, e.g. (5, 0).\n- A point on the **y-axis** has x = 0, e.g. (0, −2).\n\n**Midpoint** of two points: add the x's and halve, add the y's and halve. Midpoint of (2, 3) and (8, 7) is ((2 + 8)/2, (3 + 7)/2) = **(5, 5)**."
      },
      {
        "title": "Straight-line graphs",
        "body": "**Lines parallel to the axes:**\n- **x = 3** is a vertical line (every point has x = 3).\n- **y = −2** is a horizontal line (every point has y = −2).\n\n**Drawing y = 2x + 1:** make a table of values, plot the points and join them with a ruler.\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y = 2x + 1 | −1 | 1 | 3 | 5 | 7 |\n\nPlot (−1, −1), (0, 1), (1, 3), (2, 5), (3, 7). They lie on a straight line.\n\n**Checking:** if one point is not on the line with the others, recalculate it.\n\n**Does a point lie on the line?** Put its x into the equation. For (4, 9): 2 × 4 + 1 = 9 ✓, so (4, 9) is on y = 2x + 1. For (4, 10): 9 ≠ 10, so it is not."
      },
      {
        "title": "Shapes and moves on a grid",
        "body": "**Reflection** flips a shape over a mirror line.\n- Reflect in the **x-axis**: keep x, change the sign of y. (3, −2) → **(3, 2)**\n- Reflect in the **y-axis**: change the sign of x, keep y. (−5, 1) → **(5, 1)**\n\n**Translation** slides a shape without turning it. *3 right and 5 down*: add 3 to x and subtract 5 from y. (−1, 4) → **(2, −1)**\n\n**Lengths on a grid:** if two points have the **same x**, the distance is the difference of the y's. (2, −3) to (2, 5): 5 − (−3) = **8 units**. If they have the same y, subtract the x's.\n\n**Area of a shape on a grid:** for a right-angled triangle with corners (1, 1), (5, 1) and (1, 4):\n- base = 5 − 1 = 4, height = 4 − 1 = 3\n- area = ½ × 4 × 3 = **6 square units**\n\n**Real-life graphs:** a straight line through (0, 0) shows **direct proportion**. A **conversion graph** of rupees against euros, or a **distance–time graph** for a bus journey, can be read across and up just like coordinates. On a distance–time graph, a **flat** part means the bus has stopped."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Find the missing corner of rectangle PQRS with P(−2, 1), Q(4, 1), R(4, 5).\n- S has the same x as P and the same y as R: **S(−2, 5)**\n- Length PQ = 4 − (−2) = 6; width QR = 5 − 1 = 4; area = 6 × 4 = **24 square units**\n\n**Example 2:** Complete the table for y = 3x − 2 and say whether (2, 4) is on the line.\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y | −5 | −2 | 1 | 4 | 7 |\n\nWhen x = 2, y = 3 × 2 − 2 = 4, so **(2, 4) is on the line**.\n\n**Example 3:** Triangle A(1, 1), B(5, 1), C(1, 4) is reflected in the y-axis. Change the sign of each x: **A′(−1, 1), B′(−5, 1), C′(−1, 4)**.\n\n**Example 4:** Find M, the midpoint of (−4, 7) and (6, −1).\n- x: (−4 + 6) ÷ 2 = 1; y: (7 + (−1)) ÷ 2 = 3 → **M(1, 3)**\n\n**Example 5:** A point is 3 units left of the y-axis and 2 units below the x-axis: **(−3, −2)**, in the **third quadrant**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Writing (y, x).** Always **x first** (across), then y.\n- **Mixing up the axes.** The **x-axis** is horizontal; the **y-axis** is vertical.\n- **Thinking x = 3 is horizontal.** x = 3 is **vertical** (all points have x = 3).\n- **Changing the wrong sign in a reflection.** Reflecting in the x-axis changes **y**.\n- **Counting the starting square when finding lengths.** Subtract coordinates instead of counting squares.\n- **Joining plotted points by hand.** Use a **ruler** for straight-line graphs, and check any point that is out of line."
      }
    ],
    "facts": [
      {
        "name": "Coordinates",
        "note": "(x, y): x is the distance across, y is the distance up or down from the origin."
      },
      {
        "name": "Axes",
        "note": "Points on the x-axis have y = 0; points on the y-axis have x = 0."
      },
      {
        "name": "Midpoint",
        "note": "((x₁ + x₂)/2, (y₁ + y₂)/2)."
      },
      {
        "name": "Lines x = a and y = b",
        "note": "x = a is a vertical line; y = b is a horizontal line."
      },
      {
        "name": "Reflection in the axes",
        "note": "In the x-axis: (x, y) → (x, −y). In the y-axis: (x, y) → (−x, y)."
      },
      {
        "name": "Translation",
        "note": "Add the move to each coordinate: right/up are +, left/down are −."
      }
    ],
    "quiz": [
      {
        "q": "In which quadrant is the point (−3, 4)?",
        "options": [
          "First",
          "Third",
          "Fourth",
          "Second"
        ],
        "answer": 3,
        "why": "x is negative and y is positive: top left, the second quadrant."
      },
      {
        "q": "What is the midpoint of (2, 3) and (8, 7)?",
        "options": [
          "(5, 5)",
          "(10, 10)",
          "(6, 4)",
          "(3, 2)"
        ],
        "answer": 0,
        "why": "(2 + 8) ÷ 2 = 5 and (3 + 7) ÷ 2 = 5."
      },
      {
        "q": "On the line y = 2x + 1, what is y when x = 3?",
        "options": [
          "6",
          "5",
          "7",
          "9"
        ],
        "answer": 2,
        "why": "2 × 3 + 1 = 7."
      },
      {
        "q": "Which describes the line y = −2?",
        "options": [
          "Vertical",
          "Horizontal",
          "Through the origin",
          "Sloping upwards"
        ],
        "answer": 1,
        "why": "Every point has y = −2, so the line is horizontal."
      },
      {
        "q": "Reflect (3, −2) in the x-axis.",
        "options": [
          "(3, 2)",
          "(−3, −2)",
          "(−3, 2)",
          "(2, 3)"
        ],
        "answer": 0,
        "why": "Reflecting in the x-axis keeps x and changes the sign of y."
      },
      {
        "q": "Translate (−1, 4) by 3 units right and 5 units down.",
        "options": [
          "(−4, 9)",
          "(2, 9)",
          "(−4, −1)",
          "(2, −1)"
        ],
        "answer": 3,
        "why": "−1 + 3 = 2 and 4 − 5 = −1."
      },
      {
        "q": "Which point lies on the line y = 3x − 2?",
        "options": [
          "(1, 3)",
          "(0, 2)",
          "(2, 4)",
          "(3, 6)"
        ],
        "answer": 2,
        "why": "3 × 2 − 2 = 4, so (2, 4) is on the line."
      },
      {
        "q": "Which point lies on the y-axis?",
        "options": [
          "(4, 0)",
          "(0, −3)",
          "(2, 2)",
          "(−1, 1)"
        ],
        "answer": 1,
        "why": "Points on the y-axis have x = 0."
      },
      {
        "q": "Reflect (−5, 1) in the y-axis.",
        "options": [
          "(5, 1)",
          "(−5, −1)",
          "(5, −1)",
          "(1, −5)"
        ],
        "answer": 0,
        "why": "Reflecting in the y-axis changes the sign of x."
      },
      {
        "q": "How far apart are (2, −3) and (2, 5)?",
        "options": [
          "2 units",
          "3 units",
          "5 units",
          "8 units"
        ],
        "answer": 3,
        "why": "Same x, so 5 − (−3) = 8 units."
      }
    ],
    "written": {
      "prompt": "Three corners of a square are A(1, 1), B(5, 1) and C(5, 5). (a) Give the coordinates of the fourth corner D. (b) Find the length of one side, the perimeter and the area of the square. (c) Find the coordinates of the centre of the square.",
      "outline": "(a) D(1, 5). (b) Side = 5 − 1 = 4 units; perimeter = 16 units; area = 16 square units. (c) Centre is the midpoint of AC: ((1 + 5)/2, (1 + 5)/2) = (3, 3). Coordinates written with x first."
    },
    "cards": [
      [
        "Which comes first in (x, y)?",
        "x: across first, then up or down."
      ],
      [
        "Coordinates of the origin?",
        "(0, 0)."
      ],
      [
        "Is x = 4 vertical or horizontal?",
        "Vertical."
      ],
      [
        "Reflect (x, y) in the y-axis",
        "(−x, y)"
      ],
      [
        "Translate 2 left, 3 up: (5, 1) → ?",
        "(3, 4)"
      ],
      [
        "What does a flat line on a distance–time graph mean?",
        "Stopped (not moving)."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) In which quadrant is (−4, −7)? (b) Find the midpoint of (−2, 6) and (4, 0). (c) Complete a table of values for y = x + 3 for x = −2, −1, 0, 1, 2. (d) Does (5, 8) lie on y = x + 3?",
        "outline": "(a) Third (b) (1, 3) (c) y = 1, 2, 3, 4, 5 (d) Yes, 5 + 3 = 8. One mark each, two for the full table in (c)."
      },
      {
        "prompt": "Triangle T has corners A(1, 1), B(5, 1) and C(1, 4). (a) Find the area of T. (b) Reflect T in the y-axis and write the new coordinates. (c) Translate T 2 units left and 3 units down and write the new coordinates. (d) Write the equation of the line through A and C. (e) Plot T on squared paper and measure BC.",
        "outline": "(a) ½ × 4 × 3 = 6 square units (2). (b) (−1, 1), (−5, 1), (−1, 4) (2). (c) (−1, −2), (3, −2), (−1, 1) (2). (d) x = 1 (1). (e) BC = 5 units (1)."
      }
    ]
  },
  {
    "id": "statistics-g7",
    "grade": 7,
    "title": "Collecting and showing data",
    "summary": "Collecting data in tables, showing it in bar and pie charts, and summarising it with the mean, median, mode and range.",
    "sections": [
      {
        "title": "Collecting and showing data",
        "body": "**Types of data:**\n- **Qualitative** (words): favourite fruit, type of transport\n- **Discrete** (counted): number of brothers and sisters\n- **Continuous** (measured): height, time, rainfall\n\nA **tally chart** and **frequency table** record how often each answer appears.\n\n| Favourite fruit | Frequency | Pie chart angle |\n|---|---|---|\n| Litchi | 12 | 12 × 10° = 120° |\n| Mango | 15 | 150° |\n| Banana | 6 | 60° |\n| Pineapple | 3 | 30° |\n| **Total** | **36** | **360°** |\n\n**Bar chart:** bars of equal width, gaps between them, a labelled scale starting at 0.\n\n**Pie chart:** the whole circle (360°) stands for the total. Angle for each group = frequency ÷ total × 360°. Here 360 ÷ 36 = 10° per person. Check the angles add up to 360°."
      },
      {
        "title": "Averages and range",
        "body": "**Mean:** add all the values and divide by how many there are.\n4, 7, 9, 10 → 30 ÷ 4 = **7.5**\n\n**Median:** put the values in order and take the middle one.\n3, 8, 5, 2, 9 → 2, 3, **5**, 8, 9 → median 5.\nWith an even number of values, take the halfway point of the middle two: 2, 4, 6, 10 → (4 + 6) ÷ 2 = **5**.\n\n**Mode:** the value that appears most often. 3, 5, 5, 6, 8 → mode **5**.\n\n**Range:** largest − smallest. It shows how **spread out** the data is. 3, 5, 5, 6, 8 → 8 − 3 = **5**.\n\n**Which average?**\n- Mode for words (most popular fruit).\n- Median when one value is very large or small (it is not pulled by extreme values).\n- Mean when you want to use every value."
      },
      {
        "title": "Frequency tables and comparing data",
        "body": "**Mean from a frequency table.** A survey asked 20 families how many children they have.\n\n| Children (x) | Families (f) | f × x |\n|---|---|---|\n| 0 | 3 | 0 |\n| 1 | 5 | 5 |\n| 2 | 8 | 16 |\n| 3 | 4 | 12 |\n| **Total** | **20** | **33** |\n\n- **Mean** = total of f × x ÷ total frequency = 33 ÷ 20 = **1.65 children**\n- **Mode** = the value with the highest frequency = **2**\n- **Median:** there are 20 values, so take the 10th and 11th. Counting down: 3 (zeros), 8 (up to the ones), 16 (up to the twos). Both are **2**, so the median is 2.\n- **Range** = 3 − 0 = **3**\n\n**Grouped data:** with many different values (such as heights), put them in **class intervals** like 140–149 cm, 150–159 cm. The **modal class** is the group with the highest frequency.\n\n**Working backwards with the mean:** if the mean of 5 numbers is 8, their **total** is 5 × 8 = 40.\n\n**Comparing two sets of data:** compare one **average** (which is bigger?) and the **range** (which is more spread out?). A **smaller range** means the results are more **consistent**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1:** Find the mean, median, mode and range of 3, 7, 7, 2, 9, 8, 6.\n- Order: 2, 3, 6, 7, 7, 8, 9\n- Mean = 42 ÷ 7 = **6**\n- Median = 4th value = **7**\n- Mode = **7**\n- Range = 9 − 2 = **7**\n\n**Example 2:** The mean of four numbers is 6. Three of them are 4, 5 and 9. Find the fourth.\n- Total = 4 × 6 = 24\n- 4 + 5 + 9 = 18, so the fourth number is 24 − 18 = **6**\n\n**Example 3 (comparing):** Two netball teams' scores over five matches:\n- Team A: mean 52, range 10. Team B: mean 52, range 30.\n- *Both teams score the same on average, but Team A is more **consistent** because its range is smaller.*\n\n**Example 4 (pie chart):** 20 pupils were asked how they travel to school; 6 come by bus.\n- Angle = 6 ÷ 20 × 360° = **108°**\n\n**Example 5 (reading a pie chart):** 90° out of 360° is **¼** of the circle. If 80 people were asked, ¼ × 80 = **20 people**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to order the data** before finding the median.\n- **Giving the frequency instead of the value for the mode.** In the table above the mode is **2 children**, not 8.\n- **Dividing by the number of rows.** For a frequency table, divide by the **total frequency** (20), not by 4.\n- **Giving the range as two numbers.** The range is **one number**: largest − smallest.\n- **Bar charts with no gaps or uneven bars.** For separate categories, bars have **equal widths and gaps**.\n- **Pie chart angles that do not add to 360°.** Always check the total."
      }
    ],
    "facts": [
      {
        "name": "Mean",
        "note": "Sum of the values ÷ number of values."
      },
      {
        "name": "Median",
        "note": "Middle value when the data is in order; for an even number of values, halfway between the middle two."
      },
      {
        "name": "Mode and range",
        "note": "Mode: the most common value. Range: largest value − smallest value."
      },
      {
        "name": "Pie chart angle",
        "note": "Frequency ÷ total × 360°."
      },
      {
        "name": "Mean from a frequency table",
        "note": "Mean = Σ(f × x) ÷ Σf (total of frequency × value, divided by total frequency)."
      },
      {
        "name": "Consistency",
        "note": "A smaller range means the data is less spread out, so more consistent."
      }
    ],
    "quiz": [
      {
        "q": "What is the mean of 4, 7, 9 and 10?",
        "options": [
          "7.5",
          "8",
          "7",
          "30"
        ],
        "answer": 0,
        "why": "4 + 7 + 9 + 10 = 30, and 30 ÷ 4 = 7.5."
      },
      {
        "q": "What is the median of 3, 8, 5, 2, 9?",
        "options": [
          "8",
          "5",
          "3",
          "5.4"
        ],
        "answer": 1,
        "why": "In order: 2, 3, 5, 8, 9. The middle value is 5."
      },
      {
        "q": "In a survey of 120 people, 30 chose the bus. What angle does the bus get on a pie chart?",
        "options": [
          "30°",
          "120°",
          "45°",
          "90°"
        ],
        "answer": 3,
        "why": "30 ÷ 120 × 360 = 90°."
      },
      {
        "q": "What is the range of 12, 4, 19, 7, 15?",
        "options": [
          "19",
          "11",
          "15",
          "4"
        ],
        "answer": 2,
        "why": "19 − 4 = 15."
      },
      {
        "q": "Families have 0, 1, 2 or 3 children with frequencies 3, 5, 8 and 4. What is the mean number of children?",
        "options": [
          "1.5",
          "2",
          "1.65",
          "8.25"
        ],
        "answer": 2,
        "why": "Σfx = 0 + 5 + 16 + 12 = 33, and 33 ÷ 20 = 1.65."
      },
      {
        "q": "The mean of five numbers is 8. What is their total?",
        "options": [
          "13",
          "40",
          "8",
          "1.6"
        ],
        "answer": 1,
        "why": "Total = 5 × 8 = 40."
      },
      {
        "q": "Which of these is continuous data?",
        "options": [
          "The height of a pupil",
          "The number of pets",
          "Favourite colour",
          "The number of goals"
        ],
        "answer": 0,
        "why": "Height is measured and can take any value."
      },
      {
        "q": "Team A: mean 52, range 10. Team B: mean 52, range 30. Which team is more consistent?",
        "options": [
          "Team B",
          "Both the same",
          "You cannot tell",
          "Team A"
        ],
        "answer": 3,
        "why": "Team A has the smaller range, so its scores are less spread out."
      },
      {
        "q": "On a pie chart, a 90° sector is what fraction of the whole?",
        "options": [
          "1/3",
          "1/2",
          "1/4",
          "1/90"
        ],
        "answer": 2,
        "why": "90 ÷ 360 = 1/4."
      },
      {
        "q": "The mean of four numbers is 6. Three of them are 4, 5 and 9. What is the fourth?",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "answer": 1,
        "why": "Total 24 − 18 = 6."
      }
    ],
    "written": {
      "prompt": "Jean recorded the number of hours of sunshine on 7 days: 6, 9, 4, 9, 7, 10, 5. Find (a) the mean, (b) the median, (c) the mode and (d) the range. (e) Which average best describes a typical day, and why?",
      "outline": "(a) Sum = 50; 50 ÷ 7 ≈ 7.1 hours. (b) In order 4, 5, 6, 7, 9, 9, 10 → median 7. (c) Mode 9. (d) 10 − 4 = 6. (e) Mean or median (about 7 hours) is sensible; the mode 9 is higher than most days. Any reasoned choice of mean or median accepted."
    },
    "cards": [
      [
        "How do you find the median?",
        "Put the values in order and take the middle one."
      ],
      [
        "What do all the angles in a pie chart add up to?",
        "360°."
      ],
      [
        "Which average can be used for words?",
        "The mode."
      ],
      [
        "What does the range show?",
        "How spread out the data is."
      ],
      [
        "Mean from a frequency table?",
        "Total of f × x ÷ total frequency."
      ],
      [
        "What is the modal class?",
        "The group with the highest frequency."
      ],
      [
        "Smaller range means…?",
        "More consistent data."
      ]
    ],
    "practice": [
      {
        "prompt": "For the data 3, 7, 7, 2, 9, 8, 6, find (a) the mean, (b) the median, (c) the mode and (d) the range.",
        "outline": "Ordered: 2, 3, 6, 7, 7, 8, 9. (a) 42 ÷ 7 = 6 (b) 7 (c) 7 (d) 7. One mark each, plus one for ordering."
      },
      {
        "prompt": "The number of goals scored by a football team in 20 matches was: 0 goals in 2 matches, 1 goal in 6, 2 goals in 5, 3 goals in 4 and 4 goals in 3. (a) Draw a frequency table with an f × x column. (b) Find the mean number of goals. (c) Find the median and the mode. (d) Find the range. (e) What angle would '1 goal' have on a pie chart?",
        "outline": "(a) Table with fx: 0, 6, 10, 12, 12 (2). (b) Σfx = 40, Σf = 20, mean = 2 (2). (c) 10th and 11th values both 2, so median 2; mode 1 (2). (d) 4 − 0 = 4 (1). (e) 6 ÷ 20 × 360 = 108° (1)."
      }
    ]
  },
  {
    "id": "revision-g7-maths",
    "grade": 7,
    "title": "Year revision: mixed problems",
    "summary": "A mixed review of number, algebra, geometry and data from the Grade 7 year, with tips for answering exam questions.",
    "sections": [
      {
        "title": "Number and algebra checklist",
        "body": "**Integers and BODMAS:** −5 × 3 + 20 = −15 + 20 = **5**.\n\n**Powers and roots:** 4³ = 64; √169 = 13.\n\n**Percentages:** 30% of Rs 1 500 = **Rs 450**. A Rs 800 shirt with 15% off costs 800 × 0.85 = **Rs 680**.\n\n**Ratio:** share Rs 600 in the ratio 2 : 3. Total parts 5, one part Rs 120 → **Rs 240 and Rs 360**.\n\n**Algebra:** simplify 3a + 2b − a + 4b = **2a + 6b**. Expand 4(x − 3) = **4x − 12**. If x = −2, then 5x + 1 = **−9**.\n\n**Sequences:** nth term of 6, 10, 14, 18 is **4n + 2**.\n\n**How to set out an answer:**\n1. Write what you are finding.\n2. Write the formula or method.\n3. Put in the numbers and work it out.\n4. Give units and check the answer is sensible."
      },
      {
        "title": "Geometry and data checklist",
        "body": "**Angles:** straight line 180°, point 360°, triangle 180°; with parallel lines, corresponding and alternate angles are equal, co-interior add to 180°.\n\n**Area:**\n- Triangle ½bh: base 9 cm, height 4 cm → **18 cm²**\n- Circle πr²: r = 10 cm, π = 3.14 → **314 cm²**\n\n**Coordinates:** (x, y), across then up. Midpoint of (−2, 4) and (6, 0) is **(2, 2)**.\n\n**Data:** for 2, 5, 5, 8, 10 → mean 6, median 5, mode 5, range 8.\n\n**Exam habits that save marks:**\n- Read the question twice and underline key words (*total*, *each*, *difference*).\n- Show working: a wrong answer with the right method still earns marks.\n- Estimate first: 49 × 21 is about 50 × 20 = 1 000.\n- Give angle **reasons** in words.\n- Leave construction arcs on the page.\n- Spend about one minute per mark."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (BODMAS and negatives):** −6 + 15 ÷ (−3)\n- Divide first: 15 ÷ (−3) = −5\n- −6 + (−5) = **−11**\n\n**Example 2 (prime factors):** HCF and LCM of 24 and 36.\n- 24 = 2³ × 3, 36 = 2² × 3²\n- HCF = 2² × 3 = **12**; LCM = 2³ × 3² = **72**\n\n**Example 3 (fractions):** 2/5 of Rs 750 = 750 ÷ 5 × 2 = **Rs 300**.\n\n**Example 4 (a mixed problem):** A family plans a party.\n- (a) 3 kg of rice cost Rs 180. 1 kg = Rs 60, so 5 kg = **Rs 300** (direct proportion).\n- (b) A round cake tray has radius 21 cm. Area = 22/7 × 21 × 21 = **1 386 cm²**.\n- (c) The Rs 2 400 bill is shared in the ratio 5 : 3. 8 parts, Rs 300 each: **Rs 1 500 and Rs 900**.\n- (d) Children's ages 12, 15, 9, 14, 10: mean = 60 ÷ 5 = **12 years**.\n- (e) 1 table seats 6, 2 joined tables seat 10, 3 seat 14: nth term **4n + 2**, so 10 tables seat **42**.\n\n**Example 5 (angles and algebra):** angles of a quadrilateral are x, 2x, 100° and 80°. 3x + 180 = 360 → 3x = 180 → **x = 60°**, so the angles are 60°, 120°, 100°, 80°."
      },
      {
        "title": "Common mistakes",
        "body": "Collected from the whole year:\n\n- **−3² vs (−3)²:** −9 and 9.\n- **Adding fractions:** never add the denominators.\n- **Percentage change:** a 10% rise then a 10% fall does **not** return to the start.\n- **Ratios:** divide by the **total** number of parts.\n- **Algebra:** 3x + 2y cannot be simplified; −2(x − 5) = −2x **+ 10**.\n- **Sequences:** the difference goes in front of n.\n- **Angles:** give a **reason**; do not measure diagrams that are not to scale.\n- **Circles:** halve the diameter before using πr².\n- **Coordinates:** x first.\n- **Statistics:** order the data before finding the median.\n- **Units:** cm² for area, cm for length, Rs for money."
      },
      {
        "title": "Revision plan and self-check",
        "body": "**A four-week plan** (about 30 minutes a day):\n\n| Week | Topics | Self-check question |\n|---|---|---|\n| 1 | Integers, powers and roots, factors | Work out (−4)² − 3 × 5 (answer 1) |\n| 2 | Fractions, percentages, ratio | Increase Rs 1 500 by 12% (answer Rs 1 680) |\n| 3 | Algebra, sequences, coordinates | Factorise 8a + 12 (answer 4(2a + 3)) |\n| 4 | Angles, constructions, area, statistics | Area of a circle of radius 14 cm, π = 22/7 (answer 616 cm²) |\n\n**How to revise well:**\n- **Do, don't just read.** Cover the worked example, try it, then check.\n- **Mix topics.** Real tests mix questions, so practise a few from each topic each day.\n- **Keep a mistakes list.** Write down every mistake and the correct method; read it before the test.\n- **Use flashcards** for formulas: area of a triangle, circle, trapezium; nth term; mean.\n- **Time yourself:** about one minute per mark."
      }
    ],
    "facts": [
      {
        "name": "Order of operations",
        "note": "BODMAS: Brackets, Orders, Division and Multiplication, Addition and Subtraction."
      },
      {
        "name": "Sharing in a ratio",
        "note": "Add the parts, find one part, then multiply by each share."
      },
      {
        "name": "Area formulas",
        "note": "Rectangle l × w; parallelogram b × h; triangle ½ × b × h; circle πr²."
      },
      {
        "name": "Averages",
        "note": "Mean = total ÷ count; median = middle value in order; mode = most common; range = largest − smallest."
      },
      {
        "name": "Circle formulas",
        "note": "Circumference C = πd = 2πr; area A = πr²."
      },
      {
        "name": "nth term",
        "note": "For a linear sequence: (common difference) × n + (first term − common difference)."
      }
    ],
    "quiz": [
      {
        "q": "What is −5 × 3 + 20?",
        "options": [
          "−35",
          "5",
          "−5",
          "35"
        ],
        "answer": 1,
        "why": "Multiply first: −15, then −15 + 20 = 5."
      },
      {
        "q": "Simplify 3a + 2b − a + 4b.",
        "options": [
          "4a + 6b",
          "2a + 2b",
          "8ab",
          "2a + 6b"
        ],
        "answer": 3,
        "why": "3a − a = 2a and 2b + 4b = 6b."
      },
      {
        "q": "Share Rs 600 in the ratio 2 : 3. What is the larger share?",
        "options": [
          "Rs 360",
          "Rs 400",
          "Rs 240",
          "Rs 300"
        ],
        "answer": 0,
        "why": "5 parts, so one part is Rs 120; the larger share is 3 × 120 = Rs 360."
      },
      {
        "q": "A triangle has base 9 cm and height 4 cm. What is its area?",
        "options": [
          "36 cm²",
          "13 cm²",
          "18 cm²",
          "26 cm²"
        ],
        "answer": 2,
        "why": "½ × 9 × 4 = 18 cm²."
      },
      {
        "q": "What is the HCF of 24 and 36?",
        "options": [
          "12",
          "6",
          "72",
          "4"
        ],
        "answer": 0,
        "why": "24 = 2³ × 3 and 36 = 2² × 3², so HCF = 2² × 3 = 12."
      },
      {
        "q": "What is 2x² when x = 3?",
        "options": [
          "36",
          "12",
          "6",
          "18"
        ],
        "answer": 3,
        "why": "x² = 9, and 2 × 9 = 18."
      },
      {
        "q": "Increase Rs 1 500 by 12%.",
        "options": [
          "Rs 1 512",
          "Rs 1 320",
          "Rs 1 680",
          "Rs 1 800"
        ],
        "answer": 2,
        "why": "12% of 1 500 = 180, and 1 500 + 180 = 1 680."
      },
      {
        "q": "Three angles of a quadrilateral are 100°, 80° and 95°. What is the fourth?",
        "options": [
          "75°",
          "85°",
          "95°",
          "105°"
        ],
        "answer": 1,
        "why": "360° − 275° = 85°."
      },
      {
        "q": "Using π = 22/7, what is the area of a circle of radius 14 cm?",
        "options": [
          "616 cm²",
          "88 cm²",
          "308 cm²",
          "1 232 cm²"
        ],
        "answer": 0,
        "why": "22/7 × 14 × 14 = 616 cm²."
      },
      {
        "q": "What is the mean of 3, 8, 10 and 11?",
        "options": [
          "10",
          "9",
          "32",
          "8"
        ],
        "answer": 3,
        "why": "32 ÷ 4 = 8."
      }
    ],
    "written": {
      "prompt": "A family drives from Curepipe to the coast. The car uses fuel costing Rs 70 per litre. (a) The trip uses 6 litres. How much does the fuel cost? (b) Two families share a total fuel bill of Rs 840 in the ratio 3 : 4. How much does each family pay? (c) Fuel prices rise by 10%. What is the new price per litre?",
      "outline": "(a) 6 × 70 = Rs 420. (b) 7 parts; one part = 840 ÷ 7 = Rs 120; shares Rs 360 and Rs 480. (c) 10% of 70 = 7, so Rs 77 per litre. Method and units shown in each part."
    },
    "cards": [
      [
        "Mean of 2, 5, 5, 8, 10?",
        "30 ÷ 5 = 6."
      ],
      [
        "Expand 4(x − 3).",
        "4x − 12."
      ],
      [
        "Rs 800 with 15% off?",
        "800 × 0.85 = Rs 680."
      ],
      [
        "Angles in a triangle add up to…?",
        "180°."
      ],
      [
        "HCF and LCM of 24 and 36?",
        "HCF 12, LCM 72."
      ],
      [
        "(−4)² − 3 × 5 = ?",
        "1"
      ],
      [
        "Area of a trapezium?",
        "½ × (a + b) × h"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Work out −6 + 15 ÷ (−3). (b) Find 2/5 of Rs 750. (c) Simplify 5x − 2 + 3x + 7. (d) Two angles of a triangle are 64° and 71°. Find the third. (e) Find the range of 12, 7, 20, 15.",
        "outline": "(a) −11 (b) Rs 300 (c) 8x + 5 (d) 45° (e) 13. One mark each."
      },
      {
        "prompt": "A family plans a party. (a) 3 kg of rice cost Rs 180. How much do 5 kg cost? (b) A round cake tray has radius 21 cm. Find its area (π = 22/7). (c) Two families share the Rs 2 400 bill in the ratio 5 : 3. How much does each pay? (d) The children's ages are 12, 15, 9, 14 and 10. Find the mean age. (e) One table seats 6, two joined tables seat 10 and three seat 14. Find a formula for n tables and the number of seats for 10 tables.",
        "outline": "(a) Rs 60 per kg, Rs 300 (2). (b) 22/7 × 21 × 21 = 1 386 cm² (2). (c) 8 parts of Rs 300: Rs 1 500 and Rs 900 (2). (d) 60 ÷ 5 = 12 years (1). (e) 4n + 2; 42 seats (2)."
      }
    ]
  }
];
