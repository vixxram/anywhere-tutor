// Financial Management (FM): original written questions. Format: see ./parse.ts.
export const FM_WRITTEN = `
# w1 | Investment and the cost of capital
## q1 | Solenne Foods
Solenne Foods may buy a machine to make fruit bars. It costs **$2,000,000** now and can be sold for **$200,000** after four years. The project also needs $180,000 of working capital now, which is released at the end of year 4.

| Year | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Sales (units) | 40,000 | 60,000 | 60,000 | 45,000 |

At today's prices, a unit sells for $32 and its variable cost is $16. Extra fixed costs are $150,000 a year. Selling prices will rise by **4%** a year, variable costs by **5%** and fixed costs by **3%**.

Tax is 25%, paid **one year after** the profit. Tax-allowable depreciation is 25% a year on the reducing balance, with a balancing allowance in the year of sale. The nominal after-tax cost of capital is **11%**.
### a | 12 | Calculate the net present value of the project, working in $000, and advise whether it should go ahead.
+2 Sales with inflation: 1,331, 2,077, 2,160 and 1,685
+2 Variable costs with inflation: 672, 1,058, 1,111 and 875
+1 Fixed costs with inflation: 154, 159, 164 and 169
+1.5 Tax on cash profits, one year late
+2 Tax-allowable depreciation and the balancing allowance, with tax benefits of 125, 94, 70 and 161
+1 Sale value and working capital
+1.5 Discount factors at 11% and present values
+1 NPV of about $105,000, so accept
@
| $000 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Sales | | 1,331 | 2,077 | 2,160 | 1,685 | |
| Variable costs | | (672) | (1,058) | (1,111) | (875) | |
| Fixed costs | | (154) | (159) | (164) | (169) | |
| **Cash profit** | | 505 | 860 | 885 | 641 | |
| Tax at 25% | | | (126) | (215) | (221) | (160) |
| Tax saved on depreciation | | | 125 | 94 | 70 | 161 |
| Machine | (2,000) | | | | 200 | |
| Working capital | (180) | | | | 180 | |
| **Net cash flow** | (2,180) | 505 | 859 | 764 | 870 | 1 |
| Factor at 11% | 1.000 | 0.901 | 0.812 | 0.731 | 0.659 | 0.593 |
| **Present value** | (2,180) | 455 | 698 | 558 | 573 | 1 |

**NPV = $105,000.** It is positive, so the project should go ahead on these figures.

**Workings**

- Sales in year 1: 40,000 × $32 × 1.04 = $1,331,000. In year 2: 60,000 × $32 × 1.04² = $2,077,000.
- Depreciation allowed: 500, 375, 281, then a balancing allowance of 844 − 200 = 644. The tax saved is 25% of each.
### b | 4 | Calculate how sensitive the project is to the selling price, and explain what the result means.
+1 Present value of the sales after tax, about $4.3 million
+1 NPV divided by that value
+1 About 2.4%
+1 Explanation: a very small fall in price removes the whole NPV
@
Present value of sales after tax, with the tax one year late, is about $4,320,000.

Sensitivity = $105,000 ÷ $4,320,000 = **2.4%**.

If the selling price is only 2.4% lower than forecast, about 80 cents on a $32 unit, the NPV is nil. The project is very sensitive to the price, so Solenne should test the price with customers before it buys the machine.
### c | 4 | Explain the difference between risk and uncertainty, and one way Solenne could allow for risk in this decision.
+1 Risk: several outcomes, each with a probability that can be estimated
+1 Uncertainty: the probabilities are not known
+2 One method explained and applied, such as expected values, simulation or a risk-adjusted discount rate
@
With **risk**, there are several possible outcomes and past experience lets us put a probability on each. With **uncertainty**, we cannot give probabilities. Demand for a new bar is closer to uncertainty.

**Simulation** would suit Solenne. It gives a range of values, with probabilities, to the price, the volume and the costs at the same time, and works out the NPV thousands of times. The result shows how likely a negative NPV is. It does not make the decision, and it is only as good as the probabilities that go in.
## q2 | Tamarin Transport
Tamarin Transport plans to buy electric buses for $12 million. The directors need its cost of capital, and advice on how to raise the money.

- **Ordinary shares:** 10 million shares with a market price of $4.80, ex dividend. The dividend just paid was 30 cents. Four years ago it was 24 cents.
- **Bonds:** $15 million nominal value, 6% interest a year, redeemable at nominal value in five years. The price is $96 per $100.
- **Preference shares:** 4 million $1 shares that pay 7%. The price is $0.90.
- **Bank loan:** $5 million at 5.5%.

Tax is 25%.
### a | 11 | Calculate the weighted average after-tax cost of capital with market values.
+1.5 Dividend growth of 5.7%
+1.5 Cost of equity of 12.3%
+3 After-tax cost of the bonds, about 5.4%, by trying two rates
+1 Cost of the preference shares, 7.8%
+1 After-tax cost of the loan, 4.1%
+2 Market values of $48.0m, $14.4m, $3.6m and $5.0m
+1 Weighted average of about 10.1%
@
**Equity.** Growth: (30 ÷ 24)^(1/4) − 1 = 5.7%. Cost = (0.30 × 1.057 ÷ 4.80) + 0.057 = **12.3%**.

**Bonds.** Interest after tax is $6 × 0.75 = $4.50.

| | Amount | 5% factor | PV | 6% factor | PV |
|---|---|---|---|---|---|
| Price, year 0 | (96.00) | 1.000 | (96.00) | 1.000 | (96.00) |
| Interest, years 1 to 5 | 4.50 | 4.329 | 19.48 | 4.212 | 18.95 |
| Repayment, year 5 | 100.00 | 0.784 | 78.40 | 0.747 | 74.70 |
| | | | **1.88** | | **(2.35)** |

Cost = 5% + [1.88 ÷ (1.88 + 2.35)] × 1% = **5.4%**.

**Preference shares.** 7 ÷ 90 = **7.8%**. The dividend gives no tax saving.

**Loan.** 5.5% × 0.75 = **4.1%**.

| | Market value ($m) | Cost | Value × cost |
|---|---|---|---|
| Equity | 48.0 | 12.3% | 5.90 |
| Bonds (15 × 0.96) | 14.4 | 5.4% | 0.78 |
| Preference shares | 3.6 | 7.8% | 0.28 |
| Loan | 5.0 | 4.1% | 0.21 |
| **Total** | **71.0** | | **7.17** |

Weighted average = 7.17 ÷ 71.0 = **10.1%**.
### b | 3 | Explain when this rate is safe to use for the electric buses.
+1 The business risk of the project is the same as the company's
+1 The way the company is financed does not change
+1 The project is small, or applied: $12m is large next to $71m
@
The rate is right only if:

1. the new buses carry the **same business risk** as the present work. Running buses is what Tamarin does, but electric buses bring new costs and new technology;
2. the **mix of finance** stays about the same after the money is raised;
3. the project is **small** compared with the company. At $12 million against $71 million, it is not very small, so a large new loan would change the cost of equity.
### c | 6 | Discuss whether Tamarin should pay for the buses with a rights issue or with new bonds.
+1 Bonds are cheaper: lower return, tax saving
+1 Bonds raise gearing and the risk to shareholders
+1 Gearing by market value, now about 32%, would rise to about 42%
+1 A rights issue keeps control and lowers gearing, but needs shareholders with cash
+1 Issue costs, time or security for the lender
+1 Clear advice
@
**Bonds.** Debt costs about 5.4% after tax and equity 12.3%, so bonds look cheap. The buses can serve as security. But interest must be paid in bad years too. Debt with preference shares is now 23.0 ÷ 71.0 = 32% of the market value. With $12 million more debt it would be 35.0 ÷ 83.0 = 42%, and shareholders would ask for a higher return.

**A rights issue.** It adds no fixed payments and lowers gearing. Existing shareholders keep control if they take up their rights. It costs more to arrange, takes longer, and raising $12 million means asking for a quarter of the present market value. Some shareholders may not have the cash.

**Advice.** Bus fares give steady cash, so Tamarin can carry some more debt. A mix would be sensible, for example bonds or a lease secured on the buses for part of the cost and a smaller rights issue for the rest. The directors should first check the interest cover and any limits in the present loan agreement.
# w2 | Working capital and currency
## q1 | Corbeau Paper
Corbeau Paper sells $21.9 million a year on credit. Customers take 60 days to pay, and 1.2% of sales are never paid. Corbeau has an overdraft at 8%.

It is thinking of offering a discount of **1.5% to customers who pay in 15 days**. It expects customers with 40% of sales to accept. The others would still take 60 days. Bad debts would fall to 0.9% of sales, and Corbeau would save $30,000 a year in office costs.

Corbeau also uses 40,000 rolls of paper a year at $25 a roll. Each order costs $200 to place, and holding one roll for a year costs $4. The supplier offers a 2% discount on orders of 5,000 rolls or more. Assume a year of 365 days.
### a | 7 | Calculate whether the early payment discount is worth offering.
+1 Receivables now: $3,600,000
+1.5 Receivables after: $2,520,000
+1 Interest saved: $86,400
+1 Bad debts saved: $65,700
+1 Cost of the discount: $131,400
+1.5 Net gain of $50,700 a year, so offer it
@
**Receivables**

- Now: $21.9m × 60 ÷ 365 = $3,600,000
- After: ($21.9m × 40% × 15 ÷ 365) + ($21.9m × 60% × 60 ÷ 365) = $360,000 + $2,160,000 = $2,520,000
- Fall: $1,080,000

| Each year | $ |
|---|---|
| Interest saved (1,080,000 × 8%) | 86,400 |
| Bad debts saved (21.9m × 0.3%) | 65,700 |
| Office costs saved | 30,000 |
| Discount (21.9m × 40% × 1.5%) | (131,400) |
| **Net gain** | **50,700** |

Corbeau should offer the discount.
### b | 6 | Calculate the best order size, and whether Corbeau should take the supplier's discount.
+1.5 Best order size of 2,000 rolls
+1.5 Total cost at that size of $1,008,000
+2 Total cost with orders of 5,000 of $991,600
+1 Take the discount and save $16,400 a year
@
Best order size = √(2 × 200 × 40,000 ÷ 4) = √4,000,000 = **2,000 rolls**.

| Each year ($) | Orders of 2,000 | Orders of 5,000 |
|---|---|---|
| Buying the paper | 1,000,000 | 980,000 |
| Placing orders (20 or 8 × $200) | 4,000 | 1,600 |
| Holding (half the order × $4) | 4,000 | 10,000 |
| **Total** | **1,008,000** | **991,600** |

Taking the discount saves **$16,400** a year, so Corbeau should order 5,000 at a time if it has room to store them.
### c | 7 | Discuss how Corbeau could improve the way it manages customers who buy on credit.
+1.5 Checking customers before giving credit
+1.5 Setting and reviewing limits
+1.5 Prompt invoices, statements and reminders, with a list of debts by age
+1.5 Factoring or insurance, with an advantage and a cost
+1 Balance: a policy that is too strict loses sales
@
**Before the sale.** New customers should give trade and bank references, and Corbeau can buy a report from a credit agency. Each customer then gets a **limit** and written terms. Limits should be reviewed at least once a year, and orders above them stopped until someone senior agrees.

**After the sale.** The invoice should go out the same day as the goods. A list of **debts by age** each week shows who is late. A set routine helps: a reminder a few days before the due date, a call one week after it, a stop on new orders at 30 days late, and legal action last.

**Outside help.** A **factor** could collect the debts and lend up to about 80% of their value at once. This replaces part of the overdraft and saves office work, but the fee may be 1% to 3% of sales, and customers may think Corbeau is short of cash. **Credit insurance** on the largest accounts is another way to limit losses.

**Balance.** The aim is not the lowest receivables. Paper is sold by many firms, and strict terms could send good customers elsewhere. Each change should be compared with the sales it may cost.
## q2 | Halden Imports
Halden Imports is based in a country whose currency is the dollar ($). It must pay a supplier **€2,400,000 in three months**.

| Dollars per €1 | Bank buys € | Bank sells € |
|---|---|---|
| Spot | 1.1020 | 1.1060 |
| Three months forward | 1.1085 | 1.1130 |

| Interest rates a year | Deposit | Borrow |
|---|---|---|
| Dollar | 3.6% | 5.2% |
| Euro | 2.0% | 3.4% |
### a | 7 | Calculate the dollar cost with a forward contract and with a money market hedge, and advise which to use.
+1.5 Forward at 1.1130: $2,671,200
+1.5 Euros to deposit now: €2,388,060, at 0.5% for three months
+1.5 Bought at 1.1060: $2,641,194
+1.5 Borrowed for three months at 1.3%: $2,675,530
+1 Forward is cheaper by about $4,330
@
**Forward contract.** Halden buys euros, so it pays the bank's selling rate: 2,400,000 × 1.1130 = **$2,671,200**.

**Money market**

1. Deposit euros now, so that they grow to €2,400,000. The rate for three months is 2.0% ÷ 4 = 0.5%. Deposit = 2,400,000 ÷ 1.005 = €2,388,060.
2. Buy them today: 2,388,060 × 1.1060 = $2,641,194.
3. Borrow these dollars for three months at 5.2% ÷ 4 = 1.3%: 2,641,194 × 1.013 = **$2,675,530**.

The **forward contract** is cheaper by about $4,330, and it is simpler to arrange. If Halden already has spare dollars, it would lose 0.9% of deposit interest instead of paying 1.3%, and the money market would cost 2,641,194 × 1.009 = $2,664,965. In that case the money market is better.
### b | 5 | Explain transaction risk, translation risk and economic risk, with an example of each for Halden.
+1.5 Transaction risk, with an example
+1.5 Translation risk, with an example
+2 Economic risk, with an example
@
**Transaction risk** is a change in the rate between agreeing a price and paying it. Halden owes €2,400,000. If the euro rises before it pays, the goods cost more dollars.

**Translation risk** appears when foreign assets and debts are turned into dollars for the accounts. If Halden owned a warehouse in Europe, its value in the accounts would move with the rate. No cash moves.

**Economic risk** is the long-term effect of exchange rates on the value of the business. If the euro stays strong for years, all goods from Europe cost Halden more, and a rival that buys in another currency can sell for less. One forward contract cannot fix that.
### c | 4 | Explain what the interest rates suggest about the forward rate, and whether they predict the future spot rate.
+1 Interest rate parity: the currency with the higher rate is weaker in the forward market
+1 Applied: dollar rates are higher, so the euro costs more dollars forward
+1 If not, banks could make a profit without risk
+1 The forward rate is an average guess at best; the actual rate will usually differ
@
**Interest rate parity** says that the currency with the higher interest rate trades at a lower value in the forward market. Dollar interest rates are above euro rates, so a euro should cost more dollars forward than today. It does: 1.1130 against 1.1060. If this were not so, banks could borrow in one currency, lend in the other and lock in a profit without risk.

The forward rate is **not a reliable forecast**. New information about inflation, politics and trade moves the spot rate every day. The forward removes the risk; it does not beat the market.
### d | 4 | Explain how a currency option differs from a forward contract, and when Halden might prefer one.
+1 A right, not a duty, to buy at a set rate
+1 A premium is paid at the start, whether it is used or not
+1 Limits the worst cost but keeps the gain if the euro falls
+1 Useful when the payment itself is not certain, applied to Halden
@
A **forward contract** must be honoured. An **option** gives Halden the right to buy euros at a set rate but no duty to do it. If the euro falls, Halden lets the option go and buys at the lower spot rate. If the euro rises, it uses the option, so the worst cost is known.

For this the bank charges a **premium** at the start, which is lost even if the option is never used.

Halden's payment is certain, so a forward is enough. An option would suit it better if the order might be cancelled, for example while it waits to hear whether it has won a contract to resell the goods.
`;
