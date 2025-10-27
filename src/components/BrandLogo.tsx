'use client';
import React from 'react';

export default function BrandLogo({ size = 36 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden
        className="rounded-md"
        style={{
          background: 'linear-gradient(135deg, var(--panel-purple), var(--panel-purple-dark))',
          width: size,
          height: size,
          boxShadow: '0 6px 18px rgba(122,86,255,0.18)',
        }}
      />
      <div>
        <div className="text-xl font-semibold">Rachadinha</div>
        <div className="text-xs text-muted">Gerencie suas despesas</div>
      </div>
    </div>
  );
}
