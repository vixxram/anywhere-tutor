// ITIL Foundation (Version 5): the lessons that complete the syllabus. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const ITIL_FULL = `
## a3 | Experience, journeys and sustainability | A
How it feels to use a service, and what it does to people and planet.
@notes
- **Value is more than function:** *utility + warranty + experience*, with cost, risk and *sustainability* in view.
- **Customer experience (CX):** all *functional and emotional* interactions of a customer with a provider. **User experience (UX):** using the product itself. **Employee experience (EX):** of the people who deliver and use internal services. Good EX helps good CX.
- **Service journey:** the end-to-end experience of a consumer with a provider: explore, engage, offer, agree, onboard, *co-create*, realise value.
- **Touchpoint:** any contact (app, call, invoice). **Moment of truth:** a contact that shapes opinion.
- **Service interaction:** at touchpoints, provider and consumer meet and act.
- **Experience level agreement (XLA):** targets on how people feel and succeed. It adds to an SLA.
- **Measure experience:** surveys, satisfaction, effort score, behaviour, comments; mix numbers and words.
- **Service relationship chain:** consumer in one relation, provider in another.
- **Sustainability:** meet the needs of today without harm to the future: *environmental, social, economic*.
- **Digital footprint:** energy of data centres, devices, AI models, e-waste. *Actions*: longer device life, less stored data, efficient code, green suppliers.
- **Sustainability belongs in design,** supplier choice, measurement, not in a separate report.
@talk
A: Our service was up for ninety-nine point nine percent of the month. And people hate it.
B: Did you ask them why?
A: They say that it takes eleven clicks to book a day off.
B: So it's available, and it's awful. Your agreement counts minutes. Your people count clicks and sighs.
A: So we need another kind of target.
B: An experience target. How many could do it at the first try? How did they feel afterwards?
A: What's the journey, then? Everybody draws journeys now.
B: It's the whole trip through the customer's eyes. She hears of you, she asks, she signs, she waits for her password, she uses it, she gets a bill. You see departments. She sees one road.
A: And one hole in the road spoils the trip.
B: Mostly at the moments of truth. The first login. The first time that something breaks.
A: And why should I look at the staff's experience?
B: Because a tired agent with five screens can't be kind on the phone.
A: Sustainability in ITIL. Is it decoration?
B: No. Every file you keep, every model you run, burns power somewhere. Keep the laptop for five years, not three. Delete what nobody needs. Think of it when you design, as it's too late afterwards.
A: So value today, and still value tomorrow.
B: That's a fine definition.
@q
? An SLA is met each month, but users are unhappy. What should the provider add? | Measures of user experience | A longer SLA document | A second data centre | Stricter penalties for users | Targets must reflect what people feel and achieve.
? What does customer experience include? | Functional and emotional interactions | Only the speed of the system | Only the price and speed of the service | The provider's internal costs | It is the sum of all contacts.
? What is a touchpoint? | Any contact between consumer and provider | A test before a release | A line in the budget | A formal test that is run before each release | An invoice is one as well.
? Which is an example of better environmental sustainability in IT? | Using laptops for five years, not three | Keeping all data for ever | Buying a new phone each year | Leaving idle servers on during the night | Most of a device's footprint comes from making it.
? When should sustainability be considered? | From design onwards, in all activities | Only in the yearly report | After the product has been retired | Only if a law demands it | Early choices have the largest effect.
? Why does employee experience matter to customers? | Staff who are well supported serve better | Staff are the only customers | It lowers the number of releases needed | It replaces the SLA | EX and CX are linked.
? What does a service journey describe? | The full experience seen by the consumer | The route of data between servers | The career of a service manager | The delivery of hardware by lorry | It crosses the provider's departments.
? A company buys cloud services and sells an app built on them. Which roles does it have? | Both consumer and provider | Only consumer | Only provider | Neither of these two roles | This forms a chain of relationships.
? What is a moment of truth? | A contact that strongly shapes opinion | A meeting to discuss the audit result | A measure of uptime | The signing of the budget | The first major failure is an example.
? Which three sides does sustainability have? | Environmental, social and economic | Fast, cheap and good | People, processes and technology | Design, build and run | They should be balanced.
? What does an XLA focus on? | Outcomes and feelings of users | Extra licences for users | Exact times of backups | External legal advice | It completes the service level agreement.
? Which question measures user effort? | "How easy was it to solve your problem?" | "How many times did you call us last year?" | "Who is your manager?" | "Which browser is the newest?" | Low effort leads to a good experience.

## b2 | The four dimensions in practice | B
Four lenses on one real change, and the storms outside.
@notes
- **Example: a new booking app for a clinic.**
  - *Organizations and people*: who answers patients, new skills, a manager who supports it
  - *Information and technology*: patient data, security, hosting, links with other systems
  - *Partners and suppliers*: app developer, SMS company, contract and exit
  - *Value streams and processes*: from request to visit; who does what
- **Organizations and people:** formal structure *and* culture; *roles and responsibilities*, *systems of authority*, skills, workforce; everyone should see their *contribution to value*. Leadership shows the values.
- **Information and technology:** ask: does it fit the architecture, laws, skills, the risk appetite, future growth, *culture* of the firm?
- **Partners and suppliers:** strategy depends on *focus, culture, scarcity of resources, cost, expertise, external limits, demand patterns*. *SIAM*: a service integrator coordinates suppliers.
- **Value streams and processes:** ask: what is the generic delivery model? which streams? who acts?
- **PESTLE examples:** election (P), inflation (E), ageing users (S), AI (T), privacy law (L), heat waves (E).
- **Neglect one dimension:** services become *undeliverable, late or poor*.
- **Dimensions overlap;** each applies to the *value system* and to *each product*.
- **Complexity:** more links, more surprises: use simple rules, feedback, small trials.
@talk
A: We've bought a fantastic tool. Six months later, nobody uses it.
B: Which dimension did you forget?
A: We had technology. A lot of technology.
B: And the people? Did they know why, did they have the skills?
A: No.
B: And the way of working? Did anybody change the steps, or did you put a new tool on an old mess?
A: The old mess, faster.
B: So one leg of the table was long, and three were short.
A: Give me a trick to remember the four.
B: Who does it, what do they use, who helps from outside, and how does it flow. People, technology, partners, streams.
A: And PESTLE is a fifth?
B: No, that's the weather. You can't switch it off. An election, a new privacy law, a price shock. They press on all four at once.
A: A new law came last month. Which dimension does it touch?
B: You tell me.
A: The data, so technology. The contracts with suppliers. The steps for deleting. And training.
B: All four. You've got it.
A: And how much partner is good?
B: It depends. Are you good at it yourself? Is it your core? Can you find the skill at home? There's no single answer, and the exam won't like one that says "always".
@q
? A new tool fails as staff lack skills and do not see the reason for it. Which dimension was neglected? | Organizations and people | Partners and suppliers | Information and technology | Value streams and processes | Culture and skills belong there.
? Which factor belongs to the "L" in PESTLE? | A new data protection act | A rise in interest rates | An ageing population | A new type of battery | L stands for legal.
? What is the role of a service integrator? | Coordinates several suppliers | Writes all of the software | Replaces the service desk | Approves the yearly budget | It is used in SIAM.
? To what do the four dimensions apply? | The whole value system and each product | Only new products | Only large providers | Only services that are outsourced | They are always all relevant.
? "Who acts, in which order, to answer a request?" Which dimension is this? | Value streams and processes | Organizations and people | Partners and suppliers | Information and technology | It is about the flow of work.
? What may shape the decision to use suppliers? | Scarcity of skills inside the firm | The size of the company logo | The number of guiding principles | The name of the tool | Cost, culture and expertise count as well.
? Which question belongs to information and technology? | Does this platform fit our security rules? | Who will lead the team? | Which contract should we sign with them? | Which step comes first? | Compliance of data and tools is part of it.
? How do PESTLE factors relate to the four dimensions? | They influence all of them from outside | They replace them in small firms | They are parts of the value chain | They are controlled by the service desk | The provider cannot fully control them.
? What should each person in the organisation understand? | How they contribute to creating value | How to write program code | The salary of colleagues | Each line of the supplier contract | It is part of a healthy culture.
? A provider has one key supplier and no exit plan. Which dimension is weak? | Partners and suppliers | Organizations and people | Value streams and processes | Information and technology | Dependence must be managed.
? What happens if one dimension is ignored? | The service may be late, poor or impossible to deliver | The other three grow stronger | Only the cost is affected | Governance takes over the work of the service desk | Balance is needed.
? Work has many unknown links, and results cannot be predicted. What is the best way to act? | Try small steps and learn from feedback | Write a full plan for three years | Copy a competitor's process | Wait until all is known | This suits complex situations.

## c5 | Discover, design, acquire and build | C
The first half of the lifecycle, activity by activity.
@notes
- **The eight activities** convert demand and opportunity into value. Each uses *practices*, has inputs, outputs, and *feedback* to the others.
- **Discover:** understand *stakeholders, needs, market, problems*; explore ideas; set vision; decide what to invest in. Outputs: opportunities, requirements, portfolio decisions. Practices: strategy, *business analysis*, relationship, portfolio management.
- **Design:** shape product, service and *experience*: architecture, warranty levels, security, sustainability, support model. Outputs: *designs, prototypes, specifications*. Practices: service design, architecture, availability, capacity, security. *Design thinking*: empathise, define, ideate, prototype, test.
- **Acquire:** obtain resources from outside: components, cloud, tools, people. Outputs: contracts, licences, assets. Practices: supplier, financial, IT asset management. *Make, buy or reuse*.
- **Build:** develop, configure, integrate, *test* components. Outputs: tested products, documentation. Practices: software development, infrastructure, validation and testing, configuration.
- **MVP:** a version with just enough to learn from users.
- **Not a waterfall:** may start anywhere, loop, run in parallel; a small change may skip some.
- **Tell them apart:** *why and what?* Discover. *How will it look?* Design. *From whom?* Acquire. *Make it!* Build.
@talk
A: Eight activities. I'll need a song.
B: Let's open a food truck instead. What do you do first?
A: I buy a truck!
B: Slow down. Who's hungry around here, when, and for what? Walk around, ask. That's Discover.
A: They're students. They want something cheap and hot at noon.
B: Now, what will the menu be, how does the queue work, what happens if it rains? That's Design.
A: Now I can buy the truck.
B: Yes. The truck, the gas, the supplier of bread. That's Acquire. You get things from others.
A: And then I cook.
B: You build. You try the recipes, you test the stove, you let your cousin taste. Build includes testing.
A: So do I sell?
B: That's the second half. We'll drive there in the next lesson.
A: Must I always do them in this order?
B: No. A student asks for a vegan wrap. You jump back to Design for ten minutes, build one, and see if it sells. Loops are normal.
A: The exam will ask me which activity it is.
B: Then look for the verb. Understand, that's Discover. Shape, Design. Obtain, Acquire. Create and test, Build.
A: I'm hungry now.
B: That's demand. You're an input to the value system.
@q
? A team interviews customers to learn which problems matter most. Which activity is this? | Discover | Design | Build | Support | It looks for needs and opportunities.
? A provider signs a contract for cloud hosting. Which activity is it? | Acquire | Operate | Discover | Deliver | Resources are obtained from outside.
? Developers configure a product and test it. Which activity is it? | Build | Design | Transition | Acquire | Testing is part of building.
? Which activity decides how secure and how easy to use a service should be? | Design | Discover | Support | Operate | Warranty and experience are shaped there.
? How are the lifecycle activities best described? | Flexible steps that repeat and combine | A fixed order in which no step returns | Eight separate departments | A list of job titles | Work may loop back at any time.
? What is the aim of a minimum viable product? | Learn from users with little effort | Offer the lowest price on the market | Replace all testing | Close the project early | Feedback guides the next step.
? Which practice supports Discover most directly? | Business analysis | Deployment management | Incident management | Service desk | It finds needs and recommends solutions.
? What is a typical output of Design? | A prototype and specifications | A signed licence | A restored service | A list of closed incidents | Build then uses them.
? Which question belongs to Acquire? | Should we make, buy or reuse this part? | Why did the service stop? | Who are our users? | Did the user get the new password? | It is about sources of resources.
? During Build, a test shows that a need was misunderstood. What may happen? | Work returns to Discover or Design | The product must be released anyway | The supplier is changed by rule | The lifecycle starts again next year | Feedback between activities is normal.
? What is the first step of design thinking? | Understand people and their needs | Write the first program code | Sign the contract | Release the product | Empathy comes before ideas.
? A small, low-risk change is made to a screen. What is true of the activities? | Some may be very short or skipped | All eight must take equal time | Discover must last a month | Only Support is used | Effort should fit the need.

## c6 | Transition, operate, deliver and support | C
The second half: into use, up and running, in the user's hands, and back on its feet.
@notes
- **Transition:** move new or changed products into *live use* with little harm. Outputs: released product, trained staff, updated records. Practices: *change enablement, release, deployment, configuration*, knowledge, organisational change management.
- **Operate:** *run, monitor, maintain* the technology. Outputs: stable systems, events handled, patches. Practices: monitoring and event management, infrastructure, availability, capacity, security, continuity.
- **Deliver:** make sure that *consumers get the service* as agreed: access, onboarding, *fulfil requests*, service levels, billing. Practices: service request, service level, catalogue, relationship management.
- **Support:** *help users and restore* service: incidents, questions, problems. Practices: service desk, incident, problem management. Outputs: solved cases, *feedback* for improvement.
- **Tell them apart:** server patched = Operate; new user gets access = Deliver; user cannot log in due to a fault = Support; new version goes live = Transition.
- **Validated learning** from Operate, Deliver and Support flows back to Discover.
- **Value chain:** a view of the same activities as an operating model; the *practices* serve several of them.
- **Handover trap:** involve operations and support *early*, not on release day.
- **Retire:** products also leave: data, contracts, users.
@talk
A: So my food truck is ready. The recipes are tested.
B: Now comes the first day. You park, you show your cousin the till, you tell people that you're open. That's Transition.
A: Then I'm running.
B: You keep the stove hot, you check the gas, you clean the filter. That's Operate. It's about the machine.
A: And the students?
B: You take the order and hand over the wrap, as promised, in five minutes. That's Deliver. It's about the customer getting what was agreed.
A: And if the wrap falls apart?
B: Then he comes back, you say sorry, and you give him a new one. Support.
A: Operate and Deliver. I'd have mixed those up in the exam.
B: Everybody does. Ask, "Am I looking at the stove, or at the student?"
A: Stove, Operate. Student, Deliver.
B: Beautiful. I'd put that on a T-shirt.
A: And all the complaints about the spicy sauce?
B: Don't throw them away. They go back to Discover. That's how your truck gets better.
A: One day I'll close it.
B: Then do that well too. Tell the customers, end the contract for the gas, and recycle the stove. Products have a last day as well.
@q
? A new employee receives access to email as ordered. Which activity is this? | Deliver | Operate | Support | Transition | An agreed request is fulfilled.
? Engineers install patches and watch the servers. Which activity is it? | Operate | Deliver | Build | Discover | It keeps the technology running.
? A new version is moved to the live environment with training for users. Which activity is it? | Transition | Acquire | Support | Design | It brings changes into use.
? A user reports that the app crashes. Which activity handles it? | Support | Deliver | Transition | Discover | Service must be restored.
? Which practice is most linked with Transition? | Release management | Service desk | Portfolio management | Business analysis | It makes new features available for use.
? When should support staff be involved in a new product? | Early, during design and build | On the day after release | When the first incident arrives | Only if users complain | They can then prepare and give advice.
? Comments from the service desk lead to an idea for a new feature. Where does it go? | To Discover | To Deliver | To Transition | To Operate | Learning feeds new opportunities.
? How do practices relate to the lifecycle activities? | One practice can support several activities | Each activity has one practice only | Practices come after all activities | Practices replace the activities | They provide resources and skills.
? What must be planned when a product is retired? | Data, contracts and users | A new advertising campaign | The next major release | More servers for the product | The end of life needs care as well.
? Which question fits Operate? | Is the system healthy right now? | What do customers want next year? | Which supplier is cheaper? | Has the user signed the contract? | Monitoring gives the answer.
? What is an output of Support that helps the whole system? | Feedback about recurring faults | A signed supplier contract | A design prototype | A new strategy paper | It guides improvement.
? Service levels are reviewed with the customer. Which activity is nearest? | Deliver | Build | Acquire | Transition | It checks that the agreed service is received.

## c7 | Value streams: identify, map and manage | C
Follow one request through the building, with a watch in your hand.
@notes
- **Value stream:** steps from *demand to value*. **Process:** defined activities from inputs to outputs; a stream may use several.
- **Core** (value for the external consumer; such as "fix a customer's fault") vs **enabling** (supports others; such as "hire staff").
- **Identify:** list products and consumers; triggers; outcome; start and end; owner; choose by value, pain, risk.
- **Map (current state):** walk the real work; steps, people, systems, *work time, wait time*, hand-overs, *% complete and accurate*, inventory.
- **Measures:** *lead time* (total), *cycle / process time* (work), *flow efficiency* = work ÷ lead time, throughput, work in progress, error rate.
- **Waste (Lean, 8):** defects, over-production, *waiting*, unused talent, transport, inventory, motion, extra processing.
- **Future state:** remove waste, reduce hand-overs, small batches, limit WIP, automate *after* simplifying; plan the steps.
- **Theory of constraints:** the *bottleneck* sets the pace: find, use fully, support, widen, repeat.
- **Manage:** owner, visible measures, regular review, improvement; look at the whole, avoid *local optimisation*.
- **Complexity thinking (Cynefin):** clear, complicated, complex, chaotic.
- **Example:** 2 h of work, 38 h of waiting: 2 ÷ 40 = 5%.
- **Map with the people who do the work.**
@talk
A: It takes us ten days to give a new employee a laptop.
B: How long does the work take?
A: Oh, weeks!
B: No. I mean, if you follow the laptop with a stopwatch, and count only the minutes when somebody touches it.
A: Hm. Approve, five minutes. Order, ten. Install, an hour. Hand over, ten.
B: So less than an hour and a half. And the other ten days?
A: It waits.
B: In somebody's inbox. That's what a map shows. We don't work slowly, we wait quickly.
A: So we should tell people to work faster?
B: That saves you ten minutes. Take away one signature, and you save three days.
A: How do I draw the map?
B: Not at your desk. Walk. Sit next to the people who do it. The process in the handbook and the process in real life have never met.
A: And then we automate everything?
B: First throw out the rubbish. If you automate a bad process, you get bad results at the speed of light.
A: What's core, and what's enabling?
B: Does the paying customer feel it? Fixing her fault is core. Hiring the person who fixes it is enabling. You need both.
A: One team became twice as fast, and nothing changed for the customer.
B: Since the pile just moved to the next desk. Always look at the whole river.
@q
? Work time is 3 hours and total time is 60 hours. What is the flow efficiency? | 5% | 20% | 57% | 3% | 3 ÷ 60.
? Which value stream is enabling? | Recruiting new engineers | Restoring a customer's service | Selling a new subscription | Setting up a customer's account | It supports the others.
? What usually offers the largest saving of time? | Cutting waiting between steps | Typing faster | Working longer at weekends | Longer reports | Most of the lead time is waiting.
? Who should take part in mapping a value stream? | The people who do the work | Only the top managers | Only external consultants | The finance team alone | They know how it really happens.
? What should come before automation? | Removing waste and simplifying | Buying the largest tool | Hiring more testers | A new organisation chart | Otherwise waste is automated.
? One team is improved, but the customer sees no change. What is this called? | Local optimisation | Flow efficiency | Value co-creation | Continuous delivery | The whole stream must be looked at.
? Which is one of the wastes in Lean? | Waiting | Feedback | Testing | Teamwork | Defects and extra processing are others.
? What does the bottleneck decide? | The pace of the whole stream | The price of the service | The number of suppliers | The type of contract | Improve it first.
? What does "percent complete and accurate" show at a step? | How much work arrives without need for correction | How many steps exist | How much money was spent on each of the items | How many users are happy | Poor input leads to rework.
? What is the first map that should be drawn? | The current state | The ideal state in ten years | The competitor's process | The network plan | You must know where you are.
? How does a process differ from a value stream? | It is a set of activities that a stream may use | It always starts and ends with an external customer | It has no inputs | It is another word for a project | A stream goes from demand to value.
? Which situation is "complicated" and not "complex"? | An engine fault that an expert can analyse | A new market with unknown reactions | A sudden total failure of all systems | A simple password reset | Cause and effect can be found by analysis.

## d3 | DevOps, delivery pipelines and reliability | D
How modern teams ship often and still sleep at night.
@notes
- **DevOps:** culture and methods that bring development and operations together. *CALMS*: culture, automation, Lean, measurement, sharing. *Three ways*: flow, feedback, continual learning.
- **Continuous integration (CI):** merge and *test code often*, several times a day. **Continuous delivery:** software is *always ready* to release; a person decides. **Continuous deployment:** each good change goes live by itself.
- **Pipeline:** build, test, scan, release. *Infrastructure as code. Shift left*: test and secure early.
- **Safe release:** *blue-green, canary, feature flags*, quick rollback.
- **Reliability:** the ability of a product to perform as agreed for a period or number of cycles. *MTBF.* **Availability:** ability to perform *when required*. *MTRS* (time to restore).
- **SRE:** apply software engineering to operations. *SLI* (what is measured), *SLO* (target), *error budget* (100% − SLO); reduce *toil*; blameless *post-mortem*.
- **Monitoring:** watches known signs. **Observability:** understand the inner state from outputs: *logs, metrics, traces*; helps with unknown faults.
- **Resilience and chaos engineering:** break things on purpose to learn.
- **ITIL fit:** change enablement can use *automated approval*; small changes are often standard changes.
- **Error budget example:** SLO 99.9% in 30 days: about 43 minutes.
@talk
A: Developers want to change things. Operations want nothing to change. They'll never be friends.
B: They will if they share the same pager. If the developer is woken up at three by his own mistake, he'll write better code.
A: That's cruel.
B: It's DevOps, with a smile. You build it, you help to run it.
A: What's in the pipeline that everybody talks about?
B: Think of a car wash. Your code goes in at one end. It's built, tested, checked for holes, and comes out clean. Ten times a day, and not once in half a year.
A: Isn't ten times more dangerous?
B: Less. If ten small things change, and something breaks, you know which one. If a thousand change, good luck.
A: Delivery and deployment, I always confuse those.
B: Delivery: the cake is ready, and somebody decides when to serve it. Deployment: it goes straight to the table.
A: Error budget sounds like a licence to fail.
B: It is. If you promise ninety-nine point nine percent, you've got forty-three minutes a month to be down. If you've used them up, no new features. Repair the roof first.
A: And observability?
B: Monitoring tells you that the patient has a fever. Observability lets you look inside and find out why, even if you've never seen this illness before.
@q
? In which method does each change that passes its tests go live automatically? | Continuous deployment | Continuous delivery | Continuous integration | Continual improvement | In delivery, a person decides.
? An SLO is 99.9% for a month of 30 days. How large is the error budget? | About 43 minutes | About 4 minutes | About 7 hours | About 3 days | 0.1% of 43,200 minutes.
? What does observability use to explain a fault? | Logs, metrics and traces | Contracts and invoices | Surveys and interviews | Organisation charts | It shows the inner state of a system.
? What does continuous integration mean? | Code is merged and tested often | Suppliers are merged yearly | Teams meet all day | Servers are always joined | Errors are found early.
? A new version is shown to 5% of users first. Which method is this? | Canary release | Blue-green switch | Big bang | Cold start | Problems then affect few people.
? What does the "C" in CALMS stand for? | Culture | Control | Cost | Compliance | It is the base of DevOps.
? The error budget for the month is used up. What should an SRE team do? | Put reliability work before new features | Release more features before the month ends | Lower the number of tests | Hide the outages | The budget balances speed and stability.
? What is toil in SRE? | Manual, repeated work that could be automated | Hard thinking about the design of a new system | Training of new staff | Talking with customers | Less toil leaves time for engineering.
? What does "shift left" mean? | Test and secure earlier in the work | Move the servers to the west | Give work to another team | Delay testing to the end | Early faults are cheaper to fix.
? How do small frequent changes affect risk? | Each failure is easier to find and undo | Failures become impossible | More approval meetings are needed | Users notice every change | A large release hides the cause.
? What is availability? | The ability to perform when required | The time that passes without any change | The number of users online | The cost of each hour | Reliability is about time without failure.
? What is the aim of a blameless post-mortem? | Learn from a failure and prevent it | Find the guilty person | Reduce the team's bonus | Close the case without any discussion | People speak openly without fear.

## d4 | General management practices and people | D
Knowledge, risk, portfolio, suppliers, change of habits: the practices around the technology.
@notes
- **Knowledge management:** keep and improve the effective use of knowledge. *Data → information → knowledge → wisdom.*
- **Information security management:** protect information: *confidentiality, integrity, availability*, authentication, non-repudiation. Balance *prevention, detection, correction*.
- **Relationship management:** links with stakeholders at *strategic and tactical* levels.
- **Supplier management:** suppliers and their performance support quality services; contracts, risks, one source of supplier data.
- **Portfolio management:** the right mix of products, projects, services within funds.
- **Risk management:** risks are understood and handled.
- **Service financial management:** budget, account, charge.
- **Strategy management; architecture management; measurement and reporting; project management; workforce and talent management.**
- **Organizational change management:** the *human side*: sense of urgency, sponsor, communication, training, support. *Not* the same as change enablement.
- **Business analysis:** find needs, recommend solutions.
- **Service design:** fit for purpose and use, deliverable. **Service catalogue:** one source on offerings: *views* for users, customers, IT.
- **Each practice uses all four dimensions** and is not only a process.
- **Purpose questions** in the exam: learn one short line for each.
@talk
A: Thirty-four practices. Must I know them all?
B: For the exam, you need the purpose of a small group, and a rough idea of the rest. Let's play. I say the purpose, you say the name.
A: Ready.
B: "The human side of a change is handled well."
A: Change enablement!
B: And there's the trap. That one's about risk and approval of changes to products. The human side is organisational change management.
A: Two words, two worlds.
B: "One source of true information about what we offer."
A: The service catalogue.
B: "Links with stakeholders are built and kept, at the higher levels."
A: Relationship management.
B: "The right mix of investments."
A: Portfolio.
B: You're good. "Information about each part and how the parts are connected."
A: Asset management? No. Configuration.
B: Right. Asset asks, "What's it worth, and where is it in its life?" Configuration asks, "What's it joined to?"
A: And is a practice a process?
B: No, it's bigger. A process is a recipe. A practice is the whole kitchen: the cook, the recipe, the oven and the man who brings the fish.
A: People, streams, technology, partners.
B: The four dimensions again. You see, it all hangs together.
@q
? Which practice handles the human side of change? | Organizational change management | Change enablement | Release management | Service configuration management | It prepares and supports people.
? What is the purpose of relationship management? | Build and keep links with stakeholders | Record all of the configuration items | Restore services quickly | Move software to live | It works at strategic and tactical levels.
? Which practice gives a single source of information on services and offerings? | Service catalogue management | Incident management | Service configuration management | Knowledge management | It has views for different readers.
? What does portfolio management aim at? | The right mix of programmes, products and services | The fastest repair of faults | The lowest possible number of suppliers and tools | A full list of passwords | It works within limits of funds and resources.
? What does the "I" in the CIA of information security stand for? | Integrity | Identity | Information | Incident | Data must be correct and complete.
? How does a practice differ from a process? | It includes people, tools and partners as well | It is always shorter | It is used only by the staff of the IT department | It cannot be measured | Practices are sets of resources.
? A provider wants to use what its experts know across the company. Which practice helps? | Knowledge management | Supplier management | Event management | Financial management | Knowledge should be useful and shared.
? Which practice checks that suppliers perform as agreed? | Supplier management | Service desk | Business analysis | Architecture management | It supports smooth quality services.
? What does business analysis do? | Defines needs and recommends solutions | Approves changes in an emergency | Counts software licences | Answers user calls | It helps to create value for stakeholders.
? Which question does IT asset management answer? | What does this device cost over its life? | How is it linked with other items? | Why did it fail last night? | Who approved the change? | Configuration management shows the links.
? How should security controls be balanced? | Prevention, detection and correction | Cost, speed and design | Only prevention, whatever the price | People first, tools never | No single type is enough.
? Which group does project management belong to? | General management practices | Product and service management practices | The four dimensions | The guiding principles | It is adopted from general business.

## e2 | AI capability and governance in depth | E
Six verbs, four questions, and one rule: a human stays accountable.
@notes
- **The 6C model:** what AI can do, for people and for service management.
  - *Creation*: make new text, code, images
  - *Curation*: select, sort and keep content
  - *Clarification*: summarise, explain, translate
  - *Cognition*: analyse, predict, recommend
  - *Communication*: talk with people
  - *Coordination*: arrange tasks and systems, act
- **Types:** *predictive / machine learning*, *generative*, *agentic* (plans and acts with tools towards a goal). Autonomy grows: *assist → recommend → act with approval → act alone*.
- **Prompt** and context matter. **Hallucination:** false answer that sounds right.
- **AI in the lifecycle:** Discover (find themes in feedback), Design (drafts), Build (code, tests), Operate (predict faults), Support (suggest answers).
- **AI governance:** *evaluate, direct, monitor*: purpose, owner, legal rules (such as the EU AI Act: risk levels), data, *transparency, fairness, safety, privacy*, records, a way to *stop* it.
- **Human oversight:** *in* the loop (approves), *on* the loop (watches), *out of* it (only for low risk).
- **Risks:** bias, leaks, over-trust, loss of skill, energy use, supplier lock-in.
- **Use guiding principles:** focus on value; start where you are (data quality); small pilots; keep it simple; optimise before you automate.
- **Measure:** accuracy, time saved, satisfaction, errors, cost.
@talk
A: Six Cs. Creation, curation, and then I'm lost.
B: Think of a good assistant. She writes your letter: creation. She tidies your files: curation. She explains a long report in three lines: clarification.
A: So far, so good.
B: She sees a pattern and says, "This will break on Friday": cognition. She answers the phone: communication. And she books the room, tells everybody and orders the lunch: coordination.
A: I want her.
B: Everybody does. But would you let her sign contracts on her first day?
A: Certainly not.
B: It's the same with AI. First she suggests, and you decide. Later, small things alone. The more it can hurt, the closer you stay.
A: In the loop, on the loop.
B: In: nothing happens without your yes. On: it runs, and you can pull the brake.
A: Our chatbot told a customer that we give a full refund. We don't.
B: It said it nicely, I'm sure. That's a hallucination. Who's responsible?
A: The bot?
B: No, you. The organisation is always accountable.
A: So we need rules.
B: What's it for, who owns it, which data may it see, how do we check it, and how do we switch it off? If you can't answer those five, you're not ready.
A: And where do I begin?
B: Not with the tool. With one dull, frequent job that annoys people. Try it small, and measure.
@q
? An AI tool turns a long incident history into five lines. Which capability is this? | Clarification | Creation | Coordination | Communication | It explains and summarises.
? An AI system predicts which disk will fail. Which capability is it? | Cognition | Curation | Creation | Communication | It analyses and predicts.
? What makes agentic AI different? | It plans and carries out steps towards a goal | It answers only with text and never uses tools | It needs no data | It never makes mistakes | It can use tools and act.
? A chatbot gives a customer a false promise. Who is accountable? | The organisation that uses it | The chatbot | The customer | The provider of the internet line | Accountability cannot be passed to a machine.
? A person must approve each action of an AI tool. What is this called? | Human in the loop | Human out of the loop | Full autonomy | Machine governance | It suits decisions with high impact.
? What is a hallucination in AI? | A false answer that sounds right | A slow answer | A picture with bright colours | A refused request | Outputs must be checked.
? What should come first when a team wants to use AI? | A clear need and value | The purchase of the newest tool | A press release | Dismissal of the service desk | Focus on value applies here too.
? Which is a task of AI governance? | Set who owns the system and how it is stopped | Write each of the prompts that users need | Repair the servers | Design the company logo | It evaluates, directs and monitors.
? An AI tool sorts and labels thousands of knowledge articles. Which capability is this? | Curation | Cognition | Coordination | Creation | Content is selected and organised.
? Poor data are used to train a model. What is likely? | Biased or wrong results | Lower need for checks | Faster hardware | Automatic compliance | Data quality comes first.
? Where should an AI system be allowed to act fully alone? | In low-risk tasks with limits and logs | In medical decisions | In dismissals of staff | In the approval of very large payments | Oversight must fit the risk.
? Which guiding principle warns against using AI on a broken process? | Optimize and automate | Collaborate and promote visibility | Start where you are | Think and work holistically | Improve first, then automate.
`;
