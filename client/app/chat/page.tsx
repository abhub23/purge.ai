import type { Metadata } from 'next';
import AIChat from '@/components/chat/Chat';

export const metadata: Metadata = {
  title: 'New chat - Purge AI',
};

const Chat = () => {
  return (
    <div className='h-screen w-screen overflow-hidden bg-neutral-900 text-neutral-300'>
      <AIChat />
    </div>
  );
};

export default Chat;
