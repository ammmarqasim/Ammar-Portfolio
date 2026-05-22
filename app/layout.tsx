import type { Metadata } from 'next'
import './globals.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from '@/components/Navbar'
import Cursor from '@/components/Cursor'
import Footer from '@/components/Footer'


export const metadata: Metadata = {
  title: 'Ammar — Portfolio',
  description: 'Full Stack Developer Portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body >
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}