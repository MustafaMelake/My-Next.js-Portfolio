import type { Metadata } from "next";
import { EB_Garamond, IM_Fell_English, STIX_Two_Text } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { DashboardGate } from "../DashboardGate";
import s from "../madar.module.css";

const display = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });
const body = EB_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const math = STIX_Two_Text({ subsets: ["latin", "greek"], style: ["italic"], weight: ["400"], variable: "--font-math" });

export const metadata: Metadata = {
  title: "Tutor dashboard, Madar Physics (demo)",
  description: "Demo tutor dashboard: uploaded lessons and notes, students, payments and monthly income.",
};

export default function MadarDashboardPage() {
  return (
    <div lang="en" dir="ltr" className={`${body.className} ${display.variable} ${math.variable} ${s.root} min-h-dvh`}>
      <DemoBar name="Madar Physics tutor dashboard" lang="en" />
      <DashboardGate />
    </div>
  );
}
