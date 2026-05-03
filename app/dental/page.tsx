'use client';

import { useState } from 'react';

const NAV_LINKS = ['Funktionen', 'So funktioniert es', 'Preise', 'FAQ', 'Kontakt'];

const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'KI-Terminbuchung',
    desc: 'Patienten buchen Termine rund um die Uhr – automatisch koordiniert, ohne Telefonwarteschleifen. Erinnerungen werden automatisch verschickt.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'Patientenkommunikation',
    desc: 'KI-gestützter Chatbot beantwortet Patientenfragen sofort per WhatsApp, SMS oder E-Mail – in natürlicher Sprache, 24/7.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Automatische Abrechnung',
    desc: 'GOZ/BEMA-konforme Abrechnung per KI – Positionen werden automatisch kodiert, Fehler vermieden, Liquidität gesichert.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: 'Recall-Management',
    desc: 'Intelligentes Recall-System erinnert Patienten automatisch an Vorsorgeuntersuchungen – personalisiert und zum richtigen Zeitpunkt.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Praxis-Analytics',
    desc: 'Echtzeit-Dashboard zeigt Auslastung, Umsatz, Ausfallquoten und Patientenzufriedenheit auf einen Blick.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'DSGVO-konform',
    desc: 'Alle Daten sicher auf deutschen Servern. Vollständig DSGVO-konform und nach §75a SGB V zertifiziert – ohne Kompromisse.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Praxis verbinden',
    desc: 'Einfache Integration in Ihr bestehendes Praxisverwaltungssystem (Dampsoft, Evident, Charly & Co.) – in weniger als einem Tag.',
  },
  {
    num: '02',
    title: 'KI trainieren',
    desc: 'Unser System lernt Ihre Praxisabläufe, Öffnungszeiten, Behandlungsangebote und Kommunikationsstil kennen.',
  },
  {
    num: '03',
    title: 'Automatisiert wachsen',
    desc: 'Ab Tag 1 spart Ihr Team Zeit, Patienten sind zufriedener – und Sie sehen messbare Ergebnisse in Ihrem Dashboard.',
  },
];

const STATS = [
  { value: '3,2 h', label: 'täglich gespart pro Praxis' },
  { value: '94 %', label: 'weniger Terminausfälle' },
  { value: '4,9 ★', label: 'durchschnittliche Bewertung' },
  { value: '1.200+', label: 'Zahnarztpraxen vertrauen uns' },
];

const TESTIMONIALS = [
  {
    name: 'Dr. Sabine Müller',
    role: 'Zahnärztin, München',
    avatar: 'SM',
    text: 'Seit wir DentAI nutzen, rufen uns kaum noch Patienten für Terminanfragen an. Das Team kann sich endlich auf das Wesentliche konzentrieren. Die Zeitersparnis ist enorm.',
  },
  {
    name: 'Dr. Marcus Hoffmann',
    role: 'Praxisinhaber, Hamburg',
    avatar: 'MH',
    text: 'Der automatische Recall hat unsere Prophylaxe-Buchungen um 40 % erhöht. Das System schreibt Patienten genau dann an, wenn sie wieder fällig sind.',
  },
  {
    name: 'Lena Fischer',
    role: 'Praxismanagerin, Berlin',
    avatar: 'LF',
    text: 'Die DSGVO-Konformität war für uns entscheidend. DentAI erfüllt alle Anforderungen und der Support ist hervorragend – immer erreichbar, immer lösungsorientiert.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    price: '149',
    desc: 'Ideal für Einzelpraxen',
    features: [
      'KI-Terminbuchung',
      'Automatische Erinnerungen',
      'E-Mail & SMS Kommunikation',
      'Basis-Analytics',
      '1 Nutzer',
      'E-Mail Support',
    ],
    cta: 'Kostenlos testen',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '299',
    desc: 'Für wachsende Praxen',
    features: [
      'Alles aus Starter',
      'KI-Chatbot (WhatsApp)',
      'Automatische Abrechnung',
      'Recall-Management',
      'Praxis-Analytics',
      'Bis zu 5 Nutzer',
      'Priority Support',
    ],
    cta: 'Jetzt starten',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '599',
    desc: 'Für Praxisketten & MVZ',
    features: [
      'Alles aus Professional',
      'Unbegrenzte Nutzer',
      'Multi-Standort-Management',
      'Individuelle Integrationen',
      'API-Zugang',
      'Dedizierter Account Manager',
      'SLA 99,9 % Uptime',
    ],
    cta: 'Kontakt aufnehmen',
    highlight: false,
  },
];

const FAQS = [
  {
    q: 'Wie lange dauert die Einrichtung?',
    a: 'Die technische Integration ist in der Regel innerhalb eines Tages abgeschlossen. Anschließend dauert das KI-Training ca. 3–5 Werktage, bis das System Ihre Praxis vollständig kennt.',
  },
  {
    q: 'Ist DentAI mit meinem Praxisverwaltungssystem kompatibel?',
    a: 'Ja – wir unterstützen alle gängigen Systeme wie Dampsoft, Evident, Charly, ivoris und viele mehr. Bei speziellen Systemen klären wir die Anbindung vorab kostenlos.',
  },
  {
    q: 'Wie sicher sind die Patientendaten?',
    a: 'Alle Daten werden ausschließlich auf deutschen Servern (ISO 27001 zertifiziert) gespeichert und verarbeitet. DentAI ist vollständig DSGVO-konform und erfüllt die Anforderungen nach §203 StGB.',
  },
  {
    q: 'Kann ich DentAI vor dem Kauf testen?',
    a: 'Selbstverständlich. Wir bieten eine kostenlose 30-Tage-Testphase ohne Kreditkarte und ohne Kündigung. Einfach registrieren und loslegen.',
  },
  {
    q: 'Was passiert, wenn der Chatbot eine Frage nicht beantworten kann?',
    a: 'Das System leitet die Anfrage nahtlos an Ihr Team weiter und gibt dabei den vollständigen Kontext mit. Kein Patient bleibt unbeantwortet.',
  },
];

export default function DentalPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#040d1a] text-white font-sans">

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#040d1a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg shadow-cyan-500/30">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6c0 3.5 2 5.5 2 7h8c0-1.5 2-3.5 2-7a6 6 0 00-6-6zm-1 13v1a1 1 0 002 0v-1H9z" />
              </svg>
            </span>
            <span className="font-bold text-lg tracking-tight">DentAI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="#kontakt" className="text-sm text-gray-300 hover:text-white transition-colors px-4 py-2">
              Anmelden
            </a>
            <a href="#kontakt" className="text-sm font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 transition-all shadow-lg shadow-cyan-500/20">
              Kostenlos testen
            </a>
          </div>

          <button className="md:hidden p-2 text-gray-400" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#040d1a] border-t border-white/5 px-4 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`} onClick={() => setMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">
                {l}
              </a>
            ))}
            <a href="#kontakt" className="text-sm font-semibold text-center px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 mt-2">
              Kostenlos testen
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-24 overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-cyan-500/8 rounded-full blur-[120px]" />
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-teal-500/10 rounded-full blur-[80px]" />
          <div className="absolute top-10 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            KI-gestützte Praxisautomatisierung – made in Germany
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
            Ihre Zahnarztpraxis.{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Automatisiert.
            </span>
            <br />
            <span className="text-white">Effizienter. Profitabler.</span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            DentAI übernimmt Terminbuchung, Patientenkommunikation und Abrechnung –
            damit Sie und Ihr Team sich auf das konzentrieren, was zählt: exzellente Zahnmedizin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#kontakt" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-bold text-base transition-all shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5">
              30 Tage kostenlos testen
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="#so-funktioniert-es" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 text-white font-semibold text-base transition-all">
              <svg className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Demo ansehen
            </a>
          </div>

          {/* Hero visual – mock dashboard */}
          <div className="relative max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/5 to-transparent p-1 shadow-2xl shadow-black/60">
              <div className="rounded-xl bg-[#071223] overflow-hidden">
                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  <div className="flex-1 mx-4 h-6 rounded-md bg-white/5 flex items-center px-3">
                    <span className="text-xs text-gray-500">dashboard.dentai.de</span>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-6 grid grid-cols-3 gap-4">
                  {/* Stat cards */}
                  {[
                    { label: 'Heutige Termine', value: '24', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
                    { label: 'Auto-bestätigt', value: '21', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                    { label: 'Ausfallquote', value: '2,1 %', color: 'text-teal-400', bg: 'bg-teal-500/10' },
                  ].map((s) => (
                    <div key={s.label} className={`${s.bg} rounded-xl p-4 border border-white/5`}>
                      <p className="text-gray-500 text-xs mb-1">{s.label}</p>
                      <p className={`${s.color} text-2xl font-bold`}>{s.value}</p>
                    </div>
                  ))}

                  {/* Appointment list */}
                  <div className="col-span-2 bg-white/3 rounded-xl p-4 border border-white/5">
                    <p className="text-gray-400 text-xs font-medium mb-3">Nächste Termine</p>
                    {[
                      { time: '09:00', name: 'Maria S.', type: 'Prophylaxe', status: 'Bestätigt' },
                      { time: '09:45', name: 'Klaus M.', type: 'Füllung', status: 'Erinnerung gesendet' },
                      { time: '10:30', name: 'Jana K.', type: 'Kontrolle', status: 'Bestätigt' },
                    ].map((a) => (
                      <div key={a.time} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                        <span className="text-cyan-400 text-xs font-mono w-10">{a.time}</span>
                        <span className="text-white text-xs flex-1">{a.name}</span>
                        <span className="text-gray-500 text-xs hidden sm:block">{a.type}</span>
                        <span className="text-emerald-400 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10">{a.status}</span>
                      </div>
                    ))}
                  </div>

                  {/* Mini chart */}
                  <div className="bg-white/3 rounded-xl p-4 border border-white/5 flex flex-col">
                    <p className="text-gray-400 text-xs font-medium mb-3">Recall-Rate</p>
                    <div className="flex-1 flex items-end gap-1">
                      {[40, 55, 45, 65, 60, 78, 82].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-cyan-500 to-teal-400 opacity-70" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <p className="text-cyan-400 text-lg font-bold mt-2">82 %</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -left-4 top-1/3 hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 shadow-lg">
              <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-emerald-300 text-xs font-medium">DSGVO-konform</span>
            </div>
            <div className="absolute -right-4 top-1/4 hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 shadow-lg">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-cyan-300 text-xs font-medium">KI-powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-1">
                {s.value}
              </p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="funktionen" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
              Funktionen
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Alles, was Ihre Praxis{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                braucht
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Von der Terminbuchung bis zur Abrechnung – DentAI automatisiert die repetitiven Aufgaben,
              die Ihr Team täglich bremsen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group relative rounded-2xl border border-white/5 bg-white/[0.03] p-6 hover:border-cyan-500/30 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="inline-flex p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/10 border border-cyan-500/20 text-cyan-400 mb-4 group-hover:from-cyan-500/30 transition-all">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="so-funktioniert-es" className="py-24 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-medium mb-4">
              So funktioniert es
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              In 3 Schritten zur{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                automatisierten Praxis
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

            {STEPS.map((s) => (
              <div key={s.num} className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-600/20 border border-cyan-500/20 flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/5">
                  <span className="text-4xl font-black bg-gradient-to-br from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    {s.num}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
              Erfolgsgeschichten
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Was Zahnärzte über{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">DentAI</span>{' '}
              sagen
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 flex flex-col gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="preise" className="py-24 bg-gradient-to-b from-transparent via-teal-950/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
              Preise
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Transparent. Fair.{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Skalierbar.
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Alle Pläne inklusive 30 Tage kostenloser Testphase. Monatlich kündbar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl border p-6 flex flex-col gap-6 ${
                  p.highlight
                    ? 'border-cyan-500/40 bg-gradient-to-b from-cyan-950/40 to-teal-950/20 shadow-2xl shadow-cyan-500/10'
                    : 'border-white/5 bg-white/[0.03]'
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-xs font-bold shadow-lg">
                    Beliebteste Wahl
                  </div>
                )}
                <div>
                  <p className="text-gray-400 text-sm mb-1">{p.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{p.price} €</span>
                    <span className="text-gray-500 text-sm">/Monat</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{p.desc}</p>
                </div>

                <ul className="flex flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#kontakt"
                  className={`mt-auto inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    p.highlight
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white shadow-lg shadow-cyan-500/20'
                      : 'border border-white/10 bg-white/5 hover:bg-white/8 text-white'
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Häufige{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Fragen
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openFaq === i ? 'border-cyan-500/30 bg-cyan-950/20' : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-white font-medium">{f.q}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45 text-cyan-400' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-400 text-sm leading-relaxed">{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="kontakt" className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-950/40 via-teal-950/30 to-transparent p-12 text-center overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/10 rounded-full blur-[60px]" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
                Bereit,{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  loszulegen?
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Starten Sie Ihre kostenlose 30-Tage-Testphase. Keine Kreditkarte. Kein Risiko.
                Kündigung jederzeit möglich.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
                <input
                  type="email"
                  placeholder="ihre@praxis.de"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 whitespace-nowrap"
                >
                  Jetzt starten
                </button>
              </form>

              <div className="flex flex-wrap justify-center gap-6 text-gray-500 text-xs">
                {['30 Tage kostenlos', 'Keine Kreditkarte', 'Setup in einem Tag', 'DSGVO-konform'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-500">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6c0 3.5 2 5.5 2 7h8c0-1.5 2-3.5 2-7a6 6 0 00-6-6zm-1 13v1a1 1 0 002 0v-1H9z" />
                  </svg>
                </span>
                <span className="font-bold text-lg">DentAI</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                KI-Automatisierung für moderne Zahnarztpraxen. Made in Germany.
              </p>
            </div>
            {[
              { title: 'Produkt', links: ['Funktionen', 'Preise', 'Integrationen', 'Changelog'] },
              { title: 'Unternehmen', links: ['Über uns', 'Blog', 'Karriere', 'Presse'] },
              { title: 'Rechtliches', links: ['Datenschutz', 'Impressum', 'AGB', 'Cookies'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-white text-sm font-semibold mb-4">{col.title}</p>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">© 2026 DentAI GmbH. Alle Rechte vorbehalten.</p>
            <div className="flex items-center gap-4">
              {['Twitter / X', 'LinkedIn', 'YouTube'].map((s) => (
                <a key={s} href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
