export default function FeatureCard({ title, description, badge }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-mango-400/60 hover:bg-white/10">
      <p className="mb-4 inline-flex rounded-full border border-mango-300/60 bg-mango-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mango-300">
        {badge}
      </p>
      <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </article>
  );
}
