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
        body: "The **modulus** |x| is the size of x without its sign: |5| = 5 and |−5| = 5. The graph of y = |f(x)| is the graph of y = f(x) with every part **below the x-axis reflected above it**.\n\n**Equations:** |2x − 3| = 5 means 2x − 3 = 5 or 2x − 3 = −5, so **x = 4 or x = −1**.\n\n**Simple inequalities:**\n- |x − a| < b means **a − b < x < a + b**. So |x − 2| < 3 gives −1 < x < 5.\n- |x − a| > b means x < a − b or x > a + b.\n\n**Two moduli:** when both sides are moduli, **square both sides** (both sides are never negative, so squaring is safe).\n\nSolve |x + 1| > |2x − 1|:\n\nx² + 2x + 1 > 4x² − 4x + 1 → 0 > 3x² − 6x → 3x(x − 2) < 0 → **0 < x < 2**.\n\nAlways sketch the two graphs to check which region you need."
      },
      {
        title: "Factor and remainder theorems",
        body: "**Remainder theorem:** when a polynomial p(x) is divided by (x − a), the remainder is **p(a)**. When divided by (ax − b), the remainder is **p(b/a)**.\n\n**Factor theorem:** if p(a) = 0, then **(x − a) is a factor** of p(x).\n\n**Worked example:** p(x) = x³ − 2x² − 5x + 6.\n\n- p(1) = 1 − 2 − 5 + 6 = 0, so (x − 1) is a factor.\n- Divide (or compare coefficients): x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6).\n- Factorise the quadratic: **p(x) = (x − 1)(x − 3)(x + 2)**.\n\nThe remainder when p(x) is divided by (2x − 1) is p(½) = ⅛ − ½ − 5/2 + 6 = **25/8**.\n\n**Finding unknowns:** if (x − 2) is a factor of x³ + kx − 4, then 8 + 2k − 4 = 0, so k = −2.\n\nTo find the factors of a cubic, try the divisors of the constant term (±1, ±2, ±3…) first."
      },
      {
        title: "Partial fractions",
        body: "A **proper** algebraic fraction (top degree lower than bottom) can be split into simpler fractions. The form depends on the denominator:\n\n| Denominator | Form |\n|---|---|\n| (x − a)(x − b) | A/(x − a) + B/(x − b) |\n| (x − a)(x − b)² | A/(x − a) + B/(x − b) + C/(x − b)² |\n| (x − a)(x² + c) | A/(x − a) + (Bx + C)/(x² + c) |\n\n**Worked example:** (5x + 1)/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2).\n\nMultiply through: 5x + 1 = A(x + 2) + B(x − 1).\n\n- Put x = 1: 6 = 3A, so **A = 2**.\n- Put x = −2: −9 = −3B, so **B = 3**.\n\nSo the fraction is **2/(x − 1) + 3/(x + 2)**.\n\nIf the fraction is **improper** (top degree equal to or higher than bottom), divide first to get a polynomial plus a proper fraction. Partial fractions are needed later for integration and for binomial expansions."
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
      ]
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
      ]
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
      ]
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
        body: "An **arithmetic progression (AP)** adds a **common difference d** each time: 3, 7, 11, 15, ...\n\n- nth term: **uₙ = a + (n − 1)d**\n- Sum of n terms: **Sₙ = n/2 [2a + (n − 1)d]**\n\nFor 3, 7, 11, ...: the 20th term is 3 + 19 × 4 = **79**; the sum of 20 terms is 10 × (6 + 76) = **820**."
      },
      {
        title: "Geometric progressions",
        body: "A **geometric progression (GP)** multiplies by a **common ratio r**: 2, 6, 18, 54, ...\n\n- nth term: **uₙ = arⁿ⁻¹**\n- Sum of n terms: **Sₙ = a(1 − rⁿ) ÷ (1 − r)**\n- **Sum to infinity** (only if |r| < 1): **S∞ = a ÷ (1 − r)**\n\n8, 4, 2, 1, ...: r = ½, S∞ = 8 ÷ ½ = **16**.\n\nGPs model compound interest and depreciation: a car worth Rs 800,000 losing 15% a year is worth 800,000 × 0.85ⁿ after n years."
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
