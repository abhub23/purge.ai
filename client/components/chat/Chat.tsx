'use client';

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation';
import DiffViewer from '@/components/review/DiffViewer';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Message, MessageContent } from '@/components/ai-elements/message';
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
} from '@/components/ai-elements/prompt-input';
import Image from 'next/image';
import Link from 'next/link';
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { TextStreamChatTransport } from 'ai';
import { BACKEND_URL } from '@/config/config';
import { Response } from '@/components/ai-elements/response';
import { Source, Sources, SourcesContent, SourcesTrigger } from '@/components/ai-elements/source';
import { Reasoning, ReasoningContent, ReasoningTrigger } from '@/components/ai-elements/reasoning';
import { Loader } from '@/components/ai-elements/loader';
import { insights, mode } from '@/constants/chat_tools';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Check,
  GitPullRequest,
  MessageSquare,
  MessageSquarePlus,
  Plus,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from 'cn';
import { HostGrotesk } from '@/utils/fonts';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

const NAME_STORAGE_KEY = 'purge.user.name';

const githubPrUrlRegex =
  /https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/pull\/\d+(?:\/)?(?:\?[^\s]*)?/i;

const extractGithubPrUrl = (value: string) => {
  const match = value.match(githubPrUrlRegex)?.[0];

  return match ? match.replace(/[),.;]+$/, '') : null;
};

const parseGithubPrUrl = (url: string) => {
  const match = url.match(
    /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/pull\/(\d+)/i
  );

  if (!match) return null;

  return { owner: match[1], repo: match[2], number: match[3] };
};

const AIChat = () => {
  const [input, setInput] = useState('');
  const [selectedInsights, setSelectedInsights] = useState<string[]>([]);
  const [selectedMode, setSelectedMode] = useState<string[]>([]);
  const [firstName, setFirstName] = useState<string | null>(null);
  const [view, setView] = useState<'chat' | 'diff'>('chat');
  const [activePrUrl, setActivePrUrl] = useState<string | null>(null);
  const lastPrUrlRef = useRef<string | null>(null);
  const { messages, sendMessage, status, error, stop, regenerate, clearError, setMessages } =
    useChat({
      transport: new TextStreamChatTransport({
        api: `${BACKEND_URL}/api/chat`,
        credentials: 'include',
      }),
    });

  const prUrl = useMemo(() => extractGithubPrUrl(input), [input]);
  const prPreview = useMemo(() => (prUrl ? parseGithubPrUrl(prUrl) : null), [prUrl]);
  const activePr = useMemo(
    () => (activePrUrl ? parseGithubPrUrl(activePrUrl) : null),
    [activePrUrl]
  );
  const activeProjectName = activePr ? `${activePr.owner}/${activePr.repo}` : null;

  useEffect(() => {
    const cachedName = window.localStorage.getItem(NAME_STORAGE_KEY);
    if (cachedName) setFirstName(cachedName);
  }, []);

  const dedupedMessages = messages.filter(
    (message, index, arr) => arr.findIndex((m) => m.id === message.id) === index
  );

  const hasStarted =
    messages.length > 0 || status === 'submitted' || status === 'streaming' || status === 'error';

  const handleInsightsSelect = (newValue: string) => {
    setSelectedInsights((value) => (newValue !== value[0] ? [newValue] : []));
  };

  const handleModeSelect = (newValue: string) => {
    setSelectedMode((value) => (newValue !== value[0] ? [newValue] : []));
  };

  const removeInsightsTag = (value: string) => {
    setSelectedInsights((prev) => prev.filter((item) => item !== value));
  };

  const removeModeTag = (value: string) => {
    setSelectedMode((prev) => prev.filter((item) => item !== value));
  };

  const { data: session } = useQuery({
    queryKey: ['checksignedin'],
    queryFn: async () => {
      const response = await api.get('/api/checkvalidsession');
      return response.data;
    },
    staleTime: 10000 * 60 * 10,
    retry: false,
  });

  useEffect(() => {
    if (session?.success && session.name) {
      setFirstName(session.name);
      window.localStorage.setItem(NAME_STORAGE_KEY, session.name);
    } else if (session && !session.success) {
      setFirstName(null);
      window.localStorage.removeItem(NAME_STORAGE_KEY);
    }
  }, [session]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const url = extractGithubPrUrl(trimmedInput);

    if (!url) {
      toast.error('Paste a valid GitHub PR link', {
        id: 'chat-input-error',
        description: 'e.g. https://github.com/owner/repo/pull/123',
        position: 'top-center',
        duration: 3000,
      });
      return;
    }

    sendMessage(
      { text: trimmedInput },
      {
        body: {
          text: url,
          messages: [
            {
              id: 'msg-1',
              role: 'user',
              selectedInsights: selectedInsights,
              selectedMode: selectedMode,
              parts: [
                {
                  type: 'text',
                  text: trimmedInput,
                },
              ],
            },
          ],
        },
      }
    );

    setInput('');
    lastPrUrlRef.current = url;
    setActivePrUrl(url);
  };

  const handleRegenerate = (messageId?: string) => {
    if (!lastPrUrlRef.current) return;

    regenerate({
      messageId,
      body: {
        text: lastPrUrlRef.current,
        selectedInsights,
        selectedMode,
      },
    });
  };

  const handleNewChat = () => {
    stop();
    setMessages([]);
    clearError();
    setInput('');
    lastPrUrlRef.current = null;
    setActivePrUrl(null);
    setView('chat');
  };

  useEffect(() => {
    if (!error) {
      toast.dismiss('chat-error');
      return;
    }

    toast.error('Something went wrong', {
      id: 'chat-error',
      description: error.message || 'Please try again.',
      position: 'top-center',
      duration: 3000,
      action: lastPrUrlRef.current
        ? { label: 'Retry', onClick: () => handleRegenerate() }
        : undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  return (
    <SidebarProvider
      className='dark h-full w-full overflow-hidden bg-neutral-900 text-neutral-300'
      style={
        {
          '--sidebar-width': 'clamp(14rem, 22vw, 17rem)',
          '--sidebar': '#101011',
          '--sidebar-border': '#262626',
        } as CSSProperties
      }
    >
      <Sidebar
        collapsible='offcanvas'
        className='border-r border-neutral-800/80 text-neutral-300'
      >
        <SidebarHeader className='p-3'>
          <Link
            href='/'
            className='flex items-center gap-2 rounded-lg px-1 py-1 text-neutral-100 outline-none focus-visible:ring-2 focus-visible:ring-neutral-600'
          >
            <Image src='/purgeai-mark.svg' alt='' width={22} height={19} unoptimized />
            <span className='text-sm font-semibold tracking-tight'>PurgeAI</span>
          </Link>
        </SidebarHeader>

        <SidebarContent className='px-3 py-2'>
          <button
            type='button'
            onClick={handleNewChat}
            className='flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-2.5 text-sm text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-800'
          >
            <MessageSquarePlus className='size-4 text-neutral-400' />
            <span>New chat</span>
          </button>
          <div className='mt-5'>
            <p className='px-2.5 pb-1.5 font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase'>
              Review
            </p>
            <nav className='flex flex-col gap-0.5'>
              <button
                type='button'
                onClick={() => setView('chat')}
                aria-current={view === 'chat' ? 'page' : undefined}
                className={cn(
                  'flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors',
                  view === 'chat'
                    ? 'bg-neutral-800 text-neutral-100'
                    : 'text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200'
                )}
              >
                <MessageSquare className='size-4' />
                <span>Chat</span>
                {activeProjectName && (
                  <span
                    className='ml-auto truncate font-mono text-[10px] text-neutral-500'
                    title={activeProjectName}
                  >
                    {activeProjectName}
                  </span>
                )}
              </button>
              <button
                type='button'
                onClick={() => setView('diff')}
                aria-current={view === 'diff' ? 'page' : undefined}
                className={cn(
                  'flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors',
                  view === 'diff'
                    ? 'bg-neutral-800 text-neutral-100'
                    : 'text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200'
                )}
              >
                <GitPullRequest className='size-4' />
                <span>Diff</span>
              </button>
            </nav>
          </div>
        </SidebarContent>

        <SidebarFooter className='border-t border-neutral-800/80 p-3'>
          {firstName ? (
            <div className='flex items-center gap-2 px-1'>
              {session?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={session.image as string}
                  alt={firstName}
                  referrerPolicy='no-referrer'
                  className='size-7 shrink-0 rounded-full object-cover'
                />
              ) : (
                <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-xs font-semibold text-neutral-100'>
                  {firstName[0]?.toUpperCase()}
                </span>
              )}
              <span className='truncate text-sm text-neutral-300' title={firstName}>
                {firstName}
              </span>
            </div>
          ) : (
            <Button variant='outline' asChild className='h-9 w-full cursor-pointer rounded-lg text-sm'>
              <Link href='/login'>Sign In</Link>
            </Button>
          )}
        </SidebarFooter>
      </Sidebar>

      <main className='flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden'>
        <header className='flex h-11 shrink-0 items-center gap-2 bg-neutral-900 px-2'>
          <SidebarTrigger className='mt-3.5 ml-0.5 size-9 cursor-pointer text-neutral-200 hover:bg-neutral-800 hover:text-neutral-200' />
        </header>

        {view === 'diff' ? (
          <DiffViewer initialUrl={activePrUrl} onStartChat={() => setView('chat')} />
        ) : (
          <div
            className={cn(
              'flex min-h-0 flex-1 flex-col overflow-hidden p-2',
              !hasStarted && 'items-center justify-center'
            )}
          >
            {hasStarted && (
              <Conversation className='min-h-0 flex-1'>
          <ConversationContent>
            {dedupedMessages.map((message) => (
              <div key={message.id}>
                {message.role === 'assistant' && (
                  <Sources>
                    {message.parts.map((part, i) => {
                      switch (part.type) {
                        case 'source-url':
                          return (
                            <>
                              <SourcesTrigger
                                count={
                                  message.parts.filter((part) => part.type === 'source-url').length
                                }
                              />
                              <SourcesContent key={`${message.id}-${i}`}>
                                <Source
                                  key={`${message.id}-${i}`}
                                  href={part.url}
                                  title={part.url}
                                />
                              </SourcesContent>
                            </>
                          );
                      }
                    })}
                  </Sources>
                )}
                <Message from={message.role} key={message.id}>
                  <MessageContent>
                    {message.parts.map((part, i) => {
                      switch (part.type) {
                        case 'text':
                          return <Response key={`${message.id}-${i}`}>{part.text}</Response>;
                        case 'reasoning':
                          return (
                            <Reasoning
                              key={`${message.id}-${i}`}
                              className='w-full'
                              isStreaming={status === 'streaming'}
                            >
                              <ReasoningTrigger />
                              <ReasoningContent>{part.text}</ReasoningContent>
                            </Reasoning>
                          );
                        default:
                          return null;
                      }
                    })}
                  </MessageContent>
                </Message>
              </div>
            ))}
            {status === 'submitted' && <Loader />}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
      )}
      {messages.length === 0 && (
        <div className={cn('pb-4 text-2xl lg:pb-8 lg:text-4xl', HostGrotesk)}>
          Hey {firstName ?? 'there'}, Ready for review?
        </div>
      )}
      {prPreview && (
        <div className='mx-auto mb-2 flex w-[90%] items-center gap-2 text-xs text-neutral-400 lg:w-170'>
          <GitPullRequest className='size-3.5 shrink-0' />
          <span className='truncate'>
            {prPreview.owner}/{prPreview.repo} #{prPreview.number}
          </span>
        </div>
      )}
      <PromptInput onSubmit={handleSubmit} className={cn(hasStarted && 'sticky bottom-4 mt-4')}>
        <PromptInputTextarea onChange={(e) => setInput(e.target.value)} value={input} />
        <PromptInputToolbar>
          <PromptInputTools>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8 cursor-pointer rounded-full text-neutral-300 ring-0 outline-none hover:bg-neutral-700! hover:text-neutral-300 focus-visible:ring-0'
                >
                  <Plus className='size-5' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side='bottom'
                align='start'
                className='min-w-40 border-neutral-700 bg-neutral-800 text-neutral-100'
              >
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className='cursor-pointer gap-2 text-sm focus:bg-neutral-700 focus:text-neutral-100 data-[state=open]:bg-neutral-700 data-[state=open]:text-neutral-100'>
                    <MessageSquare className='size-3.5 text-neutral-50' />
                    Insights
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent
                    sideOffset={6}
                    className='min-w-44 border-neutral-700 bg-neutral-800 text-neutral-100'
                  >
                    {insights.map((insight) => {
                      const Icon = insight.icon;
                      const isSelected = selectedInsights.includes(insight.value);
                      return (
                        <DropdownMenuItem
                          key={insight.value}
                          onSelect={() => handleInsightsSelect(insight.value)}
                          className='cursor-pointer gap-2 text-sm text-neutral-100 focus:bg-neutral-700 focus:text-neutral-100'
                        >
                          <Icon className='size-3.5 text-neutral-50' />
                          <span className='flex-1'>{insight.label}</span>
                          {isSelected && <Check className='size-3 text-neutral-100' />}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className='cursor-pointer gap-2 text-sm focus:bg-neutral-700 focus:text-neutral-100 data-[state=open]:bg-neutral-700 data-[state=open]:text-neutral-100'>
                    <SlidersHorizontal className='size-3.5 text-neutral-50' />
                    Mode
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent
                    sideOffset={6}
                    className='min-w-44 border-neutral-700 bg-neutral-800 text-neutral-100'
                  >
                    {mode.map((item) => {
                      const isSelected = selectedMode.includes(item.value);
                      return (
                        <DropdownMenuItem
                          key={item.value}
                          onSelect={() => handleModeSelect(item.value)}
                          className='cursor-pointer gap-2 text-sm text-neutral-100 focus:bg-neutral-700 focus:text-neutral-100'
                        >
                          <item.icon className='size-3.5 text-neutral-50' />
                          <span className='flex-1'>{item.label}</span>
                          {isSelected && <Check className='size-3 text-neutral-100' />}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>
            {selectedInsights.map((value) => {
              const insight = insights.find((c) => c.value === value);
              if (!insight) return null;
              return (
                <button
                  key={value}
                  onClick={() => removeInsightsTag(value)}
                  className='flex h-7 cursor-pointer items-center gap-1 rounded-full bg-neutral-700/70 px-3 text-xs text-neutral-200 transition-colors hover:bg-neutral-700'
                  title={`Remove ${insight.label}`}
                >
                  {insight.label}
                  <X className='size-3' />
                </button>
              );
            })}
            {selectedMode.map((value) => {
              const item = mode.find((p) => p.value === value);
              if (!item) return null;
              return (
                <button
                  key={value}
                  onClick={() => removeModeTag(value)}
                  className='flex h-7 cursor-pointer items-center gap-1 rounded-full bg-neutral-700/70 px-3 text-xs text-neutral-200 transition-colors hover:bg-neutral-700'
                  title={`Remove ${item.label}`}
                >
                  {item.label}
                  <X className='size-3' />
                </button>
              );
            })}
          </PromptInputTools>
          <PromptInputSubmit disabled={!input} status={status} />
        </PromptInputToolbar>
      </PromptInput>
          </div>
        )}
      </main>
    </SidebarProvider>
  );
};

export default AIChat;
