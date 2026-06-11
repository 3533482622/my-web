export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  tags: string[];
  icon?: string;
  gradient?: "indigo" | "orange" | "emerald";
  kind?: "web" | "worker";
}

export const projects: Project[] = [
  {
    id: "bilbil-parsing",
    name: "bilbil-parsing",
    description: "Bilibili 视频解析服务，支持链接解析并返回可播放地址，已经部署在 Railway 上供在线访问。",
    url: "https://hzy.up.railway.app",
    tags: ["Railway", "Web Service", "API"],
    icon: "B",
    gradient: "indigo"
  },
  {
    id: "practical-training",
    name: "实训管理平台",
    description: "用于管理与展示实训项目的 Next.js 应用，已部署在 Railway 上提供在线访问。",
    url: "https://practical-training-production.up.railway.app",
    tags: ["Railway", "Web Service", "Next.js"],
    icon: "T",
    gradient: "indigo"
  },
  {
    id: "pet-shop",
    name: "萌宠小铺",
    description: "温暖可爱风格的宠物店主页，包含热门宠物、服务介绍、客户评价与联系方式等板块。",
    url: "https://pet-shop-production-9126.up.railway.app",
    tags: ["Railway", "Web Service", "Next.js"],
    icon: "P",
    gradient: "orange"
  },
  {
    id: "news-push",
    name: "新闻推送 Worker",
    description: "定时抓取华尔街见闻 importance-2 重要快讯，整理为 Markdown 后推送到企业微信机器人，已部署在 Railway 上长期运行。",
    tags: ["Railway", "Worker", "Playwright", "Node.js"],
    icon: "N",
    gradient: "emerald",
    kind: "worker"
  }
];
