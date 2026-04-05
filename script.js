const heroVisual={
  image:"assets/hero-wallpaper.png",
  alt:{
    en:"Home service team walking toward a modern villa",
    ar:"فريق خدمات منزلية يتجه نحو فيلا عصرية"
  }
};

const emirateOrder=["Abu Dhabi","Dubai","Sharjah","Ajman","Ras Al Khaimah","Umm Al Quwain","Fujairah"];

const emirateNames={
  en:{"Abu Dhabi":"Abu Dhabi",Dubai:"Dubai",Sharjah:"Sharjah",Ajman:"Ajman","Ras Al Khaimah":"Ras Al Khaimah","Umm Al Quwain":"Umm Al Quwain",Fujairah:"Fujairah"},
  ar:{"Abu Dhabi":"أبوظبي",Dubai:"دبي",Sharjah:"الشارقة",Ajman:"عجمان","Ras Al Khaimah":"رأس الخيمة","Umm Al Quwain":"أم القيوين",Fujairah:"الفجيرة"}
};

const serviceCatalog=[
  ["Plumber","plumber"],
  ["Electrician","electrician"],
  ["Air Conditioning Technician","ac"],
  ["Carpenter","carpenter"],
  ["Painter","painter"],
  ["Tile Installer","tile"],
  ["Locksmith","locksmith"],
  ["Appliance Repair Technician","appliance"],
  ["Cleaning Worker","cleaning"]
];

const serviceNames={
  en:Object.fromEntries(serviceCatalog.map(([title])=>[title,title])),
  ar:{
    Plumber:"سباك",
    Electrician:"كهربائي",
    "Air Conditioning Technician":"فني تكييف",
    Carpenter:"نجار",
    Painter:"دهان",
    "Tile Installer":"فني تركيب بلاط",
    Locksmith:"فني أقفال",
    "Appliance Repair Technician":"فني صيانة أجهزة",
    "Cleaning Worker":"عامل نظافة"
  }
};

const emirateImages={
  "Abu Dhabi":"assets/images/emirates/abu-dhabi.jpg",
  Dubai:"assets/images/emirates/dubai.jpg",
  Sharjah:"assets/images/emirates/sharjah.jpg",
  Ajman:"assets/images/emirates/ajman.jpg",
  "Ras Al Khaimah":"assets/images/emirates/ras-al-khaimah.jpg",
  "Umm Al Quwain":"assets/images/emirates/umm-al-quwain.jpg",
  Fujairah:"assets/images/emirates/fujairah.jpg"
};

const serviceBackgrounds={
  Plumber:"assets/images/services/plumber.jpg",
  Electrician:"assets/images/services/electrician.jpg",
  "Air Conditioning Technician":"assets/images/services/ac-technician.jpg",
  Carpenter:"assets/images/services/carpenter.jpg",
  Painter:"assets/images/services/painter.jpg",
  "Tile Installer":"assets/images/services/tile-installer.jpg",
  Locksmith:"assets/images/services/locksmith.jpg",
  "Appliance Repair Technician":"assets/images/services/appliance-repair.jpg",
  "Cleaning Worker":"assets/images/services/cleaning-worker.jpg"
};

const serviceBackgroundPositions={
  Carpenter:"center 72%"
};

const servicePhonesByEmirate={
  "Abu Dhabi":{
    Plumber:"+971 56 929 4279",
    Electrician:"+971 56 929 4279",
    "Air Conditioning Technician":"+971 58 945 8667",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 740 0710",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  },
  Dubai:{
    Plumber:"+971 56 929 4279",
    Electrician:"+971 56 929 4279",
    "Air Conditioning Technician":"+971 58 945 8667",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 740 0710",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  },
  Sharjah:{
    Plumber:"+971 56 388 9560",
    Electrician:"+971 6 575 4945",
    "Air Conditioning Technician":"+971 56 630 7626",
    Carpenter:"+971 55 123 9095",
    Painter:"+971 56 630 7626",
    "Tile Installer":"+971 6 562 6539",
    Locksmith:"+971 55 123 9095",
    "Appliance Repair Technician":"+971 55 306 1138",
    "Cleaning Worker":"+971 56 630 7626"
  },
  Ajman:{
    Plumber:"+971 56 929 4279",
    Electrician:"+971 56 929 4279",
    "Air Conditioning Technician":"+971 56 630 7626",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 740 0710",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  },
  "Ras Al Khaimah":{
    Plumber:"+971 56 388 9560",
    Electrician:"+971 55 123 9095",
    "Air Conditioning Technician":"+971 58 945 8667",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 562 6539",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  },
  "Umm Al Quwain":{
    Plumber:"+971 56 388 9560",
    Electrician:"+971 55 123 9095",
    "Air Conditioning Technician":"+971 58 945 8667",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 740 0710",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  },
  Fujairah:{
    Plumber:"+971 56 388 9560",
    Electrician:"+971 55 123 9095",
    "Air Conditioning Technician":"+971 58 945 8667",
    Carpenter:"+971 54 781 2591",
    Painter:"+971 50 892 7532",
    "Tile Installer":"+971 6 740 0710",
    Locksmith:"+971 55 194 9412",
    "Appliance Repair Technician":"+971 50 949 5501",
    "Cleaning Worker":"+971 50 127 4910"
  }
};

const workerDirectory=emirateOrder.map((emirate)=>({
  emirate,
  slug:emirate.toLowerCase().replace(/\s+/g,"-"),
  image:{url:emirateImages[emirate],alt:{en:`${emirate} city view`,ar:`مشهد ${emirateNames.ar[emirate]}`}},
  services:serviceCatalog.map(([title,icon])=>({
    title,
    icon,
    phone:servicePhonesByEmirate[emirate]?.[title]||""
  }))
}));

const translations={
  en:{
    pageTitle:"UAE Home services | Home Maintenance Directory",
    metaDescription:"Browse trusted home service professionals across all seven Emirates with direct Call and WhatsApp actions.",
    announcementText:"Find trusted home service professionals across all Emirates",
    closeAnnouncement:"Dismiss announcement",
    closeModal:"Close contact modal",
    brandHome:"UAE Home services home",
    brandTitle:"UAE Home services",
    brandSubtitle:"Premium home services directory",
    footerBrandSubtitle:"Home maintenance directory across all Emirates",
    toggleNavigation:"Toggle navigation",
    mainNavigation:"Main navigation",
    languageSwitcher:"Language switcher",
    navHome:"Home",
    navEmirates:"Emirates",
    navServices:"Services",
    navFaq:"FAQ",
    browseNow:"Browse Emirates",
    darkMode:"Dark Mode",
    lightMode:"Light Mode",
    heroEyebrow:"UAE Home Services Directory",
    heroTitle:"Find trusted home service professionals across the UAE.",
    heroText:"Choose an Emirate, review available services, then contact providers by call or WhatsApp when needed.",
    exploreEmirates:"Browse Emirates",
    viewServices:"Explore Services",
    directoryEyebrow:"Browse By Emirate",
    directoryTitle:"Choose an Emirate to browse available services.",
    directoryText:"Select an Emirate card to view available contacts, then use Call or WhatsApp in the popup.",
    searchLabel:"Search by Emirate or service",
    searchPlaceholder:"Search Dubai, Plumber, Locksmith...",
    searchHint:"Search instantly by Emirate name or service profession.",
    clearSearch:"Clear",
    guideEyebrow:"How To Use The Directory",
    guideText:"Choose an Emirate, browse services, then open contacts for Call or WhatsApp when needed.",
    guideStepOneTitle:"Choose Emirate",
    guideStepTwoTitle:"Browse Services",
    guideStepThreeTitle:"Open Contacts",
    faqEyebrow:"FAQ",
    faqTitle:"Common questions before contacting a service provider",
    faqText:"Quick answers about how to select an Emirate, open service contacts, and use Call or WhatsApp safely.",
    faqQ1:"How do I find service contacts in a specific Emirate?",
    faqA1:"Go to the Emirates section, choose your Emirate card, and service contacts for that Emirate will open in the popup.",
    faqQ2:"Do all Emirates have the same service categories?",
    faqA2:"Yes. Each Emirate includes the same core maintenance categories so browsing stays consistent.",
    faqQ3:"How can I call or send WhatsApp quickly?",
    faqA3:"Inside the popup, use Call for direct dialing or WhatsApp to open a ready chat with the service provider.",
    footerDescription:"A clean UAE services directory for browsing trusted maintenance contacts by Emirate and profession.",
    quickLinks:"Quick Links",
    coverage:"Coverage",
    footerCopyright:"© 2026 UAE Home services. All rights reserved.",
    statEmirates:"Emirates",
    statContacts:"Contacts",
    serviceCountChip:"{count} services",
    resultsSelected:"Showing {count} Emirates. Select one to view service contacts.",
    resultsSearch:"Showing {count} matching Emirates for \"{query}\".",
    noResultsSearch:"No Emirates matched \"{query}\".",
    noResultsSelected:"Select an Emirate card to open service contacts.",
    noMatchesTitle:"No matching Emirates",
    noMatchesText:"Try another Emirate or service name, or clear the search.",
    modalEyebrow:"Services & Contacts",
    modalTitle:"Services in {emirate}",
    modalText:"{count} available services with direct contact options.",
    workerCardDescription:"Direct call and WhatsApp options.",
    callNow:"Call Now",
    whatsapp:"WhatsApp",
    selectEmirate:"Select {emirate}",
    modalFocusLabel:"Selected Service",
    modalPhoneLabel:"Direct Number",
    availableServices:"Available Services",
    openContact:"View Contact"
  },
  ar:{
    pageTitle:"UAE Home services | دليل الصيانة المنزلية",
    metaDescription:"تصفح مقدمي خدمات منزلية موثوقين في جميع الإمارات السبع مع أزرار اتصال وواتساب مباشرة.",
    announcementText:"اعثر على مقدمي خدمات منزلية موثوقين في جميع إمارات الدولة",
    closeAnnouncement:"إغلاق الإعلان",
    closeModal:"إغلاق نافذة جهات التواصل",
    brandHome:"العودة إلى الصفحة الرئيسية",
    brandTitle:"UAE Home services",
    brandSubtitle:"دليل خدمات منزلية موثوق في الإمارات",
    footerBrandSubtitle:"خدمات منزلية في جميع الإمارات",
    toggleNavigation:"فتح أو إغلاق القائمة",
    mainNavigation:"التنقل الرئيسي",
    languageSwitcher:"مبدل اللغة",
    navHome:"الرئيسية",
    navEmirates:"الإمارات",
    navServices:"الخدمات",
    navFaq:"الأسئلة الشائعة",
    browseNow:"استكشف الإمارات",
    darkMode:"داكن",
    lightMode:"فاتح",
    heroEyebrow:"دليل الخدمات المنزلية في الإمارات",
    heroTitle:"اعثر على مقدمي خدمات منزلية موثوقين في جميع أنحاء الإمارات\u2009.",
    heroText:"اختر الإمارة، راجع الخدمات المتاحة، ثم تواصل عبر الاتصال أو واتساب عند الحاجة.",
    exploreEmirates:"استكشف الإمارات",
    viewServices:"استعرض الخدمات",
    directoryEyebrow:"التصفح حسب الإمارة",
    directoryTitle:"اختر إمارة لتصفح الخدمات المتاحة.",
    directoryText:"اختر بطاقة الإمارة لعرض الخدمات، ثم استخدم الاتصال أو واتساب من داخل النافذة.",
    searchLabel:"ابحث حسب الإمارة أو المهنة",
    searchPlaceholder:"ابحث عن دبي أو سباك أو فني أقفال...",
    searchHint:"ابحث باسم الإمارة أو نوع الخدمة لتصفية البطاقات الظاهرة.",
    clearSearch:"مسح",
    guideEyebrow:"طريقة الاستخدام",
    guideText:"اختر الإمارة، تصفح الخدمات، ثم افتح جهات التواصل عبر الاتصال أو واتساب عند الحاجة.",
    guideStepOneTitle:"اختر الإمارة",
    guideStepTwoTitle:"تصفح الخدمات",
    guideStepThreeTitle:"افتح جهات التواصل",
    faqEyebrow:"أسئلة شائعة",
    faqTitle:"أسئلة شائعة قبل التواصل مع مقدم الخدمة",
    faqText:"إجابات سريعة حول اختيار الإمارة، فتح جهات التواصل، واستخدام الاتصال أو واتساب بأمان.",
    faqQ1:"كيف أجد جهات التواصل في إمارة معينة؟",
    faqA1:"اذهب إلى قسم الإمارات، ثم اختر بطاقة الإمارة، وستظهر جهات التواصل الخاصة بتلك الإمارة داخل النافذة المنبثقة.",
    faqQ2:"هل جميع الإمارات تحتوي على نفس فئات الخدمات؟",
    faqA2:"نعم. كل إمارة تشمل نفس الفئات الأساسية لتبقى تجربة التصفح متسقة.",
    faqQ3:"كيف أتواصل عبر الاتصال أو واتساب بسرعة؟",
    faqA3:"داخل النافذة المنبثقة، استخدم الاتصال للمكالمة المباشرة أو واتساب لفتح محادثة جاهزة مع مقدم الخدمة.",
    footerDescription:"دليل منظم لتصفح جهات الخدمات المنزلية الموثوقة حسب الإمارة والمهنة.",
    quickLinks:"روابط سريعة",
    coverage:"التغطية",
    footerCopyright:"© 2026 UAE Home services. جميع الحقوق محفوظة.",
    statEmirates:"إمارات",
    statContacts:"جهات التواصل",
    serviceCountChip:"{count} خدمات",
    resultsSelected:"يتم عرض {count} إمارات. اختر بطاقة لعرض جهات التواصل.",
    resultsSearch:"يتم عرض {count} إمارات مطابقة لعبارة \"{query}\".",
    noResultsSearch:"لا توجد إمارات مطابقة لعبارة \"{query}\".",
    noResultsSelected:"اختر بطاقة إمارة لعرض جهات التواصل.",
    noMatchesTitle:"لا توجد إمارات مطابقة",
    noMatchesText:"جرّب اسم إمارة أو خدمة مختلفة، أو امسح البحث.",
    openContact:"عرض التواصل",
    modalEyebrow:"الخدمات وجهات التواصل",
    modalTitle:"خدمات {emirate}",
    modalText:"{count} خدمات متاحة مع خيارات تواصل مباشرة.",
    workerCardDescription:"اتصال مباشر وخيار واتساب.",
    callNow:"اتصل الآن",
    whatsapp:"واتساب",
    selectEmirate:"اختر {emirate}",
    modalFocusLabel:"الخدمة المحددة",
    modalPhoneLabel:"رقم التواصل",
    availableServices:"الخدمات المتاحة"
  }
};

const refs={
  announcementBar:document.getElementById("announcementBar"),
  dismissAnnouncement:document.getElementById("dismissAnnouncement"),
  emirateTabs:document.getElementById("emirateTabs"),
  servicesGrid:document.getElementById("servicesGrid"),
  searchInput:document.getElementById("searchInput"),
  resultsSummary:document.getElementById("resultsSummary"),
  clearSearch:document.getElementById("clearSearch"),
  inlineClearSearch:document.getElementById("inlineClearSearch"),
  heroStats:document.getElementById("heroStats"),
  navToggle:document.getElementById("navToggle"),
  siteHeader:document.querySelector(".site-header"),
  heroSection:document.querySelector(".hero"),
  siteNav:document.getElementById("siteNav"),
  themeToggle:document.getElementById("themeToggle"),
  themeToggleText:document.getElementById("themeToggleText"),
  themeToggleIcon:document.getElementById("themeToggleIcon"),
  langButtons:[...document.querySelectorAll(".lang-button")],
  footerCoverageList:document.getElementById("footerCoverageList"),
  heroImage:document.getElementById("heroImage"),
  contactModal:document.getElementById("contactModal"),
  modalPanel:document.querySelector(".directory-modal__panel"),
  closeModal:document.getElementById("closeModal"),
  modalEyebrow:document.getElementById("modalEyebrow"),
  modalTitle:document.getElementById("modalTitle"),
  modalText:document.getElementById("modalText"),
  modalGrid:document.getElementById("modalGrid"),
  modalServicesLabel:document.getElementById("modalServicesLabel")
};

const allServices=workerDirectory.flatMap((entry)=>entry.services.map((service)=>({emirate:entry.emirate,...service})));
const rank=new Map(emirateOrder.map((name,i)=>[name,i]));
const state={language:"en",theme:"light",activeEmirate:emirateOrder[0],query:"",modalEmirate:emirateOrder[0]};
let modalCloseTimer=0;
let lastFocused=null;

const interpolate=(template,values={})=>String(template).replace(/\{(\w+)\}/g,(_,key)=>String(values[key]??""));
const t=(key,values)=>{const pack=translations[state.language]||translations.en;const template=pack[key]??translations.en[key]??key;return values?interpolate(template,values):template;};
const localEmirate=(name)=>emirateNames[state.language][name]||name;
const localService=(name)=>serviceNames[state.language][name]||name;
const normalizePhone=(phone)=>String(phone).replace(/[^\d+]/g,"");
const digitsOnly=(phone)=>String(phone).replace(/\D/g,"");
const getWhatsAppLink=(phone)=>`https://wa.me/${digitsOnly(phone)}`;
const callIcon='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.8 4h2.7l1.4 3.8-1.9 1.7a14 14 0 006.2 6.2l1.7-1.9L20.7 15V18a2 2 0 01-2.2 2A15.2 15.2 0 014 5.8 2 2 0 016.8 4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const whatsappIcon='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4a8 8 0 00-6.9 12l-1.1 4.1 4.2-1a8 8 0 103.8-15.1z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.3 9.4c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.5 2.4 3.7 3.2 1.8.7 2.2.6 2.6.5.4-.1 1.2-.5 1.4-1 .2-.5.2-1 .1-1.1-.1-.1-.4-.2-.8-.4s-1-.5-1.1-.5c-.2-.1-.3-.1-.4.1-.1.2-.5.5-.6.6-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1.1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.4.1-.1.1-.2.2-.4.1-.1 0-.3 0-.4 0-.1-.4-1-.6-1.4z" fill="currentColor"/></svg>';
const getInitialTheme=()=>{const stored=localStorage.getItem("uae-workers-theme");if(stored==="light"||stored==="dark")return stored;return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";};
const getInitialLanguage=()=>localStorage.getItem("uae-workers-language")==="ar"?"ar":"en";

function getSearchText(entry){
  const terms=entry.services.flatMap((service)=>[service.title,serviceNames.en[service.title],serviceNames.ar[service.title]]);
  return [entry.emirate,emirateNames.en[entry.emirate],emirateNames.ar[entry.emirate],...terms].join(" ").toLowerCase();
}

function getFilteredEmirates(){
  const term=state.query.trim().toLowerCase();
  const source=term?workerDirectory.filter((entry)=>getSearchText(entry).includes(term)):workerDirectory;
  return [...source].sort((a,b)=>(rank.get(a.emirate)??999)-(rank.get(b.emirate)??999));
}

function getEmirateEntry(emirate){
  return workerDirectory.find((entry)=>entry.emirate===emirate);
}

function iconFor(icon){
  const icons={
    plumber:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 4.5l5 5-8.7 8.7a3 3 0 01-4.3 0 3 3 0 010-4.3L14.5 4.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    electrician:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2L5 13h6l-1 9 9-12h-6l1-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    ac:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    carpenter:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7h6l2 2-8 8-3-3 8-8zM13 4l7 7" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    painter:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 14l8-8 4 4-8 8H6v-4zM14 6l4 4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    tile:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="1.8"/></svg>',
    locksmith:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="15" r="1.2" fill="currentColor"/></svg>',
    appliance:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M5 9h14M9 6.5h.01M12 6.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    cleaning:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v5M9.5 5.5h5M6 12h4M8 10v4M16 14v7M13.5 18.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  return icons[icon]||icons.appliance;
}

function updateThemeToggle(){
  const label=state.theme==="dark"?t("lightMode"):t("darkMode");
  refs.themeToggleText.textContent=label;
  refs.themeToggle.setAttribute("aria-label",label);
  refs.themeToggleIcon.textContent=state.theme==="dark"?"☀":"◐";
}

function setTheme(theme){
  state.theme=theme==="dark"?"dark":"light";
  document.documentElement.dataset.theme=state.theme;
  localStorage.setItem("uae-workers-theme",state.theme);
  updateThemeToggle();
}

function updateLanguageButtons(){
  refs.langButtons.forEach((button)=>{
    const active=button.dataset.lang===state.language;
    button.classList.toggle("is-active",active);
    button.setAttribute("aria-pressed",String(active));
  });
}

function applyTranslations(){
  document.title=t("pageTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content",t("metaDescription"));
  document.querySelectorAll("[data-i18n]").forEach((el)=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el)=>{el.setAttribute("placeholder",t(el.dataset.i18nPlaceholder));});
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el)=>{el.setAttribute("aria-label",t(el.dataset.i18nAriaLabel));});
  refs.siteNav.setAttribute("aria-label",t("mainNavigation"));
  document.querySelector(".lang-switcher")?.setAttribute("aria-label",t("languageSwitcher"));
  document.getElementById("footerCopyright").textContent=t("footerCopyright");
  refs.heroImage.alt=heroVisual.alt[state.language];
  updateThemeToggle();
}

function renderHeroStats(){
  const stats=[{value:workerDirectory.length,label:t("statEmirates")},{value:allServices.length,label:t("statContacts")}];
  refs.heroStats.innerHTML=stats.map((item)=>`<article class=\"stat-chip\"><strong>${item.value}</strong><span>${item.label}</span></article>`).join("");
}

function renderEmirateCards(){
  const entries=getFilteredEmirates();
  if(!entries.length){
    refs.emirateTabs.innerHTML=`<article class=\"empty-state\"><h3>${t("noMatchesTitle")}</h3><p>${t("noMatchesText")}</p></article>`;
    return;
  }

  refs.emirateTabs.innerHTML=entries.map((entry)=>{
    const active=entry.emirate===state.activeEmirate;
    const name=localEmirate(entry.emirate);
    return `<button class=\"emirate-card ${active?"is-active":""}\" type=\"button\" role=\"tab\" aria-selected=\"${active}\" aria-label=\"${interpolate(t("selectEmirate"),{emirate:name})}\" data-emirate=\"${entry.emirate}\"><img class=\"emirate-card__image\" src=\"${entry.image.url}\" alt=\"${entry.image.alt[state.language]}\" loading=\"lazy\" decoding=\"async\"><span class=\"emirate-card__count\">${interpolate(t("serviceCountChip"),{count:entry.services.length})}</span><span class=\"emirate-card__content\"><strong>${name}</strong></span></button>`;
  }).join("");
}

function updateClearButtons(){
  const hasQuery=Boolean(state.query.trim());
  refs.inlineClearSearch.classList.toggle("is-hidden",!hasQuery);
  refs.clearSearch.hidden=!hasQuery;
}

function updateResultsSummary(entries){
  if(!entries.length){
    refs.resultsSummary.textContent=state.query.trim()?interpolate(t("noResultsSearch"),{query:state.query.trim()}):t("noResultsSelected");
    return;
  }
  refs.resultsSummary.textContent=state.query.trim()?interpolate(t("resultsSearch"),{count:entries.length,query:state.query.trim()}):interpolate(t("resultsSelected"),{count:entries.length});
}

function renderServices(){
  const entries=getFilteredEmirates();
  updateResultsSummary(entries);
  updateClearButtons();
  renderEmirateCards();
  refs.servicesGrid.innerHTML="";
  refs.servicesGrid.hidden=true;
}

function renderFooterCoverage(){
  refs.footerCoverageList.innerHTML=emirateOrder.map((name)=>`<span>${localEmirate(name)}</span>`).join("");
}

function getServiceBackground(serviceTitle){
  return serviceBackgrounds[serviceTitle]||heroVisual.image;
}

function getServiceBackgroundPosition(serviceTitle){
  return serviceBackgroundPositions[serviceTitle]||"center";
}

function renderModal(){
  const entry=getEmirateEntry(state.modalEmirate);
  if(!entry)return;

  refs.modalEyebrow.textContent=t("modalEyebrow");
  refs.modalTitle.textContent=interpolate(t("modalTitle"),{emirate:localEmirate(entry.emirate)});
  refs.modalText.textContent=interpolate(t("modalText"),{count:entry.services.length,emirate:localEmirate(entry.emirate)});
  refs.modalServicesLabel.textContent=t("availableServices");

  refs.modalGrid.innerHTML=entry.services.map((service)=>{
    const title=localService(service.title);
    const tel=normalizePhone(service.phone);
    const background=getServiceBackground(service.title);
    const backgroundPosition=getServiceBackgroundPosition(service.title);
    const whatsapp=getWhatsAppLink(service.phone);
    return `<article class=\"directory-modal__card\" data-modal-service=\"${service.title}\" role=\"group\" tabindex=\"0\" aria-label=\"${title}\" style=\"--card-image:url('${background}');--card-image-position:${backgroundPosition}\"><div class=\"directory-modal__card-inner\"><div class=\"directory-modal__card-face directory-modal__card-front\"><div class=\"directory-modal__front-copy\"><h3 class=\"directory-modal__card-title\">${title}</h3></div></div><div class=\"directory-modal__card-face directory-modal__card-back\"><div class=\"directory-modal__details-contact\"><h4 class=\"directory-modal__details-service\">${title}</h4><a class=\"directory-modal__phone\" href=\"tel:${tel}\" aria-label=\"${t("callNow")} ${title}\"><bdi class=\"directory-modal__phone-value\" dir=\"ltr\">${service.phone}</bdi></a></div><div class=\"directory-modal__actions\"><a class=\"btn btn-primary btn-small\" href=\"tel:${tel}\" aria-label=\"${t("callNow")} ${title}\"><span class=\"btn-icon\" aria-hidden=\"true\">${callIcon}</span><span>${t("callNow")}</span></a><a class=\"btn btn-secondary btn-small\" href=\"${whatsapp}\" target=\"_blank\" rel=\"noreferrer\" aria-label=\"${t("whatsapp")} ${title}\"><span class=\"btn-icon\" aria-hidden=\"true\">${whatsappIcon}</span><span>${t("whatsapp")}</span></a></div></div></div></article>`;
  }).join("");
}

function openModal(emirate){
  const entry=getEmirateEntry(emirate);
  if(!entry)return;

  if(modalCloseTimer){window.clearTimeout(modalCloseTimer);modalCloseTimer=0;}
  lastFocused=document.activeElement;
  state.modalEmirate=emirate;
  if(refs.modalPanel) refs.modalPanel.scrollTop=0;
  renderModal();
  if(refs.modalPanel) refs.modalPanel.scrollTop=0;

  refs.contactModal.hidden=false;
  refs.contactModal.setAttribute("aria-hidden","false");
  requestAnimationFrame(()=>{
    refs.contactModal.classList.add("is-open");
    if(refs.modalPanel){
      refs.modalPanel.scrollTop=0;
      window.setTimeout(()=>{if(!refs.contactModal.hidden)refs.modalPanel.scrollTop=0;},0);
    }
  });
  document.body.classList.add("has-modal-open");
  refs.closeModal.focus();
}

function closeModal(){
  refs.contactModal.classList.remove("is-open");
  refs.contactModal.setAttribute("aria-hidden","true");
  document.body.classList.remove("has-modal-open");

  modalCloseTimer=window.setTimeout(()=>{
    if(!refs.contactModal.classList.contains("is-open")) refs.contactModal.hidden=true;
    modalCloseTimer=0;
  },230);

  if(lastFocused instanceof HTMLElement) lastFocused.focus();
}

function setLanguage(language){
  state.language=language==="ar"?"ar":"en";
  document.documentElement.lang=state.language;
  document.documentElement.dir=state.language==="ar"?"rtl":"ltr";
  localStorage.setItem("uae-workers-language",state.language);

  applyTranslations();
  renderHeroStats();
  renderServices();
  renderFooterCoverage();
  if(!refs.contactModal.hidden) renderModal();
  updateLanguageButtons();
}

function dismissAnnouncement(){
  refs.announcementBar.classList.add("is-hidden");
  localStorage.setItem("uae-workers-announcement-dismissed","true");
}

function restoreAnnouncement(){
  if(localStorage.getItem("uae-workers-announcement-dismissed")==="true") refs.announcementBar.classList.add("is-hidden");
}

function clearSearch(){
  state.query="";
  refs.searchInput.value="";
  renderServices();
  refs.searchInput.focus();
}

function handleEmirateSelect(event){
  const button=event.target.closest("[data-emirate]");
  if(!button)return;
  state.activeEmirate=button.dataset.emirate;
  renderServices();
  openModal(state.activeEmirate);
}

function toggleNavigation(){
  const open=refs.siteHeader.classList.toggle("is-nav-open");
  refs.navToggle.setAttribute("aria-expanded",String(open));
}

function closeNavigation(){
  refs.siteHeader.classList.remove("is-nav-open");
  refs.navToggle.setAttribute("aria-expanded","false");
}

function updateHeaderSurface(){
  const headerHeight=refs.siteHeader.offsetHeight||80;
  const overHero=refs.heroSection?refs.heroSection.getBoundingClientRect().bottom>headerHeight+6:false;
  refs.siteHeader.classList.toggle("is-over-hero",overHero);
  refs.siteHeader.classList.toggle("is-scrolled",!overHero&&window.scrollY>8);
}

function isTouchDevice(){
  return window.matchMedia("(hover: none), (pointer: coarse), (max-width: 980px)").matches;
}

function enableSmoothAnchorBehavior(){
  document.querySelectorAll('a[href^="#"]').forEach((link)=>{
    link.addEventListener("click",(event)=>{
      const href=link.getAttribute("href");
      const target=href?document.querySelector(href):null;
      if(!target)return;
      event.preventDefault();
      closeNavigation();
      target.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
}

function bindEvents(){
  refs.dismissAnnouncement.addEventListener("click",dismissAnnouncement);
  refs.emirateTabs.addEventListener("click",handleEmirateSelect);
  refs.searchInput.addEventListener("input",(event)=>{state.query=event.target.value;renderServices();});
  refs.clearSearch.addEventListener("click",clearSearch);
  refs.inlineClearSearch.addEventListener("click",clearSearch);
  refs.navToggle.addEventListener("click",toggleNavigation);
  refs.siteNav.addEventListener("click",closeNavigation);
  refs.themeToggle.addEventListener("click",()=>setTheme(state.theme==="dark"?"light":"dark"));
  refs.langButtons.forEach((button)=>button.addEventListener("click",()=>setLanguage(button.dataset.lang)));

  refs.contactModal.addEventListener("click",(event)=>{
    if(event.target.closest("[data-close-modal='true']")){closeModal();return;}
    if(event.target.closest(".directory-modal__card-back .btn, .directory-modal__card-back .directory-modal__phone")) return;
    const serviceTrigger=event.target.closest(".directory-modal__card[data-modal-service]");
    if(serviceTrigger&&isTouchDevice()){
      const isActive=serviceTrigger.classList.contains("is-preview");
      refs.modalGrid.querySelectorAll(".directory-modal__card.is-preview").forEach((card)=>card.classList.remove("is-preview"));
      if(!isActive) serviceTrigger.classList.add("is-preview");
      return;
    }
    if(isTouchDevice()){
      refs.modalGrid.querySelectorAll(".directory-modal__card.is-preview").forEach((card)=>card.classList.remove("is-preview"));
    }
  });

  refs.closeModal.addEventListener("click",closeModal);

  document.querySelectorAll(".faq-item summary").forEach((summary)=>{
    summary.addEventListener("click",()=>{
      const parent=summary.parentElement;
      window.setTimeout(()=>{
        document.querySelectorAll(".faq-item[open]").forEach((item)=>{if(item!==parent)item.removeAttribute("open");});
      },0);
    });
  });

  document.addEventListener("keydown",(event)=>{if(event.key==="Escape"&&!refs.contactModal.hidden)closeModal();});
  window.addEventListener("resize",()=>{if(window.innerWidth>980)closeNavigation();updateHeaderSurface();});
  window.addEventListener("scroll",updateHeaderSurface,{passive:true});
}

function init(){
  state.theme=getInitialTheme();
  state.language=getInitialLanguage();

  refs.heroImage.src=heroVisual.image;
  refs.heroImage.alt=heroVisual.alt[state.language];
  document.documentElement.style.setProperty("--hero-bg-image",`url("${heroVisual.image}")`);
  refs.searchInput.setAttribute("dir","auto");
  refs.contactModal.setAttribute("aria-hidden","true");

  restoreAnnouncement();
  setTheme(state.theme);
  setLanguage(state.language);
  bindEvents();
  enableSmoothAnchorBehavior();
  updateHeaderSurface();
  window.addEventListener("load",updateHeaderSurface,{once:true});
}

init();





