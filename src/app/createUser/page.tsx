// src/app/createUser/page.tsx
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import SidebarVisual from '@/components/SideBarVisual';
import BrandLogo from '@/components/BrandLogo';
import CreateUserForm from '@/components/createUser/CreateUserForm';

export default function CreateUserPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left purple panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="hidden md:flex rounded-lg overflow-hidden"
          style={{
            background: 'linear-gradient(180deg,var(--panel-purple), var(--panel-purple-dark))',
            color: 'white',
            boxShadow: '0 12px 40px rgba(90,61,255,0.12)',
          }}
        >
          <SidebarVisual />
        </motion.div>

        {/* Right card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="bg-card rounded-lg p-8 md:p-10 shadow-card"
        >
          <div className="mb-6">
            <BrandLogo />
          </div>

          <h2 className="text-2xl font-semibold mb-2">Criar conta</h2>
          <p className="text-sm text-muted mb-6">
            Preencha os dados para criar sua conta. Use um e-mail válido e uma senha forte.
          </p>

          <CreateUserForm />
        </motion.div>
      </div>
    </div>
  );
}
