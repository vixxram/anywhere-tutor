// Cybersecurity Awareness. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Mauritian references: Data Protection Act 2017, Cybersecurity and Cybercrime Act 2021, CERT-MU and its MAUCORS reporting system. Checked January 2027.
export const CYBER = `
## a1 | Why attackers want you | A
What is at stake, who attacks, and why every employee is part of the defence.
@notes
- **Cybersecurity** protects information and systems from theft, damage and disruption. It is about people and habits as much as technology.
- **What attackers want:** money (fraudulent transfers, ransom), data to sell (customer lists, identity documents, card numbers), access to reach a bigger target, or disruption.
- **The CIA triad:** *Confidentiality* (only the right people can see it), *Integrity* (it has not been altered), *Availability* (it is there when needed). Every incident harms at least one.
- **Most attacks start with a person:** a click on a link, a reused password, a payment made on a false instruction. Attackers target people because it is easier than breaking technology.
- **You are a target** whatever your job. A receptionist's mailbox can be used to send convincing fraud to the finance team.
- **Who attacks:** organised criminals (by far the most common), insiders (careless or malicious), activists and state groups. Most attacks are automated and not personal.
- **Threat, vulnerability, risk:** a *threat* is something that could cause harm. A *vulnerability* is a weakness. *Risk* is the chance and the impact of the threat using the weakness.
- **Defence in depth:** several layers (training, passwords, two-step verification, updates, backups, monitoring), so that one failure is not a disaster.
- **The law in Mauritius:** the *Cybersecurity and Cybercrime Act 2021* makes offences of unauthorised access, interference with data and systems, computer fraud and more. The *Data Protection Act 2017* requires organisations to keep personal data secure.
- **CERT-MU** is the national computer emergency response team. Incidents can be reported on its online system, MAUCORS.
- **Try it:** list the three most valuable kinds of information you handle at work. For each, say what would happen if it were stolen, changed or unavailable for a week.
@q
? What do most cyber criminals want? | Money | Fame among other attackers only | Free software for personal use | A job with the victim | Fraud, ransom and the sale of stolen data drive most attacks.
? In the CIA triad, what does integrity mean? | Information has not been wrongly altered | Information is kept from everyone except its owner | Systems are running when they are needed | Staff are honest | Integrity is about accuracy and trustworthiness.
? A ransomware attack locks every file for a week. Which part of the triad is hit most directly? | Availability | Confidentiality of the building's access cards | Integrity of the company's logo | None of the three | The information cannot be used when it is needed.
? Where do most successful attacks begin? | With a person's action | With a flaw in the electricity supply | With a broken screen or keyboard | With the weather | Clicks, weak passwords and false payment instructions open the door.
? Why would an attacker want a receptionist's mailbox? | To send convincing messages from inside the company | To read the lunch menu each day | Because receptionists always hold the strongest passwords in a company | There is no reason at all | A trusted internal sender makes fraud believable.
? What is a vulnerability? | A weakness that can be used | A person who attacks systems for money | The damage after an incident has happened | A security product | Unpatched software and reused passwords are examples.
? What does defence in depth mean? | Several layers of protection | One very strong password for the whole company | A firewall placed deep in the basement | Hiring the largest possible security team | If one layer fails, another still stands.
? Which Mauritian law creates offences such as unauthorised access to a computer system? | Cybersecurity and Cybercrime Act 2021 | Workers' Rights Act 2019, in its part on working time | Companies Act 2001, in its part on directors | Road Traffic Act | The 2021 Act replaced the earlier computer misuse law.
? What is CERT-MU? | The national computer emergency response team | A private antivirus company based abroad that sells to banks | A password manager sold to banks | A type of malware | It handles and advises on incidents and runs the MAUCORS reporting system.
? Which attacker is most common? | Organised criminals using automated tools | A lone genius who targets one person for years | Foreign armies attacking small shops | Competitors across the street | Most attacks are mass-produced and look for any weak victim.

## a2 | Phishing and social engineering | A
Spotting messages and calls designed to trick you.
@notes
- **Social engineering** is tricking a person into doing something: clicking, paying, or revealing information. It works on trust, fear, urgency and helpfulness.
- **Phishing** is a fraudulent email. *Smishing* uses SMS or WhatsApp. *Vishing* uses a phone call. *Spear phishing* is aimed at one person with details about them. *Quishing* hides the link in a QR code.
- **Warning signs:** urgency or threats ("your account will be closed today"), an unexpected request, a sender address that is slightly wrong, a link whose real address does not match, an unexpected attachment, a request for a password or a code, and offers too good to be true.
- **Check the link:** hover over it on a computer, or press and hold on a phone, to see the real address. Read the domain from the right: in \`mcb.secure-login.example.com\` the real site is example.com.
- **Common lures in Mauritius:** a parcel held at customs, a bank or Juice account "suspended", a tax refund, a job offer on WhatsApp, a prize, and a friend's hacked account asking for money.
- **Never share a one-time code (OTP).** A bank, a telecom operator or IT will not ask for it.
- **AI makes fakes better:** perfect grammar, cloned voices and fake video calls are now possible. Good language is no longer proof that a message is genuine.
- **Verify by another route:** call the person or organisation on a number you already know, not the one in the message.
- **If you clicked:** do not hide it. Report at once to IT or your manager, change the password, and watch the account. Speed limits the damage.
- **Report, do not just delete:** use the Report phishing button or forward to IT so that others are protected.
- **Try it:** look at the last five unexpected messages you received. For each, name the emotion it tried to use and the sign that gave it away.
@q
? What is social engineering? | Tricking a person into an action | Building a social media page for a company | Repairing a computer network remotely | Writing software in a team | It attacks human trust instead of technology.
? A text message says your parcel is held and asks you to pay Rs 45 through a link. What is this most likely? | Smishing | A normal customs process sent by text | Vishing, carried out by a courier | A software update | Fraud by SMS with a small fee is a common lure to steal card details.
? Which sign most strongly suggests phishing? | An urgent demand to act through a link | A greeting that uses your name correctly | A message sent during office hours | A signature with a phone number | Pressure is used to stop you thinking.
? In the address mcb.secure-login.example.com, which site would you really reach? | example.com | mcb | secure-login, which belongs to the bank | .com only | The real domain is the part just before the final .com, read from the right.
? Someone phones, says they are from your bank and asks for the code you just received by SMS. What should you do? | Refuse and hang up | Read out the code, since they called you first | Give only half of the code to be safe | Send the code by WhatsApp instead | A one-time code is never to be shared with anyone.
? Why is perfect grammar no longer proof that a message is genuine? | AI tools write fluent fakes | Criminals now employ only language teachers | Banks have begun making spelling mistakes | Spelling was never checked | Generated text, voice and video can be very convincing.
? Your "director" emails from a personal address asking for an urgent, secret transfer. What is the right step? | Confirm by calling the director on a known number | Pay at once, since it is urgent and confidential | Reply to the same email to ask whether it is real | Ask a colleague to pay instead | Replying to the attacker proves nothing. Use another channel.
? You clicked a suspicious link and entered your password. What now? | Report it at once and change the password | Say nothing and hope for the best | Wait a week to see whether anything happens | Delete the email and carry on | Quick reporting lets IT contain the damage.
? What is spear phishing? | Phishing aimed at one chosen person | Phishing sent to millions at random | A virus spread on USB sticks in a car park | A phone scam with a recorded voice | It uses personal details to be more convincing.
? Why report a phishing email instead of only deleting it? | Others can then be warned and protected | Deleting suspicious emails is against the law in Mauritius | Reporting earns a cash reward | It makes your inbox faster | The same message has probably reached colleagues.

## a3 | Passwords and two-step verification | A
Keeping accounts yours.
@notes
- **How passwords fall:** guessing (names, dates, 123456), *credential stuffing* (a password stolen from one site tried on others), phishing, and malware that records keystrokes.
- **Length beats complexity.** A passphrase of four or five unrelated words is strong and can be remembered. Avoid names, birthdays, your car plate and anything on your social media.
- **One account, one password.** Reuse is the biggest danger: a leak from a small website opens your email.
- **Your email password matters most.** Whoever controls your email can reset every other account.
- **Password manager:** an app that creates and stores a different strong password for every account, locked by one strong master password. Browser and phone managers are far better than reuse or sticky notes.
- **Multi-factor authentication (MFA)**, also called two-step verification: something you know (password) plus something you have (phone, security key) or are (fingerprint). It blocks most attacks that use stolen passwords.
- **Kinds of second step:** an authenticator app or a security key is stronger than SMS codes, but SMS is much better than nothing.
- **Passkeys** replace passwords with a key held on your device and unlocked by fingerprint, face or PIN. They cannot be phished in the usual way. Use them where offered.
- **MFA fatigue:** attackers who have your password send repeated approval prompts hoping you tap Approve. Never approve a sign-in you did not start, and report it.
- **Never share** passwords or codes, even with a colleague or IT. Do not write them on paper near the computer.
- **Change a password** when there is a reason: a breach, a suspicious sign-in, or after sharing it. Check the site haveibeenpwned.com to see whether your email appears in known leaks.
- **Try it:** turn on two-step verification for your main email account and your bank app. Count how many accounts share one password, and start replacing them.
@q
? Which is strongest? | A long passphrase of unrelated words | P@ssw0rd, with symbols replacing letters | Your child's name followed by the year | Eight random lowercase letters | Length adds more strength than a few symbol swaps.
? What is credential stuffing? | Trying passwords leaked from one site on other sites | Filling a form with invented names | Sending thousands of emails in one hour | Guessing the answer to a security question from a social media profile | It works because people reuse passwords.
? Which account most needs a unique, strong password and MFA? | Your email | A news site you read | A recipe forum | An online radio | Email can be used to reset almost every other account.
? What does a password manager do? | Creates and stores a different password for each account | Sends a copy of all your passwords to your manager at work every month | Removes the need for any password at all | Shares passwords with your team by default | You remember one strong master password.
? What is multi-factor authentication? | A password plus a second proof, such as your phone | Two different passwords typed one after the other on the same screen | A password that is changed each month | A longer user name | The factors must be of different kinds.
? Which second step is generally strongest? | A security key or authenticator app | A code sent by SMS | A security question about your school | An email to the same mailbox | SMS can be intercepted or redirected, but is still better than none.
? Your phone shows a sign-in approval request you did not start. What should you do? | Deny it and report it | Approve it so that it stops appearing | Ignore it and keep working all day | Approve it once and then change nothing | Someone has your password and is trying to get in.
? What is a passkey? | A sign-in key held on your device, unlocked by fingerprint, face or PIN | A very long password written on paper and kept in a locked drawer at home | A master password for a manager app | A code sent by SMS every time | Passkeys resist phishing because no secret is typed into a site.
? IT support asks for your password to fix your computer. What is right? | Do not give it | Give it, since IT is trusted by everyone | Give it by email only, never by phone | Write it on a note for them | Genuine support staff do not need your password.
? When should you change a password? | After a breach or a suspicious sign-in | Every day before lunch, as a habit, whatever happens | Never, once it is strong enough | Only when the keyboard is replaced | Change it when there is a reason to think it is known.

## a4 | Malware, ransomware and updates | A
What malicious software does, how it arrives and how to keep it out.
@notes
- **Malware** is software made to harm. *Viruses* and *worms* spread. *Trojans* pretend to be useful. *Spyware* and *keyloggers* watch you. *Ransomware* encrypts your files and demands payment.
- **How it arrives:** email attachments and links, fake downloads and cracked software, malicious adverts, infected USB devices, and unpatched software exposed to the internet.
- **Risky attachments:** files that ask you to *Enable content* or *Enable macros*, and files ending in .exe, .scr, .js, .iso or .zip from unexpected senders. An invoice you did not expect is a classic lure.
- **Updates (patches)** fix known security holes. Attackers scan for machines that have not installed them. Turn on automatic updates for the operating system, browser and apps, and restart when asked.
- **Unsupported software** no longer gets fixes. An old Windows version or an old phone is a standing risk.
- **Antivirus** (such as the built-in Windows Security) blocks known malware. Keep it on. It is one layer, not a guarantee.
- **Install only from official sources,** and only what you need. Pirated software is a common carrier of malware.
- **Least privilege:** use a standard account for daily work, not an administrator account. Malware then has less power.
- **Ransomware response:** disconnect the machine from the network (unplug the cable, turn off Wi-Fi), do not switch it off unless told to, and call IT at once. Authorities advise against paying: there is no guarantee and it funds more crime.
- **Backups beat ransomware,** provided one copy is offline or cannot be altered, and that restoring has been tested.
- **Signs of infection:** unusual slowness, pop-ups, programs you did not install, files renamed, the antivirus turned off, or friends receiving messages you did not send.
- **Try it:** check that automatic updates are on for your computer and your phone. Find the date of your last backup.
@q
? What does ransomware do? | Encrypts files and demands payment | Speeds up the computer in return for a fee | Shows adverts only, without touching files | Updates the antivirus automatically | Victims are told to pay for a key.
? Why are updates important for security? | They fix known holes that attackers look for | They change the colours of the desktop | They are needed only to keep the software licence valid | They remove old documents | Unpatched machines are found by automated scans.
? A Word attachment from an unknown sender asks you to Enable content. What should you do? | Not enable it, and report the email | Enable it to see what the document says | Forward it to a colleague to open | Save it to the shared drive first | Macros are a common way to install malware.
? What is a trojan? | Malware that pretends to be useful software | A backup stored on tape in another building | A type of strong password | A firewall rule | The name comes from the wooden horse.
? What is the risk of pirated software? | It often carries malware and gets no updates | It always runs faster than the original | It can never be installed on a work computer by anyone | It has no risk if it is popular | Cracked installers are a favourite carrier.
? Your screen shows a ransom note. What is the first action? | Disconnect from the network and call IT | Pay quickly before the price rises | Restart the computer several times | Email the attacker to negotiate a lower price | Isolation stops the spread to shared drives and other machines.
? Why use a standard account instead of an administrator account for daily work? | Malware gets less power | Administrator accounts cannot open email | Standard accounts never need passwords | It makes the screen brighter | This is the principle of least privilege.
? What makes a backup useful against ransomware? | A copy is offline and restoring has been tested | It is kept on the same disk and in the same folder as the originals | It was made once, five years ago | It is shared with everyone by a public link | Ransomware also encrypts connected backups.
? What does unsupported software mean? | It no longer receives security fixes | It is free of charge from now on | It cannot be opened by more than one user | It runs only without internet | Newly found holes stay open for ever.
? Which is a sign of possible infection? | The antivirus has been turned off without your action | The computer asks for your password when it starts up in the morning | A colleague sends a calendar invitation | The battery is at 80% | Malware often disables protection first.

## a5 | Devices, Wi-Fi and working away from the office | A
Protecting laptops, phones and data at home and on the move.
@notes
- **Lock it:** lock the screen whenever you leave (\`Windows+L\`). Set phones and laptops to lock automatically after a few minutes, with a PIN, fingerprint or face.
- **Encrypt it:** full-disk encryption (BitLocker on Windows, FileVault on Mac, on by default on modern phones) makes a lost device unreadable without the password.
- **Lost or stolen:** report at once so that IT can lock or wipe it remotely. Turn on *Find my device*.
- **Phones are computers.** Update them, install apps only from the official store, review app permissions (does a torch app need your contacts?), and do not "jailbreak" or "root" them.
- **Home Wi-Fi:** change the router's default administrator password, use WPA2 or WPA3 with a strong Wi-Fi password, update the router, and put visitors on a guest network.
- **Public Wi-Fi** (cafés, hotels, airports): others may watch or imitate the network. Use your phone's hotspot or the company VPN for work. Check the exact network name with staff.
- **VPN:** an encrypted tunnel to the company network or a trusted provider. It protects traffic on untrusted networks. It does not make unsafe sites safe.
- **Shoulder surfing:** people can read screens on a bus or plane. Use a privacy filter and do not discuss confidential matters in public.
- **USB and charging:** do not use unknown USB sticks. Prefer your own charger and a wall socket to public USB charging ports.
- **Personal and work apart:** do not forward work files to personal email or personal cloud accounts. Follow the company's policy on personal devices (BYOD).
- **Dispose safely:** wipe devices before selling or recycling. Deleting files is not enough.
- **Try it:** check that your laptop and phone lock automatically and are encrypted. Log in to your home router and confirm the administrator password is not the default.
@q
? What does full-disk encryption protect against? | Someone reading a lost or stolen device | Phishing emails arriving in the inbox of a colleague | Slow internet connections at home | Weak passwords on websites | Without the key, the disk's content is unreadable.
? Your work laptop is stolen from your car. What should you do first? | Report it to IT and your manager at once | Wait a few days in case it is returned | Buy a replacement quietly with your own money | Post about it on social media | IT can lock or wipe it and reset your accounts.
? What is the safest way to do confidential work in a café? | Use your phone's hotspot or the company VPN | Join the open network with the strongest signal | Ask a stranger for their password | Turn off the laptop's firewall for speed | Open networks can be watched or faked.
? What should you change first on a new home router? | The default administrator password | The colour of its lights | The position of its antenna | The name of your internet provider | Default passwords are published and known to attackers.
? What does a VPN do? | Encrypts your traffic through a trusted tunnel | Removes viruses from the files you download at home | Makes every website safe to use | Doubles your internet speed | It protects data in transit on untrusted networks.
? A torch app asks for access to your contacts and messages. What does this suggest? | It requests more than it needs | It is a high-quality app | It is required by law | Nothing unusual, as all apps ask this | Excess permissions can be used to collect data.
? What is shoulder surfing? | Reading someone's screen or keyboard over their shoulder | Sending fraud by SMS | Guessing passwords with software | Following a person through a door without a badge of your own | A privacy filter and awareness reduce it.
? Why avoid forwarding work files to your personal email? | The company loses control and protection of the data | Personal email accounts cannot receive attachments from a company | It is slower than printing | Personal accounts delete files weekly | Personal accounts are outside the company's safeguards.
? What should be done before a company phone is sold or recycled? | Wipe it properly | Delete the photos only | Remove the cover | Turn the volume down | A factory reset on an encrypted device removes access to the data.
? Which Wi-Fi security setting should a home network use? | WPA2 or WPA3 with a strong password | An open network with no password at all | WEP, the oldest available option | A hidden name and no password | Older or open settings can be broken or watched.

## a6 | Handling information with care | A
Classifying, sharing and disposing of data, including personal data.
@notes
- **Classify information:** a simple scheme is *Public* (anyone may see it), *Internal* (staff only), *Confidential* (limited to those who need it) and *Restricted* (the most sensitive). Handle each according to its label.
- **Need to know:** share information only with people who need it for their work, and only the part they need.
- **Personal data** is any information about an identifiable living person: name, ID number, phone, email, photo, location, salary, health. The **Data Protection Act 2017** requires it to be collected fairly, used for the stated purpose, kept accurate and secure, and not kept longer than needed.
- **Special categories** (health, ethnic origin, religion, political opinion, biometric data and others) need extra care.
- **Sending:** check the recipient before you press Send. Auto-complete chooses wrong names. Use *Bcc* for a message to many outside people. Share a link with named people instead of attaching, and protect very sensitive files with a password sent by another channel.
- **Cloud sharing:** "Anyone with the link" means anyone. Prefer named people, set an expiry date, and review what you have shared.
- **Clear desk, clear screen:** lock papers away, collect printouts at once and wipe whiteboards. Shred confidential paper.
- **Phones and calls:** confirm who you are speaking to before giving information. Do not discuss clients in lifts, taxis or restaurants.
- **AI tools and online translators:** do not paste confidential or personal data into public tools.
- **Data breach:** loss, theft, or wrong disclosure of personal data. Report it internally *at once*. The controller must notify the Data Protection Commissioner without undue delay and, where feasible, within 72 hours of becoming aware.
- **Retention and disposal:** keep records for the period in the company's policy, then delete or destroy them securely.
- **Try it:** look at your last ten sent emails with attachments. Was each recipient right? Could any have been a link with limited access?
@q
? Which is personal data? | An employee's phone number | The company's published price list | The weather forecast | A product code | It relates to an identifiable person.
? What does "need to know" mean? | Share only with people who need it for their work | Everyone needs to know everything | Only managers may know anything | Nobody may be told anything at all, whatever their job | It limits exposure of information.
? You must email a newsletter to 200 customers from your mailbox. Where do their addresses go? | Bcc | To | Cc | In the subject line | Otherwise every customer sees the others' addresses.
? What does "Anyone with the link" mean on a shared file? | Any person who obtains the link can open it | Only colleagues in your own team can open it, after signing in | Only you can open it, from any device | The file is encrypted | Links get forwarded. Prefer named people.
? You sent a salary file to the wrong person outside the company. What should you do? | Report it internally at once | Recall the email and tell nobody | Wait to see whether the person replies | Delete it from your Sent folder | It is a personal data breach and the clock for notification starts.
? Within what time must a controller notify the Data Protection Commissioner of a personal data breach, where feasible? | 72 hours of becoming aware | 30 working days from the end of the month | One year | There is no time limit | The Data Protection Act 2017 requires notification without undue delay.
? How should confidential paper be disposed of? | Shredded | Placed in the ordinary bin | Left in the printer tray | Taken home | Whole documents in bins can be read by anyone.
? Which is a special category of personal data? | Health information | A work email address | A job title | An office extension number | Special categories need stronger protection.
? Why is auto-complete in the To field a risk? | It can select the wrong person with a similar name | It encrypts the message so the recipient cannot read it | It blocks attachments | It slows the computer | Many breaches are simply emails sent to the wrong address.
? What does a clear desk policy require? | Papers locked away and printouts collected | An empty desk with no computer, phone or chair | No personal photos anywhere | Cleaning the keyboard daily | Visitors, cleaners and colleagues should not see confidential papers.

## a7 | Fraud that targets companies | A
Payment fraud, fake suppliers and impersonation of managers.
@notes
- **Business email compromise (BEC):** a criminal impersonates a director, supplier or lawyer by email to get a payment or data. There is often no malware, so filters do not catch it.
- **CEO fraud:** an "urgent and confidential" request from a senior person to pay a new beneficiary, buy gift cards or send staff data. The sender address is spoofed or a look-alike.
- **Supplier bank detail change:** an email says the supplier's bank account has changed. The next real invoice is paid to the criminal.
- **The control:** verify any new or changed bank details by calling a number already on file, not the number in the email. Have two people approve (maker and checker).
- **Invoice fraud:** false or duplicated invoices, or real ones altered. Match each invoice to a purchase order and a delivery.
- **Payroll diversion:** a message asks HR to change an employee's salary account. Confirm with the employee in person or by a known number.
- **Look-alike domains:** \`company-mu.com\` for \`company.mu\`, or an \`rn\` that looks like \`m\`. Read the sender's address character by character when money is involved.
- **Mailbox takeover:** attackers who steal an email password read the mailbox, add a hidden forwarding rule and strike at the right moment in a real conversation. MFA prevents most of this.
- **Deepfake calls:** voices and video can be cloned. Agree a call-back procedure or a code word for payment approvals.
- **Pressure is the tell:** secrecy, urgency, and a request to bypass the usual process. No genuine director will object to a control.
- **If a fraudulent payment was made:** call your bank at once to try to recall it, inform management, report to the police (the cybercrime unit) and to CERT-MU, and keep all messages as evidence.
- **Try it:** write down your organisation's process for changing a supplier's bank details. Is there an independent call-back? Are two people needed?
@q
? What is business email compromise? | Impersonation by email to obtain a payment or data | A virus that deletes the mail server and every mailbox on it | A long delay in email delivery | A marketing email sent to customers | It relies on trust and process gaps more than on malware.
? A supplier emails new bank details. What is the right control? | Call the supplier on a number already on file | Reply to the email to ask whether it is genuine | Call the number written in the email | Pay a small amount first as a test | The email and its phone number may both belong to the criminal.
? What does maker and checker mean? | One person prepares a payment and another approves it | The same senior person prepares and then approves the payment alone | The bank prepares and approves all payments | Payments are made without any approval | Two people make fraud and error harder.
? Which request should raise most suspicion? | An urgent, secret payment to a new beneficiary | A monthly rent payment on the usual date | A payroll run on the usual day | A refund to a known customer, approved last week by two managers | Urgency, secrecy and a new account are the pattern of fraud.
? What is a look-alike domain? | An address made to resemble a real one | A second office of the same company | A domain registered by the government for a ministry | An expired web address | One changed character is easy to miss.
? Why does MFA matter for email in the fight against payment fraud? | It blocks most mailbox takeovers | It checks the figures on every invoice | It calls the supplier for you | It removes the need for approvals | Attackers use stolen mailboxes to insert false instructions into real threads.
? An employee emails HR to change their salary account. What should HR do? | Confirm with the employee directly | Make the change the same hour | Ask the new bank by email | Reply asking for the old account number | Payroll diversion uses impersonated staff.
? A fraudulent transfer left the account an hour ago. What is the most urgent step? | Call the bank to try to recall it | Wait for the monthly statement | Delete the emails that caused it so nobody is blamed | Blame the person who paid | Speed is decisive in freezing funds.
? How can a company guard against cloned voices asking for payments? | A call-back procedure or an agreed code word | Trusting any familiar voice on the phone or in a video call | Banning all telephone calls | Recording every call without checking | Verification by an independent route defeats impersonation.
? What should be checked before paying an invoice? | That it matches an order and a delivery | That it is printed in colour | That it arrived by email | That the amount is round | The three-way match catches false and duplicate invoices.

## a8 | Reporting incidents and building good habits | A
What to do when something goes wrong, and the daily routine that prevents it.
@notes
- **An incident** is any event that harms or may harm security: a clicked link, a lost device, a wrong email, malware, an unknown person in the office, a suspicious call.
- **Report fast, without fear.** The first hour matters. A good organisation thanks people who report, including when they made the mistake. Hiding an incident is what turns a small problem into a large one.
- **What to report:** what happened, when, which device and account, what you saw and what you did. Take a photo or screenshot. Do not investigate by yourself or delete evidence.
- **Who to tell:** IT or the security contact, your manager, and the data protection officer if personal data is involved. Know the phone number, since email may be down.
- **National channels:** CERT-MU's MAUCORS online reporting system for cyber incidents, the police cybercrime unit for offences, your bank for fraud, and the Data Protection Office for personal data breaches.
- **Physical security:** wear your badge, do not let strangers follow you through a door (*tailgating*), escort visitors and challenge politely: "Can I help you?"
- **Social media:** do not post photos of your screen, badge or office plans. Details about your job and colleagues help attackers write convincing messages.
- **Leaving and moving:** return devices, and access should be removed the day someone leaves or changes role.
- **Daily habits:** think before you click, verify requests for money or data, use unique passwords and MFA, lock your screen, update, back up, and report.
- **Security is everyone's job.** Technology cannot stop a person who is persuaded to open the door.
- **Try it:** find out today who you must call to report an incident and save the number in your phone. Write your own seven-line security checklist and pin it at your desk.
@q
? Which of these is a security incident to report? | A work phone left in a taxi | A colleague arriving late for the third time | A printer out of paper | A meeting that overran | A lost device may expose data and accounts.
? Why report quickly even if you caused the problem? | Early action limits the damage | Reports are counted for a prize | Late reports are not accepted | It moves the blame to IT | Delay gives attackers time.
? What should you avoid after discovering an incident? | Deleting evidence or investigating alone | Writing down what you saw, with the time and date | Telling your manager | Taking a screenshot | Evidence helps the response and any later inquiry.
? What is tailgating? | Following an authorised person through a secure door | Sending repeated emails to one person until they reply to you | Driving too close to the office gate | Copying a badge design | Politely ask strangers who they are visiting.
? Why keep the incident phone number saved outside your email? | Email may be unavailable during an incident | Phone calls to the IT team are always free | Numbers are secret | IT does not read email | Ransomware or an outage can take email down.
? When should a leaver's access be removed? | On the day they leave | After the next yearly audit | When their replacement asks | Never, in case they return | Old accounts are an open door.
? Why is posting a photo of your desk risky? | It may show screens, badges or documents | Photos use too much storage on the phone | Desks are copyrighted | It breaks the camera | Attackers collect such details.
? A stranger without a badge is walking around the office. What is appropriate? | Politely ask whether you can help and who they are visiting | Ignore them, as it is not your job | Lock yourself in a meeting room | Give them your badge | A friendly challenge is an effective control.
? Where can a cyber incident be reported nationally in Mauritius? | CERT-MU's MAUCORS system | The Mauritius Meteorological Services | The Registrar of Companies only | A social media group | MAUCORS is the online incident reporting system.
? Which statement about security is true? | It is everyone's job | It is the job of IT alone | It is needed only in banks | It is solved by buying antivirus | People and habits are the strongest and weakest layer.
`;
