// CIMA Operational Level: E1, P1 and F1. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CIMA = `
## a1 | The finance function and its people | E1
What finance does for an organisation, and how its shape has changed.
@notes
- **Why finance exists:** to help the organisation *create* value (planning, forecasting, allocating resources) and *preserve* value (control, risk, compliance).
- **Five activities:** assemble information, analyse it for insight, advise and influence decisions, apply the decisions to get impact, and acumen that connects them all.
- **Shape:** from a triangle with many bookkeepers, to a hexagon as routine work moved to shared services, to a **diamond** in the digital era: few at the base, many in the middle turning data into insight.
- **Four levels in the digital finance function:** finance operations (assemble and extract), specialist areas (generate insight), strategic partnering for value (influence), and the strategic leadership team.
- **Specialists** include financial reporting, FP&A (financial planning and analysis), tax, treasury, internal audit and project appraisal.
- **Shared service centre (SSC):** one internal team serves many units. **Outsourcing:** a third party does the work.
- **Finance business partner:** works beside operating managers and challenges as well as supports them.
- **CIMA Code of Ethics:** integrity, objectivity, professional competence and due care, confidentiality, professional behaviour.
- **Stewardship:** looking after resources on behalf of the owners.
@talk
A: What does a finance team really do? Most people would say bookkeeping.
B: That used to be most of it. Today software records the transactions, and people are paid for what they do with the information.
A: CIMA lists five activities. Can you make them stick?
B: Think of a doctor. Assemble the test results. Analyse them. Advise the patient. Apply the treatment. And acumen, the experience that ties it all together.
A: Then there are the shapes. Triangle, hexagon, diamond.
B: The triangle had a wide base of clerks. When routine work went to shared service centres, the sides bulged. Now robots do much of the base, so the shape is a diamond. Few people at the bottom, many in the middle finding insight.
A: Shared services or outsourcing, what is the difference?
B: Who employs the people. A shared service centre belongs to the group. An outsourcer is another company, with a contract.
A: And the business partner?
B: That is the accountant who sits with the sales director, understands the market, and has the courage to say, this campaign loses money.
A: That takes tact.
B: And ethics. Objectivity means you do not bend the numbers because you like the people. Remember all five principles. Integrity, objectivity, competence, confidentiality and professional behaviour.
@q
? In the digital era, which shape does CIMA use for the finance function? | A diamond | A triangle | A circle | A pyramid turned upside down | Automation shrinks the base of routine work, while the middle, which produces insight, grows.
? Which activity comes first in the work of the finance function? | Assembling information | Advising managers | Applying decisions | Influencing the board | Data must be collected and cleaned before it can be analysed or used to advise.
? A group sets up one internal team to process payroll for all its companies. What is this? | A shared service centre | Outsourcing | A joint venture | A finance business partner | The work stays inside the group but is done once, for everyone.
? Which is an example of finance PRESERVING value? | Strong controls that prevent fraud | Appraising a new product | Finding a cheaper source of capital for growth | Forecasting sales in a new market | Preserving value means protecting what the organisation has. The others help to create new value.
? A manager asks an accountant to raise a forecast because "the bank likes growth". Which principle is most at risk? | Integrity | Confidentiality | Professional behaviour only | Due care only | Knowingly being linked with misleading information breaks integrity.
? What marks out a finance business partner? | Works with operating managers to support and challenge decisions | Records transactions and prepares the statutory accounts only | Audits the external accounts | Is a co-owner of the business | The role is to influence decisions using financial insight and knowledge of the business.
? Which task belongs to the treasury function? | Managing cash and currency risk | Preparing the tax return | Testing internal controls | Setting product prices | Treasury looks after cash, funding, banking and financial risks.
? What is a main disadvantage of outsourcing a finance process? | Loss of control and in-house knowledge | It always costs more | It removes all legal duties from the company | The provider cannot use technology | Knowledge leaves the organisation and it depends on the provider. Legal duties stay with the company.
? Which team mainly turns budgets and results into forward-looking insight for managers? | Financial planning and analysis | Accounts payable | Payroll | Accounts payable and receivable | FP&A builds plans and forecasts and explains variances.
? An accountant reads in a client file that a rival is for sale and tells a friend. Which principle is broken? | Confidentiality | Professional competence | Competence | Due care | Information gained at work must not be disclosed or used for personal gain without authority.
? Why did shared service centres become popular? | Standard processes give economies of scale | They give each unit its own way of working | They remove the need for controls | They bring decisions closer to customers | Doing the same work in one place, one way, cuts cost and errors.
? The directors run a company with money that belongs to the shareholders. What is their duty to look after it called? | Stewardship | Segregation | Materiality | Goodwill | Stewards care for resources on behalf of others and account for them.
? Which level of the finance function sets its vision and works with the chief executive? | The strategic leadership team | Finance operations | The specialist level | The shared service centre | The CFO and senior team lead the function and help to shape strategy.
? Which skill has gained most importance as routine finance work is automated? | Communicating insight to non-accountants | Manual ledger posting | Fast and exact typing of supplier invoices | Filing paper records | Machines process; people explain, question and persuade.
? A threat to objectivity arises when an accountant prepares a report on a business that belongs to a close relative. What type of threat is it? | Familiarity | Intimidation | Advocacy | Self-review | A close relationship makes a person too sympathetic to the interests of the other.

## a2 | Technology and data in finance | E1
Cloud, automation, AI and data: what each is for, and the risks they bring.
@notes
- **Fourth industrial revolution:** physical and digital systems joined together. Examples: cloud, big data, the internet of things, 3D printing, blockchain, AI.
- **Cloud computing:** software and storage rented over the internet. Low upfront cost and easy to scale; depends on the provider and raises security questions.
- **Robotic process automation (RPA):** software that follows rules to do repetitive tasks, such as matching invoices.
- **Artificial intelligence:** systems that learn from data. *Generative AI* writes text, code or images, and can be wrong with great confidence, so a person must check.
- **Blockchain:** a shared ledger that is very hard to alter.
- **Big data, the Vs:** volume, velocity, variety, veracity, value.
- **Data journey:** extract, transform, load (*ETL*) into a *data warehouse* (structured) or a *data lake* (raw), then model, analyse and present.
- **Types of analysis:** descriptive (what happened), diagnostic (why), predictive (what may happen), prescriptive (what to do).
- **Data visualisation:** pick the chart for the question. Line for trends, bar for comparison, scatter for relationships.
- **Digital mindset:** curious, willing to learn, comfortable with change.
- **Risks:** cyber attack (phishing, ransomware), privacy breaches, biased algorithms, unclear responsibility.
@talk
A: Do I need to be a programmer to pass this part?
B: No. You need to know what each tool is good for, and what can go wrong.
A: Start with robotic process automation. Are there real robots?
B: No metal at all. It is software that copies what a clerk does on screen. Open the email, read the invoice, type the numbers. It never gets tired, and it never thinks.
A: So how is artificial intelligence different?
B: It learns. RPA follows rules you write. AI finds patterns in data and improves. Generative AI goes further and creates new text or images.
A: Can we trust it?
B: Check it. It can invent a number that looks perfect. The accountant is still responsible for the report.
A: Then data. I mix up warehouse and lake.
B: A warehouse is tidy shelves: cleaned, labelled, ready to use. A lake is everything poured in raw, for data scientists to fish in later.
A: Four types of analysis?
B: Ask four questions about falling sales. What happened? Descriptive. Why? Diagnostic. What next? Predictive. What should we do? Prescriptive.
A: Good. And the risks?
B: The easy way into a company is not a clever hack. It is an email that tricks a tired person. Phishing. So train your people as well as your firewall.
@q
? Software copies a clerk's steps to enter supplier invoices, using fixed rules. Which technology is it? | Robotic process automation | Artificial neural networks | Blockchain | 3D printing | RPA suits high-volume, rule-based work. It does not learn.
? Sales fell in March and an analyst looks for the reason. Which type of analysis is this? | Diagnostic | Descriptive | Predictive | Prescriptive | Descriptive says what happened. Diagnostic asks why.
? Which "V" of big data concerns whether the data can be trusted? | Veracity | Volume | Velocity | Variety | Veracity is about accuracy and reliability.
? A company stores raw data of every type for possible later use. Where is it stored? | In a data lake | In a data warehouse | In a spreadsheet model | In a ledger | A lake holds raw data in its original form. A warehouse holds cleaned, structured data.
? What does ETL stand for? | Extract, transform, load | Estimate, test, launch | Enter, total, lock | Evaluate, trace, link | Data is taken from its source, cleaned into a common format and loaded into a store.
? A member of staff gets an email that seems to come from the CEO and asks for an urgent payment. What is this kind of attack? | Phishing | A denial of service | Ransomware | Data mining | Phishing pretends to be a trusted person in order to get money or information.
? Which is the main benefit of cloud accounting for a small business? | Low upfront cost and access from anywhere | It works without the internet | It removes the need for passwords | The data can never be lost | The provider runs the hardware, and the business pays as it goes. It must still manage access.
? Which chart best shows how costs have moved month by month over three years? | A line chart | A pie chart | A scatter diagram | A single gauge | Lines show trends over time.
? What makes a blockchain record hard to falsify? | Copies are shared and each block is linked to the one before | It is printed on paper | One trusted manager holds the only key to the records | It is deleted every night | A change would have to be made in every later block and accepted across the network.
? A recruitment algorithm trained on past hires rejects most women. What is the main problem? | Bias in the training data | Too little computer storage | Slow processing speed | The use of a data lake | The system learned past discrimination. Data and results have to be tested for bias.
? A generative AI tool drafts a report that quotes a law which does not exist. What should the accountant do? | Check every fact against a reliable source before use | Trust it, as computers do not make mistakes | Blame the software supplier | Ask the tool if it is sure and then send it | Generative AI can invent details. The professional remains responsible.
? A model suggests how many staff to schedule each day to meet demand at least cost. Which type of analysis is it? | Prescriptive | Descriptive | Diagnostic | Historical | It recommends an action rather than only predicting demand.
? Sensors in delivery vans send their location and engine data to head office. What is this an example of? | The internet of things | Blockchain | Data visualisation | Process mapping | Physical objects connected to the internet collect and share data.
? Which principle of data protection says a company should collect only what it needs? | Data minimisation | Data velocity | Portability | Consolidation | Personal data should be adequate, relevant and limited to the purpose.
? Which attitude best describes a digital mindset? | Curiosity and willingness to keep learning | Refusing tools until they are perfect | Leaving technology to the IT team | Using the newest tool for every task | Tools change quickly, so the habit of learning matters more than any one tool.

## a3 | Finance working with the rest of the business | E1
How finance connects with operations, marketing, HR and IT, and the measures each uses.
@notes
- **Operations:** turns inputs into goods and services. Finance helps with costing, inventory, capacity and quality. KPIs: units per hour, defect rate, on-time delivery.
- **Lean and just in time (JIT):** remove waste, hold little inventory. **TQM:** quality is everyone's job, prevent rather than correct.
- **The 4 Vs of operations:** volume, variety, variation in demand, visibility to customers.
- **Marketing mix, the 7 Ps:** product, price, place, promotion, people, process, physical evidence.
- **Segmentation, targeting, positioning:** split the market, choose a group, decide how to be seen.
- **Marketing KPIs:** market share, customer acquisition cost, customer lifetime value, conversion rate.
- **Human resources:** plan, recruit, train, appraise, reward. KPIs: staff turnover, absence, training days, engagement.
- **Employee turnover** = leavers ÷ average number of employees.
- **IT:** systems, support, security. KPIs: system uptime, helpdesk response time, project delivery.
- **Good KPIs** are few, clear, linked to goals, and within the control of the person measured.
- **Sustainability:** the triple bottom line of people, planet and profit. ESG reporting now needs data from every department.
@talk
A: Why does an accounting exam ask about marketing and HR?
B: Because a number without its story is useless. If staff costs jump, you need to ask HR. If margins fall, you talk to sales.
A: Let's walk around the building. Operations first.
B: They turn inputs into products. Finance helps them see the cost of waste. A faulty part costs little if you catch it at the start, and a fortune if the customer finds it.
A: Just in time?
B: Parts arrive as you need them. Little inventory, little cash tied up. But if one supplier has a storm, your whole factory stops.
A: Next door, marketing.
B: Seven Ps. Product, price, place, promotion, then people, process and physical evidence for services. Finance asks: what does it cost to win a customer, and how much will that customer bring over the years?
A: Human resources?
B: Watch staff turnover. Replacing a trained person can cost months of salary, and none of it shows up on one line of the accounts.
A: And IT?
B: Uptime. If the system is down for one hour on the last day of the month, ask payroll how it feels.
A: What makes a good KPI?
B: It is clear, it matters, and the person measured can actually change it. Otherwise you only measure luck.
@q
? A factory receives parts a few hours before they are used. What system is it? | Just in time | Economic order quantity | Safety stock | Batch costing | JIT keeps inventory very low, which needs reliable suppliers.
? A firm spends $20,000 on a campaign that wins 400 customers. What is the customer acquisition cost? | $50 | $20 | $80 | $400 | 20,000 ÷ 400 = $50 a customer.
? Which of the 7 Ps covers the look of a hotel lobby and its staff uniforms? | Physical evidence | Place | Processes and people | Process | Services cannot be touched, so customers judge by what they see around them.
? A company had 200 employees on average and 30 left during the year. What was staff turnover? | 15% | 30% | 6.7% | 17.6% | 30 ÷ 200 = 15%.
? Which KPI belongs mainly to the IT function? | System uptime | Defect rate | Market share | Absence rate | Uptime measures how much of the time systems are available.
? What is the main idea of total quality management? | Prevent errors; everyone is responsible | Inspect finished goods more often | Leave quality to one department | Accept a fixed level of faults | TQM seeks continuous improvement and right first time.
? A soft drink maker sells a sugar-free version to sports players aged 18 to 30. Which step is choosing that group? | Targeting | Positioning | Segmentation | Distribution | Segmentation divides the market. Targeting selects the segment to serve.
? Which KPI is poor for judging a shop manager? | Changes in the national interest rate | Sales per square metre | Customer complaints | Sales per square metre in the shop | A manager should be judged on what can be influenced.
? What is a main risk of just-in-time supply? | A late delivery stops production | High storage costs | Goods going out of date in store | Too much cash tied up in goods | With no buffer inventory, any delay hits output at once.
? How does finance most help marketing with a new product? | By testing its price, volume and cost forecasts | By choosing the colours of its advertisement | By choosing the brand colours | By visiting customers at home | Finance brings contribution, break-even and return on the campaign.
? In the 4 Vs of operations, which one describes how much of the work customers see? | Visibility | Volume | Variety | Variation | A restaurant has high visibility. A warehouse has little.
? The "triple bottom line" measures: | people, planet and profit | price, product and place | cost, volume and profit | sales, tax and dividends | It adds social and environmental results to the financial one.
? Which HR process sets goals with an employee and reviews results? | Performance appraisal | Induction | Job analysis | Redundancy | Appraisal looks at past performance and agrees development and targets.
? A loyal customer brings $300 profit a year and stays five years on average. Ignoring discounting, what is the lifetime value? | $1,500 | $300 | $60 | $1,800 | 300 × 5 = $1,500. It can be compared with the cost of winning the customer.
? Which cost of poor quality is usually the highest? | Faults found by the customer | Training of operators | Inspection of parts on arrival | Design reviews | External failure adds returns, repairs, claims and lost reputation.

## b1 | Costing: absorption, marginal, ABC and variances | P1
How to cost a unit, and how to explain the gap between plan and result.
@notes
- **Cost behaviour:** fixed, variable, semi-variable, stepped. The *high-low method* splits a semi-variable cost.
- **Overhead absorption rate (OAR)** = budgeted overhead ÷ budgeted activity. *Over-absorbed* when absorbed is above actual.
- **Absorption costing** puts fixed production overhead into units. **Marginal costing** treats it as a cost of the period.
- **Profit difference** = change in inventory units × fixed overhead per unit. If inventory rises, absorption profit is higher.
- **Activity-based costing (ABC):** group overheads into *cost pools*, find the *cost driver*, charge by use. Good when overheads are high and products vary.
- **Material price variance** = (standard price − actual price) × actual quantity. **Usage** = (standard quantity − actual quantity) × standard price.
- **Labour rate** = (standard rate − actual rate) × actual hours. **Efficiency** = (standard hours − actual hours) × standard rate.
- **Fixed overhead** (absorption): expenditure variance and volume variance.
- **Sales volume variance** = (actual units − budget units) × standard contribution or profit.
- **Cost of quality:** prevention, appraisal, internal failure, external failure.
- **Environmental costs** are often hidden in general overheads, so managers do not see them.
@talk
A: Costing looks like a forest of formulas. How do I find the path?
B: Ask what question each method answers. Absorption asks, what is the full cost of making this? Marginal asks, what does one more unit cost?
A: Why do the two give different profits?
B: Inventory. Under absorption costing, unsold units carry some fixed overhead into next year. So if inventory grows, absorption profit is higher.
A: And if inventory falls?
B: The opposite. Last year's overhead comes out of the store and hits this year's profit.
A: Activity-based costing. When is it worth the trouble?
B: When products use overheads in very different ways. A small special order may need as many machine set-ups as a huge standard one. Traditional costing hides that. ABC shows it.
A: Now variances. There are so many.
B: Two questions each time. Did we pay a different price? Did we use a different amount? For price, use actual quantity. For quantity, use standard price.
A: And what does a variance mean?
B: It is a question, not an answer. A cheap material gives a nice price variance. Then the workers struggle with it, and the usage variance is terrible. The buyer looks like a hero and the factory looks guilty.
A: So read them together.
B: Always.
@q
? Inventory rises during the month. Compared with marginal costing, absorption costing profit is: | higher | lower | the same | zero | Some fixed overhead is carried forward in closing inventory instead of being charged now.
? Budgeted overhead is $120,000 for 10,000 hours. Actual hours are 10,500 and actual overhead is $123,000. What is the result? | $3,000 over-absorbed | $3,000 under-absorbed | $6,000 over-absorbed | $6,000 under-absorbed | OAR is $12. Absorbed 10,500 × 12 = $126,000, against $123,000 actual.
? Standard price is $5 a kg. The company buys and uses 2,000 kg for $9,600. What is the material price variance? | $400 favourable | $400 adverse | $1,600 favourable | $200 favourable | 2,000 × $5 = $10,000, less $9,600 actual.
? A job should take 500 hours at a standard rate of $15. It takes 540 hours. What is the labour efficiency variance? | $600 adverse | $600 favourable | $40 adverse | $8,100 adverse | (500 − 540) × $15 = $600 adverse.
? Which cost driver suits the cost of setting up machines? | Number of production runs | Units produced | Number of direct labour hours | Floor area | Set-up cost depends on how often machines are set up, not on how long each run is.
? Total cost was $46,000 for 8,000 units and $34,000 for 5,000 units. What is the variable cost per unit? | $4.00 | $5.75 | $6.80 | $3.75 | High-low: (46,000 − 34,000) ÷ (8,000 − 5,000) = $4.
? When does ABC add most over traditional absorption costing? | When overheads are large and products vary in complexity | When there is only one product | When direct labour is the main cost | When there are no overheads | One product, or few overheads, gives little to share out in a better way.
? A buyer switches to cheap, poor material. Which pair of variances is most likely? | Favourable price, adverse usage | Adverse price, favourable usage | Favourable price, favourable usage | Adverse price, adverse usage | The price is lower but more is wasted. Variances are often linked.
? Training staff to avoid defects is which cost of quality? | Prevention | Appraisal | Internal failure | External failure | It is spent before the product is made, to stop faults from happening.
? Which cost is a stepped fixed cost? | A supervisor needed for every 20 workers | Raw material per unit | A yearly software licence at one price | Electricity used by the hour | It stays constant within a range, then jumps to a new level.
? Production is 5,000 units and sales are 4,600. Fixed overhead is $6 a unit. By how much does absorption profit exceed marginal profit? | $2,400 | $30,000 | $27,600 | $400 | 400 units added to inventory × $6.
? In marginal costing, how are fixed production overheads treated? | Written off as a cost of the period | Added to each unit | Left out of the accounts | Charged only when units are sold | Only variable production costs go into inventory.
? Actual sales are 1,100 units against a budget of 1,000. Standard contribution is $8 a unit. What is the sales volume contribution variance? | $800 favourable | $800 adverse | $8,800 favourable | $100 favourable | (1,100 − 1,000) × $8.
? Why might managers overlook environmental costs such as waste disposal? | They are hidden in general overheads | They are always zero | Accounting standards forbid recording them | They are paid by customers | When costs are pooled, nobody sees which product causes them.
? Which is a semi-variable cost? | A phone bill with a line rental and a charge per call | Rent of a factory | Direct materials | A manager's fixed salary with no bonus or overtime | It has a fixed part and a part that changes with activity.

## b2 | Budgets and budgetary control | P1
Building a budget, forecasting, and using budgets without harming people.
@notes
- **Purposes:** plan, coordinate, communicate, motivate, control, evaluate, authorise.
- **Order:** start with the *principal budget factor* (often sales), then production, materials, labour, overheads, cash, and the *master budget* (profit, position, cash).
- **Production units** = sales + closing inventory − opening inventory. **Purchases** = usage + closing materials − opening materials.
- **Approaches:** *incremental* (last year plus a change), *zero-based* (justify every cost from nothing), *rolling* (always 12 months ahead), *activity-based*, *beyond budgeting*.
- **Fixed budget:** one level of activity. **Flexed budget:** adjusted to actual activity, so the comparison is fair.
- **Forecasting:** time series = trend + seasonal variation (additive) or trend × seasonal index (multiplicative). *Regression* gives y = a + bx.
- **Feedback control** acts after the event; **feedforward control** compares a forecast with the target and acts before it.
- **Controllability:** judge managers only on what they can influence.
- **Behaviour:** *participation* can motivate; *budgetary slack* pads costs; targets that are too hard are ignored.
- **What-if analysis:** change one input in the model and see the effect.
@talk
A: Why do people groan when they hear the word budget?
B: Because it is often used as a stick. Used well, it is a map. It tells everyone where we are going and what they may spend on the way.
A: Where do I start building one?
B: With whatever limits you. For most firms that is sales. If you can sell only a thousand, there is no use planning to make two thousand.
A: Then production?
B: Sales, plus what you want left in the store at the end, minus what is there at the start. That little sum appears in almost every exam.
A: Incremental or zero-based?
B: Incremental takes last year and adds three percent. Quick, but it keeps last year's waste alive. Zero-based makes each cost explain itself. Thorough, but slow.
A: What is flexing?
B: Suppose we planned for a thousand units and made twelve hundred. Of course we used more material. Comparing with the old budget is unfair. Flex it to twelve hundred, then compare.
A: And the human side?
B: If managers know the budget will be cut, they pad it. That is slack. If the target is impossible, they give up. Aim for tight but achievable, and let them have a say.
A: Feedforward?
B: Looking through the windscreen instead of the mirror.
@q
? Budgeted sales are 5,000 units, opening inventory is 600 and closing inventory should be 800. How many units must be produced? | 5,200 | 4,800 | 5,800 | 5,000 | 5,000 + 800 − 600 = 5,200.
? Which budget is prepared first when demand limits the business? | Sales | Production | Cash | Labour | The principal budget factor sets the level for all other budgets.
? A manager must justify every cost from nothing each year. What approach is this? | Zero-based budgeting | Incremental budgeting | Rolling budgeting | Flexible budgeting | No cost is accepted only because it was spent last year.
? A budget allowed $40,000 of variable cost for 8,000 units. Actual output was 9,000 units. What is the flexed allowance? | $45,000 | $40,000 | $44,000 | $36,000 | $5 a unit × 9,000 units.
? A manager adds 10% to the costs expected so that targets are easy to meet. What is this called? | Budgetary slack | Goal congruence | Flexing | Feedforward control | Slack hides true costs and weakens the budget as a control.
? The trend for quarter 3 is 400 units and the seasonal variation is −50 (additive). What is the forecast? | 350 | 450 | 200 | 8 | In the additive model, forecast = trend + seasonal variation = 400 − 50.
? A cash forecast shows a shortage in three months, and the manager arranges a loan today. What type of control is it? | Feedforward | Feedback | Budgetary slack | Variance analysis | Action is taken on a forecast, before the problem happens.
? What is a rolling budget? | One that adds a new period as each period ends | One fixed for five years | One that ignores inflation | One that is set once and never changed in the year | It always looks the same distance ahead, for example 12 months.
? A cost forecast line is y = 2,000 + 3x, where x is units. What does it predict for 1,500 units? | $6,500 | $4,500 | $5,000 | $3,500 | 2,000 + 3 × 1,500 = 6,500.
? A factory manager is criticised because head office rent rose. Which principle is ignored? | Controllability | Goal congruence | Prudence | Consistency | Managers should answer for costs they can influence.
? What does the master budget include? | Budgeted profit, financial position and cash flow | Only the sales forecast | Only the plan for buying long-term assets | The audited accounts | It brings the functional budgets together in summary form.
? What is a likely benefit of participative budgeting? | Managers are more committed to the targets | It is always quicker | It removes all slack | Top management no longer needs to check the budget | People accept targets that they helped to set, although slack may creep in.
? 10,000 units need 2 kg each. Materials should fall from 3,000 kg to 2,000 kg. How much must be bought? | 19,000 kg | 21,000 kg | 20,000 kg | 17,000 kg | Usage 20,000 + closing 2,000 − opening 3,000.
? What is the main weakness of incremental budgeting? | Past inefficiency is carried forward | It takes too long to prepare | It needs new data for each cost | It cannot be used by service firms | Last year's figure is accepted as the starting point.
? Which idea is central to "beyond budgeting"? | Replace fixed yearly targets with flexible, relative ones | Prepare the yearly budget twice to improve accuracy | Let finance set all targets | Use only manual records | It favours devolved decisions and comparison with peers over a fixed annual contract.

## b3 | Short-term decisions | P1
Break-even, relevant costs, limiting factors and pricing.
@notes
- **Contribution** = selling price − variable cost.
- **Break-even units** = fixed costs ÷ contribution per unit. **C/S ratio** = contribution ÷ sales; break-even revenue = fixed costs ÷ C/S ratio.
- **Target profit units** = (fixed costs + target profit) ÷ contribution per unit.
- **Margin of safety** = (budgeted sales − break-even sales) ÷ budgeted sales.
- **Relevant costs** are future, incremental cash flows. Ignore *sunk* costs, *committed* costs, depreciation and shared overheads that do not change.
- **Material already held:** if used regularly, cost = replacement price. If not, cost = the higher of resale value and value in another use.
- **Scarce labour:** relevant cost = the wage + the contribution lost elsewhere.
- **One limiting factor:** rank products by contribution per unit of the scarce resource.
- **Several limiting factors:** linear programming. Define the variables, objective function and constraints, then find the best corner of the feasible region.
- **Make or buy, shut down, one-off order:** compare only what changes, then think about quality, staff and customers.
- **Pricing:** cost-plus, marginal cost plus, market skimming, penetration, price discrimination. Price elasticity tells how demand reacts.
@talk
A: What is the golden rule for short-term decisions?
B: Look only at what changes. If a cost stays the same whichever way you choose, it has no vote.
A: So the machine I bought last year?
B: Gone. That is sunk. Its depreciation is not even cash.
A: Give me a trap.
B: Material in the warehouse. It cost ten dollars a kilo, it would cost twelve to replace, and we use it every week. What is the relevant cost?
A: Ten, because that is what we paid?
B: Twelve. If I use it here, I must buy more. What you paid is history.
A: Break-even next.
B: Each unit sold throws a little contribution into a bucket. When the bucket covers the fixed costs, you break even. After that, contribution is profit.
A: And limiting factors?
B: Suppose machine hours are short. Do not ask which product earns most per unit. Ask which earns most per machine hour. A cake that earns five dollars and takes ten minutes beats one that earns eight and takes an hour.
A: Pricing?
B: Skimming starts high and comes down. Think of a new phone. Penetration starts low to win the crowd. Think of a new streaming service.
@q
? Fixed costs are $60,000, the price is $25 and variable cost is $15. How many units break even? | 6,000 | 2,400 | 4,000 | 1,500 | 60,000 ÷ (25 − 15) = 6,000.
? A material in regular use cost $10 a kg and would cost $12 to replace. Its resale value is $7. What is its relevant cost? | $12 | $10 | $7 | $0 | Using it means it must be replaced, so the replacement price applies.
? Machine hours are limited. Product A earns $12 contribution in 3 hours, B earns $10 in 2 hours, C earns $18 in 6 hours. Which is made first? | B | A | C | All equally | Per hour: A $4, B $5, C $3. B makes the best use of the scarce hours.
? Which cost is relevant when deciding whether to take a special order? | Extra overtime needed for the order | Depreciation of the machine | Head office rent | Market research already paid for | Only future cash flows that change because of the order count.
? Budgeted sales are 10,000 units and break-even is 7,500 units. What is the margin of safety? | 25% | 33% | 75% | 2.5% | (10,000 − 7,500) ÷ 10,000.
? The C/S ratio is 40% and fixed costs are $80,000. What sales revenue breaks even? | $200,000 | $32,000 | $120,000 | $133,333 | 80,000 ÷ 0.40.
? A company launches a new gadget at a high price and lowers it later. Which strategy is this? | Market skimming | Penetration pricing | Loss leading | Marginal cost pricing | It earns the most from early buyers who care less about price.
? Skilled workers paid $20 an hour are fully busy on work that earns $30 an hour contribution after wages. What is the relevant cost of moving them for one hour? | $50 | $20 | $30 | $10 | The wage of $20 plus the $30 contribution that is lost.
? Fixed costs are $50,000, contribution is $8 a unit and the target profit is $30,000. How many units are needed? | 10,000 | 6,250 | 3,750 | 2,500 | (50,000 + 30,000) ÷ 8.
? In linear programming, what is the feasible region? | All combinations that meet every constraint | The single best product mix | The profit line | The combinations that break the limits | The best solution lies at a corner of this area.
? A department shows a loss of $10,000 after $25,000 of shared head office costs that will not change. What happens to group profit if it is closed? | It falls by $15,000 | It rises by $10,000 | It rises by $25,000 | It does not change | The department contributes 25,000 − 10,000 = 15,000 to shared costs, which would be lost.
? Why is contribution used instead of profit per unit for short-term decisions? | Fixed costs do not change with the decision | Fixed costs are never paid | It is required by accounting standards | Profit cannot be measured | Sharing fixed costs into units hides the real effect of making one more.
? A price cut of 5% raises quantity sold by 12%. What is demand? | Elastic | Inelastic | Unit elastic | Perfectly inelastic | 12% ÷ 5% = 2.4, which is above 1, so revenue rises.
? A part costs $7 variable to make, and a supplier offers it at $9. The factory has spare capacity. What should be done on cost grounds? | Make it | Buy it | Buy half | Stop using the part | Making costs $2 less a unit when no other work is given up.
? Which non-financial point matters most in a decision to buy a part from outside? | The supplier's quality and reliability | The depreciation method for old machines | The past cost of the machine | The auditor's opinion | A cheap part that arrives late or faulty can cost more than it saves.

## b4 | Risk and uncertainty in the short term | P1
Expected values, decision trees, sensitivity and the attitude of the decision maker.
@notes
- **Risk:** outcomes are known and have probabilities. **Uncertainty:** the probabilities are not known.
- **Expected value (EV)** = sum of probability × outcome. It is a long-run average, not a likely single result, and it ignores the spread.
- **Standard deviation** measures the spread. **Coefficient of variation** = standard deviation ÷ expected value: risk per unit of return.
- **Attitude:** *risk averse* (prefers certainty), *risk neutral* (follows EV), *risk seeking* (likes the best outcome).
- **Maximax:** choose the best of the best results. **Maximin:** choose the best of the worst. **Minimax regret:** make the largest regret as small as possible.
- **Decision tree:** squares are decisions, circles are chances. Work from right to left.
- **Value of perfect information** = EV with the information − EV without it.
- **Sensitivity** = how much one input can change before the decision changes. Break-even change = contribution or profit ÷ value of the item.
- **Joint probability** of independent events: multiply.
- **Normal distribution:** z = (x − mean) ÷ standard deviation.
- **Data tables, simulation and stress tests** show many outcomes at once.
@talk
A: What is the difference between risk and uncertainty?
B: A dice is risk. You know the six results and their chances. Next year's fashion is uncertainty. You can only guess.
A: Expected value sounds wise. Is it?
B: It is wise for decisions you repeat many times. An insurer lives by it. But for a one-off bet of the whole company, the average is little comfort. You get one result, not the average.
A: Explain the three rules with a picnic.
B: The maximax person plans for sunshine and buys strawberries. The maximin person plans for rain and rents a tent. The regret person asks, which choice will I be least sorry about tomorrow?
A: Decision trees.
B: Draw from left to right, calculate from right to left. At a circle, take the expected value. At a square, pick the best branch.
A: How much should I pay for a perfect forecast?
B: Work out the expected value if you always knew the answer before choosing. Subtract the expected value without it. That difference is the most the forecast is worth.
A: And sensitivity?
B: It asks, how wrong can I be? If sales can fall by thirty percent before we lose money, sleep well. If two percent is enough, check that number again.
@q
? A project earns $50,000 with probability 0.6 and loses $20,000 with probability 0.4. What is its expected value? | $22,000 | $30,000 | $38,000 | $15,000 | 0.6 × 50,000 − 0.4 × 20,000 = 30,000 − 8,000.
? A manager chooses the option whose worst result is the least bad. Which rule is it? | Maximin | Maximax | Minimax regret | Expected value | It is the cautious, risk-averse rule.
? In a decision tree, what does a circle show? | A chance event | A decision | The final profit | A sunk cost | Squares are points where a choice is made. Circles are points where chance decides.
? Expected value without information is $40,000 and with perfect information $52,000. What is the most to pay for the information? | $12,000 | $52,000 | $92,000 | $40,000 | The gain in expected value is the most it can be worth.
? Which is a weakness of expected value for a one-off decision? | It ignores the spread of outcomes | It cannot use probabilities | It always gives a negative number | It is only for large companies | The average may never happen, and the risk of a very bad result is hidden.
? A product earns profit of $20,000 and its total sales revenue is $200,000. By how much can the selling price fall before profit is zero? | 10% | 20% | 1% | 90% | 20,000 ÷ 200,000 = 10%.
? Option X has an expected profit of $100 and a standard deviation of $20. Y has $200 and $50. Which has less risk per unit of return? | X | Y | They are equal | It cannot be measured | Coefficients of variation: X 0.20, Y 0.25.
? The chance that supplier A is late is 0.2 and supplier B is late is 0.1, independently. What is the chance that both are late? | 0.02 | 0.30 | 0.28 | 0.10 | Multiply independent probabilities: 0.2 × 0.1.
? A risk-seeking decision maker is most likely to use: | maximax | maximin | minimax regret | the lowest variance | Maximax goes for the best possible result, whatever the downside.
? Demand is normal with a mean of 500 and a standard deviation of 50. What is z for 600 units? | 2.0 | 0.5 | 1.2 | 12.0 | (600 − 500) ÷ 50 = 2.
? If the best choice for a state of the market pays $90 and the option chosen pays $65, what is the regret? | $25 | $155 | $65 | $90 | Regret is the gap between the best result for that state and the result obtained.
? In which direction are the values in a decision tree calculated? | From right to left | From left to right | From top to bottom | In any order | Later results must be known before earlier decisions can be valued.
? What is stress testing? | Checking the result under extreme conditions | Checking staff well-being | Changing the discount rate by 1% only | Testing the accounts for arithmetic errors | It asks what happens if several things go badly wrong together.
? A person prefers a certain $50 to a 50% chance of $120. What is this attitude? | Risk averse | Risk neutral | Risk seeking | Irrational | The gamble has an expected value of $60, yet the person gives up $10 for certainty.
? When does a situation involve uncertainty rather than risk? | When probabilities cannot be given to the outcomes | When there are two outcomes | When the loss is small | When a computer model is used | Risk can be measured with probabilities. Uncertainty cannot.

## c1 | Financial statements and IFRS | F1
The rules, the concepts, and the main standards behind a set of accounts.
@notes
- **Who sets the rules:** the IFRS Foundation oversees the IASB (accounting) and the ISSB (sustainability). The IFRS Interpretations Committee clarifies.
- **Conceptual Framework:** useful information is *relevant* and a *faithful representation*. It is enhanced by being comparable, verifiable, timely and understandable.
- **Asset:** a present economic resource controlled by the entity as a result of past events. **Liability:** a present obligation to transfer an economic resource.
- **IAS 2 Inventories:** lower of cost and net realisable value.
- **IAS 16 Property, plant and equipment:** cost includes everything needed to bring the asset to its place and condition; then cost model or revaluation model. Gains on revaluation go to other comprehensive income.
- **IAS 36 Impairment:** recoverable amount = *higher* of fair value less costs of disposal and value in use.
- **IFRS 16 Leases:** a lessee records a right-of-use asset and a lease liability, except for short-term and low-value leases.
- **IFRS 5:** held-for-sale assets are at the lower of carrying amount and fair value less costs to sell, and are not depreciated.
- **IAS 10 Events after the reporting period:** adjust if the condition existed at the year end; otherwise disclose if material.
- **IAS 7 Cash flows, indirect method:** start from profit, add back depreciation, adjust working capital.
- **IFRS 18** replaces IAS 1 for years beginning on or after 1 January 2027 and brings defined subtotals such as operating profit.
@talk
A: F1 is about building the statements. What should I learn first?
B: The questions a standard answers. When do I record it? At what amount? What do I tell the reader?
A: Try property.
B: Record it when you control it and can measure the cost. The cost includes delivery, installation and testing. It does not include staff training. Examiners love that one.
A: Impairment always confuses me. Higher or lower?
B: Two steps. The recoverable amount is the higher of selling it or using it, because a sensible owner picks the better. Then compare with the books, and carry the lower.
A: Inventory?
B: Lower of cost and what you can get for it after finishing and selling. Test each item, not the whole warehouse.
A: Leases changed a lot.
B: The tenant now shows the right to use the asset, and the debt. No more hiding big rentals in the notes.
A: Events after the year end?
B: Ask, did the problem already exist on the last day of the year? A customer who goes bankrupt in January was probably already in trouble in December. Adjust. A fire in January is new. Only disclose.
A: And the cash flow statement?
B: Start with profit. Add back what was not cash, such as depreciation. If customers owe you more, take it off. If you owe suppliers more, add it.
@q
? An asset has a carrying amount of $90,000, a value in use of $80,000 and a fair value less costs of disposal of $75,000. What is the impairment loss? | $10,000 | $15,000 | $5,000 | Nil | Recoverable amount is the higher, $80,000. 90,000 − 80,000 = 10,000.
? Inventory cost $500. It can be sold for $560 after $90 of finishing and selling costs. At what amount is it shown? | $470 | $500 | $560 | $410 | Net realisable value is 560 − 90 = 470, which is below cost.
? Which cost is NOT part of the cost of a new machine? | Training staff to use it | Delivery | Installation | Testing it before use | IAS 16 does not allow training to be capitalised.
? A warehouse burns down two weeks after the year end. How is it treated? | Disclosed if material, with no adjustment | Adjusted in the accounts | Ignored | Adjusted in the accounts as an impairment | The fire did not exist as a condition at the year end, so it is non-adjusting.
? Which two are the fundamental qualitative characteristics? | Relevance and faithful representation | Prudence and consistency | Comparability and understandability | Accruals and going concern | The others enhance information or are assumptions and conventions.
? In the indirect cash flow, how is an increase in receivables treated? | Deducted from profit | Added to profit | Shown under financing | Ignored | More sales are still unpaid, so less cash came in than profit suggests.
? Under IFRS 16, what does a lessee record at the start of a five-year property lease? | A right-of-use asset and a lease liability | Only a rent expense | An investment property | Nothing until the first payment | Both appear in the statement of financial position. Exceptions are short-term and low-value leases.
? A building is revalued upwards for the first time. Where does the gain go? | Other comprehensive income | Revenue | Profit or loss | Retained earnings, through sales | It is held in a revaluation surplus within equity.
? Which body issues IFRS Accounting Standards? | The International Accounting Standards Board | The International Sustainability Standards Board | The Financial Action Task Force | The external auditors | The ISSB issues sustainability disclosure standards.
? What happens to an asset classified as held for sale? | Depreciation stops | It is depreciated faster | It is shown at its original cost | It is removed from the accounts | It is carried at the lower of carrying amount and fair value less costs to sell.
? A machine costs $50,000, has a residual value of $5,000 and a life of 9 years. What is the straight-line charge? | $5,000 | $5,556 | $6,111 | $4,500 | (50,000 − 5,000) ÷ 9.
? Which is a liability at the year end? | An unpaid electricity bill for December | A plan to buy a new van in January | A possible strike | Next year's budgeted wages | It is a present obligation from a past event. Plans are not obligations.
? Dividends paid to shareholders appear in the: | statement of changes in equity | statement of profit or loss | revenue note | cost of sales | They are a distribution to owners, not an expense.
? What does IFRS 18, which replaces IAS 1, mainly change? | The presentation of profit or loss, with defined subtotals | The way leases are measured | The rules on inventory cost | The way that goodwill is tested and written down each year | It applies to years beginning on or after 1 January 2027 and defines categories such as operating.
? An error is found in last year's accounts, and it is material. What does IAS 8 require? | Restate the comparative figures | Correct it only in next year's budget | Add it to this year's revenue | Ignore it once a year has passed | Prior period errors are corrected retrospectively, so that figures remain comparable.

## c2 | Principles of taxation | F1
Direct and indirect tax, taxable profit, and tax across borders.
@notes
- **Direct tax** falls on the person who pays it (income tax, corporate tax). **Indirect tax** is collected by a business and borne by the consumer (VAT, excise duty).
- **Progressive tax:** the rate rises with income. **Regressive:** takes a larger share from the poor. **Proportional:** one rate.
- **Good tax (Adam Smith):** equity, certainty, convenience, efficiency.
- **Accounting profit to taxable profit:** add back expenses that are not allowed (depreciation, entertaining, fines, donations in many countries), deduct tax depreciation and exempt income.
- **VAT:** pay output tax less input tax. *Zero-rated* sales let you reclaim input tax; *exempt* sales do not.
- **Tax base:** the thing taxed. **Tax gap:** tax due less tax collected.
- **Residence:** usually where a company is incorporated or effectively managed. **Permanent establishment:** a fixed place of business that can be taxed abroad.
- **Double taxation relief:** exemption, credit or deduction, often through a treaty based on the OECD model.
- **Withholding tax:** taken at source from dividends, interest and royalties paid abroad.
- **Transfer pricing:** group companies must deal at *arm's length*.
- **Evasion is illegal;** avoidance uses the law, but may be unethical and harm reputation.
- **BEPS:** the OECD project against base erosion and profit shifting, with a 15% global minimum tax for large groups (Pillar Two).
@talk
A: Tax in F1. Do I need the rates of a particular country?
B: No. The question gives you the rates. You need the principles.
A: Direct and indirect, then.
B: Ask who feels the pain and who sends the money. With income tax it is the same person. With VAT, the shop sends the money, but the customer feels it.
A: Turning accounting profit into taxable profit?
B: The tax office does not trust your choices. Depreciation depends on your judgement, so it is added back. The law gives its own version, tax depreciation, and you take that off.
A: Fines?
B: Added back. The state won't help you pay for breaking its own law.
A: Zero-rated or exempt. Same thing, no tax on the sale?
B: Same for the customer, very different for the seller. A zero-rated business can reclaim the tax on its purchases. An exempt business cannot. It is stuck with it.
A: Cross-border now.
B: A company can be taxed where it lives and where it earns. That would be twice. So treaties give relief, usually a credit for the tax already paid abroad.
A: And transfer pricing?
B: If I sell to my own sister company, I could pick any price, and move profit to where tax is low. So the rule is arm's length. Charge what you would charge a stranger.
@q
? Which is an indirect tax? | Value added tax | Corporate income tax | Personal income tax | Capital gains tax | A business collects it, but the final consumer bears it.
? Accounting profit is $100,000 after depreciation of $20,000 and a fine of $5,000. Tax depreciation is $30,000. What is taxable profit if fines are not allowed? | $95,000 | $90,000 | $125,000 | $75,000 | 100,000 + 20,000 + 5,000 − 30,000.
? A business has output tax of $15,000 and input tax of $9,000. What does it pay? | $6,000 | $24,000 | $15,000 | $9,000 | VAT payable = output tax − input tax.
? Which business cannot reclaim VAT on its purchases? | One that makes only exempt supplies | One that makes only zero-rated supplies | An exporter with zero-rated sales | A standard-rated shop | Exempt supplies are outside the VAT chain, so input tax becomes a cost.
? What is tax evasion? | Illegally hiding income or giving false information | Using allowances and reliefs in the way the law intends | Investing in a tax-free account | Paying tax before the due date | Evasion breaks the law. Avoidance uses legal means.
? Group company A sells to company B at a price far above the market. Which principle is broken? | Arm's length | Going concern | Materiality | Matching | Related companies must use the price that unrelated parties would agree.
? Country X taxes foreign profit at 25%. The company already paid 15% abroad on $100,000. With credit relief, how much is due in X? | $10,000 | $25,000 | $15,000 | $40,000 | 25,000 − 15,000 already paid.
? A tax takes 10% of income up to $20,000 and 30% above it. What kind of tax is it? | Progressive | Regressive | Proportional | Indirect | The rate rises as income rises.
? What is withholding tax? | Tax taken at source on payments abroad | Tax refunded to tourists | A penalty for late payment | A tax on property | The payer deducts it from dividends, interest or royalties and sends it to the tax authority.
? Which is most likely to create a permanent establishment abroad? | A factory in that country | One week at a trade fair | A website seen there | A single export sale | It needs a fixed place of business through which the business is carried on.
? A company is often resident for tax where it is: | effectively managed | most profitable | listed on social media | sending its exports | Incorporation or place of effective management are the usual tests.
? What does Pillar Two of the OECD's BEPS work set? | A 15% minimum effective tax for large groups | A single VAT rate for all member countries | A ban on tax treaties | A single tax office | Top-up tax applies when a large multinational pays less than 15% in a country.
? Why is depreciation added back in a tax computation? | It is replaced by tax depreciation set by law | It was never recorded in the accounts | It is a cash cost | It is taxed at a higher rate | It rests on the company's own estimates, so the law uses its own allowances.
? Tax due is $500m and the authority collects $440m. What is the $60m called? | The tax gap | The tax base | Tax incidence | Hypothecated tax | The gap comes from evasion, avoidance, errors and unpaid debts.
? A tax on fuel at a fixed amount per litre is an example of: | a specific unit tax | an ad valorem tax | a direct tax | a wealth tax | Unit taxes depend on quantity. Ad valorem taxes depend on value.

## c3 | Cash and working capital | F1
Keeping enough cash without wasting it: the cycle, inventory, receivables and payables.
@notes
- **Working capital** = current assets − current liabilities. Too little risks failure (*overtrading*); too much wastes money.
- **Cash operating cycle** = inventory days + receivable days − payable days.
- **Inventory days** = inventory ÷ cost of sales × 365. **Receivable days** = receivables ÷ credit sales × 365. **Payable days** = payables ÷ credit purchases (or cost of sales) × 365.
- **Economic order quantity (EOQ)** = √(2 × order cost × annual demand ÷ holding cost per unit).
- **Reorder level** = maximum usage × maximum lead time.
- **Receivables:** credit checks, clear terms, aged analysis, reminders, discounts for early payment.
- **Cost of a discount** for early payment (yearly) = (1 + d ÷ (100 − d))^(365 ÷ days saved) − 1.
- **Factoring:** sell the receivables; the factor runs the ledger. *Without recourse* covers bad debts. **Invoice discounting:** borrow against invoices and keep the ledger.
- **Cash models:** *Baumol* (steady use of cash), *Miller-Orr* (cash moves at random between limits).
- **Short-term finance:** overdraft (flexible, repayable on demand), bank loan, trade credit, commercial paper.
- **Policy:** *aggressive* uses more short-term finance (cheap, risky); *conservative* uses more long-term.
@talk
A: How can a profitable company run out of cash?
B: Easily. It sells more, buys more goods, gives customers sixty days, and must pay wages on Friday. That is overtrading. Growing faster than your cash.
A: How do we see it coming?
B: Measure the cash cycle. Days in the store, plus days waiting for customers, minus days we take to pay suppliers. If that number keeps growing, you need more cash just to stand still.
A: How do we shorten it?
B: Hold less, collect faster, pay a little later. But be careful. A supplier you pay late may put you last in the queue, or stop supplying you.
A: The order quantity formula. What is it balancing?
B: Two enemies. Order often and you pay for many orders. Order rarely and you pay to store the goods. The formula finds the quantity where the total is lowest.
A: Factoring or invoice discounting?
B: Both turn invoices into cash now. With factoring, the factor also chases your customers, so they know about it. With discounting, you keep the ledger, and it stays private.
A: And an overdraft?
B: Handy and flexible. You pay interest only on what you use. But the bank can ask for it back tomorrow. Do not buy a building with it.
@q
? Inventory is held 45 days, customers take 50 days and suppliers are paid in 40 days. What is the cash operating cycle? | 55 days | 135 days | 35 days | 45 days | 45 + 50 − 40.
? Annual demand is 20,000 units, each order costs $40 and holding a unit costs $4 a year. What is the EOQ? | 632 | 400 | 447 | 1,000 | √(2 × 40 × 20,000 ÷ 4) = √400,000 = 632.
? A company grows sales very quickly with little long-term finance and its overdraft keeps rising. What is happening? | Overtrading | Overcapitalisation | Hedging | Impairment | Working capital needs grow faster than the finance behind them.
? Receivables are $60,000 and credit sales are $438,000. What are receivable days? | 50 | 73 | 14 | 137 | 60,000 ÷ 438,000 × 365 = 50.
? Which service includes running the company's sales ledger? | Factoring | Invoice discounting | A bank overdraft | Commercial paper | The factor advances cash and collects the debts. With discounting, the company still collects.
? What is a main drawback of an overdraft? | It can be recalled on demand | Interest is paid on the full limit | It cannot be used for wages | It must last ten years | It is flexible and charged only on the balance used, but the bank may withdraw it.
? Maximum usage is 200 units a day and the longest lead time is 10 days. What reorder level avoids running out? | 2,000 units | 200 units | 20 units | 1,000 units | 200 × 10.
? Which policy finances some permanent current assets with short-term borrowing? | Aggressive | Conservative | Matching | Zero-based | It is usually cheaper but carries the risk that short-term finance is not renewed.
? What does an aged receivables analysis show? | How long each customer's debt has been unpaid | The age of the customers | The depreciation of assets | The cost of each sale | It points to the oldest debts, which are the most likely to go bad.
? Which cash model sets an upper limit, a lower limit and a return point? | Miller-Orr | Baumol | EOQ | CAPM | It is for cash balances that move up and down at random.
? What is the likely cost of paying suppliers much later than agreed? | Loss of discounts and goodwill | A shorter inventory period | Higher receivables | Lower payables days | Late payment can lead to worse terms, lost supply and a poor credit rating.
? A customer is offered 2% off for paying in 10 days instead of 40. About what yearly cost is this to the seller? | 28% | 2% | 24% | 12% | (1 + 2 ÷ 98)^(365 ÷ 30) − 1 = 27.9%. Early payment discounts are expensive.
? Which is a sign of good credit control? | Checking references before giving credit | Giving every customer the same limit | Sending invoices at the year end | Never contacting late payers | Risk is judged before the sale, and limits fit the customer.
? What is the benefit of factoring without recourse? | The factor bears the bad debts | The company keeps all the ledger work | It is always free | Customers never learn of it | With recourse, the company must take back unpaid debts.
? Surplus cash is needed again in 30 days. Which investment is most suitable? | Treasury bills | Shares of a new company | A ten-year bond | A new factory | It must be safe and easy to turn into cash quickly.
`;
