// CFA Level I, 2027 topics. Original notes, podcast scripts and questions, three options each as in the
// exam. Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CFA = `
## a1 | Ethical and professional standards | Ethics
The Code, the seven Standards, and how to spot a violation in a short story.
@notes
- **The Code and Standards** bind CFA Institute members and candidates, including Level I candidates.
- **The seven Standards:** I Professionalism, II Integrity of Capital Markets, III Duties to Clients, IV Duties to Employers, V Investment Analysis, Recommendations and Actions, VI Conflicts of Interest, VII Responsibilities as a CFA Institute Member or Candidate.
- **Stricter rule wins:** follow the strictest of local law, your employer's rules and the Code and Standards.
- **Material nonpublic information (MNPI):** *material* if it would move the price or matter to a reasonable investor; *nonpublic* until released to the market at large. Do not act or cause others to act on it.
- **Mosaic theory:** you may combine public information with nonmaterial nonpublic information to reach a conclusion.
- **Priority of transactions:** clients first, then the employer, then your own account.
- **Suitability:** know the client's return needs, risk tolerance and constraints, judge each investment in the context of the whole portfolio, and update at least once a year.
- **Fair dealing:** treat all clients fairly when sending recommendations or allotting an oversubscribed issue. Fair is not always equal.
- **Additional compensation:** get written consent from all parties before accepting pay that competes with your employer's interest.
- **Referral fees:** disclose them to clients, prospects and your employer.
- **Supervisors** must make reasonable efforts to prevent and detect violations, not just react to them.
- **Exam talk:** never share questions or topics tested. Saying the exam was hard is allowed.
@talk
A: Ethics comes first in the exam, and it is where many people lose easy marks. Why?
B: Because everyone thinks they already know right from wrong. The exam tests the Standards, which are more precise than common sense.
A: Give me the rule that solves the most questions.
B: Apply the strictest rule. If local law allows something and the Standards forbid it, the Standards win. If the law is stricter, the law wins.
A: Next, inside information. When may I not trade?
B: When it is both material and nonpublic. Material means a reasonable investor would want to know it. Nonpublic means the market has not had it yet. Telling a roomful of analysts does not make it public.
A: But analysts dig up small facts all day long.
B: And that is fine. It is called the mosaic theory. Many small, harmless pieces, put together with public data, can lead to a big conclusion. You may act on it.
A: What about my own trades?
B: Clients first, then your employer, then you. Your mother's account, if she is a normal paying client, is a client account. Do not push her to the back of the queue.
A: And if a grateful client offers me a trip for good performance?
B: That is additional compensation. Tell your employer, and get consent in writing if it could conflict with their interests. The danger is that you start to favour that client.
A: One last trap?
B: Talking after the exam. You may say you found it hard. You may not say which topics came up.
@q
? An analyst works in a country whose law allows trading on inside information. The CFA Institute Standards forbid it. What must a CFA candidate there do? | Follow the Standards, because they are stricter | Follow local law, because it is the law of the land | Follow whichever rule the employer prefers | Members and candidates follow the strictest of the law, the employer's rules and the Code and Standards.
? A chief executive tells a private lunch of ten analysts that profits will be 40% below forecasts. May the analysts trade before it is announced? | No, it is still material nonpublic information | Yes, because ten analysts now know it | Yes, if they tell their clients first | Telling a small group is selective disclosure. The information is public only when it has been released to the market at large.
? An analyst combines a company's public accounts with nonmaterial remarks from its suppliers and concludes that sales are falling. May she recommend selling? | Yes, under the mosaic theory | No, because supplier remarks are nonpublic | Only if the company approves | Public information plus nonmaterial nonpublic information may be combined to reach a conclusion, even a material one.
? A manager buys shares for clients on Monday, and for himself on the Tuesday after all client orders are filled. Has he broken the priority of transactions rule? | No, client orders were completed first | Yes, he may never own what clients own | Yes, he had to wait for a full quarter | Personal trading is allowed when clients and the employer come first and client trades are not disadvantaged.
? An adviser's parents are ordinary fee-paying clients of the firm. How should their accounts be treated? | Like any other client account | After all other clients, to avoid suspicion | Before other clients, since they are family | A family account that is a normal client account must not be disadvantaged. The conflict should be disclosed if needed.
? A client offers a portfolio manager a holiday if the account beats its benchmark next year. What must the manager do before accepting? | Tell the employer and get written consent | Nothing, as the reward depends on results | Tell only the client's other advisers | An outside bonus could lead the manager to favour that client, so written consent is needed from all parties involved.
? Which action by a Level I candidate breaks the Standards? | Telling friends that the exam had many bond duration questions | Telling friends that the exam was harder than she had expected | Naming the textbook used to study | Topics tested are confidential. General feelings about the exam are not.
? A research report says "this share will certainly double within a year". Which problem is most serious? | It presents an opinion as a fact | It covers only one share | It gives a time horizon | Standard V(B) requires members to separate fact from opinion, and forecasts are opinions. A promise also misrepresents risk.
? How often should a client's investment policy statement normally be reviewed? | At least once a year and after major changes | Only when the client asks | Every month, whether or not anything has changed | The guidance is a review at least annually, and before material changes in recommendations or in the client's situation.
? A broker gives a manager research paid for with client commissions (soft dollars). When is this acceptable? | When the research helps to manage client portfolios | When it pays for the manager's office furniture | When the broker is a friend of the manager | Client brokerage belongs to the client, so it may only buy goods or services that help the investment decision process.
? An analyst leaves her firm. What may she NOT take without permission? | Client lists and research models built at the firm | Her general experience and the skills she gained there | Her knowledge of public companies | Records and work done for the employer belong to the employer. Skills and general knowledge go with the person.
? A new share issue is heavily oversubscribed. How should a manager allot the firm's shares? | Pro rata among all suitable clients | To the largest clients first | To performance-fee accounts first | Fair dealing calls for a systematic allotment, such as pro rata, among clients for whom the issue is suitable.
? What should a manager do if a firm has no compliance system and will not create one? | Decline supervisory duties in writing until it does | Accept, and rely on employees' honesty | Accept, and report only serious breaches | A supervisor who cannot fulfil the duty because the system is missing should decline the responsibility in writing.
? Which statement about the CFA designation is acceptable? | "I passed all three levels in consecutive years" | "CFA charterholders achieve better returns" | "I hold a CFA Level II designation" | A true fact is allowed. Promising better results is not, and there is no designation for passing one level.
? An adviser gets a fee from a fund house for each client sent to it. What must the client be told? | That the fee exists and what it is, before agreeing to the service | Nothing, if the fund is a good one | Only the total of all such fees, in a letter at the end of each year | Referral fees must be disclosed to clients, prospects and the employer so that they can judge any bias and the true cost.

## b1 | Quantitative methods | Quant
Returns, the time value of money, probability, testing, regression, simulation and data science.
@notes
- **Interest rate** = real risk-free rate + premiums for inflation, default, liquidity and maturity.
- **Time value of money:** FV = PV × (1 + r)^n. A perpetuity is worth payment ÷ r.
- **Money-weighted return** is the IRR of the investor's cash flows. **Time-weighted return** links the returns of sub-periods and ignores the size of flows, so it is the fairer test of a manager.
- **Arithmetic mean ≥ geometric mean ≥ harmonic mean.** Use geometric for growth over several periods.
- **Expected value** = sum of probability × outcome. **Bayes' formula** updates a probability with new information.
- **Correlation** runs from −1 to +1. It measures linear links only and is not causation.
- **Skewness:** positive skew means a long right tail, with mean above median. **Fat tails** (excess kurtosis above 0) mean more extreme results than the normal curve.
- **Central limit theorem:** sample means are approximately normal for large samples. Standard error = s ÷ √n.
- **Type I error:** rejecting a true null. **Type II error:** keeping a false null. Reject when the p-value is below the significance level.
- **Regression:** slope = covariance ÷ variance of X. R² is the share of variation explained.
- **Simulation:** *historical* draws from past data, *Monte Carlo* from assumed distributions, *bootstrap* resamples the observed data with replacement.
- **Data science:** supervised learning uses labelled data; unsupervised finds structure alone. *Overfitting* learns noise and fails on new data. Large language models can produce false but convincing text, so outputs need checking.
@talk
A: Quant has grown in the 2027 exam. What is the core idea?
B: Money today is worth more than money tomorrow. Discount future money back to today, and you can compare anything.
A: Two returns confuse people. Money-weighted and time-weighted.
B: Money-weighted cares about when you put cash in. Time-weighted ignores it. If a client adds a fortune just before a crash, that is not the manager's fault, so we judge the manager on time-weighted returns.
A: And averages?
B: For growth over several years, use the geometric mean. If you lose fifty percent and then gain fifty percent, the simple average says zero. In truth you are down twenty-five percent.
A: Now hypothesis tests. Give me the picture.
B: A court. The null hypothesis is "innocent". A type one error convicts an innocent person. A type two error lets a guilty one go. The significance level is how often you accept convicting the innocent.
A: And the p-value?
B: How surprising the evidence is if the null were true. A small p-value means very surprising, so we reject.
A: What is new in simulation?
B: Three cousins. Historical simulation replays the past. Monte Carlo invents futures from a distribution you choose. Bootstrapping reshuffles the data you have, drawing with replacement.
A: And machine learning?
B: Remember overfitting. A model that is perfect on old data may have learned the noise. Always test it on data it has never seen.
@q
? A fund loses 50% in year 1 and gains 50% in year 2. What is the total return over the two years? | −25% | 0% | +25% | 0.5 × 1.5 = 0.75, so a quarter of the money is gone. The simple average of 0% misleads.
? Which return best measures a manager who does not control when clients add or withdraw money? | Time-weighted | Money-weighted | Holding period yield of the client | Time-weighted return removes the effect of the timing and size of client cash flows.
? A perpetuity pays $60 a year, starting in one year. What is it worth at a 5% discount rate? | $1,200 | $300 | $1,260 | Payment ÷ rate = 60 ÷ 0.05. The first payment is a year away, so nothing is added.
? Rejecting a null hypothesis that is in fact true is called: | a Type I error | a Type II error | the power of the test | The significance level is the probability of a Type I error. Power is the chance of rejecting a false null.
? A test at the 5% significance level gives a p-value of 0.03. What is the decision? | Reject the null hypothesis | Do not reject the null hypothesis | The test is inconclusive | The p-value is below the significance level, so the result is significant.
? A sample of 100 returns has a standard deviation of 20%. What is the standard error of the mean? | 2% | 0.2% | 20% | 20% ÷ √100 = 2%. The mean of a larger sample is more precise.
? A return distribution has a long tail on the right. Which order is typical? | Mean above median | Mean below median | Mean equal to median | Positive skew: a few very large gains pull the mean up.
? Two shares have a correlation of 0. What does this tell an investor? | There is no linear relationship between their returns | Their returns always move in opposite directions | One of them has no risk | Correlation measures linear links. Opposite moves would be near −1.
? Which simulation resamples the observed data with replacement? | Bootstrap | Monte Carlo | Scenario analysis | Bootstrapping treats the sample as the population. Monte Carlo draws from an assumed distribution.
? A trading model is almost perfect on past data but fails on new data. What is the likely cause? | Overfitting | Underfitting | Too few variables | It learned noise in the training data as if it were a pattern, so it does not generalise.
? A bond default model is trained on past borrowers labelled "defaulted" or "paid". What kind of learning is it? | Supervised | Unsupervised | Clustering | The data carry labels, so the model learns to predict a known target.
? A regression of a share's return on the market has a covariance of 0.024 and a market variance of 0.016. What is the slope? | 1.5 | 0.67 | 0.04 | Slope = covariance ÷ variance of the independent variable = 0.024 ÷ 0.016.
? A regression has an R² of 0.64. What does it mean? | 64% of the variation in Y is explained by X | The slope is 0.64 | The model gives the right answer 64% of the time | R² is the explained share of total variation. In a simple regression the correlation here is 0.8 in size.
? Which average should be used for the yearly growth of a portfolio over ten years? | Geometric mean | Arithmetic mean | Median | The geometric mean gives the constant yearly rate that leads to the same final value.
? An investor holds a 10-year bond rather than a 1-year bond of the same issuer and asks for more yield. Which premium explains it best? | Maturity premium | Default premium | Inflation premium only | Longer maturity means more price sensitivity to interest rates, so investors want a maturity premium.

## c1 | Economics | Economics
Market structure, the business cycle, policy, trade, and exchange rates.
@notes
- **Firms** maximise profit where marginal revenue = marginal cost. In the short run a firm keeps producing while price covers average variable cost.
- **Market structures:** perfect competition (price taker), monopolistic competition (differentiated products), oligopoly (few firms, interdependent), monopoly (one firm).
- **Concentration:** the Herfindahl-Hirschman Index (HHI) adds the squares of market shares.
- **Business cycle:** recovery, expansion, slowdown, contraction. *Leading* indicators (share prices, new orders) turn first; *lagging* ones (duration of unemployment) turn last.
- **Fiscal policy:** government spending and taxes. It suffers recognition, action and impact lags.
- **Monetary policy:** the central bank's policy rate, reserve requirements and open market operations. Buying bonds adds money and lowers rates.
- **Neutral rate** = trend real growth + target inflation. A policy rate below it is expansionary.
- **Comparative advantage:** a country gains by making what it gives up least to produce, even if it has no absolute advantage.
- **Trade limits:** a *tariff* taxes imports; a *quota* caps their volume. Both raise prices for buyers at home.
- **Currency quote:** in A/B = 1.20, one unit of B (the base) costs 1.20 of A.
- **Covered interest parity:** the currency with the higher interest rate trades at a forward discount.
- **The impossible trinity:** a country cannot have a fixed exchange rate, free capital flows and an independent monetary policy all at once.
@talk
A: Economics feels like a university course squeezed into one chapter. Where do the marks hide?
B: In four places. Market structure, the business cycle, policy and currencies.
A: Start with firms. When does a loss-making firm keep going?
B: In the short run, as long as the price covers its variable cost. The rent is due anyway. If the price does not even pay for the materials and wages, it stops.
A: The cycle. How do I know where we are?
B: Look at indicators. Share prices and new orders lead. They turn before the economy does. How long people stay unemployed lags. It turns after.
A: Fiscal and monetary, quickly?
B: Fiscal is the government: spending and tax. Monetary is the central bank: rates and money. When the bank buys bonds, it pays with new money, so rates fall.
A: Currencies frighten people.
B: Use one habit. Ask what one unit of the base currency costs. If the quote is rupees per euro and it rises, the euro got stronger and the rupee got weaker.
A: And the forward rate?
B: The currency with the higher interest rate trades at a forward discount. If it did not, you could borrow cheaply, lend at the high rate, lock in the exchange, and earn money for nothing.
A: One idea to finish?
B: The impossible trinity. Fixed exchange rate, free movement of capital, your own interest rate. Pick two.
@q
? A firm sells at a price below average total cost but above average variable cost. What should it do in the short run? | Keep producing | Shut down at once | Raise its price above the market | Each unit still contributes to fixed costs, so stopping would lose more. In the long run it must cover all costs or leave.
? Which market structure is marked by a few firms whose pricing depends on each other's reactions? | Oligopoly | Monopoly | Monopolistic competition | Interdependence among a few large firms defines an oligopoly.
? Three firms hold shares of 50%, 30% and 20%. What is the HHI, using decimals? | 0.38 | 1.00 | 0.33 | 0.25 + 0.09 + 0.04 = 0.38. Squaring gives more weight to large firms.
? Which is a leading indicator of the economy? | New orders for manufactured goods | Average duration of unemployment | The bank prime lending rate | Orders come before production. The other two are lagging indicators.
? A central bank buys government bonds in the open market. What is the direct effect? | Bank reserves rise and interest rates tend to fall | Bank reserves fall and interest rates tend to rise | Government spending rises | The bank pays for the bonds with new reserves. This is monetary expansion.
? Trend real growth is 2% and target inflation is 2%. The policy rate is 3%. What is the policy stance? | Expansionary | Contractionary | Neutral | The neutral rate is 2% + 2% = 4%. A rate of 3% is below it, so it stimulates the economy.
? USD/EUR moves from 1.10 to 1.21. What has happened? | The euro has gained 10% against the dollar | The dollar has gained 10% against the euro | The euro has lost 10% against the dollar | The quote is dollars for one euro. A euro now buys 1.21 dollars, which is 1.21 ÷ 1.10 − 1 = 10% more.
? Interest rates are 7% in country X and 3% in country Y. Under covered interest parity, X's currency trades at: | a forward discount | a forward premium | the same forward and spot rate | The forward discount on the high-rate currency removes the gain from the higher rate.
? A country can make both cloth and wine with fewer workers than its neighbour. When can trade still help both? | When their opportunity costs differ | Never, because it has absolute advantage in both | Only if both use the same currency | Trade rests on comparative advantage: each specialises where it gives up less.
? A country fixes its exchange rate and allows free capital flows. What does it give up? | An independent monetary policy | Its trade surplus | Its fiscal policy | With free capital, interest rates must follow those of the anchor currency to keep the peg.
? Which is the best example of an automatic stabiliser? | Unemployment benefits that rise in a recession | A new motorway that parliament votes in a recession | A cut in the policy rate | It acts without any new decision and supports spending when incomes fall.
? What is the effect of an import tariff on the country's own consumers? | They pay higher prices | They pay lower prices | There is no effect on them | Tariffs raise the domestic price, helping local producers and the treasury but hurting buyers.
? Which lag describes the time a parliament takes to pass a new tax law? | Action lag | Recognition lag | Impact lag | Recognition is seeing the problem, action is passing the measure, and impact is the time for it to work.
? In which phase of the cycle does inflation usually accelerate as the economy works near capacity? | Late expansion | Early recovery | Trough | Near full capacity, wages and prices rise faster and central banks often tighten.
? Which geopolitical action uses trade or finance to put pressure on another country? | Economic sanctions | A currency union | A free trade area | Sanctions are a tool of non-cooperation. The other two are forms of cooperation.

## d1 | Financial statement analysis | FSA
Read the three statements, adjust them, and judge quality with ratios.
@notes
- **The link:** assets = liabilities + equity. Profit flows to retained earnings; cash flow explains the change in cash.
- **Revenue (IFRS 15 and US GAAP):** find the contract, find the obligations, set the price, allocate it, recognise it as each obligation is met.
- **Basic EPS** = (net income − preferred dividends) ÷ weighted average ordinary shares. **Diluted EPS** adds shares from convertibles and options if they lower EPS.
- **Cash flow:** operating, investing, financing. The *indirect* method starts from net income and adds back non-cash items such as depreciation.
- **Free cash flow to the firm** = operating cash flow + interest × (1 − tax rate) − capital spending.
- **Inventory:** in rising prices, FIFO shows higher profit and higher inventory than weighted average cost. LIFO is allowed under US GAAP only.
- **Capitalise or expense:** capitalising raises profit now and operating cash flow, and lowers profit later through depreciation.
- **Deferred tax liability:** tax to pay later, often because tax depreciation runs ahead of accounting depreciation.
- **Liquidity:** current ratio, quick ratio. **Solvency:** debt to equity, interest cover. **Activity:** receivables, inventory and payables turnover.
- **DuPont:** ROE = net margin × asset turnover × financial leverage.
- **Quality warning signs:** receivables growing faster than sales, profit far above operating cash flow, frequent "one-off" items.
@talk
A: Financial statement analysis is one of the biggest topics. How should I think about it?
B: Like a detective. The accounts are a story the managers chose to tell. Your job is to check it against the cash.
A: So compare profit and cash first.
B: Always. If profit climbs every year and operating cash flow does not, ask why. Often sales are booked early and customers have not paid.
A: Inventory questions come up a lot.
B: Imagine prices rising. First in, first out sends the old cheap goods to cost of sales. So profit looks higher, and the inventory left on the balance sheet is recent and closer to current prices.
A: What about capitalising a cost?
B: You turn an expense into an asset. This year's profit goes up. Operating cash flow goes up too, because the payment moves to investing. Later years pay for it through depreciation.
A: And DuPont?
B: It breaks return on equity into three questions. How much do we keep from each sale? How hard do the assets work? How much borrowed money do we use? Two firms can have the same return for very different reasons.
A: Which one is the risky one?
B: The one that gets there by leverage. Debt lifts the return in good years and sinks it in bad ones.
A: And dilution?
B: Convertibles and options count only if they make earnings per share smaller. If they raise it, they are antidilutive, and we leave them out.
@q
? Net income is $10m, preferred dividends are $1m and the weighted average number of ordinary shares is 4.5m. What is basic EPS? | $2.00 | $2.22 | $1.80 | (10 − 1) ÷ 4.5 = $2.00. Preferred dividends do not belong to ordinary shareholders.
? Prices are rising. Compared with weighted average cost, FIFO gives: | higher profit and higher inventory | lower profit and higher inventory | higher profit and lower inventory | FIFO charges the older, cheaper goods to cost of sales and leaves recent, dearer goods in inventory.
? A company capitalises a cost that it could have expensed. What happens this year? | Operating cash flow is higher | Investing cash flow is higher | Net income is lower | The payment moves from operating to investing activities, and the expense is spread over later years.
? Under the indirect method, how is depreciation treated in operating cash flow? | Added back to net income | Deducted from net income | Shown as an investing outflow | Depreciation cut net income but no cash left, so it is added back.
? Net margin is 5%, asset turnover is 2.0 and financial leverage is 1.5. What is ROE? | 15% | 10% | 8.5% | DuPont: 5% × 2.0 × 1.5 = 15%.
? Receivables rise 40% while sales rise 5%. What should an analyst suspect first? | Revenue may be recognised too early | Inventory is obsolete | The company is paying suppliers late | Sales that customers have not paid for are a classic sign of aggressive revenue recognition.
? A company uses faster depreciation for tax than in its accounts. What does it create in the early years? | A deferred tax liability | A deferred tax asset | A permanent difference | Taxable profit is lower now and higher later, so tax will be paid in the future.
? Which inventory method is not allowed under IFRS? | LIFO | FIFO | Weighted average cost | IFRS bans LIFO. US GAAP still permits it.
? Operating cash flow is $80m, interest paid (within it) is $10m, the tax rate is 20% and capital spending is $30m. What is free cash flow to the firm? | $58m | $50m | $60m | 80 + 10 × (1 − 0.2) − 30 = 58. Interest after tax is added back because lenders also have a claim on FCFF.
? Convertible bonds would raise EPS if converted. How are they treated in diluted EPS? | They are left out | They are included in full | Half of the shares are included | Antidilutive securities are ignored, as diluted EPS shows the worst case.
? When does a software company recognise revenue from a one-year support contract paid in advance? | Evenly over the year | In full on the day it is paid | In full at the end of the year | The obligation is satisfied over time, so the cash is first a contract liability (unearned revenue).
? A company buys back shares with new debt. What is the effect on financial leverage? | It rises | It falls | It does not change | Equity falls and debt rises, so assets ÷ equity goes up.
? Which ratio best shows whether a company can meet its short-term debts without selling inventory? | Quick ratio | Current ratio | Debt to equity | The quick ratio leaves inventory out of current assets.
? Inventory turnover is 8 times a year. About how many days are goods held? | 46 | 8 | 29 | 365 ÷ 8 = 45.6 days.
? An auditor's opinion says the accounts are fairly presented "except for" one matter. What type is it? | Qualified | Unqualified | Adverse | Qualified opinions contain an exception. An adverse opinion says the accounts are not fairly presented.

## e1 | Corporate finance | Corporate
Who runs a company, how it chooses projects, and how it pays for them.
@notes
- **Principal and agent:** managers may put their own interests before the owners'. Controls include independent directors, audit committees, share-based pay and activist investors.
- **Lenders and shareholders** also conflict: shareholders gain from risk, lenders do not, so lenders use *covenants*.
- **Net present value (NPV):** add the discounted cash flows, less the investment. Accept if above zero.
- **Internal rate of return (IRR):** the rate at which NPV is zero. When projects compete, trust NPV.
- **Cash flow rules:** use incremental after-tax cash flows, include opportunity costs and side effects, ignore sunk costs and financing costs.
- **Real options:** the value of waiting, expanding or abandoning later.
- **WACC** = weight of debt × cost of debt × (1 − t) + weight of equity × cost of equity.
- **Modigliani and Miller:** without taxes, capital structure does not change firm value. With taxes, debt adds value through the tax shield.
- **Trade-off theory:** weigh the tax shield against the cost of financial distress. **Pecking order:** managers prefer internal funds, then debt, then new shares.
- **Working capital:** cash conversion cycle = days of inventory + days of receivables − days of payables.
- **ESG factors** (environmental, social, governance) can change cash flows and risk, so they belong in analysis.
@talk
A: Corporate finance is called Corporate Issuers in older books. What is it about?
B: Three questions. Who controls the company? Which projects should it take? And how should it pay for them?
A: Control first.
B: The owners hire managers, and the managers know more than the owners do. That is the agency problem. Independent directors, audit committees and pay in shares are the usual medicine.
A: Then projects.
B: Net present value is the king. It tells you how much richer the owners become, in money of today. The internal rate of return gives a percentage, and a percentage can mislead. A forty percent return on one hundred dollars is less exciting than fifteen percent on a million.
A: What do students put in the cash flows by mistake?
B: Sunk costs. The money you spent on last year's study is gone whatever you decide. Leave it out. But do include an opportunity cost, like the rent you give up on a building you own.
A: And interest?
B: Leave it out too. The discount rate already contains the cost of finance. Counting it twice kills good projects.
A: Is debt good or bad?
B: Cheap at first, because interest saves tax. Then dangerous, as the risk of distress grows. The trade-off theory looks for the point in between.
A: And the cash conversion cycle?
B: How many days your money is stuck between paying the supplier and being paid by the customer. Shorter is better. Some supermarkets have a negative cycle: they are paid before they pay.
@q
? Two projects exclude each other. Project A has the higher NPV and project B the higher IRR. Which should be chosen? | Project A | Project B | Neither | NPV measures the wealth added. IRR can mislead when size or timing differs.
? A company paid $200,000 last year for a market study on a possible product. How should it appear in the decision today? | It is ignored | As part of the initial outlay | As a yearly cost of the product | It is a sunk cost: it has been spent whatever is decided.
? Debt is 40% of capital and costs 6% before tax. Equity costs 12%. The tax rate is 25%. What is WACC? | 9.0% | 9.6% | 8.4% | 0.4 × 6% × 0.75 + 0.6 × 12% = 1.8% + 7.2% = 9.0%.
? Why do lenders put covenants in loan agreements? | To stop borrowers acting against lenders' interests | To give lenders voting rights | To raise the borrower's credit rating at once | Covenants limit actions such as new debt or large dividends that raise the lender's risk.
? In a world without taxes or other frictions, what do Modigliani and Miller say about capital structure? | It does not affect the value of the firm | More debt always raises the value | All-equity firms are worth the most | Value comes from the assets' cash flows. How they are divided does not matter without frictions.
? Inventory is held 50 days, customers pay in 40 days and suppliers are paid after 35 days. What is the cash conversion cycle? | 55 days | 125 days | 45 days | 50 + 40 − 35 = 55 days.
? According to the pecking order theory, which source of finance do managers use last? | New shares | Retained earnings | Bank debt | Issuing shares can signal that managers think the price is high, so it comes last.
? A factory uses land the company owns, which could be rented out for $50,000 a year. How is this treated in the project's cash flows? | As an opportunity cost | As a sunk cost | It is ignored, as no cash is paid | Using the land means giving up the rent, so the project must bear it.
? Which is the best example of a real option? | The right to expand a plant if demand grows | A currency option bought from a bank | An employee's share option | Real options are choices built into real projects, such as expanding, delaying or abandoning.
? What does the audit committee of a board mainly oversee? | Financial reporting and the external auditor | Hiring of new graduates | The company's advertising and sales plans | It should be independent, and it guards the integrity of the accounts and the audit.
? A project's NPV is zero at 11%. What is its IRR? | 11% | 0% | It cannot be known | IRR is by definition the discount rate at which NPV is zero.
? As a firm keeps adding debt, what finally limits the benefit of the tax shield? | The cost of financial distress | Falling interest rates | The end of depreciation | Trade-off theory balances tax savings against rising expected distress costs.
? Shareholders in a very indebted firm push for a risky project. Why might lenders object? | They share the losses but not the extra gains | They always prefer projects with no return | They would have to provide the labour | Lenders' gain is capped at interest and principal, while a failure hurts them.
? Which company form gives owners limited liability and easy transfer of shares? | A public corporation | A sole proprietorship | A general partnership | Owners of the other two carry personal liability and cannot trade their stakes easily.
? Why does an analyst study a company's carbon emissions? | They can bring future costs and risks | Accounting rules forbid emissions | They determine the auditor's fee | Regulation, taxes and customer demand can change cash flows, so it is a financial matter.

## f1 | Equities | Equities
Markets, indexes, industry analysis, research reports and valuing a share.
@notes
- **Orders:** a *market* order fills now at the best price; a *limit* order sets the worst price you accept; a *stop* order triggers when a price is reached.
- **Short sale:** borrow shares, sell, buy back later. The loss has no limit.
- **Margin:** borrowing to buy. Leverage ratio = 1 ÷ initial margin.
- **Index weighting:** price (favours high-priced shares), equal (needs constant rebalancing), market capitalisation (favours large firms; float-adjusted is most common).
- **Efficient markets:** *weak* form prices hold past prices; *semi-strong* hold all public information; *strong* hold private information too.
- **Industry analysis:** Porter's five forces and the life cycle (embryonic, growth, shakeout, mature, decline).
- **Dividend discount model:** value = next dividend ÷ (required return − growth).
- **Sustainable growth** = ROE × share of profit kept.
- **CAPM:** required return = risk-free rate + beta × market risk premium. *Multifactor models* add factors such as size, value and momentum.
- **Relative valuation:** P/E, P/B, P/S and EV/EBITDA against similar firms. EV = market value of equity + debt − cash.
- **Research:** *sell-side* analysts publish for a broker's clients; *buy-side* analysts work for the investor. An *initiation* report starts coverage. *Activist short sellers* publish the case against a share they have sold short.
@talk
A: Equities were rebuilt for 2027. What is the thread through the chapter?
B: What is a share worth, and why might the market disagree with you?
A: Let's value one.
B: The simplest tool is the constant growth model. Take the next dividend, divide by the required return minus growth. Next, not the last one. That one word costs people marks.
A: Where does the required return come from?
B: The capital asset pricing model. Risk-free rate, plus beta times the reward for holding the market. Multifactor models add more reasons for return, such as small size or cheap price.
A: And multiples?
B: Compare the price with something the company produces: profit, book value, sales. Enterprise value to EBITDA is useful when firms carry different amounts of debt, because it looks at the whole business.
A: Now efficient markets.
B: Three steps. Weak form: charts won't help you. Semi-strong: neither will annual reports. Strong: not even secrets help. Few people believe the last one.
A: The new part is about research reports.
B: Yes. Know who is speaking. A sell-side analyst works for a broker and publishes to clients. A buy-side analyst works for the fund itself. An activist short seller has bet against the share and wants you to know why. That does not make them wrong, but you should know their interest.
A: And orders?
B: A market order says now, whatever the price. A limit order says my price or nothing.
@q
? A share will pay a dividend of $2.10 next year, growing at 5% for ever. The required return is 12%. What is it worth? | $30.00 | $31.50 | $17.50 | 2.10 ÷ (0.12 − 0.05) = $30. The formula already uses next year's dividend.
? The risk-free rate is 3%, beta is 1.2 and the market risk premium is 5%. What is the required return under CAPM? | 9.0% | 5.4% | 9.6% | 3% + 1.2 × 5% = 9%. The premium already excludes the risk-free rate.
? If markets are semi-strong form efficient, which strategy should fail to beat the market on average? | Trading on published annual reports | Trading on secret merger plans | Holding a low-cost index fund to match the market | Public information is already in the price. The index fund does not try to beat it.
? A trader wants to buy, but not above $40. Which order fits? | A limit order at $40 | A market order | A stop-sell order at $40 | A buy limit order fills at $40 or less, or not at all.
? Which index weighting favours the shares with the highest price, whatever the size of the firm? | Price weighting | Equal weighting | Market capitalisation weighting | A $500 share moves a price-weighted index more than a $50 share, even if its company is smaller.
? Equity is worth $500m, debt is $200m and cash is $50m. EBITDA is $65m. What is EV/EBITDA? | 10.0 | 7.7 | 11.5 | EV = 500 + 200 − 50 = 650, ÷ 65 = 10.
? A company earns an ROE of 15% and pays out 40% of profit. What is its sustainable growth rate? | 9% | 6% | 15% | 15% × (1 − 0.40) = 9%. Growth is fed by the profit that is kept.
? Who usually writes research to be sent to a broker's clients? | A sell-side analyst | A buy-side analyst | The company's audit committee | Sell-side research supports the broker's business. Buy-side analysts write for their own fund.
? A short seller publishes a report that attacks a company. What should a reader note first? | The author gains if the price falls | Such reports are always false | The report is inside information | The interest should be disclosed and weighed. The evidence may still be sound.
? What is the largest possible loss on a short sale of a share? | Unlimited | The price at which it was sold | The margin deposited | The share price can rise without limit, and the shares must be bought back.
? In which life-cycle stage do industries usually face slowing growth, excess capacity and falling prices? | Shakeout | Embryonic | Growth | Competition becomes intense as growth slows, and weaker firms fail or merge.
? An investor buys shares with 50% margin. What is the leverage ratio? | 2.0 | 0.5 | 1.5 | 1 ÷ 0.5 = 2. A 10% move in price becomes a 20% move in the investor's equity, before costs.
? Which share class gets its dividend before ordinary shareholders but usually has no vote? | Preference shares | Callable ordinary shares | Depositary receipts | Preference shares rank ahead of ordinary shares for dividends and in liquidation.
? A share's P/E is far below that of its peers. Which explanation would NOT make it a bargain? | Its expected growth is much lower | The market overlooked good news | Its profits are more stable than the market thinks | A low multiple can be fair if growth is low or risk is high.
? Why is a price multiple hard to use when a company makes a loss? | A negative P/E has no useful meaning | Losses are not reported in the accounts | The share price must be zero | With negative earnings, analysts use measures such as P/S or EV/sales.

## g1 | Fixed income | Fixed income
Bond prices, yields, duration, credit risk and securitisation.
@notes
- **Price and yield move in opposite directions.** Coupon above yield: premium. Coupon below yield: discount.
- **Yield to maturity (YTM)** assumes you hold to maturity, are paid in full, and reinvest coupons at the same yield.
- **Current yield** = yearly coupon ÷ price.
- **Spot rates** price each cash flow separately. **Forward rates** are future rates implied by spot rates.
- **Two-year spot from forwards:** (1 + s2)² = (1 + s1) × (1 + 1y1y).
- **Macaulay duration:** the weighted average time to the cash flows. **Modified duration** = Macaulay ÷ (1 + yield per period): the % price change for a 1% change in yield.
- **Duration rises** with maturity, and falls with a higher coupon or a higher yield. A zero-coupon bond's Macaulay duration equals its maturity.
- **Convexity** corrects the straight-line estimate: prices rise more than they fall for equal yield moves. Callable bonds show *negative convexity* at low yields. For bonds with options use *effective* duration.
- **Expected loss** = probability of default × loss given default.
- **Seniority:** secured before unsecured, senior before subordinated.
- **Ratings:** investment grade is BBB− (Baa3) or higher.
- **Securitisation:** loans are sold to a special purpose entity that issues *asset-backed* or *mortgage-backed* securities, often in *tranches*. Mortgage pools carry *prepayment risk*.
@talk
A: Bonds. If I remember one thing?
B: Price and yield sit on a seesaw. Yields up, prices down. Every question starts there.
A: Why?
B: Because the coupon is fixed. If new bonds pay six percent and yours pays four, nobody will pay full price for yours.
A: How far does the price fall?
B: That is duration. A modified duration of seven means the price falls about seven percent if yields rise by one percent.
A: What makes duration long?
B: A long wait for your money. Long maturity, low coupons, low yields. A zero-coupon bond is the extreme: you wait until the end for everything.
A: And convexity?
B: Duration draws a straight line, but the real price curve bends in the investor's favour. So the price rises a little more than duration says, and falls a little less.
A: Except for callable bonds.
B: Right. When yields fall, the issuer calls the bond back, so your gain is capped. That is negative convexity. Use effective duration for any bond with an option inside.
A: Credit risk in one line?
B: How likely is default, times how much you lose if it happens. A secured lender may face the same chance of default but lose less.
A: Mortgage-backed securities?
B: Thousands of home loans in one pool. The special danger is prepayment. When rates fall, families refinance, and you get your money back just when you do not want it.
@q
? A bond pays a 5% coupon and yields 6%. Its price is: | below par | above par | equal to par | The coupon is less than the market asks for, so buyers pay less than face value.
? A bond has a modified duration of 8. Yields rise by 0.5%. About how much does the price change? | −4% | +4% | −8% | −8 × 0.5% = −4%, before the small gain from convexity.
? Which bond has the longest duration, all else equal? | A 20-year zero-coupon bond | A 20-year bond with an 8% coupon | A 5-year zero-coupon bond | Long maturity and no coupons mean the longest average wait for cash.
? What is the Macaulay duration of a 7-year zero-coupon bond? | 7 years | Less than 7 years | More than 7 years | Its only cash flow comes at maturity.
? The one-year spot rate is 3% and the one-year forward rate one year from now is 5%. What is the two-year spot rate, approximately? | 4.0% | 8.0% | 5.0% | √(1.03 × 1.05) − 1 = 3.995%, close to the average of the two.
? The probability of default is 2% and the recovery rate is 40%. What is the expected loss? | 1.2% | 0.8% | 2.0% | Loss given default is 60%. 2% × 60% = 1.2%.
? Which rating is the lowest investment grade at S&P? | BBB− | BB+ | A− | BB+ is the highest rating of high-yield, or speculative, bonds.
? Why is effective duration used for a callable bond? | Its cash flows change when yields change | Its maturity date is not written in the contract | It pays no coupon | The issuer may call it early, so yield-based duration misleads.
? Interest rates fall sharply. What is the main worry for an investor in mortgage-backed securities? | Faster prepayments, reinvested at low rates | Slower prepayments | Slower prepayments, which lengthen the pool | This is contraction risk: borrowers refinance and return principal early.
? An investor buys a bond at a yield to maturity of 6%. When will the realised return be exactly 6%? | If it is held to maturity, paid in full, and coupons are reinvested at 6% | Whenever the issuer does not default | If the bond is sold before maturity at a price above the one that was paid | YTM rests on these three assumptions. Reinvestment at other rates changes the result.
? A bond with a yearly coupon of $45 trades at $900. What is its current yield? | 5.0% | 4.5% | 5.5% | 45 ÷ 900 = 5%. Current yield ignores the gain to par at maturity.
? What is the main role of the special purpose entity in a securitisation? | To hold the loans apart from the seller's other assets | To manage the seller's staff | To set the interest rate that borrowers in the pool must pay | If the seller goes bankrupt, the pooled assets stay out of reach of its creditors.
? In a tranched structure, who takes the first losses? | Holders of the subordinated tranche | Holders of the senior tranche | All holders equally | Subordination is a credit enhancement that protects senior holders.
? Which statement about convexity is right for an ordinary bond? | The price rises more for a fall in yield than it falls for an equal rise | The price falls more for a rise in yield than it rises for an equal fall | The price falls more than it rises | Positive convexity benefits the investor when yields move either way.
? Which bond clause limits what an issuer may do, such as taking on more debt? | A negative covenant | An affirmative covenant | A put provision | Negative covenants restrict. Affirmative ones require actions such as paying taxes or publishing accounts.

## h1 | Derivatives and risk management | Derivatives
Forwards, futures, swaps and options: what they pay and what they are for.
@notes
- **Forward commitments** (forwards, futures, swaps) bind both sides. **Contingent claims** (options, credit default swaps) give one side a right.
- **Forward vs future:** forwards are private and tailored, with counterparty risk. Futures are standard, traded on an exchange and *marked to market* daily through a clearing house.
- **No arbitrage:** forward price = spot price × (1 + r)^T for an asset with no income or cost. Income lowers it; storage cost raises it.
- **A swap** is a series of forwards. In a plain interest rate swap one side pays fixed and receives floating.
- **Call:** the right to buy. Value at expiry = max(0, S − X). **Put:** the right to sell. Value at expiry = max(0, X − S).
- **The buyer's** loss is limited to the premium. **The writer** keeps the premium and carries the risk.
- **Option value** = intrinsic value + time value. Higher volatility raises both calls and puts.
- **Put-call parity** (European): call + present value of X = put + share.
- **Protective put** = share + put: insurance. **Covered call** = share − call: income for giving up the upside.
- **Binomial model:** risk-neutral probability = (1 + r − d) ÷ (u − d).
- **Hedge the risk you have:** an airline that fears dearer fuel buys fuel futures; a farmer who fears cheaper wheat sells wheat futures.
@talk
A: Derivatives sound dangerous. What are they for?
B: For moving risk from someone who does not want it to someone who accepts it. A farmer fears low prices. A baker fears high ones. A forward contract calms both.
A: Forwards and futures look the same to me.
B: Same idea, different packaging. A forward is a private deal, made to measure, and the other side might not pay. A future is standard, on an exchange, and gains and losses are settled every day.
A: Options are different.
B: Yes. A forward binds you. An option lets you choose. For that privilege, you pay a premium.
A: Call and put?
B: Call, the right to buy. You call the shares to you. Put, the right to sell. You put them onto someone else.
A: What does the buyer risk?
B: Only the premium. The writer of the option is the one who can lose a great deal.
A: What moves the price of an option?
B: Many things, but remember volatility. More movement makes both calls and puts more valuable, because the buyer enjoys the good side and simply walks away from the bad side.
A: And put-call parity?
B: Call plus cash equals put plus share. If you know three of them, you know the fourth. If the prices do not fit, there is an arbitrage.
A: And which way do I hedge?
B: Ask what hurts you. If a higher price hurts, buy. If a lower price hurts, sell.
@q
? A call option has an exercise price of $50. At expiry the share is at $58 and the premium paid was $3. What is the buyer's profit? | $5 | $8 | $11 | The option pays 58 − 50 = 8, less the premium of 3.
? What is the most the buyer of a put option can lose? | The premium paid | The exercise price | An unlimited amount | The buyer can let the option lapse.
? An airline worries that fuel prices will rise. Which position hedges the risk? | Buy fuel futures | Sell fuel futures | Write call options on fuel | A long futures position gains when prices rise, which offsets the higher fuel bill.
? Which feature belongs to futures rather than forwards? | Daily settlement of gains and losses | Terms tailored to the two parties | Greater counterparty risk | The clearing house marks futures to market every day, which reduces counterparty risk.
? A share with no dividend is at $100 and the risk-free rate is 4%. What is the no-arbitrage one-year forward price? | $104 | $96 | $100 | 100 × 1.04. A different price would let traders earn a riskless profit.
? Volatility of the underlying share rises. What happens to option values? | Both calls and puts rise | Calls rise and puts fall | Both calls and puts fall | The buyer gains from large moves in the right direction and loses no more than the premium.
? An investor owns a share and buys a put on it. What is this strategy called? | A protective put | A covered call | A bull spread | It works like insurance: losses below the exercise price are covered.
? What does the seller of a covered call give up? | Gains above the exercise price | The dividends already received | The premium | The premium is kept, but the shares may be called away if the price rises.
? A company has a floating-rate loan and fears higher rates. Which swap helps? | Pay fixed and receive floating | Pay floating and receive fixed | Swap one floating rate for the same one | The floating receipts match the loan's interest, leaving a fixed cost.
? European put-call parity says that a call plus the present value of the exercise price equals: | a put plus the share | a put minus the share | the share minus a put | Both sides have the same value at expiry in every case, so they must cost the same now.
? A share is at $42 and a call has an exercise price of $40 and a premium of $5. What is its time value? | $3 | $2 | $5 | Intrinsic value is 42 − 40 = 2, so 5 − 2 = 3 is time value.
? Which derivative pays its buyer if a named borrower defaults? | A credit default swap | An interest rate swap | A currency forward | The buyer pays a regular premium for protection against a credit event.
? In a one-period binomial model, u = 1.2, d = 0.9 and r = 3%. What is the risk-neutral probability of a rise? | 0.43 | 0.57 | 0.50 | (1.03 − 0.9) ÷ (1.2 − 0.9) = 0.13 ÷ 0.30 = 0.433.
? How does a known dividend during the contract affect a share's forward price? | It lowers it | It raises it | It has no effect | The forward buyer does not receive the dividend, so pays less.
? A swap is best described as: | a series of forward contracts | a series of options | a one-off exchange today | Each exchange of payments in a swap works like a forward at a pre-agreed rate.

## i1 | Alternative investments | Alternatives
Private equity, real estate, infrastructure, commodities, hedge funds and digital assets.
@notes
- **What they share:** less liquidity, less regulation, higher fees, specialist managers, limited data, and possible diversification.
- **How to invest:** through a fund, by *co-investing* beside it, or *directly*.
- **Limited partnership:** the *general partner* (GP) manages and carries liability; *limited partners* (LPs) provide money.
- **Fees:** a management fee, plus a performance fee (carried interest), often "2 and 20". A *hurdle rate* must be passed first; a *high-water mark* stops LPs paying twice for the same gain; a *clawback* takes back overpaid fees.
- **Waterfall:** *American* (deal by deal) pays the GP sooner; *European* (whole of fund) protects LPs.
- **Private equity:** *venture capital* backs young firms; *leveraged buyouts* use debt to buy mature ones. **J-curve:** returns are negative early and rise later. Exits: IPO, trade sale, secondary sale, recapitalisation, write-off.
- **Private debt:** direct lending, mezzanine, distressed debt.
- **Real estate:** direct ownership or REITs. **Infrastructure:** *brownfield* (built, steady) or *greenfield* (to be built, riskier).
- **Commodities:** futures in *contango* (futures above spot) give a negative roll yield; in *backwardation* a positive one.
- **Hedge funds:** equity hedge, event-driven, relative value, opportunistic (macro). Watch *survivorship* and *backfill bias* in their indexes.
- **Digital assets:** cryptocurrencies, stablecoins, tokens. Volatile, with custody, fraud and regulatory risk.
@talk
A: Alternative to what?
B: To ordinary shares, bonds and cash. So buildings, private companies, commodities, hedge funds and digital assets.
A: Why bother?
B: Two hopes. A higher return for accepting that you cannot sell quickly, and a return that does not move with the stock market.
A: The fees are famous.
B: Two and twenty. Two percent of assets each year, and twenty percent of the profit. Then come the protections. A hurdle rate says, earn this much first. A high-water mark says, I will not pay you twice for climbing the same hill.
A: American and European waterfalls?
B: American pays the manager deal by deal, so they may be paid early on the winners. European waits until investors have all their money back across the whole fund. Investors prefer European.
A: What is the J-curve?
B: Draw the letter J. In the first years a private equity fund pays fees and buys companies, so returns are negative. Later the exits come, and the line climbs.
A: Commodities now. Contango?
B: Futures dearer than spot. Each time you roll your contract, you sell the cheap one and buy the dear one. You lose a little. Backwardation is the happy opposite.
A: Any warning about hedge fund indexes?
B: Yes. Dead funds disappear from the data, and new ones add only their good history. Both make the past look better than it was.
@q
? A hedge fund's value falls from $100m to $80m and climbs back to $95m. It has a high-water mark at $100m. Is a performance fee due on the climb? | No, it is still below its previous peak | Yes, on the $15m gain | Yes, it has gained since its lowest point | The high-water mark stops investors paying twice for the same gains.
? Which waterfall better protects the limited partners? | European, whole of fund | American, deal by deal | Both give the same protection | The GP is paid carried interest only after investors have their capital, and any hurdle, back across the fund.
? In a limited partnership, who manages the investments and bears unlimited liability? | The general partner | The limited partners | The placement agent | Limited partners risk only what they commit.
? What does the J-curve describe in private equity? | Negative returns early, then gains as companies are sold | Steady returns every year | High returns early, then losses as companies are sold | Fees and investments come first. Exits come later.
? Futures prices are above the spot price and an investor keeps rolling a long position. What is the roll yield? | Negative | Positive | Zero | In contango the investor sells the expiring cheaper contract and buys a dearer one.
? A government signs a contract for a toll road that has yet to be built. What kind of infrastructure investment is it? | Greenfield | Brownfield | Secondary stage with steady traffic | Greenfield means new construction, with building and demand risk.
? Why do hedge fund indexes tend to overstate returns? | Failed funds drop out of the data | They include too many small funds | Fees are added back by law | Survivorship bias removes the losers. Backfill bias adds good past records of new funds.
? Which investor in a start-up provides money at the earliest stage? | An angel investor | A leveraged buyout fund | A mezzanine lender | Angels are wealthy individuals who fund an idea before venture capital funds arrive.
? A leveraged buyout fund looks for which kind of target? | A mature firm with steady cash flow | A start-up with no sales | A firm that cannot carry debt | Steady cash is needed to service the large debt used for the purchase.
? What is an advantage of a listed REIT over owning a building directly? | It can be sold quickly | It removes all market risk | It gives control over each building | REITs trade like shares, but their price also moves with the share market.
? A fund charges 20% of profit above an 8% hard hurdle. It returns 18% on $100m. What is the performance fee, ignoring other fees? | $2.0m | $3.6m | $1.6m | With a hard hurdle the fee applies to the excess only: 20% × (18% − 8%) × 100m.
? Which hedge fund strategy buys shares of a takeover target and sells those of the bidder? | Merger arbitrage | Global macro | Dedicated short bias | It is an event-driven strategy that bets on the deal closing.
? What is the main aim of a stablecoin? | To keep a steady value against an asset such as the dollar | To grow faster than Bitcoin | To pay a guaranteed dividend | Its value is tied to a reference asset, though the backing can fail.
? Which is the least likely reason to hold commodities? | They pay regular income | They can protect against inflation | They can diversify shares and bonds | Commodities produce no cash flow. The return comes from price, roll and collateral.
? What does a clawback provision do? | It returns excess performance fees to investors | It lets the GP call more capital at any time | It lowers the fund's tax | If later losses cut the overall gain, the GP must give back what it was overpaid.

## j1 | Portfolio construction | Portfolio
Risk and return, diversification, the client's policy, and behaviour.
@notes
- **Portfolio return** is the weighted average of returns. **Portfolio risk** is lower than the weighted average when correlation is below +1.
- **Efficient frontier:** the portfolios with the highest return for each level of risk. With a risk-free asset the best line is the *capital allocation line*; with the market portfolio it is the *capital market line*.
- **Two kinds of risk:** *systematic* (market, cannot be diversified) and *unsystematic* (company, can be). Only systematic risk is rewarded.
- **Beta** = covariance with the market ÷ variance of the market. The *security market line* plots expected return against beta.
- **Measures:** Sharpe = excess return ÷ total risk. Treynor = excess return ÷ beta. Jensen's alpha = return − CAPM return.
- **Portfolio process:** planning (write the policy), execution (asset allocation, selection), feedback (monitor, rebalance).
- **Investment policy statement (IPS):** objectives of return and risk, and constraints: liquidity, time horizon, tax, legal, unique circumstances.
- **Risk tolerance** = *ability* and *willingness*. When they differ, take the lower one and educate the client.
- **Strategic allocation** is the long-term mix; **tactical** moves away from it for a time.
- **Risk management:** governance, risk budget, measurement (standard deviation, beta, value at risk), and response: avoid, accept, transfer, shift.
- **Behaviour:** *cognitive errors* (anchoring, confirmation, framing) can be corrected with better information; *emotional biases* (loss aversion, overconfidence, regret, endowment) are adapted to.
@talk
A: Portfolio construction brings everything together. What is the big idea?
B: Judge an investment by what it does to the whole portfolio. A risky share can make a portfolio safer if it moves at different times.
A: So diversification is free?
B: It is the closest thing to a free lunch. As long as two assets are not perfectly correlated, mixing them lowers risk more than it lowers return.
A: But some risk stays.
B: The market's own risk. You cannot diversify away a world recession. That is systematic risk, and it is the only risk the market pays you for.
A: How do I compare two managers?
B: Sharpe ratio, if this is the investor's whole portfolio. It divides extra return by total risk. Treynor uses beta, so it fits when the fund is one piece of a well-diversified whole.
A: Tell me about the policy statement.
B: It is the contract with the client. What return do they need? How much risk can they bear? Then five constraints: liquidity, time, tax, legal, and unique circumstances.
A: What if a client says they love risk but retires next year?
B: Willingness is high, ability is low. The lower one wins.
A: And our own minds?
B: Two families. Cognitive errors are mistakes in thinking, like anchoring on the price you paid. Show better information and people improve. Emotional biases, like hating losses, run deeper. You plan around them.
@q
? A client is eager to take risks but will need all the money in one year to buy a house. What is the client's risk tolerance? | Low | High | Average of the two | Ability is low because of the short horizon. The lower of ability and willingness applies.
? Which risk is rewarded by the market, according to CAPM? | Systematic risk | Unsystematic risk | Total risk | Company-specific risk can be diversified away, so investors are not paid for it.
? A portfolio returned 12% with a standard deviation of 15%. The risk-free rate was 3%. What is the Sharpe ratio? | 0.60 | 0.80 | 0.20 | (12 − 3) ÷ 15 = 0.60.
? For which correlation between two assets does mixing them give NO reduction in risk? | +1 | 0 | −1 | With perfect positive correlation, portfolio risk is simply the weighted average.
? A share has a beta of 0.8. The risk-free rate is 4% and the market return is 9%. It returned 10%. What is Jensen's alpha? | +2.0% | +1.0% | −2.0% | CAPM return = 4% + 0.8 × 5% = 8%. 10% − 8% = +2%.
? An investor refuses to sell a losing share because it would "make the loss real". Which bias is it? | Loss aversion | Confirmation bias | Framing | The pain of a loss outweighs the pleasure of an equal gain, so losers are held too long.
? An analyst keeps close to her first estimate although the facts have changed. Which bias is it? | Anchoring | Regret aversion | Self-control bias | It is a cognitive error: the first number has too much weight.
? Which item is a constraint in an investment policy statement? | Liquidity needs | A target return of 6% | A tolerance for 10% volatility | Return and risk are objectives. Constraints are liquidity, time, tax, legal and unique factors.
? A fund temporarily holds more shares than its long-term mix because it finds them cheap. What is this? | Tactical asset allocation | Strategic asset allocation | Rebalancing | It is a short-term move away from the strategic weights to add return.
? What does the efficient frontier show? | The highest expected return for each level of risk | The portfolios with no risk | The portfolios that hold every asset in equal weights | Portfolios below the frontier give less return for the same risk.
? A one-day 5% value at risk of $1m means that: | losses should exceed $1m on about 5% of days | the largest possible loss is $1m | the fund loses $1m every 20 days | VaR is a threshold for normal conditions. It does not say how bad the worst days will be.
? In which step of the portfolio process is the portfolio rebalanced? | Feedback | Planning | Execution | Feedback covers monitoring, rebalancing and measuring performance.
? Which investor usually has the longest time horizon and the lowest liquidity needs? | A university endowment | A non-life insurer | A family saving for next year's school fees | Endowments can last for ever and spend a small share each year. Insurers must be ready for claims.
? A company buys insurance against fire. Which risk response is it? | Risk transfer | Risk avoidance | Risk acceptance | The financial cost moves to the insurer. Avoiding would mean giving up the activity.
? Two shares have equal weights and standard deviations of 20% each, with a correlation of 0. What is the portfolio's standard deviation? | 14.1% | 20.0% | 10.0% | √(0.5² × 0.2² + 0.5² × 0.2²) = √0.02 = 14.1%.
`;
