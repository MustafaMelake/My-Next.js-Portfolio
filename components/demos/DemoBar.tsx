import Link from "next/link";
import { whatsappWith } from "@/lib/site";

/**
 * Thin strip on top of every demo: says plainly that this is a demo with a
 * made-up brand, and turns the visitor into a lead.
 */
export function DemoBar({ name }: { name: string }) {
  return (
    <div className="relative z-50 bg-neutral-950 text-neutral-100">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 text-[13px]">
        <p>
          <span className="me-2 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-bold">ديمو</span>
          ده موقع تجريبي باسم وهمي، من تصميم مصطفى مليكة.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={whatsappWith(`أهلًا مصطفى، شفت ديمو ${name} وعايز موقع زيه.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-300 underline-offset-4 hover:underline"
          >
            عايز موقع زيه؟ كلّمني
          </a>
          <Link href="/ar#demos" className="text-neutral-400 underline-offset-4 hover:text-white hover:underline">
            باقي المواقع
          </Link>
        </div>
      </div>
    </div>
  );
}
