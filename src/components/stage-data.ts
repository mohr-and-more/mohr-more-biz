import { teamAgents } from "@/data/team-agents";
import type { StageLang } from "@/components/stage-lang";

/**
 * Gemeinsame Kennzahlen, Firmenliste und Seitenliste für die Startseite und
 * ihre Unterseiten (DE und EN). Zahlen kommen aus `src/data/team-agents.ts`,
 * damit Hero, Terminals, Abteilungslisten und Team-Filter nicht auseinanderlaufen.
 */

export type AgentStatus = "active" | "running" | "idle" | "error";

export const STATUS_ORDER: AgentStatus[] = ["active", "running", "idle", "error"];

function summarizeAgents(lang: StageLang = "de") {
  const departmentCounts = new Map<string, number>();
  const levelLabels = new Map<number, string>();
  const levelCounts = new Map<number, number>();
  const statusCounts = new Map<string, number>();

  for (const agent of teamAgents) {
    // Nach Namen gruppieren (in der jeweiligen Sprache): "Technologie & Engineering"
    // und "Prototyping" teilen sich eine id.
    const deptName = agent.dept[lang];
    departmentCounts.set(deptName, (departmentCounts.get(deptName) ?? 0) + 1);
    if (!levelLabels.has(agent.level)) levelLabels.set(agent.level, agent.levelLabel[lang]);
    levelCounts.set(agent.level, (levelCounts.get(agent.level) ?? 0) + 1);
    statusCounts.set(agent.status, (statusCounts.get(agent.status) ?? 0) + 1);
  }

  const departments = [...departmentCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, lang));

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
export const STAGE_DATA_EN = summarizeAgents("en");

/** Kennzahlen in der gewünschten Sprache (Abteilungs- und Ebenennamen übersetzt). */
export function getStageData(lang: StageLang = "de") {
  return lang === "en" ? STAGE_DATA_EN : STAGE_DATA;
}

/** Die Firma hinter der Zero Human Company — eigene Seite, eigene Domain. */
export const ZERONOMY_URL = "https://zeronomy.tech";

export type GroupFirm = {
  name: string;
  /** Betätigungsfeld auf Deutsch. */
  field: string;
  /** Dasselbe Betätigungsfeld auf Englisch. */
  fieldEn: string;
  url?: string;
};

/** Eigene Firmen der Gruppe — dieselbe Liste wie im Abschnitt „Die Gruppe“ auf der Startseite. */
export const GROUP_FIRMS: GroupFirm[] = [
  { name: "Trabusco", field: "Commerce & Handel", fieldEn: "Commerce & Trade", url: "https://trabusco.com" },
  { name: "Alles10Euro", field: "E-Commerce", fieldEn: "E-Commerce" },
  { name: "TerminTelefon.de", field: "KI-Telefonie", fieldEn: "AI Telephony", url: "https://termintelefon.de" },
  { name: "myAI ℡", field: "Sprach-Agenten", fieldEn: "Voice Agents", url: "https://myai.tel" },
  { name: "NODᵉSIM", field: "eSIM, IoT & Blockchain", fieldEn: "eSIM, IoT & Blockchain" },
  { name: "Nachhall.life", field: "Stimme & Wissen", fieldEn: "Voice & Knowledge", url: "https://nachhall.life" },
  { name: "VOcura.me™", field: "Sprachoptimierung", fieldEn: "Voice Optimization", url: "https://vocura.me" },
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

/** Unterseiten der EN-Startseite für die EN-Fußzeile (ohne die reine DE-Seiten). */
export const STAGE_PAGES_EN: StagePageLink[] = [
  { href: "/en#use-cases", label: "Use cases" },
  { href: "/en#group", label: "Group" },
  { href: "/en#system", label: "System" },
  { href: "/en#control", label: "Control" },
  { href: "/en/about", label: "About us" },
  { href: "/en/services", label: "Services" },
  { href: "/en/references", label: "References" },
  { href: "/en/blog", label: "Blog" },
];
