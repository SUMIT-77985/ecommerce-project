import Link from 'next/link'

export default function SRWebsitePage() {
  return (
    <main style={{fontFamily: 'Inter, system-ui, Arial', padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <img src="/sr-logo.svg" alt="SRwebsite logo" width={140} height={140} style={{borderRadius: 12}} />
      <h1 style={{marginTop: 20}}>SRwebsite</h1>
      <p style={{color: '#475569'}}>A simple site with navigation to the main pages.</p>

      <nav style={{marginTop: 24}}>
        <ul style={{listStyle: 'none', padding: 0, display: 'flex', gap: 16}}>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/login">Login</Link></li>
          <li><Link href="/account">Account</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li><Link href="/services">Services</Link></li>
        </ul>
      </nav>
    </main>
  )
}
