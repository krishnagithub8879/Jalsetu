// Purpose: Explains the real three-step JalSetu reporting workflow.
import { CheckCircle2, FilePlus2, SearchCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

const STEPS = [
  {
    number: '01',
    title: 'Report the issue',
    description: 'Tell us what is happening and where your water service needs attention.',
    Icon: FilePlus2,
    iconClass: 'bg-red-50 text-red-600',
  },
  {
    number: '02',
    title: 'Teams review it',
    description: 'Your report stays visible while municipal teams inspect and update progress.',
    Icon: SearchCheck,
    iconClass: 'bg-amber-50 text-amber-700',
  },
  {
    number: '03',
    title: 'Track resolution',
    description: 'Follow the public status until the issue is resolved for your community.',
    Icon: CheckCircle2,
    iconClass: 'bg-[#48B8A0]/20 text-[#123B65]',
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20" aria-label="How JalSetu works">
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#168AAD]">
            HOW JALSETU WORKS
          </p>
          <h2 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-[#123B65] sm:text-5xl">
            From first signal to
            <span className="block text-[#168AAD]">visible resolution.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            One clear record keeps citizens informed and gives water teams a shared
            view of the work still to be done.
          </p>
        </div>

        <Button asChild size="lg" className="self-start shadow-sm hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 md:self-auto">
          <Link to="/new">Start reporting</Link>
        </Button>
      </div>

      <div className="relative grid gap-5 md:grid-cols-3 md:gap-6">
        <div className="pointer-events-none absolute left-[16%] right-[16%] top-24 hidden h-px bg-gradient-to-r from-[#168AAD]/20 via-[#48B8A0]/70 to-[#168AAD]/20 md:block" aria-hidden="true" />
        {STEPS.map(({ number, title, description, Icon, iconClass }) => (
          <Card
            key={number}
            className="relative z-10 min-h-[270px] border-slate-200/80 p-6 transition duration-200 hover:-translate-y-1 hover:border-[#168AAD]/40 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-6xl font-black leading-none tracking-[-0.08em] text-[#168AAD]/60">
                {number}
              </span>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${iconClass}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>
            <h3 className="mt-10 text-xl font-extrabold tracking-tight text-[#123B65]">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {description}
            </p>
          </Card>
        ))}
      </div>

    </section>
  );
}
