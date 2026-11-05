import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jobyte — Вакансии, которых нет в открытом доступе',
  description: 'Эксклюзивная подборка закрытых вакансий в топовых IT-компаниях, менторы и инструменты для карьеры.',
  icons: {
    icon: [
      { url: '/favicon.svg?v=5', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=5', sizes: 'any' },
      { url: '/favicon.png?v=5', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=5',
    apple: '/apple-touch-icon.png?v=5',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=5" />
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png?v=5" />
        <link rel="icon" sizes="any" href="/favicon.ico?v=5" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=5" />
        <link rel="shortcut icon" href="/favicon.ico?v=5" />
      </head>
      <body className="antialiased min-h-screen bg-[#f2f5f4] text-[#163300]">
        {children}
      </body>
    </html>
  )
}
