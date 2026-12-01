import { Toaster } from '@/components/ui/toaster'
import type { Metadata, Viewport } from 'next'
import '.././globals.css'
import { Inter, JetBrains_Mono, Sora } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bizflow.dev'),
  title: 'BizFlow | ERPNext Developer in Bangladesh | ERP, BI & AI',
  description:
    'BizFlow, Chattogram-based ERPNext developers in Bangladesh. We deliver ERPNext implementation, Tableau dashboards, AI automation and custom apps.',
  alternates: {
    canonical: '/',
  },
}

export const viewport: Viewport = {
  themeColor: '#05070d',
  colorScheme: 'dark',
}

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body
        className={`${inter.variable} ${sora.variable} ${jetbrains.variable} ${inter.className} bg-[#05070d] antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
