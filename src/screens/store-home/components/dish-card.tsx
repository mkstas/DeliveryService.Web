'use client';

import type { Dish } from '@/shared/api';
import { getDishImageUrl, getRestaurantImageUrl, ROUTES } from '@/shared/config';
import { Badge, Card, CardContent } from '@/shared/ui';
import { ImageIcon, StoreIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type DishCardProps = {
  dish: Dish;
  restaurantName?: string;
  restaurantImageName?: string | null;
  categoryName?: string;
};

export const DishCard = ({ dish, restaurantName, restaurantImageName, categoryName }: DishCardProps) => {
  const imageUrl = getDishImageUrl(dish.imageUrl);
  const restaurantImageUrl = getRestaurantImageUrl(restaurantImageName);

  return (
    <Link
      href={ROUTES.DISH(dish.id)}
      aria-label={`Открыть блюдо «${dish.name}»`}
      className='group block h-full rounded-xl transition-transform outline-none hover:-translate-y-1 focus-visible:-translate-y-1'
    >
      <Card
        size='sm'
        className='h-full gap-0 overflow-hidden pt-0 transition-colors group-hover:border-primary group-focus-visible:border-primary'
      >
        <div className='relative aspect-4/3 w-full overflow-hidden border-b'>
          {imageUrl ? (
            <Image
              loading='eager'
              src={imageUrl}
              alt={dish.name}
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw'
              className='object-cover'
              unoptimized
            />
          ) : (
            <div className='flex size-full items-center justify-center'>
              <ImageIcon className='size-6 text-muted-foreground' />
            </div>
          )}
          <span className='absolute right-2 bottom-2 rounded-full border bg-background px-2.5 py-1 text-xs font-semibold'>
            {dish.price.toLocaleString('ru-RU')} руб.
          </span>
        </div>

        <CardContent className='flex flex-1 flex-col gap-2 pt-4'>
          <h3 className='leading-snug font-medium'>{dish.name}</h3>
          {dish.description && <p className='line-clamp-2 text-sm text-muted-foreground'>{dish.description}</p>}
          <div className='mt-auto flex flex-wrap items-center gap-1.5 pt-1'>
            {restaurantName && (
              <div className='flex min-w-0 items-center gap-1.5'>
                <div className='relative size-5 shrink-0 overflow-hidden rounded-md bg-muted'>
                  {restaurantImageUrl ? (
                    <Image src={restaurantImageUrl} alt='' fill sizes='20px' className='object-cover' unoptimized />
                  ) : (
                    <div className='flex size-full items-center justify-center'>
                      <StoreIcon className='size-3 text-muted-foreground' />
                    </div>
                  )}
                </div>
                <Badge variant='secondary' className='max-w-full truncate'>
                  {restaurantName}
                </Badge>
              </div>
            )}
            {categoryName && (
              <Badge variant='outline' className='max-w-full truncate'>
                {categoryName}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
