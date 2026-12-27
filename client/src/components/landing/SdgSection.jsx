// Purpose: Explains how JalSetu supports UN Sustainable Development Goal 6.
/**
 * Two-column editorial statement explaining how JalSetu aligns with UN SDG 6.
 * Contains no invented statistics.
 */
export default function SdgSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2 md:items-center md:gap-10">
        {/* Left: Eyebrow and heading */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#168AAD]">
            ALIGNED WITH UN SDG 6
          </p>
          <h2 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-[#123B65] sm:text-5xl">
            Clean water and sanitation for all.
          </h2>
        </div>

        {/* Right: Concise explanation without invented numbers */}
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          JalSetu supports United Nations Sustainable Development Goal 6 by
          giving residents a clear, structured way to document water quality
          concerns, distribution leaks, and supply disruptions. By keeping each
          report visible from initial filing through municipal review to
          resolution, communities and local authorities share one transparent
          record of action.
        </p>
      </div>
    </section>
  );
}
