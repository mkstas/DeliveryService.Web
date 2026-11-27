'use client';

import { useCartSummary, useRemoveCartItem } from '@/screens/cart';
import { ROUTES } from '@/shared/config';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { Button, Card, CardContent, CardHeader, CardTitle, FieldGroup, Separator, Skeleton } from '@/shared/ui';
import {
  clearServerErrors,
  FormShell,
  getServerErrorMessage,
  setServerError,
  SubmitButton,
  TextareaField,
  TextField,
} from '@/features/form';
import { ShoppingCartIcon, StoreIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from '@tanstack/react-form';
import { useCreateOrder } from '../hooks/mutations';

const checkoutFormSchema = z.object({
  address: z.string().trim().min(1, 'Укажите адрес доставки').max(256, 'Максимальная длина 256 символов'),
  comment: z.string().trim().max(1024, 'Максимальная длина 1024 символа'),
});

type CheckoutFormSchema = z.infer<typeof checkoutFormSchema>;

const ORDER_INITIAL_STATUS = 'Created';

const CheckoutForm = ({ cost, details }: { cost: number; details: { dishId: string; quantity: number }[] }) => {
  const router = useRouter();
  const createOrder = useCreateOrder();
  const removeCartItem = useRemoveCartItem();
  const { summary } = useCartSummary();

  const form = useForm({
    defaultValues: { address: '', comment: '' } as CheckoutFormSchema,
    validators: { onChange: checkoutFormSchema },
    onSubmit: async ({ value }) => {
      clearServerErrors(form, ['address']);

      try {
        await createOrder.mutateAsync({
          status: ORDER_INITIAL_STATUS,
          address: value.address.trim(),
          cost,
          details,
          comment: value.comment.trim() || null,
        });

        await Promise.all((summary?.lines ?? []).map(line => removeCartItem.mutateAsync(line.id)));

        router.push(ROUTES.STORE);
      } catch (error) {
        setServerError(
          form,
          'address',
          getServerErrorMessage(error, {}, 'Не удалось оформить заказ, попробуйте позже'),
        );
      }
    },
  });

  return (
    <FormShell form={form}>
      <FieldGroup>
        <TextField
          form={form}
          name='address'
          label='Адрес доставки'
          icon={StoreIcon}
          autoComplete='street-address'
          placeholder='Улица, дом, квартира'
        />
        <TextareaField form={form} name='comment' label='Комментарий к заказу' maxLength={1024} />
        <SubmitButton form={form} size='lg' className='w-full'>
          Подтвердить заказ
        </SubmitButton>
      </FieldGroup>
    </FormShell>
  );
};

export const CheckoutScreen = () => {
  const { data: user, isLoading: isLoadingUser } = useUserMe();
  const { summary, isLoading } = useCartSummary();

  if (isLoadingUser || isLoading) {
    return (
      <div className='mx-auto flex w-full max-w-2xl flex-col gap-4'>
        <Skeleton className='h-8 w-48' />
        <Skeleton className='h-40 w-full rounded-xl' />
      </div>
    );
  }

  if (!user) {
    return (
      <div className='mx-auto flex w-full max-w-md flex-col items-center gap-3 py-12 text-center'>
        <div className='flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground'>
          <ShoppingCartIcon className='size-6' />
        </div>
        <p className='font-medium'>Войдите, чтобы оформить заказ</p>
        <Button render={<Link href={ROUTES.LOGIN} />}>Войти</Button>
      </div>
    );
  }

  const lines = summary?.lines ?? [];
  const totalCost = summary?.totalCost ?? 0;

  if (lines.length === 0) {
    return (
      <div className='mx-auto flex w-full max-w-md flex-col items-center gap-3 py-12 text-center'>
        <div className='flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground'>
          <ShoppingCartIcon className='size-6' />
        </div>
        <p className='font-medium'>Корзина пуста</p>
        <p className='text-sm text-muted-foreground'>Добавьте блюда в корзину, чтобы оформить заказ.</p>
        <Button render={<Link href={ROUTES.STORE} />}>Перейти в меню</Button>
      </div>
    );
  }

  const details = lines.map(line => ({ dishId: line.dishId, quantity: line.quantity }));

  return (
    <div className='flex w-full flex-col gap-6'>
      <h1 className='text-2xl font-bold'>Оформление заказа</h1>

      <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]'>
        <Card>
          <CardHeader className='border-b'>
            <CardTitle>Данные доставки</CardTitle>
          </CardHeader>
          <CardContent>
            <CheckoutForm cost={totalCost} details={details} />
          </CardContent>
        </Card>

        <Card className='h-fit lg:sticky lg:top-4'>
          <CardHeader className='border-b'>
            <CardTitle>Ваш заказ</CardTitle>
          </CardHeader>
          <CardContent className='flex flex-col gap-3'>
            <ul className='flex flex-col gap-2'>
              {lines.map(line => (
                <li key={line.id} className='flex items-start justify-between gap-3 text-sm'>
                  <span className='min-w-0'>
                    <span className='block truncate'>{line.name}</span>
                    <span className='block text-xs text-muted-foreground'>{line.quantity} шт.</span>
                  </span>
                  <span className='shrink-0 tabular-nums'>{line.lineTotal.toLocaleString('ru-RU')} руб.</span>
                </li>
              ))}
            </ul>
            <Separator />
            <div className='flex items-center justify-between gap-2'>
              <span className='text-muted-foreground'>Итого</span>
              <span className='text-lg font-semibold tabular-nums'>
                {totalCost.toLocaleString('ru-RU')} руб.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};