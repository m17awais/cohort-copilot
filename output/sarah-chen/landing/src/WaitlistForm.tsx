import { useState, FormEvent } from 'react'

interface Props {
  ctaText: string
}

export default function WaitlistForm({ ctaText }: Props) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, joinedAt: new Date().toISOString() }),
    }).catch(() => {})
    setEmail('')
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-indigo-400 font-mono text-sm">✓</span>
        <p className="text-indigo-300 font-semibold">Access request received — we will be in touch.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="eng@yourcompany.com"
        className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm"
      />
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 whitespace-nowrap"
      >
        {ctaText}
      </button>
    </form>
  )
}
