import { teamAgents } from "@/data/team-agents";

/**
 * Gemeinsame Kennzahlen, Firmenliste und Seitenliste für die Startseite und
 * ihre Unterseiten. Zahlen kommen aus `src/data/team-agents.ts`, damit Hero,
 * Terminals, Abteilungslisten und Team-Filter nicht auseinanderlaufen.
 */

export type AgentStatus = "active" | "running" | "idle" | "error";

export const STATUS_ORDER: AgentStatus[] = ["active", "running", "idle", "error"];

function summarizeAgents() {
  const departmentCounts = new Map<string, number>();
  const levelLabels = new Map<number, string>();
  const levelCounts = new Map<number, number>();
  const statusCounts = new Map<string, number>();

  for (const agent of teamAgents) {
    // Nach Namen gruppieren: "Technologie & Engineering" und "Prototyping" teilen sich eine id.
    departmentCounts.set(agent.dept.de, (departmentCounts.get(agent.dept.de) ?? 0) + 1);
    if (!levelLabels.has(agent.level)) levelLabels.set(agent.level, agent.levelLabel.de);
    levelCounts.set(agent.level, (levelCounts.get(agent.level) ?? 0) + 1);
    statusCounts.set(agent.status, (statusCounts.get(agent.status) ?? 0) + 1);
  }

  const departments = [...departmentCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "de"));

  const levels = [...levelLabels.entries()]
    .map(([level, label]) => ({ level, label }))
    .sort((a, b) => a.level - b.level);

  return {
    agentCount: teamAgents.length,
    departments,
    levels,
    levelCounts: Object.fromEntries(levelCounts) as Record<number, number>,
    statusCounts: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, statusCounts.get(status) ?? 0]),
    ) as Record<AgentStatus, number>,
  };
}

export const STAGE_DATA = summarizeAgents();

/** Die Firma hinter der Zero Human Company — eigene Seite, eigene Domain. */
export const ZERONOMY_URL = "https://zeronomy.tech";

export type GroupFirm = { name: string; field: string; url?: string };

/** Eigene Firmen der Gruppe — dieselbe Liste wie im Abschnitt „Die Gruppe“ auf der Startseite. */
export const GROUP_FIRMS: GroupFirm[] = [
  { name: "Trabusco", field: "Commerce & Handel", url: "https://trabusco.com" },
  { name: "Alles10Euro", field: "E-Commerce" },
  { name: "TerminTelefon.de", field: "KI-Telefonie", url: "https://termintelefon.de" },
  { name: "myAI ℡", field: "Sprach-Agenten", url: "https://myai.tel" },
  { name: "NODᵉSIM", field: "eSIM, IoT & Blockchain" },
  { name: "Nachhall.life", field: "Stimme & Wissen", url: "https://nachhall.life" },
  { name: "VOcura.me™", field: "Sprachoptimierung", url: "https://vocura.me" },
];

export type StagePageLink = {
  href: string;
  label: string;
};

/** Unterseiten der Startseite — eine Quelle für die Fußzeile. */
export const STAGE_PAGES: StagePageLink[] = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/zero-humans", label: "Zero Human Company" },
  { href: "/zero-humans/team", label: "KI-Team" },
  { href: "/ki-entwicklung", label: "KI Entwicklung" },
  { href: "/kontakt", label: "Kontakt" },
];
