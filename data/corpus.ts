
import { CorpusItem, CorpusType } from '../types';

export const MOCK_CORPUS: CorpusItem[] = [
  // --- EXISTING ITEMS (Preserved) ---
  {
    id: 'blacks-4th-jurisprudence',
    type: CorpusType.DICTIONARY,
    title: 'Jurisprudence',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'The philosophy or science of law; the knowledge of things divine and human, the science of the just and the unjust. The study of the fundamental principles of a legal system.',
    notes: 'Base definition for the module. Distinguishes between "law" (statute) and "jurisprudence" (the science/philosophy behind it).',
    tags: ['definitions', 'philosophy', 'root']
  },
  {
    id: 'blacks-4th-pro-se',
    type: CorpusType.DICTIONARY,
    title: 'Pro Se',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'For himself; in his own behalf; in person. Appearing for oneself, as in the case of one who does not retain a lawyer and appears for himself in court.',
    notes: 'The lawful term for self-representation. Distinct from "Sovereign Citizen" rhetoric; widely recognized in procedural rules.',
    tags: ['definitions', 'procedure', 'status', 'pro-se']
  },
  {
    id: 'blacks-4th-cestui-que-trust',
    type: CorpusType.DICTIONARY,
    title: 'Cestui Que Trust',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal / Equity',
    text: 'He who has a right to a beneficial interest in and out of an estate the legal title to which is vested in another. The person who possesses the equitable right to property and receives the rents, issues, and profits thereof, the legal estate of which is vested in a trustee.',
    notes: 'The existence of this definition in the standard legal dictionary refutes claims that the concept is "frivolous". It proves the legal recognition of split title (legal vs. equitable) is foundational to Western law.',
    tags: ['trusts', 'equity', 'definitions', 'cestui-que-trust']
  },
  {
    id: 'blacks-4th-in-propria-persona',
    type: CorpusType.DICTIONARY,
    title: 'In Propria Persona',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'In his own person. It is a rule in pleading that pleas to the jurisdiction of the court must be pleaded in propria persona, because if pleaded by attorney they admit the jurisdiction.',
    notes: 'Tactical distinction: "Pro Se" is general; "In Propria Persona" is often required to challenge jurisdiction without waiving it.',
    tags: ['definitions', 'procedure', 'jurisdiction']
  },
  {
    id: 'blacks-4th-sui-juris',
    type: CorpusType.DICTIONARY,
    title: 'Sui Juris',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'Of his own right; possessing full social and civil rights; not under any legal disability, or the power of another, or guardianship.',
    notes: 'The essential status of a sovereign actor. One who is sui juris can contract and manage their own affairs.',
    tags: ['definitions', 'status', 'capacity']
  },

  // --- NEW EXPANSION (High-Value Sovereign/Legal Terms) ---

  // STATUS & CAPACITY
  {
    id: 'blacks-4th-capitis-diminutio',
    type: CorpusType.DICTIONARY,
    title: 'Capitis Diminutio',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Roman Law / Status',
    text: 'The destruction of the "caput" or legal personality. Capitis Diminutio Maxima involves the loss of liberty, citizenship, and family. Capitis Diminutio Minima is a change of family status only.',
    notes: 'Often cited in sovereign theory regarding the "All Caps Name" representing a diminished status or corporate fiction.',
    tags: ['status', 'definitions', 'history']
  },
  {
    id: 'blacks-4th-ens-legis',
    type: CorpusType.DICTIONARY,
    title: 'Ens Legis',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'A creature of the law; an artificial being, as contrasted with a natural person. A corporation is an ens legis.',
    notes: 'Used to define the "Strawman" or legal fiction identity.',
    tags: ['status', 'definitions', 'corporate']
  },
  {
    id: 'blacks-4th-natural-person',
    type: CorpusType.DICTIONARY,
    title: 'Natural Person',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'A human being, born and living, as distinguished from a "legal person" or corporation.',
    notes: 'Fundamental distinction in status correction.',
    tags: ['status', 'definitions']
  },

  // JURISDICTION & AUTHORITY
  {
    id: 'blacks-4th-de-facto',
    type: CorpusType.DICTIONARY,
    title: 'De Facto',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'In fact, in deed, actually. This phrase is used to characterize an officer, a government, a past action, or a state of affairs which must be accepted for all practical purposes, but is illegal or illegitimate.',
    notes: 'Contrast with De Jure. Used to describe courts or governments operating under emergency powers/color of law.',
    tags: ['jurisdiction', 'definitions', 'government']
  },
  {
    id: 'blacks-4th-de-jure',
    type: CorpusType.DICTIONARY,
    title: 'De Jure',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'Of right; legitimate; lawful; by right and just title. In this sense it is the contrary of de facto.',
    tags: ['jurisdiction', 'definitions', 'government']
  },
  {
    id: 'blacks-4th-color-of-law',
    type: CorpusType.DICTIONARY,
    title: 'Color of Law',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'The appearance or semblance, without the substance, of legal right. Misuse of power, possessed by virtue of state law and made possible only because wrongdoer is clothed with authority of state.',
    notes: 'Critical definition for Section 1983 civil rights lawsuits against officers.',
    tags: ['jurisdiction', 'definitions', 'civil-rights']
  },
  {
    id: 'blacks-4th-corpus-delicti',
    type: CorpusType.DICTIONARY,
    title: 'Corpus Delicti',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Criminal Law',
    text: 'The body of a crime. The body (material substance) upon which a crime has been committed... The objective proof or substantial fact that a crime has been committed.',
    notes: 'Without a corpus delicti (an injured party or damaged property), there is no crime under common law.',
    tags: ['criminal', 'definitions', 'common-law']
  },

  // COMMERCIAL LAW & CONTRACTS
  {
    id: 'blacks-4th-accord-satisfaction',
    type: CorpusType.DICTIONARY,
    title: 'Accord and Satisfaction',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Contract Law',
    text: 'An agreement between two persons, one of whom has a right of action against the other... that the latter should do or give, and the former accept, something in satisfaction of the right of action... which when executed is a bar to all actions.',
    notes: 'The mechanism for settling a debt/dispute privately.',
    tags: ['commercial-law', 'definitions', 'settlement']
  },
  {
    id: 'blacks-4th-non-assumpsit',
    type: CorpusType.DICTIONARY,
    title: 'Non Assumpsit',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Pleading',
    text: 'The general issue in the action of assumpsit; being a plea by which the defendant avers that "he did not undertake" or promise as alleged.',
    notes: 'A powerful general denial in debt cases. "I did not promise." Challenges the existence of a contract.',
    tags: ['commercial-law', 'pleading', 'defense']
  },
  {
    id: 'blacks-4th-dishonor',
    type: CorpusType.DICTIONARY,
    title: 'Dishonor',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Commercial Law',
    text: 'To refuse or neglect to accept or pay when presentment is made. A negotiable instrument is dishonored when it is presented for payment or acceptance and such is refused or cannot be obtained.',
    notes: 'Basis of the "Notice of Dishonor" process in UCC administration.',
    tags: ['commercial-law', 'ucc', 'definitions']
  },
  {
    id: 'blacks-4th-allonge',
    type: CorpusType.DICTIONARY,
    title: 'Allonge',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Commercial Law',
    text: 'A piece of paper annexed to a bill of exchange or promissory note, on which to write endorsements for which there is no room on the instrument itself.',
    notes: 'Used in the "Endorsement Studio" to add endorsements to documents.',
    tags: ['commercial-law', 'definitions', 'instruments']
  },
  {
    id: 'blacks-4th-ultra-vires',
    type: CorpusType.DICTIONARY,
    title: 'Ultra Vires',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Corporate Law',
    text: 'Beyond the powers. Acts of a corporation which are beyond its scope of powers as defined by its charter or act of incorporation.',
    notes: 'Useful when challenging government agencies acting outside their statutory authority.',
    tags: ['corporate', 'definitions', 'authority']
  },
  {
    id: 'blacks-4th-adhesion-contract',
    type: CorpusType.DICTIONARY,
    title: 'Contract of Adhesion',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Contract Law',
    text: 'A standardized contract, which, imposed and drafted by the party of superior bargaining strength, relegates to the subscribing party only the opportunity to adhere to the contract or reject it.',
    notes: 'Standard defense against Traffic Tickets (contracts) or Utility Terms.',
    tags: ['contract', 'definitions', 'defense']
  },

  // PROCEDURAL
  {
    id: 'blacks-4th-traverse',
    type: CorpusType.DICTIONARY,
    title: 'Traverse',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Pleading',
    text: 'In common law pleading, a denial of the facts alleged in the opposing pleading. To deny.',
    notes: 'If you do not "Traverse" (deny) an allegation, it is admitted.',
    tags: ['procedure', 'definitions', 'defense']
  },
  {
    id: 'blacks-4th-demurrer',
    type: CorpusType.DICTIONARY,
    title: 'Demurrer',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Pleading',
    text: 'A pleading which admits the facts as stated in the pleading to which it is interposed, but denies that they constitute a cause of action or legal defense.',
    notes: 'Effectively saying: "So what? Even if true, you win nothing."',
    tags: ['procedure', 'definitions', 'pleading']
  },
  {
    id: 'blacks-4th-nolo-contendere',
    type: CorpusType.DICTIONARY,
    title: 'Nolo Contendere',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Criminal Procedure',
    text: 'I will not contest it. A plea in a criminal case which has the same effect as a plea of guilty, but cannot be used against the defendant as an admission in any subsequent civil suit.',
    tags: ['procedure', 'definitions', 'criminal']
  },
  {
    id: 'blacks-4th-ab-initio',
    type: CorpusType.DICTIONARY,
    title: 'Ab Initio',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Universal',
    text: 'From the beginning; from the first act. A contract is said to be void ab initio if it has at no time had any legal validity.',
    tags: ['definitions', 'contract', 'time']
  },
  {
    id: 'blacks-4th-nunc-pro-tunc',
    type: CorpusType.DICTIONARY,
    title: 'Nunc Pro Tunc',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Procedure',
    text: 'Now for then. A phrase applied to acts allowed to be done after the time when they should have been done, with a retroactive effect.',
    notes: 'Used to correct the record retroactively.',
    tags: ['definitions', 'procedure', 'time']
  },

  // EQUITY & TRUSTS
  {
    id: 'blacks-4th-express-trust',
    type: CorpusType.DICTIONARY,
    title: 'Express Trust',
    citation: "Black's Law Dictionary (4th Ed.)",
    jurisdiction: 'Trust Law',
    text: 'A trust created or declared in express terms, and usually in writing, as distinguished from one inferred by the law from the conduct or dealings of the parties.',
    tags: ['trusts', 'definitions']
  },
  {
    id: 'blacks-4th-clean-hands',
    type: CorpusType.CASE_LAW,
    title: 'Clean Hands Doctrine',
    citation: 'Maxims of Equity',
    jurisdiction: 'Equity',
    text: 'He who comes into equity must come with clean hands. One seeking equitable relief cannot have acted unconscionably in the matter at hand.',
    tags: ['equity', 'maxim', 'defense']
  },

  // PREVIOUSLY DEFINED CORE ITEMS
  {
    id: 'ucc-3-104',
    type: CorpusType.STATUTE,
    title: 'Negotiable Instrument',
    citation: 'UCC § 3-104',
    jurisdiction: 'Universal / State Adopted',
    text: '(a) ...means an unconditional promise or order to pay a fixed amount of money... if it: (1) is payable to bearer or to order... (2) is payable on demand or at a definite time... (3) does not state any other undertaking...',
    notes: 'The lawful test for any Bill of Exchange. Payment coupons often fail test (1) or (3).',
    tags: ['ucc', 'commercial-law', 'negotiable-instruments']
  },
  {
    id: 'ala-code-22-9a-21',
    type: CorpusType.STATUTE,
    title: 'Vital Records - Access to Records',
    citation: 'Ala. Code § 22-9A-21',
    jurisdiction: 'Alabama',
    text: '(f) The state registrar shall issue a certified copy of a vital record... to an applicant having a direct and tangible interest in the vital record.',
    notes: 'Key section for restricted access requests. Defines "direct and tangible interest".',
    tags: ['vital-records', 'privacy', 'access']
  },
  {
    id: 'maxim-remedy',
    type: CorpusType.CASE_LAW,
    title: 'Maxim: Ubi Jus Ibi Remedium',
    citation: 'Maxims of Law',
    jurisdiction: 'Universal',
    text: 'Where there is a right, there is a remedy.',
    notes: 'Substantive rights are useless without procedural remedy.',
    tags: ['maxim', 'remedy', 'rights']
  }
];
