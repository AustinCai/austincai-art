// The Work page. Edit by hand; anything in [BRACKETS] is a placeholder that
// shows on the page until you replace it.

export interface Role {
  years: string;
  org: string;
  title: string;
  summary: string;
}

export const headline = "Building Albus at Lumos";

export const intro =
  "I work on Albus, the AI assistant inside Lumos. It answers questions about a company's identity data, shows its work, and drafts access policies. [ONE OR TWO SENTENCES ON WHAT YOU CARE ABOUT IN THE WORK.]";

export const experience: Role[] = [
  {
    years: "[YEAR] to now",
    org: "Lumos",
    title: "[YOUR TITLE]",
    summary:
      "Albus, the AI chat assistant for identity governance, and the agent platform under it. [WHAT YOU SHIPPED AND WHAT CHANGED BECAUSE OF IT.]",
  },
  {
    years: "[YEARS]",
    org: "[PREVIOUS COMPANY]",
    title: "[ROLE]",
    summary: "[ONE OR TWO SENTENCES.]",
  },
];

export const education: Role[] = [
  {
    years: "[YEARS]",
    org: "Stanford University",
    title: "[DEGREE]",
    summary: "Played with Stanford Taiko. [ANYTHING ELSE WORTH A LINE: a thesis, a studio practice.]",
  },
];

export const linkedin = "https://www.linkedin.com/in/austinscai/";
