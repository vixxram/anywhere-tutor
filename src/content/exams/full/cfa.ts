// CFA Level I: the lessons that complete the 2027 topic outline. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Three options for each question. Add questions only at the end of a unit.
export const CFA_FULL = `
## a2 | Standards I and II: professionalism and fair markets | Ethics
Know the law, stay independent, and never trade on what others cannot know.
@notes
- **I(A) Knowledge of the law:** follow the *stricter* of law and Standards. Do not take part in a violation: raise it, then *dissociate* (remove your name, ask for another task, resign if needed). Reporting to the authorities is not always required, but may be wise or required by law.
- **I(B) Independence and objectivity:** refuse gifts that could influence you. Modest gifts and token hospitality are fine. Pay your own travel for company visits where possible. A gift *from a client* must be disclosed to the employer; a gift *from someone who wants influence* is the greater danger.
- **Issuer-paid research:** allowed for a *flat fee* that does not depend on the conclusion, with disclosure.
- **I(C) Misrepresentation:** no guarantees of performance, no false credentials, no *plagiarism*. Quote the source, even for a model or a chart. Facts from recognised statistical services need no citation.
- **I(D) Misconduct:** dishonesty, fraud or deceit that reflects badly on your profession. A private act of civil disobedience is not in itself a breach.
- **I(E) Competence:** act with, and keep up, the skill that the task needs.
- **II(A) Material nonpublic information:** *material* = it would move the price or matter to an investor; *nonpublic* = not yet available to the market in general. Do not act on it or cause others to act.
- **Selective disclosure:** a briefing to a few analysts is *not* public disclosure.
- **Mosaic theory:** a conclusion built from public facts and *nonmaterial* nonpublic facts is allowed. Keep the working papers.
- **Firewall:** information barriers between departments, a restricted list, control of personal trades.
- **II(B) Market manipulation:** false rumours, trades between friendly accounts to show volume, cornering a market. *Intent* to mislead is the key.
@talk
A: Today we take the first two Standards slowly, since ethics is the topic that can tip a borderline result.
B: And the questions are little stories. So let me tell one. Lena finds that her colleague changes client reports. What must she do?
A: Call the regulator?
B: Not necessarily. First she raises it inside, with her supervisor or compliance. If nothing changes, she must step away from the work. Dissociate is the word.
A: Next story. A company flies an analyst to its mine by private jet, as there is no other way to get there.
B: That can be fine if there is truly no commercial transport. A week at the beach on the way back is not fine.
A: And if the company pays the analyst to write a report about it?
B: Allowed, for a flat fee, with clear disclosure. A bonus if the share price rises would be a violation.
A: Now inside information. I overhear in a lift that a merger will be announced tomorrow.
B: It is material, and it is not public. You may not trade, and you may not tell your cousin.
A: But analysts work out surprises all the time.
B: Yes, and that is the mosaic. Public facts plus small facts that would not move the price. The conclusion can be powerful, and it is yours to use.
A: How would I prove it was a mosaic?
B: Keep your notes. A file that shows each piece is your best defence.
@q
? Local law allows a practice that the Standards forbid. What must a member do? | Follow the Standards | Follow the local law | Ask the client to choose | The stricter rule always applies.
? A member learns that a colleague is falsifying reports, and the supervisor does nothing. What must the member do as a minimum? | Dissociate from the activity | Report it to the police at once | Say nothing, as the supervisor knows | The Standards require separation from the violation; outside reporting depends on the law.
? Which form of issuer-paid research is acceptable? | A flat fee that is disclosed | A fee linked to the share price | Shares given after a buy rating | Pay must not depend on the conclusion, and readers must be told.
? An analyst copies a chart from another firm's report and names no source. Which Standard is broken? | Misrepresentation | Market manipulation | Loyalty to the employer | Using others' work without credit is plagiarism.
? Which fact may be used without naming its source? | Inflation from a recognised statistics service | A colleague's valuation model for the same firm | A competitor's price forecast | Widely known factual data from recognised services needs no credit.
? A manager says "I guarantee at least 8% a year on this equity fund". What is wrong? | It misrepresents an uncertain return | It discloses confidential facts | Nothing, if the past return was higher | Equity returns cannot be guaranteed.
? Information is material if it: | would be likely to affect the security's price | was obtained outside office hours | concerns a company in another country | Material facts are those that a reasonable investor would want to know.
? A chief executive tells ten analysts on a call about lower profits before any press release. What is this information? | Still nonpublic | Public, as ten firms know it | Public once the call has ended | Selective disclosure does not make information public.
? What does the mosaic theory allow? | Using public and nonmaterial nonpublic facts together | Using one material nonpublic fact with care | Sharing inside facts with a few clients | No single private piece may be material.
? Which control best stops the flow of inside information inside a bank? | A firewall between departments | A shared open office | A weekly meeting of all teams | Information barriers and restricted lists limit who knows what.
? Two friends trade a thinly traded share back and forth to make it look popular. What is this? | Transaction-based manipulation | A legal liquidity service | A mosaic of trades | They create a false picture of volume.
? A client who is pleased with results gives a manager a costly watch. What must the manager do? | Disclose the gift to the employer | Return it in every case | Hide it to protect the client | Gifts from clients for past work must be disclosed, ideally before they are accepted.

## a3 | Standards III and IV: clients and employers | Ethics
Clients come first, then the employer, then you.
@notes
- **III(A) Loyalty, prudence and care:** the client's interest comes before the employer's and your own. Know *who the client is*: for a pension plan it is the *beneficiaries*, not the manager who hires you.
- **Soft dollars (client brokerage):** commissions belong to the client. Use them only for research that helps the client, and seek *best execution*.
- **Proxy voting:** vote in an informed way in the client's interest, or explain the policy.
- **III(B) Fair dealing:** treat all clients *fairly*, not necessarily *equally*. Premium service levels are allowed if disclosed and if no one is put at a disadvantage. Share new issues *pro rata*; do not keep hot issues for yourself or family.
- **III(C) Suitability:** know the client's return needs, risk tolerance and constraints *before* advising; update the investment policy statement (IPS) at least yearly. Judge each investment in the context of the *whole portfolio*. For a fund, follow the fund's mandate.
- **III(D) Performance presentation:** fair, accurate and complete. Do not show only the best accounts; include closed accounts.
- **III(E) Confidentiality:** covers current, *former* and *prospective* clients. Exceptions: illegal activity, the law requires it, or the client agrees.
- **IV(A) Loyalty to the employer:** no competing work without written consent. Preparing to leave is allowed (registering a firm, renting an office); *soliciting clients* before leaving is not. Do not take records, lists or models. Whistleblowing for the client or the market is permitted.
- **IV(B) Additional compensation:** written consent from *all parties* before accepting pay that may conflict.
- **IV(C) Supervisors:** make reasonable efforts to *prevent and detect* violations. After one: investigate, limit the employee's activity, do not just take a promise.
@talk
A: We've reached clients and employers. Give me the order of loyalty.
B: Client first, employer second, yourself last. Although even before the client comes the integrity of the markets.
A: A company's finance director hires you to run the staff pension plan, and asks you to vote for management at the annual meeting.
B: A classic trap. Your client is not the finance director. It's the workers and pensioners. You vote in their interest.
A: Fair dealing next. I've changed a rating from buy to sell. Can I ring my largest client first?
B: No. Send it to everyone who had the earlier advice at about the same time. You may ring big clients afterwards to discuss it.
A: But fair doesn't mean equal.
B: Right. Clients can pay for more service, as long as everyone knows about it, and nobody is hurt.
A: Somebody calls me and says, "My cousin made money on this option, buy it for me." He's a cautious retiree.
B: You explain that it doesn't suit his policy statement. If he insists, and it's a small amount, you can document it. If it matters to the portfolio, you update the statement first, or reconsider the relationship.
A: And when I leave my job?
B: You can prepare in your own time. You can't call clients while you're still employed. And once you leave, you take your skills, not the files.
A: Even the phone numbers in my memory?
B: Simple knowledge of names is not confidential in itself. The client list is.
@q
? A pension plan's sponsor hires a manager. To whom does the manager owe loyalty? | The plan's beneficiaries | The sponsor's directors | The broker who trades | The plan exists for its members.
? Client commissions are used to buy office furniture for the manager. What is wrong? | Commissions must benefit the client | Furniture must be bought from a client | Nothing, if the furniture is cheap | Client brokerage may pay only for things that help investment decisions for the client.
? A firm offers a premium service with more frequent calls for a higher fee. When is it acceptable? | When it is disclosed and harms no other client | When it is kept secret from others | Never, since all must be treated equally | Fair dealing allows different service levels in the open.
? A new issue is oversubscribed. How should a manager share it out? | Pro rata among the clients it suits | To family accounts first | To the largest and most loyal client only | Allocation must be fair, and staff should not benefit ahead of clients.
? What must come before any recommendation to a new client? | A study of needs, risk and constraints | A guarantee of the target return | A first small trade to test the market | Suitability starts with knowing the client.
? An investment is risky on its own but lowers the risk of the total portfolio. Can it be suitable? | Yes, judge it in the portfolio context | No, each asset must be safe alone | Only if the client signs a waiver | Diversification effects count.
? A firm shows only the returns of its five best accounts. Which duty is breached? | Performance presentation | Referral fees | Record retention | Results must be fair, accurate and complete.
? A former client's tax problems come up over dinner with friends. May the adviser mention them? | No, confidentiality continues | Yes, as the relationship is over | Yes, if no name is known to friends | The duty covers former clients as well.
? Which act breaks the duty to an employer before resigning? | Asking clients to move with you | Renting an office at the weekend | Registering a company name | Preparation is allowed, but solicitation is not.
? A client offers a manager a private bonus if the account beats its benchmark. What is needed? | Written consent from the employer | A verbal note to a colleague | Nothing, as the client is happy | Extra pay may create a conflict, so all parties must agree in writing.
? A supervisor finds that an employee broke the rules. The employee promises to stop. What should the supervisor do? | Investigate and restrict the employee's work | Accept the promise and close the case | Wait for a second violation | A promise alone is not adequate supervision.
? A client demands an unsuitable trade that would change the portfolio in a material way. What should the manager do first? | Discuss updating the policy statement | Carry it out at once without any comment | Close the account that day | The policy must reflect the client's real wishes and ability to take risk.

## a4 | Standards V, VI and VII: research, conflicts and candidates | Ethics
Do the work, show the work, declare the conflict, respect the exam.
@notes
- **V(A) Diligence and reasonable basis:** have adequate research before you recommend. Check third-party and quantitative models: their assumptions, and tests in bad markets. In a group report you may keep your name on it, even if you disagree, if the process was sound.
- **V(B) Communication:** tell clients the basic *format and process*, significant *limitations and risks*, and any *change* to them. Separate *fact from opinion*. A short report is fine if more detail is available on request.
- **V(C) Record retention:** keep records that support your work. Records belong to the *firm*. With no other rule, CFA Institute recommends **7 years**.
- **VI(A) Disclosure of conflicts:** *prominent, plain language*: share ownership, board seats, bonuses, underwriting links. If a conflict cannot be avoided, disclose it.
- **VI(B) Priority of transactions:** clients, then employer, then *personal* trades (including accounts in which you have a beneficial interest). Family members who are ordinary fee-paying clients are treated like *any other client*.
- **Good practice:** pre-clearance of trades, blackout periods, limits on IPOs, copies of statements to compliance.
- **VI(C) Referral fees:** disclose to employer, clients and prospects *before* an agreement, with the *nature and value* of the fee.
- **VII(A) Conduct in the programmes:** no cheating, no sharing of exam content, no use of the CFA Institute name for personal gain. You *may* criticise the programme.
- **VII(B) Reference to the designation:** candidates may say "I am a candidate" or "passed Level I", with no partial designation such as "CFA Level I" after a name. Charterholders must pay dues and sign the yearly statement to use the mark. Never claim superior results because of the charter.
- **Solving a case:** find the duty, find who was harmed, choose the action that prevents, discloses or stops.
@talk
A: Standard Five. I have a hot tip and a deadline. Can I recommend first, and check later?
B: No. You need a reasonable basis first. The depth can vary with the product, but "my friend said so" is not a basis.
A: What about a model that my firm bought from outside?
B: You still have to understand its main assumptions, and ask what happens when markets behave badly.
A: And I must tell clients when I change the model?
B: If the change matters to the process, yes. Promptly. Clients hired a process, not only a person.
A: I write a buy report, and I own the share.
B: Disclose it, clearly, near the front. Better still, many firms simply forbid it.
A: My mother is a client of the firm and pays normal fees. Should I trade for her last, to look clean?
B: That's the surprise. She's a client like any other. Trading for her last would harm her, and that breaks fair dealing.
A: But my own account comes last.
B: Always. Clients, employer, then you.
A: Final one. I passed Level One. Can I put "CFA, Level One" on my card?
B: No. There's no partial designation. You can say in your résumé that you passed Level One of the programme. That's a fact.
A: And can I say it makes me a better stock picker?
B: You can say that the programme taught you a lot. You can't promise better returns.
@q
? How should a member treat a recommendation from an outside research firm? | Check that its method and assumptions are sound | Pass it on, since others are responsible | Rewrite it under a new title | Reasonable basis covers the use of third-party research.
? An analyst disagrees with a group report that had a sound process. What may the analyst do? | Leave their name on the report | Publish a secret counter-report | Change the numbers before release | A reasonable basis matters, not full agreement.
? A manager changes the stock selection model in a major way. What is required? | Prompt notice to clients | A note in the internal file only | Nothing until the yearly review | Clients must know of significant changes to the process.
? A firm has no policy, and the law is silent. How long should records be kept? | Seven years | Two years | One year | This is the recommendation of CFA Institute.
? An analyst moves to a rival. May the analyst take the old research files? | Only with the old employer's consent | Yes, as the analyst wrote them | Yes, if the files are electronic | Records are the property of the firm.
? A member owns shares in a company that she covers. What is the least that she must do? | Disclose the holding prominently | Sell the shares after publication | Hide it to avoid market worry | Readers must be able to judge her objectivity.
? In which order should trades be made? | Clients, employer, personal | Employer, clients, personal | Personal, clients, employer | Clients and employers come before personal gain.
? A manager's father has a normal fee-paying account. How should it be treated? | Like any other client account | After all of the other clients | Before all of the other clients | It should be neither favoured nor harmed.
? When must a referral fee be disclosed to a prospect? | Before any agreement is signed | In the first yearly statement | Only when the prospect asks | The prospect can then judge the cost and any bias.
? Which statement by a candidate is acceptable? | "I passed Level I of the CFA programme" | "I am a CFA, Level I" | "My CFA charter will be confirmed soon" | It states a fact and claims no partial designation.
? Which conduct breaks Standard VII? | Posting exam questions in an online group | Saying that the exam was poorly organised | Telling an employer the exam date | Exam content is confidential; opinions are free.
? What does a blackout period do? | Stops staff from trading before client trades | Closes the market to all investors in a crisis | Hides fees from new clients | It protects clients from front-running.

## b2 | Returns, inflation and benchmarks | Quant
Measure it properly before you judge it.
@notes
- **Building blocks:** nominal rate ≈ real risk-free rate + inflation premium + default risk + liquidity + maturity premiums. Exactly: (1 + nominal) = (1 + real)(1 + inflation).
- **Holding period return:** (P1 − P0 + income) ÷ P0. Link periods by multiplying (1 + R).
- **Arithmetic mean:** best single-period forecast. **Geometric mean:** true compound growth; always ≤ arithmetic. **Harmonic mean:** average cost when you invest equal sums. Order: arithmetic ≥ geometric ≥ harmonic.
- **Annualising:** (1 + R)^(365/days) − 1. Annualising a short return assumes it can be repeated.
- **Continuously compounded:** ln(P1 ÷ P0). These add up over time.
- **Gross return:** before management fees, after trading costs. **Net:** after all fees. **After-tax, real, leveraged** returns follow.
- **Leveraged return:** R + (D ÷ E)(R − cost of debt). It magnifies both ways.
- **Money-weighted return (MWR):** the IRR of the investor's flows. It reflects *timing and size* of deposits.
- **Time-weighted return (TWR):** split at each flow and link. It is the standard for judging a *manager* who does not control the flows.
- **Index weighting:** *price-weighted* (dear shares dominate; the divisor changes on splits), *equal-weighted* (needs rebalancing, tilts to small firms), *market-cap weighted* (tilts to large and overvalued shares), *float-adjusted*, *fundamental-weighted* (value tilt).
- **Price vs total return index:** the total return index adds income reinvested.
@talk
A: Two people own the same fund. One says it made twelve percent, the other says four. Who's lying?
B: Perhaps nobody. The fund's time-weighted return may be twelve. But if the second person put most of her money in just before a fall, her own money-weighted return is four.
A: So which one is for judging the manager?
B: Time-weighted. The manager can't control when clients add money.
A: And for judging my own result?
B: Money-weighted. It's just the internal rate of return of your own deposits and withdrawals.
A: Now averages. A share falls fifty percent, then rises fifty percent.
B: The arithmetic average is zero. Yet a hundred became fifty, then seventy-five. The geometric mean tells the truth: you lost.
A: So the geometric is always lower?
B: Lower or equal. The more it bounces, the wider the gap.
A: And the harmonic one?
B: Think of buying with the same amount each month. You get more shares when they're cheap, so your average cost is the harmonic mean.
A: Last thing. Index weights.
B: Ask what makes a share important in the index. In a price-weighted one, a high price. In a cap-weighted one, a big company. In an equal-weighted one, nothing, all are the same, and you must rebalance often.
@q
? Which return is best for comparing two fund managers? | Time-weighted return | Money-weighted return | Leveraged return | Managers do not control client flows, so their timing must be removed.
? An investor adds a large sum just before a sharp fall. Compared with the time-weighted return, the money-weighted return is: | lower | higher | the same | More money was exposed to the bad period.
? The nominal rate is 6% and inflation is 2%. What is the exact real rate? | 3.92% | 4.00% | 8.12% | 1.06 ÷ 1.02 − 1.
? What is the relation between the means of varying returns? | Arithmetic is above geometric | Geometric is above arithmetic | Harmonic is above arithmetic | The gap grows with volatility.
? An investor spends the same amount on a share each month. Which mean gives the average cost per share? | Harmonic | Arithmetic | Geometric | More shares are bought at low prices.
? A share goes from $50 to $55. What is its continuously compounded return? | 9.53% | 10.00% | 10.52% | ln(55 ÷ 50) = 0.0953.
? Assets return 8%, debt costs 5%, and debt equals equity. What is the leveraged return on equity? | 11% | 13% | 3% | 8% + 1 × (8% − 5%).
? In a price-weighted index, which share has the most influence? | The one with the highest price | The one with the largest value | The one with the highest dividend | Company size plays no part.
? Which index needs the most frequent rebalancing? | Equal-weighted | Market-cap weighted | Price-weighted | Price moves break the equal weights every day.
? How does a total return index differ from a price index? | It includes reinvested income | It leaves out small companies | It is adjusted for inflation | Over long periods the gap is large.
? Which premium pays an investor for lending over a longer time? | Maturity premium | Liquidity premium | Default premium | Longer bonds are more sensitive to changes in rates.
? A return of 2% in 30 days is annualised. What does the result assume? | That the same return repeats all year | That the risk falls as time goes by | That inflation is zero | The assumption is often unrealistic for short periods.

## b3 | Time value of money and no-arbitrage | Quant
Every price is a set of cash flows brought back to today.
@notes
- **Single sum:** PV = FV ÷ (1 + r)^n. With m periods a year use r ÷ m and n × m. Continuous: PV = FV × e^(−rt).
- **Effective annual rate:** (1 + r/m)^m − 1. More compounding gives a higher effective rate.
- **Annuity:** PV = A × [1 − (1 + r)^−n] ÷ r. *Annuity due* (payments at the start) = ordinary annuity × (1 + r).
- **Perpetuity:** A ÷ r. **Growing perpetuity:** next payment ÷ (r − g), if r > g.
- **Zero-coupon bond:** one flow, face ÷ (1 + r)^n. **Coupon bond:** annuity plus face. **Amortising loan:** equal payments; the interest part falls, the principal part rises.
- **Preferred share:** D ÷ r. **Constant growth share:** D1 ÷ (r − g). **Two-stage:** PV of the early dividends + PV of the terminal value.
- **Implied return and growth:** r = D1 ÷ P + g, and g = r − D1 ÷ P. Forward P/E = payout ratio ÷ (r − g).
- **Cash flow additivity:** the PV of a set of flows equals the sum of the PVs. If two identical sets have different prices, arbitrage is possible.
- **Implied forward rate:** (1 + z2)² = (1 + z1)(1 + f). With z1 = 3% and z2 = 4%, f = 5.01%.
- **FX forward:** F = S × (1 + r of the price currency) ÷ (1 + r of the base currency).
- **One-period option:** build a portfolio that pays the same in both states, and discount at the risk-free rate.
@talk
A: If you could keep one idea from the whole of quant, which would it be?
B: That a price today is future cash brought back at a fair rate. Bonds, shares, mortgages, all of it.
A: Let's do it by ear. I'll get a thousand dollars every year for ever, and the rate is five percent.
B: Divide by five percent. Twenty thousand.
A: And if the payment grows by two percent a year?
B: Then divide by the gap, five minus two, three percent. A bit over thirty-three thousand. Growth is worth a lot.
A: What if growth is higher than the rate?
B: Then the formula breaks. No company grows faster than its required return for ever.
A: Where does "no arbitrage" come in?
B: Say you can lend for two years at four percent, or for one year at three and then again. The market must agree on the rate for that second year. It works out at about five.
A: Because otherwise?
B: Otherwise you'd borrow one way, lend the other way, and take free money. Traders close such gaps in seconds.
A: And the mortgage question that comes up each time?
B: The payment is fixed. At first it's mostly interest. Near the end, it's mostly principal. Same payment, different mix.
@q
? What is the value of $500 a year for ever at 8%? | $6,250 | $4,000 | $5,400 | 500 ÷ 0.08.
? A nominal rate of 12% is compounded monthly. What is the effective annual rate? | 12.68% | 12.00% | 12.36% | 1.01 to the power of 12, less 1.
? How does an annuity due compare with an ordinary annuity with the same payments? | It is worth more by the factor (1 + r) | It is worth less by the factor (1 + r) | It has the same value | Each payment comes one period sooner.
? One-year and two-year spot rates are 2% and 3%. What is the one-year rate, one year from now? | About 4.0% | About 2.5% | About 5.0% | 1.03² ÷ 1.02 − 1 = 4.01%.
? A share costs $40, the next dividend is $2, and growth is 4%. What return is implied? | 9% | 5% | 6% | 2 ÷ 40 + 4%.
? A preferred share pays $6 a year for ever, and investors require 7.5%. What is its value? | $80 | $45 | $87 | 6 ÷ 0.075.
? In a level-payment mortgage, what happens to the interest part of each payment? | It falls over time | It rises over time | It stays the same | Interest is charged on a smaller and smaller balance.
? Two sets of identical cash flows sell at different prices. What is possible? | Arbitrage | Amortisation | Capital rationing | Buy the cheap set and sell the dear one.
? A firm pays out 40% of profit, r is 10% and g is 6%. What is the forward P/E? | 10 | 4 | 16 | 0.40 ÷ (0.10 − 0.06).
? Which change lowers the present value of a future sum? | A higher discount rate | A shorter time to payment | A larger future sum | A higher rate makes future money worth less now.
? When can the constant growth model not be used? | When growth is above the required return | When the company pays a dividend | When the dividend is above $1 | The denominator would be negative.
? A zero-coupon bond pays $1,000 in 10 years. The yield is 5%. What is its price? | About $614 | About $500 | About $950 | 1,000 ÷ 1.05^10.

## b4 | Statistics and probability | Quant
Centre, spread, shape, and how to update your mind.
@notes
- **Centre:** mean, *median* (not pulled by outliers), mode. Trimmed and winsorised means limit the effect of outliers.
- **Spread:** range, mean absolute deviation, variance, standard deviation. The *sample* variance divides by n − 1.
- **Downside:** target semi-deviation counts only results below a target. **Coefficient of variation** = standard deviation ÷ mean: risk per unit of return, good for comparing.
- **Skewness:** *positive* = long right tail (mean > median > mode); *negative* = long left tail (small gains, rare big losses). **Kurtosis:** normal = 3; *fat tails* (excess kurtosis > 0) mean more extreme results.
- **Correlation:** covariance ÷ (σx × σy), from −1 to +1. It shows only *linear* links; it is not cause; outliers and spurious links mislead.
- **Expected value:** Σ probability × result. **Conditional expected value** uses the probabilities within a scenario; the total probability rule joins the scenarios.
- **Bayes:** updated probability = [P(news | event) ÷ P(news)] × P(event).
- **Normal distribution:** about 68% within 1σ, 95% within 1.96σ, 99% within 2.58σ. Standardise: z = (x − μ) ÷ σ.
- **Lognormal:** prices cannot fall below zero; if log returns are normal, prices are lognormal.
- **Roy's safety-first ratio:** (expected return − minimum) ÷ σ. Choose the highest.
- **t, chi-square, F:** t has fatter tails than the normal for small samples; chi-square and F are never negative.
@talk
A: A fund has a high average return, and very small ups most of the time. Sounds perfect.
B: Look at the skew. Many small gains and one rare disaster, that's a negative skew. Think of picking up coins in front of a truck.
A: And fat tails?
B: That's kurtosis. Extreme days happen more often than the bell curve says. In finance, that's normal, so to speak.
A: How do I compare a fund in rupees with a share in dollars?
B: Coefficient of variation. Risk divided by average return. No units, so they compare well.
A: Bayes frightens people.
B: It shouldn't. Say one firm in ten is a fraud. Your test flags eighty percent of frauds, but also ten percent of honest firms. A firm is flagged. How worried are you?
A: Eighty percent?
B: Take a hundred firms. Ten frauds, eight flagged. Ninety honest, nine flagged. So seventeen flags, and only eight are real. Under half.
A: So the starting rate matters.
B: That's the whole lesson. Never forget the base rate.
A: And correlation?
B: Zero correlation means no straight-line link. There might still be a curve. And correlation never proves cause.
@q
? A distribution has a mean above its median. How is it skewed? | Positively | Negatively | Not at all | A long right tail pulls the mean up.
? What does positive excess kurtosis mean? | More extreme results than a normal distribution | A lower average than a normal distribution | Results that are never negative | Fat tails matter for risk.
? Fund A: mean 10%, standard deviation 15%. Fund B: mean 6%, standard deviation 6%. Which has less risk per unit of return? | Fund B | Fund A | They are equal | The coefficients of variation are 1.5 and 1.0.
? Covariance is 0.012 and the standard deviations are 0.10 and 0.20. What is the correlation? | 0.60 | 0.06 | 0.24 | 0.012 ÷ (0.10 × 0.20).
? What does a correlation of zero show? | No linear relation | No relation of any kind | Two equal variances | A curved link may still exist.
? 10% of firms fail. A signal appears in 60% of failing firms and 20% of sound ones. What is the chance of failure given the signal? | 25% | 60% | 6% | 0.06 ÷ (0.06 + 0.18).
? About what share of a normal distribution lies within 1.96 standard deviations of the mean? | 95% | 68% | 99% | This gives the usual confidence interval.
? Why is the lognormal distribution used for share prices? | It cannot be negative | It has the same mean and mode | It is symmetric | Prices cannot fall below zero.
? The minimum return wanted is 3%. Which portfolio is best by the safety-first ratio? | Return 11%, σ 10% | Return 15%, σ 20% | Return 8%, σ 10% | Ratios are 0.8, 0.6 and 0.5.
? Which measure is least affected by one extreme value? | Median | Mean | Range | The median depends on position, not on size.
? Why does a sample variance divide by n − 1? | To remove bias | To make it smaller | To allow negative numbers | Dividing by n would understate the true variance.
? The chance of a boom is 40% with EPS of $5, otherwise EPS is $2. What is expected EPS? | $3.20 | $3.50 | $2.80 | 0.4 × 5 + 0.6 × 2.

## b5 | Sampling, estimates and hypothesis tests | Quant
From a small sample to a careful conclusion.
@notes
- **Probability sampling:** *simple random*, *systematic* (every k-th), *stratified* (sample inside each group, used in bond indexing), *cluster* (whole groups are sampled; cheap, less exact). **Non-probability:** convenience, judgement.
- **Central limit theorem:** for large samples (n ≥ 30) the sample mean is about normal, whatever the population's shape, with mean μ and variance σ² ÷ n.
- **Standard error:** σ ÷ √n (or s ÷ √n). Four times the sample halves the error.
- **Confidence interval:** estimate ± reliability factor × standard error. Use *t* when the variance is unknown.
- **Bootstrap:** resample *with* replacement from the data. **Jackknife:** leave one out at a time.
- **Test steps:** state H0 and Ha, choose the statistic, the significance level and the decision rule, compute, decide. The hope or suspicion goes in *Ha*; the equal sign stays in *H0*.
- **Type I error:** reject a true H0 (probability α). **Type II:** keep a false H0 (β). **Power** = 1 − β. A lower α raises β, unless n grows.
- **p-value:** the smallest significance level at which H0 is rejected. Reject if p < α.
- **Which test:** one mean: t. Two independent means: pooled t. Paired data: paired t. One variance: *chi-square*. Two variances: *F*. Correlation: t with n − 2.
- **Non-parametric tests** (Spearman rank, sign tests): for ranks, outliers, or when the assumptions fail.
- **Independence of categories:** chi-square on a contingency table.
- **Statistical is not economic significance:** costs, taxes and risk may eat a tiny gain. **Biases:** data snooping, survivorship, look-ahead, time period.
@talk
A: Somebody shows me a trading rule with a p-value of one percent. Should I invest?
B: First ask how many rules were tried. If they tested a hundred, one would look that good by luck. That's data snooping.
A: And what does the p-value really say?
B: If nothing is going on, results this strong or stronger would come up one time in a hundred. A low p-value is evidence against "nothing is going on".
A: Type one and type two errors. I always mix them up.
B: Think of a smoke alarm. Type one: it rings with no fire. Type two: there's a fire, and it stays silent.
A: Can I have fewer of both?
B: Only with more data. With the same data, a less nervous alarm misses more fires.
A: Why is the central limit theorem such a big deal?
B: It lets us use the bell curve for averages, even if the single values look strange. Thirty observations is the usual rule of thumb.
A: And if I want an error half as big?
B: You need four times the data. The square root is a hard master.
A: So the tiny significant gain might be useless?
B: Exactly. A gain of a tenth of a percent, with trading costs of two tenths, is significant and worthless.
@q
? What is a Type I error? | Rejecting a true null hypothesis | Keeping a false null hypothesis | Using the wrong sample size | Its probability is the significance level.
? A test has a p-value of 0.03. At which level is the null rejected? | 5% | 1% | 2% | Reject when the p-value is below the level.
? Sample size rises from 100 to 400. What happens to the standard error of the mean? | It halves | It falls to a quarter | It doubles | It depends on the square root of n.
? Population variance is unknown and the sample has 20 observations from a normal population. Which distribution is used for the mean? | t with 19 degrees of freedom | Standard normal | F with 20 degrees of freedom | Small samples with unknown variance need the t.
? Which test compares the variances of two normal populations? | F-test | t-test | Sign test | It uses the ratio of the two sample variances.
? What is the power of a test? | The chance of rejecting a false null | The chance of rejecting a true null | The chance of keeping a true null | Power is one minus the chance of a Type II error.
? A manager samples bonds from each sector and maturity group of an index. What is this? | Stratified sampling | Cluster sampling | Convenience sampling | It keeps the groups in the right proportions.
? What does the central limit theorem say about large samples? | The sample mean is about normally distributed | The population becomes normal as n grows | The variance becomes zero | It holds for any population with a finite variance.
? A study uses only funds that still exist today. Which bias is this? | Survivorship | Look-ahead | Time period | Failed funds are missing, so results look too good.
? When is a non-parametric test preferred? | When data are ranks | When data are normal | When the sample is very large | It makes few assumptions about the distribution.
? The sample mean is 5%, the standard error is 1%, and the factor is 1.96. What is the 95% interval? | 3.04% to 6.96% | 4.00% to 6.00% | 1.96% to 8.04% | 5% ± 1.96 × 1%.
? A strategy's gain is statistically significant but smaller than trading costs. What is missing? | Economic significance | Test power | A null hypothesis | A result must also be worth acting on.

## b6 | Simple linear regression | Quant
One line, four assumptions, and how well it fits.
@notes
- **Model:** Y = b0 + b1 X + error. Least squares picks the line with the smallest sum of squared errors.
- **Slope:** covariance(X, Y) ÷ variance(X). **Intercept:** mean of Y − b1 × mean of X.
- **Meaning:** b1 = change in Y for a one-unit change in X. In a market model, b1 is *beta*.
- **Four assumptions:** linearity; *homoskedasticity* (constant error variance); independence of the errors; normal errors.
- **See problems in residual plots:** a curve = non-linearity; a fan = *heteroskedasticity*; waves over time = serial correlation.
- **Sum of squares:** SST = SSR (explained) + SSE (unexplained). **R²** = SSR ÷ SST; in simple regression it equals the squared correlation.
- **Standard error of estimate:** √(SSE ÷ (n − 2)). Lower is better.
- **F-test:** MSR ÷ MSE with 1 and n − 2 degrees of freedom. In simple regression F = t² of the slope.
- **t-test of the slope:** (b1 − hypothesised value) ÷ its standard error, n − 2 degrees of freedom.
- **Indicator (dummy) variable:** X is 0 or 1; the slope is the difference between the two group means.
- **Prediction interval:** forecast ± t × standard error of the forecast. It widens as X moves from its mean.
- **Functional forms:** *log-lin* (ln Y on X: slope = relative change in Y for an absolute change in X), *lin-log*, *log-log* (slope = elasticity).
@talk
A: Give me regression without a single formula.
B: You have a cloud of dots. You draw the line that misses them by the least, in total squared distance. That's it.
A: And the slope?
B: If X goes up by one, Y goes up by the slope, on average. If X is the market's return and Y is your share, the slope is beta.
A: How do I know if the line is any good?
B: R squared. If it's sixty percent, the line explains sixty percent of the movement in Y. The rest is noise, or things that you left out.
A: So high R squared, job done?
B: Not yet. Plot what's left over, the residuals. They should look like random static on an old TV.
A: What if they open up like a fan?
B: Then the error grows with X. That's heteroskedasticity, a long word for "the mistakes are not the same size everywhere".
A: And waves?
B: The errors are linked over time. Common with economic data.
A: Can I use the line to predict far outside my data?
B: You can, but the interval widens the further you go, and the relation may not even hold there. Be modest.
@q
? Covariance of X and Y is 0.03, and the variance of X is 0.02. What is the slope? | 1.5 | 0.67 | 0.0006 | 0.03 ÷ 0.02.
? The estimated line is Y = 2 + 0.8X. What is the forecast of Y when X is 10? | 10 | 28 | 8 | 2 + 0.8 × 10.
? SST is 200 and SSE is 50. What is R squared? | 0.75 | 0.25 | 0.40 | (200 − 50) ÷ 200.
? The residuals spread out as X rises. Which assumption fails? | Homoskedasticity | Linearity | Normal errors | The variance of the errors is not constant.
? In simple regression the correlation is −0.6. What is R squared? | 0.36 | −0.36 | 0.60 | It is the square of the correlation.
? What are the degrees of freedom for the slope's t-test with 42 observations? | 40 | 41 | 42 | n − 2, as two values are estimated.
? The slope is 1.2 with a standard error of 0.4. What is the t-statistic for a null of zero? | 3.0 | 0.33 | 0.48 | 1.2 ÷ 0.4.
? X is 1 for technology firms and 0 for others. What does the slope show? | The difference in mean between the groups | The mean of technology firms | The share of technology firms in the sample | The intercept is the mean of the other group.
? What happens to a prediction interval as X moves away from its mean? | It widens | It narrows | It stays the same | The forecast becomes less certain.
? In a log-log model, what is the slope? | An elasticity | An intercept | A probability | It is the percentage change in Y for a 1% change in X.
? What does least squares minimise? | The sum of squared residuals | The sum of residuals | The number of outlying residuals | Positive and negative errors would cancel without squaring.
? The slope's t-statistic is 4. What is the F-statistic in simple regression? | 16 | 4 | 2 | F equals t squared with one independent variable.

## b7 | Portfolio maths, simulation and data science | Quant
Combine assets, imagine futures, and use big data with care.
@notes
- **Expected portfolio return:** the weighted average of the returns.
- **Two-asset variance:** w1²σ1² + w2²σ2² + 2 w1 w2 ρ σ1 σ2. Risk is below the weighted average when ρ < 1. With ρ = −1 a riskless mix exists.
- **Number of covariances:** n(n − 1) ÷ 2. In a large portfolio, covariance matters more than each asset's own variance.
- **Historical simulation:** uses past data as they were; it cannot show what has not happened. **Bootstrap:** draws again from the past sample. **Monte Carlo:** draws from chosen distributions; good for complex options and pension plans; only as good as its assumptions.
- **Big data:** *volume, velocity, variety*, and also *veracity*. Sources: individuals (posts, clicks), business (exhaust: sales scans), sensors (satellites, phones, internet of things).
- **Machine learning:** *supervised* (labelled data: predict or classify), *unsupervised* (find groups, no labels), *deep learning* (neural networks with many layers).
- **Split the data:** training, validation, test. **Overfitting:** the model learns noise and fails on new data. **Underfitting:** too simple.
- **Black box:** results that are hard to explain; a problem for clients and regulators.
- **Data processing:** capture, curation, storage, search, transfer. **Text analytics** and *natural language processing* read filings, calls and news for tone.
- **In finance:** robo-advice, algorithmic trading, risk analysis, stress tests. Check rights and privacy of alternative data.
@talk
A: I own two shares, and each has a risk of twenty percent. So my portfolio has a risk of twenty?
B: Only if they move in perfect step. If the correlation is lower, the ups of one soften the downs of the other, and the total falls below twenty.
A: And if I own a hundred?
B: Then each share's own risk hardly counts. What counts is how they move together. That's why crises hurt: everything moves as one.
A: Explain Monte Carlo to my grandmother.
B: Imagine playing out your retirement ten thousand times, with different luck each time. Then count in how many of them the money runs out.
A: And historical simulation?
B: You replay the real past. Honest, but it can't show a storm that has never happened.
A: Machine learning. What's the most common mistake?
B: Overfitting. It's like a student who learns last year's answers by heart. Perfect on old papers, lost on the new one.
A: So we keep some data hidden.
B: Exactly. Train on one part, tune on another, and test once on data that the model has never seen.
A: And if nobody can explain why it says "sell"?
B: Then it's a black box. A client or a regulator may not accept that, and neither should you.
@q
? Two shares are perfectly positively correlated. What is the benefit of combining them? | No fall in risk below the weighted average | A riskless portfolio | A higher expected return than either | Diversification needs a correlation below one.
? Weights are 50/50, both standard deviations are 20%, and correlation is 0. What is the portfolio's standard deviation? | 14.1% | 20.0% | 10.0% | √(0.25 × 0.04 × 2) = 0.141.
? How many different covariances are there with 20 assets? | 190 | 400 | 20 | 20 × 19 ÷ 2.
? What is the main limit of historical simulation? | It cannot show events that have not occurred | It needs returns to be normally distributed | It ignores past data | The future may bring something new.
? What does Monte Carlo simulation need from the user? | Assumed distributions of the risk factors | Only the last traded price of each asset | A guarantee of future returns | Bad assumptions give bad results.
? A model does very well on training data and badly on new data. What is this? | Overfitting | Underfitting | Survivorship | It learned noise and not the pattern.
? Which method groups customers with no labels given? | Unsupervised learning | Supervised learning | Linear regression | It looks for structure in the data itself.
? Data from shop scanners and bank records are called: | corporate exhaust | sensor data | primary research | They are a by-product of business.
? What is the use of natural language processing for an analyst? | Reading the tone of many earnings calls | Setting the right coupon for a new bond | Removing the need for data | It turns text into signals.
? Which V refers to the trustworthiness of data? | Veracity | Velocity | Volume | Bad data gives bad conclusions.
? As the number of assets grows, what drives portfolio variance? | The average covariance | The average own variance | The number of trades | Own variances shrink with the square of the weights.
? Why do regulators worry about black box models? | Their decisions are hard to explain | They are always slow | They use only data that is public | Firms must be able to justify their decisions.

## c2 | Firms and market structures | Economics
How much to produce, at what price, and how long the profit lasts.
@notes
- **Economic profit** = revenue − all costs, including the owners' *opportunity cost*. Zero economic profit = normal profit.
- **Best output:** where marginal revenue (MR) = marginal cost (MC) and MC is rising.
- **Breakeven:** price = average total cost (ATC). **Shutdown in the short run:** price below average *variable* cost (AVC). Between AVC and ATC: go on in the short run, leave in the long run.
- **Economies of scale:** long-run average cost falls as size grows (specialisation, bulk buying). **Diseconomies:** it rises (bureaucracy). *Minimum efficient scale* = the lowest point.
- **Perfect competition:** many sellers, same product, free entry; price = MR = MC; zero economic profit in the long run.
- **Monopolistic competition:** many sellers, *differentiated* products, advertising; zero economic profit in the long run, with excess capacity.
- **Oligopoly:** few sellers, high barriers, *interdependent* prices. Models: *kinked demand* (rivals follow cuts, not rises), *Cournot* (each sets quantity), *Nash equilibrium* (no one gains by changing alone), *Stackelberg* (a leader moves first).
- **Collusion is easier** with few firms, similar products and costs, frequent small orders, and certain retaliation.
- **Monopoly:** one seller, very high barriers; price above MC; possible *price discrimination*. Regulators may set price = ATC.
- **Concentration:** *N-firm ratio* (sum of the top shares; blind to mergers among leaders) and *HHI* (sum of squared shares). Neither shows barriers to entry.
@talk
A: A hotel in the low season sells rooms below full cost. Is the owner mad?
B: Not at all. If the price covers the cleaning, breakfast and laundry, each guest still helps to pay the fixed costs. Closing would lose more.
A: So when do you close?
B: When the price doesn't even cover the variable cost. And if it stays below total cost for years, you leave the business.
A: Four market types. Give me one example for each.
B: A wheat farmer is close to perfect competition. Hairdressers are monopolistic competition. Airlines on one route, an oligopoly. The local electricity grid, a monopoly.
A: What's special about the oligopoly?
B: You can't decide alone. If I cut my fare, you cut yours. So everybody watches everybody.
A: And Nash equilibrium?
B: The point where no one can do better by moving alone. It may not be the best result for the group, that's the sad part.
A: Two big firms merge. Which index notices?
B: The HHI, as it squares the shares. The simple four-firm ratio can hardly move if both were already in the top four.
A: Final trap. Zero economic profit means that the owners earn nothing?
B: No. They earn exactly what they could earn elsewhere. That's normal profit, and it's enough to stay.
@q
? Price is above average variable cost but below average total cost. What should a firm do in the short run? | Keep producing | Shut down at once | Raise its price to any level | It covers part of its fixed cost.
? In which market do firms earn zero economic profit in the long run and sell differentiated products? | Monopolistic competition | Monopoly | Oligopoly with a price leader | Free entry removes the profit.
? Four firms have shares of 40%, 30%, 20% and 10%. What is the HHI (as decimals)? | 0.30 | 1.00 | 0.25 | 0.16 + 0.09 + 0.04 + 0.01.
? What does the kinked demand model assume? | Rivals follow price cuts but not rises | Rivals follow price rises but not cuts | Rivals never react to prices | So prices tend to stay stable.
? At its best output, a firm's marginal revenue equals: | marginal cost | average total cost | average variable cost | One more unit would add nothing to profit.
? What makes collusion harder? | Many firms with different products | Few firms with similar costs | Small and frequent orders | It is hard to agree and to detect cheating.
? What is price discrimination? | Charging different buyers different prices | Charging all buyers the lowest price | Refusing to sell to a rival | It needs market power and no resale between buyers.
? A firm earns zero economic profit. What do its owners receive? | A normal return on their capital | No return on their capital | A return above that of rivals | Opportunity cost is already counted.
? Long-run average cost falls as output rises. What is this called? | Economies of scale | Diminishing returns | Excess capacity | Size spreads costs and allows specialisation.
? Which is a Nash equilibrium? | No firm gains by changing its choice alone | All firms earn the highest joint profit | One firm leads and the others copy | It may be worse for all than cooperation.
? In perfect competition, the demand curve that one firm faces is: | horizontal | vertical | steep and falling | The firm can sell all it wants at the market price.
? What is a limit of the four-firm concentration ratio? | It may not react to a merger of two leaders | It is always below one | It needs the marginal cost of each firm | The HHI is more sensitive.

## c3 | Business cycles, fiscal and monetary policy | Economics
Where we are in the cycle, and who is pressing which pedal.
@notes
- **Phases:** *recovery* (output starts to rise from the low, inflation still falling), *expansion* (activity above average growth, hiring), *slowdown* (growth peaks and slows, inflation high), *contraction* (falling output, layoffs).
- **Firms first use overtime and existing machines**, then hire and invest. In a slowdown inventories pile up, so the inventory to sales ratio rises.
- **Credit cycle:** loose credit, rising asset prices, then tight credit. Longer and deeper than the business cycle; linked with property bubbles.
- **Leading:** building permits, new orders, share prices, yield curve slope, expectations. **Coincident:** industrial production, income, sales. **Lagging:** duration of unemployment, unit labour cost, bank prime rate, core inflation.
- **Fiscal tools:** transfers, current spending, capital spending; direct and indirect taxes. **Expansionary:** larger structural deficit. *Automatic stabilisers* act without a law.
- **Multiplier:** 1 ÷ [1 − c(1 − t)]. *Crowding out*: public borrowing lifts rates and pushes private investment out. *Ricardian equivalence*: people save now for future taxes.
- **Debt worry:** if the real interest rate is above real growth, debt to GDP rises.
- **Central bank roles:** issue money, bank to government and banks, lender of last resort, supervise, price stability.
- **Tools:** policy rate, open market operations, reserve requirements, quantitative easing. **Transmission:** bank rates, asset prices, expectations, exchange rate.
- **Good inflation targeting:** *independence, credibility, transparency*. Target often 2%, not 0%, to stay away from *deflation*.
- **Limits:** the *liquidity trap*, the zero lower bound, *bond market vigilantes*, budget deficits.
- **Mix:** easy fiscal + tight monetary = higher rates, bigger public share. Tight fiscal + easy monetary = lower rates, bigger private share.
@talk
A: How would I know, just from walking around, that we're in a slowdown?
B: Warehouses are full. Firms still have staff, but they've stopped hiring. Prices are still rising, though sales are not.
A: And in a recovery?
B: People do overtime, as the boss isn't sure enough to hire yet.
A: Leading and lagging. Is there a trick?
B: Ask, does it look forward? A building permit is about next year. How long people have been unemployed is about the past.
A: Fiscal and monetary, in one line each.
B: Fiscal is the government with its budget. Monetary is the central bank with money and rates.
A: Why don't we just spend our way out of each recession?
B: Three delays. You must see the problem, agree on a law, and wait for it to work. By then, the recession may be over.
A: The central bank is faster.
B: Yes, but it can only make money cheap. If everybody is too scared to borrow, nothing happens. That's the liquidity trap.
A: And why target two percent inflation, not zero?
B: Because zero is too close to deflation. When prices fall, people wait to buy, debts get heavier, and it feeds on itself.
A: So a little inflation is a safety margin.
B: Well put.
@q
? Growth is peaking, inflation is high and inventories are rising. Which phase is it? | Slowdown | Recovery | Contraction | Sales grow more slowly than output.
? Which is a leading indicator? | New orders for machines | Industrial production | Unit labour cost | Orders come before output.
? What do firms do first when demand starts to recover? | Use overtime | Build new plants | Hire many permanent staff | They wait until they are sure.
? How does a credit cycle compare with a business cycle? | It is usually longer and deeper | It is usually shorter | It has the same length and depth | It is tied to property and bank lending.
? Government borrowing raises interest rates, and firms invest less. What is this? | Crowding out | Ricardian equivalence | The liquidity trap | It weakens the effect of fiscal policy.
? Which policy is expansionary? | The central bank buys government bonds | The central bank raises reserve requirements | The government raises income tax | Bond purchases put money into banks.
? What are the three marks of a good inflation-targeting central bank? | Independence, credibility, transparency | Secrecy, speed, size | Profitability, growth, employment | Markets must trust the target.
? What is a liquidity trap? | More money no longer moves the economy | Banks run out of cash in a crisis | The government cannot sell its bonds | People hold money whatever the rate.
? Fiscal policy is tight and monetary policy is easy. What is likely? | Low rates and more private demand | High rates and more public demand | High rates and low private demand | Cheap money helps the private sector.
? The marginal propensity to consume is 0.8 and the tax rate is 25%. What is the fiscal multiplier? | 2.5 | 5.0 | 1.25 | 1 ÷ (1 − 0.8 × 0.75).
? Why do central banks aim for about 2% inflation and not zero? | To keep away from deflation | To reduce the public debt fast | To raise the value of money | A margin is needed for errors and rate cuts.
? The real interest rate on public debt is above real growth. What happens to debt to GDP, other things equal? | It rises | It falls | It is unchanged | The debt grows faster than the economy.

## c4 | Trade and geopolitics | Economics
Why countries trade, why they fight about it, and what it does to portfolios.
@notes
- **Gains from trade:** comparative advantage, scale, variety, competition. **Costs:** jobs in industries that compete with imports, inequality.
- **Tariff:** consumer surplus falls; producers and the government gain; net *deadweight loss*. **Quota:** the same, but the gain may go to foreign holders of licences (*quota rents*). **Export subsidy:** pays exporters; home prices rise. **Voluntary export restraint:** the exporter limits itself.
- **Large country:** a tariff may improve its terms of trade, but world welfare falls.
- **Trade blocs:** *free trade area* (no internal barriers), *customs union* (plus a common external tariff), *common market* (plus free movement of labour and capital), *economic union* (plus common policies), *monetary union* (one currency).
- **Trade creation** replaces costly home goods with imports; **trade diversion** moves imports from a cheap outsider to a dearer member.
- **State actors** and **non-state actors**. Two axes: *cooperation vs non-cooperation*, *globalisation vs nationalism*. Four types: *multilateralism, bilateralism, autarky, hegemony*.
- **Institutions:** IMF (currency stability, short-term help for payment crises), World Bank (development), WTO (trade rules and disputes).
- **Tools:** *national security* (armed force, alliances), *economic* (tariffs, common markets, nationalisation), *financial* (sanctions, currency rules, limits on foreign investment).
- **Geopolitical risk:** *event risk* (a known date), *exogenous risk* (sudden), *thematic risk* (slow: climate, cyber, migration).
- **Judge a risk by** likelihood, *velocity* (speed) and size of impact. Use *scenario analysis* and *signposts*.
@talk
A: If one country is better at everything, why would it trade?
B: Because its time is limited. A surgeon who types fast still hires a typist. Every hour of typing costs her an operation.
A: That's comparative advantage.
B: Yes. Do what you give up least to do.
A: Then why does everyone love tariffs?
B: Because the winners are few and loud, and the losers are many and quiet. A steel tariff helps steel makers a lot, and makes each car a little dearer for all of us.
A: Tariff or quota, does it matter?
B: Prices rise with both. With a tariff, the state gets money. With a quota, the holder of the licence gets it, and that may be a foreigner.
A: Trade blocs. I need a ladder.
B: Free trade area. Then add a common outside tariff, that's a customs union. Add free movement of people and capital, a common market. Add shared policy, an economic union. Add one currency.
A: And geopolitical risk, for an investor?
B: Ask three things. How likely, how fast, how big. An election has a date. A coup doesn't. Climate change creeps.
A: So what do I do with that?
B: Write a few scenarios, choose signposts to watch, and decide in advance what you'd do.
@q
? What do members of a customs union share that a free trade area lacks? | A common external tariff | A common currency | Free movement of workers | It is the next step of integration.
? Who may gain the rents from an import quota? | Foreign holders of the licences | The consumers at home | The home tax office in all cases | Under a tariff the government collects the revenue.
? A bloc makes members buy from a dearer member and not from a cheaper outsider. What is this? | Trade diversion | Trade creation | Autarky | It lowers the benefit of the bloc.
? Which body mainly lends to countries with short-term balance of payments trouble? | IMF | World Bank | WTO | The World Bank finances development.
? A country aims to be self-sufficient, with little trade and little cooperation. What is this? | Autarky | Hegemony | Multilateralism | It is non-cooperative and nationalist.
? An election with a fixed date is which kind of geopolitical risk? | Event risk | Exogenous risk | Thematic risk | The timing is known in advance.
? Which is a financial tool of geopolitics? | Freezing a country's foreign assets | Moving troops closer to a border | Raising a tariff on cars | Sanctions act through the financial system.
? What happens to consumers at home when a small country sets a tariff? | They pay more and lose surplus | They pay less and gain surplus | They see no change | The home price rises by the tariff.
? What does the velocity of a geopolitical risk mean? | How fast it affects portfolios | How likely it is to happen | How long it has been known | Quick shocks leave no time to react.
? Country A gives up 2 cloth for each wine, and country B gives up 4 cloth. Who should make wine? | Country A | Country B | Neither of them | A has the lower opportunity cost.
? Which is the last stage of economic integration listed here? | Monetary union | Common market | Customs union | It adds a single currency.
? What are signposts in geopolitical analysis? | Signs that a scenario is becoming more likely | Official lists of the countries under sanctions | Fixed dates for trade talks | They help investors to act early.

## c5 | Capital flows and exchange rates | Economics
Read a quote, cross it, and move it forward.
@notes
- **Market:** the largest in the world; spot, forward, *FX swaps* (the biggest part). **Sell side:** large dealing banks. **Buy side:** companies, funds, governments, central banks, retail.
- **Nominal vs real:** real rate (A/B) = nominal S(A/B) × CPI of B ÷ CPI of A. A higher real rate = B's goods are dearer for A.
- **Percentage change:** if A/B goes from 1.20 to 1.26, B *gains* 5%. The fall of A = 1.20 ÷ 1.26 − 1 = −4.8%.
- **Regimes, from fixed to free:** no own currency (*dollarisation*, monetary union), *currency board* (100% backing), *fixed peg*, target zone, *crawling peg*, managed float, *independent float*.
- **Capital controls:** limits on flows in or out. Aims: calm the currency, keep strategic assets, allow independent policy. Costs: administration, less foreign capital, evasion.
- **Trade balance link:** exports − imports = (private savings − investment) + (taxes − government spending). A deficit is financed by foreign capital.
- **Cross rate:** (A/C) = (A/B) × (B/C). Invert when needed.
- **Triangular arbitrage** keeps the quoted cross equal to the implied cross.
- **Forward:** F(A/B) = S(A/B) × (1 + rA) ÷ (1 + rB), with the rates adjusted for the period. Higher rate in the *price* currency → forward *premium* for the base.
- **Forward points:** (F − S) × 10,000 for four-decimal quotes (× 100 for yen).
- **Discount trap:** the high-interest currency trades at a forward *discount*; this is not a forecast.
@talk
A: Read this for me: rupees per euro, fifty-two.
B: One euro costs fifty-two rupees. The euro is the base, the thing you're buying. The rupee is the price.
A: The number goes up. Who's stronger?
B: The euro. It costs more. The base gains when the number rises.
A: I have dollars per euro and yen per dollar. I want yen per euro.
B: Multiply. The dollars cancel, like fractions at school.
A: And forwards. My friend says a higher interest currency must rise.
B: It's the opposite in the forward market. If you could earn more interest and also gain on the currency, you'd have free money. So the forward price takes the extra interest away.
A: So the high-rate currency is at a discount.
B: Always, if arbitrage works. It isn't a prediction, only arithmetic.
A: What about regimes? Mauritius, for example.
B: A managed float: the market sets the rate, and the central bank steps in at times. At one end you have countries with no currency of their own. At the other, free floaters.
A: And why would a country control capital?
B: To stop panic money from rushing in and out. It can work for a while, but people find ways round it.
@q
? USD/EUR moves from 1.10 to 1.21. What happened to the euro? | It rose by 10% | It fell by 10% | It rose by 11% | 1.21 ÷ 1.10 − 1; the euro is the base currency.
? USD/EUR is 1.20 and JPY/USD is 150. What is JPY/EUR? | 180 | 125 | 0.008 | 150 × 1.20.
? The spot USD/GBP is 1.25, US rates are 5% and UK rates are 3%. What is the one-year forward? | 1.274 | 1.226 | 1.250 | 1.25 × 1.05 ÷ 1.03.
? A currency has a higher interest rate than another. In the forward market it trades at: | a discount | a premium | the spot rate | Otherwise arbitrage would be possible.
? The spot rate is 1.3000 and the forward is 1.3045. What are the forward points? | +45 | −45 | +4.5 | 0.0045 × 10,000.
? Which system keeps local money fully backed by a foreign currency? | Currency board | Crawling peg | Managed float | The central bank gives up its own monetary policy.
? A country adopts the US dollar as its own money. What is this? | Dollarisation | A target zone | An FX swap | It imports US monetary policy.
? A country imports more than it exports. What must be true? | It receives net capital from abroad | It has a government surplus | Its savings are above its investment | The trade gap must be financed.
? Which is the largest part of the FX market by turnover? | FX swaps | Retail trading | Currency options | They are used to fund and roll positions.
? Prices rise by 10% at home, not abroad, and the nominal rate is unchanged. What happens to home goods in real terms? | They become dearer for foreigners | They become cheaper for foreigners | They cost the same for foreigners | The real exchange rate has changed.
? What is a common cost of capital controls? | Less foreign investment | Faster trade growth | A freer currency | Investors fear that they cannot take money out.
? What does triangular arbitrage do? | Keeps cross rates in line | Fixes the inflation rate | Sets the forward premium | Three trades capture any gap between quotes.

## d2 | Income statements and earnings per share | FSA
When a sale is a sale, what is a one-off, and how thin the profit is spread.
@notes
- **Framework of an analysis:** purpose, collect data, process, interpret, conclude, follow up.
- **Sources:** yearly and interim reports, notes, management commentary (MD&A), auditor's report (*unqualified*, *qualified*, *adverse*, *disclaimer*), filings, proxy statements, industry data.
- **Revenue, five steps:** identify the contract, the performance obligations, the transaction price, allocate it, recognise it as (or when) each obligation is met. *Control* passes to the customer.
- **Over time or at a point:** long contracts by progress. **Principal** shows gross revenue; **agent** shows only the commission.
- **Expenses:** matching (cost of goods sold), *period costs*, *capitalise or expense*. Capitalising raises profit now, lowers it later; operating cash flow looks higher, investing cash flow lower.
- **Capitalised interest** during construction: add it back when computing interest coverage.
- **Unusual items:** *discontinued operations* are shown after tax, below continuing profit. *Change in policy*: restate the past. *Change in estimate*: only the future. *Error*: restate.
- **Basic EPS:** (net income − preference dividends) ÷ weighted average ordinary shares. Splits and share dividends apply to *all* periods.
- **Diluted EPS:** *if-converted* for bonds (add back after-tax interest) and preferred (add back dividends); *treasury stock method* for options: extra shares = N × (1 − exercise price ÷ average price).
- **Antidilutive** securities raise EPS: leave them out. Diluted ≤ basic.
- **Common-size:** each line ÷ revenue. Watch gross, operating and net margins.
@talk
A: A software firm sells a three-year licence with support and gets all the cash today. Is it all revenue today?
B: No. Ask what was promised. The software may be delivered now, but the support is delivered over three years. So part of the money waits, as deferred revenue.
A: And a travel website that sells a hotel night for a hundred and keeps ten?
B: It's an agent. Revenue is ten, not a hundred. Watch that, as it changes every margin.
A: Capitalise or expense. Why do analysts care?
B: Because it moves profit in time. Put a cost on the balance sheet, and today's profit looks better. It also moves the cash from operating to investing.
A: So operating cash flow looks prettier.
B: Yes, with the same cash in the bank.
A: Let's do earnings per share without paper.
B: Profit, minus what goes to preference shareholders, divided by the average number of shares. New shares in the middle of the year count for half.
A: But a share split counts for the whole year.
B: Because nobody paid anything. It's just a cake cut in smaller slices.
A: And diluted?
B: Imagine that everyone who can turn paper into shares does so, if it lowers the figure. If it raises the figure, leave it out.
@q
? When is revenue recognised for goods? | When control passes to the customer | When the customer has paid the cash | When the order is signed | Cash may come earlier or later.
? A website sells tickets for a theatre and keeps 10%. What revenue does it show? | Its commission only | The full ticket price | The ticket price less tax | It acts as an agent.
? A firm capitalises a cost that a rival expenses. In the first year, its net income is: | higher | lower | the same | Only part of the cost reaches profit through depreciation.
? What is the effect of capitalising a cost on operating cash flow in that year? | It is higher | It is lower | It is unchanged | The payment moves to investing activities.
? A company changes the useful life of a machine. How is this treated? | In current and future periods only | By restating all past periods | As a discontinued operation | It is a change of estimate.
? Net income is $500,000, preference dividends are $50,000, and the average number of shares is 150,000. What is basic EPS? | $3.00 | $3.33 | $3.67 | 450,000 ÷ 150,000.
? A firm had 100,000 shares and made a 2-for-1 split in October. How many shares are used for the year? | 200,000 | 125,000 | 100,000 | A split is applied to the whole period.
? There are 10,000 options at $30, and the average price is $40. How many shares does the treasury method add? | 2,500 | 7,500 | 10,000 | 10,000 × (1 − 30 ÷ 40).
? Converting a bond would raise EPS. What should be done for diluted EPS? | Leave the bond out | Include it in full | Include half of it | It is antidilutive.
? Where are discontinued operations shown? | After continuing operations, net of tax | Within operating expenses, before tax | Only in the notes | This lets users see the part that will go on.
? An auditor disagrees with a material but limited matter. Which opinion is given? | Qualified | Adverse | Disclaimer | An adverse opinion means that the statements as a whole are not fair.
? Interest was capitalised in the building of a plant. How should coverage be adjusted? | Add it to interest expense | Subtract it from interest expense | Ignore it in all cases | The firm really pays that interest.

## d3 | Balance sheets | FSA
What it owns, what it owes, and how each is measured.
@notes
- **Limits:** a balance sheet mixes cost, amortised cost and fair value, at one date; many intangibles are missing.
- **Current:** expected to be used or settled within a year or the operating cycle. *Liquidity-based* layout is used by banks.
- **Receivables:** net of the allowance for doubtful accounts. A lower allowance lifts profit.
- **Intangibles:** *identifiable* (patents, licences) or not (*goodwill*). Internally generated brands and *research* are expensed. IFRS may capitalise *development* costs if strict tests are met; US GAAP mostly expenses, with exceptions for software.
- **Goodwill:** purchase price − fair value of net identifiable assets. Not amortised; tested for *impairment* each year. A bargain purchase gives a gain.
- **Analyst's adjustment:** remove goodwill to compare firms that grew by purchase with those that grew by themselves.
- **Financial assets:** *amortised cost* (hold to collect), *fair value through OCI* (collect and sell; equity by election under IFRS), *fair value through profit or loss* (trading, others).
- **Non-current liabilities:** loans at amortised cost, deferred tax liabilities, leases.
- **Equity:** paid-in capital, *treasury shares* (reduce equity, no vote, no dividend), retained earnings, *accumulated OCI*, non-controlling interest.
- **Common-size:** each item ÷ total assets.
- **Liquidity:** current ratio, quick ratio (no inventory), cash ratio. **Solvency:** debt to equity, debt to assets, financial leverage (assets ÷ equity).
@talk
A: Why is the most famous brand in the world not on its owner's balance sheet?
B: Because it was built inside the firm. Nobody can measure its cost reliably, so the rules say, expense it.
A: But if a rival buys the firm?
B: Then the brand appears on the buyer's balance sheet at fair value, and what's left over becomes goodwill.
A: So two equal firms can look very different.
B: Yes. One grew by itself, one by shopping. That's why analysts often strip goodwill out.
A: Goodwill isn't written down each year?
B: Not in small steps. It's tested each year, and if the business is worth less, there's a big write-off. It's a confession that they paid too much.
A: And financial assets? Three boxes, right?
B: Ask what the firm wants to do. Just collect the interest: amortised cost. Collect and perhaps sell: fair value, with gains parked in other comprehensive income. Trade: straight through profit.
A: What does the current ratio not tell me?
B: Quality. A current ratio of two is no use if the stock is unsaleable. So look at the quick ratio, and then at cash.
A: A picture on one day.
B: Exactly. A photo, not a film. Firms tidy up before the photo.
@q
? A company pays $90m for a firm whose net identifiable assets have a fair value of $70m. What is goodwill? | $20m | $90m | $160m | Price less fair value of net identifiable assets.
? How is goodwill treated after a purchase under IFRS? | Tested for impairment at least yearly | Amortised over 10 years | Revalued upwards when profits rise | Impairments of goodwill are never reversed.
? Which cost is always expensed under IFRS? | Research | Development that meets the tests | A purchased patent | The benefits of research are too uncertain.
? A bond is held only to collect interest and principal. How is it measured? | Amortised cost | Fair value through profit or loss | Net realisable value | The business model is to hold and collect.
? Where do gains go on a debt instrument that is held to collect and to sell? | Other comprehensive income | Retained earnings directly | Revenue | They move to profit when the asset is sold.
? What is the effect of treasury shares? | They reduce equity | They are an asset | They receive dividends | They are the firm's own shares bought back.
? Current assets are $300, inventory is $120, and current liabilities are $150. What is the quick ratio? | 1.2 | 2.0 | 0.8 | (300 − 120) ÷ 150, with no prepaid items.
? Why might an analyst remove goodwill? | To compare firms that grew in different ways | To raise the current ratio of both firms | To follow a rule of IFRS | It exists only for firms that bought others.
? What does a liquidity-based balance sheet suit best? | A bank | A car maker | A farm | Current and non-current items mean little for banks.
? A firm lowers its allowance for doubtful accounts. What happens to profit? | It rises | It falls | It is unchanged | The bad debt expense is smaller.
? Total assets are $500 and equity is $200. What is financial leverage? | 2.5 | 0.4 | 1.5 | Assets ÷ equity.
? Why is a well-known internally built brand not shown as an asset? | Its cost cannot be measured reliably | It has no real value to the firm | It belongs to the customers | The rules require the costs to be expensed.

## d4 | Cash flow statements | FSA
Profit is an opinion; cash needs classifying.
@notes
- **Operating (CFO):** customers, suppliers, staff, tax, trading securities. **Investing (CFI):** long-term assets, other firms' securities. **Financing (CFF):** own shares, dividends paid, borrowing.
- **IFRS choices:** interest and dividends *received*: CFO or CFI; *paid*: CFO or CFF. **US GAAP:** interest paid and received and dividends received = CFO; dividends paid = CFF. (IFRS 18 narrows these choices from 2027.)
- **Non-cash deals** (shares for a building) are only disclosed.
- **Indirect method:** net income + non-cash charges (depreciation) − gains on sale + losses − *increase* in receivables and inventory + *increase* in payables.
- **Direct method:** cash from customers = revenue − increase in receivables (+ increase in deferred revenue). Cash to suppliers = cost of goods sold + increase in inventory − increase in payables.
- **CFI from a sale:** the cash received, not the gain. Proceeds = carrying amount + gain.
- **Free cash flow to the firm:** FCFF = CFO + interest × (1 − t) − capital expenditure (under US GAAP), or net income + non-cash charges + interest(1 − t) − fixed capital − working capital investment.
- **Free cash flow to equity:** FCFE = CFO − capital expenditure + net borrowing.
- **Ratios:** cash flow to revenue, cash return on assets, *cash to income* (CFO ÷ operating income), debt coverage (CFO ÷ total debt), interest coverage [(CFO + interest + tax paid) ÷ interest].
- **Good sign:** CFO above net income over time. **Bad sign:** profit up, CFO down.
@talk
A: A company reports a record profit and goes bankrupt a month later. How?
B: Easily. It sold everything on credit. Profit counts the sale. Cash waits for the customer.
A: So we go to the cash flow statement.
B: Yes, and most firms use the indirect method. Start with net income, and remove everything that isn't cash.
A: Depreciation?
B: Add it back. No money left the bank.
A: A gain on selling a truck?
B: Take it out. The whole cash price belongs in investing.
A: Receivables went up.
B: Subtract. You've sold, but not been paid. Think of it as lending to your customers.
A: And payables went up?
B: Add. Your suppliers are lending to you.
A: What is free cash flow, in words?
B: What's left after running the business and replacing or adding machines. To the firm means for everybody who gave money. To equity means after the lenders are dealt with.
A: One warning sign?
B: Profit climbs year after year, and operating cash flow doesn't follow. Ask why, and don't accept a vague answer.
@q
? Net income is $80, depreciation is $20, and receivables rose by $15. What is operating cash flow? | $85 | $115 | $75 | 80 + 20 − 15.
? Equipment with a carrying amount of $40 is sold at a gain of $10. What is the investing inflow? | $50 | $40 | $10 | Proceeds are carrying amount plus gain.
? How is a gain on the sale of land treated in the indirect method? | Subtracted from net income | Added back to net income | Ignored | The full proceeds are shown under investing.
? Under US GAAP, interest paid is classified as: | operating | financing | investing | IFRS has allowed a choice.
? Where do dividends paid go under US GAAP? | Financing | Operating | Investing | They are payments to owners.
? Revenue is $900 and receivables fell by $30. How much cash came from customers? | $930 | $870 | $900 | Collections were higher than sales.
? Cost of goods sold is $500, inventory rose by $40, and payables rose by $25. What was paid to suppliers? | $515 | $565 | $485 | 500 + 40 − 25.
? CFO is $200, capital expenditure is $90, and net borrowing is $30. What is FCFE? | $140 | $110 | $80 | 200 − 90 + 30.
? A firm swaps its own shares for a building. How is it shown? | In a note, as a non-cash deal | As an investing cash outflow | As a financing inflow | No cash moved.
? CFO is $300, interest paid is $50, tax is 30%, and capital expenditure is $120 (US GAAP). What is FCFF? | $215 | $230 | $180 | 300 + 50 × 0.7 − 120.
? Net income grows for years while operating cash flow falls. What does it suggest? | Low earnings quality | A strong cash position | Fast debt repayment | Sales may not be turning into cash.
? Which ratio shows how operating profit turns into cash? | Cash to income | Debt to equity | Current ratio | CFO divided by operating income.

## d5 | Inventories and long-lived assets | FSA
Methods that change profit without changing the business.
@notes
- **Methods:** specific identification, *FIFO*, weighted average, *LIFO* (US GAAP only).
- **Rising prices, stable stock:** FIFO gives *lower* cost of sales, *higher* profit, tax and closing inventory. LIFO gives the opposite, with *higher cash flow* due to lower tax.
- **LIFO reserve:** FIFO inventory − LIFO inventory. FIFO cost of sales = LIFO cost of sales − change in the reserve. **LIFO liquidation:** old low costs flow into profit; not sustainable.
- **Measurement:** IFRS: lower of cost and *net realisable value*; write-ups back to cost are allowed. US GAAP: write-ups are not allowed.
- **Periodic vs perpetual:** the same result for FIFO; may differ for others.
- **Signals:** inventory growing faster than sales = weak demand or obsolescence.
- **Depreciation:** straight line, accelerated (higher charge at first), units of production; component method under IFRS. Longer lives and higher residual values raise profit.
- **Revaluation model** (IFRS only): increase to OCI, unless it reverses an earlier loss in profit. **Investment property:** cost or fair value through profit.
- **Impairment, IFRS:** if carrying amount > *recoverable amount* (higher of fair value less costs to sell and value in use), write down. May be reversed, not for goodwill. **US GAAP:** two steps: test undiscounted cash flows, then write down to fair value; no reversal for assets held for use.
- **After a write-down:** lower assets and equity, lower depreciation, *higher* future ROA and turnover. No effect on cash.
- **Asset age:** accumulated depreciation ÷ depreciation expense = average age; net PP&E ÷ depreciation expense = remaining life.
@talk
A: Two identical shops, same stock, same sales. One uses FIFO, one uses LIFO. Prices are rising.
B: FIFO sells the old cheap stock first, on paper. So the cost is low and the profit is high. LIFO sells the new dear stock, so profit is low.
A: Which has more cash?
B: LIFO. Lower profit, less tax, more cash. The accounts look worse, and the bank account looks better.
A: And why can't I use it under IFRS?
B: It isn't allowed. So when you compare an American firm with a European one, use the LIFO reserve to convert.
A: A write-down. The company says, "It's only paper."
B: It's true that no cash leaves. But it tells you that past decisions were poor. And the years after look better, as the depreciation is smaller.
A: So return on assets jumps after a bad year.
B: Yes, that's sometimes called a big bath. Take all the pain at once, then shine.
A: How do I see if a factory is old?
B: Accumulated depreciation divided by the yearly charge. It tells you roughly how many years have been used up.
A: And if it's old?
B: Then expect a big bill for new machines, soon.
@q
? Prices are rising. Which method gives the highest net income? | FIFO | LIFO | Weighted average | Old, lower costs go to cost of sales.
? Prices are rising. Why may LIFO give a higher operating cash flow? | Less tax is paid | Fewer goods are bought | Customers pay sooner | Lower profit means lower tax.
? The LIFO reserve rose from $50 to $65, and LIFO cost of sales is $400. What is FIFO cost of sales? | $385 | $415 | $335 | 400 − 15.
? Under IFRS, at what amount is inventory shown? | Lower of cost and net realisable value | Higher of cost and market value | Replacement cost | Losses are recognised early.
? Inventory was written down and its value recovers. What does US GAAP allow? | No write-up | A write-up to fair value | A write-up to old cost | IFRS allows a reversal up to cost.
? What is the recoverable amount under IFRS? | The higher of fair value less costs to sell and value in use | The lower of cost and fair value | The undiscounted sum of all the future cash flows | It is what the firm can get by selling or using it.
? What happens to return on assets in the years after a write-down? | It tends to rise | It tends to fall | It cannot change | Assets and depreciation are lower.
? A revaluation raises land from $100 to $130 for the first time (IFRS). Where does the gain go? | Other comprehensive income | Net income of the year | Revenue | It becomes a revaluation surplus.
? Accumulated depreciation is $60m, and the yearly charge is $12m. How old are the assets on average? | 5 years | 7.2 years | 12 years | 60 ÷ 12.
? In early years, how does accelerated depreciation compare with straight line? | Lower profit | Higher profit | The same profit | The charge is higher at first.
? Inventory grows by 30% while sales grow by 5%. What may this show? | Falling demand or obsolete goods | Excellent stock control | An aggressive write-down of stock | A later write-down is possible.
? A LIFO firm sells more than it buys for the year in a time of rising prices. What is the effect on profit? | It rises for a time | It falls for good | It does not change | Old low costs flow into cost of sales.

## d6 | Leases, pensions, share pay and income tax | FSA
Promises that sit between profit and the balance sheet.
@notes
- **Lessee under IFRS:** nearly all leases give a *right-of-use asset* and a *lease liability*; expense = depreciation + interest (higher at first). Short or low-value leases are exempt.
- **Lessee under US GAAP:** *finance lease* (as above) or *operating lease* (asset and liability on the balance sheet, but one straight-line expense).
- **Lessor:** *finance (sales-type) lease*: removes the asset, shows a receivable and interest income. *Operating lease*: keeps the asset, shows rent and depreciation.
- **Defined contribution plan:** expense = the contribution. The *employee* bears the risk. **Defined benefit plan:** net obligation or asset = plan assets − present value of the obligation; the *employer* bears the risk.
- **Benefit cost, IFRS:** service cost and net interest in profit; *remeasurements* in OCI, never moved to profit.
- **Share-based pay:** fair value at *grant date*, spread over the vesting period. More equity, lower profit, dilution; no cash.
- **Taxable profit ≠ accounting profit.** *Permanent* differences (fines) change the effective rate. *Temporary* differences create deferred tax.
- **Deferred tax liability (DTL):** tax is paid later (tax depreciation faster than book). **Deferred tax asset (DTA):** tax is paid earlier, or losses carried forward.
- **DTL** = (carrying amount − tax base) × rate for an asset. A rate *rise* increases both DTLs and DTAs.
- **DTA doubt:** US GAAP uses a *valuation allowance*. If a DTL will never reverse, analysts may treat it as equity.
- **Rates:** statutory; *effective* = tax expense ÷ pre-tax income; *cash* = tax paid ÷ pre-tax income.
@talk
A: Years ago, airlines leased most of their planes, and you couldn't see it. Now?
B: Now it's on the balance sheet. A right to use the plane on one side, a debt on the other.
A: Same total cost?
B: Over the whole lease, yes. But under the international rules, the early years carry more, since interest is high at first.
A: Pensions. Who sleeps badly?
B: In a defined contribution plan, the employee. The firm pays its share and it's done. In a defined benefit plan, the firm has promised an income for life. If markets fall, it must fill the hole.
A: Deferred tax. Please, slowly.
B: The tax office lets you write off a machine in two years. Your accounts say five. So today you pay less tax than your accounts would suggest. You'll pay it later. That "later" is a deferred tax liability.
A: And an asset?
B: The opposite. You've paid already, or you have losses that will save tax in the future.
A: If the tax rate goes up?
B: Then both get bigger. Good if you have assets, bad if you have liabilities.
A: And share options for staff. No cash, so no cost?
B: There is a cost. The owners give away a piece of the firm. So it goes through profit, spread over the years the staff must stay.
@q
? How does a lessee under IFRS show a five-year office lease? | An asset and a liability | Rent expense only | A note with no figures | Only short or low-value leases are exempt.
? For a finance lease, how does the total expense in the first year compare with the last year? | Higher | Lower | The same | Interest is highest at the start.
? Who bears the investment risk in a defined benefit plan? | The employer | The employee | The auditor | The firm must cover any shortfall.
? Plan assets are $80m, and the obligation is $100m. What is shown? | A net liability of $20m | A net asset of $20m | A liability of $100m | The difference is the funded status.
? When is the value of employee share options measured? | At the grant date | At the exercise date | At each sale of a share | The cost is then spread over the vesting period.
? Tax depreciation is faster than book depreciation. What arises? | A deferred tax liability | A deferred tax asset | A permanent difference | Less tax now, more tax later.
? An asset has a carrying amount of $100 and a tax base of $60. The rate is 25%. What is the deferred tax liability? | $10 | $25 | $15 | (100 − 60) × 25%.
? The tax rate rises. What happens to a deferred tax liability? | It rises | It falls | It is unchanged | Future payments will be taxed at the new rate.
? A fine is never deductible for tax. What kind of difference is it? | Permanent | Temporary | Deferred | It changes the effective tax rate and creates no deferred tax.
? Tax expense is $30, tax paid is $24, and pre-tax income is $120. What is the effective tax rate? | 25% | 20% | 30% | 30 ÷ 120.
? A deferred tax liability is not expected to reverse. How may an analyst treat it? | As equity | As a current liability | As revenue | It will not lead to a cash payment.
? What does a rising valuation allowance on deferred tax assets suggest? | Doubt about future profits | Higher future tax rates | Faster depreciation | The firm may not have enough profit to use the asset.

## d7 | Financial reporting quality | FSA
Good profits, or good make-up?
@notes
- **Two questions:** is the *report* useful and faithful? Are the *earnings* high enough and sustainable? High-quality earnings need high-quality reporting to be seen.
- **Spectrum:** GAAP and sustainable; GAAP but low-quality earnings; within GAAP but *biased* choices; *earnings management*; non-compliant accounting; fictitious transactions.
- **Aggressive:** lifts results now. **Conservative:** lowers now, may lift later. Both are biases; *neutral* is best.
- **Three conditions of fraud:** *motive* (pressure, bonuses, covenants), *opportunity* (weak controls, weak board), *rationalisation*.
- **Common tricks:** *channel stuffing*, *bill and hold*, early revenue, capitalising expenses, long useful lives, low allowances, LIFO liquidation, "cookie jar" reserves, *big bath* write-offs, moving losses to OCI or "non-recurring".
- **Cash flow tricks:** *stretching payables*, selling receivables, moving payments from operating to investing.
- **Non-GAAP figures:** "adjusted" profit. US rules ask for a reconciliation and equal prominence for the GAAP figure. Read what is left out, each time.
- **Warning signs in revenue:** growth out of line with peers, receivables up faster than sales, days of sales outstanding rising, many fourth-quarter sales, barter deals, related parties.
- **Warning signs in cash:** CFO ÷ net income below 1 or falling.
- **Other signs:** falling inventory turnover, unusual margins, frequent "one-offs", auditor changes, delay in filing, complex structures, dominant chief executive.
- **What to do:** read the notes, compare policies with peers, adjust the numbers, ask for a higher return.
@talk
A: Is every flattering number a fraud?
B: No. There's a long road from honest to criminal. In the middle, you find legal choices that all lean one way.
A: Give me the classics.
B: Channel stuffing. In December, a firm pushes extra goods onto its distributors. Sales jump. In January, nobody orders.
A: How would I spot it?
B: Receivables rise faster than sales, and stock builds up at the customers. The cash doesn't come.
A: And the big bath?
B: A new boss arrives, writes off everything possible, and blames the old boss. The next years look brilliant, since the costs are gone.
A: Cookie jar?
B: In good years, you hide some profit in a reserve. In bad years, you take it out. The line looks smooth, and it tells a false story.
A: Companies love "adjusted earnings".
B: Yes. Sometimes it's helpful. But if restructuring costs are "exceptional" six years in a row, they're not exceptional.
A: One ratio, if I have only a minute?
B: Operating cash flow divided by net income. If it stays below one for years, start digging.
A: And look at people, not only numbers.
B: Always. Pressure, a chance, and an excuse. That's how it begins.
@q
? Which choice makes current earnings look better? | A longer useful life for equipment | A larger allowance for bad debts | Expensing all repairs | Lower depreciation raises profit now.
? A firm ships goods that its distributors did not ask for, just before the year end. What is this? | Channel stuffing | A big bath | Cookie jar accounting | It borrows sales from the next period.
? A new chief executive writes off many assets in the first year. What may this be? | A big bath | Channel stuffing | Conservative tax planning | Future profits will look better.
? What does a falling ratio of operating cash flow to net income suggest? | Weaker earnings quality | Stronger earnings quality | Lower capital spending | Profit is not backed by cash.
? Which are the three conditions often present in fraud? | Motive, opportunity, rationalisation | Large size, fast growth, secrecy | Growth, debt, audit | Remove one, and the risk falls.
? Receivables grow far faster than sales. What is a possible reason? | Revenue is recognised too early | Customers pay in advance | The firm sells only for cash | Weak collection is another possibility.
? A firm delays paying its suppliers until after the year end. What is the effect? | Operating cash flow looks better | Net income of the year looks worse | Inventory falls | It is a one-time effect that reverses.
? How should an analyst treat a "non-recurring" cost that appears each year? | As an operating cost | As an exceptional cost | As a financing item | Repeated items belong to normal operations.
? Which bias gives accounting that is most useful? | None: neutral accounting | Aggressive accounting | Conservative accounting | Both kinds of bias mislead users.
? What must US-listed firms do when they show a non-GAAP figure? | Reconcile it to the nearest GAAP figure | Have it audited by the regulator | Publish it without comment | It must not get more prominence than the GAAP figure.
? Which is an opportunity for low-quality reporting? | Weak internal controls | A bonus linked to profit | A loan covenant near its limit | The other two are motives.
? What are cookie jar reserves used for? | To smooth earnings over time | To pay staff in cash | To insure the inventory | Extra provisions are released in poor years.

## d8 | Ratios, forecasts and models | FSA
Take the company apart, then project it forward.
@notes
- **Activity:** inventory turnover = cost of sales ÷ average inventory (days = 365 ÷ turnover); receivables turnover = revenue ÷ average receivables; payables turnover = purchases ÷ average payables; total asset turnover.
- **Cash conversion cycle:** days of inventory + days of receivables − days of payables.
- **Liquidity:** current, quick, cash, *defensive interval* (liquid assets ÷ daily cash spending).
- **Solvency:** debt to assets, debt to equity, leverage, *interest coverage* (EBIT ÷ interest), fixed charge coverage.
- **Profitability:** gross, operating, pre-tax, net margins; ROA; return on invested capital; ROE.
- **DuPont, three parts:** net margin × asset turnover × leverage. **Five parts:** tax burden × interest burden × EBIT margin × turnover × leverage.
- **Care:** compare like with like (industry, size, policies, year end); a ratio starts a question.
- **Model steps:** forecast revenue, then cost of sales, operating costs, financing, tax, then balance sheet and cash flow (pro forma).
- **Revenue:** *top-down* (GDP, market size, share), *bottom-up* (stores, units, price), *hybrid*.
- **Costs:** fixed and variable parts; economies of scale show as falling cost per unit with size.
- **Analyst biases:** *overconfidence, illusion of control, conservatism, representativeness* (base rate neglect), *confirmation*. Remedies: scenarios, base rates, seek contrary views.
- **Competition:** Porter's five forces shape price and margin forecasts. **Inflation:** can the firm pass on costs? Depends on demand elasticity and rivals.
- **Horizon:** match the holding period, cycle, or time to normal earnings. Terminal value needs a *normal* margin.
@talk
A: Return on equity went from ten to twenty percent. Wonderful?
B: Perhaps. Take it apart. Did margins improve, did the assets work harder, or did they just borrow more?
A: Because debt pushes it up too.
B: Right. The DuPont formula shows which engine did the work. If it's only leverage, you have more risk, not more skill.
A: Inventory days went from forty to seventy.
B: Then ask. New product launch, or old stock that nobody wants? The ratio doesn't answer. It tells you where to knock.
A: Now build me a forecast. Where do I start?
B: Sales. Either from the top, the size of the economy, the market, your share. Or from the bottom, the number of shops times sales per shop.
A: Which is better?
B: Do both. If they disagree a lot, you've learned something.
A: And my own mind can fool me.
B: All the time. We're too sure, we look for news that agrees with us, and we stick with our old numbers. So write three scenarios, and ask a colleague to attack your favourite.
A: How far ahead do I go?
B: Until the business looks normal again. A cyclical company at its peak needs a forecast through the cycle, not a straight line from today.
@q
? Net margin is 5%, asset turnover is 1.6, and leverage is 2.5. What is ROE? | 20% | 8% | 12.5% | 5% × 1.6 × 2.5.
? ROE rises only because leverage rises. What has happened? | Risk has gone up | Margins have improved | Assets are used better | Debt magnifies returns both ways.
? Cost of sales is $730 and average inventory is $100. What are the days of inventory? | 50 | 73 | 137 | 365 ÷ 7.3.
? Inventory days are 50, receivable days are 40, and payable days are 30. What is the cash conversion cycle? | 60 days | 120 days | 20 days | 50 + 40 − 30.
? EBIT is $90 and interest is $15. What is the interest coverage? | 6.0 | 0.17 | 5.0 | 90 ÷ 15.
? A forecast starts with GDP growth and market share. Which approach is it? | Top-down | Bottom-up | Random walk | A bottom-up forecast starts with units or stores.
? An analyst looks only for news that supports his buy rating. Which bias is this? | Confirmation | Conservatism | Illusion of control | Seeking the opposite view helps.
? In the five-part DuPont formula, what is net income ÷ pre-tax income? | Tax burden | Interest burden | EBIT margin | A higher value means that less is lost to tax.
? Which firm can best pass on higher costs? | One whose customers have few substitutes | One with many equal rivals | One that sells a pure commodity abroad | Pricing power depends on elasticity.
? What does the defensive interval measure? | Days of spending covered by liquid assets | Years left before the long-term debt falls due | Days that customers take to pay | It assumes that no new cash comes in.
? Why should the final year of a forecast use normal margins? | The terminal value depends on them | Tax law requires it | Peak margins can be expected to last | A peak or trough would distort the value.
? What does a fall in receivables turnover show? | Customers pay more slowly | Customers pay faster | Stock moves faster | It may also show easier credit terms.

## e2 | Organisations, stakeholders and governance | Corporate
Who owns, who lends, who decides, and who checks.
@notes
- **Forms:** *sole trader* and *general partnership* (unlimited liability, taxed as persons), *limited partnership* (one general partner with unlimited liability), *limited liability partnership*, *corporation* (separate legal person, limited liability, easy transfer).
- **Double taxation:** company profit is taxed, and then dividends. Some countries give credit.
- **Public vs private:** listed shares, disclosure and liquidity against fewer owners, negotiated deals, less disclosure. *Going public*: IPO, direct listing, or a merger with a SPAC. *Going private*: leveraged or management buyout.
- **Lenders:** first claim, limited gain, prefer *low risk*. **Shareholders:** residual claim, unlimited gain, accept *more risk*.
- **Stakeholders:** owners, lenders, board, managers, employees, customers, suppliers, governments. *Shareholder theory* against *stakeholder theory*.
- **Principal-agent problem:** shareholders vs managers (perks, empire building, short-term pay), *controlling vs minority* shareholders (*dual-class shares*, related-party deals), shareholders vs lenders (more debt, big dividends).
- **Mechanisms:** disclosure, general meetings (*ordinary* and *extraordinary*), voting (*cumulative voting* helps minorities), board committees (audit, governance, remuneration), activism, takeovers, debt *covenants*, creditor committees, laws.
- **Good governance:** better decisions, lower default risk, cheaper capital. **Poor:** weak control, legal and reputational risk.
- **ESG:** environmental and social effects that are material change cash flows: *stranded assets*, clean-up costs, labour disputes. Governance is considered by most analysts.
@talk
A: Two friends open a bakery as partners. What would you warn them about?
B: That each one is liable for the whole business. If one signs a silly contract, the other's house is at risk.
A: So they form a company.
B: Then they risk only what they put in. The price is more paperwork, and tax can hit twice, once on profit, once on dividends.
A: Who's the boss in a large company?
B: On paper, shareholders. In practice, managers. And that gap is the agency problem.
A: Managers might want a bigger office.
B: Or a bigger empire. Pay grows with size, so they buy other firms even when it hurts the owners.
A: But there's another conflict. Big owners against small ones.
B: Yes. A family with ten votes per share can control a firm with little money in it. Then the firm buys services from the family's other business, at a nice price.
A: Lenders and shareholders fight too?
B: Lenders want a quiet life. They get their interest and no more. Shareholders like risk, as they keep the upside. That's why lenders write covenants.
A: Does good governance pay?
B: It lowers the chance of nasty surprises. And lenders notice. It makes money cheaper.
@q
? In which form does every owner have unlimited liability? | General partnership | Corporation | Limited liability partnership | Each partner can be asked to pay all debts.
? Why may a corporation's profit be taxed twice? | It is taxed in the firm and again as dividends | It pays tax in each country where it sells | It pays both income tax and sales tax | Some countries reduce this with credits.
? Compared with shareholders, lenders prefer a company to take: | less risk | more risk | the same risk | Their gain is capped at interest and principal.
? A founder holds shares with 10 votes each, and the public holds shares with 1 vote. What is this? | A dual-class structure | Cumulative voting | A creditor committee | Control is larger than the economic stake.
? Which voting method helps minority shareholders to elect a director? | Cumulative voting | Straight voting | Proxy voting | All votes can go to one candidate.
? A manager buys other companies mainly to run a bigger group. What is this an example of? | An agency conflict | Stewardship | A covenant breach | Pay and prestige grow with size.
? Which mechanism protects lenders most directly? | Covenants | Say on pay votes | Director elections | They limit debt, dividends or asset sales.
? What is a leveraged buyout? | A purchase of a firm financed largely by debt | A stock exchange listing without any new shares | A merger of two equal firms | It often takes a public firm private.
? Which is a possible benefit of good governance? | A lower cost of debt | Fewer disclosure duties | A higher tax rate | Lenders see less default risk.
? Oil reserves that may never be used because of climate rules are called: | stranded assets | sunk costs | current assets | They may have to be written off.
? How does stakeholder theory differ from shareholder theory? | It weighs the interests of all affected groups | It leaves out the interests of the owners | It applies only to charities | Shareholder theory puts owners first.
? What is a special purpose acquisition company used for? | To take a private firm public by a merger | To hold a bank's bad loans | To buy back a listed firm's own shares | It raises cash first and finds a target later.

## e3 | Working capital and liquidity | Corporate
Cash tied up in the daily business, and where to find more.
@notes
- **Net working capital** (operating) = current assets without cash and securities − current liabilities without debt.
- **Cash conversion cycle (CCC):** inventory days + receivable days − payable days. Shorter = less money tied up. A *negative* cycle means that suppliers finance the business.
- **Cost of trade credit** "2/10, net 30": (1 + 0.02 ÷ 0.98)^(365 ÷ 20) − 1 ≈ 44.6% a year. If you can borrow for less, take the discount.
- **Liquidity** = ability to meet short-term needs. **Primary sources:** cash, sales receipts, trade credit, bank lines. **Secondary sources:** cut dividends, sell assets, renegotiate debt, file for protection. Using them signals weakness.
- **Drag on liquidity:** receipts are late (bad debts, obsolete stock). **Pull on liquidity:** payments leave too early (tighter credit from suppliers, cut credit lines).
- **Approaches:** *conservative* (much long-term funding, high liquidity, higher cost), *aggressive* (short-term funding, low cost, roll-over risk), *moderate* (matching).
- **Permanent vs variable current assets:** the permanent part may be funded long term.
- **Short-term funding:** *uncommitted* line (weakest), *committed* line, *revolver* (strongest), secured loans, *factoring*, commercial paper (large sound firms), internal cash.
- **Choose by:** size and creditworthiness, access to markets, legal limits, flexibility, cost.
@talk
A: A supermarket sells yoghurt today, and pays the dairy in sixty days. What do you call that?
B: Heaven. A negative cash cycle. The dairy is financing the shop.
A: And a shipbuilder?
B: The opposite. Steel now, wages for two years, payment at the end. It needs deep pockets, or advance payments.
A: Supplier says, two percent off if you pay in ten days, otherwise full price in thirty. Is it worth it?
B: If you don't take it, you pay two percent for twenty more days. Over a year that's more than forty percent. Few banks are that expensive.
A: So take the discount, even if I must borrow?
B: Usually, yes.
A: Drag and pull. Which is which?
B: Drag: the money comes in too slowly. Pull: it goes out too fast. In both cases, the tank runs low.
A: When do I start to worry about a company?
B: When it uses its secondary sources. Selling a building to pay wages isn't a plan. It's an alarm.
A: And which credit line is safest?
B: A revolver, committed for years. An uncommitted line is a promise in the rain. The bank can take back the umbrella.
@q
? A firm has inventory days of 20, receivable days of 5 and payable days of 45. What is its cash conversion cycle? | −20 days | 70 days | 30 days | 20 + 5 − 45; suppliers finance it.
? Terms are 1/10, net 40. What does a firm do by not taking the discount? | Borrows for 30 days at a high rate | Saves 1% of the purchase price | Lends to its supplier | It pays 1% more for 30 extra days.
? Which is a secondary source of liquidity? | Selling a factory | Collecting receivables | Drawing on a bank line | It changes the business and signals trouble.
? Slow-moving inventory is an example of: | a drag on liquidity | a pull on liquidity | a primary source of cash | It delays the inflow of cash.
? A supplier cuts its credit from 60 to 30 days. What is this for the buyer? | A pull on liquidity | A drag on liquidity | A lower cash cycle | Cash must leave sooner.
? Which approach to working capital has the highest roll-over risk? | Aggressive | Conservative | Moderate | It relies on short-term debt.
? Which bank facility is the most reliable for the borrower? | Revolving credit agreement | Uncommitted credit line | Verbal offer | It is committed, often for several years.
? What is factoring? | Selling receivables | Issuing commercial paper | Delaying payments to suppliers | The factor collects from the customers.
? Which company can normally issue commercial paper? | A large one with a strong rating | A new one with no credit history | Any firm with receivables | It is unsecured short-term debt.
? What does a longer cash conversion cycle mean? | More money is tied up in operations | Suppliers wait longer for payment | Sales are higher | The firm needs more funding.
? Which change shortens the cycle? | Collecting from customers faster | Holding more inventory | Paying the suppliers much sooner | Fewer receivable days are needed.
? What is the main benefit of a conservative funding policy? | Lower risk of a cash shortage | Lower average interest cost | Higher return in all years | Long-term funds are stable but dearer.

## e4 | Capital investment | Corporate
Invest where value is added, and know the traps.
@notes
- **Types of project:** going concern (maintenance), regulatory, expansion, other (pet projects, new business).
- **Process:** ideas, analysis, budget, monitoring and post-audit.
- **Principles:** use *after-tax cash flows*; time matters; ignore *sunk costs*; include *opportunity costs* and *externalities* (cannibalisation); leave out *financing costs*, as the discount rate has them.
- **NPV:** sum of discounted flows − outlay. Accept if NPV > 0. It shows the *amount* of value added.
- **IRR:** the rate at which NPV = 0. Accept if IRR > required return.
- **Conflicts for exclusive projects** (scale or timing): choose the higher *NPV*. IRR assumes reinvestment at the IRR; flows that change sign may give *several or no* IRRs.
- **ROIC** = after-tax operating profit ÷ average invested capital. Compare with the cost of capital: above it creates value. ROIC = margin × capital turnover.
- **Capital rationing:** choose the mix with the highest total NPV.
- **Pitfalls:** inertia (budget from last year), wrong accounting of overheads, basing decisions on EPS or accounting return, pet projects, ignoring alternatives, sunk costs, no post-audit, over-optimism.
- **Real options:** *timing* (wait), *sizing* (expand, abandon), *flexibility* (price, production), *fundamental* (the whole project is an option). Value with options ≥ value without. If NPV > 0 without the option, accept already.
- **Inflation:** nominal flows with nominal rates, real with real.
@talk
A: We've spent two million on this app. If we stop now, it's all wasted.
B: And there's the famous trap. The two million is gone either way. The only question is whether the next euro brings back more than a euro.
A: So sunk costs are out. What's in?
B: What you give up. If the project uses your old warehouse, and you could have rented it out, that rent is a real cost.
A: NPV or IRR? My boss loves percentages.
B: Percentages are nice, but you can't eat them. Would you rather earn fifty percent on ten rupees, or twenty percent on a million?
A: So when they disagree, NPV.
B: Always, if you can only choose one project.
A: And interest payments? Do I subtract them?
B: No. The discount rate already includes the cost of money. You'd count it twice.
A: Real options. Is it just a fancy word for "we'll see"?
B: It's the value of "we'll see". If you can close a mine when prices fall, the mine is worth more than the simple sum says.
A: And after it's done?
B: Check. Compare the plan with what happened. Firms that skip that keep making the same mistakes, with more confidence.
@q
? Two exclusive projects: A has the higher NPV, and B has the higher IRR. Which should be chosen? | A | B | Neither | NPV measures the value added.
? Which cost should be left out of a project's cash flows? | Interest on the loan that funds it | Tax on its profits | Rent lost on space that it uses | The discount rate already covers financing.
? A new phone model will take sales from the old model. How is this treated? | As a negative cash flow of the project | As a sunk cost that is left out | It is ignored | Cannibalisation is an externality.
? A project's flows are −100, +230, −132. What problem may arise? | More than one IRR | No NPV | A negative payback | The sign changes twice.
? After-tax operating profit is $24m, and average invested capital is $200m. The cost of capital is 10%. What is true? | Value is created, as ROIC is 12% | Value is lost, as ROIC is 8% | ROIC equals the cost of capital | 24 ÷ 200 = 12%.
? A firm can stop a project early and sell the assets. Which real option is it? | Abandonment | Timing | Fundamental | It limits the loss in bad cases.
? An outlay of $1,000 returns $600 at the end of each of two years. The rate is 10%. What is the NPV? | $41 | $200 | −$41 | 600 ÷ 1.1 + 600 ÷ 1.21 − 1,000.
? NPV is positive before counting an option to expand. What should be done? | Accept, as options only add value | Reject until the option is priced | Ask for a higher discount rate | The value with the option cannot be lower.
? What is a post-audit? | A comparison of results with the forecast | A check of the project by the tax office | A test before the outlay | It improves later decisions.
? A consultant's study has already been paid for. How does it affect the decision? | Not at all | It lowers the NPV | It raises the IRR | It is a sunk cost.
? Which is a common pitfall? | Judging projects by their effect on EPS | Using after-tax cash flows | Including opportunity costs in cash flow | Accounting effects can hide true value.
? Cash flows are forecast with inflation included. Which rate should be used? | A nominal rate | A real rate | The inflation rate | Match nominal with nominal.

## e5 | Capital structure and business models | Corporate
How to pay for the business, and how the business pays.
@notes
- **WACC** = wd × rd × (1 − t) + we × re. Use *market* (or target) weights and the *marginal* cost.
- **What drives the choice:** stable cash flows, tangible assets, growth stage. *Start-up*: equity. *Growth*: some debt. *Mature*: more debt.
- **Modigliani-Miller, no taxes:** *Proposition I*: value does not depend on structure. *Proposition II*: re = r0 + (r0 − rd) × D ÷ E, so WACC is constant.
- **With taxes:** value of the levered firm = unlevered value + t × D. WACC falls with debt.
- **Financial distress:** direct costs (lawyers) and indirect ones (lost clients, lost chances). More likely with high fixed costs and unstable sales.
- **Static trade-off theory:** *optimal* structure where the marginal tax benefit = the marginal cost of distress.
- **Pecking order:** managers prefer *internal funds, then debt, then equity*, as issuing shares can signal overvaluation (*asymmetric information*).
- **Agency costs of equity:** debt disciplines managers (free cash flow theory).
- **Target may differ from optimal:** ratings, market conditions, covenants.
- **Business model:** *who* are the customers, *what* is the value proposition, *where* are the channels, *how much* (pricing), *how* (value chain).
- **Pricing models:** tiered, dynamic, auction, bundling, *razor and blades*, penetration, *freemium*, subscription, licensing, franchise.
- **Network effects:** one-sided (phones) or two-sided (platforms linking buyers and sellers). **Unit economics:** profit per unit sold.
- **Risk:** *macro*, *business* (industry + operating leverage), *financial* (debt).
@talk
A: Is debt good or bad for a company?
B: Yes.
A: Very funny.
B: It's both. Interest saves tax, and lenders ask for less than shareholders. But too much debt, and one bad year can kill you.
A: Modigliani and Miller said that it doesn't matter at all.
B: In a world without tax, without bankruptcy, with perfect information. Their point is like a pizza. Cutting it in more slices doesn't give you more pizza.
A: And when you add tax?
B: Then the tax office has a slice, and debt makes that slice smaller. So the owners and lenders share more.
A: Then why not a hundred percent debt?
B: Because of distress. Clients leave, suppliers want cash, good staff go. At some point, those costs beat the tax gain. That's the trade-off.
A: Why do share prices fall when a firm issues new shares?
B: Investors think, the managers know more than we do. If they sell shares, perhaps the price is too high. So firms use their own cash first, then debt, then shares.
A: And business models?
B: Ask how it earns. A printer sold at cost with dear ink, a free app with a paid version, a platform that's better with each new user. Same world, very different cash flows.
@q
? Debt is 40% of capital and costs 6% before tax; equity costs 12%; tax is 25%. What is the WACC? | 9.0% | 9.6% | 7.2% | 0.4 × 6% × 0.75 + 0.6 × 12%.
? In the Modigliani-Miller world without taxes, more debt causes: | no change in the firm's value | a much higher firm value | a lower firm value | Cost of equity rises and offsets the cheaper debt.
? With company taxes, a firm worth $100m without debt takes on $20m of permanent debt. Tax is 30%. What is its value? | $106m | $120m | $94m | 100 + 0.30 × 20.
? According to the static trade-off theory, what limits the use of debt? | Rising costs of financial distress | A falling corporate tax rate | A shortage of retained earnings | The optimum is where the two are equal at the margin.
? What is the order in the pecking order theory? | Internal funds, debt, equity | Equity, debt, internal funds | Debt, equity, internal funds | Managers avoid sending a bad signal.
? Which company can carry the most debt? | A water utility with stable income | A biotech start-up | A maker of fashionable toys | Stable cash flows and solid assets support debt.
? Which weights should be used in the WACC? | Market values or target weights | Book values from last year | Equal weights | They reflect what investors require now.
? A printer is sold cheaply, and ink is dear. Which pricing model is it? | Razor and blades | Freemium pricing | Auction | Profit comes from the repeated purchase.
? A marketplace becomes more useful to sellers as more buyers join. What is this? | A two-sided network effect | Economies of scope in marketing | Price bundling | Each side attracts the other.
? High fixed operating costs raise which risk? | Business risk | Financial risk | Currency risk | Operating leverage makes profit more sensitive to sales.
? What is an indirect cost of financial distress? | Customers who stop buying | Fees paid to lawyers | Court costs | It is hard to measure but may be large.
? How may debt reduce agency costs? | It forces managers to pay out cash | It gives managers more free cash | It removes the need for a board | Interest must be paid, so there is less to waste.

## f2 | Markets, trading and indexes | Equities
How a share is born, changes hands, and is measured.
@notes
- **Functions of markets:** saving, borrowing, raising equity, managing risk, exchanging assets, trading on information. They find the equilibrium rate and allocate capital.
- **Primary market:** new securities: IPO, *seasoned offering*, *private placement*, shelf registration, *rights issue*. *Underwritten*: the bank buys the unsold part; *best efforts*: it does not.
- **Secondary market:** gives liquidity, and so a lower cost of capital in the primary market.
- **Positions:** long, *short sale* (borrow and sell; loss without limit), *margin* purchase.
- **Leverage ratio** = 1 ÷ initial margin. **Margin call price** = P0 × (1 − initial margin) ÷ (1 − maintenance margin).
- **Orders:** *market* (fast, price uncertain), *limit* (price sure, execution not), *stop* (becomes a market order at the stop price). Validity: day, good till cancelled, immediate or cancel.
- **Structures:** *quote-driven* (dealers), *order-driven* (rules match orders: price, then time), *brokered* (unique assets). Call or continuous.
- **Liquidity:** spread, depth, *free float*, *average daily volume*.
- **Good market:** complete, operationally efficient (low costs), informationally efficient.
- **Efficient market forms:** *weak* (past prices), *semi-strong* (all public information), *strong* (also private). If semi-strong holds, fundamental analysis on public data cannot beat the market consistently.
- **Anomalies:** January effect, momentum, value effect; many vanish after costs or were found by data mining.
- **Index use:** gauge of the market, benchmark, basis for funds, proxy for beta. *Reconstitution* changes the members; *rebalancing* resets the weights.
@talk
A: When I buy a share on the stock exchange, does the company get my money?
B: No. You're buying from another investor, in the secondary market. The company got its money once, when it issued the share.
A: So why should the company care about the market?
B: Because nobody would buy new shares if they couldn't sell them later. Easy selling makes raising money cheaper.
A: Three orders. Market, limit, stop.
B: Market: get it done, whatever the price. Limit: only at my price or better, or not at all. Stop: if it falls to this level, get me out.
A: Does a stop order guarantee my price?
B: No. That's a favourite trap. It becomes a market order, and in a crash you may get much less.
A: Buying on margin?
B: You put down half and borrow half. If the share rises ten percent, you make about twenty. If it falls, also twenty. And the broker may call for more cash.
A: Is the market efficient?
B: Roughly, for big shares that everyone watches. If all public news is in the price at once, reading yesterday's paper won't make you rich.
A: Then why do analysts exist?
B: Their work is what makes it efficient. And in small, forgotten shares, there's still something to find.
@q
? A listed firm sells new shares to the public. Which market is this? | Primary | Secondary | Brokered | It is a seasoned offering of new securities.
? The initial margin is 40%. What is the maximum leverage ratio? | 2.5 | 0.4 | 1.67 | 1 ÷ 0.40.
? A share is bought at $50 with 50% initial margin and 25% maintenance margin. At what price is there a margin call? | $33.33 | $37.50 | $25.00 | 50 × 0.50 ÷ 0.75.
? An investor wants to buy only at $20 or less. Which order fits? | Limit order | Market order | Stop-sell order | Execution is not certain.
? What is the largest possible loss on a short sale? | It has no limit | The sale price | The initial margin | The share price can rise without end.
? In which market do dealers post the prices at which they trade? | Quote-driven | Order-driven | Brokered | They profit from the bid-ask spread.
? Prices reflect all public information at once. Which form of efficiency is it? | Semi-strong | Weak | Strong | The strong form adds private information.
? If the weak form holds, which method should fail to earn abnormal returns? | Technical analysis | Insider trading | All fundamental analysis | Past prices are already in the current price.
? In a best efforts offering, who bears the risk of unsold shares? | The issuer | The investment bank | The exchange | The bank acts only as an agent.
? Shares that are available to the public to trade are called the: | free float | treasury stock | authorised capital | Holdings of founders and governments are excluded.
? A share is removed from an index because the firm merged. What is this? | Reconstitution | Rebalancing | A stock split | The list of members changes.
? What does a wide bid-ask spread show? | Low liquidity | High liquidity | A rising price | Trading is costly.

## f3 | Share types, votes, dividends and buybacks | Equities
What a share gives you, and what happens when the firm pays out.
@notes
- **Ordinary shares:** residual claim, votes. **Preference shares:** fixed dividend, ahead of ordinary shares, usually no vote. *Cumulative* (missed dividends add up), *participating* (extra dividend), *convertible*, *callable* (good for the issuer), *putable* (good for the holder).
- **Private equity securities:** less liquid, negotiated price, less disclosure: *venture capital, buyouts, private investment in public equity (PIPE)*.
- **Foreign shares:** direct listing, *depositary receipts* (sponsored or not; ADR, GDR), baskets.
- **Classes and voting:** one share one vote, or dual-class; *statutory* and *cumulative* voting; by *proxy*. Rights differ between countries (pre-emptive rights, foreign limits).
- **Market value vs book value:** price to book shows expected growth. **ROE** = net income ÷ average equity. **Cost of equity** = the return that investors require.
- **Total return** = price change + dividends, with reinvestment.
- **Dividends:** regular, *special*, *liquidating*. **Dates in order:** declaration, *ex-dividend*, record, payment. To get the dividend, buy *before* the ex-date. The price drops by about the dividend.
- **Share dividend and split:** more shares, same total value. *Reverse split*: fewer shares, higher price.
- **Buyback:** cash leaves, fewer shares. EPS rises if the *after-tax cost of funds* < *earnings yield* (E ÷ P). Buying above book value lowers book value per share.
- **Cash dividend and buyback of equal size** have the same effect on wealth, with tax and signals equal.
- **Why buy back:** flexible, tax, signal of undervaluation, offset employee options.
@talk
A: The ex-dividend date is Tuesday. I buy on Tuesday. Do I get the dividend?
B: No. You're too late. The seller keeps it. You had to buy on Monday.
A: So I buy on Monday, collect, and sell on Tuesday. Free money!
B: Nice try. The price falls by about the dividend on Tuesday. The market can count.
A: My company did a two-for-one split. I'm twice as rich.
B: You have two halves of the same cake.
A: Then why do they do it?
B: A lower price can be easier for small investors, and liquidity may improve. But value doesn't come from cutting.
A: Buybacks. They push up earnings per share, so they must be good.
B: Careful. Fewer shares push it up, but the cash is gone, or debt has gone up. It rises only if the money cost less than the earnings yield.
A: Give me numbers.
B: The share costs twenty and earns two. That's a ten percent yield. Borrow at six after tax, and earnings per share go up. Borrow at twelve, and it goes down.
A: And a callable share?
B: Good for the company. It can take the share back when rates fall. You want to be paid a bit more for that.
@q
? A cumulative preference share missed two dividends. What must happen before ordinary shareholders are paid? | The missed dividends are paid | The shares are converted | The board must resign | Arrears come first.
? Which feature benefits the issuer of a preference share? | Callable | Putable | Convertible | The issuer can redeem when rates fall.
? What is the last day to buy a share and still receive the declared dividend? | The day before the ex-dividend date | The day on which the dividend is paid | The record date | On the ex-date, the buyer no longer gets it.
? A share trades at $30 and goes ex a $1 dividend. Other things equal, at what price does it open? | $29 | $30 | $31 | The dividend leaves the company.
? What does a 2-for-1 split do to an investor's wealth? | Nothing by itself | It doubles | It halves it | Twice the shares at half the price.
? A share costs $25 and earns $2. A buyback is funded at an after-tax cost of 6%. What happens to EPS? | It rises | It falls | It is unchanged | The earnings yield of 8% is above 6%.
? A company buys back shares at a price above book value per share. What happens to book value per share? | It falls | It rises | It stays the same | More equity leaves per share than the average.
? What are American depositary receipts? | Dollar claims on shares held in custody | Bonds issued in New York by foreign firms | Shares with double votes | They let US investors hold foreign shares easily.
? What is a special dividend? | A one-time payment | A dividend in shares | A dividend on preferred shares only | It does not promise more in the future.
? How do shares held privately compare with listed shares? | They are less liquid | They have more disclosure | They have a daily market price | Prices are negotiated.
? What raises a price-to-book ratio? | Higher expected growth | Lower expected profits | A larger share dividend | Investors pay for future returns.
? A listed firm sells new shares privately to a few funds at a discount. What is this? | A PIPE | A stock split | A rights issue | Private investment in public equity raises money fast.

## f4 | Valuing shares with cash flows | Equities
What the owner will receive, brought back to today.
@notes
- **Price vs intrinsic value:** buy if value > price, but ask how sure you are about the model and inputs, and why the market would come round.
- **Three model types:** *present value*, *multiplier*, *asset-based*.
- **Dividend discount model (DDM):** V0 = Σ D ÷ (1 + r)^t. One year: (D1 + P1) ÷ (1 + r).
- **Gordon growth:** V0 = D1 ÷ (r − g), for stable, mature payers with r > g. Very sensitive to r − g.
- **Sustainable growth:** g = retention rate × ROE.
- **Two-stage:** discount the dividends of the fast years; terminal value at year n = D(n+1) ÷ (r − g); discount it from year n.
- **Three-stage:** growth, transition, maturity.
- **No dividends now:** forecast the start, or use FCFE.
- **FCFE model:** V = Σ FCFE ÷ (1 + r)^t: what *could* be paid. **FCFF model:** discount at the *WACC*, then subtract the value of debt.
- **Residual income:** V0 = book value + PV of (net income − r × opening book value). Useful when dividends or free cash flow are negative.
- **Preferred, non-callable, for ever:** D ÷ r. With maturity: like a bond.
- **Asset-based:** market value of assets − liabilities. Suits firms with few intangibles (property, resources), private firms, liquidation. Poor for firms with much know-how.
- **Forecasts give value:** sales, margins, reinvestment, discount rate. Do a *sensitivity table*.
@talk
A: Value a share in one breath.
B: Next year's dividend, divided by the gap between the return you want and the growth you expect.
A: Dividend of two, I want nine percent, growth is four.
B: Two over five percent. Forty.
A: And if growth is five, not four?
B: Fifty. See how nervous it is? One point of growth, and the value jumps by a quarter.
A: Where does growth come from?
B: From what they keep, times what they earn on it. Keep half, earn sixteen percent, and it grows at eight.
A: But a young firm pays no dividend.
B: Then forecast when it'll start. Or use free cash flow to equity, what it could pay if it wanted.
A: And with cash flow to the whole firm?
B: Then discount with the average cost of capital, and at the end, take off the debt. Never mix them: equity flows with the equity rate, firm flows with the average rate.
A: Two-stage models always catch me out.
B: The trap is the terminal value. It sits at the end of the last fast year. So discount it by that number of years, not one more.
A: So I have a value of forty, and the price is thirty-eight.
B: That's not a bargain. That's inside your margin of error.
@q
? A share just paid $1.00. Growth is 5%, and the required return is 12%. What is its value? | $15.00 | $14.29 | $8.33 | 1.05 ÷ 0.07.
? ROE is 15%, and the payout ratio is 40%. What is the sustainable growth rate? | 9% | 6% | 15% | 0.60 × 15%.
? Which rate discounts free cash flow to the firm? | WACC | Cost of equity | Risk-free rate | The flows belong to all providers of capital.
? A share will pay $2 in one year and then sell for $42. The required return is 10%. What is it worth now? | $40.00 | $44.00 | $38.18 | 44 ÷ 1.10.
? Dividends grow fast for 3 years, then at a stable rate. The terminal value uses D4. By how many years is it discounted? | 3 | 4 | 1 | It is a value at the end of year 3.
? For which firm does the constant growth model fit best? | A mature food company | A new biotech firm | A miner with unstable profits | Growth should be stable and below r.
? The value of the firm by FCFF is $500m, and debt is $180m. What is the value of equity? | $320m | $680m | $500m | Subtract the market value of debt.
? Which model suits a firm that owns mainly buildings and may be wound up? | Asset-based | Two-stage dividend | Residual income | Market values of its assets are known.
? In the Gordon model, r − g falls. What happens to value? | It rises | It falls | It is unchanged | The denominator is smaller.
? Book value is $20, ROE is 12%, and the cost of equity is 12% for ever. What is the residual income value? | $20 | $22.40 | $32 | Residual income is zero.
? A perpetual preference share pays $4.50, and the required return is 9%. What is it worth? | $50 | $40.50 | $49.50 | 4.50 ÷ 0.09.
? An estimate of value is only slightly above the price. What is the best conclusion? | The gap may be within model error | It is a sure chance to buy | The market price is wrong | Inputs are uncertain, so ask for a margin.

## f5 | Multiples and comparables | Equities
Cheap or dear compared with what?
@notes
- **Two bases:** *forecasted fundamentals* (what the multiple should be) and *comparables* (law of one price).
- **Justified forward P/E** = payout ratio ÷ (r − g). Higher growth raises it; higher risk lowers it. A higher payout raises it only if growth does not suffer.
- **P/E:** trailing (past 12 months) or forward. Weak if earnings are negative or volatile: use *normalised* earnings.
- **P/B:** good for banks and firms with liquid assets. **P/S:** useful if there are losses, but ignores costs. **P/CF:** harder to manage than earnings.
- **Dividend yield** = dividend ÷ price.
- **Enterprise value (EV)** = market value of equity + debt + preferred + minority interest − cash and short-term investments: the price of the whole business.
- **EV/EBITDA:** compares firms with *different debt* and depreciation; works with negative net income. Weak: ignores working capital and capital spending. **EV/Sales** for young firms.
- **Peer group:** same industry, size, growth, risk. Use the *median*. An apparent bargain may deserve its low multiple.
- **Time series:** compare with the firm's own history, with care if interest rates or the business changed.
- **Harmonic mean** for average P/E of a portfolio.
- **CAPM link:** required return r in each model. **Market model:** Ri = α + β Rm + e. **APT and multi-factor models:** several systematic factors: market, size, value, momentum, quality; macro factors such as GDP and inflation.
@talk
A: This share trades at eight times earnings, and its rival at sixteen. Half price!
B: Or half the quality. Ask why first. Slower growth, more debt, a court case?
A: So a low multiple can be fair.
B: The multiple is a summary. High growth and low risk deserve a high one.
A: Why not always use price to earnings?
B: Because earnings can be negative, or hit by a one-off. And debt distorts them.
A: Then enterprise value.
B: Right. Imagine buying the whole firm. You pay for the shares, you take over the debt, and you find some cash in the till. That's enterprise value.
A: Divided by EBITDA.
B: So you compare the whole price with profit before interest. Two firms with different debts can stand side by side.
A: What's the catch?
B: EBITDA forgets that machines wear out. A telecom firm with huge spending looks cheaper than it is.
A: And for a bank?
B: Price to book. A bank's assets are mostly financial, so the book is close to reality.
A: Whom do I compare with?
B: Same business, similar size and growth. Take the median, not the mean, so that one crazy number doesn't lead you.
@q
? Equity is $400m, debt is $150m, and cash is $50m. What is enterprise value? | $500m | $600m | $550m | 400 + 150 − 50.
? Which multiple best compares firms with very different debt levels? | EV/EBITDA | P/E | Dividend yield | It uses a profit before interest and a value for all capital.
? The payout ratio is 50%, r is 11%, and g is 6%. What is the justified forward P/E? | 10 | 4.5 | 8.3 | 0.50 ÷ 0.05.
? Which multiple suits a bank? | Price to book | EV/EBITDA | Price to sales | Its assets are mostly near market value.
? A firm has losses but growing sales. Which multiple can still be used? | Price to sales | Price to earnings | Dividend yield | Sales are positive.
? What does a higher required return do to a justified P/E? | Lowers it | Raises it | Leaves it unchanged | More risk means a lower price for the same profit.
? What is a weakness of EBITDA? | It ignores the cost of replacing assets | It changes with the level of debt | It can never be negative | Capital-intensive firms look cheaper than they are.
? Why use the median multiple of a peer group? | One extreme value distorts it less | It is always higher | It removes the need for judgement | Outliers pull the mean.
? A share has a lower P/E than its peers. What is the best next step? | Check its growth and risk | Buy it at once | Compare its price in dollars | It may deserve the discount.
? What are normalised earnings? | Earnings over a typical cycle | Earnings after a share split | Earnings of the best year | They remove peaks and troughs.
? Which model explains returns with several systematic factors? | Arbitrage pricing theory | Single-index market model | The Gordon model | The market model has one factor.
? In the market model, what is alpha? | Return not explained by the market | The slope on the market return | The risk-free rate | Beta is the slope.

## f6 | Industry, company and analyst reports | Equities
From the big picture to a clear recommendation.
@notes
- **Classify industries** by product, by sensitivity to the cycle (*cyclical* vs *non-cyclical* or defensive), or by statistics. Commercial systems: GICS, ICB.
- **Industry survey:** size, growth, profitability, *market share* trends.
- **Life cycle:** embryonic (high price, slow growth), growth (fast, falling prices), *shakeout* (slowing, overcapacity, price wars), mature (consolidation, brand loyalty), decline.
- **Porter's five forces:** new entrants, substitutes, buyers' power, suppliers' power, rivalry. High barriers and low rivalry = pricing power.
- **PESTLE:** political, economic, social, technological, legal, environmental.
- **Experience curve:** cost per unit falls as total output grows.
- **Company strategy:** *cost leadership*, *differentiation*, *focus*.
- **Company analysis:** business model, revenue drivers (price × volume, mix), pricing power, operating leverage, working capital, investment and capital structure.
- **Degree of operating leverage** = % change in operating profit ÷ % change in sales.
- **Forecast methods:** use drivers, historical results, base rates, management guidance; analyst's own view; then scenarios.
- **Research report:** *initial* (full) or *update*: front page with recommendation and target, company, industry, valuation, financials, *risks*, ESG.
- **Sell side:** serves clients of a broker, published ratings. **Buy side:** private, for own funds.
- **Reasons for value gaps:** different forecasts, risk views, horizons, information.
@talk
A: Before I look at a company, why look at the industry?
B: Because it's easier to swim in calm water. An average airline has earned little for decades. An average drug company, a lot.
A: Porter's five forces, but as questions.
B: Can others get in easily? Can the client use something else? Can buyers squeeze me? Can suppliers squeeze me? How hard do we fight each other?
A: If the answers are bad?
B: Then nobody in that industry has pricing power, however clever the managers are.
A: Life cycle. We have a market where growth slows and everyone has too much capacity.
B: That's the shakeout. Prices are cut, weak firms die, the strong buy them. After that comes maturity.
A: Now the company. What do you want to know first?
B: How do they win? By being the cheapest, by being different, or by serving a small group very well. Those in the middle usually lose.
A: And the report itself?
B: Say what you recommend, on page one. Then why, and what could prove you wrong. A report without risks is an advertisement.
A: Do sell-side and buy-side analysts write the same thing?
B: No. Sell-side reports are for clients, and are published. The buy side writes for its own portfolio manager, and tells nobody.
@q
? Which industry is the most cyclical? | Car making | Food retail | Water supply | People delay large purchases in a recession.
? Growth slows, there is overcapacity and price competition is intense. Which stage is it? | Shakeout | Embryonic | Mature | Weak firms leave the industry.
? Which factor weakens the threat of new entrants? | High capital needs | Low switching costs | Open access to shops | Barriers protect existing firms.
? Switching to a rival product costs a customer nothing. Which force is strong? | The power of buyers | The power of suppliers | The threat of regulation | Buyers can ask for lower prices.
? Sales rise by 10%, and operating profit rises by 25%. What is the degree of operating leverage? | 2.5 | 0.4 | 15 | 25% ÷ 10%.
? A firm sells a plain product at the lowest cost in the industry. Which strategy is this? | Cost leadership | Differentiation | Focus | Low cost lets it win on price.
? What does the experience curve show? | Unit cost falls as total output grows | Prices rise as firms get older | Staff turnover falls with pay | Learning and scale cut costs.
? Which part should no research report leave out? | The main risks | The analyst's salary | The broker's clients | Readers must know what could go wrong.
? Who normally uses buy-side research? | The fund that employs the analyst | Any retail client of a broker | The public | It is private.
? Which PESTLE factor is an ageing population? | Social | Legal | Technological | Demographics belong to social trends.
? What is a base rate in forecasting? | How often a result happened in similar cases | The central bank's rate | The lowest forecast given by any of the analysts | It guards against overconfidence.
? Revenue is split into units sold and price per unit. Why? | To forecast each driver on its own | To satisfy the accounting rules | To hide a fall in volume | Price and volume have different causes.

## g2 | Bond features, issuers and markets | Fixed income
Read the contract, know the issuer, find the market.
@notes
- **Features:** issuer, maturity, par, coupon (rate and frequency), currency, *seniority*, contingency provisions. *Money market*: up to a year at issue; *capital market*: longer.
- **Indenture (trust deed):** legal contract. **Affirmative covenants:** must do (report, pay tax, *pari passu*, *cross-default*). **Negative covenants:** must not do (more debt, liens, big dividends). *Incurrence test*: limits apply when the firm acts.
- **Cash flow types:** *bullet*, *fully amortising*, *partially amortising (balloon)*, *sinking fund*, *waterfall*. Coupons: floating (reference rate + spread), *step-up*, credit-linked, *payment in kind*, *inflation-linked* (capital-indexed: the principal moves), *zero*, deferred.
- **Contingency:** *callable* (issuer's right; higher yield), *putable* (holder's right; lower yield), *convertible*: conversion value = ratio × share price; *contingent convertible* (turns into equity when a bank weakens).
- **Legal and tax:** domestic, foreign, *Eurobond* (outside any one country's rules, bearer once), global. *Original issue discount* tax.
- **Markets:** investment grade vs high yield; indexes have many members and high turnover; *over the counter* dealers; *on-the-run* bonds are the newest and most liquid.
- **Primary:** public or private; debut or repeat; *reopening*. **Secondary:** distressed debt trades far below par.
- **Corporate short-term funding:** bank lines, *commercial paper* (with a backup line for roll-over risk), *repos*. **Banks:** deposits, certificates, interbank.
- **Repo:** sell a security and buy it back; *repo rate*, *haircut* = initial margin. Lower rate and haircut with better collateral and shorter term.
- **Governments:** *sovereign* (tax power; auctions: single or multiple price; competitive or not), *agency* (quasi-government), *local* (general obligation, revenue bonds), *supranational*.
@talk
A: A bond is just a loan cut into pieces. Is there more to say?
B: The contract. Two bonds with the same coupon can be very different animals.
A: Example?
B: One can be called. If rates fall, the company says thank you, takes it back, and you must reinvest at lower rates.
A: So I want more yield for that.
B: And for a putable one you accept less, as you hold the right.
A: Covenants. Positive and negative.
B: Positive: things you'd do anyway, like paying tax. Negative: a fence. No more debt above this line. Those cost the firm freedom, and protect the lender.
A: Repos sound complicated.
B: A pawn shop. I hand you my government bond tonight, you give me cash, tomorrow I buy it back for a little more. That "little more" is the repo rate.
A: And the haircut?
B: You lend me ninety-eight on a bond worth a hundred, in case I vanish and the price falls.
A: How does a government borrow?
B: By auction. Those who don't care about the price put in a non-competitive bid, and surely get bonds. The others compete.
A: And a company with commercial paper?
B: Cheap money for a few weeks, again and again. The danger is the day when nobody wants to renew. So it keeps a bank line in reserve.
@q
? Which bond gives a right to the issuer? | Callable | Putable | Convertible | The issuer can repay early when rates fall.
? A convertible bond can be exchanged for 25 shares, and the share price is $44. What is its conversion value? | $1,100 | $1,000 | $44 | 25 × 44.
? A clause stops a firm from paying dividends above a limit. What is it? | A negative covenant | An affirmative covenant | A credit enhancement | It forbids an action.
? The principal of a bond rises with the consumer price index. Which type is it? | Capital-indexed | Step-up | Payment in kind | Coupons rise too, as they are paid on a larger principal.
? A dealer sells a bond for $98 and agrees to buy it back in a week; the bond is worth $100. What is the haircut? | 2% | 98% | $98 | The lender is protected against a price fall.
? Which bidder is sure to receive bonds in a government auction? | A non-competitive bidder | The highest-yield bidder | Any foreign bidder | They accept the price that the auction sets.
? A city repays a bond only from the tolls of a bridge. What is it? | A revenue bond | A general obligation bond | A sovereign bond | It has no claim on general taxes.
? Which bonds are usually the most liquid? | On-the-run government bonds | High-yield corporate bonds | Old agency bonds | They are the most recently issued.
? What protects buyers of commercial paper from roll-over risk? | A backup line of credit | A high coupon | A call provision held by the issuer | A bank stands ready if the market closes.
? The full principal is paid only at maturity. What structure is it? | Bullet | Fully amortising | Sinking fund | Most corporate bonds are bullets.
? Which bond is issued outside the control of any single country? | Eurobond | Foreign bond | Municipal bond | It may be in any currency.
? What usually lowers a repo rate? | Better quality of collateral | A longer term | Collateral that is not delivered | The lender takes less risk.

## g3 | Bond prices and yields | Fixed income
Price one bond, then say its return in every dialect.
@notes
- **Price** = Σ coupon ÷ (1 + r)^t + par ÷ (1 + r)^N. Coupon > yield: *premium*; equal: *par*; coupon < yield: *discount*.
- **Yield to maturity (YTM)** is the IRR if you hold to maturity, all payments are made, and coupons are reinvested at the YTM.
- **Rules:** price moves against yield; the rise from a yield fall is larger than the fall from an equal rise (*convexity*); lower coupon and longer maturity mean bigger moves. *Pulled to par*: price moves to par as maturity comes.
- **Full (dirty) price** = flat (clean) price + *accrued interest* = coupon × days since payment ÷ days in the period. Dealers quote the flat price. Conventions: actual/actual (governments), 30/360 (corporates).
- **Matrix pricing:** estimate the yield of an illiquid bond from similar bonds by *interpolation*.
- **Periodicity:** (1 + APRm ÷ m)^m = (1 + APRn ÷ n)^n. A semi-annual bond basis yield is lower than its effective yield.
- **Other yields:** *street convention*, *true yield*, *government equivalent*, *current yield* = coupon ÷ price, *simple yield*, *yield to call*, *yield to worst* (the lowest).
- **Spreads:** *G-spread* (over government), *I-spread* (over swap rate), *Z-spread* (constant over the spot curve), *OAS* = Z-spread − option value (callable: OAS < Z).
- **Floaters:** coupon = reference rate + *quoted margin*. *Discount margin* = required. Price = par when they are equal; below par if credit gets worse. Low price risk.
- **Money market:** *discount rate* basis (on face, 360 days) understates return; *add-on* basis (on price). *Bond equivalent yield*: 365-day add-on.
@talk
A: A five percent bond in a world that wants six percent. What does it cost?
B: Less than par. Nobody pays full price for a small coupon. The discount makes up the difference.
A: And if I hold it to the end, I get exactly the yield to maturity?
B: Only if you're paid in full, and only if you reinvest each coupon at that same yield. Those are two big ifs.
A: I bought a bond in the middle of the coupon period, and I paid more than the quoted price. Was I cheated?
B: No, you paid accrued interest. The seller held the bond for part of the period and deserves that slice. You'll get it back with the next coupon.
A: Yields, yields, yields. Why so many?
B: Because people count in different ways. Twice a year, once a year, three hundred and sixty days. Before you compare, put them on the same basis.
A: And spreads?
B: A spread says how much more you get than a safe bond. The simplest compares two maturities. The Z-spread goes flow by flow along the spot curve.
A: And the option-adjusted one?
B: For a callable bond, part of the spread is pay for the call. Take it out, and you see what's left for credit and liquidity.
A: Floaters?
B: Their coupon follows the market, so the price stays near par, unless the issuer gets into trouble.
@q
? A bond's coupon is 4% and its yield is 5%. How does it trade? | At a discount | At a premium | At par | The coupon is below what investors want.
? Yields fall by 1% and rise by 1%. How do the price changes of an ordinary bond compare? | The gain is larger than the loss | The loss is larger than the gain | They are equal | This is convexity.
? Which bond's price changes most for the same yield change? | 20 years, 2% coupon | 20 years, 8% coupon | 5 years, 2% coupon | Long maturity and low coupon mean more sensitivity.
? A bond pays $30 each half year. 60 of 180 days have passed. What is the accrued interest? | $10 | $20 | $30 | 30 × 60 ÷ 180.
? The flat price is 98.50, and accrued interest is 1.20. What does the buyer pay? | 99.70 | 97.30 | 98.50 | Full price = flat price + accrued interest.
? The semi-annual yield is quoted at 6%. What is the effective annual yield? | 6.09% | 6.00% | 5.91% | 1.03² − 1.
? A bond with a $50 coupon costs $940. What is its current yield? | 5.32% | 5.00% | 4.70% | 50 ÷ 940.
? Bonds of 4 and 6 years yield 4.0% and 4.6%. What does matrix pricing give for a similar 5-year bond? | 4.3% | 4.0% | 4.6% | Interpolate between the two.
? For a callable bond, how does the OAS compare with the Z-spread? | It is lower | It is higher | It is equal | The value of the call is taken out.
? A floater's quoted margin is 1%, and the market now requires 1.5%. What is its price? | Below par | Above par | Exactly par | The coupon no longer pays enough for the credit risk.
? A bond trades at a premium, and its yield does not change. What happens to the price over time? | It falls towards par | It rises further | It stays the same | Prices are pulled to par.
? Which yield is the lowest of all calls and maturity? | Yield to worst | Current yield | True yield | It is a cautious measure for callable bonds.

## g4 | The term structure: spot, par and forward | Fixed income
Three curves that tell the same story.
@notes
- **Spot rate:** yield on a zero-coupon bond for that maturity. Discount each flow at its own spot rate: *no-arbitrage price*.
- **Par rate:** the coupon that makes a bond trade at par.
- **Forward rate:** a rate agreed now for a later loan. *2y1y* = the one-year rate two years from now.
- **Link:** (1 + zB)^B = (1 + zA)^A × (1 + f)^(B − A).
- **Spot from forwards:** (1 + z3)³ = (1 + 0y1y)(1 + 1y1y)(1 + 2y1y).
- **Par from spots:** 100 = Σ PMT ÷ (1 + zt)^t + 100 ÷ (1 + zN)^N.
- **Shapes:** *upward* (normal), *inverted*, flat, humped.
- **Order on an upward curve:** forward > spot > par. On an inverted curve: forward < spot < par.
- **Compare like with like:** the same currency, credit, liquidity, tax and periodicity. Use *on-the-run* bonds with interpolation.
- **Theories you may meet:** *pure expectations* (forwards = expected spot), *liquidity preference* (extra for longer), *segmented markets*.
- **Breakeven:** a forward rate is the reinvestment rate at which two strategies earn the same. If you expect lower rates than the forwards, buy the longer bond.
@talk
A: Spot, par, forward. I've read it four times, and I still sigh.
B: Let me use a train ticket. The spot rate is a direct ticket from today to year three. The forward is a ticket for only the last stretch, from year two to year three, bought today.
A: And they must fit together.
B: Yes. Two short tickets must cost as much as the direct one, or somebody will arbitrage.
A: And par?
B: That's the coupon that a new bond must pay to sell at exactly a hundred.
A: Why use a different rate for each cash flow?
B: Because money in one year isn't the same as money in ten. One yield for all is a shortcut. The spot curve is the precise way.
A: The curve usually slopes up?
B: Yes. If it slopes down, markets expect lower rates, often because they fear a recession.
A: So in an upward curve, which is highest?
B: Forwards on top, then spot, then par. Think of marks at school. If each new mark is better than the last, the new one lies above the average. The forward is the new mark, and the spot is the average.
A: That I will remember.
B: And use it for decisions. The forward is your breakeven. If you think rates will be lower than that, lock in the longer bond.
@q
? One-year and two-year spot rates are 3% and 4%. A 2-year bond pays 5% a year on 100. What is its price? | 101.93 | 101.89 | 100.00 | 5 ÷ 1.03 + 105 ÷ 1.04² = 4.854 + 97.078.
? What does "3y2y" mean? | A two-year rate starting in three years | A three-year rate starting in two years | A five-year spot rate | The first number is the start and the second the term.
? The 0y1y rate is 2%, and the 1y1y rate is 4%. What is the two-year spot rate? | 3.00% | 6.08% | 2.00% | √(1.02 × 1.04) − 1 = 2.995%.
? The yield curve slopes upwards. Which curve is the highest? | Forward | Spot | Par | The forward pulls the average up.
? What is a par rate? | The coupon at which a bond trades at 100 | The yield of a zero-coupon bond | The rate for a loan that starts later | It is found from the spot rates.
? Bond cash flows are discounted at the spot rates and give 103. The bond sells at 101. What can a trader do? | Buy the bond and sell its parts | Sell the bond and buy its parts | Nothing, as yields differ | It is cheap compared with its cash flows.
? An inverted curve often shows that markets expect: | lower rates in the future | higher rates in the future | higher inflation for ever | It often comes before a recession.
? You expect the one-year rate in a year to be below the forward rate. Which plan is better for a two-year period? | Buy the two-year bond now | Buy a one-year bond, then another | Hold cash for a year | You lock in the higher implied rate.
? What do spot rates describe? | Yields on zero-coupon bonds | Yields on callable bonds | Coupons of new corporate bonds | There is one payment, so there is no reinvestment risk.
? A long bond offers extra yield because investors like to keep money free. Which theory is it? | Liquidity preference | Pure expectations | Segmented markets | A premium pays for the longer term.
? Two-year and three-year spot rates are 3% and 4%. What is the 2y1y forward rate? | About 6.0% | About 5.0% | About 3.5% | 1.04³ ÷ 1.03² − 1 = 6.03%.
? Why use on-the-run bonds to build a yield curve? | They are liquid and trade near par | They have the highest credit risk | They have no maturity date | Fewer effects of tax and liquidity distort them.

## g5 | Duration, convexity and curve risk | Fixed income
How much does it hurt when rates move?
@notes
- **Sources of return:** coupons, *reinvestment* of coupons, gain or loss on sale. Rising rates hurt the price, help reinvestment.
- **Macaulay duration:** weighted average time of the flows. If the horizon = Macaulay duration, the two risks balance. *Duration gap* = Macaulay duration − horizon. Positive gap: you fear *rising* rates.
- **Modified duration** = Macaulay ÷ (1 + yield per period). %ΔP ≈ −ModDur × Δy.
- **Money duration** = ModDur × full price. **PVBP** (price value of a basis point) ≈ money duration × 0.0001.
- **Duration rises with** longer maturity, lower coupon, lower yield. *Zero*: Macaulay = maturity. *Perpetuity*: (1 + r) ÷ r. *Floater*: time to the next reset.
- **Convexity:** %ΔP ≈ −ModDur × Δy + ½ × convexity × (Δy)². It is good for the holder. More with *dispersed* flows.
- **Portfolio duration:** weighted average of the durations; exact only for *parallel* shifts.
- **Effective duration:** uses a shift of the *benchmark curve*: (P− − P+) ÷ (2 × P0 × Δcurve). Needed for callable, putable and mortgage bonds, where flows change.
- **Callable:** *negative convexity* at low yields (price capped). **Putable:** price has a floor.
- **Key rate duration:** sensitivity to one point on the curve: *shaping risk*.
- **Empirical duration** (from data) may be lower than *analytical* for risky bonds, as spreads often widen when government yields fall.
@talk
A: Duration in one sentence.
B: If it's seven, then a one percent rise in yields costs you about seven percent.
A: And the other meaning, the average time?
B: That's Macaulay. Think of the cash flows as weights on a plank. Duration is the point where the plank balances.
A: Why should I care about my horizon?
B: Because two things fight. If rates rise, your bond's price falls, but your coupons earn more. At a horizon equal to the duration, they cancel each other out.
A: So a short horizon and a long bond?
B: You fear rising rates. A long horizon and a short bond, you fear falling rates, as you'll reinvest at less.
A: Convexity is the correction.
B: And it's a friendly one. The real price is always a bit better than duration alone says, for a normal bond.
A: But for a callable bond?
B: Then it turns nasty. As rates fall, the price stops climbing, since the issuer is about to take the bond away. That's negative convexity.
A: And key rate duration?
B: Because the curve doesn't move like a lift, all floors together. Sometimes only the ten-year floor moves. Key rates tell you which floor you live on.
@q
? Modified duration is 6, and yields rise by 0.5%. What is the approximate price change? | −3.0% | +3.0% | −6.5% | −6 × 0.5%.
? Macaulay duration is 8.4, and the yearly yield is 5%. What is the modified duration? | 8.0 | 8.4 | 8.8 | 8.4 ÷ 1.05.
? Which bond has the highest duration? | A 15-year zero | A 15-year 6% bond | A 5-year zero | All value comes at the end.
? Macaulay duration is 9, and the horizon is 5 years. What is the main worry? | Rising rates | Falling rates | Neither | The gap is positive, so price risk is larger.
? Duration is 5 and convexity is 40. Yields fall by 2%. What is the estimated price change? | +10.8% | +10.0% | +9.2% | 5 × 2% + ½ × 40 × 0.02² = 10% + 0.8%.
? Which measure should be used for a callable bond? | Effective duration | Macaulay duration | Modified duration | Its cash flows depend on the path of rates.
? What is special about a callable bond at low yields? | Negative convexity | No interest rate risk | A price above that of a similar straight bond | The call price limits the gain.
? A bond position has a money duration of $4,500,000. What is its PVBP? | $450 | $45,000 | $4,500 | 4,500,000 × 0.0001.
? A portfolio has 60% in bonds with duration 4 and 40% in bonds with duration 9. What is its duration? | 6.0 | 6.5 | 7.0 | 0.6 × 4 + 0.4 × 9.
? Only the 10-year rate moves. Which measure helps most? | Key rate duration | Macaulay duration | Portfolio modified duration | It isolates one part of the curve.
? What lowers a bond's duration? | A higher coupon | A longer maturity | A lower yield | More cash comes early.
? In a crisis, government yields fall and credit spreads widen. How does empirical duration of high-yield bonds compare with analytical duration? | It is lower | It is higher | It is equal | The two effects offset each other in part.

## g6 | Credit risk and credit analysis | Fixed income
Will they pay, and what is left if they do not?
@notes
- **Expected loss** = probability of default (POD) × loss given default (LGD). LGD = 1 − recovery rate. Fair credit spread ≈ POD × LGD.
- **Spread drivers:** *macro* (cycle), *market* (dealer capacity, supply), *issuer* (credit). High-yield spreads move more. Price effect ≈ −ModDur × Δspread + ½ Cvx × (Δspread)².
- **Rating agencies:** investment grade = BBB− / Baa3 and above. Limits: *lag* the market, miss hard-to-judge risks (lawsuits, climate), can be wrong; same issuer may have split ratings.
- **Notching:** an issue may be rated above or below the issuer because of priority. *Structural subordination*: debt of the holding company ranks behind that of its operating units.
- **Seniority:** first lien, second lien, senior unsecured, subordinated, junior. Creditors of the same class rank *pari passu*. Priority is not always kept in a reorganisation.
- **Sovereign:** *qualitative*: institutions, fiscal flexibility, monetary effectiveness, economic flexibility, external status (reserve currency). *Quantitative*: debt to GDP, interest to revenue, growth, reserves, external debt.
- **Local government:** general obligation (tax base) vs revenue bonds (project; *debt service coverage*).
- **Corporate, qualitative:** business model, industry, competition, governance, covenants, accounting. **Quantitative:** profitability, *leverage* (debt ÷ EBITDA, retained cash flow ÷ debt), *coverage* (EBIT ÷ interest), liquidity.
- **Secured investors** look at collateral; unsecured ones at cash flow.
- **High yield:** more weight on liquidity, recovery, projections, covenants, structure.
@talk
A: Lending to a company. What are the two questions?
B: How likely is it that they don't pay? And if they don't, how much do I lose?
A: Two percent chance of default, and I'd lose sixty percent.
B: Then you expect to lose one point two percent a year. If the extra yield is below that, say no.
A: Can I trust the ratings?
B: Use them, don't worship them. They move slowly. The bond price often falls months before the rating does.
A: What's notching?
B: The same company, different bonds. One is secured by a factory, one is at the end of the queue. So the ratings are moved up or down a step.
A: And a holding company?
B: That's a nasty one. The cash is in the daughters. Lenders to the daughters eat first. If you lent to the mother, you get what's left.
A: For a country?
B: You can't sell a country's factories. So you look at willingness too. Institutions, history, currency. And whether it can print the money that it owes.
A: And for a company, which numbers?
B: Three: profit, leverage, coverage. How much do they earn, how many years of earnings do they owe, how many times do they cover the interest.
A: Then covenants.
B: Always. In high yield, the fine print is half of the analysis.
@q
? The default probability is 3%, and the recovery rate is 40%. What is the expected loss? | 1.8% | 1.2% | 3.0% | 3% × 60%.
? Which rating is the lowest in investment grade? | BBB− | BB+ | A− | Below it, bonds are high yield.
? What is a weakness of credit ratings? | They often lag market prices | They change each hour | They cover only governments | Spreads usually react sooner.
? Debt of a holding company ranks behind the debt of its subsidiaries. What is this called? | Structural subordination | Cross-default of the group | Pari passu | The subsidiaries' cash first serves their own lenders.
? Which debt is paid first in a liquidation? | First lien loan | Senior unsecured bond | Subordinated bond | It has a claim on specific assets.
? A spread widens by 1%, and spread duration is 5. What is the approximate price change? | −5% | +5% | −1% | It works like a change of yield.
? A country can borrow in its own widely held reserve currency. What does it do to its credit? | It strengthens it | It weakens it | It has no effect | Demand for its debt is steady.
? Which ratio measures coverage? | EBIT to interest | Debt to EBITDA | Debt to capital | It shows how easily interest is paid.
? Debt is $600m and EBITDA is $150m. What is the leverage ratio? | 4.0 | 0.25 | 2.5 | 600 ÷ 150.
? When do credit spreads usually widen? | At the start of a recession | In a strong expansion | When central banks buy bonds | Defaults are feared.
? What do buyers of a toll road's revenue bond look at? | The debt service coverage of the project | The size of the country's currency reserves | The city's income tax | Payment depends on the project's income.
? Which matters more in high-yield than in investment-grade analysis? | Recovery value and covenants | The size of the brand | The colour of the rating outlook | Default is a real possibility.

## g7 | Securitisation: ABS and mortgages | Fixed income
Turn loans into bonds, and decide who takes the first loss.
@notes
- **Securitisation:** loans are pooled and sold to a *special purpose entity (SPE)*, which issues bonds paid from the pool. *Bankruptcy remote* from the seller.
- **Benefits:** *issuer*: cheaper funding, capital relief, fees; *investors*: access to loans, chosen risk; *economy*: more liquidity and lending.
- **Parties:** seller (originator), SPE (issuer), *servicer* (collects), trustee, underwriter, rating agencies.
- **Tranching:** *time tranching* (order of principal) and *credit tranching* (order of losses: equity or first loss, mezzanine, senior).
- **Credit enhancement, internal:** *overcollateralisation, excess spread, subordination*. External: guarantees.
- **Covered bonds:** loans stay on the bank's balance sheet in a separate *cover pool*; investors have *dual recourse*; bad loans are replaced. Lower yield than ABS.
- **Non-mortgage ABS:** *credit card* (non-amortising; *lockout or revolving period*, early amortisation), *auto, solar* loans (amortising).
- **CDO / CLO:** a manager buys loans or bonds; the *coverage tests* protect senior tranches.
- **Mortgages:** loan-to-value (LTV), debt-to-income; prime and subprime; fixed or adjustable; *recourse* or not.
- **Prepayment risk:** *contraction* (rates fall, money returns early, reinvest at less) and *extension* (rates rise, money returns late).
- **Agency RMBS** (guaranteed) and non-agency. *Pass-through*: monthly share of the pool; pass-through rate < mortgage rate.
- **CMO:** *sequential pay*, *PAC* (planned; protected by *support* tranches), *Z-tranche*, floating, residual.
- **CMBS:** commercial property; key: *debt service coverage ratio* = net operating income ÷ debt service, and LTV; *call protection*, and *balloon risk*.
@talk
A: Explain securitisation as if I were a baker.
B: You have a thousand customers who pay you monthly for cakes they've already eaten. You bundle those payments, sell them today, and get cash for more flour.
A: And who buys?
B: Investors. Some want safety, some want yield. So you cut the bundle in layers. The top layer is paid first. The bottom layer takes the first losses, and gets the most if all goes well.
A: Why through a separate company?
B: So that if your bakery goes bankrupt, your creditors can't touch the bundle.
A: Mortgages have an extra problem.
B: Yes. People can repay early, and they do it when rates fall, exactly when you don't want your money back.
A: That's contraction risk.
B: And when rates rise, nobody repays, and you're stuck with a low rate for longer. Extension risk.
A: So how do you help a nervous investor?
B: With a planned tranche. It gets a steady schedule, as long as repayments stay in a range. The support tranche takes the bumps.
A: And with offices and malls?
B: Those are commercial. Look at whether rents cover the debt. And watch the end, as a big balloon payment is due, and the owner may not be able to refinance.
A: Covered bonds?
B: Two promises. The bank owes you, and if the bank fails, the pool does.
@q
? Why are the loans sold to a special purpose entity? | To separate them from the seller's bankruptcy | To raise the interest that borrowers pay | To avoid the need for a servicer | Investors depend on the pool and not on the seller.
? Which tranche takes the first losses? | Equity | Senior | Mezzanine | It also has the highest expected return.
? Pool loans total $110m, and bonds issued total $100m. What is this protection? | Overcollateralisation | Excess spread in the pool | Subordination | The extra $10m absorbs losses.
? Rates fall, and home owners refinance. Which risk hits the investor? | Contraction risk | Extension risk | Default risk | Money returns early and must be reinvested at lower rates.
? Which tranche has the most stable cash flows? | PAC | Support | Residual | Support tranches absorb changes in prepayments.
? What do covered bond investors have that ABS investors lack? | A claim on the issuing bank as well | A higher yield | A claim on the borrowers' wages | This is dual recourse.
? What happens during the lockout period of a credit card ABS? | Principal repaid is used for new receivables | Investors receive all of the principal | No interest is paid | It lasts for a set revolving period.
? Net operating income is $1.5m, and yearly debt service is $1.2m. What is the coverage ratio? | 1.25 | 0.80 | 1.30 | 1.5 ÷ 1.2.
? In a sequential-pay structure, which tranche has the least extension risk? | The first to be paid | The last to be paid | The residual | It receives principal before the others.
? What is balloon risk in commercial mortgages? | The borrower cannot refinance the final payment | The rents of the property grow too quickly | Loans are repaid early | It is a kind of extension risk.
? Who collects payments from the borrowers in a securitisation? | The servicer | The trustee | The rating agency | It is often the original lender.
? Why does a pass-through security pay less than the mortgages in the pool? | Servicing and guarantee fees are taken out | Tax is deducted at source | The first losses of the pool are kept back | The difference covers the costs.

## h2 | Derivative markets and instruments | Derivatives
Contracts whose value hangs on something else.
@notes
- **Derivative:** value comes from an *underlying* (share, bond, currency, commodity, rate, credit). Elements: underlying, size, price, maturity, *long* and *short*.
- **Exchange-traded:** standard, *clearing house*, daily *mark to market*, transparent, little counterparty risk. **OTC:** tailored, private, more counterparty risk; many standard swaps are now *centrally cleared* (CCP).
- **Forward commitments:** both sides must act: *forwards, futures, swaps*. **Contingent claims:** one side has a right: *options, credit default swaps*.
- **Forward payoff at expiry:** long: ST − F0; short: F0 − ST.
- **Futures margins:** initial, maintenance; if below *maintenance*, top up to the *initial* level. *Price limits*.
- **Swap:** a series of exchanges, such as fixed for floating on a *notional*. Only the net is paid.
- **Call:** payoff max(0, ST − X); buyer's profit less the premium. **Put:** max(0, X − ST). Sellers have the opposite. *American*: any time; *European*: only at expiry.
- **Maximum loss:** buyer = premium; call writer = unlimited; put writer = X − premium.
- **Credit default swap:** the buyer pays a spread, and is paid if a *credit event* occurs. The seller is long credit risk.
- **Uses:** hedge, change exposure, create payoffs, *price discovery*, lower costs, easy short positions.
- **Risks:** *implicit leverage*, lack of transparency, *basis risk*, *liquidity risk* from margin calls, counterparty, systemic risk.
- **Hedge types:** *cash flow* (floating to fixed, currency sale), *fair value* (fixed to floating), *net investment* (foreign unit).
@talk
A: Are derivatives gambling?
B: A knife isn't a crime. A sugar grower who sells his crop forward sleeps better. Someone who bets his house on oil doesn't.
A: Let's get the families straight.
B: Two. In the first, both sides are bound. Forwards, futures, swaps. In the second, one side has paid for a right, and can walk away. Options.
A: Forward or future?
B: A forward is a private suit made by a tailor. A future is a standard suit from a shop, with a clearing house in the middle and a settlement each evening.
A: Why each evening?
B: So that losses can't pile up. You lose today, you pay today.
A: And if I don't pay?
B: Your position is closed. That's the liquidity risk. You may be right in the end, and out of the game before that.
A: Options. Worst case for the buyer?
B: You lose the premium, full stop. For the seller of a call, there's no ceiling to the pain.
A: And a credit default swap?
B: Insurance on a borrower. You pay a yearly fee. If the borrower fails, the seller pays you.
A: Basis risk?
B: You hedge with something similar, not identical. Your jet fuel with crude oil. Most days they dance together. Some days they don't.
@q
? Which contract gives one side a right and no duty? | An option | A future | A swap | The holder may let it lapse.
? An investor is long a forward at $50, and the spot price at expiry is $44. What is the payoff? | −$6 | +$6 | −$50 | 44 − 50.
? A put has an exercise price of $60 and cost $4. The share ends at $51. What is the buyer's profit? | $5 | $9 | −$4 | 60 − 51 − 4.
? A futures account falls below the maintenance margin. To what level must it be topped up? | The initial margin | The maintenance margin | The contract value | This differs from margin loans on shares.
? What is the greatest loss of a call buyer? | The premium | The exercise price | Unlimited | The option is simply not exercised.
? Who loses most if a share price rises without limit? | The writer of a naked call | The buyer of a put | The writer of a covered put | Its loss has no ceiling.
? Which feature belongs to OTC derivatives? | Terms made to fit the client | Daily settlement by an exchange | Standard sizes and dates | The price is less transparency.
? A firm with a floating-rate loan enters a swap to pay fixed. Which hedge is it? | Cash flow hedge | Fair value hedge | Net investment hedge | It makes future interest payments certain.
? The buyer of a credit default swap: | gains if the borrower's credit gets worse | gains if the borrower's credit improves | lends money to the borrower | It is short credit risk.
? An airline hedges jet fuel with crude oil futures. What risk stays? | Basis risk | Upside risk | Inflation risk | The two prices may not move together.
? What does a central counterparty do? | Stands between buyer and seller | Sets the price of the underlying | Guarantees a profit to both | It lowers counterparty risk but concentrates it.
? Which benefit do futures markets offer to everyone? | Price discovery | Guaranteed returns | Freedom from tax | Prices show what the market expects or will pay.

## h3 | Pricing forwards, futures and swaps | Derivatives
Carry the asset or carry the contract: the cost must be the same.
@notes
- **Arbitrage:** equal payoffs must cost the same. **Replication:** asset + borrowing = long forward. A hedged position earns the *risk-free rate*.
- **Forward price, no income:** F0(T) = S0 × (1 + r)^T. At the start, the forward's *value* is zero.
- **With income and costs:** F0 = [S0 − PV(income) + PV(costs)] × (1 + r)^T. Continuous for an index: S0 × e^((r − i)T).
- **Convenience yield:** a non-cash benefit of holding a commodity; lowers the forward price.
- **Currency:** F = S × e^((rf price − rf base) × T), or the ratio of (1 + r).
- **Value during life (long):** Vt = St − F0(T) ÷ (1 + r)^(T − t), adjusted for income and costs. **At expiry:** ST − F0.
- **The forward price is not a forecast** of the spot price.
- **Forward rate agreement (FRA):** fixes a future interest rate. The fixed payer (long) gains if rates rise. Its price is the implied forward rate; settled at the start of the period, discounted.
- **Futures vs forwards:** same price if rates are constant or not correlated with futures prices. If futures prices and rates are *positively* correlated, futures are worth more to the long side.
- **Interest rate futures price** = 100 − rate. Futures have no convexity; an FRA has some: *convexity bias*.
- **Swap** = a series of off-market forwards that together have zero value at the start. **Fixed rate (par swap rate)** = (1 − last discount factor) ÷ sum of the discount factors.
- **After the start:** the fixed payer gains if expected floating rates rise.
@talk
A: What's gold for delivery in one year worth today?
B: Forget opinions. I can buy gold now with borrowed money, keep it a year, and hand it over. So the forward must equal today's price plus a year of interest, plus storage.
A: And if someone offers more?
B: I sell to him forward, buy gold now, and lock in a profit without risk. A thousand others do the same, and the offer disappears.
A: So the forward isn't a prediction.
B: No. It's a cost of carry. That's the sentence to remember.
A: And if the asset pays me? A share with a dividend?
B: Then holding it is nicer, so the forward is lower. Benefits reduce it, costs raise it.
A: On day one, what's the contract worth?
B: Zero. Nobody pays. The price is chosen to make it fair.
A: And three months later?
B: Then it has a value. Compare today's spot with the present value of what I promised to pay.
A: Swaps look frightening.
B: A swap is a necklace of forwards. One fixed rate for all, chosen so that the whole necklace is worth nothing at the start.
A: I pay fixed, and rates go up.
B: You smile. You still pay the old low rate, and you receive the new higher one.
@q
? A share at $80 pays no dividend, and the risk-free rate is 5%. What is the one-year forward price? | $84.00 | $80.00 | $76.19 | 80 × 1.05.
? A share at $100 pays a dividend with a present value of $3. The rate is 4%. What is the one-year forward price? | $100.88 | $104.00 | $107.12 | (100 − 3) × 1.04.
? What is the value of a forward contract to both sides at the start? | Zero | The forward price | The spot price | The price is set so that nobody pays.
? What raises the forward price of a commodity? | Storage costs | A convenience yield | Income from the asset | Costs of holding must be recovered.
? A forward was made at $105 for delivery in one year from now. Spot is $110, and the rate is 5%. What is the value to the long side? | $10 | $5 | $0 | 110 − 105 ÷ 1.05.
? A forward trades above its no-arbitrage price. What should a trader do? | Sell the forward and buy the asset with a loan | Buy the forward and sell the asset short | Buy both of them | This is a carry arbitrage.
? The fixed payer in a forward rate agreement gains when: | the reference rate rises | the reference rate falls | the bond price rises | It locked in a lower borrowing cost.
? A rate futures contract is quoted at 96.25. What is the implied rate? | 3.75% | 96.25% | 0.9625% | 100 − 96.25.
? Discount factors for years 1 and 2 are 0.96 and 0.92. What is the two-year par swap rate? | 4.26% | 8.00% | 4.00% | (1 − 0.92) ÷ (0.96 + 0.92).
? Futures prices and interest rates are positively correlated. How do futures compare with forwards for the long side? | They are more attractive | They are less attractive | They are the same | Gains are invested at higher rates.
? What happens to the value of a pay-fixed swap when rates fall? | It falls | It rises | It stays at zero | The payer is locked in at a higher rate.
? What is a swap most like? | A set of forward contracts | A set of long calls | A single futures contract | Each payment is like a forward with the same fixed price.

## h4 | Option value, parity and the binomial model | Derivatives
What a right is worth, and how puts and calls are tied.
@notes
- **Option value** = *exercise value* + *time value*. In, at or out of the money. Time value falls to zero at expiry.
- **Lower limits (European, no income):** call ≥ max[0, S − X ÷ (1 + r)^T]; put ≥ max[0, X ÷ (1 + r)^T − S].
- **What moves value:**
  - higher S: call up, put down; higher X: call down, put up
  - more *volatility*: both up; longer *time*: both up (usually, a deep in-the-money European put may lose)
  - higher risk-free rate: call up, put down; more income: call down, put up; more storage cost: call up, put down
- **Put-call parity:** S + p = c + X ÷ (1 + r)^T. *Protective put* = *fiduciary call*.
- **Rearranged:** p = c + PV(X) − S; synthetic call = S + p − PV(X).
- **Covered call:** S − c = PV(X) − p.
- **Put-call forward parity:** replace S with F0 ÷ (1 + r)^T.
- **Firm value link:** equity = a *call* on the firm's assets with X = debt; lenders hold a riskless bond and are *short a put*.
- **Binomial, one period:** up factor u, down factor d. *Hedge ratio* h = (c+ − c−) ÷ (S+ − S−).
- **Risk-neutral probability:** π = (1 + r − d) ÷ (u − d). Value c0 = [π c+ + (1 − π) c−] ÷ (1 + r).
- **Actual probabilities do not matter**; volatility (u and d) does. Discount at the *risk-free rate*.
@talk
A: A call with a price of five, and the share is exactly at the exercise price. Why would I pay five for nothing?
B: You pay for time and hope. The share may jump before expiry, and you can't lose more than the five.
A: So more shaking is good?
B: For an option holder, yes. You have the upside, and the downside is cut off. It's the only place where people like volatility.
A: Put-call parity. Sell it to me.
B: Picture two safe plans. Plan one: own the share and a put. Plan two: own a call and enough cash to pay the exercise price. At the end, both give you the better of the share or the cash. So they cost the same today.
A: And if they don't?
B: Sell the dear one, buy the cheap one, and go for lunch.
A: The binomial model says that the real chance of going up doesn't matter. I don't believe it.
B: I know, it feels wrong. But you can build a mix of shares and an option that pays the same in both cases. If the outcome is the same either way, the chance doesn't matter.
A: And its return must be the risk-free rate.
B: Exactly. That's the whole trick. No guess about the direction, only about the size of the jump.
A: So I need the up move, the down move and the rate.
B: That's all. Work out the risk-neutral chance, take the average, discount it once.
@q
? A call with X = $50 costs $7, and the share is at $54. What is its time value? | $3 | $4 | $7 | 7 − (54 − 50).
? What does higher volatility do to option values? | Raises calls and puts | Raises calls and lowers puts | Lowers calls and puts | Gains grow, and losses stay limited.
? S = 40, c = 5, and PV(X) = 38. What is the put worth by parity? | $3 | $7 | $2 | 5 + 38 − 40.
? A fiduciary call is a long call plus: | a risk-free bond | a short put option | the share | It equals a protective put.
? A higher risk-free rate has which effect? | Call up, put down | Call down, put up | Both up | The present value of the exercise price falls.
? A share at $50 can go to $60 or $45. The call has X = $50. What is the hedge ratio? | 0.67 | 1.00 | 0.33 | (10 − 0) ÷ (60 − 45).
? u = 1.2, d = 0.9 and r = 5%. What is the risk-neutral probability of an up move? | 0.50 | 0.60 | 0.33 | (1.05 − 0.9) ÷ 0.3.
? With π = 0.5, the call pays $10 or $0 in a year, and r = 5%. What is it worth? | $4.76 | $5.00 | $9.52 | 0.5 × 10 ÷ 1.05.
? Which input is not needed in the binomial model? | The actual chance of a rise | The size of the up move | The risk-free rate | Hedging removes the need for it.
? A firm's shares can be seen as: | a call on its assets | a put on its assets | a riskless bond | Owners get what is above the debt.
? An option is far out of the money, one day before expiry. What is its value? | Close to zero | Close to the exercise price | Equal to the share price | Little time is left for a change.
? Which position equals a long share plus a long put? | A protective put | A covered call | A short forward | The put sets a floor.

## i2 | Alternative funds: structures, fees and results | Alternatives
How the money goes in, what the manager takes, and what you really earned.
@notes
- **Alternatives:** private capital, real assets, hedge funds, digital assets. Traits: less liquid, special skills, low correlation with shares and bonds, less regulation and data.
- **Ways to invest:** *fund* (most access, highest fees), *co-investment* (beside the fund, lower fees), *direct* (most control, most skill needed).
- **Limited partnership:** *general partner (GP)* runs it with unlimited liability; *limited partners (LPs)* give capital. *Side letters* give special terms. Joint ventures are used in property.
- **Fees:** *management fee* on committed capital (private equity) or assets (hedge funds); *performance fee / carried interest* over a *hurdle*: *hard* (only on the excess), *soft* (on all once passed). *Catch-up clause*. *High-water mark*. *Clawback*.
- **Waterfall:** *deal by deal (American)* favours the GP; *whole of fund (European)* favours LPs.
- **Life cycle:** *capital commitment*, *deployment*, *distribution*: the *J-curve*. **Vintage year** matters: compare with the same vintage.
- **Measures:** *IRR* (timing), *MOIC* = (realised + unrealised value) ÷ invested capital (ignores time).
- **Hedge funds:** *lockup*, *notice period*, *gate*, *soft lockup* fees. Leverage magnifies: r + (Vb ÷ Vc)(r − rb).
- **Fair value levels:** 1 quoted, 2 observable inputs, 3 models. Level 3 prices are smoothed: risk looks too low.
- **Biases in indexes:** *survivorship* and *backfill* raise the reported returns.
- **"2 and 20" example:** $100m grows to $115m: fee 2% of year-end assets = 2.3; incentive on 15 = 3.0; net return = 9.7%. With the incentive computed net of the fee: 20% × 12.7 = 2.54; net 10.16%.
@talk
A: My uncle says that his hedge fund made fifteen percent. He got ten.
B: Both true. Two percent of the assets, and twenty percent of the gain. The house takes its slice first.
A: Is there no protection?
B: There is. A hurdle: no bonus until a minimum. And a high-water mark: no bonus twice for the same gain.
A: Hard and soft hurdle?
B: Hard: the bonus is only on what's above the bar. Soft: once you jump over the bar, the bonus is on everything.
A: So investors like it hard.
B: Yes, for once.
A: Why does private equity show losses at first?
B: You pay fees from day one, and the companies need years to grow. So the line goes down and then up. It's shaped like the letter J.
A: And if I'm told, "We made three times your money"?
B: Ask, in how many years? Three times in five years is superb. In twenty years, it's modest. The multiple has no clock.
A: These funds look so calm in the charts.
B: Because nobody prices the assets every day. If you never look at the thermometer, you never have a fever.
A: And the indexes?
B: Dead funds disappear from them, and only happy funds join. So the averages flatter.
@q
? Who has unlimited liability in a limited partnership? | The general partner | The limited partners | The placement agent | The GP runs the fund.
? A fund returns 12% with an 8% hard hurdle and a 20% performance fee. What is the fee, before other fees? | 0.8% | 2.4% | 1.6% | 20% of the 4% excess.
? With a soft hurdle of 8% that is passed, a 20% fee on a 12% return is: | 2.4% | 0.8% | 1.6% | It applies to the whole gain.
? What is the benefit of co-investing? | Lower fees than in a fund | No need for any due diligence | Daily liquidity | The investor joins a deal beside the fund.
? Which waterfall is better for limited partners? | Whole of fund | Deal by deal | Both are the same | Their capital comes back before carry is paid.
? $50m was invested; $60m has been paid out, and $40m of value remains. What is the MOIC? | 2.0x | 1.2x | 0.8x | (60 + 40) ÷ 50.
? What does the MOIC ignore? | The time taken | Unrealised value | The capital invested | IRR takes timing into account.
? A fund limits how much can be withdrawn on one date. What is this? | A gate | A hurdle | A clawback | It protects the fund from forced sales.
? What effect do Level 3 valuations have on measured risk? | They make it look too low | They make it look too high | None | Prices are smoothed and move late.
? A clawback lets investors: | recover excess performance fees | leave the fund early | change the general partner | Early gains may be followed by losses.
? Funds that fail are removed from an index. What happens to its reported return? | It is too high | It is too low | It is correct | This is survivorship bias.
? A fund earns 9% on its assets and borrows an amount equal to its equity at 5%. What is the return on equity? | 13% | 14% | 18% | 9% + 1 × (9% − 5%).

## i3 | Private capital, real estate and infrastructure | Alternatives
Own the firm, lend to it, or own the road.
@notes
- **Private equity:** *leveraged buyout (LBO)*, *management buyout / buy-in*; *venture capital*: pre-seed, seed, early, later, mezzanine (before IPO); *growth (minority)* equity.
- **Value in buyouts:** better operations, debt paid down, higher multiple.
- **Exits:** *trade sale* (to a competitor; quick, possible premium), *IPO* (high price, costly, public), *secondary sale*, *recapitalisation* (a dividend from new debt, not a full exit), SPAC, write-off.
- **Private debt:** *direct lending* (senior, often floating; *unitranche*), *mezzanine* (below senior, with warrants), *venture debt*, *distressed debt*. Risk and return rise from senior to equity.
- **Diversification:** private capital's links with public markets are positive but below one; vintage spread helps.
- **Real estate:** residential (largest), commercial. *Direct* (control, tax benefits; illiquid, concentrated) or *indirect* (*REITs*: no company tax if income is paid out; more like shares in the short run).
- **Strategies by risk:** *core* (let, stable), *core-plus*, *value-add*, *opportunistic*.
- **Returns:** income + price change. Values from comparables, income (NOI ÷ cap rate), cost.
- **Infrastructure:** long-lived assets for public use: *economic* (transport, energy, telecom), *social* (schools, hospitals). *Greenfield* (to build: more risk and return), *brownfield* (exists), *secondary stage*. Public-private partnerships. Payments: *availability, usage (demand risk), take-or-pay*.
- **Why hold it:** stable, long, inflation-linked flows; fits pension funds. Risks: regulation, demand, construction, politics.
@talk
A: How does a buyout fund make money? I hear it's only debt.
B: Three engines. Run the company better, pay down the debt with its own cash, and sell it at a better price.
A: Which one is honest work?
B: The first. The other two need calm markets.
A: And venture capital?
B: A different sport. Ten bets. Six die, three limp, one flies to the moon and pays for all.
A: How do they get out?
B: Sell to a competitor, list on the exchange, or sell to another fund. The competitor often pays best, as it saves costs.
A: Private debt?
B: The same firms, but as a lender. Senior is safe and dull. Mezzanine is lower in the queue, with a little sweetener of shares.
A: Property next. I've got one flat. Am I a real estate investor?
B: A concentrated one. A REIT gives you a slice of a hundred buildings, and you can sell it in a second. But in a panic it behaves like a share.
A: And a toll bridge?
B: Infrastructure. If it exists already and cars are crossing, that's brownfield, quite calm. If it's still a drawing, that's greenfield, and anything can go wrong.
A: Why do pension funds love it?
B: They must pay pensions for forty years, and bridges pay tolls for forty years. It fits like a key in a lock.
@q
? Which exit sells the company to a competitor? | Trade sale | IPO | Recapitalisation | The buyer may pay for synergies.
? A fund's company borrows and pays the fund a large dividend. What is this? | Recapitalisation | A secondary sale | A write-off | The fund still owns the company.
? Which private debt ranks lowest and may include warrants? | Mezzanine | Senior direct loan | First lien loan | Extra return pays for extra risk.
? A property has net operating income of $600,000, and the cap rate is 6%. What is its value? | $10m | $3.6m | $36m | 600,000 ÷ 0.06.
? Which real estate strategy has the lowest risk? | Core | Value-add | Opportunistic | Good, fully let buildings.
? What is the main advantage of a REIT over a single building? | Liquidity and diversification | Full control of the assets | No market risk | Units trade on an exchange.
? A new airport still has to be built. What type of infrastructure is it? | Greenfield | Brownfield | Secondary stage | Construction and demand risk are high.
? A hospital's owner is paid for keeping it ready for use, whatever the number of patients. What is this? | An availability payment | A usage-based payment | A tariff | Demand risk stays with the government.
? Money goes to a firm with only an idea and a small team. Which stage is it? | Seed | Later stage | Mezzanine | It is among the earliest stages.
? How do greenfield returns compare with those of brownfield? | Higher expected, with more risk | Lower expected, with more risk | The same | Investors are paid for construction risk.
? In a leveraged buyout, how does debt repayment create value for the fund? | The share of the firm that belongs to equity grows | The interest cost rises, and tax goes up with it | It lowers the sale price | Cash flow of the firm pays the lenders.
? What makes infrastructure attractive to pension funds? | Long, stable, often inflation-linked income | Daily liquidity | High short-term growth of the share price | It matches long-term payments.

## i4 | Natural resources, hedge funds and digital assets | Alternatives
Fields, fuel, funds and tokens.
@notes
- **Land:** *raw land* (price only), *farmland* (row crops or permanent crops; income + price; weather risk; often leased), *timberland* (biological growth; *harvest can wait*: a valuable option).
- **Climate:** both can store carbon; exposed to drought and rules.
- **Commodities:** no cash flow; return from price. Mostly via *futures*, also funds, ETPs, producers' shares, specialised funds.
- **Futures price** = spot × (1 + r) + storage − *convenience yield*. *Contango*: futures above spot (negative *roll return* for the long). *Backwardation*: futures below spot (positive roll return).
- **Why hold:** diversification, *inflation hedge*. Risk: high volatility.
- **Hedge fund strategies:** *equity hedge* (long/short, market neutral, short-biased), *event-driven* (merger arbitrage, distressed, activist), *relative value* (convertible, fixed income arbitrage), *opportunistic* (macro, managed futures).
- **Vehicles:** fund, *fund of funds* (diversified, double fees), *master-feeder*, separately managed account.
- **Hedge fund risk:** leverage, illiquidity, tail risk; correlation rises in crises.
- **Distributed ledger:** shared record, *consensus*: *proof of work* (energy, miners), *proof of stake* (validators). *Permissionless* (open) or *permissioned*. *Smart contracts*. *Tokenisation*.
- **Digital assets:** cryptocurrencies, *stablecoins*, meme coins, *central bank digital currency*, tokens: *NFT*, security, utility, governance.
- **Crypto vs classic:** no cash flow or intrinsic value, high volatility, uneven rules, fraud and custody risk. Access: coins, exchange-traded products, futures, trusts, shares of crypto firms. Exchanges: *centralised* or *decentralised*.
@talk
A: A forest is an investment?
B: A lovely one. If the price of wood is poor, you wait. The trees don't mind. They keep growing.
A: And farmland?
B: There you can't wait. Tomatoes don't store themselves. But you get rent, or a harvest, each year.
A: Commodities. I buy oil, and oil goes up. I win?
B: Only if you bought through futures at a good price. Each month you roll to the next contract. If the next one is dearer, you lose a little on each roll.
A: That's contango.
B: Yes. In backwardation the next one is cheaper, and the wind is behind you.
A: Hedge funds in four drawers, please.
B: Long and short shares. Events, like mergers. Relative value, small price gaps between twins. And the big macro views on whole economies.
A: A merger has been announced. The fund buys the target?
B: Buys the target, shorts the buyer, and earns the gap if the deal closes. If it breaks, it hurts.
A: Now crypto. Should it be in a portfolio?
B: The exam wants you to see both sides. Low correlation at times, new technology. And no cash flow, wild prices, lost passwords, and fraud.
A: Proof of work and proof of stake?
B: Work: computers race and burn power. Stake: you lock up coins as a guarantee of good behaviour.
@q
? Which land asset gives the owner freedom to delay the harvest? | Timberland | Row crop farmland | Raw land | Trees keep growing while prices are low.
? Futures prices are above the spot price. What is this? | Contango | Backwardation | A hurdle | The roll return of a long position is negative.
? What lowers a commodity's futures price compared with spot? | Convenience yield | Storage cost | Cost of interest | Having the goods at hand is worth something.
? A fund buys the target and shorts the buyer after a bid. Which strategy is it? | Merger arbitrage | Global macro | Market neutral | It is event-driven.
? What is the main drawback of a fund of funds? | A second layer of fees | No diversification | No due diligence | Investors pay both managers.
? A fund goes long and short in shares so that beta is near zero. What is it called? | Market neutral | Short-biased | Activist | It earns from stock selection.
? Which consensus method uses large amounts of energy? | Proof of work | Proof of stake | Permissioned voting | Miners compete to solve puzzles.
? What is tokenisation? | A digital record of ownership rights in an asset | The mining of new coins with powerful computers | A password for a wallet | Property or art can be split in small parts.
? Why is it hard to value a cryptocurrency? | It produces no cash flow | Its price is fixed by law | It cannot be traded | There is nothing to discount.
? What is the main reason to add commodities to a portfolio? | Diversification and an inflation hedge | Steady income | Low volatility of commodity prices | They often rise with prices in general.
? What does a stablecoin try to do? | Hold a steady value against a reference asset | Pay the holder a regular cash dividend | Give votes in a company | It may still fail if the reserves are weak.
? A blockchain is open only to approved members of a bank group. What is it? | Permissioned | Permissionless | Decentralised finance | Access is controlled.

## j2 | Risk and return: from the frontier to the SML | Portfolio
How much risk pays, and how to grade a manager.
@notes
- **History:** small-company shares had the highest return and risk, then large shares, bonds, bills.
- **Utility:** U = E(r) − ½ A σ² (decimals). Higher A = more risk averse. *Indifference curves* slope up, steeper for the averse.
- **Minimum-variance frontier**, *global minimum-variance portfolio*, *efficient frontier* (the upper part).
- **Capital allocation line (CAL):** risk-free asset + a risky portfolio. The *optimal risky portfolio* is where the CAL touches the frontier. The investor's tangent indifference curve gives the mix.
- **Capital market line (CML):** the CAL with the *market portfolio*. E(Rp) = Rf + [(E(Rm) − Rf) ÷ σm] × σp. Left of M: lending; right: borrowing.
- **Total risk = systematic + non-systematic.** Only *systematic* risk is paid, as the other can be diversified away.
- **Beta** = covariance(i, m) ÷ σm² = ρ × σi ÷ σm. Market = 1; risk-free = 0. Portfolio beta = weighted average.
- **CAPM / SML:** E(Ri) = Rf + βi [E(Rm) − Rf]. All assets plot on the *security market line*. Above it: *undervalued*; below: overvalued.
- **CML uses total risk; SML uses beta.**
- **Assumptions:** rational, one period, same views, no frictions, any size, price takers.
- **Performance:** *Sharpe* = (Rp − Rf) ÷ σp; *M²* = Sharpe × σm + Rf (in %); *Treynor* = (Rp − Rf) ÷ βp; *Jensen's alpha* = Rp − CAPM return. Not fully diversified: Sharpe, M². Diversified: Treynor, alpha.
- **Multi-factor:** Fama-French: market, size, value; Carhart adds momentum.
@talk
A: Two funds made ten percent. Equal?
B: Not if one slept well and the other rode a roller coaster. We grade return per unit of risk.
A: Which risk?
B: Good question. If this fund is all you own, total risk. That's Sharpe. If it's one piece of a big mix, only beta counts. That's Treynor.
A: Why doesn't the market pay me for total risk?
B: Because part of it is your own fault. You could remove the single-company risk for free, by holding many shares. Nobody pays you for not doing your homework.
A: Efficient frontier?
B: The edge of the possible. For each level of risk, the best return you can get. Anything below it is a waste.
A: Then add the risk-free asset.
B: And you get a straight line that touches the frontier at one point. Now everyone holds the same risky mix. The timid add bills, the brave borrow.
A: CML and SML. I mix them up at each exam.
B: The C line is for complete portfolios, with total risk at the bottom. The S line is for any single security, with beta at the bottom.
A: A share lies above the S line.
B: It gives more than it should for its beta. It's cheap. Buy.
@q
? The risk-free rate is 3%, the market return is 8%, and beta is 1.4. What is the required return? | 10.0% | 11.2% | 7.0% | 3% + 1.4 × 5%.
? A share is expected to return 12%, and the CAPM requires 10%. What is it? | Undervalued | Overvalued | Fairly priced | It plots above the SML.
? Correlation with the market is 0.5, σ of the share is 30%, and σ of the market is 20%. What is beta? | 0.75 | 0.33 | 1.50 | 0.5 × 30 ÷ 20.
? Which risk is rewarded in the CAPM? | Systematic | Non-systematic | Total | The other part can be diversified away.
? Which line has standard deviation on its horizontal axis? | Capital market line | Security market line | Characteristic line | The SML uses beta.
? A portfolio returned 11% with σ of 16%; the risk-free rate is 3%. What is the Sharpe ratio? | 0.50 | 0.69 | 0.80 | 8 ÷ 16.
? Which measure suits a fund that is a small part of a diversified portfolio? | Treynor ratio | Sharpe ratio | Coefficient of variation | Only systematic risk matters there.
? An investor holds more than 100% in the market portfolio. What has the investor done? | Borrowed at the risk-free rate | Lent at the risk-free rate | Sold the market short | The point lies to the right of M.
? The fund returned 13%, Rf is 4%, the market returned 10%, and beta is 1.2. What is Jensen's alpha? | 1.8% | 3.0% | −1.8% | 13 − (4 + 1.2 × 6) = 1.8.
? E(r) = 10%, σ = 20% and A = 3. What is the utility? | 0.04 | 0.10 | −0.20 | 0.10 − 0.5 × 3 × 0.04.
? How does a very risk-averse investor choose? | Holds more of the risk-free asset | Holds a different risky portfolio | Borrows to buy more | All hold the same risky mix in different amounts.
? What is the beta of a portfolio with 50% in the market and 50% in the risk-free asset? | 0.5 | 1.0 | 0 | The weighted average of 1 and 0.

## j3 | Planning a portfolio for a real client | Portfolio
Know the person, write it down, then choose the mix.
@notes
- **Portfolio approach:** diversify; avoid big single bets. *Diversification ratio* = portfolio σ ÷ average σ. It protects less in crises.
- **Steps:** *planning* (needs, IPS), *execution* (asset allocation, security analysis, construction), *feedback* (monitor, rebalance, measure).
- **Investors:** *individuals*; *defined benefit pension* (long horizon, high risk tolerance, low liquidity need if young); *endowments and foundations* (very long, keep real value); *banks* (short, low risk, liquid); *insurers* (life: long; non-life: short; low risk); *sovereign funds*; investment companies.
- **Asset managers:** active or *passive*; traditional or alternative. *Smart beta*. *Mutual funds*: *open-end* (at net asset value), *closed-end* (trade at a premium or discount), load or no-load; *ETFs* (creation and redemption in kind); separately managed accounts.
- **Investment policy statement (IPS):** purpose, duties, procedures, objectives, constraints, guidelines, review, benchmark.
- **Risk objective:** *ability* (wealth, horizon, income) vs *willingness* (attitude). If they conflict, use the *lower* and educate the client.
- **Return objective:** absolute or relative; real; must fit the risk.
- **Constraints:** *liquidity, time horizon, tax, legal, unique circumstances* (religion, ESG).
- **Strategic asset allocation (SAA):** long-term mix. *Tactical*: short-term tilts. *Security selection*. **Core-satellite:** passive core, active satellites. *Rebalancing* policy.
- **ESG approaches:** negative screening, best-in-class, thematic, impact, integration, engagement.
@talk
A: A client says, "I want high returns, and I can't bear any loss."
B: Everybody's favourite client. You begin with two questions. Can you afford a loss? And can you sleep with one?
A: Ability and willingness.
B: Right. A rich young person who panics at each drop has a high ability and a low willingness.
A: Which one wins?
B: The lower one. You can explain and educate, but you don't push somebody over the edge.
A: Why write it all down?
B: Because in the next crash, the client will say, "I never wanted shares." The policy statement keeps both of you honest.
A: Constraints have a nice order.
B: Liquidity, time, tax, legal, unique. When does she need cash, for how long is the money invested, who taxes it, what does the law say, and what's special about her?
A: Who has the longest horizon of all?
B: A university endowment. It's meant to live for ever. And a bank has one of the shortest, since depositors may come tomorrow.
A: Then the mix.
B: Strategic first: the long-term plan. That decides most of the result. Small tactical tilts on top, if you believe that you can do it.
A: And when shares have run far ahead?
B: Rebalance. Sell some of what went up. It feels wrong, and it's right.
@q
? A client has a high ability but a low willingness to take risk. What should the portfolio reflect? | The low willingness | The high ability | The average of the two | Use the more cautious of the two and educate the client.
? Which step does the investment policy statement belong to? | Planning | Execution | Feedback | It comes before asset allocation.
? Which institution normally has the shortest horizon and the greatest need for liquidity? | A bank | An endowment | A young pension plan | Deposits may be withdrawn at short notice.
? A closed-end fund can trade: | at a discount to its net asset value | only at its exact net asset value | only with the fund itself | Its price depends on supply and demand.
? What is the usual aim of an endowment? | To keep the real value of its assets while it spends | To have cash ready for claims in the next year | To repay its depositors | It should last for ever.
? "The client refuses to own tobacco shares." Which constraint is it? | Unique circumstances | Liquidity | Long time horizon | Personal values belong here.
? A passive core with a few active managers around it is called: | core-satellite | tactical allocation | smart beta | It saves fees on most of the money.
? What is tactical asset allocation? | A short-term move away from the long-term mix | The long-term mix itself | The careful choice of each single security | It tries to gain from market views.
? What lets ETF prices stay close to net asset value? | Creation and redemption in kind | A fixed number of issued units | A yearly auction | Large dealers arbitrage any gap.
? A fund buys the companies with the best ESG scores in each industry. Which approach is it? | Best-in-class | Negative screening | Impact investing | No industry is left out in full.
? A portfolio of 5 shares has σ of 18%, and the average σ is 24%. What is the diversification ratio? | 0.75 | 1.33 | 0.06 | 18 ÷ 24; lower means more benefit.
? Shares have grown from 60% to 70% of the portfolio. What does rebalancing need? | Selling some shares | Buying more shares | A new policy each month | It brings the mix back to target.

## j4 | Behavioural biases and risk management | Portfolio
Two sources of trouble: our minds and our exposures.
@notes
- **Cognitive errors** (faulty thinking, easier to correct). *Belief perseverance*: conservatism, confirmation, representativeness, illusion of control, hindsight. *Processing errors*: anchoring, mental accounting, framing, availability.
- **Emotional biases** (feelings, harder to correct): *loss aversion* (with the *disposition effect*: sell winners, keep losers), overconfidence, *self-control*, *status quo*, *endowment*, regret aversion (and herding).
- **Remedies:** *moderate* the bias through education, or *adapt* the portfolio to it.
- **Markets:** bubbles, momentum, value effect may partly come from biases (halo effect, home bias).
- **Risk management is not avoiding risk:** it is taking the *right* risks, in the right amount, knowingly.
- **Framework:** governance, identification and measurement, infrastructure, policies, monitoring, communication, strategic analysis.
- **Governance:** the board sets *risk tolerance*; a *risk committee* and *chief risk officer*. **Risk budgeting:** shares out the risk allowed among units or assets.
- **Financial risks:** market, credit, liquidity. **Non-financial:** settlement, legal, compliance, model, *tail*, operational (people, cyber), solvency. *They interact.*
- **Personal risks:** mortality (life insurance), longevity (annuity), health.
- **Measures:** standard deviation, beta, duration, delta; *value at risk (VaR)*: the *minimum* loss in the worst x% of cases in a period; *conditional VaR*: average loss beyond VaR; stress tests, scenarios.
- **Changing risk:** *avoid*, *accept* (self-insure, diversify), *transfer* (insurance), *shift* (derivatives).
@talk
A: I bought a share at a hundred. It's at sixty. I'll sell when it gets back to a hundred.
B: Thank you for being our example. The share doesn't know what you paid. That's loss aversion, with a bit of anchoring.
A: Then what should I ask?
B: Would I buy it today, at sixty? If not, why do you still own it?
A: Cognitive or emotional. How do I tell?
B: If better information fixes it, it's cognitive. If you nod, agree, and do it anyway, it's emotional.
A: So for emotions?
B: You build the portfolio around the person. If somebody will panic at a twenty percent loss, don't give them a plan that needs calm.
A: Risk management. My boss thinks it means saying no.
B: It means choosing. A bank that takes no risk earns nothing. The question is which risks we're good at.
A: Value at risk. One million, one day, five percent.
B: On about one day in twenty, we expect to lose at least a million.
A: So the most I can lose is a million?
B: No! That's the trap. At least, not at most. The average of those bad days is the conditional value at risk.
A: And what to do with a risk?
B: Four doors. Avoid it, keep it, insure it, or shift it with a derivative.
@q
? An investor sells winners quickly and keeps losers. Which effect is it? | Disposition effect | Hindsight bias | Home bias | It comes from loss aversion.
? An analyst changes a forecast too little after strong new facts. Which bias is it? | Conservatism | Availability | Hindsight | Old beliefs are given too much weight.
? Which type of bias is usually easier to correct with education? | Cognitive errors | Emotional biases | Both equally | They come from faulty reasoning.
? "I knew all along that this would happen." Which bias is it? | Hindsight | Anchoring | Endowment | The past looks more predictable than it was.
? Someone keeps separate accounts for "bonus money" and "salary" and treats them differently. What is this? | Mental accounting | Framing | Status quo bias | Money is the same whatever its source.
? A one-week 5% VaR is $2m. What does it mean? | In 5% of weeks, the loss is at least $2m | The largest possible loss in a week is $2m | The average loss is $2m | VaR says nothing about how bad it can get beyond.
? Which measure gives the average loss in the worst cases? | Conditional VaR | VaR | Portfolio beta | It looks into the tail.
? Who should set an organisation's risk tolerance? | The board | The trading desk | The external auditor | It must fit the goals of the organisation.
? What is the goal of risk management? | To take risks that fit the objectives | To remove all risks | To maximise the use of derivatives | Return needs some risk.
? A firm buys fire insurance. Which method is it? | Risk transfer | Risk avoidance | Risk shifting with derivatives | The insurer bears the loss for a premium.
? Which is a non-financial risk? | Model risk | Credit risk | Market risk | Errors in models can lead to losses.
? A retired person fears living longer than the savings last. Which risk is it? | Longevity risk | Mortality risk | Settlement risk | An annuity can help.
`;
