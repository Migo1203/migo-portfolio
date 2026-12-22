import { sitePath } from "@/lib/site-path";

export const siteConfig = {
  name: "Migo",
  legalName: "Migo",
  tagline: "Think Clearly. Create Differently.",
  summary: "用设计的眼光观察世界，用创造的方式表达想法。",
  title: "Migo — Independent Creative Practice",
  description: "Migo 的个人作品集，收录产品视觉、平面设计与 AI 辅助图像制作实践。",
  siteUrl: "https://migo1203.github.io",
  language: "zh-CN",
  locale: "zh_CN",
  dateLocale: "zh-CN",
  socialImage: sitePath("migo-share.webp"),
  email: "2407856328@qq.com",
  phone: "13600320101",
  about: { label: "了解 Migo", href: sitePath("about/") },
  action: { label: "联系 Migo", href: sitePath("contact/") },
  socials: [{ label: "GitHub", href: "https://github.com/Migo1203" }],
};

export const navigation = [
  { label: "首页", href: sitePath() },
  { label: "Projects", href: sitePath("projects/") },
  { label: "About", href: siteConfig.about.href },
  { label: "Contact", href: siteConfig.action.href },
];

export const footerNavigation = [{ title: "浏览网站", links: navigation }];
