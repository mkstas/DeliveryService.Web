'use client';

import { ROUTES } from '@/shared/config';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { Button } from '@/shared/ui';
import { useState } from 'react';
import { LoaderCircleIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import { useAddCartItem } from '../hooks/mutations';

type AddToCartProps = {
  dishId: string;
  dishName: string;
};

export const AddToCart = ({ dishId, dishName }: AddToCartProps) => {
  const [quantity, setQuantity] = useState(1);
  const { data: user, isLoading } = useUserMe();
  const addCartItem = useAddCartItem();

  if (!isLoading && !user) {
    return (
      <Button render={<Link href={ROUTES.LOGIN} />} nativeButton={false} size='lg' className='w-full'>
        Войти, чтобы заказать
      </Button>
    );
  }

  return (
    <div className='flex items-center gap-2'>
      <div className='flex items-center gap-1 rounded-lg border p-1'>
        <Button
          type='button'
          variant='ghost'
          size='icon-xs'
          aria-label={`Уменьшить количество «${dishName}»`}
          disabled={quantity <= 1}
          onClick={() => setQuantity(current => Math.max(1, current - 1))}
        >
          <MinusIcon />
        </Button>
        <span className='min-w-8 text-center text-sm font-medium tabular-nums'>{quantity}</span>
        <Button
          type='button'
          variant='ghost'
          size='icon-xs'
          aria-label={`Увеличить количество «${dishName}»`}
          onClick={() => setQuantity(current => current + 1)}
        >
          <PlusIcon />
        </Button>
      </div>

      <Button
        size='lg'
        className='flex-1'
        disabled={addCartItem.isPending}
        onClick={() => addCartItem.mutate({ dishId, quantity })}
      >
        {addCartItem.isPending ? <LoaderCircleIcon className='animate-spin' /> : <ShoppingCartIcon />}В корзину
      </Button>
    </div>
  );
};
