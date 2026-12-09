import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About PurgeAI | Thoughtful AI Code Reviews',
  description:
    'Learn how PurgeAI helps engineering teams review pull requests with more context, clearer feedback, and less time stuck in the queue.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
