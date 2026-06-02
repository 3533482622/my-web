export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  tags: string[];
  icon?: string;
  gradient?: string;
}

export const projects: Project[] = [
  {
    id: "bilbil-parsing",
    name: "bilbil-parsing",
    description: "Bilibili 视频解析服务，支持链接解析并返回可播放地址，已经部署在 Railway 上供在线访问。",
    url: "https://hzy.up.railway.app",
    tags: ["Railway", "Web Service", "API"],
    icon: "B",
    gradient: "from-indigo-500 to-purple-500"
  }
];
