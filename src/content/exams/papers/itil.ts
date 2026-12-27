// ITIL Foundation (Version 5). Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const ITIL = `
## a1 | Products, services and value | A
The words that the rest of ITIL is built on.
@notes
- **The exam:** 40 multiple choice questions, 60 minutes, 26 right answers to pass (65%), closed book.
- **Product:** a set of an organisation's resources, designed to offer value to a consumer. **Digital product:** one that depends on digital technology.
- **Service:** a way to *enable value co-creation* by helping customers reach *outcomes* they want, without having to manage specific *costs and risks*.
- **Service offering** may include *goods* (ownership moves), *access to resources* (use without ownership) and *service actions* (done by the provider).
- **Value:** the perceived benefits, usefulness and importance of something. It is *co-created* by provider and consumer.
- **Output:** what an activity produces. **Outcome:** the result for a stakeholder, helped by outputs.
- **Utility:** *fit for purpose*, what the service does. **Warranty:** *fit for use*, how well it performs: availability, capacity, security, continuity. Value needs both.
- **Experience:** how people feel when they use it. **Sustainability** also counts.
- **Consumer roles:** *customer* defines requirements and takes responsibility for outcomes; *user* uses the service; *sponsor* authorises the budget.
- **A service removes some costs and risks and brings others.**
@talk
A: Why does ITIL say "co-creation"? The provider makes the service.
B: A gym gives you machines. You get fit only if you use them. The value needs both of you.
A: Output and outcome?
B: The output is a printed boarding pass. The outcome is that you are on the plane.
A: Utility and warranty. I know warranty from my fridge.
B: Forget the fridge. Utility is, does it do the job? Warranty is, can I rely on it? A map app that shows every road has utility. If it dies in the countryside, it lacks warranty.
A: Who is the customer when my company buys me a phone line?
B: Your department head may be the customer, who said what is needed. The finance director is the sponsor, who authorises the money. You're the user. One person can also be all three.
A: What are the three parts of an offering?
B: Goods, access, actions. With a home internet contract, you keep the router. That is goods. You use the network. That is access. And someone comes to repair it. That is a service action.
A: Does a service take away all my worries?
B: It takes some costs and risks, and adds others. You don't run servers any more, but you pay each month, and you depend on somebody.
A: One word for the exam?
B: "Perceived". Value is what the consumer sees, not what the provider believes.
@q
? Which term means "fit for use"? | Warranty | Utility | Output | Outcome | Warranty covers availability, capacity, security and continuity.
? Which term means "fit for purpose"? | Utility | Warranty | Capacity | Experience | Utility is about what the product or service does.
? A traveller reaches a meeting on time thanks to a taxi app. What is this for the traveller? | An outcome | An output | A utility | A sponsor | It is the result that the stakeholder wants, helped by the output.
? Who authorises the budget for a service? | The sponsor | The user | The vendor | The service desk | The customer defines requirements, and the user uses the service.
? What does it mean that value is co-created? | Provider and consumer both contribute to it | The provider delivers it ready to the user | Two providers share the cost of a service | The consumer builds the service alone | Value depends on active collaboration.
? A customer rents online storage space without owning it. Which part of an offering is this? | Access to resources | Goods | Service actions | Governance | Rights to use are given, but ownership does not move.
? An engineer visits a home to repair a line. Which part of the offering is it? | A service action | Goods | Access to resources | An outcome | Service actions are carried out by the provider to meet a need.
? What does a service let a customer avoid? | Managing specific costs and risks | Having any costs at all | Taking part in creating value | Knowing what outcomes are wanted | The provider takes over some costs and risks, though others may arise.
? How is value best described in ITIL? | The perceived benefits, usefulness and importance | The price that was paid to the provider | The number of features in the product | The profit that is made by the provider | It depends on how stakeholders see it.
? An app has every function, but it crashes often. What is missing? | Warranty | Utility | A sponsor | An output | Users cannot rely on it.
? Who takes responsibility for the outcomes of service consumption? | The customer | The supplier | The change authority | The user | The customer also defines the requirements for the service.
? A report is printed each Monday. In ITIL terms, what is the report? | An output | An outcome | A risk | A practice | It is a deliverable of an activity.
? What is a digital product? | A product that depends on digital technology | Any product that is sold through a shop | A service that needs no resources at all | A paper form with a bar code printed on it | Digital technology has an important part in how it works or gives value.
? Which statement about costs is right? | A service can remove some costs and bring new ones | A service always removes all of the costs | A service never changes the consumer's costs | A service brings costs only to the provider | The consumer pays fees, and needs time and training.
? How users feel while they use a service is called: | experience | utility | capacity | compliance | ITIL looks at the whole journey and not only at technical results.

## a2 | Relationships, agreements and more key terms | A
Providers, consumers, levels, and the small words that decide questions.
@notes
- **Service provider and service consumer** are *roles*. One organisation can play both.
- **Vendor or supplier:** gives products or services that the provider needs.
- **Service relationship:** cooperation that includes *provision*, *consumption* and *relationship management*.
- **Types:** *basic* (standard, low cost, little contact), *cooperative* (tailored, joint work), *collaborative* or partnership (shared goals and risks).
- **SLA:** a documented agreement on services and the expected level. It should be simple, tied to outcomes, and discussed with customers.
- **Watermelon SLA:** green in the report, red for the user. Measure *experience* too.
- **Risk:** a possible event that could cause harm or loss, or make goals harder to reach. It can also mean uncertainty of outcome.
- **Organisation:** a person or group with its own functions and goals. It can be one person.
- **Metric:** a measurement. **KPI:** a key metric. **CSF:** critical success factor, something that must go right.
- **Practice:** a set of resources designed to do work or reach a goal.
- **Process:** activities that turn inputs into outputs. **Value stream:** steps that create and deliver value.
- **Continual improvement** is for everyone, at every level.
@talk
A: Can my company be a provider and a consumer at the same time?
B: Of course. You sell web design, so you are a provider. You rent hosting, so you are a consumer. They're hats, not people.
A: What are the levels of relationship?
B: Buying a phone card in a shop is basic. Asking a tailor to change the design with you is cooperative. Building a new product together, with shared risk, is a partnership.
A: Which one is best?
B: The one that fits. You do not need a partnership to buy paper.
A: Tell me about the watermelon.
B: The report says, "Availability 99.9 percent." All green. The users say, "It was slow every single day." Cut it open, and it's red.
A: So the SLA was wrong?
B: It measured what was easy. A good SLA follows what matters to people, and somebody talks with the customer about it.
A: CSF and KPI?
B: The critical success factor is what must go right. "Customers trust us with their data." The KPI is how you see it. "No confirmed leak this year."
A: Process, practice, value stream. Quickly.
B: A process is a recipe. A practice is the whole kitchen: people, tools, recipes, know-how. A value stream is the path from the hungry guest to the happy guest.
@q
? A company sells software and also buys cloud hosting. What is it? | Both a provider and a consumer | Only a service provider | Only a service consumer | A sponsor of the cloud | They are roles, and one organisation may hold several.
? Reports show all targets met, but users are unhappy. What is this often called? | The watermelon effect | A known error | A service request | The warranty gap | Green outside, red inside: the measures do not reflect the experience.
? What does an SLA document? | The services and the expected level | The provider's staff and salaries | The source code of the product | The causes of all past incidents | It is an agreement between provider and customer.
? Two firms share goals and risks to build a new product. Which relationship is this? | Collaborative partnership | Basic relationship | One-time transaction | Internal agreement | It is the closest type, with high trust.
? A standard service is sold to many with little contact. Which relationship is it? | Basic | Cooperative | Collaborative | Strategic | Standard services keep costs low.
? What is a critical success factor? | Something that must go right to succeed | A number shown on a dashboard | A cause of repeated incidents | A contract with a supplier | KPIs then show whether it is being reached.
? What is a practice in ITIL? | A set of resources to do work or reach a goal | A test exam before the real one | A list of steps that never changes | A yearly audit of a service provider | It includes people, tools, information and processes.
? Which word describes activities that turn inputs into outputs? | Process | Sponsor | Vendor | Utility | Processes are one part of a practice.
? What does a service relationship include? | Provision, consumption and relationship management | Only the payment of a monthly fee | Only the repair of broken equipment | Marketing, sales and advertising of the provider's services | Both sides take part in keeping the relationship going.
? How should targets in an SLA be chosen? | From the outcomes that customers need | From what is easiest to measure | From the targets of a competitor | From last year's staff numbers | Easy measures often miss what matters.
? What is a risk in ITIL? | A possible event that could cause harm or loss | A fault that has already stopped a service | The cost of a service in the first year | The agreed level of service availability | It may also be seen as uncertainty of outcome.
? Can a single person be an organisation in ITIL's sense? | Yes, if the person has own functions and goals | No, at least ten people are always needed | No, only registered companies count | Yes, but only in the public sector | The definition covers a person or a group of people.
? A firm delivers cables that a provider needs to run its service. What is the firm? | A supplier | A sponsor | A user | A customer | Suppliers support the provider's ability to deliver.
? A provider and customer adapt a standard service together. Which relationship is it? | Cooperative | Basic | Transactional | Anonymous | It is more tailored than basic, with less sharing than a partnership.
? Who should take part in improving services? | Everyone in the organisation | Only the improvement manager | Only the external consultants | Only senior management | Improvement is a shared responsibility at every level.

## b1 | The four dimensions and complexity | B
Look at every product from four sides, or something will fall off the table.
@notes
- **1. Organizations and people:** structure, roles, skills, *culture*, leadership, communication.
- **2. Information and technology:** information and knowledge, and the tools; for the service and for its management. Think of security, privacy, AI, cloud.
- **3. Partners and suppliers:** other organisations and the contracts with them. Make or buy, and service integration (*SIAM*).
- **4. Value streams and processes:** how the work flows; which activities, in which order.
- **All four are needed** for every product and service, and for the whole system.
- **Outside factors: PESTLE:** political, economic, social, technological, legal, environmental. They shape all four dimensions.
- **Too much focus on one** (often technology) gives poor results.
- **Complexity thinking:** in *clear* situations use best practice; in *complicated* ones ask experts; in *complex* ones *try small, watch, adapt*; in *chaos*, act first to bring order.
- **Systems thinking:** the whole behaves differently from the parts. A local gain may harm the whole.
@talk
A: The company bought a wonderful new tool, and nothing got better.
B: They looked at one dimension of four. Nobody trained the people, nobody changed the workflow, and the supplier's contract ended at five o'clock each day.
A: Name the four again.
B: People, technology, partners, and the flow of work. Imagine a table with four legs. Cut one, and see what happens.
A: Is culture really part of a service?
B: If the staff are afraid to report errors, no tool will save you. Culture sits in the first dimension.
A: Where does information security belong?
B: Mostly information and technology. But a good answer touches all four, as people click links, suppliers hold data, and processes have holes.
A: And PESTLE?
B: The weather around the table. A new privacy law is legal. A weak rupee is economic. You can't control them, so you watch and adapt.
A: Complexity thinking. Is it difficult?
B: The idea is easy. A flat tyre is clear, so follow the manual. A strange engine noise is complicated, so ask an expert. Raising a child is complex. No manual, no expert knows for sure. You try something small, look, and adjust.
A: And a kitchen on fire?
B: Chaos. Act first, think after.
@q
? Which dimension includes culture and skills? | Organizations and people | Partners and suppliers | Information and technology | Value streams and processes | It also covers roles, structure and communication.
? A provider reviews its contracts with a hosting company. Which dimension is this? | Partners and suppliers | Organizations and people | Value streams and processes | Information and technology | It covers relationships with other organisations.
? A team maps the steps from request to delivery. Which dimension is this? | Value streams and processes | Partners and suppliers | Organizations and people | Information and technology | It is about how work flows and gives value.
? A new tool fails because nobody was trained. Which dimension was neglected? | Organizations and people | Information and technology | Partners and suppliers | Value streams and processes | All four dimensions must be considered together.
? A new privacy law changes how data is kept. Which PESTLE factor is this? | Legal | Social | Economic | Political | External factors influence all four dimensions.
? How many dimensions apply to each product or service? | All four | Only the first two | One chosen by the customer | Three of the four | Leaving one out makes a service weak.
? A situation has no known answer, and results are hard to predict. What approach fits? | Small experiments and learning | A strict manual for each step | A long plan with fixed dates | A single expert's opinion | This is a complex context: try, watch and adapt.
? What does a chaotic situation need first? | Quick action to bring order | A detailed cost analysis | A survey among all the users | A long search for best practice | Once it is stable, the team can think and learn.
? What does PESTLE describe? | External factors around the organisation | Steps of the improvement model | Roles inside the service desk | Parts of a service offering | They are political, economic, social, technological, legal and environmental.
? One team speeds up its own work, but the next team is flooded. Which idea was forgotten? | Systems thinking | Warranty | Sponsorship | A known error | Improving one part can harm the whole.
? Which dimension covers artificial intelligence tools and databases? | Information and technology | Partners and suppliers | Value streams and processes | Organizations and people | It includes information, knowledge and the technology to manage them.
? What is a typical mistake when a new service is planned? | Focusing only on technology | Thinking about all four dimensions | Talking with the suppliers early | Watching for changes in the law | A balanced view is needed.
? A weak currency makes foreign licences more expensive. Which factor is it? | Economic | Social | Legal | Environmental | It is part of the PESTLE factors.
? What is service integration used for? | Coordinating several suppliers as one service | Joining two databases into a single file | Merging the customer with the provider | Training users on many different systems | It belongs to the partners and suppliers dimension.
? In a clear situation with a known answer, what is sensible? | Follow the proven practice | Run many experiments | Wait for things to settle | Ask three outside experts | Simple, repeated work benefits from standard steps.

## c1 | The value system and its governance | C
How demand becomes value, and who steers.
@notes
- **ITIL Value System (ITIL VS):** how all parts and activities work together to create value. *Inputs*: opportunity and demand. *Output*: value.
- **Five parts:** *guiding principles*, *governance*, *value chain*, *practices*, *continual improvement*.
- **Opportunity:** a chance to add value or improve. **Demand:** the need or wish for products and services.
- **Why a system:** it fights *silos*, where teams work alone and do not share.
- **Governance:** the way an organisation is directed and controlled. The *governing body* must: **evaluate**, **direct**, **monitor**.
- *Evaluate* the strategy and needs; *direct* by policies and priorities; *monitor* results and compliance.
- **Management** plans, builds, runs; governance does not do the daily work.
- **Governance exists at every level**, in line with the direction from the top.
- **Guiding principles and improvement** apply to the governing body too.
- **Agility and resilience:** the value system should let the organisation change quickly and recover from shocks.
@talk
A: Draw me the value system in words.
B: On the left, opportunity and demand come in. On the right, value goes out. In the middle, a value chain, surrounded by practices and governance. And above and below, principles and continual improvement.
A: What is the difference between opportunity and demand?
B: Demand knocks on the door. "We need a booking app." Opportunity is what you notice yourself. "Patients wait too long. We could help."
A: What are silos?
B: Tall towers with no windows. Development does not talk with operations, and nobody talks with the service desk. The user falls between them.
A: Governance has three verbs?
B: Evaluate, direct, monitor. Learn them in this order. Look, steer, check.
A: Like a captain?
B: Yes. The captain looks at the sea and the map, gives the course, and checks that the ship follows. The captain doesn't row.
A: Is governance only for the board?
B: The board is the top. But it can delegate, and teams also have a small piece of governance. What matters is that the direction is the same.
A: Do the guiding principles apply to directors?
B: To everyone. "Focus on value" is a very good question to ask in a board meeting.
@q
? What are the inputs of the ITIL Value System? | Opportunity and demand | Cost and risk | Practices and tools | Incidents and problems | The output is value.
? What is the output of the ITIL Value System? | Value | Demand | Governance | Policy | All parts work together to create value for stakeholders.
? What are the three activities of governance? | Evaluate, direct, monitor | Plan, build, run | Design, test, release | Detect, resolve, close | The governing body looks, steers and checks.
? Which is part of the ITIL Value System? | Guiding principles | The user manual | A supplier's invoice | The marketing plan | The others are governance, value chain, practices and continual improvement.
? Teams keep information to themselves and work alone. What is this problem called? | Silos | Demand | Warranty | Swarming | A system view helps teams to work across boundaries.
? The board sets policies and priorities. Which governance activity is it? | Direct | Evaluate | Monitor | Improve | Evaluate comes before it, and monitor comes after.
? The board checks results against its policies. Which governance activity is it? | Monitor | Direct | Evaluate | Design | Monitoring shows if practice follows the direction.
? A manager sees a way to serve customers better, though nobody asked. What is this? | An opportunity | A demand | An incident | An output | Demand is an expressed need for a product or service.
? Who is accountable for governance? | The governing body | The service desk | The external users | The change calendar | It may delegate, but it stays accountable.
? How do governance and management differ? | Governance directs; management carries out | Governance runs; management owns shares | Governance is yearly; management is daily | Governance is for IT; management is for sales | The governing body does not do the daily work.
? Do the guiding principles apply to the governing body? | Yes, they apply to everyone | No, only to IT staff | Only during an audit | Only if a customer asks | They guide decisions at every level.
? What is demand in ITIL? | The need or wish for products and services | A formal complaint about a service | The largest load that a server can bear | An order given by the governing body | It comes from internal and external consumers.
? Why does ITIL describe a system and not only separate practices? | The parts must work together to create value | Each practice should have its own tower | Practices are no longer needed for services | Systems are always cheaper than practices | Value comes from cooperation across the organisation.
? Two years after a crisis, a firm can adapt and recover faster. Which quality has it built? | Resilience | Utility | Ownership | Demand | A good value system supports both agility and resilience.
? The board studies the market and the needs of stakeholders. Which governance activity is it? | Evaluate | Monitor | Direct | Deliver | It is the basis for giving direction.

## c2 | The seven guiding principles | C
Advice that holds in every situation. This part is worth many marks.
@notes
- **1. Focus on value:** everything should link to value for stakeholders. Know who they are and what they value.
- **2. Start where you are:** do not throw away what works. *Look at it directly* and measure.
- **3. Progress iteratively with feedback:** small steps, checked often. Do not try everything at once.
- **4. Collaborate and promote visibility:** the right people, open information. Hidden work brings poor decisions.
- **5. Think and work holistically:** no service, practice or team stands alone.
- **6. Keep it simple and practical:** use the fewest steps. If something gives no value, drop it.
- **7. Optimize and automate:** *first improve, then automate*. Use people where they add most.
- **They are universal and lasting:** they apply in all circumstances, whatever the goals or type of work.
- **Use them together.** Some matter more in one case, but look at all.
- **Traps:** *starting where you are* does not mean keeping everything. *Iterative* does not mean without a plan. *Simple* does not mean careless.
@talk
A: Seven principles. Give me a sentence for each.
B: Focus on value. Ask who benefits. Start where you are. Look before you rebuild.
A: Next.
B: Progress iteratively with feedback. Small steps, open ears. Collaborate and promote visibility. Bring the right people, and hide nothing.
A: Five?
B: Think and work holistically. See the whole. Six, keep it simple and practical. If a step gives nothing, remove it. Seven, optimize and automate. Tidy up, then bring the robot.
A: Why tidy up first?
B: If you automate a mess, you get a faster mess.
A: How does the exam test this?
B: With little stories. "A team wants to replace the entire process without checking what works today." Which principle did they forget?
A: Start where you are.
B: "Work is hidden, and other teams are surprised."
A: Collaborate and promote visibility.
B: You're ready. And one trap. "We'll deliver everything in one big release next year." That offends number three.
A: Can I choose my favourite principle and ignore the rest?
B: No. They support each other. But in one case, two or three may matter most.
@q
? A team wants to replace a process without checking what works today. Which principle is forgotten? | Start where you are | Focus on value | Optimize and automate | Keep it simple and practical | Existing things should be looked at and measured before they are replaced.
? Work is hidden and other teams are often surprised. Which principle would help? | Collaborate and promote visibility | Start where you are | Progress iteratively with feedback | Optimize and automate | Open information builds trust and better decisions.
? A large change is split into small parts, each checked with users. Which principle is this? | Progress iteratively with feedback | Think and work holistically | Start where you are | Focus on value | Small steps allow early correction.
? What should be done before a task is automated? | Simplify and improve it | Remove all of the people | Buy the most costly tool | Hide it from other teams | Automating a poor process only makes the waste faster.
? A form asks for ten details that nobody uses. Which principle suggests removing them? | Keep it simple and practical | Collaborate and promote visibility | Progress iteratively with feedback | Start where you are | Steps that give no value should go.
? A team asks who benefits before starting any work. Which principle is this? | Focus on value | Optimize and automate | Start where you are | Think and work holistically | All work should link to value for stakeholders.
? A server team improves its part but ignores the effect on the whole service. Which principle is missing? | Think and work holistically | Keep it simple and practical | Start where you are | Progress iteratively with feedback | No part stands alone.
? When do the guiding principles apply? | In all circumstances | Only in large projects | Only during an incident | Only in the design phase | They are universal and lasting.
? Which is the best way to learn how a process works today? | Observe it directly | Read last year's report | Ask a supplier's salesperson | Guess from the budget | Reports may be wrong or out of date.
? How should an organisation use the seven principles? | Consider all, as they support each other | Choose one and ignore the others | Use them in a strict fixed order | Use a new one in each month | Some matter more in a given case, but none is forgotten.
? A manager plans one huge release after two years of work. Which principle does this offend most? | Progress iteratively with feedback | Focus on value | Collaborate and promote visibility | Start where you are | Feedback would come too late to be useful.
? "Start where you are" means that an organisation should: | reuse what is good after an honest look | keep every old process with no change | begin all work in the head office | copy the practice of a competitor | It does not forbid change. It asks for facts first.
? Where should human effort go once routine work is automated? | To work that needs judgement | To repeating the automated work | To checking every single record | To writing longer procedures | People should be used where they add the most value.
? Which question fits "focus on value" best? | How does this help the customer's outcome? | How many steps can we add to this? | Who made the last mistake here? | Which tool has the most functions? | It links the activity with what the stakeholder needs.
? The number of approval steps is cut from nine to three with no loss of control. Which principle is this? | Keep it simple and practical | Collaborate and promote visibility | Focus on value only | Start where you are | Use the fewest steps that reach the goal.

## c3 | The lifecycle, value chain and value streams | C
Eight activities, many paths, and how to see waste.
@notes
- **Product and service lifecycle activities,** which also form the value chain: **Discover, Design, Acquire, Build, Transition, Operate, Deliver, Support.**
- **Discover:** understand needs, opportunities and strategy. **Design:** decide what the product and service will be like.
- **Acquire:** get resources from outside. **Build:** create and test, or configure.
- **Transition:** move new and changed products into use. **Operate:** run and maintain the technology.
- **Deliver:** provide the service to users as agreed. **Support:** restore service and help users.
- **They are not a fixed line.** They repeat, overlap and combine.
- **Value stream:** a series of steps to create and deliver products and services to a consumer, from *demand to value*. It uses the activities in different orders.
- **Core** value streams serve the customer directly. **Enabling** ones support them, such as hiring.
- **Value stream mapping:** draw the current state, with *work time* and *waiting time*; find waste; design the future state.
- **Flow efficiency** = work time ÷ total time.
- **Modern ways of working:** Agile, Lean, DevOps, *continuous integration, delivery and deployment*. In continuous *delivery* a person decides on release; in continuous *deployment* it goes out automatically.
@talk
A: Eight activities. Is there a trick to remember them?
B: Tell it as a story. You discover what people need. You design it. You acquire the parts, and build. You transition it into use. You operate the machines, deliver the service, and support the people.
A: Must I always go from one to eight?
B: No. A password reset touches support and little else. A new product travels through all of them, some of them many times.
A: So what is a value stream?
B: The path through the city. The eight activities are the districts. Each journey takes another route.
A: Give me an example.
B: A user reports a fault. Support takes the call. Build repairs the code. Transition puts it live. Support confirms with the user. That's one value stream.
A: How do I find waste?
B: Draw the steps, and write two numbers. How long do we work, and how long does it wait? Often you'll find two hours of work and nine days of waiting.
A: So faster typing won't help.
B: Not at all. Shorter queues will.
A: Continuous delivery and continuous deployment?
B: In delivery, it's always ready, and a person presses the button. In deployment, there's no button.
@q
? In which lifecycle activity are needs and opportunities understood? | Discover | Build | Operate | Support | It is where the organisation learns what stakeholders need.
? Which activity moves new or changed products into use? | Transition | Acquire | Discover | Operate | It makes sure that changes go live with the expected quality.
? A provider buys licences from another firm. Which lifecycle activity is this? | Acquire | Build | Deliver | Design | Resources are obtained from outside.
? Must the eight lifecycle activities always follow one fixed order? | No, they can repeat, overlap and combine | Yes, always from the first to the last | Yes, but the last one may be left out | No, but each may be done only once | Different value streams use them in different ways.
? What is a value stream? | Steps that create and deliver value to a consumer | A list of all of the tools a provider owns | A yearly report to the governing body | A contract that sets the price of a service | It goes from demand to value.
? A task needs 2 hours of work but takes 20 hours in total. What is the flow efficiency? | 10% | 90% | 20% | 40% | 2 ÷ 20 = 0.10. The rest is waiting.
? Hiring staff supports the teams that serve customers. What kind of value stream is hiring? | Enabling | Core | External | Retired | Core streams give value directly to customers.
? Code goes live automatically after passing all tests, with no human decision. What is this? | Continuous deployment | Continuous delivery | Continuous integration | Release planning | In continuous delivery a person decides when to release.
? Which activity restores service and helps users? | Support | Design | Acquire | Discover | It deals with incidents, requests and questions.
? What does a value stream map show besides the steps? | Work time and waiting time | Staff salaries by grade | The history of the company | The colour of the interface | Waiting is often the largest part and the easiest to cut.
? Developers join their code several times a day and test it automatically. What is this? | Continuous integration | Continuous deployment | Release management | Service validation | Problems are found early, while they are small.
? Which activity runs and maintains the technology day by day? | Operate | Transition | Discover | Design | It keeps systems working as agreed.
? A map shows five days of waiting for one approval. What is the best improvement? | Shorten or remove the wait | Ask the builders to work faster | Add a second approval step | Stop measuring the time | The delay lies in the queue and not in the work.
? In which activity is it decided how a new service will look and work? | Design | Operate | Support | Deliver | It covers the product, the service and the experience.
? Which group of ideas brings development and operations together? | DevOps | PESTLE | SIAM | RACI | It uses shared goals, automation and fast feedback.

## c4 | Continual improvement | C
A simple model with seven steps, used by everyone.
@notes
- **Continual improvement** exists at every level and in every part of the value system.
- **The model:** 1 *What is the vision?* 2 *Where are we now?* 3 *Where do we want to be?* 4 *How do we get there?* 5 *Take action.* 6 *Did we get there?* 7 *How do we keep the momentum going?*
- **Step 1** links with the goals of the organisation. **Step 2** needs a *baseline*: measure first. **Step 3** sets measurable targets. **Step 6** checks against them. **Step 7** shares success and makes the change last.
- **Continual improvement register (CIR):** a list of ideas, ranked, followed and reviewed. There can be more than one.
- **Everyone is responsible;** some people may do it full time. Leaders must give time and support.
- **Suppliers** should improve too: put it in the contract.
- **Methods:** Lean, Agile, DevOps, PDCA, SWOT, maturity assessment, balanced scorecard. Choose a few, and do not try all.
- **Start with quick wins** to build trust.
- **Failure is also learning:** if the target was not reached, find out why.
- **Measurement types:** progress, compliance, effectiveness, efficiency.
@talk
A: Do I really need seven steps to improve something?
B: You need seven questions. Try them on a small thing. Vision: patients should not wait. Where are we now?
A: They wait forty minutes.
B: You measured, good. Where do we want to be?
A: Fifteen, by June.
B: How do we get there? Then do it. Then, did we get there? And last, how do we stop it from sliding back?
A: People often skip that last one.
B: And the second one. They run off to change things, and later nobody can prove that it got better. There was no baseline.
A: Where do I keep all the ideas?
B: In the register. One line for each idea, its value, its owner. Rank them again from time to time.
A: Whose job is it?
B: Everyone's. If you give improvement to one manager, all the others will stop thinking.
A: What if the change didn't work?
B: Then you've learned something that you paid for, so use it. Go back, ask why, and try again in a smaller step.
A: There are so many methods. Lean, Agile, six this and that.
B: Choose a few and learn them well. A person with twelve toolboxes spends all day looking for a hammer.
@q
? What is the first step of the continual improvement model? | What is the vision? | Where are we now? | Take action | Did we get there? | Improvement must support the goals of the organisation.
? At which step is a baseline measured? | Where are we now? | What is the vision? | How do we get there? | Take action | Without it, later progress cannot be proved.
? Which step comes just after "Take action"? | Did we get there? | How do we get there? | Where do we want to be? | What is the vision? | Results are checked against the targets.
? What is the purpose of the last step of the model? | To keep the change and build on it | To choose the vision | To measure the baseline | To stop further change | Success is shared, and new ways are made part of daily work.
? Where are improvement ideas recorded and ranked? | In a continual improvement register | In the known error database | In the change calendar | In the service level agreement | The register is reviewed, and priorities change over time.
? Who is responsible for continual improvement? | Everyone | The service desk only | The governing body only | External consultants only | Some may work on it full time, but all should contribute.
? A target was not reached. What should the team do? | Find out why and plan the next step | Delete the target from the register | Say that the target was reached | Stop all improvement work | The lesson is used for the next round.
? Which step sets measurable targets? | Where do we want to be? | What is the vision? | Did we get there? | Where are we now? | They turn the vision into something that can be checked.
? An organisation tries nine improvement methods at once. What does ITIL advise? | Choose a few key methods | Add a tenth one | Use none of them | Use a new one every week | Too many methods confuse people and waste effort.
? How can suppliers be made to take part in improvement? | Put it in their contracts | Leave them out of all plans | Ask them only after a failure | Change supplier each month | Contracts should state how they measure, report and improve.
? Why are quick wins useful? | They build support for further change | They replace the need for a vision | They remove the need for measuring | They are the only goal of the model | Early results show that improvement works.
? Which part of the value system uses continual improvement? | All parts | Only the practices | Only the value chain | Only governance | It applies from strategy to daily operations.
? What must leaders do to support improvement? | Give time, resources and an example | Do all of the improvement alone | Approve ideas only once a year | Punish every failed experiment | Culture and support decide whether people take part.
? A team changes a process, but no one knows whether it is better. Which step was skipped? | Where are we now? | Take action | What is the vision? | How do we get there? | A baseline would allow a comparison.
? Which question helps to plan the actions of an improvement? | How do we get there? | Did we get there? | What is the vision? | Where are we now? | The plan may use one large step or several iterations.

## d1 | Practices for support and stability | D
Incidents, problems, requests, the desk, and watching the systems.
@notes
- **34 practices** in two groups: *general management* and *product and service management*.
- **Incident:** unplanned interruption to a service or a drop in its quality. **Incident management:** restore normal service *as quickly as possible*. Prioritise by impact and urgency. *Major incidents* have their own procedure. *Swarming*: many experts work together at first.
- **Problem:** a cause, or possible cause, of one or more incidents. **Known error:** a problem that has been analysed but not solved. **Workaround:** reduces the effect.
- **Problem management phases:** problem identification, problem control, error control.
- **Service request management:** handles agreed, user-started requests that are a *normal part of the service* (a new password, information). Standardise and automate.
- **Service desk:** the single point of contact; needs empathy and understanding of the business.
- **Event:** a change of state that matters. *Informational, warning, exception.* **Monitoring and event management** watches and reacts. *Observability*: learn the inner state from outputs.
- **Service level management:** clear, business-based targets, and checks on delivery.
- **Service continuity** is for *disasters*. **Availability** and **capacity and performance** keep service at agreed levels.
- **Site reliability engineering (SRE):** software methods for operations; *error budgets*.
@talk
A: A user can't open his mail. Incident or problem?
B: Incident. Something works badly now. Help him get back to work.
A: And if thirty people have the same trouble each Monday?
B: Thirty incidents, and one problem behind them. Somebody must look for the cause.
A: What if we find the cause but can't fix it until June?
B: Then it is a known error. Write down the workaround, so that the desk can help people quickly.
A: "Please give me access to the shared folder." Is it an incident?
B: No, nothing is broken. It's a service request. A normal wish, with a known answer. Ideally a robot does it in a minute.
A: What makes a good service desk? Technical skill?
B: Some. But empathy first. The user is late, worried, maybe embarrassed. The desk is the face of the whole provider.
A: Events. Does every event mean trouble?
B: No. "Backup completed" is an event, and good news. "Disk is ninety percent full" is a warning. "Server is down" is an exception.
A: What is an error budget?
B: If you promise 99.9 percent, you've agreed to fail a little. That little is your budget. Spend it on new releases. When it's gone, slow down and fix things.
@q
? What is the purpose of incident management? | To restore normal service as quickly as possible | To find the root cause of every fault in a service | To approve changes to a service | To agree targets with customers | It reduces the negative impact of incidents.
? What is a problem in ITIL? | A cause, or possible cause, of incidents | A request for new equipment | A user who complains often | A planned interruption of a service | One problem can lead to many incidents.
? A problem has been analysed but not yet solved. What is it called? | A known error | A workaround | An event | A major incident | A workaround may be used until there is a final solution.
? A user asks for access to a shared folder. What is this? | A service request | An incident | A problem | An exception | It is a normal, agreed part of the service.
? What are the three phases of problem management? | Problem identification, problem control, error control | Detect, contain, recover | Evaluate, direct, monitor | Plan, build, release | Error control looks after known errors.
? What skill matters most for service desk staff? | Empathy | Programming | Accounting | Network design | They are the human link between users and the provider.
? A message says that a disk is 90% full. What type of event is it? | Warning | Exception | Informational | Incident | Action can be taken before the service fails.
? Which practice sets clear, business-based targets for services? | Service level management | Release management | Asset management | Event management | It also checks and reports on delivery against targets.
? How should incidents be prioritised? | By impact and urgency | By the name of the user | By the order of arrival only | By the length of the message | The most harmful incidents are handled first.
? Many experts work together on a hard incident until it is clear who should continue. What is this? | Swarming | Escalation by rank | Normalisation | Batching | It avoids passing the incident from group to group.
? Which practice prepares for a disaster? | Service continuity management | Service request management | Service desk | Release management | It keeps services available at a sufficient level when a disaster happens.
? Restarting a printer server each morning avoids a fault that is not fixed. What is the restart? | A workaround | A known error | A resolution of the problem | A standard request | It reduces the impact while the cause remains.
? What is the service desk for users? | A single point of contact | A team that writes code | A group that approves budgets | A store for spare parts | It captures incidents and requests and gives updates.
? What does an error budget tell a team? | How much unreliability is still acceptable | How much money is left for repairs | How many errors a user may make | How many staff can be on leave | When it is used up, stability comes before new features.
? What helps a service request to be handled well? | Standard and automated steps | A new procedure for each request | A search for the root cause | An approval by the governing body | Requests are predictable, so they can be planned in advance.

## d2 | Practices for change and control | D
Changes, releases, assets, suppliers and the rest of the exam list.
@notes
- **Change:** adding, changing or removing anything that could affect services. **Change enablement:** *more successful changes*, by making sure that risks are assessed, changes authorised, and the schedule managed.
- **Standard change:** low risk, *pre-authorised*. **Normal:** assessed and authorised by the right *change authority*. **Emergency:** as soon as possible.
- **Change schedule** helps to plan and to avoid conflicts.
- **Release:** a version made *available for use*. **Release management** makes features available; **deployment management** *moves* components to live or test environments.
- **Service validation and testing:** new or changed products meet requirements.
- **Service configuration management:** accurate information on *configuration items* (CIs) and their links. **CI:** any component that must be managed to deliver a service.
- **IT asset management:** the life cycle of all IT assets: value, cost, risk, licences. **IT asset:** any valuable component that can help to deliver a product or service.
- **General practices:** information security (confidentiality, integrity, availability), relationship management, supplier management, risk, knowledge, project, portfolio, strategy, financial, workforce, architecture, measurement and reporting.
- **Service catalogue management:** one source of information on services and offerings.
@talk
A: Change enablement. Why the soft word "enablement"?
B: Because the aim is to help changes succeed, not to stop them. The old picture was a guard at the gate. The new one is an air traffic controller.
A: Three types of change?
B: Standard: we've done it a hundred times, approved in advance. Normal: think first, then someone with authority says yes. Emergency: the house is burning, so we decide fast, but we still decide.
A: Is there one board for all changes?
B: Not in ITIL. Choose the right change authority for each type. For a small team change, it may be a colleague.
A: Release and deployment. Aren't they the same?
B: Deployment moves the box into the shop. Release opens the door to customers. You can deploy on Monday, and release on Friday.
A: Configuration item and asset?
B: An asset has value, and we follow its cost and its licence. A configuration item is something that we must manage to deliver the service, and we follow its links. A server is usually both.
A: How do I learn thirty-four practices?
B: You don't need all of them in depth. Know the purpose of the main ones, word by word. The exam likes the exact purpose with one word changed.
@q
? What is the purpose of change enablement? | To maximise the number of successful changes | To stop all changes that could carry any risk | To repair faults after each release | To move software to the live system | Risks are assessed, changes authorised and a schedule managed.
? A low-risk change is done often and is pre-authorised. What type is it? | Standard | Normal | Emergency | Major | It follows a documented, tested procedure.
? Which practice moves components to the live environment? | Deployment management | Release management | Change enablement | Asset management | Release management makes the features available for use.
? Which practice makes new features available to users? | Release management | Deployment management | Configuration management | Event management | A deployed feature may be released later.
? What is a configuration item? | Any component that must be managed to deliver a service | Any product that a customer has ordered by phone | Any person who works at the service desk | Any document signed by the governing body | Its links with other items are recorded too.
? Which practice looks after licences and the cost of equipment through their life? | IT asset management | Service desk | Problem management | Change enablement | It helps to control cost, risk and value.
? Which practice protects confidentiality, integrity and availability of information? | Information security management | Supplier management | Service level management | Release management | It protects the information that the organisation needs.
? Who should authorise a normal change? | The right change authority for that type | Always the chief executive officer | Always one central board | The user who asked for it | The authority depends on the type and risk of the change.
? A security hole must be closed tonight. Which type of change is this? | Emergency | Standard | Normal | Informational | It is still assessed and authorised, but faster.
? What does the change schedule help to do? | Avoid conflicts and plan resources | Calculate the price of a service | Record the causes of incidents | List the skills of the staff | It also gives information after a change, for incidents.
? Which practice keeps one source of information on all services on offer? | Service catalogue management | Knowledge management | Portfolio management | Relationship management | Views can be made for users, customers and IT.
? Which practice makes sure that suppliers perform as agreed? | Supplier management | Workforce management | Service desk | Capacity management | It also looks for ways to create value with suppliers.
? What is an IT asset? | Any valuable component that can help deliver a product or service | Any fault in a live system that harms users | Any person who pays for a service | Any idea in the improvement register | Assets have a life cycle from planning to disposal.
? Which practice builds and keeps links with stakeholders? | Relationship management | Event management | Deployment management | Asset management | It works at strategic and tactical levels.
? Before a change, a team wants to know which services use a server. Which practice helps? | Service configuration management | Service request management | Financial management | Workforce management | It holds the relationships between components and services.

## e1 | AI and other frameworks | E
New in Version 5: working with AI, and living beside Agile, DevOps and the others.
@notes
- **Why it is here:** AI is part of products, and also of how we manage them.
- **Machine learning** finds patterns in data. **Generative AI** makes new text, images, code. **Agentic AI** plans and takes steps towards a goal with little help.
- **6C model of AI capability:** *creation, curation, clarification, cognition, communication, coordination*.
- **Uses:** sort tickets, suggest solutions, summarise incidents, predict faults, chat with users.
- **Risks:** wrong answers given with confidence, bias, leaks of private data, no explanation, over-trust.
- **AI governance:** clear owner, rules of use, human oversight, risk levels, checks over time. The organisation stays *accountable*.
- **Start with value,** not with the tool. Improve the process first. Keep people in the loop for decisions with high impact.
- **ITIL is guidance, not a standard:** adapt it. A *person* holds an ITIL certificate; a *company* can be certified to **ISO/IEC 20000-1**.
- **Works with:** Agile (small steps), Lean (less waste), DevOps (flow), PRINCE2 and PMP (projects), **COBIT** (governance), **SIAM** (many suppliers), ISO 27001 (security).
- **ITIL 4 to Version 5:** ideas are kept and widened from services to *digital products and services*.
@talk
A: Why does a service course talk about AI?
B: Because it's in the room already. It sorts the tickets, it writes the answers, and it's inside the products we sell.
A: What is the difference between generative and agentic?
B: Generative writes you a recipe. Agentic reads your fridge, orders the missing eggs, and books the oven. It acts.
A: That sounds useful, and dangerous.
B: Both. So you ask, what may it do alone? Resetting a password, fine. Deleting a customer's account, no. A person must decide.
A: Who is guilty if it makes a mistake?
B: The organisation. You can't send a chatbot to court.
A: What are the six Cs?
B: Creation, curation, clarification, cognition, communication, coordination. Make, collect, explain, reason, talk, organise.
A: Our boss wants AI everywhere by the summer.
B: Ask for which outcome. Focus on value, start where you are, optimise before you automate. The old principles are perfect for the new toy.
A: Must I choose between ITIL and Agile?
B: No. ITIL tells you what must be looked after. Agile and DevOps are ways to do it quickly. They're good neighbours.
A: Can my company get an ITIL certificate?
B: People get ITIL certificates. A company goes for ISO 20000.
@q
? Which type of AI plans and takes steps to reach a goal with little help? | Agentic AI | Generative AI | A search index | A rules table | Generative AI makes content but does not act by itself.
? Who is accountable when an AI tool gives a customer wrong advice? | The organisation that uses it | The AI tool itself | The customer who asked | Nobody, as it is automatic | Accountability stays with people and organisations.
? What should come first when AI is considered for a service? | The value it should bring | The name of the chatbot | The most advanced model | The end of all human work | Focus on value applies to AI as well.
? Which standard can an organisation be certified against for service management? | ISO/IEC 20000-1 | ITIL Foundation | COBIT | The Agile Manifesto | ITIL certificates are for people.
? Which is a known risk of generative AI? | Wrong answers that sound sure | Answers that are always too short | A need for printed manuals | A loss of electric power each night | Outputs must be checked before they are relied on.
? Which decision should stay with a person? | Closing a customer's account for good | Sorting tickets by topic | Suggesting a help article to a user | Summarising a long chat | High-impact decisions need human oversight.
? Which is one of the six Cs of AI capability in ITIL? | Curation | Contract | Cost | Compliance | The six are creation, curation, clarification, cognition, communication and coordination.
? How should ITIL be used beside Agile and DevOps? | Together, as they support each other | Never in the same organisation | Only after Agile has been dropped | Only in very small teams | ITIL is guidance that can be adapted.
? A user pastes customer data into a public AI tool. What is the main risk? | A leak of private data | A slower network | A higher printing cost | A shorter answer | Rules of use must say what may be shared, and where.
? What does COBIT mainly deal with? | Governance of information and technology | Design of office furniture | Coding rules for mobile apps | Training for sales teams | It can be combined with ITIL.
? What does "human in the loop" mean? | A person reviews or approves what AI does | A person is copied in all emails | A person writes the AI's program code | A person works in the same room as a server | It is most important where a mistake would be serious.
? What is ITIL? | Guidance that an organisation can adapt | A law that all providers must obey | A software tool for service desks | A standard with a fixed checklist | It is used as far as it helps.
? An AI sorts tickets well in January and badly in August. What was missing? | Checks over time | A larger service desk | A new company logo | A longer password | Models can become worse as conditions change.
? Many suppliers must work as one. Which approach is made for this? | SIAM | Scrum | PESTLE | SWOT | Service integration and management coordinates several suppliers.
? How does Version 5 widen the view of ITIL 4? | It covers digital products and services | It covers hardware repairs only | It drops the guiding principles | It removes continual improvement | The core ideas remain, with a stronger product view and AI.
`;
