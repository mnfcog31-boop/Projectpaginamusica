import FeatureCard from './components/FeatureCard';

const features = [
  {
    badge: 'Core',
    title: 'Grabación inmersiva',
    description:
      'Captura desde micrófono con visualización de forma de onda en tiempo real para una experiencia clara y profesional.',
  },
  {
    badge: 'AI Music',
    title: 'Audio a partitura',
    description:
      'Pipeline de transcripción pensado para convertir melodías silbadas, cantadas o tocadas en notas listas para editar.',
  },
  {
    badge: 'Playback',
    title: 'Partitura viva',
    description:
      'La reproducción resalta el progreso de cada compás mientras suena, facilitando práctica y revisión instantánea.',
  },
  {
    badge: 'Pro',
    title: 'Exportación y control',
    description:
      'Modo Pro con edición avanzada, transposición automática y exportación a PDF/MIDI para flujo creativo completo.',
  },
];

const steps = [
  'Frontend premium React + Tailwind (este paso).',
  'Grabación y forma de onda en tiempo real.',
  'Transcripción inicial a MIDI.',
  'Render de partitura con seguimiento visual.',
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 -z-0 bg-grain" aria-hidden />
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-content-center rounded-xl bg-gradient-to-br from-mango-300 to-mango-500 font-black text-slate-950 shadow-glow">
              M
            </div>
            <span className="text-lg font-semibold tracking-wide">MangoMusic</span>
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Funcionalidades
            </a>
            <a href="#roadmap" className="transition hover:text-white">
              Roadmap
            </a>
            <a href="#terms" className="transition hover:text-white">
              Términos
            </a>
          </nav>
          <button className="rounded-xl border border-mango-300/60 bg-mango-400/20 px-4 py-2 text-sm font-semibold text-mango-50 transition hover:bg-mango-400/30">
            Join Beta
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-16">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
              Compose at the speed of inspiration
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Convierte una melodía en
              <span className="bg-gradient-to-r from-mango-300 via-mango-400 to-fuchsia-300 bg-clip-text text-transparent">
                {' '}
                partitura profesional
              </span>
              .
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              MangoMusic transforma ideas musicales en segundos y prepara una experiencia elegante para grabar, visualizar,
              editar y reproducir con seguimiento sincronizado de compases.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-xl bg-mango-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-mango-300">
                Comenzar ahora
              </button>
              <button className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/40">
                Ver demo visual
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.15em] text-slate-300">Preview del flujo</p>
            <div className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="mt-0.5 grid h-7 w-7 place-content-center rounded-full bg-mango-400 text-xs font-bold text-slate-950">
                    {index + 1}
                  </div>
                  <p className="text-sm text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="mt-20">
          <h2 className="text-3xl font-bold">Base visual del producto</h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            Esta primera entrega establece una interfaz moderna, responsiva y lista para integrar audio, transcripción y partitura.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section id="terms" className="mt-20 rounded-3xl border border-amber-200/20 bg-amber-100/5 p-8">
          <h2 className="text-2xl font-semibold text-amber-100">Términos clave para una transcripción precisa</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-amber-50/90">
            <li>Grabar con el menor ruido ambiental posible.</li>
            <li>Usar una sola fuente melódica a la vez (voz o instrumento).</li>
            <li>Preferir melodía silbada/cantada clara para mejores resultados iniciales.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
