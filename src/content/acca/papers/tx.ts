// Taxation, UK variant (TX-UK), Finance Act 2025, tax year 2025/26. Original notes, podcast scripts and questions.
// Rates come from ACCA's Finance Act 2025 article (exams June 2026 to June 2027). Update every figure when the Finance Act changes.
export const TX = `
## a1 | The UK tax system and administration | A
Who collects tax, key dates, payments on account, and penalties.
@notes
- **HMRC** administers tax. Sources: legislation, case law, HMRC guidance (not law).
- **Direct tax:** income tax, NIC, CGT, corporation tax, IHT. **Indirect:** VAT.
- **Avoidance** is legal; **evasion** is illegal. The general anti-abuse rule (GAAR) counters abusive schemes.
- **Self-assessment 2025/26:** paper return 31 October 2026; online return and balancing payment 31 January 2027.
- **Payments on account:** 31 January 2026 and 31 July 2026, each half of last year's income tax and class 4 NIC paid by self-assessment. CGT is not included.
- **Late filing:** £100 at once; then daily £10 after 3 months (up to 90 days); 5% of tax due (minimum £300) at 6 and 12 months.
- **Late balancing payment:** 5% after 30 days, 6 months and 12 months, plus interest.
- **Incorrect return:** careless up to 30%; deliberate up to 70%; deliberate and concealed up to 100% of lost revenue. Disclosure reduces it.
- **Records:** self-employed 5 years after 31 January following the tax year; otherwise 12 months. Companies 6 years after the period.
@talk
A: Tax is full of dates. How do I hold on to them?
B: Start with the big one. The thirty first of January after the tax year. On that day you file online, you pay what you still owe, and you pay the first instalment for the next year.
A: Three things in one day.
B: Yes. Then on the thirty first of July, the second instalment.
A: How large are those instalments?
B: Half each of last year's bill, after deducting tax already taken from your salary. Capital gains tax isn't included. It is paid in full in January.
A: What if my income falls this year?
B: You can claim to reduce the payments. But if you cut them too far, you'll pay interest.
A: And if I'm late with the return?
B: One hundred pounds, even if you owe nothing. It grows after three, six and twelve months.
A: Avoidance or evasion?
B: Avoidance uses the law, such as putting savings in an I S A. Evasion hides something. It's a crime.
A: Suppose I made a mistake by accident.
B: If you took reasonable care, no penalty. Careless, up to thirty percent. Deliberate, up to seventy. Deliberate and hidden, up to one hundred. Tell them before they find it, and it drops a lot.
A: And if a client won't correct an error?
B: Advise them in writing. If they still refuse, stop acting, tell HMRC that you no longer act, and consider a money laundering report. Don't tell HMRC why without permission.
@q
? What is the deadline for filing a 2025/26 self-assessment return ONLINE?
+ 31 January 2027
- 31 October 2026
- 5 April 2027
- 31 July 2027
= 31 October is the paper deadline.
? Tax payable by self-assessment for 2024/25 was £8,000 of income tax and £2,000 of capital gains tax. What is each payment on account for 2025/26?
+ £4,000
- £5,000
- £8,000
- £2,000
= CGT is left out: 8,000 ÷ 2.
? Which is tax evasion?
+ Leaving cash sales out of a tax return
- Saving in an ISA
- Giving an asset to a spouse to use their exempt amount
- Paying into a pension
= Hiding income is illegal. The others are legitimate planning.
? What is the maximum penalty for a CARELESS error in a return?
+ 30% of lost revenue
- 70% of lost revenue
- 100% of lost revenue
- £100
= Deliberate errors attract higher maximums.
? What is the immediate penalty for filing a self-assessment return one day late?
+ £100
- £300
- 5% of the tax due
- Nothing if no tax is due
= It applies even where no tax is owed.
? A sole trader's records for 2025/26 must be kept until when?
+ 31 January 2032
- 31 January 2028
- 5 April 2031
- 31 January 2029
= Five years after the 31 January 2027 filing date.
? Which is an indirect tax?
+ Value added tax
- Income tax
- Corporation tax
- Inheritance tax
= It is collected by businesses and borne by the final consumer.
? A client refuses to correct a material error. What should the accountant finally do?
+ Cease to act and tell HMRC they no longer act
- Correct the return without telling the client
- Keep acting and say nothing
- Tell HMRC full details without considering confidentiality
= Also consider a money laundering report, without tipping off.

## b1 | Income tax computation | B
Personal allowance, bands, savings, dividends and reliefs.
@notes
- **Order:** non-savings, then savings, then dividend income.
- **Personal allowance (PA):** £12,570, reduced by £1 for every £2 of adjusted net income above £100,000; nil at £125,140.
- **Rates (non-savings and savings):** 20% on the first £37,700; 40% to £125,140; 45% above.
- **Dividends:** 8.75%, 33.75%, 39.35%. **Dividend nil rate band:** £500.
- **Savings nil rate band:** £1,000 basic, £500 higher, nil additional rate taxpayers. **Starting rate:** 0% on savings in the first £5,000 of taxable income, if non-savings income leaves room.
- Nil rate bands *use up* the normal bands.
- **Exempt:** ISA income, premium bond prizes, NS&I certificates interest.
- **Gift Aid and personal pension:** extend the basic (and higher) rate band by the *gross* amount (paid × 100/80).
- **Marriage allowance:** transfer £1,260 of PA: saves the spouse £252; neither may be a higher rate taxpayer.
- **Child benefit charge:** 1% of the benefit for each £200 of income over £60,000; full at £80,000.
@talk
A: Give me the skeleton of an income tax computation.
B: List the income in three columns: everything ordinary, then savings, then dividends. Take off the personal allowance, from the ordinary column first. What's left is taxable income.
A: Then the bands.
B: The first thirty seven thousand seven hundred is at twenty percent. Up to one hundred and twenty five thousand one hundred and forty, forty percent. Above that, forty five.
A: Why keep three columns?
B: Because savings and dividends have special treatment. The first slice of savings is taxed at nil: one thousand pounds for a basic rate taxpayer, five hundred for a higher rate one. The first five hundred of dividends is also at nil.
A: Do those nil slices sit on top?
B: No, and that is a favourite trap. They use up the band. They're taxed at zero, but they still take space.
A: What about high earners?
B: Above one hundred thousand, you lose one pound of allowance for every two pounds. So between one hundred thousand and one hundred and twenty five thousand one hundred and forty, the real rate is sixty percent.
A: That's painful. Any way round it?
B: Pay into a pension or give to charity under Gift Aid. Both lower adjusted net income, and both stretch the basic rate band. Remember to gross up. Pay eighty, and it counts as one hundred.
@q
? What is the personal allowance for someone with adjusted net income of £110,000 in 2025/26?
+ £7,570
- £12,570
- £2,570
- £5,000
= 12,570 − (10,000 ÷ 2) = 7,570. The allowance falls by £1 for every £2 of income above £100,000.
? Kim's only income is a salary of £40,000. What is her income tax liability for 2025/26?
+ £5,486
- £8,000
- £10,972
- £5,540
= (40,000 − 12,570) × 20% = 27,430 × 20% = 5,486. Take off the personal allowance first. All the rest is in the basic rate band.
? A higher rate taxpayer receives £800 of bank interest. How much of it is taxed at 40%?
+ £300
- £800
- Nil
- £500
= The savings nil rate band is £500 for higher rate taxpayers.
? Which income is exempt from income tax?
+ Interest from an ISA
- Building society interest
- Dividends from a UK company
- Rent from a flat
= ISA income is tax free.
? Ali pays £4,000 into a personal pension. By how much is his basic rate band extended?
+ £5,000
- £4,000
- £4,800
- £3,200
= Gross up: 4,000 × 100 ÷ 80. The payment is net of 20% tax, so £4,000 is 80% of the gross amount.
? A basic rate taxpayer, with plenty of basic rate band left, receives dividends of £2,500. What is the tax on them?
+ £175.00
- £218.75
- £500.00
- £168.75
= (2,500 − 500) × 8.75% = 175. The first £500 is taxed at 0%. The basic rate for dividends in 2025/26 is 8.75%.
? What is the greatest tax reduction given by the marriage allowance?
+ £252
- £1,260
- £504
- £12,570
= 1,260 × 20% = 252. The transferred allowance is £1,260 and relief is only at the basic rate.
? In what order is income taxed?
+ Non-savings, savings, dividends
- Dividends, savings, non-savings
- Savings, non-savings, dividends
- Any order the taxpayer chooses
= Dividend income is treated as the top slice.

## b2 | Employment income and NIC | B
Salary, benefits in kind, deductions, and national insurance.
@notes
- **Employed or self-employed?** Control, own equipment, financial risk, substitution, integration.
- **Receipts basis:** earlier of payment and entitlement.
- **Company car:** list price × %. Zero emission 3%; 51–54 g/km 16%; 55 g/km 17%, +1% per 5 g/km, maximum 37%. Diesel not meeting RDE2 +4%. Reduce for time not available and employee payments for use. Capital contribution up to £5,000 lowers the list price.
- **Private fuel:** £28,200 × same %. No reduction for part reimbursement.
- **Van:** £4,020, plus fuel £769.
- **Accommodation:** annual value (or rent paid by employer if higher); if cost is over £75,000, extra = (cost − 75,000) × 3.75%. Job-related: exempt.
- **Assets lent:** 20% of value. **Loans:** 3.75% official rate less interest paid; exempt if £10,000 or less.
- **Exempt:** employer pension contributions, one mobile phone, workplace parking, trivial benefits up to £50.
- **Mileage:** 45p for the first 10,000 miles, then 25p.
- **NIC:** class 1 employee 8% on £12,570 to £50,270, 2% above. Employer 15% above £5,000; employment allowance £10,500. Class 1A 15% on benefits.
@talk
A: My boss gives me a car instead of a raise. Free car?
B: Not to the tax office. Take the car's list price, not what the company paid. Multiply by a percentage that depends on its emissions. That amount is added to your income.
A: An electric car?
B: Just three percent for this tax year. That's why so many companies choose them. A car that pollutes can reach thirty seven percent.
A: And if they pay for my private petrol?
B: Another benefit. Twenty eight thousand two hundred times the same percentage. And here's the sting. If you pay back only part of the fuel, the benefit isn't reduced at all. It's all or nothing.
A: What if the car arrives halfway through the year?
B: Then you're taxed for only those months.
A: Which benefits are free of tax?
B: One mobile phone, parking at work, the employer's pension contributions, and small gifts up to fifty pounds.
A: Now national insurance.
B: The employee pays eight percent between twelve thousand five hundred and seventy and fifty thousand two hundred and seventy, then two percent. The employer pays fifteen percent on everything above five thousand.
A: On the car as well?
B: The employer pays class one A on benefits, also fifteen percent. The employee pays no national insurance on the car.
@q
? A new petrol car has a list price of £30,000 and CO2 emissions of 105 g/km. What is the taxable benefit for a full year?
+ £8,100
- £8,400
- £11,100
- £5,100
= (105 − 55) ÷ 5 = 10, so 17 + 10 = 27% × 30,000 = 8,100. Start at 17% for 55 g/km and add 1% for each full 5 g/km above it.
? An electric car with a list price of £40,000 is available all year. What is the benefit for 2025/26?
+ £1,200
- £800
- Nil
- £8,000
= 40,000 × 3%. A zero-emission car is charged at 3% of list price in 2025/26.
? An employee reimburses half the cost of private fuel. What is the effect on the fuel benefit?
+ No reduction
- It is halved
- It is cancelled
- It is reduced by the amount paid
= Only full reimbursement removes the benefit.
? Sam earns £35,000. What employee class 1 NIC is due for the year?
+ £1,794
- £2,800
- £4,500
- £449
= (35,000 − 12,570) × 8% = 1,794.40. Employees pay 8% on earnings between £12,570 and £50,270.
? An employer's only employee is a director paid £25,000 (no employment allowance). What is the employer's class 1 NIC?
+ £3,000
- £3,750
- £1,865
- £2,000
= (25,000 − 5,000) × 15%. Employers pay 15% on earnings above £5,000.
? An employee drives 12,000 business miles in her own car and is paid 30p a mile. What can she claim as a deduction?
+ £1,400
- £1,800
- £5,000
- Nil
= Allowed 10,000 × 45p + 2,000 × 25p = 5,000; received 3,600; difference 1,400.
? Which benefit is exempt?
+ A mobile phone provided by the employer
- A company car with private use
- An interest-free loan of £20,000
- A gym membership paid by the employer
= One mobile phone per employee is exempt.
? Which points to SELF-employment?
+ The worker can send a substitute
- The worker is told how to do the job
- The worker uses the client's equipment
- The worker receives holiday pay
= Substitution and financial risk point to self-employment.

## b3 | Trading income, property and pensions | B
Adjusting profits, capital allowances, losses, partnerships, rent and pensions.
@notes
- **Adjust profit:** add back depreciation, private use, fines, entertaining customers, capital items, general provisions; add trading income not included; deduct capital allowances.
- **Tax year basis:** sole traders are taxed on profits of the tax year itself, apportioning if the year end is not 31 March or 5 April.
- **Capital allowances:** AIA £1,000,000 (not cars); main pool 18%; special rate pool 6%; cars: new zero emission 100%, 1–50 g/km 18%, over 50 g/km 6%. Private-use assets of the owner: separate, claim the business part. Small pool £1,000. No WDA in the final period.
- **Loss relief:** carry forward against the same trade; or against *total income* of the current and/or previous year; opening-year losses back 3 years; terminal loss relief.
- **Partnerships:** share profits after salaries and interest on capital; each partner is taxed alone.
- **Class 4 NIC:** 6% on £12,570 to £50,270, 2% above.
- **Property income:** cash basis if receipts are up to £150,000. Finance costs on residential lets: 20% tax reducer only. Replacement domestic items relief. Rent-a-room £7,500. Furnished holiday lets rules ended 5 April 2025.
- **Pensions:** relief up to the higher of earnings and £3,600; annual allowance £60,000, 3-year carry forward, taper above £260,000.
@talk
A: The accountant's profit isn't the taxman's profit.
B: No. We start with the accounts and repair them. Add back anything not wholly for the trade.
A: Such as?
B: The owner's own salary, private petrol, fines, lunches with customers, and depreciation. Depreciation is replaced by capital allowances, which are the government's version.
A: How do those work?
B: Most equipment gets the annual investment allowance, one hundred percent up to one million. Cars never do. A new electric car gets one hundred percent under its own rule. Other cars go in the eighteen percent pool or the six percent pool, depending on emissions.
A: If the owner also uses the van at weekends?
B: Calculate the full allowance, but claim only the business share. This applies to the owner. If an employee uses it privately, there's no restriction, because the employee pays tax on the benefit.
A: What if the trade makes a loss?
B: You choose. Carry it forward against future profits of the trade. Or set it against total income this year, last year, or both.
A: Any catch?
B: You can't use only part of it to save your personal allowance. All or nothing for that year.
A: And renting out a house?
B: Rent less running costs. But mortgage interest on a home you let isn't a cost. You get a tax credit of twenty percent instead.
@q
? Which item must be ADDED BACK in adjusting trading profit?
+ Entertaining customers
- Staff wages
- Trade subscription
- Staff party costs
= Customer entertaining is never allowed.
? A sole trader buys machinery for £30,000 in the year. How much can be claimed under the AIA?
+ £30,000
- £5,400
- £1,800
- £15,000
= It is fully covered by the £1,000,000 allowance.
? A sole trader buys a petrol car with emissions of 120 g/km for £20,000, used 40% privately. What capital allowance can be claimed for a 12-month period?
+ £720
- £1,200
- £2,160
- £480
= 20,000 × 6% = 1,200 × 60% business = 720. Emissions are above 50 g/km, so the 6% special rate applies. Claim only the business share.
? Self-employed profits are £45,000. What class 4 NIC is due?
+ £1,946
- £2,700
- £2,594
- £649
= (45,000 − 12,570) × 6% = 1,945.80. Class 4 is 6% on profits between £12,570 and £50,270.
? A landlord (individual) pays mortgage interest of £5,000 on a let house. How is relief given?
+ As a tax reduction of £1,000
- As a deduction of £5,000 from rent
- No relief is given
- As a deduction of £1,000 from rent
= 20% × 5,000 as a tax reducer. Individuals cannot deduct this interest from rent. They get a 20% credit against their tax bill.
? A trader makes a loss of £15,000 in 2025/26. Against what can it be set in 2024/25?
+ Total income
- Only trading income
- Only chargeable gains
- Only savings income
= Relief against total income is available for the current and/or previous tax year.
? What is the most that a person with no earnings can pay into a pension with tax relief?
+ £3,600 gross
- £60,000 gross
- £10,000 gross
- Nil
= Relief is limited to the higher of relevant earnings and £3,600.
? A trader draws up accounts to 31 December. Profits: 2025 £24,000; 2026 £36,000. What is the 2025/26 trading income (by months)?
+ £27,000
- £24,000
- £30,000
- £36,000
= 9/12 × 24,000 + 3/12 × 36,000 = 18,000 + 9,000. The tax year has nine months of the first accounts and three months of the next.

## c1 | Capital gains tax for individuals | C
Computing gains, rates, reliefs and shares.
@notes
- **Gain** = proceeds − selling costs − cost − enhancement expenditure.
- **Annual exempt amount:** £3,000. **Rates 2025/26:** 18% in the remaining basic rate band, 24% above. **BADR and investors' relief:** 14%, lifetime limit £1 million each.
- **Losses:** current-year losses must be set off in full; brought-forward losses only down to the exempt amount.
- **Exempt:** cars, cash, wasting chattels, UK government securities, ISAs, main home (PRR).
- **Transfers between spouses** living together: no gain, no loss.
- **Chattels:** cost and proceeds up to £6,000 exempt; proceeds above £6,000: gain limited to 5/3 × (proceeds − 6,000).
- **Part disposal:** cost × A ÷ (A + B).
- **Shares matching:** same day, next 30 days, share pool.
- **Reliefs:** *rollover* (reinvest in business assets from 1 year before to 3 years after); *gift (holdover)* relief; *private residence relief* (last 9 months always counted).
- **Payment:** 31 January after the tax year; UK residential property within 60 days of completion.
@talk
A: I sell my flat, my car and my grandmother's painting. Which ones matter?
B: The car is always exempt. Your home is usually covered by private residence relief. The painting depends on the price.
A: Walk me through a normal gain.
B: Money received, less selling costs, less what you paid, less improvements. That's the gain. Add up all the gains and losses of the year, then take off the exempt amount, three thousand pounds.
A: And the rate?
B: Gains sit on top of income. If there's room left in the basic rate band, eighteen percent. Above it, twenty four.
A: Is there a lower rate for selling a business?
B: Yes, business asset disposal relief. Fourteen percent for this tax year, up to a lifetime limit of one million pounds of gains. You need to have owned the business, or at least five percent of the company and worked there, for two years.
A: I sell my workshop and buy a bigger one.
B: Rollover relief. You can put off the gain, as long as you reinvest between one year before and three years after. If you keep some of the cash, that part is taxed now.
A: And shares bought at different times?
B: Match in order. Same day first, then anything you buy in the next thirty days, then the pool. The thirty day rule stops people selling on Friday and buying back on Monday just to create a loss.
@q
? Jo has a chargeable gain of £23,000 and £12,000 of basic rate band left. The asset is quoted shares. What is the CGT for 2025/26?
+ £4,080
- £4,800
- £3,600
- £5,520
= Taxable 20,000: 12,000 × 18% = 2,160 + 8,000 × 24% = 1,920. Total 4,080. Take off the £3,000 exempt amount, fill the basic rate band at 18%, and tax the rest at 24%.
? Which disposal is exempt from CGT?
+ A vintage car sold at a profit
- A holiday cottage
- Quoted shares worth £50,000
- A painting sold for £20,000
= Cars suitable for private use are exempt.
? A painting bought for £2,000 is sold for £7,200. What is the chargeable gain?
+ £2,000
- £5,200
- £1,200
- Nil
= Lower of 5,200 and 5/3 × (7,200 − 6,000) = 2,000. For items sold for more than £6,000, the gain cannot be above 5/3 of the excess.
? A husband gives his wife shares that cost £5,000 and are worth £9,000. What is his gain?
+ Nil
- £4,000
- £1,000
- £9,000
= Transfers between spouses are at no gain, no loss.
? What is the CGT rate on gains that qualify for business asset disposal relief in 2025/26?
+ 14%
- 10%
- 18%
- 24%
= The rate is 14% from 6 April 2025.
? Within what period must a replacement asset be bought for rollover relief?
+ One year before to three years after the sale
- Three years before to one year after
- Within 30 days
- Within the same tax year
= Both assets must be qualifying business assets.
? Losses brought forward of £10,000. Current-year net gains £8,000. How much loss is used in the year?
+ £5,000
- £8,000
- £10,000
- Nil
= Brought-forward losses reduce gains only to the £3,000 exempt amount.
? When selling shares, which purchases are matched FIRST?
+ Those made on the same day
- Those made in the next 30 days
- The oldest in the pool
- The most recent in the pool
= Then the following 30 days, then the pool.
? When is CGT on the sale of a UK rental flat due?
+ Within 60 days of completion
- 31 January after the tax year only
- 31 July after the tax year
- On exchange of contracts
= A return and payment on account are needed within 60 days.

## d1 | Inheritance tax | D
Lifetime gifts, the death estate, nil rate bands and exemptions.
@notes
- **Nil rate band:** £325,000. **Residence nil rate band:** £175,000 when a home passes to direct descendants (tapered for estates above £2 million). Unused parts pass to a spouse or civil partner.
- **Potentially exempt transfer (PET):** gift to an individual; exempt if the donor lives 7 years.
- **Chargeable lifetime transfer (CLT):** gift into most trusts. Lifetime tax 20% (donee pays) or 25% (donor pays) above the available band.
- **Death:** 40% on gifts within 7 years and on the estate, using the oldest gifts first.
- **Taper relief on the tax:** 3–4 years 20%, 4–5 40%, 5–6 60%, 6–7 80%.
- **Exemptions:** spouse; charity; £250 small gifts per person; £3,000 a year (carry forward 1 year); wedding £5,000 child, £2,500 grandchild, £1,000 other; normal gifts out of income.
- **Value:** loss to the donor's estate (*diminution in value*).
- **Payment:** death estate and gifts: 6 months after the end of the month of death.
@talk
A: Inheritance tax sounds gloomy.
B: It's mostly a story about seven years. If you give something to a person and live for seven more years, it's completely free of this tax. That's a potentially exempt transfer.
A: And if you don't make it?
B: Then the gift is pulled back in. But after three years, the tax on it starts to shrink. Twenty percent off for each extra year.
A: Off the tax, not off the gift?
B: Correct. That's a classic error.
A: What about gifts to a trust?
B: Those are chargeable straight away, at twenty percent above the nil rate band. If the donor dies within seven years, we work it out again at forty percent and take off what was already paid.
A: And the nil rate band?
B: Three hundred and twenty five thousand. There's an extra one hundred and seventy five thousand if you leave your home to your children or grandchildren. A widow or widower can also use whatever their late spouse didn't. So a couple can pass on up to one million.
A: Which gifts are always free?
B: To your spouse, to charity, three thousand a year, small gifts of two hundred and fifty, and wedding gifts up to a limit.
A: One planning tip?
B: Give early, and use the yearly exemption every year. You can carry it forward only one year.
@q
? A gift to a son is made 8 years before death. What is the IHT position?
+ It is exempt
- It is taxed at 40%
- It is taxed at 20%
- It gets 80% taper relief
= A PET is exempt once the donor survives 7 years.
? A donor dies 5 years and 2 months after a PET. What taper relief applies to the tax?
+ 60%
- 40%
- 80%
- 20%
= Between 5 and 6 years: 60% reduction.
? A widow leaves an estate of £900,000, including a home worth £400,000, to her children. Her husband used none of his bands. No lifetime gifts. What IHT is due?
+ Nil
- £230,000
- £100,000
- £360,000
= Bands: 650,000 + 350,000 = 1,000,000, more than the estate.
? A father gives his daughter £8,000 on her marriage. He has made no other gifts this year or last. How much is a PET?
+ Nil
- £3,000
- £5,000
- £8,000
= 5,000 marriage exemption + 3,000 annual exemption cover it.
? Which gift is a chargeable lifetime transfer?
+ £400,000 to a discretionary trust
- £400,000 to a brother
- £400,000 to a wife
- £400,000 to a charity
= Gifts to individuals are PETs; spouse and charity gifts are exempt.
? A donor owns 60 of 100 shares, worth £600,000 as a majority holding. After giving 15 shares, the remaining 45 are worth £300,000. What is the value transferred?
+ £300,000
- £150,000
- £600,000
- £90,000
= The loss to the donor's estate: 600,000 − 300,000.
? What rate of IHT applies to a death estate above the available nil rate bands?
+ 40%
- 20%
- 25%
- 45%
= 20% and 25% are lifetime rates.
? When is IHT due on a PET that becomes chargeable because the donor died on 12 March 2026?
+ 30 September 2026
- 12 September 2026
- 31 January 2027
- 31 March 2026
= Six months after the end of the month of death.

## e1 | Corporation tax | E
Taxable total profits, rates, marginal relief, losses and groups.
@notes
- **Taxable total profits (TTP)** = trading profit + property income + interest + chargeable gains − qualifying charitable donations. *Dividends received are excluded.*
- **Augmented profits** = TTP + dividends from non-group companies.
- **Rates (FY 2025):** 19% up to £50,000; 25% from £250,000; between: 25% less marginal relief = 3/200 × (£250,000 − augmented profits) × TTP ÷ augmented profits.
- Limits are divided by the number of *associated companies* and reduced for short periods.
- **Company differences:** no private-use adjustment, no personal allowance, no exempt amount for gains; indexation to December 2017.
- **Capital allowances:** 100% full expensing on new main pool assets; 50% first year allowance on new special rate assets. Cars excluded.
- **Period over 12 months:** split into 12 months and the rest.
- **Losses:** current year, then 12 months back, against total profits before donations; carry forward against total profits.
- **Groups:** 75% for *group relief* and for capital gains group (assets move at no gain, no loss).
- **Payment:** 9 months and 1 day after the period; *large companies* (profits over £1.5 million) by quarterly instalments. **Return:** 12 months after the period.
@talk
A: How is a company's tax different from a person's?
B: Simpler in some ways. No personal allowance, no separate capital gains tax. Everything goes into one pot called taxable total profits.
A: Everything?
B: Except dividends it receives. Those aren't taxed. But they do count when we decide which rate applies.
A: Give me the rates.
B: Nineteen percent if profits are fifty thousand or less. Twenty five percent if they are two hundred and fifty thousand or more. In between, start at twenty five and subtract marginal relief.
A: And if the company has a sister company?
B: Divide those limits by the number of associated companies. Two companies, so the limits halve. This stops people splitting one business into ten to pay the small rate.
A: Equipment?
B: Companies can write off one hundred percent of new main pool equipment. Cars don't qualify.
A: What about a period of fifteen months?
B: You need two computations. The first twelve months, then the last three. Trading profit is split by time. Capital allowances are calculated for each period.
A: Losses?
B: This year, then back twelve months, against everything. Or carry them forward. In a group of seventy five percent, you can also give them to another member.
A: And the payment date?
B: Nine months and one day after the period ends. Very large companies pay earlier, in instalments. The return itself is due after twelve months.
@q
? A company has TTP of £40,000, no dividends and no associates for the year to 31 March 2026. What is the corporation tax?
+ £7,600
- £10,000
- £8,000
- £9,850
= 40,000 × 19%. Profits up to £50,000 are taxed at the small profits rate of 19%.
? TTP is £150,000 with no dividends and no associated companies. What is the corporation tax for the year to 31 March 2026?
+ £36,000
- £37,500
- £28,500
- £39,000
= 150,000 × 25% = 37,500 less 3/200 × 100,000 = 1,500. Between £50,000 and £250,000, tax at 25% and take off marginal relief of 3/200 of the gap to £250,000.
? How are dividends received from a UK company treated?
+ Not taxed, but included in augmented profits
- Taxed at 25%
- Taxed at 8.75%
- Deducted from trading profit
= They affect only the rate and the instalment test (if not from a group company).
? A company has three associated companies. What is its upper limit for marginal relief?
+ £62,500
- £83,333
- £250,000
- £50,000
= 250,000 ÷ 4 companies in total. Share the £250,000 limit between the company and its three associates.
? A company with a year end of 30 June 2026 is not large. When is corporation tax due?
+ 1 April 2027
- 30 June 2027
- 31 January 2027
- 31 March 2027
= Nine months and one day after the period end.
? What shareholding is needed for group relief of trading losses?
+ At least 75%
- More than 50%
- At least 25%
- 100%
= The 75% test applies to group relief and to gains groups.
? A company car has 30% private use by a director. How are the capital allowances affected?
+ No restriction
- Restricted to 70%
- Not available
- Restricted to 30%
= The company claims in full; the director is taxed on the benefit.
? A company has a 15-month accounting period. How is it taxed?
+ As a 12-month period and a 3-month period
- As one 15-month period
- As a 3-month period and then a 12-month period
- As two periods of 7.5 months
= A corporation tax accounting period cannot be longer than 12 months.
? Which cost receives 100% full expensing for a company?
+ New manufacturing machinery
- A second-hand petrol car
- A freehold office
- Goodwill
= It covers new, main pool plant and machinery, not cars.

## f1 | Value added tax | F
Registration, rates, recovery, returns and special schemes.
@notes
- **Rates:** standard 20%, reduced 5%, zero 0%; *exempt* supplies are outside recovery.
- **Zero-rated** (most food, books, children's clothes): input VAT recoverable. **Exempt** (insurance, finance, education, health): not recoverable.
- **Compulsory registration:** taxable supplies over £90,000 in the last 12 months (tell HMRC within 30 days of the month end; registered from the end of the next month); or expected in the next *30 days alone* (registered from the start of the 30 days). **Deregister:** below £88,000.
- **Voluntary registration:** recover input VAT, but more administration and higher prices for the public.
- **Pre-registration input VAT:** goods still held, 4 years; services, 6 months.
- **Irrecoverable input VAT:** UK customer entertaining; cars with private use.
- **Tax point:** basic is delivery; earlier if invoiced or paid before; invoice within 14 days replaces it.
- **Impairment relief:** debt over 6 months old from the due date and written off.
- **Returns:** quarterly online, one month and seven days after the period.
- **Schemes:** *cash accounting* and *annual accounting* (turnover up to £1.35 million); *flat rate* (up to £150,000).
@talk
A: When must a business register for value added tax?
B: Two tests. Look back: at the end of each month, add the taxable sales of the last twelve months. Over ninety thousand, register. Look forward: if you expect more than ninety thousand in the next thirty days alone, register at once.
A: Do exempt sales count?
B: No. Only taxable ones. But zero-rated sales are taxable, at nought percent, so they do count.
A: That difference between zero-rated and exempt matters.
B: A lot. A bookshop sells books at zero percent but gets back the tax on its shelves and its rent. An insurance broker is exempt. No tax charged, but none recovered.
A: Which tax can I never get back?
B: Entertaining UK customers, and buying a car that anyone uses privately.
A: Should a small business register if it doesn't have to?
B: If its customers are registered businesses, probably yes. They recover the tax, and you recover yours. If you sell to the public, your prices rise by twenty percent, so think twice.
A: What if a customer never pays, but I already paid the tax?
B: Claim it back once the debt is six months overdue and written off.
A: Anything to help with cash flow?
B: Cash accounting. You pay the tax only when your customers pay you. It gives bad debt relief automatically.
@q
? What is the VAT registration threshold for taxable supplies?
+ £90,000 in the last 12 months
- £88,000 in the last 12 months
- £85,000 in the tax year
- £150,000 in the last 12 months
= £88,000 is the deregistration limit.
? Which supplier can recover input VAT although it charges no VAT to customers?
+ A seller of zero-rated children's clothes
- An exempt insurance broker
- An unregistered plumber
- A private individual
= Zero-rated supplies are taxable, so input VAT is recoverable.
? Input VAT on which cost is irrecoverable?
+ Entertaining UK customers
- Office stationery
- A delivery van
- Accountancy fees
= A car with private use is the other main example.
? Which types of supply count towards the registration threshold?
+ Standard, reduced and zero-rated
- Standard-rated only
- All supplies including exempt
- Exempt only
= Taxable supplies include those at zero percent.
? Goods are delivered on 10 May, an invoice is issued on 18 May and payment is made on 30 June. What is the tax point?
+ 18 May
- 10 May
- 30 June
- 31 May
= An invoice issued within 14 days of delivery replaces the basic tax point.
? What is an advantage of the cash accounting scheme?
+ VAT is paid only when customers pay
- No VAT returns are needed
- Input VAT is recovered on receipt of invoices
- VAT is charged at a lower rate
= It also gives automatic relief for bad debts.
? When is a VAT return for the quarter to 31 March due?
+ 7 May
- 30 April
- 31 March
- 30 June
= One month and seven days after the period end.
? For how long before registration can VAT on SERVICES be recovered?
+ 6 months
- 4 years
- 12 months
- 30 days
= Four years applies to goods still held at registration.
`;
