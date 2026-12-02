'use client';

import type { ReactNode } from 'react';
import { cn } from 'cn';
import { Button as BaseButton, type ButtonProps as BaseButtonProps } from '@base-ui/react/button';

export interface IconButtonProps extends BaseButtonProps {
  label: string;
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 's' | 'm' | 'l';
  children: ReactNode;
}

const variantClasses = {
  primary:
    'bg-zinc-900 text-zinc-50 hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300',
  outline:
    'border border-zinc-300 bg-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-800 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200',
  ghost:
    'bg-transparent text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300',
  danger:
    'bg-transparent text-red-600 hover:bg-red-600/10 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/15 dark:hover:text-red-300',
} as const;

const sizeClasses = {
  s: 'size-7',
  m: 'size-9',
  l: 'size-11',
} as const;

export function IconButton({
  label,
  variant = 'ghost',
  size = 'm',
  children,
  className,
  render,
  nativeButton = render ? false : undefined,
  ...rest
}: IconButtonProps) {
  return (
    <BaseButton
      aria-label={label}
      render={render}
      nativeButton={nativeButton}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg transition outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 active:scale-95 disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {children}
    </BaseButton>
  );
}
