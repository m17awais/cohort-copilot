import { useState, FormEvent } from 'react'

interface Props {
  ctaText: string
  variant?: 'light' | 'dark'
}

export default function WaitlistForm({ ctaText, variant = 'light' }: Props) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    // Best-effort: write locally in dev via Vite middleware, no-op in prod
    fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, joinedAt: new Date().toISOString() }),
    }).catch(() => {})
    setEmail('')
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-2 justify-center">
        <span className="text-emerald-500 text-xl">✓</span>
        <p className={`font-semibold text-lg ${variant === 'dark' ? 'text-white' : 'text-emerald-700'}`}>
          You're on the list — we'll reach out within 48 hours.
        </p>
      </div>
    )
  }

  const inputCls = variant === 'dark'
    ? 'flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400'
    : 'flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500'

  const btnCls = variant === 'dark'
    ? 'rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 whitespace-nowrap'
    : 'rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 whitespace-nowrap'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@pharmacy.com"
        className={inputCls}
      />
      <button type="submit" className={btnCls}>
        {ctaText}
      </button>
    </form>
  )
}
