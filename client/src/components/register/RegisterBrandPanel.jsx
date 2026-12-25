// Purpose: Renders the desktop brand panel on the registration page.
import { Droplets } from 'lucide-react';

export default function RegisterBrandPanel() {
  return (
    <div className="hidden flex-col justify-between bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] p-8 text-white lg:flex">
      <div className="inline-flex items-center gap-2.5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur-sm">
          <Droplets className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xl font-extrabold tracking-tight">JalSetu</span>
      </div>

      <div className="space-y-3">
        <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          UN SDG 6 • Clean Water &amp; Sanitation
        </p>
        <h2 className="text-2xl font-extrabold leading-snug">
          Every report brings clean water closer to your community.
        </h2>
        <p className="text-sm leading-relaxed text-white/85">
          Create your citizen account to log locality water issues, monitor
          resolution progress, and view city-wide analytics.
        </p>
      </div>

      <p className="text-xs text-white/75">Community Water Monitoring Platform</p>
    </div>
  );
}
