// Maths, Grade 7 to Grade 13. Twelve units a level, two skills a unit (a week each).
import type { MathsUnit } from "../types";
import * as m from "./make";
import * as s from "./make-senior";

const u = (t: string, tip: string, a: [string, string, m.Maker], b: [string, string, m.Maker]): MathsUnit => ({ t, tip, s: [{ t: a[0], e: a[1], g: a[2] }, { t: b[0], e: b[1], g: b[2] }] });

export const G7: MathsUnit[] = [
  u("Positive and negative numbers", "Use temperatures or bank balances to make negatives real.", ["Add and subtract", "Move right to add, left to subtract. Subtracting a negative is adding.", m.mix(m.negatives, m.intSub)], ["Multiply and divide", "Same signs give plus, different signs give minus.", m.intMul]),
  u("Powers and prime factors", "Ask for the first ten square numbers from memory.", ["Powers and roots", "3⁴ means 3 × 3 × 3 × 3.", m.mix(m.powers, m.bodmas)], ["Prime factors, HCF and LCM", "Keep dividing by the smallest prime.", m.mix(m.primeFactors, m.hcfLcm(15))]),
  u("Fractions and decimals", "Speed here pays off in every later topic.", ["All four operations", "Same bottom for + and -. Straight across for ×. Flip for ÷.", m.mix(m.fracUnlike, m.fracMul, m.fracDiv)], ["Decimals", "Estimate, then calculate.", m.mix(m.decMul(1, 1), m.decDiv(true), m.fdp)]),
  u("Algebra: writing and simplifying", "Apples and bananas: 3a + 2b cannot be added together.", ["Substitution", "Put the number in place of the letter, in brackets.", s.substitute], ["Like terms", "Collect the same letters together.", s.likeTerms]),
  u("Brackets and equations", "Always check by putting the answer back in.", ["Expand brackets", "Multiply everything inside.", s.expand1], ["One-step equations", "Do the opposite operation to both sides.", s.solve1]),
  u("Two-step equations", "Ask \"What was done last? Undo that first.\"", ["Solve in two steps", "Undo the + or -, then the ×.", s.solve2], ["Equations and substitution", "Check your answer in the first line.", m.mix(s.solve2, s.substitute)]),
  u("Ratio and percentage", "Use family shopping bills for practice.", ["Ratio and proportion", "Find one part first.", m.mix(m.ratioShare, m.proportion, m.ratioSimplify)], ["Percentages", "Increase by 15% means find 115%.", m.mix(m.percentChange, m.profit, m.interest(false))]),
  u("Angles", "Draw every diagram, even a rough one.", ["Parallel lines", "Look for Z (alternate), F (corresponding) and C (co-interior).", s.anglesParallel], ["Triangles and quadrilaterals", "Triangle 180°, quadrilateral 360°.", m.mix(m.angleSum(180, 3, "A triangle has three angles."), m.angleSum(360, 4, "A quadrilateral has four angles."))]),
  u("Coordinates and lines", "Play battleships to practise reading coordinates.", ["Moving on the grid", "Along the corridor (x), then up the stairs (y).", s.coordinates], ["Sequences and rules", "The jump tells you the number in front of n.", m.mix(m.sequence, m.nthTerm)]),
  u("Circles, area and volume", "Measure round a plate and across it, then divide: you get about 3.14.", ["Circles", "Circumference = 2πr. Area = πr².", s.circleParts], ["Area and volume", "Split shapes into parts you know.", m.mix(m.compositeArea, m.areaTriangle, m.volume(12))]),
  u("Averages and charts", "Compare football scores or rainfall over a week.", ["Mean, median, mode, range", "Put the numbers in order first.", m.mix(m.medianMode, m.mean(5, 40))], ["Charts and probability", "Probability is always between 0 and 1.", m.mix(m.barChart(60, 5), m.probability)]),
  u("Sets and mixed problems", "Ask for a full written method on two questions a day.", ["Sets", "∩ means in both. ∪ means in either.", s.sets], ["Mixed review", "Say which topic each question belongs to before starting.", m.mix(s.solve2, m.speed, m.percentChange, m.intMul)]),
];

export const G8: MathsUnit[] = [
  u("Indices", "Write 2³ × 2⁴ out in full once: it shows why we add the powers.", ["Laws of indices", "Multiply: add. Divide: subtract. Power of a power: multiply.", s.indices], ["Standard form", "One digit before the point, then × 10 to a power.", s.standardForm]),
  u("Expanding brackets", "Draw a 2 by 2 grid to keep track of the four products.", ["One bracket", "Multiply every term.", s.expand1], ["Two brackets", "Four products, then collect the x terms.", s.expand2]),
  u("Factorising", "Factorising is expanding backwards. Check by expanding.", ["Common factors", "Take out the biggest number that divides both.", s.factorise1], ["Expand or factorise", "Read the instruction word first.", m.mix(s.factorise1, s.expand2, s.likeTerms)]),
  u("Linear equations", "Encourage one clear line per step.", ["x on both sides", "Move the smaller x term first.", s.solveBoth], ["Inequalities", "Solve like an equation. Flip the sign only when dividing by a negative.", s.inequality]),
  u("Simultaneous equations", "Two unknowns need two facts. Always check in both equations.", ["Adding to remove y", "If the y signs are opposite, add the equations.", s.simultaneous(false)], ["Mixed equations", "Write x and y clearly at the end.", m.mix(s.simultaneous(false), s.solveBoth, s.solve2)]),
  u("Pythagoras", "Check that a door frame is square using 3, 4, 5.", ["Longest side and short side", "a² + b² = c², where c is the longest side.", s.pythagoras], ["Distance between points", "Make a right-angled triangle on the grid.", m.mix(s.midDistance, s.pythagoras)]),
  u("Straight-line graphs", "Steeper line, bigger gradient. Downhill means negative.", ["Gradient", "Change in y over change in x.", s.gradient], ["y = mx + c", "m is the slope, c is where it crosses the y-axis.", s.lineEq]),
  u("Percentages in life", "Look at a bank leaflet and work out the interest.", ["Reverse percentages", "Ask: what percentage is this price?", m.reversePercent], ["Interest", "Simple: the same each year. Compound: interest on interest.", m.mix(m.interest(false), m.interest(true))]),
  u("Polygons and angles", "Walk round a shape: you turn 360° in total.", ["Interior and exterior angles", "Exterior angles add up to 360°.", s.polygon], ["Mixed angles", "Write the reason beside each answer.", m.mix(s.polygon, s.anglesParallel)]),
  u("Volume and circles", "Measure a tin and work out how much it holds.", ["Prisms and cylinders", "Area of the end × length.", s.cylinder], ["Circles", "Radius or diameter? Check first.", s.circleParts]),
  u("Formulae", "Rearranging a formula uses the same steps as solving an equation.", ["Substitution", "Put negatives in brackets.", s.substitute2], ["Change the subject", "Undo operations in reverse order.", s.subjectOf]),
  u("Data and probability", "Ask which average is fairest, and why.", ["Averages", "Median: middle value once in order.", m.mix(m.medianMode, m.mean(6, 50), s.freqMean)], ["Probability and sets", "Probabilities of all outcomes add up to 1.", m.mix(m.probability, s.sets)]),
];

export const G9: MathsUnit[] = [
  u("Factorising quadratics", "Ask: which two numbers multiply to this and add to that?", ["x² + bx + c", "Two numbers that multiply to c and add to b.", s.factorise2], ["Difference of two squares", "a² - b² = (a + b)(a - b).", s.diffSquares]),
  u("Quadratic equations", "A quadratic usually has two answers. Do not stop at one.", ["Solve by factorising", "If two things multiply to 0, one of them is 0.", s.solveQuad], ["Factorise and solve", "Make one side equal to 0 first.", m.mix(s.solveQuad, s.factorise2)]),
  u("Harder simultaneous equations", "Label the equations 1 and 2 and say what you are doing to them.", ["Scaling first", "Multiply to make the y numbers match.", s.simultaneous(true)], ["Equations and inequalities", "Choose the quickest method.", m.mix(s.simultaneous(true), s.inequality, s.solveBoth)]),
  u("Algebraic fractions", "The rules are the same as for number fractions.", ["Simplify", "Factorise, then cancel.", s.algFraction], ["Formulae", "Deal with one step at a time.", m.mix(s.subjectOf, s.substitute2)]),
  u("Trigonometry", "SOH CAH TOA: say it until it is automatic.", ["sin, cos and tan", "Label the sides opposite, adjacent, hypotenuse first.", s.trigRatio], ["Pythagoras and trigonometry", "Two sides known: Pythagoras. A side and an angle: trigonometry.", m.mix(s.trigRatio, s.pythagoras)]),
  u("Similar shapes", "Enlarge a photo: lengths double, area goes up four times.", ["Scale factors", "Length k, area k², volume k³.", s.similar], ["Bearings", "From north, clockwise, three figures.", s.bearing]),
  u("Straight lines", "Sketch the line before calculating.", ["Parallel and perpendicular", "Parallel: same gradient. Perpendicular: multiply to -1.", s.perpendicular], ["Midpoint and distance", "Midpoint: average. Distance: Pythagoras.", m.mix(s.midDistance, s.gradient, s.lineEq)]),
  u("Indices and standard form", "A power of 0 always gives 1.", ["Indices", "Same base only.", s.indices], ["Standard form", "Small numbers have negative powers.", s.standardForm]),
  u("Surds", "Leaving √ in the answer is exact. A decimal is not.", ["Simplify surds", "Find a square number inside.", s.surd], ["Exact answers", "Look for square factors: 4, 9, 16, 25.", m.mix(s.surd, m.powers, s.pythagoras)]),
  u("Money mathematics", "Compare a loan and a savings plan together.", ["Compound interest", "Multiply by 1 + r/100 once for each year.", m.interest(true)], ["Profit, loss, reverse percentages", "Decide what 100% is.", m.mix(m.profit, m.reversePercent, m.percentChange)]),
  u("Functions and sequences", "A function is a machine: number in, number out.", ["f(x)", "Replace every x with the number.", s.functions], ["nth term", "The common difference goes in front of n.", m.nthTerm]),
  u("Statistics and probability", "Check that probabilities on a tree add up to 1.", ["Averages from tables", "Multiply each value by its frequency.", m.mix(s.freqMean, m.medianMode)], ["Two events", "Along the branches: multiply.", s.twoEvents]),
];

export const G10: MathsUnit[] = [
  u("Quadratics", "Expect a few signs to go wrong at first. Check by expanding.", ["Solve quadratics", "Factorise, or use the formula when you cannot.", s.solveQuad], ["The discriminant", "b² - 4ac tells you how many roots.", s.discriminant]),
  u("Completing the square", "This form shows the turning point at once.", ["(x + p)² + q", "Halve the x number, square it, take it away.", s.completeSquare], ["Quadratics mixed", "Pick the method that suits.", m.mix(s.completeSquare, s.factorise2, s.diffSquares)]),
  u("Functions", "fg(x) means do g first.", ["Composite and inverse", "Inverse: undo in reverse order.", s.functions], ["Functions and formulae", "Write each stage.", m.mix(s.functions, s.subjectOf)]),
  u("Indices and surds", "Root first, power second: the numbers stay small.", ["Fraction and negative powers", "The bottom is the root. A minus means one over.", s.fracIndex], ["Surds and indices", "Look for square factors.", m.mix(s.surd, s.indices, s.fracIndex)]),
  u("Trigonometry in any triangle", "Two sides and the angle between: cosine rule.", ["Sine rule, cosine rule, area", "Area = ½ab sin C.", s.sineCosineRule], ["Exact values", "Learn 30°, 45° and 60°.", s.trigExact]),
  u("Circle theorems", "Mark equal angles on the diagram in colour.", ["Angles in circles", "Centre is twice the circumference. Semicircle gives 90°.", s.circleTheorem], ["Arcs and sectors", "Angle over 360 of the whole circle.", s.sector]),
  u("Coordinate geometry", "A quick sketch catches most sign errors.", ["Lines", "y = mx + c.", m.mix(s.lineEq, s.gradient, s.perpendicular)], ["Midpoint and distance", "Use brackets with negative numbers.", s.midDistance]),
  u("Vectors", "A vector is a journey: how far across, how far up.", ["Adding and lengths", "Work with the top and bottom parts separately.", s.vectors], ["Similarity and bearings", "Length, area, volume: k, k², k³.", m.mix(s.similar, s.bearing)]),
  u("Variation", "Find k first, every time.", ["Direct and inverse", "y = kx, y = k/x or y = kx².", s.variation], ["Algebraic fractions", "Factorise before you cancel.", s.algFraction]),
  u("Mensuration", "Write the formula, then the numbers, then the answer with units.", ["Solids", "Volume of a prism = end area × length.", m.mix(s.cylinder, m.volume(15))], ["Circles and sectors", "Leave π in the answer if you can.", m.mix(s.sector, s.circleParts)]),
  u("Sequences and sets", "Check a formula with n = 1.", ["Sequences", "Linear sequences: common difference × n + c.", m.mix(m.nthTerm, m.sequence)], ["Sets", "Draw a Venn diagram.", s.sets]),
  u("Statistics and probability", "Time a past-paper question together.", ["Data", "Use the frequency table carefully.", m.mix(s.freqMean, m.medianMode)], ["Combined events", "And: multiply. Or: add.", s.twoEvents]),
];

export const G11: MathsUnit[] = [
  u("Differentiation", "The derivative tells you the slope of a curve at any point.", ["Differentiate powers", "Multiply by the power, then reduce it by one.", s.diffPower], ["Gradient at a point", "Differentiate, then put in x.", s.gradientAt]),
  u("Tangents and turning points", "At a turning point the slope is zero.", ["Stationary points", "Set dy/dx = 0.", s.stationary], ["Tangents", "Find the point, find the slope, then use y - y₁ = m(x - x₁).", s.tangent]),
  u("Integration", "Integration undoes differentiation. Never forget + c.", ["Integrate powers", "Add one to the power, divide by the new power.", s.integrate], ["Definite integrals", "Top value minus bottom value.", s.definite]),
  u("Quadratic functions", "The discriminant answers \"how many times do they meet?\"", ["Discriminant and roots", "Positive: 2. Zero: 1. Negative: 0.", s.discriminant], ["Completing the square", "The minimum of (x + p)² + q is q.", s.completeSquare]),
  u("Logarithms", "A log asks: what power?", ["Laws of logs", "Add: multiply. Subtract: divide.", s.logs], ["Powers and logs", "Write both sides with the same base.", m.mix(s.logs, s.fracIndex)]),
  u("Radians", "One radian is the angle when the arc equals the radius.", ["Radians, arcs and sectors", "s = rθ and A = ½r²θ.", s.radians], ["Exact values", "Know them in degrees and radians.", s.trigExact]),
  u("Trigonometric equations", "Sketch the graph to find the second answer.", ["Solve in one turn", "Find one angle, then use the quadrant.", s.trigSolve], ["Triangles", "Choose the sine or the cosine rule.", s.sineCosineRule]),
  u("Series", "Write the first three terms before using a formula.", ["Arithmetic series", "nth term a + (n - 1)d.", s.apTerm], ["Geometric series", "nth term ar to the power n - 1.", s.gpTerm]),
  u("The binomial expansion", "Build Pascal's triangle together to see the numbers.", ["Find a coefficient", "nCr × the powers.", s.binomialCoef], ["Choosing and arranging", "Order matters: permutation. Order does not: combination.", s.permComb]),
  u("Kinematics", "Differentiate distance to get speed. Differentiate again for acceleration.", ["Constant acceleration", "v = u + at, s = ut + ½at².", s.kinematics], ["Calculus review", "Rate of change means differentiate.", m.mix(s.gradientAt, s.definite, s.kinematics)]),
  u("Functions and vectors", "Label the domain when you write an inverse.", ["Functions", "f⁻¹ undoes f.", s.functions], ["Vectors", "Length by Pythagoras.", s.vectors]),
  u("Exam review", "Mix topics now. Exams never tell you which method to use.", ["Algebra and graphs", "Pick the method, then work neatly.", m.mix(s.solveQuad, s.simultaneous(true), s.midDistance, s.variation)], ["Shape and data", "Draw, label, write the rule.", m.mix(s.circleTheorem, s.sector, s.twoEvents, s.freqMean)]),
];

export const G12: MathsUnit[] = [
  u("Quadratics and functions", "Ask your child to teach you completing the square.", ["Quadratics", "Use the form that shows what you need.", m.mix(s.completeSquare, s.discriminant)], ["Composite and inverse", "fg means g first.", s.functions]),
  u("Coordinate geometry", "Every question here starts with a sketch.", ["Lines", "Perpendicular gradients multiply to -1.", m.mix(s.perpendicular, s.gradient)], ["Distance and midpoint", "A circle's centre is the midpoint of a diameter.", s.midDistance]),
  u("Circular measure and trigonometry", "Keep the calculator in the right mode.", ["Radians", "π radians is 180°.", s.radians], ["Identities", "Replace sin² with 1 - cos² when it helps.", s.trigIdentity]),
  u("Trigonometric equations", "List every answer in the range asked.", ["Solving", "Use symmetry of the graph.", s.trigSolve], ["Exact values", "No calculator needed.", s.trigExact]),
  u("Series", "Is it a common difference or a common ratio?", ["Arithmetic progressions", "Sum = n/2 [2a + (n - 1)d].", s.apTerm], ["Geometric progressions", "Sum to infinity only if r is between -1 and 1.", s.gpTerm]),
  u("Binomial expansion", "Write the general term first.", ["Coefficients", "nCr × a to the r.", s.binomialCoef], ["Counting", "Slots help: how many choices for each place?", s.permComb]),
  u("Differentiation", "The chain rule: outside first, then inside.", ["The chain rule", "Multiply by the derivative of the bracket.", s.chain], ["Tangents and turning points", "Slope 0 at a stationary point.", m.mix(s.tangent, s.stationary)]),
  u("Integration", "An area under the x-axis comes out negative.", ["Integrate", "Add + c for an indefinite integral.", s.integrate], ["Areas", "Definite integral between the limits.", s.definite]),
  u("Vectors in three dimensions", "Perpendicular means the scalar product is 0.", ["Scalar product", "Multiply matching parts, then add.", s.dot], ["Vectors", "Direction is end minus start.", s.vectors]),
  u("Mechanics", "Draw all the forces with arrows before writing an equation.", ["Motion", "Choose the formula with what you know.", s.kinematics], ["Newton's laws", "Resultant force = mass × acceleration.", s.newton]),
  u("Probability and random variables", "The probabilities in a table always add up to 1.", ["Expected value", "Sum of value × probability.", s.expectation], ["Binomial distribution", "Fixed number of trials, same chance each time.", s.binomialDist]),
  u("Normal distribution and review", "A bell curve sketch with the area shaded saves marks.", ["z-values", "How many standard deviations from the mean?", s.normalZ], ["Mixed review", "Name the topic, then start.", m.mix(s.chain, s.trigIdentity, s.apTerm, s.twoEvents)]),
];

export const G13: MathsUnit[] = [
  u("Differentiation rules", "Write u, v, u' and v' in a box before using a rule.", ["Products, e, ln, sin and cos", "Know each standard derivative by heart.", s.diffRules], ["The quotient rule", "(vu' - uv') over v².", s.quotient]),
  u("Implicit and parametric", "Every y term picks up a dy/dx.", ["dy/dx two ways", "Parametric: dy/dt ÷ dx/dt.", s.parametric], ["Mixed differentiation", "Which rule? Look at the shape of the function.", m.mix(s.diffRules, s.quotient, s.chain)]),
  u("Integration of standard functions", "Differentiate your answer to check it.", ["e, 1/x, sin and cos", "Divide by the number in front of x.", s.intRules], ["Definite integrals", "Square brackets, then top minus bottom.", m.mix(s.definite, s.intRules)]),
  u("Integration by parts", "Choose u so that it gets simpler when differentiated.", ["By parts", "∫u dv = uv - ∫v du.", s.byParts], ["Mixed integration", "Standard result, reverse chain rule or parts?", m.mix(s.byParts, s.intRules, s.integrate)]),
  u("Partial fractions", "Substitute the value that makes one bracket zero.", ["Find A and B", "Cover-up method.", s.partial], ["Algebra review", "Factorise the bottom first.", m.mix(s.partial, s.algFraction, s.binomialCoef)]),
  u("Logarithms and exponentials", "ln and e undo each other.", ["Laws of logs", "The same laws hold for ln.", s.logs], ["Powers", "Take logs of both sides when the unknown is a power.", m.mix(s.logs, s.fracIndex)]),
  u("Trigonometry", "Know the double angle formulas both ways round.", ["Identities", "Start from the harder side.", s.trigIdentity], ["Equations", "Reduce to one trig function first.", m.mix(s.trigSolve, s.trigExact, s.radians)]),
  u("Complex numbers", "Treat i like a letter, then replace i² by -1.", ["Add and multiply", "Collect real and imaginary parts.", s.complexAdd], ["Modulus and conjugate", "z times its conjugate is |z|².", s.complexMod]),
  u("Vectors and lines", "Two lines in space may be parallel, meet or be skew.", ["Scalar product", "cos θ = a·b ÷ (|a||b|).", s.dot], ["Vector review", "Find the length by Pythagoras.", m.mix(s.vectors, s.dot)]),
  u("Differential equations", "Separate: all y on one side, all x on the other.", ["General solutions", "Integrate both sides. One constant is enough.", s.diffEq], ["Numerical methods", "A change of sign shows a root.", s.iterate]),
  u("Further statistics", "Always state the distribution first.", ["Poisson", "Mean and variance are equal.", s.poisson], ["Binomial and normal", "Mean np, variance np(1 - p).", m.mix(s.binomialDist, s.normalZ)]),
  u("Mechanics and final review", "Three timed questions a day is plenty before the exam.", ["Mechanics", "Forces, then F = ma, then motion.", m.mix(s.newton, s.kinematics)], ["Pure review", "Mix everything.", m.mix(s.diffRules, s.intRules, s.trigIdentity, s.partial, s.gpTerm)]),
];
