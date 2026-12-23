import Link from 'next/link';
import { contactHref } from '@/lib/whatWeDoInterests';

type RequestDemoSectionProps = {
  interest?: string;
};

export default function RequestDemoSection({ interest }: RequestDemoSectionProps) {
  const href = contactHref(interest);

  return (
    <section className="bg-[#143832] px-4 py-16 sm:px-6 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c8d8e4]">
            Request a demo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {interest ? `See ${interest} in action.` : 'See how Niftek can work for you.'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Tell us which product or service you want to review. We will follow up to schedule a
            walkthrough and answer your questions.
          </p>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center rounded-full bg-[#52ab98] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c8d8e4] hover:text-[#143832]"
        >
          Request Demo
        </Link>
      </div>
    </section>
  );
}
