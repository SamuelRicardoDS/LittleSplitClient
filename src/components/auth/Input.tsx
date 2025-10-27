'use client';
import React from 'react';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string | null;
};

export default function Input({ label, error, ...props }: Props) {
  return (
    <label className="block text-sm">
      {label && <div className="mb-1 text-xs text-muted">{label}</div>}
      <input
        {...props}
        className='w-full px-4 py-2 rounded-md border border-gray-200 bg-white text-sm text-black outline-none transition-shadow focus:input-shadow'
      />
      {error && <div className="mt-1 text-xs text-red-500">{error}</div>}
    </label>
  );
}
