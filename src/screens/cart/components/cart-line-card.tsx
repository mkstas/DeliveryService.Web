'use client';

import { getDishImageUrl } from '@/shared/config';
import { Button, Card, CardContent } from '@/shared/ui';
import { cn } from 'cn';
import { ImageIcon, MinusIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import {
  useRemoveAnonymousCartItem,
  useRemoveCartItem,
  useUpdateAnonymousCartItem,
  useUpdateCartItem,
} from '../hooks/mutations';
import type { CartLine } from '../hooks/queries';

type CartLineCardProps = {
  line: CartLine;
};

export const CartLineCard = ({ line }: CartLineCardProps) => {
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();
  const updateAnonymousCartItem = useUpdateAnonymousCartItem();
  const removeAnonymousCartItem = useRemoveAnonymousCartItem();

  const imageUrl = getDishImageUrl(line.imageUrl);
  const isBusy =
    updateCartItem.isPending ||
    removeCartItem.isPending ||
    updateAnonymousCartItem.isPending ||
    removeAnonymousCartItem.isPending;

  const remove = () => {
    if (line.isAnonymous) {
      removeAnonymousCartItem.mutate(line.dishId);
      return;
    }

    removeCartItem.mutate(line.id);
  };

  const changeQuantity = (nextQuantity: number) => {
    if (nextQuantity < 1) {
      remove();
      return;
    }

    if (line.isAnonymous) {
      updateAnonymousCartItem.mutate({ dishId: line.dishId, quantity: nextQuantity });
      return;
    }

    updateCartItem.mutate({ id: line.id, quantity: nextQuantity });
  };

  return (
    <Card size='sm' className='group border py-0 transition-colors hover:border-primary'>
      <CardContent className='flex items-start gap-3 p-3'>
        <div className='relative size-20 shrink-0 overflow-hidden rounded-lg border bg-muted'>
          {imageUrl ? (
            <Image src={imageUrl} alt={line.name} fill sizes='80px' className='object-cover' unoptimized />
          ) : (
            <div className='flex size-full items-center justify-center'>
              <ImageIcon className='size-6 text-muted-foreground' />
            </div>
          )}
        </div>

        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <div className='flex items-start justify-between gap-2'>
            <h3 className='leading-snug font-medium'>{line.name}</h3>
          </div>

          {line.restaurantName && (
            <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
              <span className='truncate'>{line.restaurantName}</span>
            </div>
          )}

          <div className='flex items-center justify-between gap-2'>
            <span className='text-xs text-muted-foreground'>{line.price.toLocaleString('ru-RU')} руб. за шт.</span>
            <span className='shrink-0 font-semibold tabular-nums'>{line.lineTotal.toLocaleString('ru-RU')} руб.</span>
          </div>

          <div className='mt-1 flex items-center justify-between gap-2'>
            <div className='flex items-center gap-1 rounded-xl bg-muted/70 p-0.5'>
              <Button
                type='button'
                variant='ghost'
                size='icon-xs'
                className='rounded-lg'
                aria-label={`Уменьшить количество «${line.name}»`}
                disabled={isBusy}
                onClick={() => changeQuantity(line.quantity - 1)}
              >
                <MinusIcon />
              </Button>
              <span className='min-w-7 text-center text-sm font-semibold tabular-nums'>{line.quantity}</span>
              <Button
                type='button'
                variant='ghost'
                size='icon-xs'
                className='rounded-lg'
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
              size='sm'
              className={cn(
                'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
                isBusy && 'opacity-50',
              )}
              aria-label={`Удалить «${line.name}» из корзины`}
              disabled={isBusy}
              onClick={remove}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
