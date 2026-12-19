import type { HsLesson } from "../types";

// Grade 13 maths: the full year, one lesson per unit of the year plan, in order.

export const g13Maths: HsLesson[] = [
  {
    id: "algebra-a2",
    grade: 13,
    title: "Algebra: modulus, polynomials and partial fractions",
    summary: "Solving modulus equations and inequalities, using the factor and remainder theorems, and splitting fractions into partial fractions.",
    sections: [
      {
        title: "The modulus function",
        body: "The **modulus** |x| is the size of x without its sign: |5| = 5 and |−5| = 5. The graph of y = |f(x)| is the graph of y = f(x) with every part **below the x-axis reflected above it**.\n\n**Equations:** |2x − 3| = 5 means 2x − 3 = 5 or 2x − 3 = −5, so **x = 4 or x = −1**.\n\n**Simple inequalities:**\n- |x − a| < b means **a − b < x < a + b**. So |x − 2| < 3 gives −1 < x < 5.\n- |x − a| > b means x < a − b or x > a + b.\n\n**Two moduli:** when both sides are moduli, **square both sides** (both sides are never negative, so squaring is safe).\n\nSolve |x + 1| > |2x − 1|:\n\nx² + 2x + 1 > 4x² − 4x + 1 → 0 > 3x² − 6x → 3x(x − 2) < 0 → **0 < x < 2**.\n\nAlways sketch the two graphs to check which region you need.\n\n**Graphs of y = |ax + b|:** a V shape with its vertex on the x-axis at x = −b/a. For example y = |2x − 4| has its vertex at (2, 0) and meets the y-axis at (0, 4).\n\n**One modulus, one non-modulus side:** for |f(x)| = g(x), solve f(x) = g(x) and f(x) = −g(x), then **check every answer** in the original equation, because g(x) must be zero or positive. Squaring is not safe here unless you check afterwards."
      },
      {
        title: "Factor and remainder theorems",
        body: "**Remainder theorem:** when a polynomial p(x) is divided by (x − a), the remainder is **p(a)**. When divided by (ax − b), the remainder is **p(b/a)**.\n\n**Factor theorem:** if p(a) = 0, then **(x − a) is a factor** of p(x).\n\n**Worked example:** p(x) = x³ − 2x² − 5x + 6.\n\n- p(1) = 1 − 2 − 5 + 6 = 0, so (x − 1) is a factor.\n- Divide (or compare coefficients): x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6).\n- Factorise the quadratic: **p(x) = (x − 1)(x − 3)(x + 2)**.\n\nThe remainder when p(x) is divided by (2x − 1) is p(½) = ⅛ − ½ − 5/2 + 6 = **25/8**.\n\n**Finding unknowns:** if (x − 2) is a factor of x³ + kx − 4, then 8 + 2k − 4 = 0, so k = −2.\n\nTo find the factors of a cubic, try the divisors of the constant term (±1, ±2, ±3…) first.\n\n**Polynomial division:** dividing p(x) by a divisor gives **p(x) = (divisor) × (quotient) + remainder**, where the remainder has a lower degree than the divisor. With a linear divisor the remainder is a constant; with a quadratic divisor it may be linear (Ax + B). You may use long division or compare coefficients; both earn full marks if shown clearly."
      },
      {
        title: "Partial fractions",
        body: "A **proper** algebraic fraction (top degree lower than bottom) can be split into simpler fractions. The form depends on the denominator:\n\n| Denominator | Form |\n|---|---|\n| (x − a)(x − b) | A/(x − a) + B/(x − b) |\n| (x − a)(x − b)² | A/(x − a) + B/(x − b) + C/(x − b)² |\n| (x − a)(x² + c) | A/(x − a) + (Bx + C)/(x² + c) |\n\n**Worked example:** (5x + 1)/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2).\n\nMultiply through: 5x + 1 = A(x + 2) + B(x − 1).\n\n- Put x = 1: 6 = 3A, so **A = 2**.\n- Put x = −2: −9 = −3B, so **B = 3**.\n\nSo the fraction is **2/(x − 1) + 3/(x + 2)**.\n\nIf the fraction is **improper** (top degree equal to or higher than bottom), divide first to get a polynomial plus a proper fraction. Partial fractions are needed later for integration and for binomial expansions."
      },
      {
        title: "Worked examples",
        body: "**Example 1: two moduli.** Solve |3x − 2| ≤ |x + 4|.\n\n1. Both sides are never negative, so square: 9x² − 12x + 4 ≤ x² + 8x + 16.\n2. Collect terms: 8x² − 20x − 12 ≤ 0, so 2x² − 5x − 3 ≤ 0.\n3. Factorise: (2x + 1)(x − 3) ≤ 0. Critical values x = −½ and x = 3.\n4. The quadratic is negative between its roots: **−½ ≤ x ≤ 3**.\n5. Check x = 0: |−2| = 2 ≤ |4| = 4 ✓.\n\n**Example 2: one side not a modulus.** Solve |x − 2| = 2x + 1.\n\n- Case 1: x − 2 = 2x + 1 gives x = −3. Check: |−5| = 5 but 2(−3) + 1 = −5. **Reject.**\n- Case 2: −(x − 2) = 2x + 1 gives 2 − x = 2x + 1, so x = ⅓. Check: |⅓ − 2| = 5/3 and 2(⅓) + 1 = 5/3 ✓.\n- Answer: **x = ⅓ only.**\n\n**Example 3: an improper fraction.** Express (x² + 2x + 5)/((x − 1)(x + 3)) in partial fractions.\n\n1. The bottom expands to x² + 2x − 3, the same degree as the top, so divide: x² + 2x + 5 = 1 × (x² + 2x − 3) + 8.\n2. So the fraction is 1 + 8/((x − 1)(x + 3)).\n3. 8 = A(x + 3) + B(x − 1). Put x = 1: 8 = 4A, A = 2. Put x = −3: 8 = −4B, B = −2.\n4. Answer: **1 + 2/(x − 1) − 2/(x + 3)**.\n\n**Example 4: a repeated factor.** Express 4/((x + 1)(x − 1)²) in partial fractions.\n\n1. Form: A/(x + 1) + B/(x − 1) + C/(x − 1)².\n2. Multiply through: 4 = A(x − 1)² + B(x + 1)(x − 1) + C(x + 1).\n3. x = 1: 4 = 2C, so C = 2. x = −1: 4 = 4A, so A = 1.\n4. Compare x² coefficients: 0 = A + B, so B = −1.\n5. Answer: **1/(x + 1) − 1/(x − 1) + 2/(x − 1)²**.\n\n**Example 5: a quadratic factor.** (3x² − x + 2)/((x − 1)(x² + 1)) = A/(x − 1) + (Bx + C)/(x² + 1). Then 3x² − x + 2 = A(x² + 1) + (Bx + C)(x − 1). x = 1 gives 4 = 2A, A = 2. x² terms: 3 = A + B, B = 1. Constants: 2 = A − C, C = 0. Answer: **2/(x − 1) + x/(x² + 1)**."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting the negative case.** |f(x)| = k always gives two equations, f(x) = k and f(x) = −k.\n- **Not checking answers** when only one side is a modulus. A value that makes the right-hand side negative must be rejected (see Example 2).\n- **Sign errors with the remainder theorem.** Dividing by (x + 3) means you substitute **x = −3**, not x = 3. Dividing by (2x + 1) means x = −½.\n- **Missing a term for a repeated factor.** (x − 3)² needs both B/(x − 3) and C/(x − 3)². Leaving one out makes the equations impossible to satisfy.\n- **Using a constant over a quadratic factor.** Over x² + c the numerator must be **Bx + C**, not just B.\n- **Skipping the division** for an improper fraction. If the top's degree is at least the bottom's, divide first; otherwise the answer is wrong however neat the working looks.\n- **Getting the inequality region backwards.** For (x − a)(x − b) < 0 (a < b) the answer is between the roots; for > 0 it is outside them. A quick sketch settles it."
      },
      {
        title: "Exam tips",
        body: "- Write the partial fraction **form** first; it often earns a mark on its own.\n- After finding A, B and C, check by substituting one easy value of x (such as x = 0) into both sides.\n- For \"show that (x − a) is a factor\", write p(a) = … = 0 **and** a concluding sentence: \"so (x − a) is a factor by the factor theorem\".\n- For modulus inequalities, give the final answer in set or inequality form and say clearly whether the end points are included (≤ or <).\n- Partial fractions are rarely the whole question: expect to integrate them or expand them with the binomial series next, so keep your answer tidy."
      }
    ],
    facts: [
      {
        name: "Modulus inequality",
        note: "|x − a| < b means a − b < x < a + b. With a modulus on each side, square both sides."
      },
      {
        name: "Remainder theorem",
        note: "Dividing p(x) by (x − a) leaves remainder p(a); by (ax − b) leaves p(b/a)."
      },
      {
        name: "Factor theorem",
        note: "If p(a) = 0 then (x − a) is a factor of p(x)."
      },
      {
        name: "Partial fraction forms",
        note: "Linear factor: A/(x − a). Repeated factor: B/(x − b) + C/(x − b)². Quadratic factor x² + c: (Bx + C)/(x² + c)."
      },
      {
        name: "Polynomial division",
        note: "p(x) = divisor × quotient + remainder; the remainder's degree is lower than the divisor's."
      },
      {
        name: "Improper fractions",
        note: "If the top's degree is equal to or greater than the bottom's, divide before splitting into partial fractions."
      },
      {
        name: "Modulus equations with a non-modulus side",
        note: "For |f(x)| = g(x), solve f(x) = ±g(x) and reject any answer giving g(x) < 0."
      }
    ],
    quiz: [
      {
        q: "Solve |x − 3| = 7.",
        options: [
          "x = 10 only",
          "x = 10 or x = −4",
          "x = −4 only",
          "x = 4 or x = −10"
        ],
        answer: 1,
        why: "x − 3 = 7 gives x = 10 and x − 3 = −7 gives x = −4."
      },
      {
        q: "What is the remainder when x³ + 2x − 5 is divided by (x − 2)?",
        options: [
          "7",
          "−5",
          "3",
          "11"
        ],
        answer: 0,
        why: "By the remainder theorem, p(2) = 8 + 4 − 5 = 7."
      },
      {
        q: "Which of these is a factor of x³ − 7x + 6?",
        options: [
          "(x + 1)",
          "(x − 3)",
          "(x + 3)",
          "(x + 2)"
        ],
        answer: 2,
        why: "p(−3) = −27 + 21 + 6 = 0, so (x + 3) is a factor; the others give 12."
      },
      {
        q: "Which is the correct partial fraction form of (x + 5)/((x + 1)(x − 3)²)?",
        options: [
          "A/(x + 1) + B/(x − 3)²",
          "(Ax + B)/(x + 1) + C/(x − 3)",
          "A/(x + 1) + (Bx + C)/(x − 3)",
          "A/(x + 1) + B/(x − 3) + C/(x − 3)²"
        ],
        answer: 3,
        why: "A repeated factor (x − 3)² needs both a B/(x − 3) term and a C/(x − 3)² term."
      },
      {
        q: "Solve |x + 1| < 4.",
        options: [
          "−5 < x < 3",
          "−3 < x < 5",
          "x < −5 or x > 3",
          "−5 < x < 5"
        ],
        answer: 0,
        why: "−4 < x + 1 < 4, so subtracting 1 gives −5 < x < 3."
      },
      {
        q: "What is the remainder when 2x³ − x + 4 is divided by (2x − 1)?",
        options: [
          "4",
          "15/4",
          "17/4",
          "3"
        ],
        answer: 1,
        why: "p(½) = 2(⅛) − ½ + 4 = ¼ − ½ + 4 = 15/4."
      },
      {
        q: "(x − 2) is a factor of x³ + ax² − 4. What is a?",
        options: [
          "1",
          "−2",
          "−1",
          "2"
        ],
        answer: 2,
        why: "p(2) = 8 + 4a − 4 = 0 gives a = −1."
      },
      {
        q: "If 3/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2), what are A and B?",
        options: [
          "A = −1, B = 1",
          "A = 3, B = −3",
          "A = 1, B = 1",
          "A = 1, B = −1"
        ],
        answer: 3,
        why: "3 = A(x + 2) + B(x − 1); x = 1 gives A = 1 and x = −2 gives B = −1."
      },
      {
        q: "Which is the correct partial fraction form of (2x + 1)/((x + 2)(x² + 3))?",
        options: [
          "A/(x + 2) + (Bx + C)/(x² + 3)",
          "A/(x + 2) + B/(x² + 3)",
          "A/(x + 2) + B/(x + 3) + C/(x + 3)²",
          "(Ax + B)/(x + 2) + C/(x² + 3)"
        ],
        answer: 0,
        why: "A quadratic factor that does not factorise needs a linear numerator Bx + C."
      },
      {
        q: "What is the solution of |x − 2| = 2x + 1?",
        options: [
          "x = −3 or x = ⅓",
          "x = ⅓ only",
          "x = −3 only",
          "There is no solution"
        ],
        answer: 1,
        why: "x = −3 makes the right-hand side −5, which is impossible for a modulus, so only x = ⅓ works."
      }
    ],
    written: {
      prompt: "p(x) = 2x³ + x² − 13x + 6. (a) Show that (x − 2) is a factor of p(x). (b) Factorise p(x) completely and solve p(x) = 0. (c) Find the remainder when p(x) is divided by (x + 1).",
      outline: "(a) p(2) = 16 + 4 − 26 + 6 = 0, so (x − 2) is a factor by the factor theorem. (b) p(x) = (x − 2)(2x² + 5x − 3) = (x − 2)(2x − 1)(x + 3); roots x = 2, x = ½, x = −3. Division or comparing coefficients shown. (c) p(−1) = −2 + 1 + 13 + 6 = 18, so the remainder is 18."
    },
    cards: [
      [
        "Remainder when p(x) is divided by (x − a)?",
        "p(a)."
      ],
      [
        "How do you solve |f(x)| < |g(x)|?",
        "Square both sides, then solve the quadratic inequality."
      ],
      [
        "Partial fraction form for (x − b)²?",
        "B/(x − b) + C/(x − b)²."
      ],
      [
        "What must you do first if the fraction is improper?",
        "Divide, to get a polynomial plus a proper fraction."
      ],
      [
        "Factor theorem?",
        "If p(a) = 0 then (x − a) is a factor of p(x)."
      ],
      [
        "Partial fraction form over x² + c?",
        "(Bx + C)/(x² + c): the top is linear."
      ],
      [
        "Solving |f(x)| = g(x): what must you do at the end?",
        "Check every answer; reject any that make g(x) negative."
      ],
      [
        "Remainder when dividing by (2x + 1)?",
        "p(−½)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Solve the equation |2x + 1| = |x − 4|. (b) Hence solve the inequality |2x + 1| < |x − 4|.",
        outline: "(a) Square both sides: 4x² + 4x + 1 = x² − 8x + 16 (1 mark), so 3x² + 12x − 15 = 0, x² + 4x − 5 = 0, (x + 5)(x − 1) = 0 (1 mark); x = −5 or x = 1 (1 mark). (b) 3x² + 12x − 15 < 0 means (x + 5)(x − 1) < 0, so −5 < x < 1 (1 mark for the region between the roots, 1 for strict inequalities). Check with x = 0: 1 < 4."
      },
      {
        prompt: "(a) The polynomial p(x) = 2x³ + ax² + bx − 6 has a factor (x + 2) and leaves a remainder of −6 when divided by (x − 1). Find a and b, and factorise p(x) completely. (b) Express (3x² − x + 4)/((x + 1)(x − 1)²) in partial fractions.",
        outline: "(a) p(−2) = 0: −16 + 4a − 2b − 6 = 0, so 2a − b = 11 (1). p(1) = −6: 2 + a + b − 6 = −6, so a + b = −2 (1). Solving: a = 3, b = −5 (1). p(x) = (x + 2)(2x² − x − 3) = (x + 2)(2x − 3)(x + 1) (2 marks). (b) Form A/(x + 1) + B/(x − 1) + C/(x − 1)² (1). 3x² − x + 4 = A(x − 1)² + B(x + 1)(x − 1) + C(x + 1). x = 1: 6 = 2C, C = 3 (1). x = −1: 8 = 4A, A = 2 (1). x²: 3 = A + B, B = 1 (1). Answer 2/(x + 1) + 1/(x − 1) + 3/(x − 1)² (1)."
      }
    ]
  },
  {
    id: "log-exp",
    grade: 13,
    title: "Logarithmic and exponential functions",
    summary: "Using the laws of logarithms, the number e and natural logarithms to solve equations and model growth and decay.",
    sections: [
      {
        title: "Logarithms and their laws",
        body: "A **logarithm** answers the question \"what power?\": **logₐ b = c means aᶜ = b**. So log₂ 8 = 3 because 2³ = 8.\n\n**Laws of logarithms** (any base):\n- log xy = log x + log y\n- log (x/y) = log x − log y\n- log xⁿ = n log x\n- logₐ a = 1 and logₐ 1 = 0\n\n**Solving aˣ = b:** take logs of both sides.\n\n3ˣ = 20 → x ln 3 = ln 20 → x = ln 20 ÷ ln 3 = 2.9957 ÷ 1.0986 ≈ **2.73**.\n\n**Hidden quadratics:** 2²ˣ − 5(2ˣ) + 4 = 0. Let u = 2ˣ: u² − 5u + 4 = 0, so u = 1 or u = 4, giving **x = 0 or x = 2**. Reject any value where 2ˣ would be negative, since aˣ > 0 always.\n\nlg means log₁₀ and **ln means logₑ**."
      },
      {
        title: "The number e and natural logarithms",
        body: "**e ≈ 2.718** is the special base for which the gradient of y = eˣ equals eˣ itself. Its inverse is **y = ln x**.\n\n- e^(ln x) = x and ln(eˣ) = x\n- y = eˣ passes through (0, 1), is always positive, and has the x-axis as an asymptote.\n- y = ln x passes through (1, 0), exists only for x > 0, and has the y-axis as an asymptote.\n\n**Growth and decay:** y = Aeᵏᵗ grows when k > 0 and decays when k < 0.\n\n**Worked example:** a bacteria culture grows as N = 500e^(0.2t), t in hours. When is N = 2000?\n\ne^(0.2t) = 4 → 0.2t = ln 4 → t = 1.386 ÷ 0.2 ≈ **6.93 hours**.\n\nA car bought for Rs 900 000 that loses value as V = 900 000e^(−0.15t) is worth 900 000 × e^(−0.6) ≈ **Rs 494 000** after 4 years."
      },
      {
        title: "Turning curves into straight lines",
        body: "Experimental data that follow a power law or an exponential law can be turned into a **straight line** by taking logarithms, so the constants can be read from a graph.\n\n| Model | Take logs | Plot | Gradient | Intercept |\n|---|---|---|---|---|\n| y = kxⁿ | ln y = ln k + n ln x | ln y against ln x | n | ln k |\n| y = kaˣ | ln y = ln k + x ln a | ln y against x | ln a | ln k |\n\n**Worked example:** a graph of ln y against x is a straight line through (0, 1.2) and (4, 3.2).\n\n- Gradient = (3.2 − 1.2) ÷ 4 = 0.5 = ln a, so a = e^0.5 ≈ 1.65.\n- Intercept = 1.2 = ln k, so k = e^1.2 ≈ 3.32.\n\nThe model is **y ≈ 3.32 × 1.65ˣ**.\n\nCheck which variable goes on each axis before finding the gradient, and remember that the intercept gives ln k, not k."
      },
      {
        title: "Graphs of eˣ and ln x",
        body: "**y = eˣ** passes through (0, 1), is always positive and increasing, and has the x-axis (y = 0) as an **asymptote** to the left. **y = e⁻ˣ** is its reflection in the y-axis and models **decay**.\n\n**y = ln x** is the **inverse** of y = eˣ, so its graph is the reflection of y = eˣ in the line **y = x**. It passes through (1, 0), exists only for **x > 0**, and has the y-axis (x = 0) as an asymptote.\n\nBecause they are inverse functions:\n- **e^(ln x) = x** for x > 0\n- **ln(eˣ) = x** for all x\n\n**Transformations:** y = 3 + 2e⁻ˣ starts at y = 5 when x = 0 and falls towards the asymptote y = 3. y = ln(x − 2) is y = ln x moved 2 units right, so it meets the x-axis at x = 3 and has asymptote x = 2.\n\n**Change of base:** logₐ b = ln b ÷ ln a. For example log₃ 20 = ln 20 ÷ ln 3 ≈ 2.73, which agrees with solving 3ˣ = 20."
      },
      {
        title: "Worked examples",
        body: "**Example 1: different bases.** Solve 3^(2x + 1) = 5ˣ, giving x to 3 significant figures.\n\n1. Take ln of both sides: (2x + 1) ln 3 = x ln 5.\n2. Expand: 2x ln 3 + ln 3 = x ln 5.\n3. Collect x terms: x(2 ln 3 − ln 5) = −ln 3.\n4. x = −ln 3 ÷ (2 ln 3 − ln 5) = −1.0986 ÷ 0.5878 = **−1.87**.\n\n**Example 2: a log equation.** Solve 2 ln x = ln(x + 6).\n\n1. Use the power law: ln x² = ln(x + 6), so x² = x + 6.\n2. x² − x − 6 = 0, so (x − 3)(x + 2) = 0.\n3. x = −2 is impossible because ln(−2) does not exist. **x = 3 only.**\n\n**Example 3: a growth inequality.** A GP-type model needs 0.8ⁿ < 0.01. Find the least whole number n.\n\n1. Take ln: n ln 0.8 < ln 0.01.\n2. ln 0.8 ≈ −0.2231 is **negative**, so dividing by it reverses the inequality: n > ln 0.01 ÷ ln 0.8 = −4.6052 ÷ −0.2231 ≈ 20.6.\n3. Least whole number: **n = 21**.\n\n**Example 4: finding a law from a graph.** Data are thought to fit y = kxⁿ. A graph of ln y against ln x is a straight line through (0.5, 2.1) and (2.0, 5.1).\n\n1. ln y = n ln x + ln k, so the gradient is n and the intercept is ln k.\n2. n = (5.1 − 2.1) ÷ (2.0 − 0.5) = 3.0 ÷ 1.5 = **2**.\n3. Use (0.5, 2.1): 2.1 = 2(0.5) + ln k, so ln k = 1.1 and **k = e¹·¹ ≈ 3.00**.\n4. The law is **y ≈ 3.00x²**."
      },
      {
        title: "Common mistakes",
        body: "- **Inventing laws.** ln(a + b) is **not** ln a + ln b, and (ln a) ÷ (ln b) is **not** ln(a/b).\n- **Forgetting the inequality flips** when you divide by the log of a number between 0 and 1 (its log is negative).\n- **Keeping impossible solutions.** Check every answer of a log equation: the expression inside each ln must be positive. Similarly reject 2ˣ = −3 in a hidden quadratic.\n- **Mixing up the two straight-line tests.** y = kxⁿ needs ln y against **ln x**; y = kaˣ needs ln y against **x**.\n- **Rounding too early.** Keep full calculator values until the last line, especially when a log answer feeds into a further calculation.\n- **Reading the intercept from a graph whose axis does not start at zero.** Calculate the intercept from a point and the gradient instead."
      },
      {
        title: "Exam tips",
        body: "- \"Exact\" answers mean leave them as ln 5, e², (ln 3)/2 and so on.\n- In modelling questions, state what each constant means (for example, the initial value is A, and k is the growth rate).\n- When asked to \"show that\" a model fits, find both constants from the data, then check the model against a third data point if one is given.\n- Write the base clearly: lg, ln or log₂. Unlabelled \"log\" in your working can cost marks if the base matters."
      }
    ],
    facts: [
      {
        name: "Definition of a logarithm",
        note: "logₐ b = c means aᶜ = b."
      },
      {
        name: "Laws of logarithms",
        note: "log xy = log x + log y; log(x/y) = log x − log y; log xⁿ = n log x."
      },
      {
        name: "e and ln",
        note: "ln x = logₑ x; e^(ln x) = x and ln(eˣ) = x; eˣ is always positive."
      },
      {
        name: "Linear forms",
        note: "y = kxⁿ: plot ln y against ln x (gradient n). y = kaˣ: plot ln y against x (gradient ln a). Intercept ln k."
      },
      {
        name: "Inverse functions",
        note: "e^(ln x) = x for x > 0 and ln(eˣ) = x; the graphs of y = eˣ and y = ln x are reflections in y = x."
      },
      {
        name: "Change of base",
        note: "logₐ b = ln b ÷ ln a."
      },
      {
        name: "Domain of ln",
        note: "ln x exists only for x > 0; reject any solution that puts a zero or negative number inside a log."
      }
    ],
    quiz: [
      {
        q: "What is log₂ 32?",
        options: [
          "16",
          "6",
          "5",
          "2.5"
        ],
        answer: 2,
        why: "2⁵ = 32, so log₂ 32 = 5."
      },
      {
        q: "Simplify lg 50 + lg 2.",
        options: [
          "2",
          "lg 52",
          "100",
          "lg 25"
        ],
        answer: 0,
        why: "lg 50 + lg 2 = lg 100 = 2."
      },
      {
        q: "Solve eˣ = 5.",
        options: [
          "x = 5/e ≈ 1.84",
          "x = lg 5 ≈ 0.70",
          "x = e⁵ ≈ 148",
          "x = ln 5 ≈ 1.61"
        ],
        answer: 3,
        why: "Taking natural logs of both sides gives x = ln 5 ≈ 1.61."
      },
      {
        q: "For y = kaˣ, a graph of ln y against x has gradient:",
        options: [
          "a",
          "ln a",
          "ln k",
          "k"
        ],
        answer: 1,
        why: "ln y = ln k + x ln a, so the gradient is ln a."
      },
      {
        q: "Solve ln x = 3.",
        options: [
          "x = ln 3 ≈ 1.10",
          "x = 3e ≈ 8.15",
          "x = e³ ≈ 20.1",
          "x = 10³ = 1000"
        ],
        answer: 2,
        why: "ln x = 3 means x = e³."
      },
      {
        q: "Write 2 ln 3 + ln 2 − ln 6 as a single logarithm.",
        options: [
          "ln 1",
          "ln 12",
          "ln 9",
          "ln 3"
        ],
        answer: 3,
        why: "2 ln 3 = ln 9, and ln(9 × 2 ÷ 6) = ln 3."
      },
      {
        q: "What is the least whole number n for which 0.8ⁿ < 0.01?",
        options: [
          "21",
          "20",
          "2",
          "46"
        ],
        answer: 0,
        why: "n > ln 0.01 ÷ ln 0.8 ≈ 20.6 (the sign flips because ln 0.8 < 0), so n = 21."
      },
      {
        q: "How are the graphs of y = eˣ and y = ln x related?",
        options: [
          "They are reflections of each other in the x-axis",
          "They are reflections of each other in the line y = x",
          "They are reflections of each other in the y-axis",
          "One is the other moved up by 1 unit"
        ],
        answer: 1,
        why: "eˣ and ln x are inverse functions, and inverse graphs reflect in y = x."
      },
      {
        q: "A graph of ln y against ln x is a straight line with gradient 2 and intercept 1.1. Which law fits?",
        options: [
          "y = 1.1x²",
          "y ≈ 3.00e²ˣ",
          "y ≈ 3.00x²",
          "y = 2x¹·¹"
        ],
        answer: 2,
        why: "ln y = 2 ln x + 1.1 gives y = e¹·¹x² ≈ 3.00x²."
      },
      {
        q: "Solve ln(x + 3) − ln x = ln 4.",
        options: [
          "x = ¾",
          "x = 4",
          "x = −1",
          "x = 1"
        ],
        answer: 3,
        why: "(x + 3)/x = 4 gives x + 3 = 4x, so x = 1."
      }
    ],
    written: {
      prompt: "(a) Solve 5²ˣ − 3(5ˣ) − 10 = 0. (b) The value of a car is V = 900 000e^(−0.15t) rupees, t years after it was bought. Find its value after 4 years, and find how long it takes for the value to halve.",
      outline: "(a) Let u = 5ˣ: u² − 3u − 10 = 0, (u − 5)(u + 2) = 0, u = 5 or u = −2. 5ˣ = −2 is impossible, so x = 1. (b) V = 900 000e^(−0.6) ≈ Rs 494 000. Halving: e^(−0.15t) = 0.5, −0.15t = ln 0.5, t = ln 2 ÷ 0.15 ≈ 4.62 years. Logs taken correctly and the negative root rejected with a reason."
    },
    cards: [
      [
        "logₐ b = c means…",
        "aᶜ = b."
      ],
      [
        "log xⁿ = ?",
        "n log x."
      ],
      [
        "Can eˣ ever be negative?",
        "No, eˣ > 0 for every x."
      ],
      [
        "To test y = kxⁿ, plot…",
        "ln y against ln x: gradient n, intercept ln k."
      ],
      [
        "Domain of y = ln x?",
        "x > 0; the y-axis is an asymptote."
      ],
      [
        "e^(ln x) = ?",
        "x (for x > 0)."
      ],
      [
        "Change of base formula?",
        "logₐ b = ln b ÷ ln a."
      ],
      [
        "Why does n ln 0.8 < ln 0.01 become n > …?",
        "ln 0.8 is negative, so dividing by it flips the inequality."
      ]
    ],
    practice: [
      {
        prompt: "(a) Solve 4ˣ = 9, giving x to 3 significant figures. (b) Solve log₂(x + 5) = 3 + log₂ x.",
        outline: "(a) x ln 4 = ln 9 (1), x = 2.1972 ÷ 1.3863 = 1.58 (1). (b) log₂(x + 5) − log₂ x = 3, so log₂((x + 5)/x) = 3 (1), (x + 5)/x = 8 (1), x + 5 = 8x, x = 5/7 (1). Check: x > 0 so valid."
      },
      {
        prompt: "The number N of bacteria in a culture t hours after the start is modelled by N = Aeᵏᵗ. When t = 2, N = 1000 and when t = 6, N = 4000. (a) Show that a graph of ln N against t is a straight line and state its gradient and intercept. (b) Find the exact value of k and the value of A. (c) Find the time, to 3 significant figures, when N first reaches 20 000.",
        outline: "(a) ln N = ln A + kt (1): straight line with gradient k and intercept ln A (1). (b) Dividing: e⁴ᵏ = 4 (1), so k = ¼ ln 4 = ½ ln 2 (1) ≈ 0.347. A = 1000 ÷ e²ᵏ = 1000 ÷ e^(ln 2) = 500 (1). (c) 500eᵏᵗ = 20 000, so eᵏᵗ = 40 (1), t = ln 40 ÷ k = 3.689 ÷ 0.3466 = 10.6 hours (1)."
      }
    ]
  },
  {
    id: "trig-a2",
    grade: 13,
    title: "Further trigonometry: compound and double angles",
    summary: "Using sec, cosec and cot, the compound and double angle formulae, and the R form to prove identities and solve equations.",
    sections: [
      {
        title: "Reciprocal functions and identities",
        body: "Three new functions are the reciprocals of the familiar ones:\n\n- **sec θ = 1/cos θ**\n- **cosec θ = 1/sin θ**\n- **cot θ = 1/tan θ = cos θ/sin θ**\n\nSo sec 60° = 1 ÷ 0.5 = 2.\n\nDividing sin²θ + cos²θ = 1 by cos²θ and by sin²θ gives two new identities:\n\n- **1 + tan²θ = sec²θ**\n- **1 + cot²θ = cosec²θ**\n\n**Worked example:** solve 2tan²θ + sec θ = 1 for 0° ≤ θ ≤ 360°.\n\nReplace tan²θ by sec²θ − 1: 2sec²θ + sec θ − 3 = 0, so (2sec θ + 3)(sec θ − 1) = 0.\n\n- sec θ = 1 gives cos θ = 1, so θ = 0° or 360°.\n- sec θ = −3/2 gives cos θ = −2/3, so θ ≈ 131.8° or 228.2°.\n\nThe method is always the same: use an identity so the equation has **one** trigonometric function, then solve it as a quadratic."
      },
      {
        title: "Compound and double angle formulae",
        body: "**Compound angles:**\n- sin(A ± B) = sin A cos B ± cos A sin B\n- cos(A ± B) = cos A cos B ∓ sin A sin B\n- tan(A ± B) = (tan A ± tan B) ÷ (1 ∓ tan A tan B)\n\nExample: sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = **(√6 + √2)/4**.\n\n**Double angles** (put B = A):\n- **sin 2A = 2 sin A cos A**\n- **cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A**\n- **tan 2A = 2tan A ÷ (1 − tan²A)**\n\nIf sin A = 3/5 and A is acute, then cos A = 4/5 and sin 2A = 2 × 3/5 × 4/5 = **24/25**.\n\n**Worked example:** solve cos 2x + 3 sin x = 2 for 0° ≤ x ≤ 360°.\n\nUse cos 2x = 1 − 2sin²x: 2sin²x − 3 sin x + 1 = 0, so (2 sin x − 1)(sin x − 1) = 0. sin x = ½ or 1, so **x = 30°, 90°, 150°**."
      },
      {
        title: "The R form",
        body: "An expression a cos θ + b sin θ can be written as a single wave:\n\n**a cos θ + b sin θ = R cos(θ − α)**, where **R = √(a² + b²)** and **tan α = b/a**.\n\n(Similar forms R sin(θ ± α) and R cos(θ + α) work in the same way; expand and compare coefficients.)\n\n**Worked example:** 3 cos θ + 4 sin θ.\n\n- R = √(9 + 16) = 5\n- R cos α = 3 and R sin α = 4, so tan α = 4/3 and α ≈ 53.13°\n\nSo 3 cos θ + 4 sin θ = **5 cos(θ − 53.13°)**.\n\n**Uses:**\n- The **maximum value is R = 5**, when θ − α = 0°, i.e. θ = 53.13°. The minimum is −5.\n- Solving 3 cos θ + 4 sin θ = 2.5: cos(θ − 53.13°) = 0.5, so θ − 53.13° = 60° or 300°, giving θ ≈ 113.1° or 353.1°.\n\nThis is how engineers combine two waves of the same frequency into one."
      },
      {
        title: "Proving identities and working in radians",
        body: "**Proving an identity** (symbol ≡) means showing that one side can be turned into the other for every value of the angle. Good habits:\n- Start from the **more complicated side** and work towards the simpler one.\n- Rewrite sec, cosec and cot in terms of sin and cos.\n- Use a double angle formula to change 2θ into θ, choosing the form of cos 2θ that cancels best (1 − cos 2θ = 2 sin²θ and 1 + cos 2θ = 2 cos²θ).\n- Never treat it as an equation: do not \"do the same to both sides\".\n\n**Example:** prove (1 − cos 2θ)/sin 2θ ≡ tan θ.\nLHS = 2 sin²θ ÷ (2 sin θ cos θ) = sin θ ÷ cos θ = tan θ = RHS.\n\n**Radians:** π radians = 180°. Exact values in radians: sin(π/6) = ½, cos(π/3) = ½, tan(π/4) = 1, sin(π/2) = 1. When the interval is given as 0 ≤ x ≤ 2π (or contains π), answers must be in radians; set your calculator accordingly.\n\n**Squares in terms of double angles** (needed for integration later):\n- **cos²A = ½(1 + cos 2A)**\n- **sin²A = ½(1 − cos 2A)**"
      },
      {
        title: "Worked examples",
        body: "**Example 1: an exact value.** Find tan 15° exactly.\n\ntan(45° − 30°) = (tan 45° − tan 30°) ÷ (1 + tan 45° tan 30°) = (1 − 1/√3) ÷ (1 + 1/√3).\nMultiply top and bottom by √3: (√3 − 1)/(√3 + 1). Rationalise: (√3 − 1)²/(3 − 1) = (4 − 2√3)/2 = **2 − √3**.\n\n**Example 2: an equation in radians.** Solve sin 2x = cos x for 0 ≤ x ≤ 2π.\n\n1. 2 sin x cos x − cos x = 0, so **cos x (2 sin x − 1) = 0** (factorise; do not divide by cos x).\n2. cos x = 0 gives x = π/2 or 3π/2.\n3. sin x = ½ gives x = π/6 or 5π/6.\n4. Answer: **x = π/6, π/2, 5π/6, 3π/2**.\n\n**Example 3: the R sin form.** Solve √3 sin θ + cos θ = 1 for 0° ≤ θ ≤ 360°.\n\n1. Write √3 sin θ + cos θ = R sin(θ + α) = R sin θ cos α + R cos θ sin α.\n2. R cos α = √3 and R sin α = 1, so R = √(3 + 1) = 2 and tan α = 1/√3, α = 30°.\n3. 2 sin(θ + 30°) = 1, so sin(θ + 30°) = ½, with 30° ≤ θ + 30° ≤ 390°.\n4. θ + 30° = 30°, 150° or 390°, so **θ = 0°, 120° or 360°**.\n5. Check θ = 120°: √3(√3/2) + (−½) = 1.5 − 0.5 = 1 ✓.\n\n**Example 4: a triple angle.** Show that cos 3θ ≡ 4 cos³θ − 3 cos θ.\n\ncos 3θ = cos(2θ + θ) = cos 2θ cos θ − sin 2θ sin θ = (2cos²θ − 1)cos θ − 2 sin²θ cos θ\n= 2cos³θ − cos θ − 2(1 − cos²θ)cos θ = **4cos³θ − 3cos θ**."
      },
      {
        title: "Common mistakes",
        body: "- **sin(A + B) is not sin A + sin B.** Always use the compound angle formula. Similarly sin 2A is not 2 sin A.\n- **Sign slips:** cos(A + B) has a **minus** sign in the middle and cos(A − B) has a plus.\n- **Dividing by sin x or cos x** in an equation loses the solutions where that factor is zero. Factorise instead.\n- **Not changing the interval** for 2x or θ − α. If 0° ≤ x ≤ 360°, then 0° ≤ 2x ≤ 720°, so look for twice as many solutions.\n- **Wrong mode:** answers in degrees when the interval is in radians, or the calculator in degrees during calculus.\n- **Choosing α in the wrong quadrant** for the R form. With R cos α and R sin α both positive, α is acute; work out tan α from those two equations, not from memory."
      },
      {
        title: "Exam tips",
        body: "- Write the formula you are using before substituting; it earns method marks even if an arithmetic slip follows.\n- In \"hence\" questions, use the result you have just shown. A different method may score nothing.\n- Give answers to the accuracy asked (often 1 decimal place in degrees or 3 significant figures in radians), and list **all** solutions in the interval.\n- For maximum and minimum questions, remember that R cos(θ − α) lies between −R and R; then work out what the whole expression does (a reciprocal turns a maximum into a minimum)."
      }
    ],
    facts: [
      {
        name: "Reciprocal identities",
        note: "1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ."
      },
      {
        name: "Compound angles",
        note: "sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B."
      },
      {
        name: "Double angles",
        note: "sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan 2A = 2tan A/(1 − tan²A)."
      },
      {
        name: "R form",
        note: "a cos θ + b sin θ = R cos(θ − α), R = √(a² + b²), tan α = b/a. Maximum R, minimum −R."
      },
      {
        name: "Radians",
        note: "π radians = 180°; use radians whenever the interval is given in terms of π and in all calculus."
      },
      {
        name: "Squares from double angles",
        note: "cos²A = ½(1 + cos 2A) and sin²A = ½(1 − cos 2A)."
      },
      {
        name: "Proving identities",
        note: "Work from one side to the other, never across the ≡ sign as if it were an equation."
      }
    ],
    quiz: [
      {
        q: "What is sec 60°?",
        options: [
          "½",
          "2",
          "√3",
          "2/√3"
        ],
        answer: 1,
        why: "sec 60° = 1/cos 60° = 1 ÷ 0.5 = 2."
      },
      {
        q: "cos(A + B) equals:",
        options: [
          "cos A cos B − sin A sin B",
          "cos A cos B + sin A sin B",
          "sin A cos B + cos A sin B",
          "cos A + cos B"
        ],
        answer: 0,
        why: "The cosine formula has a minus sign for A + B."
      },
      {
        q: "If sin A = 3/5 and A is acute, what is sin 2A?",
        options: [
          "6/5",
          "12/25",
          "7/25",
          "24/25"
        ],
        answer: 3,
        why: "cos A = 4/5, so sin 2A = 2 × 3/5 × 4/5 = 24/25."
      },
      {
        q: "What is the maximum value of 5 sin θ + 12 cos θ?",
        options: [
          "17",
          "12",
          "13",
          "7"
        ],
        answer: 2,
        why: "R = √(25 + 144) = 13, and the maximum of R sin(θ + α) is R."
      },
      {
        q: "What is the exact value of tan 15°?",
        options: [
          "2 − √3",
          "2 + √3",
          "√3 − 1",
          "(√6 − √2)/4"
        ],
        answer: 0,
        why: "tan(45° − 30°) = (√3 − 1)/(√3 + 1) = 2 − √3; (√6 − √2)/4 is sin 15°."
      },
      {
        q: "Which expression is equal to cos²x?",
        options: [
          "½(1 − cos 2x)",
          "½(1 + cos 2x)",
          "2 cos 2x − 1",
          "1 + 2 cos 2x"
        ],
        answer: 1,
        why: "cos 2x = 2cos²x − 1, so cos²x = ½(1 + cos 2x)."
      },
      {
        q: "How many solutions does sin 2x = cos x have for 0 ≤ x ≤ 2π?",
        options: [
          "2",
          "3",
          "4",
          "6"
        ],
        answer: 2,
        why: "cos x(2 sin x − 1) = 0 gives x = π/6, π/2, 5π/6 and 3π/2."
      },
      {
        q: "What is the least value of 7 − 3 cos θ − 4 sin θ?",
        options: [
          "12",
          "−5",
          "7",
          "2"
        ],
        answer: 3,
        why: "3 cos θ + 4 sin θ has greatest value 5, so the least value of the expression is 7 − 5 = 2."
      },
      {
        q: "Which identity is correct?",
        options: [
          "1 + cot²θ = cosec²θ",
          "1 + tan²θ = cosec²θ",
          "sec²θ + tan²θ = 1",
          "cot²θ − 1 = cosec²θ"
        ],
        answer: 0,
        why: "Dividing sin²θ + cos²θ = 1 by sin²θ gives 1 + cot²θ = cosec²θ."
      },
      {
        q: "Express √3 sin θ + cos θ in the form R sin(θ + α).",
        options: [
          "2 sin(θ + 60°)",
          "2 sin(θ + 30°)",
          "4 sin(θ + 30°)",
          "√3 sin(θ + 45°)"
        ],
        answer: 1,
        why: "R cos α = √3 and R sin α = 1 give R = 2 and tan α = 1/√3, so α = 30°."
      }
    ],
    written: {
      prompt: "(a) Express 3 cos θ + 4 sin θ in the form R cos(θ − α), where R > 0 and 0° < α < 90°. (b) Hence solve 3 cos θ + 4 sin θ = 2.5 for 0° ≤ θ ≤ 360°. (c) State the greatest value of 3 cos θ + 4 sin θ and the value of θ at which it occurs.",
      outline: "(a) R = √(3² + 4²) = 5; tan α = 4/3, α = 53.13°; so 5 cos(θ − 53.13°). (b) cos(θ − 53.13°) = 0.5; θ − 53.13° = 60° or 300° (equivalently −60°); θ = 113.1° or 353.1°. (c) Greatest value 5, when θ = 53.1°. Both solutions found in the range; working for R and α shown."
    },
    cards: [
      [
        "sec θ = ?",
        "1/cos θ."
      ],
      [
        "Identity linking tan and sec?",
        "1 + tan²θ = sec²θ."
      ],
      [
        "Three forms of cos 2A?",
        "cos²A − sin²A, 2cos²A − 1, 1 − 2sin²A."
      ],
      [
        "R for a cos θ + b sin θ?",
        "R = √(a² + b²)."
      ],
      [
        "sin(A + B) = ?",
        "sin A cos B + cos A sin B."
      ],
      [
        "tan 2A = ?",
        "2 tan A ÷ (1 − tan²A)."
      ],
      [
        "Why not divide an equation by cos x?",
        "You lose the solutions where cos x = 0; factorise instead."
      ],
      [
        "sin²A in terms of cos 2A?",
        "½(1 − cos 2A)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Prove the identity sin 2θ ÷ (1 + cos 2θ) ≡ tan θ. (b) Hence solve sin 2θ ÷ (1 + cos 2θ) = 3 for 0° ≤ θ ≤ 360°.",
        outline: "(a) sin 2θ = 2 sin θ cos θ (1) and 1 + cos 2θ = 2cos²θ (1); the ratio is sin θ/cos θ = tan θ (1). (b) tan θ = 3 (1), θ = 71.6° or 251.6° (1 each)."
      },
      {
        prompt: "(a) Show that cos 3θ ≡ 4cos³θ − 3cos θ. (b) Hence solve 4cos³θ − 3cos θ = 0.5 for 0 ≤ θ ≤ π, giving exact answers in radians.",
        outline: "(a) cos(2θ + θ) = cos 2θ cos θ − sin 2θ sin θ (1); substitute 2cos²θ − 1 and 2 sin θ cos θ (1); replace sin²θ by 1 − cos²θ and simplify to 4cos³θ − 3cos θ (1). (b) cos 3θ = ½ with 0 ≤ 3θ ≤ 3π (1); 3θ = π/3, 5π/3, 7π/3 (1); θ = π/9, 5π/9, 7π/9 (1 for all three, none extra)."
      }
    ]
  },
  {
    id: "sequences-series",
    grade: 13,
    title: "Sequences and series",
    summary: "Arithmetic and geometric progressions, their sums, and sums to infinity.",
    sections: [
      {
        title: "Arithmetic progressions",
        body: "An **arithmetic progression (AP)** adds a **common difference d** each time: 3, 7, 11, 15, ...\n\n- nth term: **uₙ = a + (n − 1)d**\n- Sum of n terms: **Sₙ = n/2 [2a + (n − 1)d]**\n\nFor 3, 7, 11, ...: the 20th term is 3 + 19 × 4 = **79**; the sum of 20 terms is 10 × (6 + 76) = **820**.\n\n**Another form of the sum:** if you know the last term l, **Sₙ = n/2 (a + l)**. For example, the sum of the whole numbers 1 to 100 is 100/2 × (1 + 100) = **5050**.\n\n**Finding a and d from two facts:** write each fact as an equation in a and d, then solve them simultaneously. Questions often give one term and one sum, or two terms.\n\n**Sigma notation:** Σ (from r = 1 to n) of uᵣ means u₁ + u₂ + … + uₙ. For example Σ (r = 1 to 20) of (4r − 1) is the AP 3, 7, 11, …, 79, whose sum is 10 × (3 + 79) = 820."
      },
      {
        title: "Geometric progressions",
        body: "A **geometric progression (GP)** multiplies by a **common ratio r**: 2, 6, 18, 54, ...\n\n- nth term: **uₙ = arⁿ⁻¹**\n- Sum of n terms: **Sₙ = a(1 − rⁿ) ÷ (1 − r)**\n- **Sum to infinity** (only if |r| < 1): **S∞ = a ÷ (1 − r)**\n\n8, 4, 2, 1, ...: r = ½, S∞ = 8 ÷ ½ = **16**.\n\nGPs model compound interest and depreciation: a car worth Rs 800,000 losing 15% a year is worth 800,000 × 0.85ⁿ after n years.\n\n**Another form:** when r > 1 it is easier to use **Sₙ = a(rⁿ − 1) ÷ (r − 1)**; it is the same formula with top and bottom multiplied by −1.\n\n**Why |r| < 1 matters:** if |r| < 1, then rⁿ → 0 as n grows, so Sₙ = a(1 − rⁿ)/(1 − r) gets closer and closer to a/(1 − r). If |r| ≥ 1 the terms do not shrink and the sum has no limit: the series **diverges**.\n\n**Finding the number of terms:** if a problem asks when a GP first passes a value, set up an inequality such as arⁿ⁻¹ > k and solve it with logarithms. Remember that the inequality reverses if you divide by the log of a number less than 1."
      },
      {
        title: "The binomial series",
        body: "For **any rational n** (fractions and negatives included):\n\n**(1 + x)ⁿ = 1 + nx + n(n − 1)/2! x² + n(n − 1)(n − 2)/3! x³ + …**\n\n- If n is a positive whole number, the series stops (it is the ordinary binomial expansion).\n- Otherwise it goes on for ever and is **valid only for |x| < 1**.\n- For (1 + bx)ⁿ, replace x by bx; it is valid for **|bx| < 1**, that is |x| < 1/|b|.\n- For (a + x)ⁿ, take aⁿ outside first: (a + x)ⁿ = aⁿ(1 + x/a)ⁿ, valid for |x| < |a|.\n\n**Example:** (1 + x)⁻¹ = 1 + (−1)x + (−1)(−2)/2 x² + … = **1 − x + x² − x³ + …**, which is the GP with first term 1 and ratio −x, so it matches the sum to infinity 1/(1 + x).\n\n**Uses:** finding approximations (for example √4.04), and expanding partial fractions term by term."
      },
      {
        title: "Worked examples",
        body: "**Example 1: an AP from two facts.** The 5th term of an AP is 17 and the sum of the first 10 terms is 185. Find a and d.\n\n1. a + 4d = 17.\n2. S₁₀ = 5(2a + 9d) = 185, so 2a + 9d = 37.\n3. Double the first equation: 2a + 8d = 34. Subtract: **d = 3**, then **a = 5**.\n\n**Example 2: a GP with a sum to infinity.** A GP has second term 12 and sum to infinity 64. Find the possible values of a and r.\n\n1. ar = 12 and a/(1 − r) = 64, so a = 64(1 − r).\n2. Substitute: 64r(1 − r) = 12, so 64r² − 64r + 12 = 0, that is 16r² − 16r + 3 = 0.\n3. (4r − 1)(4r − 3) = 0, so r = ¼ or r = ¾. Both have |r| < 1, so both are allowed.\n4. **r = ¼, a = 48** or **r = ¾, a = 16**.\n\n**Example 3: a binomial expansion.** Expand (1 − 2x)^(−½) up to the term in x² and state the values of x for which it is valid.\n\n1. Use n = −½ and replace x by −2x.\n2. Terms: 1 + (−½)(−2x) + [(−½)(−3/2) ÷ 2](−2x)².\n3. = 1 + x + (3/8)(4x²) = **1 + x + (3/2)x²**.\n4. Valid for |−2x| < 1, so **|x| < ½**.\n\n**Example 4: an approximation.** Expand √(4 + x) up to x², and use it to estimate √4.04.\n\n1. √(4 + x) = 2(1 + x/4)^½.\n2. (1 + x/4)^½ = 1 + ½(x/4) + [(½)(−½) ÷ 2](x/4)² = 1 + x/8 − x²/128.\n3. Multiply by 2: **2 + x/4 − x²/64**, valid for |x| < 4.\n4. Put x = 0.04: 2 + 0.01 − 0.000025 = **2.009975**. (The true value is 2.0099751…)"
      },
      {
        title: "Common mistakes",
        body: "- **Using n instead of n − 1** in the nth term: the 10th term is a + 9d, not a + 10d.\n- **Using S∞ when |r| ≥ 1.** Always check the ratio first; some questions reject one of two answers for this reason.\n- **Forgetting to raise the whole term** in a binomial expansion: with x replaced by −2x, the x² term uses (−2x)² = 4x², not −2x².\n- **Not taking out the constant** in (a + x)ⁿ. √(4 + x) is 2(1 + x/4)^½, not (1 + 4x)^½ or 4^½(1 + x)^½.\n- **Leaving out the validity condition.** For a non-integer or negative power, always state |bx| < 1.\n- **Sign slips with negative and fractional n:** write n, n − 1 and n − 2 down first, for example −½, −3/2, −5/2."
      },
      {
        title: "Exam tips",
        body: "- Write the general formula before substituting; it shows the examiner your method.\n- In money questions, decide carefully whether the first term is the starting amount or the amount after one year, and say which year you mean.\n- When a question says \"hence\", use the expansion you have just found; multiplying two short series is usually quicker than a new expansion.\n- Check an approximation with your calculator; if the two disagree badly, look for an error in the expansion."
      }
    ],
    facts: [
      {
        name: "AP nth term",
        note: "a + (n − 1)d."
      },
      {
        name: "GP nth term",
        note: "arⁿ⁻¹."
      },
      {
        name: "Sum to infinity",
        note: "a/(1 − r), only when |r| < 1."
      },
      {
        name: "AP sum with last term",
        note: "Sₙ = n/2 (a + l), where l is the last term."
      },
      {
        name: "Binomial series",
        note: "(1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + …, for any rational n."
      },
      {
        name: "Validity of the binomial series",
        note: "(1 + bx)ⁿ with n not a positive integer is valid for |bx| < 1; (a + x)ⁿ = aⁿ(1 + x/a)ⁿ is valid for |x| < |a|."
      }
    ],
    quiz: [
      {
        q: "10th term of 5, 8, 11, ...",
        options: [
          "32",
          "35",
          "29",
          "38"
        ],
        answer: 0,
        why: "5 + 9 × 3 = 32."
      },
      {
        q: "Common ratio of 81, 27, 9, ...",
        options: [
          "3",
          "1/3",
          "−3",
          "54"
        ],
        answer: 1,
        why: "27 ÷ 81 = 1/3."
      },
      {
        q: "S∞ of 6, 3, 1.5, ...",
        options: [
          "9",
          "12",
          "10.5",
          "Infinite"
        ],
        answer: 1,
        why: "6 ÷ (1 − ½) = 12."
      },
      {
        q: "A GP has a sum to infinity when:",
        options: [
          "r > 1",
          "|r| < 1",
          "r = 1",
          "always"
        ],
        answer: 1,
        why: "Terms must shrink."
      },
      {
        q: "The 5th term of an AP is 17 and the sum of its first 10 terms is 185. What is the common difference?",
        options: [
          "4",
          "2",
          "3",
          "5"
        ],
        answer: 2,
        why: "a + 4d = 17 and 2a + 9d = 37 give d = 3 (and a = 5)."
      },
      {
        q: "What is 3 + 6 + 9 + … + 198?",
        options: [
          "6534",
          "6732",
          "13 266",
          "6633"
        ],
        answer: 3,
        why: "There are 66 terms, so the sum is 66/2 × (3 + 198) = 33 × 201 = 6633."
      },
      {
        q: "The first three terms of the expansion of (1 + x)⁻¹ are:",
        options: [
          "1 − x + x²",
          "1 + x + x²",
          "1 − x − x²",
          "1 + x − x²"
        ],
        answer: 0,
        why: "n = −1 gives 1 + (−1)x + (−1)(−2)x²/2 = 1 − x + x²."
      },
      {
        q: "For which values of x is the expansion of (1 − 2x)^(−½) valid?",
        options: [
          "|x| < 2",
          "|x| < ½",
          "|x| < 1",
          "All values of x"
        ],
        answer: 1,
        why: "It needs |−2x| < 1, so |x| < ½."
      },
      {
        q: "What is the sum to infinity of Σ (r = 1 to ∞) of 5(0.2)ʳ?",
        options: [
          "6.25",
          "5",
          "1.25",
          "1"
        ],
        answer: 2,
        why: "The first term is 5 × 0.2 = 1 and r = 0.2, so S∞ = 1 ÷ 0.8 = 1.25."
      },
      {
        q: "What is the coefficient of x² in the expansion of √(4 + x)?",
        options: [
          "1/64",
          "−1/8",
          "−1/128",
          "−1/64"
        ],
        answer: 3,
        why: "√(4 + x) = 2(1 + x/4)^½ = 2 + x/4 − x²/64 + …"
      }
    ],
    written: {
      prompt: "Rs 50,000 is invested at 4% compound interest per year. Write the value after n years as a GP, find the value after 10 years, and the first year in which the value exceeds Rs 75,000.",
      outline: "Value = 50,000 × 1.04ⁿ. After 10 years ≈ Rs 74,012. Solve 1.04ⁿ > 1.5 → n > ln1.5/ln1.04 ≈ 10.34, so year 11."
    },
    cards: [
      [
        "Sum of an AP",
        "Sₙ = n/2 [2a + (n − 1)d]"
      ],
      [
        "Sum of a GP",
        "Sₙ = a(1 − rⁿ)/(1 − r)"
      ],
      [
        "When does a GP converge?",
        "When |r| < 1."
      ],
      [
        "Binomial series (1 + x)ⁿ, first three terms?",
        "1 + nx + n(n − 1)x²/2."
      ],
      [
        "When is (1 + bx)ⁿ valid (n not a positive integer)?",
        "When |bx| < 1."
      ],
      [
        "How do you expand (a + x)ⁿ?",
        "Write it as aⁿ(1 + x/a)ⁿ first."
      ],
      [
        "Sum of an AP using the last term?",
        "Sₙ = n/2 (a + l)."
      ]
    ],
    practice: [
      {
        prompt: "A geometric progression has second term 12 and sum to infinity 64. Find the two possible values of the common ratio and the first term in each case. Explain why both are allowed.",
        outline: "ar = 12 and a/(1 − r) = 64 (1). Eliminate a: 64r(1 − r) = 12 (1), 16r² − 16r + 3 = 0 (1), (4r − 1)(4r − 3) = 0, r = ¼ or ¾ (1). a = 48 or 16 (1). Both have |r| < 1, so a sum to infinity exists in each case (1)."
      },
      {
        prompt: "(a) Expand (1 − 2x)^(−½) in ascending powers of x up to the term in x², and state the set of values of x for which the expansion is valid. (b) Hence find the expansion of (1 + 3x)/√(1 − 2x) up to the term in x². (c) Use x = 0.01 in your answer to (b) to estimate 1.03/√0.98, and compare with your calculator.",
        outline: "(a) 1 + x + (3/2)x² (1 for 1 + x, 1 for the x² term); valid for |x| < ½ (1). (b) (1 + 3x)(1 + x + 1.5x²) (1) = 1 + 4x + 4.5x² (1, ignoring the x³ term). (c) 1 + 0.04 + 0.00045 = 1.04045 (1); calculator gives 1.040457…, so very close (1)."
      }
    ]
  },
  {
    id: "differentiation-a2",
    grade: 13,
    title: "Further differentiation",
    summary: "Differentiating exponentials, logarithms and trigonometric functions, with the chain, product and quotient rules, and implicit and parametric curves.",
    sections: [
      {
        title: "Standard results and the three rules",
        body: "**Standard derivatives:**\n\n| y | dy/dx |\n|---|---|\n| eᵏˣ | keᵏˣ |\n| ln x | 1/x |\n| sin kx | k cos kx |\n| cos kx | −k sin kx |\n| tan x | sec²x |\n\n(Angles must be in **radians**.)\n\n**Chain rule** (a function of a function): dy/dx = dy/du × du/dx.\n- d/dx ln(2x + 1) = **2/(2x + 1)**\n- d/dx sin(x²) = **2x cos(x²)**\n\n**Product rule:** for y = uv, **dy/dx = u dv/dx + v du/dx**.\n- d/dx (x²e³ˣ) = x² × 3e³ˣ + e³ˣ × 2x = **xe³ˣ(3x + 2)**\n\n**Quotient rule:** for y = u/v, **dy/dx = (v du/dx − u dv/dx) ÷ v²**.\n- d/dx (sin x / x) = (x cos x − sin x) ÷ x²\n\nAfter differentiating, factorise: it makes solving dy/dx = 0 much easier."
      },
      {
        title: "Implicit and parametric differentiation",
        body: "**Implicit differentiation** is used when y is mixed in with x. Differentiate every term with respect to x, remembering that **d/dx (f(y)) = f′(y) × dy/dx**, then make dy/dx the subject.\n\n**Example:** the circle x² + y² = 25.\n\n2x + 2y dy/dx = 0 → **dy/dx = −x/y**. At (3, 4) the gradient is −3/4.\n\nFor a product like xy, use the product rule: d/dx (xy) = x dy/dx + y.\n\n**Parametric differentiation** is used when x and y are both given in terms of a parameter t:\n\n**dy/dx = (dy/dt) ÷ (dx/dt)**\n\n**Example:** x = t², y = 2t. dx/dt = 2t and dy/dt = 2, so dy/dx = 2 ÷ 2t = **1/t**. At t = 2 the gradient is ½ and the point is (4, 4).\n\n**Tangents and normals:** find the gradient m at the point, then use y − y₁ = m(x − x₁). The normal has gradient −1/m."
      },
      {
        title: "Stationary points",
        body: "At a **stationary point**, dy/dx = 0. To decide its nature, find d²y/dx²:\n\n- d²y/dx² < 0: **maximum**\n- d²y/dx² > 0: **minimum**\n- d²y/dx² = 0: test the gradient on each side\n\n**Worked example:** y = xe⁻ˣ.\n\nProduct rule: dy/dx = e⁻ˣ − xe⁻ˣ = **e⁻ˣ(1 − x)**.\n\nSince e⁻ˣ is never zero, dy/dx = 0 only when x = 1. Then y = e⁻¹ ≈ 0.368.\n\nSecond derivative: d²y/dx² = −e⁻ˣ(1 − x) − e⁻ˣ = **e⁻ˣ(x − 2)**. At x = 1 this is −e⁻¹ < 0, so the point **(1, 1/e) is a maximum**.\n\n**Rates of change:** if the radius of a circular oil spill grows at 0.5 m/s, the area grows at dA/dt = dA/dr × dr/dt = 2πr × 0.5. When r = 10 m, dA/dt = 10π ≈ 31.4 m²/s."
      },
      {
        title: "More standard results",
        body: "**Exponentials with other bases:** aˣ = e^(x ln a), so by the chain rule **d/dx (aˣ) = aˣ ln a**. For example d/dx (2ˣ) = 2ˣ ln 2, which is 8 ln 2 ≈ 5.55 at x = 3.\n\n**Inverse tangent:** **d/dx (tan⁻¹ x) = 1/(1 + x²)**. With the chain rule, d/dx tan⁻¹(2x) = 2/(1 + 4x²).\n\n**Reciprocal functions** (derive them with the quotient or chain rule):\n- d/dx (sec x) = sec x tan x\n- d/dx (cosec x) = −cosec x cot x\n- d/dx (cot x) = −cosec²x\n\n**Logs of products:** before differentiating something like ln(x²(2x + 1)), use the log laws to split it: 2 ln x + ln(2x + 1), whose derivative is 2/x + 2/(2x + 1). This is much quicker than the chain rule on the whole thing.\n\n**Connected rates of change:** use dy/dt = dy/dx × dx/dt. Write down the rate you are given, the rate you want and a formula linking the two variables."
      },
      {
        title: "Worked examples",
        body: "**Example 1: quotient rule and a stationary point.** Find the stationary point of y = (ln x)/x.\n\n1. u = ln x, v = x, so du/dx = 1/x and dv/dx = 1.\n2. dy/dx = (x × 1/x − ln x × 1) ÷ x² = **(1 − ln x)/x²**.\n3. dy/dx = 0 when ln x = 1, so **x = e** and y = 1/e. The point is **(e, 1/e)**.\n4. For x a little less than e the gradient is positive, and a little more than e it is negative, so it is a **maximum**.\n\n**Example 2: implicit differentiation and a tangent.** The curve x² + xy + y² = 7 passes through (1, 2). Find the equation of the tangent there.\n\n1. Differentiate: 2x + (x dy/dx + y) + 2y dy/dx = 0.\n2. dy/dx (x + 2y) = −(2x + y), so **dy/dx = −(2x + y)/(x + 2y)**.\n3. At (1, 2): dy/dx = −4/5.\n4. Tangent: y − 2 = −⅘(x − 1), which gives **4x + 5y = 14**.\n\n**Example 3: parametric equations.** x = 2 cos t, y = 3 sin t. Find dy/dx and the gradient at t = π/4.\n\n1. dx/dt = −2 sin t and dy/dt = 3 cos t.\n2. dy/dx = 3 cos t ÷ (−2 sin t) = **−(3/2) cot t**.\n3. At t = π/4, cot t = 1, so the gradient is **−3/2**, at the point (√2, 3√2/2).\n\n**Example 4: connected rates.** Water is poured into a cone-shaped funnel so that the volume is V = (π/12)h³ cm³ when the depth is h cm. Water enters at 6 cm³ s⁻¹. Find dh/dt when h = 4 cm.\n\n1. dV/dh = (π/4)h² = 4π when h = 4.\n2. dh/dt = dV/dt ÷ dV/dh = 6 ÷ 4π = **0.477 cm s⁻¹** (3 s.f.)."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting the chain rule** on the inside function: d/dx e^(3x²) = 6x e^(3x²), not e^(3x²).\n- **Getting the quotient rule upside down:** it is (v u′ − u v′)/v², with the minus sign and v first.\n- **Missing dy/dx in implicit work:** d/dx (y²) = 2y dy/dx, and xy needs the product rule.\n- **Dividing the wrong way in parametric work:** dy/dx = (dy/dt) ÷ (dx/dt), not the other way round.\n- **Using degrees.** All these results need radians.\n- **Cancelling a factor that could be zero** when solving dy/dx = 0. Factorise and set each factor to zero instead; but remember eˣ is never zero."
      },
      {
        title: "Exam tips",
        body: "- Always factorise dy/dx before setting it to zero.\n- For the nature of a stationary point, either the second derivative or a gradient check on each side is accepted; say clearly which you are using and what it shows.\n- For tangents and normals, give the equation in the form asked for (often ax + by + c = 0 with whole numbers).\n- In rates-of-change questions, write the chain rule with the units: cm³ s⁻¹ ÷ cm² gives cm s⁻¹."
      }
    ],
    facts: [
      {
        name: "Standard derivatives",
        note: "eᵏˣ → keᵏˣ; ln x → 1/x; sin kx → k cos kx; cos kx → −k sin kx; tan x → sec²x (radians)."
      },
      {
        name: "Product and quotient rules",
        note: "(uv)′ = uv′ + vu′; (u/v)′ = (vu′ − uv′)/v²."
      },
      {
        name: "Chain rule",
        note: "dy/dx = dy/du × du/dx."
      },
      {
        name: "Implicit and parametric",
        note: "d/dx f(y) = f′(y) dy/dx. Parametric: dy/dx = (dy/dt)/(dx/dt)."
      },
      {
        name: "Exponentials with other bases",
        note: "d/dx (aˣ) = aˣ ln a."
      },
      {
        name: "Inverse tangent",
        note: "d/dx (tan⁻¹ x) = 1/(1 + x²)."
      },
      {
        name: "Connected rates of change",
        note: "dy/dt = dy/dx × dx/dt."
      }
    ],
    quiz: [
      {
        q: "Differentiate e⁵ˣ.",
        options: [
          "e⁵ˣ",
          "5xe⁵ˣ",
          "5e⁵ˣ",
          "e⁵ˣ/5"
        ],
        answer: 2,
        why: "By the chain rule, d/dx eᵏˣ = keᵏˣ."
      },
      {
        q: "Differentiate ln(3x).",
        options: [
          "1/(3x)",
          "3/x",
          "3 ln x",
          "1/x"
        ],
        answer: 3,
        why: "ln(3x) = ln 3 + ln x, so the derivative is 1/x."
      },
      {
        q: "Differentiate sin(x²).",
        options: [
          "2x cos(x²)",
          "cos(x²)",
          "2x sin(x²)",
          "cos(2x)"
        ],
        answer: 0,
        why: "Chain rule: cos(x²) × 2x."
      },
      {
        q: "For x = 3t, y = t³, what is dy/dx when t = 2?",
        options: [
          "12",
          "4",
          "8",
          "3"
        ],
        answer: 1,
        why: "dy/dx = 3t² ÷ 3 = t² = 4."
      },
      {
        q: "Differentiate 3ˣ.",
        options: [
          "3ˣ ln 3",
          "x × 3ˣ⁻¹",
          "3ˣ",
          "3ˣ ÷ ln 3"
        ],
        answer: 0,
        why: "3ˣ = e^(x ln 3), so its derivative is ln 3 × 3ˣ."
      },
      {
        q: "What is d/dx (tan⁻¹ x)?",
        options: [
          "sec²x",
          "1/(1 + x²)",
          "1/(1 − x²)",
          "−1/(1 + x²)"
        ],
        answer: 1,
        why: "This is a standard result: d/dx tan⁻¹ x = 1/(1 + x²)."
      },
      {
        q: "At what value of x does y = (ln x)/x have a stationary point?",
        options: [
          "x = 1",
          "x = 0",
          "x = e",
          "x = 1/e"
        ],
        answer: 2,
        why: "dy/dx = (1 − ln x)/x² = 0 when ln x = 1, so x = e."
      },
      {
        q: "The curve x² + xy + y² = 7 passes through (1, 2). What is its gradient there?",
        options: [
          "−5/4",
          "4/5",
          "−2",
          "−4/5"
        ],
        answer: 3,
        why: "dy/dx = −(2x + y)/(x + 2y) = −4/5 at (1, 2)."
      },
      {
        q: "Differentiate x² sin x.",
        options: [
          "2x sin x + x² cos x",
          "2x cos x",
          "2x sin x − x² cos x",
          "x² cos x"
        ],
        answer: 0,
        why: "Product rule: u′v + uv′ = 2x sin x + x² cos x."
      },
      {
        q: "For x = 2 cos t and y = 3 sin t, dy/dx equals:",
        options: [
          "−(3/2) tan t",
          "−(3/2) cot t",
          "(3/2) cot t",
          "−(2/3) tan t"
        ],
        answer: 1,
        why: "dy/dx = 3 cos t ÷ (−2 sin t) = −(3/2) cot t."
      }
    ],
    written: {
      prompt: "A curve has equation y = xe⁻ˣ. (a) Find dy/dx and show that the curve has one stationary point. (b) Find its exact coordinates. (c) Find d²y/dx² and decide whether the point is a maximum or a minimum.",
      outline: "(a) Product rule: dy/dx = e⁻ˣ − xe⁻ˣ = e⁻ˣ(1 − x). e⁻ˣ ≠ 0, so the only solution of dy/dx = 0 is x = 1. (b) (1, e⁻¹), i.e. (1, 1/e). (c) d²y/dx² = e⁻ˣ(x − 2); at x = 1 this is −1/e < 0, so it is a maximum. Product rule used correctly and the reason e⁻ˣ ≠ 0 given."
    },
    cards: [
      [
        "d/dx tan x?",
        "sec²x."
      ],
      [
        "Product rule?",
        "d(uv)/dx = u dv/dx + v du/dx."
      ],
      [
        "Parametric gradient?",
        "dy/dx = (dy/dt) ÷ (dx/dt)."
      ],
      [
        "d/dx (y²) with respect to x?",
        "2y dy/dx."
      ],
      [
        "d/dx (aˣ)?",
        "aˣ ln a."
      ],
      [
        "d/dx (tan⁻¹ x)?",
        "1/(1 + x²)."
      ],
      [
        "Quotient rule?",
        "(v du/dx − u dv/dx) ÷ v²."
      ],
      [
        "Gradient of the normal if the tangent's gradient is m?",
        "−1/m."
      ]
    ],
    practice: [
      {
        prompt: "The curve x² + xy + y² = 7 passes through the point (1, 2). (a) Find dy/dx in terms of x and y. (b) Find the equation of the tangent at (1, 2) in the form ax + by = c.",
        outline: "(a) 2x + x dy/dx + y + 2y dy/dx = 0 (1 for product rule, 1 for 2y dy/dx); dy/dx = −(2x + y)/(x + 2y) (1). (b) Gradient −4/5 (1); y − 2 = −⅘(x − 1) (1); 4x + 5y = 14 (1)."
      },
      {
        prompt: "A curve has parametric equations x = 2 cos t, y = 3 sin t, for 0 ≤ t < 2π. (a) Find dy/dx in terms of t. (b) Find the equation of the normal at the point where t = π/4. (c) Find the coordinates of the points where the tangent is parallel to the y-axis.",
        outline: "(a) dx/dt = −2 sin t, dy/dt = 3 cos t (1); dy/dx = −(3/2) cot t (1). (b) At t = π/4: point (√2, 3√2/2) (1), tangent gradient −3/2 so normal gradient 2/3 (1); y − 3√2/2 = (2/3)(x − √2), i.e. 6y = 4x + 5√2 (1). (c) Tangent vertical when dx/dt = 0, sin t = 0 (1), t = 0 or π, points (2, 0) and (−2, 0) (1)."
      }
    ]
  },
  {
    id: "integration-a2",
    grade: 13,
    title: "Further integration",
    summary: "Integrating exponentials, reciprocals and trigonometric functions, and using substitution, integration by parts and partial fractions.",
    sections: [
      {
        title: "Standard integrals",
        body: "Each standard integral reverses a standard derivative (add **+ c** for indefinite integrals):\n\n| f(x) | ∫ f(x) dx |\n|---|---|\n| e^(ax + b) | (1/a)e^(ax + b) |\n| 1/(ax + b) | (1/a) ln|ax + b| |\n| sin(ax + b) | −(1/a) cos(ax + b) |\n| cos(ax + b) | (1/a) sin(ax + b) |\n| sec²(ax + b) | (1/a) tan(ax + b) |\n\nExamples:\n- ∫ e²ˣ dx = **½e²ˣ + c**\n- ∫ 1/(2x + 1) dx = **½ ln|2x + 1| + c**\n- ∫₀^(π/2) cos x dx = sin(π/2) − sin 0 = **1**\n\n**f′(x)/f(x):** when the top is the derivative of the bottom, ∫ f′(x)/f(x) dx = **ln|f(x)| + c**. So ∫ 2x/(x² + 3) dx = ln(x² + 3) + c.\n\n**Using identities:** sin²x and cos²x cannot be integrated directly. Use cos 2x = 1 − 2sin²x: sin²x = ½(1 − cos 2x), so ∫₀^(π/2) sin²x dx = ½[x − ½ sin 2x]₀^(π/2) = **π/4**."
      },
      {
        title: "Substitution and integration by parts",
        body: "**Substitution:** choose u to simplify the integral, replace dx using du/dx, and change the limits.\n\nExample: ∫ 2x(x² + 1)³ dx. Let u = x² + 1, so du = 2x dx:\n∫ u³ du = ¼u⁴ = **¼(x² + 1)⁴ + c**.\n\nFor a definite integral, change the x-limits into u-limits so you never need to go back to x.\n\n**Integration by parts** is for a **product**:\n\n**∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx**\n\nChoose u as the part that gets simpler when differentiated (a power of x), **except** that ln x should always be u.\n\nExample: ∫ xeˣ dx. u = x, dv/dx = eˣ, so du/dx = 1 and v = eˣ:\n∫ xeˣ dx = xeˣ − ∫ eˣ dx = **xeˣ − eˣ + c**.\n\nSo ∫₀¹ xeˣ dx = (e − e) − (0 − 1) = **1**."
      },
      {
        title: "Partial fractions and areas",
        body: "A fraction with a factorised denominator is integrated by splitting it into **partial fractions** first.\n\nExample: (5x + 1)/((x − 1)(x + 2)) = 2/(x − 1) + 3/(x + 2), so\n\n∫ (5x + 1)/((x − 1)(x + 2)) dx = **2 ln|x − 1| + 3 ln|x + 2| + c**.\n\nCombine logs at the end with the log laws: 2 ln 3 − ln 2 = ln(9/2).\n\n**Choosing a method:**\n\n| Integral looks like | Try |\n|---|---|\n| f′(x)/f(x) | ln|f(x)| |\n| a function and its inner derivative | substitution |\n| x × eˣ, x × sin x, x ln x | by parts |\n| fraction with factorised bottom | partial fractions |\n| sin²x, cos²x | double angle identity |\n\n**Area and volume:** the area between y = f(x), the x-axis and x = a to b is ∫ₐᵇ y dx; the volume when it turns through 360° about the x-axis is **π∫ₐᵇ y² dx**.\n\nAlways check an indefinite answer by differentiating it."
      },
      {
        title: "Inverse tangent integrals and the trapezium rule",
        body: "**A new standard integral:** reversing d/dx tan⁻¹(x/a) gives\n\n**∫ 1/(a² + x²) dx = (1/a) tan⁻¹(x/a) + c**\n\nExample: ∫₀² 1/(4 + x²) dx = ½[tan⁻¹(x/2)]₀² = ½ × π/4 = **π/8**.\n\n**The trapezium rule** estimates an integral that cannot be found exactly. Split the interval from a to b into n strips of width **h = (b − a)/n**, and read off the heights y₀, y₁, …, yₙ:\n\n**∫ₐᵇ y dx ≈ ½h [y₀ + yₙ + 2(y₁ + y₂ + … + yₙ₋₁)]**\n\n- More strips give a better estimate.\n- If the curve bends **upwards** (concave up, like y = eˣ), the trapezia sit above the curve and the rule gives an **overestimate**.\n- If it bends **downwards** (like y = ln x or y = √x), it gives an **underestimate**.\n\n**Substitution with limits:** when you change the variable from x to u, change the limits too. For ∫₀¹ x/√(1 + x²) dx, let u = 1 + x², du = 2x dx. The limits become u = 1 and u = 2, so the integral is ∫₁² ½u^(−½) du = [√u]₁² = **√2 − 1**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: by parts with a trig function.** Find ∫₀^(π/2) x sin x dx.\n\n1. u = x, dv/dx = sin x, so du/dx = 1 and v = −cos x.\n2. ∫ x sin x dx = −x cos x + ∫ cos x dx = −x cos x + sin x.\n3. Limits: (−(π/2)(0) + 1) − (0 + 0) = **1**.\n\n**Example 2: partial fractions with limits.** Find the exact value of ∫₂³ 1/(x² − 1) dx.\n\n1. 1/((x − 1)(x + 1)) = ½[1/(x − 1) − 1/(x + 1)].\n2. Integrate: ½[ln(x − 1) − ln(x + 1)] from 2 to 3.\n3. = ½[(ln 2 − ln 4) − (ln 1 − ln 3)] = ½[ln ½ + ln 3] = **½ ln(3/2)**.\n\n**Example 3: a substitution.** Find ∫ x e^(x²) dx.\n\nLet u = x², so du = 2x dx and x dx = ½ du. Then ∫ ½eᵘ du = **½e^(x²) + c**. (Check: differentiating gives x e^(x²).)\n\n**Example 4: the trapezium rule.** Estimate ∫₀¹ e^(x²) dx with 2 strips.\n\n1. h = 0.5. Heights: y₀ = e⁰ = 1, y₁ = e^0.25 = 1.2840, y₂ = e¹ = 2.7183.\n2. Estimate = ½ × 0.5 × [1 + 2.7183 + 2(1.2840)] = 0.25 × 6.2863 = **1.57** (3 s.f.).\n3. The curve bends upwards, so this is an **overestimate**. (More strips bring it down towards the true value, about 1.46.)\n\n**Example 5: a volume of revolution.** The region under y = 1/(x + 1) from x = 0 to x = 1 is turned through 360° about the x-axis. Volume = π∫₀¹ (x + 1)⁻² dx = π[−1/(x + 1)]₀¹ = π(−½ + 1) = **π/2**."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to divide by the inner coefficient:** ∫ e³ˣ dx = ⅓e³ˣ, not 3e³ˣ.\n- **Wrong sign for sin:** ∫ sin x dx = −cos x + c.\n- **Choosing u badly in integration by parts.** With ln x, always let u = ln x; otherwise you must integrate ln x, which you cannot do directly.\n- **Keeping the x-limits after a substitution.** Change them to u-limits, or change back to x before substituting.\n- **Writing ln(x² − 1) for ∫ 1/(x² − 1) dx.** The top is not the derivative of the bottom; use partial fractions.\n- **Trapezium rule slips:** h is the strip width, not the number of strips; and the first and last heights are **not** doubled.\n- **Forgetting + c** on indefinite integrals, or forgetting π in a volume."
      },
      {
        title: "Exam tips",
        body: "- Show the substitution fully: the expression for u, du in terms of dx, and the new limits.\n- In by-parts questions, write u, v, du/dx and dv/dx in a small table first.\n- Give exact answers (π, ln, √) unless a decimal is asked for; then give it to 3 significant figures.\n- In a trapezium rule question, set out a table of x and y to 4 or 5 decimal places, and always answer \"over or under?\" by describing the shape of the curve."
      }
    ],
    facts: [
      {
        name: "Exponential and reciprocal",
        note: "∫ e^(ax + b) dx = (1/a)e^(ax + b) + c; ∫ 1/(ax + b) dx = (1/a) ln|ax + b| + c."
      },
      {
        name: "f′/f rule",
        note: "∫ f′(x)/f(x) dx = ln|f(x)| + c."
      },
      {
        name: "Integration by parts",
        note: "∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx. Take ln x as u when it appears."
      },
      {
        name: "Squares of sin and cos",
        note: "sin²x = ½(1 − cos 2x); cos²x = ½(1 + cos 2x)."
      },
      {
        name: "Inverse tan integral",
        note: "∫ 1/(a² + x²) dx = (1/a) tan⁻¹(x/a) + c."
      },
      {
        name: "Trapezium rule",
        note: "∫ₐᵇ y dx ≈ ½h[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)], h = (b − a)/n; overestimates a curve that bends upwards."
      },
      {
        name: "Substitution",
        note: "Replace dx using du/dx and change the limits to values of u."
      }
    ],
    quiz: [
      {
        q: "∫ e³ˣ dx = ?",
        options: [
          "(1/3)e³ˣ + c",
          "3e³ˣ + c",
          "e³ˣ + c",
          "(1/3)e^(3x + 1) + c"
        ],
        answer: 0,
        why: "Divide by the coefficient of x: (1/3)e³ˣ + c."
      },
      {
        q: "∫ 1/(4x + 1) dx = ?",
        options: [
          "4 ln|4x + 1| + c",
          "ln|4x + 1| + c",
          "¼ ln|4x + 1| + c",
          "−1/(4x + 1)² + c"
        ],
        answer: 2,
        why: "∫ 1/(ax + b) dx = (1/a) ln|ax + b| + c with a = 4."
      },
      {
        q: "∫ 2x/(x² + 3) dx = ?",
        options: [
          "x² ln(x² + 3) + c",
          "2 ln(x² + 3) + c",
          "1/(x² + 3) + c",
          "ln(x² + 3) + c"
        ],
        answer: 3,
        why: "The top is the derivative of the bottom, so the answer is ln(x² + 3) + c."
      },
      {
        q: "Which method suits ∫ x cos x dx best?",
        options: [
          "Partial fractions",
          "Integration by parts",
          "A double angle identity",
          "The f′/f rule"
        ],
        answer: 1,
        why: "It is a product of x and cos x; take u = x."
      },
      {
        q: "What is ∫₀² 1/(4 + x²) dx?",
        options: [
          "π/4",
          "π/2",
          "π/8",
          "ln 2"
        ],
        answer: 2,
        why: "½[tan⁻¹(x/2)]₀² = ½ × π/4 = π/8."
      },
      {
        q: "What is ∫₀^(π/2) x sin x dx?",
        options: [
          "π/2",
          "0",
          "π/2 − 1",
          "1"
        ],
        answer: 3,
        why: "By parts: [−x cos x + sin x] from 0 to π/2 = 1 − 0 = 1."
      },
      {
        q: "∫ cos²x dx = ?",
        options: [
          "½x + ¼ sin 2x + c",
          "½x − ¼ sin 2x + c",
          "⅓cos³x + c",
          "sin²x + c"
        ],
        answer: 0,
        why: "cos²x = ½(1 + cos 2x), which integrates to ½x + ¼ sin 2x + c."
      },
      {
        q: "The trapezium rule is used on a curve that bends upwards (concave up) over the whole interval. The estimate is:",
        options: [
          "an underestimate",
          "an overestimate",
          "exact",
          "impossible to judge"
        ],
        answer: 1,
        why: "The straight tops of the trapezia lie above a curve that bends upwards."
      },
      {
        q: "What is the exact value of ∫₂³ 1/(x² − 1) dx?",
        options: [
          "ln(3/2)",
          "½ ln 3",
          "½ ln(3/2)",
          "ln 2"
        ],
        answer: 2,
        why: "½[ln(x − 1) − ln(x + 1)] from 2 to 3 = ½(ln ½ + ln 3) = ½ ln(3/2)."
      },
      {
        q: "∫ x e^(x²) dx = ?",
        options: [
          "e^(x²) + c",
          "2x e^(x²) + c",
          "½x² e^(x²) + c",
          "½e^(x²) + c"
        ],
        answer: 3,
        why: "With u = x², du = 2x dx, so the integral is ½eᵘ + c."
      }
    ],
    written: {
      prompt: "Use integration by parts to find the exact value of ∫₁ᵉ x ln x dx, and give your answer to 3 decimal places.",
      outline: "u = ln x, dv/dx = x, so du/dx = 1/x and v = x²/2. Integral = [½x² ln x]₁ᵉ − ∫₁ᵉ ½x dx = ½e² − [¼x²]₁ᵉ = ½e² − ¼e² + ¼ = (e² + 1)/4 ≈ 2.097. Correct choice of u (ln x) explained; limits substituted correctly."
    },
    cards: [
      [
        "∫ 1/x dx?",
        "ln|x| + c."
      ],
      [
        "Integration by parts formula?",
        "∫ u v′ dx = uv − ∫ v u′ dx."
      ],
      [
        "sin²x in terms of cos 2x?",
        "½(1 − cos 2x)."
      ],
      [
        "Volume of revolution about the x-axis?",
        "π∫ y² dx."
      ],
      [
        "∫ 1/(a² + x²) dx?",
        "(1/a) tan⁻¹(x/a) + c."
      ],
      [
        "Trapezium rule?",
        "½h[y₀ + yₙ + 2(sum of the middle heights)]."
      ],
      [
        "Curve bends upwards: trapezium rule gives…?",
        "An overestimate."
      ],
      [
        "Substitution in a definite integral: what about the limits?",
        "Change them into values of u."
      ]
    ],
    practice: [
      {
        prompt: "(a) Use integration by parts to find ∫ x cos 2x dx. (b) Hence find the exact value of ∫₀^(π/4) x cos 2x dx.",
        outline: "(a) u = x, v = ½ sin 2x (1); ½x sin 2x − ∫ ½ sin 2x dx (1) = ½x sin 2x + ¼ cos 2x + c (1). (b) At π/4: ½(π/4)(1) + ¼(0) = π/8; at 0: ¼ (1). Answer π/8 − ¼ (1) ≈ 0.143."
      },
      {
        prompt: "(a) Use the trapezium rule with 4 strips to estimate ∫₀² √(1 + x³) dx, giving your answer to 3 significant figures. State, with a reason, whether it is an overestimate or an underestimate. (b) The region bounded by y = 1/(x + 1), the axes and x = 1 is rotated through 360° about the x-axis. Find the exact volume formed.",
        outline: "(a) h = 0.5 (1). Heights: 1, 1.06066, 1.41421, 2.09165, 3 (1). Estimate 0.25[1 + 3 + 2(4.56652)] = 0.25 × 13.13304 = 3.28 (1). The curve bends upwards on [0, 2], so it is an overestimate (1). (b) V = π∫₀¹ (x + 1)⁻² dx (1) = π[−1/(x + 1)]₀¹ (1) = π(1 − ½) = π/2 (1)."
      }
    ]
  },
  {
    id: "numerical-methods",
    grade: 13,
    title: "Numerical solution of equations",
    summary: "Locating roots by a change of sign and finding them to a given accuracy with an iterative formula.",
    sections: [
      {
        title: "Locating a root",
        body: "Many equations, like x³ + x − 3 = 0 or eˣ = 4 − x, cannot be solved exactly. We find the roots **numerically** instead.\n\n**Change of sign:** if f(x) is **continuous** on [a, b] and f(a) and f(b) have **opposite signs**, there is at least one root between a and b.\n\n**Example:** f(x) = x³ + x − 3.\n\n- f(1) = 1 + 1 − 3 = −1\n- f(2) = 8 + 2 − 3 = 7\n\nThe sign changes, so there is a root between 1 and 2. Narrowing down: f(1.2) = −0.072 and f(1.3) = 0.497, so the root lies between **1.2 and 1.3**.\n\n**When it fails:**\n- The function is not continuous: 1/(x − 2) changes sign between 1 and 3 but has no root.\n- Two roots close together: the sign may not change at all over the interval.\n\n**Sketching** two graphs, such as y = x³ and y = 3 − x, and counting where they cross shows how many roots there are."
      },
      {
        title: "Iteration",
        body: "Rearrange f(x) = 0 into the form **x = F(x)**, then use the **iterative formula xₙ₊₁ = F(xₙ)** with a starting value x₁.\n\n**Example:** x³ + x − 3 = 0 can be written x = ∛(3 − x). Start with x₁ = 1.2:\n\n| n | xₙ |\n|---|---|\n| 1 | 1.2 |\n| 2 | 1.21644 |\n| 3 | 1.21273 |\n| 4 | 1.21357 |\n| 5 | 1.21338 |\n| 6 | 1.21342 |\n\nThe values settle down, so the root is **1.213 to 3 decimal places**.\n\n**Proving the accuracy:** check the sign of f at the ends of the rounding interval. f(1.2125) < 0 and f(1.2135) > 0, so the root is 1.213 to 3 d.p.\n\n**Writing answers:** keep at least one more decimal place than required in each step, and state the final answer clearly to the asked accuracy."
      },
      {
        title: "Convergence",
        body: "Not every rearrangement works. An iteration xₙ₊₁ = F(xₙ) converges to a root α if the starting value is close enough and **|F′(α)| < 1**. If |F′(α)| > 1, the values move away from the root.\n\n- If 0 < F′(α) < 1, the values approach steadily from one side (a **staircase** diagram).\n- If −1 < F′(α) < 0, they jump from side to side (a **cobweb** diagram), like the example above.\n\n**Example:** x³ + x − 3 = 0 can also be written x = 3 − x³. Here F′(x) = −3x², and F′(1.213) ≈ −4.4. Since |F′| > 1, this version **diverges**: starting at 1.2 gives 1.272, then 0.942, then 2.164, and the values run away.\n\n**The limit of an iteration:** if xₙ₊₁ = F(xₙ) converges to α, then α = F(α). So the iteration xₙ₊₁ = ½(xₙ + 5/xₙ) converges to a value with α = ½(α + 5/α), giving α² = 5 and **α = √5**."
      },
      {
        title: "Using graphs to count and locate roots",
        body: "Before calculating, a **sketch** tells you how many roots there are and roughly where. Rearrange f(x) = 0 into **g(x) = h(x)**, where both sides are easy to sketch; each crossing point of y = g(x) and y = h(x) is a root.\n\n**Example:** eˣ + x − 4 = 0 can be written **eˣ = 4 − x**. The curve y = eˣ is always increasing and the line y = 4 − x is always decreasing, so they cross **exactly once**. At x = 0 the curve is below the line (1 < 4) and at x = 2 it is above (7.39 > 2), so the root lies between 0 and 2.\n\n**Finding the equation an iteration solves:** if xₙ₊₁ = F(xₙ) converges to α, then in the limit **α = F(α)**. Rearranging α = F(α) shows which equation α satisfies, and sometimes gives α exactly.\n\n**Speed of convergence:** the smaller |F′(α)| is, the faster the values settle. A value of F′(α) close to 0 gives very rapid convergence; a value close to ±1 gives slow convergence."
      },
      {
        title: "Worked examples",
        body: "**Example 1: locate and iterate.** Show that eˣ + x − 4 = 0 has a root between 1 and 1.1, and use xₙ₊₁ = ln(4 − xₙ) with x₁ = 1 to find it to 3 decimal places.\n\n1. f(x) = eˣ + x − 4 is continuous. f(1) = −0.282 and f(1.1) = 0.104. The sign changes, so there is a root in (1, 1.1).\n2. Iterate (5 d.p.): x₂ = 1.09861, x₃ = 1.06519, x₄ = 1.07664, x₅ = 1.07273, x₆ = 1.07407, x₇ = 1.07361, x₈ = 1.07377, x₉ = 1.07372, x₁₀ = 1.07373.\n3. The values agree to 3 d.p.: the root is **1.074**.\n4. Check: f(1.0735) = −0.0009 < 0 and f(1.0745) = 0.0030 > 0. The sign changes across the rounding interval, so **1.074 is correct to 3 d.p.**\n\n**Example 2: why it converges.** For F(x) = ln(4 − x), F′(x) = −1/(4 − x). At α ≈ 1.074, F′(α) ≈ −0.34. Since |F′(α)| < 1, the iteration converges, and since F′(α) is negative, the values **jump from side to side** (a cobweb), just as the table shows.\n\n**Example 3: the equation behind an iteration.** The sequence xₙ₊₁ = (2xₙ + 5/xₙ²)/3 converges to α.\n\n1. In the limit α = (2α + 5/α²)/3.\n2. 3α = 2α + 5/α², so α = 5/α², so **α³ = 5** and α = ∛5.\n3. With x₁ = 1.7: x₂ = (3.4 + 5/2.89)/3 = 1.710035, x₃ = 1.709976, x₄ = 1.709976. So α = **1.7100** to 4 d.p. (∛5 = 1.709976…)."
      },
      {
        title: "Common mistakes",
        body: "- **Not mentioning continuity** when using a change of sign. Write \"f is continuous and the sign changes, so there is a root\".\n- **Proving accuracy with the wrong interval.** To show a root is 1.074 to 3 d.p., test 1.0735 and 1.0745 (the edges of the rounding interval), not 1.073 and 1.075.\n- **Rounding each iterate too much.** Carry at least 5 decimal places, and use your calculator's ANS key so no rounding builds up.\n- **Stopping too soon.** Keep going until two consecutive values agree to the accuracy required.\n- **Assuming every rearrangement works.** If the values move away or swing wildly, |F′(α)| > 1; try a different rearrangement.\n- **Calculator in degrees** for an equation with trig functions: these must be in radians."
      },
      {
        title: "Exam tips",
        body: "- Set out iterations in a table and state the starting value; give each value to the number of decimal places asked (often one more than the final answer).\n- When asked for \"the equation satisfied by α\", put α on both sides, then simplify fully.\n- A sketch with labelled graphs is often worth marks on its own in \"show that there is exactly one root\" questions; state why there is only one crossing (for example, one function increasing and the other decreasing)."
      }
    ],
    facts: [
      {
        name: "Change of sign",
        note: "If f is continuous on [a, b] and f(a), f(b) have opposite signs, a root lies between a and b."
      },
      {
        name: "Iterative formula",
        note: "Rearrange f(x) = 0 as x = F(x) and use xₙ₊₁ = F(xₙ) from a starting value."
      },
      {
        name: "Convergence",
        note: "The iteration converges to α (from a close enough start) if |F′(α)| < 1."
      },
      {
        name: "Checking accuracy",
        note: "To confirm a root to a given accuracy, show f changes sign across the rounding interval."
      },
      {
        name: "Counting roots with graphs",
        note: "Write f(x) = 0 as g(x) = h(x); the number of crossings of y = g(x) and y = h(x) is the number of roots."
      },
      {
        name: "Limit of an iteration",
        note: "If xₙ₊₁ = F(xₙ) converges to α, then α = F(α)."
      },
      {
        name: "Rounding interval",
        note: "A root is 1.074 to 3 d.p. if f changes sign between 1.0735 and 1.0745."
      }
    ],
    quiz: [
      {
        q: "f(x) is continuous, f(2) = −3 and f(3) = 4. What can you conclude?",
        options: [
          "There is no root between 2 and 3",
          "The root is 2.5",
          "There is at least one root between 2 and 3",
          "There are exactly two roots between 2 and 3"
        ],
        answer: 2,
        why: "A continuous function that changes sign must cross zero at least once."
      },
      {
        q: "Use xₙ₊₁ = 2 + 1/xₙ with x₁ = 2. What is x₃?",
        options: [
          "2.5",
          "2.4",
          "2.25",
          "2.45"
        ],
        answer: 1,
        why: "x₂ = 2 + ½ = 2.5, then x₃ = 2 + 1/2.5 = 2.4."
      },
      {
        q: "Why does a change of sign not prove a root of 1/(x − 2) between 1 and 3?",
        options: [
          "The function is not continuous at x = 2",
          "The interval is too wide",
          "The function is always positive",
          "1/(x − 2) is a polynomial"
        ],
        answer: 0,
        why: "The function jumps from −∞ to +∞ at x = 2 without crossing zero."
      },
      {
        q: "An iteration xₙ₊₁ = F(xₙ) converges to α (from a nearby start) when:",
        options: [
          "F(α) = 0",
          "|F′(α)| > 1",
          "F′(α) = 1",
          "|F′(α)| < 1"
        ],
        answer: 3,
        why: "The gradient of F near the root must have size less than 1."
      },
      {
        q: "The sequence xₙ₊₁ = (2xₙ + 5/xₙ²)/3 converges to α. Which equation does α satisfy?",
        options: [
          "α³ = 5",
          "α² = 5",
          "3α³ = 5",
          "α³ = 2α + 5"
        ],
        answer: 0,
        why: "α = (2α + 5/α²)/3 gives 3α = 2α + 5/α², so α³ = 5."
      },
      {
        q: "To show that a root is 1.074 correct to 3 decimal places, f should be evaluated at:",
        options: [
          "1.073 and 1.075",
          "1.0735 and 1.0745",
          "1.07 and 1.08",
          "1.074 and 1.075"
        ],
        answer: 1,
        why: "These are the edges of the interval of numbers that round to 1.074."
      },
      {
        q: "For the iteration xₙ₊₁ = ln(4 − xₙ), F′(α) ≈ −0.34. What happens from a nearby starting value?",
        options: [
          "It converges, with values approaching from one side",
          "It diverges",
          "It converges, with values alternating either side of α",
          "It stays fixed at the starting value"
        ],
        answer: 2,
        why: "|F′(α)| < 1 gives convergence, and a negative F′(α) gives a cobweb pattern."
      },
      {
        q: "Which is a correct rearrangement of x³ − 2x − 5 = 0?",
        options: [
          "x = ∛(2x − 5)",
          "x = (x³ + 5)/2",
          "x = 5/(x² + 2)",
          "x = ∛(2x + 5)"
        ],
        answer: 3,
        why: "x³ = 2x + 5, so x = ∛(2x + 5)."
      },
      {
        q: "How many roots does the equation eˣ = 4 − x have?",
        options: [
          "Exactly one",
          "None",
          "Two",
          "Infinitely many"
        ],
        answer: 0,
        why: "y = eˣ is always increasing and y = 4 − x is always decreasing, so they cross once."
      },
      {
        q: "Using xₙ₊₁ = ln(4 − xₙ) with x₁ = 1, what is x₂?",
        options: [
          "1.3863",
          "1.0986",
          "1.6094",
          "0.6931"
        ],
        answer: 1,
        why: "x₂ = ln(4 − 1) = ln 3 ≈ 1.0986."
      }
    ],
    written: {
      prompt: "(a) Show that the equation x³ + x − 3 = 0 has a root between 1 and 2. (b) Use the iterative formula xₙ₊₁ = ∛(3 − xₙ) with x₁ = 1.2 to find the root correct to 3 decimal places. Give each result to 5 decimal places. (c) Show that your answer is correct to 3 decimal places.",
      outline: "(a) f(1) = −1 < 0 and f(2) = 7 > 0; f is continuous, so there is a root. (b) 1.2, 1.21644, 1.21273, 1.21357, 1.21338, 1.21342 → root = 1.213. (c) f(1.2125) ≈ −0.0049 < 0 and f(1.2135) ≈ +0.0004 > 0: sign change, so the root is 1.213 to 3 d.p. Continuity mentioned in (a)."
    },
    cards: [
      [
        "Condition for a change of sign to prove a root?",
        "The function must be continuous on the interval."
      ],
      [
        "Iterative formula form?",
        "xₙ₊₁ = F(xₙ), from x = F(x)."
      ],
      [
        "When does an iteration converge?",
        "When |F′(α)| < 1 near the root."
      ],
      [
        "Cobweb or staircase when F′(α) is negative?",
        "Cobweb."
      ],
      [
        "How do you count roots with a sketch?",
        "Write f(x) = 0 as g(x) = h(x) and count where the graphs cross."
      ],
      [
        "If xₙ₊₁ = F(xₙ) converges to α, then…",
        "α = F(α)."
      ],
      [
        "Interval to test for a root of 1.074 (3 d.p.)?",
        "From 1.0735 to 1.0745."
      ],
      [
        "What does a small |F′(α)| mean?",
        "Fast convergence."
      ]
    ],
    practice: [
      {
        prompt: "(a) By sketching y = eˣ and y = 4 − x on the same axes, show that the equation eˣ + x − 4 = 0 has exactly one root. (b) Show that this root lies between 1 and 1.1. (c) Use the iterative formula xₙ₊₁ = ln(4 − xₙ) with x₁ = 1 to find the root correct to 2 decimal places, showing each value to 4 decimal places.",
        outline: "(a) Correct sketches (1); one is increasing and the other decreasing, so exactly one crossing (1). (b) f(1) = −0.282, f(1.1) = 0.104, sign change and f continuous (1). (c) 1.0986, 1.0652, 1.0766, 1.0727, 1.0741 … (1 for iterating correctly); root 1.07 (1), and a check such as f(1.065) < 0 < f(1.075) (1)."
      },
      {
        prompt: "The sequence defined by x₁ = 1.7 and xₙ₊₁ = (2xₙ + 5/xₙ²)/3 converges to α. (a) Find the equation satisfied by α and hence state the exact value of α. (b) Find α correct to 4 decimal places, giving each iterate to 6 decimal places. (c) By finding F′(α), explain why this iteration converges so quickly.",
        outline: "(a) α = (2α + 5/α²)/3 (1), α³ = 5 (1), α = ∛5 (1). (b) 1.710035, 1.709976, 1.709976 (1); α = 1.7100 (1). (c) F′(x) = (2 − 10/x³)/3 (1); at α, x³ = 5 so F′(α) = (2 − 2)/3 = 0 (1); |F′(α)| is as small as possible, so convergence is very fast (1)."
      }
    ]
  },
  {
    id: "vectors-a2",
    grade: 13,
    title: "Vectors in three dimensions",
    summary: "Working with 3D vectors, the scalar product and angles, and the vector equation of a line, including intersections and perpendiculars.",
    sections: [
      {
        title: "3D vectors and the scalar product",
        body: "A 3D vector is written **xi + yj + zk** or as a column (x, y, z).\n\n- **Magnitude:** |v| = √(x² + y² + z²). |2i − j + 2k| = √(4 + 1 + 4) = 3.\n- **Unit vector:** a ÷ |a|.\n- **Position vector** of A: **OA**. The vector from A to B is **AB = OB − OA**.\n\n**Scalar (dot) product:**\n\n**a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ**\n\nwhere θ is the angle between the vectors.\n\n**Example:** the angle between a = (1, 2, 2) and b = (2, −1, 2).\n\na · b = 2 − 2 + 4 = 4; |a| = 3 and |b| = 3; cos θ = 4/9, so **θ ≈ 63.6°**.\n\n**Perpendicular vectors** have a · b = 0, because cos 90° = 0. This is the most useful test in the topic."
      },
      {
        title: "The vector equation of a line",
        body: "A line through a point with position vector **a**, in direction **b**, has equation\n\n**r = a + λb**\n\nwhere λ is a parameter: each value of λ gives one point on the line.\n\n**Example:** the line through A(1, 0, 2) and B(3, 1, 5) has direction AB = (2, 1, 3), so\n\n**r = (1, 0, 2) + λ(2, 1, 3)**. λ = 0 gives A and λ = 1 gives B.\n\n**Two lines in 3D** are one of three things:\n\n| Directions | Meet? | Lines are |\n|---|---|---|\n| multiples of each other | — | parallel |\n| not multiples | yes | intersecting |\n| not multiples | no | **skew** |\n\n**To test for intersection:** set the two equations equal, solve two of the three component equations for λ and μ, then **check the third**. If it works, the lines meet; if not, they are skew (unless parallel).\n\nThe **angle between two lines** is found from the scalar product of their **direction vectors**."
      },
      {
        title: "Perpendiculars and distances",
        body: "**Foot of the perpendicular** from a point P to a line r = a + λb: the foot F is the point on the line where **PF · b = 0**.\n\n**Example:** P(2, 0, 6) and the line r = (1, 0, 2) + λ(2, 1, 3).\n\nA general point on the line is F = (1 + 2λ, λ, 2 + 3λ), so PF = (2λ − 1, λ, 3λ − 4).\n\nPF · (2, 1, 3) = 2(2λ − 1) + λ + 3(3λ − 4) = 14λ − 14 = 0, so **λ = 1**.\n\nThe foot is **F(3, 1, 5)** and PF = (1, 1, −1), so the **shortest distance** from P to the line is √3 ≈ 1.73 units.\n\n**Method summary:**\n1. Write a general point on the line using λ.\n2. Find the vector from P to that point.\n3. Dot it with the direction vector and set it equal to zero.\n4. Solve for λ, find the point, then the length.\n\nThis is the same idea as dropping a perpendicular from a point to a wall: the shortest route meets the line at a right angle."
      },
      {
        title: "Going further: collinear points, ratios and reflections",
        body: "**Collinear points:** A, B and C lie on one straight line if **AC is a multiple of AB**. Example: A(1, 2, 3), B(3, 6, 4), C(7, 14, 6). AB = (2, 4, 1) and AC = (6, 12, 3) = 3AB, so the points are collinear, and AB : BC = 1 : 2.\n\n**Dividing a line in a ratio:** the point P on AB with AP : PB = m : n has position vector **OP = OA + m/(m + n) AB**.\n\n**The acute angle between two lines:** the scalar product of the direction vectors may be negative, giving an obtuse angle. Use **cos θ = |a · b| ÷ (|a||b|)** to get the acute angle directly, or subtract an obtuse answer from 180°.\n\n**Reflection in a line:** if F is the foot of the perpendicular from P to the line, the image P′ of P satisfies **OP′ = 2OF − OP** (F is the midpoint of PP′). From the earlier example, P(2, 0, 6) and F(3, 1, 5) give P′(4, 2, 4).\n\n**Is a point on a line?** Put the point equal to a + λb. If one value of λ satisfies all three components, the point is on the line."
      },
      {
        title: "Worked examples",
        body: "**Example 1: skew lines.** l₁: r = (1, 2, 0) + λ(1, −1, 2) and l₂: r = (2, 0, 4) + μ(2, 1, 1). Show that the lines are skew.\n\n1. The directions (1, −1, 2) and (2, 1, 1) are not multiples, so the lines are not parallel.\n2. Equate components: 1 + λ = 2 + 2μ (i), 2 − λ = μ (ii), 2λ = 4 + μ (iii).\n3. From (i), λ = 1 + 2μ. Put into (ii): 1 − 2μ = μ, so μ = ⅓ and λ = 5/3.\n4. Check (iii): 2λ = 10/3 but 4 + μ = 13/3. **Not equal**, so the lines do not meet.\n5. Not parallel and not meeting: the lines are **skew**.\n\n**Example 2: the acute angle.** Find the acute angle between lines with directions (1, 2, −2) and (2, −2, 1).\n\n1. Scalar product: 2 − 4 − 2 = −4. Each magnitude is 3.\n2. cos θ = −4/9 gives θ = 116.4°, which is obtuse.\n3. The acute angle is 180° − 116.4° = **63.6°**.\n\n**Example 3: foot, distance and reflection.** Find the foot of the perpendicular from P(3, 0, 1) to l₁: r = (1, 2, 0) + λ(1, −1, 2), the distance from P to l₁ and the reflection of P in l₁.\n\n1. General point F = (1 + λ, 2 − λ, 2λ), so PF = (λ − 2, 2 − λ, 2λ − 1).\n2. PF · (1, −1, 2) = (λ − 2) − (2 − λ) + 2(2λ − 1) = 6λ − 6 = 0, so λ = 1.\n3. **F = (2, 1, 2)** and PF = (−1, 1, 1), so the distance is **√3 ≈ 1.73**.\n4. Reflection: OP′ = 2(2, 1, 2) − (3, 0, 1) = **(1, 2, 3)**.\n\n**Example 4: a missing component.** Find p so that (2, p, 3) is perpendicular to (1, 4, −2). Scalar product 2 + 4p − 6 = 0, so **p = 1**."
      },
      {
        title: "Common mistakes",
        body: "- **Using position vectors instead of direction vectors** for the angle between lines. Only the vectors multiplying λ and μ matter.\n- **Not checking the third equation** when testing for intersection. Two equations can always be solved; the third decides whether the lines meet.\n- **Using the same letter** for both parameters. Use λ for one line and μ for the other.\n- **Giving an obtuse angle** when the question asks for the acute angle between lines.\n- **AB = OA − OB.** It is the other way round: AB = OB − OA (\"end minus start\").\n- **Arithmetic slips with negatives** in scalar products. Write each product out before adding."
      },
      {
        title: "Exam tips",
        body: "- \"Show that the lines intersect\" needs the values of λ and μ, a check of the third equation, and the point of intersection.\n- \"Show that the lines are skew\" needs two parts: not parallel **and** no intersection. State both.\n- Write vectors as columns or in i, j, k form consistently; draw a quick sketch for foot-of-perpendicular questions to see what you are finding.\n- Leave distances as surds (√3, √14) unless a decimal is asked for."
      }
    ],
    facts: [
      {
        name: "Magnitude",
        note: "|xi + yj + zk| = √(x² + y² + z²)."
      },
      {
        name: "Scalar product",
        note: "a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ. Perpendicular vectors have a · b = 0."
      },
      {
        name: "Vector equation of a line",
        note: "r = a + λb: a is a point on the line, b its direction."
      },
      {
        name: "Skew lines",
        note: "Not parallel and do not intersect; only possible in three dimensions."
      },
      {
        name: "Acute angle between lines",
        note: "cos θ = |b₁ · b₂| ÷ (|b₁||b₂|), using the direction vectors."
      },
      {
        name: "Reflection in a line",
        note: "If F is the foot of the perpendicular from P, then OP′ = 2OF − OP."
      },
      {
        name: "Collinear points",
        note: "A, B, C are collinear if AC = k AB for some number k."
      }
    ],
    quiz: [
      {
        q: "What is |2i + 3j + 6k|?",
        options: [
          "11",
          "√11",
          "49",
          "7"
        ],
        answer: 3,
        why: "√(4 + 9 + 36) = √49 = 7."
      },
      {
        q: "(1, 2, 3) · (4, −5, 1) = ?",
        options: [
          "−3",
          "3",
          "17",
          "(4, −10, 3)"
        ],
        answer: 0,
        why: "4 − 10 + 3 = −3; a scalar product is a number, not a vector."
      },
      {
        q: "Two non-zero vectors are perpendicular when:",
        options: [
          "their magnitudes are equal",
          "their scalar product is 1",
          "their scalar product is 0",
          "one is a multiple of the other"
        ],
        answer: 2,
        why: "a · b = |a||b| cos 90° = 0."
      },
      {
        q: "Two lines in 3D are not parallel and do not meet. They are:",
        options: [
          "parallel",
          "skew",
          "perpendicular",
          "coincident"
        ],
        answer: 1,
        why: "That is the definition of skew lines."
      },
      {
        q: "What is the acute angle between lines with direction vectors (1, 2, −2) and (2, −2, 1)?",
        options: [
          "116.4°",
          "26.4°",
          "63.6°",
          "90°"
        ],
        answer: 2,
        why: "cos θ = −4/9 gives 116.4°, so the acute angle is 180° − 116.4° = 63.6°."
      },
      {
        q: "A is (1, 2, 3) and B is (3, 6, 4). What is the unit vector in the direction of AB?",
        options: [
          "(2, 4, 1)/21",
          "(2, 4, 1)/7",
          "(4, 8, 7)/√129",
          "(2, 4, 1)/√21"
        ],
        answer: 3,
        why: "AB = (2, 4, 1) with magnitude √(4 + 16 + 1) = √21."
      },
      {
        q: "The foot of the perpendicular from P(2, 0, 6) to a line is F(3, 1, 5). What is the reflection of P in the line?",
        options: [
          "(4, 2, 4)",
          "(1, 1, −1)",
          "(2.5, 0.5, 5.5)",
          "(5, 1, 11)"
        ],
        answer: 0,
        why: "OP′ = 2OF − OP = (6, 2, 10) − (2, 0, 6) = (4, 2, 4)."
      },
      {
        q: "Which point on r = (1, 0, 2) + λ(2, 1, 3) has z-coordinate 11?",
        options: [
          "(6, 3, 9)",
          "(7, 3, 11)",
          "(3, 1, 5)",
          "(9, 4, 11)"
        ],
        answer: 1,
        why: "2 + 3λ = 11 gives λ = 3, so the point is (7, 3, 11)."
      },
      {
        q: "AB = (2, 4, 1) and AC = (6, 12, 3). What can you conclude?",
        options: [
          "AB is perpendicular to AC",
          "AB and AC are skew",
          "A, B and C are collinear",
          "Angle BAC is a right angle"
        ],
        answer: 2,
        why: "AC = 3AB, so the vectors are parallel and share the point A."
      },
      {
        q: "For what value of p is (2, p, 3) perpendicular to (1, 4, −2)?",
        options: [
          "p = −1",
          "p = 4",
          "p = 2",
          "p = 1"
        ],
        answer: 3,
        why: "2 + 4p − 6 = 0 gives p = 1."
      }
    ],
    written: {
      prompt: "Lines l₁: r = (1, 0, 2) + λ(2, 1, 3) and l₂: r = (3, 3, 1) + μ(0, −1, 2). (a) Show that the lines intersect and find the point of intersection. (b) Find the acute angle between the lines.",
      outline: "(a) x: 1 + 2λ = 3 → λ = 1; y: λ = 3 − μ → μ = 2; check z: 2 + 3(1) = 5 and 1 + 2(2) = 5 ✓. Point (3, 1, 5). (b) (2, 1, 3) · (0, −1, 2) = 0 − 1 + 6 = 5; |d₁| = √14, |d₂| = √5; cos θ = 5/√70 ≈ 0.598; θ ≈ 53.3°. Third equation checked; direction vectors (not position vectors) used for the angle."
    },
    cards: [
      [
        "Vector AB from position vectors?",
        "AB = OB − OA."
      ],
      [
        "Angle between vectors?",
        "cos θ = a · b ÷ (|a||b|)."
      ],
      [
        "Equation of a line in vector form?",
        "r = a + λb."
      ],
      [
        "How do you find the foot of a perpendicular from P?",
        "Set PF · direction = 0 and solve for λ."
      ],
      [
        "Acute angle between two lines?",
        "Use |a · b| with the direction vectors."
      ],
      [
        "Reflection of P in a line (foot F)?",
        "OP′ = 2OF − OP."
      ],
      [
        "Test for collinear points?",
        "AC is a multiple of AB."
      ],
      [
        "Two-step proof that lines are skew?",
        "Not parallel, and the three component equations have no common solution."
      ]
    ],
    practice: [
      {
        prompt: "The points A, B and C have position vectors (1, 2, 3), (3, 6, 4) and (7, 14, 6). (a) Show that A, B and C are collinear and find the ratio AB : BC. (b) Find the angle AOB, where O is the origin.",
        outline: "(a) AB = (2, 4, 1), AC = (6, 12, 3) = 3AB (1), so collinear (1); BC = (4, 8, 2) = 2AB, so AB : BC = 1 : 2 (1). (b) OA · OB = 3 + 12 + 12 = 27 (1); |OA| = √14, |OB| = √61 (1); cos θ = 27/√854 = 0.924, θ = 22.5° (1)."
      },
      {
        prompt: "The lines l₁: r = (1, 2, 0) + λ(1, −1, 2) and l₂: r = (2, 0, 4) + μ(2, 1, 1). (a) Show that l₁ and l₂ are skew. (b) The point P is (3, 0, 1). Find the foot of the perpendicular from P to l₁ and the perpendicular distance from P to l₁. (c) Find the position vector of the reflection of P in l₁.",
        outline: "(a) Directions not multiples, so not parallel (1). Solve two equations: λ = 5/3, μ = ⅓ (1). Third equation: 10/3 ≠ 13/3, so no intersection, hence skew (1). (b) PF = (λ − 2, 2 − λ, 2λ − 1) (1); PF · (1, −1, 2) = 6λ − 6 = 0, λ = 1 (1); F = (2, 1, 2) (1); distance √3 (1). (c) OP′ = 2OF − OP = (1, 2, 3) (1)."
      }
    ]
  },
  {
    id: "differential-equations",
    grade: 13,
    title: "Differential equations",
    summary: "Forming first-order differential equations from rates of change and solving them by separating the variables.",
    sections: [
      {
        title: "Forming and separating",
        body: "A **differential equation** links a function with its derivative. Many describe real rates of change:\n\n- \"The rate of increase of P is proportional to P\" → **dP/dt = kP**\n- \"The rate at which a drink cools is proportional to how much hotter it is than the room\" → **dθ/dt = −k(θ − θ₀)**\n\n**Separating the variables:** for dy/dx = f(x)g(y), put all the y terms with dy and all the x terms with dx, then integrate both sides:\n\n**∫ 1/g(y) dy = ∫ f(x) dx**\n\nAdd **one** constant of integration (on the x side).\n\n**Example:** dy/dx = 2xy, with y = 3 when x = 0.\n\n∫ (1/y) dy = ∫ 2x dx → ln y = x² + c.\n\nSo y = e^(x² + c) = Ae^(x²). Using y = 3 at x = 0 gives A = 3: **y = 3e^(x²)**.\n\nThe answer with c (or A) is the **general solution**; using a given point gives the **particular solution**."
      },
      {
        title: "Growth, decay and cooling",
        body: "**Exponential growth or decay:** dN/dt = kN separates to ln N = kt + c, so **N = N₀eᵏᵗ**, where N₀ is the value at t = 0.\n\n**Newton's law of cooling:** a cup of tea at 85 °C is left in a room at 25 °C (a warm Mauritian afternoon).\n\ndθ/dt = −k(θ − 25)\n\n∫ 1/(θ − 25) dθ = ∫ −k dt → ln(θ − 25) = −kt + c → **θ = 25 + Ae⁻ᵏᵗ**.\n\n- At t = 0, θ = 85, so A = 60.\n- After 10 minutes the tea is at 55 °C: 30 = 60e⁻¹⁰ᵏ, so e⁻¹⁰ᵏ = ½ and **k = ln 2 / 10 ≈ 0.0693**.\n- When is it 40 °C? 15 = 60e⁻ᵏᵗ → e⁻ᵏᵗ = ¼ → t = **20 minutes**.\n\nAs t grows, e⁻ᵏᵗ → 0, so θ → 25 °C: the tea never goes below room temperature."
      },
      {
        title: "Exam technique",
        body: "**Step by step:**\n1. Form the equation from the words; watch the sign (decreasing means a minus).\n2. Separate: everything with y on the left, x on the right.\n3. Integrate both sides; one constant.\n4. Use the given condition to find the constant.\n5. Rearrange to the form asked, then answer the question in context.\n\n**Useful integrals here:**\n- ∫ 1/y dy = ln|y|\n- ∫ 1/(a − y) dy = −ln|a − y|\n- ∫ y⁻² dy = −1/y\n- Partial fractions for things like 1/(y(10 − y)).\n\n**Example:** dy/dx = y cos x, with y = 2 at x = 0.\n\nln y = sin x + c; at x = 0, ln 2 = c. So ln y = sin x + ln 2 and **y = 2e^(sin x)**.\n\n**Common slips:** forgetting to multiply the constant correctly when removing logs (e^(f + c) = Ae^f, not e^f + c), and dropping the minus sign in decay problems."
      },
      {
        title: "Forming equations and long-term behaviour",
        body: "**Turning words into equations** (k is a positive constant):\n\n| Words | Equation |\n|---|---|\n| rate of increase of x is proportional to x | dx/dt = kx |\n| rate of decrease of m is proportional to m² | dm/dt = −km² |\n| depth h falls at a rate proportional to √h | dh/dt = −k√h |\n| growth proportional to x and to (10 − x) | dx/dt = kx(10 − x) |\n\n\"Rate\" without a variable named almost always means **with respect to time t**. \"Decrease\" needs a **minus sign** so that k stays positive.\n\n**Logistic growth:** dx/dt = kx(a − x) models something that grows quickly at first and then levels off at **a**, such as a rumour spreading through a village or a disease spreading through a field of sugar cane. Separating needs **partial fractions**: 1/(x(a − x)) = (1/a)[1/x + 1/(a − x)].\n\n**Long-term behaviour:** to see what happens \"in the long term\", let t → ∞ in your solution. Terms like e⁻ᵏᵗ tend to 0, so θ = 25 + 60e⁻ᵏᵗ tends to 25, and x = 10/(1 + 9e^(−t/2)) tends to 10."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a draining tank.** The depth h m of water in a tank satisfies dh/dt = −0.2√h, where t is in hours, and h = 16 when t = 0. Find when the tank is empty.\n\n1. Separate: ∫ h^(−½) dh = ∫ −0.2 dt, so 2√h = −0.2t + c.\n2. At t = 0, h = 16: 2 × 4 = c, so c = 8.\n3. 2√h = 8 − 0.2t. Empty when h = 0: 0.2t = 8, so **t = 40 hours**.\n\n**Example 2: an exponential on the y side.** Solve dy/dx = x e^(−y), given y = 0 when x = 0.\n\n1. Separate: ∫ eʸ dy = ∫ x dx, so eʸ = ½x² + c.\n2. At x = 0, y = 0: 1 = c.\n3. eʸ = ½x² + 1, so **y = ln(½x² + 1)**.\n\n**Example 3: logistic growth.** In a village of 10 000 people, x thousand people have heard some news t days after it starts, where dx/dt = x(10 − x)/20 and x = 1 when t = 0.\n\n1. Separate: ∫ 1/(x(10 − x)) dx = ∫ 1/20 dt.\n2. Partial fractions: (1/10)∫ [1/x + 1/(10 − x)] dx = (1/10)[ln x − ln(10 − x)].\n3. So (1/10) ln(x/(10 − x)) = t/20 + c, that is ln(x/(10 − x)) = t/2 + C.\n4. At t = 0, x = 1: C = ln(1/9). So x/(10 − x) = (1/9)e^(t/2).\n5. Rearrange: 9x = (10 − x)e^(t/2), so **x = 10/(1 + 9e^(−t/2))**.\n6. Half the village (x = 5): x/(10 − x) = 1, so e^(t/2) = 9 and t = 2 ln 9 ≈ **4.39 days**.\n7. As t → ∞, x → 10: in the long term everyone hears the news.\n\n**Example 4: a power of y.** Solve dy/dx = y² with y = 1 at x = 0. ∫ y⁻² dy = ∫ dx gives −1/y = x + c; c = −1, so **y = 1/(1 − x)**."
      },
      {
        title: "Common mistakes",
        body: "- **Losing the minus sign** in a decreasing quantity, which then makes the answer grow instead of fall.\n- **Adding a constant on both sides**, or forgetting it altogether. One constant, added when you integrate, is enough.\n- **Removing logs wrongly:** ln y = x² + c gives y = Ae^(x²), not y = e^(x²) + c.\n- **Using the condition too late.** It is usually easiest to find the constant straight after integrating, while the equation is still in log form.\n- **Wrong sign from ∫ 1/(a − x) dx**, which is −ln|a − x|, not ln|a − x|.\n- **Not answering in context:** finish with a sentence such as \"the tank is empty after 40 hours\"."
      },
      {
        title: "Exam tips",
        body: "- Show the separated form clearly with dy and dx on the correct sides; it earns the first method mark.\n- If asked to \"show that\" a solution has a given form, work forwards to exactly that form; do not just substitute the answer back.\n- When a model gives a value that is impossible (a negative depth, a time before the start), say so and explain the limitation of the model.\n- Keep exact values (such as k = ln 2 / 10) until the final numerical answer."
      }
    ],
    facts: [
      {
        name: "Separating variables",
        note: "For dy/dx = f(x)g(y): ∫ 1/g(y) dy = ∫ f(x) dx, plus one constant."
      },
      {
        name: "Proportional rate",
        note: "dN/dt = kN has solution N = N₀eᵏᵗ."
      },
      {
        name: "Newton's law of cooling",
        note: "dθ/dt = −k(θ − θ₀), solution θ = θ₀ + Ae⁻ᵏᵗ."
      },
      {
        name: "General and particular solutions",
        note: "General contains a constant; a given condition fixes it to give the particular solution."
      },
      {
        name: "Forming equations",
        note: "\"Rate of decrease of x is proportional to …\" means dx/dt = −k × (…), with k > 0."
      },
      {
        name: "Logistic model",
        note: "dx/dt = kx(a − x): separate with partial fractions; x levels off at a."
      },
      {
        name: "Long-term behaviour",
        note: "Let t → ∞; terms like e⁻ᵏᵗ tend to 0."
      }
    ],
    quiz: [
      {
        q: "What is the general solution of dy/dx = 3y?",
        options: [
          "y = 3x + c",
          "y = Ae³ˣ",
          "y = 3eˣ",
          "y = Ae^(x/3)"
        ],
        answer: 1,
        why: "∫ 1/y dy = ∫ 3 dx gives ln y = 3x + c, so y = Ae³ˣ."
      },
      {
        q: "Separating dy/dx = x/y gives:",
        options: [
          "y dy = x dx",
          "dy/y = x dx",
          "y dx = x dy",
          "dy = xy dx"
        ],
        answer: 0,
        why: "Multiply both sides by y and by dx."
      },
      {
        q: "\"The rate of increase of P is proportional to P\" is written:",
        options: [
          "dP/dt = k",
          "P = kt",
          "dP/dt = −kP",
          "dP/dt = kP"
        ],
        answer: 3,
        why: "Proportional to P means k × P, and increase means positive."
      },
      {
        q: "Solve dy/dx = y cos x with y = 2 when x = 0.",
        options: [
          "y = 2 sin x",
          "y = e^(sin x) + 1",
          "y = 2e^(sin x)",
          "y = 2e^(cos x)"
        ],
        answer: 2,
        why: "ln y = sin x + c, and x = 0, y = 2 gives c = ln 2."
      },
      {
        q: "The depth of water satisfies dh/dt = −0.2√h, with h = 16 at t = 0. When is the tank empty?",
        options: [
          "t = 40",
          "t = 80",
          "t = 20",
          "It never empties"
        ],
        answer: 0,
        why: "2√h = 8 − 0.2t, so h = 0 when t = 40."
      },
      {
        q: "What is the general solution of dy/dx = x e^(−y)?",
        options: [
          "y = ½x² + c",
          "y = ln(½x² + c)",
          "y = e^(½x²) + c",
          "y = −ln(½x² + c)"
        ],
        answer: 1,
        why: "∫ eʸ dy = ∫ x dx gives eʸ = ½x² + c, so y = ln(½x² + c)."
      },
      {
        q: "Which is the correct partial fraction form of 1/(x(10 − x))?",
        options: [
          "(1/10)[1/x − 1/(10 − x)]",
          "1/x + 1/(10 − x)",
          "(1/10)[1/x + 1/(10 − x)]",
          "10/x − 1/(10 − x)"
        ],
        answer: 2,
        why: "1 = A(10 − x) + Bx gives A = B = 1/10, so both terms are added."
      },
      {
        q: "A model gives x = 10/(1 + 9e^(−t/2)). What happens to x in the long term?",
        options: [
          "It tends to 1",
          "It tends to 0",
          "It tends to 9",
          "It tends to 10"
        ],
        answer: 3,
        why: "As t → ∞, e^(−t/2) → 0, so x → 10/1 = 10."
      },
      {
        q: "\"The mass m decreases at a rate proportional to the square of m\" is written:",
        options: [
          "dm/dt = −km²",
          "dm/dt = km²",
          "dm/dt = −k√m",
          "dm/dt = −km"
        ],
        answer: 0,
        why: "Decreasing means a minus sign, and the square of m is m²."
      },
      {
        q: "Solve dy/dx = y², given y = 1 when x = 0.",
        options: [
          "y = eˣ",
          "y = 1/(1 − x)",
          "y = 1/(1 + x)",
          "y = 1 − x"
        ],
        answer: 1,
        why: "−1/y = x + c with c = −1 gives y = 1/(1 − x)."
      }
    ],
    written: {
      prompt: "A cup of tea at 85 °C cools in a room at 25 °C. Its temperature θ °C after t minutes satisfies dθ/dt = −k(θ − 25). (a) Solve the equation to show θ = 25 + 60e⁻ᵏᵗ. (b) After 10 minutes the tea is at 55 °C. Find k exactly. (c) Find the time when the tea reaches 40 °C.",
      outline: "(a) ∫ 1/(θ − 25) dθ = ∫ −k dt; ln(θ − 25) = −kt + c; θ = 25 + Ae⁻ᵏᵗ; t = 0, θ = 85 gives A = 60. (b) 55 = 25 + 60e⁻¹⁰ᵏ, e⁻¹⁰ᵏ = ½, k = (ln 2)/10 ≈ 0.0693. (c) 40 = 25 + 60e⁻ᵏᵗ, e⁻ᵏᵗ = ¼, t = ln 4 ÷ k = 20 minutes. Separation shown with one constant."
    },
    cards: [
      [
        "Solution of dN/dt = kN?",
        "N = N₀eᵏᵗ."
      ],
      [
        "How many constants when you separate and integrate?",
        "One."
      ],
      [
        "Newton's law of cooling as an equation?",
        "dθ/dt = −k(θ − room temperature)."
      ],
      [
        "e^(f(x) + c) simplifies to…",
        "Ae^(f(x)), where A = eᶜ."
      ],
      [
        "Logistic equation and its long-term value?",
        "dx/dt = kx(a − x); x tends to a."
      ],
      [
        "How do you find long-term behaviour?",
        "Let t → ∞ in the solution."
      ],
      [
        "∫ 1/(a − x) dx?",
        "−ln|a − x| + c."
      ],
      [
        "\"Decreases at a rate proportional to √h\"?",
        "dh/dt = −k√h."
      ]
    ],
    practice: [
      {
        prompt: "Solve the differential equation dy/dx = x e^(−y), given that y = 0 when x = 0. Find the value of y when x = 2, giving your answer to 3 significant figures.",
        outline: "Separate: ∫ eʸ dy = ∫ x dx (1); eʸ = ½x² + c (1); c = 1 (1); y = ln(½x² + 1) (1); when x = 2, y = ln 3 = 1.10 (1)."
      },
      {
        prompt: "News spreads through a village of 10 000 people. After t days, x thousand people have heard it, where dx/dt = x(10 − x)/20 and x = 1 when t = 0. (a) Show that x = 10/(1 + 9e^(−t/2)). (b) Find how long it takes for half the village to hear the news. (c) Describe what happens to x in the long term and comment on whether the model is realistic.",
        outline: "(a) Separate (1); partial fractions (1/10)[1/x + 1/(10 − x)] (1); (1/10) ln(x/(10 − x)) = t/20 + c (1); constant from x = 1, t = 0 gives ln(1/9) (1); rearrange to the given form (1). (b) x = 5 gives e^(t/2) = 9 (1), t = 2 ln 9 ≈ 4.39 days (1). (c) x → 10, so everyone eventually hears (1); sensible comment, e.g. some people may never hear, or the spreading rate may change (1)."
      }
    ]
  },
  {
    id: "complex-numbers",
    grade: 13,
    title: "Complex numbers",
    summary: "Calculating with complex numbers, using the Argand diagram and modulus-argument form, and solving equations with complex roots.",
    sections: [
      {
        title: "Arithmetic with complex numbers",
        body: "The **imaginary unit i** satisfies **i² = −1**. A **complex number** is z = x + iy, with **real part** x and **imaginary part** y.\n\n- **Add/subtract:** collect real and imaginary parts. (3 + 2i) + (1 − i) = 4 + i.\n- **Multiply:** expand and use i² = −1. (3 + 2i)(1 − i) = 3 − 3i + 2i − 2i² = **5 − i**.\n- **Conjugate:** z* = x − iy. Note that zz* = x² + y², a real number.\n- **Divide:** multiply top and bottom by the conjugate of the bottom.\n\n(5 + 5i)/(1 + 2i) = (5 + 5i)(1 − 2i) ÷ 5 = (5 − 10i + 5i + 10) ÷ 5 = **3 − i**.\n\n**Quadratics:** z² − 4z + 13 = 0 gives z = (4 ± √(16 − 52))/2 = (4 ± 6i)/2 = **2 ± 3i**.\n\nFor a polynomial with **real coefficients**, complex roots come in **conjugate pairs**. If 2 + 3i is a root, so is 2 − 3i.\n\n**Square roots:** to solve (a + ib)² = 3 + 4i, compare parts: a² − b² = 3 and 2ab = 4, so the roots are **±(2 + i)**."
      },
      {
        title: "The Argand diagram and polar form",
        body: "On an **Argand diagram**, z = x + iy is the point (x, y).\n\n- **Modulus** |z| = √(x² + y²): the distance from the origin.\n- **Argument** arg z = θ: the angle from the positive real axis, with **−π < θ ≤ π**.\n\nAlways sketch first to put θ in the right quadrant:\n\n| z | Modulus | Argument |\n|---|---|---|\n| 1 + √3 i | 2 | π/3 |\n| −1 + i | √2 | 3π/4 |\n| −2i | 2 | −π/2 |\n\n**Modulus-argument form:** z = r(cos θ + i sin θ), also written **z = reⁱᶿ**.\n\n**Multiplying and dividing:**\n- |z₁z₂| = |z₁||z₂| and arg(z₁z₂) = arg z₁ + arg z₂\n- |z₁/z₂| = |z₁|/|z₂| and arg(z₁/z₂) = arg z₁ − arg z₂\n\nSo multiplying by i (modulus 1, argument π/2) **rotates** a point 90° anticlockwise about the origin."
      },
      {
        title: "Loci",
        body: "Since |z − a| is the **distance** between the points z and a, simple equations describe shapes on the Argand diagram.\n\n| Equation | Locus |\n|---|---|\n| \\|z − (2 + i)\\| = 3 | circle, centre (2, 1), radius 3 |\n| \\|z − 3\\| = \\|z − i\\| | perpendicular bisector of the points 3 and i |\n| arg(z − 1) = π/4 | half-line from (1, 0) at 45° to the real axis |\n\n**Inequalities** give regions: |z − (2 + i)| ≤ 3 is the inside of the circle, including the edge.\n\n**Worked example:** the least value of |z| for z on the circle |z − (3 + 4i)| = 2.\n\nThe centre (3, 4) is 5 units from the origin. The nearest point of the circle is 5 − 2 = **3** units away.\n\nFor arg, the end point of the half-line is **not** included, because arg 0 is undefined.\n\nDraw the diagram carefully with equal scales: many marks come from a clear sketch."
      },
      {
        title: "Polynomials and the exponential form",
        body: "**Using a given complex root:** if a polynomial with real coefficients has a root a + ib, then a − ib is also a root, and\n\n(z − (a + ib))(z − (a − ib)) = **z² − 2az + (a² + b²)**\n\nis a real quadratic factor. Divide by it (or compare coefficients) to find the remaining factor.\n\n**Exponential form:** z = r(cos θ + i sin θ) is written **z = reⁱᶿ**. This makes products and powers quick, because the laws of indices apply:\n- r₁e^(iθ₁) × r₂e^(iθ₂) = r₁r₂ e^(i(θ₁ + θ₂))\n- (reⁱᶿ)ⁿ = rⁿe^(inθ)\n\nFor example 1 + i = √2 e^(iπ/4), so (1 + i)⁸ = (√2)⁸ e^(i2π) = 16.\n\n**Reciprocal:** 1/z = z*/|z|². For z = 3 − 4i, 1/z = (3 + 4i)/25.\n\n**Equal complex numbers** have equal real parts **and** equal imaginary parts. Comparing parts turns one complex equation into two real equations; this is how square roots are found."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a cubic.** Given that 2 + i is a root of p(z) = z³ − 6z² + 13z − 10, find the other roots.\n\n1. Check: (2 + i)² = 3 + 4i and (2 + i)³ = 2 + 11i, so p(2 + i) = (2 + 11i) − 6(3 + 4i) + 13(2 + i) − 10 = 0 ✓.\n2. Real coefficients, so 2 − i is also a root.\n3. Quadratic factor: z² − 4z + 5 (here a = 2 and a² + b² = 5).\n4. Compare: z³ − 6z² + 13z − 10 = (z² − 4z + 5)(z − 2).\n5. Roots: **2 + i, 2 − i and 2**.\n\n**Example 2: modulus-argument form.** z₁ = 2(cos π/3 + i sin π/3) and z₂ = 3(cos π/6 + i sin π/6).\n\n- z₁z₂ has modulus 6 and argument π/3 + π/6 = π/2, so **z₁z₂ = 6i**.\n- z₁/z₂ has modulus ⅔ and argument π/6, so z₁/z₂ = ⅔(√3/2 + ½i) = **√3/3 + ⅓i**.\n\n**Example 3: a square root.** Find the square roots of −5 + 12i.\n\n1. Let (a + ib)² = −5 + 12i. Compare: a² − b² = −5 and 2ab = 12, so b = 6/a.\n2. a² − 36/a² = −5, so a⁴ + 5a² − 36 = 0, which gives (a² + 9)(a² − 4) = 0.\n3. a is real, so a² = 4: a = 2, b = 3 or a = −2, b = −3.\n4. Square roots: **±(2 + 3i)**. Check: (2 + 3i)² = 4 + 12i − 9 = −5 + 12i ✓.\n\n**Example 4: greatest argument on a circle.** z lies on |z − (2 + 2i)| = 2. Find the greatest and least values of arg z.\n\n1. The centre (2, 2) is at distance 2√2 from O, at angle π/4.\n2. The tangent from O makes angle α with the line to the centre, where sin α = 2/(2√2) = 1/√2, so α = π/4.\n3. Greatest arg z = π/4 + π/4 = **π/2** (the circle touches the imaginary axis at 2i); least = π/4 − π/4 = **0** (it touches the real axis at 2)."
      },
      {
        title: "Common mistakes",
        body: "- **i² = −1, not 1.** Most arithmetic errors come from this.\n- **Argument in the wrong quadrant.** tan⁻¹(y/x) alone gives an angle between −π/2 and π/2; sketch the point first. arg(−1 − i) is −3π/4, not π/4.\n- **Arguments outside −π < θ ≤ π.** After adding arguments, subtract 2π if needed.\n- **Forgetting the conjugate root** in polynomial questions; it only applies when the coefficients are real.\n- **Dividing by multiplying by the conjugate of the top** instead of the bottom.\n- **Drawing loci with unequal scales**, which makes circles look like ellipses and perpendicular bisectors look wrong."
      },
      {
        title: "Exam tips",
        body: "- Show the substitution and the conjugate step clearly in polynomial questions; \"by inspection\" with no working may lose marks.\n- Give arguments in radians, exactly where possible (π/3, 3π/4); otherwise to 3 significant figures.\n- In locus questions, label centres, radii and key points on the diagram and shade regions clearly, stating which region is required.\n- For greatest or least |z| or arg z on a circle, draw the line through the centre (for |z|) or the tangent from the origin (for arg z)."
      }
    ],
    facts: [
      {
        name: "Imaginary unit",
        note: "i² = −1. z = x + iy; conjugate z* = x − iy; zz* = x² + y²."
      },
      {
        name: "Modulus and argument",
        note: "|z| = √(x² + y²); arg z is the angle from the positive real axis, −π < θ ≤ π."
      },
      {
        name: "Products and quotients",
        note: "Moduli multiply (divide); arguments add (subtract)."
      },
      {
        name: "Conjugate roots",
        note: "Polynomials with real coefficients have complex roots in conjugate pairs."
      },
      {
        name: "Circle locus",
        note: "|z − a| = r is a circle, centre a, radius r."
      },
      {
        name: "Exponential form",
        note: "z = reⁱᶿ = r(cos θ + i sin θ); multiply moduli and add arguments."
      },
      {
        name: "Quadratic factor from conjugate roots",
        note: "Roots a ± ib give the real factor z² − 2az + (a² + b²)."
      },
      {
        name: "Reciprocal",
        note: "1/z = z*/|z|²."
      }
    ],
    quiz: [
      {
        q: "(2 + i)(2 − i) = ?",
        options: [
          "3",
          "4 − i",
          "5",
          "4 + i²"
        ],
        answer: 2,
        why: "4 − i² = 4 + 1 = 5."
      },
      {
        q: "What is |−3 + 4i|?",
        options: [
          "5",
          "7",
          "1",
          "√7"
        ],
        answer: 0,
        why: "√(9 + 16) = 5."
      },
      {
        q: "The roots of z² + 2z + 5 = 0 are:",
        options: [
          "1 ± 2i",
          "−2 ± i",
          "−1 ± 4i",
          "−1 ± 2i"
        ],
        answer: 3,
        why: "z = (−2 ± √(4 − 20))/2 = (−2 ± 4i)/2 = −1 ± 2i."
      },
      {
        q: "What is arg(−1 + i)?",
        options: [
          "π/4",
          "3π/4",
          "−π/4",
          "−3π/4"
        ],
        answer: 1,
        why: "The point (−1, 1) is in the second quadrant, at π − π/4 = 3π/4."
      },
      {
        q: "2 + i is a root of z³ − 6z² + 13z − 10 = 0. What is the real root?",
        options: [
          "−2",
          "5",
          "2",
          "10"
        ],
        answer: 2,
        why: "The quadratic factor is z² − 4z + 5, and dividing leaves z − 2."
      },
      {
        q: "z₁ = 2e^(iπ/3) and z₂ = 3e^(iπ/6). What is z₁z₂?",
        options: [
          "5i",
          "6",
          "6e^(iπ/18)",
          "6i"
        ],
        answer: 3,
        why: "Multiply moduli (6) and add arguments (π/2): 6e^(iπ/2) = 6i."
      },
      {
        q: "What are the square roots of −5 + 12i?",
        options: [
          "±(2 + 3i)",
          "±(3 + 2i)",
          "±(2 − 3i)",
          "±(3 − 2i)"
        ],
        answer: 0,
        why: "(2 + 3i)² = 4 + 12i − 9 = −5 + 12i."
      },
      {
        q: "z lies on the circle |z − (2 + 2i)| = 2. What is the greatest value of arg z?",
        options: [
          "π/4",
          "π/2",
          "3π/4",
          "π/3"
        ],
        answer: 1,
        why: "The circle touches the imaginary axis at 2i, so the greatest argument is π/2."
      },
      {
        q: "What is (1 + i)⁸?",
        options: [
          "16i",
          "−16",
          "16",
          "8"
        ],
        answer: 2,
        why: "1 + i = √2 e^(iπ/4), so (1 + i)⁸ = 16e^(2πi) = 16."
      },
      {
        q: "If z = 3 − 4i, what is 1/z?",
        options: [
          "(3 + 4i)/5",
          "(3 − 4i)/25",
          "(−3 + 4i)/25",
          "(3 + 4i)/25"
        ],
        answer: 3,
        why: "1/z = z*/|z|² = (3 + 4i)/25."
      }
    ],
    written: {
      prompt: "(a) Solve z² − 6z + 25 = 0. (b) For the root u with positive imaginary part, find |u| and arg u (in radians, 3 s.f.). (c) Find u ÷ (1 − 2i) in the form x + iy, showing your working.",
      outline: "(a) z = (6 ± √(36 − 100))/2 = (6 ± 8i)/2 = 3 ± 4i. (b) u = 3 + 4i: |u| = 5; arg u = tan⁻¹(4/3) ≈ 0.927 rad. (c) (3 + 4i)(1 + 2i)/((1 − 2i)(1 + 2i)) = (3 + 6i + 4i − 8)/5 = (−5 + 10i)/5 = −1 + 2i. Conjugate of the denominator used."
    },
    cards: [
      [
        "i² = ?",
        "−1."
      ],
      [
        "How do you divide by a complex number?",
        "Multiply top and bottom by the conjugate of the bottom."
      ],
      [
        "arg(z₁z₂) = ?",
        "arg z₁ + arg z₂."
      ],
      [
        "Locus |z − a| = |z − b|?",
        "The perpendicular bisector of a and b."
      ],
      [
        "Real quadratic factor from roots a ± ib?",
        "z² − 2az + (a² + b²)."
      ],
      [
        "What does reⁱᶿ mean?",
        "r(cos θ + i sin θ)."
      ],
      [
        "How do you find the square roots of a complex number?",
        "Let (a + ib)² equal it and compare real and imaginary parts."
      ],
      [
        "1/z in terms of z* and |z|?",
        "z*/|z|²."
      ]
    ],
    practice: [
      {
        prompt: "(a) Find the two square roots of −5 + 12i in the form a + ib, where a and b are real. (b) Show the roots on an Argand diagram and state their modulus.",
        outline: "(a) a² − b² = −5 and 2ab = 12 (1); a⁴ + 5a² − 36 = 0 (1); a² = 4 (1); roots 2 + 3i and −2 − 3i (1). (b) Points (2, 3) and (−2, −3), opposite each other through O (1); modulus √13 (1)."
      },
      {
        prompt: "p(z) = z³ − 6z² + 13z − 10. (a) Show that 2 + i is a root of p(z) = 0. (b) Find the other two roots. (c) On an Argand diagram, sketch the locus |z − (2 + 2i)| = 2 and find the greatest and least values of arg z for points on it.",
        outline: "(a) (2 + i)² = 3 + 4i, (2 + i)³ = 2 + 11i (1); substitution gives 0 (1). (b) 2 − i is a root since coefficients are real (1); factor z² − 4z + 5 (1); remaining factor z − 2, so roots 2 − i and 2 (1). (c) Circle centre (2, 2), radius 2, touching both axes (1); greatest arg π/2 (1), least arg 0 (1)."
      }
    ]
  },
  {
    id: "probability-a2",
    grade: 13,
    title: "Probability distributions: binomial and normal",
    summary: "Using the binomial distribution for counts of successes and the normal distribution for continuous data, including the normal approximation.",
    sections: [
      {
        title: "The binomial distribution",
        body: "X ~ **B(n, p)** counts the number of successes in n trials when:\n- there is a **fixed number** of trials, n\n- each trial has two outcomes (success or failure)\n- the probability of success p is **the same** every time\n- the trials are **independent**\n\n**P(X = r) = ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ**\n\n**Mean E(X) = np** and **variance Var(X) = np(1 − p)**.\n\n**Example:** 30% of seeds of a certain chilli variety fail to sprout. Ravi plants 10. Let X be the number that fail: X ~ B(10, 0.3).\n\nP(X = 2) = ¹⁰C₂ × 0.3² × 0.7⁸ = 45 × 0.09 × 0.05765 ≈ **0.233**.\n\nMean = 10 × 0.3 = 3, variance = 10 × 0.3 × 0.7 = 2.1.\n\n**\"At least\" questions:** P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.7¹⁰ ≈ 0.972."
      },
      {
        title: "The normal distribution",
        body: "Many continuous measurements (heights, masses, journey times) follow a bell-shaped **normal distribution** X ~ **N(μ, σ²)**: symmetrical about the mean μ, with standard deviation σ.\n\nTo find probabilities, **standardise**:\n\n**Z = (X − μ) ÷ σ**, where Z ~ N(0, 1), and read Φ(z) = P(Z < z) from tables.\n\n**Example:** Metro Express journey times between two stops are N(40, 4²) minutes.\n\n- P(X > 46) = P(Z > 1.5) = 1 − Φ(1.5) = 1 − 0.9332 = **0.0668**\n- P(36 < X < 44) = P(−1 < Z < 1) = 2Φ(1) − 1 = **0.6826**\n\n**Useful facts:** Φ(−z) = 1 − Φ(z); about 68% of values lie within 1σ of the mean, 95% within 2σ.\n\n**Working backwards:** if P(X < a) = 0.9, then (a − μ)/σ = 1.282, so a = 40 + 1.282 × 4 ≈ 45.1 minutes.\n\nAlways draw a sketch of the bell curve and shade the area you need."
      },
      {
        title: "Normal approximation to the binomial",
        body: "When n is large, B(n, p) is close to a normal shape. Use **N(np, np(1 − p))** when **np > 5 and n(1 − p) > 5**.\n\nBecause the binomial is **discrete** and the normal is **continuous**, apply a **continuity correction**: each whole number r is stretched over r − 0.5 to r + 0.5.\n\n| Binomial | Normal |\n|---|---|\n| P(X ≤ 45) | P(Y < 45.5) |\n| P(X < 45) | P(Y < 44.5) |\n| P(X ≥ 30) | P(Y > 29.5) |\n| P(X = 40) | P(39.5 < Y < 40.5) |\n\n**Example:** 40% of households in a town use solar water heaters. In a sample of 100, find P(X ≤ 45).\n\nX ~ B(100, 0.4); np = 40 and np(1 − p) = 24, so Y ~ N(40, 24).\n\nP(Y < 45.5) = P(Z < 5.5 ÷ √24) = P(Z < 1.123) ≈ **0.869**.\n\nState the conditions are met before using the approximation."
      },
      {
        title: "Unknown parameters and the geometric distribution",
        body: "**Finding μ or σ from a probability:** turn the probability into a z-value with the inverse normal table, then write **(x − μ)/σ = z**. With two unknowns, you need two such equations; solve them simultaneously.\n\n- Areas to the left of the mean give **negative** z-values. If P(X < 30) = 0.1, then (30 − μ)/σ = −1.282.\n- Useful z-values: Φ(1.282) = 0.9, Φ(1.645) = 0.95, Φ(1.96) = 0.975, Φ(0.842) = 0.8.\n\n**The geometric distribution:** X ~ **Geo(p)** is the number of the trial on which the **first success** happens, with independent trials and constant probability p.\n- **P(X = r) = (1 − p)ʳ⁻¹ p**: r − 1 failures, then a success.\n- **P(X > r) = (1 − p)ʳ**: the first r trials all fail. So P(X ≤ r) = 1 − (1 − p)ʳ.\n- **Mean E(X) = 1/p**.\n\nExample: the probability that the first six comes on the 4th throw of a fair die is (5/6)³ × (1/6) = 125/1296 ≈ 0.0965; the mean number of throws needed is 6.\n\n**Choosing a model:** a fixed number of trials and counting successes means **binomial**; waiting for the first success means **geometric**; a continuous measurement means **normal**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a cumulative binomial probability.** X ~ B(10, 0.3). Find P(X ≤ 2).\n\nP(X ≤ 2) = 0.7¹⁰ + 10(0.3)(0.7⁹) + 45(0.3²)(0.7⁸) = 0.02825 + 0.12106 + 0.23347 = **0.383** (3 s.f.).\n\n**Example 2: two unknowns.** The times taken by runners in a fun run along the coast are normally distributed. 10% take less than 30 minutes and 20% take more than 60 minutes. Find μ and σ.\n\n1. P(X < 30) = 0.1 gives (30 − μ)/σ = −1.282.\n2. P(X > 60) = 0.2, so P(X < 60) = 0.8, giving (60 − μ)/σ = 0.842.\n3. Rearrange: 30 − μ = −1.282σ and 60 − μ = 0.842σ. Subtract: 30 = 2.124σ, so **σ = 14.1** (3 s.f.).\n4. μ = 30 + 1.282 × 14.12 = **48.1** (3 s.f.).\n\n**Example 3: normal approximation.** X ~ B(100, 0.4). Use a normal approximation to find P(X ≤ 45).\n\n1. np = 40 and n(1 − p) = 60, both more than 5, so the approximation is suitable.\n2. Y ~ N(40, 24), σ = √24 = 4.899.\n3. Continuity correction: P(X ≤ 45) becomes P(Y < 45.5).\n4. z = 5.5 ÷ 4.899 = 1.123, so the probability is Φ(1.123) = **0.869**.\n\n**Example 4: geometric.** 20% of customers at a market stall buy pineapples. Find the probability that the first pineapple buyer is the 3rd customer, and that more than 5 customers come before the first buyer.\n\n- P(X = 3) = 0.8² × 0.2 = **0.128**.\n- \"More than 5 before the first buyer\" means the first 6 do not buy: P(X > 6) = 0.8⁶ = **0.262**."
      },
      {
        title: "Common mistakes",
        body: "- **Using the binomial when trials are not independent**, such as choosing without replacement from a small group.\n- **Mixing up variance and standard deviation.** N(40, 24) has variance 24, so σ = √24; Var(X) = np(1 − p) is a variance.\n- **Wrong sign of z** when the value is below the mean. Sketch the curve and check which side of μ each value lies.\n- **Forgetting the continuity correction**, or using it the wrong way: P(X < 45) becomes P(Y < 44.5), but P(X ≤ 45) becomes P(Y < 45.5).\n- **\"At least\" and \"more than\" confusion:** P(X > 3) = 1 − P(X ≤ 3), not 1 − P(X ≤ 2).\n- **Rounding z-values too early.** Use at least 3 decimal places and the table's more accurate values (1.282, not 1.28)."
      },
      {
        title: "Exam tips",
        body: "- Define the random variable in words and state its distribution, for example \"X ~ B(10, 0.3), where X is the number of seeds that fail\".\n- When using a normal approximation, show np > 5 and n(1 − p) > 5 and write down the continuity correction step.\n- Draw a sketch of the bell curve for every normal question; it catches most sign errors.\n- Give probabilities to 3 significant figures unless told otherwise, and keep more figures in the working."
      }
    ],
    facts: [
      {
        name: "Binomial probability",
        note: "X ~ B(n, p): P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ; mean np; variance np(1 − p)."
      },
      {
        name: "Standardising",
        note: "Z = (X − μ)/σ for X ~ N(μ, σ²); Φ(−z) = 1 − Φ(z)."
      },
      {
        name: "Normal approximation",
        note: "B(n, p) ≈ N(np, np(1 − p)) when np > 5 and n(1 − p) > 5."
      },
      {
        name: "Continuity correction",
        note: "P(X ≤ k) → P(Y < k + 0.5); P(X ≥ k) → P(Y > k − 0.5)."
      },
      {
        name: "Geometric distribution",
        note: "X ~ Geo(p): P(X = r) = (1 − p)ʳ⁻¹p, P(X > r) = (1 − p)ʳ, E(X) = 1/p."
      },
      {
        name: "Finding unknown μ or σ",
        note: "Use the inverse normal table to get z, then solve (x − μ)/σ = z; two unknowns need two equations."
      },
      {
        name: "Normal approximation conditions",
        note: "B(n, p) ≈ N(np, np(1 − p)) when np > 5 and n(1 − p) > 5."
      }
    ],
    quiz: [
      {
        q: "X ~ B(20, 0.25). What is E(X)?",
        options: [
          "5",
          "3.75",
          "0.25",
          "20"
        ],
        answer: 0,
        why: "E(X) = np = 20 × 0.25 = 5."
      },
      {
        q: "X ~ B(20, 0.25). What is Var(X)?",
        options: [
          "5",
          "1.94",
          "3.75",
          "15"
        ],
        answer: 2,
        why: "np(1 − p) = 20 × 0.25 × 0.75 = 3.75."
      },
      {
        q: "X ~ N(50, 4²). What is the z-value for X = 58?",
        options: [
          "0.5",
          "8",
          "4",
          "2"
        ],
        answer: 3,
        why: "z = (58 − 50) ÷ 4 = 2."
      },
      {
        q: "Using a normal approximation, P(X ≥ 30) becomes:",
        options: [
          "P(Y > 30.5)",
          "P(Y > 29.5)",
          "P(Y < 29.5)",
          "P(Y > 30)"
        ],
        answer: 1,
        why: "X ≥ 30 includes 30, which starts at 29.5."
      },
      {
        q: "X ~ B(10, 0.3). What is P(X ≤ 2), to 3 significant figures?",
        options: [
          "0.383",
          "0.233",
          "0.617",
          "0.149"
        ],
        answer: 0,
        why: "0.02825 + 0.12106 + 0.23347 = 0.383."
      },
      {
        q: "X ~ N(μ, σ²) and P(X < 30) = 0.1. Which equation is correct?",
        options: [
          "(30 − μ)/σ = 1.282",
          "(30 − μ)/σ = −1.282",
          "(30 − μ)/σ = 0.1",
          "(μ − 30)/σ = −1.282"
        ],
        answer: 1,
        why: "30 is below the mean, so its z-value is negative: Φ(−1.282) = 0.1."
      },
      {
        q: "Which normal distribution approximates X ~ B(100, 0.4)?",
        options: [
          "N(40, 4.9)",
          "N(40, 0.24)",
          "N(40, 24)",
          "N(60, 24)"
        ],
        answer: 2,
        why: "Mean np = 40 and variance np(1 − p) = 24."
      },
      {
        q: "Z ~ N(0, 1). What is P(Z < −1.5)?",
        options: [
          "0.9332",
          "0.4332",
          "0.1336",
          "0.0668"
        ],
        answer: 3,
        why: "P(Z < −1.5) = 1 − Φ(1.5) = 1 − 0.9332 = 0.0668."
      },
      {
        q: "A fair die is thrown until a six appears. What is the probability that the first six comes on the 4th throw?",
        options: [
          "0.0965",
          "0.167",
          "0.000772",
          "0.518"
        ],
        answer: 0,
        why: "(5/6)³ × (1/6) = 125/1296 ≈ 0.0965."
      },
      {
        q: "Which of these is NOT well modelled by a binomial distribution?",
        options: [
          "The number of heads in 20 tosses of a coin",
          "The number of red beads in 5 taken without replacement from a bag of 6 red and 4 blue",
          "The number of sixes in 12 throws of a die",
          "The number of faulty bulbs in a sample of 50 from a very large batch with 2% faulty"
        ],
        answer: 1,
        why: "Without replacement from a small bag, the probability changes each time, so the trials are not independent."
      }
    ],
    written: {
      prompt: "The masses of bags of sugar are normally distributed with mean 1010 g and standard deviation 5 g. (a) Find the probability that a bag weighs less than 1000 g. (b) A box holds 20 bags. Using your answer to (a), find the probability that at most one bag in the box weighs less than 1000 g.",
      outline: "(a) z = (1000 − 1010)/5 = −2; P = 1 − Φ(2) = 1 − 0.9772 = 0.0228. (b) X ~ B(20, 0.0228). P(X ≤ 1) = 0.9772²⁰ + 20 × 0.0228 × 0.9772¹⁹ ≈ 0.6305 + 0.2942 = 0.925 (3 s.f.). Binomial model stated with n and p."
    },
    cards: [
      [
        "Four conditions for a binomial model?",
        "Fixed n, two outcomes, constant p, independent trials."
      ],
      [
        "Standardising formula?",
        "Z = (X − μ)/σ."
      ],
      [
        "When may B(n, p) be approximated by a normal?",
        "When np > 5 and n(1 − p) > 5."
      ],
      [
        "P(X < 45) with continuity correction?",
        "P(Y < 44.5)."
      ],
      [
        "Geometric distribution P(X = r)?",
        "(1 − p)ʳ⁻¹ p."
      ],
      [
        "Mean of a geometric distribution?",
        "1/p."
      ],
      [
        "How do you find μ and σ from two probabilities?",
        "Write (x − μ)/σ = z for each and solve simultaneously."
      ],
      [
        "P(X ≤ 45) with a continuity correction?",
        "P(Y < 45.5)."
      ]
    ],
    practice: [
      {
        prompt: "30% of seeds of a chilli variety fail to sprout. Ravi plants 10 seeds. (a) State a suitable distribution for the number X that fail, and one assumption you are making. (b) Find P(X ≤ 2). (c) Find the probability that more than 2 fail.",
        outline: "(a) X ~ B(10, 0.3) (1); assumption: seeds fail independently with the same probability (1). (b) 0.7¹⁰ + 10(0.3)(0.7⁹) + 45(0.09)(0.7⁸) (1) = 0.383 (1). (c) 1 − 0.383 = 0.617 (1)."
      },
      {
        prompt: "The times for a coastal fun run are normally distributed. 10% of runners take less than 30 minutes and 20% take more than 60 minutes. (a) Find the mean and standard deviation of the times. (b) Find the probability that a randomly chosen runner takes between 40 and 50 minutes. (c) 8 runners are chosen at random. Find the probability that exactly 3 of them take between 40 and 50 minutes.",
        outline: "(a) (30 − μ)/σ = −1.282 and (60 − μ)/σ = 0.842 (1 each); σ = 14.1 (1), μ = 48.1 (1). (b) z-values −0.574 and 0.134 (1); Φ(0.134) − Φ(−0.574) = 0.553 − 0.283 = 0.270 (1). (c) Y ~ B(8, 0.270) (1); ⁸C₃ × 0.270³ × 0.730⁵ = 56 × 0.01968 × 0.2073 ≈ 0.228 (1)."
      }
    ]
  },
  {
    id: "revision-a2-maths",
    grade: 13,
    title: "A Level revision",
    summary: "Pulling the year together: choosing methods quickly, avoiding common errors and working through mixed exam-style questions.",
    sections: [
      {
        title: "Choosing the right tool",
        body: "Exam questions rarely say which topic they test. Learn to spot the signal:\n\n| You see | Think |\n|---|---|\n| aˣ = b, or x in a power | logarithms |\n| a cos θ + b sin θ | R form |\n| \"show that the root lies between\" | change of sign |\n| fraction with factorised denominator | partial fractions |\n| \"rate of change\", \"proportional to\" | differential equation |\n| x and y given in terms of t | parametric differentiation |\n| a product to integrate | by parts |\n| lines in 3D | r = a + λb, scalar product |\n| z, i, Argand | complex numbers |\n\n**Show that** questions give the answer: every step must be written, and the last line must match exactly.\n\n**Exact answers** (ln 3, π/4, √5) mean no decimals. Otherwise give **3 significant figures** unless told, and angles to 1 decimal place in degrees.\n\nCheck your calculator mode: **radians** for calculus and complex arguments, degrees only when the question uses degrees."
      },
      {
        title: "Common errors to avoid",
        body: "**Algebra and logs**\n- ln(a + b) is **not** ln a + ln b.\n- e^(x + c) = Aeˣ, not eˣ + c.\n- Reject impossible roots like 2ˣ = −3, and say why.\n\n**Trigonometry**\n- Find **all** solutions in the range; check the range after a substitution such as 2θ.\n- sin²x means (sin x)², and it is integrated using the double angle identity.\n\n**Calculus**\n- Forgetting the chain rule factor: d/dx e³ˣ = 3e³ˣ.\n- Losing the minus sign: ∫ sin x dx = −cos x.\n- Forgetting + c, or adding a second constant in differential equations.\n\n**Vectors and complex numbers**\n- Use direction vectors, not position vectors, for the angle between lines.\n- Place the argument in the correct quadrant: sketch first.\n\n**Statistics**\n- Use the continuity correction with the normal approximation.\n- Variance is σ²: in N(40, 16), σ = 4."
      },
      {
        title: "A mixed worked example",
        body: "**Question:** (a) Express 2/((x + 1)(x + 3)) in partial fractions. (b) Hence find the exact value of ∫₀¹ 2/((x + 1)(x + 3)) dx.\n\n**(a)** 2 = A(x + 3) + B(x + 1).\n- x = −1: 2 = 2A, A = 1.\n- x = −3: 2 = −2B, B = −1.\n\nSo the fraction is **1/(x + 1) − 1/(x + 3)**.\n\n**(b)** ∫₀¹ [1/(x + 1) − 1/(x + 3)] dx = [ln(x + 1) − ln(x + 3)]₀¹\n\n= (ln 2 − ln 4) − (ln 1 − ln 3) = ln 2 − ln 4 + ln 3 = **ln(3/2)** ≈ 0.405.\n\n**A revision plan for the last weeks:**\n- One topic a day from your weakest list, then a mixed past-style paper each weekend.\n- Mark your work straight away and write each mistake in a \"never again\" notebook.\n- Time yourself: roughly one minute per mark is a good pace for the pure papers.\n- Practise the formula booklet so you know what is given and what you must remember."
      },
      {
        title: "Worked examples",
        body: "**Example 1: stationary point and area.** The curve y = e²ˣ − 4x.\n(a) Find the exact coordinates of the stationary point and its nature. (b) Find the area between the curve, the axes and x = 1.\n\n(a)\n1. dy/dx = 2e²ˣ − 4 = 0, so e²ˣ = 2 and **x = ½ ln 2**.\n2. y = 2 − 4(½ ln 2) = **2 − 2 ln 2** (≈ 0.614).\n3. d²y/dx² = 4e²ˣ > 0 for every x, so it is a **minimum**.\n\n(b)\n1. The minimum value is positive, so the curve stays above the x-axis.\n2. Area = ∫₀¹ (e²ˣ − 4x) dx = [½e²ˣ − 2x²]₀¹ = (½e² − 2) − ½ = **½e² − 5/2** ≈ 1.19.\n\n**Example 2: a differential equation needing tan⁻¹.** Solve dy/dx = (y + 1)/(1 + x²), given y = 0 when x = 0, and describe y for large x.\n\n1. Separate: ∫ 1/(y + 1) dy = ∫ 1/(1 + x²) dx, so ln(y + 1) = tan⁻¹ x + c.\n2. At x = 0, y = 0: ln 1 = 0 + c, so c = 0.\n3. **y = e^(tan⁻¹ x) − 1**. At x = 1, y = e^(π/4) − 1 ≈ 1.19.\n4. As x → ∞, tan⁻¹ x → π/2, so y → e^(π/2) − 1 ≈ 3.81.\n\n**Example 3: logs in a money problem.** Rs 50 000 grows by 4% a year. When does it first double?\n\n1. 50 000 × 1.04ⁿ > 100 000, so 1.04ⁿ > 2.\n2. n > ln 2 ÷ ln 1.04 = 17.67, so it first doubles after **18 years**."
      },
      {
        title: "Common mistakes",
        body: "These are mistakes of **exam technique** rather than of mathematics, and they cost marks every year:\n\n- **Not answering the question asked.** If it asks for \"the exact value\", a decimal scores less; if it asks for \"the coordinates\", give both x and y.\n- **Skipping steps in \"show that\".** The answer is given, so the marks are for the working: show every line, including the substitution of values.\n- **Ignoring \"hence\".** It tells you to use the previous part; a different method may get no credit.\n- **Losing accuracy.** Rounding in the middle of a calculation can change the third significant figure of the answer. Store values in the calculator memory.\n- **Leaving answers unfinished:** an unsimplified fraction, two logs not combined into one, or an answer without units in a context question.\n- **Spending too long on one part.** Move on and come back; later parts often do not depend on earlier answers."
      },
      {
        title: "Exam tips",
        body: "- **Read the whole question first**; later parts often hint at what an earlier part needs.\n- **Learn what is not in the formula list**: the quotient rule, the trapezium rule, the scalar product and the standard derivatives and integrals in this course.\n- **Check answers quickly**: differentiate an integral, substitute a root back, sketch a probability.\n- **Use spare time well**: re-check signs, calculator mode and that you gave every solution in the range.\n- Key values worth knowing: Φ(1.96) = 0.975, Φ(1.645) = 0.95, ln 2 ≈ 0.693, e ≈ 2.718, and the exact trig values for π/6, π/4 and π/3."
      }
    ],
    facts: [
      {
        name: "Exact answers",
        note: "\"Exact\" means leave in terms of ln, e, π or surds; otherwise 3 significant figures."
      },
      {
        name: "Radians",
        note: "Calculus with trigonometric functions needs angles in radians."
      },
      {
        name: "Show that",
        note: "Every step must be shown and the final line must match the given result."
      },
      {
        name: "Method signals",
        note: "Powers with x → logs; a cos θ + b sin θ → R form; product to integrate → by parts; rate statements → differential equations."
      },
      {
        name: "Hence",
        note: "\"Hence\" means use the result just found; \"hence or otherwise\" allows another method."
      },
      {
        name: "Accuracy",
        note: "Give final answers to 3 significant figures unless told otherwise, keeping more figures during the working."
      }
    ],
    quiz: [
      {
        q: "What is d/dx (tan x)?",
        options: [
          "sec²x",
          "−cosec²x",
          "sec x tan x",
          "cot x"
        ],
        answer: 0,
        why: "d/dx tan x = sec²x."
      },
      {
        q: "What is |6 − 8i|?",
        options: [
          "14",
          "2",
          "√28",
          "10"
        ],
        answer: 3,
        why: "√(36 + 64) = √100 = 10."
      },
      {
        q: "Which statement is true?",
        options: [
          "ln(a + b) = ln a + ln b",
          "ln(ab) = ln a + ln b",
          "ln(a/b) = ln a ÷ ln b",
          "ln(aⁿ) = (ln a)ⁿ"
        ],
        answer: 1,
        why: "The product law: ln(ab) = ln a + ln b."
      },
      {
        q: "Exact value of ∫₀¹ (1/(x + 1) − 1/(x + 3)) dx?",
        options: [
          "ln 2",
          "ln 4",
          "ln(3/2)",
          "ln(2/3)"
        ],
        answer: 2,
        why: "(ln 2 − ln 4) − (0 − ln 3) = ln(2 × 3/4) = ln(3/2)."
      },
      {
        q: "At what value of x does y = e²ˣ − 4x have a stationary point?",
        options: [
          "ln 2",
          "2",
          "½ ln 2",
          "ln 4"
        ],
        answer: 2,
        why: "2e²ˣ − 4 = 0 gives e²ˣ = 2, so x = ½ ln 2."
      },
      {
        q: "What is ∫₀^(π/2) cos²x dx?",
        options: [
          "π/2",
          "½",
          "1",
          "π/4"
        ],
        answer: 3,
        why: "½∫(1 + cos 2x) dx = ½[x + ½ sin 2x] from 0 to π/2 = π/4."
      },
      {
        q: "Which is the solution of dy/dx = (y + 1)/(1 + x²) with y = 0 when x = 0?",
        options: [
          "y = e^(tan⁻¹ x) − 1",
          "y = tan⁻¹ x",
          "y = e^(tan⁻¹ x)",
          "y = ln(1 + x²)"
        ],
        answer: 0,
        why: "ln(y + 1) = tan⁻¹ x + c with c = 0, so y + 1 = e^(tan⁻¹ x)."
      },
      {
        q: "What is the smallest whole number n for which 1.04ⁿ > 2?",
        options: [
          "17",
          "18",
          "25",
          "50"
        ],
        answer: 1,
        why: "n > ln 2 ÷ ln 1.04 ≈ 17.67, so n = 18."
      },
      {
        q: "For Z ~ N(0, 1), which value of z gives P(Z < z) = 0.975?",
        options: [
          "1.645",
          "2.326",
          "1.96",
          "1.282"
        ],
        answer: 2,
        why: "Φ(1.96) = 0.975; 1.645 gives 0.95 and 1.282 gives 0.9."
      },
      {
        q: "What is arg(−√3 − i)?",
        options: [
          "5π/6",
          "π/6",
          "−π/6",
          "−5π/6"
        ],
        answer: 3,
        why: "The point (−√3, −1) is in the third quadrant, at angle π/6 below the negative real axis, so the argument is −5π/6."
      }
    ],
    written: {
      prompt: "(a) Express 2/((x + 1)(x + 3)) in partial fractions. (b) Hence find the exact value of ∫₀¹ 2/((x + 1)(x + 3)) dx, giving your answer as a single logarithm. (c) Give your answer to 3 significant figures.",
      outline: "(a) 2 = A(x + 3) + B(x + 1); A = 1, B = −1; 1/(x + 1) − 1/(x + 3). (b) [ln(x + 1) − ln(x + 3)]₀¹ = (ln 2 − ln 4) − (0 − ln 3) = ln(3/2). (c) 0.405. Log laws used to combine into a single logarithm."
    },
    cards: [
      [
        "\"Exact value\" means…",
        "No decimals: leave ln, e, π or surds."
      ],
      [
        "Calculator mode for calculus?",
        "Radians."
      ],
      [
        "Angle between lines uses…",
        "Direction vectors and the scalar product."
      ],
      [
        "e^(x + c) = ?",
        "Aeˣ, where A = eᶜ."
      ],
      [
        "\"Hence\" means…",
        "Use the result you have just found."
      ],
      [
        "Φ(z) = 0.975 when z = ?",
        "1.96."
      ],
      [
        "Quick check for an indefinite integral?",
        "Differentiate your answer."
      ],
      [
        "How do you finish a context question?",
        "A sentence with units that answers the question asked."
      ]
    ],
    practice: [
      {
        prompt: "The curve y = e²ˣ − 4x has one stationary point. Find its exact coordinates and determine whether it is a maximum or a minimum.",
        outline: "dy/dx = 2e²ˣ − 4 (1); = 0 gives x = ½ ln 2 (1); y = 2 − 2 ln 2 (1); d²y/dx² = 4e²ˣ > 0 (1), so a minimum (1)."
      },
      {
        prompt: "(a) Solve the differential equation dy/dx = (y + 1)/(1 + x²), given that y = 0 when x = 0, giving y in terms of x. (b) Find the value of x for which y = 1, giving your answer to 3 significant figures. (c) State the value that y approaches as x becomes very large, giving an exact answer.",
        outline: "(a) Separate (1); ln(y + 1) = tan⁻¹ x + c (1 each side, 2); c = 0 (1); y = e^(tan⁻¹ x) − 1 (1). (b) e^(tan⁻¹ x) = 2, tan⁻¹ x = ln 2 (1), x = tan(ln 2) = 0.831 (1, radians). (c) tan⁻¹ x → π/2, so y → e^(π/2) − 1 (1)."
      }
    ]
  }
];
