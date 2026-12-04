/* ============================================================
 * HUAZHAN-EXPO · 深圳市华展时代展览有限公司 —— 站点数据层
 * 所有业务数据、展会信息、友情链接与中英文案集中管理
 * ============================================================ */
(function (w) {
  "use strict";

  /* ---------- 公司信息 ---------- */
  var COMPANY = {
    nameZh: "深圳市华展时代展览有限公司",
    nameEn: "SHENZHEN HUAZHAN TIMES EXHIBITION CO., LTD.",
    brand: "HUAZHAN-EXPO",
    domain: "huazhan-expo.cn",
    personZh: "刘春飞",
    personEn: "Mr. Liu",
    phone: "13544023133",
    email: "1491581119@qq.com",
    since: 2010
  };

  /* ---------- 友情链接 ---------- */
  var FRIENDLINKS = [
    { zh: "国际智算生态博览会", en: "AI Computing Ecosystem Expo", url: "components-expo.html", descZh: "深圳国际电子元器件展览会 · 2027年10月27-29日", descEn: "Shenzhen Electronic Components Expo · Oct 27–29, 2027", tag: "AI" },
    { zh: "中国电子信息博览会", en: "China Electronic Information Expo", url: "https://cef-expo.app.workbuddy.host/?sharecode=Y23OI537HW", descZh: "中国电子信息博览会 · 参展服务", descEn: "China Information Technology Expo", tag: "CITE" },
    { zh: "中国国际高新技术成果交易会", en: "China High-Tech Fair", url: "htc.html", descZh: "高新技术领域知名盛会", descEn: "Premier high-tech industry event", tag: "HTC" },
    { zh: "AI算力产业大会", en: "AI Computing Industry Conference", url: "ai-computing.html", descZh: "算力驱动智能时代 · 智算未来", descEn: "AI computing powers the intelligent era", tag: "AI" },
    { zh: "深圳市计算机行业协会", en: "Shenzhen Computer Industry Association", url: "", descZh: "行业合作伙伴", descEn: "Industry partner", tag: "计协", static: true },
    { zh: "深圳市电子商会", en: "Shenzhen Electronics Chamber of Commerce", url: "", descZh: "行业合作伙伴", descEn: "Industry partner", tag: "商会", static: true }
  ];

  /* ---------- 统计数据 ---------- */
  var STATS = [
    { num: 10, suffix: "+", zh: "年行业深耕", en: "Years of Expertise" },
    { num: 300, suffix: "+", zh: "场展会服务", en: "Exhibitions Served" },
    { num: 50, suffix: "+", zh: "国全球资源", en: "Countries Covered" },
    { num: 99.99, suffix: "%", zh: "客户满意度", en: "Client Satisfaction" }
  ];

  /* ---------- 核心业务 ---------- */
  var SERVICES = [
    { id: "domestic", icon: "globe-cn", color: "#22d3ee", zh: "国内展会", en: "Domestic Exhibitions",
      descZh: "聚焦电子、半导体、新能源、汽车等行业展会，提供展位预订、设计搭建与现场服务。",
      descEn: "Electronics, semiconductor, new energy & auto shows — booth booking, design, build and on-site service.",
      tagsZh: ["电子展", "半导体展", "具身智能展", "新能源展"], tagsEn: ["Electronics", "Semiconductor", "Embodied AI", "New Energy"] },
    { id: "overseas", icon: "globe", color: "#818cf8", zh: "海外展会", en: "Overseas Exhibitions",
      descZh: "覆盖欧美、日韩、东南亚知名展会，展位、行程、签证一站式安排。",
      descEn: "Top shows across Europe, America, Japan, Korea & Southeast Asia — booth, travel and visa in one stop.",
      tagsZh: ["德国展", "日本展", "美国展", "东南亚展"], tagsEn: ["Germany", "Japan", "USA", "SE Asia"] },
    { id: "booth", icon: "cube", color: "#f472b6", zh: "展位设计", en: "Booth Design",
      descZh: "展厅与展位创意设计、施工搭建，打造高辨识度的品牌展台。",
      descEn: "Creative showroom and booth design plus construction, building highly recognizable brand stands.",
      tagsZh: ["展厅设计", "展位设计", "展位搭建"], tagsEn: ["Showroom", "Booth Design", "Construction"] },
    { id: "ad", icon: "megaphone", color: "#fbbf24", zh: "广告制作", en: "Advertising",
      descZh: "展会广告设计、产品名录、物料制作与印刷，全面提升品牌形象。",
      descEn: "Exhibition ads, product catalogs, materials and printing to elevate your brand image.",
      tagsZh: ["广告设计", "产品名录", "物料印刷"], tagsEn: ["Ad Design", "Catalog", "Printing"] },
    { id: "visa", icon: "passport", color: "#34d399", zh: "签证办理", en: "Visa Services",
      descZh: "美洲、欧洲、亚洲、中东等全球商务签证专业代办，出签有保障。",
      descEn: "Professional business visa agency for the Americas, Europe, Asia and the Middle East.",
      tagsZh: ["美洲", "欧洲", "亚洲", "中东"], tagsEn: ["Americas", "Europe", "Asia", "Middle East"] },
    { id: "about", icon: "heart", color: "#e8c65a", zh: "关于华展", en: "About HUAZHAN",
      descZh: "深耕展览行业十余年，以专业与诚意，助力每一次精彩亮相。",
      descEn: "Over a decade in the exhibition industry — powering every great appearance with expertise and sincerity.",
      tagsZh: ["专业团队", "全球资源", "一站式服务"], tagsEn: ["Expert Team", "Global Network", "One-stop"] }
  ];

  /* ---------- 热门展会 ---------- */
  var EXHIBITIONS = [
    { type: "domestic", hot: true, url: "https://cef-expo.app.workbuddy.host/?sharecode=Y23OI537HW", date: "2027-04-09 至 04-11", dateEn: "Apr 09–11, 2027",
      zh: "中国电子信息博览会（深圳）", en: "China Electronic Information Expo (Shenzhen)",
      locZh: "深圳会展中心（福田）", locEn: "Shenzhen Convention & Exhibition Center (Futian)",
      tagZh: "电子信息", tagEn: "Electronics", color: "#22d3ee",
      descZh: "国家级电子信息产业盛会，聚焦集成电路、新型显示、人工智能与 5G 通信等前沿领域。",
      descEn: "A national-level expo covering integrated circuits, displays, AI and 5G communications." },
    { type: "domestic", hot: true, url: "https://cef-expo.app.workbuddy.host/?sharecode=Y23OI537HW", date: "2027-07-07 至 07-09", dateEn: "Jul 07–09, 2027",
      zh: "中国电子信息博览会（成都）", en: "China Electronic Information Expo (Chengdu)",
      locZh: "成都世纪城新国际会展中心", locEn: "Chengdu Century City New Int'l Convention Center",
      tagZh: "电子信息", tagEn: "Electronics", color: "#818cf8",
      descZh: "辐射西部地区的电子信息产业盛会，展示电子元器件、智能制造与消费电子最新成果。",
      descEn: "A leading electronics event in Western China showcasing components and smart manufacturing." },
    { type: "domestic", hot: true, date: "2027-10-27 至 10-29", dateEn: "Oct 27–29, 2027",
      zh: "深圳国际电子元器件展览会 · 国际智算生态博览会", en: "Shenzhen International Electronic Components Expo · AI Computing Ecosystem Expo",
      locZh: "深圳国际会展中心（宝安）6 号馆", locEn: "Shenzhen World Exhibition & Convention Center (Bao'an), Hall 6",
      tagZh: "电子元器件", tagEn: "Components", color: "#f472b6",
      descZh: "以电子元器件产业为基底，联动 AI 算力、数据中心液冷赛道，展示半导体器件、被动元件、连接器、汽车电子等前沿方案。",
      descEn: "Electronic components expo linked with AI computing and data center cooling, covering semiconductors and connectors." },
    { type: "domestic", hot: true, date: "2027-11-15 至 11-17", dateEn: "Nov 15–17, 2027",
      zh: "中国国际高新技术成果交易会（高交会）", en: "China Hi-Tech Fair (HTC)",
      locZh: "深圳国际会展中心（宝安）", locEn: "Shenzhen World Exhibition & Convention Center (Bao'an)",
      tagZh: "高新技术", tagEn: "Hi-Tech", color: "#34d399",
      descZh: "中国知名的高新技术产业盛会，集成果展示、技术交易、项目投资与产业合作于一体。",
      descEn: "A leading hi-tech fair integrating exhibition, technology trading, investment and industry cooperation." }
  ];

  /* ---------- 为什么选择华展时代 ---------- */
  var WHY = [
    { icon: "users", zh: "专业团队", en: "Expert Team", descZh: "资深展览策划与设计团队，用心服务每一位客户", descEn: "Senior planners and designers, dedicated to every client" },
    { icon: "network", zh: "全球资源", en: "Global Network", descZh: "覆盖国内外知名展会资源，助力企业开拓全球市场", descEn: "Global exhibition resources to expand your market" },
    { icon: "layers", zh: "一站式服务", en: "One-stop Service", descZh: "展位预订、设计搭建、宣传物料与签证，全流程无忧", descEn: "Booth, design, materials and visas — all in one place" },
    { icon: "shield", zh: "贴心保障", en: "Trusted Support", descZh: "专人全程跟进，让您参展省心、省时、省力", descEn: "Dedicated follow-up for a worry-free experience" }
  ];

  /* ---------- 流程 ---------- */
  var STEPS = [
    { n: "01", zh: "需求沟通", en: "Consultation", descZh: "了解参展目标与需求", descEn: "Understand your goals" },
    { n: "02", zh: "方案定制", en: "Tailored Plan", descZh: "展位与行程整体规划", descEn: "Booth & itinerary planning" },
    { n: "03", zh: "执行落地", en: "Execution", descZh: "搭建、物料与签证办理", descEn: "Build, materials & visa" },
    { n: "04", zh: "现场服务", en: "On-site Support", descZh: "全程专人跟进保障", descEn: "Full on-site support" }
  ];

  /* ---------- 多语言文案 ---------- */
  var I18N = {
    zh: {
      brandSub: "专业展览服务机构",
      navHome: "首页", navService: "核心业务", navShows: "热门展会", navWhy: "关于华展", navProcess: "服务流程", navContact: "联系我们",
      navGetQuote: "获取报价",
      heroKicker: "HUAZHAN-EXPO · 连接世界的展览桥梁",
      heroTitle1: "链接全球展会", heroTitle2: "赋能品牌未来",
      heroTypePrefix: "一站式", heroTypeWords: ["展位预订", "展位设计搭建", "广告制作", "签证办理"], heroTypeSuffix: "专家",
      heroDesc: "深耕展览行业十余年，为国内外企业提供从展位预订、创意设计到现场搭建、商务签证的一站式专业展览服务。",
      heroCta1: "浏览热门展会", heroCta2: "立即获取报价",
      heroTrusted: "信赖之选 · 服务全球 300+ 参展企业",
      scrollHint: "向下探索",
      statTitle: "用数据说话",
      svcKicker: "OUR SERVICES", svcTitle: "核心业务", svcSub: "五大业务板块，覆盖参展全流程",
      svcLearn: "了解详情",
      showsKicker: "LATEST EXHIBITIONS", showsTitle: "热门展会", showsSub: "精选国内外优质展会，把握每一个商业机遇",
      filterAll: "全部", filterDomestic: "国内展会", filterOverseas: "海外展会",
      showHot: "热门", showView: "查看详情", showBooking: "接受预订",
      whyKicker: "WHY CHOOSE US", whyTitle: "为什么选择华展时代", whySub: "以专业铸就品质，以服务赢得信赖",
      processKicker: "HOW IT WORKS", processTitle: "服务流程", processSub: "简单四步，让参展变得轻松高效",
      formKicker: "GET IN TOUCH", formTitle: "开启您的参展之旅", formSub: "填写下方信息，我们将在 24 小时内与您联系，提供专属参展方案。",
      formName: "您的姓名", formCompany: "公司名称", formPhone: "联系电话", formEmail: "电子邮箱",
      formService: "意向服务", formServicePh: "请选择服务类型", formMessage: "需求描述", formMessagePh: "简要描述您的参展需求、目标展会或预算……",
      formServiceOptions: ["国内展会", "海外展会", "展位设计", "广告制作", "签证办理", "其他"],
      formSubmit: "提交需求", formSubmitting: "提交中…", formAgree: "我同意华展时代展览使用以上信息与我联系",
      formSuccessTitle: "感谢您的咨询！", formSuccess: "请致电 刘春飞 135-4402-3133，或发邮件至 1491581119@qq.com，我们将第一时间为您服务。", formFail: "提交失败，请稍后重试、致电 135-4402-3133 或发邮件至 1491581119@qq.com。",
      formNote: "您的信息仅用于业务联系，我们严格保密。",
      directCall: "或直接致电",
      linksTitle: "友情链接", linksSub: "合作伙伴与行业平台",
      footAbout: "专注国内外展会服务、展位设计搭建、广告制作与签证办理，为企业提供一站式展览解决方案。",
      footQuick: "快速导航", footService: "业务范围", footPartner: "合作伙伴", footContact: "联系方式",
      footRights: "版权所有", footBackTop: "返回顶部",
      statExh: "展会服务", statCountry: "覆盖国家", statHappy: "客户满意", statYears: "年行业深耕",
      cPerson: "联系人", cPhone: "联系电话", cEmail: "电子邮箱", cWeb: "官方网站", cAddr: "公司地址",
      cPersonVal: "刘春飞 / Mr. Liu",
      cAddrVal: "深圳市龙华区民治街道新牛路港深国际中心11楼B11-02（邮编 518131）",
      aboutTitle: "十余年专注，只为每一次精彩亮相",
      aboutDesc: "深圳市华展时代展览有限公司深耕展览行业十余年，累计服务 300+ 场国内外展会，业务覆盖电子、半导体、新能源、汽车、生物医药等多个领域，并重点布局 AI 算力、液冷散热、AI 服务器等新兴赛道。我们以专业的策划团队、全球化的展会资源与贴心的一站式服务，助力中国企业走向世界，也助力海外品牌走进中国。",
      langLabel: "EN", hotline: "咨询热线", welcome: "欢迎访问 HUAZHAN-EXPO 官网"
    },
    en: {
      brandSub: "Professional Exhibition Services",
      navHome: "Home", navService: "Services", navShows: "Exhibitions", navWhy: "About Us", navProcess: "Process", navContact: "Contact",
      navGetQuote: "Get a Quote",
      heroKicker: "HUAZHAN-EXPO · Your Bridge to the World",
      heroTitle1: "Connecting Global Exhibitions", heroTitle2: "Empowering Your Brand",
      heroTypePrefix: "One-stop", heroTypeWords: ["Booth Booking", "Booth Design & Build", "Advertising", "Visa Services"], heroTypeSuffix: "Expert",
      heroDesc: "With over a decade in the industry, we provide one-stop exhibition services — from booth booking and creative design to on-site construction and business visas.",
      heroCta1: "Explore Exhibitions", heroCta2: "Get a Quote",
      heroTrusted: "Trusted by 300+ exhibitors worldwide",
      scrollHint: "Scroll to explore",
      statTitle: "By the numbers",
      svcKicker: "OUR SERVICES", svcTitle: "Core Services", svcSub: "Five business lines covering the entire exhibiting process",
      svcLearn: "Learn more",
      showsKicker: "LATEST EXHIBITIONS", showsTitle: "Featured Exhibitions", showsSub: "Handpicked premium shows — seize every business opportunity",
      filterAll: "All", filterDomestic: "Domestic", filterOverseas: "Overseas",
      showHot: "Hot", showView: "View details", showBooking: "Booking open",
      whyKicker: "WHY CHOOSE US", whyTitle: "Why HUAZHAN-EXPO", whySub: "Quality through expertise, trust through service",
      processKicker: "HOW IT WORKS", processTitle: "Our Process", processSub: "Four simple steps to make exhibiting effortless",
      formKicker: "GET IN TOUCH", formTitle: "Start Your Exhibiting Journey", formSub: "Fill in the form below and we'll contact you within 24 hours with a tailored plan.",
      formName: "Your Name", formCompany: "Company", formPhone: "Phone", formEmail: "E-mail",
      formService: "Service Needed", formServicePh: "Select a service", formMessage: "Your Message", formMessagePh: "Briefly describe your needs, target show or budget…",
      formServiceOptions: ["Domestic Exhibitions", "Overseas Exhibitions", "Booth Design", "Advertising", "Visa Services", "Other"],
      formSubmit: "Send Request", formSubmitting: "Sending…", formAgree: "I agree that HUAZHAN-EXPO may use this information to contact me",
      formSuccessTitle: "Thank you!", formSuccess: "Please call Mr. Liu at 135-4402-3133 or email 1491581119@qq.com — we will assist you right away.", formFail: "Submission failed. Please retry, call 135-4402-3133 or email 1491581119@qq.com.",
      formNote: "Your information is used only for business contact and kept strictly confidential.",
      directCall: "Or call us",
      linksTitle: "Our Partners", linksSub: "Partners & industry platforms",
      footAbout: "Specializing in domestic & overseas exhibitions, booth design & build, advertising and visa services — one-stop exhibition solutions.",
      footQuick: "Quick Links", footService: "Services", footPartner: "Partners", footContact: "Contact",
      footRights: "All rights reserved", footBackTop: "Back to top",
      statExh: "Exhibitions", statCountry: "Countries", statHappy: "Satisfaction", statYears: "Years of Expertise",
      cPerson: "Contact", cPhone: "Phone", cEmail: "E-mail", cWeb: "Website", cAddr: "Address",
      cPersonVal: "Mr. Liu / 刘春飞",
      cAddrVal: "B11-02, 11/F, Gangshen International Center, Xinniu Road, Minzhi Subdistrict, Longhua District, Shenzhen 518131",
      aboutTitle: "A Decade of Focus, Every Appearance Counts",
      aboutDesc: "With over a decade in the exhibition industry, HUAZHAN-EXPO has served 300+ shows at home and abroad across electronics, semiconductors, new energy, automotive and biomedicine, with a strong focus on emerging sectors such as AI computing, liquid cooling and AI servers. With expert planners, global resources and one-stop service, we help Chinese brands go global and international brands enter China.",
      langLabel: "中", hotline: "Hotline", welcome: "Welcome to HUAZHAN-EXPO"
    }
  };

  w.HUAZHAN_DATA = {
    COMPANY: COMPANY,
    FRIENDLINKS: FRIENDLINKS,
    STATS: STATS,
    SERVICES: SERVICES,
    EXHIBITIONS: EXHIBITIONS,
    WHY: WHY,
    STEPS: STEPS,
    I18N: I18N
  };
})(window);
