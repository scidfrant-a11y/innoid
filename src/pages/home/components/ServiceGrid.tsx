import { services, type ServiceItem } from "@/mocks/services";

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const isFeatured = index === 0;

  const handleCardClick = () => {
    window.open(item.formUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      onClick={handleCardClick}
      className={`service-card group relative flex flex-col rounded-xl border border-background-200 bg-background-50 hover:border-primary-300 cursor-pointer overflow-hidden ${
        isFeatured ? "md:col-span-2" : ""
      }`}
    >
      {/* Card header row */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-500">
            {item.code}
          </span>
          <span className="w-1 h-1 rounded-full bg-background-300"></span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-500">
            {item.subtitle}
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-accent-50 border border-accent-200">
          <span className="relative w-1.5 h-1.5 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500 status-dot"></span>
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent-700">
            {item.status}
          </span>
        </div>
      </div>

      <div className="px-5 pt-5 pb-4 flex items-start gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-500/5 border border-background-200 text-primary-500">
          <i className={`${item.icon} text-2xl`}></i>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-xl font-semibold text-foreground-950 tracking-tight">
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="px-5 pb-4 flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 rounded-md bg-secondary-100 text-secondary-900 text-[11px] font-mono"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="mx-5 border-t border-dashed border-background-200"></div>

      {/* Metrics */}
      <div className="px-5 py-4 grid grid-cols-3 gap-3">
        {item.metrics.map((m) => (
          <div key={m.label}>
            <div className="text-[10px] font-mono uppercase tracking-widest text-foreground-500">
              {m.label}
            </div>
            <div className="mt-1 font-heading text-sm font-semibold text-foreground-950">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Footer row */}
      <div className="mt-auto flex items-center justify-between px-5 py-4 bg-background-100 border-t border-background-200">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-foreground-700">
            <i className="ri-time-line text-foreground-500"></i>
            {item.eta}
          </div>
          {item.extraLinks?.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-accent-300 bg-accent-50 text-xs font-medium text-accent-600 hover:bg-accent-100 hover:border-accent-400 transition-colors whitespace-nowrap"
            >
              <i className={`${link.icon} text-sm`}></i>
              {link.label}
            </a>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-500 group-hover:gap-2.5 transition-all whitespace-nowrap">
          填寫表單
          <i className="ri-arrow-right-line"></i>
        </span>
      </div>
    </div>
  );
}

export default function ServiceGrid() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-background-100">
      <div className="w-full px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500 mb-3">
              // 05 Modules
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950 tracking-tight">
              Service Modules
            </h2>
            <p className="mt-3 text-foreground-700 text-base max-w-2xl">
              點選任一模組即可開啟對應的需求表單，並通知設計師開啟服務行動。
            </p>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest text-foreground-500">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500"></span>
              Operational
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-background-400"></span>
              Standby
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.id} item={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}