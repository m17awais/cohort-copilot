import { useState, FormEvent } from 'react'

interface Props {
  ctaText: string
  variant?: 'dark' | 'light'
}

export default function WaitlistForm({ ctaText, variant = 'dark' }: Props) {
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
        <span className="text-amber-400 text-xl">✓</span>
        <p className="font-semibold text-amber-300 text-lg">
          Brief received — matched CFO profiles within 48 hours.
        </p>
      </div>
    )
  }

  const inputCls = variant === 'dark'
    ? 'flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400'
    : 'flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="founder@yourstartup.com"
        className={inputCls}
      />
      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-6 py-3 font-bold text-slate-900 hover:bg-amber-400 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 whitespace-nowrap"
      >
        {ctaText}
      </button>
    </form>
  )
}
