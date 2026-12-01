'use client';

import {
  clearServerErrors,
  CodeField,
  FormShell,
  getServerErrorMessage,
  setServerError,
  SubmitButton,
  TextField,
} from '@/features/form';
import { useUserMe } from '@/screens/auth';
import { Button, FieldGroup, Skeleton } from '@/shared/ui';
import { type FC, useState } from 'react';
import { CircleCheckIcon, MailIcon, PencilIcon } from 'lucide-react';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { useForm } from '@tanstack/react-form';
import { useConfirmEmailChange, useRequestEmailChange } from '../hooks/mutations';

const emailChangeFormSchema = z.object({
  newEmailAddress: z.email('Неверный формат эл. почты').max(254, 'Максимальная длина 254 символа'),
});

const emailChangeCodeSchema = z.object({
  code: z.string().trim().length(6, 'Код состоит из шести символов'),
});

type EmailChangeFormSchema = z.infer<typeof emailChangeFormSchema>;
type EmailChangeCodeSchema = z.infer<typeof emailChangeCodeSchema>;

type Step = 'idle' | 'request' | 'confirm';

const EmailChangeRequestForm: FC<{ onRequested: (emailAddress: string) => void; onCancel: () => void }> = ({
  onRequested,
  onCancel,
}) => {
  const requestEmailChange = useRequestEmailChange();

  const form = useForm({
    defaultValues: { newEmailAddress: '' } as EmailChangeFormSchema,
    validators: { onChange: emailChangeFormSchema },
    onSubmit: async ({ value }) => {
      clearServerErrors(form, ['newEmailAddress']);

      const newEmailAddress = value.newEmailAddress.trim();

      try {
        await requestEmailChange.mutateAsync({ newEmailAddress });
        onRequested(newEmailAddress);
      } catch (error) {
        setServerError(
          form,
          'newEmailAddress',
          getServerErrorMessage(
            error,
            {
              409: 'Этот адрес уже используется другим аккаунтом',
              400: 'Проверьте адрес электронной почты',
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
        <TextField
          form={form}
          name='newEmailAddress'
          label='Новая электронная почта'
          icon={MailIcon}
          type='email'
          autoComplete='email'
          placeholder='example@mail.com'
          actions={
            <>
              <SubmitButton form={form} className='flex-1 sm:flex-none'>
                Отправить код
              </SubmitButton>
              <Button type='button' variant='secondary' className='flex-1 sm:flex-none' onClick={onCancel}>
                Отмена
              </Button>
            </>
          }
        />
      </FieldGroup>
    </FormShell>
  );
};

const EmailChangeConfirmForm: FC<{
  emailAddress: string;
  onConfirmed: () => void;
  onBack: () => void;
}> = ({ emailAddress, onConfirmed, onBack }) => {
  const confirmEmailChange = useConfirmEmailChange();

  const form = useForm({
    defaultValues: { code: '' } as EmailChangeCodeSchema,
    validators: { onChange: emailChangeCodeSchema },
    onSubmit: async ({ value }) => {
      clearServerErrors(form, ['code']);

      try {
        await confirmEmailChange.mutateAsync({ newEmailAddress: emailAddress, code: value.code.trim() });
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
            'Не удалось подтвердить адрес, попробуйте позже',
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

export const AccountEmail: FC = () => {
  const { data: user, isLoading } = useUserMe();
  const [step, setStep] = useState<Step>('idle');
  const [pendingEmailAddress, setPendingEmailAddress] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className='flex flex-col gap-2'>
        <Skeleton className='h-3 w-12' />
        <Skeleton className='h-5 w-40' />
      </div>
    );
  }

  if (!user) {
    return notFound();
  }

  const cancel = () => {
    setStep('idle');
    setPendingEmailAddress('');
  };

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex items-center justify-between gap-3'>
        <div className='flex w-full min-w-0 flex-col gap-1'>
          <span className='text-xs font-medium text-muted-foreground'>Электронная почта</span>
          {step === 'idle' ? (
            <span className='truncate font-medium'>{user.emailAddress}</span>
          ) : step === 'request' ? (
            <span className='text-sm text-muted-foreground'>Укажите новый адрес — на него придёт код</span>
          ) : (
            <span className='text-sm text-muted-foreground'>Подтвердите новый адрес кодом из письма</span>
          )}
        </div>
        {step === 'idle' && (
          <Button
            variant='ghost'
            size='icon-sm'
            aria-label='Изменить электронную почту'
            title='Изменить электронную почту'
            onClick={() => {
              setSuccessMessage(null);
              setStep('request');
            }}
          >
            <PencilIcon />
          </Button>
        )}
      </div>

      {step === 'request' && (
        <EmailChangeRequestForm
          onCancel={cancel}
          onRequested={emailAddress => {
            setPendingEmailAddress(emailAddress);
            setStep('confirm');
          }}
        />
      )}

      {step === 'confirm' && (
        <EmailChangeConfirmForm
          emailAddress={pendingEmailAddress}
          onBack={() => setStep('request')}
          onConfirmed={() => {
            setSuccessMessage('Адрес электронной почты изменён');
            cancel();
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
