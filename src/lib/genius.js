// The GENIUS Act desk. Statutory statements are drawn from Pub. L. No. 119-27
// (July 18, 2025), codified at 12 U.S.C. 5901 et seq. Statements about proposed
// rules are drawn from the Federal Register notices cited beside them. Recheck
// `tracker` and `checkedOn` whenever an agency finalizes a rule.

export const checkedOn = "December 18, 2026";

export const dates = {
  // Sec. 20: the earlier of 18 months after enactment or 120 days after final
  // regulations. Eighteen months after July 18, 2025 is the outside date.
  effective: "2027-01-18T00:00:00-05:00",
  // Sec. 3(b)(1): three years after enactment.
  offerSale: "2028-07-18T00:00:00-04:00",
};

export const tracker = [
  {
    agency: "OCC",
    rule: "Rules for issuers under OCC jurisdiction (new 12 CFR part 15)",
    status: "Final",
    detail: "Effective January 18, 2027. Accepting applications and waiver requests since December 14, 2026.",
    cite: "91 FR 67000 (Oct. 23, 2026); OCC News Release 2026-115",
    href: "https://www.federalregister.gov/d/2026-21706",
  },
  {
    agency: "FDIC",
    rule: "Rules for FDIC-supervised issuers and insured depository institutions",
    status: "Final",
    detail: "Approved December 10, 2026. Effective January 18, 2027.",
    cite: "91 FR 82356 (Dec. 14, 2026)",
    href: "https://www.federalregister.gov/d/2026-25361",
  },
  {
    agency: "Treasury",
    rule: "Who may issue, offer, or sell in the United States (proposed 12 CFR part 1523)",
    status: "Proposed",
    detail: "Comment period closed October 19, 2026.",
    cite: "91 FR 53368 (Aug. 18, 2026)",
    href: "https://www.federalregister.gov/d/2026-16796",
  },
  {
    agency: "FinCEN / OFAC",
    rule: "Anti-money-laundering and sanctions programs for issuers (proposed 31 CFR parts 1033, 502)",
    status: "Proposed",
    detail: "Comment period closed June 9, 2026.",
    cite: "91 FR 18582 (Apr. 10, 2026)",
    href: "https://www.federalregister.gov/d/2026-06963",
  },
  {
    agency: "Treasury",
    rule: "Principles for “substantially similar” state regimes (proposed 12 CFR parts 1520–1521)",
    status: "Proposed",
    detail: "Comment period closed June 2, 2026. Procedures for reviewing state certifications issued as an interim final rule on September 30, 2026.",
    cite: "91 FR 16844 (Apr. 3, 2026); FR Doc. 2026-19966",
    href: "https://www.federalregister.gov/d/2026-06489",
  },
  {
    agency: "Federal Reserve",
    rule: "Board responsibilities and application procedures",
    status: "Proposed",
    detail: "Two proposals published September 29, 2026.",
    cite: "FR Docs. 2026-19860, 2026-19899",
    href: "https://www.federalregister.gov/d/2026-19860",
  },
  {
    agency: "NCUA",
    rule: "Rules for issuers under NCUA jurisdiction",
    status: "Proposed",
    detail: "Published May 18, 2026.",
    cite: "FR Doc. 2026-09915",
    href: "https://www.federalregister.gov/d/2026-09915",
  },
];

export const statute = [
  {
    t: "Issuing is licensed.",
    d: "It is unlawful for anyone other than a permitted payment stablecoin issuer to issue a payment stablecoin in the United States.",
    cite: "§ 3(a), 12 U.S.C. § 5902(a)",
  },
  {
    t: "Listing follows, eighteen months later.",
    d: "Beginning three years after enactment—July 18, 2028—a digital asset service provider may not offer or sell a payment stablecoin to a person in the United States unless a permitted issuer issued it.",
    cite: "§ 3(b)(1), 12 U.S.C. § 5902(b)(1)",
  },
  {
    t: "Reserves are one-to-one, in listed assets.",
    d: "Identifiable reserves must back outstanding stablecoins at least 1 to 1, in assets such as U.S. currency, demand deposits at insured institutions, Treasury bills with 93 days or less to maturity, overnight Treasury repo, and government money market funds.",
    cite: "§ 4(a)(1)(A), 12 U.S.C. § 5903(a)(1)(A)",
  },
  {
    t: "No interest or yield for holding.",
    d: "No permitted or foreign issuer may pay the holder any form of interest or yield—in cash, tokens, or other consideration—solely in connection with holding, using, or retaining the stablecoin.",
    cite: "§ 4(a)(11), 12 U.S.C. § 5903(a)(11)",
  },
  {
    t: "Issuers are Bank Secrecy Act institutions.",
    d: "Issuers are treated as financial institutions under the Bank Secrecy Act and must be able to block, freeze, and reject transactions that violate federal or state law.",
    cite: "§ 4(a)(5), 12 U.S.C. § 5903(a)(5)",
  },
  {
    t: "Participation is a crime.",
    d: "Whoever knowingly participates in an unlicensed issuance may be fined up to $1,000,000 per violation, imprisoned up to five years, or both.",
    cite: "§ 3(f), 12 U.S.C. § 5902(f)",
  },
];

export const proposed = [
  {
    t: "“Issue” would mean the first transfer out.",
    d: "Treasury would treat a stablecoin as issued at the first transfer that gives someone other than the issuer the right to use, transfer, or redeem it—and would treat re-circulating a redeemed token as a new issuance.",
    cite: "Proposed 12 CFR § 1523.1(c)",
  },
  {
    t: "“In the United States” would turn on either party.",
    d: "An issuance would be in the United States if the issuer is located here or issues to a person located here. Entities organized here, or with a principal place of business here, would be located here.",
    cite: "Proposed 12 CFR §§ 1523.1(c), 1523.2(b)",
  },
  {
    t: "Answering a U.S. inquiry would be an offer.",
    d: "Treasury’s examples of offering to a U.S. person include responding to an unsolicited inquiry by indicating willingness to sell, and advising purchasers how to evade location controls.",
    cite: "Proposed 12 CFR § 1523.3(d)",
  },
  {
    t: "A three-part safe harbor for non-U.S. activity.",
    d: "A reasonable belief that the counterparty is outside the United States, controls reasonably designed to avoid U.S. persons, and no advertising or solicitation that targets them.",
    cite: "Proposed 12 CFR §§ 1523.2(c), 1523.3(e)",
  },
];

export const authorities = [
  {
    label: "Guiding and Establishing National Innovation for U.S. Stablecoins Act, Pub. L. No. 119-27 (July 18, 2025), 12 U.S.C. § 5901 et seq.",
    href: "https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm",
  },
  {
    label: "Dep’t of the Treasury, GENIUS Act Regulations on Payment Stablecoin Issuance, Offer, and Sale, 91 Fed. Reg. 53368 (proposed Aug. 18, 2026)",
    href: "https://www.federalregister.gov/d/2026-16796",
  },
  {
    label: "FinCEN & OFAC, Permitted Payment Stablecoin Issuer AML/CFT Program and Sanctions Compliance Program Requirements, 91 Fed. Reg. 18582 (proposed Apr. 10, 2026)",
    href: "https://www.federalregister.gov/d/2026-06963",
  },
  {
    label: "Dep’t of the Treasury, GENIUS Act Broad-Based Principles for Determining Whether a State-Level Regulatory Regime Is Substantially Similar to the Federal Regulatory Framework, 91 Fed. Reg. 16844 (proposed Apr. 3, 2026)",
    href: "https://www.federalregister.gov/d/2026-06489",
  },
  {
    label: "OCC, Implementing the GENIUS Act for the Issuance of Stablecoins by Entities Subject to the Jurisdiction of the OCC, 91 Fed. Reg. 67000 (Oct. 23, 2026)",
    href: "https://www.federalregister.gov/d/2026-21706",
  },
  {
    label: "OCC, News Release 2026-115, OCC Accepting Applications and Waiver Requests for Payment Stablecoin Issuers (Dec. 14, 2026)",
    href: "https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-115.html",
  },
  {
    label: "FDIC, Approval Requirements for Issuance of Payment Stablecoins by Subsidiaries of FDIC-Supervised Insured Depository Institutions, 91 Fed. Reg. 82356 (Dec. 14, 2026)",
    href: "https://www.federalregister.gov/d/2026-25361",
  },
];

// ---------- Issue spotter ----------

export const questions = [
  {
    id: "roles",
    multi: true,
    q: "What do you do with dollar-pegged tokens?",
    hint: "Choose every one that applies.",
    options: [
      { v: "issue", label: "Issue or plan to issue one" },
      { v: "intermediary", label: "Exchange, transfer, or custody them for customers" },
      { v: "liquidity", label: "Make markets in, distribute, or help launch someone else’s" },
      { v: "protocol", label: "Build non-custodial software or a protocol" },
      { v: "holder", label: "Hold or pay with them for our own account" },
    ],
  },
  {
    id: "location",
    q: "Where is the business?",
    options: [
      { v: "us", label: "Organized in the United States, or run from here" },
      { v: "foreign", label: "Organized and run outside the United States" },
    ],
  },
  {
    id: "reach",
    q: "Do people in the United States get the token from you?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "no", label: "No — we screen them out" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    id: "yield",
    q: "Does holding the token pay interest, yield, or rewards?",
    options: [
      { v: "yes", label: "Yes, or we are considering it" },
      { v: "no", label: "No" },
    ],
  },
  {
    id: "size",
    onlyIf: (a) => a.roles?.includes("issue"),
    q: "How much would be outstanding?",
    options: [
      { v: "under", label: "$10 billion or less" },
      { v: "over", label: "More than $10 billion" },
    ],
  },
];

const F = {
  issue: {
    t: "Only a permitted issuer may issue in the United States.",
    d: "Once the Act is in effect, it is unlawful for anyone other than a permitted payment stablecoin issuer to issue a payment stablecoin in the United States. Permitted issuers are approved subsidiaries of insured depository institutions, federal qualified issuers, and state qualified issuers.",
    cite: "§§ 2(23), 3(a) · 12 U.S.C. §§ 5901(23), 5902(a)",
    when: "January 18, 2027",
  },
  where: {
    t: "Treasury would count an issuance as “in the United States” if either side is here.",
    d: "Under the proposed rule, issuing from a U.S.-organized or U.S.-run entity, or issuing to a person located in the United States, is issuing in the United States.",
    cite: "Proposed 12 CFR § 1523.2(b) · 91 FR 53368",
    proposed: true,
  },
  reserves: {
    t: "Reserves must back the token one-to-one, in listed assets.",
    d: "Identifiable reserves of at least 1 to 1, limited to assets such as U.S. currency, demand deposits at insured institutions, short-dated Treasury bills, overnight Treasury repo, and government money market funds.",
    cite: "§ 4(a)(1)(A) · 12 U.S.C. § 5903(a)(1)(A)",
  },
  bsa: {
    t: "An issuer is a Bank Secrecy Act financial institution.",
    d: "That means an anti-money-laundering program, a sanctions program, customer identification, and the technical ability to block, freeze, and reject transactions. FinCEN and OFAC have proposed the program requirements.",
    cite: "§ 4(a)(5) · 12 U.S.C. § 5903(a)(5); proposed 31 CFR parts 1033, 502",
  },
  yield: {
    t: "Paying holders interest or yield is prohibited.",
    d: "No permitted or foreign issuer may pay a holder any form of interest or yield, in cash, tokens, or other consideration, solely in connection with holding, using, or retaining the stablecoin.",
    cite: "§ 4(a)(11) · 12 U.S.C. § 5903(a)(11)",
  },
  state: {
    t: "A state regime may be available at this size.",
    d: "An issuer with $10 billion or less outstanding may opt for a state-level regime, if that regime is substantially similar to the federal framework. Treasury has proposed the principles for that determination.",
    cite: "§ 4(c) · 12 U.S.C. § 5903(c); 91 FR 16844",
  },
  federal: {
    t: "Above $10 billion, the path runs to federal oversight.",
    d: "A state qualified issuer that crosses $10 billion must transition to the federal framework within 360 days or stop issuing new stablecoins until it is back under the threshold.",
    cite: "§ 4(d) · 12 U.S.C. § 5903(d)",
  },
  foreignPath: {
    t: "A foreign issuer has a statutory path, with three conditions.",
    d: "Supervision under a foreign regime Treasury has determined to be comparable, registration with the OCC, and reserves held in a U.S. financial institution sufficient for U.S. customers’ liquidity demands.",
    cite: "§ 18(a) · 12 U.S.C. § 5916(a)",
  },
  issuerHarbor: {
    t: "Treasury has proposed a safe harbor for issuers that stay offshore.",
    d: "A non-U.S. issuer would be deemed not to issue in the United States if it reasonably believes each recipient is outside the United States, keeps controls reasonably designed to avoid U.S. persons, and does not target them with advertising or solicitation.",
    cite: "Proposed 12 CFR § 1523.2(c) · 91 FR 53368",
    proposed: true,
  },
  dasp: {
    t: "You are likely a “digital asset service provider.”",
    d: "The Act reaches a person that, for compensation or profit, exchanges digital assets, transfers them to third parties, acts as a custodian, or participates in financial services relating to issuance, in the United States or for U.S. customers.",
    cite: "§ 2(7) · 12 U.S.C. § 5901(7)",
  },
  listing: {
    t: "From July 18, 2028, only permitted stablecoins may be offered or sold to U.S. persons.",
    d: "A digital asset service provider may not offer or sell a payment stablecoin to a person in the United States unless a permitted issuer, or a qualifying foreign issuer, issued it.",
    cite: "§ 3(b)(1) · 12 U.S.C. § 5902(b)(1)",
    when: "July 18, 2028",
  },
  foreignCoin: {
    t: "Foreign-issued stablecoins carry a condition from day one.",
    d: "A service provider may not offer, sell, or make available in the United States a stablecoin from a foreign issuer unless that issuer has the technological capability to comply, and will comply, with lawful orders—including orders to seize, freeze, or burn.",
    cite: "§§ 2(16), 3(b)(2) · 12 U.S.C. §§ 5901(16), 5902(b)(2)",
    when: "January 18, 2027",
  },
  offer: {
    t: "Treasury reads “offer” broadly.",
    d: "The proposed examples include advertising availability to U.S. persons, responding to an unsolicited U.S. inquiry by indicating willingness to sell, and advising purchasers how to evade location controls.",
    cite: "Proposed 12 CFR § 1523.3(d) · 91 FR 53368",
    proposed: true,
  },
  providerHarbor: {
    t: "Screening U.S. persons out is the proposed safe harbor.",
    d: "A provider would be deemed not to offer or sell to U.S. persons if it reasonably believes the counterparty is outside the United States, keeps controls reasonably designed to avoid U.S. sales, and does not target U.S. persons.",
    cite: "Proposed 12 CFR § 1523.3(e) · 91 FR 53368",
    proposed: true,
  },
  participation: {
    t: "Knowing participation in an unlicensed issuance is a crime.",
    d: "Up to $1,000,000 per violation, five years’ imprisonment, or both. Treasury’s proposed examples of participation include market making for a newly issued stablecoin, distributing it, and coordinating with the issuer on minting or soliciting customers.",
    cite: "§ 3(f) · 12 U.S.C. § 5902(f); proposed 12 CFR § 1523.2(d)",
    when: "January 18, 2027",
  },
  protocol: {
    t: "The Act carves out protocols and self-custodial software.",
    d: "A “digital asset service provider” does not include a distributed ledger protocol, developing or operating one, or developing self-custodial software interfaces. Whether a given product sits inside the carve-out depends on what it actually does.",
    cite: "§ 2(7)(B) · 12 U.S.C. § 5901(7)(B)",
  },
  peer: {
    t: "Holding a stablecoin is not issuing or offering it.",
    d: "Section 3 restricts issuing, and offering or selling by service providers. It expressly does not apply to direct transfers between two individuals without an intermediary, an individual’s transfers between their own U.S. and foreign accounts at the same parent company, or transactions through a self-custody wallet.",
    cite: "§ 3(h) · 12 U.S.C. § 5902(h)",
  },
  accounting: {
    t: "What you hold matters for your books.",
    d: "A payment stablecoin that is not issued by a permitted issuer may not be treated as cash or a cash equivalent for accounting purposes.",
    cite: "§ 3(g) · 12 U.S.C. § 5902(g)",
  },
};

// Maps answers to provisions worth raising with counsel. It flags; it does not conclude.
export function spot(a) {
  const roles = a.roles ?? [];
  const usNexus = a.location === "us" || a.reach !== "no";
  const out = [];
  const add = (key) => {
    if (!out.some((f) => f.key === key)) out.push({ key, ...F[key] });
  };

  if (roles.includes("issue")) {
    if (usNexus) {
      add("issue");
      add("where");
    }
    if (a.location === "foreign") {
      add("foreignPath");
      add("issuerHarbor");
    }
    add("reserves");
    add("bsa");
    if (a.size === "under") add("state");
    if (a.size === "over") add("federal");
  }
  if (roles.includes("intermediary")) {
    add("dasp");
    add("foreignCoin");
    if (usNexus) {
      add("listing");
      add("offer");
    }
    if (a.reach !== "yes") add("providerHarbor");
  }
  if (roles.includes("liquidity")) {
    add("participation");
    add("dasp");
  }
  if (roles.includes("protocol")) add("protocol");
  if (roles.includes("holder")) {
    add("peer");
    add("accounting");
  }
  if (a.yield === "yes") add("yield");
  return out;
}

export function ready(a) {
  return questions.every(
    (q) => (q.onlyIf && !q.onlyIf(a)) || (q.multi ? (a[q.id] ?? []).length > 0 : Boolean(a[q.id])),
  );
}
