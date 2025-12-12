import Link from 'next/link'

export default function AccountPage() {
  return (
    <main style={{padding: 32, fontFamily: 'Inter, system-ui, Arial'}}>
      <h1>Account</h1>
      <p>This is a placeholder for the account page.</p>
      <p><Link href="/SRwebsite">Back to SRwebsite</Link></p>
    </main>
  )
}
