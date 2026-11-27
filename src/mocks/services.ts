export type ServiceItem = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  formUrl: string;
  extraLinks?: { label: string; url: string; icon: string }[];
  tags: string[];
  eta: string;
  volume: string;
  status: "OPERATIONAL" | "BUSY" | "MAINTENANCE";
  metrics: { label: string; value: string }[];
};

export const services: ServiceItem[] = [
  {
    id: "product-design",
    code: "IDS-01",
    title: "產品設計提案",
    subtitle: "Product Design Proposal",
    description:
      "從市場洞察、產品定位到造型概念與工程可行性評估，交付完整的設計提案書與 3D 概念草模。",
    icon: "ri-lightbulb-flash-line",
    formUrl:
      "https://docs.google.com/forms/d/1pw3zDCUD6Uri70rvgj8RveXb7dZMwZYuWFMBNUGhE_Y/viewform",
    tags: ["Concept", "Sketch", "3D Model", "Spec"],
    eta: "10 – 15 工作天",
    volume: "月均 24 件",
    status: "OPERATIONAL",
    metrics: [
      { label: "SLA", value: "14D" },
      { label: "交付格式", value: "PPT / STEP" },
    ],
  },
  {
    id: "cmf",
    code: "IDS-02",
    title: "CMF 需求",
    subtitle: "Color · Material · Finish",
    description:
      "針對材質、色彩、表面處理進行系統性提案，含量產工藝驗證與樣板打樣建議。",
    icon: "ri-palette-line",
    formUrl:
      "https://docs.google.com/forms/d/1IGX6noxxYjO2qXgytdLVkuK75Gm2kzdNUTANvh2nApI/viewform",
    tags: ["Color", "Material", "Finish", "Sample"],
    eta: "7 – 12 工作天",
    volume: "月均 31 件",
    status: "OPERATIONAL",
    metrics: [
      { label: "SLA", value: "2D" },
      { label: "色卡", value: "Pantone" },
    ],
  },
  {
    id: "rendering",
    code: "IDS-03",
    title: "圖面渲染需求",
    subtitle: "3D Rendering",
    description:
      "以 Keyshot 進行高擬真渲染，涵蓋情境圖、爆炸圖、簡易動畫展示。",
    icon: "ri-image-line",
    formUrl:
      "https://docs.google.com/forms/d/14tc3Zs5tviijMX6ElPoMLmMHeq2r7lQvV62yRtQ6lmM/viewform",
    tags: ["Keyshot", "Scene", "Explode", "Animation"],
    eta: "5 – 8 工作天",
    volume: "月均 42 件",
    status: "OPERATIONAL",
    metrics: [
      { label: "SLA", value: "7D" },
      { label: "解析度", value: "4K" },
      { label: "格式", value: "PNG" },
    ],
  },
  {
    id: "manual",
    code: "IDS-04",
    title: "使用手冊圖面",
    subtitle: "Manual Illustration",
    description:
      "產出黑白線稿、步驟圖與零件爆炸圖，支援多語系版本，符合出貨與法規需求。",
    icon: "ri-book-open-line",
    formUrl:
      "https://docs.google.com/forms/d/1FfbPGJY-6qj6N0-FdUKBTZw_gx5ZuKt10XzbPZNXBUc/viewform",
    tags: ["Line Art", "Step", "Exploded", "Multi-Lang"],
    eta: "6 – 10 工作天",
    volume: "月均 18 件",
    status: "OPERATIONAL",
    metrics: [
      { label: "SLA", value: "9D" },
      { label: "格式", value: "AI / PDF" },
    ],
  },
  {
    id: "packaging",
    code: "IDS-05",
    title: "包材需求",
    subtitle: "Packaging Design",
    description:
      "包裝結構、視覺設計與量產打樣，涵蓋緩衝結構驗證、印刷刀模與環保材質評估。",
    icon: "ri-inbox-archive-line",
    formUrl:
      "https://docs.google.com/forms/d/1rwZzS6GHBFSI5uG37SZLsFj2YGkdCLCXvL3b5rtKNK8/viewform",
    extraLinks: [
      {
        label: "產品落摔確認表",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSc5wCjLV1scVB9PGTXGg8RHWl4RFdF6j3_JaPDA5WF5-GDQOg/viewform",
        icon: "ri-checkbox-multiple-line",
      },
    ],
    tags: ["Structure", "Graphic", "Dieline", "Eco"],
    eta: "8 – 14 工作天",
    volume: "月均 12 件",
    status: "OPERATIONAL",
    metrics: [
      { label: "SLA", value: "依需求" },
      { label: "打樣", value: "1 版" },
    ],
  },
];

export const overviewStats = [
  { label: "累計交付", value: "94", unit: "件", icon: "ri-checkbox-circle-line" },
  { label: "平均週期", value: "8", unit: "天", icon: "ri-time-line" },
];

export const processSteps = [
  {
    step: "01",
    title: "填寫需求表單",
    desc: "選擇對應服務項目，填寫產品類型、數量、期程與參考資料。",
    icon: "ri-file-list-3-line",
  },
  {
    step: "02",
    title: "ID需求釐清",
    desc: "24 小時內指派專案設計人員，透過會議或訊息確認 scope 與交付規格。",
    icon: "ri-chat-check-line",
  },
  {
    step: "03",
    title: "設計執行 / 送審",
    desc: "設計師依 SLA 執行，每個里程碑追蹤並回報設計進度。",
    icon: "ri-tools-line",
  },
  {
    step: "04",
    title: "交付與歸檔",
    desc: "檔案上傳宜鼎公司內網，附上CMF文件、圖面供後續使用。",
    icon: "ri-inbox-archive-line",
  },
];

export const faqs = [
  {
    q: "填完表單後多久會收到回覆？",
    a: "系統會即時通知ID團隊，一般在 4 小時內回覆確認、24 小時內完成需求釐清會議。",
  },
  {
    q: "可以同時提出多個服務項目嗎？",
    a: "可以。若同一產品同時需要 CMF + 渲染 + 包材，建議在提案階段一併說明，ID 會拆分為子任務並整合排程。",
  },
  {
    q: "檔案格式支援哪些？",
    a: "設計交付支援 STEP / IGS / AI / PDF / PNG ，可於表單中勾選或備註。",
  },
];

export const documents = [
  {
    id: "doc-01",
    title: "產品塗裝規範",
    subtitle: "Product Coating Specification",
    description:
      "產品表面處理、塗裝工藝與色彩標準化作業規範文件，含材質對照表與品質檢驗標準，適用於全產品線外觀開發。",
    icon: "ri-paint-brush-line",
    fileType: "PDF",
    fileSize: "2.4 MB",
    url: "https://drive.google.com/file/d/10TVoquGSXJjnCqwH2-WRoWH6bdyvYz_f/view?usp=sharing",
  },
  {
    id: "doc-02",
    title: "I/O 圖示設計規範",
    subtitle: "I/O Icon Design Specification",
    description:
      "I/O 連接埠圖示繪製標準，包含尺寸定義、線條粗細、色彩規範與應用場景指南，確保跨產品視覺一致性。",
    icon: "ri-shapes-line",
    fileType: "PDF",
    fileSize: "1.8 MB",
    url: "https://drive.google.com/file/d/1qj8auHphAMg2kWm0kaP-hctPDvI00pqR/view?usp=sharing",
  },
];