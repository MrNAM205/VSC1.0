import { Script } from '../types';

export const SCRIPTS: Script[] = [
    {
        id: 'court-opening-pro-se',
        title: 'Courtroom Opening (Pro Se)',
        category: 'COURT',
        description: 'Standard opening statement to establish standing and reserve rights without being belligerent.',
        tags: ['pro-se', 'opening', 'rights', 'status', 'carl-miller'],
        content: `Your Honor,

I am [Your Name], appearing in propria persona (in my own person), sui juris.

I am here to address this matter lawfully and respectfully.

I reserve all my rights, including those protected by the Constitution of this State and the United States Constitution, specifically my right to due process and my right not to be compelled to testify against myself.

I respectfully request that the court clarify for the record the nature of this proceeding: is this an Article III judicial proceeding operating under the Common Law, or an administrative hearing operating under statutes?`,
        tips: [
            "Stand up straight. Do not slouch.",
            "Make eye contact with the Judge, not the clerk.",
            "Speak slowly and clearly. Do not rush.",
            "If interrupted, stop speaking immediately and wait.",
            "Do not argue; ask questions."
        ]
    },
    {
        id: 'court-jurisdiction-inquiry',
        title: 'Jurisdiction Inquiry (Special Appearance)',
        category: 'COURT',
        description: 'Method to challenge jurisdiction by asking for the record rather than making a motion to dismiss immediately.',
        tags: ['jurisdiction', 'special-appearance', 'authority', 'dismissal'],
        content: `Your Honor,

Before we proceed, I am appearing by Special Appearance solely to inquire into the jurisdiction of this court over the subject matter and my person.

I respectfully request the court to state for the record the specific statute or regulation that confers jurisdiction in this matter.

I am not refusing to participate; I am exercising due diligence to ensure this proceeding is conducted according to the Law of the Land.

Does the court have a signed affidavit of complaint from an injured party? If so, I request to see it immediately.`,
        tips: [
            "This is risky if not done politely.",
            "The Judge may get annoyed. Remain calm.",
            "If they say 'Sit down', ask: 'Am I being detained?'",
            "Focus on 'Subject Matter Jurisdiction' first."
        ]
    },
    {
        id: 'court-motion-dismiss',
        title: 'Verbal Motion to Dismiss',
        category: 'COURT',
        description: 'A formal verbal motion when the prosecution fails to provide a witness or affidavit.',
        tags: ['dismissal', 'motion', 'evidence', '6th-amendment'],
        content: `Your Honor,

I move to dismiss this case with prejudice for lack of subject matter jurisdiction and failure to state a claim upon which relief can be granted.

The prosecution has failed to produce an injured party or a verified complaint signed under penalty of perjury. 

Without a witness to confront, as guaranteed by the 6th Amendment, this proceeding is hearsay.

I demand the case be dismissed and the record expunged.`,
        tips: [
            "Make this motion AFTER the prosecution fails to produce a witness.",
            "Use 'With Prejudice' so they cannot refile.",
            "Be firm but respectful."
        ]
    },
    {
        id: 'phone-debt-collector',
        title: 'Debt Collector Validation (Phone)',
        category: 'PHONE',
        description: 'Script for handling aggressive debt collectors while asserting FDCPA rights.',
        tags: ['debt', 'fdcpa', 'validation', 'privacy'],
        content: `(Answer the phone)
"Hello. Who is calling?"

(Collector speaks...)

"I am advising you that this call is being recorded for quality assurance and legal purposes."

"I dispute this debt in its entirety."

"I am requesting validation of this debt pursuant to the Fair Debt Collection Practices Act (15 USC 1692g). Please mail me the original contract with my wet-ink signature, and a full accounting of the ledger."

"Until such validation is received, cease and desist all telephone communication. Contact me by mail only at [Your Address]."

"Have a good day." (Hang up)`,
        tips: [
            "Do not admit to owing the debt.",
            "Do not give your DOB or SSN for 'verification'.",
            "Be firm, say the script, and hang up.",
            "Log the time and date of the call immediately."
        ]
    },
    {
        id: 'phone-utility-definition',
        title: 'Utility Company (Service Definition)',
        category: 'PHONE',
        description: 'Inquiry regarding "customer" vs "beneficiary" status.',
        tags: ['utility', 'definitions', 'contract'],
        content: `(Speaking to Representative)

"Good morning. I am reviewing my records and noticed the terminology used on my statement."

"Can you please point me to the section of your Terms of Service that defines 'Customer'?"

"I am inquiring if my account is held in the name of a natural person, or if it is an account for the legal fiction/strawman?"

"I would like to ensure that I am not waiving any rights by paying this 'bill' versus 'discharging' an obligation. Can you transfer me to your legal or compliance department?"`,
        tips: [
            "Front-line support will likely not understand.",
            "The goal is to get transferred to Legal or a Supervisor.",
            "Be polite but persistent.",
            "Ask for the 'Tariff' or 'Charter' governing the utility."
        ]
    },
    {
        id: 'police-traffic-stop',
        title: 'Traffic Stop Interaction',
        category: 'PHONE',
        description: 'Script for roadside interaction to preserve rights.',
        tags: ['travel', 'rights', 'police', '5th-amendment', '4th-amendment'],
        content: `(Keep window rolled up partially. Hands on wheel.)

Officer: "License and registration."

You: "Hello Officer. Am I being detained, or am I free to go?"

Officer: "I stopped you for..."

You: "I understand. I am invoking my 5th Amendment right to remain silent. I do not consent to any searches."

You: "Here is the documentation required by law." (Hand over documents through cracked window).

You: "I do not answer questions."

(If asked to step out): "I will comply under duress and threat of arrest, but I do not consent to any search of my person or property."`,
        tips: [
            "Do not argue roadside.",
            "Record the interaction if legal in your state.",
            "Never physically resist.",
            "The fight happens in court, not on the side of the road."
        ]
    },
    {
        id: 'police-home-knock',
        title: 'Police at Door (Knock & Talk)',
        category: 'PHONE',
        description: 'Handling police presence at your private residence without a warrant.',
        tags: ['privacy', 'home', '4th-amendment', 'warrant'],
        content: `(Do not open the door. Speak through the closed door or window.)

You: "Can I help you?"

Officer: "We need to talk to you / We need to come inside."

You: "Do you have a warrant signed by a judge?"

(If No):
You: "Then I do not consent to any search or entry. Please leave my property immediately."

(If Yes):
You: "Please slide it under the door or hold it up to the window so I can read it."

(Verify the address and name on the warrant. If valid, you must comply, but state):
You: "I am complying under duress. I do not consent to any search beyond the specific scope of this warrant."`,
        tips: [
            "Never open the door unless they have a warrant.",
            "Simply opening the door can be interpreted as 'implied consent'.",
            "Be polite but firm: 'I cannot help you without a warrant.'"
        ]
    },
    {
        id: 'commercial-bank-manager',
        title: 'Bank Manager (Trust Account)',
        category: 'COMMERCIAL',
        description: 'Opening a private trust account without yielding sovereignty.',
        tags: ['banking', 'trust', 'privacy', 'commercial'],
        content: `(Meeting with Manager)

"I am here to open a non-interest bearing demand deposit account for a Private Trust."

"Here is the Certificate of Trust and my authority as Trustee."

(If they ask for SSN):
"The Trust has its own EIN. It is a separate legal entity. I am the Trustee, not the account holder."

"Please ensure the account is titled exactly as written on the Certificate. I require a signature card that reflects my capacity as Trustee, not as an individual."

"I am ready to fund the account with this initial deposit."`,
        tips: [
            "Dress professionally (Suit/Tie).",
            "Bring your 'Binder' with Trust docs and EIN letter.",
            "If the manager is unsure, ask them to call their 'Back Office' or 'Legal' for verification.",
            "Do not get angry; banks are private businesses."
        ]
    },
    {
        id: 'phone-vital-records-file-no',
        title: 'Vital Records (File Number Inquiry)',
        category: 'PHONE',
        description: 'Script to request the specific State File Number from the Long Form certificate.',
        tags: ['vital-records', 'identifiers', 'status', 'admin'],
        content: `(Calling State Vital Statistics Office)

"Good morning. I am calling regarding a vital record for which I am the authorized registrant."

"I need to order a certified copy of the 'Long Form' or 'Book Copy' of my birth record. I specifically require the copy that shows the State File Number and the Registrar's signature."

"The 'Short Form' or 'Abstract' is not sufficient for my administrative process."

"Can you verify if the copy you issue includes the File Number, typically found in the upper right corner?"`,
        tips: [
            "Be polite; clerks are gatekeepers.",
            "If they say they only issue the 'Computer Abstract', ask for the 'Vault Copy' or 'Photostatic Copy'.",
            "This File Number is critical for your Status Affidavit."
        ]
    },
    {
        id: 'phone-cusip-inquiry',
        title: 'Broker/Securities (CUSIP Inquiry)',
        category: 'PHONE',
        description: 'Advanced inquiry to locate financial identifiers associated with the estate.',
        tags: ['finance', 'cusip', 'identifiers', 'advanced'],
        content: `(Calling a Brokerage or Securities Desk)

"Hello. I am conducting an audit of a private estate portfolio."

"I am trying to locate the CUSIP number associated with a specific instrument issued in [Year of Birth] by the State of [Birth State]."

"The instrument would be registered under the name [NAME IN ALL CAPS]."

"Can you assist me in looking up this identifier on the terminal, or direct me to the appropriate department for bond identification?"`,
        tips: [
            "This is high-friction. Many brokers will not understand or will refuse.",
            "Do not use words like 'Strawman' or 'Sovereign'. Use 'Estate Audit' or 'Portfolio'.",
            "If they cannot help, thank them and hang up. Do not argue."
        ]
    }
];