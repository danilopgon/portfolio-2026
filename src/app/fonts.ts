import { Bebas_Neue, DM_Mono, Source_Serif_4 } from 'next/font/google'
const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})
const sourceSerif = Source_Serif_4({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})
const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const fonts = `${bebasNeue.variable} ${sourceSerif.variable} ${dmMono.variable}`
