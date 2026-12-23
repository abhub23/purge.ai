'use client';

import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { GitPullRequest, MessageSquare } from 'lucide-react';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import api from '@/lib/axios';

type DiffLine = {
  kind: 'add' | 'del' | 'context';
  oldNo: number | null;
  newNo: number | null;
  text: string;
};

type DiffHunk = {
  header: string;
  lines: DiffLine[];
};

type DiffFile = {
  path: string;
  status: string;
  additions: number;
  deletions: number;
  hunks: DiffHunk[];
};

type DiffResponse = {
  pr: {
    url: string;
    owner: string;
    repo: string;
    number: number;
    title: string;
    author: string;
    additions: number;
    deletions: number;
    changedFiles: number;
  };
  files: DiffFile[];
};

const errorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { error?: string } | undefined;
    if (data?.error) return data.error;
    if (error.code === 'ECONNABORTED') return 'The diff request timed out. Try a smaller PR.';
    if (!error.response) {
      return 'Could not reach the API server. Is `bun run api` running on port 4000?';
    }
    return `Request failed (${error.response.status}).`;
  }
  return error instanceof Error ? error.message : 'Something went wrong.';
};

const DiffViewer = ({
  initialUrl,
  onStartChat,
}: {
  initialUrl: string | null;
  onStartChat?: () => void;
}) => {
  const [loading, setLoading] = useState(Boolean(initialUrl));
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DiffResponse | null>(null);

  const load = useCallback(async (target: string) => {
    const trimmed = target.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await api.post<DiffResponse>(
        '/api/review/diff',
        { url: trimmed },
        { timeout: 60_000 }
      );
      setData(response.data);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialUrl) {
      void load(initialUrl);
    } else {
      setData(null);
      setError(null);
      setLoading(false);
    }
  }, [initialUrl, load]);

  if (!initialUrl && !error) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center'>
        <GitPullRequest className='size-5 text-neutral-600' />
        <div>
          <p className='text-sm font-medium text-neutral-200'>No diff yet</p>
          <p className='mx-auto mt-1 max-w-xs text-xs leading-5 text-neutral-500'>
            Start a chat with a GitHub pull request link to see its diff here.
          </p>
        </div>
        {onStartChat && (
          <Button
            variant='outline'
            size='sm'
            onClick={onStartChat}
            className='cursor-pointer rounded-full text-xs'
          >
            <MessageSquare className='size-3.5' />
            Start a chat
          </Button>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <div className='flex min-h-0 flex-1 flex-col overflow-hidden'>
        <div className='flex shrink-0 flex-col gap-2 border-b border-neutral-900 px-4 py-3'>
          <Skeleton className='h-4 w-2/3 bg-neutral-800' />
          <Skeleton className='h-3 w-1/2 bg-neutral-800' />
        </div>
        <div className='min-h-0 flex-1 space-y-4 overflow-hidden p-4'>
          {Array.from({ length: 3 }, (_, fileIndex) => (
            <div key={fileIndex} className='space-y-2'>
              <div className='flex items-center gap-2 border-b border-neutral-900 pb-2'>
                <Skeleton className='h-3 w-1/3 bg-neutral-800' />
                <Skeleton className='h-3 w-8 bg-neutral-800' />
                <Skeleton className='h-3 w-8 bg-neutral-800' />
              </div>
              {Array.from({ length: 4 }, (_, lineIndex) => (
                <div
                  key={lineIndex}
                  className='grid grid-cols-[2.25rem_2.25rem_1.25rem_1fr] items-center gap-2'
                >
                  <Skeleton className='h-3 w-5 justify-self-end bg-neutral-800' />
                  <Skeleton className='h-3 w-5 justify-self-end bg-neutral-800' />
                  <Skeleton className='h-3 w-3 bg-neutral-800' />
                  <Skeleton
                    className={cn(
                      'h-3 bg-neutral-800',
                      lineIndex === 3 ? 'w-2/3' : 'w-full',
                      fileIndex === 1 && lineIndex === 2 && 'w-3/4'
                    )}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center'>
        <p className='max-w-md text-xs leading-5 text-red-300'>{error ?? 'Something went wrong.'}</p>
        {initialUrl && (
          <Button
            variant='outline'
            size='sm'
            onClick={() => void load(initialUrl)}
            className='cursor-pointer rounded-full text-xs'
          >
            Try again
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className='flex min-h-0 flex-1 flex-col overflow-hidden'>
      <div className='flex shrink-0 flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-neutral-900 px-4 py-2 text-xs'>
        <a
          href={data.pr.url}
          target='_blank'
          rel='noreferrer'
          className='flex min-w-0 items-start gap-1.5 font-medium text-neutral-100 hover:underline'
        >
          <GitPullRequest className='mt-0.5 size-3.5 shrink-0 text-neutral-400' />
          <span className='wrap-break-word'>{data.pr.title}</span>
        </a>
        <span className='font-mono text-[11px] leading-4 break-all text-neutral-500'>
          {data.pr.owner}/{data.pr.repo} #{data.pr.number} · @{data.pr.author} · +
          {data.pr.additions} -{data.pr.deletions}
        </span>
      </div>

      <div className='min-h-0 flex-1 overflow-y-auto'>
        {data.files.length === 0 && (
          <p className='p-6 text-center text-xs text-neutral-500'>
            No reviewable files in this pull request.
          </p>
        )}

        {data.files.map((file) => (
          <div key={file.path} className='border-b border-neutral-900'>
            <div className='flex items-center gap-2 border-b border-neutral-800 bg-neutral-900/60 px-4 py-2 font-mono text-xs'>
              <span className='text-neutral-300'>{file.path}</span>
              <span className='text-emerald-400'>+{file.additions}</span>
              <span className='text-red-400'>-{file.deletions}</span>
              {file.status !== 'modified' && (
                <span className='rounded border border-neutral-700 px-1 text-[10px] text-neutral-500 uppercase'>
                  {file.status}
                </span>
              )}
            </div>

            <div className='px-4 py-2 font-mono text-[13px] leading-6'>
              {file.hunks.map((hunk, hunkIndex) => (
                <div key={hunkIndex}>
                  <div className='my-1 rounded bg-neutral-900 px-2 py-0.5 text-[11px] text-neutral-500'>
                    {hunk.header}
                  </div>

                  {hunk.lines.map((line, lineIndex) => (
                    <div
                      key={lineIndex}
                      className={cn(
                        'grid grid-cols-[2.25rem_2.25rem_1.25rem_1fr] rounded-sm',
                        line.kind === 'add'
                          ? 'bg-emerald-500/10 text-emerald-50/90'
                          : line.kind === 'del'
                            ? 'bg-red-500/10 text-red-200/80'
                            : 'text-neutral-400'
                      )}
                    >
                      <span className='text-right text-neutral-600 select-none'>
                        {line.oldNo ?? ''}
                      </span>
                      <span className='text-right text-neutral-600 select-none'>
                        {line.newNo ?? ''}
                      </span>
                      <span className='text-center text-neutral-500 select-none'>
                        {line.kind === 'add' ? '+' : line.kind === 'del' ? '-' : ' '}
                      </span>
                      <span className='wrap-break-word whitespace-pre-wrap'>
                        {line.text || '\u00A0'}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiffViewer;
