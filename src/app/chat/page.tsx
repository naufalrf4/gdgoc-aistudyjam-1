import type { Metadata } from 'next';
import { ChatPageClient } from './page-client';

export const metadata: Metadata = {
  title: 'AI Chat Demo',
  description: 'Next.js AI Chat with Provider Router',
};

export default function ChatPage() {
  return <ChatPageClient />;
}
