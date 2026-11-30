export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-background-50 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-70"></div>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background-100 to-transparent pointer-events-none"></div>

      <div className="relative w-full px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-12">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500 mb-4">
              Industrial Design / Service Request Portal
            </div>
            <h1 className="font-heading text-4xl md:text-6xl leading-[1.05] font-semibold text-foreground-950 tracking-tight">
              產品設計與支援<br />
              完整的<span className="text-primary-500">工業設計</span>服務。
            </h1>
            <p className="mt-6 text-base md:text-lg text-foreground-700 max-w-2xl leading-relaxed">
              從概念提案、CMF、渲染、使用手冊到包材，五大服務模組即點即用。
              以 B2B 級 SLA 標準交付，讓客戶、PM與ID團隊，在第一時間高效確認多項需求。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary-500 text-background-50 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                瀏覽服務項目
                <i className="ri-arrow-right-down-line"></i>
              </a>
              <a
                href="#process"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-background-300 bg-background-50 text-sm font-medium text-foreground-800 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-flow-chart"></i>
                查看合作流程
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
