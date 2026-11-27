import { processSteps } from "@/mocks/services";

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-28 bg-background-50 relative">
      <div className="absolute inset-0 bg-grid-fine opacity-40 pointer-events-none"></div>
      <div className="relative w-full px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500 mb-3">
            // Operating Flow
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950 tracking-tight">
            四步走完整合作流程
          </h2>
          <p className="mt-3 text-foreground-700">
            以標準化 SOP 對接每一次需求，交付規格、時程與版本控制皆透明化。
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((s, i) => (
            <div
              key={s.step}
              className="relative rounded-xl border border-background-200 bg-background-50 p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500">
                  Step {s.step}
                </span>
                <div className="w-8 h-8 flex items-center justify-center rounded-md bg-primary-500/5 border border-background-200 text-primary-500">
                  <i className={`${s.icon} text-base`}></i>
                </div>
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground-950">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                {s.desc}
              </p>
              <div className="mt-6 pt-4 border-t border-dashed border-background-200 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-foreground-500">
                  Est. time
                </span>
                <span className="font-mono text-xs text-foreground-900">
                  {i === 0 ? "≤ 30 min" : i === 1 ? "≤ 24 hr" : i === 2 ? "5 – 15 D" : "≤ 2 D"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}