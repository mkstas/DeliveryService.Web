'use client';

import { ROUTES } from '@/shared/config';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { Button, Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Skeleton } from '@/shared/ui';
import { type ReactElement, type ReactNode, useState } from 'react';
import { ArrowRightIcon, LogInIcon, ShoppingCartIcon, SparklesIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartSummary } from '../hooks/queries';
import { CartLineCard } from './cart-line-card';

const EmptyState = ({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) => (
  <div className='relative overflow-hidden rounded-xl border border-dashed p-6'>
    <div className='relative flex flex-col items-center gap-3 text-center'>
      <div className='flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary'>{icon}</div>
      <div className='flex flex-col gap-1'>
        <p className='font-medium'>{title}</p>
        <p className='text-sm text-muted-foreground'>{description}</p>
      </div>
      {action}
    </div>
  </div>
);

type CartSheetProps = {
  trigger?: ReactElement;
};

export const CartSheet = ({ trigger }: CartSheetProps = {}) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: user, isLoading: isLoadingUser } = useUserMe();
  const { summary, isLoading } = useCartSummary();

  const isAuthenticated = Boolean(user);
  const totalCost = summary?.totalCost ?? 0;
  const lines = summary?.lines ?? [];
  const hasItems = lines.length > 0;

  const goToCheckout = () => {
    setOpen(false);
    router.push(ROUTES.CHECKOUT);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {trigger ? (
        <SheetTrigger render={trigger} />
      ) : !isLoadingUser || !isLoading ? (
        <SheetTrigger
          render={<Button variant='default' size='sm' className='pl-2' />}
          aria-label='Открыть корзину'
          title='Корзина'
        >
          <ShoppingCartIcon />
          <span className='tabular-nums'>{totalCost.toLocaleString('ru-RU')} руб.</span>
        </SheetTrigger>
      ) : (
        <Skeleton className='h-7 w-24' />
      )}

      <SheetContent side='right' className='w-full gap-0 sm:max-w-md'>
        <SheetHeader className='relative overflow-hidden border-b'>
          <div className='relative flex items-center gap-3 pr-9'>
            <div className='flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
              <ShoppingCartIcon className='size-5' />
            </div>
            <div className='flex min-w-0 flex-col'>
              <SheetTitle className='flex items-center gap-2'>Корзина</SheetTitle>
            </div>
          </div>
        </SheetHeader>

        <div className='flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4'>
          {isLoadingUser || (isAuthenticated && isLoading) ? (
            Array.from({ length: 2 }, (_, index) => (
              <div key={index} className='flex items-start gap-3 rounded-xl border p-3'>
                <Skeleton className='size-20 shrink-0 rounded-lg' />
                <div className='flex min-w-0 flex-1 flex-col gap-2'>
                  <div className='flex items-start justify-between gap-2'>
                    <Skeleton className='h-4 w-2/3' />
                    <Skeleton className='h-4 w-16' />
                  </div>
                  <Skeleton className='h-3 w-24' />
                  <Skeleton className='h-3 w-20' />
                  <div className='mt-1 flex items-center justify-between gap-2'>
                    <Skeleton className='h-7 w-24 rounded-full' />
                    <Skeleton className='size-6 rounded-full' />
                  </div>
                </div>
              </div>
            ))
          ) : !isAuthenticated ? (
            <EmptyState
              icon={<LogInIcon className='size-6' />}
              title='Войдите для добавления блюд в корзину'
              description='Добавляйте блюда в корзину после входа в аккаунт.'
              action={
                <Button
                  render={<Link href={ROUTES.LOGIN} />}
                  nativeButton={false}
                  onClick={() => setOpen(false)}
                  className='gap-2'
                >
                  Войти
                  <ArrowRightIcon className='size-4' />
                </Button>
              }
            />
          ) : !hasItems ? (
            <EmptyState
              icon={<ShoppingCartIcon className='size-6' />}
              title='Корзина пуста'
              description='Выберите блюда в меню'
              action={
                <Button
                  variant='outline'
                  render={<Link href={ROUTES.STORE} />}
                  nativeButton={false}
                  onClick={() => setOpen(false)}
                >
                  <SparklesIcon className='size-4' />
                  Перейти в меню
                </Button>
              }
            />
          ) : (
            lines.map(line => <CartLineCard key={line.id} line={line} />)
          )}
        </div>

        <SheetFooter className='border-t bg-muted/30 p-4'>
          <div className='flex items-center justify-between gap-2 rounded-xl border px-3 py-2'>
            <div className='flex flex-col'>
              <span className='text-xs text-muted-foreground'>Итого</span>
            </div>
            <span className='text-xl font-bold tabular-nums'>
              {isLoadingUser || isLoading ? (
                <Skeleton className='h-6 w-24' />
              ) : (
                `${totalCost.toLocaleString('ru-RU')} руб.`
              )}
            </span>
          </div>
          <Button size='lg' className='w-full' disabled={!hasItems} onClick={goToCheckout}>
            Оформить заказ
            <ArrowRightIcon className='size-4' />
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
