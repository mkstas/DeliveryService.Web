'use client';

import { ROUTES } from '@/shared/config';
import { useUserMe } from '@/shared/lib/auth/hooks';
import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Separator,
  Skeleton,
} from '@/shared/ui';
import { ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCartSummary } from '../hooks/queries';
import { CartLineCard } from './cart-line-card';

export const CartSheet = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: user, isLoading: isLoadingUser } = useUserMe();
  const { summary, isLoading } = useCartSummary();

  const isAuthenticated = Boolean(user);
  const totalCost = summary?.totalCost ?? 0;
  const totalQuantity = summary?.totalQuantity ?? 0;
  const lines = summary?.lines ?? [];
  const hasItems = lines.length > 0;

  const goToCheckout = () => {
    setOpen(false);
    router.push(ROUTES.CHECKOUT);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant='secondary' size='sm' className='gap-2 pl-2' />}
        aria-label='Открыть корзину'
        title='Корзина'
      >
        <ShoppingCartIcon />
        <span className='tabular-nums'>{totalCost.toLocaleString('ru-RU')} руб.</span>
        {totalQuantity > 0 && (
          <span className='-mr-0.5 inline-flex min-w-5 items-center justify-center rounded-md bg-primary px-1.5 text-xs font-semibold text-primary-foreground tabular-nums'>
            {totalQuantity}
          </span>
        )}
      </SheetTrigger>

      <SheetContent side='right' className='w-full sm:max-w-md'>
        <SheetHeader className='border-b'>
          <SheetTitle>Корзина</SheetTitle>
          <SheetDescription className='sr-only'>Позиции корзины и оформление заказа</SheetDescription>
        </SheetHeader>

        <div className='flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4'>
          {isLoadingUser || (isAuthenticated && isLoading) ? (
            Array.from({ length: 2 }, (_, index) => <Skeleton key={index} className='h-24 w-full rounded-lg' />)
          ) : !isAuthenticated ? (
            <div className='flex flex-col items-center gap-3 py-10 text-center'>
              <div className='flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground'>
                <ShoppingCartIcon className='size-6' />
              </div>
              <p className='font-medium'>Войдите, чтобы пользоваться корзиной</p>
              <p className='text-sm text-muted-foreground'>Добавляйте блюда в корзину после входа в аккаунт.</p>
              <Button render={<Link href={ROUTES.LOGIN} />} onClick={() => setOpen(false)}>
                Войти
              </Button>
            </div>
          ) : !hasItems ? (
            <div className='flex flex-col items-center gap-3 py-10 text-center'>
              <div className='flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground'>
                <ShoppingCartIcon className='size-6' />
              </div>
              <p className='font-medium'>Корзина пуста</p>
              <p className='text-sm text-muted-foreground'>Выберите блюда в меню, чтобы добавить их в корзину.</p>
            </div>
          ) : (
            lines.map(line => <CartLineCard key={line.id} line={line} />)
          )}
        </div>

        <SheetFooter className='border-t'>
          <div className='flex items-center justify-between gap-2 text-sm'>
            <span className='text-muted-foreground'>Итого</span>
            <span className='text-lg font-semibold tabular-nums'>{totalCost.toLocaleString('ru-RU')} руб.</span>
          </div>
          <Separator />
          <Button size='lg' className='w-full' disabled={!hasItems} onClick={goToCheckout}>
            Оформить заказ
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};