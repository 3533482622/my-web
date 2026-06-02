import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "欧尼酱 | 个人项目主页",
  description: "记录和展示部署在 Railway 的个人项目。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
