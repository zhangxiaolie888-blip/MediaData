import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "内容监控工具原型",
  description: "按分类管理内容监控、AI 分析与设置的前端原型"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
