import type { InputHTMLAttributes } from 'react';

export function TextInput({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`md:w-full w-[300px] rounded-[5px] md:rounded-field border border-panel-edge bg-surface px-4 py-2 md:py-3 font-regular md:font-semibold text-[12px] md:text-[16px] text-primary outline-none placeholder:text-primary/70 focus:ring-2 focus:ring-primary ${className}`}
      {...props}
    />
  );
}