import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { DashboardGate } from "../DashboardGate";

const font = Alexandria({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "800", "900"] });

export const metadata: Metadata = {
  title: "لوحة تحكم المدرس — مدار — ديمو",
  description: "ديمو لوحة تحكم مدرّس: الفيديوهات والملفات المرفوعة، الطلاب المشتركين، والدخل كل شهر.",
};

export default function MadarDashboardPage() {
  return (
    <div className={`${font.className} min-h-dvh text-[#0B0B0F] [--accent:#2347FF]`}>
      <DemoBar name="لوحة تحكم المدرّس (مدار)" />
      <DashboardGate />
    </div>
  );
}
