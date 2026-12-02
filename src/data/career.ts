// The Work page, from the résumé of November 2026. Edit by hand.

export interface Role {
  years: string;
  org: string;
  title: string;
  /** shown under the title, e.g. a location or a field of study */
  where?: string;
  points: string[];
}

export const headline = "Leading AI at Lumos";

export const intro =
  "I lead AI engineering at Lumos, an identity governance company I joined as its pre-seed machine learning fellow. Before that, applied ML at Adobe and DoorDash, and research at Stanford.";

export const experience: Role[] = [
  {
    years: "2021 to now",
    org: "Lumos",
    title: "AI Engineering Lead",
    points: [
      "Lead AI across Lumos, setting strategy and architecture; directly manage the six-engineer AI team.",
      "Built the AI platform from the ground up: agent harness and filesystem, self-improvement loops, context database, MCP server, Temporal deployment, and more.",
      "Built Lumos' agentic product line from 0 to 1: policy mining, non-human identity threat hunting, and agent runtime governance.",
      "Lead AI forward-deployed engineering, landing the world's largest company as a customer and growing AI revenue from $0 to $11M ARR in 12 months.",
      "Made engineering AI-native: led deployment of Claude Code, Cursor and Codex (2x productivity) and redesigned interviews to test AI fluency.",
      "Pre-seed hire, joining as Machine Learning Fellow in 2020. Helped scale the company to $25M+ ARR across four funding rounds.",
    ],
  },
  {
    years: "2021",
    org: "Adobe",
    title: "Applied ML",
    points: [
      "Retrained an open-weight LLM to support six foreign languages, 18 months before ChatGPT.",
      "The work is used in Adobe Stock image search, powering its text-to-image capability.",
    ],
  },
  {
    years: "2020",
    org: "DoorDash",
    title: "Applied ML",
    points: [
      "Implemented an end-to-end pipeline to predict Dasher sign-off behavior and respond with incentives and notifications to keep the marketplace balanced.",
      "Debugged and retrained a quantile order-volume model to stay accurate through COVID volatility.",
    ],
  },
  {
    years: "2020",
    org: "Stanford Intelligent Systems Laboratory",
    title: "Machine Learning Researcher",
    points: [
      "Research assistant on a Ford-funded project integrating infrastructure information into autonomous-vehicle decision-making; selected and implemented a state-of-the-art pedestrian prediction model.",
      "Implemented the interface between simulation and a POMDP decision stack written in Julia.",
    ],
  },
  {
    years: "2020",
    org: "Stanford University",
    title: "Machine Learning Researcher",
    points: ["ML research with Mo Tiwari on data augmentation for image classification."],
  },
  {
    years: "2019",
    org: "Lark Health",
    title: "Software Engineering Intern",
    points: [
      "Migrated Lark's server codebase from JBoss to Spring Boot on an eight-engineer team; designed Prometheus metrics that exposed previously unexplained limits to horizontal scaling.",
      "Implemented a database query cache that cut conversation-generation latency by 3x.",
    ],
  },
  {
    years: "2018",
    org: "The Aerospace Corporation",
    title: "Software Engineering Intern",
    where: "El Segundo, CA",
    points: [
      "Built a NASA-commissioned internal tool that parses and compares historical labor data to evaluate mission timelines and generate cost estimates, eliminating 10 hours a week of maintenance.",
    ],
  },
  {
    years: "2017 to 2018",
    org: "ProLabs.com",
    title: "Software Engineering Intern",
    points: [
      "Built an application for international staff to parse warehouse information, and implemented tiered administrative access on the supplier-facing site.",
    ],
  },
];

export const education: Role[] = [
  {
    years: "",
    org: "Stanford University",
    title: "M.S., Computer Science",
    where: "Computer Systems",
    points: [],
  },
  {
    years: "",
    org: "Stanford University",
    title: "B.S., Symbolic Systems",
    where: "Artificial Intelligence",
    points: [
      "Study abroad at the University of Oxford (Modern Chinese History) and Imperial College London (World War I History).",
      "Neuroscience Research Fellowship, Texas Tech University, 2016.",
      "Played with Stanford Taiko.",
    ],
  },
];

export const languages = "English and Chinese, both native.";

export const linkedin = "https://www.linkedin.com/in/austinscai/";
