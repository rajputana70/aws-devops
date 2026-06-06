import type { Metadata } from 'next'
import { Geist, Geist_Mono, Kanit } from 'next/font/google'
import { AnalyticsWrapper } from '@/components/analytics-wrapper'
import { AuthProvider } from '@/lib/auth-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _kanit = Kanit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: 'AWS + DevOps Engineering Bootcamp - Become Job Ready',
  description: 'Master AWS, Docker, Kubernetes, Terraform, Jenkins and Real Cloud Projects with Hands-on Training. Job-ready DevOps engineer bootcamp with 24/7 support.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background scroll-smooth">
      <head>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700&display=swap');
          html, body {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            background: #0C0C0C;
            font-family: 'Kanit', sans-serif;
            overflow-x: hidden;
          }
          html {
            scroll-behavior: smooth;
          }
        `}</style>
      </head>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden">
        <AuthProvider>
          {children}
          <AnalyticsWrapper />
        </AuthProvider>
      </body>
    </html>
  )
}
