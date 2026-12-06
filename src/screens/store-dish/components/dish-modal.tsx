'use client';

import { AddToCart } from '@/screens/cart';
import { useCategories } from '@/screens/categories';
import { useDish } from '@/screens/dishes';
import { useRestaurants } from '@/screens/restaurants';
import { getDishImageUrl, ROUTES } from '@/shared/config';
import { Badge, Dialog, DialogContent, DialogDescription, DialogTitle, Separator, Skeleton } from '@/shared/ui';
import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

type DishModalProps = {
  dishId: string;
  closeBehavior?: 'back' | 'push';
};

export const DishModal = ({ dishId, closeBehavior = 'push' }: DishModalProps) => {
  const router = useRouter();
  const { data: dish, isPending } = useDish(dishId);
  const { data: restaurants } = useRestaurants();
  const { data: categories } = useCategories();

  const close = () => {
    if (closeBehavior === 'back') {
      router.back();
      return;
    }

    router.push(ROUTES.STORE);
  };

  const imageUrl = getDishImageUrl(dish?.imageUrl ?? null);
  const restaurantName = restaurants?.find(restaurant => restaurant.id === dish?.restaurantId)?.name;
  const categoryName = categories?.find(category => category.id === dish?.categoryId)?.name;

  return (
    <Dialog
      open
      onOpenChange={open => {
        if (!open) {
          close();
        }
      }}
    >
      <DialogContent
        className='overflow-hidden sm:max-w-4xl'
        style={{ gap: 0, padding: 0, maxWidth: 'min(56rem, calc(100% - 2rem))' }}
      >
        {isPending ? (
          <div className='grid sm:grid-cols-2'>
            <DialogTitle className='sr-only'>Загрузка блюда</DialogTitle>
            <Skeleton className='min-h-72 rounded-none sm:rounded-l-xl' />
            <div className='flex flex-col gap-4 p-6'>
              <Skeleton className='h-7 w-2/3' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-4/5' />
              <Skeleton className='h-9 w-32' />
              <Skeleton className='h-6 w-1/2' />
            </div>
          </div>
        ) : !dish ? (
          <div className='flex flex-col items-center justify-center gap-2 p-12 text-center'>
            <DialogTitle>Блюдо не найдено</DialogTitle>
            <DialogDescription>Возможно, блюдо было удалено.</DialogDescription>
          </div>
        ) : (
          <div className='grid sm:grid-cols-2'>
            <div className='relative min-h-72 bg-muted sm:min-h-[28rem]'>
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={dish.name}
                  fill
                  sizes='(max-width: 640px) 100vw, 28rem'
                  className='object-contain'
                  unoptimized
                />
              ) : (
                <div className='flex size-full items-center justify-center'>
                  <ImageIcon className='size-10 text-muted-foreground' />
                </div>
              )}
            </div>

            <div className='flex min-w-0 flex-col gap-4 p-6'>
              <div className='pr-8'>
                <DialogTitle className='text-xl'>{dish.name}</DialogTitle>
                <DialogDescription className='mt-2'>{dish.description ?? 'Описание отсутствует'}</DialogDescription>
              </div>

              <div className='text-2xl font-semibold'>{dish.price.toLocaleString('ru-RU')} руб.</div>

              <AddToCart dish={dish} restaurantName={restaurantName} />

              <div className='flex flex-wrap gap-1.5'>
                {restaurantName && <Badge variant='secondary'>{restaurantName}</Badge>}
                {categoryName && <Badge variant='outline'>{categoryName}</Badge>}
              </div>

              {dish.ingredients.length > 0 && (
                <>
                  <Separator />
                  <div className='flex flex-col gap-2'>
                    <h4 className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>Ингредиенты</h4>
                    <div className='flex flex-wrap gap-1.5'>
                      {dish.ingredients.map(ingredient => (
                        <Badge key={ingredient.id} variant='secondary'>
                          {ingredient.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {dish.specifications.length > 0 && (
                <>
                  <Separator />
                  <div className='flex flex-col gap-2'>
                    <h4 className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
                      Характеристики
                    </h4>
                    <div className='flex flex-wrap gap-1.5'>
                      {dish.specifications.map(specification => (
                        <Badge key={specification.id} variant='outline'>
                          {specification.value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
