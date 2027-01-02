// Data Protection in Practice (Mauritius). Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Law as read in January 2027: Data Protection Act 2017 and the Data Protection (Data Protection Officer) Regulations 2026
// (GN 117 of 2026, in force 1 January 2027). This is awareness training, not legal advice.
export const PRIVACY = `
## a1 | Why data protection, and the words it uses | A
What the law protects, whom it binds and the terms you will meet every day.
@notes
- **Data protection** is about the fair and careful use of information about people. It protects the right to privacy, which the Constitution and the Civil Code of Mauritius recognise.
- **The Data Protection Act 2017 (DPA)** has been in force since 15 January 2018. It was modelled on the European Union's GDPR, so the ideas match what international clients expect.
- **Personal data** is any information relating to an identified or identifiable living individual: name, National Identity Card number, phone number, email, address, photograph, voice, location, an online identifier, a customer number.
- **Identifiable** means the person can be singled out directly or indirectly, also by combining pieces of information. "The only female engineer at the Plaine Magnien branch" is personal data without a name.
- **The data subject** is the individual the data is about: a customer, employee, pupil, patient, visitor or supplier's contact.
- **Processing** is anything done with personal data: collecting, recording, storing, consulting, using, sharing, altering, and deleting. Merely holding data is processing.
- **The controller** decides why and how personal data is processed (your company, a school, a clinic). **The processor** processes data on behalf of a controller (a payroll bureau, a cloud host, a call centre).
- **Special categories of personal data** need extra care: racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, physical or mental health, sexual orientation, genetic and biometric data, and data on offences and criminal proceedings.
- **The Data Protection Office,** headed by the **Data Protection Commissioner,** registers controllers and processors, investigates complaints, carries out audits and can issue enforcement notices.
- **Who must comply:** every controller and processor established in Mauritius, and those abroad who use equipment in Mauritius to process. Purely personal or household use is outside the Act.
- **Anonymous data,** from which nobody can be identified any more, is not personal data. *Pseudonymised* data (names replaced by a code, with a key kept elsewhere) still is.
- **Why it matters to a business:** trust, contracts with foreign clients, and the avoidance of complaints, breaches and prosecution.
- **Try it:** list ten kinds of personal data your organisation holds, and mark the special categories.
@q
? What is personal data? | Information relating to an identifiable living individual | Only information marked "confidential" by the company | Information about companies and their profits | Anything stored on a personal computer | Names, numbers, photos and identifiers all count.
? Who is the data subject? | The individual the data is about | The company that holds the data | The Commissioner who investigates | The subject line of an email | Customers, employees and pupils are data subjects.
? Which is a special category of personal data? | Health data | A work telephone extension | A job title | A business address | It needs a higher level of protection.
? What is a controller? | The one who decides why and how data is processed | An employee who checks visitors' badges | A supplier acting only on instructions | The software that stores the data | Your organisation is the controller of its customer data.
? A payroll bureau processes salaries for its client companies. What is it? | A processor | A controller of its clients' staff data | A data subject | The Commissioner | It acts on behalf of the controller.
? Is simply storing personal data "processing"? | Yes | No, only sharing counts as processing | Only if the data is on paper | Only if it is stored abroad | Processing covers everything done with data.
? Who heads the Data Protection Office? | The Data Protection Commissioner | The Governor of the Bank of Mauritius | The Registrar of Companies | The Director of Public Prosecutions | The Office registers, investigates and enforces.
? Names are replaced by codes and the key is kept separately. What is the data? | Pseudonymised, and still personal data | Anonymous, and outside the Act for good | Public data, free for anyone to use | Deleted | The person can still be identified with the key.
? When did the Data Protection Act 2017 come into force? | January 2018 | January 2001 | January 2027 | It is not yet in force | It replaced the Data Protection Act 2004.
? Which use is outside the Act? | A private address book kept at home | A shop's customer loyalty list with phone numbers | A clinic's patient files | A school's pupil register | Purely personal or household processing is exempt.

## a2 | The six principles | A
The rules every use of personal data must follow (section 21 of the Act).
@notes
- **1. Lawfulness, fairness and transparency.** You need a lawful basis (lesson 3), you must not mislead people, and you must tell them what you do with their data.
- **What to tell people at collection** (the *privacy notice*): who you are and how to contact you, the purpose, who will receive the data, whether giving it is obligatory, their rights, how long you keep it, and any transfer abroad.
- **2. Purpose limitation.** Collect data for explicit, specified and legitimate purposes, and do not use it later in a way incompatible with them. A phone number taken for delivery is not a licence for marketing calls.
- **3. Data minimisation.** Data must be adequate, relevant and limited to what is necessary. If you do not need the date of birth or a copy of the identity card, do not ask for it.
- **4. Accuracy.** Keep data accurate and, where necessary, up to date. Correct or erase inaccurate data without delay.
- **5. Storage limitation.** Keep data in a form that identifies people for no longer than necessary for the purpose. Set **retention periods** (for example CVs of unsuccessful candidates six months, accounting records seven years) and actually delete or anonymise at the end.
- **6. Respect for the rights of data subjects.** Process in accordance with their rights (lesson 4).
- **Security** is a separate duty of the controller and processor (lesson 5), and **accountability** means you must be able to show that you comply (lesson 6).
- **"We might need it one day"** is not a purpose. Each item collected should have a reason you can state.
- **Fairness in practice:** no hidden recording, no pre-ticked boxes, no collection from children without care, no surprises.
- **Compatible further use:** keeping data for archiving in the public interest, research or statistics can be compatible, with safeguards.
- **A quick test for any new form or project:** What is it for? Do we need each field? Have we told people? How long will we keep it? Who can see it?
- **Try it:** take one form your organisation uses. Strike out every field you cannot justify.
@q
? What does the transparency principle require? | Telling people what you do with their data | Publishing every customer's data online | Keeping all processing secret from customers | Using a transparent folder for files | A clear privacy notice delivers it.
? A phone number is collected for delivery and later used for marketing calls without telling the customer. Which principle is breached? | Purpose limitation | Accuracy | Storage limitation | None | The new use is incompatible with the original purpose.
? A gym asks new members for their religion "just in case". Which principle is breached? | Data minimisation | Accuracy | Security | Transparency alone | Data must be limited to what is necessary.
? What does the accuracy principle require? | Correcting or erasing inaccurate data without delay | Keeping every old version of the data for ever | Checking data only when a complaint arrives | Rounding all figures to the nearest ten | Data must be kept up to date where necessary.
? What does storage limitation mean? | Keeping identifiable data no longer than necessary | Buying only small hard drives, so that little can be stored | Storing all data in Mauritius | Keeping everything for at least 30 years | Retention periods must be set and applied.
? Which belongs in a privacy notice? | The purpose of the processing | The salaries of the company's staff | The password of the database | The Commissioner's home address | People must also be told of their rights and the recipients.
? Is "we might need it one day" a valid purpose? | No | Yes, for any data | Yes, for special categories only | Yes, if the data is encrypted | Purposes must be explicit and specified.
? What should happen at the end of a retention period? | Data is deleted or anonymised | Data is moved to a staff member's laptop | Data is sold to a marketing company | Nothing | Keeping it longer breaches storage limitation.
? Which practice is unfair? | A pre-ticked consent box | A clear notice at the point of collection | An easy way to unsubscribe | A form asking only for what is needed | Consent must not be assumed.
? What does accountability mean? | Being able to show that you comply | Employing an accountant to count the records held | Blaming the IT department | Paying fines on time | Records, policies and assessments are the evidence.

## a3 | Lawful bases, consent and special cases | A
When you may process personal data, and when extra conditions apply.
@notes
- **Every processing needs a lawful basis** (section 28). Processing is lawful only with the data subject's **consent**, or where it is **necessary** for one of these:
- **A contract** with the data subject, or steps at their request before a contract (delivering an order, processing a job application).
- **A legal obligation** of the controller (payroll returns to the MRA, AML customer due diligence).
- **Vital interests:** to protect someone's life (a medical emergency).
- **A task in the public interest** or the exercise of official authority.
- **Legitimate interests** of the controller or a third party, unless overridden by the rights and interests of the data subject (preventing fraud, securing premises). It needs a balancing test, written down.
- **Also listed:** performance of an activity carried out by a public authority, compliance with a court order, and historical, statistical or scientific research.
- **Consent** (section 24) must be *freely given, specific, informed and unambiguous*, shown by a statement or a clear affirmative action. Silence and pre-ticked boxes are not consent. **The controller bears the burden of proving it,** so keep a record.
- **Consent can be withdrawn at any time,** as easily as it was given. Withdrawal does not affect what was lawfully done before.
- **Do not rely on consent when another basis fits better.** An employer does not need consent to pay salaries, and consent from an employee is rarely "freely given". If you would carry on regardless of a refusal, consent is the wrong basis.
- **Children** (section 30): for a child **under 16**, processing requires the consent of the parent or guardian, and the controller must make reasonable efforts to verify it.
- **Special categories** (section 29) may be processed only under a section 28 basis **and** an added condition: for example explicit consent, employment law obligations, vital interests, legal claims, medical purposes by a health professional, or data manifestly made public by the person.
- **Choose the basis before you start,** record it, and tell people in the privacy notice.
- **Try it:** for five processing activities in your organisation, write the lawful basis for each.
@q
? Which is a lawful basis for processing? | Performance of a contract with the data subject | Curiosity of the controller's staff about a well-known customer | The data being easy to collect | A competitor doing the same | Processing must be necessary for the contract.
? An employer sends payroll data to the MRA. What is the lawful basis? | Legal obligation | Consent of each employee, renewed monthly | Vital interests | None is needed | The law requires the returns.
? What must consent be? | Freely given, specific, informed and unambiguous | Assumed from silence after 30 days without a reply | Given once for all future purposes | Obtained by a pre-ticked box | A clear affirmative action is needed.
? Who must prove that consent was given? | The controller | The data subject | The Commissioner | Nobody | Keep a record of when and how it was obtained.
? Can consent be withdrawn? | Yes, at any time | No, once given it is permanent | Only within 14 days | Only with the controller's agreement | Withdrawal must be as easy as giving consent.
? Below what age does processing a child's data need a parent's or guardian's consent? | 16 | 10 | 12 | 21 | The controller must make reasonable efforts to verify it.
? A shop uses CCTV to prevent theft. Which basis is most likely? | Legitimate interests, after a balancing test | Vital interests of the customers | Consent of each passer-by, collected in writing at the door | A contract with each visitor | The interest must not be overridden by people's rights.
? Why is consent a poor basis for processing employees' payroll data? | It is rarely freely given, and another basis fits | Employees are not data subjects under the Act at any time | Payroll data is not personal data | Consent is forbidden at work in all cases | Legal obligation and contract are the right bases.
? What is needed to process special categories of data? | A lawful basis and an added condition | Nothing more than for ordinary data | Only the manager's verbal approval | A payment to the Data Protection Office | Section 29 lists the conditions.
? A hospital treats an unconscious accident victim and uses their medical data. Which basis applies? | Vital interests | Marketing | Legitimate interests of advertisers | Consent by silence | It protects the person's life.

## a4 | The rights of individuals | A
What people can ask of you, and how to answer in time.
@notes
- **Right of access** (section 37): a person may ask whether you hold data about them and obtain a copy, with information on the purposes, recipients and retention. Answer **free of charge within one month**. The period may be extended where the request is complex, and you must say so.
- **Verify identity** before answering, in proportion: do not send a file to someone who merely claims to be the person.
- **Protect others:** remove or mask other people's personal data in the copy, unless they consent or it is reasonable to disclose.
- **Manifestly unfounded or excessive requests** (for example repeated weekly) may be refused or charged for, but you must be able to justify it.
- **Right to rectification:** inaccurate data must be corrected and incomplete data completed, without undue delay.
- **Right to erasure:** data must be erased where it is no longer necessary, consent is withdrawn and there is no other basis, the person objects and there is no overriding interest, or the processing was unlawful. It does not apply where you must keep the data by law (accounting, AML, employment records) or for legal claims.
- **Right to restriction:** processing is paused, with the data kept, for example while accuracy is disputed.
- **Tell recipients:** where you have shared the data, inform them of the correction, erasure or restriction where possible.
- **Right to object** (section 40): a person may object to processing at any time. For **direct marketing the objection is absolute:** stop at once. For other processing, stop unless you show compelling legitimate grounds.
- **Automated decisions** (section 38): a person has the right not to be subject to a decision based solely on automated processing, including profiling, that produces legal or similarly significant effects (an automatic refusal of credit), apart from the exceptions in the Act, with safeguards such as human review.
- **Right to complain** to the Data Protection Commissioner, and to seek compensation before the courts.
- **A request needs no special form or wording.** An email to reception saying "send me everything you have on me" is valid. Staff must recognise it and pass it on the same day.
- **Keep a log** of requests: date received, identity check, what was done, date answered.
- **Try it:** write the steps your organisation would follow on receiving an access request, with a name beside each step.
@q
? Within what time must an access request normally be answered? | One month | One year | 24 hours | Six months | The period may be extended for complex requests.
? What may a controller normally charge for a first access request? | Nothing | Rs 5,000 | The cost of a lawyer's review | Whatever it chooses | Access is free unless the request is manifestly excessive.
? What should be done before sending a person their file? | Verify their identity | Ask why they want it and refuse if the reason is weak | Delete the embarrassing parts | Ask them to pay a deposit | The data must not reach the wrong person.
? A customer emails reception: "Send me everything you hold on me." Is this a valid request? | Yes | No, it must be on the official form | No, it must be sent by registered post | No, it must cite the section of the Act | No special form or wording is required.
? A person objects to receiving marketing messages. What must you do? | Stop at once | Continue until the campaign ends | Ask them to give reasons in writing | Stop only if they pay a fee | The objection to direct marketing is absolute.
? When does the right to erasure NOT apply? | Where the law requires the data to be kept | Where the data is no longer needed | Where consent is withdrawn and no other basis exists | Where the processing was unlawful | Accounting and AML records are examples.
? What is the right to restriction? | Processing is paused while the data is kept | The data is sold with restrictions | Access to the building is limited | The data subject is banned from the premises | It applies, for example, while accuracy is disputed.
? An access file contains another person's personal data. What do you do? | Mask it, unless disclosure is reasonable or agreed | Send everything as it is, since the requester asked for all of it | Refuse the whole request | Ask the Commissioner to send it | Other people's rights are protected too.
? What right exists for a decision made solely by a computer with significant effects? | Not to be subject to it, with safeguards such as human review | No right at all | The right to reprogram the computer | The right to be paid for the data | An automatic refusal of credit is an example.
? To whom can a person complain about a breach of their rights? | The Data Protection Commissioner | The Registrar of Companies | The Tourism Authority | The Redundancy Board | Compensation can also be sought before the courts.

## a5 | Security and data breaches | A
Keeping data safe, and what to do when something goes wrong.
@notes
- **The duty:** controllers and processors must take appropriate **technical and organisational measures** to prevent unauthorised access, alteration, disclosure, accidental loss and destruction, in proportion to the harm that could result and the nature of the data.
- **Technical measures:** strong unique passwords and a second factor, encryption of laptops, phones and backups, updates, antivirus, firewalls, access rights by role, logging, and tested backups.
- **Organisational measures:** policies, training, a clean desk, locked cabinets, visitor control, confidentiality clauses, checks on suppliers, and secure disposal (shredding paper, wiping devices).
- **Least privilege:** each person sees only the data needed for the job. Remove access the day someone leaves or changes role.
- **Most breaches are ordinary mistakes:** an email to the wrong recipient, addresses in "To" instead of "Bcc", a lost USB key, a file shared with "anyone with the link", papers in the bin, a phishing email answered.
- **A personal data breach** is a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data. Loss of availability (ransomware) counts too.
- **Notify the Commissioner** (section 25) without undue delay and, where feasible, **within 72 hours** of becoming aware. If later, explain the delay. The notification describes the breach, the data and people concerned, the likely consequences and the measures taken.
- **A processor** must notify the controller without undue delay.
- **Tell the individuals** (section 26) without undue delay where the breach is likely to result in a high risk to their rights and freedoms, in clear language, with advice on protecting themselves. It may not be required where the data was unintelligible, for example properly encrypted.
- **Keep a breach register** of every breach, reported or not: facts, effects and remedial action.
- **The first hour:** contain (recall the email, disable the account, isolate the machine), tell your manager and the data protection officer at once, preserve evidence, and do not hide it. Late reporting turns a mistake into an offence.
- **After the breach:** find the root cause and fix it, so that it does not happen again.
- **Try it:** write the five steps you would take in the hour after sending a customer list to the wrong person.
@q
? Within what time should a breach be notified to the Commissioner, where feasible? | 72 hours of becoming aware | 30 days after the year end | One year | Only when a customer complains | A later notification must explain the delay.
? Which is an organisational security measure? | Staff training | Disk encryption | A firewall | Antivirus software | Policies, clean desks and supplier checks are others.
? Which is a technical security measure? | Encryption of laptops | A confidentiality clause in a contract | A clean desk policy | Visitor sign-in at reception | Passwords, updates and backups are others.
? What does least privilege mean? | Each person sees only the data needed for the job | Junior staff have no rights at work until they are confirmed | Managers can see everything, always | Customers have the least access to service | It limits the damage of any mistake or attack.
? An email with customer data is sent to the wrong person. Is it a personal data breach? | Yes | No, as it was an accident | No, unless the recipient misuses it | Only if more than 100 people are concerned | Unauthorised disclosure by accident is a breach.
? Ransomware locks a clinic's patient files. Is this a personal data breach? | Yes, loss of availability counts | No, as nothing was stolen or published | Only if the ransom is paid | Only if the press reports it | Destruction and loss are covered too.
? When must the affected individuals be told of a breach? | When it is likely to result in a high risk to them | In every case, within one hour of the first sign of trouble | Never, to avoid panic | Only if the Commissioner pays for the letters | They need advice to protect themselves.
? What must a processor do on discovering a breach? | Notify the controller without undue delay | Notify nobody, as it is the controller's problem | Delete all the data at once | Wait for the end of the contract | The controller then notifies the Commissioner.
? What is the first thing to do on discovering a breach? | Contain it and report it internally at once | Wait to see whether anyone notices before taking any step | Delete the evidence | Blame a colleague on the group chat | Speed limits the harm.
? Which breaches go in the breach register? | Every breach, reported or not | Only those reported to the Commissioner | Only those caused by hackers | None, as registers are optional | It records facts, effects and remedial action.

## a6 | Accountability: registration, records, assessments and the data protection officer | A
The paperwork that proves compliance. Includes the 2026 Regulations in force on 1 January 2027.
@notes
- **Registration:** every controller and processor must **register with the Data Protection Office** before processing. Processing without registration is an offence. The certificate is valid for **three years** and must be renewed. Changes in the particulars must be notified.
- **Record of processing operations** (section 33): the controller keeps a record of all processing under its responsibility: purposes, categories of data subjects and data, recipients, transfers abroad, retention periods and security measures. It must be available to the Commissioner.
- **Data protection impact assessment (DPIA)** (section 34): before processing that is **likely to result in a high risk** to individuals, by reason of its nature, scope, context and purposes. Examples: large-scale use of special categories, systematic monitoring (CCTV in public areas, tracking), profiling with significant effects, and new technologies such as biometrics.
- **A DPIA contains:** a description of the processing and its purposes, an assessment of necessity and proportionality, the risks to individuals, and the measures to address them. If high risk remains, consult the Commissioner before starting.
- **Privacy by design and by default:** build protection in from the start of a project, and make the most protective setting the default.
- **The data protection officer (DPO):** every controller must designate an officer responsible for data protection compliance. Under the **2026 Regulations, in force since 1 January 2027,** the DPO must be a **member of staff** who holds a recognised data protection **certification**, the controller must send the DPO's particulars to the Office **within 14 days** of designation, and the DPO's **contact details must be published**. Breach is an offence (a fine of up to Rs 100,000 and up to 5 years' imprisonment).
- **The DPO's role:** to advise and train, monitor compliance, handle requests and breaches, advise on DPIAs and be the contact point for the Office and the public. The DPO needs independence, resources and access to management.
- **Processors:** use only processors that give sufficient guarantees, under a **written contract** binding them to act only on your instructions, keep data secure and confidential, and return or delete data at the end.
- **Policies and training:** a privacy policy, retention schedule, breach procedure and rights procedure, known to staff.
- **Audits:** the Commissioner may carry out security checks and compliance audits.
- **Try it:** check whether your organisation is registered, when its certificate expires and who its DPO is.
@q
? What must a controller do before it starts processing personal data? | Register with the Data Protection Office | Obtain a licence from the Bank of Mauritius | Publish its accounts in two newspapers | Nothing | Processing without registration is an offence.
? For how long is a registration certificate valid? | Three years | One month | Ten years | For life | It must be renewed.
? What is the record of processing operations? | A record of purposes, data, recipients, retention and security | A CCTV recording of the office | A list of staff birthdays | The minutes of board meetings | It must be available to the Commissioner.
? When is a DPIA required? | Before processing likely to result in a high risk | After every breach only, as part of the report to the board | Once every ten years | Only for paper files | Biometrics and large-scale monitoring are examples.
? A company plans fingerprint clocking for all staff. What should it do first? | A data protection impact assessment | Install it and see whether anyone objects | Ask staff to sign a blank form | Nothing, as fingerprints are not personal data | Biometric data is a special category.
? Under the 2026 Regulations, who must the DPO be? | A certified member of staff | Any outside consultant, with no qualification | The youngest employee | The company's largest customer | The rule has applied since 1 January 2027.
? Within what time must the DPO's particulars be sent to the Office? | 14 days of designation | Three years | 72 hours of a breach, as for notifications | No time limit | The contact details must also be published.
? What does privacy by default mean? | The most protective setting is the starting point | Customers must opt out of every use, one setting at a time | Privacy policies are optional | Data is public unless marked private | Protection should not depend on the person's action.
? What must govern the relationship with a processor? | A written contract | A handshake | Nothing, if the processor is well known | An advertisement | It binds the processor to the controller's instructions.
? Which is part of the DPO's role? | Advising and monitoring compliance | Approving the company's tax return | Selling customer data to partners | Setting staff salaries | The DPO is also the contact point for the Office.

## a7 | Sharing, transfers abroad, marketing, CCTV and staff data | A
Applying the rules to common situations.
@notes
- **Sharing with third parties:** you need a lawful basis, the person must have been told, and only what is necessary is shared. Requests from the police or authorities must rest on a legal power: ask for the request in writing and refer it to the DPO.
- **Transfers abroad** (section 36): personal data may be transferred to another country where the controller has provided the Commissioner with **proof of appropriate safeguards**, or the data subject has given **explicit consent** after being informed of the risks, or the transfer is **necessary** for a contract with or in the interest of the data subject, for reasons of public interest, for legal claims, or to protect vital interests.
- **Cloud services are often a transfer.** Know where your provider stores the data and put the safeguards (contract clauses) in place.
- **The Commissioner may prohibit or suspend** a transfer, or ask the controller to show the effectiveness of the safeguards.
- **Direct marketing:** email, SMS and calls promoting goods or services to a named person. Tell people at collection, give an easy way to refuse in every message, and stop at once on objection. Keep a suppression list so that an unsubscribed contact is not re-added.
- **Bought lists** are risky: you must be able to show that each person was informed and that there is a lawful basis.
- **CCTV:** have a clear purpose (security), place visible signs saying who operates it and why, avoid private areas (toilets, changing rooms), limit who can view, and keep recordings only for a short, set period (commonly around 30 days) unless needed for an incident. Audio recording is rarely justified.
- **Employee data:** collect what employment requires, keep health data apart with tight access, tell staff about any monitoring of email, internet or vehicles, and make it proportionate. Covert monitoring is only for exceptional cases.
- **Recruitment:** use CVs only for the vacancy, and delete those of unsuccessful candidates after a stated period unless they agree otherwise.
- **Photos and social media:** a photograph of an identifiable person is personal data. Get consent before publishing staff, customers or pupils, and take special care with children.
- **Websites:** a privacy notice, a cookie notice for non-essential cookies, and secure forms (HTTPS).
- **WhatsApp groups and personal devices:** work data on private phones is still the organisation's responsibility. Set rules.
- **Try it:** list every outside company that receives personal data from your organisation, and whether a contract covers it.
@q
? Which allows a transfer of personal data abroad? | Proof of appropriate safeguards given to the Commissioner | The recipient promising by phone to be careful | The data being sent at night | The foreign company being larger | Explicit informed consent and necessity for a contract are other routes.
? Why can using a cloud service be a transfer abroad? | The provider may store the data in another country | Clouds move across borders with the weather, and data with them | The internet is not regulated | Cloud data is never personal data | Know where the data is stored.
? What must every marketing message include? | An easy way to refuse further messages | The sender's bank details and tax number | A discount | The recipient's identity card number | Objection to direct marketing must be honoured at once.
? What is a suppression list for? | Making sure unsubscribed contacts are not added again | Hiding complaints from the Commissioner | Listing banned products | Recording staff absences | It keeps the objection effective over time.
? Where should CCTV never be placed? | In toilets and changing rooms | At the entrance to the building | Over the cash desk | In the car park | Private areas must be avoided.
? What must accompany CCTV? | Visible signs saying who operates it and why | A hidden microphone recording all conversations | A live stream on social media | A guard dog | Transparency applies to cameras too.
? A police officer phones asking for a customer's address. What should staff do? | Ask for the request in writing and refer it to the DPO | Give it at once, as it is the police | Refuse every request from any authority | Post the address on the station's page | Disclosure must rest on a legal power.
? How should an employer treat staff health data? | Keep it apart, with tight access | Pin sick notes on the notice board | Share it with the whole management team | Store it with the marketing files | It is a special category.
? What is needed before publishing a customer's photograph on social media? | The customer's consent | Nothing, if the photo is flattering | Only the photographer's agreement | A payment to the Data Protection Office | An identifiable image is personal data.
? An employer wants to monitor staff internet use. What is required? | Tell staff and keep it proportionate | Keep it secret in every case | Read all private messages as well | Nothing, as the equipment is the employer's | Covert monitoring is for exceptional cases only.

## a8 | Everyday practice, enforcement and a compliance plan | A
Habits for every desk, what happens when the law is broken, and where to start.
@notes
- **Ten everyday habits:** lock your screen. Check the recipient before you send. Use Bcc for group emails to customers. Do not leave papers on printers or desks. Shred, do not bin. Never share passwords. Verify the caller before giving information. Keep work data off personal accounts. Collect only what you need. Report mistakes immediately.
- **On the phone:** confirm identity with questions only the person could answer, and never read out a full record. Fraudsters *pretext* as customers, relatives or officials.
- **The Commissioner's powers:** to investigate complaints, require information, enter and search premises with a warrant, carry out audits, and issue **enforcement notices** requiring steps within a set time. Failing to comply with a notice is an offence.
- **Offences and penalties:** where no specific penalty is set, an offence under the Act is punishable by a fine of up to **Rs 200,000** and imprisonment of up to **5 years**. Offences include processing without registration, obstructing the Commissioner, unlawful disclosure of personal data, and breaching the DPO Regulations.
- **Who is liable:** the organisation, and also its officers where an offence was committed with their consent or through their neglect. An employee who takes or sells data commits an offence personally.
- **Civil claims:** a person who suffers damage can claim compensation before the courts.
- **The commercial cost** is often larger than the fine: lost customers, lost contracts with foreign partners, and the time taken to recover.
- **A starter plan for a small organisation:** 1. register and note the renewal date. 2. name and certify the DPO, notify and publish. 3. map the data (what, why, where, who, how long). 4. write the privacy notice and policies. 5. sign contracts with processors. 6. secure devices, accounts and paper. 7. set procedures for requests and breaches. 8. train everyone and repeat yearly.
- **Review** when something changes: a new system, a new supplier, a new use of data.
- **Sector rules add to the Act:** banking confidentiality, medical confidentiality, and AML record keeping.
- **Three questions before any use of personal data:** Would the person expect it? Do we need it? Is it safe?
- **Try it:** score your organisation from 0 to 2 on each of the eight steps of the starter plan.
@q
? Which is a good everyday habit? | Locking your screen when you leave your desk | Sharing your password with a trusted colleague | Leaving printouts on the printer overnight | Forwarding work files to a personal email | Small habits prevent most breaches.
? You email 200 customers at once. Which field should hold their addresses? | Bcc | To | Cc | The subject line | Otherwise every customer sees the others' addresses.
? A caller says he is a customer's husband and asks for her balance. What do you do? | Refuse, as he is not the data subject | Give it, as they are married and share a household | Give half of the information | Ask him to call back after hours | Pretexting as a relative is a common trick.
? What is an enforcement notice? | An order by the Commissioner to take steps within a set time | A notice on the door that CCTV is in use | A reminder to renew a trade licence | A warning from the employer to staff | Failing to comply is an offence.
? What is the general penalty for an offence under the Act? | Up to Rs 200,000 and 5 years | A verbal caution only, for the first ten offences | Rs 500 for each record | Loss of the right to vote | It applies where no specific penalty is set.
? An employee copies the customer list and sells it. Who commits an offence? | The employee, personally | Nobody, as the data belonged to the employer | Only the buyer | Only the customers | Unlawful disclosure is an offence.
? Can a company's officers be liable for its offence? | Yes, where it was committed with their consent or neglect | No, never, as only the company can be prosecuted | Only the company secretary | Only if they own shares | Liability can reach directors and managers.
? What is the first step of the starter plan? | Register with the Office and note the renewal date | Buy cyber insurance and stop there | Delete all customer data | Wait for a complaint | Registration comes before processing.
? What is data mapping? | Listing what data is held, why, where, by whom and how long | Drawing a map of the office | Tracking customers by GPS | Printing all the databases | It is the basis of the record of processing.
? When should data protection be reviewed? | When a system, supplier or use of data changes | Only after a fine or a complaint in the newspapers | Never, once registered | Every fifty years | Change brings new risks.
`;
