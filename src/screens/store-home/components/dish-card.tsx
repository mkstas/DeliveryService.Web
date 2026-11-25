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
      className='block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring'
    >
      <Card size='sm' className='h-full pt-0'>
        <div className='relative aspect-[4/3] w-full overflow-hidden bg-muted'>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={dish.name}
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
              className='object-cover'
              unoptimized
            />
          ) : (
            <div className='flex size-full items-center justify-center'>
              <ImageIcon className='size-8 text-muted-foreground' />
            </div>
          )}
        </div>
        <CardContent className='flex flex-1 flex-col gap-2'>
          <div className='flex items-start justify-between gap-2'>
            <h3 className='leading-snug font-medium'>{dish.name}</h3>
            <span className='shrink-0 font-semibold'>{dish.price.toLocaleString('ru-RU')} руб.</span>
          </div>
          {dish.description && <p className='line-clamp-2 text-sm text-muted-foreground'>{dish.description}</p>}
          <div className='mt-auto flex flex-wrap items-center gap-1.5 pt-1'>
            {restaurantName && (
              <div className='flex items-center gap-1.5'>
                <div className='relative size-5 shrink-0 overflow-hidden rounded-full bg-muted'>
                  {restaurantImageUrl ? (
                    <Image src={restaurantImageUrl} alt='' fill sizes='20px' className='object-cover' unoptimized />
                  ) : (
                    <div className='flex size-full items-center justify-center'>
                      <StoreIcon className='size-3 text-muted-foreground' />
                    </div>
                  )}
                </div>
                <Badge variant='secondary'>{restaurantName}</Badge>
              </div>
            )}
            {categoryName && <Badge variant='outline'>{categoryName}</Badge>}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
