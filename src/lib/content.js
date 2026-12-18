// Shared, verified content. Every entry traces to the prior site, the brand kit,
// or the owner's verified record. Add nothing here that has not been checked.

export const siteUrl = "https://www.openesquire.com";
export const tagline = "Counsel for the on-chain economy";
export const contactEmail = "openlawesq@gmail.com";

export const links = {
  profile: "https://rdleonhard.github.io/rob_profile/",
  github: "https://github.com/rdleonhard",
  x: "https://x.com/ethlawyer",
  privacy:
    "https://github.com/rdleonhard/OpenEsquire/blob/main/PrivacyPolicy.md",
  verifier: "https://rdleonhard.github.io/open-esquire-verifier/",
  testament: "https://rdleonhard.github.io/digital-testament/",
  researchgate:
    "https://www.researchgate.net/scientific-contributions/Robert-Donald-Leonhard-2129753377",
};

export const papers = [
  {
    year: "2016",
    title: "Renewable Energy Credits as Cryptocurrency",
    id: "2885335",
  },
  {
    year: "2017",
    title: "Corporate Governance on Ethereum's Blockchain",
    id: "2977522",
  },
  {
    year: "2017",
    title: "Developing the Crypto Carbon Credit",
    id: "3000472",
  },
  {
    year: "2017",
    title: "Forget Paris",
    id: "3082450",
  },
  {
    year: "2019",
    title: "Decentralized Finance on the Ethereum Blockchain",
    id: "3359732",
  },
].map((p) => ({
  ...p,
  cite: `ssrn.com/abstract=${p.id}`,
  href: `https://ssrn.com/abstract=${p.id}`,
}));

export const posts = [
  {
    title: "Autonomous Lawyering Using OpenLaw",
    summary:
      "Ethics, scale, and what autonomy could look like in a world with open networks.",
    link: "https://medium.com/@openlawesq/autonomous-lawyering-using-openlaw-dad9c604975b",
    tag: "Strategy",
  },
  {
    title: "Uniswag: Selling Products on Uniswap",
    summary:
      "A practical look at tokenized products and AMM mechanics for real commerce.",
    link: "https://medium.com/@openlawesq/uniswag-selling-products-on-uniswap-f2d4fb25f82f",
    tag: "Web3",
  },
];

export const practices = [
  {
    key: "sec",
    title: "Corporate & securities",
    body: "Offerings, fund formation, governance, and the documents behind them. Private-placement and registration questions under the Securities Acts, with Investment Company Act and Dodd-Frank analysis for funds and the managers that run them.",
  },
  {
    key: "da",
    title: "Digital assets",
    body: "Mechanics-first guidance on launches, token design, DAOs, governance, and on-chain economics—paired with practical regulatory framing.",
  },
  {
    key: "usd",
    title: "Payment stablecoins",
    body: "The GENIUS Act takes effect January 18, 2027. Issuance, listing, and the anti-money-laundering and sanctions programs that come with it—mapped against the statute and the rules as they are finalized.",
    href: "/genius-act",
    cta: "Open the stablecoin desk",
  },
  {
    key: "reg",
    title: "Regulatory strategy & compliance",
    body: "Risk maps your team can execute: BSA/KYC programs, policies, controls, and escalation paths that match your shipping cadence. Enforcement and compliance questions answered in plain English, with a recommended path.",
  },
  {
    key: "k",
    title: "Commercial & product contracts",
    body: "Terms that reflect the deal: remedies, IP, confidentiality, and liability tuned to how you actually operate.",
  },
];

export const methods = [
  {
    t: "Structured risk memos",
    d: "Plain English, citations where they matter, and a recommended path.",
  },
  {
    t: "Negotiation that preserves the deal",
    d: "Redlines and fallback positions aligned to your commercial goals.",
  },
  {
    t: "Operator-first cadence",
    d: "Advice timed to milestones: fundraising, launches, and diligence windows.",
  },
];

export const steps = [
  {
    t: "Send a short note",
    d: "What you are building and your timeline. Context is enough to start; leave confidential details out for now.",
  },
  {
    t: "Get a scoping reply",
    d: "A reply with availability and suggested next steps.",
  },
  {
    t: "Sign an engagement letter",
    d: "Representation begins only with a written engagement agreement. Nothing before that creates an attorney–client relationship.",
  },
  {
    t: "Receive work product",
    d: "Memos you can act on and contracts you can defend, timed to your milestones.",
  },
];

export const proof = [
  {
    label: "In the seat",
    claim: "General Counsel to a digital-asset investment manager.",
    detail:
      "Robert D. Leonhard is General Counsel of CW Digital Funds: fund operations, securities regulation, governance, commercial agreements, and risk.",
  },
  {
    label: "In the ecosystem",
    claim: "Outside counsel to 30+ clients across Ethereum.",
    detail:
      "Offerings, funds, DAOs, governance, commercial transactions, enforcement questions, and compliance. Seventeen-plus years in private practice.",
  },
  {
    label: "On the record",
    claim: "Five papers on Ethereum, cited in the Journal of Financial Regulation.",
    detail:
      "Published on SSRN from 2016 to 2019 and cited in the Journal of Financial Regulation (Oxford University Press), a European Commission Joint Research Centre report, and the UMKC Law Review.",
    href: "/blog#research",
    cta: "Read the research",
  },
  {
    label: "In the code",
    claim: "Writes code, and ships it.",
    detail:
      "The Open Esquire Verifier is a public, timestamped docket of attorney rulings on AI-presented case law, issued from a dedicated hardware device. Hands-on with Solidity, Python, Linux, Docker, embedded systems, and applied AI.",
    href: "https://rdleonhard.github.io/open-esquire-verifier/",
    cta: "See the live docket",
    external: true,
  },
];

export const citedIn = [
  "Journal of Financial Regulation (Oxford University Press)",
  "European Commission, Joint Research Centre",
  "UMKC Law Review",
  "Frontiers in Blockchain",
  "IEEE Open Journal of the Computer Society",
  "Annual Review of Chemical and Biomolecular Engineering",
];

export const baiz = {
  quote:
    "Probably the first published work on combining carbon credit and DLT comes from Leonhard.",
  source:
    "P. Baiz (Imperial College London), “Blockchain and Carbon Markets: Standards Overview” (2024)",
  href: "https://arxiv.org/abs/2403.03865",
};
