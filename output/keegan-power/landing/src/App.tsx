import { useState } from 'react'
import WaitlistForm from './WaitlistForm'

const STATS = [
  { value: '18–36h', label: 'earlier warning vs manual checks', note: 'per mortality event' },
  { value: '$220K', label: 'avg. loss prevented per event', note: 'NL industry average' },
  { value: '90 sec', label: 'sensor polling interval', note: 'DO, temp, pH, sea lice' },
]

const VALUE_PROPS = [
  {
    icon: '🔔',
    headline: '18-Hour Early Warning on Mortality Events',
    body: 'Our DO and temperature anomaly detection catches the conditions that precede mortality events before visual inspection can — giving your team time to respond, not just record. Average loss prevented per event: $220K.',
  },
  {
    icon: '🎛️',
    headline: 'Automatic Feed Adjustments, No Manual Intervention',
    body: 'Sensor readings integrate directly with your feed barge controller. When dissolved oxygen drops, feed rates adjust automatically. Your staff stops babysitting equipment and starts managing the exception.',
  },
  {
    icon: '📋',
    headline: 'Audit-Ready Compliance Trail for DFO and Insurers',
    body: 'Every sensor reading, alert, and response action is logged with timestamp and geo-reference. Your underwriter wants digital monitoring evidence — now you have it, exportable in one click.',
  },
]

const FAQS = [
  {
    q: 'How does installation work at a remote NL site?',
    a: 'Our team does a site visit to mount buoy arrays and wire the feed barge integration. Typical installation is 2 days per site. We handle the satellite uplink for connectivity at offshore locations with no cell coverage.',
  },
  {
    q: 'What does the $4,200/month subscription include?',
    a: 'All sensor hardware at cost (one-time purchase), real-time dashboard access, automated alerting via SMS and app, feed barge API integration, monthly reporting for DFO/insurance submissions, and 24/7 support during harvest cycles.',
  },
  {
    q: 'What happens if a sensor fails offshore?',
    a: 'We monitor sensor health remotely and dispatch a replacement buoy within 48 hours. Your dashboard shows sensor uptime, and the alert system flags any monitoring gaps so you never assume coverage you do not have.',
  },
  {
    q: 'Does this work with our existing feed barge system?',
    a: 'We integrate with major Atlantic Canadian feed barge controller brands (Akvasmart, Arvo-Tec, Steinsvik). Custom integrations are available for legacy systems — we have built them before.',
  },
]

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a1628', fontFamily: "'Inter', sans-serif", color: '#e2e8f0' }}>

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b" style={{ backgroundColor: '#0d1f3c', borderColor: '#1a3a5c' }}>
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: '#0891b2' }}>
              🐟
            </div>
            <span className="font-bold text-white text-lg tracking-tight">AquaPulse</span>
            <span className="ml-2 hidden sm:inline text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#0c4a6e', color: '#7dd3fc' }}>
              NL · NS · Atlantic Canada
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#how-it-works" className="hidden sm:block text-sm hover:text-white transition-colors" style={{ color: '#94a3b8' }}>How it works</a>
            <a href="#demo" className="rounded-lg px-4 py-2 text-sm font-bold text-slate-900 transition-colors" style={{ backgroundColor: '#06b6d4' }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#22d3ee')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#06b6d4')}
            >
              Book Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-12">

          {/* Left */}
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold mb-6" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c', color: '#7dd3fc' }}>
              🇨🇦 Built for Atlantic Canadian aquaculture
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              See a Mortality Event Coming
              <span style={{ color: '#22d3ee' }}> 18 Hours Early</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: '#94a3b8' }}>
              Buoy-mounted sensors track dissolved oxygen, temperature, pH, and sea lice density
              across your cage clusters every 90 seconds — alerting your team before a $200K loss
              becomes irreversible.
            </p>
            <div className="mt-8">
              <WaitlistForm ctaText="Book a Site Demo" />
              <p className="mt-3 text-xs" style={{ color: '#475569' }}>
                30-minute walkthrough · live NL site data · ROI model for your operation
              </p>
            </div>
          </div>

          {/* Right: sensor dashboard mockup */}
          <div className="flex-1 w-full max-w-md">
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c' }}>
              <div className="px-4 py-3 flex items-center justify-between border-b" style={{ borderColor: '#1a3a5c' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-sm font-semibold text-white">Site 4 — Bonavista Bay</span>
                </div>
                <span className="text-xs" style={{ color: '#64748b' }}>Updated 12s ago</span>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { label: 'Dissolved Oxygen', value: '7.2 mg/L', status: 'normal', bar: 72 },
                  { label: 'Temperature', value: '8.4°C', status: 'normal', bar: 60 },
                  { label: 'pH', value: '7.8', status: 'normal', bar: 78 },
                  { label: 'Sea Lice Density', value: '0.8/fish', status: 'warning', bar: 45 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm" style={{ color: '#94a3b8' }}>{row.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{row.value}</span>
                        <span className={`text-xs font-semibold ${row.status === 'warning' ? 'text-amber-400' : 'text-green-400'}`}>
                          {row.status === 'warning' ? '⚠' : '✓'}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ backgroundColor: '#1a3a5c' }}>
                      <div
                        className={`h-1.5 rounded-full ${row.status === 'warning' ? 'bg-amber-400' : 'bg-cyan-500'}`}
                        style={{ width: `${row.bar}%` }}
                      />
                    </div>
                  </div>
                ))}
                <div className="mt-4 rounded-lg border px-3 py-2.5" style={{ borderColor: '#1a3a5c', backgroundColor: '#0a1628' }}>
                  <p className="text-xs font-semibold" style={{ color: '#7dd3fc' }}>🔔 Alert history — last 24 hours</p>
                  <p className="text-xs mt-1" style={{ color: '#64748b' }}>09:47 — DO drop at Cage 3 · Auto feed pause triggered · Resolved 10:12</p>
                  <p className="text-xs" style={{ color: '#64748b' }}>All cages nominal since 10:12</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="border-y py-12 px-6" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c' }}>
        <div className="mx-auto max-w-4xl grid sm:grid-cols-3 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.value} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold" style={{ color: '#22d3ee' }}>{s.value}</span>
              <span className="text-sm font-semibold text-white">{s.label}</span>
              <span className="text-xs" style={{ color: '#475569' }}>{s.note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-3">How it works</h2>
          <p className="text-center text-sm mb-12" style={{ color: '#64748b' }}>From buoy installation to live monitoring in 2 days.</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { n: '01', title: 'Buoy arrays installed at your site', desc: 'Our team mounts sensor buoys across your cage clusters and wires the feed barge integration. 2-day installation, satellite uplink for remote sites.' },
              { n: '02', title: 'Dashboard goes live', desc: 'Real-time readings every 90 seconds. Alerts fire to your phone and team the moment any parameter crosses your threshold.' },
              { n: '03', title: 'Feed controller integration', desc: 'When DO drops, feed rates adjust automatically. Your DFO and insurance reports generate with one click from your log.' },
            ].map((s) => (
              <div key={s.n}>
                <div className="text-5xl font-black mb-3" style={{ color: '#1a3a5c' }}>{s.n}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 px-6 border-y" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c' }}>
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-12">
            What you get with every site
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {VALUE_PROPS.map((vp) => (
              <div key={vp.headline} className="rounded-2xl border p-7" style={{ borderColor: '#1a3a5c', backgroundColor: '#0a1628' }}>
                <div className="text-3xl mb-4">{vp.icon}</div>
                <h3 className="font-bold text-white mb-2">{vp.headline}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{vp.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem callout */}
      <section className="py-16 px-6" style={{ backgroundColor: '#0a1628' }}>
        <div className="mx-auto max-w-3xl text-center border rounded-2xl p-10" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#06b6d4' }}>The status quo</p>
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Flying blind between 6am and 6pm diver checks.
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#94a3b8' }}>
            The 2023 Bay d'Espoir ISA outbreak killed 2.5 million fish and triggered $80M in
            insurance claims — most of it preventable with 18 hours of earlier warning.
            Manual twice-daily checks are not a monitoring strategy. They are a liability.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
          <div style={{ borderTop: '1px solid #1a3a5c' }}>
            {FAQS.map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid #1a3a5c' }} className="py-5">
                <button
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-white pr-4">{item.q}</span>
                  <span className="font-bold flex-shrink-0 text-xl" style={{ color: '#06b6d4' }}>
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
      <section id="demo" className="py-24 px-6 border-t" style={{ borderColor: '#1a3a5c', backgroundColor: '#0d1f3c' }}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Stop Flying Blind Between Diver Checks
          </h2>
          <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
            Book a 30-minute demo and we'll show you a live feed from an NL site plus model
            the ROI for your specific operation.
          </p>
          <div className="flex justify-center">
            <WaitlistForm ctaText="Book a Site Demo" variant="dark" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t" style={{ borderColor: '#1a3a5c', backgroundColor: '#0a1628' }}>
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🐟</span>
            <span className="text-sm font-semibold" style={{ color: '#475569' }}>AquaPulse · St. John's, NL</span>
          </div>
          <p className="text-xs" style={{ color: '#475569' }}>
            This landing page was generated in 90 seconds by{' '}
            <a
              href="https://github.com/m17awais/cohort-copilot"
              style={{ color: '#7dd3fc' }}
              className="underline hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              cohort-copilot
            </a>
            {' '}— idea → ICP personas → landing page → interview script → kill criteria.
          </p>
        </div>
      </footer>

    </div>
  )
}
