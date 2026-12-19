import type { HsLesson } from "../types";

// Grade 10 maths: the full year, one lesson per unit of the year plan, in order.

export const g10Maths: HsLesson[] = [
  {
    id: "number-g10",
    grade: 10,
    title: "Number: surds, bounds and standard form",
    summary: "Simplifying square roots, finding the limits of rounded measurements, and working with very large and very small numbers.",
    sections: [
      {
        title: "Surds",
        body: "A **surd** is a square root that is not a whole number, such as √2 or √7. Leaving it as a surd keeps the answer **exact**.\n\n**Rules:**\n- √a × √b = √(ab), so √3 × √12 = √36 = 6\n- √(a ÷ b) = √a ÷ √b\n\n**Simplifying:** find the largest **square factor**.\n- √12 = √4 × √3 = **2√3**\n- √50 = √25 × √2 = **5√2**\n- √18 + √8 = 3√2 + 2√2 = **5√2** (like terms, just as 3x + 2x = 5x)\n\n**Rationalising the denominator:** multiply top and bottom by the surd on the bottom.\n\n6/√3 = (6 × √3)/(√3 × √3) = 6√3/3 = **2√3**\n\n**Expanding brackets:** (2 + √3)(2 − √3) = 4 − 2√3 + 2√3 − 3 = **1**. The surds cancel because this is a difference of two squares."
      },
      {
        title: "Upper and lower bounds",
        body: "A measurement rounded to a given accuracy could be **half a unit** either side.\n\nA length of 7.4 cm (to 1 d.p.) lies in **7.35 ≤ l < 7.45**. The **lower bound** is 7.35 cm and the **upper bound** is 7.45 cm.\n\nA mass of 60 kg to the nearest 10 kg: bounds **55 kg** and **65 kg**.\n\n**Calculating with bounds:**\n\n| To find the largest… | use |\n|---|---|\n| a + b or a × b | upper + upper, upper × upper |\n| a − b | upper − **lower** |\n| a ÷ b | upper ÷ **lower** |\n\n**Example:** a rectangle is 12 cm by 8 cm, each to the nearest cm.\n- Upper bound of area = 12.5 × 8.5 = **106.25 cm²**\n- Lower bound of area = 11.5 × 7.5 = **86.25 cm²**\n\nFor the *smallest* difference or quotient, swap: lower − upper, lower ÷ upper."
      },
      {
        title: "Standard form",
        body: "**Standard form** writes a number as **A × 10ⁿ**, where **1 ≤ A < 10** and n is a whole number.\n\n- 340 000 = **3.4 × 10⁵**\n- 0.000 45 = **4.5 × 10⁻⁴** (negative power for numbers below 1)\n- The Earth is about 150 000 000 km from the Sun = **1.5 × 10⁸ km**\n\n**Multiplying:** multiply the numbers, add the powers.\n(3 × 10⁵) × (4 × 10³) = 12 × 10⁸ = **1.2 × 10⁹** (adjust so A is below 10)\n\n**Dividing:** divide the numbers, subtract the powers.\n(8 × 10⁶) ÷ (2 × 10⁻²) = 4 × 10⁶⁻⁽⁻²⁾ = **4 × 10⁸**\n\n**Adding:** change to ordinary numbers first. 3 × 10⁴ + 5 × 10³ = 30 000 + 5 000 = 35 000 = **3.5 × 10⁴**\n\n**Using a calculator:** the EXP or ×10ˣ key enters the power of ten. To key in 3.2 × 10⁻⁵ press 3.2, EXP, (−), 5. Never type \"× 10\" and then EXP as well, or you will multiply by 10 twice."
      },
      {
        title: "Accuracy and estimation",
        body: "**Significant figures (s.f.)** count from the **first non-zero digit**.\n\n| Number | 1 s.f. | 2 s.f. | 3 s.f. |\n|---|---|---|---|\n| 38 450 | 40 000 | 38 000 | 38 500 |\n| 0.040 72 | 0.04 | 0.041 | 0.0407 |\n| 6.996 | 7 | 7.0 | 7.00 |\n\n- Zeros that only hold the place value (the 0.0 at the start of 0.040 72, or the zeros at the end of 38 500) are **not** significant but must be written.\n- A zero **between** other digits is significant: 4.05 has 3 s.f.\n- Writing 7.00 shows the answer is accurate to 3 s.f.; do not drop the zeros.\n\n**Estimating:** round every number to **1 significant figure**, then work out the easy sum. It tells you if a calculator answer is sensible.\n\n(49.7 × 3.08) ÷ 0.52 ≈ (50 × 3) ÷ 0.5 = 150 ÷ 0.5 = **300**. (The exact answer is about 294, so 300 is a good check.)\n\n**Bounds from significant figures:** 3 400 to 2 s.f. means to the nearest 100, so the bounds are **3 350** and **3 450**.\n\nUnless a question says otherwise, give final answers to **3 significant figures** (angles to 1 decimal place), but keep full calculator values in the middle of your working."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (surds).** Simplify √75 + √27 − √12.\n- √75 = √25 × √3 = 5√3\n- √27 = √9 × √3 = 3√3\n- √12 = √4 × √3 = 2√3\n- Total: 5√3 + 3√3 − 2√3 = **6√3**\n\n**Example 2 (brackets and rationalising).**\n(a) Expand (1 + √5)². (b) Rationalise 12/(2√3).\n- (a) (1 + √5)(1 + √5) = 1 + √5 + √5 + 5 = **6 + 2√5**\n- (b) Multiply top and bottom by √3: 12√3/(2 × 3) = 12√3/6 = **2√3**\n\n**Example 3 (bounds in a formula).** A runner covers 100 m (to the nearest metre) in 12.4 s (to the nearest 0.1 s). Find the upper and lower bounds of the average speed.\n- Distance: 99.5 ≤ d < 100.5. Time: 12.35 ≤ t < 12.45.\n- Speed = distance ÷ time, so for the **largest** speed use the largest distance and the **smallest** time.\n- Upper bound = 100.5 ÷ 12.35 = 8.137… ≈ **8.14 m/s**\n- Lower bound = 99.5 ÷ 12.45 = 7.991… ≈ **7.99 m/s**\n\n**Example 4 (standard form).**\n(a) (4.8 × 10⁷) ÷ (1.6 × 10⁻³) = 3 × 10⁷⁻⁽⁻³⁾ = **3 × 10¹⁰**\n(b) 2.5 × 10⁻³ + 4 × 10⁻⁴ = 0.0025 + 0.0004 = 0.0029 = **2.9 × 10⁻³**\n(c) A grain of sand has a mass of about 6.5 × 10⁻⁵ kg. Roughly how many grains are in 2.6 kg? 2.6 ÷ (6.5 × 10⁻⁵) = 0.4 × 10⁵ = **4 × 10⁴ grains**."
      },
      {
        title: "Common mistakes",
        body: "- **Adding surds that are not alike.** √2 + √3 is **not** √5. You can only add like surds (2√3 + 5√3 = 7√3), so simplify each one first.\n- **Taking out a square factor that is not the largest.** √72 = 2√18 is true but not finished; use 36 to get 6√2.\n- **Wrong half-unit.** \"To the nearest 10\" means ±5, not ±0.5. Always halve the unit the value was rounded to.\n- **Using upper ÷ upper for the largest quotient.** To make a ÷ b as big as possible, divide the biggest a by the **smallest** b. The same idea applies to subtraction.\n- **Standard form with A outside 1 to 10.** 12 × 10⁸ and 0.5 × 10⁴ are not in standard form. Rewrite them as 1.2 × 10⁹ and 5 × 10³.\n- **Rounding too early.** Rounding in the middle of a calculation gives the wrong final figure. Keep the full value on the calculator and round once, at the end.\n\n**Exam tip:** when a question says \"give your answer in the form a√b\" or \"in standard form\", an answer in any other form loses the final mark, even if the value is right."
      }
    ],
    facts: [
      {
        name: "Simplifying surds",
        note: "√(ab) = √a × √b. Take out the largest square factor: √12 = 2√3."
      },
      {
        name: "Rationalising",
        note: "Multiply top and bottom by the surd in the denominator: a/√b = a√b/b."
      },
      {
        name: "Bounds",
        note: "A value rounded to a unit lies within half a unit either side. Largest a − b = upper − lower; largest a ÷ b = upper ÷ lower."
      },
      {
        name: "Standard form",
        note: "A × 10ⁿ with 1 ≤ A < 10. Multiply: add powers. Divide: subtract powers."
      },
      {
        name: "Significant figures",
        note: "Count from the first non-zero digit; keep place-holding zeros: 38 450 to 3 s.f. is 38 500 and 0.040 72 to 2 s.f. is 0.041."
      },
      {
        name: "Estimation",
        note: "Round every number to 1 significant figure and do the easy calculation to check that an answer is sensible."
      }
    ],
    quiz: [
      {
        q: "Simplify √72.",
        options: [
          "4√2",
          "6√2",
          "2√6",
          "12√6"
        ],
        answer: 1,
        why: "72 = 36 × 2, so √72 = 6√2."
      },
      {
        q: "Rationalise 10/√5.",
        options: [
          "√5",
          "5√2",
          "2√5",
          "10√5"
        ],
        answer: 2,
        why: "10√5/5 = 2√5."
      },
      {
        q: "A mass is 60 kg to the nearest 10 kg. What is its lower bound?",
        options: [
          "59.5 kg",
          "65 kg",
          "50 kg",
          "55 kg"
        ],
        answer: 3,
        why: "Half of 10 kg is 5 kg, so the lower bound is 60 − 5 = 55 kg."
      },
      {
        q: "Work out (6 × 10⁴) × (5 × 10³) in standard form.",
        options: [
          "3 × 10⁸",
          "3 × 10⁷",
          "30 × 10¹²",
          "1.1 × 10⁸"
        ],
        answer: 0,
        why: "6 × 5 = 30 and 10⁴ × 10³ = 10⁷, giving 30 × 10⁷ = 3 × 10⁸."
      },
      {
        q: "Simplify √48 − √12.",
        options: [
          "2√3",
          "6√3",
          "√36",
          "4√3"
        ],
        answer: 0,
        why: "√48 = 4√3 and √12 = 2√3, so the difference is 2√3."
      },
      {
        q: "Expand and simplify (3 + √2)(3 − √2).",
        options: [
          "9 − √2",
          "7",
          "11",
          "9"
        ],
        answer: 1,
        why: "It is a difference of two squares: 9 − 2 = 7."
      },
      {
        q: "A length is 8.6 cm, correct to 1 decimal place. What is its upper bound?",
        options: [
          "8.7 cm",
          "8.69 cm",
          "8.65 cm",
          "8.605 cm"
        ],
        answer: 2,
        why: "Half of 0.1 is 0.05, so the upper bound is 8.6 + 0.05 = 8.65 cm."
      },
      {
        q: "Write 0.000 030 6 in standard form.",
        options: [
          "3.6 × 10⁻⁵",
          "30.6 × 10⁻⁶",
          "3.06 × 10⁻⁴",
          "3.06 × 10⁻⁵"
        ],
        answer: 3,
        why: "Move the decimal point 5 places to get 3.06, which is between 1 and 10, so the power is −5."
      },
      {
        q: "x = 12 and y = 4, both to the nearest whole number. What is the upper bound of x ÷ y, to 3 s.f.?",
        options: [
          "3.13",
          "3.40",
          "3.57",
          "2.56"
        ],
        answer: 2,
        why: "Largest quotient = upper x ÷ lower y = 12.5 ÷ 3.5 = 3.57."
      },
      {
        q: "Round 0.040 72 to 2 significant figures.",
        options: [
          "0.04",
          "0.041",
          "0.0407",
          "0.040"
        ],
        answer: 1,
        why: "The first significant figure is 4, the second is 0, and the next digit 7 rounds it up to 0.041."
      }
    ],
    written: {
      prompt: "A rectangular field in Flacq is 40 m long and 25 m wide, each measured to the nearest metre. (a) Find the upper and lower bounds of its perimeter. (b) Find the upper and lower bounds of its area. (c) Without a calculator, simplify (√8 + √2)².",
      outline: "(a) Bounds of length 39.5 and 40.5, width 24.5 and 25.5. Upper perimeter 2(40.5 + 25.5) = 132 m; lower 2(39.5 + 24.5) = 128 m. (b) Upper area 40.5 × 25.5 = 1 032.75 m²; lower 39.5 × 24.5 = 967.75 m². (c) 8 + 2√16 + 2 = 8 + 8 + 2 = 18 (or √8 = 2√2, so (3√2)² = 18)."
    },
    practice: [
      {
        prompt: "(a) Simplify √45 + √20. (b) Rationalise 15/√5 and simplify. (c) Write 52 000 000 and 0.000 08 in standard form. (d) A pencil is 14 cm long to the nearest centimetre. Write down its lower and upper bounds.",
        outline: "(a) 3√5 + 2√5 = 5√5 [2 marks: one for each simplified surd]. (b) 15√5/5 = 3√5 [2]. (c) 5.2 × 10⁷ and 8 × 10⁻⁵ [1 each]. (d) Lower 13.5 cm, upper 14.5 cm (13.5 ≤ l < 14.5) [2]. Total 8."
      },
      {
        prompt: "(a) Sugar sacks from a mill each have a mass of 50 kg, to the nearest kg. A lorry's safe load is 3 000 kg, to the nearest 100 kg. Find the greatest number of sacks the lorry can always carry safely, explaining which bounds you use. (b) Show that (5 − √3)/(2 + √3) = 13 − 7√3. (c) A grain of sand has mass 6.5 × 10⁻⁵ kg. How many grains are in 2.6 kg? Give your answer in standard form.",
        outline: "(a) Use the LOWER bound of the load (2 950 kg) and the UPPER bound of a sack (50.5 kg) [2]; 2 950 ÷ 50.5 = 58.4… so 58 sacks (round down) [2]. (b) Multiply top and bottom by (2 − √3) [1]; numerator 10 − 5√3 − 2√3 + 3 = 13 − 7√3 [2]; denominator 4 − 3 = 1 [1]. (c) 2.6 ÷ (6.5 × 10⁻⁵) = 0.4 × 10⁵ [1] = 4 × 10⁴ [1]. Total 10."
      }
    ],
    cards: [
      [
        "Simplify √50",
        "5√2"
      ],
      [
        "Bounds of 7.4 to 1 d.p.",
        "7.35 ≤ x < 7.45"
      ],
      [
        "Largest value of a − b uses…",
        "Upper bound of a minus lower bound of b."
      ],
      [
        "0.000 45 in standard form",
        "4.5 × 10⁻⁴"
      ],
      [
        "Rationalise a/√b",
        "Multiply top and bottom by √b to get a√b/b."
      ],
      [
        "In A × 10ⁿ, what values can A take?",
        "1 ≤ A < 10"
      ],
      [
        "Smallest value of a ÷ b uses…",
        "Lower bound of a divided by upper bound of b."
      ],
      [
        "Round 38 450 to 3 s.f.",
        "38 500"
      ]
    ]
  },
  {
    id: "algebraic-fractions",
    grade: 10,
    title: "Algebraic fractions",
    summary: "Simplifying, adding, multiplying and dividing fractions with letters, and solving equations that contain them.",
    sections: [
      {
        title: "Simplifying, multiplying and dividing",
        body: "Algebraic fractions follow the **same rules as number fractions**.\n\n**Simplifying:** factorise top and bottom fully, then cancel **common factors** (never single terms).\n\n(x² − 9)/(x² + 3x) = (x − 3)(x + 3) / x(x + 3) = **(x − 3)/x**\n\nYou may not cancel the x in (x + 3)/x: x is not a factor of the top.\n\n**Multiplying:** factorise, cancel, then multiply across.\n\n(2x/5) × (10/x²) = 20x/5x² = **4/x**\n\n**Dividing:** keep, change, flip.\n\n(x + 1)/4 ÷ (x + 1)/12 = (x + 1)/4 × 12/(x + 1) = **3**\n\n**Factorising toolkit** (you need all of these before you can cancel):\n- common factor: 3x + 6 = 3(x + 2)\n- difference of two squares: 4x² − 1 = (2x − 1)(2x + 1)\n- trinomials: x² + 5x + 6 = (x + 2)(x + 3) and 2x² + 5x − 3 = (2x − 1)(x + 3)\n- a \"reversed\" bracket: (2 − x) = −(x − 2), so (2 − x)/(x − 2) = **−1**"
      },
      {
        title: "Adding and subtracting",
        body: "Find a **common denominator**, just as with ½ + ⅓ = 3/6 + 2/6.\n\n**Example 1:** x/3 + x/4 = 4x/12 + 3x/12 = **7x/12**\n\n**Example 2:** 2/x + 3/(x + 1)\n- Common denominator: x(x + 1)\n- = 2(x + 1)/x(x + 1) + 3x/x(x + 1)\n- = (2x + 2 + 3x)/x(x + 1) = **(5x + 2)/x(x + 1)**\n\n**Watch the minus sign:** in 5/(x − 2) − 3/(x + 1), the top becomes 5(x + 1) − 3(x − 2) = 5x + 5 − 3x + 6 = **2x + 11**. Put the second numerator in brackets so the minus applies to every term."
      },
      {
        title: "Solving equations with fractions",
        body: "Multiply **every term** by the common denominator to clear the fractions, then solve.\n\n**Solve 3/x + 2/(x − 1) = 2.**\n\nMultiply through by x(x − 1):\n- 3(x − 1) + 2x = 2x(x − 1)\n- 5x − 3 = 2x² − 2x\n- 2x² − 7x + 3 = 0\n- (2x − 1)(x − 3) = 0\n- **x = ½ or x = 3**\n\n**Check** x = 3: 3/3 + 2/2 = 1 + 1 = 2 ✓\n\nAlways check that no answer makes a denominator zero; such a value must be rejected."
      },
      {
        title: "Formulas with fractions",
        body: "Changing the subject of a formula that contains fractions uses the same skills.\n\n**Steps:** (1) clear the fractions by multiplying through; (2) expand any brackets; (3) collect every term containing the new subject on **one side**; (4) **factorise** it out; (5) divide.\n\n**Make x the subject of y = (x + 2)/(x − 3).**\n- y(x − 3) = x + 2\n- xy − 3y = x + 2\n- xy − x = 3y + 2 (x terms on the left)\n- x(y − 1) = 3y + 2\n- **x = (3y + 2)/(y − 1)**\n\n**Make v the subject of 1/f = 1/u + 1/v** (the lens formula in Physics).\n- 1/v = 1/f − 1/u\n- 1/v = (u − f)/(fu)\n- Turn both sides upside down: **v = fu/(u − f)**\n\nNote: you may only \"flip\" both sides when each side is a **single** fraction. 1/v = 1/f − 1/u does **not** give v = f − u."
      },
      {
        title: "Worked examples",
        body: "**Example 1.** Simplify (2x² + 5x − 3)/(4x² − 1).\n- Top: 2x² + 5x − 3 = (2x − 1)(x + 3)\n- Bottom: 4x² − 1 = (2x − 1)(2x + 1)\n- Cancel the common factor (2x − 1): **(x + 3)/(2x + 1)**\n\n**Example 2.** Write 3/(x − 2) − 2/(x + 3) as a single fraction.\n- Common denominator (x − 2)(x + 3)\n- Numerator: 3(x + 3) − 2(x − 2) = 3x + 9 − 2x + 4 = x + 13\n- Answer: **(x + 13)/((x − 2)(x + 3))**\n\n**Example 3.** Simplify (x² − 4)/(3x + 6) ÷ (x − 2)/9.\n- Flip the second fraction and multiply: (x − 2)(x + 2)/3(x + 2) × 9/(x − 2)\n- Cancel (x + 2) and (x − 2): 9/3 = **3**\n\n**Example 4.** Solve 6/(x + 2) + 1/x = 2.\n- Multiply every term by x(x + 2): 6x + (x + 2) = 2x(x + 2)\n- 7x + 2 = 2x² + 4x\n- 2x² − 3x − 2 = 0\n- (2x + 1)(x − 2) = 0, so **x = 2 or x = −½**\n- Check x = 2: 6/4 + 1/2 = 1.5 + 0.5 = 2 ✓. Neither value makes a denominator zero, so both stand."
      },
      {
        title: "Common mistakes",
        body: "- **Cancelling terms instead of factors.** (x + 6)/6 is **not** x + 1. Only something that multiplies the whole top and the whole bottom can be cancelled.\n- **Forgetting the brackets when subtracting.** −3(x − 2) is −3x **+ 6**, not −3x − 6. Write the second numerator in brackets before expanding.\n- **Multiplying only some terms by the denominator.** In 2/x + 3 = 5, every term, including the 3 and the 5, must be multiplied by x.\n- **Adding the denominators.** 1/x + 1/y is (y + x)/xy, not 2/(x + y).\n- **Flipping the wrong fraction.** When dividing, turn the **second** fraction upside down, not the first.\n- **Not checking the answers.** A solution that makes any denominator zero must be rejected, and a quick substitution catches arithmetic slips.\n\n**Exam tip:** \"Simplify fully\" means factorise completely. If your answer still has a common factor (such as a 2 top and bottom), the last mark is lost."
      }
    ],
    facts: [
      {
        name: "Cancelling",
        note: "Factorise fully first; cancel only common factors, never terms joined by + or −."
      },
      {
        name: "Adding fractions",
        note: "Use a common denominator; put the second numerator in brackets when subtracting."
      },
      {
        name: "Dividing fractions",
        note: "Multiply by the reciprocal of the second fraction."
      },
      {
        name: "Fractional equations",
        note: "Multiply every term by the common denominator, solve, and reject any value that makes a denominator zero."
      },
      {
        name: "Changing the subject",
        note: "Clear fractions first, collect all terms in the new subject on one side, factorise it out, then divide."
      }
    ],
    quiz: [
      {
        q: "Simplify 6x²/9x.",
        options: [
          "2x",
          "3x/2",
          "2x/3",
          "x/3"
        ],
        answer: 2,
        why: "Divide top and bottom by 3x: 6x²/9x = 2x/3."
      },
      {
        q: "Simplify (x² − 4)/(x − 2).",
        options: [
          "x − 2",
          "x² − 2",
          "2",
          "x + 2"
        ],
        answer: 3,
        why: "x² − 4 = (x − 2)(x + 2); cancel (x − 2)."
      },
      {
        q: "Write 1/x + 1/(2x) as one fraction.",
        options: [
          "3/(2x)",
          "2/(3x)",
          "1/(3x)",
          "2/x"
        ],
        answer: 0,
        why: "2/(2x) + 1/(2x) = 3/(2x)."
      },
      {
        q: "Simplify (x/3) ÷ (x²/6).",
        options: [
          "x/2",
          "2/x",
          "2x",
          "x²/18"
        ],
        answer: 1,
        why: "x/3 × 6/x² = 6x/3x² = 2/x."
      },
      {
        q: "Simplify (x² + 2x)/(x² − 4).",
        options: [
          "(x + 2)/(x − 2)",
          "x/(x + 2)",
          "1/(x − 2)",
          "x/(x − 2)"
        ],
        answer: 3,
        why: "x(x + 2)/((x − 2)(x + 2)) = x/(x − 2) after cancelling (x + 2)."
      },
      {
        q: "Write 2/x − 3/(x + 1) as a single fraction.",
        options: [
          "(2 − x)/(x(x + 1))",
          "(5x + 2)/(x(x + 1))",
          "−1/(2x + 1)",
          "(−x − 2)/(x(x + 1))"
        ],
        answer: 0,
        why: "The numerator is 2(x + 1) − 3x = 2 − x over the common denominator x(x + 1)."
      },
      {
        q: "Make x the subject of y = (x + 1)/x.",
        options: [
          "x = y − 1",
          "x = 1/(y − 1)",
          "x = 1/(y + 1)",
          "x = y/(y − 1)"
        ],
        answer: 1,
        why: "xy = x + 1, so x(y − 1) = 1 and x = 1/(y − 1)."
      },
      {
        q: "An equation contains the term 3/(x − 4). Which value of x can never be a solution?",
        options: [
          "x = 0",
          "x = −4",
          "x = 4",
          "x = 3"
        ],
        answer: 2,
        why: "x = 4 makes the denominator zero, so the term is undefined."
      },
      {
        q: "Simplify (3x + 6)/(x² + 5x + 6).",
        options: [
          "3/(x + 2)",
          "(x + 2)/3",
          "3x/(x + 3)",
          "3/(x + 3)"
        ],
        answer: 3,
        why: "3(x + 2)/((x + 2)(x + 3)) = 3/(x + 3)."
      },
      {
        q: "Solve 6/x = 3/(x − 2).",
        options: [
          "x = 4",
          "x = 2",
          "x = −4",
          "x = 6"
        ],
        answer: 0,
        why: "Cross-multiplying gives 6(x − 2) = 3x, so 3x = 12 and x = 4."
      }
    ],
    written: {
      prompt: "(a) Simplify fully (x² + 5x + 6)/(x² − 9). (b) Solve 2/(x + 1) + 3/(x − 1) = 2, showing all your working.",
      outline: "(a) (x + 2)(x + 3)/(x − 3)(x + 3) = (x + 2)/(x − 3). (b) Multiply by (x + 1)(x − 1): 2(x − 1) + 3(x + 1) = 2(x² − 1) → 5x + 1 = 2x² − 2 → 2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0 → x = 3 or x = −½. Check, e.g. x = 3: 2/4 + 3/2 = 2."
    },
    practice: [
      {
        prompt: "(a) Simplify fully (x² − x − 6)/(x² − 9). (b) Write (x + 1)/2 + (x − 3)/5 as a single fraction in its simplest form.",
        outline: "(a) Top (x − 3)(x + 2) [1], bottom (x − 3)(x + 3) [1], answer (x + 2)/(x + 3) [1]. (b) Common denominator 10 [1]; 5(x + 1) + 2(x − 3) = 5x + 5 + 2x − 6 [1]; answer (7x − 1)/10 [1]. Total 6."
      },
      {
        prompt: "(a) Make u the subject of the formula 1/f = 1/u + 1/v. (b) Solve x/(x − 1) − 2/(x + 1) = 1, showing all your working and checking your answer.",
        outline: "(a) 1/u = 1/f − 1/v [1] = (v − f)/(fv) [1], so u = fv/(v − f) [1]. (b) Multiply by (x − 1)(x + 1) [1]: x(x + 1) − 2(x − 1) = x² − 1 [1]; x² − x + 2 = x² − 1 [1]; −x = −3, x = 3 [1]. Check: 3/2 − 2/4 = 1.5 − 0.5 = 1 ✓ [1]. Total 7."
      }
    ],
    cards: [
      [
        "First step in simplifying an algebraic fraction",
        "Factorise the top and the bottom fully."
      ],
      [
        "Can you cancel the x in (x + 3)/x?",
        "No: x is not a factor of x + 3."
      ],
      [
        "How do you clear fractions in an equation?",
        "Multiply every term by the common denominator."
      ],
      [
        "Simplify (x² − 9)/(x + 3)",
        "x − 3"
      ],
      [
        "Dividing algebraic fractions",
        "Keep the first, flip the second, then multiply."
      ],
      [
        "Making x the subject when x appears twice",
        "Collect the x terms on one side, factorise out x, then divide."
      ],
      [
        "Why check the answers to a fractional equation?",
        "A value that makes a denominator zero must be rejected, and checking catches slips."
      ]
    ]
  },
  {
    id: "quadratics",
    grade: 10,
    title: "Quadratic equations",
    summary: "Factorising, the quadratic formula, and solving problems that lead to quadratics.",
    sections: [
      {
        title: "Solving by factorising",
        body: "A **quadratic equation** has the form **ax² + bx + c = 0**.\n\nTo factorise x² + bx + c, find two numbers that **multiply to c** and **add to b**.\n\nx² + 5x + 6 = 0 → (x + 2)(x + 3) = 0 → **x = −2 or x = −3**\n\nIf a product is zero, one of the factors must be zero. Always set the equation **equal to zero first**.\n\nDifference of two squares: x² − 9 = (x − 3)(x + 3), so x = ±3.\n\n**When a is not 1**, e.g. 2x² + 7x + 3 = 0:\n1. Multiply a × c: 2 × 3 = 6.\n2. Find two numbers that multiply to 6 and add to 7: **6 and 1**.\n3. Split the middle term: 2x² + 6x + x + 3.\n4. Factorise in pairs: 2x(x + 3) + 1(x + 3) = **(2x + 1)(x + 3)**.\n5. Solve: x = −½ or x = −3.\n\n**Common factor first:** x² = 5x becomes x² − 5x = 0, so x(x − 5) = 0 and **x = 0 or x = 5**. Never divide both sides by x: you would lose the root x = 0."
      },
      {
        title: "The quadratic formula",
        body: "When it will not factorise, use:\n\n**x = (−b ± √(b² − 4ac)) ÷ 2a**\n\nSolve 2x² − 3x − 4 = 0: a = 2, b = −3, c = −4.\n- b² − 4ac = 9 + 32 = 41\n- x = (3 ± √41) ÷ 4\n- **x ≈ 2.35 or x ≈ −0.85** (2 d.p.)\n\nThe **discriminant** b² − 4ac tells you how many solutions: positive → two, zero → one, negative → none (no real roots).\n\nThe formula always works, so use it when the question asks for answers \"to 2 decimal places\" or \"to 3 significant figures\": that wording is a hint that the quadratic does not factorise."
      },
      {
        title: "Completing the square",
        body: "**Completing the square** rewrites x² + bx + c as **(x + p)² + q**.\n\nHalve the coefficient of x, then correct for the extra number you created:\n\nx² + 6x + 2 = (x + 3)² − 9 + 2 = **(x + 3)² − 7**\n\n(Because (x + 3)² = x² + 6x + 9, we must subtract the 9 again.)\n\n**Using it to solve:** (x + 3)² − 7 = 0 → (x + 3)² = 7 → x + 3 = ±√7 → **x = −3 ± √7** (x ≈ −0.35 or −5.65).\n\n**Using it to find the turning point:** y = (x + 3)² − 7 is smallest when the bracket is zero, at x = −3. The **minimum point** is **(−3, −7)** and the line of symmetry is **x = −3**.\n\n**When a is not 1**, take a out of the x terms first:\n2x² − 8x + 3 = 2(x² − 4x) + 3 = 2[(x − 2)² − 4] + 3 = **2(x − 2)² − 5**, with minimum point (2, −5)."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (factorising, a ≠ 1).** Solve 3x² − 10x − 8 = 0.\n- ac = −24. Two numbers multiplying to −24 and adding to −10: **−12 and 2**.\n- 3x² − 12x + 2x − 8 = 3x(x − 4) + 2(x − 4) = (3x + 2)(x − 4)\n- **x = 4 or x = −⅔**\n\n**Example 2 (formula).** Solve x² − 4x − 7 = 0, giving answers to 2 decimal places.\n- a = 1, b = −4, c = −7. Discriminant = 16 + 28 = 44.\n- x = (4 ± √44)/2 = (4 ± 6.633…)/2\n- **x = 5.32 or x = −1.32**\n\n**Example 3 (completing the square).** Write x² − 10x + 18 in the form (x − p)² − q and state the minimum point.\n- x² − 10x + 18 = (x − 5)² − 25 + 18 = **(x − 5)² − 7**\n- Minimum point **(5, −7)**. Solving (x − 5)² = 7 gives x = 5 ± √7 ≈ 7.65 or 2.35.\n\n**Example 4 (forming a quadratic).** A right-angled triangle has sides x cm, (x + 7) cm and hypotenuse (x + 8) cm. Find x.\n- Pythagoras: x² + (x + 7)² = (x + 8)²\n- x² + x² + 14x + 49 = x² + 16x + 64\n- x² − 2x − 15 = 0 → (x − 5)(x + 3) = 0\n- x = 5 (reject x = −3, a length cannot be negative). Sides **5, 12, 13 cm**. Check: 25 + 144 = 169 ✓\n\n**Example 5 (a ball in the air).** A ball's height is h = 20t − 5t² metres after t seconds. When is it 15 m high?\n- 5t² − 20t + 15 = 0 → t² − 4t + 3 = 0 → (t − 1)(t − 3) = 0\n- **t = 1 s (going up) and t = 3 s (coming down)**: both answers make sense here."
      },
      {
        title: "Common mistakes",
        body: "- **Not setting the equation to zero.** x² + 3x = 10 must become x² + 3x − 10 = 0 before you factorise. \"(x)(x + 3) = 10, so x = 10\" is wrong.\n- **Dividing by x.** From x² = 3x, dividing by x loses the solution x = 0. Factorise instead.\n- **Sign errors in the formula.** With b = −3, −b is **+3** and b² is **+9**. Put negative values in brackets: (−3)² − 4(2)(−4).\n- **Dividing only part of the top by 2a.** The whole of −b ± √(b² − 4ac) is divided by 2a; use a long fraction line or brackets on the calculator.\n- **Forgetting to subtract the square** when completing the square: x² + 6x + 2 is (x + 3)² − 7, not (x + 3)² + 2.\n- **Keeping impossible answers.** In a problem about lengths, ages or numbers of people, reject negative or non-whole answers and say why.\n\n**Exam tip:** a quick check by substituting your answer back into the original equation costs a few seconds and often saves several marks."
      }
    ],
    facts: [
      {
        name: "Quadratic formula",
        note: "x = (−b ± √(b² − 4ac)) ÷ 2a."
      },
      {
        name: "Discriminant",
        note: "b² − 4ac: positive two roots, zero one root, negative no real roots."
      },
      {
        name: "Factorising x² + bx + c",
        note: "Find two numbers that multiply to c and add to b."
      },
      {
        name: "Completing the square",
        note: "x² + bx + c = (x + b/2)² − (b/2)² + c."
      },
      {
        name: "Turning point",
        note: "y = (x + p)² + q has its minimum point at (−p, q) and line of symmetry x = −p."
      },
      {
        name: "Factorising ax² + bx + c",
        note: "Find two numbers that multiply to ac and add to b, split the middle term, then factorise in pairs."
      }
    ],
    quiz: [
      {
        q: "Solve x² − 7x + 12 = 0",
        options: [
          "x = 3 or 4",
          "x = −3 or −4",
          "x = 2 or 6",
          "x = 1 or 12"
        ],
        answer: 0,
        why: "(x − 3)(x − 4) = 0."
      },
      {
        q: "Factorise x² − 25",
        options: [
          "(x − 5)²",
          "(x − 5)(x + 5)",
          "(x + 25)(x − 1)",
          "x(x − 25)"
        ],
        answer: 1,
        why: "Difference of two squares."
      },
      {
        q: "The discriminant of x² + 2x + 5 is:",
        options: [
          "−16",
          "24",
          "16",
          "−4"
        ],
        answer: 0,
        why: "4 − 20 = −16, so no real roots."
      },
      {
        q: "Solve x² = 3x",
        options: [
          "x = 3",
          "x = 0 or 3",
          "x = ±3",
          "x = 0"
        ],
        answer: 1,
        why: "x² − 3x = 0 → x(x − 3) = 0."
      },
      {
        q: "Factorise 2x² + 7x + 3.",
        options: [
          "(2x + 3)(x + 1)",
          "(2x + 1)(x + 3)",
          "(x + 3)(x + 1)",
          "(2x − 1)(x − 3)"
        ],
        answer: 1,
        why: "(2x + 1)(x + 3) = 2x² + 6x + x + 3 = 2x² + 7x + 3."
      },
      {
        q: "Write x² + 8x + 5 in the form (x + p)² + q.",
        options: [
          "(x + 8)² − 59",
          "(x + 4)² + 5",
          "(x + 4)² − 11",
          "(x + 4)² − 21"
        ],
        answer: 2,
        why: "(x + 4)² = x² + 8x + 16, so subtract 16 and add 5: (x + 4)² − 11."
      },
      {
        q: "What is the turning point of y = (x − 2)² + 3?",
        options: [
          "(−2, 3)",
          "(2, −3)",
          "(3, 2)",
          "(2, 3)"
        ],
        answer: 3,
        why: "The bracket is zero when x = 2, giving the minimum value y = 3."
      },
      {
        q: "How many real roots does x² − 6x + 9 = 0 have?",
        options: [
          "One (a repeated root)",
          "Two",
          "None",
          "Three"
        ],
        answer: 0,
        why: "The discriminant is 36 − 36 = 0, so there is one repeated root, x = 3."
      },
      {
        q: "Solve (x − 3)(2x + 5) = 0.",
        options: [
          "x = −3 or x = 5/2",
          "x = 3 or x = 5/2",
          "x = 3 or x = −5/2",
          "x = −3 or x = −5/2"
        ],
        answer: 2,
        why: "x − 3 = 0 gives x = 3 and 2x + 5 = 0 gives x = −5/2."
      },
      {
        q: "The product of two consecutive positive whole numbers is 56. What is the smaller number?",
        options: [
          "8",
          "6",
          "28",
          "7"
        ],
        answer: 3,
        why: "n(n + 1) = 56 gives n² + n − 56 = 0, (n + 8)(n − 7) = 0, so n = 7."
      }
    ],
    written: {
      prompt: "A rectangular garden is 3 m longer than it is wide. Its area is 40 m². Form a quadratic equation, solve it, and find the dimensions of the garden.",
      outline: "Width x, length x + 3. x(x + 3) = 40 → x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0 → x = 5 (reject −8). Garden 5 m by 8 m. Rejection of negative root explained."
    },
    practice: [
      {
        prompt: "(a) Solve x² + x − 20 = 0 by factorising. (b) Solve 2x² + 5x − 1 = 0, giving your answers to 2 decimal places.",
        outline: "(a) (x + 5)(x − 4) = 0 [1]; x = 4 or x = −5 [1]. (b) a = 2, b = 5, c = −1 [1]; discriminant 25 + 8 = 33 [1]; x = (−5 ± √33)/4 [1]; x = 0.19 or x = −2.69 [1]. Total 6."
      },
      {
        prompt: "(a) Write x² − 6x + 1 in the form (x − p)² − q. (b) Write down the minimum point of y = x² − 6x + 1. (c) Hence solve x² − 6x + 1 = 0, leaving your answers in simplified surd form. (d) A ball's height after t seconds is h = 20t − 5t² metres. Find when it is 15 m above the ground, and explain why there are two answers.",
        outline: "(a) (x − 3)² − 9 + 1 = (x − 3)² − 8 [2]. (b) (3, −8) [1]. (c) (x − 3)² = 8, x = 3 ± √8 [1] = 3 ± 2√2 [1]. (d) 5t² − 20t + 15 = 0 → t² − 4t + 3 = 0 [1] → t = 1 or t = 3 [1]; once on the way up and once on the way down [1]. Total 8."
      }
    ],
    cards: [
      [
        "Quadratic formula",
        "x = (−b ± √(b² − 4ac)) / 2a"
      ],
      [
        "Discriminant negative means ...",
        "No real roots."
      ],
      [
        "First step before factorising",
        "Rearrange so the equation equals zero."
      ],
      [
        "Factorising ax² + bx + c when a ≠ 1",
        "Two numbers multiplying to ac and adding to b; split the middle term; factorise in pairs."
      ],
      [
        "Complete the square: x² + 6x + 2",
        "(x + 3)² − 7"
      ],
      [
        "Turning point of y = (x + p)² + q",
        "(−p, q), a minimum"
      ],
      [
        "Why reject a negative root in a length problem?",
        "A length cannot be negative."
      ]
    ]
  },
  {
    id: "functions-g10",
    grade: 10,
    title: "Functions and graphs",
    summary: "Function notation, composite and inverse functions, and drawing and using the graphs of common functions.",
    sections: [
      {
        title: "Function notation, composite and inverse",
        body: "A **function** turns each input into one output. f(x) = 2x + 3 means “double, then add 3”.\n\n- f(4) = 2(4) + 3 = **11**\n- f(−1) = −2 + 3 = **1**\n\n**Composite function:** fg(x) means **do g first, then f**.\n\nWith f(x) = 2x + 3 and g(x) = x²:\n- fg(2) = f(4) = **11**\n- gf(2) = g(7) = **49** (order matters!)\n- fg(x) = 2x² + 3\n\n**Inverse function** f⁻¹ undoes f. To find it:\n1. Write y = 2x + 3\n2. Make x the subject: x = (y − 3)/2\n3. Swap letters: **f⁻¹(x) = (x − 3)/2**\n\nCheck: f(4) = 11 and f⁻¹(11) = 8/2 = 4 ✓\n\n**Domain:** some inputs are not allowed. f(x) = 3/(x + 4) has no value at x = −4 (division by zero), so we write **x ≠ −4**. Similarly √x needs x ≥ 0.\n\n**The graph of f⁻¹** is the **reflection** of the graph of f in the line **y = x**, because inputs and outputs swap places."
      },
      {
        title: "Shapes of graphs",
        body: "Recognise these shapes:\n\n| Function | Shape |\n|---|---|\n| y = mx + c | straight line, gradient m, crosses y-axis at c |\n| y = ax² + bx + c | **parabola**: U-shape if a > 0, ∩-shape if a < 0 |\n| y = ax³ + … | S-shaped **cubic** curve |\n| y = k/x | **reciprocal**: two branches, never touching the axes (asymptotes) |\n| y = aˣ | **exponential**: rises ever more steeply, passes through (0, 1) |\n\n**Drawing a curve:** make a table of values, plot carefully, and join with a **smooth curve** (not straight segments).\n\n**Gradient of a curve** at a point: draw a **tangent** there and find its gradient (rise ÷ run)."
      },
      {
        title: "Solving equations with graphs",
        body: "The solutions of f(x) = 0 are where the graph **crosses the x-axis**.\n\nFor y = x² − 2x − 3:\n\n| x | −2 | −1 | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|---|---|\n| y | 5 | 0 | −3 | −4 | −3 | 0 | 5 |\n\n- Roots: **x = −1 and x = 3**\n- Line of symmetry **x = 1**; minimum point **(1, −4)**\n\nTo solve a different equation, rearrange it into **curve = line**. For x² − 2x − 3 = 2x − 3, draw the line y = 2x − 3 on the same axes. The graphs meet at **x = 0 and x = 4**, which are the solutions."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (composite functions).** f(x) = 3x − 1 and g(x) = x² + 2.\n- (a) gf(2): f(2) = 5, then g(5) = 25 + 2 = **27**\n- (b) fg(x) = f(x² + 2) = 3(x² + 2) − 1 = **3x² + 5**\n- (c) Solve fg(x) = 32: 3x² + 5 = 32 → x² = 9 → **x = 3 or x = −3**\n\n**Example 2 (inverse with x twice).** f(x) = (2x + 1)/(x − 3), x ≠ 3. Find f⁻¹(x).\n- y = (2x + 1)/(x − 3)\n- y(x − 3) = 2x + 1 → xy − 3y = 2x + 1\n- xy − 2x = 3y + 1 → x(y − 2) = 3y + 1 → x = (3y + 1)/(y − 2)\n- **f⁻¹(x) = (3x + 1)/(x − 2)**, x ≠ 2\n- Check: f(4) = 9/1 = 9 and f⁻¹(9) = 28/7 = 4 ✓\n\n**Example 3 (a cubic graph).** Draw y = x³ − 3x for −2 ≤ x ≤ 2.\n\n| x | −2 | −1 | 0 | 1 | 2 |\n|---|---|---|---|---|---|\n| y | −2 | 2 | 0 | −2 | 2 |\n\n- The curve has a **maximum** at (−1, 2) and a **minimum** at (1, −2).\n- To solve x³ − 3x = 1, draw the line **y = 1**. It crosses the curve three times, at about **x ≈ −1.5, −0.3 and 1.9**.\n\n**Example 4 (choosing the line).** You have the graph of y = x² − 5x + 1. Which line solves x² − 3x − 2 = 0?\n- Write curve = line: x² − 5x + 1 = **?**\n- Subtract the equation you want: (x² − 5x + 1) − (x² − 3x − 2) = −2x + 3\n- So draw **y = 3 − 2x**; the x-coordinates of the crossing points are the solutions."
      },
      {
        title: "Common mistakes",
        body: "- **Doing composite functions in the wrong order.** fg(x) means g **first**. Read it from the inside out, like f(g(x)).\n- **Confusing f⁻¹(x) with 1/f(x).** The inverse undoes f; it is not the reciprocal. If f(x) = 2x, then f⁻¹(x) = x/2, but 1/f(x) = 1/(2x).\n- **Forgetting to swap x and y** at the end of finding an inverse, so the answer is left in terms of y.\n- **Joining plotted points with a ruler.** Curves must be smooth; a quadratic has a rounded bottom, not a sharp point.\n- **Mis-plotting negative values.** In tables, (−2)² = 4 but −2² on some calculators gives −4. Use brackets.\n- **Reading graph solutions too precisely.** Answers from a graph are estimates; give them to the accuracy of the grid (often 1 decimal place).\n\n**Exam tip:** when asked to \"use your graph\", draw the extra line on the graph itself and mark the crossing points clearly; the examiner looks for the line."
      }
    ],
    facts: [
      {
        name: "Composite function",
        note: "fg(x) = f(g(x)): apply g first, then f."
      },
      {
        name: "Inverse function",
        note: "Write y = f(x), make x the subject, then swap x and y. f⁻¹ undoes f."
      },
      {
        name: "Graph shapes",
        note: "Linear: line; quadratic: parabola; cubic: S-shape; reciprocal y = k/x: two branches with asymptotes on the axes."
      },
      {
        name: "Graphical solutions",
        note: "Solutions of f(x) = g(x) are the x-values where the two graphs intersect."
      },
      {
        name: "Domain",
        note: "Exclude any x that makes a denominator zero or puts a negative number under a square root, e.g. 3/(x + 4) needs x ≠ −4."
      },
      {
        name: "Graph of the inverse",
        note: "The graph of y = f⁻¹(x) is the reflection of y = f(x) in the line y = x."
      }
    ],
    quiz: [
      {
        q: "If f(x) = 3x − 5, what is f(−2)?",
        options: [
          "1",
          "−1",
          "11",
          "−11"
        ],
        answer: 3,
        why: "3(−2) − 5 = −6 − 5 = −11."
      },
      {
        q: "f(x) = x + 4 and g(x) = 2x. Find fg(3).",
        options: [
          "10",
          "14",
          "7",
          "24"
        ],
        answer: 0,
        why: "g(3) = 6 first, then f(6) = 10."
      },
      {
        q: "f(x) = (x + 1)/2. What is f⁻¹(x)?",
        options: [
          "2x + 1",
          "2x − 1",
          "(x − 1)/2",
          "1/(x + 1)"
        ],
        answer: 1,
        why: "y = (x + 1)/2 gives x = 2y − 1, so f⁻¹(x) = 2x − 1."
      },
      {
        q: "What does the graph of y = 6/x look like?",
        options: [
          "A straight line through the origin",
          "A U-shaped parabola",
          "Two curves in opposite quadrants that approach the axes",
          "An S-shaped cubic"
        ],
        answer: 2,
        why: "y = k/x is a reciprocal graph with two branches and the axes as asymptotes."
      },
      {
        q: "f(x) = x² − 1 and g(x) = 2x + 1. Find gf(3).",
        options: [
          "17",
          "48",
          "13",
          "15"
        ],
        answer: 0,
        why: "f(3) = 8 first, then g(8) = 17."
      },
      {
        q: "f(x) = 5 − 2x. Find f⁻¹(x).",
        options: [
          "(x − 5)/2",
          "(5 − x)/2",
          "5 + 2x",
          "1/(5 − 2x)"
        ],
        answer: 1,
        why: "y = 5 − 2x gives x = (5 − y)/2; swapping letters gives (5 − x)/2."
      },
      {
        q: "Which value of x must be excluded from the domain of f(x) = 3/(x + 4)?",
        options: [
          "x = 4",
          "x = 3",
          "x = −4",
          "x = 0"
        ],
        answer: 2,
        why: "x = −4 makes the denominator zero."
      },
      {
        q: "Where does the graph of y = 2ˣ cross the y-axis?",
        options: [
          "(0, 0)",
          "(0, 2)",
          "(2, 0)",
          "(0, 1)"
        ],
        answer: 3,
        why: "2⁰ = 1, so the curve passes through (0, 1)."
      },
      {
        q: "The graph of y = f⁻¹(x) is a reflection of y = f(x) in…",
        options: [
          "the x-axis",
          "the line y = x",
          "the y-axis",
          "the origin"
        ],
        answer: 1,
        why: "An inverse swaps inputs and outputs, which reflects the graph in y = x."
      },
      {
        q: "You have drawn y = x² − 5x + 1. Which straight line should you draw to solve x² − 3x − 2 = 0?",
        options: [
          "y = 3 − 2x",
          "y = 2x − 3",
          "y = 2x + 3",
          "y = −2x − 3"
        ],
        answer: 0,
        why: "x² − 5x + 1 = 3 − 2x rearranges to x² − 3x − 2 = 0."
      }
    ],
    written: {
      prompt: "(a) Copy and complete a table of values for y = x² − 2x − 3 for x = −2 to 4. (b) Draw the graph. (c) Use it to solve x² − 2x − 3 = 0. (d) By drawing a suitable straight line, solve x² − 4x = 0, and state the equation of the line you used.",
      outline: "(a) y = 5, 0, −3, −4, −3, 0, 5. (b) Smooth U-shaped curve, minimum (1, −4). (c) x = −1 or x = 3. (d) x² − 4x = 0 is the same as x² − 2x − 3 = 2x − 3, so draw y = 2x − 3; intersections at x = 0 and x = 4."
    },
    practice: [
      {
        prompt: "f(x) = 4x − 3 and g(x) = x/2. Find (a) f(2), (b) fg(6), (c) f⁻¹(x), (d) gf(x).",
        outline: "(a) 5 [1]. (b) g(6) = 3, f(3) = 9 [2]. (c) y = 4x − 3 → x = (y + 3)/4, so f⁻¹(x) = (x + 3)/4 [2]. (d) (4x − 3)/2 [1]. Total 6."
      },
      {
        prompt: "f(x) = (2x + 1)/(x − 3), x ≠ 3. (a) Find f(5). (b) Find f⁻¹(x). (c) Which value of x must be excluded from the domain of f⁻¹? (d) Solve f(x) = 3.",
        outline: "(a) 11/2 = 5.5 [1]. (b) y(x − 3) = 2x + 1 → xy − 2x = 3y + 1 → x = (3y + 1)/(y − 2) [2], so f⁻¹(x) = (3x + 1)/(x − 2) [1]. (c) x = 2 [1]. (d) 2x + 1 = 3(x − 3) [1] → 2x + 1 = 3x − 9 → x = 10 [1]; check 21/7 = 3 [1]. Total 8."
      }
    ],
    cards: [
      [
        "fg(x): which function first?",
        "g first, then f."
      ],
      [
        "Steps to find f⁻¹(x)",
        "y = f(x), make x the subject, swap x and y."
      ],
      [
        "Shape of y = x² with a > 0",
        "U-shaped parabola."
      ],
      [
        "Roots of f(x) = 0 on a graph",
        "Where the curve crosses the x-axis."
      ],
      [
        "The graph of f⁻¹",
        "The reflection of the graph of f in the line y = x."
      ],
      [
        "Is f⁻¹(x) the same as 1/f(x)?",
        "No. f⁻¹ undoes f; 1/f(x) is the reciprocal."
      ],
      [
        "Gradient of a curve at a point",
        "Draw the tangent there and work out rise ÷ run."
      ],
      [
        "Domain of f(x) = 1/(x − 2)",
        "All x except x = 2."
      ]
    ]
  },
  {
    id: "trigonometry",
    grade: 10,
    title: "Trigonometry in right-angled triangles",
    summary: "Sine, cosine and tangent, finding sides and angles, and angles of elevation.",
    sections: [
      {
        title: "SOH CAH TOA",
        body: "Label the sides from the angle θ: **hypotenuse** (longest), **opposite** (facing θ), **adjacent** (next to θ).\n\n- **sin θ = Opposite ÷ Hypotenuse**\n- **cos θ = Adjacent ÷ Hypotenuse**\n- **tan θ = Opposite ÷ Adjacent**\n\n**Finding a side:** θ = 35°, hypotenuse = 12 cm, find the opposite. sin 35° = O ÷ 12, so O = 12 × sin 35° ≈ **6.88 cm**.\n\n**Finding an angle:** opposite = 5, adjacent = 8. tan θ = 5/8, θ = tan⁻¹(0.625) ≈ **32.0°**.\n\n**Choosing the ratio:** label the two sides you know or want (O, A or H) and pick the ratio that uses exactly those two.\n\n| Sides involved | Ratio |\n|---|---|\n| O and H | sin |\n| A and H | cos |\n| O and A | tan |\n\n**Finding the hypotenuse or adjacent** means the unknown is on the **bottom** of the fraction: from cos 50° = 6/H, H = 6 ÷ cos 50° ≈ 9.33 cm. Divide, do not multiply."
      },
      {
        title: "Elevation and depression",
        body: "The **angle of elevation** is measured **up** from the horizontal; the **angle of depression** is measured **down** from the horizontal.\n\n*From 50 m away, the angle of elevation of the top of a tower is 28°. Height = 50 × tan 28° ≈ 26.6 m.*\n\nAlways draw a diagram, mark the right angle, and make sure your calculator is in **degrees** mode.\n\nThe angle of depression from B down to A **equals** the angle of elevation from A up to B, because they are **alternate angles** between two horizontal (parallel) lines.\n\n**Two-triangle problems:** when you are given two angles of elevation from two places, work through one triangle first, or call the unknown height h and write two equations (see Example 5 below)."
      },
      {
        title: "Pythagoras and exact values",
        body: "**Pythagoras' theorem** links the three sides of a right-angled triangle: **a² + b² = c²**, where c is the hypotenuse.\n\n- Longest side: square, **add**, square root. Sides 6 and 8: c² = 36 + 64 = 100, c = **10**.\n- Shorter side: square, **subtract**, square root. Hypotenuse 13, one side 12: a² = 169 − 144 = 25, a = **5**.\n\nUse Pythagoras when the question involves **only sides**; use trigonometry when an **angle** is involved.\n\n**Exact values** (worth learning for non-calculator questions):\n\n| θ | 30° | 45° | 60° |\n|---|---|---|---|\n| sin θ | ½ | 1/√2 | √3/2 |\n| cos θ | √3/2 | 1/√2 | ½ |\n| tan θ | 1/√3 | 1 | √3 |\n\nThey come from half an equilateral triangle (30° and 60°) and from a right-angled isosceles triangle (45°)."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (find the opposite).** Angle 40°, adjacent 9 cm. Find the opposite side.\n- O and A → **tan**. tan 40° = O/9\n- O = 9 × tan 40° = 9 × 0.8391 = **7.55 cm**\n\n**Example 2 (find the hypotenuse).** Angle 25°, opposite 7 cm.\n- O and H → **sin**. sin 25° = 7/H\n- H = 7 ÷ sin 25° = 7 ÷ 0.4226 = **16.6 cm**\n\n**Example 3 (find an angle).** Hypotenuse 13 cm, adjacent 5 cm.\n- cos θ = 5/13 = 0.3846\n- θ = cos⁻¹(0.3846) = **67.4°**\n\n**Example 4 (depression).** From the top of a cliff 45 m high, the angle of depression of a fishing boat is 12°. How far is the boat from the foot of the cliff?\n- The angle of elevation from the boat to the cliff top is also 12° (alternate angles).\n- tan 12° = 45/d, so d = 45 ÷ tan 12° = 45 ÷ 0.2126 = **212 m** (3 s.f.)\n\n**Example 5 (two triangles).** From A the angle of elevation of the top of a mast is 30°. From B, 20 m nearer, it is 45°. Find the height h.\n- In the 45° triangle, tan 45° = 1, so the distance from B to the foot is **h**.\n- In the 30° triangle, tan 30° = h/(h + 20), so h = (h + 20) × 0.5774\n- h = 0.5774h + 11.547 → 0.4226h = 11.547 → h = **27.3 m**"
      },
      {
        title: "Common mistakes",
        body: "- **Calculator in the wrong mode.** In radians, sin 30 gives −0.988. Check for a small D or DEG on the screen.\n- **Labelling the sides from the wrong angle.** \"Opposite\" and \"adjacent\" change with the angle; the hypotenuse never does.\n- **Multiplying when you should divide.** If the unknown is the hypotenuse (or is on the bottom of the fraction), you divide.\n- **Using sin instead of sin⁻¹ for an angle.** To find an angle you need the inverse key (SHIFT sin).\n- **Measuring depression from the vertical.** Angles of elevation and depression are always measured from the **horizontal**.\n- **Rounding too early.** Keep the full value of tan 30° on the calculator in a multi-step problem; round only the final answer.\n\n**Exam tip:** always draw and label a diagram, even if one is given, and write the ratio you are using (for example \"tan 40° = O/9\") before calculating: it earns method marks."
      }
    ],
    facts: [
      {
        name: "SOH CAH TOA",
        note: "sin = O/H, cos = A/H, tan = O/A."
      },
      {
        name: "Finding an angle",
        note: "Use the inverse function: sin⁻¹, cos⁻¹ or tan⁻¹."
      },
      {
        name: "Angle of elevation",
        note: "Measured upwards from the horizontal."
      },
      {
        name: "Pythagoras' theorem",
        note: "In a right-angled triangle a² + b² = c², where c is the hypotenuse."
      },
      {
        name: "Exact values",
        note: "sin 30° = cos 60° = ½; tan 45° = 1; sin 60° = cos 30° = √3/2; sin 45° = cos 45° = 1/√2."
      },
      {
        name: "Angle of depression",
        note: "Measured down from the horizontal; it equals the angle of elevation from the other point (alternate angles)."
      }
    ],
    quiz: [
      {
        q: "Which ratio uses opposite and adjacent?",
        options: [
          "sin",
          "cos",
          "tan",
          "none"
        ],
        answer: 2,
        why: "tan = opposite ÷ adjacent."
      },
      {
        q: "Hypotenuse 10, angle 30°. Opposite side?",
        options: [
          "5",
          "8.66",
          "17.3",
          "20"
        ],
        answer: 0,
        why: "10 × sin 30° = 10 × 0.5 = 5."
      },
      {
        q: "cos θ = 0.5. θ = ?",
        options: [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        answer: 2,
        why: "cos 60° = 0.5."
      },
      {
        q: "The angle of depression is measured:",
        options: [
          "up from horizontal",
          "down from horizontal",
          "from vertical",
          "from the ground up"
        ],
        answer: 1,
        why: "Depression looks down from the horizontal."
      },
      {
        q: "A right-angled triangle has hypotenuse 13 cm and one other side 5 cm. How long is the third side?",
        options: [
          "8 cm",
          "18 cm",
          "√194 cm",
          "12 cm"
        ],
        answer: 3,
        why: "169 − 25 = 144 and √144 = 12."
      },
      {
        q: "Angle 25°, opposite side 7 cm. How long is the hypotenuse?",
        options: [
          "16.6 cm",
          "2.96 cm",
          "15.0 cm",
          "3.26 cm"
        ],
        answer: 0,
        why: "H = 7 ÷ sin 25° ≈ 16.6 cm."
      },
      {
        q: "tan θ = 1. What is θ?",
        options: [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        answer: 1,
        why: "Opposite and adjacent are equal in a right-angled isosceles triangle, so θ = 45°."
      },
      {
        q: "A cliff is 45 m high. The angle of depression from its top to a boat is 12°. How far is the boat from the foot of the cliff?",
        options: [
          "9.57 m",
          "44.0 m",
          "212 m",
          "216 m"
        ],
        answer: 2,
        why: "d = 45 ÷ tan 12° ≈ 212 m."
      },
      {
        q: "How does the angle of elevation from A to B compare with the angle of depression from B to A?",
        options: [
          "They are equal (alternate angles)",
          "They add up to 90°",
          "They add up to 180°",
          "The depression is always larger"
        ],
        answer: 0,
        why: "Both are measured from parallel horizontal lines, so they are alternate angles."
      },
      {
        q: "Angle 40°, adjacent side 9 cm. How long is the opposite side?",
        options: [
          "5.79 cm",
          "6.89 cm",
          "10.7 cm",
          "7.55 cm"
        ],
        answer: 3,
        why: "Opposite = 9 × tan 40° ≈ 7.55 cm."
      }
    ],
    written: {
      prompt: "A ladder 6 m long rests against a wall, making an angle of 72° with the ground. How high up the wall does it reach, and how far is its foot from the wall? Give answers to 2 decimal places.",
      outline: "Height = 6 sin 72° ≈ 5.71 m. Distance = 6 cos 72° ≈ 1.85 m. Diagram/labels, correct ratios, rounding and units."
    },
    practice: [
      {
        prompt: "Triangle PQR has a right angle at Q. PQ = 8 cm and QR = 15 cm. (a) Find PR. (b) Find angle PRQ to 1 decimal place.",
        outline: "(a) PR² = 64 + 225 = 289 [1], PR = 17 cm [1]. (b) tan PRQ = 8/15 [1]; angle = 28.1° [1]. Total 4."
      },
      {
        prompt: "From a point A on level ground, the angle of elevation of the top of a mobile phone mast is 30°. From B, 20 m nearer the mast, the angle of elevation is 45°. Let the height of the mast be h metres. (a) Explain why the distance from B to the foot of the mast is h metres. (b) Show that h = (h + 20) tan 30°. (c) Find h, correct to 3 significant figures.",
        outline: "(a) tan 45° = 1, so height = distance [1]. (b) From A the distance is h + 20 and tan 30° = h/(h + 20) [2]. (c) h = 0.5774h + 11.55 [1]; 0.4226h = 11.55 [1]; h = 27.3 m [1]. Total 6."
      }
    ],
    cards: [
      [
        "sin θ =",
        "Opposite ÷ Hypotenuse"
      ],
      [
        "tan 45° =",
        "1"
      ],
      [
        "Calculator mode for these questions",
        "Degrees."
      ],
      [
        "Pythagoras' theorem",
        "a² + b² = c² (c is the hypotenuse)"
      ],
      [
        "sin 30°",
        "½"
      ],
      [
        "Elevation from A to B compared with depression from B to A",
        "They are equal (alternate angles)."
      ],
      [
        "Unknown hypotenuse: multiply or divide?",
        "Divide, e.g. H = O ÷ sin θ."
      ]
    ]
  },
  {
    id: "sine-cosine-rule",
    grade: 10,
    title: "Sine rule, cosine rule and area of a triangle",
    summary: "Finding sides, angles and areas in triangles that have no right angle.",
    sections: [
      {
        title: "The sine rule",
        body: "Label the triangle so that side **a** is opposite angle **A**, side **b** opposite **B** and side **c** opposite **C**.\n\n**Sine rule:** a/sin A = b/sin B = c/sin C\n\nUse it when you know a **side and its opposite angle**, plus one more side or angle.\n\n**Example:** A = 40°, B = 65°, a = 8 cm. Find b.\n- b/sin 65° = 8/sin 40°\n- b = 8 × sin 65° ÷ sin 40° = 8 × 0.9063 ÷ 0.6428\n- **b ≈ 11.3 cm**\n\nTo find an angle, flip it: sin A/a = sin B/b.\n\nCareful: sin x = 0.5 has two answers between 0° and 180° (30° and 150°). When finding an angle, the cosine rule avoids this problem."
      },
      {
        title: "The cosine rule",
        body: "**Cosine rule:** a² = b² + c² − 2bc cos A\n\nUse it when you know **two sides and the angle between them** (to find the third side) or **all three sides** (to find an angle).\n\n**Finding a side:** b = 5 cm, c = 7 cm, A = 60°.\n- a² = 25 + 49 − 2 × 5 × 7 × cos 60° = 74 − 35 = 39\n- **a = √39 ≈ 6.24 cm**\n\n**Finding an angle:** rearrange to **cos A = (b² + c² − a²)/2bc**.\n\nSides 5, 6 and 7 cm; find the angle C opposite 7:\n- cos C = (25 + 36 − 49)/(2 × 5 × 6) = 12/60 = 0.2\n- **C ≈ 78.5°**\n\nA negative cosine means the angle is **obtuse** (between 90° and 180°)."
      },
      {
        title: "Area of a triangle",
        body: "**Area = ½ab sin C**: two sides and the angle **between** them.\n\nFor the 5, 6, 7 triangle above: area = ½ × 5 × 6 × sin 78.5° ≈ 15 × 0.980 ≈ **14.7 cm²**.\n\n**Choosing the rule:**\n\n| You know | You want | Use |\n|---|---|---|\n| 2 sides + included angle | third side | cosine rule |\n| 3 sides | an angle | cosine rule |\n| a side and its opposite angle + one more | side or angle | sine rule |\n| 2 sides + included angle | area | ½ab sin C |\n\nThese rules are often used with **bearings**: draw a clear diagram, mark north lines, and find the angle inside the triangle first."
      },
      {
        title: "Obtuse angles and the ambiguous case",
        body: "The rules work for **any** triangle, including those with an obtuse angle. For angles between 90° and 180°:\n\n- **sin(180° − x) = sin x**, so sin 150° = sin 30° = 0.5 (sine is **positive**)\n- **cos(180° − x) = −cos x**, so cos 120° = −cos 60° = −0.5 (cosine is **negative**)\n\nThis is why the cosine rule is reliable for angles: a negative cosine automatically gives an obtuse angle.\n\n**The ambiguous case of the sine rule.** A = 30°, a = 6 cm, b = 10 cm. Find B.\n- sin B = 10 × sin 30° ÷ 6 = 0.8333\n- Calculator: B = 56.4°. But 180° − 56.4° = **123.6°** also has this sine.\n- Both fit: 30° + 123.6° is less than 180°. So **two different triangles** are possible.\n\n**Quick test:** if the side opposite the angle you are finding is the **shorter** of the two known sides, the angle must be acute and there is only one answer. Remember too that the **largest angle is opposite the longest side**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (sine rule, angle).** In triangle ABC, a = 9 cm, b = 7 cm and A = 70°. Find B and C.\n- sin B/7 = sin 70°/9 → sin B = 7 × 0.9397 ÷ 9 = 0.7309\n- B = **47.0°** (only answer: b < a, so B < A)\n- C = 180° − 70° − 47.0° = **63.0°**\n\n**Example 2 (cosine rule with an obtuse angle).** b = 8 cm, c = 11 cm, A = 115°. Find a.\n- a² = 8² + 11² − 2 × 8 × 11 × cos 115°\n- = 64 + 121 − 176 × (−0.4226) = 185 + 74.4 = 259.4\n- a = **16.1 cm** (notice the minus times minus makes the side longer)\n\n**Example 3 (bearings).** A boat leaves harbour H and sails 12 km on a bearing of 060° to A, then 9 km on a bearing of 120° to B. How far is B from H?\n- At A, the bearing back to H is 240°. The angle between the two legs is 240° − 120° = **120°**.\n- HB² = 12² + 9² − 2 × 12 × 9 × cos 120° = 144 + 81 + 108 = 333\n- HB = √333 = **18.2 km**\n\n**Example 4 (three sides, then area).** A triangular field has sides 40 m, 55 m and 70 m. Find its largest angle and its area.\n- Largest angle C is opposite 70 m: cos C = (40² + 55² − 70²)/(2 × 40 × 55) = (1600 + 3025 − 4900)/4400 = −275/4400 = −0.0625\n- C = **93.6°** (obtuse, as the negative cosine shows)\n- Area = ½ × 40 × 55 × sin 93.6° = 1100 × 0.998 ≈ **1 098 m²** (1 100 m² to 3 s.f.)"
      },
      {
        title: "Common mistakes",
        body: "- **Using the sine rule with no matching pair.** You need a side **and its opposite angle**. If you have two sides and the angle between them, start with the cosine rule.\n- **Working out b² + c² − 2bc first and then multiplying by cos A.** Do the multiplication 2bc cos A first, or type the whole expression into the calculator in one go.\n- **Losing the minus sign of cos for an obtuse angle.** cos 115° is negative, so − 2bc cos A becomes a **plus**.\n- **Missing the second answer** of an ambiguous sine-rule question, or giving two answers when the triangle cannot allow them.\n- **Using ½ab sin C with an angle that is not between a and b.** The angle must be the one **included** between the two sides.\n- **Bearings drawn without north lines.** Mark north at every point; most errors come from finding the wrong angle inside the triangle.\n\n**Exam tip:** write the rule in letters first, then substitute. If the final answer is wrong, the correct formula still earns method marks."
      }
    ],
    facts: [
      {
        name: "Sine rule",
        note: "a/sin A = b/sin B = c/sin C (side a is opposite angle A)."
      },
      {
        name: "Cosine rule",
        note: "a² = b² + c² − 2bc cos A; for an angle, cos A = (b² + c² − a²)/2bc."
      },
      {
        name: "Area of a triangle",
        note: "Area = ½ab sin C, where C is the angle between sides a and b."
      },
      {
        name: "Obtuse angles",
        note: "sin(180° − x) = sin x (positive); cos(180° − x) = −cos x (negative), e.g. cos 120° = −0.5."
      },
      {
        name: "Ambiguous case",
        note: "If sin B = k, B could be sin⁻¹k or 180° − sin⁻¹k; check whether both fit with the angle you already know."
      },
      {
        name: "Largest angle",
        note: "The largest angle of a triangle is opposite the longest side, and the smallest opposite the shortest side."
      }
    ],
    quiz: [
      {
        q: "You know two sides and the angle between them. Which rule finds the third side?",
        options: [
          "Cosine rule",
          "Sine rule",
          "Pythagoras only",
          "The area formula"
        ],
        answer: 0,
        why: "Two sides and the included angle is the cosine rule case."
      },
      {
        q: "Find the area of a triangle with sides 6 cm and 10 cm and an included angle of 30°.",
        options: [
          "30 cm²",
          "15 cm²",
          "60 cm²",
          "7.5 cm²"
        ],
        answer: 1,
        why: "½ × 6 × 10 × sin 30° = 30 × 0.5 = 15 cm²."
      },
      {
        q: "A triangle has sides 3, 5 and 7 cm. What is its largest angle?",
        options: [
          "60°",
          "90°",
          "120°",
          "150°"
        ],
        answer: 2,
        why: "cos = (9 + 25 − 49)/30 = −0.5, so the angle is 120°."
      },
      {
        q: "In triangle ABC, a = 10, A = 30° and B = 90°. Find b.",
        options: [
          "5",
          "10√3",
          "10",
          "20"
        ],
        answer: 3,
        why: "b = 10 × sin 90° ÷ sin 30° = 10 × 1 ÷ 0.5 = 20."
      },
      {
        q: "What is sin 150°?",
        options: [
          "−0.5",
          "0.5",
          "0.866",
          "−0.866"
        ],
        answer: 1,
        why: "sin 150° = sin(180° − 30°) = sin 30° = 0.5."
      },
      {
        q: "What is cos 120°?",
        options: [
          "0.5",
          "0.866",
          "−0.5",
          "−0.866"
        ],
        answer: 2,
        why: "cos 120° = −cos 60° = −0.5."
      },
      {
        q: "In triangle ABC, b = 8 cm, c = 11 cm and A = 115°. Find a.",
        options: [
          "10.5 cm",
          "7.4 cm",
          "13.6 cm",
          "16.1 cm"
        ],
        answer: 3,
        why: "a² = 185 − 176 cos 115° = 185 + 74.4 = 259.4, so a ≈ 16.1 cm."
      },
      {
        q: "You know all three sides of a triangle. Which rule finds an angle?",
        options: [
          "The cosine rule",
          "The sine rule",
          "½ab sin C",
          "tan = O/A"
        ],
        answer: 0,
        why: "With three sides and no angle, only the cosine rule can be used."
      },
      {
        q: "Two sides of a triangle are 8 cm and 9 cm, and the angle between them is 150°. What is the area?",
        options: [
          "36 cm²",
          "18 cm²",
          "31.2 cm²",
          "72 cm²"
        ],
        answer: 1,
        why: "½ × 8 × 9 × sin 150° = 36 × 0.5 = 18 cm²."
      },
      {
        q: "A boat sails 12 km, then turns so that the angle between its two legs is 120°, and sails 9 km. How far is it from its start?",
        options: [
          "21.0 km",
          "15.0 km",
          "18.2 km",
          "10.8 km"
        ],
        answer: 2,
        why: "d² = 144 + 81 − 216 cos 120° = 333, so d ≈ 18.2 km."
      }
    ],
    written: {
      prompt: "From a jetty J, boat A is 5 km away and boat B is 8 km away. Angle AJB = 60°. (a) Find the distance AB. (b) Find the area of triangle AJB. (c) Find angle JAB to 1 decimal place.",
      outline: "(a) AB² = 25 + 64 − 2 × 5 × 8 × cos 60° = 89 − 40 = 49, so AB = 7 km. (b) ½ × 5 × 8 × sin 60° = 20 × 0.866 ≈ 17.3 km² (exactly 10√3). (c) Cosine rule: cos A = (5² + 7² − 8²)/(2 × 5 × 7) = 10/70 ≈ 0.1429, so angle JAB ≈ 81.8°. Correct rule chosen for each part."
    },
    practice: [
      {
        prompt: "In triangle PQR, PQ = 7 cm, PR = 10 cm and angle QPR = 48°. (a) Find QR. (b) Find the area of the triangle.",
        outline: "(a) QR² = 49 + 100 − 140 cos 48° [1] = 149 − 93.7 = 55.3 [1]; QR = 7.44 cm [1]. (b) ½ × 7 × 10 × sin 48° [1] = 26.0 cm² [1]. Total 5."
      },
      {
        prompt: "A boat leaves harbour H and sails 12 km on a bearing of 060° to A, then 9 km on a bearing of 120° to B. (a) Show that angle HAB = 120°. (b) Find the distance HB. (c) Find angle AHB. (d) Find the bearing of B from H.",
        outline: "(a) Back bearing of H from A is 240°; 240° − 120° = 120° (diagram with north lines) [2]. (b) HB² = 144 + 81 − 216 cos 120° = 333 [2]; HB = 18.2 km [1]. (c) sin AHB = 9 sin 120° ÷ 18.25 = 0.427 [2]; AHB = 25.3° [1]. (d) 060° + 25.3° = 085.3° [1]. Total 9."
      }
    ],
    cards: [
      [
        "Sine rule",
        "a/sin A = b/sin B = c/sin C"
      ],
      [
        "Cosine rule for a side",
        "a² = b² + c² − 2bc cos A"
      ],
      [
        "Area with two sides and included angle",
        "½ab sin C"
      ],
      [
        "Negative cosine of an angle means…",
        "The angle is obtuse."
      ],
      [
        "sin(180° − x) =",
        "sin x"
      ],
      [
        "cos(180° − x) =",
        "−cos x"
      ],
      [
        "The ambiguous case",
        "sin B = k can give B or 180° − B; check if both fit the triangle."
      ],
      [
        "The largest angle is opposite…",
        "the longest side."
      ]
    ]
  },
  {
    id: "mensuration-g10",
    grade: 10,
    title: "Arc length, sector area, volumes of cones and spheres",
    summary: "Measuring parts of circles and finding the volume and surface area of cones, spheres and shapes made from them.",
    sections: [
      {
        title: "Arcs and sectors",
        body: "A **sector** is a “slice” of a circle with angle θ at the centre. It is the fraction **θ/360** of the whole circle.\n\n- **Arc length** = θ/360 × 2πr\n- **Sector area** = θ/360 × πr²\n\n**Example:** r = 9 cm, θ = 80°.\n- Arc = 80/360 × 2 × π × 9 = **4π ≈ 12.6 cm**\n- Area = 80/360 × π × 81 = **18π ≈ 56.5 cm²**\n- Perimeter of the sector = arc + 2 radii = 4π + 18 ≈ **30.6 cm**\n\n**Working backwards:** if a sector of radius 6 cm has arc 5π cm, then θ/360 × 12π = 5π, so θ/360 = 5/12 and **θ = 150°**."
      },
      {
        title: "Cones and spheres",
        body: "| Solid | Volume | Surface area |\n|---|---|---|\n| Cone | ⅓πr²h | curved: πrl (l = slant height) |\n| Sphere | 4/3 πr³ | 4πr² |\n| Hemisphere | ⅔πr³ | curved: 2πr² |\n\nFor a cone, h is the **vertical** height and l is the **slant** height, linked by **l² = r² + h²**.\n\n**Cone:** r = 3 cm, h = 4 cm, so l = 5 cm.\n- Volume = ⅓ × π × 9 × 4 = **12π ≈ 37.7 cm³**\n- Curved surface = π × 3 × 5 = **15π ≈ 47.1 cm²**\n- Total surface (add the base πr² = 9π) = **24π ≈ 75.4 cm²**\n\n**Sphere:** r = 6 cm.\n- Volume = 4/3 × π × 216 = **288π ≈ 905 cm³**\n- Surface = 4 × π × 36 = **144π ≈ 452 cm²**"
      },
      {
        title: "Compound solids and units",
        body: "Split a compound shape into simple solids, find each part, then **add** (or subtract for a hole).\n\n**Example:** a glass paperweight is a cylinder of radius 2 cm and height 5 cm with a hemisphere of radius 2 cm on top.\n- Cylinder: π × 4 × 5 = 20π\n- Hemisphere: ⅔ × π × 8 = 16π/3\n- Total = 20π + 16π/3 = **76π/3 ≈ 79.6 cm³**\n\n**Units:** lengths in cm, areas in cm², volumes in cm³. **1 litre = 1 000 cm³.**\n\nKeep answers in terms of π until the last step to avoid rounding errors; give the final answer to 3 significant figures unless told otherwise."
      },
      {
        title: "Pyramids and frustums",
        body: "**Pyramid:** volume = **⅓ × base area × vertical height** (a cone is a pyramid with a circular base).\n\nA square-based pyramid has base 6 cm by 6 cm and vertical height 4 cm.\n- Volume = ⅓ × 36 × 4 = **48 cm³**\n- Each triangular face: its slant height is √(4² + 3²) = 5 cm, so its area is ½ × 6 × 5 = 15 cm²\n- Total surface area = 36 + 4 × 15 = **96 cm²**\n\n**Frustum:** what is left when the top of a cone or pyramid is cut off parallel to the base. Volume = **large cone − small cone**.\n\nA cone of radius 6 cm and height 12 cm has a cone of radius 3 cm and height 6 cm cut off its top.\n- Large cone: ⅓ × π × 36 × 12 = 144π\n- Small cone: ⅓ × π × 9 × 6 = 18π\n- Frustum = 144π − 18π = **126π ≈ 396 cm³**\n\n**Unit conversions:** 1 m = 100 cm, so 1 m² = 10 000 cm² and **1 m³ = 1 000 000 cm³**. 1 m³ holds 1 000 litres."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (sector).** A sector has radius 8 cm and angle 135°. Find its arc length, perimeter and area.\n- Arc = 135/360 × 2π × 8 = 6π ≈ **18.8 cm**\n- Perimeter = 6π + 8 + 8 ≈ **34.8 cm**\n- Area = 135/360 × π × 64 = 24π ≈ **75.4 cm²**\n\n**Example 2 (a sector rolled into a cone).** A sector of radius 10 cm and angle 216° is curled into a cone.\n- The arc becomes the base circumference: 216/360 × 20π = 12π, so 2πr = 12π and **r = 6 cm**\n- The radius of the sector becomes the slant height: **l = 10 cm**\n- h = √(10² − 6²) = **8 cm**\n- Volume = ⅓ × π × 36 × 8 = 96π ≈ **302 cm³**\n\n**Example 3 (melting and recasting).** A metal sphere of radius 6 cm is melted and recast as a cylinder of radius 4 cm. Find the height of the cylinder.\n- The volume stays the same: 4/3 × π × 216 = 288π\n- π × 16 × h = 288π, so **h = 18 cm**\n\n**Example 4 (capacity).** A hemispherical bowl has inner radius 15 cm. How many litres does it hold?\n- ⅔ × π × 15³ = 2 250π ≈ 7 069 cm³\n- 7 069 ÷ 1 000 ≈ **7.07 litres**"
      },
      {
        title: "Common mistakes",
        body: "- **Using the slant height in the volume of a cone.** The volume needs the **vertical** height h; the curved surface needs the **slant** height l.\n- **Forgetting the ⅓** for cones and pyramids, or the **4/3** for spheres.\n- **Leaving out flat faces.** A solid hemisphere's total surface is 2πr² + πr² = **3πr²**; a closed cone needs its base too.\n- **Using diameter as radius.** Halve the diameter before you use any formula.\n- **Converting area and volume units like lengths.** 1 m² is 10 000 cm², not 100 cm², and 1 m³ is 1 000 000 cm³.\n- **Rounding π too early.** Keep π (or the π button) until the final step; writing 3.14 halfway through can change the last figure.\n\n**Exam tip:** formulas for the cone and sphere are usually given on the formula list, but arc length, sector area and the volume of a pyramid often are not, so learn those by heart."
      }
    ],
    facts: [
      {
        name: "Arc length",
        note: "θ/360 × 2πr."
      },
      {
        name: "Sector area",
        note: "θ/360 × πr²."
      },
      {
        name: "Cone",
        note: "Volume ⅓πr²h; curved surface πrl, with l² = r² + h²."
      },
      {
        name: "Sphere",
        note: "Volume 4/3 πr³; surface area 4πr². A hemisphere is half of each (plus the flat circle if closed)."
      },
      {
        name: "Pyramid",
        note: "Volume = ⅓ × base area × vertical height."
      },
      {
        name: "Frustum",
        note: "Volume of a frustum = volume of the whole cone (or pyramid) − volume of the small cone removed."
      },
      {
        name: "Unit conversions",
        note: "1 m² = 10 000 cm²; 1 m³ = 1 000 000 cm³ = 1 000 litres; 1 litre = 1 000 cm³."
      }
    ],
    quiz: [
      {
        q: "Find the arc length of a sector with radius 6 cm and angle 60°.",
        options: [
          "π cm",
          "2π cm",
          "6π cm",
          "12π cm"
        ],
        answer: 1,
        why: "60/360 × 2π × 6 = ⅙ × 12π = 2π cm."
      },
      {
        q: "Find the area of a sector with radius 10 cm and angle 90°.",
        options: [
          "100π cm²",
          "50π cm²",
          "25π cm²",
          "5π cm²"
        ],
        answer: 2,
        why: "¼ × π × 100 = 25π cm²."
      },
      {
        q: "Find the volume of a cone with radius 3 cm and height 10 cm.",
        options: [
          "90π cm³",
          "10π cm³",
          "45π cm³",
          "30π cm³"
        ],
        answer: 3,
        why: "⅓ × π × 9 × 10 = 30π cm³."
      },
      {
        q: "Find the surface area of a sphere of radius 5 cm.",
        options: [
          "100π cm²",
          "500π/3 cm²",
          "25π cm²",
          "20π cm²"
        ],
        answer: 0,
        why: "4 × π × 25 = 100π cm². (500π/3 is its volume.)"
      },
      {
        q: "A square-based pyramid has base edges 6 cm and vertical height 10 cm. What is its volume?",
        options: [
          "120 cm³",
          "360 cm³",
          "40 cm³",
          "180 cm³"
        ],
        answer: 0,
        why: "⅓ × 36 × 10 = 120 cm³."
      },
      {
        q: "A cone has radius 5 cm and vertical height 12 cm. What is its slant height?",
        options: [
          "17 cm",
          "13 cm",
          "√119 cm",
          "7 cm"
        ],
        answer: 1,
        why: "l² = 25 + 144 = 169, so l = 13 cm."
      },
      {
        q: "A metal sphere of radius 6 cm is melted and recast as a cylinder of radius 4 cm. How tall is the cylinder?",
        options: [
          "9 cm",
          "12 cm",
          "18 cm",
          "24 cm"
        ],
        answer: 2,
        why: "Sphere volume 288π = π × 16 × h, so h = 18 cm."
      },
      {
        q: "How many litres are there in 7 500 cm³?",
        options: [
          "750 litres",
          "75 litres",
          "0.75 litres",
          "7.5 litres"
        ],
        answer: 3,
        why: "1 litre = 1 000 cm³, so 7 500 ÷ 1 000 = 7.5 litres."
      },
      {
        q: "Find the area of a sector with radius 8 cm and angle 135°.",
        options: [
          "6π cm²",
          "24π cm²",
          "48π cm²",
          "12π cm²"
        ],
        answer: 1,
        why: "135/360 × 64π = 24π cm²."
      },
      {
        q: "What is the TOTAL surface area of a solid hemisphere of radius 3 cm?",
        options: [
          "18π cm²",
          "36π cm²",
          "27π cm²",
          "9π cm²"
        ],
        answer: 2,
        why: "Curved part 2πr² = 18π plus flat circle πr² = 9π gives 27π cm²."
      }
    ],
    written: {
      prompt: "An ice-cream is a cone of radius 3 cm and height 12 cm, filled with ice-cream and topped by a hemisphere of ice-cream of radius 3 cm. (a) Find the volume of the cone in terms of π. (b) Find the volume of the hemisphere in terms of π. (c) Find the total volume to 3 significant figures. (d) What percentage of the ice-cream is in the hemisphere?",
      outline: "(a) ⅓ × π × 9 × 12 = 36π cm³. (b) ⅔ × π × 27 = 18π cm³. (c) 54π ≈ 170 cm³ (169.6). (d) 18π/54π = ⅓ ≈ 33.3%. Formulas stated, π kept until the end."
    },
    practice: [
      {
        prompt: "A sector of a circle has radius 12 cm and angle 75°. Find, in terms of π and then to 3 significant figures: (a) the arc length, (b) the area of the sector, (c) the perimeter of the sector.",
        outline: "(a) 75/360 × 24π = 5π ≈ 15.7 cm [2]. (b) 75/360 × 144π = 30π ≈ 94.2 cm² [2]. (c) 5π + 24 ≈ 39.7 cm [1]. Total 5."
      },
      {
        prompt: "A sector of radius 10 cm and angle 216° is curled up to make a cone, with no overlap. (a) Show that the radius of the base of the cone is 6 cm. (b) Find the vertical height of the cone. (c) Find the volume of the cone to 3 significant figures. (d) Show that the curved surface area of the cone equals the area of the sector.",
        outline: "(a) Arc = 216/360 × 20π = 12π [1]; 2πr = 12π so r = 6 cm [1]. (b) l = 10, h = √(100 − 36) = 8 cm [2]. (c) ⅓ × π × 36 × 8 = 96π ≈ 302 cm³ [2]. (d) πrl = π × 6 × 10 = 60π; sector area = 216/360 × 100π = 60π [2]. Total 8."
      }
    ],
    cards: [
      [
        "Arc length formula",
        "θ/360 × 2πr"
      ],
      [
        "Volume of a cone",
        "⅓πr²h"
      ],
      [
        "Volume of a sphere",
        "4/3 πr³"
      ],
      [
        "1 litre in cm³",
        "1 000 cm³"
      ],
      [
        "Volume of a pyramid",
        "⅓ × base area × vertical height"
      ],
      [
        "Volume of a frustum",
        "Large cone − small cone"
      ],
      [
        "Total surface of a solid hemisphere",
        "3πr²"
      ],
      [
        "1 m³ in cm³",
        "1 000 000 cm³"
      ]
    ]
  },
  {
    id: "geometry-proof",
    grade: 10,
    title: "Congruence and geometric proof",
    summary: "Proving that two triangles are congruent and writing short geometric proofs with a reason for every step.",
    sections: [
      {
        title: "Congruent triangles",
        body: "Two shapes are **congruent** if they are exactly the same shape **and** size (one could be turned or flipped to fit on the other).\n\nTwo triangles are congruent if one of these is true:\n\n| Condition | Meaning |\n|---|---|\n| **SSS** | all three sides equal |\n| **SAS** | two sides and the angle **between** them equal |\n| **ASA** (or AAS) | two angles and a corresponding side equal |\n| **RHS** | right angle, hypotenuse and one other side equal |\n\n**Not enough:**\n- **AAA**: same angles only proves the triangles are **similar** (same shape, maybe different size).\n- **SSA** with the angle not between the sides: two different triangles may be possible.\n\nOnce triangles are proved congruent, all their **corresponding** sides and angles are equal; this is often the point of the proof."
      },
      {
        title: "Angle facts you can quote",
        body: "Every step in a proof needs a **reason**. These are the standard ones:\n\n- Angles on a straight line add to **180°**\n- Angles at a point add to **360°**\n- **Vertically opposite** angles are equal\n- With parallel lines: **alternate** angles are equal (Z-shape), **corresponding** angles are equal (F-shape), **co-interior** angles add to 180° (C-shape)\n- Angles in a triangle add to **180°**\n- An **exterior angle** of a triangle equals the sum of the two interior opposite angles\n- Base angles of an **isosceles** triangle are equal\n- In a circle, the angle in a **semicircle** is 90°\n\nWrite reasons in full words: “alternate angles, AB parallel to DC”, not just “Z”."
      },
      {
        title: "Writing a proof",
        body: "**Prove that the diagonal AC of parallelogram ABCD splits it into two congruent triangles.**\n\n| Statement | Reason |\n|---|---|\n| AB = CD | opposite sides of a parallelogram are equal |\n| angle BAC = angle DCA | alternate angles, AB parallel to DC |\n| AC = CA | common side |\n| triangle ABC ≡ triangle CDA | **SAS** |\n\n**Tips:**\n- Name triangles with letters in **matching order** (A↔C, B↔D, C↔A).\n- State the three facts, each with a reason, **then** the condition.\n- Finish with what you were asked to show, e.g. “so angle ABC = angle CDA (corresponding parts of congruent triangles)”."
      },
      {
        title: "Similar triangles",
        body: "**Similar** shapes have the same shape but not necessarily the same size: all angles are equal and all sides are in the same **ratio**.\n\nTwo triangles are similar if **two pairs of angles are equal** (the third pair then must be equal too). This is the most common way to prove similarity.\n\n**Example:** in triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 4 cm, DB = 6 cm, DE = 5 cm.\n- Angle ADE = angle ABC (corresponding angles, DE parallel to BC); angle A is common. So triangles ADE and ABC are similar.\n- Scale factor = AB/AD = 10/4 = 2.5\n- BC = 5 × 2.5 = **12.5 cm**\n\n**Area and volume:** if lengths are multiplied by **k**, areas are multiplied by **k²** and volumes by **k³**. Triangles with scale factor 3 have areas in the ratio **1 : 9**.\n\n**Congruent or similar?** Congruent means equal in shape **and size** (scale factor 1). Similar means equal in shape only."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (isosceles triangle).** In triangle ABC, AB = AC and M is the midpoint of BC. Prove that AM is perpendicular to BC.\n\n| Statement | Reason |\n|---|---|\n| AB = AC | given |\n| BM = CM | M is the midpoint of BC |\n| AM = AM | common side |\n| triangle ABM ≡ triangle ACM | **SSS** |\n| angle AMB = angle AMC | corresponding parts of congruent triangles |\n| angle AMB + angle AMC = 180° | angles on a straight line |\n\nSo each angle is 90° and **AM is perpendicular to BC**.\n\n**Example 2 (an angle proof).** Prove that the angles of any quadrilateral ABCD add up to 360°.\n- Draw the diagonal AC, splitting ABCD into triangles ABC and ACD.\n- The angles of each triangle add to 180° (angle sum of a triangle).\n- Together these six angles make up exactly the four angles of the quadrilateral, so the total is 2 × 180° = **360°**.\n\n**Example 3 (square).** ABCD is a square. E lies on BC and F lies on CD with BE = CF. Prove that AE = BF.\n\n| Statement | Reason |\n|---|---|\n| AB = BC | sides of a square are equal |\n| angle ABE = angle BCF = 90° | angles of a square |\n| BE = CF | given |\n| triangle ABE ≡ triangle BCF | **SAS** |\n\nSo **AE = BF** (corresponding sides of congruent triangles). Note the matching order: A↔B, B↔C, E↔F."
      },
      {
        title: "Common mistakes",
        body: "- **Statements with no reasons.** \"Angle x = 65°\" earns nothing in a proof; \"angle x = 65° (alternate angles, AB parallel to CD)\" does.\n- **Using what you are trying to prove.** You cannot use \"AE = BF\" as one of your three facts when that is the conclusion.\n- **Using SSA or AAA.** Neither proves congruence. Check that the angle in SAS is **between** the two sides.\n- **Letters in the wrong order.** Writing triangle ABE ≡ triangle CBF when B matches C confuses which sides are equal.\n- **Vague reasons** such as \"Z angles\" or \"F angles\": write \"alternate angles\" or \"corresponding angles\" and name the parallel lines.\n- **Assuming facts from the diagram.** Lines that look parallel or equal are not, unless the question says so or you prove it.\n\n**Exam tip:** set out a proof as a two-column list of statements and reasons, finish with the condition (SSS, SAS, ASA or RHS), and then state clearly the result you were asked to prove."
      }
    ],
    facts: [
      {
        name: "Congruence conditions",
        note: "SSS, SAS (included angle), ASA/AAS, RHS. AAA proves similarity only."
      },
      {
        name: "Parallel line angles",
        note: "Alternate angles equal, corresponding angles equal, co-interior angles add to 180°."
      },
      {
        name: "Exterior angle of a triangle",
        note: "Equals the sum of the two interior opposite angles."
      },
      {
        name: "Proof layout",
        note: "Each statement has a reason; end with the congruence condition and the conclusion asked for."
      },
      {
        name: "Similar triangles",
        note: "Two pairs of equal angles prove similarity; corresponding sides are then in the same ratio k. Areas scale by k² and volumes by k³."
      },
      {
        name: "Isosceles triangle",
        note: "Two equal sides and two equal base angles; the line from the apex to the midpoint of the base is perpendicular to it."
      }
    ],
    quiz: [
      {
        q: "Which is NOT a valid condition for congruent triangles?",
        options: [
          "SSS",
          "SAS",
          "AAA",
          "RHS"
        ],
        answer: 2,
        why: "Equal angles alone prove the triangles are similar, not that they are the same size."
      },
      {
        q: "The interior opposite angles of a triangle are 50° and 65°. What is the exterior angle?",
        options: [
          "65°",
          "50°",
          "130°",
          "115°"
        ],
        answer: 3,
        why: "The exterior angle equals 50° + 65° = 115°."
      },
      {
        q: "Alternate angles between parallel lines are:",
        options: [
          "equal",
          "supplementary (add to 180°)",
          "complementary (add to 90°)",
          "always 90°"
        ],
        answer: 0,
        why: "Alternate (Z) angles are equal."
      },
      {
        q: "Two right-angled triangles have equal hypotenuses and one other pair of equal sides. Which condition applies?",
        options: [
          "SSS",
          "RHS",
          "ASA",
          "They need not be congruent"
        ],
        answer: 1,
        why: "Right angle, Hypotenuse, Side: RHS."
      },
      {
        q: "Two triangles both have angles 40°, 60° and 80°, but one is larger. They are…",
        options: [
          "congruent",
          "neither congruent nor similar",
          "both congruent and similar",
          "similar"
        ],
        answer: 3,
        why: "Equal angles prove the same shape (similar), not the same size."
      },
      {
        q: "What is the best first step to prove the angles of a quadrilateral add up to 360°?",
        options: [
          "Draw a diagonal to make two triangles",
          "Measure each angle",
          "Use SSS",
          "Draw a circle through the corners"
        ],
        answer: 0,
        why: "Two triangles each contribute 180°, giving 360°."
      },
      {
        q: "An isosceles triangle has an apex angle of 40°. What is each base angle?",
        options: [
          "40°",
          "70°",
          "140°",
          "50°"
        ],
        answer: 1,
        why: "(180° − 40°) ÷ 2 = 70°."
      },
      {
        q: "Two similar triangles have a length scale factor of 3. What is the ratio of their areas?",
        options: [
          "1 : 3",
          "1 : 6",
          "1 : 9",
          "1 : 27"
        ],
        answer: 2,
        why: "Areas scale by the square of the length factor: 3² = 9."
      },
      {
        q: "ABCD is a square with E on BC and F on CD, and BE = CF. Which condition proves triangles ABE and BCF congruent?",
        options: [
          "SAS",
          "SSS",
          "RHS",
          "AAA"
        ],
        answer: 0,
        why: "AB = BC, the right angles between them are equal, and BE = CF: two sides and the included angle."
      },
      {
        q: "Two co-interior angles between parallel lines are 3x and x + 40. What is x?",
        options: [
          "20",
          "45",
          "70",
          "35"
        ],
        answer: 3,
        why: "Co-interior angles add to 180°: 4x + 40 = 180, so x = 35."
      }
    ],
    written: {
      prompt: "The straight lines AB and CD cross at O, and O is the midpoint of both AB and CD. (a) Prove that triangles AOC and BOD are congruent, giving a reason for each statement. (b) Hence prove that AC is parallel to DB.",
      outline: "(a) OA = OB (O is the midpoint of AB); OC = OD (O is the midpoint of CD); angle AOC = angle BOD (vertically opposite angles); so triangle AOC ≡ triangle BOD (SAS). (b) Angle OAC = angle OBD (corresponding parts of congruent triangles); these are alternate angles on line AB, so AC is parallel to DB."
    },
    practice: [
      {
        prompt: "In triangle ABC, AB = AC and M is the midpoint of BC. (a) Prove that triangles ABM and ACM are congruent. (b) Hence prove that AM is perpendicular to BC.",
        outline: "(a) AB = AC (given) [1]; BM = CM (M is the midpoint) [1]; AM common [1]; congruent by SSS [1]. (b) Angle AMB = angle AMC (corresponding parts) [1]; they add to 180° (straight line), so each is 90° [1]. Total 6."
      },
      {
        prompt: "ABCD is a square. E is a point on BC and F is a point on CD such that BE = CF. (a) Prove that triangles ABE and BCF are congruent. (b) Hence show that AE = BF. (c) AE and BF meet at G. Prove that angle AGB = 90°.",
        outline: "(a) AB = BC (sides of a square) [1]; angle ABE = angle BCF = 90° [1]; BE = CF (given) [1]; SAS [1]. (b) Corresponding sides of congruent triangles [1]. (c) Angle BAE = angle CBF (corresponding angles of congruent triangles) [1]; in triangle ABG, angle BAG + angle ABG = angle CBF + angle ABG = angle ABC = 90° [1]; so angle AGB = 180° − 90° = 90° (angle sum of a triangle) [1]. Total 8."
      }
    ],
    cards: [
      [
        "SAS: where must the angle be?",
        "Between the two sides (the included angle)."
      ],
      [
        "What does AAA prove?",
        "Similarity only, not congruence."
      ],
      [
        "Reason for equal Z-angles",
        "Alternate angles, lines parallel."
      ],
      [
        "RHS stands for",
        "Right angle, Hypotenuse, Side."
      ],
      [
        "Condition for similar triangles",
        "Two pairs of equal angles."
      ],
      [
        "Length scale factor k: area factor?",
        "k²"
      ],
      [
        "Reason for a side shared by two triangles",
        "Common side"
      ],
      [
        "Angle in a semicircle",
        "90°"
      ]
    ]
  },
  {
    id: "matrices",
    grade: 10,
    title: "Matrices",
    summary: "Adding and multiplying matrices, finding determinants and inverses, and using them to solve problems.",
    sections: [
      {
        title: "What a matrix is; adding and multiplying",
        body: "> **Check your syllabus:** exam syllabuses are revised from time to time. Ask your teacher, or look at the current syllabus for your exam, to see whether matrices are still included. The skills here (organising data, careful arithmetic, solving simultaneous equations) are useful either way.\n\nA **matrix** is a rectangular array of numbers. Its **order** is rows × columns. Here we write a matrix row by row, with rows separated by a semicolon: **A = (2 1; 3 4)** has first row 2, 1 and second row 3, 4. It is a **2 × 2** matrix.\n\n**Adding/subtracting:** same order only; add matching entries.\n(2 1; 3 4) + (1 0; 2 5) = **(3 1; 5 9)**\n\n**Multiplying by a number:** 3 × (2 1; 3 4) = **(6 3; 9 12)**\n\n**Multiplying matrices:** **row × column**. AB exists only if the number of **columns of A** equals the number of **rows of B**.\n\nA = (2 1; 3 4), B = (1 0; 2 5):\n- top left: 2×1 + 1×2 = 4; top right: 2×0 + 1×5 = 5\n- bottom left: 3×1 + 4×2 = 11; bottom right: 3×0 + 4×5 = 20\n- **AB = (4 5; 11 20)**\n\nIn general **AB ≠ BA**: order matters."
      },
      {
        title: "Determinant and inverse",
        body: "For M = (a b; c d):\n\n- **Determinant:** |M| = **ad − bc**\n- **Inverse:** M⁻¹ = 1/(ad − bc) × **(d −b; −c a)** (swap a and d, change the signs of b and c)\n\n**Example:** A = (2 1; 3 4). |A| = 8 − 3 = 5.\nA⁻¹ = ⅕ (4 −1; −3 2)\n\nCheck: A × A⁻¹ = **I = (1 0; 0 1)**, the **identity matrix**, which acts like the number 1 (A × I = I × A = A).\n\nIf the determinant is **0**, the matrix has **no inverse**; it is called **singular**. For example (2 4; 1 2): 4 − 4 = 0."
      },
      {
        title: "Using matrices",
        body: "**Storing data:** Priya buys 2 mangoes and 3 pineapples; Ravi buys 1 mango and 4 pineapples. Mangoes cost Rs 15 and pineapples Rs 40.\n\n(2 3; 1 4) × (15; 40) = (30 + 120; 15 + 160) = **(150; 175)**: Priya pays Rs 150, Ravi Rs 175.\n\n**Solving simultaneous equations:** 2x + y = 7 and 3x + 4y = 18 is A × (x; y) = (7; 18) with A = (2 1; 3 4).\n\n(x; y) = A⁻¹ × (7; 18) = ⅕ (4×7 − 1×18; −3×7 + 2×18) = ⅕ (10; 15) = **(2; 3)**\n\nSo **x = 2, y = 3**. Check: 4 + 3 = 7 ✓, 6 + 12 = 18 ✓."
      },
      {
        title: "Matrices and transformations",
        body: "A 2 × 2 matrix can move points on a grid. Write the point as a column (x; y) and multiply.\n\n| Matrix | Transformation |\n|---|---|\n| (1 0; 0 −1) | reflection in the x-axis |\n| (−1 0; 0 1) | reflection in the y-axis |\n| (0 1; 1 0) | reflection in the line y = x |\n| (0 −1; 1 0) | rotation 90° anticlockwise about O |\n| (−1 0; 0 −1) | rotation 180° about O |\n| (k 0; 0 k) | enlargement, centre O, scale factor k |\n\n**Example:** (0 −1; 1 0) × (3; 1) = (0 × 3 + (−1) × 1; 1 × 3 + 0 × 1) = **(−1; 3)**. The point (3, 1) moves to (−1, 3): a quarter turn anticlockwise.\n\n**Finding the matrix:** see where the two points (1, 0) and (0, 1) go. Their images are the **first and second columns** of the matrix.\n\n**Area:** a shape transformed by M has its area multiplied by the size of the determinant, |ad − bc|."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (arithmetic).** A = (3 −1; 2 0) and B = (1 4; −2 1).\n- 2A − B = (6 −2; 4 0) − (1 4; −2 1) = **(5 −6; 6 −1)**\n- AB: top left 3 × 1 + (−1)(−2) = 5; top right 3 × 4 + (−1)(1) = 11; bottom left 2 × 1 + 0 × (−2) = 2; bottom right 2 × 4 + 0 × 1 = 8\n- **AB = (5 11; 2 8)**\n\n**Example 2 (orders).** A is 2 × 3 and B is 3 × 1.\n- AB: columns of A (3) = rows of B (3), so it exists and is **2 × 1**.\n- BA: columns of B (1) ≠ rows of A (2), so **BA does not exist**.\n\n**Example 3 (singular matrix).** For which value of x is (x 3; 4 6) singular?\n- Determinant 6x − 12 = 0, so **x = 2**.\n\n**Example 4 (simultaneous equations).** Solve 5x + 2y = 1 and 3x + 4y = 9.\n- M = (5 2; 3 4), |M| = 20 − 6 = 14, M⁻¹ = 1/14 (4 −2; −3 5)\n- (x; y) = 1/14 (4 × 1 − 2 × 9; −3 × 1 + 5 × 9) = 1/14 (−14; 42) = (−1; 3)\n- **x = −1, y = 3**. Check: −5 + 6 = 1 ✓ and −3 + 12 = 9 ✓"
      },
      {
        title: "Common mistakes",
        body: "- **Multiplying matching entries.** Matrix multiplication is **row × column**, not top-left × top-left.\n- **Assuming AB = BA.** The order matters; when solving, X = A⁻¹B (with A⁻¹ on the **left**), not BA⁻¹.\n- **Sign slips in the inverse.** Swap a and d, change the signs of b and c, and do not forget the **1/determinant** in front.\n- **Using det = ad + bc.** It is ad **−** bc; take extra care when b or c is negative.\n- **Adding matrices of different orders.** Only matrices of the same order can be added or subtracted.\n- **Not checking the answer.** Multiply A by A⁻¹: you should get the identity matrix. For equations, substitute x and y back.\n\n**Exam tip:** write each entry's working (for example \"2 × 1 + 1 × 2\") as you multiply; a single arithmetic slip then costs one mark, not all of them."
      }
    ],
    facts: [
      {
        name: "Order",
        note: "Rows × columns. AB exists only if columns of A = rows of B."
      },
      {
        name: "Determinant",
        note: "For (a b; c d), the determinant is ad − bc. If it is 0 the matrix is singular (no inverse)."
      },
      {
        name: "Inverse",
        note: "(a b; c d)⁻¹ = 1/(ad − bc) × (d −b; −c a)."
      },
      {
        name: "Identity",
        note: "I = (1 0; 0 1); A × I = I × A = A and A × A⁻¹ = I."
      },
      {
        name: "Matrix equations",
        note: "If AX = B then X = A⁻¹B; multiply by the inverse on the left."
      },
      {
        name: "Transformation matrices",
        note: "The images of (1, 0) and (0, 1) form the columns of the matrix; e.g. (0 −1; 1 0) is a rotation of 90° anticlockwise about O."
      }
    ],
    quiz: [
      {
        q: "What is the order of a matrix with 2 rows and 3 columns?",
        options: [
          "3 × 2",
          "6",
          "3 × 3",
          "2 × 3"
        ],
        answer: 3,
        why: "Order is rows × columns: 2 × 3."
      },
      {
        q: "Find the determinant of (5 2; 3 2).",
        options: [
          "4",
          "16",
          "−4",
          "10"
        ],
        answer: 0,
        why: "5 × 2 − 2 × 3 = 10 − 6 = 4."
      },
      {
        q: "Which matrix has no inverse?",
        options: [
          "(3 1; 1 1)",
          "(2 4; 1 2)",
          "(1 0; 0 1)",
          "(4 1; 2 1)"
        ],
        answer: 1,
        why: "2 × 2 − 4 × 1 = 0, so it is singular."
      },
      {
        q: "Work out (1 2) × (3; 4), a 1 × 2 matrix times a 2 × 1 matrix.",
        options: [
          "(3 8)",
          "(3; 8)",
          "(11)",
          "It is not possible"
        ],
        answer: 2,
        why: "Row × column: 1 × 3 + 2 × 4 = 11, a 1 × 1 matrix."
      },
      {
        q: "A is a 2 × 3 matrix and B is a 3 × 1 matrix. What is the order of AB?",
        options: [
          "3 × 3",
          "2 × 3",
          "2 × 1",
          "AB does not exist"
        ],
        answer: 2,
        why: "The inner numbers (3 and 3) match, and the outer numbers give the order 2 × 1."
      },
      {
        q: "For which value of x is the matrix (x 3; 4 6) singular?",
        options: [
          "x = 8",
          "x = 0",
          "x = −2",
          "x = 2"
        ],
        answer: 3,
        why: "Determinant 6x − 12 = 0 gives x = 2."
      },
      {
        q: "What is the inverse of (2 1; 3 4)?",
        options: [
          "⅕(4 −1; −3 2)",
          "⅕(2 −1; −3 4)",
          "(4 −1; −3 2)",
          "⅕(−4 1; 3 −2)"
        ],
        answer: 0,
        why: "The determinant is 5; swap 2 and 4 and change the signs of 1 and 3."
      },
      {
        q: "Work out 2(1 −3; 0 4) − (2 1; 5 3).",
        options: [
          "(0 −5; −5 5)",
          "(0 −7; −5 5)",
          "(4 −5; 5 11)",
          "(0 −7; 5 5)"
        ],
        answer: 1,
        why: "(2 −6; 0 8) − (2 1; 5 3) = (0 −7; −5 5)."
      },
      {
        q: "What happens when a 2 × 2 matrix is multiplied by the identity matrix I?",
        options: [
          "Every entry doubles",
          "The rows and columns swap",
          "It becomes its inverse",
          "It is unchanged"
        ],
        answer: 3,
        why: "I acts like the number 1: A × I = I × A = A."
      },
      {
        q: "The matrix (0 −1; 1 0) is applied to the point (3, 1). Where does the point go?",
        options: [
          "(1, 3)",
          "(−3, 1)",
          "(−1, 3)",
          "(1, −3)"
        ],
        answer: 2,
        why: "(0 × 3 − 1 × 1; 1 × 3 + 0 × 1) = (−1; 3)."
      }
    ],
    written: {
      prompt: "M = (3 2; 1 4). (a) Find the determinant of M. (b) Find M⁻¹. (c) Use M⁻¹ to solve the simultaneous equations 3x + 2y = 16 and x + 4y = 12.",
      outline: "(a) 3 × 4 − 2 × 1 = 10. (b) M⁻¹ = 1/10 (4 −2; −1 3). (c) (x; y) = 1/10 (4 × 16 − 2 × 12; −1 × 16 + 3 × 12) = 1/10 (40; 20) = (4; 2), so x = 4, y = 2. Check: 12 + 4 = 16 and 4 + 8 = 12."
    },
    practice: [
      {
        prompt: "A = (4 1; 2 3). Find (a) 3A, (b) the determinant of A, (c) A⁻¹, (d) A².",
        outline: "(a) (12 3; 6 9) [1]. (b) 12 − 2 = 10 [1]. (c) 1/10 (3 −1; −2 4) [2]. (d) (4×4 + 1×2, 4×1 + 1×3; 2×4 + 3×2, 2×1 + 3×3) = (18 7; 14 11) [2]. Total 6."
      },
      {
        prompt: "(a) Find the two values of k for which (k 2; 8 k) has no inverse. (b) Use a matrix method to solve 5x + 2y = 1 and 3x + 4y = 9. (c) A = (1 2; 0 1) and B = (1 0; 3 1). Show that AB ≠ BA.",
        outline: "(a) k² − 16 = 0 [1], k = 4 or k = −4 [1]. (b) Write as (5 2; 3 4)(x; y) = (1; 9) [1]; inverse 1/14 (4 −2; −3 5) [1]; (x; y) = 1/14 (−14; 42) [1]; x = −1, y = 3 [1]. (c) AB = (7 2; 3 1) [1], BA = (1 2; 3 7) [1], so they differ. Total 8."
      }
    ],
    cards: [
      [
        "Determinant of (a b; c d)",
        "ad − bc"
      ],
      [
        "Inverse of (a b; c d)",
        "1/(ad − bc) × (d −b; −c a)"
      ],
      [
        "Singular matrix",
        "Determinant 0; no inverse."
      ],
      [
        "Is AB always equal to BA?",
        "No: matrix multiplication is not commutative."
      ],
      [
        "Order of AB when A is m × n and B is n × p",
        "m × p"
      ],
      [
        "(0 −1; 1 0) represents…",
        "A rotation of 90° anticlockwise about the origin."
      ],
      [
        "Solving AX = B with matrices",
        "X = A⁻¹B"
      ]
    ]
  },
  {
    id: "vectors",
    grade: 10,
    title: "Vectors",
    summary: "Column vectors, magnitude, adding and scaling vectors, and using them to prove geometric results.",
    sections: [
      {
        title: "Column vectors and magnitude",
        body: "A **vector** has **size and direction**; a scalar has size only. On paper, a column vector is written with the x-step on top and the y-step below. Here we write it on one line as **a = (3, −2)**: 3 right, 2 down.\n\nA vector from A to B is written **AB** (with an arrow above in your book).\n\n**Magnitude** (length): |(x, y)| = **√(x² + y²)**\n|(3, 4)| = √(9 + 16) = **5**\n\n**From coordinates:** A(1, 2), B(4, 6): **AB = (4 − 1, 6 − 2) = (3, 4)**, and BA = (−3, −4) = −AB.\n\n**Equal vectors** have the same size and direction, wherever they are drawn."
      },
      {
        title: "Adding, subtracting and multiplying by a scalar",
        body: "With a = (2, −1) and b = (−3, 4):\n\n- **a + b** = (−1, 3)\n- **a − b** = (5, −5)\n- **2a + b** = (4, −2) + (−3, 4) = **(1, 2)**\n\n**Multiplying by a scalar** changes the length: 3a = (6, −3) is three times as long and in the same direction; −a points the opposite way.\n\n**Parallel vectors** are multiples of each other: (−4, 6) = −2 × (2, −3), so they are parallel.\n\n**Triangle law:** to get from A to C you can go via B: **AC = AB + BC**."
      },
      {
        title: "Vector geometry",
        body: "Use **position vectors** from the origin O: OA = **a**, OB = **b**.\n\n- **AB = b − a** (go back along a, then forward along b)\n- **Midpoint M** of AB: OM = a + ½(b − a) = **½(a + b)**\n- A point P on AB with **AP : PB = 1 : 2**: AP = ⅓AB, so OP = a + ⅓(b − a) = **⅔a + ⅓b**\n\n**Proving three points lie on a line (collinear):** show that two vectors joining them are **multiples** of each other **and** share a point.\n\nIf PQ = 2(a + b) and PR = 3(a + b), then PQ is parallel to PR and both start at P, so **P, Q and R are collinear**."
      },
      {
        title: "Vectors in shapes",
        body: "In a shape, **equal and parallel sides** are equal vectors, and going \"against\" a vector changes its sign.\n\n**Parallelogram OABC** with OA = **a** and OC = **c**:\n- CB = **a** (parallel and equal to OA) and AB = **c**\n- OB = **a + c** (the diagonal from O)\n- AC = AO + OC = **c − a** (the other diagonal)\n\n**Regular hexagon ABCDEF** with AB = **p** and BC = **q**:\n- DE = **−p** and EF = **−q** (opposite sides are parallel, equal and point the other way)\n\n**Ratio on a line:** if P divides AB in the ratio **m : n**, then AP = **m/(m + n)** × AB.\n\n**Speed and direction:** vectors also describe displacements and velocities. A boat steered at (4, 3) km/h in a current of (1, −1) km/h actually moves at (5, 2) km/h, with speed √29 ≈ 5.39 km/h."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (column vectors).** p = (3, −4) and q = (−1, 2).\n- 3p − 2q = (9, −12) − (−2, 4) = **(11, −16)**\n- |p| = √(9 + 16) = **5**\n- Find m and n so that mp + nq = (1, 0): 3m − n = 1 and −4m + 2n = 0. The second gives n = 2m; then 3m − 2m = 1, so **m = 1, n = 2**. Check: (3, −4) + (−2, 4) = (1, 0) ✓\n\n**Example 2 (from coordinates).** A(−2, 1) and B(4, 9).\n- AB = (4 − (−2), 9 − 1) = **(6, 8)**, and |AB| = √(36 + 64) = **10**\n- Position vector of the midpoint = ½((−2, 1) + (4, 9)) = **(1, 5)**\n\n**Example 3 (parallelogram).** OABC is a parallelogram with OA = a and OC = c. M is the midpoint of AB.\n- AB = c, so AM = ½c and **OM = a + ½c**\n- **AC = c − a**\n\n**Example 4 (proving collinearity).** OA = a, OB = b and OC = 3b − 2a. Show that A, B and C lie on a straight line.\n- AB = b − a\n- AC = OC − OA = 3b − 2a − a = 3b − 3a = **3(b − a) = 3AB**\n- AC is a multiple of AB, so they are parallel; they share the point A, so **A, B and C are collinear**, with AC three times as long as AB."
      },
      {
        title: "Common mistakes",
        body: "- **Subtracting the wrong way round.** AB = b − a (\"end minus start\"), not a − b.\n- **Forgetting to show a shared point.** Parallel vectors alone do not prove collinearity; say which point they have in common.\n- **Squaring a negative wrongly in the magnitude.** |(−5, 12)| = √(25 + 144) = 13, not √(−25 + 144).\n- **Writing vectors as coordinates or fractions.** A vector is a column (x-step over y-step), with no fraction line between the numbers.\n- **Going along a side in the wrong direction.** Moving from A to O along OA is **−a**.\n- **Not simplifying.** Collect the a terms and the b terms, and take out a common factor; it is often the factor that shows two vectors are parallel.\n\n**Exam tip:** in vector geometry, always find a route through points you know, write the route (e.g. OM = OA + AM), and then substitute."
      }
    ],
    facts: [
      {
        name: "Magnitude",
        note: "|(x, y)| = √(x² + y²)."
      },
      {
        name: "Vector between points",
        note: "AB = OB − OA = b − a."
      },
      {
        name: "Parallel vectors",
        note: "One is a scalar multiple of the other."
      },
      {
        name: "Collinear points",
        note: "Vectors PQ and PR are multiples of each other and share the point P."
      },
      {
        name: "Midpoint",
        note: "If OA = a and OB = b, the midpoint M of AB has OM = ½(a + b)."
      },
      {
        name: "Dividing a line in a ratio",
        note: "If AP : PB = m : n, then AP = m/(m + n) × AB."
      }
    ],
    quiz: [
      {
        q: "Find the magnitude of (6, 8).",
        options: [
          "10",
          "14",
          "48",
          "√14"
        ],
        answer: 0,
        why: "√(36 + 64) = √100 = 10."
      },
      {
        q: "a = (2, −1), b = (−3, 4). Find 2a + b.",
        options: [
          "(−1, 3)",
          "(1, 2)",
          "(1, 3)",
          "(−6, −4)"
        ],
        answer: 1,
        why: "2a = (4, −2); (4, −2) + (−3, 4) = (1, 2)."
      },
      {
        q: "A is (1, 2) and B is (4, 6). Find the vector AB.",
        options: [
          "(5, 8)",
          "(−3, −4)",
          "(3, 4)",
          "(4, 3)"
        ],
        answer: 2,
        why: "AB = (4 − 1, 6 − 2) = (3, 4)."
      },
      {
        q: "Which vector is parallel to (2, −3)?",
        options: [
          "(3, −2)",
          "(2, 3)",
          "(4, 6)",
          "(−4, 6)"
        ],
        answer: 3,
        why: "(−4, 6) = −2 × (2, −3)."
      },
      {
        q: "p = (3, −4) and q = (−1, 2). Find 3p − 2q.",
        options: [
          "(7, −8)",
          "(11, −16)",
          "(11, −8)",
          "(9, −16)"
        ],
        answer: 1,
        why: "(9, −12) − (−2, 4) = (11, −16)."
      },
      {
        q: "What is the magnitude of (−5, 12)?",
        options: [
          "13",
          "17",
          "7",
          "√119"
        ],
        answer: 0,
        why: "√(25 + 144) = √169 = 13."
      },
      {
        q: "OABC is a parallelogram with OA = a and OC = c. Which vector is AC?",
        options: [
          "a + c",
          "a − c",
          "2c",
          "c − a"
        ],
        answer: 3,
        why: "AC = AO + OC = −a + c."
      },
      {
        q: "OA = a and OB = b. M is the midpoint of AB. What is OM?",
        options: [
          "b − a",
          "½(b − a)",
          "½(a + b)",
          "a + b"
        ],
        answer: 2,
        why: "OM = a + ½(b − a) = ½(a + b)."
      },
      {
        q: "Which of these is a scalar, not a vector?",
        options: [
          "Velocity",
          "Displacement",
          "Speed",
          "Force"
        ],
        answer: 2,
        why: "Speed has size only; velocity also has a direction."
      },
      {
        q: "You find that AC = 3AB. What can you conclude?",
        options: [
          "AB and AC are perpendicular",
          "A, B and C are collinear and AC is three times as long as AB",
          "A is the midpoint of BC",
          "B and C are the same point"
        ],
        answer: 1,
        why: "AC and AB are parallel and share the point A, so the points lie on one line."
      }
    ],
    written: {
      prompt: "In triangle OAB, OA = a and OB = b. P is the point on AB such that AP : PB = 1 : 2. (a) Find AB in terms of a and b. (b) Find AP. (c) Show that OP = ⅔a + ⅓b. (d) The point Q satisfies OQ = 2a + b. Show that O, P and Q are collinear.",
      outline: "(a) AB = b − a. (b) AP = ⅓(b − a). (c) OP = OA + AP = a + ⅓b − ⅓a = ⅔a + ⅓b. (d) OQ = 2a + b = 3(⅔a + ⅓b) = 3 OP, so OQ is parallel to OP and both pass through O: collinear."
    },
    practice: [
      {
        prompt: "A is the point (−2, 1) and B is the point (4, 9). (a) Find the vector AB. (b) Find |AB|. (c) Find the position vector of the midpoint of AB. (d) Find m and n such that m(3, −4) + n(−1, 2) = (1, 0).",
        outline: "(a) (6, 8) [1]. (b) √(36 + 64) = 10 [1]. (c) (1, 5) [1]. (d) 3m − n = 1 and −4m + 2n = 0 [1]; n = 2m so m = 1, n = 2 [2]. Total 6."
      },
      {
        prompt: "OA = a and OB = b. The point C is such that OC = 3b − 2a. (a) Find AB in terms of a and b. (b) Find AC in terms of a and b. (c) Prove that A, B and C are collinear. (d) Find the ratio AB : BC.",
        outline: "(a) b − a [1]. (b) 3b − 2a − a = 3b − 3a [1]. (c) AC = 3(b − a) = 3AB [1]; parallel and share point A, so collinear [1]. (d) BC = OC − OB = 2b − 2a = 2AB [1]; AB : BC = 1 : 2 [1]. Total 6."
      }
    ],
    cards: [
      [
        "Vector AB from position vectors",
        "b − a"
      ],
      [
        "Midpoint of AB",
        "½(a + b)"
      ],
      [
        "Magnitude of (5, 12)",
        "13"
      ],
      [
        "Two vectors are parallel when…",
        "One is a multiple of the other."
      ],
      [
        "Vector or scalar: speed?",
        "Scalar (size only). Velocity is the vector."
      ],
      [
        "Parallelogram OABC, OA = a, OC = c: AC = ?",
        "c − a"
      ],
      [
        "BA in terms of AB",
        "BA = −AB"
      ],
      [
        "Proving A, B, C collinear",
        "Show AC = k × AB and note the common point A."
      ]
    ]
  },
  {
    id: "kinematic-graphs",
    grade: 10,
    title: "Distance–time and speed–time graphs",
    summary: "Reading journeys from graphs: speed from the gradient of a distance–time graph, acceleration and distance from a speed–time graph.",
    sections: [
      {
        title: "Distance–time graphs",
        body: "On a **distance–time graph**:\n\n- The **gradient** (steepness) = **speed**\n- A **horizontal** line = **stopped**\n- A **steeper** line = faster\n- A line going **back down** = returning towards the start\n\n**Speed = distance ÷ time**\n\n**Example:** Leena walks 1 200 m in 15 minutes, rests 10 minutes, then walks back home in 20 minutes.\n- First part: 1 200 ÷ 15 = **80 m/min**\n- Rest: speed 0\n- Return: 1 200 ÷ 20 = **60 m/min**\n- **Average speed** = total distance ÷ total time = 2 400 ÷ 45 ≈ **53.3 m/min**\n\n**Units:** to change km/h to m/s, divide by 3.6. 72 km/h = **20 m/s**."
      },
      {
        title: "Speed–time graphs",
        body: "On a **speed–time graph**:\n\n- The **gradient** = **acceleration** (change in speed ÷ time)\n- A **horizontal** line = **constant speed** (not stopped!)\n- A negative gradient = **deceleration**\n- The **area under the graph** = **distance travelled**\n\n**Example:** a train starts from rest, reaches 20 m/s in 25 s, travels at 20 m/s for 60 s, then slows to rest in 15 s.\n\n- Acceleration = 20 ÷ 25 = **0.8 m/s²**\n- Deceleration = 20 ÷ 15 ≈ **1.33 m/s²**\n- Distance = triangle + rectangle + triangle\n  = ½ × 25 × 20 + 60 × 20 + ½ × 15 × 20\n  = 250 + 1 200 + 150 = **1 600 m**\n- Average speed = 1 600 ÷ 100 = **16 m/s**\n\nThe whole shape is a **trapezium**: ½ × (60 + 100) × 20 = 1 600 m gives the same answer.\n\n**Starting from a moving speed:** if the speed rises from 8 m/s to 20 m/s in 6 s, the acceleration is (20 − 8) ÷ 6 = **2 m/s²** and the distance is the trapezium ½ × (8 + 20) × 6 = **84 m**.\n\n**Finding an unknown:** if the area (distance) is given, write the area in terms of the unknown and solve the equation (see Example 2)."
      },
      {
        title: "Units, averages and curved graphs",
        body: "**Time in hours:** 25 minutes = 25/60 h ≈ 0.417 h. Careful: 2 h 15 min is **2.25 h**, not 2.15 h.\n\n**Converting speeds:**\n- km/h → m/s: **÷ 3.6** (because 1 km/h = 1 000 m ÷ 3 600 s)\n- m/s → km/h: **× 3.6**, so 15 m/s = **54 km/h**\n\n**Average speed = total distance ÷ total time**, including any time spent stopped. It is **not** the average of the separate speeds: driving 60 km at 60 km/h and 60 km at 30 km/h takes 1 h + 2 h = 3 h, so the average speed is 120 ÷ 3 = **40 km/h**, not 45 km/h.\n\n**Curved graphs:**\n- On a **distance–time** curve, the speed at an instant is the **gradient of the tangent** at that point. A curve getting steeper means speeding up.\n- On a **speed–time** curve, the distance is still the area underneath; estimate it by splitting the area into **trapezia** (strips) and adding them.\n\n**Reading the axes:** check whether time is in seconds, minutes or hours, and whether the vertical axis shows distance or speed, before you do anything else."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (distance–time).** A bus leaves at 08:00 and travels 30 km in 40 minutes. It stops for 10 minutes, then travels 20 km in 20 minutes.\n- First stage: 30 ÷ (40/60) = **45 km/h**\n- Last stage: 20 ÷ (20/60) = **60 km/h**\n- It arrives at 08:00 + 70 min = **09:10**\n- Average speed = 50 km ÷ (70/60) h ≈ **42.9 km/h**\n\n**Example 2 (unknown speed).** A car accelerates from rest to V m/s in 12 s, travels at V m/s for 30 s, then slows steadily to rest in 8 s. It travels 1 000 m altogether.\n- The graph is a trapezium with parallel sides 30 s and 50 s, height V.\n- Area = ½ × (30 + 50) × V = 40V\n- 40V = 1 000, so **V = 25 m/s**\n- Acceleration = 25 ÷ 12 ≈ **2.08 m/s²**; deceleration = 25 ÷ 8 ≈ **3.13 m/s²**\n\n**Example 3 (from a moving start).** A motorbike's speed rises steadily from 8 m/s to 20 m/s in 6 s.\n- Acceleration = 12 ÷ 6 = **2 m/s²**\n- Distance = ½ × (8 + 20) × 6 = **84 m**\n\n**Example 4 (units).** Change 90 km/h into m/s, and find how far a car at that speed goes in 12 s.\n- 90 ÷ 3.6 = **25 m/s**\n- Distance = 25 × 12 = **300 m**"
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up the two graphs.** A horizontal line means **stopped** on a distance–time graph but **constant speed** on a speed–time graph. Read the axis label first.\n- **Using the gradient for distance.** On a speed–time graph, distance is the **area**; the gradient is the acceleration.\n- **Mixing units.** Speed in m/s with time in minutes gives nonsense. Convert so the units match (seconds with m/s, hours with km/h).\n- **Writing minutes as decimals of an hour wrongly.** 40 minutes is ⅔ h ≈ 0.667 h, not 0.4 h.\n- **Leaving out stops when finding average speed.** Total time includes every rest.\n- **Giving deceleration as a negative number when asked for deceleration.** A gradient of −1.5 m/s² is a deceleration of **1.5 m/s²**.\n\n**Exam tip:** split the area under a speed–time graph into triangles, rectangles and trapezia, write each area down, and then add: method marks are given for each part."
      }
    ],
    facts: [
      {
        name: "Distance–time gradient",
        note: "Gradient = speed; horizontal line = stationary."
      },
      {
        name: "Speed–time gradient",
        note: "Gradient = acceleration (m/s²); horizontal line = constant speed."
      },
      {
        name: "Area under speed–time graph",
        note: "Area = distance travelled."
      },
      {
        name: "Unit change",
        note: "km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h."
      },
      {
        name: "Average speed",
        note: "Total distance ÷ total time, including stops; not the average of the separate speeds."
      },
      {
        name: "Time in hours",
        note: "Divide minutes by 60: 40 min = ⅔ h; 2 h 15 min = 2.25 h."
      }
    ],
    quiz: [
      {
        q: "The gradient of a distance–time graph gives the:",
        options: [
          "acceleration",
          "speed",
          "distance",
          "time"
        ],
        answer: 1,
        why: "Gradient = distance ÷ time = speed."
      },
      {
        q: "A car goes from rest to 24 m/s in 8 s. What is its acceleration?",
        options: [
          "192 m/s²",
          "0.33 m/s²",
          "3 m/s²",
          "16 m/s²"
        ],
        answer: 2,
        why: "24 ÷ 8 = 3 m/s²."
      },
      {
        q: "A bus travels at a constant 15 m/s for 40 s. How far does it go?",
        options: [
          "55 m",
          "2.67 m",
          "375 m",
          "600 m"
        ],
        answer: 3,
        why: "Area of the rectangle: 15 × 40 = 600 m."
      },
      {
        q: "What is 72 km/h in m/s?",
        options: [
          "20 m/s",
          "72 m/s",
          "259.2 m/s",
          "7.2 m/s"
        ],
        answer: 0,
        why: "72 ÷ 3.6 = 20 m/s."
      },
      {
        q: "A bus travels 20 km in 20 minutes. What is its speed in km/h?",
        options: [
          "60 km/h",
          "1 km/h",
          "20 km/h",
          "40 km/h"
        ],
        answer: 0,
        why: "20 minutes is ⅓ hour, and 20 ÷ ⅓ = 60 km/h."
      },
      {
        q: "A motorbike's speed rises steadily from 8 m/s to 20 m/s in 6 s. How far does it travel in that time?",
        options: [
          "72 m",
          "84 m",
          "168 m",
          "120 m"
        ],
        answer: 1,
        why: "Trapezium area ½ × (8 + 20) × 6 = 84 m."
      },
      {
        q: "How is 2 hours 15 minutes written in hours?",
        options: [
          "2.15 h",
          "2.5 h",
          "2.25 h",
          "2.3 h"
        ],
        answer: 2,
        why: "15 minutes is 15/60 = 0.25 of an hour."
      },
      {
        q: "A distance–time graph curves upwards, getting steeper. What is happening?",
        options: [
          "The object is slowing down",
          "It moves at constant speed",
          "It has stopped",
          "It is speeding up"
        ],
        answer: 3,
        why: "A steeper gradient means a greater speed."
      },
      {
        q: "What is 15 m/s in km/h?",
        options: [
          "54 km/h",
          "4.17 km/h",
          "15 km/h",
          "150 km/h"
        ],
        answer: 0,
        why: "Multiply by 3.6: 15 × 3.6 = 54 km/h."
      },
      {
        q: "A car goes from rest to V m/s in 12 s, holds V for 30 s, then stops in 8 s, covering 1 000 m. What is V?",
        options: [
          "40 m/s",
          "20 m/s",
          "50 m/s",
          "25 m/s"
        ],
        answer: 3,
        why: "Area ½ × (30 + 50) × V = 40V = 1 000, so V = 25 m/s."
      }
    ],
    written: {
      prompt: "Kavi cycles from rest, reaching 6 m/s after 10 s. He rides at 6 m/s for 30 s, then slows steadily to rest in 20 s. (a) Sketch the speed–time graph. (b) Find his acceleration in the first 10 s. (c) Find his deceleration at the end. (d) Find the total distance. (e) Find his average speed.",
      outline: "(a) Trapezium: up to 6 m/s at 10 s, flat to 40 s, down to 0 at 60 s. (b) 6 ÷ 10 = 0.6 m/s². (c) 6 ÷ 20 = 0.3 m/s². (d) 30 + 180 + 60 = 270 m (or ½ × (30 + 60) × 6 = 270). (e) 270 ÷ 60 = 4.5 m/s."
    },
    practice: [
      {
        prompt: "A cyclist rides 12 km from home in 40 minutes, rests for 20 minutes, then rides home in 30 minutes. (a) Find her speed on the way out in km/h. (b) Find her speed on the way back in km/h. (c) Find her average speed for the whole trip, including the rest.",
        outline: "(a) 12 ÷ ⅔ = 18 km/h [2]. (b) 12 ÷ 0.5 = 24 km/h [1]. (c) 24 km ÷ 1.5 h [1] = 16 km/h [1]. Total 5."
      },
      {
        prompt: "A car starts from rest and accelerates steadily to V m/s in 12 s. It travels at V m/s for 30 s, then decelerates steadily to rest in 8 s. The total distance is 1 000 m. (a) Sketch the speed–time graph. (b) Show that V = 25. (c) Find the acceleration and the deceleration. (d) How far has the car gone after 20 s? (e) Find its average speed for the whole journey.",
        outline: "(a) Trapezium shape with times 12, 42 and 50 s marked [1]. (b) ½ × (30 + 50) × V = 40V = 1 000, V = 25 [2]. (c) 25 ÷ 12 ≈ 2.08 m/s² [1]; 25 ÷ 8 ≈ 3.13 m/s² [1]. (d) ½ × 12 × 25 = 150 m plus 8 × 25 = 200 m, total 350 m [2]. (e) 1 000 ÷ 50 = 20 m/s [1]. Total 8."
      }
    ],
    cards: [
      [
        "Area under a speed–time graph",
        "Distance travelled."
      ],
      [
        "Horizontal line on a speed–time graph",
        "Constant speed."
      ],
      [
        "Horizontal line on a distance–time graph",
        "Stationary."
      ],
      [
        "Convert km/h to m/s",
        "Divide by 3.6."
      ],
      [
        "Speed at an instant on a curved distance–time graph",
        "The gradient of the tangent at that point."
      ],
      [
        "2 h 15 min in hours",
        "2.25 h"
      ],
      [
        "Average speed",
        "Total distance ÷ total time (stops included)."
      ],
      [
        "Negative gradient on a speed–time graph",
        "Deceleration (slowing down)."
      ]
    ]
  },
  {
    id: "revision-g10-maths",
    grade: 10,
    title: "Year revision: Paper 1 practice",
    summary: "Non-calculator methods, exam technique and mixed practice across the Grade 10 course.",
    sections: [
      {
        title: "How to approach a non-calculator paper",
        body: "Paper 1 is done **without a calculator**, so accuracy with written methods matters.\n\n**Before you start:** read each question fully and underline what is asked (e.g. “give your answer as a fraction in its simplest form”).\n\n**During the paper:**\n- **Show working** on every question: method marks are given even when the final answer is wrong.\n- Use the **marks** as a guide: a 1-mark question needs one step; a 4-mark question needs several.\n- If stuck, move on and come back.\n- Check answers are **sensible**: a person's height is not 17 m; a probability is never above 1.\n\n**Leave answers exact** when asked: in surds, in terms of π, or as fractions."
      },
      {
        title: "Key non-calculator techniques",
        body: "**Decimals:** 0.3 × 0.04: 3 × 4 = 12, with 3 decimal places → **0.012**.\n2.4 ÷ 0.06 = 240 ÷ 6 = **40** (multiply both by 100).\n\n**Fractions ↔ percentages:** ⅜ = 0.375 = **37.5%**.\n\n**Percentage change:** a Rs 400 item up 15% → 400 × 1.15 = **Rs 460**.\n\n**Ratio:** share Rs 360 in the ratio 4 : 5 → 9 parts of Rs 40 → **Rs 160 and Rs 200**.\n\n**Indices:**\n- 16^(3/4) = (⁴√16)³ = 2³ = **8**\n- 27^(−2/3) = 1/(³√27)² = **1/9**\n- (2x³)² = **4x⁶**\n\n**Estimating:** round to 1 significant figure. 48.7 × 0.51 ≈ 50 × 0.5 = **25**."
      },
      {
        title: "Common mistakes to avoid",
        body: "| Mistake | Correct |\n|---|---|\n| (x + 3)² = x² + 9 | x² + **6x** + 9 |\n| −3² = 9 | −3² = **−9** (but (−3)² = 9) |\n| Cancelling terms: (x + 6)/6 = x | it does not simplify |\n| 5% of Rs 80 = Rs 16 | Rs **4** |\n| Dropping the negative root of a quadratic without checking | keep both, then reject only if the context demands |\n| Area scale factor = length scale factor | area factor = **k²**, volume factor = **k³** |\n\n**Revision plan:** pick one unit a day, do 5 mixed questions from memory, then check against your notes. Revisit the units you got wrong after three days."
      },
      {
        title: "Grade 10 checklist",
        body: "Use this table to test yourself. For each line, try one question from memory; tick it only when you can do it without notes.\n\n| Unit | You should be able to… |\n|---|---|\n| Number | simplify and rationalise surds; find bounds; use standard form and significant figures |\n| Algebraic fractions | simplify, add, multiply and divide them; solve equations with fractions; change the subject |\n| Quadratics | factorise (including a ≠ 1); use the formula; complete the square; form equations from problems |\n| Functions | use f(x), fg(x) and f⁻¹(x); draw and recognise graphs; solve equations with graphs |\n| Trigonometry | use SOH CAH TOA, Pythagoras, elevation and depression |\n| Sine and cosine rules | choose the right rule; use ½ab sin C; handle obtuse angles and bearings |\n| Mensuration | arcs, sectors, cones, spheres, pyramids, frustums and compound solids |\n| Geometry | prove congruence (SSS, SAS, ASA, RHS) with reasons; use similar triangles |\n| Matrices | multiply; find determinants and inverses; solve equations (check whether your syllabus includes them) |\n| Vectors | add, scale and find magnitudes; prove parallel and collinear results |\n| Graphs of motion | find speeds, accelerations and distances from graphs |\n\n**Non-calculator reminders:** learn the squares to 15², cubes to 5³, and the exact values of sin, cos and tan for 30°, 45° and 60°. Practise long multiplication and division of decimals, and fractions of amounts."
      },
      {
        title: "Worked examples",
        body: "All without a calculator.\n\n**Example 1 (fractions).** 2⅖ ÷ 1⅕ = 12/5 ÷ 6/5 = 12/5 × 5/6 = **2**\n\n**Example 2 (surds).** √50 − √18 = 5√2 − 3√2 = **2√2**\n\n**Example 3 (quadratic).** Solve x² − 2x − 24 = 0.\n- Two numbers multiplying to −24 and adding to −2: −6 and 4\n- (x − 6)(x + 4) = 0, so **x = 6 or x = −4**\n\n**Example 4 (functions).** f(x) = 2x − 5. Find f⁻¹(3).\n- y = 2x − 5 → x = (y + 5)/2, so f⁻¹(x) = (x + 5)/2\n- f⁻¹(3) = 8/2 = **4** (check: f(4) = 3 ✓)\n\n**Example 5 (reverse percentage).** After a 20% discount a phone costs Rs 960. What was the original price?\n- The sale price is 80% of the original, so original = 960 ÷ 0.8 = **Rs 1 200**\n- (Not 960 × 1.2 = Rs 1 152: the 20% was of the original, not of the sale price.)\n\n**Example 6 (exact mensuration).** A sector has radius 6 cm and angle 120°. Give its area in terms of π.\n- 120/360 × π × 36 = ⅓ × 36π = **12π cm²**\n\n**Example 7 (indices).** 9^(−½) = 1/√9 = **⅓**"
      },
      {
        title: "Common mistakes",
        body: "These are the slips examiners see most often in Grade 10 topics:\n\n- **Surds:** writing √9 + √16 = √25. Square roots cannot be added like that: 3 + 4 = 7.\n- **Bounds:** using the upper bound of both numbers for the largest difference or quotient. For a − b and a ÷ b, use the **lower** bound of b.\n- **Quadratics:** dividing both sides by x and losing the root x = 0.\n- **Functions:** working out fg(x) as \"f first\". In fg(x), g is applied first.\n- **Trigonometry:** a calculator in radians, or multiplying when the unknown is on the bottom of the fraction.\n- **Reverse percentages:** taking the percentage of the new amount instead of dividing by the multiplier.\n- **Negative indices:** 9^(−½) is ⅓, a positive number; the minus sign means \"one over\", not \"negative\".\n\n**Exam tips:**\n- On Paper 1, give answers in the exact form the question asks for (fraction, surd, multiple of π).\n- Use about one minute per mark, and leave five minutes at the end to check.\n- Every answer line should have working above it."
      }
    ],
    facts: [
      {
        name: "Fractional indices",
        note: "a^(m/n) = (ⁿ√a)^m; a^(−n) = 1/aⁿ."
      },
      {
        name: "Percentage change",
        note: "Multiply by 1 + r/100 for an increase, 1 − r/100 for a decrease."
      },
      {
        name: "Sharing in a ratio",
        note: "Add the parts, find one part, multiply."
      },
      {
        name: "Similar shapes",
        note: "Lengths × k, areas × k², volumes × k³."
      },
      {
        name: "Reverse percentage",
        note: "Divide the new amount by the multiplier: after a 20% decrease, original = new ÷ 0.8."
      },
      {
        name: "Exact answers",
        note: "On a non-calculator paper leave answers as fractions, surds or multiples of π unless told otherwise."
      }
    ],
    quiz: [
      {
        q: "Work out 0.6 × 0.05.",
        options: [
          "0.3",
          "0.003",
          "0.03",
          "3"
        ],
        answer: 2,
        why: "6 × 5 = 30 with 3 decimal places: 0.030 = 0.03."
      },
      {
        q: "Evaluate 8^(2/3).",
        options: [
          "12",
          "2",
          "16",
          "4"
        ],
        answer: 3,
        why: "∛8 = 2, and 2² = 4."
      },
      {
        q: "A Rs 400 bag increases in price by 15%. What is the new price?",
        options: [
          "Rs 460",
          "Rs 415",
          "Rs 440",
          "Rs 600"
        ],
        answer: 0,
        why: "15% of 400 is 60, so 400 + 60 = Rs 460."
      },
      {
        q: "Share Rs 360 in the ratio 4 : 5. What is the larger share?",
        options: [
          "Rs 160",
          "Rs 200",
          "Rs 180",
          "Rs 288"
        ],
        answer: 1,
        why: "9 parts: one part is Rs 40, so 5 parts are Rs 200."
      },
      {
        q: "Work out 2⅖ ÷ 1⅕.",
        options: [
          "2⅖",
          "2",
          "1⅕",
          "2⅞"
        ],
        answer: 1,
        why: "12/5 × 5/6 = 2."
      },
      {
        q: "Simplify √50 − √18.",
        options: [
          "√32",
          "4√2",
          "2√2",
          "8√2"
        ],
        answer: 2,
        why: "5√2 − 3√2 = 2√2."
      },
      {
        q: "After a 20% discount a phone costs Rs 960. What was the original price?",
        options: [
          "Rs 768",
          "Rs 1 152",
          "Rs 980",
          "Rs 1 200"
        ],
        answer: 3,
        why: "960 is 80% of the original, so 960 ÷ 0.8 = Rs 1 200."
      },
      {
        q: "What is the determinant of (3 5; 1 2)?",
        options: [
          "1",
          "11",
          "6",
          "−1"
        ],
        answer: 0,
        why: "3 × 2 − 5 × 1 = 1."
      },
      {
        q: "A sector has radius 6 cm and angle 120°. What is its exact area?",
        options: [
          "4π cm²",
          "12π cm²",
          "36π cm²",
          "24π cm²"
        ],
        answer: 1,
        why: "⅓ × π × 36 = 12π cm²."
      },
      {
        q: "Evaluate 9^(−½).",
        options: [
          "−3",
          "−4.5",
          "⅓",
          "3"
        ],
        answer: 2,
        why: "The negative power means one over, and the half power means square root: 1/√9 = ⅓."
      }
    ],
    written: {
      prompt: "Without a calculator, showing all working: (a) Work out 1⅔ × 2¼, giving your answer as a mixed number. (b) Solve 5(x − 2) = 3x + 4. (c) Write 0.000 72 in standard form. (d) Find 20% of Rs 1 350. (e) Simplify (2x³)².",
      outline: "(a) 5/3 × 9/4 = 45/12 = 15/4 = 3¾. (b) 5x − 10 = 3x + 4 → 2x = 14 → x = 7. (c) 7.2 × 10⁻⁴. (d) 1 350 ÷ 5 = Rs 270. (e) 4x⁶. One mark per part for a correct answer with working."
    },
    practice: [
      {
        prompt: "Without a calculator, showing your working: (a) Work out ¾ + ⅚, giving your answer as a mixed number. (b) Work out 0.4 × 0.07. (c) Evaluate 25^(3/2). (d) Solve x² − 2x − 24 = 0.",
        outline: "(a) 9/12 + 10/12 = 19/12 = 1 7/12 [2]. (b) 0.028 [1]. (c) (√25)³ = 5³ = 125 [2]. (d) (x − 6)(x + 4) = 0 [1]; x = 6 or x = −4 [1]. Total 7."
      },
      {
        prompt: "Without a calculator: (a) Rationalise 6/√3. (b) f(x) = 2x − 5 and g(x) = x². Find gf(4) and f⁻¹(x). (c) After a 20% discount a phone costs Rs 960. Find the original price. (d) A sector has radius 6 cm and angle 120°. Find its arc length and its area in terms of π. (e) Find the magnitude of the vector (5, −12).",
        outline: "(a) 6√3/3 = 2√3 [2]. (b) f(4) = 3, g(3) = 9 [1]; f⁻¹(x) = (x + 5)/2 [2]. (c) 960 ÷ 0.8 = Rs 1 200 [2]. (d) Arc ⅓ × 12π = 4π cm [1]; area 12π cm² [1]. (e) √(25 + 144) = 13 [1]. Total 10."
      }
    ],
    cards: [
      [
        "(x + 3)²",
        "x² + 6x + 9"
      ],
      [
        "16^(1/2)",
        "4"
      ],
      [
        "Area scale factor if lengths are tripled",
        "9"
      ],
      [
        "Why show working?",
        "Method marks are given even if the final answer is wrong."
      ],
      [
        "Reverse percentage after a 20% decrease",
        "Original = new amount ÷ 0.8"
      ],
      [
        "9^(−½)",
        "⅓"
      ],
      [
        "2.4 ÷ 0.06 without a calculator",
        "Multiply both by 100: 240 ÷ 6 = 40"
      ],
      [
        "Time to spend per mark",
        "About one minute per mark."
      ]
    ]
  }
];
