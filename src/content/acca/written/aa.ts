// Audit and Assurance (AA): original written questions. Format: see ./parse.ts.
export const AA_WRITTEN = `
# w1 | Controls and audit risk
## q1 | Blue Lagoon Hotels
You are an audit senior at Finch & Co. Your client, Blue Lagoon Hotels, runs nine hotels and employs 640 people. You have these notes on its **payroll system**.

- Each hotel manager can add a new employee by emailing the payroll clerk. The clerk sets them up and starts paying them.
- Staff write their hours on a paper sheet that is kept at reception. Department heads send the sheets to payroll at the end of the month. They do not sign them.
- Overtime is paid at double the normal rate. Last year it was 18% of the wage cost.
- When someone leaves, the hotel manager is expected to tell payroll. Two people were paid for three months after they left.
- The payroll clerk calculates the pay, prepares the list of bank payments and has the password that sends them to the bank. The finance director looks at the total and compares it with the month before.
- The payroll clerk's daughter works at one of the hotels, and the clerk changes her pay details.
- All staff in the finance office can open the payroll file, because it is on a shared drive with no password.
### a | 12 | Identify and explain SIX deficiencies in the payroll system. For each one, recommend a control.
+2 New employees added on an email alone: made-up staff. Require a form approved by human resources
+2 Hours not checked or signed: false hours. Electronic clocking, or sheets approved by the department head
+2 Overtime with no approval: high cost. Approval before it is worked, and a monthly report
+2 Leavers told late: paid after leaving. A leaver form sent on the day, and a check of the payroll against staff lists
+2 One person calculates and pays: fraud not found. Separate the tasks; a second person releases the payment after checking the detail
+2 The clerk changes a relative's pay: false changes. A report of all changes reviewed by a manager
+2 Payroll file open to all: private data seen or changed. Passwords and limited access
@
| Deficiency and effect | Recommended control |
|---|---|
| A hotel manager can add an employee with one email. A manager could invent a person and collect the wages. | New staff are set up only from a form with identity papers, approved by human resources at head office. |
| Nobody signs the hours sheets, and they lie at reception. Staff can write hours they did not work. | Staff clock in and out electronically. Department heads review and approve the hours each week. |
| Overtime is double pay and needs no approval. At 18% of wages, some of it may be unnecessary or false. | Department heads approve overtime **before** it is worked. The finance director sees a monthly report for each hotel. |
| Payroll hears of leavers late or not at all. Two people were paid for three months, and the money may not come back. | Human resources sends a leaver form on the day notice is given. Each quarter, managers confirm the list of people paid at their hotel. |
| The clerk calculates the pay and also sends the money. An error or a fraud would not be found, because the finance director sees only a total. | A second person checks the payment list against the payroll and holds the bank password. The finance director reviews starters, leavers and large changes, not only the total. |
| The clerk can change the pay of a relative. A false increase would not be noticed. | The system prints every change to pay details. A manager who does not work in payroll checks it to signed forms. |

A seventh point would also score: the payroll file has no password, so private data can be read or changed. Access should be limited to payroll staff.
### b | 5 | Describe FIVE substantive procedures the auditor should carry out on the wages expense.
+1 Agree the total of the monthly payrolls to the general ledger and the accounts
+1 Analytical procedure: average staff × average pay, with last year's figure and the pay rise
+1 For a sample of staff, recalculate gross pay, deductions and net pay
+1 For a sample, agree the person, rate and hours to the contract, personnel file and time records
+1 For a sample of leavers and starters, check the dates to the forms and that pay is right
+1 Agree the net pay to the bank payment list and the bank statement
+1 Compare monthly wages by hotel and ask about unusual months
@
1. **Agree** the total of the twelve monthly payrolls to the general ledger and to the figure in the accounts.
2. **Estimate** the year's cost: last year's wages, changed for the average number of staff and the pay rise. Compare it with the actual cost and ask management about a large difference.
3. For a sample of employees, **recalculate** gross pay, deductions and net pay.
4. For the same sample, **agree** the pay rate to the signed contract and the hours to the time records. Meet the person or see their identity papers, to be sure they exist.
5. Take a sample of leavers from the personnel files and **check** that their last pay is right and that they are not on the next payroll.
### c | 3 | Explain why auditors test controls, and what Finch & Co should do when controls are as weak as these.
+1 Good controls that work allow less substantive testing
+1 Weak controls: do not rely on them, do more substantive work
+1 Report significant deficiencies in writing to those charged with governance
@
Auditors must understand the controls in every audit. If the controls look good and tests show that they **work**, there is less risk of an error in the accounts, so the auditor can do less detailed testing.

Here the controls are weak, so testing them would be a waste of time. Finch & Co should do **more substantive testing**, with larger samples closer to the year end.

It must also report the significant deficiencies **in writing to those charged with governance**, in good time for the directors to act.
## q2 | Orchid Pharma
You are the audit supervisor for Orchid Pharma, a new client that makes medicines. Its year end is **30 September 20X6** and you are planning the audit. The draft accounts show profit before tax of **$8.0 million** (20X5: $5.1 million).

- During the year Orchid spent $3.6 million on developing a new cream. It has capitalised all of it as an intangible asset. Approval from the medicines authority is expected in 20X8.
- Orchid borrowed $10 million in January. The bank can ask for the money back at once if the current ratio falls below 1.5. The draft figure is 1.52.
- Medicines have a short life. Inventories are $6.8 million (20X5: $4.9 million). The count will take place at five warehouses on the same day, and one is run by another company.
- The finance director left in August. The new one starts in November. The directors receive a bonus based on profit.
- In September a hospital group, which owed $1.4 million, asked for more time to pay. No allowance has been made.
- The previous auditor resigned after a disagreement about fees.
### a | 12 | Describe SIX audit risks and explain the auditor's response to each one.
+2 Development costs: may not meet the conditions, so intangible assets and profit are overstated. Review the project, the spending and the chance of approval
+2 Loan condition: figures may be changed to stay above 1.5; if broken, the loan is current and going concern is in doubt. Recalculate it and read the agreement
+2 Inventories: old medicines may be worth less than cost. Test expiry dates and later selling prices
+2 Count at five sites, one outside: quantities may be wrong. Attend the largest sites; confirm with the outside company or visit it
+2 No finance director, and a profit bonus: more errors and a reason to overstate profit. Experienced team, professional scepticism, test judgements and journals
+2 Hospital debt: receivables overstated. Review payments after the year end and discuss an allowance
+2 New client: less knowledge, and opening balances not audited by us. More time to learn the business and work on opening balances
+1 Profit up by 57%: ask for reasons and test cut-off of sales
@
| Audit risk | Response |
|---|---|
| All $3.6m of development has been capitalised. Costs can be capitalised only when the IAS 38 conditions are met, and approval is not certain. **Intangible assets and profit may be overstated.** | Agree a sample of costs to invoices. Read the project papers and letters from the medicines authority. Ask the technical director when success became probable, and check that earlier costs are expensed. |
| The current ratio is 1.52 and the limit is 1.5. Directors may **move figures** to stay above it. If the limit is broken, the loan becomes a current liability and the company may not continue. | Read the loan agreement. Recalculate the ratio after audit adjustments. Look carefully at cut-off and at how debts are split into current and non-current. |
| Medicines expire, and inventories have grown by 39%. Some may be worth **less than cost**. | At the count, record expiry dates of a sample. Compare cost with selling prices after the year end. Review slow-moving lines and discuss an allowance. |
| The count is at five sites on one day, one of them run by another company. **Quantities may be wrong.** | Attend the count at the sites with the highest values. Ask the outside company to confirm the quantity in writing, and visit it if the amount is material. |
| There is no finance director, and the directors' bonus depends on profit. The accounts may contain **errors, or profit may be overstated on purpose**. | Use experienced staff. Apply professional scepticism. Test journals near the year end and all large estimates. |
| A hospital group cannot pay $1.4m on time. **Receivables may be overstated.** | Look for payments after the year end. Read letters with the hospital. Discuss an allowance with management. |

Other risks also score: this is the firm's first audit, so opening balances need extra work, and the 57% rise in profit needs an explanation.
### b | 4 | Explain what the firm should have done before it accepted Orchid as a client.
+1 Contact the previous auditor, with the client's permission
+1 Check independence, skills, staff and time
+1 Learn about the client: the directors' honesty and the reasons for the change
+1 Check the basic conditions of an audit and agree an engagement letter
@
1. **Write to the previous auditor**, with Orchid's permission, and ask whether there is any reason not to accept. If Orchid refuses permission, the firm should not accept.
2. **Check itself:** independence from Orchid, and enough staff who know the medicines business at that time of year.
3. **Check the client:** the identity and honesty of the directors, and money-laundering checks. The quarrel over fees needs a clear answer.
4. **Check that an audit is possible:** the accounting rules are acceptable, and management accepts its duties. Then both sides sign an **engagement letter**.
### c | 4 | Explain materiality and performance materiality, and how the auditor of Orchid would set them.
+1 Material: could influence the decisions of people who use the accounts
+1 A starting figure, for example 5% of profit before tax, about $400,000
+1 Performance materiality is lower, so that small errors together do not pass the limit
+1 Judgement: set lower here because of the risks, and reviewed during the audit
@
An error is **material** if it could change the decisions of people who read the accounts. The size and the nature of the error both count.

The auditor chooses a starting figure. A common one is 5% of profit before tax: 5% × $8.0m = **$400,000**. This is judgement, not a rule.

**Performance materiality** is set lower, so that several small errors do not add up to a material one. For Orchid it should be set well below $400,000, because this is a new client with a high risk of error. Both figures are looked at again if the draft profit changes.
# w2 | Evidence, ethics and reporting
## q1 | Heron Furniture
You are auditing Heron Furniture for the year to 31 March 20X7. Profit before tax is $4.2 million and total assets are $36 million.

- **Receivables** are $5.6 million, from about 400 customers.
- **A provision of $380,000** has been made for repairs under a two-year guarantee. Last year it was $610,000. Sales were about the same.
- **A new warehouse** was built during the year by Heron's own workers and an outside builder, at a cost of $2.9 million.
- On 20 May 20X7, before the audit report is signed, a **fire** destroyed inventories that cost $1.8 million. They were insured for half of that. Heron can carry on trading.
### a | 5 | Describe FIVE substantive procedures on receivables.
+1 Send letters to a sample of customers to confirm the balance, and follow up the replies
+1 Trace payments received after the year end to the bank
+1 Review the list of debts by age and discuss old ones with the credit controller
+1 Recalculate the allowance and compare last year's with what was really lost
+1 Cut-off: match sales invoices around the year end with delivery notes
+1 Agree the list of balances to the ledger and the accounts
+1 Compare receivables days with last year
@
1. **Confirm** a sample of balances by writing to the customers and asking them to reply to the auditor. Investigate each difference.
2. **Trace** money received in April and May 20X7 to the bank statement and to the invoices it pays.
3. **Review** the list of debts by age. Discuss old balances with the credit controller and read the letters about them.
4. **Test cut-off:** take the last deliveries before the year end and the first after it, and check that each sale is in the right year.
5. **Agree** the list of 400 balances to the ledger total and to the accounts, and add it up again.
### b | 4 | Describe FOUR procedures on the guarantee provision.
+1 Ask management how it was worked out and why it fell
+1 Recalculate it and check the data used
+1 Compare last year's provision with the repairs really paid
+1 Compare with claims after the year end
+1 Compare the terms of the guarantee and the level of sales
+1 Get a written representation
@
1. **Ask** management how the provision was calculated, and why it fell by 38% when sales did not.
2. **Recalculate** it, and test the sales and claims figures it uses against the records.
3. **Compare** last year's $610,000 with the repairs paid this year. This shows whether management's estimates are usually right.
4. **Review** claims received after the year end, and compare them with the number expected.
### c | 4 | Describe FOUR procedures on the cost of the new warehouse.
+1 Agree the builder's invoices to the contract and the payments
+1 Agree materials to invoices
+1 Agree the wages of Heron's workers to time records and pay rates
+1 Check that only direct costs are included, with no general overheads or training
+1 Visit the warehouse
+1 Check the date it was ready and that depreciation starts then
@
1. **Agree** the outside builder's bills to the contract and to the bank payments.
2. **Test wages** of Heron's own workers: agree the hours to time records and the rates to the payroll.
3. **Read** the list of costs and check that all of them were needed to bring the building into use. General office costs and repairs to other buildings must be expenses.
4. **Visit** the warehouse to see that it exists and is in use, and check that depreciation started when it was ready.
### d | 7 | Explain how the fire should be treated in the accounts, the audit work needed, and the effect on the audit report if the directors refuse to change anything.
+1.5 A non-adjusting event: it happened after the year end
+1 Material: the $0.9m loss is about 21% of profit, so it must be disclosed
+1.5 Audit work: the cost and quantity of the goods, the insurance letter, going concern
+1 If not disclosed, the accounts have a material misstatement
+1 Material but not pervasive: a qualified opinion, "except for"
+1 A basis for qualified opinion paragraph that explains the matter
@
**In the accounts.** The fire happened after 31 March 20X7 and tells us nothing about conditions on that date. Under IAS 10 it is a **non-adjusting event**. The figures stay as they are. The net loss is about $1.8m − $0.9m = $0.9 million, which is 21% of profit, so a note must describe the fire and its cost.

**Audit work.** Check the cost of the lost goods to the inventory records and invoices. Read the insurance policy and the insurer's letters to see that half will really be paid. Look at forecasts and orders to confirm that Heron can carry on trading. Read the draft note.

**In the audit report.** If the directors refuse to add the note, the accounts contain a **material misstatement** in the disclosures. It concerns one matter, so it is not pervasive. The auditor gives a **qualified opinion**: the accounts are fair "except for" the missing note. A paragraph called "Basis for qualified opinion" explains the fire and its effect.
## q2 | Finch & Co and Reef Travel
Finch & Co has audited Reef Travel, a listed company, for eight years. The same partner has led the audit all that time. You are planning this year's work, and you learn that:

- Reef's fees are 17% of Finch & Co's total fee income, as they were last year.
- The finance director has offered the audit team a week in one of Reef's hotels at a 60% discount.
- The audit manager's husband has just become Reef's financial controller.
- Reef has asked Finch & Co to prepare its year-end tax calculations and to design its new accounting system.
- Half of last year's audit fee has not been paid.
### a | 10 | Identify and explain FIVE threats to the auditor's independence, and say how to deal with each one.
+2 Eight years with one partner: familiarity. Change the partner; seven years is the limit for a listed client, then a break
+2 Fees above 15% for two years: self-interest. Tell those charged with governance, have the work reviewed from outside, and reduce the share
+2 Discount: self-interest and familiarity. Refuse it
+2 Husband is financial controller: self-interest, familiarity and intimidation. Take the manager off the audit
+2 Tax figures and accounting system: self-review. Do not do it for a listed client when it feeds the accounts
+2 Old fee: it is like a loan, self-interest. Ask for payment before the report, or a payment plan
@
| Threat | What to do |
|---|---|
| **Familiarity:** one partner for eight years may trust the client too easily. | A partner may lead the audit of a listed company for seven years at most. Another partner must take over now, and the old one stays away for the required break. |
| **Self-interest:** 17% of the firm's fees come from Reef, for the second year. The firm may be afraid to lose it. | Above 15% for two years, the firm must tell those charged with governance and have the audit reviewed by someone outside the firm. It should also win other clients or give up some work for Reef. |
| **Self-interest and familiarity:** a 60% discount on a holiday is not small. | The team must refuse. The partner explains why to the finance director. |
| **Familiarity, self-interest and intimidation:** the manager would check figures prepared by a husband. | Take the manager off the audit team and review any work already done. |
| **Self-review:** the firm would audit its own tax figures and its own system. | For a listed client, the firm must refuse work that goes into the accounts it audits. Reef should use another firm. |

The unpaid fee would also score. It is close to a **loan** to the client, so the firm should ask for payment before this year's report is signed.
### b | 5 | Explain what "professional scepticism" means and when the auditor of Reef Travel needs it most.
+1 A questioning mind
+1 Alert to signs of error or fraud, and to evidence that does not agree
+1 Judging evidence carefully, not assuming management is honest or dishonest
+2 Applied: estimates, one-off transactions, a long relationship, or a new financial controller close to the team
@
**Professional scepticism** is a questioning mind. The auditor looks out for signs of error or fraud and judges the evidence carefully. They do not assume that management is dishonest, and they do not take every answer as true.

At Reef, a team that has known the client for eight years may stop asking hard questions. Scepticism matters most:

- for **estimates**, such as refunds due to travellers, where management can choose a figure;
- for **revenue** near the year end, because holidays are paid for before they are taken;
- when two pieces of **evidence do not agree**, for example a letter from a hotel and Reef's own record.
### c | 5 | Explain the difference between an internal auditor and an external auditor, and how Finch & Co could use the work of Reef's internal audit department.
+1 External: an opinion on the accounts for shareholders, required by law
+1 Internal: helps management with controls, risk and efficiency
+1 Independence differs: internal auditors are employees
+1 Before using their work, judge their objectivity, skill and method
+1 Finch & Co stays fully responsible, and must do the high-judgement work itself
@
The **external auditor** gives an opinion on the accounts to the shareholders. The law sets the work, and the auditor is independent of the company. The **internal auditor** works for the company. Management or the audit committee decides the work, which may cover controls, risks, value for money or fraud.

Finch & Co can use internal audit work, for example on ticket sales at the branches, if it first looks at:

- **objectivity:** does the head of internal audit report to the audit committee, not to the finance director?
- **skill:** are the staff qualified and trained?
- **method:** is the work planned, recorded and reviewed?

It must repeat some of the tests. It stays **fully responsible** for its opinion, and does the work on risky judgements itself.
`;
