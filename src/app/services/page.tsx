import Link from 'next/link'

export default function ServicesPage() {
  return (
    <main style={{padding: 32, fontFamily: 'Inter, system-ui, Arial'}}>
      <h1>Services</h1>
      <p>Services offered will be listed here.</p>
      <p><Link href="/SRwebsite">Back to SRwebsite</Link></p>
    </main>
  )
}
