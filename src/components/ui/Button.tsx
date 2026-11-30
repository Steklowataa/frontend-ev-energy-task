import type { ButtonHTMLAttributes } from 'react';

export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`cursor-pointer rounded-[10px] bg-button px-4.5 py-1.5 text-sm text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 md:rounded-button md:px-8 md:py-3 md:text-base md:font-medium ${className}`}
      {...props}
    />
  );
}