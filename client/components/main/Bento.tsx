import { Check, GitMerge } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from 'cn';

const findings = [
  { label: 'Blocking', count: 1, dot: 'bg-rose-500', bar: 'bg-rose-500/75' },
  { label: 'Worth fixing', count: 1, dot: 'bg-amber-500', bar: 'bg-amber-500/75' },
  { label: 'Nits', count: 1, dot: 'bg-sky-500', bar: 'bg-sky-500/75' },
] as const;

const mergeChecks = ['Unit tests', 'Type check', 'Security scan', 'Preview build'];

const reasoningSignals = [
  { label: 'Lines in context', value: '142', dot: 'bg-rose-500' },
  { label: 'Call sites traced', value: '9', dot: 'bg-amber-500' },
  { label: 'Related tests matched', value: '4', dot: 'bg-sky-500' },
] as const;

type BentoCardProps = {
  className?: string;
  children: ReactNode;
};

const BentoCard = ({ className, children }: BentoCardProps) => (
  <article
    className={cn(
      'border-border/70 bg-card relative flex min-h-[17rem] flex-col overflow-hidden rounded-2xl border p-6 shadow-xs sm:p-7',
      className
    )}
  >
    <div className='relative flex min-h-0 flex-1 flex-col'>{children}</div>
  </article>
);

const StepHeader = ({ label }: { label: string }) => (
  <span className='text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase'>
    {label}
  </span>
);

const StepTitle = ({ children }: { children: ReactNode }) => (
  <h3 className='mt-7 text-2xl leading-tight font-semibold tracking-tight'>{children}</h3>
);

const StepCopy = ({ children }: { children: ReactNode }) => (
  <p className='text-muted-foreground mt-2.5 max-w-md text-sm leading-relaxed'>{children}</p>
);

const ReasoningTrace = () => (
  <div className='mt-6'>
    <p className='text-muted-foreground/60 font-mono text-[10px] tracking-[0.18em] uppercase'>
      Reasoning trace
    </p>
    <ul className='mt-2'>
      {reasoningSignals.map((signal) => (
        <li
          key={signal.label}
          className='border-border/60 flex items-center justify-between gap-4 border-b py-2.5 last:border-0'
        >
          <span className='text-foreground/75 flex items-center gap-2 text-[12.5px]'>
            <span className={cn('size-1.5 rounded-full', signal.dot)} aria-hidden='true' />
            {signal.label}
          </span>
          <span className='text-muted-foreground/60 font-mono text-[10px] tracking-[0.12em] tabular-nums'>
            {signal.value}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const ReviewSignal = () => (
  <div>
    <div className='flex items-center justify-between gap-4'>
      <span className='text-muted-foreground/60 font-mono text-[10px] tracking-[0.18em] uppercase'>
        Before merge
      </span>
      <span className='text-[12.5px] font-medium'>3 findings</span>
    </div>
    <div className='mt-3 flex h-1.5 gap-1'>
      {findings.map((finding) => (
        <span
          key={finding.label}
          className={cn('flex-1 rounded-full', finding.bar)}
          aria-hidden='true'
        />
      ))}
    </div>
    <div className='mt-4 flex flex-wrap items-center gap-x-5 gap-y-2'>
      {findings.map((finding) => (
        <span
          key={finding.label}
          className='text-muted-foreground flex items-center gap-1.5 text-[11.5px]'
        >
          <span className={cn('size-1.5 rounded-full', finding.dot)} aria-hidden='true' />
          {finding.label}
          <span className='text-muted-foreground/50 font-mono text-[10px]'>{finding.count}</span>
        </span>
      ))}
    </div>
  </div>
);

const orbitRings = [
  { rx: 46, ry: 39, count: 6, duration: 60, phase: 0.04 },
  { rx: 32, ry: 26, count: 4, duration: 40, phase: 0.18 },
  { rx: 18, ry: 14, count: 2, duration: 26, phase: 0.32 },
] as const;

const accentByDot: Record<number, string> = {
  1: 'bg-rose-500',
  7: 'bg-amber-500',
  10: 'bg-sky-500',
};

const orbitDots = orbitRings.flatMap((ring) =>
  Array.from({ length: ring.count }, (_, index) => ({
    rx: ring.rx,
    ry: ring.ry,
    duration: ring.duration,
    delay: -((index / ring.count + ring.phase) * ring.duration),
  }))
);

const contextLegend = [
  { label: 'callers', dot: 'bg-rose-500' },
  { label: 'history', dot: 'bg-amber-500' },
  { label: 'tests', dot: 'bg-sky-500' },
] as const;

const ContextMap = () => (
  <div>
    <div aria-hidden='true' className='relative mx-auto h-56 w-full max-w-xl'>
      <div className='border-foreground/15 absolute top-1/2 left-1/2 h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed' />
      <div className='border-foreground/20 absolute top-1/2 left-1/2 h-[52%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border' />
      <div className='border-foreground/25 absolute top-1/2 left-1/2 h-[28%] w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border' />

      {orbitDots.map((dot, index) => {
        const accent = accentByDot[index] ?? null;

        return (
          <span
            key={index}
            className={cn(
              'orbit-dot absolute top-0 left-0 rounded-full',
              accent ?? 'bg-foreground/40',
              accent ? 'size-2' : 'size-1.5'
            )}
            style={{
              offsetPath: `ellipse(${dot.rx}% ${dot.ry}% at 50% 50%)`,
              animationDuration: `${dot.duration}s`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        );
      })}

      <span className='bg-foreground absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full' />
      <span className='border-foreground/25 absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border' />

      <span className='absolute top-1/2 left-[54%] flex -translate-y-1/2 items-center gap-1.5'>
        <span className='bg-border/80 h-px w-2' />
        <span className='text-muted-foreground/50 font-mono text-[9px] tracking-[0.16em] uppercase'>
          diff
        </span>
      </span>
    </div>

    <div className='mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
      <span className='text-muted-foreground/60 font-mono text-[10px] tracking-[0.16em] uppercase'>
        12 files read
      </span>
      <div className='text-muted-foreground/70 flex items-center gap-3 font-mono text-[9px] tracking-[0.12em] uppercase'>
        {contextLegend.map((item) => (
          <span key={item.label} className='flex items-center gap-1.5'>
            <span className={cn('size-1.5 rounded-full', item.dot)} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const CommentQuote = () => (
  <figure className='border-amber-500/50 border-l-2 pl-4'>
    <blockquote className='text-foreground/80 text-[13px] leading-relaxed'>
      &ldquo;This signs out one device. The other sessions stay valid — revoke them too.&rdquo;
    </blockquote>
    <figcaption className='text-muted-foreground mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.12em] uppercase'>
      <span className='flex items-center gap-1.5 text-amber-600 dark:text-amber-400'>
        <Check className='size-3' strokeWidth={2.5} />
        Fix included
      </span>
      <span className='text-border' aria-hidden='true'>
        |
      </span>
      <span className='flex items-center gap-1.5'>
        <span className='size-1.5 rounded-full bg-rose-500' aria-hidden='true' />
        Line 42
      </span>
    </figcaption>
  </figure>
);

const MergeChecklist = () => (
  <div>
    <ul className='grid grid-cols-2 gap-x-6 gap-y-2.5'>
      {mergeChecks.map((check) => (
        <li key={check} className='flex items-center gap-2 text-[12.5px]'>
          <span className='bg-foreground/[0.06] text-foreground/70 flex size-4 shrink-0 items-center justify-center rounded-full'>
            <Check className='size-2.5' strokeWidth={2.5} />
          </span>
          <span className='text-foreground/80 truncate'>{check}</span>
        </li>
      ))}
    </ul>
    <div className='border-border/60 mt-4 flex items-center justify-between gap-4 border-t pt-3'>
      <span className='text-muted-foreground/60 font-mono text-[10px] tracking-[0.16em] uppercase'>
        4 / 4 passed
      </span>
      <span className='text-foreground/70 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase'>
        <GitMerge className='size-3' strokeWidth={1.75} />
        Ready to merge
      </span>
    </div>
  </div>
);

export const Bento = () => {
  return (
    <section
      id='features'
      aria-labelledby='features-heading'
      className='relative -mt-30 scroll-mt-24 py-20 md:py-24'
    >
      <div className='mx-auto max-w-300 px-4 sm:px-6 lg:px-6 xl:px-0'>
        <div className='mt-12 grid gap-4 lg:mt-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12'>
          <div>
            <p className='text-muted-foreground font-mono text-[10px] tracking-[0.22em] uppercase'>
              <span className='text-foreground/30'>//</span> The review pipeline
            </p>
            <h2
              id='features-heading'
              className='mt-5 text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl'
            >
              From diff to done.
            </h2>
          </div>
          <p className='text-muted-foreground max-w-md text-sm leading-relaxed lg:pb-2'>
            Four steps, one pass. PurgeAI reads the diff, explains the risk, writes the fix, and
            lands the merge when it&apos;s safe.
          </p>
        </div>

        <div className='mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-5'>
          <BentoCard className='md:col-span-2 lg:col-span-7'>
            <StepHeader label='Review' />
            <StepTitle>Not a summary. A review.</StepTitle>
            <StepCopy>
              It reads every changed file in context, then flags only what would actually block the
              merge.
            </StepCopy>
            <div className='mt-auto pt-8'>
              <ContextMap />
            </div>
          </BentoCard>

          <BentoCard className='lg:col-span-5'>
            <StepHeader label='Understand' />
            <StepTitle>The diff doesn&apos;t lie.</StepTitle>
            <StepCopy>
              PurgeAI reasons over each changed line and the code around it — not just the PR title.
            </StepCopy>
            <ReasoningTrace />
            <div className='mt-auto pt-6'>
              <ReviewSignal />
            </div>
          </BentoCard>

          <BentoCard className='lg:col-span-5'>
            <StepHeader label='Comment' />
            <StepTitle>Comments that end the thread.</StepTitle>
            <StepCopy>Feedback lands on the exact line with a concrete fix, ready to apply.</StepCopy>
            <div className='mt-auto pt-8'>
              <CommentQuote />
            </div>
          </BentoCard>

          <BentoCard className='md:col-span-2 lg:col-span-7'>
            <StepHeader label='Merge' />
            <StepTitle>Green means merged.</StepTitle>
            <StepCopy>
              Passing checks get approved and landed automatically. Failing ones come back with
              exactly what to fix.
            </StepCopy>
            <div className='mt-auto pt-8'>
              <MergeChecklist />
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};
