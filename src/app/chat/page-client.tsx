'use client';

import { useState, useCallback } from 'react';
import { Menu, PanelLeftClose, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChatHeader } from '@/features/chat/components/ChatHeader';
import { MessageList } from '@/features/chat/components/MessageList';
import { ChatComposer } from '@/features/chat/components/ChatComposer';
import { ErrorBanner } from '@/features/chat/components/ErrorBanner';
import { AppSidebar } from '@/features/chat/components/sidebar/AppSidebar';
import { SettingsSheet } from '@/features/chat/components/sidebar/SettingsSheet';
import { ThemeToggle } from '@/features/chat/components/ThemeToggle';
import { useSessions } from '@/features/chat/hooks/use-sessions';
import { sendChatRequest } from '@/lib/chat/client';
import type { ProviderName } from '@/lib/chat/types';
import type { UIMessage } from '@/features/chat/types';

export function ChatPageClient() {
  const {
    sessions,
    activeSession,
    activeSessionId,
    createSession,
    selectSession,
    deleteSession,
    updateSession,
    addMessage,
  } = useSessions();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackFrom, setFallbackFrom] = useState<ProviderName | undefined>();

  // Derive state from active session
  const messages = activeSession?.messages ?? [];
  const provider = activeSession?.provider ?? 'mock';
  const model = activeSession?.model ?? 'mock-1';
  const temperature = activeSession?.temperature ?? 0.7;
  const systemPrompt = activeSession?.systemPrompt ?? '';

  const handleProviderChange = useCallback((newProvider: ProviderName) => {
    if (activeSessionId) {
      updateSession(activeSessionId, { provider: newProvider });
    }
  }, [activeSessionId, updateSession]);

  const handleModelChange = useCallback((newModel: string) => {
    if (activeSessionId) {
      updateSession(activeSessionId, { model: newModel });
    }
  }, [activeSessionId, updateSession]);

  const handleTemperatureChange = useCallback((newTemp: number) => {
    if (activeSessionId) {
      updateSession(activeSessionId, { temperature: newTemp });
    }
  }, [activeSessionId, updateSession]);

  const handleSystemPromptChange = useCallback((newPrompt: string) => {
    if (activeSessionId) {
      updateSession(activeSessionId, { systemPrompt: newPrompt });
    }
  }, [activeSessionId, updateSession]);

  const handleNewChat = useCallback(() => {
    createSession();
  }, [createSession]);

  const handleSend = useCallback(async (content: string) => {
    // If no active session, create one first
    let currentSessionId = activeSessionId;
    if (!currentSessionId) {
      const newSession = createSession();
      currentSessionId = newSession.id;
      // Wait a tick for state to update
      await new Promise(resolve => setTimeout(resolve, 10));
    }

    const userMessage: UIMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    addMessage(userMessage);
    setIsLoading(true);
    setError(null);

    // Build messages array with system prompt
    const currentMessages = activeSession?.messages ?? [];
    const apiMessages = [
      ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
      ...currentMessages
        .filter(m => m.role !== 'assistant' || !m.content.startsWith('🌿 Welcome'))
        .map(m => ({ role: m.role, content: m.content })),
      { role: 'user' as const, content },
    ];

    try {
      const response = await sendChatRequest({
        provider,
        model,
        messages: apiMessages,
        temperature,
      });

      const assistantMessage: UIMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.message.content,
        timestamp: new Date(),
        provider: response.provider,
      };

      addMessage(assistantMessage);
      setFallbackFrom(response.fallbackFrom);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }, [activeSessionId, activeSession, provider, model, systemPrompt, temperature, addMessage, createSession]);

  const handleSuggestionClick = useCallback((prompt: string) => {
    handleSend(prompt);
  }, [handleSend]);

  // Show empty state only if no user messages exist
  const hasUserMessages = messages.some(m => m.role === 'user');
  const showEmptyState = !hasUserMessages;

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Sessions */}
      <AppSidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(prev => !prev)}
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={selectSession}
        onNewChat={handleNewChat}
        onDeleteSession={deleteSession}
      />
      
      {/* Mobile Menu Button - only shows on mobile when sidebar closed */}
      <div className="fixed left-4 top-3 z-40 md:hidden">
        {!sidebarOpen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="size-10 rounded-xl bg-green-950/90 text-green-400 shadow-lg backdrop-blur-sm hover:bg-green-900 hover:text-green-300"
          >
            <Menu className="size-5" />
            <span className="sr-only">Open menu</span>
          </Button>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Header */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-green-200/20 bg-background/95 px-4 backdrop-blur-sm dark:border-green-800/30">
          <div className="flex items-center gap-2">
            {/* Sidebar toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(prev => !prev)}
              className="text-green-600 hover:bg-green-100 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/50"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
              <span className="sr-only">Toggle sidebar</span>
            </Button>

            {/* Chat Header Content */}
            <ChatHeader
              provider={provider}
              model={model}
              fallbackFrom={fallbackFrom}
            />
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSettingsOpen(true)}
              className="text-green-600 hover:bg-green-100 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/50"
            >
              <Settings className="size-5" />
              <span className="sr-only">Settings</span>
            </Button>
          </div>
        </header>

        {/* Error Banner */}
        {error ? (
          <ErrorBanner 
            message={error} 
            onDismiss={() => setError(null)} 
            autoDismiss 
          />
        ) : null}

        {/* Main Content - Centered */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4">
            {/* Messages */}
            <MessageList
              messages={messages}
              showEmptyState={showEmptyState}
              onSuggestionClick={handleSuggestionClick}
              isLoading={isLoading}
            />

            {/* Composer - Always visible */}
            <div className="py-4">
              <ChatComposer 
                onSend={handleSend} 
                disabled={isLoading}
                placeholder={showEmptyState ? "Start a conversation..." : "Message EcoChat..."}
              />
              <p className="mt-2 text-center text-xs text-muted-foreground">
                EcoChat uses {provider} provider • Temperature: {temperature}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Settings */}
      <SettingsSheet
        isOpen={settingsOpen}
        onToggle={() => setSettingsOpen(false)}
        provider={provider}
        onProviderChange={handleProviderChange}
        model={model}
        onModelChange={handleModelChange}
        temperature={temperature}
        onTemperatureChange={handleTemperatureChange}
        systemPrompt={systemPrompt}
        onSystemPromptChange={handleSystemPromptChange}
      />
    </div>
  );
}
