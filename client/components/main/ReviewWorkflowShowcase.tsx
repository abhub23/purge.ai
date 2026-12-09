'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
} from 'motion/react';

type ReviewIcon =
  | 'brackets-curly'
  | 'bug'
  | 'chat-circle-dots'
  | 'chat-circle-text'
  | 'check-circle'
  | 'check-square'
  | 'chart-bar'
  | 'clock-counter-clockwise'
  | 'code-block'
  | 'cursor-click'
  | 'file-text'
  | 'files'
  | 'git-branch'
  | 'git-diff'
  | 'git-merge'
  | 'graph'
  | 'hammer'
  | 'lightbulb'
  | 'magic-wand'
  | 'puzzle-piece'
  | 'seal-check'
  | 'shield-check'
  | 'stamp'
  | 'test-tube'
  | 'tree-structure'
  | 'users-three'
  | 'warning-octagon'
  | 'wrench';

type ReviewTone =
  | 'amber'
  | 'blue'
  | 'cyan'
  | 'emerald'
  | 'fuchsia'
  | 'indigo'
  | 'orange'
  | 'pink'
  | 'rose'
  | 'sky'
  | 'teal'
  | 'violet';

type ReviewTile = {
  label: string;
  icon: ReviewIcon;
  tone: ReviewTone;
};

const iconTones: Record<ReviewTone, string> = {
  amber: 'text-amber-500',
  blue: 'text-blue-500',
  cyan: 'text-cyan-500',
  emerald: 'text-emerald-500',
  fuchsia: 'text-fuchsia-500',
  indigo: 'text-indigo-500',
  orange: 'text-orange-500',
  pink: 'text-pink-500',
  rose: 'text-rose-500',
  sky: 'text-sky-500',
  teal: 'text-teal-500',
  violet: 'text-violet-500',
};

type ReviewStage = {
  id: string;
  label: string;
  title: string;
  description: string;
  tiles: ReviewTile[];
};

const reviewStages: ReviewStage[] = [
  {
    id: 'review',
    label: 'PR review',
    title: 'Every pull request gets a thoughtful first review.',
    description:
      'PurgeAI reads the full diff in context and surfaces actionable bugs, security gaps, and risky edge cases.',
    tiles: [
      { label: 'Security issues', icon: 'shield-check', tone: 'emerald' },
      { label: 'Bug detection', icon: 'bug', tone: 'rose' },
      { label: 'Code quality', icon: 'code-block', tone: 'sky' },
      { label: 'Risky changes', icon: 'warning-octagon', tone: 'amber' },
      { label: 'Inline comments', icon: 'chat-circle-text', tone: 'violet' },
      { label: 'Severity ranking', icon: 'chart-bar', tone: 'orange' },
      { label: 'PR summary', icon: 'file-text', tone: 'blue' },
      { label: 'Review history', icon: 'clock-counter-clockwise', tone: 'cyan' },
    ],
  },
  {
    id: 'context',
    label: 'Code context',
    title: 'A review that sees beyond the diff.',
    description:
      'Related files, existing patterns, and repository history help every finding make sense in your codebase.',
    tiles: [
      { label: 'Changed files', icon: 'files', tone: 'indigo' },
      { label: 'Related code', icon: 'code-block', tone: 'sky' },
      { label: 'Call paths', icon: 'tree-structure', tone: 'violet' },
      { label: 'Ownership', icon: 'users-three', tone: 'fuchsia' },
      { label: 'Test coverage', icon: 'check-square', tone: 'emerald' },
      { label: 'Dependencies', icon: 'puzzle-piece', tone: 'orange' },
      { label: 'Git history', icon: 'git-branch', tone: 'amber' },
      { label: 'Repository map', icon: 'graph', tone: 'cyan' },
    ],
  },
  {
    id: 'fixes',
    label: 'Suggested fixes',
    title: 'Go from finding to fix, faster.',
    description:
      'Get clear feedback with a concrete next step, including suggested changes right where the issue appears.',
    tiles: [
      { label: 'Suggested patches', icon: 'magic-wand', tone: 'violet' },
      { label: 'Inline diffs', icon: 'git-diff', tone: 'blue' },
      { label: 'Safe refactors', icon: 'wrench', tone: 'teal' },
      { label: 'Test updates', icon: 'test-tube', tone: 'emerald' },
      { label: 'One-click apply', icon: 'cursor-click', tone: 'rose' },
      { label: 'Code suggestions', icon: 'lightbulb', tone: 'amber' },
      { label: 'Fix validation', icon: 'check-circle', tone: 'emerald' },
      { label: 'Review threads', icon: 'chat-circle-dots', tone: 'pink' },
    ],
  },
  {
    id: 'merge',
    label: 'Merge readiness',
    title: 'Know when a pull request is ready.',
    description:
      'Bring review feedback and check results together so your team can move forward with confidence.',
    tiles: [
      { label: 'Unit tests', icon: 'test-tube', tone: 'emerald' },
      { label: 'Type checks', icon: 'brackets-curly', tone: 'blue' },
      { label: 'Security scan', icon: 'shield-check', tone: 'rose' },
      { label: 'Build status', icon: 'hammer', tone: 'orange' },
      { label: 'Review complete', icon: 'seal-check', tone: 'teal' },
      { label: 'No blockers', icon: 'check-circle', tone: 'emerald' },
      { label: 'Auto approval', icon: 'stamp', tone: 'violet' },
      { label: 'Ready to merge', icon: 'git-merge', tone: 'indigo' },
    ],
  },
];

export default function ReviewWorkflowShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentStage = reviewStages[activeTab];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % reviewStages.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + reviewStages.length) % reviewStages.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = reviewStages.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <MotionConfig reducedMotion='user'>
      <section
        aria-label='PurgeAI review workflow'
        className='relative mx-auto -mt-12 w-full max-w-280 px-4 pt-4 pb-10 sm:mt-0 sm:px-6 sm:py-10 lg:-mt-24 lg:pt-4 lg:pb-12'
      >
        <div className='overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm'>
          <div
            aria-label='PurgeAI workflow'
            className='grid grid-cols-2 gap-1 border-b border-border/70 p-1.5 sm:grid-cols-4'
            role='tablist'
          >
            {reviewStages.map((stage, index) => {
              const isActive = activeTab === index;

              return (
                <button
                  key={stage.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`review-tab-${stage.id}`}
                  aria-controls={`review-panel-${stage.id}`}
                  aria-selected={isActive}
                  className={`relative flex min-h-9 cursor-pointer items-center justify-center rounded-lg px-2 py-1.5 text-[10px] font-medium tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:min-h-10 sm:text-xs ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:bg-[#f4f3ef] hover:text-foreground dark:hover:bg-[#222221]'
                  }`}
                  onClick={() => setActiveTab(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  role='tab'
                  tabIndex={isActive ? 0 : -1}
                  type='button'
                >
                  {isActive && (
                    <motion.span
                      aria-hidden='true'
                      className='bg-[#e9e7e1] absolute inset-0 rounded-lg shadow-sm dark:bg-[#1d1d1c]'
                      layoutId='review-tab-highlight'
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className='relative inline-flex p-1'>{stage.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`review-panel-${currentStage.id}`}
            aria-labelledby={`review-tab-${currentStage.id}`}
            className='px-4 py-5 sm:px-6 sm:py-6 lg:px-8'
            role='tabpanel'
            tabIndex={0}
          >
            <AnimatePresence mode='wait' initial={false}>
              <motion.div
                key={currentStage.id}
                className='grid gap-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-8'
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <div>
                  <h2 className='max-w-sm text-xl leading-snug font-medium tracking-tight sm:text-2xl'>
                    {currentStage.title}
                  </h2>
                  <p className='text-muted-foreground mt-2.5 max-w-md text-xs leading-relaxed sm:text-sm'>
                    {currentStage.description}
                  </p>
                </div>

                <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                  {currentStage.tiles.map((tile, index) => {
                    const tone = iconTones[tile.tone];

                    return (
                      <motion.div
                        key={tile.label}
                        className='border-border/70 bg-background/60 flex min-h-14 items-center justify-center gap-2 rounded-xl border px-2.5 py-1.5 text-center sm:min-h-16 sm:flex-col sm:gap-1.5'
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.025, duration: 0.18 }}
                      >
                        <span className='grid size-7 shrink-0 place-items-center'>
                          <svg
                            aria-hidden='true'
                            className={`size-4.5 ${tone}`}
                            viewBox='0 0 256 256'
                          >
                            <use href={`/review-workflow-icons.svg#${tile.icon}`} />
                          </svg>
                        </span>
                        <span className='text-muted-foreground text-[10px] leading-tight sm:text-[11px]'>
                          {tile.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
