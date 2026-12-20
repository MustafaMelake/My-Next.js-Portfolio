/**
 * Everything the Madar demo page says, in one place. Madar is a made-up
 * physics tutoring studio in Copenhagen, so every name, price and grade here
 * is sample content for the demo.
 */

export const TUTOR = {
  name: "Dr. Clara Lindqvist",
  short: "Clara",
  role: "Physics tutor, PhD in condensed matter (Lund)",
  email: "hello@madar.example",
  cities: ["Copenhagen", "Malmö"],
};

export type CourseId = "ib" | "alevel" | "uni";

export const COURSES: {
  id: CourseId;
  name: string;
  who: string;
  body: string;
  topics: string[];
  price: number;
  per: string;
  art: "pendulum" | "magnet" | "orbit";
}[] = [
  {
    id: "ib",
    name: "IB Physics HL & SL",
    who: "IB Diploma, years 1 and 2",
    body: "The whole syllabus in weekly 90-minute sessions, with a past-paper drill every fourth week and help planning your Internal Assessment.",
    topics: ["Mechanics", "Fields", "Waves", "Nuclear & quantum", "IA coaching"],
    price: 160,
    per: "month",
    art: "pendulum",
  },
  {
    id: "alevel",
    name: "A-level Physics",
    who: "AQA, OCR and Edexcel boards",
    body: "Built around the required practicals and the long-answer questions that cost the most marks. Small groups, so everyone gets asked.",
    topics: ["Electricity", "Circuits", "Gravitational fields", "Thermal physics"],
    price: 150,
    per: "month",
    art: "magnet",
  },
  {
    id: "uni",
    name: "First-year university",
    who: "DTU, KU, Lund and TU students",
    body: "Mechanics and electromagnetism for engineering and physics students who want the maths and the meaning to finally line up.",
    topics: ["Lagrangian mechanics", "Maxwell's equations", "Vector calculus", "Exam prep"],
    price: 75,
    per: "hour, one-to-one",
    art: "orbit",
  },
];

export type Group = {
  id: string;
  course: CourseId;
  day: string;
  time: string;
  place: string;
  seats: number;
  of: number;
};

export const PLACES = ["Copenhagen, Nørrebro", "Malmö, Möllevången", "Online"] as const;

export const GROUPS: Group[] = [
  { id: "g1", course: "ib", day: "Monday", time: "16:30–18:00", place: "Copenhagen, Nørrebro", seats: 2, of: 6 },
  { id: "g2", course: "ib", day: "Wednesday", time: "17:00–18:30", place: "Online", seats: 4, of: 8 },
  { id: "g3", course: "ib", day: "Saturday", time: "10:00–11:30", place: "Malmö, Möllevången", seats: 0, of: 6 },
  { id: "g4", course: "alevel", day: "Tuesday", time: "16:00–17:30", place: "Copenhagen, Nørrebro", seats: 3, of: 6 },
  { id: "g5", course: "alevel", day: "Thursday", time: "18:00–19:30", place: "Online", seats: 5, of: 8 },
  { id: "g6", course: "uni", day: "Friday", time: "By appointment", place: "Copenhagen, Nørrebro", seats: 3, of: 3 },
  { id: "g7", course: "uni", day: "Sunday", time: "By appointment", place: "Online", seats: 4, of: 4 },
];

export const BETWEEN = [
  { title: "Every session recorded", body: "Missed Wednesday? The recording and the board notes are up the same evening." },
  { title: "A problem set each week", body: "Marked automatically, with a worked solution for every step you got wrong." },
  { title: "A Sunday report for parents", body: "Attendance, the week's score and one sentence from Clara on what to practise next." },
  { title: "Formula sheets that explain", body: "One page per topic, with where each equation comes from, not just what it is." },
];

export const REPORT = {
  student: "Freja Nielsen",
  course: "IB Physics HL, Monday group",
  attended: "8/8",
  score: "92%",
  weeks: [71, 78, 84, 81, 92],
  note: "Strong on circular motion. Spend 20 minutes on flux linkage before Monday.",
};

export const RESULTS = [
  { name: "Freja Nielsen", grade: "7", scale: "IB HL", note: "Now at DTU, Physics & Nanotech" },
  { name: "Mateo Rossi", grade: "A*", scale: "A-level", note: "Offer from Imperial, Aeronautics" },
  { name: "Sofia Andersson", grade: "7", scale: "IB HL", note: "Up from a 4 in her mock" },
  { name: "Jonas Weber", grade: "12", scale: "DTU, 7-point scale", note: "Top mark in Physics 1" },
];

export const VOICES = [
  {
    quote: "Clara drew the field lines on the table with a pencil and suddenly induction made sense. Freja went from dreading Paper 2 to asking for extra problems.",
    who: "Henrik Nielsen, Freja's father",
  },
  {
    quote: "I'd watched every YouTube video on Lagrangians. One evening with the pendulum sim and it clicked. I passed with a 12.",
    who: "Jonas Weber, DTU student",
  },
];

export const FAQ = [
  {
    q: "Which language are the sessions in?",
    a: "English by default. Clara also teaches in Swedish and Danish, and a group can switch if everyone prefers it.",
  },
  {
    q: "What if my child can't make a session?",
    a: "Every session is recorded. You can also join the online group that week at no extra cost, if there's a free seat.",
  },
  {
    q: "How do payments work?",
    a: "Group places are paid monthly by card, MobilePay or SEPA transfer, and you can cancel with 30 days' notice. One-to-one hours are paid after each session.",
  },
  {
    q: "Is there a trial session?",
    a: "Yes. The first session is free, so your child can see the group and the teaching before you pay anything.",
  },
  {
    q: "Do you help with the IB Internal Assessment?",
    a: "Clara helps you pick a question you can actually measure, and reviews your method and data. The writing has to be yours, as the IB requires.",
  },
];

/** The physicists whose ideas the courses are built on. Portraits are public domain, from Wikimedia Commons. */
export const SCIENTISTS = [
  { id: "galileo", name: "Galileo Galilei", years: "1564–1642", idea: "Showed that falling bodies speed up at the same rate, whatever they weigh.", lesson: "Motion and kinematics" },
  { id: "newton", name: "Isaac Newton", years: "1643–1727", idea: "Wrote down the laws of motion and universal gravitation in a single book, the Principia.", lesson: "Mechanics" },
  { id: "faraday", name: "Michael Faraday", years: "1791–1867", idea: "Discovered electromagnetic induction in 1831, the idea inside every generator.", lesson: "Fields and induction" },
  { id: "maxwell", name: "James Clerk Maxwell", years: "1831–1879", idea: "Joined electricity, magnetism and light in four equations.", lesson: "University electromagnetism" },
  { id: "curie", name: "Marie Curie", years: "1867–1934", idea: "Led the early study of radioactivity, with Nobel Prizes in physics and chemistry.", lesson: "Nuclear physics" },
  { id: "meitner", name: "Lise Meitner", years: "1878–1968", idea: "Explained nuclear fission with Otto Frisch, working in exile in Sweden.", lesson: "Nuclear physics" },
  { id: "einstein", name: "Albert Einstein", years: "1879–1955", idea: "Special relativity and the photoelectric effect in 1905, general relativity ten years later.", lesson: "Quantum and relativity" },
  { id: "bohr", name: "Niels Bohr", years: "1885–1962", idea: "Gave the atom its quantised orbits, then built his institute in Copenhagen.", lesson: "Atomic physics" },
] as const;

export const portrait = (id: string) => `/demos/madar/scientists/${id}.webp`;
