// Bookkeeping, Payroll and Tax Basics for Mauritius. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Rates as read in January 2027: VAT 15% (registration above Rs 3m from 1 October 2025), income tax bands of the
// Finance Act 2026 (from 1 July 2026), CSG 1.5%/3% and 3%/6%, NSF 1%/2.5%, training levy 1.5%, PRGF 4.5%,
// company tax 15%. CSG and PRGF are due to stop on 1 July 2027. Review after each Finance Act.
export const BOOKS = `
## a1 | Why keep books, and the accounting equation | A
What bookkeeping is for, the documents behind it, and the equation that holds it together.
@notes
- **Bookkeeping** is recording every money transaction of a business, in order, with proof. **Accounting** turns those records into reports and decisions.
- **Why it matters:** to know whether you are making a profit, who owes you, whom you owe, how much tax is due, and to answer the bank, an investor or the Mauritius Revenue Authority (MRA).
- **The law:** a company must keep accounting records that explain its transactions (Companies Act 2001), normally for at least **seven years**. The MRA requires records for at least **five years**.
- **Source documents** are the proof: sales invoices, purchase invoices, receipts, credit notes, bank statements, payslips, contracts. No document, no entry.
- **Keep business and personal money apart.** A separate business bank account is the first rule of clean books.
- **The five kinds of account:** *assets* (what the business owns: cash, stock, equipment, money owed by customers), *liabilities* (what it owes: suppliers, loans, tax), *equity* or *capital* (the owner's stake), *income* (sales) and *expenses* (costs of running).
- **The accounting equation:** Assets = Liabilities + Equity. It is always true, after every transaction.
- **Example:** the owner puts Rs 200,000 into the business bank account. Assets (bank) Rs 200,000 = Equity Rs 200,000. The business then buys a computer for Rs 40,000 on credit. Assets Rs 240,000 = Liabilities Rs 40,000 + Equity Rs 200,000.
- **Profit increases equity,** a loss or the owner's drawings reduce it.
- **Cash or accrual basis:** on the *cash basis* you record when money moves. On the *accrual basis* you record income when earned and costs when incurred, whenever paid. Companies use the accrual basis.
- **Trade receivables (debtors)** are customers who owe you. **Trade payables (creditors)** are suppliers you owe.
- **Try it:** list your own assets and liabilities today. The difference is your equity.
@q
? What is the accounting equation? | Assets = Liabilities + Equity | Assets = Income minus Expenses | Profit = Cash in the bank at the year end | Liabilities = Assets + Equity | It holds after every transaction.
? Which is an asset? | Money owed by customers | A bank loan repayable in two years | The owner's capital | Rent paid for last month | Receivables are owned by the business.
? Which is a liability? | Amount owed to a supplier | Stock held in the shop for resale | Cash in the till at closing time | Sales made during the month | It is an amount the business must pay.
? For how long must a company normally keep accounting records under the Companies Act? | Seven years | One year after the year end | Three months after each transaction | Until the next audit only | The MRA requires at least five years.
? A business has assets of Rs 500,000 and liabilities of Rs 180,000. What is its equity? | Rs 320,000 | Rs 680,000 | Rs 180,000 | Rs 500,000 | 500,000 minus 180,000.
? What is a source document? | Proof of a transaction, such as an invoice | A summary written by the owner from memory | The business plan sent to the bank | The logo and letterhead of the company | Every entry should rest on one.
? Under the accrual basis, when is a sale recorded? | When it is earned | Only when the customer's payment clears the bank | At the end of the financial year, in one entry | When the owner remembers it | Payment timing does not decide the date.
? The owner takes Rs 10,000 from the business for personal use. What happens? | Equity falls by Rs 10,000 | Expenses of the business rise by Rs 10,000 | Sales fall by Rs 10,000 for the month | Nothing needs to be recorded | Drawings reduce the owner's stake.
? A business buys equipment for Rs 40,000 on credit. What changes? | Assets and liabilities both rise by Rs 40,000 | Assets rise and equity rises by Rs 40,000 | Only expenses rise by Rs 40,000 | Cash falls by Rs 40,000 at once | Nothing has been paid yet.
? Why keep a separate business bank account? | To keep business and personal money apart | To earn a higher rate of interest on savings | Because the law forbids personal bank accounts | To avoid issuing invoices to customers | Mixed money makes books unreliable.

## a2 | Double entry: debits, credits and the trial balance | A
How each transaction is recorded twice, and how to check the books balance.
@notes
- **Double entry:** every transaction touches at least two accounts, with total **debits** equal to total **credits**.
- **Debit is the left side, credit the right.** Neither word means good or bad.
- **The rule:** *assets and expenses* increase with a **debit**. *Liabilities, equity and income* increase with a **credit**. The opposite entry decreases each.
- **A memory aid, DEAD CLIC:** Debit Expenses, Assets, Drawings. Credit Liabilities, Income, Capital.
- **Examples:** cash sale of Rs 5,000: debit Bank 5,000, credit Sales 5,000. Rent paid Rs 12,000: debit Rent expense 12,000, credit Bank 12,000. Goods bought on credit for Rs 8,000: debit Purchases 8,000, credit Trade payables 8,000. Paying that supplier: debit Trade payables 8,000, credit Bank 8,000.
- **The journal** records each entry with date, accounts, amounts and a short description. **The ledger** has one account for each item, where the entries are posted.
- **Chart of accounts:** the list of all accounts, usually numbered by type (assets 1000s, liabilities 2000s, and so on).
- **Balancing an account:** total each side. The difference is the balance, debit or credit.
- **The trial balance** lists every account balance in debit and credit columns. The two totals must agree.
- **A trial balance that agrees is not proof of correctness.** It will not show an entry left out altogether, an entry posted to the wrong account, or a wrong amount entered on both sides.
- **If it does not agree,** look for a one-sided entry, a figure transposed (a difference divisible by 9, such as 540 entered as 450), or an addition error.
- **Accounting software** posts the double entry for you, but you still choose the accounts. Rubbish in, rubbish out.
- **Try it:** write the double entry for: owner invests Rs 100,000, buys stock for Rs 30,000 cash, sells goods for Rs 12,000 on credit.
@q
? Which accounts increase with a debit? | Assets and expenses | Liabilities and income | Equity and liabilities | Income and capital | The others increase with a credit.
? What is the double entry for a cash sale of Rs 5,000? | Debit Bank, credit Sales | Debit Sales, credit Bank | Debit Bank, credit Purchases | Debit Trade payables, credit Sales | An asset rises and income rises.
? What is the double entry for paying rent of Rs 12,000 by bank transfer? | Debit Rent, credit Bank | Debit Bank, credit Rent | Debit Rent, credit Sales | Debit Capital, credit Rent | An expense rises and an asset falls.
? Goods are bought on credit for Rs 8,000. Which account is credited? | Trade payables | Bank, as the money will leave it one day | Sales, as the goods will be sold | Trade receivables | A liability to the supplier increases.
? What does a trial balance list? | Every account balance, in debit and credit columns | Only the bank transactions of the month | The unpaid invoices of each customer | The assets of the business at cost | The two totals must agree.
? Which error does a trial balance NOT reveal? | A transaction left out completely | A debit entered with no matching credit | A column added up wrongly | A balance copied to the wrong column | Both sides are missing, so the totals still agree.
? A trial balance difference is divisible by 9. What kind of error is likely? | Two digits swapped | A missing invoice from a supplier | A fraud by a member of staff | A change in the VAT rate | Transposed figures always differ by a multiple of 9.
? What is the chart of accounts? | The list of all the accounts used | A graph of monthly sales and profit | The bank's list of charges and fees | The timetable for filing tax returns | It is usually numbered by type.
? A supplier is paid Rs 8,000. Which account is debited? | Trade payables | Purchases, for a second time | Bank | Sales | The liability falls. Bank is credited.
? Does debit mean an increase? | Only for assets, expenses and drawings | Yes, for every account in the ledger | No, a debit is always a decrease | Only in the bank's own statement | A debit decreases liabilities, equity and income.

## a3 | Sales, purchases, cash and the bank reconciliation | A
Day-to-day records, and the monthly check against the bank.
@notes
- **A sales invoice** shows your name, address and Business Registration Number (BRN), an invoice number in sequence, the date, the customer, what was sold, quantity, price, VAT if you are registered, the total and the payment terms.
- **Number invoices in unbroken sequence.** A gap must be explained. Never delete an invoice: cancel it with a **credit note**.
- **Credit sales:** debit Trade receivables, credit Sales. When the customer pays: debit Bank, credit Trade receivables.
- **The aged receivables list** shows who owes what and for how long (current, 30, 60, 90 days or more). Chase early and politely. Old debts are rarely collected.
- **Purchases:** check each supplier invoice against the order and the delivery note before recording and paying it (the *three-way match*).
- **The cash book** records all money in and out of the bank. **Petty cash** is a small float for minor expenses, kept on the *imprest system*: it is topped up to a fixed amount, and vouchers plus cash must always equal the float.
- **Bank reconciliation:** each month, compare the cash book with the bank statement and explain every difference.
- **Usual differences:** *cheques or payments not yet presented*, *deposits not yet credited*, *bank charges and interest* not yet in the books, *direct debits and standing orders* forgotten, and errors.
- **Method:** tick the items that appear in both. Enter in the cash book the items that are only on the statement (charges, direct credits). What remains are timing differences, listed on the reconciliation.
- **Example:** statement balance Rs 50,000, cheque not yet presented Rs 6,000, deposit not yet credited Rs 4,000. Cash book balance should be 50,000 − 6,000 + 4,000 = Rs 48,000.
- **Controls against fraud:** the person who records should not be the only one who pays. Two approvals on payments, and a reconciliation reviewed by someone else.
- **Mobile and card payments** (Juice, MauCAS QR, card terminals) arrive net of fees or in batches: record the gross sale and the fee separately.
- **Try it:** reconcile your own bank statement for last month against your records.
@q
? What must a business do to correct an invoice that was issued wrongly? | Issue a credit note | Delete it from the system and reuse its number | Tear up the customer's copy and say nothing | Change the figures by hand on the file copy | The sequence and the trail are kept.
? What is the double entry when a credit customer pays Rs 3,000? | Debit Bank, credit Trade receivables | Debit Bank, credit Sales | Debit Sales, credit Trade receivables | Debit Trade receivables, credit Bank | The sale was already recorded when invoiced.
? What does an aged receivables list show? | What each customer owes and for how long | The age of each customer | The stock held for more than a year | The suppliers paid in the month | It guides credit control.
? What is the three-way match? | Checking invoice, order and delivery note agree | Comparing three quotations before buying | Having three people sign every cheque | Reconciling three bank accounts at once | It stops payment for goods not ordered or received.
? What is the imprest system? | A petty cash float topped up to a fixed amount | A loan from the bank repaid monthly | A method of valuing stock at the year end | A discount for paying suppliers early | Vouchers plus cash always equal the float.
? The bank statement shows Rs 50,000. A cheque of Rs 6,000 is not yet presented and a deposit of Rs 4,000 not yet credited. What should the cash book show? | Rs 48,000 | Rs 52,000 | Rs 60,000 | Rs 40,000 | 50,000 − 6,000 + 4,000.
? Bank charges appear on the statement but not in the cash book. What do you do? | Enter them in the cash book | List them as a timing difference each month for ever | Ask the bank to remove them from the statement | Ignore them, as they are small | They are real transactions missing from the books.
? Which is a timing difference on a bank reconciliation? | A cheque issued but not yet presented | Bank interest not yet entered in the books | A direct debit the bookkeeper forgot | An amount entered twice by mistake | The books are right. The bank will catch up.
? Why should recording and paying be split between two people? | To reduce the risk of fraud and error | To make the payment process slower | Because banks refuse single signatures | To double the number of invoices | Segregation of duties is a basic control.
? A card terminal pays in Rs 9,800 for a Rs 10,000 sale, after a Rs 200 fee. How is it recorded? | Sale Rs 10,000 and fee expense Rs 200 | Sale Rs 9,800 only | Sale Rs 10,200 and a refund of Rs 400 | Nothing until the year end | Record gross income and the cost separately.

## a4 | VAT | A
Value added tax in Mauritius: who registers, how it is calculated and how it is returned. Rates as in January 2027.
@notes
- **VAT** is a tax on consumption, collected in stages by businesses and paid to the MRA. The standard rate is **15%**.
- **Compulsory registration:** a person whose annual turnover of taxable supplies exceeds **Rs 3 million** (the threshold since 1 October 2025; it was Rs 6 million). Some professions and businesses (for example accountants, lawyers, architects, estate agents) must register **whatever their turnover**. Voluntary registration is possible.
- **Three kinds of supply:** *standard-rated* (15%), *zero-rated* (taxable at 0%: exports and some basic foodstuffs, so input tax is still recoverable), and *exempt* (no VAT and no recovery of input tax: for example most medical and educational services, residential rent and many financial services).
- **Output tax** is the VAT you charge on sales. **Input tax** is the VAT you pay on business purchases. **VAT payable = output tax − input tax.** If input tax is higher, the excess is carried forward or, in some cases, repaid.
- **Calculating:** price before VAT Rs 2,000, VAT 15% = Rs 300, total Rs 2,300. From a VAT-inclusive price, VAT = price × 15 / 115. On Rs 2,300: Rs 300.
- **A VAT invoice** must carry the words "VAT INVOICE", your name, BRN and VAT registration number, a serial number and date, the customer's name and address (and their BRN and VAT number if registered), the description and quantity, the value before VAT, the rate and the VAT amount.
- **No VAT invoice, no input tax claim.** A till receipt or a quotation is not enough.
- **Input tax you cannot claim:** on motor cars for general use, entertainment, and purchases used to make exempt supplies.
- **Returns:** monthly where annual turnover exceeds Rs 10 million, otherwise quarterly. File and pay electronically in the month after the period ends. Late filing and late payment bring penalties and interest.
- **Bookkeeping:** post output tax to a VAT payable account and input tax to a VAT receivable account. Sales and purchases are recorded net of VAT.
- **A non-registered business** charges no VAT and treats the VAT it pays as part of its cost.
- **Electronic invoicing** is being introduced by the MRA in stages: check whether your business is in scope.
- **Try it:** sales of Rs 460,000 including VAT and purchases with VAT invoices of Rs 230,000 including VAT in a quarter. What is payable?
@q
? What is the standard rate of VAT in Mauritius? | 15% | 5% on goods and 10% on services | 20% | 25% on imports only | It has been 15% for many years.
? Above what annual turnover of taxable supplies is VAT registration compulsory from 1 October 2025? | Rs 3 million | Rs 500,000 | Rs 6 million | Rs 50 million | The threshold was halved from Rs 6 million.
? A price before VAT is Rs 2,000. What is the total with VAT? | Rs 2,300 | Rs 2,015 | Rs 2,150 | Rs 2,600 | 15% of 2,000 is 300.
? How much VAT is in a VAT-inclusive price of Rs 1,150? | Rs 150 | Rs 172.50 | Rs 115 | Rs 100 | 1,150 × 15 / 115.
? What is the difference between zero-rated and exempt supplies? | Input tax is recoverable for zero-rated, not for exempt | Zero-rated supplies are illegal and exempt ones are not | Exempt supplies carry 15% and zero-rated carry 5% | There is no difference for any business | Zero-rated supplies are taxable, at 0%.
? Output tax is Rs 60,000 and input tax Rs 30,000. What is payable to the MRA? | Rs 30,000 | Rs 90,000 | Rs 60,000 | Nothing | Output tax minus input tax.
? What is needed to claim input tax on a purchase? | A proper VAT invoice | A quotation from the supplier showing the price | A bank statement showing the payment | The supplier's verbal confirmation | The invoice must show the required particulars.
? On which purchase can input tax generally NOT be claimed? | A motor car for general use | Stock bought for resale at the standard rate | Electricity for the shop | Packaging for goods sold | Cars and entertainment are blocked.
? How often does a business with turnover of Rs 5 million file VAT returns? | Quarterly | Monthly | Once a year with the income tax return | Every week | Monthly filing applies above Rs 10 million.
? How does a business that is not VAT-registered treat VAT on its purchases? | As part of the cost | As input tax to claim back from the MRA | As income of the business | As a loan to the supplier | It cannot recover it.

## a5 | Payroll: from gross pay to net pay | A
Working out a payslip step by step. Rates as in January 2027.
@notes
- **Payroll** is calculating what each employee is owed, deducting what the law requires, paying on time and reporting to the MRA.
- **Gross pay** = basic salary + overtime + allowances + bonuses and other taxable benefits for the period.
- **Basic salary and total emoluments are different bases.** CSG and NSF have their own bases and ceilings. PAYE is worked on emoluments.
- **Employee deductions:** **CSG** (Contribution Sociale Généralisée) 1.5% of remuneration where the basic salary is up to Rs 50,000 a month, 3% where it is above. **NSF** (National Savings Fund) 1%, up to a ceiling revised each year. **PAYE** income tax.
- **PAYE** (Pay As You Earn): the employer deducts income tax each month on a cumulative basis, using the employee's **Employee Declaration Form (EDF)**, which states the reliefs claimed (personal relief, dependants and others). With no EDF, tax is deducted at a flat 15% where emoluments exceed the monthly threshold.
- **Income tax bands (from 1 July 2026):** on chargeable income, 0% on the first Rs 500,000, 10% on the next Rs 500,000 and 20% above, with an additional higher rate on very high incomes. *Chargeable income* is net income less the reliefs and deductions the person is entitled to.
- **Net pay** = gross pay − CSG − NSF − PAYE − other lawful deductions (for example a loan repayment agreed in writing).
- **Example:** basic salary Rs 30,000, no other pay, no tax due. CSG 1.5% = Rs 450. NSF 1% = Rs 300. Net pay Rs 29,250.
- **The payslip** shows the period, gross pay by item, each deduction and net pay. Give one with every payment.
- **End-of-year bonus:** one twelfth of the year's earnings, paid in December. It is subject to PAYE and contributions.
- **Overtime and leave** come from the Workers' Rights Act and the sector's Remuneration Regulations: payroll needs accurate attendance and leave records.
- **Statement of emoluments:** by 15 February each year the employer gives each employee a statement of emoluments and tax deducted for the previous income year.
- **Confidentiality:** payroll data is personal data. Limit access and send payslips securely.
- **Try it:** basic Rs 24,000 plus overtime Rs 2,000. Work out CSG, and NSF at 1% of basic, then the net pay before any tax.
@q
? What is gross pay? | Total pay before deductions | Pay after tax and contributions are taken off | The basic salary alone, in every case | The employer's total cost of an employee | It includes overtime, allowances and bonuses.
? What rate of CSG does an employee pay where the basic salary is Rs 30,000 a month? | 1.5% | 3% | 6% | 10% | The 3% rate applies above Rs 50,000.
? What rate of CSG does an employee pay where the basic salary is Rs 80,000 a month? | 3% | 1.5% | 1% | 15% | The employer then pays 6%.
? What is the employee's NSF contribution rate? | 1% | 2.5% | 4.5% | 15% | The employer pays 2.5%.
? What is the Employee Declaration Form (EDF) for? | Telling the employer which tax reliefs to apply | Applying for annual leave each January | Registering the employee with a trade union | Declaring the employer's profits to the MRA | PAYE is then worked out with those reliefs.
? Basic salary is Rs 30,000, CSG 1.5% and NSF 1%, with no tax. What is the net pay? | Rs 29,250 | Rs 29,550 | Rs 28,500 | Rs 30,000 | 30,000 − 450 − 300.
? From 1 July 2026, what rate applies to the first Rs 500,000 of chargeable income? | 0% | 10% | 15% | 20% | The next Rs 500,000 is taxed at 10%.
? What is chargeable income? | Net income less reliefs and deductions | Gross salary before any adjustment | The amount paid into the bank each month | Income earned abroad only | Tax is calculated on it.
? Is the end-of-year bonus subject to PAYE? | Yes | No, bonuses are always free of tax | Only if paid in cash | Only for directors | It is part of emoluments.
? What must the employer give each employee by 15 February? | A statement of emoluments and tax deducted | A new employment contract for the year | A copy of the company's accounts | A refund of all the tax deducted | The employee uses it for the personal tax return.

## a6 | The employer's contributions and monthly returns | A
What the employer pays on top of salaries, and how it is returned. Rates as in January 2027.
@notes
- **On top of gross pay the employer pays:** **CSG** 3% where the basic salary is up to Rs 50,000 a month and 6% above. **NSF** 2.5%. **Training levy** 1.5% of basic salary (to the HRDC, which refunds part of the cost of approved training). **PRGF** (Portable Retirement Gratuity Fund) 4.5% of monthly remuneration for employees not covered by a private pension scheme.
- **Example, basic Rs 30,000:** CSG Rs 900, NSF Rs 750, levy Rs 450, PRGF Rs 1,350. Total on-cost Rs 3,450, so the employee costs Rs 33,450 a month before bonus and leave.
- **Budgeting rule of thumb:** allow the thirteenth-month bonus (8.33%) and the contributions, roughly 20% above basic salary.
- **The monthly return:** the employer files one joint electronic return with the MRA for PAYE, CSG, NSF, the levy and PRGF, and pays **by the end of the following month**.
- **Late payment** brings a penalty and monthly interest. Deducting from employees and not paying over is a serious offence.
- **Register as an employer** with the MRA before the first payroll. You need each employee's National Identity Card number (or passport number for a foreigner).
- **Yearly:** the employer files a **Return of Employees** with the MRA by 15 February, giving each employee's emoluments and tax for the previous income year.
- **Change coming:** CSG and PRGF are due to stop on 1 July 2027, when a new National Pensions Fund is to start. Follow the MRA's communiqués and update the payroll software.
- **Self-employed people** pay their own CSG: Rs 150 a month where net income is up to Rs 10,000, otherwise 1.5% or 3% of 90% of net income.
- **Double entry for the month:** debit Salaries expense (gross) and Employer contributions expense. Credit Bank (net pay) and the liabilities PAYE payable and Contributions payable, which are cleared when the MRA is paid.
- **Controls:** a second person reviews the payroll before payment. Compare with last month and explain each change (joiner, leaver, overtime, rise). Watch for "ghost" employees.
- **Records:** keep payroll records, EDFs and proof of payment with the other accounting records.
- **Try it:** work out the employer's total monthly cost of an employee on a basic salary of Rs 40,000.
@q
? What rate of CSG does the employer pay where the basic salary is up to Rs 50,000 a month? | 3% | 1.5% | 6% | 2.5% | The employee pays 1.5%.
? What is the employer's NSF contribution rate? | 2.5% | 1% | 4.5% | 6% | The employee pays 1%.
? What is the training levy rate? | 1.5% of basic salary | 15% of net profit | 5% of turnover | 0.1% of share capital | It funds refunds of approved training through the HRDC.
? What is the PRGF contribution rate? | 4.5% of monthly remuneration | 1% of basic salary | 10% of annual profit | 25% of the bonus | It applies where there is no private pension scheme.
? For a basic salary of Rs 30,000, what is the employer's CSG? | Rs 900 | Rs 450 | Rs 1,800 | Rs 300 | 3% of 30,000.
? By when must the monthly PAYE and contributions be paid? | The end of the following month | The end of the tax year | Within 24 hours of paying salaries | Whenever cash allows | One joint electronic return covers them.
? What is due to happen to CSG and PRGF on 1 July 2027? | They are due to stop, with a new National Pensions Fund | They are due to double for every employer | Nothing is planned | They will be paid by employees only | Payroll settings must be updated then.
? Which account is credited with the tax deducted from salaries until it is paid? | PAYE payable | Sales | Salaries expense | Trade receivables | It is a liability to the MRA.
? What is a "ghost" employee? | A false name on the payroll | An employee who works at night | A worker on unpaid leave | A director who is not paid | Payroll review by a second person helps detect it.
? What does the employer file with the MRA by 15 February? | The Return of Employees | The VAT return for December | The company's annual return to the Registrar | The trade licence renewal | It lists emoluments and tax for each employee.

## a7 | Income tax for the business | A
How profits are taxed for a sole trader and for a company. Rates as in January 2027.
@notes
- **The income year** runs from 1 July to 30 June.
- **A sole trader** is taxed personally: business profit is added to other income, reliefs are deducted, and tax is charged on chargeable income at the individual bands (0% on the first Rs 500,000, 10% on the next Rs 500,000, 20% above, from 1 July 2026).
- **The personal return** is filed electronically after 30 June, by the date the MRA sets (end of September, or mid-October for those who file and pay electronically).
- **CPS (Current Payment System):** a self-employed person above a turnover or income threshold pays tax in quarterly instalments during the year.
- **A company** pays income tax at **15%** of its chargeable income. Some activities have lower effective rates (for example export of goods at 3%).
- **The company's return** is filed electronically within **six months** of the end of its accounting year, with the tax due.
- **APS (Advance Payment System):** a company whose gross income exceeded Rs 10 million in the preceding year pays tax quarterly in advance.
- **Other company charges:** the **Corporate Social Responsibility (CSR)** fund, 2% of the previous year's chargeable income, and, for companies with turnover above Rs 50 million, the **Corporate Climate Responsibility (CCR) levy** of 2% of chargeable income.
- **Accounting profit is not taxable profit.** Start from the profit in the accounts, then *add back* what is not deductible (depreciation, fines, private expenses, entertainment beyond limits) and *deduct* what the tax law allows, such as **annual allowances** (tax depreciation at set rates).
- **Deductible expenses** are those incurred *exclusively in the production of income*: rent, salaries, stock, utilities, business interest. Personal and capital expenses are not.
- **Losses** can generally be carried forward against future profits for five years.
- **TDS (Tax Deduction at Source):** some payments (for example to contractors, for rent, and for certain professional services) require the payer to deduct tax at a set rate and pay it to the MRA.
- **Penalties:** late filing and late payment bring penalties, plus interest for each month.
- **Keep evidence** for every figure in a return. The MRA may assess within the time the law allows, and the burden of proof is on the taxpayer.
- **Try it:** accounting profit Rs 800,000, including depreciation of Rs 100,000 and a fine of Rs 20,000. Annual allowances are Rs 150,000. What is the chargeable income, and the tax at 15%?
@q
? When does the income year run? | 1 July to 30 June | 1 January to 31 December for everyone | 1 April to 31 March | 6 April to 5 April | Returns follow the end of June.
? What is the standard rate of income tax for a company? | 15% | 10% on the first Rs 500,000 only | 25% | 35% | Some activities enjoy lower effective rates.
? Within what time after its year end must a company file its return? | Six months | One month | Two years | Ten days | Tax due is paid with it.
? Above what gross income in the preceding year must a company pay under APS? | Rs 10 million | Rs 100,000 | Rs 3 million | Rs 1 billion | Tax is then paid quarterly in advance.
? How is a sole trader's business profit taxed? | As part of the owner's personal income | At the company rate of 15% on every rupee | It is not taxed at all | Under VAT only | The individual bands apply to chargeable income.
? Accounting profit is Rs 800,000 after depreciation of Rs 100,000 and a fine of Rs 20,000. Annual allowances are Rs 150,000. What is chargeable income? | Rs 770,000 | Rs 800,000 | Rs 920,000 | Rs 650,000 | 800,000 + 100,000 + 20,000 − 150,000.
? What is tax at 15% on chargeable income of Rs 770,000? | Rs 115,500 | Rs 77,000 | Rs 154,000 | Rs 11,550 | 770,000 × 15%.
? Which expense is deductible? | Rent of the shop | A fine for a traffic offence | The owner's family holiday | The purchase price of a building, in full in year one | It is incurred exclusively to produce income.
? What are annual allowances? | Tax depreciation at rates set by law | Yearly pocket money for directors | A bonus paid to staff in December | Discounts from suppliers | They replace accounting depreciation in the tax computation.
? What is TDS? | Tax the payer deducts from certain payments | A discount for paying tax early | A tax on dividends from abroad only | A type of VAT invoice | It is paid over to the MRA by the payer.

## a8 | Closing the period and reading the accounts | A
Adjustments at the period end, the two main statements, and the yearly calendar.
@notes
- **Period-end adjustments** make the accounts show what was really earned and used in the period.
- **Accruals:** costs incurred but not yet invoiced or paid (the electricity for June billed in July). Debit the expense, credit Accruals (a liability).
- **Prepayments:** amounts paid in advance for a later period (insurance paid for next year). Debit Prepayments (an asset), credit the expense.
- **Depreciation:** spreading the cost of a fixed asset over its useful life. *Straight line:* (cost − residual value) ÷ years. A Rs 60,000 computer used for four years with no residual value: Rs 15,000 a year. Debit Depreciation expense, credit Accumulated depreciation.
- **Stock (inventory):** count it at the period end and value it at the **lower of cost and net realisable value**. **Cost of sales** = opening stock + purchases − closing stock.
- **Bad and doubtful debts:** write off what will not be collected and provide for what is doubtful.
- **The income statement (profit and loss account):** Sales − Cost of sales = **Gross profit**. Gross profit − Expenses = **Net profit**.
- **The statement of financial position (balance sheet):** assets (non-current and current), liabilities (current and non-current) and equity at one date. It always balances.
- **Profit is not cash.** A profitable business can run out of cash if customers pay late or stock builds up. Watch the bank balance and a simple cash flow forecast.
- **Useful ratios:** gross margin = gross profit ÷ sales. Current ratio = current assets ÷ current liabilities. Receivable days = receivables ÷ credit sales × 365.
- **A company's yearly duties:** prepare financial statements, file them or a financial summary with the Registrar of Companies, file the **annual return**, and file the tax return. A *small private company* (turnover under Rs 100 million) has lighter requirements.
- **A monthly routine:** enter all documents, reconcile the bank, review receivables and payables, run payroll, file VAT and the payroll return, and look at the profit and loss account.
- **Know your limits:** a bookkeeper keeps the records. Audits, tax opinions and complex matters belong to a qualified accountant.
- **Try it:** opening stock Rs 50,000, purchases Rs 300,000, closing stock Rs 70,000, sales Rs 400,000. Work out cost of sales, gross profit and gross margin.
@q
? What is an accrual? | A cost incurred but not yet invoiced or paid | An amount paid in advance for next year | Cash received from a customer | A tax refund | It is recorded as an expense and a liability.
? Insurance for next year is paid this year. What is it at the year end? | A prepayment, which is an asset | An accrual, which is a liability | An expense of this year in full | Income of next year | The cost belongs to the later period.
? A Rs 60,000 computer is depreciated straight line over four years with no residual value. What is the yearly charge? | Rs 15,000 | Rs 60,000 | Rs 6,000 | Rs 24,000 | 60,000 ÷ 4.
? How is closing stock valued? | At the lower of cost and net realisable value | At selling price, to show the best profit | At the higher of cost and selling price | At nil, for prudence | Stock is never valued above what it will fetch.
? Opening stock Rs 50,000, purchases Rs 300,000, closing stock Rs 70,000. What is cost of sales? | Rs 280,000 | Rs 320,000 | Rs 420,000 | Rs 300,000 | 50,000 + 300,000 − 70,000.
? Sales are Rs 400,000 and cost of sales Rs 280,000. What is the gross margin? | 30% | 70% | 43% | 12% | Gross profit of 120,000 ÷ 400,000.
? What does the statement of financial position show? | Assets, liabilities and equity at one date | Sales and expenses over a period | Cash received and paid in the year only | The budget for next year | It is also called the balance sheet.
? Why can a profitable business run out of cash? | Customers pay late or stock builds up | Profit and cash are always the same figure | Depreciation uses up the bank balance | The accounting equation stops working | Profit is measured on the accrual basis.
? How is the current ratio calculated? | Current assets ÷ current liabilities | Sales ÷ total assets | Net profit ÷ sales | Receivables ÷ sales × 365 | It indicates ability to pay short-term debts.
? Which task belongs to a qualified accountant, not a bookkeeper? | Giving an audit opinion | Entering purchase invoices | Reconciling the bank account | Filing documents in date order | Know the limits of the role.
`;
