import { useState } from 'react'
import WaitlistForm from './WaitlistForm'

const STATS = [
  { value: '$33K', label: 'avg. waste recovered per location/year', sub: 'based on 200–800 SKU pharmacies' },
  { value: '< 60 days', label: 'typical payback on hardware + SaaS', sub: '$299/mo vs $20K–40K in waste' },
  { value: '1 day', label: 'installation and go-live', sub: 'no dispensing time lost' },
]

const STEPS = [
  {
    n: '01',
    title: 'Sensors ship to your door',
    body: 'Weight sensors retrofit onto your existing shelves. Computer vision cameras install above key sections. Hardware sold at cost — no CapEx surprise.',
  },
  {
    n: '02',
    title: 'Connects to your PMS',
    body: 'We integrate with PioneerRx, Rx30, Liberty, and most major platforms to sync dispensing records. Zero double-entry. Go live same day.',
  },
  {
    n: '03',
    title: 'Your shelves run themselves',
    body: 'Auto-reorders push to McKesson Connect or Cardinal Order Express when stock hits threshold. Diversion alerts fire the moment counts diverge from PMS records.',
  },
]

const INTEGRATIONS = ['PioneerRx', 'Rx30', 'Liberty', 'McKesson', 'Cardinal Health', 'QS/1']

const VALUE_PROPS = [
  {
    icon: '💰',
    headline: 'Recover $20K–$40K per location, per year',
    body: 'Weight sensors and computer vision catch slow-movers and expiring stock before they become a write-off. Most owners hit payback in under 60 days.',
  },
  {
    icon: '📦',
    headline: 'Auto-reorders through your wholesaler',
    body: 'When a SKU hits your reorder threshold, we generate the PO and push it straight to McKesson Connect or Cardinal Order Express. Retire the want-book for good.',
  },
  {
    icon: '🛡️',
    headline: 'Catch diversion the day it happens',
    body: 'Continuous reconciliation against your PMS dispensing records surfaces discrepancies in real time — not at year-end physical count when the damage is done.',
  },
]

const FAQS = [
  {
    q: 'Does this integrate with PioneerRx or Rx30?',
    a: 'Yes. We integrate directly with PioneerRx, Rx30, and most major PMS platforms to sync dispensing records and SKU data with zero double-entry.',
  },
  {
    q: 'What does it actually cost?',
    a: 'Hardware is sold at cost as a one-time purchase, and the software is $299/month per location — roughly the price of one PMS line item. Most pharmacies see payback in under two months.',
  },
  {
    q: 'How long does installation take?',
    a: "A typical 1-location pharmacy is fully installed and live in under a day. We handle shelf retrofitting, PMS integration, and staff training so you don't lose dispensing time.",
  },
  {
    q: 'Will this replace my annual physical inventory?',
    a: 'Yes. Because we maintain a continuous real-time count at the SKU level, you get an audit-ready inventory report any day of the year — including the shrinkage documentation you need for your tax credit.',
  },
]

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-stone-50 text-gray-900" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-600 flex items-center justify-center">
              <span className="text-white text-sm font-bold">S</span>
            </div>
            <span className="font-bold text-gray-900 text-lg tracking-tight">ShelfSense</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#how-it-works" className="hidden sm:block text-sm text-gray-500 hover:text-gray-900 transition-colors">How it works</a>
            <a href="#faq" className="hidden sm:block text-sm text-gray-500 hover:text-gray-900 transition-colors">FAQ</a>
            <a href="#cta" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
              Book a demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-white pt-16 pb-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">

            {/* Left: copy + form */}
            <div className="flex-1 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-sm font-medium text-emerald-700 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Built for independent pharmacies
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
                Stop Letting Shelf Waste
                <span className="text-emerald-600"> Eat Your Margins</span>
              </h1>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Smart shelves that track every SKU in real time, auto-reorder before you stock out,
                and flag diversion the moment it happens. Built for independent pharmacies
                fighting DIR fees and razor-thin margins.
              </p>
              <div className="mt-8">
                <WaitlistForm ctaText="Book a demo" />
                <p className="mt-3 text-xs text-gray-400">No commitment. 20-minute walkthrough, live on your shelves.</p>
              </div>
            </div>

            {/* Right: mock dashboard */}
            <div className="flex-1 w-full max-w-md">
              <div className="rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden">
                <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="ml-3 text-xs text-gray-400 font-mono">ShelfSense — Live Inventory</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">SKU</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Units</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</span>
                  </div>
                  {[
                    { name: 'Lisinopril 20mg', units: '382', status: '✓', color: 'text-emerald-600' },
                    { name: 'Metformin 500mg', units: '44', status: '⚠ Reorder', color: 'text-amber-600' },
                    { name: 'Amoxicillin 500mg', units: '12', status: '🔴 PO sent', color: 'text-red-600' },
                    { name: 'Atorvastatin 40mg', units: '201', status: '✓', color: 'text-emerald-600' },
                    { name: 'Metoprolol 50mg', units: '88', status: '✓', color: 'text-emerald-600' },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-800 font-medium w-44 truncate">{row.name}</span>
                      <span className="text-sm font-mono text-gray-600">{row.units}</span>
                      <span className={`text-xs font-semibold ${row.color}`}>{row.status}</span>
                    </div>
                  ))}
                  <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center gap-2">
                    <span className="text-emerald-600 text-sm">🛡️</span>
                    <span className="text-xs text-emerald-700 font-medium">CII-CV reconciliation clear · Last checked 2 min ago</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Integrations bar */}
      <div className="bg-stone-100 border-y border-stone-200 py-4 px-6">
        <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Integrates with</span>
          {INTEGRATIONS.map((name) => (
            <span key={name} className="text-sm font-semibold text-gray-500">{name}</span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="py-16 px-6 bg-white">
        <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.value} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold text-emerald-600 tracking-tight">{s.value}</span>
              <span className="text-base font-semibold text-gray-800">{s.label}</span>
              <span className="text-sm text-gray-400">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6 bg-stone-50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-3">How it works</h2>
          <p className="text-center text-gray-500 mb-12">From delivery to live monitoring in one day.</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.n} className="relative">
                <div className="text-5xl font-black text-emerald-100 leading-none mb-3">{s.n}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
            Everything that's draining your margin, fixed in one system
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {VALUE_PROPS.map((vp) => (
              <div key={vp.headline} className="rounded-2xl border border-gray-200 p-7 hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{vp.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{vp.headline}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{vp.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem callout */}
      <section className="py-16 px-6 bg-emerald-700">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-emerald-200 text-sm font-semibold uppercase tracking-widest mb-4">The status quo</p>
          <h2 className="text-3xl font-extrabold text-white mb-4">
            The annual physical inventory count has to die.
          </h2>
          <p className="text-emerald-100 text-lg">
            Two days of counting bottles by hand. A year of blind spots. Diversion you discover
            a month too late. ShelfSense replaces the annual count with a continuous, audit-ready
            inventory that's accurate every single day.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-gray-200">
            {FAQS.map((item, i) => (
              <div key={i} className="py-5">
                <button
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 pr-4">{item.q}</span>
                  <span className="text-emerald-600 text-xl font-bold flex-shrink-0">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-gray-600 leading-relaxed">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="py-20 px-6 bg-gray-900">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Turn Dead Inventory Back Into Cash Flow
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Book a 20-minute demo and we'll show you exactly how much waste your pharmacy
            can recover in the first 90 days.
          </p>
          <div className="flex justify-center">
            <WaitlistForm ctaText="Book a demo" variant="dark" />
          </div>
          <p className="mt-4 text-xs text-gray-600">No commitment. We'll demo live on a pharmacy just like yours.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-8 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-emerald-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span className="text-gray-400 text-sm font-semibold">ShelfSense</span>
          </div>
          <p className="text-xs text-gray-600">
            This landing page was generated by{' '}
            <a
              href="https://github.com/YOUR_GITHUB_USERNAME/cohort-copilot"
              className="text-gray-500 hover:text-gray-400 underline transition-colors"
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
