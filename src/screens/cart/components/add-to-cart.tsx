'use client';

import type { Dish } from '@/shared/api';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { Button } from '@/shared/ui';
import { useState } from 'react';
import { LoaderCircleIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from 'lucide-react';
import { useAddAnonymousCartItem, useAddCartItem } from '../hooks/mutations';

type AddToCartProps = {
  dish: Dish;
  restaurantName?: string;
};

export const AddToCart = ({ dish, restaurantName }: AddToCartProps) => {
  const [quantity, setQuantity] = useState(1);
  const { data: user, isLoading: isLoadingUser } = useUserMe();
  const addCartItem = useAddCartItem();
  const addAnonymousCartItem = useAddAnonymousCartItem();

  const isAuthenticated = Boolean(user);
  const isPending = addCartItem.isPending || addAnonymousCartItem.isPending;

  const addToCart = () => {
    if (isAuthenticated) {
      addCartItem.mutate({ dishId: dish.id, quantity });
      return;
    }

    addAnonymousCartItem.mutate({
      dishId: dish.id,
      quantity,
      name: dish.name,
      price: dish.price,
      imageUrl: dish.imageUrl,
      restaurantName: restaurantName ?? '',
    });
  };

  return (
    <div className='flex items-center gap-2'>
      <div className='flex items-center gap-1 rounded-lg border p-1'>
        <Button
          type='button'
          variant='ghost'
          size='icon-xs'
          aria-label={`Уменьшить количество «${dish.name}»`}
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
          aria-label={`Увеличить количество «${dish.name}»`}
          onClick={() => setQuantity(current => current + 1)}
        >
          <PlusIcon />
        </Button>
      </div>

      <Button size='lg' className='flex-1' disabled={isLoadingUser || isPending} onClick={addToCart}>
        {isPending ? <LoaderCircleIcon className='animate-spin' /> : <ShoppingCartIcon />}В корзину
      </Button>
    </div>
  );
};
