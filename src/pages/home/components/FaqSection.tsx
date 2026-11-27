import { useState } from "react";
import { faqs } from "@/mocks/services";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 md:py-28 bg-background-50">
      <div className="w-full px-6 md:px-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500 mb-3">
            // FAQ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground-950 tracking-tight">
            常見問題
          </h2>
          <p className="mt-3 text-foreground-700 text-sm leading-relaxed">
            找不到答案？直接寫信到{" "}
            <a
              href="mailto:frant_wu@innodisk.com"
              className="text-primary-500 hover:text-primary-600 underline underline-offset-4 cursor-pointer"
            >
              frant_wu@innodisk.com
            </a>
            ，ID 會在 4 小時內回覆。
          </p>

          <div className="mt-8 rounded-xl border border-background-200 bg-background-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 flex items-center justify-center rounded-md bg-accent-500 text-background-50">
                <i className="ri-customer-service-2-line text-sm"></i>
              </div>
              <div className="font-heading text-sm font-semibold text-foreground-950">
                Support Hotline
              </div>
            </div>
            <div className="font-mono text-lg text-foreground-950">+886 2 7703 3000 ext.3181</div>
            <div className="text-[11px] font-mono text-foreground-500 mt-1">
              MON — FRI · 10:00 — 18:00 (GMT+8)
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {faqs.map((f, i) => {
            const active = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-xl border transition-colors ${
                  active
                    ? "border-primary-300 bg-background-50"
                    : "border-background-200 bg-background-50"
                }`}
              >
                <button
                  onClick={() => setOpen(active ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-foreground-500">
                      Q{String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-base font-semibold text-foreground-950">
                      {f.q}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full border transition-colors ${
                      active
                        ? "border-primary-300 text-primary-500 bg-primary-500/5"
                        : "border-background-300 text-foreground-700"
                    }`}
                  >
                    <i className={`text-sm ${active ? "ri-subtract-line" : "ri-add-line"}`}></i>
                  </div>
                </button>
                {active && (
                  <div className="px-5 pb-5 pl-16">
                    <p className="text-sm text-foreground-700 leading-relaxed">{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}