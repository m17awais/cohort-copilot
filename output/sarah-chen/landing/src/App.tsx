import { useState } from 'react'
import WaitlistForm from './WaitlistForm'

const FEATURES = [
  {
    icon: '🧠',
    headline: 'Learns Your Architecture, Not Just Syntax',
    body: 'We ingest your ADRs, design docs, and incident post-mortems so reviews catch logic that contradicts decisions your team already made. No more seniors leaving the same comment for the fifth time this quarter.',
  },
  {
    icon: '🎯',
    headline: '3 Concerns, Not 200 Warnings',
    body: 'Every PR gets a prioritized list of what actually matters — ranked by architectural risk and historical incident patterns. Reviewers spend minutes, not hours, and PRs stop sitting idle for days.',
  },
  {
    icon: '📈',
    headline: 'ROI That Pays For Itself By Q2',
    body: 'At $30/dev/month, a 40-engineer team recovers the cost the moment PR cycle time drops by a single day. Pairs with Copilot to close the loop: faster generation, faster review, faster ship.',
  },
]

const FAQS = [
  {
    q: 'How is this different from CodeRabbit or GitHub Copilot Code Review?',
    a: "Those tools do excellent surface-level review — style, obvious bugs, generic best practices. We're built for the layer above: enforcing the architectural decisions and tribal knowledge your team has already documented. We complement rather than replace them.",
  },
  {
    q: 'What does setup look like for a 40-engineer team?',
    a: 'Install the GitHub app, point us at your ADR repository and post-mortem docs, and we index your codebases in under an hour. Most teams see their first context-aware review comment on a live PR the same day.',
  },
  {
    q: 'How do you handle our proprietary code and architecture docs?',
    a: 'Your code and documents are processed in an isolated tenant, never used to train shared models, and SOC 2 Type II controls are in place. Self-hosted deployment is available for enterprise plans.',
  },
  {
    q: 'What if our ADRs are outdated or incomplete?',
    a: "Most teams' are — that's normal. The tool flags review comments that look like recurring architectural concerns and suggests them as new ADRs, so your documentation actually improves over time instead of decaying.",
  },
]

const METRICS = [
  { value: '5.8h', label: 'saved per dev/week', note: 'industry avg review overhead' },
  { value: '40-60%', label: 'PR cycle time reduction', note: 'observed in first sprint' },
  { value: '$30', label: 'per dev/month', note: 'less than one hour of eng time' },
]

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen text-gray-100" style={{ backgroundColor: '#0d1117', fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className="border-b sticky top-0 z-50" style={{ borderColor: '#21262d', backgroundColor: '#161b22' }}>
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-indigo-400 font-mono font-bold text-lg">&#x25A0;</span>
            <span className="font-bold text-white tracking-tight">ContextReview</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="hidden sm:block text-sm text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#faq" className="hidden sm:block text-sm text-gray-400 hover:text-white transition-colors">FAQ</a>
            <a href="#install" className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              Install on GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-6xl flex flex-col lg:flex-row items-start gap-12">

          {/* Left */}
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-mono text-indigo-300 mb-6">
              GitHub App · Works with any codebase
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Stop Re-Reviewing The Same
              <span className="text-indigo-400"> Architectural Mistakes</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: '#8b949e' }}>
              Your ADRs and post-mortems become a living reviewer that catches context-specific
              issues before your senior engineers do. Ship faster without sacrificing the
              architectural standards you've worked hard to document.
            </p>
            <div className="mt-8">
              <WaitlistForm ctaText="See It On Your Repo" />
              <p className="mt-3 text-xs" style={{ color: '#6e7681' }}>
                14-day free trial · No credit card · SOC 2 Type II
              </p>
            </div>
          </div>

          {/* Right: mock PR review terminal */}
          <div className="flex-1 w-full max-w-lg">
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: '#30363d', backgroundColor: '#161b22' }}>
              {/* Terminal bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: '#21262d', backgroundColor: '#0d1117' }}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                </div>
                <span className="text-xs font-mono" style={{ color: '#6e7681' }}>ContextReview · PR #247 · auth-refactor</span>
                <div></div>
              </div>
              {/* Review output */}
              <div className="p-5 font-mono text-sm space-y-4">
                <div>
                  <p className="text-yellow-400 font-semibold">⚠ 2 architectural concerns (high priority)</p>
                  <p style={{ color: '#6e7681' }} className="text-xs mt-1">0 style issues suppressed · reviewed against 14 ADRs + 3 post-mortems</p>
                </div>
                <div className="rounded-lg border-l-2 border-red-500 pl-4 py-2" style={{ backgroundColor: '#161b22' }}>
                  <p className="text-red-400 font-semibold text-xs uppercase tracking-wider mb-1">ADR-019 violation</p>
                  <p className="text-white text-sm">Direct DB call in auth service</p>
                  <p style={{ color: '#8b949e' }} className="text-xs mt-1">
                    <span className="text-indigo-400">src/auth/session.ts:47</span>
                  </p>
                  <p style={{ color: '#8b949e' }} className="text-xs mt-2 leading-relaxed">
                    Post-mortem #12 (2024-03-15): this pattern caused the 4-hour outage.
                    Use the session store abstraction instead.
                  </p>
                </div>
                <div className="rounded-lg border-l-2 border-yellow-500 pl-4 py-2" style={{ backgroundColor: '#161b22' }}>
                  <p className="text-yellow-400 font-semibold text-xs uppercase tracking-wider mb-1">Missing rate limiting</p>
                  <p className="text-white text-sm">New /api/tokens endpoint has no rate limit</p>
                  <p style={{ color: '#8b949e' }} className="text-xs mt-1">
                    See: <span className="text-indigo-400">docs/arch/rate-limiting-policy.md</span>
                  </p>
                </div>
                <p style={{ color: '#6e7681', borderColor: '#21262d' }} className="text-xs border-t pt-3">
                  ContextReview · context-aware · not a linter
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics strip */}
      <div className="border-y py-10 px-6" style={{ borderColor: '#21262d', backgroundColor: '#161b22' }}>
        <div className="mx-auto max-w-4xl grid sm:grid-cols-3 gap-8 text-center">
          {METRICS.map((m) => (
            <div key={m.value} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-extrabold text-indigo-400 font-mono">{m.value}</span>
              <span className="text-sm font-semibold text-white">{m.label}</span>
              <span className="text-xs" style={{ color: '#6e7681' }}>{m.note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-mono text-indigo-400 uppercase tracking-widest mb-3">Why teams switch</p>
          <h2 className="text-3xl font-extrabold text-white text-center mb-12">
            The review layer above the linter
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.headline}
                className="rounded-xl border p-6 hover:border-indigo-500/50 transition-colors"
                style={{ borderColor: '#30363d', backgroundColor: '#161b22' }}
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-white mb-2 text-base">{f.headline}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8b949e' }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Setup steps */}
      <section className="py-16 px-6 border-y" style={{ borderColor: '#21262d', backgroundColor: '#161b22' }}>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold text-white text-center mb-10">
            Live on your first PR in 15 minutes
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Install the GitHub App', desc: 'One-click install from the GitHub Marketplace. No CI changes required.' },
              { step: '02', title: 'Point to your ADRs', desc: 'Link your Notion, Confluence, or markdown ADR folder. We index it in under an hour.' },
              { step: '03', title: 'Review your first PR', desc: 'ContextReview posts a prioritized comment on the next PR opened in your repo.' },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <span className="text-indigo-400 font-mono font-bold text-lg flex-shrink-0">{s.step}</span>
                <div>
                  <h3 className="font-semibold text-white mb-1">{s.title}</h3>
                  <p className="text-sm" style={{ color: '#8b949e' }}>{s.desc}</p>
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
          <div style={{ borderTop: '1px solid #21262d' }}>
            {FAQS.map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid #21262d' }} className="py-5">
                <button
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-white pr-4">{item.q}</span>
                  <span className="text-indigo-400 font-mono font-bold flex-shrink-0 text-xl">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: '#8b949e' }}>{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="install" className="py-20 px-6" style={{ backgroundColor: '#161b22', borderTop: '1px solid #21262d' }}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Give Your Senior Engineers Their Week Back
          </h2>
          <p className="text-lg mb-8" style={{ color: '#8b949e' }}>
            Book a 20-minute walkthrough and we'll run a live analysis on one of your recent PRs
            so you can see the difference before you commit to a pilot.
          </p>
          <div className="flex justify-center">
            <WaitlistForm ctaText="See It On Your Repo" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t" style={{ borderColor: '#21262d', backgroundColor: '#0d1117' }}>
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-indigo-400 font-mono font-bold">&#x25A0;</span>
            <span className="text-sm font-semibold text-gray-400">ContextReview</span>
          </div>
          <p className="text-xs" style={{ color: '#6e7681' }}>
            Generated by{' '}
            <a
              href="https://github.com/YOUR_GITHUB_USERNAME/cohort-copilot"
              className="underline hover:text-gray-400 transition-colors"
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
