import '@/app/globals.css'
import { fonts } from '@/app/fonts'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={fonts}>
      <body>{children}</body>
    </html>
  )
}
