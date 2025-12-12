import { Template } from '../types';

export const TEMPLATES: Template[] = [
  // ... (Keep existing templates)
  {
    id: 'fee-schedule-notice',
    name: 'Copyright Notice & Fee Schedule',
    description: 'Establishes a private commercial contract with agents who violate rights.',
    jurisdiction: 'Common Law / Commercial',
    discernment: {
        lawful: "Based on contract law: 'Notice to Agent is Notice to Principal'. Implied contract by performance.",
        contested: "Courts often ignore 'Fee Schedules' unless perfected as a judgment. It is an offensive administrative tool, not a magic shield.",
        utility: "Creates a liability record for the agent. Can be used to demand set-off.",
        outcome: "Agent is noticed of personal liability."
    },
    instructions: [
        "Customize the fee schedule with specific violations (e.g., 'Unlawful Stop').",
        "Post this notice publicly or serve it to the agent/agency.",
        "If violated, send an Invoice.",
        "If Invoice is ignored, send Notice of Fault, then Notice of Default."
    ],
    fields: [
        { key: 'trust_name', label: 'Trust / Copyright Holder', placeholder: 'Trust Name', type: 'text'},
        { key: 'trustee', label: 'Trustee Name', placeholder: 'Your Name', type: 'text'},
        { key: 'fee_items', label: 'Fee Schedule Items', placeholder: '1. Violation: $Amount...', type: 'textarea'}
    ],
    content: `PUBLIC NOTICE OF COPYRIGHT & FEE SCHEDULE
    
NOTICE TO AGENT IS NOTICE TO PRINCIPAL
NOTICE TO PRINCIPAL IS NOTICE TO AGENT

Establishment of Common Law Copyright and Self-Executing Contract.

TRUST / COPYRIGHT HOLDER: {{trust_name}}
TRUSTEE / AUTHORIZED REP: {{trustee}}

1. COPYRIGHT CLAIM
All rights, title, and interest in the trade name, family name, and photos/images of the Authorized Representative are hereby copyrighted and held in the private trust. Any unauthorized use of said name or image (including but not limited to the issuance of summons, tickets, or bills) constitutes a copyright infringement.

2. CONSENSUAL CONTRACT
Any agent, officer, or entity who interacts with the Authorized Representative or the Trust Property after being notified of this schedule voluntarily agrees to the following fees. The act of detainment, questioning, or demands for property constitutes acceptance of this contract.

3. FEE SCHEDULE
The following penalties apply for unauthorized use or trespass upon rights:

{{fee_items}}

4. TERMS OF PAYMENT
Invoices for the above violations are due upon receipt. Failure to pay within 30 days will result in a Notice of Default and may be followed by a commercial lien filing (UCC-1) against the personal assets of the transgressing agent.

EXECUTED UNDER SEAL this date.

By: __________________________
    Authorized Representative
    All Rights Reserved, UCC 1-308`
  },
  {
    id: 'notice-appearance-pro-se',
    name: 'Notice of Appearance (Pro Se)',
    description: 'Formal notice entering a case in your own proper person.',
    jurisdiction: 'General / Civil Procedure',
    discernment: {
        lawful: "Standard procedural step to acknowledge jurisdiction for the purpose of defense while acting sui juris.",
        contested: "Refusing to 'appear' generally results in default judgment. 'Special Appearance' contests jurisdiction but has strict rules.",
        utility: "Ensures you receive all future filings and court dates.",
        outcome: "Clerk enters you as party of record; default judgment avoided."
    },
    instructions: [
        "File this IMMEDIATELY upon being served with a lawsuit.",
        "Serve a copy to the opposing counsel via Certified Mail.",
        "Do not sign 'Sovereign Citizen' or other pseudonyms; use your name, sui juris.",
        "Consider filing a Motion to Dismiss concurrently if grounds exist."
    ],
    fields: [
        { key: 'court_name', label: 'Court Name', placeholder: 'Circuit Court of Jefferson County', type: 'text'},
        { key: 'plaintiff', label: 'Plaintiff', placeholder: 'Bank / State', type: 'text'},
        { key: 'defendant', label: 'Defendant', placeholder: 'Your Name', type: 'text'},
        { key: 'case_no', label: 'Case Number', placeholder: 'CV-202X-XXXX', type: 'text'},
        { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date'}
    ],
    content: `IN THE {{court_name}}

{{plaintiff}},
    Plaintiff,
v.
{{defendant}},
    Defendant.

Case No.: {{case_no}}

NOTICE OF APPEARANCE PRO SE

COMES NOW the Defendant, {{defendant}}, in propria persona (Pro Se), and hereby enters appearance in the above-styled cause.

1. Defendant is appearing sui juris, representing himself/herself in this matter.
2. Please direct all future pleadings, notices, and correspondence to the undersigned at the address below.
3. This appearance does not waive any defenses related to service of process or personal jurisdiction which may be raised by separate motion.

Respectfully submitted this {{date}}.

__________________________
{{defendant}}, Defendant Pro Se
[Address]
[Phone]
[Email]`
  },
  {
    id: 'motion-dismiss-jurisdiction',
    name: 'Motion to Dismiss (Lack of Jurisdiction)',
    description: 'Strategic challenge to Subject Matter Jurisdiction and Standing.',
    jurisdiction: 'Civil Procedure / Common Law',
    discernment: {
        lawful: "A court without jurisdiction is a nullity. Jurisdiction must be proven, not assumed.",
        contested: "Claiming the court has no jurisdiction because of the 'gold fringe flag' (frivolous).",
        utility: "Stops the case cold until the Plaintiff proves they have the right to sue (Standing) and the Court has authority.",
        outcome: "Case dismissed or Plaintiff forced to show strict proof."
    },
    instructions: [
        "File by Special Appearance to avoid waiving jurisdiction.",
        "Focus on the Plaintiff's lack of Standing (no injury, no contract).",
        "Demand the 'Original Instrument' if it is a debt case.",
        "Set a hearing date."
    ],
    fields: [
        { key: 'court_name', label: 'Court Name', placeholder: 'District Court', type: 'text'},
        { key: 'plaintiff', label: 'Plaintiff', placeholder: 'Bank / State', type: 'text'},
        { key: 'defendant', label: 'Defendant', placeholder: 'Your Name', type: 'text'},
        { key: 'case_no', label: 'Case Number', placeholder: 'Case #', type: 'text'},
        { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date'}
    ],
    content: `IN THE {{court_name}}

{{plaintiff}},
    Plaintiff,
v.
{{defendant}},
    Defendant.

Case No.: {{case_no}}

MOTION TO DISMISS FOR LACK OF SUBJECT MATTER JURISDICTION
AND DEMAND FOR STRICT PROOF OF AUTHORITY

COMES NOW the Defendant, {{defendant}}, appearing by Special Appearance solely to challenge the jurisdiction of this Court, and moves to dismiss this action with prejudice.

I. GROUNDS FOR DISMISSAL
1. The Plaintiff has failed to establish Standing (Locus Standi). There is no evidence of a concrete injury-in-fact suffered by the Plaintiff.
2. The Plaintiff has failed to produce the Original Contract or Note bearing the Defendant's wet-ink signature, as required by the Best Evidence Rule and UCC 3-301.
3. Absent such proof, this Court lacks Subject Matter Jurisdiction to hear the controversy.

II. MEMORANDUM OF LAW
"Jurisdiction can be challenged at any time." (Basso v. U.P.L., 495 F.2d 55).
"Standing is a threshold issue... if the plaintiff has no standing, the court has no jurisdiction."

WHEREFORE, Defendant demands this case be dismissed.

Respectfully submitted,

__________________________
{{defendant}}, Sui Juris
By Special Appearance`
  },
  {
    id: 'judicial-notice',
    name: 'Request for Judicial Notice',
    description: 'Motion to place definitions and statutes into the record.',
    jurisdiction: 'Evidence Rule 201',
    discernment: {
        lawful: "Courts MUST take judicial notice of statutes and adjudicative facts (Fed. R. Evid. 201).",
        contested: "Demanding the court take notice of 'Bible law' or non-legal theories.",
        utility: "Forces the court to acknowledge specific definitions (like 'Negotiable Instrument') on the record.",
        outcome: "Judge grants or denies; if denied, it preserves the issue for appeal."
    },
    instructions: [
        "Select specific facts or laws from the Knowledge Corpus.",
        "Cite the specific Rule of Evidence (e.g., FRE 201 or State equivalent).",
        "Attach copies of the statutes/definitions as exhibits."
    ],
    fields: [
        { key: 'court_name', label: 'Court Name', placeholder: 'District Court', type: 'text'},
        { key: 'case_no', label: 'Case Number', placeholder: 'Case #', type: 'text'},
        { key: 'party_name', label: 'Party Name', placeholder: 'Your Name', type: 'text'},
        { key: 'facts', label: 'Facts/Laws to Notice', placeholder: '1. UCC 3-104 Definition of Negotiable Instrument...', type: 'textarea'}
    ],
    content: `IN THE {{court_name}}

Case No.: {{case_no}}

REQUEST FOR JUDICIAL NOTICE

COMES NOW {{party_name}}, pursuant to Rule 201 of the Rules of Evidence, and respectfully requests this Court take Judicial Notice of the following adjudicative facts and laws, which are capable of accurate and ready determination by resort to sources whose accuracy cannot reasonably be questioned:

{{facts}}

MEMORANDUM IN SUPPORT

1. Rule 201 mandates that the Court shall take judicial notice if requested by a party and supplied with the necessary information.
2. The cited authorities are standard statutes and recognized legal definitions (Black's Law Dictionary).

WHEREFORE, the undersigned requests this Court take Judicial Notice of the above.

__________________________
{{party_name}}`
  },
  {
    id: 'vital-record-request',
    name: 'Vital Record Request (Restricted)',
    description: 'Standard request for birth record under restricted access rules.',
    jurisdiction: 'Alabama',
    instructions: [
      "Complete the form with the Registrant's exact details.",
      "Print the generated letter.",
      "Enclose a check or money order for $15.00 payable to 'State Board of Health'.",
      "Include a photocopy of your valid government ID.",
      "Mail via Certified Mail to the address listed in the header.",
      "Track delivery and log the receipt in your Archive."
    ],
    fields: [
      { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date' },
      { key: 'sender_name', label: 'Your Name', placeholder: 'John Henry Doe', type: 'text', helpText: 'Your full legal name as authorized applicant.' },
      { key: 'sender_address', label: 'Your Address', placeholder: '123 Sovereign Ln', type: 'text' },
      { key: 'sender_city_state', label: 'City, State, ZIP', placeholder: 'Montgomery, AL 36104', type: 'text' },
      { key: 'registrant', label: 'Registrant Name', placeholder: 'Name on birth certificate', type: 'text', helpText: 'Name exactly as it appears on the birth record.' },
      { key: 'dob', label: 'Date of Birth', placeholder: 'YYYY-MM-DD', type: 'date' },
      { key: 'county', label: 'County of Birth', placeholder: 'e.g. Jefferson', type: 'text' },
      { key: 'parents', label: 'Parents Listed', placeholder: 'Father Name, Mother Maiden Name', type: 'text' },
      { key: 'relationship', label: 'Relationship', placeholder: 'Self / Parent', type: 'text', helpText: 'Must be immediate family or legal representative.' },
      { key: 'id_type', label: 'ID Provided', placeholder: 'e.g. Driver License #...', type: 'text' },
    ],
    content: `{{sender_name}}
{{sender_address}}
{{sender_city_state}}

Date: {{date}}

Alabama Department of Public Health
Center for Health Statistics
Office of Vital Records
P.O. Box 5625
Montgomery, AL 36103-5625

RE: Request for Certified Copy of Birth Record

Dear Registrar,

Pursuant to Ala. Code § 22‑9A‑21(f) and Administrative Rule 420‑7‑1‑.22, I hereby request a certified copy of the birth record for:

Registrant: {{registrant}}
Date of Birth: {{dob}}
County of Birth: {{county}}
Parent(s) Listed: {{parents}}

Relationship to Registrant: {{relationship}}
Identification Provided: {{id_type}}

Enclosed is the required fee of $15.00.

I affirm that I am an authorized applicant under Rule 420‑7‑1‑.22 and provide valid government identification as required.

Respectfully,

{{sender_name}}`
  },
  {
    id: 'mandamus-petition',
    name: 'Petition for Writ of Mandamus',
    description: 'Judicial remedy for Registrar refusal to perform duty.',
    jurisdiction: 'Alabama',
    instructions: [
      "Draft the Petition ensuring all facts are accurate.",
      "File with the Circuit Court Clerk in the county where the refusal occurred.",
      "Pay the civil filing fee (varies by county).",
      "Serve a copy on the State Registrar via Sheriff or Certified Mail.",
      "Request a hearing date from the Clerk.",
      "Bring your evidence (denial letter, proof of ID, application copy) to the hearing."
    ],
    fields: [
      { key: 'petitioner', label: 'Petitioner', placeholder: 'Your Name', type: 'text', helpText: 'You are the Petitioner.' },
      { key: 'county_court', label: 'County Court', placeholder: 'e.g. Montgomery', type: 'text', helpText: 'County where the agency is located or where you reside.' },
    ],
    content: `IN THE CIRCUIT COURT OF {{county_court}} COUNTY, ALABAMA

Petitioner: {{petitioner}}
Respondent: State Registrar, ADPH

PETITION FOR WRIT OF MANDAMUS

COMES NOW the Petitioner, and respectfully petitions this Court for a Writ of Mandamus compelling the State Registrar to issue a certified copy of the birth record, and states:

1. Petitioner has a clear legal right to the record under Ala. Code § 22‑9A‑21.
2. Respondent has an imperative duty to issue the record upon proper application.
3. Respondent has refused to perform said duty.
4. Petitioner has no other adequate remedy at law.

WHEREFORE, Petitioner prays this Court issue a Writ of Mandamus directing Respondent to issue the requested certificate.

Respectfully submitted,

{{petitioner}}
[Sovereign Petitioner]`
  },
  {
    id: 'ucc1-financing',
    name: 'UCC-1 Financing Statement',
    description: 'Lawful commercial debt filing.',
    jurisdiction: 'Alabama',
    instructions: [
      "Ensure Debtor and Secured Party are legally distinct entities.",
      "Do not use this for 'sovereign citizen' filings; only lawful commercial interests.",
      "File electronically via the Alabama Secretary of State website.",
      "Pay the filing fee ($20.00).",
      "Save the acknowledgment number in your Cockpit Archive."
    ],
    fields: [
      { key: 'debtor_name', label: 'Debtor Name', placeholder: 'STRAWMAN NAME', type: 'text', helpText: 'Usually the all-caps legal fiction name.' },
      { key: 'debtor_addr', label: 'Debtor Address', placeholder: 'Address', type: 'text' },
      { key: 'secured_party', label: 'Secured Party', placeholder: 'Living Man Name', type: 'text', helpText: 'Your name, typically in Upper/Lower case.' },
      { key: 'secured_addr', label: 'Secured Party Address', placeholder: 'Address', type: 'text' },
      { key: 'collateral', label: 'Collateral Description', placeholder: 'Describe collateral...', type: 'textarea', helpText: 'Be specific. General descriptions like "all assets" are valid under UCC 9-504.' },
    ],
    content: `UCC FINANCING STATEMENT

Debtor Name: {{debtor_name}}
Debtor Address: {{debtor_addr}}
Secured Party Name: {{secured_party}}
Secured Party Address: {{secured_addr}}

Collateral Description:
{{collateral}}

Filing Office: Alabama Secretary of State
Fee: $20.00 (electronic filing)

This filing complies with Ala. Code § 7‑9A‑516(b) and Rule 820‑4‑3‑.02. Debtor and Secured Party are distinct legal persons. No fraudulent or pseudolegal terms are included.

Signed by Secured Party: {{secured_party}}`
  },
  {
    id: 'false-lien-expunge',
    name: 'False Lien Expungement Petition',
    description: 'Petition under § 13A‑9‑12(e).',
    jurisdiction: 'Alabama',
    instructions: [
      "Verify the lien is fraudulent (no underlying debt/agreement).",
      "File this Petition in the Probate Court where the lien was recorded.",
      "The Judge should order the recording official to note the inquiry.",
      "If the lienholder does not respond within 14 days, the lien is nullified.",
      "Obtain a certified copy of the nullification order."
    ],
    fields: [
        { key: 'county', label: 'County', placeholder: 'County Name', type: 'text'},
        { key: 'petitioner', label: 'Petitioner', placeholder: 'Your Name', type: 'text'},
        { key: 'respondent', label: 'Respondent', placeholder: 'Filing Party Name', type: 'text', helpText: 'The entity or person who filed the false lien.'},
        { key: 'filing_date', label: 'Filing Date of Lien', placeholder: 'YYYY-MM-DD', type: 'date'}
    ],
    content: `IN THE PROBATE COURT OF {{county}} COUNTY, ALABAMA

Petitioner: {{petitioner}}
Respondent: {{respondent}}

PETITION FOR EXPUNGEMENT OF FALSE LIEN

COMES NOW the Petitioner, and states:

1. Respondent filed a lien against Petitioner on {{filing_date}}.
2. Said lien is fraudulent and unsupported by any valid security agreement.
3. Pursuant to Ala. Code § 13A‑9‑12(e), Petitioner requests expungement.

WHEREFORE, Petitioner prays this Court order the recording official to nullify the lien unless Respondent provides proof of validity within 14 days.

Respectfully submitted,

{{petitioner}}`
  },
  {
    id: 'trust-transfer-packet',
    name: 'Trust Transfer & Tax Remedy Packet',
    description: 'Quitclaim deed to trust with homestead exemption checklist and ceremonial framing.',
    jurisdiction: 'Alabama',
    instructions: [
        "Complete the inputs to generate the Deed and Checklist.",
        "Print 3 originals on archival bond paper.",
        "Sign the Deed in the presence of a Notary Public. Do not sign beforehand.",
        "Take the original notarized Deed to the County Probate Judge's office for recording.",
        "Pay the recording fee (approx. $20-$50).",
        "Obtain a 'Recorded' stamped copy immediately.",
        "Take the Recorded Deed to the Tax Assessor/Revenue Commissioner's office.",
        "File a new Homestead Exemption Application claiming the property as your principal residence under the Trust.",
        "Archive the certified recorded deed and exemption receipt."
    ],
    fields: [
        { key: 'date', label: 'Date of Execution', placeholder: 'YYYY-MM-DD', type: 'date', helpText: 'The date you plan to sign before a notary.'},
        { key: 'grantor', label: 'Grantor Name', placeholder: 'Your Name', type: 'text', helpText: 'Your name exactly as it appears on the current deed.'},
        { key: 'trustee', label: 'Trustee Name', placeholder: 'Trustee Name', type: 'text', helpText: 'Who holds the title? Can be you or a trusted third party.'},
        { key: 'trust_name', label: 'Trust Name', placeholder: 'Name of Trust', type: 'text', helpText: 'The full name of your private trust.'},
        { key: 'trust_date', label: 'Trust Creation Date', placeholder: 'YYYY-MM-DD', type: 'text', helpText: 'Date the trust agreement was signed.'},
        { key: 'county', label: 'County', placeholder: 'County Name', type: 'text'},
        { key: 'legal_desc', label: 'Property Legal Description', placeholder: 'Lot, Block, Plat, Metes & Bounds...', type: 'textarea', helpText: 'Copy EXACTLY from your current warranty deed. Do not abbreviate.'}
    ],
    content: `QUITCLAIM DEED INTO TRUST

KNOW ALL MEN BY THESE PRESENTS:

That I, {{grantor}}, for good and valuable consideration, hereby convey and quitclaim unto {{trustee}}, as Trustee of the {{trust_name}}, dated {{trust_date}}, the following described real property situated in {{county}} County, Alabama:

{{legal_desc}}

TO HAVE AND TO HOLD unto said Trustee, and the successors in trust, subject to the terms and conditions of said Trust.

This conveyance is made pursuant to Ala. Code Title 35 (Property) and Title 19 (Trusts), and is intended to preserve all lawful exemptions, including homestead rights, under Ala. Const. Art. XI and Ala. Code Title 40.

Executed this {{date}}.

__________________________
{{grantor}}, Grantor

[Notary Acknowledgment Placeholder]

==================================================

HOMESTEAD EXEMPTION RE-FILING CHECKLIST

[ ] File new Homestead Exemption Application with {{county}} County Tax Assessor.
[ ] Provide copy of {{trust_name}} deed showing {{grantor}} retains occupancy rights.
[ ] Provide proof of residence (driver’s license, utility bill).
[ ] Ensure trust specifies property is primary residence.
[ ] Re-file senior/veteran/disabled exemptions if applicable.

==================================================

CONSTITUTIONAL & STATUTORY ANCHORS

1. Ala. Const. (1901) Art. XI, §§ 211–217: Authorizes ad valorem property taxes.
2. Ala. Const. § 91: Exempts property used exclusively for religious, educational, or charitable purposes.
3. Ala. Code § 40‑9‑19: Homestead exemption.
4. Ala. Code Title 19: Trust creation/administration.
5. Ala. Code Title 35: Deeds and conveyances.

==================================================

CEREMONIAL NARRATION

This packet embodies the sovereign act of transferring property into trust while invoking lawful exemptions. The deed is the ritual of authorship; the exemption filings are the remedy; the constitutional citations are the lineage. By archiving this packet, you inscribe your property into the cockpit record as both a home and a sovereign artifact.`
  },
  {
    id: 'lawful-bill-exchange',
    name: 'Lawful Bill of Exchange (Commercial)',
    description: 'A UCC 3-104 compliant instrument for lawful commercial set-off or payment.',
    jurisdiction: 'Universal / UCC',
    discernment: {
        lawful: "Lawful BoEs must be unconditional, for a sum certain, and payable on demand (UCC 3-104). They are used in trade and settlement.",
        contested: "Pseudotheory suggests any coupon or birth certificate is a BoE. This is false if the instrument lacks the 3-104 requisites.",
        utility: "BoEs are powerful for private debt settlement if the other party agrees to accept the instrument.",
        outcome: "Banks reject 'A4V' coupons; Courts enforce valid BoEs."
    },
    instructions: [
        "DISCERNMENT CHECK: Is there a valid underlying contract? (Yes/No)",
        "DISCERNMENT CHECK: Is the sum certain and payable on demand? (Yes/No)",
        "DISCERNMENT CHECK: Is this merely a 'coupon' or remittance slip? (If yes, it is likely NOT a Bill of Exchange).",
        "Fill out the Bill of Exchange template below.",
        "Sign as the Drawer (Authorized Representative).",
        "Deliver to the Payee via Certified Mail.",
        "Archive the instrument and proof of delivery."
    ],
    fields: [
        { key: 'date', label: 'Date of Issue', placeholder: 'YYYY-MM-DD', type: 'date'},
        { key: 'instrument_no', label: 'Instrument Number', placeholder: '0001', type: 'text', helpText: 'Unique identifier for your records.'},
        { key: 'amount', label: 'Amount', placeholder: '1,000.00', type: 'currency', helpText: 'Sum certain in money (USD).'},
        { key: 'payee', label: 'Payee (To the Order of)', placeholder: 'Creditor Name', type: 'text'},
        { key: 'drawee', label: 'Drawee (To)', placeholder: 'Bank / Treasury / Account', type: 'text', helpText: 'The entity ordered to pay (e.g., your bank).'},
        { key: 'drawer', label: 'Drawer (From)', placeholder: 'Your Name / Trust Name', type: 'text', helpText: 'The entity ordering the payment (you).'},
        { key: 'memo', label: 'Memo / For', placeholder: 'Settlement of Acct #1234', type: 'text'}
    ],
    content: `BILL OF EXCHANGE
Date: {{date}}
Instrument No: {{instrument_no}}

PAY TO THE ORDER OF: {{payee}}
THE SUM OF: {{amount}} DOLLARS

TO (DRAWEE):
{{drawee}}

MEMO: {{memo}}

This is an unconditional order to pay a fixed amount of money, payable on demand, pursuant to UCC § 3-104.

__________________________
{{drawer}}
(Authorized Signature)

==================================================

BILL OF EXCHANGE LOGIC & CHECKLIST

[ ] UNCONDITIONAL: Does the instrument contain conditions? (Must be NO)
[ ] SUM CERTAIN: Is the amount fixed? (Must be YES)
[ ] SIGNED: Is it signed by the Drawer? (Must be YES)
[ ] PAYABLE TO ORDER/BEARER: Does it contain "Pay to the Order of"? (Must be YES)

CAUTION: A payment coupon attached to a monthly statement is typically an information stub, NOT a negotiable instrument itself unless it meets all UCC 3-104 criteria independently. Writing "Accepted for Value" on a coupon does not transform it into a Bill of Exchange.

==================================================

STATUTORY ANCHORS

1. UCC § 3-104: Definition of Negotiable Instrument.
2. UCC § 3-103: Definitions of Drawee (ordered to pay) and Drawer (orders payment).
3. UCC § 3-302: Holder in Due Course rights.

==================================================

CEREMONIAL NARRATION

This instrument is drafted in accordance with the Uniform Commercial Code Article 3. It represents a lawful commercial order for value, distinct from contested "A4V" theories. By issuing this, the Drawer exercises sovereign commercial capacity.`
  },
  {
    id: 'promissory-note',
    name: 'Lawful Promissory Note',
    description: 'A UCC 3-104(a) compliant promise to pay.',
    jurisdiction: 'Universal / UCC',
    discernment: {
        lawful: "A Promise to pay a sum certain at a definite time or on demand. Must be signed by the Maker.",
        contested: "Claiming that a 'note' can be unilaterally discharged without payment or agreement.",
        utility: "Creates new value/money in a private transaction. Can be secured by collateral.",
        outcome: "Enforceable in court. Foundation of mortgage law."
    },
    instructions: [
        "Define the Maker (Borrower) and Payee (Lender).",
        "Set a specific interest rate (or 0%).",
        "Define the payment schedule or 'On Demand'.",
        "Sign in blue ink."
    ],
    fields: [
        { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date'},
        { key: 'amount', label: 'Amount', placeholder: '10,000.00', type: 'currency'},
        { key: 'maker', label: 'Maker Name', placeholder: 'Your Name', type: 'text'},
        { key: 'payee', label: 'Payee Name', placeholder: 'Lender Name', type: 'text'},
        { key: 'maturity_date', label: 'Maturity Date', placeholder: 'YYYY-MM-DD or On Demand', type: 'text'}
    ],
    content: `PROMISSORY NOTE

Amount: {{amount}}
Date: {{date}}

FOR VALUE RECEIVED, the undersigned Maker, {{maker}}, hereby promises to pay to the order of {{payee}}, the sum of {{amount}} Dollars (USD).

Payment Terms: {{maturity_date}}

This Note is governed by the Uniform Commercial Code Article 3.

__________________________
{{maker}}, Maker`
  },
  {
    id: 'instrument-analysis-memo',
    name: 'Instrument Validity Memorandum',
    description: 'Internal memo to analyze if a document is a valid Negotiable Instrument.',
    jurisdiction: 'Internal / Discernment',
    discernment: {
        lawful: "Strict adherence to UCC 3-104 elements.",
        contested: "Ignoring 'subject to' clauses in coupons.",
        utility: "Prevents filing frivolous instruments; saves filing fees.",
        outcome: "Internal clarity before external action."
    },
    instructions: [
        "Examine the document in question (e.g., utility bill coupon).",
        "Answer the checklist questions honestly.",
        "Archive this memo to document your due diligence."
    ],
    fields: [
        { key: 'doc_name', label: 'Document Name', placeholder: 'Electric Bill Coupon', type: 'text'},
        { key: 'date', label: 'Analysis Date', placeholder: 'YYYY-MM-DD', type: 'date'}
    ],
    content: `MEMORANDUM OF LAW: INSTRUMENT ANALYSIS
Date: {{date}}
Subject: Validity of {{doc_name}} as Negotiable Instrument

I. LEGAL STANDARD (UCC § 3-104)
A negotiable instrument must be:
1. An unconditional promise or order to pay a fixed amount of money.
2. Payable to bearer or to order.
3. Payable on demand or at a definite time.
4. Without any other undertaking or instruction.

II. ANALYSIS OF {{doc_name}}
1. Is it unconditional? [ ] Yes [ ] No
   (Note: If it references "Account #..." as a condition of credit, it may be conditional.)
2. Is it payable to order/bearer? [ ] Yes [ ] No
3. Is it signed? [ ] Yes [ ] No

III. CONCLUSION
Based on the above, {{doc_name}} [IS / IS NOT] a negotiable instrument under Article 3.

IV. SOVEREIGN INTENT
This analysis demonstrates the Maker's intent to operate strictly within the Law of the Land.

__________________________
Analyst`
  },
  {
    id: 'identifier-retrieval-worksheet',
    name: 'Hidden Identifiers Worksheet',
    description: 'Roadmap for locating State File Number and CUSIP.',
    jurisdiction: 'Status Correction',
    discernment: {
        lawful: "Accurate identification of the 'Res' (Trust Corpus) is required for administration.",
        contested: "Assuming every BC has a public CUSIP.",
        utility: "Organizes the data points needed for the Status Affidavit.",
        outcome: "Preparedness for filing."
    },
    instructions: [
        "Use the 'Vital Records' Script to call and order the Long Form.",
        "Locate the State File Number (Red Ink / Upper Right).",
        "Attempt CUSIP lookup (Optional).",
        "Record findings below."
    ],
    fields: [
        { key: 'state_file_no', label: 'State File Number', placeholder: 'XXX-XX-XXXXXX', type: 'text'},
        { key: 'birth_date', label: 'Date of Birth', placeholder: 'YYYY-MM-DD', type: 'date'},
        { key: 'registrar_name', label: 'Registrar Name', placeholder: 'Name on Certificate', type: 'text'},
        { key: 'cusip_no', label: 'CUSIP (If Found)', placeholder: 'XXXXXXXXX', type: 'text'},
        { key: 'notes', label: 'Discovery Notes', placeholder: 'Clerk said...', type: 'textarea'}
    ],
    content: `HIDDEN IDENTIFIERS DISCOVERY LOG

1. STATE FILE NUMBER
   Found: {{state_file_no}}
   Source: Long Form Birth Certificate
   Registrar: {{registrar_name}}

2. ESTATE ORIGIN
   Date: {{birth_date}}
   
3. FINANCIAL IDENTIFIER (CUSIP)
   Found: {{cusip_no}}
   (Note: Absence of CUSIP does not invalidate the estate claim).

NOTES:
{{notes}}

==================================================
CEREMONIAL NARRATION
By uncovering these numbers, the Sovereign moves from ignorance to knowledge, identifying the specific legal fictions created in their name. This log serves as the foundation for the Affidavit of Status.`
  },
  {
    id: 'affidavit-status-correction',
    name: 'Affidavit of Status Correction',
    description: 'Sworn statement correcting the political status of the individual.',
    jurisdiction: 'Universal / Public Record',
    discernment: {
        lawful: "An affidavit stands as truth in commerce until rebutted (Maxims of Law).",
        contested: "Using 'sovereign citizen' keywords or threats.",
        utility: "Establishes a public record of your capacity as a living man/woman, not a corporate fiction.",
        outcome: "Recorded in county land records; basis for passport correction."
    },
    instructions: [
        "Fill in your Hidden Identifiers.",
        "Sign before a Notary Public.",
        "Record in the County Recorder's Office (Miscellaneous or Land Records).",
        "Obtain a certified copy."
    ],
    fields: [
        { key: 'name', label: 'Your Name (Upper/Lower)', placeholder: 'John Henry Doe', type: 'text'},
        { key: 'state_file_no', label: 'State File Number', placeholder: 'From Worksheet', type: 'text'},
        { key: 'birth_county', label: 'County of Birth', placeholder: 'County', type: 'text'},
        { key: 'birth_state', label: 'State of Birth', placeholder: 'State', type: 'text'},
        { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date'}
    ],
    content: `AFFIDAVIT OF POLITICAL STATUS AND ESTATE

STATE OF {{birth_state}} )
                       ) Scilicet
COUNTY OF {{birth_county}} )

KNOW ALL MEN BY THESE PRESENTS:

I, {{name}}, being of sound mind and competent to testify, do hereby depose and state the following facts upon my own knowledge:

1. I am a living man/woman, created by the Divine, and not a corporate fiction or legal entity.
2. I was born on the soil of {{birth_county}}, {{birth_state}}.
3. A Certificate of Live Birth was registered under State File Number {{state_file_no}}.
4. I hereby claim all equitable interest and title in the estate represented by said File Number.
5. I am not a U.S. citizen subject to the jurisdiction of the United States as defined in 26 USC 7701(a)(39), but a National of {{birth_state}}.
6. I revoke any and all powers of attorney, implied or expressed, previously granted to any agency or entity to administer my estate.

FURTHER AFFIANT SAYETH NAUGHT.

Executed this {{date}}.

__________________________
{{name}}, Affiant
Authorized Representative
Without Prejudice, UCC 1-308

[Notary Block Placeholder]

==================================================
CEREMONIAL NARRATION
This instrument is the voice of the living speaking to the dead fiction. It reclaims the 'Res' identified by the File Number and asserts superior title.`
  },
  {
    id: 'insurance-assignment-deed',
    name: 'Absolute Assignment of Life Insurance Policy to Trust',
    description: 'Irrevocably transfers ownership and cash value of a policy to a Private Trust.',
    jurisdiction: 'Contract Law / Trusts',
    discernment: {
        lawful: "Policy ownership is a property right (Chose in Action) that can be assigned. Transfers value out of the individual estate into the Trust.",
        contested: "Assuming the 'Death Benefit' is the only value. The Cash Value is a living asset.",
        utility: "Protects the policy from personal creditors (in many states) and funds the trust.",
        outcome: "Trustee controls the policy; Trust is the beneficiary."
    },
    instructions: [
        "Use this deed if the Insurance Carrier does not have their own mandatory form.",
        "Sign before a Notary.",
        "Send the original to the Insurance Carrier's 'Policy Service' department.",
        "Request written confirmation of the ownership change."
    ],
    fields: [
        { key: 'date', label: 'Date', placeholder: 'YYYY-MM-DD', type: 'date'},
        { key: 'assignor', label: 'Assignor (Current Owner)', placeholder: 'Your Name', type: 'text'},
        { key: 'trustee', label: 'Assignee (Trustee)', placeholder: 'Trustee Name', type: 'text'},
        { key: 'trust_name', label: 'Trust Name', placeholder: 'The Veritas Trust', type: 'text'},
        { key: 'insurer', label: 'Insurance Company', placeholder: 'Mutual of Omaha', type: 'text'},
        { key: 'policy_no', label: 'Policy Number', placeholder: 'P-12345678', type: 'text'}
    ],
    content: `DEED OF ABSOLUTE ASSIGNMENT

THIS ASSIGNMENT is made this {{date}}, by and between:

ASSIGNOR: {{assignor}} (Current Owner)
AND
ASSIGNEE: {{trustee}}, Trustee of the {{trust_name}} (New Owner)

FOR GOOD AND VALUABLE CONSIDERATION, the receipt and sufficiency of which is hereby acknowledged, the Assignor hereby sells, assigns, transfers, and sets over unto the Assignee, its successors and assigns, all right, title, and interest in and to the following Life Insurance Policy:

Insurer: {{insurer}}
Policy Number: {{policy_no}}

INCLUDING BUT NOT LIMITED TO:
1. The right to surrender the policy for its Cash Value.
2. The right to designate and change beneficiaries.
3. The right to secure loans against the policy cash value.
4. The right to receive dividends and interest.

The Assignor warrants that they are the sole owner of said policy and that it is free from any prior assignment or encumbrance (except for any existing policy loans).

The Insurer is hereby authorized and directed to recognize the Assignee as the sole owner of the policy.

IN WITNESS WHEREOF, the Assignor has executed this Assignment on the day and year first above written.

__________________________
{{assignor}}, Assignor

__________________________
{{trustee}}, Assignee/Trustee

[Notary Acknowledgment Placeholder]

NOTICE TO INSURER:
Please update your records to reflect the {{trust_name}} as the Owner and Beneficiary of this policy.`
  }
];