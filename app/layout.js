import './globals.css'

export const metadata = {
  title: 'AfriTech News — African Technology Headlines',
  description: 'A curated digest of technology news from across Africa. Live currency rates powered by the Naira FX API.',
  openGraph: {
    title: 'AfriTech News',
    description: 'African technology headlines in editorial format.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
