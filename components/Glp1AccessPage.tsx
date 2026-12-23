import Image from 'next/image';
import Link from 'next/link';

const heroPoints = [
  'Lower your costs',
  'Understand denials',
  'Build a stronger appeal',
  'Get coverage alerts',
  'Stay supported daily',
];

const priceRows = [
  { brand: 'Lilly', channel: 'LillyDirect', tone: 'text-[#c8102e]' },
  { brand: 'NovoCare', channel: 'NovoCare', tone: 'text-[#0b5cab]' },
  { brand: 'TrumpRx', channel: 'TrumpRx', tone: 'text-[#1d4ed8]' },
  { brand: 'GoodRx', channel: 'GoodRx', tone: 'text-[#b45309]' },
  { brand: 'Costco', channel: 'Costco', tone: 'text-[#005daa]' },
];

const denialGets = [
  'The reason for the denial (in plain language)',
  'Recommended next steps',
  'Important deadlines to keep in mind',
];

const appealSteps = [
  { label: 'Denial analyzed', done: true },
  { label: 'Draft packet assembled', done: true },
  { label: 'Clinician review and signature', done: false, note: 'Doctor reviews & signs' },
  { label: 'Submission and status tracking', done: false },
];

const appealIncludes = [
  'A personalized appeal packet (draft)',
  'Document checklist',
  'Deadline alerts and reminders',
  'Clinician review and e-signature',
];

const alertIncludes = [
  'Open enrollment reminders',
  'Formulary or coverage changes',
  'Authorization requirement updates',
];

const companionCards = [
  {
    title: 'Daily check-in',
    body: 'Stay consistent with your routine',
  },
  {
    title: 'Progress journal',
    body: 'Track how you’re doing over time',
  },
  {
    title: 'Refill reminders',
    body: 'Keep up with refills and key tasks',
  },
];

const nextChecks = [
  'Tools for the transition off medication',
  'Support for long-term habit and weight maintenance',
  'Help us build what you need most',
];

const mvpFocus = [
  { title: 'Months on therapy', body: 'Treatment continuity' },
  { title: 'Dollars saved', body: 'Verified cost reduction' },
  { title: 'Appeal win rate', body: 'Approved / decided appeals' },
  { title: 'Regain after stopping', body: 'Opt-in longitudinal outcomes' },
];

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.25 7.25a1 1 0 01-1.42 0l-3.25-3.25a1 1 0 111.42-1.42l2.54 2.54 6.54-6.54a1 1 0 011.42 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-[#6d28d9]">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#efe7fb] text-xs">
        {number}
      </span>
      {children}
    </p>
  );
}

export default function Glp1AccessPage() {
  return (
    <div className="bg-white pb-24 text-[#1c1630] lg:pb-0">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7f3fc_0%,#ffffff_78%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-8 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-6 lg:pt-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#5b21b6]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#6d28d9] text-white">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                    <path d="M10 2l1.8 4.6L16.5 8l-4.7 1.4L10 14l-1.8-4.6L3.5 8l4.7-1.4L10 2z" />
                  </svg>
                </span>
                GLP-1 Access and Affordability
              </p>
              <span className="rounded-full bg-[#efe7fb] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9]">
                Product Preview · MVP
              </span>
            </div>

            <p className="mt-5 text-sm font-medium text-[#6d28d9]">
              Medication affordability + insurance support
            </p>
            <h1 className="mt-2 max-w-xl text-[2rem] font-bold leading-[1.12] tracking-tight text-[#1a1330] sm:text-5xl">
              Your treatment shouldn&apos;t stop because of cost or coverage.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c5670] sm:text-lg">
              Compare medication prices, understand insurance denials, prepare appeals, and stay
              informed about coverage changes — all in one place.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#preview"
                className="inline-flex items-center justify-center rounded-full bg-[#6d28d9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5b21b6]"
              >
                Explore the product
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#6d28d9] bg-white px-5 py-2.5 text-sm font-semibold text-[#6d28d9] transition-colors hover:bg-[#f6f1fc]"
              >
                Join waitlist
              </Link>
            </div>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#7a738c]">
              Illustrative product preview — proposed page structure, not a functioning application.
            </p>
          </div>

          <div className="relative lg:min-h-[460px]">
            <div className="relative h-[320px] overflow-hidden rounded-[1.5rem] sm:h-[380px] lg:absolute lg:inset-0 lg:h-auto lg:rounded-none lg:rounded-l-[2.5rem]">
              <Image
                src="/glp1-hero.jpg"
                alt="A person outdoors looking toward the sky"
                fill
                priority
                className="object-cover object-[center_12%] lg:object-[center_20%]"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/10" />
            </div>
            <ul className="mt-3 grid grid-cols-1 gap-2 rounded-2xl border border-[#ece6f5] bg-white p-3 sm:grid-cols-2 lg:absolute lg:bottom-5 lg:right-4 lg:mt-0 lg:block lg:space-y-2 lg:border-0 lg:bg-white/90 lg:shadow-lg lg:backdrop-blur-sm">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium text-[#2a2140]">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="preview" className="scroll-mt-24 px-4 py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel number="01">Compare medication prices</SectionLabel>
            <span className="mt-3 inline-flex rounded-full bg-[#efe7fb] px-2.5 py-1 text-[11px] font-semibold text-[#6d28d9]">
              Primary feature
            </span>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Find your most affordable path to treatment.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5c5670]">
              Compare advertised offers and pharmacy pricing across major channels.
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-[#ece6f5] bg-white p-4 shadow-[0_16px_40px_-28px_rgba(76,29,149,0.45)] sm:p-5">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <h3 className="text-sm font-semibold text-[#1a1330]">Medication price board</h3>
              <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                <label className="sr-only" htmlFor="glp1-medication">
                  Medication
                </label>
                <select
                  id="glp1-medication"
                  defaultValue="Wegovy — Pen"
                  className="w-full rounded-lg border border-[#e4dcf0] bg-[#faf8fd] px-3 py-2 text-sm text-[#3f3654] sm:w-auto sm:py-1.5 sm:text-xs"
                >
                  <option>Wegovy — Pen</option>
                </select>
                <label className="sr-only" htmlFor="glp1-channel">
                  Pricing channel
                </label>
                <select
                  id="glp1-channel"
                  defaultValue="All pricing channels"
                  className="w-full rounded-lg border border-[#e4dcf0] bg-[#faf8fd] px-3 py-2 text-sm text-[#3f3654] sm:w-auto sm:py-1.5 sm:text-xs"
                >
                  <option>All pricing channels</option>
                </select>
              </div>
            </div>
            <ul className="space-y-3 md:hidden">
              {priceRows.map((row) => (
                <li key={row.channel} className="rounded-xl border border-[#f0ebf6] px-3 py-3">
                  <p className={`font-semibold ${row.tone}`}>{row.brand}</p>
                  <p className="text-xs text-[#6b6480]">{row.channel}</p>
                  <p className="mt-2 text-sm text-[#5c5670]">Eligibility, dose and offer terms apply</p>
                  <button
                    type="button"
                    className="mt-3 text-sm font-semibold text-[#6d28d9]"
                    aria-label={`Check price at ${row.channel}, preview only`}
                  >
                    Check price
                  </button>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-[#8a829c]">
                  <tr>
                    <th className="pb-2 font-medium">Channel</th>
                    <th className="pb-2 font-medium">Offer terms</th>
                    <th className="pb-2 text-right font-medium">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.channel} className="border-t border-[#f0ebf6]">
                      <td className="py-3">
                        <span className={`block font-semibold ${row.tone}`}>{row.brand}</span>
                        <span className="text-xs text-[#6b6480]">{row.channel}</span>
                      </td>
                      <td className="py-3 text-[#5c5670]">Eligibility, dose and offer terms apply</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          className="text-sm font-semibold text-[#6d28d9]"
                          aria-label={`Check price at ${row.channel}, preview only`}
                        >
                          Check price
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#7a738c]">
              Production pricing should be sourced, date-stamped and labeled by eligibility. Not every
              channel sells every medication directly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#faf7fd] px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.9fr_1fr_0.8fr]">
          <div>
            <SectionLabel number="02">Understand your denial</SectionLabel>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Denied coverage? Know what it means.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5c5670]">
              Upload your insurance denial letter or plan document. Get a plain-language explanation
              of the stated reason, the next steps to check, and key deadlines.
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-[#c4b5e0] bg-white px-6 py-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#efe7fb] text-[#6d28d9]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M7 16a4 4 0 01-.88-7.9A5 5 0 0115.9 6H16a5 5 0 011 9.9M12 12v7m0-7l-2.5 2.5M12 12l2.5 2.5"
                />
              </svg>
            </div>
            <p className="font-semibold text-[#1a1330]">Secure document upload</p>
            <p className="mt-1 text-sm text-[#6b6480]">PDF • Insurance denial letter • Plan document</p>
            <button
              type="button"
              className="mt-4 rounded-full border border-[#6d28d9] px-4 py-2 text-sm font-semibold text-[#6d28d9]"
            >
              Choose File
            </button>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-[#1a1330]">You&apos;ll get:</h3>
            <ul className="mt-3 space-y-2.5">
              {denialGets.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#3f3654]">
                  <span className="mt-0.5 text-[#16a34a]">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.9fr_1fr_0.85fr]">
          <div>
            <SectionLabel number="03">Prepare an appeal</SectionLabel>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Turn the next step into an action plan.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5c5670]">
              Generate a draft appeal packet, identify missing documentation, track deadlines, and
              share it with your clinician for review and signature.
            </p>
          </div>

          <div className="rounded-2xl border border-[#ece6f5] bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-semibold text-[#1a1330]">Appeal progress</h3>
              <span className="rounded-full bg-[#efe7fb] px-2 py-0.5 text-[11px] font-semibold text-[#6d28d9]">
                Example
              </span>
            </div>
            <ol className="space-y-3">
              {appealSteps.map((step) => (
                <li key={step.label} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#3f3654]">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                      step.done ? 'bg-[#16a34a] text-white' : 'border border-[#c4b5e0] bg-white'
                    }`}
                  >
                    {step.done ? <CheckIcon className="h-3.5 w-3.5" /> : null}
                  </span>
                  <span className="min-w-0 flex-1">{step.label}</span>
                  {step.note ? (
                    <span className="rounded-full bg-[#efe7fb] px-2 py-0.5 text-[11px] font-medium text-[#6d28d9]">
                      {step.note}
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-[#faf7fd] p-5">
            <h3 className="font-semibold text-[#1a1330]">Includes:</h3>
            <ul className="mt-3 space-y-2.5">
              {appealIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#3f3654]">
                  <span className="mt-0.5 text-[#16a34a]">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#faf7fd] px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.95fr_1.05fr_0.8fr]">
          <div>
            <SectionLabel number="04">Stay ahead of coverage changes</SectionLabel>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Don&apos;t let an insurance change surprise you.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5c5670]">
              Get timely reminders to review plan coverage, formularies, authorization requirements,
              and open-enrollment decisions.
            </p>
          </div>

          <div className="rounded-2xl border border-[#ece6f5] bg-white p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <span className="mt-0.5 text-[#d97706]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 11-6 0"
                  />
                </svg>
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-[#1a1330]">Coverage Alert</h3>
                  <span className="rounded-full bg-[#efe7fb] px-2 py-0.5 text-[11px] font-semibold text-[#6d28d9]">
                    Example
                  </span>
                  <span className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#f3eefe] px-2 py-1 text-xs font-semibold text-[#6d28d9] sm:hidden">
                    Nov
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5670]">
                  Open enrollment is coming in November. Review your plan for any changes to GLP-1
                  coverage, formulary status, or prior authorization requirements.
                </p>
              </div>
              <span className="hidden w-fit items-center gap-1 rounded-lg bg-[#f3eefe] px-2 py-1 text-xs font-semibold text-[#6d28d9] sm:ml-auto sm:inline-flex">
                Nov
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <h3 className="font-semibold text-[#1a1330]">Alerts can include:</h3>
            <ul className="mt-3 space-y-2.5">
              {alertIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#3f3654]">
                  <span className="mt-0.5 text-[#16a34a]">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f4eefb] px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[#6d28d9]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#6d28d9]">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
              </span>
              Your free daily companion
            </p>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Support for the days between refills.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5c5670]">
              A simple daily check-in to track your routine, record personal progress, and keep your
              treatment-related tasks organized.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {companionCards.map((card) => (
              <article key={card.title} className="rounded-2xl bg-white px-4 py-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#efe7fb] text-[#6d28d9]">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-[#1a1330]">{card.title}</h3>
                <p className="mt-1 text-sm text-[#5c5670]">{card.body}</p>
              </article>
            ))}
            <p className="text-xs font-semibold text-[#15803d] sm:col-span-3 sm:text-right">
              Free with the MVP
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1fr_auto_0.8fr]">
          <div>
            <p className="text-sm font-semibold text-[#6d28d9]">Looking beyond GLP-1 treatment?</p>
            <h2 className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1330] sm:text-3xl">
              Help shape what&apos;s next.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5c5670]">
              Join the interest list for future post-treatment support tools focused on maintaining
              healthy routines and tracking progress after stopping medication.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#6d28d9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5b21b6] sm:w-auto"
          >
            Join the interest list
          </Link>
          <ul className="space-y-2">
            {nextChecks.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#3f3654]">
                <span className="mt-0.5 text-[#16a34a]">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-4 max-w-6xl text-xs text-[#7a738c]">
          No treatment recommendations or discontinuation advice.
        </p>
      </section>

      <section className="border-t border-[#efeaf6] px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold text-[#6d28d9]">MVP focus (measured over time)</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mvpFocus.map((item) => (
              <div key={item.title} className="rounded-xl bg-[#faf7fd] px-4 py-4">
                <p className="font-semibold text-[#1a1330]">{item.title}</p>
                <p className="mt-1 text-sm text-[#5c5670]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4fb] px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
          <p className="flex items-start gap-2 text-sm font-semibold text-[#1a1330] sm:shrink-0 sm:items-center">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
              <CheckIcon className="h-3.5 w-3.5" />
            </span>
            Built with privacy and clinician oversight
          </p>
          <p className="text-sm leading-relaxed text-[#5c5670]">
            No medication dosing advice or dose calculators. No health data used for advertising.
            Appeal documents are drafts until reviewed and approved by the appropriate clinician.
          </p>
        </div>
      </section>
    </div>
  );
}
