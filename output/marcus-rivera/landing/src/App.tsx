import { useState } from 'react'
import WaitlistForm from './WaitlistForm'

const PROOF_POINTS = [
  { value: '103%', label: 'YoY growth in fractional CFO demand', src: 'LinkedIn Workforce Report 2024' },
  { value: '48 hrs', label: 'average time to first matched intro', src: 'platform average' },
  { value: '15%', label: 'platform fee · first 6 months only', src: 'no perpetual take' },
]

const VALUE_PROPS = [
  {
    icon: '🎯',
    headline: 'CFOs Who Have Closed Your Round',
    body: "Every CFO on the platform has personally led Series A fundraises in SaaS, marketplaces, fintech, or your specific vertical. They know exactly what your target investors will ask — because they've sat across from them.",
  },
  {
    icon: '📊',
    headline: 'From Spreadsheet to Defensible Model',
    body: 'Your CFO rebuilds your financial model with bottoms-up unit economics, cohort retention, and a forecast you can actually defend. No more rewriting assumptions live in front of a partner meeting.',
  },
  {
    icon: '⚡',
    headline: 'Sprint Pricing That Fits Your Runway',
    body: 'Set the scope to your fundraise timeline — typically 3-6 months at $3-5K/month, less than you are already paying for tools and bookkeeping combined. Pause the engagement the day you wire the term sheet.',
  },
]

const FAQS = [
  {
    q: 'How is this different from my accelerator office hours or my investor platform team?',
    a: "Office hours give you 30 minutes of generic advice. Your investor's platform team has 80 other portfolio companies and isn't building your model with you. Our fractional CFOs work hands-on inside your business for 10-40 hours a month — owning the model, the metrics, and the data room until you close.",
  },
  {
    q: 'How fast can I get matched?',
    a: 'Most founders are intro\'d to 2-3 vetted CFOs within 48 hours and start an engagement within a week. If you have a pitch in 3 months, you have time — but not much.',
  },
  {
    q: 'What does it actually cost?',
    a: "CFOs set their own rates, typically $3,000-$5,000/month for a fundraising sprint. We add a 15% platform fee on the first six months — after that, you and your CFO continue directly with zero markup.",
  },
  {
    q: 'What if it is not the right fit?',
    a: 'The first two weeks are a trial period. If the CFO is not right for your stage or style, we will rematch you at no cost — or refund the engagement entirely.',
  },
]

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f172a', fontFamily: "'Inter', sans-serif", color: '#e2e8f0' }}>

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-500 flex items-center justify-center">
              <span className="text-slate-900 text-xs font-black">P</span>
            </div>
            <span className="font-bold text-white text-lg tracking-tight">PilotCFO</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#how-it-works" className="hidden sm:block text-sm text-slate-400 hover:text-white transition-colors">How it works</a>
            <a href="#faq" className="hidden sm:block text-sm text-slate-400 hover:text-white transition-colors">FAQ</a>
            <a href="#match" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-amber-400 transition-colors">
              Get Matched
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-8">
            Series A Financial Prep · Matched in 48 Hours
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Investor-Ready Financials
            <br />
            <span className="text-amber-400">Before Your Series A</span>
          </h1>
          <p className="mt-6 text-xl leading-relaxed max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
            Get matched with a fractional CFO who has taken startups through Series A in your
            industry — and turn your 2am spreadsheet into a model VCs actually respect.
            Engagements start within 72 hours.
          </p>
          <div className="mt-10 flex justify-center">
            <WaitlistForm ctaText="Get Matched Today" />
          </div>
          <p className="mt-3 text-xs" style={{ color: '#475569' }}>
            5-minute brief · 2-3 matched CFO intros within 48 hours · no commitment
          </p>
        </div>
      </section>

      {/* Proof points */}
      <div className="border-y py-12 px-6" style={{ borderColor: '#1e293b', backgroundColor: '#1e293b' }}>
        <div className="mx-auto max-w-4xl grid sm:grid-cols-3 gap-8 text-center">
          {PROOF_POINTS.map((p) => (
            <div key={p.value} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold text-amber-400">{p.value}</span>
              <span className="text-sm font-semibold text-white">{p.label}</span>
              <span className="text-xs" style={{ color: '#475569' }}>{p.src}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Value Props */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-3">
            What your fractional CFO actually does
          </h2>
          <p className="text-center text-sm mb-12" style={{ color: '#64748b' }}>
            Not advice. Hands-on work inside your business.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {VALUE_PROPS.map((vp) => (
              <div
                key={vp.headline}
                className="rounded-2xl border p-7 hover:border-amber-500/40 transition-colors"
                style={{ borderColor: '#1e293b', backgroundColor: '#1e293b' }}
              >
                <div className="text-3xl mb-4">{vp.icon}</div>
                <h3 className="font-bold text-white mb-3 text-base leading-snug">{vp.headline}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{vp.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How matching works */}
      <section id="how-it-works" className="py-20 px-6 border-y" style={{ borderColor: '#1e293b', backgroundColor: '#1e293b' }}>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-12">How matching works</h2>
          <div className="space-y-8">
            {[
              { n: '01', title: 'Submit a 5-minute brief', desc: 'Tell us your stage, raise size, industry, and what is broken. The more specific, the better your match.' },
              { n: '02', title: 'Receive 2-3 matched CFO profiles in 48 hours', desc: 'Every match has closed a Series A round in your space. We show you their track record, rate, and availability before you reply.' },
              { n: '03', title: 'Interview and start', desc: 'Pick your fit. Kick off within a week. The first two weeks are a trial period — rematch or refund at no cost.' },
            ].map((s) => (
              <div key={s.n} className="flex items-start gap-6">
                <span className="text-3xl font-black text-amber-500/30 w-10 flex-shrink-0">{s.n}</span>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1">{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
          <div style={{ borderTop: '1px solid #1e293b' }}>
            {FAQS.map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid #1e293b' }} className="py-5">
                <button
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-white pr-4">{item.q}</span>
                  <span className="text-amber-400 font-bold flex-shrink-0 text-xl">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="match" className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', borderTop: '1px solid #1e293b' }}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Walk Into Your Series A With Numbers That Hold Up
          </h2>
          <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
            Tell us about your raise in 3 minutes and we will send you matched CFO profiles within 48 hours.
          </p>
          <div className="flex justify-center">
            <WaitlistForm ctaText="Get Matched Today" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t" style={{ borderColor: '#1e293b', backgroundColor: '#0f172a' }}>
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-amber-500 flex items-center justify-center">
              <span className="text-slate-900 text-xs font-black">P</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: '#64748b' }}>PilotCFO</span>
          </div>
          <p className="text-xs" style={{ color: '#334155' }}>
            Generated by{' '}
            <a
              href="https://github.com/YOUR_GITHUB_USERNAME/cohort-copilot"
              style={{ color: '#475569' }}
              className="underline hover:text-slate-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              cohort-copilot
            </a>
            {' '}in 90 seconds.
          </p>
        </div>
      </footer>

    </div>
  )
}
