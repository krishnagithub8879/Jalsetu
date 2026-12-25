// Renders the JalSetu landing-page brand link.
import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';

export default function LandingBrand({ onClose, focusRing }) {
  return (
    <div className="flex items-center md:justify-self-start">
      <Link
        to="/"
        onClick={onClose}
        className={`inline-flex items-center gap-2.5 rounded-xl ${focusRing}`}
      >
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-white shadow-sm"
          aria-hidden="true"
        >
          <Droplets className="h-5 w-5" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-lg font-extrabold tracking-tight text-[#123B65]">
            JalSetu
          </span>
          <span className="hidden text-[11px] font-medium tracking-wider text-[#168AAD] sm:block">
            SDG 6 WATCH
          </span>
        </span>
      </Link>
    </div>
  );
}
