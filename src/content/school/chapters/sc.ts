// Accounting, Economics, Business Studies and Computer Science for Grades 10 and 11 (School
// Certificate), written for this programme around the Cambridge O Level topics. Format: see ../parse.ts.

export const ACCOUNTING_10 = `
## c1 | The accounting equation and double entry | Every transaction has two sides
- **Assets = owner's capital + liabilities.** It balances after every transaction.
- **Double entry**: each transaction is recorded twice, once as a **debit** and once as a **credit**.
- **Debit** increases assets, expenses and drawings. **Credit** increases liabilities, income and capital.
- Bought goods for cash $200: **debit Purchases, credit Cash**.
- Sold goods on credit to Ali $350: **debit Ali, credit Sales**.
- Owner takes $50 cash for own use: **debit Drawings, credit Cash**.
? Assets are $48 000 and liabilities are $19 000. What is the owner's capital? | $29 000 | $67 000 | $19 000 | $48 000 | 48 000 − 19 000 = 29 000.
? Which entry records goods bought on credit from Riaz? | Debit Purchases, credit Riaz | Debit Riaz, credit Purchases | Debit Cash, credit Riaz | Debit Inventory, credit Cash | Purchases rise (debit) and a liability to Riaz rises (credit).
? Which entry records rent paid by cheque? | Debit Rent, credit Bank | Debit Bank, credit Rent | Debit Rent, credit Cash | Debit Capital, credit Bank | An expense is debited, the bank account is credited.
? The owner takes $80 of goods for personal use. Which entries are made? | Debit Drawings, credit Purchases | Debit Purchases, credit Drawings | Debit Sales, credit Drawings | Debit Cash, credit Capital | Drawings rise and the goods available for sale fall.
? Which account normally has a credit balance? | Sales | Purchases | Motor vehicles | Drawings | Income accounts have credit balances.
? A business repays $500 of its bank loan by cheque. What is the effect? | Assets and liabilities both fall | Assets rise | Capital falls | Only liabilities fall | Bank falls by $500 and so does the loan.
? A customer returns goods sold on credit. Which account is debited? | Sales returns | Purchases returns | Sales | Customer | Debit Sales returns, credit the customer.
? What does a debit balance on a customer's account mean? | The customer owes the business money | The business owes the customer | The customer has paid | The account is closed | It is a trade receivable, an asset.
? Capital at the start is $20 000, profit is $7 500 and drawings are $4 000. What is the closing capital? | $23 500 | $31 500 | $16 500 | $27 500 | 20 000 + 7 500 − 4 000 = 23 500.
? The owner brings a personal van into the business. Which account is credited? | Capital | Motor vehicles | Bank | Drawings | Debit Motor vehicles, credit Capital.
## c2 | Books of prime entry | From documents to journals
- Transactions are first written in **books of prime entry**, using source documents.
- **Sales journal**: credit sales (copy of sales invoice). **Purchases journal**: credit purchases (invoice received).
- **Sales returns journal** and **purchases returns journal**: credit notes.
- **Cash book**: all cash and bank transactions. **Petty cash book**: small payments. **General journal**: everything else.
- **Trade discount** is taken off before recording and is never shown in the ledger. **Cash discount** is for quick payment and is recorded.
- **Imprest system**: at the end of the period the petty cashier gets back exactly what was spent.
? In which book is a credit sale of goods first recorded? | Sales journal | Cash book | General journal | Purchases journal | The sales journal lists credit sales of goods only.
? Which document is used to write up the purchases journal? | Invoice received | Copy of invoice sent | Cheque counterfoil | Bank statement | The supplier's invoice gives the details.
? Goods have a list price of $800 less 25% trade discount. What amount is recorded? | $600 | $800 | $200 | $775 | Only the net amount, 800 − 200, is recorded.
? The petty cash imprest is $100 and $64 has been spent. How much is needed to restore it? | $64 | $36 | $100 | $164 | The imprest is restored by the amount spent.
? Where is the purchase of a machine on credit recorded first? | General journal | Purchases journal | Sales journal | Petty cash book | The purchases journal is only for goods for resale.
? A customer owes $400 and gets 5% cash discount for quick payment. How much is received? | $380 | $395 | $420 | $20 | 5% of 400 = 20. 400 − 20 = 380.
? Discount allowed is... | an expense | an income | an asset | a liability | It is the cost of getting customers to pay early.
? Which book is both a book of prime entry and a ledger account? | Cash book | Sales journal | General journal | Purchases returns journal | It holds the cash and bank accounts.
? What does a credit note received lead to? | An entry in the purchases returns journal | An entry in the sales journal | A payment | An entry in petty cash | We have returned goods to a supplier.
? The sales journal totals $5 200 for May. How is the total posted? | Credit Sales | Debit Sales | Credit Bank | Debit Purchases | Each customer is debited and the total is credited to Sales.
## c3 | Trial balance and errors | What it proves, and what it hides
- A **trial balance** lists all ledger balances. Total debits must equal total credits.
- It helps to find arithmetic errors and to prepare financial statements.
- Some errors **do not affect** it: **omission, commission, principle, original entry, complete reversal, compensating**.
- **Principle**: wrong type of account, for example repairs debited to Machinery.
- **Commission**: right type, wrong person, for example J. Paul instead of P. Paul.
- If totals differ, the difference goes to a **suspense account** until the errors are found.
? Which balance goes in the credit column of a trial balance? | Trade payables | Inventory | Rent paid | Drawings | Liabilities have credit balances.
? Vehicle repairs were debited to Motor vehicles. What type of error is it? | Principle | Commission | Omission | Reversal | An expense was treated as an asset.
? A sale to A. Khan was debited to B. Khan. What type of error is it? | Commission | Principle | Compensating | Original entry | It is the right type of account but the wrong person.
? A purchase of $540 was entered in the journal as $450, and posted as $450. What type of error is it? | Original entry | Commission | Reversal | Principle | Both sides use the same wrong figure.
? Which error WILL make a trial balance disagree? | Only one side of an entry was posted | A sale was left out completely | Debit and credit were reversed | An invoice had the wrong amount | One side is missing, so the totals differ.
? Debits total $62 300 and credits total $61 900. What is entered in the suspense account? | $400 credit | $400 debit | $124 200 credit | $800 credit | $400 is needed on the credit side to balance.
? Rent received of $300 was debited to Rent received and credited to Bank. What type of error is it? | Complete reversal | Omission | Principle | Commission | Both entries are on the wrong side.
? What is the purpose of a trial balance? | To check that total debits equal total credits | To show the profit | To list the customers | To prove there are no errors | It does not prove that there are no errors.
? Which entry corrects wages of $90 debited to Rent? | Debit Wages, credit Rent $90 | Debit Rent, credit Wages $90 | Debit Wages, credit Bank $90 | Debit Suspense, credit Rent $90 | Move the expense to the right account.
? Purchases were overcast by $100 and sales were overcast by $100. What type of error is it? | Compensating | Omission | Original entry | Principle | Two errors cancel each other.
## c4 | Bank reconciliation | Why the cash book and bank statement differ
- The **bank statement** is the bank's record. The **cash book** is ours. They often differ because of timing.
- First **update the cash book**: bank charges, interest, direct debits, dishonoured cheques, credit transfers.
- Then the **reconciliation**: balance as per updated cash book **+ unpresented cheques − uncredited deposits = balance as per bank statement**.
- An **unpresented cheque** is one we wrote, not yet paid by the bank.
- A **dishonoured cheque** is one the bank refuses to pay: the customer owes us again.
- The **updated cash book** balance goes in the statement of financial position.
? Which item is entered in the cash book after seeing the bank statement? | Bank charges | Unpresented cheques | Uncredited deposits | An error made by the bank | We did not know the charges until we saw the statement.
? Updated cash book balance is $1 500, unpresented cheques $300, uncredited deposits $200. What is the bank statement balance? | $1 600 | $1 400 | $2 000 | $1 500 | 1 500 + 300 − 200 = 1 600.
? What is an unpresented cheque? | A cheque we issued that the bank has not yet paid | A cheque that was refused | A cheque we received | A blank cheque | It is in our cash book but not on the statement.
? A customer's cheque for $250 is dishonoured. What do we do? | Credit Bank, debit the customer | Debit Bank, credit the customer | Debit Sales | Nothing | The customer owes the money again.
? Cash book balance is $820. The statement shows charges $15 and a credit transfer received $140, both not recorded. What is the updated balance? | $945 | $965 | $695 | $820 | 820 − 15 + 140 = 945.
? Which figure appears in the statement of financial position? | The updated cash book balance | The bank statement balance | The old cash book balance | The total of unpresented cheques | It includes everything we know at that date.
? On a bank statement, a credit balance means... | the business has money in the bank | the business is overdrawn | the bank has made an error | a cheque was refused | For the bank, our money is a liability.
? What is a standing order? | A fixed regular payment made by the bank | A refused cheque | A cash sale | A bank loan | The customer instructs the bank to pay the same amount each time.
? Why prepare a bank reconciliation? | To find errors and explain differences | To calculate profit | To pay suppliers | To set prices | It also helps to detect fraud.
? A cheque of $68 was entered in our cash book as $86. What happens to our balance when it is corrected? | It rises by $18 | It falls by $18 | It rises by $68 | No change | We had taken away $18 too much.
## c5 | Financial statements of a sole trader | Profit and financial position
- **Income statement**: revenue − cost of sales = **gross profit**. Then + other income − expenses = **profit for the year**.
- **Cost of sales** = opening inventory + purchases − purchases returns + carriage inwards − closing inventory.
- **Carriage inwards** is part of cost of sales. **Carriage outwards** is an expense.
- **Statement of financial position**: non-current assets, current assets, current liabilities, non-current liabilities, capital.
- **Working capital = current assets − current liabilities.**
? Revenue $90 000, opening inventory $8 000, purchases $56 000, closing inventory $10 000. What is the gross profit? | $36 000 | $34 000 | $54 000 | $26 000 | Cost of sales = 8 000 + 56 000 − 10 000 = 54 000. 90 000 − 54 000 = 36 000.
? Where does carriage outwards appear? | As an expense | In cost of sales | As income | In current assets | It is the cost of delivering goods to customers.
? Which item is added to purchases when finding cost of sales? | Carriage inwards | Carriage outwards | Sales returns | Discount received | It is part of the cost of getting goods to the business.
? Current assets are $24 000 and current liabilities are $15 000. What is the working capital? | $9 000 | $39 000 | $15 000 | $1.60 | 24 000 − 15 000 = 9 000.
? Which is a current liability? | Bank overdraft | Five-year loan | Capital | Inventory | An overdraft can be called back at any time.
? Which one is other income? | Rent received | Revenue | Rent paid | Drawings | It does not come from selling goods.
? Gross profit is $42 000, expenses $30 500 and discount received $700. What is the profit for the year? | $12 200 | $11 500 | $10 800 | $72 500 | 42 000 + 700 − 30 500 = 12 200.
? Where are drawings shown? | Deducted from capital | As an expense | In current assets | In cost of sales | They are not a cost of running the business.
? Sales are $75 000 and sales returns $3 000. What is the revenue? | $72 000 | $78 000 | $75 000 | $3 000 | Returns are taken away from sales.
? Closing inventory was valued $2 000 too high. What is the effect? | Profit is $2 000 too high | Profit is $2 000 too low | No effect | Sales are too high | Cost of sales is too low, so profit is too high.
## c6 | Accruals and prepayments | Matching costs to the right year
- The **matching (accruals) principle**: income and expenses belong to the year they relate to, not the year of payment.
- **Accrued expense** (owing): add to the amount paid. It is a **current liability**.
- **Prepaid expense** (paid in advance): deduct from the amount paid. It is a **current asset**.
- For income it is the other way round: income **owing to us** is an asset, income received **in advance** is a liability.
- Example: rent paid $6 500, of which $500 is for next year. Expense = $6 000, prepayment = $500.
? Wages paid are $18 000 and $700 is still owing. What is the expense for the year? | $18 700 | $17 300 | $18 000 | $700 | Add what is owing.
? Insurance paid is $1 200, of which $300 is for next year. What is the expense for the year? | $900 | $1 500 | $1 200 | $300 | Deduct the prepayment.
? How is an accrued expense shown? | As a current liability | As a current asset | As a non-current asset | As capital | The business still has to pay it.
? Rent for 15 months to 31 March is paid: $4 500. The year ends 31 December. What is the prepayment? | $900 | $300 | $3 600 | $1 125 | $300 a month × 3 months = $900.
? Commission received is $2 400 and $200 is still owed to us. What is the income for the year? | $2 600 | $2 200 | $2 400 | $200 | Income earned but not yet received is added.
? Which principle requires accruals and prepayments? | Matching | Money measurement | Consistency | Business entity | Costs are matched with the income of the same period.
? Opening electricity owing $80, paid $950, closing owing $110. What is the expense? | $980 | $920 | $950 | $1 140 | 950 − 80 + 110 = 980.
? Rent received in advance is... | a current liability | a current asset | an expense | a non-current asset | We still owe the tenant the use of the building.
? What happens to profit if an accrued expense is forgotten? | It is too high | It is too low | It does not change | It becomes a loss | Expenses are too low, so profit is overstated.
? A prepaid expense at the end of the year becomes, next year,... | an expense | an income | a liability | capital | It relates to next year, so it is charged then.
`;

export const ACCOUNTING_11 = `
## c1 | Depreciation and disposal | Spreading the cost of an asset
- **Depreciation** spreads the cost of a non-current asset over the years it is used. It is an expense, not cash put aside.
- **Straight line** = (cost − residual value) ÷ years. Same amount each year.
- **Reducing balance** = % × net book value. Less each year.
- **Net book value = cost − accumulated depreciation.**
- Entry: debit Income statement, credit **Provision for depreciation**.
- On sale: **proceeds − net book value** = profit (if +) or loss (if −) on disposal.
? A machine costs $12 000, has a residual value of $2 000 and lasts 5 years. What is the yearly straight-line depreciation? | $2 000 | $2 400 | $2 800 | $10 000 | (12 000 − 2 000) ÷ 5 = 2 000.
? A van costs $20 000. Depreciation is 20% reducing balance. What is the charge in year 2? | $3 200 | $4 000 | $8 000 | $3 600 | Year 1: 4 000. Net book value 16 000. 20% of 16 000 = 3 200.
? Cost is $9 000 and accumulated depreciation is $5 400. What is the net book value? | $3 600 | $14 400 | $5 400 | $9 000 | 9 000 − 5 400 = 3 600.
? An asset with a net book value of $3 000 is sold for $2 600. What is the result? | $400 loss | $400 profit | $2 600 profit | $3 000 loss | Proceeds are less than the net book value.
? Which is a cause of depreciation? | Wear and tear | Inflation of prices | A rise in sales | A bank loan | Others are obsolescence, depletion and the passing of time.
? Why must the same method be used every year? | Consistency, so years can be compared | It is cheaper | The bank asks for it | To raise cash | Changing methods would make profits hard to compare.
? What is the entry for yearly depreciation? | Debit Income statement, credit Provision for depreciation | Debit Provision, credit Bank | Debit Asset, credit Capital | Debit Bank, credit Asset | It is an expense and it reduces the asset's value.
? Which asset is normally not depreciated? | Land | Computers | Vehicles | Machinery | Land does not wear out.
? Which method suits an asset that loses most value in its first years? | Reducing balance | Straight line | Revaluation upwards | None | The charge is highest in year 1.
? The revaluation method is best for... | loose tools | buildings | land | motor cars | Many small items are valued at the start and the end of the year.
## c2 | Irrecoverable debts and provisions | When customers do not pay
- An **irrecoverable debt** is money a customer will never pay. Write it off: debit Irrecoverable debts, credit the customer.
- A **provision for doubtful debts** is an estimate of debts that may not be paid.
- It follows **prudence**: do not overstate assets or profit.
- Only the **change** in the provision goes to the income statement: an increase is an expense, a decrease is income.
- In the statement of financial position: trade receivables **less** provision.
- **Debt recovered**: a written-off debt that is paid after all. It is income.
? Trade receivables are $40 000. A provision of 5% is needed. How much is it? | $2 000 | $200 | $8 000 | $38 000 | 5% of 40 000 = 2 000.
? The provision rises from $900 to $1 150. What goes to the income statement? | $250 expense | $250 income | $1 150 expense | $900 income | Only the increase is charged.
? The provision falls from $800 to $650. What goes to the income statement? | $150 income | $150 expense | $650 expense | $1 450 expense | A decrease is added to gross profit.
? Which entry writes off a debt of $120 from Sam? | Debit Irrecoverable debts, credit Sam | Debit Sam, credit Bank | Debit Sam, credit Sales | Debit Bank, credit Sam | The asset disappears and an expense is recorded.
? Which principle explains the provision for doubtful debts? | Prudence | Business entity | Duality | Realisation | Losses that are likely are recorded early.
? Receivables are $25 000 and the provision is 4%. What net figure is shown? | $24 000 | $26 000 | $25 000 | $1 000 | 25 000 − 1 000 = 24 000.
? Which helps to reduce irrecoverable debts? | Checking a new customer's credit record | Longer credit to everyone | No invoices | Lower prices | Set a credit limit and follow up late payers.
? A debt written off last year is paid. How is it treated? | As income: debt recovered | As a new sale | As a loan | As drawings | Debit Bank, credit Debts recovered.
? What does an ageing schedule show? | How long each debt has been owed | The age of customers | The date of each sale for ten years | The interest rate | Older debts are less likely to be paid.
? If the provision is left out, trade receivables are... | overstated | understated | correct | zero | The asset is shown at more than will probably be received.
## c3 | Partnerships | Sharing profits fairly
- A **partnership agreement** sets capital, profit share, interest on capital and drawings, and salaries.
- **Appropriation account**: profit + interest on drawings − interest on capital − salaries = **residual profit**, shared in the ratio.
- **Fixed capital accounts** stay the same. **Current accounts** record shares of profit and drawings.
- Interest **on a partner's loan** is an expense in the income statement, not an appropriation.
- A partnership usually has **unlimited liability**.
? Profit is $50 000. Salary to Ana $8 000, interest on capital $6 000 in all. What is the residual profit? | $36 000 | $42 000 | $44 000 | $64 000 | 50 000 − 8 000 − 6 000 = 36 000.
? A residual profit of $36 000 is shared 2:1. What is the larger share? | $24 000 | $12 000 | $18 000 | $27 000 | 36 000 ÷ 3 = 12 000. 2 × 12 000 = 24 000.
? Why is interest charged on drawings? | To discourage partners from taking out too much | To pay the bank | To raise prices | To pay staff | It keeps cash in the business.
? Where is a partner's salary shown? | Appropriation account | Expenses in the income statement | Cost of sales | Current assets | It is a share of profit, not a business expense.
? Where is interest on a partner's loan shown? | As an expense in the income statement | In the appropriation account | In cost of sales | In the capital account | It is treated like any other loan interest.
? Interest on capital is 5% on $60 000. How much is it? | $3 000 | $300 | $12 000 | $5 000 | 60 000 × 5% = 3 000.
? Which entry goes on the debit side of a current account? | Drawings | Share of profit | Interest on capital | Salary | Drawings reduce what the business owes the partner.
? What does a debit balance on a partner's current account mean? | The partner has taken out more than earned | The partner has a large profit | An asset was sold | The capital has grown | The partner owes the business.
? Which is an advantage of a partnership over a sole trader? | More capital and skills | Unlimited liability | Profits are shared | Slower decisions | Several owners bring more money and ideas.
? Without an agreement, profits are usually shared... | equally | by age | by capital | by hours worked | That is the usual rule in partnership law.
## c4 | Clubs and societies | Accounts without a profit aim
- A club exists for its members, not for profit.
- **Receipts and payments account**: a summary of the cash book.
- **Income and expenditure account**: like an income statement. The result is a **surplus** or a **deficit**.
- **Accumulated fund** is the club's capital: assets − liabilities.
- **Subscriptions for the year** = received − owing at start + owing at end + prepaid at start − prepaid at end.
- A bar, café or competition may have its own **trading account**.
? What is a club's capital called? | Accumulated fund | Surplus | Owner's equity | Share capital | It is assets less liabilities.
? What is the club's word for profit? | Surplus | Deficit | Fund | Subscription | Income greater than expenditure is a surplus.
? Subscriptions received $4 800, owing at the start $200, owing at the end $350. What is the income for the year? | $4 950 | $4 650 | $5 350 | $4 800 | 4 800 − 200 + 350 = 4 950.
? Which account is a summary of the club's cash book? | Receipts and payments account | Income and expenditure account | Statement of financial position | Trading account | It shows cash only, with opening and closing balances.
? Subscriptions paid in advance by members are... | a current liability | a current asset | income for this year | a non-current asset | The club still owes those members a service.
? Which item is NOT in the income and expenditure account? | Purchase of equipment | Depreciation of equipment | Rent | Subscriptions | Buying an asset is capital expenditure.
? A club has assets $30 000 and liabilities $4 500. What is the accumulated fund? | $25 500 | $34 500 | $30 000 | $4 500 | 30 000 − 4 500 = 25 500.
? Income is $9 200 and expenditure is $9 900. What is the result? | $700 deficit | $700 surplus | $19 100 surplus | Break-even | More was spent than earned.
? Café sales $6 000, cost of sales $3 700, café wages $1 200. What is the café profit? | $1 100 | $2 300 | $4 800 | $3 500 | 6 000 − 3 700 − 1 200 = 1 100.
? What is a subscription? | A yearly payment by members | A loan from the bank | A fine | A prize | It gives the right to use the club.
## c5 | Manufacturing accounts and limited companies | Making goods, sharing ownership
- **Prime cost** = direct materials + direct labour + direct expenses.
- **Cost of production** = prime cost + factory overheads + opening work in progress − closing work in progress.
- Factory overheads: factory rent, supervisors, depreciation of machinery.
- A **limited company** is a separate legal person. Shareholders have **limited liability**.
- **Ordinary shares**: vote, dividend varies. **Preference shares**: fixed dividend paid first, usually no vote. **Debentures**: long-term loans with fixed interest.
- **Equity** = share capital + general reserve + retained earnings.
? Direct materials $30 000, direct labour $22 000, royalties $3 000. What is the prime cost? | $55 000 | $52 000 | $33 000 | $49 000 | Royalties are a direct expense. 30 + 22 + 3 = 55 thousand.
? Prime cost $55 000, factory overheads $18 000, opening WIP $4 000, closing WIP $5 000. What is the cost of production? | $72 000 | $74 000 | $73 000 | $82 000 | 55 + 18 + 4 − 5 = 72 thousand.
? Which is a factory overhead? | Factory supervisor's salary | Raw materials | Office rent | Delivery to customers | It cannot be traced to one product.
? Who are the owners of a limited company? | Ordinary shareholders | Debenture holders | Directors only | Managers | Ordinary shareholders own the equity.
? What do debenture holders receive? | Fixed interest | A share of profit | A vote | A salary | They are lenders, not owners.
? 200 000 ordinary shares of $1 and a dividend of $0.05 a share. What is the total dividend? | $10 000 | $1 000 | $100 000 | $40 000 | 200 000 × 0.05 = 10 000.
? Which is part of equity? | Retained earnings | Debentures | Trade payables | Bank overdraft | They are profits kept in the company for shareholders.
? Who is paid a dividend first? | Preference shareholders | Ordinary shareholders | Employees | Customers | Preference shares have priority and a fixed rate.
? Cost of production is $72 000 for 9 000 units. What is the unit cost? | $8 | $9 | $0.13 | $63 | 72 000 ÷ 9 000 = 8.
? What does limited liability mean for a shareholder? | The most they can lose is what they invested | They pay all the debts | They cannot sell shares | They get a fixed dividend | Their personal property is protected.
## c6 | Ratios and principles | Judging a business
- **Gross margin** = gross profit ÷ revenue × 100. **Profit margin** = profit for the year ÷ revenue × 100.
- **ROCE** = profit before interest ÷ capital employed × 100.
- **Current ratio** = current assets ÷ current liabilities. **Liquid (acid test) ratio** leaves out inventory.
- **Inventory turnover** = cost of sales ÷ average inventory (times).
- **Trade receivables turnover** = trade receivables ÷ credit sales × 365 (days).
- Principles: business entity, duality, money measurement, going concern, matching, prudence, consistency, materiality.
? Gross profit is $30 000 on revenue of $120 000. What is the gross margin? | 25% | 40% | 20% | 4% | 30 000 ÷ 120 000 × 100 = 25%.
? Current assets $45 000 (inventory $15 000), current liabilities $20 000. What is the liquid ratio? | 1.5 : 1 | 2.25 : 1 | 3 : 1 | 0.75 : 1 | (45 000 − 15 000) ÷ 20 000 = 1.5.
? Cost of sales $96 000 and average inventory $12 000. What is the inventory turnover? | 8 times | 0.125 times | 12 times | 6 times | 96 000 ÷ 12 000 = 8.
? Trade receivables $10 000 and credit sales $73 000. How many days do customers take? | 50 days | 7.3 days | 73 days | 36 days | 10 000 ÷ 73 000 × 365 = 50.
? Which ratio measures the ability to pay short-term debts? | Current ratio | Gross margin | ROCE | Inventory turnover | It compares current assets with current liabilities.
? Gross margin stays the same but profit margin falls. What is the likely reason? | Expenses have risen | Selling prices fell | Purchases cost more | Inventory was stolen | The change is below gross profit.
? The owner's house is not in the business accounts. Which principle is this? | Business entity | Materiality | Prudence | Consistency | The business and its owner are separate.
? A stapler is treated as an expense, though it will last years. Which principle is this? | Materiality | Going concern | Duality | Realisation | The amount is too small to matter.
? Profit before interest is $18 000 and capital employed is $150 000. What is the ROCE? | 12% | 8.3% | 15% | 27% | 18 000 ÷ 150 000 × 100 = 12%.
? Why may a comparison of two firms' ratios mislead? | They may use different accounting policies | Ratios are never exact | Firms never publish accounts | Ratios use money | Methods, size and type of business may differ.
`;

export const ECONOMICS_10 = `
## c1 | The basic economic problem | Scarcity, choice and opportunity cost
- Resources are **finite**, wants are **infinite**. This is the **basic economic problem**.
- Factors of production and rewards: **land** (rent), **labour** (wages), **capital** (interest), **enterprise** (profit).
- **Opportunity cost** is the next best alternative given up.
- A **production possibility curve (PPC)** shows the most that can be made of two goods with all resources used well.
- A point **inside** the curve: resources are wasted. **Outside**: not possible yet.
- The curve moves **outwards** when there are more or better resources.
? What is the basic economic problem? | Unlimited wants and limited resources | Too much money | Too few banks | High taxes | Every society must choose what, how and for whom to produce.
? What is the reward for enterprise? | Profit | Wages | Rent | Interest | Entrepreneurs earn profit for taking risks.
? A point inside a PPC means that... | some resources are unused or badly used | output is impossible | the economy has grown | prices are high | More of both goods could be made.
? What would shift a PPC outwards? | Better training of workers | More unemployment | A cyclone destroying factories | People leaving the country | The quality of labour rises.
? A government builds a hospital instead of a road. What is the road? | The opportunity cost | The benefit | A free good | A subsidy | It is the next best alternative given up.
? A tractor is an example of which factor? | Capital | Land | Labour | Enterprise | Capital is man-made and used to produce.
? Which one is a free good? | Sea air | Tap water | Bus travel | Bread | It has no opportunity cost.
? Moving along a PPC from A to B means... | making more of one good and less of the other | economic growth | more resources | more of both goods | Resources are moved from one use to the other.
? The economy can make 100 cars and 40 boats, or 80 cars and 50 boats. What is the opportunity cost of 10 more boats? | 20 cars | 80 cars | 10 cars | 100 cars | Cars fall from 100 to 80.
? Which question is NOT one of the three basic economic questions? | Who should be president? | What to produce? | How to produce? | For whom to produce? | Economics asks what, how and for whom.
## c2 | Demand, supply and price | How a market works
- **Demand** falls as price rises. A price change moves us **along** the curve.
- Demand **shifts** with income, taste, population, advertising, and prices of **substitutes** and **complements**.
- **Supply** rises as price rises. It shifts with costs, technology, taxes, subsidies and weather.
- **Equilibrium**: quantity demanded = quantity supplied.
- Price above equilibrium: **surplus**. Price below: **shortage**.
? Which would shift the demand curve for buses to the right? | A rise in petrol prices for cars | A rise in bus fares | Fewer passengers | A bus strike | Cars and buses are substitutes.
? A tax is put on a good. What happens to its supply curve? | It shifts left (upwards) | It shifts right | It does not move | It becomes flat | The tax raises the costs of producers.
? Price is above equilibrium. What appears? | A surplus | A shortage | A monopoly | A subsidy | Sellers offer more than buyers want.
? What causes a movement along a demand curve? | A change in the good's own price | A change in income | A change in taste | A change in population | Other factors shift the whole curve.
? Demand rises while supply stays the same. What happens? | Price and quantity rise | Price falls, quantity rises | Price rises, quantity falls | Both fall | The demand curve shifts right along the supply curve.
? Better machines are used to make shoes. What happens to the price of shoes? | It falls | It rises | It stays the same | It becomes zero | Supply shifts right.
? Which pair are complements? | Cars and petrol | Tea and coffee | Butter and margarine | Bus and metro | They are used together.
? A drought hits onion farms. What is the effect on the market? | Higher price, lower quantity | Lower price, higher quantity | Lower price, lower quantity | Higher price, higher quantity | Supply shifts left.
? What does a subsidy to producers do? | Shifts supply right and lowers price | Shifts supply left | Shifts demand left | Raises price | It cuts the cost of production.
? What is market demand? | The sum of all individual demands | One person's demand | Total supply | The demand of the government | Add the quantities wanted by all buyers at each price.
## c3 | Elasticity | How strongly quantity reacts
- **PED** = % change in quantity demanded ÷ % change in price. It is negative.
- Ignoring the sign: more than 1 is **elastic**, less than 1 is **inelastic**, equal to 1 is **unitary**.
- Elastic: many substitutes, luxury, large part of income. Inelastic: few substitutes, necessity, habit.
- Inelastic demand: raise price and **revenue rises**. Elastic demand: raise price and **revenue falls**.
- **PES** = % change in quantity supplied ÷ % change in price. It is higher when there is spare capacity, stock or time.
? Price rises 10% and quantity demanded falls 5%. What is the PED? | −0.5 | −2 | −5 | −50 | −5 ÷ 10 = −0.5. Demand is inelastic.
? PED is −2.5. How is demand described? | Elastic | Inelastic | Unitary | Perfectly inelastic | The size is more than 1.
? Demand is inelastic. What should a firm do to raise revenue? | Raise the price | Lower the price | Keep the price | Give a discount | Quantity falls by less, in percent, than the price rises.
? Which good is likely to have inelastic demand? | Salt | One brand of cola | Holidays abroad | Designer bags | It is cheap, necessary and has few substitutes.
? Price falls from $10 to $8 and sales rise from 100 to 150. What is the PED? | −2.5 | −0.4 | −2 | −0.5 | +50% ÷ −20% = −2.5.
? Why is the supply of fresh vegetables inelastic in the short run? | They take time to grow and cannot be stored long | They are cheap | Demand is high | Farmers do not like profit | Farmers cannot react at once.
? Which good would a government tax to raise the most money? | One with inelastic demand | One with elastic demand | One with no demand | One with many substitutes | People keep buying it, so revenue is high.
? Price rises 20% and quantity supplied rises 30%. What is the PES? | 1.5 | 0.67 | 0.5 | 10 | 30 ÷ 20 = 1.5.
? Over a longer time, demand for petrol becomes... | more elastic | less elastic | perfectly inelastic | zero | People can change cars or move closer to work.
? PED is exactly −1 and the price rises. What happens to revenue? | It does not change | It rises | It falls | It doubles | Quantity falls by the same percentage.
## c4 | Market failure and government | When markets go wrong
- **Market failure**: the free market does not use resources in the best way for society.
- **External costs** hurt third parties (pollution). **External benefits** help them (vaccination).
- **Social cost = private cost + external cost.** **Social benefit = private benefit + external benefit.**
- **Merit goods** are under-consumed (education). **Demerit goods** are over-consumed (cigarettes).
- **Public goods** are non-excludable and non-rival (street lights). Private firms do not supply them because of **free riders**.
- Government tools: **taxes, subsidies, maximum and minimum prices, laws, state provision**.
? A factory's smoke makes neighbours ill. What is this? | An external cost | A private cost | An external benefit | A subsidy | People outside the deal suffer.
? Which is a public good? | Street lighting | A cinema seat | A loaf of bread | A private lesson | Nobody can be kept out and one person's use does not reduce another's.
? Which is a merit good? | Vaccination | Alcohol | Sweets | Petrol | People may not see its full benefit, so too little is used.
? Private cost is $40 and external cost is $15. What is the social cost? | $55 | $25 | $40 | $15 | 40 + 15 = 55.
? A maximum price is set below equilibrium. What is the likely result? | A shortage | A surplus | More supply | No effect | Buyers want more and sellers offer less.
? How can a government reduce the use of a demerit good? | Tax it | Subsidise it | Advertise it | Give it away | A higher price lowers consumption.
? What is a free rider? | Someone who uses a good without paying | A bus passenger with a ticket | A producer | A tax collector | This is why firms do not provide public goods.
? A minimum wage is set above equilibrium. What may happen? | Some unemployment | A shortage of workers | Lower wages | More demand for workers | Firms want fewer workers and more people look for jobs.
? Which is an external benefit of education? | A more productive and healthy society | A higher salary for the student | School fees | The cost of books | It benefits people beyond the student.
? In a mixed economy, resources are allocated by... | markets and the government | the government only | markets only | tradition only | Mauritius is a mixed economy.
## c5 | Money, banks, workers and firms | The people who make choices
- **Money** is a medium of exchange, store of value, unit of account and standard of deferred payment.
- The **central bank** issues currency, is banker to the government and to banks, and sets the key interest rate.
- **Wages** depend on demand and supply of labour. Rare skills and high demand mean higher pay.
- **Specialisation** (division of labour) raises output but can be boring and makes workers dependent.
- **Trade unions** bargain for better pay and conditions.
- **Economies of scale**: average cost falls as a firm grows (bulk buying, better machines). Too big can bring **diseconomies**.
? Which is a function of a central bank? | Setting the key interest rate | Giving mortgages to families | Selling insurance | Running shops | In Mauritius this is the Bank of Mauritius.
? Why do surgeons earn more than cleaners? | Few people have the skills | Hospitals are bigger | Cleaners do not work | Surgeons work outdoors | Supply is low and demand is high.
? Which is a disadvantage of specialisation for a worker? | Boredom | Higher output | Better skill | Higher pay | The same task is repeated all day.
? A firm buys raw materials in bulk at a lower price. What is this? | A purchasing economy of scale | A diseconomy of scale | A fixed cost | An external cost | Average cost falls with size.
? Total cost is $5 000 for 250 units. What is the average cost? | $20 | $25 | $50 | $4 750 | 5 000 ÷ 250 = 20.
? Fixed cost $800, variable cost $3 a unit, output 200. What is the total cost? | $1 400 | $803 | $600 | $1 000 | 800 + 3 × 200 = 1 400.
? What is a monopoly? | One firm supplies the whole market | Many small firms | Two firms sharing | A state school | It has power over price.
? What is the main aim of a trade union? | Protect members' pay and conditions | Set taxes | Raise profits | Issue money | It bargains with employers for its members.
? Which one is a diseconomy of scale? | Poor communication in a very large firm | Bulk buying | Cheaper loans | Better machines | Average cost rises when the firm is too big to manage well.
? What usually happens to saving when interest rates rise? | It rises | It falls | It stops | It does not change | The reward for saving is higher.
## c6 | Market structure and types of firms | From small shops to multinationals
- **Competitive markets**: many sellers, similar products, easy entry, low prices.
- **Monopoly**: one main seller, high **barriers to entry**, higher price, but may invest in research.
- Firms grow **internally** (new branches) or **externally** (mergers).
- **Horizontal** merger: same stage, same industry. **Vertical**: different stage. **Conglomerate**: different industry.
- **Small firms** survive: niche markets, personal service, flexibility.
- **Labour-intensive** production uses many workers, **capital-intensive** uses many machines.
? Two banks join together. What type of merger is this? | Horizontal | Vertical backward | Vertical forward | Conglomerate | Same industry and same stage.
? A juice maker buys an orange farm. What type of merger is this? | Vertical backward | Vertical forward | Horizontal | Conglomerate | It moves towards the raw material.
? Which is a barrier to entry? | Very high start-up cost | Many buyers | Low prices | Free information | New firms cannot afford to enter.
? Why do some small firms survive? | They serve a niche market | They have huge economies of scale | They pay no costs | They have no customers | Personal and special service keeps customers.
? Which is a feature of a competitive market? | Many sellers | One seller | High barriers | No choice | Firms must keep prices low and quality high.
? Which production is labour-intensive? | Hand-made baskets | An oil refinery | A power station | A car factory with robots | Workers are the main input.
? A possible advantage of a monopoly to consumers is... | more spending on research | higher prices | less choice | poor quality | Large profits can pay for innovation.
? Why might a firm replace workers with machines? | Wages rise and machines get cheaper | Machines need holidays | Workers cost nothing | Output will fall | Firms compare the cost and output of each factor.
? A car maker buys a food company. What type of merger is this? | Conglomerate | Horizontal | Vertical backward | Vertical forward | The industries are not related.
? What is a multinational company? | A firm that produces in more than one country | A firm that exports one good | A state firm | A firm with foreign customers only | It has operations in several countries.
`;

export const ECONOMICS_11 = `
## c1 | Government and the economy | Aims and budgets
- Main aims: **economic growth, low unemployment, stable prices, balance of payments stability, fairer income** and a clean environment.
- Aims can **conflict**: fast growth may bring inflation and pollution.
- **Fiscal policy**: government spending and taxes. **Monetary policy**: interest rates and money supply. **Supply-side policy**: training, competition, better roads.
- **Direct taxes** are on income and profit. **Indirect taxes** are on spending (VAT).
- **Progressive** tax takes a larger % from higher incomes. **Regressive** takes a larger % from lower incomes.
- **Budget deficit**: spending is more than revenue. **Surplus**: the opposite.
? Which one is a direct tax? | Income tax | VAT | Customs duty | Tax on alcohol | It is paid directly from income.
? A tax takes 10% of low incomes and 25% of high incomes. What is it? | Progressive | Regressive | Proportional | Indirect | The rate rises with income.
? The government spends $320m and collects $290m. What is the result? | A deficit of $30m | A surplus of $30m | A balanced budget | A deficit of $610m | 290 − 320 = −30.
? Which is an expansionary fiscal policy? | Cutting income tax | Raising VAT | Raising interest rates | Cutting spending on schools | People have more to spend, so total demand rises.
? Which is a tool of monetary policy? | Interest rates | Income tax | Pensions | School building | The central bank uses it.
? Why is VAT often regressive? | Poor families spend a larger share of their income | It is only on luxuries | Rich people are exempt | It is on income | The same tax takes a bigger part of a small income.
? Which is a supply-side policy? | Training workers | Raising interest rates | Printing money | Raising income tax | It increases the economy's ability to produce.
? Which two aims often conflict? | Low unemployment and low inflation | Growth and more jobs | Exports and jobs | Education and productivity | High demand creates jobs but may push up prices.
? What do higher interest rates usually do? | Reduce borrowing and spending | Increase borrowing | Lower saving | Increase inflation at once | Loans cost more and saving pays more.
? Why do governments spend on roads and ports? | To support business and growth | To reduce trade | To raise costs | To create inflation | Good infrastructure cuts firms' costs.
## c2 | Inflation and unemployment | Prices and jobs
- **Inflation** is a sustained rise in the general price level. It is measured with the **Consumer Price Index (CPI)**.
- **Demand-pull**: too much spending. **Cost-push**: higher costs (oil, wages, imports).
- Losers: people on fixed incomes, savers. Winners: borrowers.
- **Unemployment rate** = unemployed ÷ labour force × 100.
- Types: **frictional** (between jobs), **structural** (industry declines), **cyclical** (low demand), **seasonal**.
- Costs: lost output, lower tax revenue, poverty, lost skills.
? The CPI rises from 120 to 126. What is the inflation rate? | 5% | 6% | 4.8% | 20% | 6 ÷ 120 × 100 = 5%.
? The labour force is 600 000 and 42 000 are unemployed. What is the unemployment rate? | 7% | 14% | 4.2% | 70% | 42 000 ÷ 600 000 × 100 = 7%.
? The price of imported oil rises and all prices follow. What type of inflation is it? | Cost-push | Demand-pull | Deflation | Seasonal | Firms' costs have risen.
? Workers lose jobs because sugar mills close for good. What type is this? | Structural | Frictional | Seasonal | Voluntary | The structure of the economy has changed.
? Who gains from unexpected inflation? | Borrowers | Savers | Pensioners on fixed incomes | Lenders | The real value of the debt falls.
? What is deflation? | A sustained fall in the general price level | A slower rise in prices | A rise in wages | A fall in one price | Prices in general go down.
? Inflation falls from 6% to 3%. What happens to prices? | They rise more slowly | They fall | They stay the same | They halve | Prices still rise, by 3%.
? A graduate takes two months to choose a first job. What type of unemployment is this? | Frictional | Structural | Cyclical | Seasonal | It is the time between leaving one place and starting another.
? Which policy would reduce cyclical unemployment? | Higher government spending | Higher taxes | Higher interest rates | Fewer schools | It raises total demand.
? Your wage rises 4% and prices rise 6%. What happens to your real income? | It falls | It rises | It does not change | It doubles | You can buy less than before.
## c3 | Growth and living standards | Is life getting better?
- **GDP** is the value of all goods and services produced in a country in a year.
- **Real GDP** removes inflation. **GDP per head** = GDP ÷ population.
- **Recession**: real GDP falls for two quarters in a row.
- Growth comes from more or better labour, capital, land and technology.
- GDP per head does not show how income is shared, free time, pollution or unpaid work.
- **HDI** (Human Development Index) joins income, education and life expectancy.
? GDP is $15 billion and the population is 1.25 million. What is GDP per head? | $12 000 | $1 200 | $18 750 | $120 000 | 15 000 million ÷ 1.25 million = 12 000.
? What does "real" GDP mean? | Adjusted for inflation | In foreign currency | Before tax | Per person | It shows the change in output, not in prices.
? Which three things make up the HDI? | Income, education, life expectancy | Income, exports, tax | Jobs, prices, trade | Food, water, housing | It is a wider measure than GDP.
? What is a recession? | A fall in real GDP for two quarters running | A rise in prices | A budget surplus | A rise in population | Output, jobs and incomes fall.
? Why can GDP per head mislead? | It hides how income is shared | It is too small | It counts people | It has no units | A few very rich people can raise the average.
? Which is a cost of rapid growth? | Pollution | Higher incomes | More jobs | More tax revenue | Resources are used up and waste rises.
? Which would raise a country's long-run growth? | Better education | More holidays | Fewer machines | Less saving | It improves the quality of labour.
? Nominal GDP grows 8% and prices grow 5%. What is real growth, roughly? | 3% | 13% | 1.6% | 40% | 8 − 5 = 3.
? Which activity is NOT counted in GDP? | A parent cooking at home | A restaurant meal | A bus ticket | A doctor's fee | It is unpaid.
? What does the life expectancy of a country show? | How long a newborn can expect to live | The age of retirement | The oldest person | The average age | It reflects health and living conditions.
## c4 | Population and development | People and progress
- **Population growth** = births − deaths + net migration.
- **Ageing population**: more pensioners, fewer workers, higher health spending. Mauritius is ageing.
- **Dependency ratio** compares people who do not work with those who do.
- **Less developed economies** often have low income, more farming, high birth rates, poor infrastructure.
- **Absolute poverty**: cannot meet basic needs. **Relative poverty**: much poorer than others in the same country.
- Remedies: education, jobs, benefits, progressive taxes, foreign aid and investment.
? What is an effect of an ageing population? | Higher spending on pensions | More schools needed | A larger labour force | Lower health costs | There are fewer workers for each pensioner.
? Births 14 000, deaths 11 000, net migration −1 000. What is the change in population? | +2 000 | +4 000 | +3 000 | −2 000 | 14 000 − 11 000 − 1 000 = 2 000.
? What is absolute poverty? | Not having enough for basic needs | Being poorer than a neighbour | Having no car | Earning the average | Food, clean water and shelter are missing.
? Which often lowers birth rates? | Better education of women | Less health care | Fewer jobs | Lower age of marriage | Women marry later and plan their families.
? In which sector do most people work in the least developed countries? | Primary | Secondary | Tertiary | Finance | Farming is the main job.
? What is net migration? | Immigrants minus emigrants | Births minus deaths | Emigrants plus immigrants | Tourists minus residents | It can be positive or negative.
? Which policy reduces relative poverty? | Progressive taxation with benefits | Regressive taxes | Cutting minimum wage | Closing public hospitals | Income is moved from rich to poor.
? Which is a possible benefit of immigration? | More workers and skills | A higher average age | Fewer customers | Fewer ideas | Migrants often fill labour shortages.
? Why does high infant mortality lead to high birth rates? | Parents fear losing children | Babies are cheap | Schools are free | Taxes are low | Families have more children to make sure some survive.
? Which one is foreign direct investment? | A foreign firm builds a hotel in Mauritius | A tourist buys a hat | A bank gives a home loan | A family sends money abroad | It brings capital, jobs and skills.
## c5 | International trade | Why countries trade
- Countries **specialise** in what they do best, then trade. Total output rises.
- Benefits: more choice, lower prices, larger markets, economies of scale.
- **Protection**: **tariffs** (taxes on imports), **quotas** (limits), **subsidies** to local firms, **embargoes**.
- Reasons: protect infant industries and jobs, prevent dumping. Costs: higher prices, less choice, retaliation.
- **Dumping**: selling abroad below cost.
- **Globalisation** makes countries more linked. Mauritius trades within **SADC, COMESA** and with the EU.
? What is a tariff? | A tax on imports | A limit on quantity | A ban | A gift to exporters | It makes imports dearer.
? What is a quota? | A limit on the quantity imported | A tax | A subsidy | A currency | Only a fixed amount may enter.
? Which reason supports protection? | Helping an infant industry to grow | Lower prices for consumers | More choice | More competition | New firms may need time to become efficient.
? What is dumping? | Selling goods abroad below cost | Throwing waste in the sea | Closing a port | Buying in bulk | It can destroy local producers.
? Who loses from a tariff on imported shoes? | Consumers | Local shoe makers | The government | Local shoe workers | They pay higher prices.
? What is a benefit of specialisation between countries? | Higher total output | Total self-sufficiency | Less trade | Fewer goods | Each country uses its resources where they are most productive.
? Another country answers our tariff with its own. What is this called? | Retaliation | Dumping | Devaluation | Integration | Our exporters then suffer.
? Which is a risk of depending on one export? | A fall in its world price hurts the whole economy | Too much choice | Low skills everywhere | No imports | This is why Mauritius diversified from sugar.
? What does free trade mean? | Trade without tariffs or quotas | Goods cost nothing | Only exports | Trade by the state | Barriers are removed.
? Which one is a regional trade group that includes Mauritius? | COMESA | ASEAN | NAFTA | MERCOSUR | It is the Common Market for Eastern and Southern Africa.
## c6 | Exchange rates and the balance of payments | Money across borders
- An **exchange rate** is the price of one currency in terms of another.
- **Appreciation**: the currency gains value. Exports become dearer and imports cheaper. **Depreciation**: the reverse.
- The **current account** has trade in goods, trade in services, primary income and secondary income.
- **Deficit**: more money goes out than comes in.
- Remedies: depreciation, protection, less spending, better quality and productivity.
? $1 was Rs 44 and is now Rs 46. What has happened to the rupee? | It has depreciated | It has appreciated | It is unchanged | It is fixed | More rupees are needed for each dollar.
? The rupee depreciates. What happens to a hotel's price for a European tourist? | It gets cheaper | It gets dearer | It does not change | It doubles | Each euro buys more rupees.
? In which part of the current account is tourism? | Trade in services | Trade in goods | Primary income | Secondary income | Tourists buy services here.
? Exports of goods $2bn, imports of goods $5bn, exports of services $3bn, imports of services $2bn. What is the balance of trade in goods and services? | −$2bn | −$3bn | +$1bn | +$2bn | (2 − 5) + (3 − 2) = −2.
? A currency appreciates. What is the likely effect? | Imports become cheaper | Exports become cheaper abroad | Tourism becomes cheaper for visitors | Inflation rises | Each unit buys more foreign currency.
? What determines a floating exchange rate? | Demand and supply of the currency | The price of gold only | Parliament | The weather | It moves in the foreign exchange market.
? Money sent home by Mauritians working abroad is part of... | secondary income | trade in goods | trade in services | capital goods | It is a transfer.
? A £20 book when £1 = Rs 58 costs... | Rs 1 160 | Rs 78 | Rs 290 | Rs 1 058 | 20 × 58 = 1 160.
? Why may a depreciation cause inflation? | Imported goods cost more | Exports stop | Wages fall | Taxes fall | Mauritius imports most of its food and fuel.
? Which would help to reduce a current account deficit? | Better quality exports | Buying more imports | A higher exchange rate | Fewer tourists | More money would come in from abroad.
`;

export const BUSINESS_10 = `
## c1 | Business activity | Purpose, added value and objectives
- Businesses combine factors of production to make goods and services that satisfy wants.
- **Added value** = selling price − cost of bought-in materials. A brand, design or service can raise it.
- Sectors: **primary, secondary, tertiary**. **De-industrialisation** is the decline of the secondary sector.
- Objectives: **survival, profit, growth, market share, service to the community**. They change over time.
- **Stakeholders** have different aims: owners want profit, workers want security, customers want quality.
? A baker buys ingredients for $3 and sells the cake for $11. What is the added value? | $8 | $14 | $11 | $3 | 11 − 3 = 8.
? What is the main aim of a new business in its first year? | Survival | Paying high dividends | Opening abroad | Buying competitors | Many new firms fail early because cash runs out.
? Which stakeholder wants regular payment for materials? | Suppliers | Customers | The local community | Competitors | They sell to the business.
? How could a café increase added value? | Offer a pleasant room and good service | Use costlier beans at the same price | Lower its prices | Close early | Customers pay more for the experience.
? Which business is in the secondary sector? | A furniture maker | A forest company | A bank | A bus company | It turns wood into finished goods.
? What is market share? | A firm's sales as a percentage of total market sales | The number of shares | Total market sales | The price of a share | It shows how big a firm is in its market.
? A firm's sales are $2m in a market of $16m. What is its market share? | 12.5% | 8% | 32% | 14% | 2 ÷ 16 × 100 = 12.5%.
? Which objective would a social enterprise have besides profit? | Helping people or the environment | Hiding costs | Paying no wages | Avoiding customers | It uses its profit for a social aim.
? When may stakeholder aims conflict? | Higher wages reduce profit | Better quality pleases customers | Growth creates jobs | Safe work pleases workers | Owners and workers want different things.
? What does specialisation in a factory increase? | Output per worker | The number of managers | Boredom only | Prices | Workers become quick at one task.
## c2 | Business ownership and growth | Choosing the right form
- **Sole trader**, **partnership**, **private limited company** (shares sold privately), **public limited company** (shares sold to the public), **franchise**, **joint venture**.
- **Unincorporated** businesses have unlimited liability. **Incorporated** ones are separate legal persons.
- **Franchisee** pays to use a known brand and system. **Franchisor** gets fees and fast growth.
- Size is measured by employees, sales value, output or capital employed. **Profit does not measure size.**
- Growth: **internal** or **external** (merger, takeover).
? Which type can sell shares to the general public? | Public limited company | Private limited company | Partnership | Sole trader | Its shares are traded on a stock exchange.
? Which is an advantage for a franchisee? | A known brand and support | Total freedom | No fees | All decisions are theirs | The idea is already tested.
? Which is NOT a good measure of business size? | Profit | Number of employees | Value of sales | Capital employed | A small firm can make a big profit.
? What does "separate legal identity" mean? | The company can own things and be sued itself | It has no owners | It pays no tax | It has two names | The company is different from its shareholders in law.
? Two firms share the cost and risk of one project. What is this? | A joint venture | A takeover | A franchise | A sole trader | It is common when entering a foreign market.
? Which is a disadvantage of a public limited company? | It must publish its accounts | It cannot raise capital | It has unlimited liability | It has one owner | Competitors can read them.
? A sole trader wants limited liability and to keep control in the family. Which form suits? | Private limited company | Public limited company | Partnership | Franchise | Shares are sold only with the owners' agreement.
? A supermarket buys a dairy farm. What type of growth is this? | Backward vertical integration | Forward vertical integration | Horizontal integration | Internal growth | It moves towards the supplier.
? Why do some owners keep their business small? | To keep control and avoid stress | To pay more tax | To lose customers | To have more managers | Not every owner wants to grow.
? Which is a cause of business failure? | Poor cash flow | Good planning | Loyal customers | Trained staff | A profitable firm can still run out of cash.
## c3 | Managing people | Motivation, structure and communication
- **Taylor**: money motivates. **Maslow**: five levels of needs, from food to self-fulfilment. **Herzberg**: hygiene factors stop unhappiness, motivators (achievement, recognition) drive effort.
- **Financial rewards**: wage, piece rate, commission, bonus, profit sharing. **Non-financial**: job rotation, enrichment, teams, training.
- **Span of control**: number of people directly under a manager. **Chain of command**: path of orders.
- Leadership: **autocratic, democratic, laissez-faire**.
- Training: **induction, on-the-job, off-the-job**.
- **Dismissal** is for bad conduct. **Redundancy** is when the job is no longer needed.
? A worker is paid $2 for each shirt made. What is this method? | Piece rate | Salary | Commission | Bonus | Pay depends on output.
? What is at the bottom of Maslow's hierarchy? | Physiological needs | Esteem | Self-actualisation | Social needs | Food, water, rest and shelter come first.
? According to Herzberg, which one is a motivator? | Achievement | Pay | Working conditions | Company rules | Motivators come from the work itself.
? A manager directly controls six people. What is six? | The span of control | The chain of command | The number of levels | The delegation | A wide span means many people under each manager.
? Which leader decides alone and gives orders? | Autocratic | Democratic | Laissez-faire | Delegating | It is quick, but workers may feel ignored.
? A job disappears because a machine replaces it. What is this called? | Redundancy | Dismissal | Resignation | Retirement | It is not the worker's fault.
? What is induction training? | Introducing a new worker to the business | Training abroad | Learning by watching for years | A final exam | It covers people, rules and safety.
? Which is an advantage of off-the-job training? | Workers learn from experts away from work pressure | Output continues as normal | It is free | No travel | But output is lost while they are away.
? What is delegation? | Passing authority to a subordinate | Giving a pay rise | Moving to a new office | Removing a manager | The manager stays responsible.
? Which is a barrier to communication? | Too much technical language | Clear writing | Feedback | A quiet room | The receiver may not understand jargon.
## c4 | Marketing | Research, segments and the marketing mix
- **Primary research** is new data (survey, focus group). **Secondary** already exists (reports, sales records).
- **Segmentation** splits a market by age, income, place, lifestyle. **Niche** is small and special, **mass** is large.
- **Product life cycle**: development, introduction, growth, maturity, saturation, decline. **Extension strategies** keep sales going.
- Pricing: **cost-plus, competitive, penetration** (low to enter), **skimming** (high for something new), **promotional**.
- Place: direct, through retailers, wholesalers, or e-commerce. Promotion: advertising, sales promotion, PR.
? A firm launches a new phone at a high price and lowers it later. What is this? | Skimming | Penetration | Cost-plus | Loss leader | It earns more from early buyers.
? Unit cost is $40 and the mark-up is 30%. What is the price? | $52 | $43 | $70 | $12 | 40 + 12 = 52.
? Which is primary research? | A questionnaire to customers | A government report | An old newspaper | Last year's accounts | It is new data collected for this purpose.
? In which stage of the product life cycle do sales grow fastest? | Growth | Decline | Maturity | Introduction | Customers know the product and sales climb.
? Which is an extension strategy? | A new version or new packaging | Stopping advertising | Closing the shop | Raising all costs | It lengthens the maturity stage.
? What is a niche market? | A small, special part of a market | The whole market | A street market | A stock market | Example: shoes for very large feet.
? Which promotion is "buy one, get one free"? | Sales promotion | Advertising | Public relations | Sponsorship | It is a short-term reason to buy.
? Which channel suits fresh bread best? | Baker directly to customer | Producer, agent, wholesaler, retailer | Export agent | Two wholesalers | Fresh goods need a short channel.
? Why use a sample in a survey? | Asking everyone costs too much time and money | It is always perfect | It is the law | It hides the results | The sample should represent the target group.
? What does penetration pricing aim to do? | Win customers quickly with a low price | Show luxury | Cover research costs quickly | Follow rivals | It is used to enter a market.
## c5 | Operations | Production, costs and quality
- **Job** production: one at a time. **Batch**: groups. **Flow**: continuous, large scale.
- **Lean production** cuts waste. **Just-in-time**: materials arrive when needed, so little stock is held.
- **Fixed, variable, total** and **average** costs. **Break-even = fixed costs ÷ (price − variable cost).**
- **Margin of safety** = actual output − break-even output.
- **Quality control** checks at the end. **Quality assurance** builds quality in at every stage.
- Location: near market, materials, workers, transport, cheap land, government help.
? Fixed costs $24 000, price $20, variable cost $12. What is the break-even output? | 3 000 units | 1 200 units | 2 000 units | 750 units | 24 000 ÷ 8 = 3 000.
? Break-even is 3 000 units and output is 4 200. What is the margin of safety? | 1 200 units | 7 200 units | 4 200 units | 3 000 units | 4 200 − 3 000 = 1 200.
? Which method suits a wedding cake? | Job production | Flow production | Batch production | Mass production | Each cake is made to order.
? Which is an advantage of flow production? | Low average cost | Each product is unique | Low set-up cost | Workers are never bored | Large output spreads fixed costs.
? What is a risk of just-in-time? | A late delivery stops production | Too much stock | High storage cost | Goods go out of date | There is little stock to fall back on.
? What is productivity? | Output per worker or per machine | Total output | Total profit | Number of workers | Output ÷ input.
? 25 workers make 5 000 units. What is the labour productivity? | 200 units | 125 000 units | 5 025 units | 20 units | 5 000 ÷ 25 = 200.
? Which best describes quality assurance? | Checking quality at every stage | Checking only finished goods | Lowering prices | Counting stock | Everyone is responsible for quality.
? Which cost is variable for a bakery? | Flour | Rent | Insurance | Manager's salary | It rises with each loaf made.
? What mainly decides the location of a hotel in Mauritius? | Closeness to the beach | Closeness to raw materials | Cheap electricity | A large factory nearby | Tourists want the sea.
## c6 | Finance | Cash flow, sources and accounts
- **Short-term finance**: overdraft, trade credit. **Long-term**: bank loan, shares, leasing, retained profit.
- **Net cash flow = inflows − outflows.** Closing balance = opening balance + net cash flow.
- **Cash is not profit.** A sale on credit gives profit now and cash later.
- To improve cash flow: delay payments, chase customers, sell unused assets, cut stock.
- Ratios: **gross margin, profit margin, ROCE, current ratio, acid test**.
? Opening balance $2 000, inflows $15 000, outflows $18 500. What is the closing balance? | −$1 500 | $1 500 | −$3 500 | $5 500 | 2 000 + 15 000 − 18 500 = −1 500.
? Which source suits buying a building? | A long-term loan | An overdraft | Trade credit | Petty cash | The length of the finance should match the life of the asset.
? Which source is internal? | Retained profit | A bank loan | New shares | An overdraft | The business finds it inside itself.
? How can a firm be profitable but have no cash? | Customers have not paid yet | It has too much cash | Costs are zero | It pays no wages | Credit sales count as revenue before cash comes in.
? Revenue $250 000 and profit $30 000. What is the profit margin? | 12% | 8.3% | 22% | 30% | 30 000 ÷ 250 000 × 100 = 12%.
? Which action improves cash flow quickly? | Ask customers to pay sooner | Buy more stock | Pay suppliers early | Give longer credit | Cash comes in faster.
? Why might a bank refuse a loan to a new business? | No record and no security | Too many customers | Too much profit | It has a plan | The risk is higher.
? What is an overdraft? | Spending more than is in the account, up to a limit | A fixed five-year loan | Money from shares | A tax | It is flexible but interest is high.
? Current assets $60 000, current liabilities $40 000. What is the current ratio? | 1.5 : 1 | 0.67 : 1 | 2 : 1 | 1 : 1.5 | 60 ÷ 40 = 1.5.
? Which users are most interested in whether the firm can pay its debts? | Banks and suppliers | Competitors only | Job seekers only | Tourists | They have lent money or sold on credit.
`;

export const BUSINESS_11 = `
## c1 | Recruitment and employment law | Finding and keeping the right people
- **Internal recruitment**: from inside the business. Quick and cheap, but no new ideas. **External**: wider choice, slower.
- Steps: job analysis, **job description** (duties), **person specification** (qualities), advertise, shortlist, interview, appoint.
- A **contract of employment** sets out pay, hours, holidays and notice.
- Laws protect workers from **unfair dismissal**, **discrimination** and unsafe work, and set a **minimum wage**.
- **Part-time** and **flexible** work gives choice, but workers may feel less loyal.
? Which document lists the duties of a job? | Job description | Person specification | Contract of sale | Application form | The person specification lists the qualities wanted.
? Which is an advantage of internal recruitment? | The person already knows the business | New ideas from outside | A larger choice of people | No vacancy is left behind | It also motivates other staff.
? What comes straight after receiving applications? | Shortlisting | Advertising | Induction | Job analysis | The best applicants are chosen for interview.
? Refusing to hire someone because of their religion is... | discrimination | redundancy | delegation | selection on merit | It is against the law.
? What does a minimum wage law do for firms? | It may raise their costs | It lowers all prices | It removes taxes | It bans overtime | Low-paid workers must be paid more.
? What does a person specification contain? | Qualifications and skills needed | Hours and pay | The company's history | A list of products | It describes the ideal candidate.
? Which worker is most likely to be part-time? | A student who works on Saturdays | A factory manager | A head teacher | A pilot on full contract | Part-time means fewer hours than the full week.
? Why do businesses use references? | To check what the applicant says | To advertise a job | To fix a salary | To train staff | A former employer or teacher confirms facts.
? A firm must cut ten jobs. Which reason for choosing who goes is fair? | Skills the firm still needs | Age | Religion | Pregnancy | The other reasons are discrimination.
? Which advert place suits a specialist engineer job? | A professional website | A card in a shop window | A school magazine | A bus ticket | The right people will see it there.
## c2 | Entering new markets | At home and abroad
- **Globalisation**: easier movement of goods, people and money across the world.
- Ways to enter foreign markets: **exporting, franchising, licensing, joint venture, own factory or branch**.
- Problems: language, culture, different laws, exchange rates, transport.
- **Marketing strategy** joins the four Ps to reach an objective.
- Consumer laws protect against **false descriptions**, faulty goods and unfair prices.
- **E-commerce** gives access to a wide market at low cost, but there is more competition and delivery to organise.
? Which is a benefit of e-commerce for a small craft shop? | It can sell to customers abroad | It needs no delivery | It has no competitors | It needs no website | The internet opens a world market.
? Which method of entering a foreign market shares local knowledge and risk? | Joint venture | Exporting alone | Opening a branch alone | Closing at home | The local partner knows customers and laws.
? The rupee falls against the euro. How does it affect a Mauritian exporter to France? | Its goods become cheaper there | Its goods become dearer there | No effect | It must stop exporting | A euro now buys more rupees' worth of goods.
? A drink is labelled "100% juice" but contains sugar and water. Which law is broken? | Consumer protection | Employment law | Copyright | Company law | The description is false.
? Which is a problem when selling in a different culture? | A colour or name may offend | Too many ports | Low wages | Free trade | Products and adverts may need changing.
? What is a marketing strategy? | A plan using the four Ps to reach a target | A list of staff | A bank document | A type of tax | Price, product, place and promotion work together.
? A competitor cuts its price. What could a firm do without cutting its own price? | Improve quality or service | Stop advertising | Raise the price | Close | Non-price competition can keep customers.
? What is licensing? | Letting a foreign firm make your product for a fee | Buying a foreign firm | A driving permit | Sending goods by ship | It avoids the cost of building a factory abroad.
? Which is a threat from globalisation to a local firm? | Cheaper imported goods | More customers abroad | Cheaper materials | New ideas | More competition at home.
? Which market is described as "growing"? | Total sales in the market rise each year | One firm closes | Prices fall to zero | No new buyers appear | Businesses are attracted to growing markets.
## c3 | Quality, costs and scale | Getting better as you grow
- **Economies of scale**: purchasing, marketing, financial, managerial, technical.
- **Diseconomies**: poor communication, low morale, slow decisions.
- **Total quality management (TQM)**: everyone aims for zero defects and pleases the next "customer" in the chain.
- **Kaizen** means continuous small improvements suggested by workers.
- **Buffer stock** is extra inventory for emergencies. **Lead time** is the wait between order and delivery.
- **Contribution = price − variable cost.** It pays fixed costs first, then becomes profit.
? A big firm gets a loan at a lower interest rate than a small one. What is this? | A financial economy of scale | A technical economy | A diseconomy | A purchasing economy | Banks see large firms as less risky.
? Price is $15 and variable cost is $9. What is the contribution? | $6 | $24 | $9 | $15 | 15 − 9 = 6.
? Which phrase means continuous improvement? | Kaizen | Just-in-case | Franchise | Skimming | It is a Japanese idea in lean production.
? What is buffer stock? | Extra stock held for emergencies | Damaged goods | Stock sold at a discount | Raw materials only | It avoids running out.
? Fixed costs are $18 000 and contribution is $6. How many units give a profit of $6 000? | 4 000 | 3 000 | 1 000 | 2 000 | (18 000 + 6 000) ÷ 6 = 4 000.
? Supplier takes 5 days to deliver and 40 units are used a day. How much stock is used in the lead time? | 200 units | 45 units | 8 units | 400 units | 5 × 40 = 200.
? Which is a diseconomy of scale? | Workers feel unimportant and work less | Bulk discount | Specialist managers | Cheaper advertising per unit | Morale may fall in very large firms.
? Automation in a factory usually brings... | higher output and fewer workers | more boredom for robots | lower set-up cost | more breaks | Machines cost a lot at first.
? Break-even charts have limits because they assume that... | all output is sold | costs exist | prices are in dollars | firms have managers | Some goods may stay unsold.
? Who checks quality under TQM? | Every worker | Only an inspector | Only customers | The bank | Quality is everyone's job.
## c4 | Financial decisions | Reading accounts and choosing finance
- **Income statement** shows profit. **Statement of financial position** shows assets and liabilities at one date.
- **Profitability ratios** judge success, **liquidity ratios** judge the ability to pay short-term debts.
- Use ratios to compare **with past years** and **with similar firms**.
- Choice of finance depends on **purpose, time, amount, cost, control and risk**.
- **Shares** need no repayment but give up some control. **Loans** must be repaid with interest.
? Current ratio is 0.8 : 1. What does it suggest? | The firm may struggle to pay short-term debts | It is very liquid | It makes a large profit | It has no debts | Current liabilities are more than current assets.
? Profit before interest $45 000, capital employed $300 000. What is the ROCE? | 15% | 6.7% | 45% | 30% | 45 000 ÷ 300 000 × 100 = 15%.
? The owners do not want to lose control. Which finance suits? | A bank loan | Selling new shares to the public | A takeover | A new partner | Lenders have no vote.
? Which is an advantage of selling shares? | The money is not repaid | Control stays the same | It is free | Interest is fixed | Dividends depend on profit.
? Gross margin rises from 30% to 35%. What could be the reason? | Cheaper raw materials | Higher rent | Higher office salaries | A fall in price | Cost of sales is now a smaller part of revenue.
? Which is a non-current asset? | Delivery van | Inventory | Cash | Trade receivables | It is used for more than one year.
? Why compare a firm's ratios with those of a similar firm? | To judge its performance | To hide a loss | To set taxes | To pay dividends | Size and type of business should be alike.
? What does leasing a machine mean? | Paying to use it without buying it | Buying it with cash | Selling it | Repairing it | It avoids a large payment at the start.
? What is working capital used for? | Day-to-day costs | Buying buildings | Long-term loans | Paying for a takeover | It is current assets less current liabilities.
? Which user wants to know whether jobs are secure? | Employees | Competitors | Suppliers | Tourists | They look at profit and growth.
## c5 | The economy and business | Changes outside the firm
- **Business cycle**: growth, boom, recession, slump.
- In a **recession** demand falls: firms cut costs, prices and jobs. Cheap basic goods may sell better.
- **Higher interest rates**: loans cost more, customers spend less.
- **Higher income tax**: customers have less to spend. **Higher profit tax**: less to reinvest.
- **Tariffs** protect local firms but raise the cost of imported materials.
? Interest rates rise. Which firm suffers most? | One with large loans selling cars on credit | One with no debt selling bread | A bank with many savers | A firm with a lot of cash | Its costs rise and customers borrow less.
? In a recession, which business may sell more? | A discount food shop | A jeweller | A luxury travel agent | A sports car dealer | People look for cheaper goods.
? Income tax falls. What is the likely effect on shops? | Sales rise | Sales fall | Rent rises | Workers leave | Customers have more disposable income.
? Which stage of the business cycle has high demand and rising prices? | Boom | Slump | Recession | Recovery at its start | Firms are at full capacity.
? The government puts a tariff on imported cloth. Who is hurt? | Local shirt makers who use imported cloth | Local cloth makers | The government | Local cloth workers | Their materials cost more.
? Why do governments give grants to firms in poor regions? | To create jobs | To raise prices | To reduce output | To collect more tariffs | It attracts business where unemployment is high.
? The home currency appreciates. What happens to a firm that imports its materials? | Its costs fall | Its costs rise | No change | It must export | It needs less money for the same imports.
? Which is a likely response to a fall in demand? | Reduce output and cut costs | Hire more workers | Raise prices sharply | Build a new factory | Firms try to survive until demand returns.
? A tax on profit is raised. What may firms do? | Invest less | Invest more | Pay more dividends | Hire everyone | There is less retained profit.
? What does GDP growth usually mean for businesses? | More demand for goods | Less demand | Fewer customers | No competition | Incomes and spending rise.
## c6 | Environment and ethics | Doing business responsibly
- **Externalities**: effects on others, such as pollution (external cost) or a new road (external benefit).
- **Sustainable development** meets today's needs without harming future generations.
- **Ethical** decisions: fair pay, no child labour, honest adverts, animal welfare.
- **Pressure groups** can organise boycotts and campaigns.
- Governments use **laws, fines, permits and taxes** to limit damage.
- Acting responsibly may cost more but can win customers and loyal staff.
? Which is a sustainable choice for a hotel? | Solar panels and reused water | Daily plastic bottles | Dumping waste at sea | Cutting down mangroves | It uses fewer resources that cannot be replaced.
? What is a boycott? | Customers refuse to buy from a firm | A price cut | A strike by managers | A new advert | It is a tool of pressure groups.
? Which is an ethical issue? | Paying workers abroad below a living wage | Choosing a logo colour | Fixing opening hours | Printing invoices | It is about what is right or wrong.
? Which is an external cost of a new airport? | Noise for nearby homes | Wages of builders | Price of land | Ticket sales | The neighbours suffer but are not paid.
? What is a likely benefit of ethical behaviour? | A better reputation | Higher pollution | More fines | Lower quality | Customers may prefer the brand.
? Why might shareholders dislike an environmental plan? | It may reduce profit in the short run | It improves the image | It attracts staff | It avoids fines | The cost comes before the benefits.
? How does a pollution permit work? | It limits how much a firm may pollute | It lets a firm pollute freely | It is a prize | It is a loan | Firms that pollute less may sell spare permits.
? Which one is a renewable resource? | Wind | Coal | Oil | Natural gas | It does not run out.
? Which action is unethical but may be legal? | Advertising sweets heavily to small children | Paying tax | Recycling | Giving refunds | The law and ethics are not always the same.
? Who benefits from a firm that trains local young people? | The community and the firm | Only competitors | Nobody | Only the government | It creates skills and jobs.
`;

export const COMPUTER_10 = `
## c1 | Data representation | Binary, denary and hexadecimal
- Computers store everything in **binary**: 0 and 1. One digit is a **bit**, 8 bits are a **byte**.
- Column values of a byte: **128 64 32 16 8 4 2 1**.
- 0101 0110 = 64 + 16 + 4 + 2 = **86**.
- **Hexadecimal** uses 0–9 and A–F (10–15). One hex digit = 4 bits. 1011 1110 = **BE**.
- Hex is used for colours, MAC addresses and error codes because it is shorter to read.
- An **overflow** happens when the answer needs more than 8 bits.
? What is binary 0001 1010 in denary? | 26 | 22 | 50 | 13 | 16 + 8 + 2 = 26.
? What is denary 100 in 8-bit binary? | 0110 0100 | 0110 0010 | 0101 0100 | 1100 0100 | 64 + 32 + 4 = 100.
? What is hexadecimal 2F in denary? | 47 | 32 | 215 | 37 | 2 × 16 + 15 = 47.
? What is binary 1111 0011 in hexadecimal? | F3 | 3F | E3 | FC | 1111 = F and 0011 = 3.
? What is the largest denary number in 8 bits? | 255 | 256 | 128 | 512 | 1111 1111 = 255.
? What is 0011 0101 + 0000 1011 in binary? | 0100 0000 | 0011 1110 | 0100 0110 | 0101 0000 | 53 + 11 = 64.
? A left shift by one place does what to a binary number? | Multiplies it by 2 | Divides it by 2 | Adds 1 | Makes it negative | Each digit moves to a column worth twice as much.
? Why do programmers use hexadecimal? | It is shorter and easier to read than binary | Computers store it directly | It is more exact | It uses less electricity | Four bits become one digit.
? In two's complement with 8 bits, what is 1111 1111 in denary? | −1 | 255 | −127 | −128 | −128 + 127 = −1.
? How many different values can 4 bits represent? | 16 | 8 | 15 | 4 | 2 × 2 × 2 × 2 = 16.
## c2 | Text, sound, images and compression | Turning the world into bits
- **ASCII** uses 7 bits a character. **Unicode** uses more bits and covers many languages.
- **Image size** = width × height × colour depth (bits). **Resolution** is the number of pixels.
- **Sound size** = sample rate × sample resolution × seconds. More samples give better quality.
- 1 byte = 8 bits. 1 KiB = 1024 bytes.
- **Lossless** compression can rebuild the file exactly (run-length encoding). **Lossy** removes detail for good (JPEG, MP3).
? An image is 100 × 50 pixels with 8-bit colour. How many bytes is it? | 5 000 | 40 000 | 150 | 625 | 5 000 pixels × 1 byte.
? Which character set includes Chinese and Arabic letters? | Unicode | ASCII | Hexadecimal | Binary | ASCII has only 128 characters.
? A sound is sampled 8 000 times a second at 16 bits for 10 seconds. What is its size in bytes? | 160 000 | 1 280 000 | 80 000 | 16 000 | 8 000 × 2 × 10 = 160 000.
? Which kind of compression must be used for a text document? | Lossless | Lossy | Either | None is possible | No letter may be lost.
? How many colours can 4-bit colour depth show? | 16 | 4 | 8 | 256 | 2 to the power 4 = 16.
? Run-length encoding stores "WWWWWBB" as... | 5W2B | W5B2W | 7WB | WB | It stores how many times each value repeats.
? What does a higher sample rate give? | Better sound and a larger file | Worse sound and a larger file | A smaller file | A louder sound | More measurements are taken each second.
? Which file type uses lossy compression? | JPEG | TXT | ZIP | CSV | It removes detail that the eye hardly sees.
? How many bytes are in 2 KiB? | 2 048 | 2 000 | 16 | 1 024 | 2 × 1 024.
? Why compress a file? | To send it faster and save storage | To make it safer | To add colour | To encrypt it | It needs less bandwidth.
## c3 | Data transmission and security | Sending bits safely
- **Serial**: one bit at a time, good for long distances. **Parallel**: several bits at once, short distances only.
- **Simplex**: one way. **Half-duplex**: both ways, not together. **Full-duplex**: both ways together.
- **Packets** have a header (addresses, packet number), the payload and a trailer. They may take different routes.
- Error checks: **parity bit, checksum, echo check, ARQ, check digit**.
- **Encryption** turns plain text into cipher text. **Symmetric**: one key. **Asymmetric**: public key and private key.
? Which method suits a cable of 2 km? | Serial | Parallel | Simplex parallel | None | Bits sent in parallel may arrive at different times (skew).
? A walkie-talkie lets only one person speak at a time. What is it? | Half-duplex | Simplex | Full-duplex | Parallel | Both directions, but not together.
? Even parity is used. Which byte has an error? | 1011 0000 | 1100 0011 | 1111 0000 | 0000 0000 | It has three 1s, an odd number.
? Which part of a packet holds the destination address? | Header | Payload | Trailer | Checksum | Routers read the header.
? What is encryption for? | To make intercepted data meaningless | To stop data being intercepted | To make files smaller | To find errors | A hacker can still copy it but cannot read it.
? In asymmetric encryption, which key decrypts a message sent to me? | My private key | My public key | The sender's public key | Anyone's key | Only I hold my private key.
? What does ARQ do? | Asks for data again if no acknowledgement arrives | Compresses data | Encrypts data | Changes the route | It uses acknowledgements and timeouts.
? Where is a check digit used? | Barcodes and ISBN | Photos | Sound files | Printers | It finds typing and scanning errors.
? Why may parity fail to find an error? | Two bits may have changed | The byte is too short | It only works on text | The file is encrypted | The number of 1s can still be even.
? What puts packets back in order? | Their packet numbers | Their colour | The parity bit | The time of day | Packets may arrive in any order.
## c4 | Hardware | Inside the machine
- **CPU** parts: **ALU** (sums and logic), **control unit** (sends signals), **registers** (very fast storage).
- **Fetch–decode–execute** cycle. Registers: **PC, MAR, MDR, CIR, ACC**.
- Faster CPU: higher **clock speed**, more **cores**, larger **cache**.
- **RAM**: volatile, holds what is in use. **ROM**: non-volatile, holds the start-up program.
- **Secondary storage**: magnetic (HDD), solid state (SSD, USB), optical (DVD, Blu-ray). **Cloud** storage is on remote servers.
- **Sensors** measure. A **microprocessor** compares with stored values. An **actuator** acts.
? Which register holds the address of the next instruction? | Program counter | Accumulator | MDR | CIR | It rises by one after each fetch.
? What does the ALU do? | Arithmetic and logic | Stores files | Sends control signals | Cools the CPU | It does calculations and comparisons.
? What happens to RAM when the power goes off? | Its contents are lost | Nothing | It becomes ROM | It is copied to the CPU | RAM is volatile.
? Which storage has no moving parts? | SSD | HDD | DVD | Magnetic tape | It uses flash memory.
? Which sensor would control street lights? | Light sensor | pH sensor | Pressure sensor | Moisture sensor | The lights come on when it is dark.
? What does a dual-core CPU have? | Two processing units | Two clocks | Two screens | Twice the RAM | It can process two instructions at the same time.
? What is virtual memory? | Part of secondary storage used as RAM | A cloud drive | A kind of ROM | A game world | It is used when RAM is full, but it is slower.
? What does an actuator do? | Turns a signal into movement or action | Measures temperature | Stores data | Shows text | It can open a valve or start a motor.
? In which order does the CPU work? | Fetch, decode, execute | Decode, fetch, execute | Execute, fetch, decode | Fetch, execute, decode | It repeats for each instruction.
? Which device has an embedded system? | A washing machine | A desktop computer | A laptop | A tablet used for many tasks | It has one dedicated function.
## c5 | Software and the internet | Programs, web and threats
- **System software** (operating system, utilities) runs the computer. **Application software** does the user's tasks.
- OS jobs: memory, files, processes, interrupts, security, user interface.
- **Compiler**: translates the whole program at once. **Interpreter**: one line at a time, stops at an error.
- The **internet** is the network. The **web** is the pages on it. **DNS** turns a web name into an **IP address**.
- **Cookies** are small text files saved by the browser.
- Threats: **phishing, pharming, malware, DDoS, brute force**. Defences: firewall, anti-malware, strong passwords, two-step check, HTTPS.
? What does a DNS server do? | Finds the IP address for a web name | Stores all web pages | Sends emails | Blocks viruses | The browser needs the IP address to reach the server.
? Which translator creates an executable file? | Compiler | Interpreter | Browser | Assembler language | The program can then run without the translator.
? Many computers flood a website with requests. What attack is this? | DDoS | Phishing | Pharming | Spyware | The server cannot answer real users.
? What does the S in HTTPS stand for? | Secure | Server | System | Simple | Data is encrypted using TLS.
? Which is system software? | Operating system | Spreadsheet | Photo editor | Game | It manages the hardware.
? What is an interrupt? | A signal that asks for the CPU's attention | A power cut | A broken wire | A virus | For example, a key is pressed or a printer is out of paper.
? Which malware locks files and asks for money? | Ransomware | Spyware | Adware | Worm | Backups are the best protection.
? What is a session cookie? | One deleted when the browser closes | One kept for years | A virus | A password | A persistent cookie stays on the device.
? Which one is a biometric check? | Fingerprint | Password | PIN | Swipe card | It uses a feature of the body.
? What is the difference between the internet and the web? | The internet is the network, the web is pages on it | They are the same | The web is the cables | The internet is one website | The web is one service of the internet.
## c6 | Algorithms | Solving problems step by step
- Program life cycle: **analysis, design, coding, testing**.
- **Decomposition** breaks a problem into smaller parts. **Abstraction** keeps only what matters.
- Flowchart shapes: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision).
- **Linear search** checks each item. **Bubble sort** swaps neighbours until sorted.
- **Validation**: range, length, type, presence, format, check digit. **Verification**: double entry, visual check.
- Test data: **normal, abnormal, extreme, boundary**. A **trace table** follows the values of variables.
? Which flowchart shape is a decision? | Diamond | Rectangle | Oval | Parallelogram | It has a yes and a no exit.
? An age must be from 11 to 18. Which is boundary data? | 10 and 11 | 14 and 15 | "ten" | 100 | It tests each side of the limit.
? Which check makes sure a box is not empty? | Presence check | Range check | Length check | Type check | It refuses an empty entry.
? Total ← 0; FOR i ← 1 TO 4: Total ← Total + i. What is Total at the end? | 10 | 4 | 6 | 24 | 1 + 2 + 3 + 4 = 10.
? A list has 200 items. What is the most comparisons a linear search needs? | 200 | 100 | 8 | 1 | The item may be last or not there.
? After one pass of a bubble sort (ascending) on 5, 2, 9, 1, what is the list? | 2, 5, 1, 9 | 1, 2, 5, 9 | 2, 5, 9, 1 | 5, 2, 1, 9 | Swap 5 and 2, keep 5 and 9, swap 9 and 1.
? Which is verification? | Entering a password twice | Checking age is under 100 | Checking a date format | Checking length is 8 | It checks that data was copied correctly.
? What is a trace table for? | To follow variable values and find errors | To draw a screen | To store files | To sort data | It is a dry run on paper.
? Marks must be 0 to 100. Which test data is abnormal? | "abc" | 55 | 0 | 100 | It should be refused.
? What does decomposition mean? | Breaking a problem into smaller parts | Hiding details | Deleting a program | Testing a program | Each part is easier to solve.
`;

export const COMPUTER_11 = `
## c1 | Programming basics | Variables, choices and loops
- **Variable**: its value can change. **Constant**: its value stays the same.
- Data types: **integer, real, char, string, Boolean**.
- **Sequence, selection** (IF, CASE) and **iteration** (loops).
- **FOR** loop: count-controlled. **WHILE**: checks before, may run zero times. **REPEAT…UNTIL**: checks after, runs at least once.
- **MOD** gives the remainder, **DIV** the whole number part. 17 MOD 5 = 2, 17 DIV 5 = 3.
? What is 23 MOD 6? | 5 | 3 | 4 | 6 | 6 × 3 = 18 and 23 − 18 = 5.
? Which data type suits a price such as 24.95? | Real | Integer | Char | Boolean | It has a decimal part.
? Which loop always runs at least once? | REPEAT…UNTIL | WHILE | FOR with 0 items | None | The condition is tested at the end.
? x ← 5; IF x > 5 THEN OUTPUT "A" ELSE OUTPUT "B". What is the output? | B | A | AB | Nothing | 5 is not greater than 5.
? x ← 1; WHILE x < 20: x ← x * 3. What is x at the end? | 27 | 9 | 20 | 81 | 1, 3, 9, 27. The loop stops when x is 20 or more.
? Which value is a Boolean? | TRUE | "TRUE" | 1.5 | 'T' | It is TRUE or FALSE without quotes.
? Which is a constant in a program about circles? | PI | Radius typed by the user | Area | Counter | It never changes while the program runs.
? What is 30 DIV 7? | 4 | 2 | 4.28 | 5 | 7 goes into 30 four whole times.
? A program must ask for a password until it is right. Which loop fits? | A condition-controlled loop | A FOR loop to 10 | No loop | A CASE statement | We do not know how many tries are needed.
? "Num is between 1 and 10" is written... | Num >= 1 AND Num <= 10 | Num >= 1 OR Num <= 10 | Num > 1 AND < 10 | NOT Num = 10 | Both conditions must be true.
## c2 | Arrays, procedures and files | Organising bigger programs
- An **array** stores many values of the same type under one name. Each has an **index**.
- A **2D array** has rows and columns: Marks[row, column].
- A **procedure** does a task. A **function** returns a value. **Parameters** pass data in.
- **Local** variables exist only inside their procedure. **Global** variables exist everywhere.
- **Totalling**: Total ← Total + value. **Counting**: Count ← Count + 1.
- A **file** keeps data after the program ends.
? Names[1:5] holds five names. How do we get the third? | Names[3] | Names(5) | Names[1:3] | Name3 | The index is in brackets.
? What is the difference between a function and a procedure? | A function returns a value | A procedure returns a value | They are the same | A function has no parameters | Both can have parameters.
? A ← [4, 9, 2, 7] with first index 1. What is A[2] + A[4]? | 16 | 11 | 9 | 13 | 9 + 7 = 16.
? Max ← A[1]; FOR i ← 2 TO 4: IF A[i] > Max THEN Max ← A[i]. What does this find? | The largest value | The smallest value | The total | The average | Max is replaced each time a bigger value is found.
? Why use a file? | To keep data after the program ends | To make code shorter | To run faster | To avoid variables | Variables are lost when the program stops.
? Which statement counts how many marks are over 50? | IF Mark > 50 THEN Count ← Count + 1 | Count ← Count + Mark | Count ← 50 | Total ← Total + 1 | One is added each time the condition is true.
? Which loop reads every element of a 2D array? | A FOR loop inside a FOR loop | One IF statement | A single FOR loop over rows | A CASE statement | One loop for rows, one for columns.
? A variable declared inside a procedure is... | local | global | constant | an array | It cannot be used outside.
? What is a benefit of procedures? | Code can be reused and tested in parts | Programs need no testing | Variables are not needed | Files get bigger | They make programs easier to read and maintain.
? What does LENGTH("Lagoon") return? | 6 | 5 | 7 | 1 | It counts the characters.
## c3 | Databases | Storing and finding data
- A **table** has **records** (rows) and **fields** (columns).
- A **primary key** is unique for each record.
- **SQL**: SELECT fields FROM table WHERE condition ORDER BY field.
- **SUM** adds values in a field, **COUNT** counts records.
- Choose the right data type: text, number, date, Boolean.
? What is a row in a database table called? | A record | A field | A key | A query | It holds all the data about one item.
? Which field is best as a primary key for students? | Student ID | Surname | Class | Date of birth | It must be unique.
? Which SQL word chooses the records that meet a condition? | WHERE | SELECT | FROM | ORDER BY | WHERE is followed by the condition.
? SELECT Name FROM Pupil WHERE Mark >= 80 shows... | names of pupils with 80 or more | all pupils | marks over 80 only | pupils with less than 80 | Only the Name field is shown.
? Which SQL command counts records? | COUNT | SUM | ORDER BY | SELECT ALL | SUM adds values.
? Which data type suits "Paid: yes or no"? | Boolean | Text of 50 letters | Real | Date | There are only two values.
? What does ORDER BY Price DESC do? | Sorts from dearest to cheapest | Sorts from cheapest to dearest | Deletes prices | Adds prices | DESC means descending.
? A table has 40 records and 6 fields. How many columns does it have? | 6 | 40 | 240 | 46 | Fields are columns.
? Why should a phone number be stored as text? | It may start with 0 and is not used in sums | It is very long | Text is smaller | Numbers cannot be stored | A number would lose the first 0.
? Which condition finds products cheaper than 100 in the "Toys" category? | Price < 100 AND Category = "Toys" | Price < 100 OR Category = "Toys" | Price > 100 AND Category = "Toys" | Category = 100 | Both must be true.
## c4 | Logic gates | Circuits that decide
- **NOT** reverses. **AND**: 1 only if both are 1. **OR**: 1 if at least one is 1.
- **NAND** = NOT AND. **NOR** = NOT OR. **XOR**: 1 if the inputs are different.
- A **truth table** lists every combination. With n inputs there are 2ⁿ rows.
- Work from left to right in a circuit: write the value on each wire before you go on.
- Alarms, locks and lifts use these rules: "door open AND system on" sounds the alarm.
? A = 1 and B = 0. What is A AND B? | 0 | 1 | 10 | Not known | Both inputs must be 1.
? A = 1 and B = 1. What is A XOR B? | 0 | 1 | 2 | 11 | XOR gives 1 only if the inputs differ.
? A = 0 and B = 0. What is A NOR B? | 1 | 0 | 2 | Not known | OR gives 0, then NOT gives 1.
? How many rows does a truth table with 3 inputs have? | 8 | 6 | 3 | 9 | 2 × 2 × 2 = 8.
? Which gate has only one input? | NOT | AND | OR | XOR | It simply reverses the input.
? A NAND gate gives 0 only when... | both inputs are 1 | both inputs are 0 | the inputs differ | one input is 0 | It is the opposite of AND.
? X = (A OR B) AND NOT C. A = 0, B = 1, C = 0. What is X? | 1 | 0 | 10 | Not known | (0 OR 1) = 1, NOT 0 = 1, 1 AND 1 = 1.
? An alarm sounds if a door is open (D = 1) and the system is on (S = 1). Which gate is needed? | AND | OR | NOR | XOR | Both conditions are needed.
? A light works from either of two switches, when at least one is on. Which gate is it? | OR | AND | NOT | NAND | At least one input must be 1.
? Which gate gives 1 for inputs 0 and 1, and 0 for inputs 1 and 1? | XOR | OR | AND | NOR | The inputs must be different.
## c5 | Automation and new technology | Machines that act alone
- **Automated system** = sensors + microprocessor + actuators, with no human action.
- **Robots** have a mechanical structure, electrical parts and a program.
- Benefits: safer, faster, works all day, exact. Drawbacks: cost, maintenance, fewer jobs.
- **Artificial intelligence** can learn from data and adapt. An **expert system** has a knowledge base, rule base, inference engine and interface.
- **Blockchain** keeps linked records with time stamps that are very hard to change. **Digital currency** exists only electronically.
? Which is an advantage of robots in a paint factory? | They are not harmed by fumes | They cost nothing | They never need repair | They create more manual jobs | Dangerous work can be done safely.
? Which part of an automatic greenhouse opens the window? | An actuator | A sensor | A database | A compiler | The microprocessor sends it a signal.
? What does machine learning mean? | A program improves from data | A robot goes to school | A student uses a computer | A machine is repaired | It adapts its own processes.
? Which part of an expert system holds the facts? | Knowledge base | Rule base | Inference engine | User interface | The rule base links the facts.
? Why is a blockchain hard to change? | Each block depends on the one before | It is on paper | One person controls it | It is very small | Changing one block breaks all those after it.
? A self-watering garden needs which sensor? | Moisture | Sound | Light only | Magnetic field | It measures water in the soil.
? Which is a drawback of automation for workers? | Some jobs disappear | Work is safer | Fewer errors | Faster output | Workers may need new training.
? In a sensor loop, what happens after the reading is sent to the microprocessor? | It is compared with stored values | The system stops | The sensor is replaced | A person decides | If it is out of range, a signal goes to an actuator.
? Which is a common use of an expert system? | Medical diagnosis | Playing music | Storing photos | Printing letters | It asks questions and suggests an answer.
? Which statement about a digital currency is true? | It exists only in electronic form | It is made of metal | It can be used only in shops | It needs no computer | Some use a blockchain.
## c6 | Exam practice: reading code | Think like the computer
- Write a **trace table**: one column for each variable.
- Look for the **loop limit**, the **start value** and what is **inside** the loop.
- Common errors: loop one time too many, total not set to 0, wrong sign (< or <=).
- **Syntax error**: breaks the rules of the language. **Logic error**: runs but gives a wrong result. **Runtime error**: stops the program while running.
? A program divides by zero and stops. What error is it? | Runtime error | Syntax error | Logic error | Typing error | It happens while the program runs.
? The average is worked out as a + b / 2. What error is it? | Logic error | Syntax error | Runtime error | No error | It should be (a + b) / 2. The program runs but is wrong.
? Count ← 0; FOR i ← 1 TO 10 STEP 2: Count ← Count + 1. What is Count? | 5 | 10 | 2 | 6 | i is 1, 3, 5, 7, 9.
? n ← 12; WHILE n > 1: n ← n DIV 2. What is n at the end? | 1 | 0 | 3 | 6 | 12, 6, 3, 1.
? FOR i ← 1 TO 3; FOR j ← 1 TO 4; OUTPUT "*". How many stars? | 12 | 7 | 3 | 4 | 3 × 4 = 12.
? s ← ""; FOR i ← 1 TO 3: s ← s & "ab". What is s? | ababab | ab3 | aabbb | abab | "ab" is joined three times.
? T ← 100; FOR i ← 1 TO 3: T ← T − 10 * i. What is T? | 40 | 70 | 90 | 60 | 100 − 10 − 20 − 30 = 40.
? Which mistake makes a total too big by its old value? | Total was not set to 0 first | The loop is too short | The output is missing | The name is too long | The total must start from 0.
? a ← 3; b ← 8; t ← a; a ← b; b ← t. What are a and b? | a = 8, b = 3 | a = 3, b = 8 | a = 8, b = 8 | a = 3, b = 3 | The third variable is used to swap them.
? PRNT "Hello" is written instead of PRINT "Hello". What error is it? | Syntax error | Logic error | Runtime error | Rounding error | The command does not exist in the language.
`;
