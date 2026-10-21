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
};

export const papers = [
  {
    title: "Renewable Energy Credits as Cryptocurrency",
    id: "2885335",
  },
  {
    title: "Corporate Governance on Ethereum's Blockchain",
    id: "2977522",
  },
  {
    title: "Developing the Crypto Carbon Credit",
    id: "3000472",
  },
  {
    title: "Forget Paris",
    id: "3082450",
  },
  {
    title: "Decentralized Finance on the Ethereum Blockchain",
    id: "3359732",
  },
].map((p) => ({
  ...p,
  cite: `ssrn.com/abstract=${p.id}`,
  href: `https://ssrn.com/abstract=${p.id}`,
}));

export const practices = [
  {
    title: "Corporate & securities",
    body: "Offerings, fund formation, governance, and the documents behind them. Private-placement and registration questions under the Securities Acts, with Investment Company Act and Dodd-Frank analysis for funds and the managers that run them.",
  },
  {
    title: "Digital assets",
    body: "Mechanics-first guidance on launches, token design, DAOs, governance, and on-chain economics—paired with practical regulatory framing.",
  },
  {
    title: "Regulatory strategy & compliance",
    body: "Risk maps your team can execute: BSA/KYC programs, policies, controls, and escalation paths that match your shipping cadence. Enforcement and compliance questions answered in plain English, with a recommended path.",
  },
  {
    title: "Commercial & product contracts",
    body: "Terms that reflect the deal: remedies, IP, confidentiality, and liability tuned to how you actually operate.",
  },
];
