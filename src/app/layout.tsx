import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Подключаем Inter
const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'EduAI - Premium AI Learning Assistant',
  description: 'Master complex concepts with personalized learning assistance. Homework help, test preparation, and concept explanation powered by advanced AI.',
  // icons можно добавить позже
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={_inter.className}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}