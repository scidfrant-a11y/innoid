import { documents } from "@/mocks/services";

export default function DocumentSection() {
  return (
    <section id="documents" className="relative py-20 md:py-28 bg-background-100">
      <div className="absolute inset-0 bg-grid-fine opacity-40 pointer-events-none"></div>
      <div className="relative w-full px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground-500 mb-3">
            // Resources
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950 tracking-tight">
            設計規範文件
          </h2>
          <p className="mt-3 text-foreground-700">
            點選下方文件即可下載或檢視最新版設計規範，供跨部門協作與外部廠商參考使用。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {documents.map((doc) => (
            <a
              key={doc.id}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex flex-col rounded-xl border border-background-200 bg-background-50 hover:border-primary-300 cursor-pointer transition-all duration-260 hover:-translate-y-0.5 overflow-hidden"
            >
              <div className="flex items-start gap-5 p-6 flex-1">
                <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-primary-500/5 border border-background-200 text-primary-500 shrink-0">
                  <i className={`${doc.icon} text-2xl`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-semibold text-foreground-950 tracking-tight">
                    {doc.title}
                  </h3>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-foreground-500 mt-0.5">
                    {doc.subtitle}
                  </div>
                  <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between px-6 py-4 bg-background-100 border-t border-background-200">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary-100 text-secondary-900 text-[11px] font-mono">
                    <i className="ri-file-pdf-line text-xs"></i>
                    {doc.fileType}
                  </span>
                  <span className="text-[11px] font-mono text-foreground-500">
                    {doc.fileSize}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-500 group-hover:gap-2.5 transition-all whitespace-nowrap">
                  下載文件
                  <i className="ri-download-line"></i>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}