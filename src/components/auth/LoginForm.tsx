'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import Input from './Input';
import SubmitButton from './SubmitButton';
import { LoginSchema, type LoginForm as LoginFormType } from '@/validators/login';

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: zodResolver(LoginSchema),
  });

  async function onSubmit(data: LoginFormType) {
    await new Promise((res) => setTimeout(res, 900));
    console.log('login data:', data);
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      className="space-y-4"
    >
      <Input
        label="E-mail"
        placeholder="seu@exemplo.com"
        type="email"
        {...register('email')}
        error={errors.email?.message as string | undefined}
      />
      <Input
        label="Senha"
        placeholder="••••••••"
        type="password"
        {...register('password')}
        error={errors.password?.message as string | undefined}
      />

      <div className="flex items-center justify-between text-xs text-muted">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" className="h-3 w-3" />
          <span>Lembrar-me</span>
        </label>
        <a href="#" className="hover:underline">
          Esqueceu a senha?
        </a>
      </div>

      <SubmitButton loading={isSubmitting}>Entrar</SubmitButton>

      <div className="text-center text-xs text-muted">
        <span>Não tem uma conta? </span>
        <a href="/createUser" className="font-medium text-primary-700 hover:underline">
          Criar conta
        </a>
      </div>
    </motion.form>
  );
}
