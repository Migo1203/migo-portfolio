const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const sitePath = (path: string) => `${base}/${path.replace(/^\//, '')}`;

export const projects = [
  {
    id: '01',
    title: 'NED Eric 无线氛围灯',
    category: '电商视觉 · 自发概念项目',
    image: 'images/ned-cover-16x9.webp',
    width: 1600,
    height: 900,
    alt: '暖色台灯照亮餐桌。封面文案说明这是涵盖商品图、A+ 内容和 Banner 的电商视觉系统。',
    href: sitePath('projects/ned/'),
  },
  {
    id: '02',
    title: '小度智能音箱随身版',
    category: '产品视觉 · 自主概念项目',
    image: 'images/xiaodu/hero-640.webp',
    width: 640,
    height: 480,
    alt: '窗边桌面上的小度音箱，背景可见远处的海湾。',
    href: sitePath('projects/xiaodu/'),
  },
];
