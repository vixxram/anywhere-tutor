// Advanced Financial Management (AFM). Original notes, podcast scripts and questions. Format: see ../parse.ts.
export const AFM = `
## a1 | The senior financial adviser | A
Strategy, stakeholders, ethics, dividends and multinational finance.
@notes
- **Role:** investment, financing, dividends, risk; communicate with stakeholders; advise the board.
- **Multinationals:** trade barriers, exchange controls, political risk, agency problems across borders, transfer pricing and thin capitalisation rules.
- **Blocked funds:** transfer pricing, royalties, management charges, loans, countertrade.
- **Free cash flow** = EBIT(1 − t) + depreciation − capital expenditure − increase in working capital. **Free cash flow to equity** also takes off interest (after tax) and net debt repaid.
- **Dividend capacity** = free cash flow to equity (+ remittances received).
- **Securitisation:** pool cash-generating assets, sell tranches; *senior* paid first. **Credit default swap:** insurance against default.
- **Money laundering, tax avoidance, sustainability (ESG) and Islamic finance** influence choices.
- **Exam:** section A one 50-mark case; section B two 25-mark questions. Professional marks: 20.
@talk
A: What makes this paper different from Financial Management?
B: You're now the adviser in the room. The sums matter, but the board wants to know what they mean, what you assumed, and what could go wrong.
A: Start with free cash flow.
B: It's the cash left after the business has paid tax and invested enough to keep going. Take operating profit, take off the tax on it, add back depreciation, then subtract new assets and extra working capital.
A: That belongs to everyone who funds the company.
B: Yes. If you want the part for shareholders only, take off interest and debt repayments. That's the dividend capacity. What you could pay, not what you must.
A: And multinationals add trouble.
B: A foreign government may stop you taking profits out. So plan for it. Charge a royalty or a management fee, lend money instead of buying shares, or adjust the prices between your own companies.
A: But tax authorities watch transfer prices.
B: They do. The price must be fair. This is also an ethics point, and examiners like you to notice it.
A: Securitisation. In plain words?
B: A bank has a thousand home loans. It puts them in a box and sells slices of the cash that will come out. The safest slice gets paid first and earns the least. The bottom slice takes the first losses.
A: And if the loans are bad...
B: We saw that in two thousand and eight.
@q
? EBIT $10m, tax 25%, depreciation $2m, capital spending $3m, working capital up $0.5m. What is free cash flow?
+ $6.0m
- $8.5m
- $7.0m
- $9.0m
= 10 × 0.75 + 2 − 3 − 0.5 = 6.0.
? What does free cash flow to EQUITY show?
+ The maximum that could be paid as dividends
- The value of all the company's debt
- Profit before interest
- The cash paid to lenders
= It is after interest, tax, investment and debt repayment.
? A foreign government blocks dividends from a subsidiary. Which could the parent use?
+ Charge a royalty for its brand
- Pay a higher dividend
- Increase the subsidiary's share capital
- Stop charging management fees
= Royalties, fees, loans and transfer prices are other routes.
? In a securitisation, who bears the first losses?
+ Holders of the junior (equity) tranche
- Holders of the senior tranche
- The rating agency
- The original borrowers
= The lowest tranche earns the highest return for this risk.
? What does a credit default swap provide?
+ Protection against a borrower's default
- A fixed exchange rate
- A lower tax rate
- Voting rights
= The buyer pays a premium to the seller of protection.
? What do thin capitalisation rules limit?
+ Tax relief on interest when a company has too much debt
- The number of shares issued
- The size of dividends
- The rate of depreciation
= They stop groups from shifting profit through intra-group loans.
? Which is a political risk of investing overseas?
+ Expropriation of assets by the government
- A fall in demand because of fashion
- A machine breakdown
- An increase in a supplier's price
= Others include exchange controls and sudden tax changes.
? Which Islamic instrument is a partnership where both sides provide capital?
+ Musharaka
- Mudaraba
- Murabaha
- Ijara
= In Mudaraba only one side provides the capital.

## b1 | Advanced investment appraisal | B
NPV, MIRR, Monte Carlo, duration, APV and international projects.
@notes
- **MIRR** = [PV of return phase ÷ PV of investment phase]^(1/n) × (1 + re) − 1. One answer; assumes reinvestment at the cost of capital.
- **Project VaR** = standard deviation × confidence value × √years (95% one tail: 1.645; 99%: 2.326).
- **Duration (Macaulay)** = Σ(PV × time) ÷ total PV. Modified duration = Macaulay ÷ (1 + yield).
- **Capital rationing:** single and multi-period (linear programming).
- **APV:** *base case NPV* at the ungeared cost of equity + *PV of financing side effects*: issue costs, tax shield, subsidised loan benefit. Use when the project changes gearing a lot.
- **International NPV:** forecast in foreign currency with local inflation; tax there; convert at forecast rates (*purchasing power parity*); extra tax at home; discount at the home rate. Include lost exports and royalties.
- **Project-specific discount rate:** ungear a similar company's beta, regear with own gearing.
@talk
A: We've done net present value to death. What's new here?
B: Three upgrades. First, adjusted present value. If a project brings a lot of new debt, the old weighted average no longer fits. So split the problem. What's the project worth if it were paid for entirely by shareholders? Then add the value of the financing separately.
A: Such as the tax saved on interest?
B: Yes, plus the benefit of a cheap government loan, less issue costs.
A: Second upgrade?
B: Projects abroad. Do the forecast in the foreign currency. Use local inflation. Pay local tax. Then change each year's cash into your own money at the rate you expect that year. Purchasing power parity gives those rates.
A: What do people forget?
B: The exports the parent will lose, and extra tax at home.
A: And the third?
B: Risk measures. Value at risk tells the board: with ninety five percent confidence, we won't lose more than this. Duration tells them how quickly the value comes back, which is better than payback because it uses all the cash flows and their timing.
A: And the modified internal rate of return?
B: It fixes the ordinary one's silly assumption that you can reinvest at that same high rate.
A: Finish with comments?
B: Always. State your assumptions, test one or two, and say if you'd go ahead.
@q
? What discount rate is used for the base case NPV in APV?
+ The ungeared cost of equity
- The company's WACC
- The cost of debt
- The risk-free rate
= Financing effects are valued separately.
? Annual standard deviation of a project's NPV is $400,000. What is the 5-year VaR at 95% (1.645)?
+ $1.47m
- $0.66m
- $3.29m
- $2.0m
= 400,000 × 1.645 × √5 = 1,471,000.
? When is APV preferred to WACC-based NPV?
+ When the project significantly changes capital structure
- When there is no debt
- When cash flows are certain
- When the project is very short
= It shows the value of each financing effect.
? PV of return phase $180m, investment $125m, 3 years, cost of capital 10%. What is the MIRR?
+ 24.2%
- 10.0%
- 14.4%
- 44.0%
= (180 ÷ 125)^(1/3) × 1.10 − 1 = 1.129 × 1.10 − 1 = 24.2%.
? Spot is 4.00 pesos per $1. Inflation is 8% in the peso country and 2% in the US. What is the expected rate in a year?
+ 4.24
- 3.78
- 4.32
- 4.08
= 4.00 × 1.08 ÷ 1.02 = 4.235.
? Which is a financing side effect in an APV?
+ Tax relief on interest
- Sales revenue
- Residual value
- Working capital
= Issue costs and subsidised loan benefits are others.
? What does Macaulay duration measure?
+ The average time to recover a project's present value
- The life of the asset
- The time to first cash inflow
- The payback without discounting
= It weights each year by the present value received.
? A new overseas factory will replace exports of $2m a year from the parent. How is this treated?
+ The lost contribution is a relevant cost
- It is ignored
- It is added to the NPV
- It is a sunk cost
= It is an incremental effect of the project.

## b2 | Real options, bonds and credit risk | B
Black-Scholes for projects, bond pricing, credit spreads and structural models.
@notes
- **Real options:** *delay* (call), *expand* (call), *abandon* (put), *redeploy* (switch). They add value that NPV misses.
- **Black-Scholes inputs:** Pa = PV of project's cash flows; Pe = investment (exercise price); r = risk-free rate; t = time; s = volatility.
- **Value rises** with volatility and time. Limits: assumes European option, constant volatility, a market in the asset.
- **Put-call parity:** put = call − Pa + Pe × e^(−rt).
- **Bond value** = PV of coupons + redemption at the yield. **Yield to maturity:** one average rate. **Spot yield curve:** a rate for each year; *forward rates* can be found from it.
- **Credit spread:** yield above government bonds; from rating agencies. Cost of debt = (risk-free + spread)(1 − t).
- **Credit rating factors:** country, industry, management, financial ratios.
- **Structural model (Merton):** equity is a call option on the company's assets, with debt as the exercise price. N(d1) and N(d2) help to estimate default.
@talk
A: Normal appraisal says decide today, all or nothing. Is that realistic?
B: Not really. Managers can wait, grow, or walk away. That freedom has a value, and we borrow option pricing to measure it.
A: Example, please.
B: A mining licence that lasts five years. Today the metal price is low, and the net present value is slightly negative. Do you throw the licence away? No. The price may rise. You have an option to delay.
A: So a project with a negative value might still be worth something?
B: Yes, and more so if prices swing a lot. With options, uncertainty is your friend. You take the good outcomes and refuse the bad ones.
A: What goes into the formula?
B: The present value of the project's cash. The cost to invest. The time you have. The safe interest rate. And volatility.
A: The weak spot?
B: Volatility is a guess. So explain that the answer is a guide, not a price.
A: Now bonds. How does a rating affect cost?
B: Lenders start with the government's yield and add a spread for risk. If your rating falls, the spread rises and your existing bonds fall in value.
A: And a curious idea: shares are options.
B: If the assets are worth more than the debt, shareholders pay the debt and keep the rest. If not, they walk away. That's exactly a call option.
@q
? What effect does higher volatility have on the value of a real option?
+ It increases it
- It decreases it
- It has no effect
- It makes it zero
= The holder gains from the upside and can avoid the downside.
? The right to sell a project back to a partner at a fixed price is which option?
+ Abandon, a put
- Delay, a call
- Expand, a call
- Switch, a call
= Selling at a fixed price is a put option.
? In a real option to delay, what is the exercise price (Pe)?
+ The capital cost of the project
- The present value of its cash flows
- The option premium
- The share price
= Paying it gives the right to the project's cash flows.
? Risk-free yield 3%, credit spread 200 basis points, tax 25%. What is the after-tax cost of debt?
+ 3.75%
- 5.00%
- 2.25%
- 3.50%
= (3% + 2%) × 0.75.
? A company's credit rating is cut. What happens to the market value of its existing fixed-rate bonds?
+ It falls
- It rises
- It is unchanged
- It equals nominal value
= Investors need a higher yield, so the price drops.
? In the structural model, shareholders' equity is like what?
+ A call option on the company's assets
- A put option held by customers
- A forward contract
- A government bond
= They pay the debt (exercise price) only if assets are worth more.
? A 2-year bond has spot rates of 4% (year 1) and 5% (year 2), coupon 6%, redeemed at $100. What is its value?
+ $101.91
- $100.00
- $106.00
- $98.10
= 6 ÷ 1.04 + 106 ÷ 1.05² = 5.77 + 96.15 = 101.92, about 101.91.
? Which is a limitation of using Black-Scholes for real options?
+ Volatility of the project is hard to estimate
- It ignores time
- It cannot include the investment cost
- It gives a negative value
= It also assumes the option can be used only at the end.

## c1 | Acquisitions and mergers | C
Why companies buy, how to value, how to pay, and how targets defend.
@notes
- **Types:** horizontal, vertical, conglomerate. **Synergy:** revenue, cost, financial. **Why many fail:** overpaying, culture, poor planning, overconfidence.
- **Reverse takeover:** a private company buys a listed shell to list cheaply.
- **Three risk types:** *Type 1* no change in business or financial risk; *Type 2* financial risk changes (APV or iterative WACC); *Type 3* business risk changes too (new beta).
- **Valuation:** assets, P/E, dividend, free cash flow, *EVA/MVA*, Tobin's q, CIV for intangibles.
- **Free cash flow method:** PV of forecast + terminal value − debt = equity.
- **Regulation:** City Code (*market-based*, UK) or *block holder* (Europe). Mandatory bid at 30%, equal treatment, squeeze-out.
- **Defences:** after a bid: white knight, crown jewels, Pac-Man, litigation; before: poison pill, golden parachute, supermajority. Board must not act against shareholders.
- **Payment:** cash (certainty, tax now), shares (dilution, share the risk), loan notes. *Earn-out.*
- **Premium shared:** gain to target = price − value before; to bidder = synergy − premium.
@talk
A: Everyone loves a big takeover. Do they work?
B: Often not for the buyer. The seller's shareholders take a premium on day one. The buyer has to earn it back from synergy that may never come.
A: What is synergy, precisely?
B: The extra. Close one of two head offices, that's a cost synergy. Sell your products to their customers, that's revenue synergy. Borrow more cheaply together, that's financial.
A: How do I find the most we should pay?
B: Value the two together, with the synergy, and take away what we're worth alone. Pay more than that and we've made ourselves poorer.
A: Cash or shares?
B: Cash is clean. The seller knows what they get, but may face tax now, and we may have to borrow. With shares, the seller joins us and shares the risk. But our own holders are diluted.
A: What if the target doesn't want us?
B: It can look for a friendlier buyer, a white knight. It can sell its best assets. It can make itself expensive with a poison pill. But the directors have a duty: they mustn't block a good deal just to save their jobs.
A: Is there a rule book?
B: In Britain, the City Code. Reach thirty percent and you must offer to buy everybody, at a fair price. It protects small shareholders.
@q
? Bidder value $500m, target $200m, combined $760m. The bidder pays $230m. What is the gain to the bidder's shareholders?
+ $30m
- $60m
- $90m
- $230m
= Synergy 60 less premium 30.
? A car maker buys a tyre manufacturer that supplies it. What type of acquisition is this?
+ Vertical, backward
- Horizontal
- Conglomerate
- Vertical, forward
= It moves back along the supply chain.
? What is a "white knight"?
+ A friendlier bidder invited by the target
- A shareholder with 30%
- A regulator
- A poison pill
= It is a defence after a hostile bid.
? Under the City Code, what happens when a holder reaches 30% of the votes?
+ They must make an offer to all other shareholders
- They must sell their shares
- They automatically control the board
- Nothing
= The mandatory bid protects minority holders.
? Why might target shareholders prefer cash to shares?
+ The value is certain
- They keep a share in future growth
- It delays tax
- It reduces the bidder's gearing
= Shares carry the risk of the combined company.
? The present value of free cash flows to all providers is $90m and debt is worth $25m. What is equity worth?
+ $65m
- $115m
- $90m
- $25m
= Enterprise value less debt.
? An acquisition will change the acquirer's business risk and gearing. Which type is it?
+ Type 3
- Type 1
- Type 2
- Type 0
= The post-deal beta must be estimated from both companies.
? What is an earn-out?
+ Part of the price depends on the target's future results
- A bonus for the bidder's staff
- A dividend paid before the deal
- A fee for the bank
= It reduces the risk of overpaying.

## d1 | Reconstruction and reorganisation | D
Rescuing a failing company, unbundling, and management buyouts.
@notes
- **Predicting failure:** Altman Z-score, Argenti's A-score, trends, qualitative signs.
- **Financial reconstruction steps:** estimate what each party gets in *liquidation*; design a scheme that gives each *more*; check the company is viable with the new cash; check fairness and control.
- **Priority:** secured lenders, preferential, floating, unsecured, preference, ordinary.
- **Leveraged recapitalisation:** debt replaces equity.
- **Business reorganisation (unbundling):** *divestment* (sale), *demerger or spin-off* (shareholders get shares in the new company), *sell-off*, *liquidation*, *going private*.
- **Reasons:** focus, conglomerate discount, raise cash, defence.
- **Management buyout (MBO):** existing managers buy. **Management buy-in (MBI):** outside team. **BIMBO:** both. Finance: managers' money, venture capital, mezzanine debt; expect high gearing and an *exit* (trade sale, listing).
- **Assess effect** on EPS, gearing, WACC and value.
@talk
A: A company can't pay its debts. What does the adviser do first?
B: Find out what happens if we do nothing. Sell everything, pay in order of priority, and see what each group gets. That's the baseline.
A: Why?
B: Because nobody will accept a rescue that leaves them worse off than closing down. So the plan must beat that number for each of them.
A: Give me the flavour of a scheme.
B: The bank keeps its loan but waits longer and gets a higher rate. The unsecured lenders swap half of their debt for shares, so they'll gain if things recover. The old shareholders see their stake shrink, but put in new money for a chance of something.
A: And then test it.
B: Is there enough cash? Can the business actually make a profit? A rescue without a working business just delays the funeral.
A: What about healthy companies that split up?
B: Sometimes the parts are worth more than the whole. A group with an airline, a bakery and a bank is hard to understand, so investors mark it down. Spin off the bakery, and people can value it properly.
A: And managers may buy it.
B: A management buyout. They know the business, and they care. But they borrow a lot, and the venture capitalist behind them wants to be out, with a big return, within about five years.
@q
? What is the first step in assessing a financial reconstruction?
+ Estimate what each party would receive in a liquidation
- Issue new shares
- Appoint a new chief executive
- Pay the ordinary shareholders
= The scheme must leave each party better off than that.
? In a demerger (spin-off), who receives the shares of the new company?
+ The existing shareholders of the parent
- The bank
- The managers only
- The public by auction
= Ownership is unchanged; the structure is split.
? An outside team of managers buys a company. What is this called?
+ Management buy-in
- Management buyout
- Demerger
- Rights issue
= In a buyout, the existing managers buy it.
? Assets realise $60m. A secured bank loan is $40m, unsecured creditors are owed $50m, and shareholders have nominal capital of $20m. What do unsecured creditors receive per $1?
+ $0.40
- $1.00
- $0.29
- $0.60
= 20 ÷ 50 after the bank is paid.
? What is a "conglomerate discount"?
+ A group is valued at less than the sum of its parts
- A price cut for bulk purchases
- Cheaper loans for groups
- A tax relief for mergers
= Lack of focus and transparency can lower the share price.
? What exit do venture capitalists usually want from an MBO?
+ A sale or stock exchange listing within a few years
- To stay invested for ever
- Repayment only from dividends
- Liquidation in the first year
= They need to realise their return.
? What is mezzanine finance?
+ Subordinated debt with a high return, often with rights to shares
- The senior secured loan
- An overdraft
- Trade credit
= It ranks between senior debt and equity.
? Which would make lenders accept a debt-for-equity swap?
+ They expect more than they would get in a liquidation
- They would rank lower for no benefit
- The company has no chance of recovery
- Interest rates have fallen to zero
= They share in the recovery as shareholders.

## e1 | Currency hedging | E
Forwards, money markets, futures, options, swaps and netting.
@notes
- **Futures steps:** 1 buy or sell? 2 which month (first after the transaction)? 3 number of contracts = exposure ÷ size; 4 result: *lock-in rate* from basis falling evenly to zero. Risks: basis, contract size, margin calls.
- **Basis** = spot − futures price.
- **Options:** call = right to buy the contract currency; put = right to sell. Choose strike; premium paid now at spot. Compare strikes.
- **Over-the-counter** options are tailored; **exchange-traded** are liquid.
- **Multilateral netting:** group centre cancels balances; fewer transactions; some countries forbid it.
- **Currency swap:** exchange principal and interest; good for long projects. **FX swap.**
- **Fisher effect, IRP, PPP** for forecasts.
- **Economic exposure:** diversify production, sourcing and finance.
- **Centralised treasury:** expertise, netting, bulk deals; *decentralised*: local knowledge, motivation.
@talk
A: Futures frighten people. Let's go slowly.
B: The idea is simple. You make a bet that goes the opposite way to your problem. If the dollar falls, you lose on your sale but win on the bet.
A: How do I know whether to buy or sell the futures?
B: Look at the contract currency. If you'll need to buy that currency later, buy futures now. If you'll be selling it, sell futures now.
A: Which month?
B: The first one that ends after your payment date. You close the bet early.
A: How many?
B: Amount divided by the contract size, rounded. The rounding leaves a small part unhedged. Mention it.
A: And the result?
B: Use the basis. The gap between the futures price and the spot price shrinks to nothing by the end date. So estimate how much gap is left when you close, and you have a lock-in rate.
A: Why choose options, then, if they cost a premium?
B: Because the contract might not happen, or because you think the rate may move your way. Options let you win and limit the loss.
A: How do I present the choice?
B: A small table. Forward, money market, futures, options. The money from each. Then judge. A certain amount, or a chance of more?
A: And first of all, net off.
B: Yes. Never hedge the gross amount if you have payments and receipts in the same currency.
@q
? A UK company must PAY US dollars in 3 months. Futures contracts are in sterling (£62,500) priced in dollars. What should it do now?
+ Sell sterling futures
- Buy sterling futures
- Buy dollar put options
- Nothing
= It will sell sterling to buy dollars, so it sells the contract currency.
? What is "basis"?
+ The difference between the spot price and the futures price
- The size of a futures contract
- The option premium
- The exchange's deposit
= It falls to zero at the end of the contract.
? Exposure is $3.2m; the futures price is $1.28 per £1; the contract size is £125,000. How many contracts?
+ 20
- 26
- 32
- 25
= 3.2m ÷ 1.28 = £2.5m ÷ 125,000.
? Why might a company choose a currency option over a forward contract?
+ The transaction may not go ahead
- It has no cost
- It always gives a better rate
- It must be exercised
= An option can lapse; a forward must be honoured.
? What does multilateral netting achieve?
+ Fewer and smaller currency transactions within a group
- Higher bank charges
- A fixed interest rate
- More transactions with outsiders
= Balances are set off centrally.
? Which hedge best suits a 10-year overseas project with yearly cash flows?
+ A currency swap
- A 3-month future
- A spot deal
- Leading a payment
= Swaps are available for long periods.
? Who asks for a margin payment on futures?
+ The clearing house of the exchange
- The customer
- The central bank
- The company's auditor
= Losses are settled daily, so cash may be needed.
? What is an advantage of a centralised treasury?
+ Netting and bulk deals reduce costs
- Local managers know their market better
- Each subsidiary holds its own cash buffer
- Decisions are always faster locally
= The other points favour decentralisation.

## e2 | Interest rate hedging | E
FRAs, futures, options, collars and swaps.
@notes
- **Borrowers fear rises:** *sell* interest rate futures, buy *put* options on futures, buy an FRA. **Depositors fear falls:** *buy* futures, buy *call* options.
- **Futures price** = 100 − interest rate. Contracts = (amount ÷ contract size) × (loan months ÷ 3).
- **FRA 3–6:** starts in 3 months, ends in 6, so covers a 3-month loan.
- **Lock-in:** use remaining basis at the closing date.
- **Collar:** borrower buys a put and sells a call at a different strike: lower premium, but limits the gain.
- **Swap:** exchange fixed for floating. Benefit = difference between the two companies' fixed gap and floating gap; share it, less the bank's fee. *Counterparty risk.*
- **Valuing a swap:** PV of fixed against expected floating flows, from forward rates.
- **Other option names:** cap (borrower), floor (lender). Greeks: delta, gamma, vega, rho, theta. *Delta hedge* = number of shares ÷ N(d1).
@talk
A: We'll borrow ten million in two months, for six months. Interest rates may rise. What do we do?
B: Four choices again: a forward rate agreement, futures, options and swaps.
A: Start with the simplest.
B: A forward rate agreement. The bank says: five percent. If the market rate is six, the bank pays you one. If it's four, you pay the bank one. You end at five.
A: Futures have that strange price.
B: One hundred less the rate. So if the rate is five percent, the price is ninety five. When rates go up, the price goes down. A borrower wants to gain when rates rise, so sells first and buys back lower.
A: How many contracts?
B: The loan divided by the contract size. But the contracts cover three months, and our loan is for six, so double it.
A: Options and collars?
B: A put gives a ceiling on your cost. It isn't cheap. To save money, sell somebody a call. You collect a premium, but you give up the benefit if rates fall a lot. A ceiling and a floor. That's a collar.
A: And swaps?
B: Two companies. One borrows fixed cheaply, but wants floating. The other's advantage is in floating, but it wants fixed. Each borrows where it's relatively strong, then they swap. Both win, and the bank takes a little for arranging it.
@q
? A company plans to borrow and fears rising rates. What does it do with interest rate futures?
+ Sell now and buy back later
- Buy now and sell later
- Hold to delivery
- Nothing
= Futures prices fall when rates rise, giving a gain.
? A futures price is 95.25. What interest rate does it show?
+ 4.75%
- 5.25%
- 95.25%
- 0.4775%
= 100 − 95.25.
? A loan of $30m for 6 months is hedged with 3-month futures of $1m each. How many contracts?
+ 60
- 30
- 15
- 120
= 30 × 6 ÷ 3.
? What is a "4–10" FRA?
+ A 6-month agreement starting in 4 months
- A 10-month agreement starting in 4 months
- A 4-month agreement starting in 10 months
- An agreement at rates between 4% and 10%
= It runs from month 4 to month 10.
? Why would a borrower use a collar and not only a put option?
+ To reduce the premium cost
- To gain more if rates fall
- To remove basis risk
- To avoid any limit on rates
= Selling a call brings in premium but limits the benefit of lower rates.
? A can borrow at 5% fixed or base + 0.5%. B can borrow at 7% fixed or base + 1.5%. What is the total possible gain from a swap?
+ 1.0%
- 2.0%
- 3.0%
- 0.5%
= Fixed gap 2.0% less floating gap 1.0%.
? What does delta measure?
+ The change in option price for a small change in the underlying price
- The change in option price over time
- The option's strike price
- The interest rate
= Theta measures time decay.
? What is a main risk of an interest rate swap?
+ The other party may default
- The principal must always be exchanged
- Rates can never change
- It must be cancelled each month
= Counterparty risk is lower when a bank stands between them.
`;
