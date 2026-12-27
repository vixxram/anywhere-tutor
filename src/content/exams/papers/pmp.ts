// PMP, exam content outline in force from 9 July 2026. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const PMP = `
## a1 | Leading the team | A
Vision, leadership style, conflict and a team that can stand on its own.
@notes
- **The exam** has three domains: People 33%, Process 41%, Business Environment 26%. About 60% of questions use agile or hybrid work. Most ask what to do *next* or *first*.
- **Common vision:** everyone can say why the project exists. Return to it when people disagree.
- **Servant leadership:** remove obstacles, coach, protect the team, share the credit.
- **Styles change with the team:** *directing* for beginners, *coaching*, *supporting*, *delegating* for experts (situational leadership).
- **Tuckman stages:** forming, storming, norming, performing, adjourning.
- **Conflict responses:** *collaborate or problem solve* (best for lasting results), *compromise*, *smooth or accommodate*, *force or direct* (emergency), *withdraw or avoid* (cool down).
- **Handle conflict early, in private, on facts.** Let the people involved try first.
- **Emotional intelligence:** self-awareness, self-control, empathy, social skill.
- **Team charter:** values, ways of working, decision rules, made *by the team*.
- **Motivation:** Herzberg (hygiene factors and motivators), McGregor (X and Y), Maslow.
- **Psychological safety:** people can speak up without fear.
- **RACI:** responsible, accountable (only one), consulted, informed.
@talk
A: What does the PMP exam really want from me on leadership?
B: It wants you to act like a calm adult. When something goes wrong, you find out first, you talk to the people, and only then you escalate.
A: So "tell the sponsor" is often wrong?
B: As a first move, often, yes. If it's inside your authority, deal with it. Escalate when it isn't.
A: Two developers are fighting about the design. What do I do?
B: Bring them together, in private, look at the facts, and solve the real problem. That's collaborating. Forcing a decision is for emergencies.
A: And avoiding?
B: Useful for an hour, when tempers are hot. Not as a way of life.
A: My team is new, and they argue a lot. Have I failed?
B: No. That's storming. It comes after forming, and before norming. Help them agree on how to work, and it will pass.
A: What is a team charter for?
B: So that rules belong to the team. When do we meet? How do we decide? What do we do when someone is late? If they wrote it, they keep it.
A: What about servant leadership? It sounds weak.
B: It takes strength. Your job is to clear the road. If the test server has been down for two days, that is your problem to solve, not something to put in a report.
@q
? Two experts disagree on a design and the work has stopped. What should the project manager do first? | Meet both and look for a solution together | Choose the design of the senior expert | Ask the sponsor to decide the matter | Wait until the next review meeting | Collaborating on the facts gives the most lasting result.
? A new team argues about roles and methods. Which Tuckman stage is this? | Storming | Forming | Norming | Performing | It is a normal stage. The leader helps the team to agree on ways of working.
? A fire alarm fault puts people in danger and the team cannot agree. Which style fits best? | Directing | Collaborating | Compromising | Avoiding | In an emergency a quick decision matters more than agreement.
? What is the main work of a servant leader? | Removing what blocks the team | Assigning each task personally | Approving every technical choice | Reporting faults to the sponsor | The leader supports the team so that it can deliver.
? A team member often comes late to daily meetings. What should the project manager do first? | Talk to the person in private | Report it to the line manager | Mention it in front of the team | Remove the person from the project | Find the cause first. Public criticism harms trust.
? Who should write the team charter? | The team, with the project manager's help | The sponsor, with the finance manager | The project management office alone | The customer, before the work begins | People respect the rules that they helped to make.
? In a RACI chart, how many people should be accountable for one task? | One | Two | As many as needed | None in agile teams | Shared accountability often means that nobody is accountable.
? A very experienced team knows its work well. Which style is usually best? | Delegating | Directing | Forcing | Coaching each step | Situational leadership gives more freedom as skill and commitment grow.
? A quiet member has good ideas but speaks only after meetings. What should the leader build? | Psychological safety | A stricter agenda | A penalty for silence | A longer status report | People share ideas and problems when they feel safe.
? According to Herzberg, what does a fair salary do? | Prevents dissatisfaction | Creates lasting motivation | Replaces recognition | Removes the need for a leader | Pay is a hygiene factor. Achievement and recognition are motivators.
? Members of a remote team see the goal of the project in different ways. What should happen first? | Build a shared vision with the team | Send the schedule to everyone again | Replace the members who disagree | Hold the budget until they agree | A common vision guides later decisions.
? Two managers each give up part of what they want to reach a deal. Which approach is it? | Compromise | Smoothing | Forcing | Withdrawal | Both sides gain something and lose something.
? A tester has been blocked for two days by a missing licence. What should the project manager do? | Get the licence issue solved | Record it for the final report | Ask the tester to find other work | Wait for the tester to escalate | Clearing obstacles quickly is a key duty.
? A manager believes that people dislike work and need close control. Which theory is this? | Theory X | Theory Y | Theory Z | Hygiene theory | McGregor's Theory Y assumes that people can direct themselves.
? A project ends and the team breaks up. Which Tuckman stage is this? | Adjourning | Norming | Performing | Storming | The leader should recognise the work and capture the lessons.

## a2 | Stakeholders, communication and knowledge | A
Who matters, what they expect, and how to keep them with you.
@notes
- **Stakeholder:** anyone who may affect, be affected by, or *feel* affected by the project.
- **Identify early and often.** Use a *stakeholder register* and a *power and interest grid*: manage closely, keep satisfied, keep informed, monitor.
- **Engagement levels:** unaware, resistant, neutral, supportive, leading. Compare *current* with *desired*.
- **Communication channels:** n(n − 1) ÷ 2. Ten people have 45 channels.
- **Methods:** *push* (email), *pull* (shared page), *interactive* (meeting). Use interactive ways for complex or sensitive matters.
- **Communication model:** sender, message, medium, receiver, feedback, noise.
- **Active listening:** repeat back, ask, watch.
- **Expectations:** agree them, write them down, check them, and act when they drift.
- **Agile:** frequent demos, a visible board (*information radiator*), the customer close to the team.
- **Knowledge:** *explicit* (written) and *tacit* (in people's heads). Tacit knowledge moves through pairing, shadowing and stories.
- **Lessons learned:** capture them *all through* the project, not only at the end.
- **Handover:** plan the transfer to operations early.
@talk
A: Why do projects with good plans still fail?
B: Because someone was forgotten. The night-shift nurse who must use the new system. The neighbour who can stop the building works.
A: So I make a list.
B: A living list. New people appear, others lose interest. Put them on the power and interest grid. High power and high interest, manage closely.
A: What if a powerful director is against the project?
B: Don't hide from her. Meet her, and ask what worries her. A person who resists often knows about a real risk.
A: The formula. n times n minus one, over two?
B: Yes. Five people, ten channels. Add one person and it's fifteen. It explains why a big team feels like a noisy market.
A: When should I use email?
B: For simple facts. If it's sensitive or complex, talk. An email about a cancelled contract is a bad idea.
A: A stakeholder says my report never tells her what she needs.
B: Then don't send it twice. Ask what she needs, and change the communication plan.
A: And knowledge. Why does it get its own place?
B: Because the best things are in people's heads. You can't put twenty years of experience in a form. Let the junior sit beside the expert.
A: Lessons learned at the end?
B: During the work. At the end, everyone has forgotten, or left.
@q
? A project has 10 stakeholders who all talk to each other. How many communication channels are there? | 45 | 90 | 20 | 100 | 10 × 9 ÷ 2 = 45.
? A team of 5 grows to 7 people. How many channels are added? | 11 | 2 | 21 | 10 | 7 × 6 ÷ 2 = 21, and 5 × 4 ÷ 2 = 10. The difference is 11.
? A powerful director openly resists the project. What should the project manager do first? | Meet the director to understand the concerns | Ask the sponsor to overrule the director | Keep the director off the mailing list | Wait for the project to show results | Resistance often has a reason that can be dealt with.
? A stakeholder has high power and low interest. What does the grid suggest? | Keep satisfied | Manage closely | Keep informed | Monitor only | Close management is for people with high power and high interest.
? Which method suits a sensitive talk about a delay? | An interactive meeting | An email to all | A page on the shared site | A printed notice | Interactive communication allows questions and shows reactions.
? A customer says that weekly reports do not contain what she needs. What should be done? | Agree what she needs and update the plan | Send the report twice each week | Add every data table to the report | Ask her to read more carefully | Communication should fit the receiver.
? How is tacit knowledge best passed on? | By working side by side | By a longer manual | By an email archive | By a signed form | It is personal know-how that is hard to write down.
? When should lessons learned be captured? | Throughout the project | At closing only | After an audit only | When the sponsor asks | Early lessons can still help the same project.
? Halfway through, a new law brings a government agency into the project. What should be updated first? | The stakeholder register | The project charter | The final report | The payroll records | Stakeholders change, so identification goes on all the time.
? Where would users find a large set of documents whenever they need it? | Pull communication | Push communication | Interactive communication | Nonverbal communication | The receiver fetches the information from a shared place.
? What is an information radiator? | A display that shows progress to everyone | A private report for the sponsor | A device to cool the server room | A monthly newsletter by post | A task board on the wall or screen is a common example.
? A message in a noisy call is misunderstood. What part of the model would have caught it? | Feedback | Encoding | The medium | The sender | Asking the receiver to repeat the point shows if it was understood.
? A stakeholder's current level is "resistant" and the desired level is "supportive". What should be planned? | Actions to close the gap | Removal from the register | A cut in the project scope | A formal complaint | An engagement assessment matrix compares current and desired levels.
? When should the handover to operations be planned? | Early in the project | After the final payment | On the last day of work | Once users complain | Operations people need time, training and a say in the result.
? The customer expects a feature that is not in the agreed scope. What should the project manager do first? | Discuss it and compare it with the agreement | Add the feature to keep the customer happy | Refuse and end the conversation | Tell the team to hide the matter | Expectations must be brought back in line, and a change request may follow.

## a3 | Difficult situations, negotiation and virtual teams | A
Case practice for the people side: performance, culture, bargaining and trust.
@notes
- **Read a case in this order:** what is the real problem, whose authority is it, what is the *first* step?
- **Good first steps:** assess, ask, meet, review the agreement. **Weak first steps:** escalate, replace people, add money, do nothing.
- **Performance problems:** talk in private, find the cause (skill, will, workload, private life), agree a plan, follow up.
- **Feedback:** specific, soon, about behaviour and not character.
- **Virtual teams:** agreed hours, fair meeting times, video where possible, written decisions, attention to loneliness.
- **Cultural differences:** learn, ask, avoid assumptions. Silence may not mean yes.
- **Negotiation:** separate people from the problem; look for *interests*, not positions. **BATNA:** the best alternative if no deal is reached. Aim for win-win.
- **Power:** *expert* and *referent* power last; *legitimate*, *reward* and *coercive* power depend on position.
- **Decisions in groups:** unanimity, majority, plurality, one person. *Fist of five* and *planning poker* are agile ways.
- **Delphi:** experts answer in secret, in rounds, to avoid pressure.
- **Diversity, equity and inclusion** bring better ideas and lower risk.
- **Losing a key person:** plan early by sharing knowledge.
@talk
A: Case questions are long. How do I avoid getting lost?
B: Read the last line first. It tells you what they want: first, next, best. Then look for the real problem in the story.
A: Give me one.
B: "A strong developer's work has become poor in the last month." What do you do?
A: Give him training?
B: Maybe. But first you ask. Perhaps his mother is ill. Perhaps two managers give him work. You can't treat before you diagnose.
A: My team sits in three countries. The meeting is always at midnight for the same person.
B: Then rotate the pain. Fairness is noticed. And write down decisions, so that nobody misses them while asleep.
A: In one country everyone says yes in the meeting, and nothing happens.
B: Perhaps yes means "I heard you". Ask open questions. "How would you do it?" tells you more than "Do you agree?"
A: Negotiation. What is a BATNA?
B: Your plan if you walk away. If you have a good second supplier, you are calm. If you have none, the other side can smell it.
A: Positions and interests?
B: Two people want the last orange. One wants the juice, the other the peel for a cake. The positions clash. The interests don't.
A: And power?
B: People follow a title until five o'clock. They follow someone they respect all day.
@q
? A strong team member's work has suddenly become poor. What should the project manager do first? | Speak with the person in private to learn why | Move the person to an easier task | Send the person on a training course | Ask human resources for a replacement | The cause must be known before a remedy is chosen.
? A team works in three time zones, and one member always joins at midnight. What is the fair step? | Rotate the meeting times | Record it as a personal issue | Leave that member out of meetings | Pay the member to accept it | Sharing the inconvenience shows respect and keeps people engaged.
? In a negotiation, what is a BATNA? | The best option if no agreement is reached | The lowest price that a seller accepts | The final offer made in writing | The first offer made by a buyer | A strong alternative gives confidence and a clear limit.
? Two departments want the same room. One needs quiet and the other needs a projector. What should be explored? | Their interests | Their positions | Their seniority | Their budgets | Interests often fit together even when demands clash.
? Which type of power comes from skill and knowledge? | Expert | Legitimate | Coercive | Reward | People follow because they trust the person's competence.
? Experts give estimates in secret over several rounds. Which technique is it? | Delphi | Brainstorming | Fist of five | Majority vote | Anonymity avoids pressure from strong personalities.
? Members estimate a story by showing cards at the same moment. What is this? | Planning poker | Critical path method | Monte Carlo | Earned value | Showing cards together stops people from copying the first answer.
? In a meeting nobody objects, but two members look unhappy. What should the leader do? | Invite them to share their view | Take silence as agreement | End the meeting early | Ask the sponsor to decide | Silence is not always consent, and cultures differ.
? The only person who knows a key system is about to retire. What should have been done early? | Knowledge sharing with others | A higher bonus for the person | A longer project schedule | A new stakeholder register | Pairing and documentation lower the risk of losing knowledge.
? Which feedback is best? | "The report had three wrong totals. Let's see why." | "You are careless and always have been." | "Some people here do not try hard enough." | "Good job, as usual, more or less." | It is specific and about the work, and it opens a talk.
? Two managers give the same engineer different priorities. What should the project manager do first? | Agree the priorities with both managers | Tell the engineer to work longer hours | Tell the engineer to ignore the other manager | Report both managers to the sponsor | The conflict sits between the managers, not with the engineer.
? A virtual team feels distant and trust is low. Which step helps most? | Regular video contact and shared ways of working | More detailed written reports each day | Software that watches each keyboard | Fewer meetings and more emails | Trust grows from contact, clarity and kept promises.
? The option with the most votes wins, though it has less than half. Which decision rule is this? | Plurality | Majority | Unanimity | Autocratic | Majority needs more than 50%.
? A new member from another culture never speaks first in meetings. What is a good approach? | Ask what way of giving input suits them | Tell them to speak up like the others | Decide that they have nothing to say | Remove them from the meetings | Learning about preferences is better than assuming.
? A supplier's manager becomes angry in a negotiation. What should the project manager do? | Stay calm and return to the shared goal | Answer in the same tone to show strength | Accept all of the terms to end it | Leave the room and cancel the contract | Separate the person from the problem.

## b1 | Choosing the approach, planning and scope | B
Predictive, agile or hybrid, one integrated plan, and what is in or out.
@notes
- **Predictive:** scope known, change costly, delivery at the end. **Agile (adaptive):** scope evolves, early and frequent delivery. **Hybrid:** a mix.
- **Choose by:** how clear the requirements are, how risky, how often value can be delivered, the culture, the rules.
- **Project charter:** authorises the project and the project manager; issued by the *sponsor*.
- **Business case and benefits plan** come before.
- **Project management plan** joins the *scope, schedule and cost baselines* and the subsidiary plans.
- **Scope:** collect requirements → define scope → create the **WBS** → validate → control.
- **WBS** breaks down the *deliverables*. The lowest level is the *work package*. 100% rule: all the work and only the work.
- **Validate scope:** the customer accepts deliverables. **Control quality** comes before it and checks correctness.
- **Scope creep:** uncontrolled growth. **Gold plating:** the team adds extras nobody asked for.
- **Agile scope:** *product backlog*, ordered by the product owner; *user stories*; *acceptance criteria*; *definition of done*; *MVP* (the smallest thing that gives value and learning).
- **MoSCoW:** must, should, could, won't have this time.
- **PMBOK Guide, 8th edition:** 6 principles and 7 performance domains.
@talk
A: How do I choose between predictive and agile?
B: Ask how much you know. Building a bridge, you know a lot, and you can't change the pillars every two weeks. Making a new app, you learn as you go.
A: And hybrid?
B: Most real life. The hospital building is predictive. The patient app inside it is agile.
A: What must I have before I start?
B: The charter. It says the project exists, and that you have authority. The sponsor issues it. Not you, even if you help to write it.
A: Then the WBS. Is it a list of tasks?
B: It's a tree of deliverables. Nouns more than verbs. And the hundred percent rule, everything in, nothing extra.
A: Someone in my team adds a nice animation for free.
B: Gold plating. It costs time, it can break things, and nobody asked for it. Kind, but wrong.
A: And if the customer whispers small requests to the developers?
B: That's how scope creeps. Welcome the idea, and put it through the process. In agile, it goes to the product owner and into the backlog.
A: What is the MVP?
B: The smallest version that gives real value and teaches you something. A plank across the river, before the bridge.
A: Quality control, then scope validation. Which is first?
B: You check it yourself first. Then the customer accepts it.
@q
? Requirements are unclear and users can test new versions every two weeks. Which approach fits best? | Agile | Predictive | Waterfall | Critical chain | Fast feedback helps the team to find out what is needed.
? Who issues the project charter? | The sponsor | The project manager | The product owner | The team | It gives the project manager authority to use resources.
? What is at the lowest level of a WBS? | Work packages | User stories | Milestones | Risk events | They can be estimated, assigned and controlled.
? A developer adds a feature that nobody asked for, as a gift. What is this? | Gold plating | Scope validation | Rolling wave planning | Progressive elaboration | It uses time and adds risk without agreed value.
? The customer keeps asking the team directly for small extras, with no control. What is the result? | Scope creep | Fast tracking | Scope validation | Risk transfer | Changes must go through the agreed process.
? What is an MVP? | The smallest release that gives value and learning | The most valuable person in a project team | The maximum variance allowed in the plan | The final product with all of its features | It helps to test ideas early at low cost.
? Which happens first for a finished deliverable? | Quality control by the team | Acceptance by the customer | Release of the team | Archiving of records | The verified deliverable then goes to scope validation.
? Who orders the items in a product backlog? | The product owner | The scrum master | The sponsor | The developers | The product owner is responsible for the value of the product.
? A construction project has fixed rules and costly changes, but its software part is unclear. Which approach fits? | Hybrid | Purely agile | Purely predictive | No planning | Each part uses the method that suits it.
? What does the 100% rule of a WBS mean? | It holds all of the work and only that work | All tasks must be finished on time | Every member works full time on it | The budget must be fully used | Nothing is missing and nothing extra is included.
? What tells an agile team that a story is really finished? | The definition of done | The burndown chart | The project charter | The team calendar | It is a shared checklist for quality and completeness.
? In MoSCoW, what does the "W" stand for? | Won't have this time | Would be nice always | Work in progress | Wait for approval | It makes clear what is left out of this release.
? A project manager is named, but functional managers refuse to lend staff. What document gives the authority? | The project charter | The risk register | The WBS dictionary | The lessons register | It formally authorises the project and its manager.
? Which three baselines are part of the project management plan? | Scope, schedule and cost | Quality, risk and staff | Charter, scope and risk | Time, team and vendor | Performance is measured against them.
? A team plans the next month in detail and later months only roughly. What is this called? | Rolling wave planning | Gold plating | Crashing | Scope creep | Detail is added as more is known.

## b2 | Schedule | B
The critical path, float, ways to go faster, and agile timing.
@notes
- **Steps:** define activities → sequence → estimate durations → develop the schedule → control.
- **Dependencies:** *finish-to-start* (most common), start-to-start, finish-to-finish, start-to-finish. *Mandatory*, *discretionary*, *external*, *internal*. *Lead* overlaps, *lag* waits.
- **Critical path:** the *longest* path and so the *shortest* time to finish. Its total float is usually zero.
- **Total float** = late start − early start. **Free float:** delay that does not move the next activity.
- **Estimates:** *analogous* (from a past project), *parametric* (rate × quantity), *bottom-up*, *three-point*. **PERT** = (O + 4M + P) ÷ 6. **Triangular** = (O + M + P) ÷ 3.
- **Crashing:** add resources, costs more. **Fast tracking:** do work in parallel, more risk.
- **Resource levelling** may move the end date. **Resource smoothing** stays within float.
- **Agile:** *iterations* (timeboxes), *velocity* (points per iteration), *release planning*, *burndown* and *burnup* charts.
- **Kanban:** limit *work in progress*, manage *flow*. **Lead time:** request to delivery. **Cycle time:** start to delivery.
- **Little's Law:** average lead time = work in progress ÷ throughput.
@talk
A: Why is the longest path the shortest time?
B: Imagine two friends cooking. One makes a salad in ten minutes, the other a roast in ninety. Dinner is ready in ninety. The roast is the critical path.
A: So if the salad is late?
B: It has float. Eighty minutes of it. Nobody notices. But if the roast is late by five, dinner is late by five.
A: The boss wants it two weeks earlier. What do I do?
B: First, look at the critical path. Shortening anything else changes nothing. Then you have two tools. Crashing means more people and more money. Fast tracking means overlapping the work, and more risk.
A: PERT formula?
B: Optimistic, plus four times most likely, plus pessimistic, all over six. If it's four, six and fourteen days, that's forty-two over six. Seven days.
A: And in agile, do we still make dates?
B: Yes, with evidence. The team finishes about thirty points per sprint. A hundred and fifty points are left. Five sprints.
A: What if the manager wants to compare the velocity of two teams?
B: Politely, no. Velocity is each team's own ruler. Two rulers, two sizes.
A: And Kanban?
B: Stop starting, start finishing. Put a limit on the work in progress, and things flow.
@q
? What does the critical path show? | The shortest time to finish the project | The cheapest way to do the work | The tasks with the highest risk | The tasks with the most staff | It is the longest path through the network.
? Paths take 12, 15 and 9 days. How long is the critical path? | 15 days | 12 days | 9 days | 36 days | The longest path sets the project's duration.
? Estimates are 4 days optimistic, 6 most likely, 14 pessimistic. What is the PERT estimate? | 7 days | 8 days | 6 days | 9 days | (4 + 4 × 6 + 14) ÷ 6 = 42 ÷ 6 = 7.
? An activity can start on day 5 at the earliest and day 9 at the latest. What is its total float? | 4 days | 14 days | 5 days | 9 days | Late start minus early start: 9 − 5 = 4.
? A manager adds two workers to a critical task to finish sooner. What is this? | Crashing | Fast tracking | Levelling | Smoothing | It usually raises the cost.
? A team begins to write the manual before the design is finished. What is this? | Fast tracking | Crashing | Resource levelling | Lag | Doing work in parallel saves time but may cause rework.
? A team completes about 30 points per sprint and 150 points remain. How many sprints are needed? | 5 | 30 | 4 | 6 | 150 ÷ 30 = 5.
? Painting a wall can start only 2 days after plastering, so that it dries. What are the 2 days? | Lag | Lead | Float | Slack | Lag is a planned wait between two activities.
? Which chart shows the work left in an iteration day by day? | Burndown chart | Gantt chart | Pareto chart | Control chart | The line should fall towards zero.
? What does Kanban limit? | Work in progress | The team's working hours | The size of the budget | The number of users | Less work in progress means faster flow and visible bottlenecks.
? A team has 12 items in progress and finishes 4 a week. What is the average lead time? | 3 weeks | 48 weeks | 4 weeks | 8 weeks | Little's Law: 12 ÷ 4 = 3 weeks.
? Painting costs 2 hours a room and there are 20 rooms, so 40 hours are planned. Which estimate is this? | Parametric | Analogous | Three-point | Expert guess | A known rate is multiplied by a quantity.
? A task with 3 days of float is 2 days late. What is the effect on the end date? | None | 2 days late | 1 day late | 3 days late | The delay is smaller than the float.
? Which statement on velocity is right? | It is a planning aid for one team | It should be the same for all teams | It measures the value of the product | It is a way to rank developers | Teams size their stories differently, so comparison misleads.
? What must a project manager look at first to shorten a schedule? | Activities on the critical path | The activities with the most float | The cheapest activities of all | The activities that come last | Shortening other tasks does not change the end date.

## b3 | Finance and earned value | B
Budgets, reserves, and the few numbers that tell the truth.
@notes
- **Cost baseline** = work package costs + *contingency reserve* (known risks). **Project budget** = baseline + *management reserve* (unknown risks).
- **PV:** value of the work planned. **EV:** value of the work done (% complete × budget). **AC:** what was spent. **BAC:** total budget.
- **CV = EV − AC. SV = EV − PV.** Negative is bad.
- **CPI = EV ÷ AC. SPI = EV ÷ PV.** Below 1 is bad.
- **EAC = BAC ÷ CPI** (if the same trend goes on). Or *AC + (BAC − EV)* if the problem was a one-off.
- **ETC = EAC − AC. VAC = BAC − EAC.**
- **TCPI = (BAC − EV) ÷ (BAC − AC):** the efficiency needed to finish on budget.
- **Choosing projects:** higher *NPV*, higher *IRR*, *benefit-cost ratio* above 1, shorter *payback*. *Opportunity cost:* the value of the option you give up. *Sunk cost:* ignore it.
- **Costs:** fixed, variable, direct, indirect. *Life cycle cost* includes operation.
- **Agile money:** fund the team for a time, deliver the most valuable items first, forecast from velocity.
- **Rough order of magnitude:** −25% to +75%. **Definitive:** −5% to +10%.
@talk
A: Earned value frightens me. All those letters.
B: Three questions. What did I plan to do by today? That's PV. What have I really done? EV. What did I pay? AC. The rest is arithmetic.
A: Give me an example.
B: You plan to paint ten rooms for a thousand dollars. By today you should have five done. You've done four, and spent five hundred.
A: So PV is five hundred, EV is four hundred, and AC is five hundred.
B: Perfect. CPI is four hundred over five hundred, so 0.8. You get eighty cents of work for each dollar. SPI is also 0.8. Late and over budget.
A: What will the whole job cost?
B: If nothing changes, a thousand divided by 0.8. That's twelve hundred and fifty.
A: How do I remember which way round it goes?
B: EV always comes first. EV minus, or EV over. Below one, or below zero, is bad news.
A: Contingency and management reserve?
B: Contingency is for the risks you know about, and it's inside your baseline. Management reserve is for surprises, and you need approval to touch it.
A: We've already spent two million, so we must continue?
B: No. That money is gone. It's a sunk cost. Ask only if the future is worth the future cost.
@q
? EV is $400 and AC is $500. What is the CPI? | 0.80 | 1.25 | 0.90 | −100 | 400 ÷ 500 = 0.8, so the work costs more than planned.
? EV is $90,000 and PV is $100,000. What does it show? | The project is behind schedule | The project is over budget | The project is ahead of plan | The project is under budget | SPI = 0.9, which is below 1.
? BAC is $200,000 and CPI is 0.8. If the trend continues, what is the EAC? | $250,000 | $160,000 | $200,000 | $240,000 | 200,000 ÷ 0.8 = 250,000.
? A $50,000 project is 40% complete. What is the earned value? | $20,000 | $50,000 | $30,000 | $12,500 | 40% × 50,000 = 20,000, whatever was spent.
? EV is $60,000 and AC is $55,000. What is the cost variance? | +$5,000 | −$5,000 | +$115,000 | $0 | EV − AC = 5,000. A positive figure means under budget.
? What does the cost baseline include? | Contingency reserve | Management reserve | The sponsor's profit | Sunk costs of other projects | Management reserve sits outside the baseline.
? Which reserve covers risks that were not foreseen? | Management reserve | Contingency reserve | Free float | Bid reserve | Contingency covers known risks.
? A project has already cost $2 million and future costs exceed future benefits. What should guide the decision? | Future costs and benefits only | The $2 million already spent | The size of the original budget | The feelings of the team | Past spending is a sunk cost.
? Project X has an NPV of $80,000 and Y of $50,000. You pick X. What is the opportunity cost? | $50,000 | $30,000 | $80,000 | $130,000 | It is the value of the best option given up.
? BAC is $100,000, EV $40,000 and AC $50,000. What is the TCPI to finish on budget? | 1.20 | 0.80 | 0.83 | 1.25 | (100 − 40) ÷ (100 − 50) = 60 ÷ 50 = 1.2.
? BAC is $100,000, EV is $40,000, AC is $50,000. The overspend was a one-off. What is the EAC? | $110,000 | $125,000 | $100,000 | $150,000 | AC + (BAC − EV) = 50,000 + 60,000 = 110,000.
? SPI is 1.1 and CPI is 0.9. How is the project doing? | Ahead of schedule and over budget | Behind schedule and under budget | Ahead of schedule and under budget | Behind schedule and over budget | Above 1 is good, and below 1 is bad.
? Which project would normally be chosen? | The one with the higher NPV | The one with the longer payback | The one with the lower IRR | The one with a ratio below 1 | NPV shows the value created in today's money.
? An agile team has money for only half of the backlog. What should it do? | Deliver the most valuable items first | Start all of the items at once | Do the easiest items first | Wait until all money is there | Ordering by value protects the benefit if money runs out.
? What range does a rough order of magnitude estimate usually have? | −25% to +75% | −5% to +10% | −1% to +1% | −90% to +90% | It is used at the start, when little is known.

## b4 | Quality, resources and procurement | B
Doing it right, with the right people, and buying the rest.
@notes
- **Quality** means meeting requirements. **Grade** is the class of features. Low grade may be fine; low quality never is.
- **Prevention beats inspection.** *Cost of quality*: conformance (prevention, appraisal) and nonconformance (internal and external failure).
- **Manage quality** (are we using the right process?) and **control quality** (is the product right?).
- **Tools:** *Pareto chart* (80/20), *cause-and-effect diagram* (Ishikawa, five whys), *control chart* (seven in a row on one side means out of control), scatter diagram, histogram, checklist.
- **Agile quality:** definition of done, test-driven work, pair work, *retrospective*, technical debt kept low.
- **Resources:** people, equipment, materials. *Resource histogram.* Negotiate with functional managers. Train and recognise.
- **Make-or-buy analysis** comes before buying.
- **Contracts:** *fixed price* (seller carries the cost risk), *cost reimbursable* (buyer carries it), *time and material* (mixed, small or urgent work).
- **Documents:** RFI (information), RFQ (price), RFP (solution). **Bidder conference:** same information for all sellers.
- **Point of total assumption, incentive fees:** share the risk and the reward.
- **Dispute:** negotiate first; then mediation or arbitration; court last.
- **Close** each contract: accept the work, pay, keep records.
@talk
A: Quality and grade. Is a cheap phone low quality?
B: Not if it does everything it promises. It is low grade. A golden phone that dies every hour is high grade and low quality.
A: The exam likes prevention.
B: Because fixing a fault in the customer's hands costs far more than avoiding it. Pay for training now, or for apologies later.
A: I have forty types of defect. Where do I begin?
B: Draw a Pareto chart. A few causes make most of the trouble. Then take the biggest bar, and ask why, five times.
A: The control chart shows seven points in a row above the mean, all inside the limits.
B: Still a warning. Nature is not that tidy. Find out what changed.
A: Now contracts. Who suffers if costs go up?
B: With a fixed price, the seller. With cost plus, the buyer. So if I know precisely what I want, I ask for a fixed price. If nobody knows yet, no sensible seller will accept one.
A: And time and material?
B: Like calling a plumber. Good for small or urgent jobs. Put a ceiling on it.
A: One bidder phones me with a private question.
B: Then every bidder gets the question and the answer. Fair play.
A: And if we end up in a quarrel with the seller?
B: Negotiate. It's faster and cheaper than any court.
@q
? A simple, cheap tool meets all its requirements. How would you describe it? | Low grade, good quality | High grade, low quality | Low grade, low quality | High grade, good quality | Quality is about meeting requirements. Grade is about the class of features.
? Under which contract does the seller carry most of the cost risk? | Firm fixed price | Cost plus fixed fee | Time and material | Cost plus percentage | The price does not change if costs rise.
? The scope of a research job is unclear. Which contract would a seller accept most easily? | Cost reimbursable | Firm fixed price | Fixed price with penalty | Lump sum with no change | The buyer pays the real costs, so the seller is not exposed to unknown work.
? Which chart shows the few causes behind most defects? | Pareto chart | Gantt chart | Burnup chart | Scatter diagram | It ranks causes from the largest to the smallest.
? Eight points in a row are above the mean but inside the limits. What does it mean? | The process may be out of control | The process is working perfectly | The limits must be made wider | The sample was much too small | The rule of seven says that such a run is not random.
? One bidder asks a question about the tender. What should the buyer do? | Send the question and answer to all bidders | Answer that bidder in private | Ignore the question until the contract | Remove that bidder from the list | All sellers must have the same information.
? What should come before a decision to hire a supplier? | Make-or-buy analysis | Contract closure | A bidder conference | An audit of the seller | It compares doing the work inside with buying it.
? Money spent on training to avoid defects is: | a cost of conformance | an external failure cost | an internal failure cost | a sunk cost of the seller | Prevention and appraisal are costs of conformance.
? A customer returns a faulty product. What type of cost is this? | External failure | Internal failure | Appraisal | Prevention | It is found after delivery and also harms reputation.
? A buyer wants only a price for 50 standard laptops. Which document fits? | RFQ | RFP | RFI | WBS | A request for quotation is used when the item is clear.
? At the end of each sprint the team discusses how to work better. What is this meeting? | Retrospective | Sprint review | Daily scrum | Backlog refinement | The review looks at the product. The retrospective looks at the way of working.
? A functional manager will not release a needed engineer. What should the project manager do first? | Negotiate with the functional manager | Hire a new engineer at once | Drop the work from the scope | Escalate to the chief executive | Negotiation is the normal first step for shared resources.
? Buyer and seller disagree on a change. Which step is best first? | Negotiation | Litigation | Arbitration | Termination | Direct settlement is quicker and cheaper.
? Which tool helps to find the root cause of a problem? | Cause-and-effect diagram | Control chart limits | Resource histogram | Burndown chart | The fishbone groups possible causes.
? What does an agile team risk if it always skips tests to go faster? | Technical debt | Free float | Gold plating | Contingency | Shortcuts come back later as extra work and defects.

## b5 | Tracking, value and closing | B
Know where you stand, deliver value often, and finish properly.
@notes
- **Status** needs facts: work done, value delivered, cost, risks, issues. Show it on a dashboard.
- **Work performance data → information → reports.** Raw facts, then compared with the plan, then ready for decisions.
- **Value-based delivery:** release early and often, measure if users really benefit.
- **Outputs, outcomes, benefits:** a new system, faster service, happier customers and lower cost.
- **Scrum events:** sprint planning, daily scrum, sprint review, sprint retrospective. **Roles:** product owner, scrum master, developers. **Artifacts:** product backlog, sprint backlog, increment.
- **Forecast** and compare with *tolerances*. Act early.
- **Metrics can mislead.** Choose a few that lead to action.
- **AI tools** can summarise, forecast and draft. A person checks the result and protects confidential data.
- **Closing a project or phase:** confirm acceptance, hand over, close contracts, settle finances, store records, share lessons, release the team, celebrate.
- **A cancelled project is closed too:** record why, and what was finished.
- **Benefits** may appear after closing, so agree who will measure them.
@talk
A: My report is green every week, and then suddenly red. What happened?
B: We call it a watermelon. Green outside, red inside. People were afraid to tell the truth, or measured the wrong thing.
A: How do I avoid it?
B: Look at working results, not at percentages. "The payment page works and ten users tried it" is worth more than "eighty percent done".
A: The daily scrum. Is it a status meeting for me?
B: No. It's for the developers, fifteen minutes, to plan their day. If they are all looking at you, something is wrong.
A: And the sprint review?
B: Show the product to real users, and listen. It isn't a slide show.
A: What is the difference between output and outcome?
B: An output is the new booking system. The outcome is that patients wait ten minutes and not an hour. Nobody buys a system for its own sake.
A: Can I let AI write my status report?
B: Let it draft. You check the facts, and you never feed it private data that it shouldn't have.
A: The sponsor cancels the project today. Do I just go home?
B: No. You close it. Hand over what is finished, settle the contracts, write down why, thank the people.
A: And the benefits?
B: They may come months later. Decide now who will look for them.
@q
? What comes first in closing a project? | Confirming that the deliverables were accepted | Releasing all of the team members | Celebrating with the stakeholders | Sending the archive to storage | Without formal acceptance the project cannot be closed.
? A project is cancelled halfway. What should the project manager do? | Carry out the closing process | Stop at once and send everyone home | Finish the work without telling anyone | Delete the records of the project | Record the reasons, hand over finished work and close contracts.
? For whom is the daily scrum? | The developers | The sponsor | The customer | The steering committee | It helps them to plan the next day of work.
? At which event does the team show the increment and get feedback? | Sprint review | Sprint retrospective | Daily scrum | Sprint planning | Stakeholders look at the product and discuss what to do next.
? A clinic's new booking system cuts waiting time by half. What is the shorter waiting time? | An outcome | An output | An input | A baseline | The system is the output. The change it brings is the outcome.
? What turns work performance data into information? | Comparing it with the plan | Storing it in an archive | Sending it to the sponsor | Printing it for the team | Raw facts become useful when they are analysed in context.
? A report has been green for weeks, but nothing works yet. What should the project manager do? | Look at real results with the team | Keep the green status for morale | Change the colour scale of the report | Wait for the customer to notice | Honest facts allow early action.
? Who is responsible for the scrum process and coaching the team in it? | The scrum master | The product owner | The sponsor | The functional manager | The scrum master is a servant leader for the team.
? A manager wants AI to write the weekly report. What is the right way? | Use it for a draft and check every fact | Send its output without reading it | Give it all of the confidential files | Ban it, since AI is never allowed | People remain responsible for the content and for data protection.
? Benefits will appear a year after the project ends. What should be agreed before closing? | Who will measure the benefits | That the project stays open for a year | That benefits will not be measured | That the team waits without work | An owner in the business should follow the benefits.
? Why deliver in small releases? | Users get value and give feedback sooner | The team can avoid any testing | The budget no longer matters | The scope can never change | It also lowers the risk of building the wrong thing.
? Final payment is due, but the seller has not delivered one item. What should happen? | Settle the open item before closing the contract | Pay in full and close the contract | Close the project and forget the item | Ask the team to make the item for free | Procurements must be complete, or terms agreed, before closure.
? Which measure best shows value to customers? | Customers complete a task in less time | The team wrote many lines of code | The team held all of its meetings | The report was sent every Friday | Activity is not value. Look at what changed for the user.
? A forecast shows a cost overrun beyond the agreed tolerance. What should the project manager do? | Analyse options and inform the sponsor | Say nothing until the project ends | Move the cost to another project | Remove the forecast from the report | When limits are exceeded, those with authority must decide.
? Who may cancel a sprint when its goal is no longer useful? | The product owner | The scrum master | A developer | The customer's lawyer | The product owner decides on the value of the work.

## c1 | Governance, compliance and change control | C
Who may decide, which rules apply, and how a change is handled.
@notes
- **Governance:** the framework for decisions: roles, limits of authority, phase gates, escalation paths.
- **PMO types:** *supportive* (low control), *controlling* (moderate), *directive* (high).
- **Portfolio, programme, project:** chosen for strategy; related projects managed together; one unique result.
- **Compliance:** laws, safety, environment, privacy, contracts. Find the rules early, include them in the requirements, check them, and keep evidence.
- **Change control in predictive work:** a request → *analyse the impact* → decision by the *change control board* or whoever has authority → *update the plan* → tell people → carry out → check.
- **Nothing outside the baseline is done without approval.**
- **In agile:** changes to scope are welcome, through the *product owner and the backlog*. Do not disturb the sprint goal.
- **Configuration management:** control of versions of documents and products.
- **Issue:** a problem *now*. **Risk:** something that *may* happen. **Issue log:** owner, date, action.
- **Impediment:** something that blocks the team; the leader clears it.
- **Escalate** when the matter is above your authority, with facts and options.
- **PMI Code of Ethics:** responsibility, respect, fairness, honesty.
@talk
A: A customer calls. "Just move this wall by one metre." What do I do?
B: Say, "Let me check what that means." Then work out the effect on cost, time, quality and risk. After that, it goes to whoever can approve it.
A: Not straight to the board?
B: A board can't decide with no facts. Impact first, then the request, then the decision, then the plan, then the work.
A: And in an agile project?
B: Thank them and send it to the product owner. It goes into the backlog and gets its place by value. The current sprint goes on.
A: Issue or risk?
B: If it is raining, it's an issue. If clouds are coming, it's a risk.
A: Compliance sounds like paperwork.
B: Until the inspector closes the site. Find the rules at the start and treat them as requirements. They're much cheaper that way.
A: When do I escalate?
B: When you've done what you can, and the next step isn't yours to take. Bring facts and two options, not just a sad face.
A: A supplier offers me a nice watch after a tender.
B: Say no, and report it. Responsibility, respect, fairness, honesty. The exam will test it, and so will life.
A: What if a colleague asks me to hide a safety result?
B: Then you have only one answer.
@q
? A customer asks for a change in a predictive project. What should the project manager do first? | Analyse its impact | Carry it out at once | Send it to the board without facts | Refuse because the plan is fixed | Decision makers need to know the effect on cost, time, quality and risk.
? The change control board approves a change. What comes next? | Update the plan and tell those concerned | Ask the board to vote a second time | Finish the project and then update the plan | Tell the team to start before any update | The work then follows the updated plan.
? In an agile project a stakeholder has a new idea in mid-sprint. What is the usual way? | Take it to the product owner for the backlog | Add it to the current sprint at once | Send it to a change control board | Reject it until the next project | The backlog is reordered by value, and the sprint goal is protected.
? A key machine has broken down today. What is it? | An issue | A risk | An assumption | A constraint | It has already happened, so it goes in the issue log.
? A PMO offers templates and advice but has little control. What type is it? | Supportive | Controlling | Directive | Strategic | A directive PMO runs the projects itself.
? When should compliance needs be identified? | At the start, as part of requirements | At the end, before the audit | Only when an inspector comes | After the first complaint | Late discovery is costly and may stop the project.
? What is a group of related projects managed together for greater benefit? | A programme | A portfolio | A phase | A backlog | A portfolio is a set of work chosen to meet strategy, related or not.
? A supplier offers the project manager a costly gift after a tender. What is the right response? | Decline and report it | Accept and share it with the team | Accept after the contract is signed | Decline and say nothing more | Fairness and honesty require open handling of such offers.
? A team works from an old version of a drawing. Which process failed? | Configuration management | Scope validation | Risk transfer | Resource levelling | It controls versions so that everyone uses the right one.
? A problem is beyond the project manager's authority. What should be done? | Escalate it with facts and options | Solve it without telling anyone | Leave it for the closing report | Ask the team to vote on it | Governance sets the path for escalation.
? A team member made an unapproved change that works well. What should happen? | Assess it and use the change process | Keep it, since it works well | Remove the person from the team | Hide it to avoid any trouble | All changes must be recorded and evaluated, even good ones.
? What are the four values in PMI's code of ethics? | Responsibility, respect, fairness, honesty | Speed, cost, scope, quality | Trust, profit, safety, growth | Loyalty, courage, order, skill | They guide all PMI members and certificate holders.
? What is decided at a phase gate? | Whether to continue, change or stop | Who will be invited to a meeting | How to write the user stories | Which chart to draw next | Governance uses gates to check that the project is still worth doing.
? A manager asks you to leave a failed safety test out of the report. What do you do? | Report the result honestly | Leave it out this time only | Report it after the project ends | Ask a colleague to sign instead | Honesty and safety come before the image of the project.
? Which item belongs in an issue log? | The owner and the due date | The chance that it will happen | The project's net present value | The list of all stakeholders | Probability belongs in the risk register.

## c2 | Risk, change in the organisation and the outside world | C
Threats, opportunities, people who must change, and a moving environment.
@notes
- **Risk:** an uncertain event with a *negative or positive* effect.
- **Process:** plan → identify → *qualitative* analysis (probability × impact) → *quantitative* analysis → responses → carry out → monitor.
- **Threats:** avoid, transfer, mitigate, accept, escalate. **Opportunities:** exploit, share, enhance, accept, escalate.
- **Residual risk:** what remains after a response. **Secondary risk:** a new one caused by the response.
- **EMV = probability × impact.** Add the branches in a *decision tree*. *Monte Carlo* runs many simulations.
- **Risk owner:** one named person. **Trigger:** the warning sign. **Workaround:** an unplanned answer to a surprise.
- **Agile** lowers risk with short cycles, spikes (small experiments) and early feedback.
- **Continuous improvement:** plan, do, check, act; retrospectives; small steps.
- **Organisational change:** people must adopt the result. *ADKAR*: awareness, desire, knowledge, ability, reinforcement. *Kotter*: urgency, coalition, vision, and so on.
- **External environment:** *PESTLE*: political, economic, social, technological, legal, environmental. Review it often, and adapt scope or backlog.
- **Sustainability:** think of the effect on people, planet and profit in decisions.
@talk
A: Can a risk be good?
B: In project language, yes. A chance that the new tax credit arrives early is an opportunity. You can plan for good luck too.
A: What do I do with a threat?
B: Avoid it, transfer it, mitigate it, or accept it. If it's above your level, escalate it.
A: Insurance is...
B: Transfer. A second supplier is mitigation. Dropping the dangerous part of the work is avoidance.
A: And the opposite, for opportunities?
B: Exploit, share, enhance. The mirror image.
A: Expected monetary value. One example?
B: A thirty percent chance of losing ten thousand. That's minus three thousand. You add these up to compare choices, or to size your reserve.
A: The system is live, on time, on budget. Nobody uses it.
B: Then the project didn't succeed. People went to a training course, but nobody explained why the old way had to end. Think of ADKAR. Awareness and desire come before knowledge.
A: How do I watch the outside world without going mad?
B: Put it on the agenda. Once a month, ask what has changed. A law, a price, a competitor, a cyclone season.
A: And if something has changed?
B: Look at the effect on the value of the project. Then adjust the backlog, or raise a change request. Don't pretend that the world stood still.
@q
? A project buys insurance against cyclone damage. Which response is this? | Transfer | Avoid | Mitigate | Accept | The financial effect moves to the insurer.
? There is a 30% chance of a $10,000 loss. What is the expected monetary value? | −$3,000 | −$10,000 | −$7,000 | +$3,000 | 0.3 × −10,000 = −3,000.
? Option A: 60% chance of +$50,000 and 40% chance of −$20,000. What is its EMV? | $22,000 | $30,000 | $38,000 | $15,000 | 30,000 − 8,000 = 22,000.
? A company assigns its best people to make sure that an opportunity happens. Which response is it? | Exploit | Enhance | Share | Accept | Exploiting removes the uncertainty. Enhancing only raises the chance.
? A response to one risk creates a new risk. What is the new one called? | Secondary risk | Residual risk | Accepted risk | Primary risk | Residual risk is what is left of the first one.
? A risk happens that nobody had foreseen. What is the immediate, unplanned answer called? | A workaround | A contingency plan | A trigger | A baseline | Contingency plans are made in advance for known risks.
? Who should watch a risk and carry out its response? | The named risk owner | The whole team together | The sponsor in all cases | The external auditor | One clear owner makes sure that action is taken.
? A new system is delivered on time, but staff keep using the old one. What was neglected? | Organisational change management | Earned value analysis | Configuration management | Resource levelling | People need awareness, desire, knowledge, ability and reinforcement.
? What comes first in the ADKAR model? | Awareness | Desire | Knowledge | Ability | People must know why the change is needed before they want it.
? A new import tax will raise the cost of materials. What should the project manager do first? | Assess the effect on the project | Buy all the materials at once | Stop the project until further notice | Ignore it, as it is external | External changes must be analysed before any action.
? Which analysis ranks risks quickly by probability and impact? | Qualitative | Quantitative | Monte Carlo | Decision tree | Numbers in money or days come later, for the most important risks.
? What does a Monte Carlo simulation give? | A range of results and their probability | One exact date for the end of the project | A list of all of the stakeholders | A ranking of suppliers by price | It runs the model many times with random values.
? An agile team is unsure if a new technology will work. What is a good step? | Run a short spike | Plan a full year of work | Transfer the whole project | Accept it and hope | A spike is a small experiment that lowers uncertainty.
? Which letter in PESTLE covers a new privacy act? | L for legal | E for economic | S for social | T for technological | The model helps the team to scan the outside world.
? A small risk has a low impact and a costly response. What is the sensible choice? | Accept it and keep watching | Avoid it by ending the project | Transfer it at any price | Escalate it to the board | A response should cost less than the risk it treats.
`;
