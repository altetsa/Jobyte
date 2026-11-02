import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jobyte',
  description: 'A responsive web application tailored to the attached designs, giving users a clear, consistent experience across desktop, tablet, and mobile.',
  icons: {
    icon: '/favicon.svg',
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
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className="antialiased overflow-hidden">
        {children}
      </body>
    </html>
  )
}
