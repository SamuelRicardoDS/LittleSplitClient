// src/components/auth/CreateUserForm.tsx
'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import Input from '@/components/auth/Input'; // ajuste se o path for diferente
import SubmitButton from '@/components/auth/SubmitButton';
import { CreateUserSchema, type CreateUserForm } from '@/validators/createUser';
import api from '@/services/api';

type ServerErrorField = { message: string; field?: string };

export default function CreateUserForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserForm>({
    resolver: zodResolver(CreateUserSchema),
  });

  const [globalMessage, setGlobalMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function onSubmit(data: CreateUserForm) {
    setGlobalMessage(null);

    try {
      const res = await api.post('/users/create', {
        username: data.username,
        email: data.email,
        password: data.password,
      });

      const payload = await res.data();

        if (payload.errors && Array.isArray(payload.errors)) {
            (payload.errors as ServerErrorField[]).forEach((err) => {
                if (err.field) {
                    setError(err.field as keyof CreateUserForm, { type: 'server', message: err.message });
                }
            });
            setGlobalMessage({ type: 'error', text: 'Existem erros no formulário. Verifique os campos.' });
            return;
        }
        
        if (payload.message) {
            setGlobalMessage({ type: 'error', text: payload.message });
            return;
        }

      setGlobalMessage({ type: 'success', text: 'Conta criada com sucesso! Você já pode entrar.' });
      reset();
    } catch (err) {
      console.error('Erro criando usuário:', err);
      setGlobalMessage({ type: 'error', text: 'Erro de rede. Verifique conexão e tente novamente.' });
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      className="space-y-4"
    >
      {globalMessage ? (
        <div
          role="alert"
          className={`px-3 py-2 rounded-md text-sm ${globalMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}
        >
          {globalMessage.text}
        </div>
      ) : null}

      <Input
        label="Nome"
        placeholder="Seu nome"
        type="text"
        {...register('username')}
        error={errors.username?.message as string | undefined}
      />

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

      <Input
        label="Confirmar senha"
        placeholder="••••••••"
        type="password"
        {...register('confirmPassword')}
        error={errors.confirmPassword?.message as string | undefined}
      />

      <SubmitButton loading={isSubmitting}>Criar conta</SubmitButton>

      <div className="text-center text-xs text-muted">
        <span>Já tem uma conta? </span>
        <a href="/login" className="font-medium text-primary-700 hover:underline">
          Entrar
        </a>
      </div>
    </motion.form>
  );
}
