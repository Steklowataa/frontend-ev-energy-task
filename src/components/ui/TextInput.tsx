import type { InputHTMLAttributes } from 'react';

export function TextInput({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-field border border-panel-edge bg-surface px-4 py-3 font-semibold text-primary outline-none placeholder:text-primary/70 focus:ring-2 focus:ring-primary ${className}`}
      {...props}
    />
  );
}