'use client';
import React from 'react';
import { motion } from 'framer-motion';

type Props = React.ComponentProps<typeof motion.button> & {
  loading?: boolean;
};

export default function SubmitButton({
  children,
  loading,
  className,
  disabled,
  ...props
}: Props) {
  const safeChildren = children as unknown as React.ReactNode;

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      {...props}
      className={`${className ?? ''} w-full py-2 rounded-md text-white font-medium shadow-sm`}
      style={{
        background: 'linear-gradient(90deg, var(--panel-purple), var(--panel-purple-dark))',
      }}
      disabled={loading || disabled}
    >
      <div className="flex justify-center items-center gap-2">
        {loading ? (
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" strokeOpacity="0.15" />
            <path d="M22 12c0-5.523-4.477-10-10-10" />
          </svg>
        ) : null}
        {/* Uso do cast para evitar o erro de tipagem */}
        <span>{safeChildren}</span>
      </div>
    </motion.button>
  );
}
