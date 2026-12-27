// Advanced Financial Management (AFM): original written questions. Format: see ./parse.ts.
export const AFM_WRITTEN = `
# w1 | A takeover and an interest rate hedge
## q1 | Polar Freight and Nimbus Cold
The directors of Polar Freight, a listed transport company, want to buy all the shares of **Nimbus Cold**, which runs cold stores. Nimbus is also listed. It has 100 million shares with a market price of $2.60, and debt of $90 million.

- Nimbus's free cash flow to the whole company was $24 million in the year just ended.
- With Polar's customers, Polar expects this to grow by 6% a year for three years, and by 2.5% a year for ever after that.
- Cold storage companies have an average asset beta of 0.9.
- After the purchase, Nimbus will be financed 75% by equity and 25% by debt at market values. Debt will cost 6% a year before tax.
- The risk-free rate is 4% and the market risk premium is 6%. The tax rate is 25%. Assume that the beta of debt is zero.

Polar is thinking of an offer of $2.95 for each share.
### a | 13 | Estimate the value of one Nimbus share to Polar, and say whether $2.95 is a good price for each side.
+2 Equity beta of 1.125
+1 Cost of equity of 10.75%
+2 Cost of capital of 9.2%
+2 Cash flows of $25.44m, $26.97m and $28.58m, and their present values
+2 Value after year 3: $437.3m, worth $335.8m today
+1 Value of the company of $403.7m, and of the equity of $313.7m
+1 $3.14 a share
+2 $2.95 gives Nimbus's owners 13.5% over the market price and leaves Polar about $18.7m
@
**Cost of capital**

- Equity beta = 0.9 × (75 + 25 × 0.75) ÷ 75 = **1.125**
- Cost of equity = 4% + 1.125 × 6% = **10.75%**
- Cost of debt after tax = 6% × 0.75 = 4.5%
- Cost of capital = 0.75 × 10.75% + 0.25 × 4.5% = **9.2%**

| $m | Year 1 | Year 2 | Year 3 | After year 3 |
|---|---|---|---|---|
| Free cash flow | 25.44 | 26.97 | 28.58 | 437.3 |
| Factor at 9.2% | 0.916 | 0.839 | 0.768 | 0.768 |
| Present value | 23.30 | 22.61 | 21.95 | 335.8 |

Value after year 3 = 28.58 × 1.025 ÷ (0.092 − 0.025) = $437.3m.

- Value of the company = **$403.7m**
- Less debt of $90m: equity of **$313.7m**, which is **$3.14 a share**

**Is $2.95 a good price?** Nimbus's owners would receive $295m against a market value of $260m, which is **13.5% more**. Polar would gain 313.7 − 295 = **$18.7m**, if its forecast is right. Both sides gain, but Nimbus's directors may ask for more, because bids often pay a higher premium than this. Polar should not go above $3.14.
### b | 6 | Explain the main weaknesses of this valuation, and how Polar could test it.
+1.5 83% of the value comes after year 3, so small changes in growth or cost of capital matter
+1 Growth depends on Polar's customers using the stores
+1 The beta comes from an average of other companies
+1 The mix of debt and equity is assumed to stay the same
+1.5 Tests: sensitivity, several forecasts, comparison with market multiples, checks of Nimbus's records
@
- **The end value dominates.** $335.8m of the $403.7m, or 83%, comes after year 3. If growth were 1.5% instead of 2.5%, the value of the company would fall by about $46m, and a price of $2.95 would lose money.
- **The growth is a hope.** Six per cent a year depends on Polar's customers really moving their goods to Nimbus.
- **The beta is an average** of companies that may differ from Nimbus in size, countries or fixed costs.
- **The mix of finance** is assumed to stay at 75:25, although debt will fall or rise each year.

Polar should change one assumption at a time and see when the gain disappears. It should prepare a cautious and a bad forecast. It should compare the price with recent sales of cold store companies, for example as a multiple of profit. Finally, it needs an inspection of Nimbus's contracts, buildings and accounts before it signs.
### c | 6 | Polar can pay in cash, borrowed from banks, or in its own new shares. Discuss both ways from the side of Polar's shareholders and of Nimbus's shareholders.
+1.5 Cash, Polar: keeps control and all the gain, but more debt and risk
+1.5 Cash, Nimbus: a certain amount, but tax may be due at once and no share of later gains
+1.5 Shares, Polar: no new debt, but control and gains are shared
+1.5 Shares, Nimbus: a share of the gain and later tax, but the value may fall
@
| | Cash | New shares |
|---|---|---|
| **Polar's shareholders** | They keep full control and all of the gain. Borrowing $295m raises the risk of the company, and a loan agreement may limit dividends. | No new debt, so the company stays safer. They share control and the gain. If the market thinks Polar's shares are overpriced, the price may fall. |
| **Nimbus's shareholders** | They know exactly what they get. Tax on the gain may be due at once, and they have no part in later success. | They share in the gain and may delay tax. They carry the risk that the deal goes badly. |

Polar believes the deal is worth more than its price, so cash suits its shareholders if the company can carry the debt. An offer with **a choice of cash or shares** often brings more acceptances, because each owner can pick.
## q2 | Tarn Foods
It is **1 March**. Tarn Foods will need to borrow **$60 million for six months from 1 July**. It can borrow at the base rate plus 0.8%. The base rate is 4.5% now. The treasurer thinks that it may be anywhere between 3.9% and 5.3% on 1 July.

**Futures.** Three-month September futures cost 95.00. One contract is for $1 million. They end on 30 September, and basis is expected to fall evenly to zero by then.

**Options.** September put options on these futures, with an exercise price of 95.00, cost 0.28%.

**Forward rate agreement.** A bank offers a base rate of 5.02% for the six months from 1 July.
### a | 15 | Show the result of each hedge if the base rate is 5.3% and if it is 3.9% on 1 July.
+1 Sell futures, or buy put options, to protect against a rise
+1.5 120 contracts
+1.5 Basis left on 1 July: 0.214
+2 Interest without a hedge: $1,830,000 and $1,410,000
+3 Futures: gain of $154,200 and loss of $265,800; net cost of $1,675,800 in both cases
+1.5 Options: premium of $84,000
+2.5 Options: net cost of $1,759,800 and $1,494,000
+2 Forward rate agreement: $1,746,000 in both cases
@
**Setting up.** Tarn loses if rates rise, and the price of futures falls when rates rise. So it **sells futures**, or **buys put options**.

- Contracts: $60m ÷ $1m × 6 months ÷ 3 months = **120**
- Basis now: (100 − 4.5) − 95.00 = 0.50, over seven months to the end of September
- Basis on 1 July, with three months left: 0.50 × 3/7 = **0.214**
- 120 contracts of $1m for three months: one per cent is worth 120 × $1m × 3/12 × 1% = $300,000

| | Base rate 5.3% | Base rate 3.9% |
|---|---|---|
| Interest: $60m × (base + 0.8%) × 6/12 | 1,830,000 | 1,410,000 |
| Futures price on 1 July (100 − base − 0.214) | 94.486 | 95.886 |
| **Futures:** gain or loss against 95.00 | 0.514 gain | 0.886 loss |
| In dollars | (154,200) | 265,800 |
| **Net cost with futures** | **1,675,800** | **1,675,800** |
| **Options:** used? | Yes | No |
| Gain | (154,200) | 0 |
| Premium: 0.28 × 300,000 | 84,000 | 84,000 |
| **Net cost with options** | **1,759,800** | **1,494,000** |
| **Forward rate agreement:** $60m × (5.02% + 0.8%) × 6/12 | **1,746,000** | **1,746,000** |

As yearly rates: futures 5.59%, options 5.87% or 4.98%, forward rate agreement 5.82%.
### b | 6 | Advise Tarn which hedge to choose, and mention the risks of each.
+1.5 Futures cost less than the agreement in both cases
+1.5 Options cost more if rates rise, but gain if they fall
+1.5 Risks of futures: basis may not fall evenly, daily cash payments, fixed contract sizes
+0.5 Risk of the agreement: the bank may fail
+1 Advice that fits Tarn's attitude to risk and its view of rates
@
**Futures** cost $1,675,800 whatever happens, which is $70,200 less than the forward rate agreement. They bring other problems. Tarn must pay a deposit and settle losses **in cash every day**. Basis may not fall evenly, so the result is not quite certain.

The **forward rate agreement** is simple and needs no deposit. It costs more, and depends on the bank keeping its promise.

**Options** cost $84,000 at the start, whatever happens. They are the most expensive choice if rates rise and the cheapest if they fall, because Tarn can let them go.

**Advice.** If Tarn wants a known cost and has the cash for daily payments, it should use **futures**. If the treasurer really believes that rates may fall to 3.9%, options are worth their price: they protect against the worst case and save $181,800 compared with futures. Using futures for half and options for half is also reasonable.
### c | 4 | Explain two reasons for having one treasury department for the whole group, and two reasons against.
+1 For: better prices, netting between companies, expert staff
+1 For: a view of the total risk and cash
+1 Against: less local knowledge and slower decisions
+1 Against: local managers lose responsibility
@
**For**

1. Larger deals get **better prices**, and debts between group companies can be set against each other before anyone goes to a bank.
2. One team sees **all the cash and all the risk**. A dollar cost in one company may already be covered by dollar sales in another.

**Against**

1. Local managers know their banks and their customers. A distant office may be **slow or badly informed**.
2. Managers who do not control their own finance costs may feel **less responsible** for their results.
`;
