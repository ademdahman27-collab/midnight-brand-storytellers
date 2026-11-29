import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

export const SERVICE_KEYS = ["graphic", "web", "video", "film", "community", "consulting"] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

const en = {
  brand: "Madar",
  nav: { home: "Home", about: "About", portfolio: "Portfolio", contact: "Contact", cta: "Start a project" },
  services: {
    graphic: { t: "Graphic Design", d: "Identities, campaigns and visual systems that make brands unmistakable." },
    web: { t: "Web Development", d: "Fast, elegant websites and platforms engineered to convert." },
    video: { t: "Video Editing", d: "Sharp, rhythmic edits built for reels, ads and long-form stories." },
    film: { t: "Filmmaking", d: "Concept-to-screen production with cinematic craft." },
    community: { t: "Community Management", d: "Always-on social presence that turns followers into fans." },
    consulting: { t: "Consulting", d: "Strategy, positioning and growth roadmaps for ambitious brands." },
  },
  home: {
    eyebrow: "Digital marketing agency",
    title1: "We put your brand",
    title2: "in orbit.",
    sub: "Madar is a creative and digital studio crafting design, film, web and social experiences that move audiences and grow businesses.",
    cta1: "Start a project",
    cta2: "See our work",
    stats: [["120+", "Brands launched"], ["8M+", "Monthly reach"], ["40+", "Awards & features"], ["6", "Years in orbit"]],
    servicesEyebrow: "What we do",
    servicesTitle: "Six disciplines. One creative orbit.",
    processEyebrow: "How we work",
    processTitle: "A clear path from idea to impact.",
    process: [["Discover", "We study your market, audience and ambitions."], ["Design", "We shape the strategy and the creative direction."], ["Deliver", "We produce, launch and refine across every channel."]],
    ctaTitle: "Ready to move your brand forward?",
    ctaSub: "Tell us about your project and we'll get back to you within one business day.",
  },
  about: {
    eyebrow: "About Madar",
    title: "A studio built around your growth.",
    sub: "Madar — Arabic for “orbit” — is a team of designers, filmmakers, developers and strategists who believe great brands create their own gravity.",
    storyTitle: "Our story",
    story: "We started as a small collective of creatives and grew into a full-service digital agency. Today we partner with startups and established names across the region, blending local insight with world-class craft.",
    valuesTitle: "What we stand for",
    values: [["Craft", "Every pixel, frame and line of code is considered."], ["Clarity", "Simple strategies, honest communication, measurable results."], ["Partnership", "We work as an extension of your team, not a vendor."]],
  },
  portfolio: {
    eyebrow: "Selected work",
    title: "Projects that made an impact.",
    sub: "A glimpse of the brands we've helped shape, launch and grow.",
    all: "All",
    items: [
      ["Luma Coffee", "Brand identity & packaging", "graphic"],
      ["Nakheel Realty", "Website & lead platform", "web"],
      ["Sahara Run", "Campaign film", "film"],
      ["Bloom Skincare", "Social content & community", "community"],
      ["Atlas Motors", "Launch reel & ads edit", "video"],
      ["Qamar Fintech", "Go-to-market strategy", "consulting"],
      ["Dune Studio", "Visual system", "graphic"],
      ["Wave Fitness", "E-commerce website", "web"],
    ] as [string, string, ServiceKey][],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something remarkable.",
    sub: "Share a few details and our team will reach out shortly.",
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone number",
    brand: "Brand name",
    industry: "Business industry",
    industryPh: "e.g. Retail, Real estate, Food & beverage",
    servicesLabel: "Services required",
    servicesHint: "Select one or more",
    submit: "Send request",
    sending: "Sending…",
    success: "Thank you! Your request has been received. We'll be in touch soon.",
    error: "Something went wrong. Please try again.",
    required: "This field is required",
    invalidPhone: "Enter a valid phone number",
    pickService: "Select at least one service",
    another: "Send another request",
  },
  footer: { tagline: "Creative & digital marketing agency.", rights: "All rights reserved." },
};

type Dict = typeof en;

const ar: Dict = {
  brand: "مدار",
  nav: { home: "الرئيسية", about: "من نحن", portfolio: "أعمالنا", contact: "تواصل معنا", cta: "ابدأ مشروعك" },
  services: {
    graphic: { t: "التصميم الجرافيكي", d: "هويات وحملات وأنظمة بصرية تجعل علامتك لا تُنسى." },
    web: { t: "تطوير المواقع", d: "مواقع ومنصات سريعة وأنيقة مصممة لتحقيق النتائج." },
    video: { t: "مونتاج الفيديو", d: "مونتاج احترافي بإيقاع جذاب للريلز والإعلانات والقصص الطويلة." },
    film: { t: "صناعة الأفلام", d: "إنتاج متكامل من الفكرة حتى الشاشة بلمسة سينمائية." },
    community: { t: "إدارة المجتمعات", d: "حضور دائم على مواقع التواصل يحول المتابعين إلى معجبين." },
    consulting: { t: "الاستشارات", d: "استراتيجيات وتموضع وخطط نمو للعلامات الطموحة." },
  },
  home: {
    eyebrow: "وكالة تسويق رقمي",
    title1: "نضع علامتك التجارية",
    title2: "في المدار.",
    sub: "مدار استوديو إبداعي ورقمي يصنع تجارب في التصميم والأفلام والويب والتواصل الاجتماعي تحرّك الجمهور وتنمّي الأعمال.",
    cta1: "ابدأ مشروعك",
    cta2: "شاهد أعمالنا",
    stats: [["+120", "علامة تجارية"], ["+8M", "وصول شهري"], ["+40", "جائزة وظهور"], ["6", "سنوات في المدار"]],
    servicesEyebrow: "ماذا نقدم",
    servicesTitle: "ستة تخصصات. مدار إبداعي واحد.",
    processEyebrow: "كيف نعمل",
    processTitle: "طريق واضح من الفكرة إلى الأثر.",
    process: [["الاكتشاف", "ندرس سوقك وجمهورك وطموحاتك."], ["التصميم", "نصيغ الاستراتيجية والتوجه الإبداعي."], ["التنفيذ", "ننتج ونطلق ونطوّر عبر كل القنوات."]],
    ctaTitle: "مستعد لتنطلق بعلامتك إلى الأمام؟",
    ctaSub: "أخبرنا عن مشروعك وسنعود إليك خلال يوم عمل واحد.",
  },
  about: {
    eyebrow: "عن مدار",
    title: "استوديو مبني حول نموّك.",
    sub: "مدار فريق من المصممين وصنّاع الأفلام والمطورين والاستراتيجيين، نؤمن بأن العلامات العظيمة تصنع جاذبيتها الخاصة.",
    storyTitle: "قصتنا",
    story: "بدأنا كمجموعة صغيرة من المبدعين ثم أصبحنا وكالة رقمية متكاملة. نعمل اليوم مع شركات ناشئة وعلامات راسخة في المنطقة، نمزج الفهم المحلي بحرفية عالمية.",
    valuesTitle: "قيمنا",
    values: [["الإتقان", "كل بكسل وكل لقطة وكل سطر برمجي مدروس."], ["الوضوح", "استراتيجيات بسيطة وتواصل صادق ونتائج قابلة للقياس."], ["الشراكة", "نعمل كامتداد لفريقك، لا كمورد."]],
  },
  portfolio: {
    eyebrow: "أعمال مختارة",
    title: "مشاريع صنعت الفرق.",
    sub: "لمحة عن العلامات التي ساعدنا في بنائها وإطلاقها وتنميتها.",
    all: "الكل",
    items: [
      ["لوما كوفي", "هوية بصرية وتغليف", "graphic"],
      ["نخيل العقارية", "موقع ومنصة عملاء", "web"],
      ["سباق الصحراء", "فيلم حملة", "film"],
      ["بلوم للعناية", "محتوى وإدارة مجتمع", "community"],
      ["أطلس موتورز", "ريل إطلاق ومونتاج إعلانات", "video"],
      ["قمر للتقنية المالية", "استراتيجية دخول السوق", "consulting"],
      ["استوديو كثبان", "نظام بصري", "graphic"],
      ["ويف فتنس", "متجر إلكتروني", "web"],
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "لنصنع شيئاً استثنائياً معاً.",
    sub: "شاركنا بعض التفاصيل وسيتواصل معك فريقنا قريباً.",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    phone: "رقم الهاتف",
    brand: "اسم العلامة التجارية",
    industry: "مجال العمل",
    industryPh: "مثال: تجزئة، عقارات، مطاعم",
    servicesLabel: "الخدمات المطلوبة",
    servicesHint: "اختر خدمة أو أكثر",
    submit: "إرسال الطلب",
    sending: "جارٍ الإرسال…",
    success: "شكراً لك! تم استلام طلبك وسنتواصل معك قريباً.",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    required: "هذا الحقل مطلوب",
    invalidPhone: "أدخل رقم هاتف صحيح",
    pickService: "اختر خدمة واحدة على الأقل",
    another: "إرسال طلب آخر",
  },
  footer: { tagline: "وكالة إبداعية للتسويق الرقمي.", rights: "جميع الحقوق محفوظة." },
};

const dicts: Record<Lang, Dict> = { en, ar };

const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: "en",
  t: en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("madar-lang");
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("madar-lang", l);
  };
  return <Ctx.Provider value={{ lang, t: dicts[lang], setLang }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
