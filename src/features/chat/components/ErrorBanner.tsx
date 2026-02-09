'use client';

import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ErrorBannerProps {
  message: string;
  onDismiss: () => void;
  autoDismiss?: boolean;
  autoDismissDelay?: number;
}

export function ErrorBanner({
  message,
  onDismiss,
  autoDismiss = false,
  autoDismissDelay = 5000,
}: ErrorBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const handleDismiss = useCallback(() => {
    setIsExiting(true);
    // Wait for exit animation to complete
    setTimeout(() => {
      setIsVisible(false);
      onDismiss();
    }, 200);
  }, [onDismiss]);

  useEffect(() => {
    if (autoDismiss) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, autoDismissDelay);

      return () => clearTimeout(timer);
    }
  }, [autoDismiss, autoDismissDelay, handleDismiss]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'px-4 py-2 transition-all duration-200 ease-out',
        isExiting
          ? 'opacity-0 -translate-y-2'
          : 'opacity-100 translate-y-0 animate-in slide-in-from-top-2'
      )}
    >
      <Alert
        variant="destructive"
        className={cn(
          'flex items-center justify-between gap-4',
          'border-red-200 bg-red-50 text-red-800',
          'dark:border-red-900 dark:bg-red-950/50 dark:text-red-200'
        )}
      >
        <div className="flex items-center gap-3">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <AlertDescription className="text-sm">
            {message}
          </AlertDescription>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDismiss}
          className={cn(
            'h-7 w-7 shrink-0 rounded-md',
            'text-red-600 hover:text-red-700 hover:bg-red-100',
            'dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/50',
            'transition-colors'
          )}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Dismiss error</span>
        </Button>
      </Alert>
    </div>
  );
}
