/**
 * Sample numbers for the "Madar" teacher dashboard. A fictional teacher, so
 * every video, file, student and pound here is made up for the demo.
 */

export { DEMO_LOGIN } from "@/lib/demos";

export const KPIS = [
  { label: "دخل الشهر ده", value: "187,450", unit: "ج.م", delta: "+18% عن الشهر اللي فات" },
  { label: "طلاب مشتركين", value: "1,248", unit: "طالب", delta: "+96 الأسبوع ده" },
  { label: "مشاهدات الفيديوهات", value: "38.2K", unit: "مشاهدة", delta: "متوسط 31 دقيقة للطالب" },
  { label: "نسبة الحضور", value: "92%", unit: "", delta: "أعلى من 88% الشهر اللي فات" },
] as const;

/** Revenue per month in EGP, oldest first. */
export const REVENUE = [
  { month: "يوليو", value: 96_300 },
  { month: "أغسطس", value: 118_900 },
  { month: "سبتمبر", value: 142_600 },
  { month: "أكتوبر", value: 151_200 },
  { month: "نوفمبر", value: 158_850 },
  { month: "ديسمبر", value: 187_450 },
];

export type Video = {
  id: string;
  title: string;
  chapter: string;
  grade: string;
  minutes: number;
  views: number;
  /** 0–100 while uploading; 100 once it's live for students. */
  progress: number;
  uploaded: string;
  hue: number;
};

export const VIDEOS: Video[] = [
  { id: "v1", title: "قوانين كيرشوف: حل مسائل الدواير المركبة", chapter: "الفصل الأول · الكهربية", grade: "تالتة ثانوي", minutes: 74, views: 3_812, progress: 100, uploaded: "النهارده 9:40 ص", hue: 228 },
  { id: "v2", title: "الحث الكهرومغناطيسي من الصفر", chapter: "الفصل التالت · الحث", grade: "تالتة ثانوي", minutes: 92, views: 2_964, progress: 100, uploaded: "امبارح", hue: 262 },
  { id: "v3", title: "مراجعة ليلة الامتحان: الشغل والطاقة", chapter: "مراجعات", grade: "تانية ثانوي", minutes: 118, views: 5_407, progress: 100, uploaded: "من 3 أيام", hue: 196 },
  { id: "v4", title: "حل امتحان الأسبوع 12 خطوة بخطوة", chapter: "حلول الامتحانات", grade: "تالتة ثانوي", minutes: 41, views: 4_120, progress: 100, uploaded: "من 4 أيام", hue: 340 },
  { id: "v5", title: "الحركة في خط مستقيم: أسئلة الفهم", chapter: "الفصل التاني · الحركة", grade: "أولى ثانوي", minutes: 58, views: 1_876, progress: 100, uploaded: "من أسبوع", hue: 150 },
];

export type DocFile = { id: string; name: string; kind: "PDF" | "DOCX" | "ZIP"; size: string; downloads: number; grade: string };

export const FILES: DocFile[] = [
  { id: "f1", name: "مذكرة الفصل الأول — الكهربية التيارية", kind: "PDF", size: "4.8 MB", downloads: 1_032, grade: "تالتة ثانوي" },
  { id: "f2", name: "بنك أسئلة الحث بنظام الامتحان الجديد", kind: "PDF", size: "2.1 MB", downloads: 876, grade: "تالتة ثانوي" },
  { id: "f3", name: "ملخص القوانين في ورقة واحدة", kind: "PDF", size: "620 KB", downloads: 1_419, grade: "تالتة ثانوي" },
  { id: "f4", name: "واجب الأسبوع 13 + نموذج الإجابة", kind: "DOCX", size: "340 KB", downloads: 512, grade: "تانية ثانوي" },
  { id: "f5", name: "امتحانات السنين اللي فاتت (2019–2025)", kind: "ZIP", size: "18.6 MB", downloads: 698, grade: "تالتة ثانوي" },
];

export const PAYMENTS = [
  { who: "مريم عادل", what: "اشتراك ديسمبر · أونلاين", amount: 350, when: "من 4 دقايق", via: "فودافون كاش" },
  { who: "عمر خالد", what: "باقة الترم كامل", amount: 1_400, when: "من 18 دقيقة", via: "فيزا" },
  { who: "ندى محمود", what: "اشتراك ديسمبر · سنتر", amount: 300, when: "من ساعة", via: "إنستاباي" },
  { who: "يوسف طارق", what: "مراجعة ليلة الامتحان", amount: 150, when: "من ساعتين", via: "فودافون كاش" },
  { who: "سلمى أحمد", what: "اشتراك ديسمبر · أونلاين", amount: 350, when: "من 3 ساعات", via: "فيزا" },
];

export const TOP_STUDENTS = [
  { name: "مريم ع.", avg: 19.6, watched: 100 },
  { name: "عمر خ.", avg: 19.2, watched: 97 },
  { name: "ندى م.", avg: 18.9, watched: 95 },
  { name: "يوسف ط.", avg: 18.7, watched: 92 },
];

export const egp = (n: number) => n.toLocaleString("en-US");
