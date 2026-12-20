/**
 * Sample numbers for the Madar tutor dashboard. A fictional tutor, so every
 * lesson, file, student and euro here is made up for the demo.
 */

export { DEMO_LOGIN } from "@/lib/demos";

export const KPIS = [
  { label: "Income this month", value: "€11,480", delta: "+16% on November" },
  { label: "Active students", value: "86", delta: "+7 since 1 December" },
  { label: "Lesson views", value: "4,210", delta: "34 min watched per student" },
  { label: "Attendance", value: "94%", delta: "Up from 91% last month" },
] as const;

/** Income per month in euros, oldest first. */
export const REVENUE = [
  { month: "Jul", value: 5_940 },
  { month: "Aug", value: 7_120 },
  { month: "Sep", value: 9_360 },
  { month: "Oct", value: 9_870 },
  { month: "Nov", value: 9_900 },
  { month: "Dec", value: 11_480 },
];

export type Video = {
  id: string;
  title: string;
  topic: string;
  course: string;
  minutes: number;
  views: number;
  /** 0–100 while uploading; 100 once it's live for students. */
  progress: number;
  uploaded: string;
  formula: string;
  hue: number;
};

export const VIDEOS: Video[] = [
  { id: "v1", title: "Kirchhoff's laws in circuits that look impossible", topic: "Electricity", course: "A-level", minutes: 74, views: 412, progress: 100, uploaded: "Today, 09:40", formula: "ΣI = 0", hue: 214 },
  { id: "v2", title: "Electromagnetic induction from zero", topic: "Fields", course: "IB HL", minutes: 88, views: 368, progress: 100, uploaded: "Yesterday", formula: "ε = −N dΦ/dt", hue: 44 },
  { id: "v3", title: "Simple harmonic motion with a real pendulum", topic: "Oscillations", course: "IB SL", minutes: 52, views: 541, progress: 100, uploaded: "3 days ago", formula: "T = 2π√(L/g)", hue: 196 },
  { id: "v4", title: "Paper 2 walk-through, May 2025", topic: "Exam prep", course: "IB HL", minutes: 96, views: 603, progress: 100, uploaded: "4 days ago", formula: "F = GMm/r²", hue: 8 },
  { id: "v5", title: "Lagrangian mechanics without the fear", topic: "Mechanics", course: "University", minutes: 61, views: 219, progress: 100, uploaded: "Last week", formula: "δS = 0", hue: 160 },
];

export type DocFile = { id: string; name: string; kind: "PDF" | "DOCX" | "ZIP"; size: string; downloads: number; course: string };

export const FILES: DocFile[] = [
  { id: "f1", name: "Fields: notes and worked examples", kind: "PDF", size: "4.8 MB", downloads: 214, course: "IB HL" },
  { id: "f2", name: "Induction problem bank, exam style", kind: "PDF", size: "2.1 MB", downloads: 176, course: "IB HL" },
  { id: "f3", name: "Every formula on one page, explained", kind: "PDF", size: "620 KB", downloads: 389, course: "All courses" },
  { id: "f4", name: "Required practical 6: write-up template", kind: "DOCX", size: "340 KB", downloads: 92, course: "A-level" },
  { id: "f5", name: "Past papers 2019–2025 with mark schemes", kind: "ZIP", size: "18.6 MB", downloads: 148, course: "IB HL" },
];

export const PAYMENTS = [
  { who: "Freja Nielsen", what: "December, IB group", amount: 160, when: "4 min ago", via: "MobilePay" },
  { who: "Mateo Rossi", what: "Full term, A-level", amount: 540, when: "18 min ago", via: "Card" },
  { who: "Lena Fischer", what: "December, online group", amount: 120, when: "1 hour ago", via: "SEPA" },
  { who: "Jonas Weber", what: "One-to-one, 2 hours", amount: 150, when: "2 hours ago", via: "Card" },
  { who: "Sofia Andersson", what: "December, IB group", amount: 160, when: "3 hours ago", via: "Swish" },
];

export const TOP_STUDENTS = [
  { name: "Freja N.", avg: 94, watched: 100 },
  { name: "Sofia A.", avg: 91, watched: 97 },
  { name: "Mateo R.", avg: 89, watched: 95 },
  { name: "Lena F.", avg: 86, watched: 92 },
];

/** Euros with thousands separators, as shown across the dashboard. */
export const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
export const num = (n: number) => n.toLocaleString("en-GB");
