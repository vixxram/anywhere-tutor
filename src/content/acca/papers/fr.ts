// Financial Reporting (FR). Original notes, podcast scripts and questions. Format: see ../parse.ts.
export const FR = `
## a1 | Framework, regulation and presentation | A
The conceptual framework, measurement, and the new look of IFRS 18.
@notes
- **Qualities:** fundamental (relevance, faithful representation); enhancing (comparability, verifiability, timeliness, understandability).
- **Recognition:** meets an element's definition, and gives relevant information and a faithful representation. **Derecognition:** control lost or obligation ended.
- **Measurement:** historical cost, current cost, value in use or fulfilment value, fair value.
- **Fair value (IFRS 13):** price to sell an asset in an orderly transaction between market participants. Level 1 quoted prices; level 2 other observable inputs; level 3 unobservable.
- **IFRS 18** (replaces IAS 1): profit or loss in five categories: *operating, investing, financing, income taxes, discontinued operations*. New required subtotals: **operating profit** and **profit before financing and income taxes**. *Management-defined performance measures* are explained in a note.
- **IAS 7 change:** the indirect method starts from operating profit; interest paid is normally financing; interest and dividends received are normally investing.
- **Standard setting:** discussion paper, exposure draft, standard.
@talk
A: Why do we need a conceptual framework if we have standards?
B: The standards are the laws. The framework is the constitution. It helps the board write standards that agree with each other, and it helps you when no standard fits.
A: What's the big change students must know?
B: I F R S eighteen. It changes how the profit statement looks. Income and expenses are sorted into categories: operating, investing, financing, tax and discontinued.
A: Like the cash flow statement?
B: The names are similar, but the definitions are not the same. Operating is the default. If an item fits nowhere else, it's operating.
A: And there are new subtotals.
B: Two that every company must show. Operating profit, and profit before financing and income taxes. So at last you can compare operating profit across companies.
A: Companies love inventing their own profit figures.
B: Adjusted this, underlying that. Now, if management uses its own measure in public, it must explain it in a note and reconcile it to the official figures.
A: Let's go back to measurement. Fair value?
B: It's an exit price. What would you get if you sold it today, in an orderly market? Not what you paid, and not a panic sale.
A: And the three levels?
B: Level one is a price you can look up. Level three is mostly your own estimate. The lower the level number, the more reliable it is.
@q
? Which subtotals does IFRS 18 require in the statement of profit or loss?
+ Operating profit, and profit before financing and income taxes
- Gross profit and EBITDA
- Adjusted profit and net profit
- Trading profit and underlying profit
= These are new, defined subtotals alongside profit or loss.
? Under IFRS 18, into which category does income or expense fall if it fits no other category?
+ Operating
- Investing
- Financing
- Discontinued operations
= Operating is the default (residual) category.
? A quoted share price in an active market is which level of the fair value hierarchy?
+ Level 1
- Level 2
- Level 3
- It is not in the hierarchy
= Unadjusted quoted prices for identical items are level 1.
? What is a management-defined performance measure?
+ A subtotal of income and expenses used in public communications that management explains in a note
- Any ratio in the financial statements
- A subtotal required by IFRS 18
- A budget target
= It must be reconciled to an IFRS subtotal.
? When is an item recognised under the Conceptual Framework?
+ When it meets the definition of an element and recognition gives useful information
- When cash is received
- When it can be sold
- When the auditor approves
= Useful means relevant and faithfully represented.
? What is fair value under IFRS 13?
+ The price to sell an asset in an orderly transaction between market participants
- The original purchase price
- The amount in a forced sale
- The present value of use to the owner
= It is a market-based exit price.
? Which body approves and issues IFRS Accounting Standards?
+ IASB
- IFRS Interpretations Committee
- IFRS Advisory Council
- IOSCO
= The IASB is responsible for all technical matters.
? Faithful representation means information is complete, free from error and...
+ neutral
- prudent
- timely
- comparable
= Neutral means without bias.

## b1 | Property, borrowing costs, grants and investment property | B
IAS 16, 23, 20 and 40, and assets held for sale.
@notes
- **IAS 16 cost:** price, import duty, delivery, site preparation, testing, dismantling provision. Not training, administration or wasted costs.
- **Components** with different lives are depreciated separately. **Change of life or residual value:** adjust from now on (estimate).
- **Revaluation:** whole class, regularly. Gain to OCI (unless reversing a past loss in profit). Loss: first against the surplus for that asset, then profit or loss.
- **IAS 23:** capitalise borrowing costs on a *qualifying asset* from when expenditure, borrowing and work have started until ready; suspend in long breaks. General borrowings: weighted average rate. Deduct income from temporary investment.
- **IAS 20 grants:** recognise when conditions will be met and grant received. Asset grants: *deferred income* or *deduct from cost*. Income grants: match with costs.
- **IAS 40 investment property:** held for rent or capital growth. *Cost model* or *fair value model* (gains to **profit or loss**, no depreciation).
- **IFRS 5 held for sale:** lower of carrying amount and fair value less costs to sell; no depreciation; sale highly probable within a year. **Discontinued operation:** separate major line; one figure in profit or loss.
@talk
A: Two buildings, identical. One is our head office. The other we rent out. Same accounting?
B: Not at all. The office is property, plant and equipment. Depreciate it, and if you revalue it, the gain goes to other comprehensive income.
A: And the rented one?
B: That's investment property. Under the fair value model, there's no depreciation, and every change in value goes straight to profit or loss.
A: So the word to look for is "why do we hold it?"
B: Exactly.
A: We borrow money to build a factory. Where does the interest go?
B: Into the cost of the factory, but only while it's being built. Work must have started, and if building stops for months because of a strike, stop capitalising. When the factory is ready, stop, even if you haven't moved in.
A: The government gives us a grant for a machine.
B: Spread it over the machine's life. Either as deferred income, or by lowering the cost of the machine. Don't take it all as income on day one.
A: And if we decide to sell a machine?
B: If a sale is highly probable within a year, call it held for sale. Stop depreciation. Value it at the lower of carrying amount and what you'd get after selling costs. And show it separately.
A: Lower of two again.
B: Accounting likes caution.
@q
? How is a gain in fair value on an investment property (fair value model) treated?
+ In profit or loss
- In other comprehensive income
- Directly in retained earnings
- Not recognised
= This differs from revaluation of owner-occupied property.
? A company borrows $10m at 6% on 1 April to build a factory, work starts that day and finishes on 31 December. What borrowing cost is capitalised?
+ $450,000
- $600,000
- $400,000
- $150,000
= 10m × 6% × 9/12. Capitalise only for the nine months when the loan, spending and work were all in place.
? An asset with a revaluation surplus of $20,000 falls in value by $32,000. How is the fall treated?
+ $20,000 in OCI, $12,000 in profit or loss
- $32,000 in profit or loss
- $32,000 in OCI
- $12,000 in OCI, $20,000 in profit or loss
= Use the asset's own surplus first.
? A machine costs $100,000 (10-year life) and attracts a grant of $30,000. Using deferred income, what is released to profit or loss each year?
+ $3,000
- $30,000
- $10,000
- $7,000
= 30,000 ÷ 10. Release the grant over the life of the asset, so that it matches depreciation.
? How is an asset held for sale measured?
+ At the lower of carrying amount and fair value less costs to sell
- At fair value
- At cost less depreciation to date of sale
- At the higher of carrying amount and value in use
= It is no longer depreciated. Its value will come from sale, not from use, so depreciation stops.
? An asset costing $80,000 with a 10-year life is reassessed at the start of year 5 as having 4 years left. What is the new annual charge?
+ $12,000
- $8,000
- $20,000
- $10,000
= Carrying amount after 4 years 48,000 ÷ 4.
? Which cost is EXCLUDED from the cost of a new plant under IAS 16?
+ Training staff to use it
- Estimated dismantling costs
- Site preparation
- Testing it before use
= Training is an expense. It is not needed to bring the asset itself to its working condition. The others are.
? What must happen before borrowing costs stop being capitalised?
+ The asset is substantially ready for use
- The asset is first used
- The loan is repaid
- The asset is fully paid for
= Readiness, not use, is the test.

## b2 | Intangibles, impairment and agriculture | B
IAS 38, IAS 36, IAS 41 and inventories.
@notes
- **IAS 38:** identifiable, controlled, non-physical. Internally generated brands, goodwill and customer lists are *not* recognised. Development: PIRATE.
- **Indefinite life:** no amortisation, yearly impairment test. **Revaluation** only with an active market.
- **IAS 36:** *recoverable amount* = higher of fair value less costs of disposal and value in use. Impaired if carrying amount is higher.
- **Indicators:** external (market fall, technology, interest rates) and internal (damage, poor results). Goodwill and indefinite-life intangibles: test every year.
- **Cash-generating unit (CGU):** allocate the loss: damaged assets, *goodwill*, then other assets pro rata, but none below its own recoverable amount.
- **Reversal:** allowed if estimates change, never above the depreciated amount without impairment. *Goodwill impairment is never reversed.*
- **IAS 41:** biological assets at fair value less costs to sell, changes in profit or loss. Produce at harvest, then IAS 2. *Bearer plants* (vines, fruit trees): IAS 16.
- **IAS 2:** lower of cost and NRV.
@talk
A: Our brand is famous. Can we put it on the balance sheet?
B: If you built it yourself, no. Nobody can measure what it cost to become loved. If you bought it from someone else, yes, because there's a price.
A: That seems unfair.
B: Many people think so. It's one reason company values and balance sheets differ so much.
A: Impairment. What's the idea?
B: An asset shouldn't be shown at more than you can get from it. You can get value in two ways: sell it, or use it. A sensible owner picks the better one. So take the higher of the two, and compare it with the carrying amount.
A: Higher, not lower.
B: Many people slip there. Higher of the two. Then if carrying amount is above that, write it down.
A: What if one machine makes no cash alone?
B: Then test the group it belongs to, the cash-generating unit. If there's a loss, hit anything obviously damaged, then goodwill, then share the rest over the other assets.
A: Can the loss come back?
B: For most assets, yes, if things improve. For goodwill, never.
A: And cows?
B: Living things are at fair value less selling costs, with changes in profit. But a grape vine is a bearer plant. It produces year after year, so treat it like a machine. The grapes are agricultural produce.
@q
? Carrying amount $90,000, fair value less costs of disposal $70,000, value in use $82,000. What is the impairment loss?
+ $8,000
- $20,000
- $12,000
- Nil
= Recoverable amount is the higher, 82,000.
? A CGU has goodwill $40,000, plant $60,000 and other assets $100,000. The impairment loss is $72,000. How much falls on plant?
+ $12,000
- $27,000
- $21,600
- $32,000
= Goodwill first 40,000; remaining 32,000 × 60 ÷ 160 = 12,000.
? Which may NEVER be reversed?
+ An impairment of goodwill
- An impairment of plant
- A write-down of inventory
- An impairment of a patent
= Any later rise would be internally generated goodwill.
? How is an internally generated brand treated?
+ It is not recognised as an asset
- At cost of advertising
- At fair value
- At a nominal amount
= Its cost cannot be separated from that of the whole business.
? What is value in use?
+ The present value of future cash flows expected from the asset
- The price in an active market
- The replacement cost
- The original cost less depreciation
= It includes final disposal proceeds.
? How are dairy cows measured under IAS 41?
+ Fair value less costs to sell, with changes in profit or loss
- Cost less depreciation
- Lower of cost and NRV
- Fair value, with changes in OCI
= They are biological assets.
? Which intangible must be tested for impairment every year, even with no indicators?
+ One with an indefinite useful life
- One with a 5-year life
- A patent about to expire
- Software in use
= The same rule applies to goodwill and intangibles not yet ready for use.
? How are bearer plants, such as grape vines, accounted for?
+ As property, plant and equipment under IAS 16
- At fair value under IAS 41
- As inventory
- As intangible assets
= The growing fruit on them remains within IAS 41.

## b3 | Revenue | B
The five steps of IFRS 15, applied.
@notes
- **Five steps:** 1 identify the contract; 2 identify performance obligations; 3 determine the price; 4 allocate it by *stand-alone selling prices*; 5 recognise as each obligation is satisfied.
- **Over time** if: the customer receives benefits as performed; or controls the asset as created; or the asset has no alternative use and there is a right to payment for work done. Otherwise at a **point in time** (control passes).
- **Progress:** output method (work certified) or input method (cost ÷ total cost).
- **Loss-making contract:** recognise the full expected loss at once (onerous, IAS 37).
- **Contract position:** revenue to date less amounts invoiced = contract asset or liability.
- **Variable consideration:** include only if a significant reversal is highly unlikely.
- **Financing component:** discount if material and over a year.
- **Principal** (controls the goods first): gross revenue. **Agent:** commission only.
- **Sale and repurchase at a higher price:** a loan. **Consignment:** revenue when the dealer sells. **Bill and hold:** strict conditions.
@talk
A: A phone shop gives you a handset for free with a two-year plan. Has it earned anything on day one?
B: Yes. The word "free" is marketing. There are two promises: a phone and a service. Step two of the five steps is to find those promises.
A: Take me through all five.
B: Find the contract. Find the promises. Find the price. Share the price out. Recognise revenue as each promise is kept.
A: How do I share the price?
B: By what each item would sell for alone. If the phone alone is three hundred and the plan alone is seven hundred, and the customer pays eight hundred in total, the phone gets thirty percent. Two hundred and forty.
A: Over time or at a point in time?
B: Ask when the customer gets control. Cleaning an office is over time. Selling a chair is at a point.
A: Building a bridge?
B: Over time. Measure how far you've got, for example costs so far over total costs. And if you can see the contract will make a loss, take all of the loss now.
A: What about a travel website?
B: Is it selling flights, or just arranging them? If it never controls the seat, it's an agent. Its revenue is the commission, not the ticket price.
A: And a strange deal where I sell inventory to a bank and promise to buy it back for more?
B: That isn't a sale. That's a loan wearing a costume.
@q
? A package of equipment (stand-alone price $9,000) and 2 years of support (stand-alone price $3,000) is sold for $10,000. How much revenue belongs to the equipment?
+ $7,500
- $9,000
- $10,000
- $7,000
= 10,000 × 9 ÷ 12. Share the price by stand-alone prices: equipment is 9 of the total 12.
? An agent sells a ticket for $500 on behalf of an airline and keeps 8%. What revenue does the agent record?
+ $40
- $500
- $460
- Nil
= An agent recognises only its commission.
? Contract price $5m, total costs $4m, costs to date $1m, progress by cost. What revenue is recognised to date?
+ $1.25m
- $1.0m
- $5.0m
- $0.25m
= 25% complete × 5m. Progress is cost to date ÷ total cost: 1 ÷ 4.
? A contract is expected to make a total loss of $300,000 and is 40% complete. What loss is recognised?
+ $300,000
- $120,000
- $180,000
- Nil until completion
= Expected losses are recognised in full at once.
? What is the SECOND step of the IFRS 15 model?
+ Identify the performance obligations
- Determine the transaction price
- Allocate the price
- Identify the contract
= A performance obligation is a promise to transfer a distinct good or service.
? Goods are "sold" for $1m with an agreement to buy them back in 2 years for $1.21m. How is this treated?
+ As a loan with finance cost
- As a sale of $1m
- As a sale of $1.21m
- As a consignment sale
= The seller keeps control; the extra $0.21m is interest.
? When is revenue recognised on goods sent to a dealer on consignment?
+ When the dealer sells them to a customer
- On delivery to the dealer
- On signing the agreement
- When the goods are made
= Control stays with the supplier until then.
? When is variable consideration, such as a bonus, included in the price?
+ When it is highly probable that there will be no significant reversal
- Always, at the maximum amount
- Never until cash is received
- When the customer mentions it
= This constraint prevents revenue being recognised too early.

## b4 | Leases, financial instruments and provisions | B
IFRS 16, IFRS 9, IAS 32, IAS 37 and IAS 10.
@notes
- **Lessee (IFRS 16):** *lease liability* = present value of future payments; *right-of-use asset* = liability + payments made at or before the start + direct costs + restoration. Depreciate over the shorter of lease term and life (life if ownership passes).
- **Exemptions:** short term (12 months or less) and low value: expense straight line.
- **Sale and leaseback:** if a sale under IFRS 15, recognise only the gain on rights transferred.
- **Financial assets (IFRS 9):** *amortised cost* (hold to collect, only principal and interest); *FVOCI* debt (collect and sell); *FVPL* the default. Equity: FVPL, or FVOCI by choice (gains never go to profit).
- **Financial liabilities:** normally amortised cost: opening + effective interest − paid. Issue costs reduce the amount received.
- **Convertible (IAS 32):** split: *liability* = PV of flows at the rate for similar non-convertible debt; *equity* = the rest.
- **Redeemable preference shares:** liability; dividends are finance costs.
- **IAS 37:** present obligation, probable, reliable estimate. Large number: expected value. Single: most likely. No provision for future operating losses. Restructuring: detailed plan announced; direct costs only.
@talk
A: We lease a truck for four years. Under the old rules it was just rent. Now?
B: Now it's on the balance sheet. You owe a series of payments, so show a liability. You have the right to use a truck, so show an asset.
A: How do I measure the liability?
B: Present value of the payments you haven't made. If the first one is paid on day one, it's part of the asset but not the liability.
A: And each year?
B: Add interest, take off the payment. The asset is depreciated, usually over the lease term.
A: Any escape?
B: Leases of twelve months or less, and small things like laptops. Those can stay as a simple expense.
A: Now a convertible loan. Debt or equity?
B: Both. It's a loan with a lottery ticket attached. Work out what the cash flows would be worth at the normal interest rate for a plain loan. That's the liability. The rest of the money received is equity.
A: And the finance cost?
B: Use the normal rate on the liability, not the low rate printed on the certificate.
A: Investments in shares?
B: Fair value through profit or loss, unless at the start you choose to send the changes to other comprehensive income.
A: And provisions. Can I provide for next year's losses?
B: No. There's no obligation. You could just stop trading.
@q
? A lease starts with four annual payments of $10,000, in arrears. The 4-year annuity factor at the rate implicit in the lease is 3.312. What is the initial lease liability?
+ $33,120
- $40,000
- $23,120
- $43,120
= 10,000 × 3.312. The liability is the present value of the payments still to be made.
? $1m of 5% convertible loan notes are issued. The present value of the cash flows at the market rate for similar non-convertible notes is $920,000. What is the equity component?
+ $80,000
- $50,000
- $920,000
- Nil
= Equity = proceeds − liability.
? Convertible loan notes have a liability of $920,000, a coupon of 5% on $1m and a market rate of 8%. What is the first year's finance cost?
+ $73,600
- $50,000
- $80,000
- $46,000
= 920,000 × 8%. Use the market rate on the opening liability. The coupon is only the cash paid.
? How is an equity investment held for trading measured?
+ At fair value through profit or loss
- At amortised cost
- At fair value through OCI
- At cost
= The OCI choice is not allowed for assets held for trading.
? Redeemable preference shares with a fixed dividend are shown as what?
+ A liability
- Equity
- A provision
- Non-controlling interest
= The company must repay cash, so the substance is debt.
? Which can be included in a restructuring provision?
+ Redundancy payments
- Retraining remaining staff
- Marketing a new brand
- Future operating losses
= Only direct costs of the restructuring, not of continuing activities.
? A company sells 10,000 items with a warranty. 5% need a repair costing $20. What provision is needed?
+ $10,000
- $200,000
- $20
- Nil
= Expected value: 500 × 20. For many similar items, use the expected value: 5% of 10,000, times $20.
? Loan notes of $500,000 are issued with $20,000 of issue costs. What amount is first recorded as a liability?
+ $480,000
- $500,000
- $520,000
- $20,000
= Costs are deducted, then spread by the effective rate.
? Which lease may be expensed on a straight-line basis?
+ A 10-month lease of a van
- A 5-year lease of an office
- A 3-year lease of an aircraft
- A 2-year lease of a crane
= Short-term leases of 12 months or less are exempt.

## b5 | Tax, foreign currency, EPS and policies | B
IAS 12, 21, 33 and 8.
@notes
- **Current tax:** charge = estimate for the year ± previous under- or over-provision.
- **Deferred tax:** temporary difference = carrying amount − tax base, × tax rate. Carrying amount above tax base (faster tax relief, revaluation) = liability. Movement goes to profit or loss, or OCI for revaluations.
- **IAS 21:** transaction at spot; at year end retranslate *monetary* items (cash, receivables, payables, loans) at closing rate, differences to profit or loss. *Non-monetary* items at cost stay at the historic rate.
- **Basic EPS (IAS 33)** = profit for ordinary shareholders ÷ weighted average ordinary shares.
- **Bonus issue:** treat as always in issue; restate last year. **Rights issue:** bonus fraction = price before ÷ TERP.
- **Diluted EPS:** convertibles (add back interest net of tax; add shares), options (free shares only).
- **IAS 8:** policy change or prior-period error: *retrospective*. Estimate change: *prospective*.
@talk
A: Deferred tax. The two most hated words in the paper.
B: It's just timing. Suppose tax law gives you all the relief on a machine this year, but you depreciate it over five. This year's tax bill is low. But that relief is gone, so future bills will be higher. We record that future bill now.
A: How do I calculate it?
B: Carrying amount less tax base, times the tax rate. If the carrying amount is bigger, it's a liability. Then compare with last year's balance. Only the movement goes in the tax charge.
A: Foreign currency next. We bought a machine from Japan and still owe the yen.
B: The debt is money, so at the year end use the closing rate, and put the difference in profit or loss. The machine isn't money. Leave it at the rate on the day you bought it.
A: Earnings per share.
B: Profit for ordinary shareholders, over the average number of shares, weighted by time.
A: And bonus shares?
B: Pretend they were always there, and restate last year. No cash came in, so it isn't growth.
A: A rights issue?
B: It's partly a bonus, because it's cheap. So multiply the earlier shares by a fraction. Price before, over the theoretical price after.
A: And if we change a policy?
B: Go back and restate, as if you'd always done it. If you change an estimate, look forward only.
@q
? Plant has a carrying amount of $80,000 and tax base of $50,000. Tax is 25%. What deferred tax balance is needed?
+ $7,500 liability
- $7,500 asset
- $30,000 liability
- $12,500 liability
= (80,000 − 50,000) × 25%. The carrying amount is above the tax base, so more tax will be paid later: a liability.
? The deferred tax liability rises from $6,000 to $9,000; estimated current tax is $20,000; last year was under-provided by $1,000. What is the tax charge?
+ $24,000
- $22,000
- $30,000
- $18,000
= 20,000 + 1,000 + 3,000. Current tax, plus last year's shortfall, plus the rise in deferred tax.
? Which is a MONETARY item under IAS 21?
+ A trade payable in euros
- Inventory bought in euros
- A machine bought in euros
- Prepaid rent in euros
= It will be settled in a fixed amount of currency.
? Profit for ordinary shareholders $900,000. Shares: 2m from 1 January, plus 1m issued at full price on 1 July. Year to 31 December. What is EPS?
+ 36 cents
- 45 cents
- 30 cents
- 90 cents
= Weighted average 2.5m; 900 ÷ 2,500. The new shares count for half the year only.
? How is a change in the useful life of an asset accounted for?
+ Prospectively, as a change in estimate
- Retrospectively, as a change in policy
- As a prior-period error
- In other comprehensive income
= Only the current and future periods are affected.
? A company makes a 1 for 4 bonus issue. Last year's EPS was 50 cents. What is it restated to?
+ 40 cents
- 62.5 cents
- 50 cents
- 37.5 cents
= 50 × 4 ÷ 5. Five shares now stand where there were four, so past EPS is scaled by 4/5.
? A material error is found in last year's inventory. What is the treatment?
+ Restate the comparative figures
- Correct it in this year's profit
- Disclose it only
- Ignore it
= Prior-period errors are corrected retrospectively.
? What does diluted EPS show?
+ How EPS could fall if potential shares became ordinary shares
- EPS after a loss
- EPS before tax
- The market price per share
= It warns existing shareholders about possible dilution.

## c1 | Interpreting financial statements | C
Ratios, group effects, limitations and not-for-profit entities.
@notes
- **Profitability:** ROCE, operating margin, gross margin, asset turnover. **Liquidity and working capital:** current, quick, days. **Risk:** gearing, interest cover. **Investor:** EPS, P/E, dividend yield and cover.
- **Write:** say what changed, *why* (from the scenario), and *what it means*. Do not only repeat the numbers.
- **Causes to look for:** revaluation (lower ROCE), new lease or loan (higher gearing), acquisition part-way through the year, one-off gains, bulk purchase, related party transactions.
- **Subsidiary acquired mid-year:** full assets, but only part-year profit: ROCE and asset turnover look low. **Disposal:** adjust to compare.
- **Limits:** different policies (cost or fair value), year-end not typical, creative accounting, historic information.
- **Not-for-profit:** aims are not profit; use value for money; assets may not generate cash.
@talk
A: In the long questions, everyone can calculate ratios. Who gets the marks?
B: The one who explains them. Let me give you a bad answer. "Return on capital employed fell from twenty percent to fourteen percent. This is bad."
A: And a good one?
B: "Return on capital employed fell because the company revalued its land in the year. Capital employed rose without any change in profit. If we remove the revaluation, the return is almost the same." Same number, different story.
A: So the scenario has the clues.
B: Always. They tell you about the new factory, the subsidiary bought in November, the sale of the old office. Each of those moves a ratio.
A: Why does a subsidiary bought in November matter?
B: At the year end you show all of its assets, but only two months of its profit. So the group looks lazy. Next year will look better.
A: What if the sale of a building gave a big gain?
B: Take it out before you compare. It won't happen again.
A: And comparing two companies?
B: Check their policies. If one revalues property and the other doesn't, their returns aren't comparable.
A: How do we judge a charity?
B: Not by profit. Ask how much of each dollar reaches the cause, how many people were helped, and whether it can pay its bills.
@q
? A company revalues its property upwards at the year end. What is the immediate effect on ROCE?
+ It falls
- It rises
- No change
- It doubles
= Capital employed rises while profit does not.
? A subsidiary is acquired one month before the year end. Why might group ROCE look low?
+ All its net assets are included but only one month of profit
- Its assets are left out
- Its profit is included for a full year
- Goodwill is ignored
= The capital is there, but not a full year of returns.
? Which would INCREASE reported gearing?
+ Entering a new long-term lease
- A rights issue of shares
- Repaying a loan
- An upward revaluation
= The lease liability adds to debt.
? Operating profit includes a one-off gain of $50,000 on selling a building. Why remove it before comparing with last year?
+ It will not recur, so it distorts performance
- It is not allowed by IFRS
- It is a cash flow
- It belongs in revenue
= Sustainable performance is what users need.
? Payables days rise from 40 to 75 while the overdraft is at its limit. What does this suggest?
+ Difficulty in paying suppliers
- Strong cash flow
- Better credit terms for customers
- Falling inventory
= Together with a full overdraft it points to a liquidity problem.
? Why is comparing two companies' ratios sometimes misleading?
+ They may follow different accounting policies
- Ratios are always audited
- Companies must use the same year end
- Ratios include inflation
= For example, one may revalue property.
? Which measure suits a charity best?
+ Percentage of income spent on its cause
- Earnings per share
- Dividend cover
- Price earnings ratio
= It has no shareholders and does not aim for profit.
? Profit attributable $6m, 10m shares, share price $9. What is the P/E ratio?
+ 15
- 0.067
- 5.4
- 1.5
= EPS $0.60; 9 ÷ 0.60. First find EPS (6m ÷ 10m), then divide the price by it.

## d1 | Preparing group accounts | D
Goodwill, NCI, adjustments, associates and disposals.
@notes
- **Control (IFRS 10):** power, exposure to variable returns, ability to use power to affect them.
- **Goodwill** = consideration (cash, shares at market price, PV of deferred cash, contingent at fair value) + NCI − fair value of net assets. *Transaction costs are expensed.*
- **NCI:** fair value or share of net assets.
- **Bargain purchase** (negative goodwill): check, then gain in profit or loss.
- **Fair value adjustments:** include unrecorded intangibles and contingent liabilities; charge extra depreciation after acquisition.
- **Unrealised profit (PUP):** inventory: seller's profit. Parent sells: group bears all. Subsidiary sells: share with NCI. Asset transfer: remove the profit, less the extra depreciation.
- **In transit:** adjust cash and goods before cancelling.
- **Group retained earnings:** parent + share of post-acquisition − impairment share − PUP.
- **Associate (IAS 28):** cost + share of post-acquisition retained profits − impairment; one line in profit.
- **Disposal of a subsidiary (full):** group gain = proceeds − (net assets + goodwill − NCI at disposal).
@talk
A: A twenty mark question on groups. Where do I begin?
B: With the picture. Write the group structure, the percentage and the date. Then five workings in order: structure, net assets, goodwill, non-controlling interest, retained earnings.
A: What hides in the cost of the investment?
B: Shares given to the sellers, at market price. Cash promised later, at present value. A bonus if targets are met, at fair value. But the lawyers' fees are just an expense.
A: Net assets?
B: At fair value on the day we bought. If the building is worth more than the books say, add it, and then depreciate the extra each year.
A: Inventory sold inside the group?
B: If it's still in the warehouse, remove the profit. And here's the question that decides everything: who sold it? If the parent sold it, the group takes the whole hit. If the subsidiary sold it, share it with the non-controlling interest.
A: Associates?
B: We don't control them, so never add their assets line by line. One figure in the balance sheet, one figure in profit. And don't cancel balances with them.
A: And if we sell a subsidiary?
B: What we got, less what we gave up. What we gave up is its net assets plus goodwill, less the part that belonged to others.
A: Neat workings help.
B: The marker follows your workings. Even if the answer is wrong, the method scores.
@q
? How are legal fees for acquiring a subsidiary treated?
+ Expensed in profit or loss
- Added to goodwill
- Deducted from share premium
- Added to the subsidiary's assets
= IFRS 3 treats acquisition costs as an expense.
? Deferred cash of $121,000 is due in 2 years; the discount rate is 10%. What amount is included in consideration?
+ $100,000
- $121,000
- $110,000
- $96,800
= 121,000 ÷ 1.1². Payment due later is included at its present value. The discount unwinds as a finance cost.
? An 80% subsidiary sells goods to its parent at a profit; $10,000 of unrealised profit remains. How is it shared?
+ $8,000 group, $2,000 NCI
- $10,000 group
- $10,000 NCI
- $5,000 each
= The subsidiary was the seller, so NCI bears its share.
? P owns 30% of A, bought for $200,000. A has since made profits of $90,000 and paid dividends of $20,000. What is the carrying amount?
+ $221,000
- $227,000
- $200,000
- $206,000
= 200,000 + 30% × (90,000 − 20,000). Cost plus the share of profit after acquisition, less the share of dividends.
? What is a bargain purchase gain?
+ Recognised in profit or loss after reassessment
- Added to goodwill
- Taken to other comprehensive income
- Deferred for five years
= First check the measurement of net assets and consideration.
? P owns 60% of S. In the year S has revenue of $400,000 and sells $50,000 of goods to P. P's revenue is $1m. What is group revenue?
+ $1,350,000
- $1,400,000
- $1,190,000
- $1,210,000
= 1,000 + 400 − 50. NCI does not affect revenue.
? S is sold for $900,000. Its net assets are $700,000, goodwill $100,000 and NCI $150,000 at that date. What is the group gain?
+ $250,000
- $100,000
- $200,000
- $50,000
= 900 − (700 + 100 − 150). In thousands: proceeds less the group's part of net assets and goodwill. NCI is taken off because it was never the group's.
? Which is NOT part of the definition of control in IFRS 10?
+ Owning 100% of the shares
- Power over the investee
- Exposure to variable returns
- Ability to use power to affect returns
= Control can exist with a much smaller holding.
? Post-acquisition, a fair value uplift of $50,000 on plant with 5 years left needs what yearly adjustment?
+ Extra depreciation of $10,000
- Extra goodwill of $10,000
- A gain of $10,000
- No adjustment
= The uplift is depreciated over the remaining life.

## d2 | Single company statements and cash flows | D
Pulling a trial balance into published statements, and IAS 7.
@notes
- **Exam routine:** read the notes; draw the pro forma; work each adjustment and post *both* sides; finish with tax.
- **Common adjustments:** depreciation, revaluation with transfer of excess depreciation, lease interest and liability split, loan at effective rate, revenue corrections, inventory at NRV, tax over- or under-provision, deferred tax movement, provisions, fraud losses.
- **Statement of changes in equity:** opening, share issues, profit, OCI, dividends, transfers.
- **Current and non-current split** for leases: the part of next year's payment that reduces capital is current.
- **IAS 7 workings:** property (carrying amount, additions, depreciation, disposals, revaluations, new leases are non-cash); tax paid (opening + charge − closing); dividends; loans.
- **Interpret cash flow:** compare cash from operations with profit; look at how investment is funded; free cash flow.
@talk
A: A trial balance and ten notes. How do I not panic?
B: Same routine every time. Lay out the empty statements first. Then take the notes one by one and post two sides for each.
A: Give me an example of both sides.
B: Depreciation. It goes in cost of sales, and it reduces the asset. If you do only one side, your balance sheet won't balance. But don't chase the difference in the exam. Move on.
A: The lease split confuses me. Which part is current?
B: Look at next year. You'll make a payment, and part of it is interest. The rest pays off the debt. That rest is the current liability.
A: And the tax lines?
B: Three pieces. This year's estimate goes in the charge and is a current liability. The balance left in the trial balance is last year's mistake, so add it or take it off. Then the change in deferred tax.
A: The revalued building?
B: The gain goes through other comprehensive income. The yearly extra depreciation can move from the revaluation surplus to retained earnings, but only in the statement of changes in equity. Never through profit.
A: Cash flow. The most common error?
B: Forgetting things that aren't cash. A new lease adds to assets, but nobody paid for the asset. A revaluation isn't cash either.
A: And then tell the story.
B: Is the business making cash from its work, or is it living on loans?
@q
? Opening tax liability $30,000, tax charge $42,000, closing tax liability $35,000. How much tax was paid?
+ $37,000
- $47,000
- $42,000
- $35,000
= 30 + 42 − 35. In thousands: opening liability + charge − closing liability.
? Lease liability at year end is $27,000 (rate 10%). Next year's payment, in arrears, is $10,000. What is the CURRENT liability?
+ $7,300
- $10,000
- $2,700
- $19,700
= Interest next year 2,700; capital repaid 7,300.
? How is the yearly transfer of excess depreciation on a revalued asset shown?
+ From revaluation surplus to retained earnings in the statement of changes in equity
- As income in profit or loss
- As other comprehensive income
- As a reduction of the depreciation expense
= It never passes through profit or loss.
? Plant: opening $200,000, closing $260,000, depreciation $40,000, carrying amount of disposals $15,000, new leased assets $25,000. How much CASH was spent on plant?
+ $90,000
- $115,000
- $60,000
- $75,000
= 260 − 200 + 40 + 15 = 115, less 25 non-cash.
? A credit balance of $3,000 remains on the tax account in the trial balance, before this year's tax. What does it mean?
+ Last year's tax was over-provided
- Last year's tax was under-provided
- Tax is due for next year
- Deferred tax has fallen
= Less was paid than provided; it reduces this year's charge.
? Loan notes of $200,000 have an effective rate of 7% and a coupon of 5%, issued at par less costs at $195,000 on the first day of the year. What is the finance cost for the year?
+ $13,650
- $10,000
- $14,000
- $9,750
= 195,000 × 7%. Use the effective rate on the net amount received, not the coupon on nominal value.
? Goods costing $20,000 with NRV of $16,000 are included in inventory at cost. What is the adjustment?
+ Increase cost of sales and reduce inventory by $4,000
- Reduce cost of sales by $4,000
- Increase revenue by $4,000
- None until they are sold
= Inventory must be at the lower of cost and NRV.
? Cash from operations is strong, but the company has large investing outflows matched by new loans. What does this suggest?
+ Growth funded by long-term debt
- The company is failing to collect receivables
- The company is selling its assets
- Dividends are too high
= It is investing and has matched it with long-term finance.
`;
