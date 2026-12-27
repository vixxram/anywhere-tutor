// Financial Reporting (FR): original written questions. Format: see ./parse.ts.
export const FR_WRITTEN = `
# w1 | Group accounts and analysis
## q1 | Pavilion and Sable
On **1 July 20X6**, Pavilion bought 75% of the ordinary shares of Sable. Both companies have a year end of 31 December. Their statements of financial position at **31 December 20X6** are:

| $000 | Pavilion | Sable |
|---|---|---|
| Property, plant and equipment | 85,000 | 52,000 |
| Investment in Sable | 42,000 | – |
| Inventories | 18,000 | 9,400 |
| Receivables | 14,000 | 7,600 |
| Cash | 3,000 | 1,200 |
| **Total assets** | **162,000** | **70,200** |
| Ordinary shares of $1 | 60,000 | 20,000 |
| Share premium | 40,000 | – |
| Retained earnings | 38,000 | 37,600 |
| Loan notes | 10,000 | 5,000 |
| Payables | 14,000 | 7,600 |
| **Total equity and liabilities** | **162,000** | **70,200** |

1. Pavilion paid by issuing two of its own shares for every three shares in Sable, when its share price was $4.20. It has recorded this. It must also pay **$11 million in cash on 1 July 20X7**, which it has not recorded. Its cost of capital is 10% a year. The present value on 1 July 20X6 is $10 million.
2. Sable's profit for the year was $9.6 million, earned evenly. It paid no dividends.
3. At acquisition, a machine of Sable was worth $3.2 million more than its carrying amount. It had four years left.
4. The non-controlling interest is measured at fair value, which was $14 million at acquisition.
5. After the acquisition Pavilion sold goods to Sable for $6 million, at cost plus 25%. Half were still in Sable's inventories at the year end. Sable owed Pavilion $1.5 million, and both had recorded this.
6. At 31 December 20X6 goodwill had lost 20% of its value.
### a | 6 | Calculate the goodwill at 31 December 20X6.
+1 Shares: 10 million at $4.20 = $42 million
+1 Deferred cash at present value: $10 million
+0.5 Non-controlling interest at $14 million
+2 Net assets at acquisition: $56 million, with retained earnings of $32.8 million
+0.5 Goodwill at acquisition of $10 million
+1 Impairment of $2 million, leaving $8 million
@
| | $000 |
|---|---|
| Shares: 20,000 × 75% × 2/3 = 10,000 × $4.20 | 42,000 |
| Deferred cash: 11,000 ÷ 1.10 | 10,000 |
| Non-controlling interest at fair value | 14,000 |
| | 66,000 |
| Net assets at acquisition (below) | (56,000) |
| **Goodwill at acquisition** | **10,000** |
| Impairment at 20% | (2,000) |
| **Goodwill at 31 December 20X6** | **8,000** |

Net assets at acquisition: shares 20,000 + retained earnings 32,800 (37,600 − 9,600 × 6/12) + machine 3,200 = **56,000**.
### b | 14 | Prepare the consolidated statement of financial position of the Pavilion group at 31 December 20X6.
+1.5 Property, plant and equipment of $139.8 million, with extra depreciation of $0.4 million
+0.5 Goodwill brought in from the calculation above
+1.5 Inventories of $26.8 million, after unrealised profit of $0.6 million
+1 Receivables of $20.1 million, after the balance inside the group
+0.5 Cash of $4.2 million
+1 Share capital and premium of Pavilion only
+3.5 Retained earnings of $38.7 million
+2 Non-controlling interest of $14.6 million
+0.5 Loan notes of $15 million
+1 Payables of $20.1 million, after the balance inside the group
+1.5 Deferred cash of $10.5 million, with six months of interest
@
| Pavilion group, 31 December 20X6 | $000 |
|---|---|
| Property, plant and equipment (85,000 + 52,000 + 3,200 − 400) | 139,800 |
| Goodwill | 8,000 |
| Inventories (18,000 + 9,400 − 600) | 26,800 |
| Receivables (14,000 + 7,600 − 1,500) | 20,100 |
| Cash (3,000 + 1,200) | 4,200 |
| **Total assets** | **198,900** |
| Ordinary shares | 60,000 |
| Share premium | 40,000 |
| Retained earnings | 38,700 |
| Non-controlling interest | 14,600 |
| **Total equity** | **153,300** |
| Loan notes (10,000 + 5,000) | 15,000 |
| Payables (14,000 + 7,600 − 1,500) | 20,100 |
| Deferred cash (10,000 + 500) | 10,500 |
| **Total equity and liabilities** | **198,900** |

**Workings ($000)**

- Extra depreciation: 3,200 ÷ 4 × 6/12 = 400.
- Unrealised profit: 6,000 × ½ × 25/125 = 600. Pavilion was the seller, so its own profit falls.
- Interest on the deferred cash: 10,000 × 10% × 6/12 = 500.
- Sable after acquisition: profit 4,800 − extra depreciation 400 − goodwill impairment 2,000 = 2,400.
- Retained earnings: 38,000 − 500 − 600 + (75% × 2,400) = 38,700.
- Non-controlling interest: 14,000 + (25% × 2,400) = 14,600.
## q2 | Marlow Stores
Marlow Stores sells furniture. During 20X6 it opened six new shops, paid for with a loan, and cut its prices to win customers.

| $000 | 20X6 | 20X5 |
|---|---|---|
| Revenue | 60,000 | 48,000 |
| Cost of sales | (42,000) | (31,200) |
| Operating expenses | (12,600) | (9,600) |
| **Profit from operations** | **5,400** | **7,200** |
| Finance costs | (1,500) | (600) |
| Tax | (975) | (1,650) |
| **Profit for the year** | **2,925** | **4,950** |

| $000 | 20X6 | 20X5 |
|---|---|---|
| Property, plant and equipment | 43,000 | 30,000 |
| Inventories | 7,000 | 4,000 |
| Receivables | 6,000 | 3,000 |
| Cash | – | 2,000 |
| **Total assets** | **56,000** | **39,000** |
| Equity | 25,500 | 24,000 |
| Loan | 20,000 | 10,000 |
| Overdraft | 2,000 | – |
| Trade payables | 8,500 | 5,000 |
| **Total** | **56,000** | **39,000** |
### a | 6 | Calculate for both years: gross margin, operating margin, return on capital employed, current ratio, inventory days, and gearing (loan as a share of loan and equity).
+1 Gross margin: 30% and 35%
+1 Operating margin: 9% and 15%
+1 Return on capital employed: 11.9% and 21.2%
+1 Current ratio: 1.24 and 1.80
+1 Inventory days: 61 and 47
+1 Gearing: 44.0% and 29.4%
@
| | 20X6 | 20X5 |
|---|---|---|
| Gross margin | 18,000 ÷ 60,000 = **30%** | 16,800 ÷ 48,000 = **35%** |
| Operating margin | 5,400 ÷ 60,000 = **9%** | 7,200 ÷ 48,000 = **15%** |
| Return on capital employed | 5,400 ÷ 45,500 = **11.9%** | 7,200 ÷ 34,000 = **21.2%** |
| Current ratio | 13,000 ÷ 10,500 = **1.24** | 9,000 ÷ 5,000 = **1.80** |
| Inventory days | 7,000 ÷ 42,000 × 365 = **61** | 4,000 ÷ 31,200 × 365 = **47** |
| Gearing | 20,000 ÷ 45,500 = **44.0%** | 10,000 ÷ 34,000 = **29.4%** |
### b | 11 | Comment on Marlow's performance and position, using your ratios and the information given.
+1 Revenue rose by 25%, linked to new shops and lower prices
+1.5 Gross margin fell: price cuts, and perhaps new suppliers or stock sold cheaply
+1.5 Operating expenses rose with sales, at 21% against 20% of revenue, with opening costs
+1.5 Return on capital fell: lower margin, and shops open for only part of the year
+1.5 Liquidity is weaker: cash gone, overdraft, slower inventories
+1 Receivables days rose from 23 to 37, so credit may be used to win sales
+1 Suppliers wait longer: 74 days against 58
+1.5 Gearing and interest cover (3.6 times against 12) show more risk
+1 Conclusion: some effects may pass as the new shops grow
@
**Performance.** Revenue rose by 25%, helped by the new shops and lower prices. It cost a lot. Gross margin fell from 35% to 30%, which fits the price cuts. Operating expenses rose from 20% to 21% of revenue. Some of this is probably the one-time cost of opening shops, such as staff training and advertising. Profit from operations fell by a quarter.

Return on capital employed almost halved, from 21.2% to 11.9%. Most of that is the lower margin. Sales per dollar of capital also slipped, from 1.41 to 1.32. The new shops are in the closing assets in full, but may have earned revenue for only a few months, so the 20X6 figure looks worse than a full year would.

**Liquidity.** Cash of $2 million has become an overdraft of the same size. Inventories take two weeks longer to sell, which may be stock to fill the new shops, or furniture that is not selling. Receivables rose from 23 to 37 days, so Marlow may be offering easier credit to win sales. It is paying suppliers more slowly, at 74 days against 58, and they may start to refuse credit.

**Gearing.** The loan doubled, and gearing rose from 29.4% to 44.0%. Profit covers interest 3.6 times, against 12 times. If margins fall again, lenders will be worried.

**Conclusion.** Marlow has grown faster than its cash allows. If the new shops settle and prices recover, 20X7 may look much better. The directors need to control inventories and credit now.
### c | 3 | Explain three reasons why these ratios may mislead a reader.
+1 First reason
+1 Second reason
+1 Third reason
@
1. **Timing.** Year-end balances may not be typical. Shops opened late in the year add assets but little revenue.
2. **Accounting choices.** A change in how assets are valued or depreciated changes profit and capital employed, with no change in the business.
3. **No comparison.** The ratios cover one company. Without figures for other furniture shops, we cannot say whether a 30% margin is weak or normal.
# w2 | Standards in practice and cash flows
## q1 | Torvane
Torvane's draft profit before tax for the year to **31 March 20X7** is **$8,400,000**. The accountant is unsure about these matters:

1. On 1 January 20X7 Torvane sold a machine together with two years of servicing for $1,200,000 and recorded it all as revenue. Sold alone, the machine costs $1,050,000 and the servicing $350,000.
2. On 1 April 20X6 Torvane began a four-year lease of vehicles. It pays $500,000 a year **in advance** and has charged the first payment as an expense. The interest rate in the lease is 8%. The present value of $1 a year for three years at 8% is 2.577.
3. A division, tested as one cash-generating unit, has goodwill of $300,000, plant of $1,900,000 and a licence of $400,000. Its recoverable amount is $2,000,000.
4. A customer is suing Torvane for $450,000. The lawyers say Torvane will probably lose. They also say it will probably recover $60,000 from a supplier.
5. Torvane borrowed $5,000,000 at 7.2% on 1 April 20X6 to build a warehouse. Building began on 1 June 20X6 and was still going on at the year end. Work stopped for the whole of October because of a strike. All the interest has been charged as an expense.
### a | 4 | Explain how to treat the sale of the machine with servicing, and calculate the change in profit.
+1 Two separate promises, or performance obligations
+1 Price shared by stand-alone prices: machine $900,000, servicing $300,000
+1 Servicing recognised over 24 months: $37,500 this year
+1 Revenue and profit fall by $262,500, shown as a contract liability
@
Under **IFRS 15** the contract has two performance obligations: the machine, delivered on 1 January, and the servicing, given over two years. The price is shared by stand-alone selling prices.

- Machine: 1,200,000 × 1,050 ÷ 1,400 = $900,000, recognised now.
- Servicing: 1,200,000 × 350 ÷ 1,400 = $300,000, of which 3/24 = $37,500 is recognised this year.

The rest, **$262,500**, is taken out of revenue and shown as a contract liability.
### b | 5 | Explain how to treat the lease, and calculate the amounts for the year.
+1 Lease liability of $1,288,500 at the start, after the first payment
+1 Right-of-use asset of $1,788,500
+1 Depreciation of $447,125
+1 Interest of $103,080
+1 Closing liability of $1,391,580, and a net fall in profit of $50,205
@
Under **IFRS 16** Torvane records a right-of-use asset and a lease liability.

- Liability on 1 April 20X6, after the first payment: 500,000 × 2.577 = **$1,288,500**.
- Asset: 1,288,500 + 500,000 = **$1,788,500**, depreciated over four years: $447,125 a year.
- Interest: 1,288,500 × 8% = **$103,080**.
- Liability at the year end: $1,391,580. The $500,000 due on 1 April 20X7 is current and $891,580 is non-current.

Effect on profit: +500,000 (expense removed) − 447,125 − 103,080 = **−$50,205**.
### c | 4 | Calculate the impairment loss of the division and show how it is shared.
+1 Carrying amount of $2,600,000 and loss of $600,000
+1 Goodwill first: $300,000
+2 The rest in proportion: plant $247,826 and licence $52,174
@
Carrying amount = 300,000 + 1,900,000 + 400,000 = $2,600,000. Loss = 2,600,000 − 2,000,000 = **$600,000**, charged to profit.

Under **IAS 36** goodwill is written off first, $300,000. The other $300,000 is shared by carrying amount:

- Plant: 300,000 × 1,900 ÷ 2,300 = $247,826
- Licence: 300,000 × 400 ÷ 2,300 = $52,174
### d | 5 | Explain how to treat the court case and the interest on the loan, and calculate the changes in profit.
+1 A provision of $450,000: a present duty, probable payment, reliable estimate
+1 The $60,000 is only probable, so it is disclosed and not recognised
+1 Interest is capitalised while the warehouse is being built
+1 Nine months: from June to March without October
+1 $270,000 moved from expense to the warehouse
@
**Court case (IAS 37).** Torvane has a present obligation from a past event, will probably pay and has an estimate, so it makes a **provision of $450,000**. The claim against the supplier is a contingent asset. It can be recognised only when it is virtually certain, so the $60,000 is **disclosed in the notes**.

**Interest (IAS 23).** Interest on a loan taken to build a warehouse is part of the cost of the warehouse while work is going on. That runs from 1 June 20X6 to 31 March 20X7, which is ten months, less October, when work stopped. 5,000,000 × 7.2% × 9/12 = **$270,000** is added to the asset and taken out of expenses.
### e | 2 | Calculate the corrected profit before tax.
+2 $7,307,295, or the right total of your own figures
@
| | $ |
|---|---|
| Draft profit | 8,400,000 |
| Revenue moved to later years | (262,500) |
| Lease | (50,205) |
| Impairment | (600,000) |
| Provision | (450,000) |
| Interest capitalised | 270,000 |
| **Corrected profit before tax** | **7,307,295** |
## q2 | Brindle Glass
These figures are for Brindle Glass for the year to 30 June 20X7, in $000.

- Profit before tax was 6,200, after finance costs of 800, depreciation of 2,900 and a loss of 150 on the sale of plant. The tax charge was 1,500.
- Interest paid was 760.
- The plant sold had a carrying amount of 650.
- Property was revalued upwards by 1,000 during the year, and new leases added 1,200 to property, plant and equipment.
- Shares were issued for 2,000 in cash. Loans of 1,500 were repaid. Payments of lease principal were 700. Dividends paid were 1,340.

| $000 | 30 June 20X7 | 30 June 20X6 |
|---|---|---|
| Property, plant and equipment | 26,450 | 21,000 |
| Inventories | 5,100 | 4,400 |
| Receivables | 3,900 | 4,300 |
| Cash | 500 | 900 |
| Trade payables | 2,650 | 3,000 |
| Current tax payable | 1,250 | 1,100 |
| Deferred tax (all charged to profit) | 1,050 | 900 |
### a | 12 | Prepare the statement of cash flows with the indirect method.
+2 Profit before tax with finance costs, depreciation and the loss added back
+1.5 Changes in inventories, receivables and payables
+0.5 Cash generated from operations of 9,400
+0.5 Interest paid of 760
+2 Tax paid of 1,200
+2.5 Purchase of property, plant and equipment of 6,800
+1 Sale proceeds of 500
+1 Financing flows: shares, loans, leases and dividends
+1 Net fall in cash of 400, agreed to opening and closing cash
@
| Brindle Glass, year to 30 June 20X7 | $000 | $000 |
|---|---|---|
| Profit before tax | 6,200 | |
| Finance costs | 800 | |
| Depreciation | 2,900 | |
| Loss on sale of plant | 150 | |
| Increase in inventories | (700) | |
| Decrease in receivables | 400 | |
| Decrease in payables | (350) | |
| **Cash generated from operations** | 9,400 | |
| Interest paid | (760) | |
| Tax paid | (1,200) | |
| **Net cash from operating activities** | | **7,440** |
| Purchase of property, plant and equipment | (6,800) | |
| Sale of plant | 500 | |
| **Net cash used in investing activities** | | **(6,300)** |
| Shares issued | 2,000 | |
| Loans repaid | (1,500) | |
| Lease principal paid | (700) | |
| Dividends paid | (1,340) | |
| **Net cash used in financing activities** | | **(1,540)** |
| **Net fall in cash** | | **(400)** |
| Cash at the start | | 900 |
| **Cash at the end** | | **500** |

**Workings ($000)**

- Tax paid: opening 1,100 + 900, plus the charge 1,500, less closing 1,250 + 1,050 = 1,200.
- Sale proceeds: 650 − 150 = 500.
- Purchases: 26,450 − 21,000 + 2,900 depreciation + 650 sold − 1,000 revaluation − 1,200 new leases = 6,800.
### b | 5 | Comment on what the statement of cash flows shows about Brindle Glass.
+1 Strong operating cash, above profit
+1 It pays interest, tax and most of the investment
+1 Purchases are more than twice the depreciation, a sign of growth
+1 Debt repaid with money from shares, which lowers risk
+1 Low closing cash, slower inventories, or the dividend
@
Operations brought in $9.4 million, well above profit before tax. After interest and tax, $7.4 million was left, which **paid for all the new plant**. That is healthy.

Purchases of $6.8 million are more than twice the year's depreciation, so Brindle is **growing**, not only replacing old plant. The effect on profit may come later.

It issued shares and repaid loans, so it relies **less on debt**. The dividend of $1.34 million was not fully covered by the year's cash after investment.

Cash is down to $500,000, which is low next to payables of $2.65 million. Inventories rose while suppliers were paid faster. The directors should watch these two before the next large purchase.
### c | 3 | Explain why a profitable company can run out of cash.
+1 Profit includes sales not yet paid for and leaves out purchases of assets
+1 Growth ties up cash in inventories and receivables
+1 Loan repayments, dividends or tax use cash but are not expenses
@
Profit and cash are measured in different ways. A sale counts as profit **when it is made**, although the customer may pay months later.

**Growth** takes cash first: the company buys stock and machines, and waits for customers to pay.

Some payments **never touch profit**: buying plant, repaying a loan, paying a dividend. A company can report a profit every year and still be unable to pay its staff.
`;
