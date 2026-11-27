'use client';

import { getDishImageUrl } from '@/shared/config';
import { Button, Card, CardContent } from '@/shared/ui';
import { ImageIcon, MinusIcon, PlusIcon, StoreIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import { useRemoveCartItem, useUpdateCartItem } from '../hooks/mutations';
import type { CartLine } from '../hooks/queries';

type CartLineCardProps = {
  line: CartLine;
};

export const CartLineCard = ({ line }: CartLineCardProps) => {
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();

  const imageUrl = getDishImageUrl(line.imageUrl);
  const isBusy = updateCartItem.isPending || removeCartItem.isPending;

  const changeQuantity = (nextQuantity: number) => {
    if (nextQuantity < 1) {
      removeCartItem.mutate(line.id);
      return;
    }

    updateCartItem.mutate({ id: line.id, quantity: nextQuantity });
  };

  return (
    <Card size='sm' className='py-2'>
      <CardContent className='flex items-start gap-3'>
        <div className='relative size-16 shrink-0 overflow-hidden rounded-md bg-muted'>
          {imageUrl ? (
            <Image src={imageUrl} alt={line.name} fill sizes='64px' className='object-cover' unoptimized />
          ) : (
            <div className='flex size-full items-center justify-center'>
              <ImageIcon className='size-5 text-muted-foreground' />
            </div>
          )}
        </div>

        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <div className='flex items-start justify-between gap-2'>
            <h3 className='leading-snug font-medium'>{line.name}</h3>
            <span className='shrink-0 font-semibold'>{line.lineTotal.toLocaleString('ru-RU')} руб.</span>
          </div>

          {line.restaurantName && (
            <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
              <StoreIcon className='size-3.5 shrink-0' />
              <span className='truncate'>{line.restaurantName}</span>
            </div>
          )}

          <span className='text-xs text-muted-foreground'>{line.price.toLocaleString('ru-RU')} руб. за шт.</span>

          <div className='mt-1 flex items-center justify-between gap-2'>
            <div className='flex items-center gap-1'>
              <Button
                type='button'
                variant='outline'
                size='icon-xs'
                aria-label={`Уменьшить количество «${line.name}»`}
                disabled={isBusy}
                onClick={() => changeQuantity(line.quantity - 1)}
              >
                <MinusIcon />
              </Button>
              <span className='min-w-8 text-center text-sm font-medium tabular-nums'>{line.quantity}</span>
              <Button
                type='button'
                variant='outline'
                size='icon-xs'
                aria-label={`Увеличить количество «${line.name}»`}
                disabled={isBusy}
                onClick={() => changeQuantity(line.quantity + 1)}
              >
                <PlusIcon />
              </Button>
            </div>

            <Button
              type='button'
              variant='ghost'
              size='icon-xs'
              aria-label={`Удалить «${line.name}» из корзины`}
              disabled={isBusy}
              onClick={() => removeCartItem.mutate(line.id)}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};