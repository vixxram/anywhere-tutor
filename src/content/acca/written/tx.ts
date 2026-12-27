// Taxation (TX-UK), Finance Act 2025, tax year 2025/26: original written questions. Format: see ./parse.ts.
export const TX_WRITTEN = `
# w1 | Income tax and corporation tax
## q1 | Priya
Priya works for Calder Ltd. In the tax year **2025/26**:

- Her salary was £62,000. She paid 5% of it into the company's occupational pension scheme. Tax of £14,000 was taken from her pay.
- She had the use of a new electric car all year, with a list price of £40,000 and no emissions. Calder Ltd paid for the electricity.
- On 6 April 2025 the company lent her £20,000 without interest. She has not repaid any of it. The official rate of interest is 3.75%.
- She lets a house. Rent received was £14,400. She paid £1,900 for repairs, £1,440 to an agent and £5,000 of interest on the mortgage used to buy it.
- She received bank interest of £900 and dividends of £4,500.

Calder Ltd has already used its employment allowance.
### a | 12 | Calculate the income tax that Priya still has to pay for 2025/26.
+1 Salary less the pension payment: £58,900
+1 Car benefit of £1,200, with no benefit for the electricity
+1 Loan benefit of £750
+1.5 Property income of £11,060, with the mortgage interest left out
+1 Personal allowance of £12,570
+1.5 Other income of £59,340 taxed at 20% and 40%: £7,540 and £8,656
+1.5 Savings: £500 at 0%, £400 at 40%: £160
+1.5 Dividends: £500 at 0%, £4,000 at 33.75%: £1,350
+1 Relief for the mortgage interest at 20%: £1,000
+1 Tax still to pay of £2,706
@
| Priya, 2025/26 | Other income (£) | Savings (£) | Dividends (£) |
|---|---|---|---|
| Salary | 62,000 | | |
| Pension payment at 5% | (3,100) | | |
| Car: £40,000 × 3% | 1,200 | | |
| Loan: £20,000 × 3.75% | 750 | | |
| Property income | 11,060 | | |
| Bank interest | | 900 | |
| Dividends | | | 4,500 |
| **Income** | 71,910 | 900 | 4,500 |
| Personal allowance | (12,570) | | |
| **Taxable income** | **59,340** | **900** | **4,500** |

Property income: 14,400 − 1,900 − 1,440 = £11,060. Mortgage interest on a home that is let gives tax relief at 20% instead. Electricity for a company car is not a benefit.

| Tax | £ |
|---|---|
| 37,700 × 20% | 7,540 |
| 21,640 × 40% | 8,656 |
| 500 × 0% (savings nil rate) | 0 |
| 400 × 40% | 160 |
| 500 × 0% (dividend nil rate) | 0 |
| 4,000 × 33.75% | 1,350 |
| | 17,706 |
| Mortgage interest: 5,000 × 20% | (1,000) |
| **Tax due** | 16,706 |
| Taken from her pay | (14,000) |
| **Still to pay** | **2,706** |
### b | 5 | Calculate the national insurance paid by Priya and by Calder Ltd for her employment.
+1.5 Class 1 paid by Priya at 8%: £3,016
+1 Class 1 paid by Priya at 2%: £235
+1.5 Class 1 paid by the company at 15%: £8,550
+1 Class 1A paid by the company: £292
@
National insurance is charged on the salary of £62,000, before the pension payment.

**Priya, class 1**

- (50,270 − 12,570) × 8% = £3,016
- (62,000 − 50,270) × 2% = £235
- Total **£3,251**

**Calder Ltd**

- Class 1: (62,000 − 5,000) × 15% = **£8,550**
- Class 1A on the benefits: (1,200 + 750) × 15% = **£292** (£292.50)
### c | 3 | Advise Priya when she must send her tax return and pay the tax, and what happens if she pays two months late.
+1 Online return and payment by 31 January 2027
+1 Interest from the due date to the day she pays
+1 A penalty of 5% of the tax when it is more than 30 days late: £135
@
Priya must send her return online and pay the £2,706 by **31 January 2027**.

If she pays at the end of March 2027, HMRC charges **interest** from 1 February to the day she pays. As the tax is more than 30 days late, there is also a **penalty of 5%**: £2,706 × 5% = £135.
## q2 | Harbour Ltd
Harbour Ltd is a trading company with no associated companies. In the year to **31 March 2026** it had an operating profit of **£412,000**, after these expenses:

| | £ |
|---|---|
| Depreciation | 38,000 |
| Entertaining customers | 4,200 |
| Staff party for 60 people | 3,000 |
| Gift to a political party | 1,000 |
| Donation to a national charity (qualifying) | 6,000 |
| Legal fees for buying a building | 5,500 |
| Leasing a car with CO2 emissions of 120 g/km | 6,000 |

The pools for capital allowances on 1 April 2025 were £86,000 (main pool) and £22,000 (special rate pool). In the year Harbour Ltd:

- bought new machinery for £240,000 and a second-hand van for £18,000;
- bought a new car for £28,000 with CO2 emissions of 35 g/km, and another for £20,000 with emissions of 110 g/km;
- sold old machinery for £10,000. It had cost £30,000 and was in the main pool.

It also received rent of £12,000, bank interest of £3,000, a dividend of £5,000 from a UK company in which it owns a small holding, and made a chargeable gain of £22,640.
### a | 5 | Calculate the adjusted trading profit before capital allowances.
+0.5 Depreciation added back
+0.5 Customer entertaining added back
+0.5 Staff party allowed, with no change
+0.5 Political gift added back
+1 Charity donation added back, to be deducted later
+1 Legal fees added back, as they are capital
+1 15% of the car lease added back: £900
@
| | £ |
|---|---|
| Operating profit | 412,000 |
| Depreciation | 38,000 |
| Entertaining customers | 4,200 |
| Staff party (allowed) | 0 |
| Political gift | 1,000 |
| Charity donation (deducted from total profits instead) | 6,000 |
| Legal fees (part of the cost of the building) | 5,500 |
| Car lease: 6,000 × 15%, as emissions are over 50 g/km | 900 |
| **Adjusted profit** | **467,600** |
### b | 7 | Calculate the capital allowances for the year.
+1.5 New machinery: 100% allowance, £240,000
+1 Second-hand van: annual investment allowance, £18,000
+1.5 Main pool with the 35 g/km car, less the sale: £104,000
+1 Main pool allowance at 18%: £18,720
+1 Special rate pool with the 110 g/km car: £2,520 at 6%
+1 Total of £279,240
@
| | 100% (£) | Main pool (£) | Special rate (£) | Allowance (£) |
|---|---|---|---|---|
| Opening balance | | 86,000 | 22,000 | |
| New machinery, first year allowance | 240,000 | | | 240,000 |
| Van, annual investment allowance | 18,000 | | | 18,000 |
| Car at 35 g/km | | 28,000 | | |
| Car at 110 g/km | | | 20,000 | |
| Sale | | (10,000) | | |
| | | 104,000 | 42,000 | |
| At 18% and 6% | | (18,720) | (2,520) | 21,240 |
| **Carried forward** | | **85,280** | **39,480** | |
| **Total** | | | | **279,240** |

The new machinery could also have used the annual investment allowance. Cars never can.
### c | 6 | Calculate the corporation tax for the year.
+1 Trading profit of £188,360
+1 Rent, interest and gain included, dividend left out
+1 Charity donation deducted: taxable total profits of £220,000
+1 Augmented profits of £225,000, between the limits
+1 Tax at 25%: £55,000
+1 Marginal relief of £367, so tax of £54,633
@
| | £ |
|---|---|
| Trading profit (467,600 − 279,240) | 188,360 |
| Property income | 12,000 |
| Interest | 3,000 |
| Chargeable gain | 22,640 |
| | 226,000 |
| Charity donation | (6,000) |
| **Taxable total profits** | **220,000** |
| Dividend received | 5,000 |
| **Augmented profits** | **225,000** |

Augmented profits are between £50,000 and £250,000, so marginal relief applies.

- 220,000 × 25% = £55,000
- Less 3/200 × (250,000 − 225,000) × 220,000/225,000 = £367
- **Corporation tax = £54,633**
### d | 2 | State when Harbour Ltd must pay this tax and send its return.
+1 Payment by 1 January 2027
+1 Return by 31 March 2027
@
The tax is due nine months and one day after the end of the period: **1 January 2027**. The company is not large, so there are no instalments. The return is due 12 months after the end of the period, by **31 March 2027**.
# w2 | Gains, inheritance tax and VAT
## q1 | Omar and Margaret
**Omar** sold these assets in 2025/26. His taxable income, after the personal allowance, was £30,000.

- All his shares in Omar Design Ltd, for £320,000. They cost £40,000. He had worked there full time and owned 100% of this trading company for ten years. He has made no gains of this kind before.
- An antique clock for £8,400, which cost £3,000.
- Two acres of a five-acre field, for £60,000. The whole field cost £50,000. The other three acres were worth £90,000.
- Shares in a listed company, at a loss of £6,000.

**Margaret** died on **10 November 2025**. She never married.

- On 12 May 2020 she gave £400,000 to a trust and paid the tax herself. The nil rate band was £325,000.
- On 3 August 2023 she gave £180,000 to her son.
- At her death she owned a house worth £450,000 and other assets worth £300,000. She had debts of £10,000, and her funeral cost £5,000. She left everything to her two children.

She used no annual exemptions before the gift of 2020, and made no other gifts.
### a | 9 | Calculate Omar's capital gains tax for 2025/26, and state when it is due.
+1 Gain on the company: £280,000, with business asset disposal relief
+1.5 Clock: limited to 5/3 × £2,400 = £4,000
+1.5 Field: cost of the part sold is £20,000, gain of £40,000
+1.5 Loss and annual exempt amount set against the gains with the higher rate: £35,000 left
+1 The basic rate band is used by the gain with relief first
+1.5 Tax of £39,200 and £8,400, in total £47,600
+1 Due on 31 January 2027
@
| | Relief at 14% (£) | Other gains (£) |
|---|---|---|
| Omar Design Ltd: 320,000 − 40,000 | 280,000 | |
| Clock (below) | | 4,000 |
| Field (below) | | 40,000 |
| Loss on listed shares | | (6,000) |
| Annual exempt amount | | (3,000) |
| **Taxable gains** | **280,000** | **35,000** |

- **Clock:** the gain is 8,400 − 3,000 = £5,400, but it is limited to 5/3 × (8,400 − 6,000) = £4,000.
- **Field:** cost of the part sold = 50,000 × 60 ÷ (60 + 90) = £20,000. Gain = 60,000 − 20,000 = £40,000.

The loss and the exempt amount go against the gains taxed at the higher rate. The unused basic rate band (37,700 − 30,000 = £7,700) is used first by the gain with relief, so the other gains are all taxed at 24%.

- 280,000 × 14% = £39,200
- 35,000 × 24% = £8,400
- **Total £47,600**, due on **31 January 2027**.
### b | 4 | Calculate the inheritance tax paid by Margaret in her lifetime on the gift to the trust.
+1 Annual exemptions for two years: £6,000
+1 Nil rate band of £325,000
+1 Rate of 25%, as Margaret pays: £17,250
+1 Gross gift of £411,250
@
| | £ |
|---|---|
| Gift to the trust | 400,000 |
| Annual exemptions, 2020/21 and 2019/20 | (6,000) |
| Net gift | 394,000 |
| Nil rate band | (325,000) |
| | 69,000 |
| **Tax at 20/80** | **17,250** |

The gross gift carried forward is 394,000 + 17,250 = **£411,250**.
### c | 7 | Calculate the inheritance tax due because of Margaret's death.
+1.5 Trust gift: £34,500, less 60% taper relief, less tax paid: nothing more to pay
+2 Son's gift after annual exemptions: £174,000, with no nil rate band: £69,600
+1 Estate of £735,000
+1 Residence nil rate band of £175,000
+1.5 Tax on the estate of £224,000, with no nil rate band left
@
**Gift to the trust, May 2020.** It was between five and six years before death.

- (411,250 − 325,000) × 40% = £34,500
- Less taper relief at 60%: £20,700, leaving £13,800
- Less lifetime tax of £17,250: **nothing more is due**, and nothing is refunded.

**Gift to the son, August 2023.** 180,000 − 6,000 (two annual exemptions) = £174,000. The trust gift, made in the seven years before, used all the nil rate band. It was made less than three years before death, so there is no taper relief. 174,000 × 40% = **£69,600**, paid by the son.

**Estate**

| | £ |
|---|---|
| House | 450,000 |
| Other assets | 300,000 |
| Debts and funeral | (15,000) |
| **Chargeable estate** | 735,000 |
| Residence nil rate band (house left to children) | (175,000) |
| Nil rate band, all used by gifts | 0 |
| | 560,000 |
| **Tax at 40%** | **224,000** |
## q2 | Leila
Leila began to trade as a garden designer on **1 July 2025**. All her sales are standard rated for VAT. Her sales, without VAT, were £9,000 a month from July to October 2025 and £14,500 a month from November 2025.

Her taxable trading profit for the nine months to 31 March 2026 was **£64,000**. She has no other income.
### a | 5 | Explain when Leila had to register for VAT.
+1 Test at the end of each month: sales in the last 12 months over £90,000
+1.5 The limit was passed at the end of February 2026: £94,000
+1 Tell HMRC by 30 March 2026
+1 Registered from 1 April 2026
+0.5 The other test: £90,000 expected in the next 30 days alone
@
At the end of each month Leila must add up her taxable sales for the last 12 months, or since she began.

| End of | Total (£) |
|---|---|
| October 2025 | 36,000 |
| November | 50,500 |
| December | 65,000 |
| January 2026 | 79,500 |
| **February** | **94,000** |

The total passed **£90,000** on 28 February 2026. She had 30 days to tell HMRC, until **30 March 2026**, and is registered from **1 April 2026**.

She would also have to register at once if she expected sales of over £90,000 in the next 30 days alone. That never happened.
### b | 7 | In the quarter to 30 June 2026 Leila had, without VAT: standard rated sales of £45,000 and zero-rated plant sales of £6,000; standard rated costs of £13,500, a van for £15,000, a car for £24,000 that she also uses privately, and £600 spent on entertaining UK customers. On 1 April 2026 she still had goods that cost £4,000, bought in January, and in December she had paid an accountant £900. Calculate the VAT she must pay, and state when.
+1 VAT on sales: £9,000, with nothing on zero-rated sales
+1 VAT on costs: £2,700
+1 VAT on the van: £3,000
+0.5 None for the car
+0.5 None for entertaining UK customers
+1 VAT on goods held at registration: £800
+1 VAT on services in the six months before registration: £180
+1 £2,320, by 7 August 2026
@
| | £ | £ |
|---|---|---|
| VAT on sales: 45,000 × 20% | | 9,000 |
| Zero-rated sales | | 0 |
| Costs: 13,500 × 20% | (2,700) | |
| Van: 15,000 × 20% | (3,000) | |
| Car with private use | 0 | |
| Entertaining UK customers | 0 | |
| Goods held on 1 April: 4,000 × 20% | (800) | |
| Accountant: 900 × 20% | (180) | |
| | | (6,680) |
| **VAT to pay** | | **2,320** |

VAT paid before registration can be claimed on goods still held that were bought in the last four years, and on services from the last six months.

The return and the payment are due one month and seven days after the quarter: **7 August 2026**.
### c | 8 | Calculate Leila's income tax and class 4 national insurance for 2025/26, and show what she must pay on 31 January 2027 and 31 July 2027.
+1 Taxable income of £51,430
+2 Income tax: £7,540 and £5,492, in total £13,032
+1.5 Class 4: £2,262 and £275, in total £2,537
+1 Total of £15,569 due on 31 January 2027
+1.5 First payment on account for 2026/27, £7,784, on the same day
+1 Second payment of £7,784 on 31 July 2027
@
| Income tax | £ |
|---|---|
| Profit | 64,000 |
| Personal allowance | (12,570) |
| **Taxable income** | **51,430** |
| 37,700 × 20% | 7,540 |
| 13,730 × 40% | 5,492 |
| **Income tax** | **13,032** |

| Class 4 | £ |
|---|---|
| (50,270 − 12,570) × 6% | 2,262 |
| (64,000 − 50,270) × 2% | 275 |
| **Class 4** | **2,537** |

Total for 2025/26: **£15,569**.

She had no tax to pay for 2024/25, so there were no payments on account during the year.

| Date | What | £ |
|---|---|---|
| 31 January 2027 | Tax for 2025/26 | 15,569 |
| 31 January 2027 | First payment on account for 2026/27 (half) | 7,784 |
| | **Total in January** | **23,353** |
| 31 July 2027 | Second payment on account | **7,784** |

She should put money aside now, because January 2027 brings one and a half years of tax at once.
`;
