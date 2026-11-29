'use client';

import Link from 'next/link';
import { toast } from 'sonner';
import { LockKeyhole } from 'lucide-react';
import GoogleButton from '@/components/auth/Googlebutton';
import GithubButton from '@/components/auth/Githubbutton';
import { GoogleSignIn } from '@/lib/client-auth';
import { HostGrotesk } from '@/utils/fonts';
import { cn } from 'cn';

export default function LoginPage() {
  return (
    <main
      className={cn(
        'bg-background text-foreground relative flex min-h-dvh flex-col overflow-x-hidden',
        HostGrotesk
      )}
    >
      <div
        aria-hidden
        className='pointer-events-none absolute top-1/4 left-1/2 size-80 -translate-x-1/2 rounded-full bg-emerald-500/5 blur-3xl dark:bg-emerald-400/5'
      />

      <div className='relative z-10 flex flex-1 items-center justify-center px-6 py-4 sm:py-12'>
        <div className='w-full max-w-[400px]'>
          <div className='mb-5 flex items-center justify-center gap-3 sm:mb-8'>
            <span className='h-px w-8 bg-emerald-600 dark:bg-emerald-400' />
            <span className='text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase'>
              PurgeAI / Secure access
            </span>
          </div>

          <h1 className='text-center text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl'>
            Welcome back.
          </h1>
          <p className='text-muted-foreground mt-3 text-center text-sm'>
            Sign in to your Purge AI account.
          </p>

          <div className='my-5 flex items-center gap-3 sm:my-8'>
            <span className='bg-border h-px flex-1' />
            <span className='text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase'>
              Continue with
            </span>
            <span className='bg-border h-px flex-1' />
          </div>

          <div className='flex flex-col gap-3'>
            <GoogleButton onClick={GoogleSignIn} />
            <GithubButton onClick={() => toast.error('Coming soon, stay tuned.')} />
          </div>

          <div className='text-muted-foreground mt-4 flex items-start justify-center gap-1.5 text-center text-[11px] leading-relaxed sm:mt-6'>
            <LockKeyhole className='mt-0.5 size-3.5 shrink-0' strokeWidth={1.75} />
            <p>
              OAuth 2.0 secured. We never see your password.
              <br />
              By continuing, you agree to our{' '}
              <Link
                href='/t&c'
                className='text-foreground/80 decoration-border hover:text-foreground underline decoration-1 underline-offset-2 transition-colors'
              >
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>

          <p className='text-muted-foreground mt-5 border-t border-border/70 pt-4 text-center text-xs sm:mt-8 sm:pt-5'>
            New here? Signing in creates your account automatically.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className='text-muted-foreground relative z-10 flex items-center justify-between gap-4 px-4 py-3 font-mono text-[10px] tracking-[0.18em] uppercase sm:px-10 sm:py-4'>
        <span>© 2026 PurgeAI</span>
        <span className='hidden sm:inline'>AI reviews for GitHub PRs</span>
        <Link
          href='mailto:abdullahmukri25@gmail.com?subject=PurgeAI%20Support'
          className='hover:text-foreground transition-colors'
        >
          Need help?
        </Link>
      </footer>
    </main>
  );
}
