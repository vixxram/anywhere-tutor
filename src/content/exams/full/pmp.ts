// PMP (2026 outline): the lessons that complete the syllabus. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const PMP_FULL = `
## a4 | A common vision and shared ownership | A
Get everybody to describe the same finish line.
@notes
- **Vision:** one short picture of the result and why it matters. Links the project with strategy. Test: ask five people; do you get one answer?
- **Tools:** *project charter*, vision statement, *elevator pitch*, product box, *working agreement*, kick-off.
- **Keep it alive:** repeat it in planning and reviews; check decisions against it; correct drift early.
- **Break down silos:** shared goals, cross-functional teams, open boards.
- **Root of misunderstandings:** ask *why* and listen before you answer.
- **Roles:** *RACI* (one accountable person per task); *product owner* (value and backlog order), *Scrum master* (coach, removes blocks), *sponsor* (money, support, escalations), project manager (whole result).
- **Empowerment:** let the team decide how; agree limits of authority; *delegate* with trust.
- **Decision methods:** unanimity, majority, plurality, *fist of five*, dot voting, *consent*.
- **Emotional intelligence:** self-awareness, self-regulation, motivation, empathy, social skill.
- **Leadership styles:** *servant*, transformational, transactional, situational, laissez-faire. New team: more direction. Mature team: more delegation.
- **Motivation:** *Maslow, Herzberg* (pay and conditions only avoid dissatisfaction), *McGregor X and Y*, *Vroom* (expectancy), *Pink* (autonomy, mastery, purpose).
@talk
A: I asked my team what our project is for. I got seven answers.
B: Then you've got seven projects, and one budget.
A: What do I do?
B: Bring them together, and write one sentence. "By June, a nurse can find a patient's file in ten seconds." Now everybody can say if today's work helps.
A: That's a lot better than "implementation of a digital solution".
B: Nobody jumps out of bed for a digital solution.
A: Then I repeat it at each meeting?
B: In different ways. When somebody asks for a new feature, you ask, "Does it help the nurse?" The vision does the arguing for you.
A: Who owns what? We've got two people responsible for testing.
B: Two people responsible may be fine. Two accountable is a disaster. One neck, one task.
A: Should I tell a new team what to do, or let them decide?
B: Look at them. If they're new to the job, give direction. If they're experts, give them the goal, and get out of the way. The style follows the people.
A: And how to motivate them? More money?
B: Unfair pay makes people leave. Good pay alone doesn't make them shine. What does is some freedom, getting better at something, and a reason.
@q
? Team members describe the goal of the project in different ways. What should the project manager do first? | Hold a session to agree a shared vision | Send the schedule to everyone again | Ask the sponsor to choose one version | Replace the members who disagree | Alignment comes before more planning.
? How many people should be accountable for one task in a RACI chart? | One | Two | As many as do the work | None, if the team is agile | Several may be responsible.
? A very experienced team needs little help. Which style fits best? | Delegating | Close directing | Detailed coaching on each step | Transactional control | Situational leadership follows the team's maturity.
? By Herzberg's theory, what does fair pay mainly do? | Avoids dissatisfaction | Creates lasting motivation | Gives a sense of purpose | Builds mastery | Pay is a hygiene factor.
? Who sets the order of the product backlog? | The product owner | The Scrum master | The sponsor's assistant | The oldest developer | The order reflects value.
? What does a servant leader do first when the team is blocked? | Helps to remove the obstacle | Reports the team to HR | Takes over the technical work | Extends the working day | The leader serves the team's progress.
? A stakeholder asks for a feature that does not help the project's purpose. What is the best guide for the answer? | The agreed vision and goals | The mood of the team that week | The size of the stakeholder's office | The number of features so far | Decisions should be tested against the vision.
? What is the benefit of a working agreement? | The team sets its own rules of behaviour | It fixes the price with the supplier | It lists the project's risks | It replaces the project charter | People keep rules that they made.
? What does "fist of five" measure? | How strongly people support a decision | How many hours a task needs | How many defects are open | How many people are in the team | Low scores start a discussion.
? Which part of emotional intelligence is the skill to feel what others feel? | Empathy | Self-regulation | Motivation | Self-awareness | It helps in conflicts and feedback.
? A manager believes that people dislike work and need control. Which theory describes this view? | Theory X | Theory Y | Expectancy theory | Theory of needs | Theory Y sees people as willing and able.
? Departments work alone and hand over late. What would help most? | A cross-functional team with a shared goal | Separate targets for each department | Fewer meetings between them | A longer contract | Silos break when success is common.

## a5 | Conflict, coaching and team performance | A
Friction, feedback, and the five stages of a team.
@notes
- **Sources of conflict:** schedules, priorities, resources, technical opinions, personality. Often it is healthy.
- **Five answers (Thomas-Kilmann):** *collaborate / problem-solve* (win-win, usually best), *compromise* (each gives), *smooth / accommodate* (stress agreement), *force* (win-lose; emergencies), *withdraw / avoid* (cool down, small issue).
- **Steps:** talk early, in *private*, directly; facts not persons; common goal; then escalate only if needed.
- **Speed Leas levels:** problem, disagreement, contest, crusade, world war.
- **Tuckman:** *forming, storming, norming, performing, adjourning*. New people can send a team back.
- **Feedback:** soon, specific, about behaviour, both ways. *Situation, behaviour, impact.*
- **Coaching** (ask, help to find own answer), **mentoring** (share experience), **training** (teach a skill).
- **Performance:** agree goals; look for the *cause* of poor work (skill, will, tools, life).
- **Recognition:** *early*, fitting the culture; team and individual; win-win, not one winner.
- **Psychological safety:** people can speak of errors.
- **Diversity and inclusion:** hear quiet voices; respect time zones and customs.
- **Burnout:** steady pace, limits on work in progress.
- **Ground rules:** broken rules are first handled *by the team*.
- **Retrospective:** what went well, what did not, one or two actions.
@talk
A: Two of my engineers haven't spoken since Tuesday. Shall I write to their managers?
B: Not yet. Have you spoken to them?
A: No. I hoped that it would pass.
B: Sometimes it does. If it's about the last biscuit, wait. If it's about the design, sit down with them, in private, today.
A: What do I say?
B: "What does each of you need, and what do we all want?" Most fights are about positions. The solution is under them, in the needs.
A: And if there's no time, and the building's on fire?
B: Then you decide. Forcing is right in an emergency. As a habit, it ruins teams.
A: My new team argues all day. Did I choose the wrong people?
B: Welcome to storming. After the polite first weeks, people start to push. If you help them through it, they'll find their rules, and then they'll fly.
A: One person's work has become poor.
B: Ask before you judge. Is it skill, is it tools, is it something at home? You can't cure a cold with a parking ticket.
A: And how do I praise?
B: Quickly, and exactly. "Your test on Monday saved us a week." Not "Good job, everybody", in December.
@q
? Two members disagree on a design, and both views have merit. Which approach is best? | Work together on a solution that meets both needs | Ask them to drop the subject | Choose the view of the member with more years of service | Wait for the next project phase | Collaboration gives a lasting result.
? Who should first deal with a conflict between two team members? | The members themselves | The sponsor | The project sponsor | The customer | The project manager helps if they cannot solve it.
? A team argues about roles and methods after its first weeks. Which stage is it? | Storming | Forming | Norming | Adjourning | It is a normal step.
? When is forcing the right answer to a conflict? | In an emergency that needs a quick decision | Whenever the leader is sure | At the start of each project | When the team is tired of talking about it | It has a cost for the relationship.
? What should come first when a good worker's results fall? | A private talk to find the cause | A formal warning | A public comparison with others | A cut in bonus | The cause decides the remedy.
? Which feedback is the most useful? | "Your summary on Monday helped the client decide." | "You are a star." | "Your work was not quite what I had hoped for." | "Everybody did well this year." | It is specific and tied to an effect.
? How does coaching differ from training? | It helps people to find their own answer | It teaches a fixed skill in class | It is given only to managers | It happens after the project | Coaches ask questions.
? A member of the team breaks a ground rule for the first time. Who reacts first? | The team | The sponsor | The steering committee | The customer | Ground rules belong to the team.
? Three new people join a performing team. What may happen? | It may go back to an earlier stage | It stays in the same stage by rule | It moves to adjourning | It has to be split | Relations and rules must be rebuilt.
? Which sign shows psychological safety? | People admit mistakes in meetings | Nobody disagrees with the leader | All problems are sent by private email | Meetings are silent and short | Errors are then found early.
? What should a retrospective end with? | One or two agreed improvements | A list of people to blame | A new project charter | A bonus for the best member | Small actions that are really done.
? A conflict is about a tiny matter, and feelings are high. What may be wise for now? | Withdraw and cool down | Force a decision at once | Escalate to the sponsor | Rewrite the contract | Avoiding can be right for small or heated issues.

## a6 | Engaging stakeholders and communicating | A
Right people, right message, right moment.
@notes
- **Identify early and often:** brainstorm, documents, *stakeholder register*.
- **Analyse:** *power and interest grid*, *salience* (power, urgency, legitimacy), influence and impact, *directions* (up, down, out, side).
- **Engagement levels:** *unaware, resistant, neutral, supportive, leading*. Matrix: C current, D desired.
- **Manage expectations:** agree success criteria, show progress, say no with reasons, correct misunderstandings.
- **Communication plan:** who, what, when, how, by whom. *Channels* = n(n − 1) ÷ 2.
- **Methods:** *interactive* (best for complex matters), *push* (email), *pull* (portal).
- **Model:** sender, encode, message, medium, noise, receiver, feedback. *Active listening*, body language, culture.
- **Information radiators:** boards, burn charts visible to all.
- **Feedback loops:** demos, surveys, interviews.
- **Knowledge transfer:** *explicit* (written) and *tacit* (in heads: pairing, shadowing, communities). Plan it *all through the project*. *Lessons learned register* used from the start.
- **Difficult stakeholder:** meet, listen to the interest behind the position, involve them.
- **Customer collaboration:** regular reviews; one voice for priorities.
- **5 Cs of writing:** correct, concise, clear, coherent, controlled.
@talk
A: The head of finance hates my project. I've stopped inviting him.
B: Then he'll hate it in secret, with a budget in his hand.
A: What should I do?
B: Coffee. Ask what worries him. Maybe the last project broke his month-end closing, and nobody apologised.
A: You're saying that resistance is information.
B: It nearly always is. And a former enemy who feels heard is the best ambassador.
A: I write a wonderful report each Friday. Twelve pages.
B: Who reads it?
A: Nobody has complained.
B: That's not the same. Ask each group what it needs to decide. The sponsor wants three lines. The engineer wants a table. The user wants to know when it starts.
A: Complicated news by email?
B: Please don't. If it can be misunderstood, talk. Use email to confirm.
A: Six people in a team, how many lines of talk?
B: Fifteen. Add four people, and it's forty-five. That's why big teams need more structure.
A: And at the end, I'll write the lessons learned.
B: At the end, everybody has forgotten, and half have left. Write them the day they hurt.
A: And what's only in Ravi's head?
B: Pair him with someone now. Heads go on holiday.
@q
? A team grows from 6 to 10 people. How many communication channels are added? | 30 | 4 | 45 | 15 | 45 − 15.
? A powerful manager resists the project. What should the project manager do first? | Meet and learn the reasons | Go around the manager | Report the manager to the sponsor | Remove the manager from the register | Understanding interests opens the way.
? Which method suits a complex and sensitive message? | Interactive conversation | Mass email | A page on the portal | A note on the board | Questions can be answered at once.
? What does an engagement assessment matrix compare? | Current and desired engagement | Planned and actual costs | Risks and responses | Roles and tasks | The gap shows where to act.
? When should lessons learned be recorded? | Throughout the project | Only at the final meeting | After the warranty ends | When an audit asks for them | Fresh lessons can help the same project.
? Which knowledge is tacit? | Experience in an expert's head | A user manual | A test report | A drawing with dimensions | It passes on by working together.
? A wall board shows progress to anyone who passes. What is it called? | An information radiator | A push message | A resource calendar | A change log | It makes work visible.
? A stakeholder has high power and low interest. How should this person be managed? | Keep satisfied | Keep informed only | Monitor with little effort | Ignore until the end | They can stop the project if unhappy.
? Reports are sent, but stakeholders still say that they know nothing. What is the best step? | Ask what they need and adapt the plan | Send the same reports twice a week | Make the reports longer | Copy their managers | Communication is judged by the receiver.
? Which three factors form the salience model? | Power, urgency, legitimacy | Cost, time, scope | Interest, age, role | People, process, tools | They show who needs attention now.
? What is the best way to manage expectations of a customer? | Show working results often | Promise extra features | Hide delays until they are solved | Limit contact to the contract | Real results correct wrong ideas.
? What is active listening? | Checking that you understood the speaker | Preparing your answer while they speak | Taking notes and never asking | Agreeing with everything | Repeat in your own words and ask.

## b6 | Integrated planning and value delivery | B
One plan, many parts, and results that arrive early.
@notes
- **Choose the approach:** *predictive* (stable needs, high cost of change), *adaptive* (uncertain needs, quick feedback), *hybrid*. Look at: requirements, risk, regulation, team, customer, contract.
- **Tailoring:** adapt process, tools and documents to the project.
- **Project management plan:** subsidiary plans + *baselines* (scope, schedule, cost). Changes to baselines need formal control.
- **Progressive elaboration, rolling wave.**
- **Dependencies:** check conflicts between plans (such as holidays and testing).
- **Value:** benefits less cost, for the organisation and users: financial, social, risk, learning. **Benefits management plan:** what, when, who owns, how measured.
- **Prioritise:** *MoSCoW* (must, should, could, will not), *Kano* (basic, performance, delighters), value vs effort, *weighted shortest job first*, NPV, cost of delay.
- **Increment, minimum viable product (MVP), minimum business increment.**
- **Data for planning:** history, expert judgement, *lessons learned*, AI tools with human check.
- **Selection figures:** NPV > 0, IRR > cost of capital, payback, benefit-cost ratio > 1.
- **Critical information:** gather, analyse, keep current.
- **Kill or pivot:** if the business case is no longer valid, tell the sponsor.
@talk
A: My boss asks if we're agile or not. I want to give the right answer.
B: Tell him, "What do we know, and what does a mistake cost?" For a bridge, you want the drawings first. For a new app, you want to see what people do.
A: And if the project is a hospital with an app?
B: Hybrid. The concrete follows a plan, the app grows in small steps, and you connect the two with clear dates.
A: Then I write the plan. Schedule, budget, risks, staff.
B: And then check whether the parts talk to each other. I've seen a plan where the whole test team was on holiday in the test month.
A: Ouch.
B: Each part was perfect. The whole was nonsense.
A: What about value? We deliver everything at the end.
B: Then the customer earns nothing until the end, and learns too late that he wanted something else. What's the smallest piece that already helps?
A: He says that everything's a must.
B: Then ask, "If you could have only three on Monday, which?" Suddenly he can choose.
A: And if the market changes, and nobody needs our product any more?
B: The bravest thing you can do is to tell the sponsor. A perfect delivery of something useless is still useless.
@q
? Requirements are uncertain, and users can give quick feedback. Which approach fits? | Adaptive | Predictive | Waterfall with one release | Fixed-scope contract | Learning in short cycles lowers the risk.
? A building with fixed regulations includes a new experimental app. What suits it best? | A hybrid approach | Only predictive planning | Only adaptive sprints | No formal approach | Each part gets the method that fits it.
? What are the three main baselines? | Scope, schedule and cost | Risk, quality and team | Charter, plan and report | Input, output and outcome | They are used to measure performance.
? In MoSCoW, what does the "M" stand for? | Must have | May have | Most valuable | Minimum cost | Without it, the release has no use.
? The business case is no longer valid. What should the project manager do? | Tell the sponsor and recommend a decision | Finish the work quietly | Cut the quality of the work to save cost | Ask the team to vote | Projects exist to give value.
? What is a minimum viable product? | The smallest version that gives learning or value | The cheapest version with defects | The final product, offered to a smaller group of users | A drawing of the product | It tests ideas with little cost.
? Project A has an NPV of $40,000 and B of $55,000. Only one can be done. Which is better on this measure? | B | A | Both are equal | Neither, as NPV must be zero | A higher NPV adds more value.
? What does a benefits management plan show? | When and how benefits will be measured | The salaries of the team | The order of the items in the backlog | The names of all suppliers | It names an owner for each benefit.
? What is rolling wave planning? | Near work in detail, later work in outline | A plan that is never changed | A plan that is written only by the sponsor | A daily meeting of the team | Detail is added as more is known.
? In the Kano model, which feature delights although nobody asked for it? | An exciter | A basic need | A performance need | A must-have | If it is missing, nobody complains.
? The staffing plan and test plan conflict. What has been missed? | Integration of the subsidiary plans | A risk premium in the budget | A larger number of plans | The final report | Parts must be checked together.
? What is tailoring? | Fitting methods to the needs of the project | Copying the plan of the last project in full | Using every tool in the guide | Reducing the scope each month | No single way fits all projects.

## b7 | Scope and requirements in depth | B
From a wish to an accepted deliverable.
@notes
- **Collect requirements:** interviews, workshops, observation, prototypes, surveys, benchmarking, user stories.
- **Traceability matrix:** links each requirement to its source, design, test and goal.
- **Scope statement:** deliverables, acceptance criteria, exclusions, assumptions, constraints.
- **WBS:** breaks the *total* work into *work packages*; 100% rule; dictionary explains each. **Scope baseline** = statement + WBS + dictionary.
- **Validate scope:** customer *accepts* deliverables. **Control quality** comes before: correctness.
- **Control scope:** *scope creep* (uncontrolled growth) and *gold plating* (extras nobody asked for): avoid both.
- **Agile scope:** product backlog, refinement; stories: "As a... I want... so that..."; *INVEST* (independent, negotiable, valuable, estimable, small, testable).
- **Acceptance criteria** (this story) and *definition of done* (all stories), *definition of ready*.
- **Epic → feature → story → task.** *Story mapping*.
- **Estimating:** *story points* (relative), planning poker, T-shirt sizes. *Velocity*: points finished per iteration.
- **Change:** in agile, reorder the backlog; in predictive, a change request.
- **Sprint:** the goal is stable; the product owner alone may cancel it.
- **Customer wants "one small thing":** assess the impact first.
@talk
A: The client says, "Can you just add a small button?"
B: The five most expensive words in project management.
A: It's really small.
B: Maybe. So look at it. What does it touch? Tests, training, the manual, the date? Then you tell the client the price of the small button.
A: And if I add it as a present?
B: That's gold plating. You think that you're kind. If it breaks something, it's your fault, and nobody ever wanted it.
A: How do I make sure that nothing's forgotten?
B: Break the work down like a family tree, until each piece can be given to one person. What isn't in the tree isn't in the project.
A: And in agile, where's the tree?
B: There's a list, in order of value. The top is clear and small. The bottom is foggy, and that's all right.
A: A story, is it a requirement?
B: It's a promise to talk. Who wants it, what, and why? The details come when it's near the top.
A: How do I know that it's finished?
B: Two checks. Its own conditions, "The button is green and prints the page." And the team's general rule: tested, documented, reviewed.
A: Quality control and scope validation, the last knot in my head.
B: First we ask, "Is it right?" Then the client says, "Yes, I'll take it."
@q
? What is added without control in scope creep? | Work beyond the agreed scope | Money from the reserve | People from other teams | Time for testing | Changes must pass through the process.
? Who formally accepts deliverables? | The customer or sponsor | The quality inspector | The project team | The supplier | This happens in validate scope.
? A developer adds a feature that nobody requested. What is this? | Gold plating | Progressive elaboration | Refinement | Fast tracking | It brings risk without agreed value.
? What belongs to the scope baseline? | Scope statement, WBS and dictionary | Charter, budget and register | Backlog, velocity and burn-down | Contract, invoice and receipt | Changes to it are controlled.
? What is the lowest level of a WBS? | Work package | Epic | Milestone | Phase | Cost and time can be estimated for it.
? Which document links each requirement to its test? | Requirements traceability matrix | Stakeholder engagement plan | Resource calendar | Benefits plan | It shows that nothing is lost.
? A team finished 24, 30 and 27 points in three iterations. What velocity should be used for planning? | 27 | 30 | 81 | 24 | The average of the three.
? The remaining backlog is 135 points, and velocity is 27. How many iterations are needed? | 5 | 4 | 6 | 27 | 135 ÷ 27.
? What applies to every story in the product? | Definition of done | Acceptance criteria of one story | The elevator pitch | The issue log | It is the team's common standard.
? A client asks for a small extra in a predictive project. What should the project manager do first? | Assess its impact | Add it to please the client | Refuse it at once | Tell the team to work overtime | Then the change goes through the process.
? What does the "T" in INVEST mean? | Testable | Timely | Technical | Tailored | There must be a way to prove that it works.
? Who may cancel a sprint? | The product owner | Any developer | The Scrum master | The finance manager | It happens if the goal has lost its purpose.

## b8 | Resources, procurement and contracts | B
People, things, suppliers, and who carries the risk.
@notes
- **Resource plan:** skills, dates, cost; *resource breakdown structure*, calendars, histogram.
- **Levelling** (resource limits; may move the end date) and **smoothing** (inside the float).
- **Acquire:** negotiate with functional managers, hire, virtual teams, pre-assignment. *Matrix*: weak, balanced, strong.
- **Make or buy:** cost, skill, secrecy, capacity.
- **Procurement documents:** *RFI* (information), *RFQ* (price), *RFP* (solution); statement of work; *selection criteria*; bidder conference.
- **Contracts:**
  - *Firm fixed price*: seller's risk; clear scope
  - *Fixed price incentive fee*; *with economic price adjustment*
  - *Cost plus fixed / incentive / award fee*: buyer's risk; unclear scope
  - *Time and materials*: small, urgent; add a *not-to-exceed* limit
- **Agile contracts:** fixed price per increment, early termination, capped T&M, graduated price.
- **Cost plus incentive:** final fee = target fee + (target cost − actual cost) × seller's share.
- **Control procurement:** inspections, payments, change process, *claims* (negotiate first, then ADR, court last).
- **Close:** all terms met, accepted, paid, records kept.
- **Supplier is late:** read the contract, talk, agree a corrective plan.
- **Sustainability and ethics** in the supply chain.
@talk
A: We need somebody to paint the building. We know the walls, the colour, the date.
B: Then ask for a fixed price. The painter carries the risk. If he needs more paint, that's his problem.
A: And for research on a new material?
B: Nobody can fix that price honestly. You pay the cost, plus a fee. So now the risk is yours, and you must watch the spending.
A: And if I need an electrician tomorrow for three days?
B: Time and materials. But put a ceiling on it. Three days have a way of becoming three weeks.
A: What's an incentive for?
B: To put both of you in the same boat. If he saves a hundred, you share it, maybe eighty for you, twenty for him.
A: The supplier's late. Shall I send a lawyer's letter?
B: First, read the contract. Then ring him. Then agree on a plan, in writing. The lawyer's number is on the last page for a reason.
A: My best analyst belongs to another department. Her boss won't let her go.
B: Welcome to the matrix. You negotiate. Give dates, show the value, offer something back.
A: She's booked at a hundred and fifty percent in March.
B: Then nobody has levelled your plan. A person isn't elastic. Move the work, or move the date.
@q
? Scope is very clear and stable. Which contract puts most risk on the seller? | Firm fixed price | Cost plus fixed fee | Time and materials | Cost plus award fee | The seller pays for any overrun.
? A target cost is $100,000, target fee $10,000, the split 80/20, and actual cost $90,000. What is the seller's fee? | $12,000 | $10,000 | $18,000 | $8,000 | 10,000 + 20% × 10,000.
? Which document asks suppliers to propose a solution? | RFP | RFQ | RFI | SLA | An RFQ asks mainly for a price.
? A plan needs one person for 60 hours a week. What removes this without changing the resources? | Resource levelling | Crashing | Gold plating | Schedule crashing | Work is moved, and the end date may change.
? How does smoothing differ from levelling? | It uses only the float and keeps the end date | It always adds more people | It moves the end date to a later month | It increases the scope | The critical path does not change.
? What limits the buyer's risk in a time and materials contract? | A not-to-exceed amount | A longer schedule | A second supplier | An open scope | It caps the total.
? A supplier misses a milestone. What should be done first? | Check the contract and talk with the supplier | Cancel the contract | Go to court | Hold back all payments until the work is done | Facts and terms come before action.
? What is the purpose of a bidder conference? | Give all bidders the same information | Choose the cheapest bidder in public | Negotiate the fee in private | Train the seller's team | It keeps the process fair.
? Which dispute method should normally be tried first? | Negotiation | Litigation | Arbitration | Termination | It is quick and keeps the relationship.
? Which is a reason to make rather than buy? | The work involves a trade secret | A supplier is cheaper and better | The skill is needed only once | The team has no capacity | Control of knowledge matters.
? In a weak matrix, who has most of the power over staff? | The functional manager | The project manager | The customer | The Scrum master | The project manager must negotiate.
? When can a procurement be closed? | When the terms are met and work is accepted | When the last invoice arrives | When the seller asks for it | When the project manager leaves the company | Records are then archived.

## b9 | Quality, sustainability and schedule control | B
Build it right, build it responsibly, and see delays before they bite.
@notes
- **Quality:** degree to which requirements are met. **Grade:** level of features. Low quality is a problem; low grade may not be.
- **Cost of quality:** *prevention, appraisal* (good) vs *internal and external failure* (bad). *Prevention over inspection*.
- **Manage quality** (process, audits) vs **control quality** (product, checks).
- **Tools:** *cause-and-effect (fishbone)*, *Pareto* (80/20), *control chart* (out of control: beyond limits or *7 in a row* on one side), histogram, scatter, flowchart, check sheet, *5 whys*.
- **Agile quality:** test first, pair work, reviews, continuous integration, definition of done. *Technical debt*.
- **Sustainability:** environmental, social, economic effects of project and product; choose materials, travel, waste; *life-cycle view*.
- **Schedule tools:** critical path, *lead and lag*, *Gantt*, milestones, *burn-down / burn-up*, cumulative flow, *throughput, cycle time, lead time*.
- **PERT:** (O + 4M + P) ÷ 6; σ = (P − O) ÷ 6.
- **Compress:** *crash* (add cost), *fast track* (overlap; risk). Only on the critical path.
- **Kanban:** visualise, limit *work in progress*, pull. *Little's law*: lead time = WIP ÷ throughput.
- **Late?** Analyse the cause, forecast, options, then change request if a baseline moves.
- **Bottleneck:** help there, not elsewhere.
@talk
A: We test everything twice at the end. So our quality is high.
B: Your inspection is high. The errors are already in. It's cheaper not to make them.
A: Prevention costs money.
B: So do a refund, an angry client and a night with cold pizza.
A: We have two hundred defects. Where do I start?
B: Count them by type. You'll find that three causes make most of them. That's Pareto. Fix those three.
A: And the control chart? Seven points above the line, but all inside the limits.
B: The process is trying to tell you something. Seven on one side isn't chance. Go and look.
A: We're two weeks late. I'll put more people on each task.
B: On each one? Look at the critical path. If you speed up something with float, you pay, and win nothing.
A: So I crash the critical ones.
B: If there's money. Or overlap two of them, if you can live with the risk of doing things again.
A: The agile team has thirty tasks in progress, and none finished.
B: Then stop starting, and start finishing. Set a limit. If the testers are drowning, more code doesn't help. Help the testers.
A: Sustainability, is that my job as well?
B: You choose the material, the flights, the waste. If not you, who?
@q
? O = 4, M = 7 and P = 16 days. What is the PERT estimate? | 8 days | 9 days | 7 days | 10 days | (4 + 28 + 16) ÷ 6.
? Seven points in a row lie above the mean, inside the limits. What does it mean? | The process may be out of control | The process is perfect | The limits must be wider | Nothing, as limits are kept | The pattern is unlikely by chance.
? Which cost is a cost of external failure? | Warranty repairs | Training of staff | Inspection of parts | Scrap in the factory | The customer has already received the product.
? Which tool shows the few causes that create most defects? | Pareto chart | Scatter diagram | Gantt chart | Control chart | It ranks causes by frequency.
? A task with 10 days of float is one day late. What is the effect on the end date? | None | One day of delay | Ten days of delay | The critical path is shorter | Float absorbs it.
? WIP is 20 items, and 5 are finished each day. What is the average lead time? | 4 days | 100 days | 15 days | 25 days | Little's law: 20 ÷ 5.
? What does fast tracking add? | Risk of rework | Direct cost of more people | Scope for the customer | Float on each path | Activities overlap.
? A basic phone works without a fault. How is it described? | Low grade and high quality | High grade and low quality | Low grade and low quality | High grade and high quality | Few features, but it meets its needs.
? Work piles up before testing. What should the team do first? | Help testing before starting new items | Start more items so that nobody waits | Remove the testing column | Extend the working week | The bottleneck sets the pace.
? What does a cumulative flow diagram help to see? | Growing queues between stages | The cost of each stakeholder | The order of the WBS | The rate of inflation | Wider bands mean more work in progress.
? What does manage quality focus on? | Whether processes are followed and work well | Whether each product passes the test | Whether the customer pays in time | Whether the team is happy | Control quality checks the results.
? How can a project manager include sustainability? | Compare options over the whole life cycle | Print fewer status reports only | Leave it to the operations team | Choose the cheapest material always | Impact continues after delivery.

## b10 | Status, artifacts and closure | B
Know the truth, keep the papers in order, and end well.
@notes
- **Measure:** *EV, PV, AC*; CPI, SPI; milestones, burn charts, velocity, *throughput*, risk trend, satisfaction. Use few, useful metrics. *Leading* (predict) and *lagging* (past).
- **Vanity metrics** look good and help no decision.
- **Forecast:** EAC = BAC ÷ CPI (same trend); AC + (BAC − EV) (one-off problem); TCPI = (BAC − EV) ÷ (BAC − AC).
- **Tolerance:** act when limits are passed; *exception report*.
- **Status report:** what is done, next, issues, decisions needed. Honest colours.
- **Artifacts:** charter, plans, registers (*risk, issue, assumption, change, lessons, stakeholder*), backlog, baselines. *Version control*, access, one source of truth, archive.
- **Configuration management:** which version is right.
- **Issue** = has happened; owner and date. **Risk** = may happen.
- **Closing a phase or project:** acceptance signed, contracts closed, *transition* to operations, training and support, final report, lessons, archive, release team, celebrate.
- **Early termination:** still close formally; record why.
- **Agile closing:** each increment is accepted; final retrospective.
- **After closure:** benefits are measured by their owner.
- **Transition readiness:** support team trained, documents ready, warranty and *hypercare* time agreed.
@talk
A: My report is green. It's been green since January.
B: And the project?
A: It's more of a tomato.
B: Then you've got a watermelon. Green outside, red inside. Tell the truth while there's still time to help you.
A: The sponsor doesn't like red.
B: He likes surprises even less. Bring the problem with two options and your advice.
A: What numbers should I show?
B: The ones that lead to a decision. "We answered four thousand emails" is vanity. "At this pace, we finish in October", now he can act.
A: How do I forecast the final cost?
B: If things will go on as now, divide the budget by your cost index. If it was a one-time accident, add the rest of the plan to what you've spent.
A: We're done! Can we all go home?
B: Did the client sign?
A: He said "fine" in the lift.
B: Then you aren't done. Get the acceptance, close the contracts, hand over to the people who will live with it, thank the team, and file the papers.
A: And if the project is stopped halfway?
B: Close it all the same. Say why, keep what's useful. Otherwise, in three years, somebody will start it again and fall into the same hole.
@q
? BAC is $200,000 and CPI is 0.8. What is the EAC if the trend goes on? | $250,000 | $160,000 | $200,000 | $240,000 | 200,000 ÷ 0.8.
? AC is $60,000, EV is $50,000 and BAC is $120,000. The overrun was a one-off. What is the EAC? | $130,000 | $144,000 | $120,000 | $110,000 | 60,000 + (120,000 − 50,000).
? What must be obtained before a project can be closed? | Formal acceptance of the deliverables | A new contract | A new business case for the next year | Approval by a competitor | A spoken word is not enough.
? A project is cancelled halfway. What should happen? | A formal closure with recorded reasons | The files are deleted | The team leaves and the files are deleted | It stays open for a year | Lessons and assets must be kept.
? Which is a leading indicator? | A rising number of open risks | Total cost last year | Defects found after release | Hours worked in May | It helps to predict trouble.
? Where is something recorded that has already happened and needs action? | In the issue log | In the risk register | In the assumption log | In the charter | A risk has not happened yet.
? A status is reported green while the user is unhappy. What is the best correction? | Report honestly and add user measures | Change the meaning of the colour scale | Report less often | Leave out user comments | Hidden problems grow.
? BAC is $100,000, EV is $40,000 and AC is $50,000. What is the TCPI to stay in budget? | 1.20 | 0.80 | 0.83 | 1.25 | (100 − 40) ÷ (100 − 50).
? Who measures most benefits after closure? | The benefit owner in the business | The former scheduler | The supplier | The project's quality inspector | Benefits often appear later.
? Two teams use different versions of a drawing. What is weak? | Configuration management | Stakeholder management | Cost control | Resource smoothing | One version must be the valid one.
? What helps operations to take over a new system? | Training, documents and an agreed support period | A copy of the project's budget and its schedule | A list of rejected ideas | The minutes of the kick-off | Transition must be planned early.
? A tolerance of 10% on cost is about to be exceeded. What should the project manager do? | Raise an exception with options to the sponsor | Move cost to another project | Wait for the yearly review of the whole portfolio | Stop reporting cost | Limits exist to start a decision.

## c3 | Compliance, issues and impediments | C
Rules you must keep, and blocks you must clear.
@notes
- **Governance:** structure, roles, *escalation paths and thresholds*, stage gates; *PMO*: supportive, controlling, directive. *Portfolio, programme, project*.
- **Success metrics** and *decision rights* agreed at the start.
- **Compliance areas:** safety, security, privacy, environment, tax, industry rules, contracts, ethics.
- **Steps:** find requirements, sort by risk, plan controls, check, record evidence, act on gaps, measure the extent.
- **Consequences:** fines, stop of work, harm, reputation.
- **Never trade compliance for speed.** If told to break a rule: refuse, explain, escalate.
- **PMI Code of Ethics:** *responsibility, respect, fairness, honesty*. Conflict of interest: disclose.
- **Change control (predictive):** request in writing, *analyse impact*, options, change control board decides, update plans, tell people, carry out.
- **Impediments (agile):** raise in the daily meeting, list, rank, remove; Scrum master helps.
- **Issues:** log, owner, priority, date, root cause; escalate by rules. *Risk that happens becomes an issue*: use the contingency plan.
- **Escalate** when it is above your authority, with facts and options.
- **Audits and controls** help; treat auditors as partners.
- **Change request types:** corrective, preventive, defect repair, update.
@talk
A: The boss says, "Skip the safety test. We'll do it after the launch."
B: And what do you say?
A: Yes, boss?
B: No, boss. Politely. "The law asks for it, and somebody could be hurt. Here's how we can win three days elsewhere." If he insists, you go higher.
A: That takes courage.
B: That's in the code: responsibility, respect, fairness, honesty.
A: A client wants a change. It's a good one. I tell the team to start?
B: Analyse it first. What does it do to time, cost, quality, risk? Then the board, or whoever has the right, decides. Then you update the plan. Then the team starts.
A: In that order?
B: In that order. Many exam questions are only about the order.
A: In our daily meeting, somebody said that they can't get into the server. For the third day.
B: Then the meeting's a theatre. A block that's named must have an owner by lunchtime.
A: When do I escalate?
B: When it's bigger than your authority. And bring facts and options, not only tears.
A: And if a risk really happens?
B: It becomes an issue. You had a plan for it, I hope. Take it out of the drawer.
@q
? A sponsor orders the team to skip a safety check required by law. What should the project manager do? | Refuse, explain the risk and escalate if needed | Skip it once and make a note in the project log | Ask the team to vote on it | Do it secretly | Compliance is not optional.
? What comes right after a change request is received? | Analysis of its impact | Implementation of the change | An update of the baseline | A message to all users | Decision makers need the facts.
? Who decides on changes to a baseline in most predictive projects? | The change control board | The person who asked | The team member affected | The supplier | Its authority is set in the plan.
? A known risk has occurred. What should be done first? | Carry out the planned response | Add it to the assumption log | Start a new risk workshop | Close the project | It is now an issue.
? Which four values are in the PMI Code of Ethics? | Responsibility, respect, fairness, honesty | Speed, quality, cost, scope | Loyalty, secrecy, profitability, order | Trust, hope, power, care | They apply to every practitioner.
? An obstacle is mentioned daily, but nothing happens. What is missing? | An owner who removes it | A longer daily meeting | A bigger board | A new sprint length | Impediments must be tracked and cleared.
? What type of PMO manages projects directly? | Directive | Supportive | Controlling | Advisory | A supportive one gives templates and advice.
? When should an issue be escalated? | When it is beyond one's authority | Whenever it is unpleasant | Only after the project ends | Before looking at the facts | Thresholds are set in governance.
? A change is made to stop a likely future deviation. Which type is it? | Preventive action | Corrective action | Defect repair | Baseline audit | Corrective action deals with a present deviation.
? A project manager's brother owns a bidder. What is right? | Disclose it and step out of the choice | Say nothing, as the bid is good | Reject the bid without a reason | Lower the brother's price | Fairness must be seen.
? What is a programme? | Related projects managed together for common benefits | All of the projects that a company runs in one year | One very large project | The calendar of the PMO | A portfolio groups work to reach strategy.
? How should compliance needs be handled at the start? | Identified, ranked and built into the plan | Left to the auditors at the end | Discussed only if a problem appears | Copied from any other project | Late fixes are costly.

## c4 | Risk responses, organisational change and the outside world | C
Uncertainty, people who must change, and a world that does not wait.
@notes
- **Risk steps:** plan, identify, qualitative analysis (probability × impact), quantitative (*EMV*, decision tree, simulation, tornado), responses, implement, monitor.
- **Threats:** *avoid, mitigate, transfer, accept, escalate*. **Opportunities:** *exploit, enhance, share, accept, escalate*.
- **Reserves:** *contingency* (known unknowns, in the baseline), *management* (unknown unknowns, outside it).
- **Residual and secondary risks.** Risk *owner*; *trigger*; *fallback plan*; workaround.
- **Agile risk:** short cycles, spikes, risk-adjusted backlog, risk burn-down.
- **Organisational change:** assess culture and readiness; impact of the project on the organisation and the reverse.
- **Models:** *ADKAR* (awareness, desire, knowledge, ability, reinforcement); *Kotter's 8 steps*; Lewin (unfreeze, change, refreeze); *Bridges* (ending, neutral zone, new beginning).
- **Resistance:** listen, involve, train, support, quick wins, champions.
- **Outside environment:** *PESTLE*, laws, technology (AI), markets, geopolitics; review often; adjust scope or backlog.
- **Continuous improvement:** lessons, retrospectives, *PDCA*, *kaizen*; update the organisation's *process assets*.
- **AI in projects:** drafts, forecasts, risk scan; check bias, privacy, accountability.
- **Enterprise environmental factors** (outside control) vs **organisational process assets** (templates, history).
@talk
A: The new system's perfect. Nobody uses it.
B: Then you've delivered software, and not change.
A: We sent an email.
B: People go through steps. First, why should I? Then, do I want to? Then, how? Then, can I really do it? And then, does anybody notice if I go back to the old way?
A: And we started with "how".
B: Everybody does. Training people who don't know why is like watering a stone.
A: Risks, then. My list has only bad things.
B: Look for good ones as well. Maybe the supplier could finish early. What would you do to make that more likely?
A: Enhance it.
B: You've been studying.
A: There's a ten percent chance of losing fifty thousand.
B: So on average five thousand. You put that kind of money in the contingency reserve. And for things that you can't even imagine, management keeps a separate purse.
A: The government has just changed the import rules.
B: Then look at the plan today, not at the next quarterly review. What does it do to scope, cost and value? Offer options.
A: And can AI look for risks for me?
B: It's a good scout. It's not the captain. Check what it says, and keep the client's secrets away from it.
@q
? A 20% chance of a $30,000 loss and a 10% chance of a $20,000 gain exist. What is the total EMV? | −$4,000 | −$8,000 | $4,000 | −$6,000 | −6,000 + 2,000.
? A firm buys insurance against storm damage. Which response is this? | Transfer | Avoid | Accept | Exploit | The financial effect moves to a third party.
? A team adds its best people to make sure that an early finish happens. Which response is it? | Exploit | Enhance | Share | Mitigate | Exploit makes the opportunity certain.
? A completely unexpected flood hits the site, and extra money is needed. Whose approval is normally required? | Management's, as it controls that reserve | The team's, by a simple majority | The supplier's, under the main contract | Nobody's, as it is in the cost baseline | Management reserve covers unknown risks and lies outside the baseline.
? What is the first step in ADKAR? | Awareness of the need to change | Ability to do the new work | Knowledge of the new system | Reinforcement of the change | People must first know why.
? Users go back to the old system after a month. What was probably missing? | Reinforcement | Awareness | A larger budget | A second supplier | New habits need support and checks.
? A new law changes the needs of the product. What should the project manager do first? | Assess the impact on scope and value | Continue, as the plan was approved | Stop the project | Wait for a customer complaint | Then propose options.
? What is a secondary risk? | A new risk caused by a response | A risk with a low score | A risk that was closed | A risk owned by the supplier | It must be analysed as well.
? What is a spike in agile work? | A short study to reduce uncertainty | A sudden rise in cost | A late change of the goal | A sharp conflict in the team | It tests an idea or technology.
? Which item is an organisational process asset? | A template from past projects | A new import law | The exchange rate | The state of the labour market | The others are environmental factors.
? A risk is outside the authority of the project. Which response fits? | Escalate it to the right level | Accept it in silence | Delete it from the register | Give it to a junior member | The right owner may be at programme level.
? How should a project manager use an AI tool for risk ideas? | As input that people check | As the final decision maker | With all client data loaded | Only after the project closes | Accountability remains with people.
`;
