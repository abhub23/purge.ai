import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  GitPullRequest,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FadeIn } from '@/components/micro-interactions/FadeIn';
import Footer from '@/components/main/Footer';
import Navbar from '@/components/main/Navbar';
import { PebbleButton } from '@/components/ui/pebble-button';

const principles = [
  {
    icon: Code2,
    title: 'Context over guesswork',
    description:
      'A useful review looks beyond changed lines. PurgeAI considers how a change fits into the surrounding code.',
  },
  {
    icon: ShieldCheck,
    title: 'Signal over noise',
    description:
      'Call out meaningful risks with clear reasoning, so teams can focus on what could actually affect a release.',
  },
  {
    icon: MessageSquareText,
    title: 'Feedback that moves work',
    description:
      'Turn review comments into concrete next steps and spend less time figuring out what to do next.',
  },
];

const workflow = [
  {
    number: '01',
    title: 'Understand the change',
    description: 'Read the pull request with its surrounding code in view.',
  },
  {
    number: '02',
    title: 'Surface what matters',
    description: 'Explain actionable issues and why they deserve attention.',
  },
  {
    number: '03',
    title: 'Keep the work moving',
    description: 'Give developers a clearer path from review to resolution.',
  },
];

export default function About() {
  return (
    <main className='bg-background text-foreground'>
      <Navbar />

      <section className='relative isolate overflow-hidden'>
        <div className='mx-auto grid max-w-7xl items-center gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-10 lg:pt-24 lg:pb-28'>
          <FadeIn className='max-w-2xl'>
            <p className='inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-700/5 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-emerald-800 uppercase dark:border-emerald-400/20 dark:bg-emerald-400/5 dark:text-emerald-300 sm:text-xs'>
              <span className='size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400' />
              About PurgeAI
            </p>

            <h1 className='mt-6 text-balance text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl lg:text-6xl'>
              Make code review the start of shipping.
            </h1>

            <p className='text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg'>
              Pull requests bring important work together. PurgeAI helps teams review changes with
              more context, clearer feedback, and less time stuck in the queue.
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-4'>
              <PebbleButton
                asChild
                variant='emerald'
                className='h-11 min-h-0 gap-2 px-5 text-sm sm:text-base'
              >
                <Link href='/login'>
                  Get started
                  <ArrowRight aria-hidden='true' className='size-4' />
                </Link>
              </PebbleButton>
              <Link
                href='/#features'
                className='text-foreground/80 hover:text-foreground inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors'
              >
                Explore the workflow
                <ChevronRight aria-hidden='true' className='size-4' />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className='relative mx-auto w-full max-w-xl lg:ml-auto'>
            <div className='border-border/70 bg-card/90 overflow-hidden rounded-3xl border shadow-[0_24px_80px_-32px_rgba(0,0,0,0.28)] backdrop-blur'>
              <div className='border-border/70 flex items-center justify-between border-b px-4 py-3.5 sm:px-5'>
                <div className='flex min-w-0 items-center gap-3'>
                  <span className='grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                    <GitPullRequest aria-hidden='true' className='size-4.5' />
                  </span>
                  <div className='min-w-0'>
                    <p className='text-muted-foreground font-mono text-[9px] tracking-[0.14em] uppercase'>
                      Pull request
                    </p>
                    <p className='truncate text-xs font-medium sm:text-sm'>
                      acme / storefront <span className='text-muted-foreground'>#248</span>
                    </p>
                  </div>
                </div>
                <span className='rounded-full border border-emerald-600/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] tracking-wider text-emerald-700 uppercase dark:text-emerald-300'>
                  Open
                </span>
              </div>

              <div className='p-4 sm:p-5'>
                <h2 className='text-base font-semibold tracking-tight sm:text-lg'>
                  Enforce workspace ownership checks
                </h2>
                <p className='text-muted-foreground mt-1.5 text-xs sm:text-sm'>
                  Changes across 5 files · updated a moment ago
                </p>

                <div className='border-border/70 bg-background/70 mt-5 rounded-2xl border p-4 sm:p-5'>
                  <div className='flex items-center justify-between gap-3'>
                    <div className='flex items-center gap-2'>
                      <Sparkles
                        aria-hidden='true'
                        className='size-4 text-emerald-600 dark:text-emerald-400'
                      />
                      <span className='text-xs font-semibold tracking-wide'>PurgeAI review</span>
                    </div>
                    <span className='text-muted-foreground font-mono text-[9px] tracking-wider uppercase'>
                      In context
                    </span>
                  </div>

                  <div className='mt-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-3.5'>
                    <div className='flex items-start gap-3'>
                      <ShieldCheck className='mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400' />
                      <div>
                        <div className='flex flex-wrap items-center gap-2'>
                          <p className='text-xs font-semibold'>Verify ownership before deletion</p>
                          <span className='rounded-full bg-amber-500/10 px-1.5 py-0.5 font-mono text-[8px] tracking-wide text-amber-700 uppercase dark:text-amber-300'>
                            Important
                          </span>
                        </div>
                        <p className='text-muted-foreground mt-1.5 text-[11px] leading-relaxed sm:text-xs'>
                          The workspace is found, but the current user’s access should be checked
                          before removing it.
                        </p>
                        <p className='text-muted-foreground/80 mt-2 font-mono text-[9px]'>
                          src/api/workspaces.ts:118
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className='mt-4 flex flex-wrap gap-2'>
                    <span className='text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-border/70 px-2.5 py-1 font-mono text-[9px]'>
                      <Code2 aria-hidden='true' className='size-3.5 text-sky-600 dark:text-sky-400' />
                      Full-diff context
                    </span>
                    <span className='text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-border/70 px-2.5 py-1 font-mono text-[9px]'>
                      <Check
                        aria-hidden='true'
                        className='size-3.5 text-emerald-600 dark:text-emerald-400'
                      />
                      Clear next step
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className='text-muted-foreground mt-3 text-center font-mono text-[9px] tracking-wide uppercase'>
              A clearer signal in every review
            </p>
          </FadeIn>
        </div>
      </section>

      <section className='border-border/60 border-y bg-muted/25'>
        <div className='mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10'>
          <FadeIn className='max-w-2xl'>
            <p className='text-muted-foreground font-mono text-[10px] tracking-[0.16em] uppercase sm:text-xs'>
              01 / What we believe
            </p>
            <h2 className='mt-3 text-balance text-3xl leading-tight font-medium tracking-tight sm:text-4xl'>
              Good reviews don’t just find issues. They help teams move forward.
            </h2>
          </FadeIn>

          <div className='mt-10 grid gap-4 md:grid-cols-3'>
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <FadeIn key={principle.title} delay={0.08 + index * 0.06}>
                  <article className='border-border/70 bg-card h-full rounded-2xl border p-5 sm:p-6'>
                    <Icon
                      aria-hidden='true'
                      className='size-5 text-emerald-700 dark:text-emerald-400'
                    />
                    <h3 className='mt-5 text-base font-semibold tracking-tight'>
                      {principle.title}
                    </h3>
                    <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
                      {principle.description}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className='mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10 lg:py-24'>
        <FadeIn className='max-w-xl'>
          <p className='text-muted-foreground font-mono text-[10px] tracking-[0.16em] uppercase sm:text-xs'>
            02 / Why PurgeAI
          </p>
          <h2 className='mt-3 text-balance text-3xl leading-tight font-medium tracking-tight sm:text-4xl'>
            Less waiting between writing code and knowing what to do next.
          </h2>
          <p className='text-muted-foreground mt-5 text-sm leading-relaxed sm:text-base'>
            The pull request is where ideas meet the details of a codebase. But review can easily
            become a bottleneck: context gets lost, useful feedback arrives late, and developers
            have to translate vague comments into fixes.
          </p>
          <p className='text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base'>
            PurgeAI is built to make that loop feel more focused. It brings code understanding and
            actionable review into the workflow teams already use, helping people spend more energy
            building and less time waiting.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className='border-border/70 bg-card rounded-3xl border p-5 sm:p-7'>
            <div className='flex items-center justify-between gap-3'>
              <div>
                <p className='text-muted-foreground font-mono text-[9px] tracking-[0.16em] uppercase'>
                  The review loop
                </p>
                <h3 className='mt-1 text-lg font-semibold tracking-tight'>
                  From changed code to clear next steps
                </h3>
              </div>
              <div className='hidden size-10 shrink-0 place-items-center rounded-full border border-emerald-600/20 text-emerald-700 sm:grid dark:text-emerald-400'>
                <GitPullRequest aria-hidden='true' className='size-4.5' />
              </div>
            </div>

            <ol className='mt-6 space-y-0'>
              {workflow.map((step, index) => (
                <li
                  key={step.number}
                  className={`flex gap-4 py-4 ${index < workflow.length - 1 ? 'border-border/60 border-b' : ''}`}
                >
                  <span className='text-muted-foreground w-8 shrink-0 pt-0.5 font-mono text-[10px]'>
                    {step.number}
                  </span>
                  <div>
                    <h4 className='text-sm font-semibold'>{step.title}</h4>
                    <p className='text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm'>
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </section>

      <section className='px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24'>
        <div className='relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#141413] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14'>
          <div className='relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between'>
            <div className='max-w-2xl'>
              <p className='font-mono text-[10px] tracking-[0.16em] text-emerald-300 uppercase sm:text-xs'>
                Ready when you are
              </p>
              <h2 className='mt-3 text-balance text-3xl leading-tight font-medium tracking-tight sm:text-4xl'>
                Give your next pull request a better first review.
              </h2>
              <p className='mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base'>
                Bring PurgeAI into your GitHub workflow and keep good work moving.
              </p>
            </div>
            <PebbleButton
              asChild
              variant='emerald'
              className='h-11 min-h-0 shrink-0 gap-2 self-start px-5 text-sm md:self-auto'
            >
              <Link href='/login'>
                Start for free
                <ArrowRight aria-hidden='true' className='size-4' />
              </Link>
            </PebbleButton>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
