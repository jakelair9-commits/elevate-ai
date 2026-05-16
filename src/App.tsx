import { useState } from "react";

const services = [
  {
    title: "Workflow Automation",
    description:
      "Identify the repetitive work eating your team's day and replace it with AI-driven automation that fits how your business actually operates.",
    bullets: [
      "Custom GPT-powered internal tools",
      "Document & email triage",
      "Data entry and reporting pipelines",
    ],
  },
  {
    title: "Custom AI Tools",
    description:
      "Purpose-built applications that wrap AI around your specific processes — not generic chatbots, but tools your team will actually use every day.",
    bullets: [
      "Internal copilots for sales, support, ops",
      "Knowledge base assistants",
      "Decision-support dashboards",
    ],
  },
  {
    title: "Customer Experience",
    description:
      "AI-powered touchpoints that feel personal at scale, so your customers get faster answers and your team handles fewer low-value tickets.",
    bullets: [
      "Smart support deflection",
      "Personalized communications",
      "On-brand AI assistants",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Discover",
    description:
      "We spend a week embedded with your team, mapping the workflows that are slowing you down and the ones that are working well.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We propose two or three high-ROI projects with realistic timelines, costs, and an honest read on what AI will and will not do for you.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We build the tools, integrate them into your existing stack, and train the people who'll use them every day.",
  },
  {
    step: "04",
    title: "Hand Off",
    description:
      "You own everything we build. We document it, train your team on it, and stay on retainer only if you want us to.",
  },
];

const whyUs = [
  {
    title: "Built for SMBs, not the Fortune 500",
    description:
      "Most AI consulting is priced and scoped for enterprises. We work at SMB speed and SMB budgets, with results you can see in weeks.",
  },
  {
    title: "Tools your team will actually use",
    description:
      "Adoption is the hard part. We design with your end users, ship in small iterations, and measure usage — not just deployment.",
  },
  {
    title: "Practical, not magical",
    description:
      "We'll tell you when AI is the wrong answer. Plenty of efficiency problems are better solved with a spreadsheet, a script, or a process change.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-semibold text-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold">
              E
            </span>
            <span>Elevate <span className="text-indigo-600">AI</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-slate-900 transition">Services</a>
            <a href="#process" className="hover:text-slate-900 transition">Process</a>
            <a href="#why" className="hover:text-slate-900 transition">Why us</a>
            <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
          >
            Book intro call
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 px-6 py-4 space-y-3 bg-white">
            <a href="#services" onClick={() => setMenuOpen(false)} className="block text-slate-600">Services</a>
            <a href="#process" onClick={() => setMenuOpen(false)} className="block text-slate-600">Process</a>
            <a href="#why" onClick={() => setMenuOpen(false)} className="block text-slate-600">Why us</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-slate-600">Contact</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-violet-50 -z-10" />
        <div className="absolute top-20 -left-32 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl -z-10" />
        <div className="absolute top-40 -right-32 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl -z-10" />
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              Now booking Q3 engagements
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
              AI consulting that <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">elevates</span> the work your team already does.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed">
              We help small and midsized businesses identify the workflows that are slowing them down, then build the custom AI tools to fix them. Practical, fast, and priced for the real world.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition shadow-sm"
              >
                Book a free intro call
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition"
              >
                See what we do
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Fixed-fee engagements</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>4-12 week typical projects</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>You own everything we build</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">What we do</div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Three ways we lift your team.</h2>
            <p className="mt-4 text-lg text-slate-600">Every engagement is custom, but most of our work falls into one of these three areas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{s.description}</p>
                <ul className="mt-6 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                      <svg className="w-4 h-4 mt-0.5 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">How we work</div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">A process that respects your time.</h2>
            <p className="mt-4 text-lg text-slate-600">Four phases. No bloat. You'll know what you're getting and when.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div key={p.step} className="p-6 rounded-2xl bg-white border border-slate-200">
                <div className="text-3xl font-bold bg-gradient-to-br from-indigo-500 to-violet-600 bg-clip-text text-transparent">{p.step}</div>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">Why Elevate AI</div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">We're built for the businesses everyone else overlooks.</h2>
              <p className="mt-6 text-slate-600 leading-relaxed">
                The big AI consultancies aren't built for SMBs. The freelancers can't deliver at scale. We sit in the middle — senior practitioners working with you directly, no junior associates, no jargon, no surprises.
              </p>
            </div>
            <div className="lg:col-span-3 space-y-6">
              {whyUs.map((w) => (
                <div key={w.title} className="p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition">
                  <h3 className="text-lg font-semibold text-slate-900">{w.title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{w.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <div className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-3">Recent work</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Results, not slideware.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { metric: "62%", label: "Reduction in support ticket handle time", desc: "Built a custom AI copilot for a 40-person SaaS support team." },
              { metric: "$140k", label: "Annual savings in manual data entry", desc: "Replaced spreadsheet reconciliation with an AI pipeline for a regional logistics firm." },
              { metric: "3 weeks", label: "From kickoff to shipped product", desc: "Stood up an internal knowledge assistant for a 180-person professional services firm." },
            ].map((c, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
                <div className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">{c.metric}</div>
                <div className="mt-3 text-sm font-medium text-slate-300">{c.label}</div>
                <p className="mt-4 text-sm text-slate-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-slate-500 italic">Illustrative examples. Real case studies available on request under NDA.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-indigo-50 via-white to-violet-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Let's see what AI can do for your team.
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Book a 30-minute intro call. We'll talk through where your team is spending time, and whether we're the right fit. No pitch, no obligation.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:hello@elevate-ai.example"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition shadow-sm"
            >
              hello@elevate-ai.example
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition"
            >
              Schedule on Calendly
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold">
              E
            </span>
            <span>© {new Date().getFullYear()} Elevate AI. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-900 transition">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition">Terms</a>
            <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
