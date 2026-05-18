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
        <span className="text-cyan-400 text-xl">✓</span>
        <p className={`font-semibold text-lg ${variant === 'dark' ? 'text-white' : 'text-cyan-700'}`}>
          Demo request received — we will be in touch within 24 hours.
        </p>
      </div>
    )
  }

  const inputCls = variant === 'dark'
    ? 'flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400'
    : 'flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500'

  const btnCls = variant === 'dark'
    ? 'rounded-lg bg-cyan-500 px-6 py-3 font-bold text-slate-900 hover:bg-cyan-400 transition-colors whitespace-nowrap'
    : 'rounded-lg bg-cyan-600 px-6 py-3 font-bold text-white hover:bg-cyan-700 transition-colors whitespace-nowrap'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ops@yourfarm.ca"
        className={inputCls}
      />
      <button type="submit" className={btnCls}>{ctaText}</button>
    </form>
  )
}
