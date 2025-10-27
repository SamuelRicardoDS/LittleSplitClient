'use client';
import React from 'react';

export default function SidebarVisual() {
  return (
    <div className="h-full p-8 flex flex-col justify-between text-white">
      <div>
        <div className="mb-6">
          <div className="text-2xl font-bold">Rachadinha</div>
          <div className="text-sm opacity-90">Organize seus grupos e despesas</div>
        </div>

        <div className="space-y-3">
          <div className="w-48 h-3 rounded-full bg-white/20" />
          <div className="w-36 h-3 rounded-full bg-white/15" />
          <div className="w-40 h-3 rounded-full bg-white/10" />
        </div>
      </div>

      <div className="text-sm opacity-90">
        <div className="mb-2">Bem-vindo de volta 👋</div>
        <div>Faça login para continuar</div>
      </div>
    </div>
  );
}
