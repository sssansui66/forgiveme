import type { Metadata } from 'next'
import { ReactNode } from 'react'
import './globals.css'

// 页面元数据配置
export const metadata: Metadata = {
  title: '可以跟我和好吗？',
  description: '一个超级可爱的和好页面，专门用来哄女朋友开心！',
}

// 根布局组件接口
interface RootLayoutProps {
  children: ReactNode
}

// 根布局组件
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PBCYDB919L"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PBCYDB919L');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
} 