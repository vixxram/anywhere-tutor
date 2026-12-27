// Performance Management (PM). Original notes, podcast scripts and questions. Format: see ../parse.ts.
export const PM = `
## a1 | Information systems and data analytics | A
Systems, sources, controls and big data for performance management.
@notes
- **Transaction processing**, **MIS**, **EIS**, **ERP**, **CRM** (customer relationship management).
- **Networks:** intranet, extranet (trusted outsiders), internet, cloud.
- **Sources:** internal (payroll, sales ledger, production records) and external (government, internet, suppliers). *Direct costs* of data capture, processing, and *indirect costs* such as information overload.
- **Controls:** passwords, firewalls, encryption, access levels, audit trails, physical security.
- **Big data:** volume, velocity, variety, veracity. Benefits: insight into customers, faster decisions, better forecasting. Risks: privacy, cost, skills, poor-quality data.
- **Data analytics types:** descriptive (what happened), diagnostic (why), predictive (what will happen), prescriptive (what should we do).
- **Data analysis methods** include regression, time series, and visualisation dashboards.
@talk
A: Performance management starts with information. What kind of systems feed it?
B: Think of a supermarket. The till is a transaction system. It records every beep. At night, the management system turns millions of beeps into a report for the store manager. The chief executive sees a dashboard.
A: And the loyalty card?
B: That's customer relationship management. It links the sale to a person, so the shop knows what you like.
A: Which brings us to big data.
B: Four Vs. Volume, so much of it. Velocity, arriving every second. Variety, from numbers to videos. Veracity, can we trust it?
A: What do we do with it?
B: Four steps. Descriptive: what happened. Diagnostic: why. Predictive: what will happen next. Prescriptive: what should we do about it.
A: So "umbrella sales will rise on Friday" is predictive.
B: And "move umbrellas to the front door on Thursday night" is prescriptive.
A: Is more information always better?
B: No. People drown in it. And it costs money to collect, store and protect. Information should be worth more than it costs.
A: How do we protect it?
B: Passwords, encryption, firewalls, and giving people only the access they need. An intranet is for staff. An extranet lets in chosen outsiders, such as suppliers.
@q
? Which type of analytics suggests the best action to take?
+ Prescriptive
- Descriptive
- Diagnostic
- Predictive
= Predictive says what may happen; prescriptive recommends what to do.
? A supplier is given access to part of a retailer's network to check stock levels. What is this?
+ An extranet
- An intranet
- A firewall
- An executive information system
= An extranet opens part of the network to trusted outsiders.
? What is "veracity" in big data?
+ The reliability of the data
- The amount of data
- The speed of data
- The mix of formats
= Poor veracity leads to poor decisions.
? Which is an INDIRECT cost of producing information?
+ Time lost by managers reading too many reports
- Data entry staff wages
- Scanner purchase
- Software licence
= Information overload is a hidden cost.
? Which system gives senior managers summarised data they can drill into?
+ Executive information system
- Transaction processing system
- Payroll system
- Office automation system
= It combines internal and external data in a dashboard.
? Which control best protects data if a laptop is stolen?
+ Encryption
- An audit trail
- A visitor log
- A backup of the server
= Encrypted data cannot be read without the key.
? A retailer studies till data to find out WHY sales dropped in one region. What type of analytics is this?
+ Diagnostic
- Predictive
- Descriptive
- Prescriptive
= Diagnostic analytics looks for causes.
? What is the main benefit of an ERP system?
+ One shared database for all functions
- It replaces the need for managers
- It removes all security risk
- It is cheap to install
= Data is entered once and used everywhere, though cost and disruption can be high.

## b1 | Modern costing techniques | B
ABC, target, life cycle, throughput and environmental costing.
@notes
- **Activity-based costing (ABC):** group overheads into *cost pools*, find each *cost driver*, rate = pool ÷ driver volume, charge products by their use. Best where overheads are high and products vary.
- **Target costing:** target cost = market price − required profit. *Cost gap* = expected cost − target cost. Close it by redesign, value analysis, cheaper materials, better processes.
- **Life cycle costing:** all costs from design to end of life. Most are fixed by decisions at the *design* stage.
- **Throughput accounting:** throughput = sales − direct materials. *TPAR* = return per factory hour ÷ cost per factory hour. Above 1 is worth making. Focus on the *bottleneck*. Goldratt: identify, exploit, subordinate, elevate, repeat.
- **Environmental costs:** prevention, appraisal (detection), internal failure, external failure. Techniques: input-output analysis, flow cost accounting, ABC, life cycle costing.
@talk
A: Traditional costing spreads overheads by labour hours. What's wrong with that?
B: Imagine two shirts. One is sold by the thousand. The other is a special order of ten. The special one needs its own machine set-up, its own inspection, its own delivery. But it uses few labour hours, so it looks cheap.
A: And activity-based costing fixes that.
B: It asks what causes the cost. Set-up costs are caused by the number of set-ups, so charge them that way. The special shirt finally pays its fair share.
A: Next, target costing turns pricing upside down.
B: Start with what customers will pay. Take off the profit you want. What's left is the cost you must hit. If you expect to spend more, you have a cost gap.
A: And you close it by cutting quality?
B: Careful. Only cut what customers don't value.
A: Life cycle costing?
B: Look at the whole life, from the first sketch to recycling. Up to about eighty or ninety percent of the cost is locked in at the design stage, so think early.
A: Throughput accounting?
B: One machine is slower than all the others. It's the bottleneck, and it sets the speed of the whole factory. So make the products that earn the most throughput per bottleneck hour.
A: And if the ratio is below one?
B: The product earns less per hour than the factory costs. Raise the price, cut material cost, or speed up the bottleneck.
@q
? A product will sell for $80 and the company needs a 25% margin on sales. Expected cost is $66. What is the cost gap?
+ $6
- $14
- $20
- $2
= Target cost = 80 × 75% = 60; gap = 66 − 60 = 6.
? Set-up costs are $90,000 for 300 set-ups. Product X needs 40 set-ups for 2,000 units. What is the set-up cost per unit of X?
+ $6
- $12,000
- $45
- $0.15
= $300 a set-up × 40 = 12,000 ÷ 2,000 = 6. Find the cost of one set-up, charge X for its 40, then spread that over its units.
? What is throughput?
+ Sales revenue less direct material cost
- Sales revenue less all variable costs
- Contribution less fixed costs
- Units made per hour
= Throughput accounting treats only materials as truly variable.
? Return per factory hour is $120 and cost per factory hour is $100. What is the TPAR?
+ 1.2
- 0.83
- 20
- 2.2
= 120 ÷ 100 = 1.2, so the product covers factory costs.
? When is ABC likely to give very different costs from traditional absorption costing?
+ When products differ in volume and complexity and overheads are high
- When there is a single product
- When overheads are very small
- When all products use activities equally
= Varied demands on activities make traditional rates misleading.
? At which life cycle stage are most product costs committed?
+ Design and development
- Growth
- Maturity
- Decline
= Design choices lock in materials and processes.
? Fines for polluting a river are which type of environmental cost?
+ External failure
- Internal failure
- Appraisal
- Prevention
= The damage has left the company and affects outsiders.
? What should be done FIRST under Goldratt's theory of constraints?
+ Identify the bottleneck
- Elevate the bottleneck
- Buy more machines
- Build up inventory everywhere
= Then exploit it, subordinate everything else, elevate it, and start again.
? Which is a suitable way to close a target cost gap?
+ Use standard parts across several products
- Raise the selling price above the market price
- Reduce the profit required to zero
- Leave out a feature customers value most
= Cut costs customers will not notice.

## c1 | CVP analysis and limiting factors | C
Breakeven for several products, linear programming and scarce resources.
@notes
- **Breakeven units** = fixed costs ÷ contribution per unit. **Breakeven revenue** = fixed costs ÷ C/S ratio.
- **Multi-product:** weighted average C/S ratio = total contribution ÷ total sales (constant mix).
- **Target profit:** (fixed costs + target profit) ÷ contribution per unit.
- **Single limiting factor:** rank by contribution per unit of the factor.
- **Make or buy with a constraint:** rank by extra cost of buying per unit of scarce resource saved.
- **Linear programming (two products):** define variables, objective, constraints; draw; feasible region; optimum with the iso-contribution line or at the corners.
- **Shadow price:** extra contribution from one more unit of a scarce resource; the most to pay *above normal cost*.
- **Slack:** unused resource; shadow price zero. **Surplus:** more than the minimum required.
- **Assumptions:** constant prices, linear costs, constant mix, production equals sales.
@talk
A: We know breakeven for one product. What about a shop selling hundreds?
B: Then use money instead of units. Take the average contribution to sales ratio for the whole mix. Fixed costs divided by that ratio gives the sales revenue you need.
A: And the assumption?
B: The mix stays the same. If customers move to the low margin products, breakeven goes up.
A: Now we run out of something. Say, skilled labour.
B: Rank by contribution per labour hour. Make the best one first, up to its demand, then the next, until the hours are gone.
A: And if two things are short?
B: Linear programming. Draw a line for each limit. The space that respects all of them is the feasible region. The best answer is always at a corner.
A: How do I find which corner?
B: Slide the contribution line outwards until it touches the last point. Or test each corner.
A: What is a shadow price?
B: Suppose somebody offers you one more hour of the scarce labour. How much extra contribution would it earn? That is the shadow price. It's the most you'd pay on top of the normal rate.
A: On top of, not in total.
B: That's the exam trap. If normal pay is ten and the shadow price is six, the most you should pay is sixteen.
A: And if we have hours left over?
B: That is slack, and its shadow price is zero. Why pay more for something you already have too much of?
@q
? Fixed costs are $180,000. Total sales are $600,000 with total contribution $240,000. What is breakeven revenue at this mix?
+ $450,000
- $420,000
- $300,000
- $750,000
= C/S = 40%; 180,000 ÷ 0.4 = 450,000. Divide fixed costs by the average C/S ratio for the mix.
? Fixed costs $50,000, contribution $20 a unit. How many units give a profit of $30,000?
+ 4,000
- 2,500
- 1,500
- 1,000
= (50,000 + 30,000) ÷ 20 = 4,000. Contribution must cover fixed costs and the target profit.
? Skilled labour costs $12 an hour and its shadow price is $5. What is the most that should be paid for one more hour?
+ $17
- $5
- $12
- $7
= Shadow price is the premium above the normal cost.
? A resource has slack at the optimum. What is its shadow price?
+ Zero
- Equal to its cost
- Equal to unit contribution
- Negative
= More of a resource that is not scarce adds nothing.
? Where is the optimal solution to a two-variable linear programme found?
+ At a corner of the feasible region
- At the origin
- In the middle of the feasible region
- Outside the feasible region
= The iso-contribution line last touches the region at a corner (or along an edge).
? Each unit of X uses 3 kg and each unit of Y uses 2 kg. Only 600 kg is available. What is the constraint?
+ 3x + 2y ≤ 600
- 3x + 2y ≥ 600
- 2x + 3y ≤ 600
- 5xy ≤ 600
= Use cannot be more than what is available.
? Product A: contribution $18, 6 hours. Product B: $15, 3 hours. Product C: $16, 4 hours. Hours are limited. What is the ranking?
+ B, C, A
- A, C, B
- A, B, C
- C, B, A
= Per hour: B $5, C $4, A $3. Rank by contribution for each hour of the scarce resource, not by contribution per unit.
? A component costs $9 to make and $14 to buy, and uses 2 scarce hours. What is the extra cost of buying per hour saved?
+ $2.50
- $5.00
- $7.00
- $4.50
= (14 − 9) ÷ 2 = 2.50. Buy in the items with the lowest figure first.
? Which assumption underlies multi-product breakeven analysis?
+ The sales mix is constant
- Fixed costs change with output
- Selling prices fall as volume rises
- Inventory levels increase
= A change in mix changes the average C/S ratio.

## c2 | Pricing, relevant costs and risk | C
Setting prices, short-term decisions, and choosing under uncertainty.
@notes
- **Demand equation:** P = a − bQ, where b = change in price ÷ change in quantity. **MR** = a − 2bQ. Profit is highest where **MR = MC**.
- **Pricing strategies:** cost-plus, penetration (low to win share), skimming (high at first), product line, volume discount, price discrimination, relevant cost, complementary products.
- **Relevant cost of materials:** in stock and used regularly = replacement cost; in stock with no other use = scrap value; not in stock = purchase price.
- **Relevant cost of labour:** spare capacity = nil; at full capacity = pay + contribution lost.
- **Decisions:** make or buy, shutdown, one-off contract, further processing (compare extra revenue with extra cost after split-off).
- **Risk** has probabilities; **uncertainty** does not. Attitudes: seeker, neutral, averse.
- **Rules:** *maximax* (best of the best), *maximin* (best of the worst), *minimax regret*, expected value.
- **Value of perfect information** = expected value with it − expected value without it. Also sensitivity, simulation, decision trees.
@talk
A: How low should a price go for a special order?
B: Just enough to cover what the order costs us, and not a cent less. That means relevant costs only. Future, extra, cash.
A: We have the material in the warehouse. Is it free?
B: Only if nobody wants it. If we use it all the time, we'll have to replace it, so the cost is the replacement price. If it's gathering dust, the cost is what we'd have got by selling it as scrap.
A: And the workers?
B: If they are idle and paid anyway, nothing extra. If they are busy, moving them means losing the contribution they were making. So it's their pay plus that lost contribution.
A: Now setting a price for the long run.
B: New gadget, no rivals: start high and skim. Crowded market with economies of scale: start low and penetrate.
A: And the algebra?
B: Price equals a minus b times quantity. Find b from how demand reacts. Then set marginal revenue equal to marginal cost.
A: Last part: we don't know the future.
B: Then your personality matters. An optimist picks maximax, the best best-case. A pessimist picks maximin, the least bad worst-case. A sore loser picks minimax regret: the choice they'll kick themselves about least.
A: And expected values?
B: Good for decisions you make again and again. For a one-off, remember the average may never actually happen.
@q
? At a price of $50 demand is 1,000 units. For every $2 increase demand falls by 100. What is the demand equation?
+ P = 70 − 0.02Q
- P = 50 − 0.02Q
- P = 70 − 0.05Q
- P = 50 − 2Q
= b = 2 ÷ 100 = 0.02; a = 50 + 0.02 × 1,000 = 70. b is the change in price ÷ the change in demand, and a is the price at which demand is zero.
? If P = 70 − 0.02Q and marginal cost is $30, what quantity gives the highest profit?
+ 1,000 units
- 2,000 units
- 500 units
- 1,750 units
= MR = 70 − 0.04Q = 30, so Q = 1,000. Profit is highest where marginal revenue equals marginal cost. MR falls twice as fast as price.
? Material in inventory cost $8 a kg, can be sold for $5 a kg and has no other use. Replacement cost is $9. What is its relevant cost?
+ $5
- $8
- $9
- $0
= With no other use, the opportunity cost is the sale value lost.
? Which pricing strategy suits a new product with no competitors and customers willing to pay to be first?
+ Market skimming
- Market penetration
- Cost-plus
- Loss leader
= Start high, then lower the price over time.
? Worst outcomes of three projects are A −$5, B $10, C $2. Which does a maximin decision-maker choose?
+ B
- A
- C
- None
= Maximin picks the best of the worst results.
? Skilled staff are fully busy earning $20 an hour and generating contribution of $15 an hour after wages. What is the relevant cost per hour of moving them?
+ $35
- $20
- $15
- $5
= Pay of 20 plus lost contribution of 15.
? Joint products cost $40,000 to make. Processing A further costs $6,000 and raises its revenue from $30,000 to $38,000. What should be done?
+ Process further, gaining $2,000
- Sell at split-off, as the joint cost is not covered
- Process further, gaining $8,000
- Stop production of A
= Extra revenue 8,000 − extra cost 6,000. Joint costs are irrelevant.
? EV without information is $42,000; with perfect information it would be $47,500. What is the most to pay for the information?
+ $5,500
- $47,500
- $42,000
- $89,500
= The value of perfect information is the difference.
? A closure decision: a department shows a loss of $8,000 after $20,000 of allocated head office cost that will continue. What is the effect of closing it?
+ Company profit falls by $12,000
- Company profit rises by $8,000
- Company profit rises by $20,000
- No effect
= The department contributes 12,000 before the allocated cost, which would be lost.

## d1 | Budgeting systems and forecasting | D
Types of budget, behaviour, learning curves and forecasting.
@notes
- **Performance hierarchy:** mission, strategic, tactical, operational.
- **Budget types:** *incremental* (last year plus a bit), *zero-based* (justify from nothing: decision packages, rank), *rolling* (always 12 months ahead), *activity-based*, *flexible*, *feed-forward* (forecast against target and act early).
- **Beyond budgeting:** no fixed annual budget; relative targets and devolved decisions.
- **Budget difficulty:** expectations budget (what will happen) v aspirations budget (stretch).
- **Learning curve:** Y = aX^b, b = log of learning rate ÷ log 2. Each time cumulative output doubles, the *cumulative average time* falls to the learning rate.
- Learning applies to manual, repeated, new work; ends at the steady state.
- **Forecasting:** high-low (with step or inflation), regression, time series, expected values, spreadsheets.
- **Quantitative analysis** risk: past patterns may not continue.
@talk
A: Most companies set a budget by adding three percent to last year. Is that bad?
B: It's quick and it's fine in a stable business. But last year's waste gets three percent bigger too.
A: The cure is zero-based budgeting.
B: Every activity starts at zero and must earn its place. Very good for support costs and public bodies. Very slow, so don't do it to everything every year.
A: Rolling budgets?
B: Each time a month or quarter ends, you add a new one. You're always looking a full year ahead. That's great when the world changes quickly, but it takes a lot of time.
A: What about learning curves?
B: The first time you build flat-pack furniture it takes three hours. The second takes less. The curve measures that. With an eighty percent curve, each time total output doubles, the average time per unit falls to eighty percent of what it was.
A: Let's try. The first unit takes one hundred hours.
B: Two units average eighty hours, so one hundred and sixty in total. The second unit alone took sixty.
A: And four units?
B: Average is sixty four, total two hundred and fifty six.
A: So the common mistake is mixing average and total.
B: Yes. The formula gives the average. Multiply by the units to get the total. Then subtract to find the extra time for a batch.
A: And when does it stop?
B: At the steady state, or if staff leave and new ones start again.
@q
? The first unit takes 50 hours with an 80% learning curve. What is the total time for the first 4 units?
+ 128 hours
- 160 hours
- 200 hours
- 32 hours
= Average for 4 = 50 × 0.8 × 0.8 = 32; total = 32 × 4 = 128.
? The first unit takes 100 hours at a 90% learning rate. How long does the SECOND unit take?
+ 80 hours
- 90 hours
- 180 hours
- 81 hours
= Total for 2 = 2 × 90 = 180; less 100 = 80.
? Which budgeting system requires every activity to be justified from nothing?
+ Zero-based
- Incremental
- Rolling
- Fixed
= It uses decision packages ranked by benefit.
? Which budget suits a business in a fast-changing market?
+ Rolling budget
- Incremental budget
- Fixed annual budget
- Historic budget
= It is updated regularly, always looking 12 months ahead.
? Which work is LEAST likely to show a learning effect?
+ A fully automated process
- Assembly of a new complex product by hand
- Manual work on a new design
- Work by newly formed teams
= Machines do not learn; learning comes with manual, repeated tasks.
? What is feed-forward control?
+ Comparing a forecast result with the target and acting before the event
- Comparing actual with budget after the event
- Passing reports to senior managers
- Adding a percentage to last year
= It is forward-looking, unlike feedback.
? What is a main criticism of incremental budgeting?
+ It carries past inefficiencies forward
- It takes too long
- It needs specialist staff
- It ignores last year completely
= Last year's spending is assumed to be right.
? Which describes the "beyond budgeting" approach?
+ Relative targets and devolved decisions replace the fixed annual budget
- Budgets are set for ten years
- Budgets are prepared by auditors
- Every cost centre has the same budget
= Teams are compared with peers and markets and respond to events.
? If b for a learning curve is −0.3219, what is the learning rate?
+ 80%
- 90%
- 70%
- 32%
= 2 to the power −0.3219 = 0.8. The formula is b = log of the learning rate ÷ log 2, so work back from b.

## d2 | Advanced variances | D
Mix and yield, planning and operational, and modern views of variances.
@notes
- **Mix variance** (materials): (actual quantity in *standard mix* − actual quantity in actual mix) × standard price, for each material.
- **Yield variance:** (actual yield − standard yield from actual input) × standard cost per unit of output. Mix + yield = usage.
- **Sales mix variance:** (actual quantity in actual mix − actual total in standard mix) × standard margin. **Sales quantity variance:** (actual total in standard mix − budget quantity) × standard margin. Mix + quantity = volume.
- **Planning variance:** original standard v *revised* (realistic in hindsight) standard: usually not controllable. **Operational variance:** revised standard v actual: controllable.
- **Market size** (planning) and **market share** (operational) split the sales volume variance.
- **Revising budgets:** only for causes outside the manager's control.
- **In TQM and JIT** settings standard costing fits less well: aim for continuous improvement and zero waste.
- **Investigate** when size, trend, cost of investigation and controllability justify it.
@talk
A: We bake a cake with flour and sugar. Flour got scarce, so we used more sugar. How do we judge that?
B: With the mix variance. Take the total amount you really used and ask what it would have been in the standard recipe. Compare with what you did use, each at its standard price.
A: And the yield variance?
B: That asks whether the input gave as much cake as it should have. A cheaper mix often gives less output, so mix favourable, yield adverse.
A: Together they make the usage variance.
B: Yes. The same idea works for sales. Did we sell more in total? That's quantity. Did we sell more of the profitable items? That's mix.
A: Now planning and operational variances.
B: Suppose we set a standard price of ten dollars, then a world shortage pushed the market price to twelve. The buyer paid eleven fifty.
A: Under the old system the buyer looks bad.
B: Adverse by one fifty. But the fair price was twelve, so the buyer did well: fifty cents favourable. That's operational. The other two dollars adverse is planning. It's nobody's fault, except perhaps the planner's.
A: So managers will want to call everything a planning variance.
B: Of course. That's why revisions need rules. Only outside events count, and someone independent should approve them.
A: Does standard costing still matter in a modern factory?
B: Less so. If the aim is to improve every day, a fixed standard can hold you back.
@q
? Standard mix is 60% X at $5 and 40% Y at $10. Actual use is 700 kg X and 300 kg Y. What is the total mix variance?
+ $500 favourable
- $500 adverse
- $1,000 favourable
- Nil
= Standard mix of 1,000 kg: 600 X, 400 Y. X: −100 × 5 = 500 A; Y: +100 × 10 = 1,000 F. Net 500 F.
? What do the material mix and yield variances add up to?
+ Material usage variance
- Material price variance
- Total cost variance
- Planning variance
= They split usage into recipe and output effects.
? Original standard price $10, revised standard $12, actual $11.50 for 1,000 kg bought and used. What is the operational price variance?
+ $500 favourable
- $1,500 adverse
- $2,000 adverse
- $500 adverse
= (12.00 − 11.50) × 1,000 = 500 F. The planning variance is 2,000 A.
? Which variance is a manager normally held responsible for?
+ Operational variance
- Planning variance
- Market size variance
- None
= Planning variances come from an unrealistic original standard.
? Budget market 100,000 units with a 10% share. The actual market is 90,000 units. Standard contribution is $4. What is the market size variance?
+ $4,000 adverse
- $40,000 adverse
- $4,000 favourable
- $36,000 adverse
= (90,000 − 100,000) × 10% × 4 = 4,000 A. The market shrank. Hold the budgeted share of 10% and use standard contribution.
? When may a budget reasonably be revised for performance reporting?
+ When an uncontrollable external event makes it unrealistic
- When a manager is likely to miss the target
- When staff worked slowly
- Every month
= Revisions for poor performance would hide inefficiency.
? Why may standard costing suit a TQM environment poorly?
+ Fixed standards accept some waste instead of continuous improvement
- TQM has no costs
- TQM ignores quality
- Standards cannot be calculated
= TQM aims for zero defects and constant progress.
? A cheaper mix of materials was used. Which result is most likely?
+ Mix favourable, yield adverse
- Mix adverse, yield favourable
- Both favourable
- Both nil
= Lower-cost ingredients often give less or poorer output.
? Which factor is LEAST relevant when deciding whether to investigate a variance?
+ The colour coding of the report
- Its size
- Its trend
- The cost of investigating
= Size, trend, controllability and cost against benefit all matter.

## e1 | Measuring performance | E
Financial and non-financial measures, scorecards and building blocks.
@notes
- **Profitability:** ROCE, margins, asset turnover. **Liquidity:** current, quick, days. **Risk:** gearing, interest cover.
- **Problems with only financial measures:** short-termism, manipulation, ignores causes.
- **Balanced scorecard (Kaplan and Norton):** financial, customer, internal, innovation and learning; for each: goal and measure.
- **Building block model (Fitzgerald and Moon):** *dimensions* (results: competitiveness, financial; determinants: quality, flexibility, resource use, innovation), *standards* (ownership, achievability, fairness), *rewards* (clarity, motivation, controllability).
- **Services** are simultaneous, heterogeneous, intangible, perishable.
- **Not-for-profit:** value for money (3Es); multiple aims; results hard to measure.
- **External factors:** economy, market conditions, competitors. **Behaviour:** what gets measured gets done.
- **Answer well:** calculate, compare, explain a cause from the scenario, and say what it means.
@talk
A: A company's profit is up ten percent. Good year?
B: Maybe. Did the market grow twenty percent? Did they cut training? Are customers leaving? Profit alone can't tell you.
A: So we need a wider view.
B: The balanced scorecard has four windows. How do shareholders see us? How do customers see us? What must we do well inside? And how do we keep improving?
A: For services there's another model.
B: The building block model. Its key idea is that some measures are results and some are causes. Profit and competitiveness are results. Quality, flexibility, use of resources and innovation cause them.
A: And the targets must be fair.
B: The model says standards need three things: ownership, achievability and fairness. And rewards should be clear, motivating and controllable.
A: How do we judge a school or a hospital?
B: Three Es. Economy: did you buy inputs cheaply? Efficiency: how much did you do with them? Effectiveness: did it work? A hospital can be cheap and quick, and still not cure anyone.
A: Tips for written answers?
B: Don't just say "margin fell from forty to thirty five percent". The marker can see that. Say "margin fell because the discount offered in March was not matched by lower costs". Use the story. Then say why it matters.
A: Number, reason, so what.
B: That's the pattern that earns marks.
@q
? In the building block model, which is a RESULTS dimension?
+ Competitiveness
- Quality
- Flexibility
- Innovation
= Competitiveness and financial performance are results; the others are determinants.
? According to the building block model, standards should have which features?
+ Ownership, achievability, fairness
- Clarity, motivation, controllability
- Economy, efficiency, effectiveness
- Volume, velocity, variety
= Clarity, motivation and controllability describe rewards.
? "Number of new products launched" fits which balanced scorecard perspective?
+ Innovation and learning
- Financial
- Customer
- Internal business
= It shows the ability to keep improving.
? A council buys cleaning materials at the lowest price for the same quality. Which E is this?
+ Economy
- Efficiency
- Effectiveness
- Ethics
= Economy is about the cost of inputs.
? A haircut cannot be stored for later sale. Which feature of services is this?
+ Perishability
- Intangibility
- Heterogeneity
- Simultaneity
= Unused capacity is lost for ever.
? Which is a problem of using only financial measures?
+ They can encourage short-term thinking
- They cannot be calculated monthly
- They ignore profit
- They are not understood by investors
= Managers may cut training or maintenance to lift this year's profit.
? Average pass rate for all students is a measure of a college's...
+ effectiveness
- economy
- efficiency of spending
- liquidity
= It shows whether the main aim was achieved.
? Revenue $900,000; operating profit $90,000; capital employed $600,000. Which is correct?
+ ROCE is 15% from a 10% margin and asset turnover of 1.5
- ROCE is 10% from a 15% margin and turnover of 1.5
- ROCE is 150%
- ROCE is 6.7%
= 10% × 1.5 = 15% = 90 ÷ 600. ROCE = profit margin × asset turnover.

## e2 | Divisional performance and transfer pricing | E
ROI, residual income, and prices between divisions.
@notes
- **ROI** = controllable profit ÷ controllable capital employed. Easy to compare, but may cause *dysfunctional* choices: rejecting projects above the cost of capital but below the current ROI. Rises as assets age.
- **Residual income (RI)** = profit − (capital employed × cost of capital). Fits goal congruence better, but hard to compare divisions of different size.
- **Transfer price aims:** goal congruence, fair performance measurement, autonomy.
- **Minimum price (supplier)** = marginal cost + opportunity cost (contribution lost).
- **Maximum price (buyer)** = lower of outside market price and net marginal revenue.
- **Spare capacity:** minimum = marginal cost. **Full capacity:** minimum = market price less any internal savings.
- **Methods:** market-based, cost-based (use standard cost), two-part tariff, dual pricing, negotiation.
- **Multinationals:** tax rates, exchange rates, import duties, arm's length rules, and restrictions on moving profits.
@talk
A: A division earns twenty five percent on its capital. A new project would earn eighteen percent. The company's cost of capital is twelve. Should they take it?
B: For the company, yes. Eighteen beats twelve. But the manager is judged on return on investment. The new project drags the average below twenty five, so they say no.
A: That's dysfunctional behaviour.
B: Exactly. Residual income solves it. Profit less a charge for the capital used. The project adds to residual income, so the manager says yes.
A: So why does anybody use return on investment?
B: It's a percentage, everyone understands it, and you can compare big and small divisions.
A: Now transfer pricing. One division sells to another.
B: The price moves profit from one pocket to the other. The company is no richer. But a silly price makes managers do silly things.
A: What's the lowest price the seller should take?
B: Marginal cost, plus anything they give up. With spare capacity, they give up nothing, so marginal cost is enough. If they're full, every unit sold inside is a unit not sold outside, so add that lost contribution.
A: And the highest the buyer will pay?
B: The outside price, or what they can earn from the unit, whichever is lower.
A: And across borders?
B: Companies are tempted to put profits where tax is low. Tax authorities insist on an arm's length price, the price a stranger would pay.
@q
? Profit $120,000, capital employed $800,000, cost of capital 10%. What is residual income?
+ $40,000
- $80,000
- $120,000
- $12,000
= 120,000 − 80,000 = 40,000. Take off a charge for capital: 10% × 800,000.
? A division has ROI of 22%. A project offers 16%; the cost of capital is 12%. What is the likely decision of a manager judged on ROI?
+ Reject it, although it would benefit the company
- Accept it, benefiting the company
- Reject it, benefiting the company
- Accept it, harming the company
= It lowers the division's ROI, yet earns more than the cost of capital.
? Division S has spare capacity. Marginal cost $14, outside selling price $25. What is the minimum transfer price?
+ $14
- $25
- $11
- $39
= With spare capacity there is no lost contribution.
? A division is at full capacity. Its marginal cost is $14, its outside price $25, and internal sales bring no savings. What is the minimum transfer price?
+ $25
- $14
- $11
- $19.50
= 14 + lost contribution of 11 = 25. At full capacity each internal unit loses an outside sale, so add that lost contribution to marginal cost.
? The buying division can purchase outside for $20 and earns net marginal revenue of $23 from the part. What is the most it will pay?
+ $20
- $23
- $43
- $3
= It will not pay more than the outside price.
? Why does ROI tend to rise over time for a division that makes no new investments?
+ Depreciation reduces the carrying amount of its assets
- Its profit always grows
- Its cost of capital falls
- Inflation reduces its costs
= Smaller capital employed raises the ratio, which may discourage renewal.
? Why should transfers at cost use STANDARD and not actual cost?
+ To avoid passing on the supplying division's inefficiencies
- Standard cost is always lower
- Actual cost cannot be measured
- Tax law requires it
= The buyer should not pay for the seller's waste.
? What is an "arm's length" transfer price?
+ The price unrelated parties would agree
- Total cost plus 10%
- The price giving the lowest tax
- Marginal cost
= Tax authorities use it to stop profit shifting.
? What is an advantage of residual income over ROI?
+ It encourages investments that earn more than the cost of capital
- It is a percentage, so it is easy to compare
- It does not need a cost of capital
- It ignores capital employed
= It supports goal congruence.
`;
