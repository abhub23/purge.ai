import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Footer from '@/components/main/Footer';
import { TermsContents } from '@/components/main/TermsContents';

const sections = [
  {
    id: 'acceptance',
    number: '01',
    label: 'Acceptance',
    points: [
      'By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.',
      'The use of this website is subject to the following terms of use which you acknowledge and accept by browsing this site.',
    ],
  },
  {
    id: 'content-usage',
    number: '02',
    label: 'Content & Usage',
    points: [
      'The content of the pages of this website is for your general information and use only. It is subject to change without notice.',
      'This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics.',
      'Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.',
    ],
  },
  {
    id: 'liability',
    number: '03',
    label: 'Liability & Warranties',
    points: [
      'Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website.',
      'Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable.',
      'The service is provided without any warranties, express or implied. We are not responsible for any damages, including data loss, service interruptions, or inaccurate results arising from your use of the service.',
    ],
  },
  {
    id: 'third-party-links',
    number: '04',
    label: 'Third-Party Links',
    points: [
      'From time to time this website may also include links to other websites. These links are provided for your convenience to provide further information.',
    ],
  },
  {
    id: 'availability',
    number: '05',
    label: 'Availability & Changes',
    points: [
      'We aim to maintain a 99.9% uptime but do not guarantee uninterrupted or error-free service. We may perform maintenance or experience outages that affect availability. Additionally, we reserve the right to modify, remove, or discontinue features or services at any time, with or without notice.',
    ],
  },
];

const supportLink =
  'https://mail.google.com/mail/?view=cm&to=abdullahmukri25@gmail.com&su=PurgeAI%20Support%20Team';

const contents = sections.map(({ id, number, label }) => ({ id, number, label }));

export default function Terms() {
  return (
    <div className='bg-background min-h-screen'>
      <header className='border-border/60 border-b'>
        <div className='mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6'>
          <Link href='/' className='inline-flex items-center gap-2 text-sm font-semibold'>
            <span className='bg-foreground size-2 rounded-full' aria-hidden='true' />
            PurgeAI
          </Link>
          <Link
            href='/'
            className='text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-[13px] transition-colors'
          >
            <ArrowLeft className='size-3.5' strokeWidth={1.75} />
            Back to home
          </Link>
        </div>
      </header>

      <main className='mx-auto max-w-5xl px-4 sm:px-6'>
        <div className='border-border/60 border-b py-12 sm:py-16'>
          <p className='text-muted-foreground font-mono text-[10px] tracking-[0.22em] uppercase'>
            <span className='text-foreground/30'>//</span> Legal
          </p>
          <div className='mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
            <h1 className='text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
              Terms &amp; Conditions
            </h1>
            <p className='text-muted-foreground max-w-sm text-sm leading-relaxed sm:pb-1 sm:text-right'>
              The rules for using PurgeAI, kept short and readable.
            </p>
          </div>
        </div>

        <div className='grid gap-10 py-10 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16 lg:py-14'>
          <aside className='hidden lg:block'>
            <div className='sticky top-24'>
              <p className='text-muted-foreground/50 font-mono text-[10px] tracking-[0.18em] uppercase'>
                On this page
              </p>
              <div className='mt-3'>
                <TermsContents items={contents} />
              </div>
            </div>
          </aside>

          <div className='min-w-0'>
            <details className='border-border/60 bg-card mb-8 rounded-xl border px-4 py-3 lg:hidden'>
              <summary className='cursor-pointer text-sm font-medium'>On this page</summary>
              <div className='mt-3'>
                <TermsContents items={contents} />
              </div>
            </details>

            <div className='border-border/70 bg-muted/25 rounded-xl border p-5 sm:p-6'>
              <div className='flex items-center gap-2'>
                <span className='bg-foreground size-1.5 rounded-full' aria-hidden='true' />
                <span className='text-muted-foreground font-mono text-[10px] tracking-[0.18em] uppercase'>
                  The short version
                </span>
              </div>
              <p className='mt-3 text-[15px] leading-relaxed'>
                Don&apos;t abuse the service. Uptime isn&apos;t guaranteed. Third-party links are on
                you.
              </p>
            </div>

            <div className='divide-border/60 mt-10 divide-y'>
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className='scroll-mt-24 py-8 first:pt-0 last:pb-0'
                >
                  <div className='flex gap-4 sm:gap-6'>
                    <span className='text-muted-foreground/40 mt-1 w-5 shrink-0 font-mono text-[10px] tabular-nums'>
                      {section.number}
                    </span>
                    <div className='min-w-0'>
                      <h2
                        id={`${section.id}-heading`}
                        className='text-[17px] font-semibold tracking-tight sm:text-lg'
                      >
                        {section.label}
                      </h2>
                      <ul className='mt-3 space-y-3'>
                        {section.points.map((point) => (
                          <li
                            key={point}
                            className='text-muted-foreground flex gap-3 text-[15px] leading-7'
                          >
                            <span
                              className='bg-border mt-[11px] size-1 shrink-0 rounded-full'
                              aria-hidden='true'
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <div className='border-border/70 bg-card mt-12 flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <h2 className='text-[15px] font-semibold tracking-tight'>Still have questions?</h2>
                <p className='text-muted-foreground mt-1 text-sm'>
                  If anything here feels unclear, reach out.
                </p>
              </div>
              <a
                href={supportLink}
                target='_blank'
                rel='noreferrer'
                className='border-border/80 hover:bg-muted inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-colors'
              >
                Contact support
                <ArrowUpRight className='size-3.5' strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
