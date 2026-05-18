import type { IdeaInput, PersonasOutput, LandingCopy } from "../types.js";
import { callClaude, extractJson } from "../utils/claude.js";
import { writeJson, writeText, ensureDir } from "../utils/output.js";
import path from "path";
import fs from "fs";

const SYSTEM = `You are an expert conversion copywriter and React developer.
You write landing page copy that converts — direct, benefit-led, and tailored to a specific buyer persona.
When writing React components, produce clean, modern Tailwind CSS code.
Output ONLY valid JSON or valid React code as instructed.`;

export async function runLandingStep(
  input: IdeaInput,
  personas: PersonasOutput,
  outputDir: string
): Promise<LandingCopy> {
  const top = personas.topPersona;

  const copyPrompt = `
Generate landing page copy for the following startup, specifically tailored to this buyer persona.

STARTUP IDEA:
${input.ideaParagraph}

TARGET PERSONA (rank 1 — primary buyer):
- Role: ${top.role}
- Company Size: ${top.companySize}
- Pain Point: ${top.painPoint}
- Current Workaround: ${top.currentWorkaround}
- WTP Signal: ${top.willingnessToPay}

Output JSON with exactly this structure:
{
  "heroHeadline": "8 words max. Benefit-led, speaks to the persona's pain",
  "heroSubheadline": "1-2 sentences expanding on the headline, specific to the persona",
  "heroCtaText": "3-5 word CTA button text",
  "valueProps": [
    {
      "headline": "4-6 words",
      "body": "2 sentences explaining the value",
      "icon": "single emoji representing this prop"
    },
    { ...same shape },
    { ...same shape }
  ],
  "faq": [
    { "question": "...", "answer": "..." },
    { "question": "...", "answer": "..." },
    { "question": "...", "answer": "..." },
    { "question": "...", "answer": "..." }
  ],
  "finalCtaHeadline": "Closing headline that drives sign-up",
  "finalCtaSubtext": "1 sentence about what happens after they click"
}
`;

  const rawCopy = await callClaude(SYSTEM, copyPrompt, 4000);
  let copy: LandingCopy;
  try {
    copy = extractJson<LandingCopy>(rawCopy);
  } catch {
    throw new Error(`Failed to parse landing copy JSON. Raw:\n${rawCopy.slice(0, 500)}`);
  }

  writeJson(path.join(outputDir, "landing-copy.json"), copy);

  await scaffoldViteProject(copy, input, outputDir);

  return copy;
}

async function scaffoldViteProject(
  copy: LandingCopy,
  input: IdeaInput,
  outputDir: string
): Promise<void> {
  const landingDir = path.join(outputDir, "landing");
  const srcDir = path.join(landingDir, "src");

  ensureDir(srcDir);
  ensureDir(path.join(landingDir, "public"));

  writeText(
    path.join(landingDir, "package.json"),
    JSON.stringify(
      {
        name: "landing-page",
        version: "0.1.0",
        private: true,
        type: "module",
        scripts: {
          dev: "vite",
          build: "tsc && vite build",
          preview: "vite preview",
        },
        dependencies: {
          react: "^18.3.1",
          "react-dom": "^18.3.1",
        },
        devDependencies: {
          "@types/react": "^18.3.5",
          "@types/react-dom": "^18.3.0",
          "@vitejs/plugin-react": "^4.3.1",
          autoprefixer: "^10.4.19",
          postcss: "^8.4.40",
          tailwindcss: "^3.4.7",
          typescript: "^5.5.3",
          vite: "^5.3.4",
        },
      },
      null,
      2
    )
  );

  writeText(
    path.join(landingDir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2020",
          useDefineForClassFields: true,
          lib: ["ES2020", "DOM", "DOM.Iterable"],
          module: "ESNext",
          skipLibCheck: true,
          moduleResolution: "bundler",
          allowImportingTsExtensions: true,
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          jsx: "react-jsx",
          strict: true,
        },
        include: ["src"],
      },
      null,
      2
    )
  );

  writeText(
    path.join(landingDir, "vite.config.ts"),
    `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`
  );

  writeText(
    path.join(landingDir, "tailwind.config.js"),
    `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
}`
  );

  writeText(
    path.join(landingDir, "postcss.config.js"),
    `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`
  );

  writeText(
    path.join(landingDir, "index.html"),
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${copy.heroHeadline}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
  );

  writeText(
    path.join(srcDir, "index.css"),
    `@tailwind base;
@tailwind components;
@tailwind utilities;`
  );

  writeText(
    path.join(srcDir, "main.tsx"),
    `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
  );

  writeText(path.join(srcDir, "App.tsx"), generateAppComponent(copy));

  writeText(
    path.join(srcDir, "WaitlistForm.tsx"),
    generateWaitlistForm()
  );

  writeText(path.join(landingDir, "waitlist.json"), "[]");

  const mdLines = [
    `# Landing Page`,
    ``,
    `Generated for: ${input.founderName}`,
    ``,
    `## How to run`,
    ``,
    `\`\`\`bash`,
    `cd ${path.relative(process.cwd(), landingDir)}`,
    `npm install`,
    `npm run dev`,
    `\`\`\``,
    ``,
    `Waitlist submissions are saved to \`waitlist.json\` in this directory.`,
  ];
  writeText(path.join(landingDir, "README.md"), mdLines.join("\n"));
}

function generateAppComponent(copy: LandingCopy): string {
  const faqItems = copy.faq
    .map(
      (f, i) => `
        {openFaq === ${i} ? (
          <div key={${i}} className="border-b border-gray-200 py-4">
            <button
              className="flex w-full items-center justify-between text-left font-semibold text-gray-900"
              onClick={() => setOpenFaq(null)}
            >
              ${escapeJsx(f.question)}
              <span className="ml-4 text-xl">−</span>
            </button>
            <p className="mt-2 text-gray-600">${escapeJsx(f.answer)}</p>
          </div>
        ) : (
          <div key={${i}} className="border-b border-gray-200 py-4">
            <button
              className="flex w-full items-center justify-between text-left font-semibold text-gray-900"
              onClick={() => setOpenFaq(${i})}
            >
              ${escapeJsx(f.question)}
              <span className="ml-4 text-xl">+</span>
            </button>
          </div>
        )}`
    )
    .join("\n");

  const valueProps = copy.valueProps
    .map(
      (vp) => `
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          <div className="text-4xl mb-4">${vp.icon}</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">${escapeJsx(vp.headline)}</h3>
          <p className="text-gray-600">${escapeJsx(vp.body)}</p>
        </div>`
    )
    .join("\n");

  return `import { useState } from 'react'
import WaitlistForm from './WaitlistForm'

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            ${escapeJsx(copy.heroHeadline)}
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
            ${escapeJsx(copy.heroSubheadline)}
          </p>
          <div className="mt-10">
            <WaitlistForm ctaText="${escapeJsx(copy.heroCtaText)}" />
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl grid gap-8 sm:grid-cols-3">
          ${valueProps}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Frequently asked questions
          </h2>
          <div>
            ${faqItems}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-extrabold text-gray-900">
            ${escapeJsx(copy.finalCtaHeadline)}
          </h2>
          <p className="mt-4 text-lg text-gray-600">${escapeJsx(copy.finalCtaSubtext)}</p>
          <div className="mt-8">
            <WaitlistForm ctaText="${escapeJsx(copy.heroCtaText)}" />
          </div>
        </div>
      </section>

    </div>
  )
}
`;
}

function generateWaitlistForm(): string {
  return `import { useState, FormEvent } from 'react'

interface Props {
  ctaText: string
}

export default function WaitlistForm({ ctaText }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('idle')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, joinedAt: new Date().toISOString() }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p className="text-green-600 font-semibold text-lg">
        You're on the list! We'll be in touch soon.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {ctaText}
      </button>
      {status === 'error' && (
        <p className="text-red-500 text-sm mt-1 w-full">Something went wrong. Try again.</p>
      )}
    </form>
  )
}
`;
}

function escapeJsx(str: string): string {
  return str.replace(/'/g, "\\'").replace(/{/g, "&#123;").replace(/}/g, "&#125;");
}
