// Financial Accounting (FA). Original notes, podcast scripts and questions. Format: see ../parse.ts.
export const FA = `
## a1 | Why financial statements exist | AB
Users, regulation, the framework and the qualities of useful information.
@notes
- **Purpose:** give information about the business that helps investors, lenders and other creditors make decisions.
- **Entities:** sole trader and partnership (owners personally liable) and limited company (separate legal person, limited liability).
- **Fundamental qualities:** *relevance* and *faithful representation* (complete, neutral, free from error).
- **Enhancing qualities:** comparability, verifiability, timeliness, understandability.
- **Key concepts:** going concern, accruals, materiality, substance over form, business entity, consistency, prudence.
- **Elements:** asset, liability, equity, income, expense.
  - *Asset:* a present economic resource controlled by the entity as a result of past events.
  - *Liability:* a present obligation to transfer an economic resource as a result of past events.
- **Bodies:** IFRS Foundation, IASB, IFRS Interpretations Committee, IFRS Advisory Council.
- **Directors** are responsible for preparing the financial statements.
@talk
A: Financial statements are a story told in numbers. Who is the story for?
B: Mainly people outside the business who put money in: investors, lenders and other creditors. They can't walk in and ask to see the records, so they rely on the statements.
A: What makes the information useful?
B: Two qualities are fundamental. Relevance: could it change a decision? And faithful representation: does it show what really happened? That means complete, neutral and free from error.
A: Then four that make it better.
B: Comparable, verifiable, timely and understandable.
A: The exam mixes those two lists on purpose.
B: So learn the two fundamental ones, and everything else is enhancing.
A: Now the concepts. Going concern?
B: We assume the business will carry on for the foreseeable future. If it won't, the assets might be worth only what a quick sale would bring.
A: Accruals?
B: Record income when it is earned and costs when they are used, not when cash moves.
A: And business entity?
B: The business is separate from its owner. If the owner takes home a laptop, that is a drawing, not an expense.
A: Substance over form sounds technical.
B: It just means look at the real deal, not the paperwork. If you sell something but promise to buy it back at a fixed price, it is really a loan.
A: Last point. Who prepares a company's financial statements?
B: The directors. Not the auditor. The auditor only gives an opinion on them.
@q
? Which are the two FUNDAMENTAL qualitative characteristics?
+ Relevance and faithful representation
- Comparability and timeliness
- Verifiability and understandability
- Relevance and comparability
= The others are enhancing characteristics.
? The owner of a business takes goods home for personal use. Which concept requires this to be shown as drawings?
+ Business entity
- Going concern
- Prudence
- Materiality
= The business is treated as separate from its owner.
? Who is responsible for preparing a company's financial statements?
+ The directors
- The external auditor
- The shareholders
- The IASB
= The auditor gives an opinion; preparation is the directors' duty.
? Which concept means transactions are recorded when they occur, not when cash is paid?
+ Accruals
- Going concern
- Consistency
- Substance over form
= Income and costs are matched to the period they belong to.
? What is the definition of an asset?
+ A present economic resource controlled by the entity as a result of past events
- Anything the business legally owns
- An amount expected to be paid in future
- The residual interest after liabilities
= Control, not legal ownership, is the test. The last option describes equity.
? Which is an advantage of trading as a limited company?
+ Shareholders can lose only what they invested
- Accounts are always private
- There is no need to appoint directors
- Profits are never taxed
= Limited liability protects shareholders' personal assets.
? A company sells a building to a bank and must buy it back in a year at a higher price. Which concept says to treat this as a loan?
+ Substance over form
- Materiality
- Consistency
- Going concern
= The commercial reality is borrowing, whatever the legal form.
? Information is material if...
+ leaving it out could influence users' decisions
- it is more than $10,000
- it is required by law
- the auditor asks for it
= Materiality depends on size and nature, not a fixed amount.
? Which body issues guidance on how to apply IFRS Accounting Standards where practice differs?
+ The IFRS Interpretations Committee
- The IFRS Advisory Council
- The IFRS Foundation trustees
- The external auditor
= The Interpretations Committee deals with application questions; the Advisory Council gives advice to the IASB.

## b1 | Double entry and the ledgers | CD
Debits, credits, books of prime entry and the accounting equation.
@notes
- **Accounting equation:** assets = capital + liabilities. Closing capital = opening capital + capital introduced + profit − drawings.
- **DEAD CLIC:** *Debit* expenses, assets, drawings; *credit* liabilities, income, capital.
- **Books of prime entry:** sales day book, purchases day book, returns day books, cash book, petty cash book, journal.
- Day book **totals** are posted to the general ledger; **individual** amounts go to the receivables and payables ledgers.
- **Petty cash imprest:** top up by the amount spent, back to a fixed float.
- **Journal:** for unusual items such as corrections, year-end adjustments and non-current asset purchases on credit.
- **Documents:** quotation, order, dispatch note, goods received note, invoice, credit note, statement, remittance advice.
@talk
A: Debits and credits. Half the class is already nervous.
B: One picture helps. Every transaction has two sides. Something comes in and something goes out, or something is owed.
A: And the memory aid is DEAD CLIC.
B: Debit: expenses, assets, drawings. Credit: liabilities, income, capital.
A: Let's test it. I buy a van for cash.
B: Van is an asset going up, so debit van. Cash is an asset going down, so credit cash.
A: I sell goods on credit.
B: The customer owes me, which is an asset. Debit receivables. The sale is income. Credit sales.
A: I pay a supplier I owed.
B: The liability goes down. Debit payables, credit bank.
A: Where do these start?
B: In the books of prime entry. Think of them as diaries. Credit sales go in the sales day book. Credit purchases go in the purchases day book. Money goes in the cash book. Odd items go in the journal.
A: And then the totals are posted.
B: Yes. The total goes to the general ledger. The single customer amounts go to each customer's own account.
A: The accounting equation?
B: Assets equal capital plus liabilities. It never breaks. If profit goes up, capital goes up. If the owner takes drawings, capital goes down.
A: So opening capital, plus new money, plus profit, less drawings, gives closing capital.
B: That one line answers a lot of exam questions.
@q
? Goods are sold on credit for $500. What is the double entry?
+ Dr Receivables, Cr Sales
- Dr Sales, Cr Receivables
- Dr Cash, Cr Sales
- Dr Receivables, Cr Inventory
= Receivables (asset) rise with a debit and income rises with a credit.
? Opening capital $20,000, profit $12,000, drawings $5,000, no new capital. What is closing capital?
+ $27,000
- $37,000
- $13,000
- $32,000
= 20,000 + 12,000 − 5,000 = 27,000. Profit adds to capital and drawings reduce it.
? Which book of prime entry records a credit note received from a supplier?
+ Purchase returns day book
- Sales returns day book
- Purchases day book
- Cash book
= The supplier is crediting us for goods we returned.
? The petty cash float is $200. Vouchers for the month total $137. How much is needed to restore the imprest?
+ $137
- $63
- $200
- $337
= Under the imprest system the top-up equals the amount spent.
? The owner pays $1,000 of her own money into the business bank account. What is the double entry?
+ Dr Bank, Cr Capital
- Dr Capital, Cr Bank
- Dr Bank, Cr Sales
- Dr Drawings, Cr Bank
= Bank (asset) rises; capital rises with a credit.
? Which transaction leaves total assets unchanged?
+ Receiving cash from a credit customer
- Taking out a bank loan
- Paying a supplier
- Buying inventory on credit
= One asset (cash) replaces another (receivables).
? Which document does a business send to list the invoices it is paying?
+ Remittance advice
- Statement
- Credit note
- Delivery note
= The remittance advice goes with the payment.
? Where would the purchase of machinery on credit be recorded first?
+ The journal
- The purchases day book
- The cash book
- The payables ledger
= The purchases day book is for goods for resale; unusual items go through the journal.
? What is posted to the general ledger from the sales day book?
+ The total of sales for the period
- Each invoice separately to its customer
- Only cash sales
- Only unpaid invoices
= The total updates the general ledger; individual invoices update the receivables ledger.

## c1 | Sales, purchases, sales tax and discounts | D
Recording trade, handling sales tax, and trade versus settlement discounts.
@notes
- **Sales tax:** collected for the government. Sales and purchases are recorded **net**; receivables and payables **gross**. *Output tax* on sales less *input tax* on purchases = amount owed.
- Tax from a gross amount: gross × rate ÷ (100 + rate). At 20%, gross ÷ 6.
- Irrecoverable input tax (for example on many cars) is added to the cost of the item.
- **Trade discount:** deducted before recording. Never appears in the ledger.
- **Settlement (prompt payment) discount allowed:** if the customer is *expected* to take it, record revenue net of the discount. If they then do not pay early, the extra is recorded as revenue.
- **Discount received** from a supplier: other income when taken.
- **Returns:** sales returns reduce revenue; purchase returns reduce purchases.
@talk
A: Sales tax confuses people because it isn't ours.
B: That is the key idea. The business is an unpaid tax collector. So the tax never touches our income or our costs.
A: Say I sell goods for one hundred dollars plus twenty percent tax.
B: The customer owes one hundred and twenty. Sales is one hundred. The other twenty goes to the sales tax account, as a liability.
A: And on purchases it works in reverse.
B: Yes. We owe the supplier the full amount, purchases is recorded net, and the tax is something we can claim back.
A: At the end we pay over output tax less input tax.
B: If you are given a gross figure, be careful. Don't take twenty percent of one hundred and twenty. That gives twenty four, which is wrong. Divide by six. One hundred and twenty divided by six is twenty.
A: Discounts. Trade or settlement?
B: Trade discount is a lower price, perhaps for buying in bulk. Take it off first and forget it. It never appears in the books.
A: Settlement discount is for paying quickly.
B: And here the question is what you expect. If you expect the customer to pay early, record the sale at the lower amount from day one. If they surprise you and pay late, the extra is more revenue.
A: And if we get a discount from our supplier?
B: Then it is other income, when we take it.
@q
? Goods are sold for $480 including 20% sales tax. What is the sales tax?
+ $80
- $96
- $400
- $60
= 480 × 20 ÷ 120 = 80. The $480 is 120% of the net price, so tax is 20/120 of it, not 20%.
? A business sells goods for $1,000 net plus 20% sales tax on credit. What is credited to sales?
+ $1,000
- $1,200
- $800
- $200
= Sales is net. The $200 tax is credited to the sales tax account.
? Output tax is $9,000 and input tax is $6,500. What is the position?
+ $2,500 owed to the tax authority
- $2,500 due from the tax authority
- $15,500 owed to the tax authority
- $6,500 owed to the tax authority
= Output tax is more than input tax, so the difference is payable.
? List price $2,000, trade discount 10%, 5% settlement discount if paid in 10 days, which the customer is expected to take. What revenue is recorded?
+ $1,710
- $1,800
- $1,900
- $1,700
= 2,000 × 90% = 1,800, then × 95% = 1,710. Trade discount always reduces revenue. The settlement discount does too when the customer is expected to take it.
? A customer expected to take a $50 prompt payment discount pays late and in full. How is the $50 treated?
+ As extra revenue
- As discount received
- As a reduction in receivables only
- As an expense
= Revenue was recorded net, so the extra amount is recognised as revenue.
? How is irrecoverable sales tax on the purchase of a car treated?
+ Added to the cost of the car
- Debited to the sales tax account
- Shown as an expense called sales tax
- Ignored
= Tax that cannot be reclaimed is part of the asset's cost.
? A trade discount is...
+ deducted from the list price before the sale is recorded
- recorded as an expense
- recorded as other income
- given only for prompt payment
= It never appears in the ledger accounts.
? Purchases of $600 plus 20% tax are made on credit. What is credited to the supplier's account?
+ $720
- $600
- $120
- $480
= The supplier is owed the gross amount.

## c2 | Inventory | D
Counting and valuing inventory at the lower of cost and net realisable value.
@notes
- **Cost of sales** = opening inventory + purchases (+ carriage inwards) − closing inventory.
- **IAS 2:** value at the **lower of cost and net realisable value (NRV)**, item by item.
- **NRV** = expected selling price − costs to complete − costs to sell.
- **Cost** = purchase price + import duties + carriage inwards + conversion costs. *Not* storage, selling costs, abnormal waste or administration.
- **Cost formulas:** FIFO, weighted average (AVCO). LIFO is not allowed.
- **Rising prices:** FIFO gives higher closing inventory and higher profit than AVCO.
- **Closing inventory entry:** Dr Inventory (SFP), Cr Cost of sales.
- An overstated closing inventory overstates this year's profit and understates next year's.
@talk
A: A shop has a coat that cost sixty dollars. Fashion has moved on and it will sell for fifty. What is it worth in the accounts?
B: Not sixty. Inventory is valued at the lower of cost and net realisable value. And don't forget the costs of selling it. If I need five dollars to clean it, net realisable value is forty five.
A: So the loss is taken now, not when it is sold.
B: Correct, and we do that test item by item. A gain on one coat can't hide a loss on another.
A: What goes into cost?
B: Everything needed to bring it to its place and condition. The price, import duty, delivery in, and the cost of making it. Not storage, not selling, not general office costs.
A: If prices keep changing, which cost do we use?
B: First in, first out assumes the oldest units leave first, so what remains is priced at the latest cost. Weighted average mixes the costs after each purchase.
A: And when prices are rising?
B: First in, first out leaves the newer, dearer units in inventory. Higher inventory, lower cost of sales, higher profit.
A: Last trap: the effect of an error.
B: If closing inventory is too high, profit is too high this year. But this year's closing is next year's opening, so next year's profit is too low by the same amount. Over the two years it cancels out.
@q
? An item cost $80. It can be sold for $90 after spending $15 on repairs. At what value is it shown?
+ $75
- $80
- $90
- $65
= NRV = 90 − 15 = 75, which is below cost of 80.
? Which cost is INCLUDED in the cost of inventory under IAS 2?
+ Import duties
- Storage of finished goods
- Sales commission
- Abnormal waste
= Duties are needed to bring the goods to their present location.
? Opening inventory $8,000, purchases $50,000, carriage inwards $1,000, closing inventory $9,000. What is cost of sales?
+ $50,000
- $49,000
- $51,000
- $58,000
= 8,000 + 50,000 + 1,000 − 9,000 = 50,000. Opening stock + purchases + carriage inwards − closing stock.
? In a period of rising prices, how does FIFO compare with AVCO?
+ Higher closing inventory and higher profit
- Lower closing inventory and lower profit
- Higher closing inventory and lower profit
- No difference
= FIFO leaves the most recent, dearer units in inventory.
? Closing inventory is overstated by $3,000. What is the effect on this year's profit?
+ Overstated by $3,000
- Understated by $3,000
- Overstated by $6,000
- No effect
= Higher closing inventory lowers cost of sales, so profit is too high.
? What is the double entry to record closing inventory?
+ Dr Inventory (statement of financial position), Cr Cost of sales
- Dr Cost of sales, Cr Inventory
- Dr Purchases, Cr Inventory
- Dr Inventory, Cr Sales
= It creates an asset and reduces cost of sales.
? Three items: A cost $10, NRV $12; B cost $20, NRV $15; C cost $30, NRV $40. What is total inventory value?
+ $55
- $60
- $67
- $57
= Lower of each: 10 + 15 + 30 = 55. Compare item by item, not in total.
? Which inventory method is NOT permitted by IAS 2?
+ LIFO
- FIFO
- Weighted average
- Actual unit cost for unique items
= IAS 2 does not allow last in, first out.
? Goods costing $400 are in the warehouse but belong to a customer who has already been invoiced and accepted them. How are they treated in the inventory count?
+ Excluded
- Included at $400
- Included at selling price
- Included at half cost
= They have been sold, so they are no longer the business's inventory.

## c3 | Non-current assets | D
Capital or revenue, depreciation, disposals, revaluation and intangibles.
@notes
- **Capital expenditure** buys or improves an asset; **revenue expenditure** maintains it.
- **Cost** = price + delivery + installation + testing + site preparation. Not training, maintenance or insurance.
- **Straight line** = (cost − residual value) ÷ useful life. **Reducing balance** = rate × carrying amount.
- **Entry:** Dr Depreciation expense, Cr Accumulated depreciation.
- **Disposal:** profit or loss = proceeds − carrying amount. In a part exchange, the allowance is the proceeds.
- **Revaluation (IAS 16):** Dr Cost, Dr Accumulated depreciation, Cr Revaluation surplus (other comprehensive income). Depreciate the new value over the *remaining* life. Excess depreciation may be moved from revaluation surplus to retained earnings.
- **Intangibles (IAS 38):** research is expensed. Development is capitalised when **PIRATE** is met: probable future benefits, intention to complete, resources available, ability to use or sell, technical feasibility, expenditure measured reliably.
- **Asset register:** a list of assets, not part of double entry; reconcile it to the ledger.
@talk
A: When is spending an asset, and when is it an expense?
B: Ask whether it gives you something new or better for years to come. A new engine that doubles output is capital. Oil and repairs are revenue.
A: I buy a machine for ten thousand, pay five hundred for delivery and three hundred to train staff.
B: The asset is ten thousand five hundred. Training is an expense. Staff can leave and take their training with them.
A: Then we depreciate it. Why?
B: To spread the cost over the years that benefit. It isn't about market value, and it doesn't put aside any cash.
A: Two methods.
B: Straight line charges the same each year. Reducing balance charges a percentage of what is left, so it is heavy at the start. Good for vehicles and computers.
A: A common trap?
B: Reducing balance ignores residual value. Straight line subtracts it.
A: Now I sell the machine.
B: Compare what you get with the carrying amount. More is a profit. Less is a loss. If you trade it in for a new one, the trade-in allowance counts as the proceeds.
A: And a revaluation?
B: If land goes up in value, the gain goes to the revaluation surplus, through other comprehensive income. It is not in profit. From then on, depreciate the higher amount over the remaining life.
A: And development costs?
B: Research is always an expense. Development becomes an asset only when all six conditions are met. Remember PIRATE.
@q
? A machine costs $20,000 plus $1,000 delivery, $2,000 installation and $500 staff training. What amount is capitalised?
+ $23,000
- $20,000
- $23,500
- $21,000
= Delivery and installation are included; training is an expense.
? Cost $30,000, residual value $6,000, life 8 years, straight line. What is annual depreciation?
+ $3,000
- $3,750
- $4,500
- $2,250
= (30,000 − 6,000) ÷ 8 = 3,000. Spread cost less residual value evenly over the life.
? An asset cost $10,000 and is depreciated at 20% reducing balance. What is the charge in year 2?
+ $1,600
- $2,000
- $1,280
- $4,000
= Year 1: 2,000. Year 2: 20% × 8,000 = 1,600. Reducing balance uses the carrying amount at the start of each year, not cost.
? A van with a carrying amount of $7,000 is traded in for a new van costing $25,000, paying $19,500 cash. What is the result on disposal?
+ Loss of $1,500
- Profit of $1,500
- Loss of $7,000
- Profit of $5,500
= Trade-in allowance = 25,000 − 19,500 = 5,500. 5,500 − 7,000 = loss of 1,500.
? Where is the gain on a first upward revaluation of land shown?
+ Other comprehensive income
- Profit or loss
- Revenue
- Directly in share capital
= It goes to the revaluation surplus through other comprehensive income.
? Which is revenue expenditure?
+ Repainting an office
- Building an extension
- Buying a delivery van
- Legal fees to buy land
= Repainting maintains the asset. The others add to assets.
? How is research expenditure treated under IAS 38?
+ Written off to profit or loss as incurred
- Always capitalised
- Capitalised if the project is likely to succeed
- Added to goodwill
= Only development that meets the criteria may be capitalised.
? A building costing $100,000 with accumulated depreciation of $20,000 is revalued to $150,000. What is the revaluation surplus?
+ $70,000
- $50,000
- $30,000
- $150,000
= 150,000 − carrying amount 80,000 = 70,000. Compare the new value with the carrying amount, not with cost.
? What is the main purpose of depreciation?
+ To allocate the asset's cost over its useful life
- To show the asset at market value
- To set aside cash for replacement
- To reduce tax
= It is an application of the accruals concept.

## c4 | Accruals, prepayments and bad debts | D
Matching costs to the period, and allowing for customers who may not pay.
@notes
- **Accrual:** expense used but not yet paid. Dr Expense, Cr Accruals (liability).
- **Prepayment:** expense paid for the next period. Dr Prepayments (asset), Cr Expense.
- **Expense for the year** = paid − opening accrual + closing accrual + opening prepayment − closing prepayment.
- **Accrued income** is an asset; **deferred income** is a liability.
- **Irrecoverable debt:** Dr Irrecoverable debts expense, Cr Receivables.
- **Allowance for receivables:** an estimate; only the *change* in the allowance goes to profit or loss.
- **Recovered debt:** Dr Cash, Cr Irrecoverable debts expense.
- **Aged receivables analysis** shows overdue balances. Credit limits and statements help control debts.
@talk
A: My electricity bill for December arrives in January. Which year does it belong to?
B: December's year. You used the power then. So at the year end you accrue it. Increase the expense, and show a liability.
A: And rent I paid in advance?
B: The opposite. That part belongs to next year. Take it out of the expense and show it as an asset, a prepayment.
A: Let's do numbers. I paid twelve thousand in the year. I owed one thousand at the start and two thousand at the end.
B: Start with twelve. Take off the one thousand, because it was last year's cost. Add the two thousand, because it is this year's. Thirteen thousand.
A: Now customers who don't pay.
B: Two different things. If you know the money is lost, write it off. The receivable disappears. If you are only worried, keep the receivable and set up an allowance against it.
A: And the exam's favourite trick?
B: Only the change in the allowance goes to profit or loss. If the allowance was five hundred and it needs to be eight hundred, the charge is three hundred. Not eight hundred.
A: Do I calculate the allowance before or after write-offs?
B: After. Write off the bad ones first, then apply the percentage to what is left.
A: And if a customer pays after I wrote off the debt?
B: Lovely surprise. Debit cash, and credit the irrecoverable debts expense.
@q
? Rent paid in the year is $15,000. This includes $3,000 for next year. What is the expense?
+ $12,000
- $15,000
- $18,000
- $3,000
= The $3,000 is a prepayment, so 15,000 − 3,000 = 12,000. The expense is only the part that belongs to this year.
? Electricity paid $9,000; opening accrual $700; closing accrual $1,100. What is the expense for the year?
+ $9,400
- $8,600
- $10,800
- $9,000
= 9,000 − 700 + 1,100 = 9,400. Take off what was owed at the start, as it belongs to last year, and add what is owed now.
? The allowance for receivables rises from $1,200 to $1,500. What is the effect on profit or loss?
+ A charge of $300
- A charge of $1,500
- A credit of $300
- No effect
= Only the movement in the allowance is charged.
? Receivables are $50,000. A $2,000 debt is to be written off, then an allowance of 5% is needed. What is the allowance?
+ $2,400
- $2,500
- $4,500
- $2,600
= (50,000 − 2,000) × 5% = 2,400. Write off the bad debt first, then take 5% of what is left.
? What is the double entry to write off an irrecoverable debt?
+ Dr Irrecoverable debts expense, Cr Receivables
- Dr Receivables, Cr Irrecoverable debts expense
- Dr Allowance for receivables, Cr Cash
- Dr Sales, Cr Receivables
= The asset is removed and an expense recorded.
? A magazine receives annual subscriptions in advance. How is the part for next year shown?
+ As deferred income, a liability
- As accrued income, an asset
- As a prepayment, an asset
- As revenue this year
= The service is still owed to the customer.
? A debt written off last year is unexpectedly paid. What is credited?
+ Irrecoverable debts expense
- Receivables
- Sales
- Allowance for receivables
= Cash is debited and the expense is reduced.
? Which report helps a credit controller find overdue accounts?
+ Aged receivables analysis
- Trial balance
- Goods received note
- Asset register
= It sorts balances by how long they have been unpaid.

## c5 | Provisions, events and company finance | D
IAS 37, IAS 10, shares, loans and reserves.
@notes
- **Provision (IAS 37):** recognise when there is a *present obligation* from a past event, an outflow is *probable* (more likely than not), and the amount can be *reliably estimated*.
- **Contingent liability:** possible outflow: disclose. Remote: ignore.
- **Contingent asset:** probable: disclose. Virtually certain: recognise as an asset.
- **Events after the reporting period (IAS 10):** *adjusting* give evidence of conditions at the year end (customer insolvency, NRV, court case settled); *non-adjusting* are new conditions (fire, share issue, dividend declared): disclose if material.
- **Share issue:** Dr Cash, Cr Share capital (nominal), Cr Share premium (excess).
- **Bonus issue:** free shares, no cash; reserves become capital. **Rights issue:** offered to existing holders, usually below market price.
- **Ordinary dividends:** recorded when declared before year end. They are a movement in retained earnings, not an expense.
- **Loan notes:** interest is a finance cost.
@talk
A: A customer is suing us. Do we record it?
B: It depends how likely we are to pay. Probable means more likely than not. Then we make a provision, if we can estimate it. Possible means we only disclose it in a note. Remote means we say nothing.
A: And if we are suing someone else?
B: Be stricter. You disclose a likely gain, but you only record it when it is virtually certain. Accounts are slower to believe good news.
A: Now the year has ended but the accounts aren't signed yet. Something happens.
B: Ask one question. Did the problem already exist at the year end? A customer goes bust in January, and they owed us in December. They were already in trouble, so adjust.
A: The warehouse burns down in January.
B: It was fine in December. So don't adjust. Disclose it if it matters.
A: Dividends declared after the year end?
B: Not a liability at the year end. Just disclose.
A: Shares now. We issue one thousand shares of one dollar each at three dollars.
B: Cash is three thousand. One thousand goes to share capital, two thousand to share premium.
A: Bonus or rights?
B: A bonus issue is free. No cash comes in; reserves simply become share capital. A rights issue raises cash from existing shareholders at a lower price.
@q
? A court claim against a company will probably succeed at an estimated cost of $40,000. What is the treatment?
+ Recognise a provision of $40,000
- Disclose only
- Ignore it
- Recognise $20,000
= Probable outflow with a reliable estimate means a provision.
? A company's lawyers say it is POSSIBLE but not probable that it will lose a case. What is the treatment?
+ Disclose a contingent liability
- Make a provision
- Ignore it
- Recognise an asset
= Possible outflows are disclosed; remote ones are ignored.
? Which is an ADJUSTING event after the reporting period?
+ A year-end customer is declared insolvent in the next month
- A factory is destroyed by fire in the next month
- New shares are issued in the next month
- A dividend is declared in the next month
= It shows the debt was already doubtful at the year end.
? 10,000 shares with a nominal value of $0.50 are issued at $2 each. What is credited to share premium?
+ $15,000
- $5,000
- $20,000
- $10,000
= 10,000 × (2.00 − 0.50) = 15,000. Share capital gets the nominal value and premium gets the rest of the price.
? What is the effect of a bonus issue on total equity?
+ No change
- It increases
- It decreases
- It depends on the market price
= Reserves are turned into share capital; no cash is raised.
? How are ordinary dividends shown in a company's financial statements?
+ In the statement of changes in equity
- As a finance cost
- As an operating expense
- As a deduction from revenue
= Dividends are a distribution of profit, not an expense.
? A company is suing a supplier and will PROBABLY win. What is the treatment?
+ Disclose a contingent asset
- Recognise an asset
- Ignore it
- Recognise income
= An asset is recognised only when the inflow is virtually certain.
? What is a rights issue?
+ An offer of new shares to existing shareholders in proportion to their holdings
- A free issue of shares
- An issue of loan notes
- A sale of shares to the public only
= Rights issues raise cash, usually at a discount to market price.
? A provision for warranty claims was $5,000 and must now be $4,200. What is recorded in profit or loss?
+ A credit of $800
- A charge of $4,200
- A charge of $800
- Nothing
= Only the movement is recorded; the fall reduces expenses.

## d1 | Reconciliations, errors and suspense | EF
Bank and ledger reconciliations, the trial balance, and putting errors right.
@notes
- **Bank reconciliation:** first update the *cash book* for bank charges, direct debits, interest and dishonoured cheques. Then adjust the *bank statement* balance: + outstanding lodgements − unpresented cheques, and bank errors.
- **On a bank statement** a credit balance means money in the bank (the bank owes you).
- **Control account reconciliation:** errors in day book totals affect the control account; errors in individual postings affect the ledger list.
- **Supplier statement reconciliation:** goods or cash in transit, missing invoices.
- **Trial balance agrees even with:** omission, commission, principle, original entry, complete reversal, compensating errors.
- **Suspense account:** opened when the trial balance does not agree: single entry, two debits, unequal amounts. Clear it with a journal.
- Correcting an error affects profit only if an income or expense account is involved.
@talk
A: My cash book says one thing and the bank says another. Who is right?
B: Usually neither. Some items the bank knows about and you don't. Others you know about and the bank doesn't.
A: Start with the first.
B: Bank charges, direct debits, interest, bounced cheques. Put those in your cash book, because they really happened.
A: And the second?
B: Cheques you wrote that haven't been cashed. Money you paid in that hasn't cleared. Those are just timing. They go in the reconciliation, not in the cash book.
A: So bank statement balance, add outstanding lodgements, take off unpresented cheques.
B: And that should equal the corrected cash book.
A: On to the trial balance. If debits equal credits, are the books right?
B: No. Some errors hide. If you forgot a whole transaction, both sides are missing. If you put repairs in motor vehicles, the sides still agree. That is an error of principle.
A: And if it doesn't agree?
B: Open a suspense account for the difference. Then hunt for one-sided errors.
A: How do I correct an error without panic?
B: Three questions. What should the entry be? What was actually done? What journal takes me from one to the other? Write them down in that order every time.
A: And does it change profit?
B: Only if a revenue or an expense account is in the correction.
@q
? Bank statement balance $4,200 in credit; unpresented cheques $900; outstanding lodgements $350. What is the correct cash book balance?
+ $3,650 debit
- $4,750 debit
- $4,200 debit
- $3,650 credit
= 4,200 + 350 − 900 = 3,650 in the bank, a debit in the cash book.
? Which item must be entered in the cash book during a bank reconciliation?
+ A direct debit shown only on the bank statement
- An unpresented cheque
- An outstanding lodgement
- An error made by the bank
= The direct debit is a real payment not yet recorded. The others adjust the bank statement balance.
? Repairs of $500 were debited to the machinery cost account. What type of error is this?
+ Error of principle
- Error of commission
- Error of omission
- Compensating error
= An expense was treated as an asset: the wrong class of account.
? Which error would cause the trial balance NOT to agree?
+ A cash sale debited to cash but not credited to sales
- An invoice missed out completely
- A payment posted to the wrong supplier
- A sale recorded at the wrong amount on both sides
= Only one-sided or unequal entries make the trial balance disagree.
? The debit side of the trial balance totals $80,000 and the credit side $78,500. What suspense account balance is opened?
+ $1,500 credit
- $1,500 debit
- $750 credit
- $3,000 debit
= A credit of 1,500 is needed to make the totals agree.
? Discounts allowed of $60 were omitted entirely. What is the effect of correcting this on profit?
+ Decrease of $60
- Increase of $60
- Decrease of $120
- No effect
= Recording the missing reduction in income lowers profit by 60.
? The sales day book was undercast by $200. What is needed in the receivables control account?
+ Debit $200
- Credit $200
- No entry, correct the ledger list
- Debit $400
= The total posted was too low; individual accounts are correct.
? A supplier's statement shows a higher balance than our ledger. Which could explain this?
+ A payment we sent has not reached the supplier
- An invoice we have recorded but they have not sent
- A credit note they have recorded but we have not
- We recorded an invoice twice
= Cash in transit has reduced our ledger but not theirs.
? A payment of $75 for stationery was recorded as $57 in both accounts. What type of error is this?
+ Error of original entry
- Complete reversal
- Error of principle
- Error of commission
= The wrong amount was entered on both sides (here, transposed digits).

## f1 | Financial statements and cash flows | G
Building the main statements, from trial balance to cash flow statement.
@notes
- **Profit or loss:** revenue − cost of sales = gross profit; − distribution and administrative expenses = operating profit; − finance costs = profit before tax; − tax = profit for the year. Then **other comprehensive income**.
- **Financial position:** non-current assets, current assets, equity, non-current liabilities, current liabilities.
- **Tax charge** = this year's estimate − last year's over-provision (+ under-provision).
- **Cash flow statement (IAS 7):** operating, investing, financing activities.
- **Indirect method:** profit before tax (from 2027, IFRS 18 moves the starting point to operating profit) + depreciation + loss on disposal (− profit) + finance cost − increase in inventories − increase in receivables + increase in payables = cash generated from operations.
- **Asset purchases** = closing carrying amount − opening + depreciation + carrying amount of disposals − revaluation gain.
- **Incomplete records:** use margin (profit ÷ sales) or mark-up (profit ÷ cost), or control accounts to find a missing figure.
@talk
A: We finally put the statements together. What order?
B: Profit first, because the balance sheet needs it. Start with revenue. Take off cost of sales to get gross profit. Then overheads, interest and tax.
A: And tax has a trick.
B: Always. If you provided too much last year, take the difference off this year's charge. Too little, add it on.
A: Now cash flow. Why do we need it if we have profit?
B: Because profitable businesses can run out of cash. Profit is an opinion about timing. Cash is a fact.
A: Walk me through the indirect method.
B: Start with profit before tax. Add back depreciation, because no cash left the building. Add back a loss on disposal, or take off a profit. Then adjust working capital.
A: That is where signs go wrong.
B: Think like the owner. If inventory goes up, you spent cash on it, so subtract. If receivables go up, customers haven't paid you, so subtract. If payables go up, you kept your cash for longer, so add.
A: Then the other two headings.
B: Investing is buying and selling long-term assets. Financing is shares, loans and dividends.
A: And margin against mark-up?
B: Margin is profit over sales. Mark-up is profit over cost. If cost is eighty and the price is one hundred, the margin is twenty percent and the mark-up is twenty five percent. Same profit, different base.
@q
? In the indirect method, how is an increase in receivables treated?
+ Deducted from profit
- Added to profit
- Shown under investing
- Ignored
= Customers owe more, so less cash was received than the profit suggests.
? Goods are sold at a mark-up of 25% on cost. Sales are $50,000. What is cost of sales?
+ $40,000
- $37,500
- $62,500
- $12,500
= Sales = 125% of cost, so 50,000 ÷ 1.25 = 40,000. Mark-up is on cost, so sales are 125% of cost. Taking 25% off sales would be a margin.
? The current year tax estimate is $9,000. Last year's tax was over-provided by $700. What is the tax charge?
+ $8,300
- $9,700
- $9,000
- $700
= 9,000 − 700 = 8,300. Last year's extra charge comes back as a reduction this year.
? Under which heading are proceeds from issuing shares shown?
+ Financing activities
- Investing activities
- Operating activities
- Other comprehensive income
= Shares, loans and dividends paid are commonly financing flows.
? Why is depreciation added back in the indirect cash flow method?
+ It reduced profit but no cash was paid
- It is a cash inflow
- It is a financing cost
- It increases the asset
= It is a non-cash expense.
? Opening carrying amount of plant $60,000, closing $75,000, depreciation $12,000, no disposals or revaluations. How much was spent on plant?
+ $27,000
- $15,000
- $3,000
- $87,000
= 75,000 − 60,000 + 12,000 = 27,000. Depreciation lowered the closing figure, so add it back to find what was bought.
? Where is an unpaid bank loan due in five years shown?
+ Non-current liabilities
- Current liabilities
- Equity
- Non-current assets
= It is due after more than one year.
? Profit before tax $20,000, depreciation $4,000, profit on disposal $1,000, inventory up $2,000, payables up $1,500. What is cash generated from operations (no finance costs)?
+ $22,500
- $24,500
- $19,500
- $25,500
= 20,000 + 4,000 − 1,000 − 2,000 + 1,500 = 22,500. Add back depreciation; take off the gain and the rise in receivables or inventory; add the rise in payables.
? Gross profit margin is 40% and cost of sales is $90,000. What is revenue?
+ $150,000
- $126,000
- $225,000
- $130,000
= Cost is 60% of sales: 90,000 ÷ 0.6 = 150,000. If 40% is profit, the other 60% is cost.

## g1 | Simple consolidated accounts | H
Parents, subsidiaries and associates, goodwill and intra-group items.
@notes
- **Subsidiary:** controlled by the parent, usually more than 50% of the votes. **Associate:** significant influence, usually 20% to 50%.
- **Goodwill** = fair value of consideration + fair value of non-controlling interest (NCI) − fair value of net assets at acquisition.
- **Consolidated financial position:** add 100% of parent and subsidiary assets and liabilities; cancel the investment and intra-group balances.
- **Group retained earnings** = parent's + parent's share of the subsidiary's *post-acquisition* profits (less adjustments).
- **NCI at year end** = fair value at acquisition + NCI share of post-acquisition profits.
- **Intra-group sales:** remove from revenue and cost of sales. **Unrealised profit** in closing inventory: add to cost of sales and deduct from inventory.
- **Mid-year acquisition:** consolidate the subsidiary's results only from that date.
- **Associate:** equity method: cost + share of post-acquisition profits.
@talk
A: A parent buys eighty percent of another company. What do the group accounts show?
B: One single business. So we add together all the assets and all the liabilities. All of them, one hundred percent, because the parent controls all of them.
A: But it owns only eighty percent.
B: And we show that with the non-controlling interest. That is the other twenty percent, shown in equity.
A: Now goodwill.
B: What did we pay, plus the value of what others still own, less the fair value of the net assets we got. The extra is goodwill. It is the reputation, the staff, the customer list.
A: Then things we must remove.
B: Imagine a family. If a sister lends her brother ten dollars, the family isn't richer. So balances between group companies cancel. Sales between them come out too.
A: And profit on goods still in the warehouse?
B: You can't make a profit by selling to yourself. If the goods haven't left the group, that profit is unrealised. Take it out of inventory and out of profit.
A: Whose retained earnings do we add?
B: All of the parent's, and only our share of what the subsidiary has earned since we bought it. What it earned before then is already inside the goodwill sum.
A: And an associate?
B: Not control, just influence. No adding line by line. One line: cost, plus our share of its profits since.
@q
? Parent pays $500,000 for 80% of a subsidiary. NCI fair value is $110,000 and net assets are $520,000. What is goodwill?
+ $90,000
- $84,000
- $20,000
- $110,000
= 500,000 + 110,000 − 520,000 = 90,000. Goodwill = consideration + NCI − net assets acquired.
? Which holding normally gives an ASSOCIATE?
+ 30% of voting shares
- 60% of voting shares
- 10% of voting shares
- 51% of voting shares
= Between 20% and 50% usually gives significant influence.
? A parent owns 75% of a subsidiary with receivables of $40,000. The parent's own are $100,000, with no intra-group balances. What is shown in the group accounts?
+ $140,000
- $130,000
- $100,000
- $110,000
= 100% of the subsidiary's assets are included because the parent controls them all.
? A subsidiary sells goods costing $8,000 to its parent for $10,000. Half are still in inventory. What is the unrealised profit?
+ $1,000
- $2,000
- $5,000
- $4,000
= Profit of 2,000 × half still held = 1,000.
? Parent retained earnings $200,000. The 80% subsidiary's were $30,000 at acquisition and are $80,000 now. What are group retained earnings?
+ $240,000
- $250,000
- $264,000
- $280,000
= 200,000 + 80% × (80,000 − 30,000) = 240,000. The group takes only its share of profits made AFTER acquisition.
? How is an associate shown in the group statement of financial position?
+ As a single line using the equity method
- Line by line at 100%
- Line by line at the share owned
- At nil
= Cost plus the share of post-acquisition profits.
? A subsidiary with annual revenue of $120,000, earned evenly, is acquired three months before the year end. How much revenue is consolidated?
+ $30,000
- $120,000
- $90,000
- $40,000
= Only 3/12 falls after acquisition.
? What does the non-controlling interest represent?
+ The part of a subsidiary not owned by the parent
- The parent's investment in an associate
- Loans from outside the group
- Unrealised profit
= It is shown within equity.

## h1 | Interpreting financial statements | I
Ratios, what they mean and where they mislead.
@notes
- **Profitability:** gross margin, net (operating) margin; *ROCE* = operating profit ÷ (equity + non-current liabilities) × 100 = operating margin × asset turnover.
- **Liquidity:** current ratio = current assets ÷ current liabilities; quick ratio = (current assets − inventories) ÷ current liabilities.
- **Efficiency:** inventory days = inventory ÷ cost of sales × 365; receivables days = receivables ÷ credit sales × 365; payables days = payables ÷ credit purchases × 365.
- **Gearing** = debt ÷ equity, or debt ÷ (debt + equity). **Interest cover** = operating profit ÷ finance cost.
- **Compare with** last year, budget and similar businesses.
- **Limits:** different policies, inflation, one-off events, year-end figures that are not typical, window dressing.
@talk
A: A ratio on its own is just a number.
B: Right. It needs a friend: last year, a competitor or a target. Then it starts to tell a story.
A: Let's begin with return on capital employed.
B: It asks how hard the money is working. Operating profit over equity plus long-term debt. And it splits in two: margin times asset turnover. A supermarket has a tiny margin but sells very fast. A jeweller has a big margin and sells slowly. Both can earn a good return.
A: Liquidity next.
B: The current ratio asks whether short-term assets cover short-term debts. The quick ratio takes out inventory, because you can't pay wages with unsold sofas.
A: Is higher always better?
B: No. A very high current ratio may mean too much inventory, or customers who aren't paying.
A: Then the days.
B: How long goods sit on the shelf, how long customers take to pay, how long we take to pay suppliers. Watch the bottom of each fraction. Receivables go with sales. Inventory and payables go with cost of sales or purchases.
A: And gearing?
B: How much of the business is funded by debt. High gearing means more risk, because interest must be paid in good years and bad.
A: In the exam, don't stop at "the ratio went up".
B: Say why it might have moved, and whether that is good or bad.
@q
? Operating profit $60,000, equity $300,000, non-current liabilities $100,000. What is ROCE?
+ 15%
- 20%
- 60%
- 12%
= 60,000 ÷ 400,000 = 15%. Operating profit ÷ (equity + long-term debt).
? Current assets $90,000 including inventory $30,000; current liabilities $40,000. What is the quick ratio?
+ 1.5 : 1
- 2.25 : 1
- 0.75 : 1
- 3.0 : 1
= (90,000 − 30,000) ÷ 40,000 = 1.5. Leave out inventory, because it may take time to sell.
? Receivables $24,000 and credit sales $146,000. What are receivables days?
+ 60 days
- 50 days
- 73 days
- 6 days
= 24,000 ÷ 146,000 × 365 = 60. Receivables ÷ credit sales × 365.
? ROCE equals operating margin multiplied by what?
+ Asset turnover
- Gearing
- Interest cover
- The current ratio
= Profit/revenue × revenue/capital employed = profit/capital employed.
? Which would explain a fall in gross profit margin?
+ Supplier price rises not passed on to customers
- Higher office rent
- Higher interest rates
- A rise in sales volume at the same price and unit cost
= Gross margin reflects selling prices and cost of sales only.
? Operating profit $80,000 and finance costs $16,000. What is interest cover?
+ 5 times
- 4 times
- 0.2 times
- 6 times
= 80,000 ÷ 16,000 = 5. Operating profit ÷ finance costs: how many times profit covers interest.
? High gearing mainly means that a company...
+ relies heavily on debt finance and carries more financial risk
- has a large amount of cash
- sells its inventory quickly
- pays large dividends
= Interest must be paid whatever the profit.
? Inventory days rise from 40 to 65. What is a likely cause?
+ Slow-moving or obsolete goods
- Faster sales
- Customers paying late
- Suppliers demanding quicker payment
= Goods are staying longer before being sold.
? Which is a limitation of ratio analysis?
+ Companies may use different accounting policies
- Ratios cannot be compared over time
- Ratios include too much detail
- Ratios always use future figures
= Different policies make comparison between companies harder.
`;
