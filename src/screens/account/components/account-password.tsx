'use client';

import {
  clearServerErrors,
  CodeField,
  FormShell,
  getServerErrorMessage,
  PasswordField,
  setServerError,
  SubmitButton,
} from '@/features/form';
import { useUserMe } from '@/screens/auth';
import { Button, FieldGroup, Skeleton } from '@/shared/ui';
import { type FC, useState } from 'react';
import { CircleCheckIcon, KeyRoundIcon } from 'lucide-react';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { useForm } from '@tanstack/react-form';
import { useConfirmPasswordChange, useRequestPasswordChange } from '../hooks/mutations';

const passwordChangeFormSchema = z
  .object({
    currentPassword: z.string().min(8, 'Минимальная длина 8 символов').max(32, 'Максимальная длина 32 символа'),
    newPassword: z.string().min(8, 'Минимальная длина 8 символов').max(32, 'Максимальная длина 32 символа'),
    passwordConfirm: z.string().min(8, 'Минимальная длина 8 символов').max(32, 'Максимальная длина 32 символа'),
  })
  .refine(value => value.newPassword === value.passwordConfirm, {
    message: 'Пароли не совпадают',
    path: ['passwordConfirm'],
  });

const passwordChangeCodeSchema = z.object({
  code: z.string().trim().length(6, 'Код состоит из шести символов'),
});

type PasswordChangeFormSchema = z.infer<typeof passwordChangeFormSchema>;
type PasswordChangeCodeSchema = z.infer<typeof passwordChangeCodeSchema>;

type Step = 'idle' | 'request' | 'confirm';

const PasswordChangeRequestForm: FC<{ onRequested: () => void; onCancel: () => void }> = ({
  onRequested,
  onCancel,
}) => {
  const requestPasswordChange = useRequestPasswordChange();

  const form = useForm({
    defaultValues: { currentPassword: '', newPassword: '', passwordConfirm: '' } as PasswordChangeFormSchema,
    validators: { onChange: passwordChangeFormSchema },
    onSubmit: async ({ value }) => {
      clearServerErrors(form, ['currentPassword', 'newPassword']);

      try {
        await requestPasswordChange.mutateAsync({
          currentPassword: value.currentPassword,
          newPassword: value.newPassword,
        });
        onRequested();
      } catch (error) {
        setServerError(
          form,
          'currentPassword',
          getServerErrorMessage(
            error,
            {
              401: 'Неверный текущий пароль',
              400: 'Проверьте введённые данные',
            },
            'Не удалось отправить код, попробуйте позже',
          ),
        );
      }
    },
  });

  return (
    <FormShell form={form} className='flex flex-col gap-2 rounded-xl border bg-muted/20 p-3'>
      <FieldGroup>
        <PasswordField
          form={form}
          name='currentPassword'
          label='Текущий пароль'
          autoComplete='current-password'
          placeholder='Введите текущий пароль'
        />
        <PasswordField
          form={form}
          name='newPassword'
          label='Новый пароль'
          autoComplete='new-password'
          placeholder='Минимум 8 символов'
        />
        <PasswordField
          form={form}
          name='passwordConfirm'
          label='Повторите новый пароль'
          autoComplete='new-password'
          placeholder='Повторите пароль'
        />
        <div className='flex flex-col gap-2 sm:flex-row'>
          <SubmitButton form={form} className='flex-1'>
            Отправить код
          </SubmitButton>
          <Button type='button' variant='secondary' className='flex-1' onClick={onCancel}>
            Отмена
          </Button>
        </div>
      </FieldGroup>
    </FormShell>
  );
};

const PasswordChangeConfirmForm: FC<{ emailAddress: string; onConfirmed: () => void; onBack: () => void }> = ({
  emailAddress,
  onConfirmed,
  onBack,
}) => {
  const confirmPasswordChange = useConfirmPasswordChange();

  const form = useForm({
    defaultValues: { code: '' } as PasswordChangeCodeSchema,
    validators: { onChange: passwordChangeCodeSchema },
    onSubmit: async ({ value }) => {
      clearServerErrors(form, ['code']);

      try {
        await confirmPasswordChange.mutateAsync({ code: value.code.trim() });
        onConfirmed();
      } catch (error) {
        setServerError(
          form,
          'code',
          getServerErrorMessage(
            error,
            {
              401: 'Неверный или истёкший код',
              400: 'Запрос устарел, начните заново',
            },
            'Не удалось изменить пароль, попробуйте позже',
          ),
        );
      }
    },
  });

  return (
    <FormShell form={form} className='flex flex-col gap-2 rounded-xl border bg-muted/20 p-3'>
      <FieldGroup>
        <p className='text-xs text-muted-foreground'>
          Мы отправили код на <span className='font-medium text-foreground'>{emailAddress}</span>
        </p>
        <CodeField
          form={form}
          name='code'
          label='Код из письма'
          actions={
            <>
              <SubmitButton form={form} className='flex-1 sm:flex-none'>
                Подтвердить
              </SubmitButton>
              <Button type='button' variant='secondary' className='flex-1 sm:flex-none' onClick={onBack}>
                Назад
              </Button>
            </>
          }
        />
      </FieldGroup>
    </FormShell>
  );
};

export const AccountPassword: FC = () => {
  const { data: user, isLoading } = useUserMe();
  const [step, setStep] = useState<Step>('idle');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className='flex flex-col gap-2'>
        <Skeleton className='h-3 w-12' />
        <Skeleton className='h-5 w-24' />
      </div>
    );
  }

  if (!user) {
    return notFound();
  }

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex items-center justify-between gap-3'>
        <div className='flex w-full min-w-0 flex-col gap-1'>
          <span className='text-xs font-medium text-muted-foreground'>Пароль</span>
          <span className='truncate font-medium'>••••••••</span>
        </div>
        {step === 'idle' && (
          <Button
            variant='outline'
            size='sm'
            className='gap-1.5'
            onClick={() => {
              setSuccessMessage(null);
              setStep('request');
            }}
          >
            <KeyRoundIcon className='size-4' />
            Изменить
          </Button>
        )}
      </div>

      {step === 'request' && (
        <PasswordChangeRequestForm onCancel={() => setStep('idle')} onRequested={() => setStep('confirm')} />
      )}

      {step === 'confirm' && (
        <PasswordChangeConfirmForm
          emailAddress={user.emailAddress}
          onBack={() => setStep('request')}
          onConfirmed={() => {
            setSuccessMessage('Пароль изменён');
            setStep('idle');
          }}
        />
      )}

      {successMessage && (
        <p className='flex items-center gap-1.5 text-xs text-muted-foreground'>
          <CircleCheckIcon className='size-3.5 text-primary' />
          {successMessage}
        </p>
      )}
    </div>
  );
};
