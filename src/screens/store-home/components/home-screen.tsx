'use client';

import { useCategories } from '@/screens/categories';
import { useDishes, useInfiniteDishes } from '@/screens/dishes';
import { useRestaurants } from '@/screens/restaurants';
import type { Dish, DishFilters } from '@/shared/api';
import { useDebouncedValue, useInfiniteScroll } from '@/shared/lib/hooks';
import { Card, CardContent, Separator } from '@/shared/ui';
import { useCallback, useMemo, useState } from 'react';
import { CategoryTabs } from './category-tabs';
import { DishCard } from './dish-card';
import { DishCardSkeleton } from './dish-card-skeleton';
import { EstablishmentFilter } from './establishment-filter';
import { PriceFilter } from './price-filter';

const PRICE_STEP = 10;
const DISH_GRID_CLASS_NAME = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4';
const INITIAL_SKELETON_COUNT = 8;
const NEXT_SKELETON_COUNT = 4;

const getPriceBounds = (dishes: Dish[] | null | undefined): [number, number] | null => {
  if (!dishes?.length) {
    return null;
  }

  const prices = dishes.map(dish => dish.price);
  const min = Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP;
  const max = Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP;

  return [min, max > min ? max : min + PRICE_STEP];
};

export const HomeScreen = () => {
  const { data: allDishes } = useDishes();
  const { data: restaurants, isLoading: isLoadingRestaurants } = useRestaurants();
  const { data: categories, isLoading: isLoadingCategories } = useCategories();

  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const [restaurantIds, setRestaurantIds] = useState<string[]>([]);
  const [categoryId, setCategoryId] = useState<string | undefined>();

  const filters = useMemo<DishFilters>(
    () => ({
      minPrice: priceRange?.[0],
      maxPrice: priceRange?.[1],
      restaurantIds,
      categoryId,
    }),
    [priceRange, restaurantIds, categoryId],
  );
  const debouncedFilters = useDebouncedValue(filters, 300);

  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } = useInfiniteDishes(debouncedFilters);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const sentinelRef = useInfiniteScroll(loadMore, hasNextPage && !isFetchingNextPage && !isPending);

  const bounds = useMemo(() => getPriceBounds(allDishes), [allDishes]);
  const restaurantNames = useMemo(
    () => new Map((restaurants ?? []).map(restaurant => [restaurant.id, restaurant.name])),
    [restaurants],
  );
  const restaurantImages = useMemo(
    () => new Map((restaurants ?? []).map(restaurant => [restaurant.id, restaurant.imageUrl])),
    [restaurants],
  );
  const categoryNames = useMemo(
    () => new Map((categories ?? []).map(category => [category.id, category.name])),
    [categories],
  );

  const toggleRestaurant = (restaurantId: string, checked: boolean) => {
    setRestaurantIds(current =>
      checked ? [...new Set([...current, restaurantId])] : current.filter(id => id !== restaurantId),
    );
  };

  const dishes = data?.pages.flatMap(page => page.items) ?? [];

  return (
    <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]'>
      <Card className='h-fit lg:sticky lg:top-4'>
        <CardContent className='flex flex-col gap-6'>
          <PriceFilter bounds={bounds} value={priceRange} onChange={setPriceRange} />
          <Separator />
          <EstablishmentFilter
            restaurants={restaurants}
            isLoading={isLoadingRestaurants}
            selectedIds={new Set(restaurantIds)}
            onToggle={toggleRestaurant}
          />
        </CardContent>
      </Card>

      <section className='flex min-w-0 flex-col gap-4'>
        <CategoryTabs
          categories={categories}
          isLoading={isLoadingCategories}
          selectedId={categoryId}
          onSelect={setCategoryId}
        />

        {isPending ? (
          <div className={DISH_GRID_CLASS_NAME}>
            {Array.from({ length: INITIAL_SKELETON_COUNT }, (_, index) => (
              <DishCardSkeleton key={index} />
            ))}
          </div>
        ) : dishes.length === 0 ? (
          <div className='flex min-h-48 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground'>
            Блюда не найдены
          </div>
        ) : (
          <div className='flex flex-col gap-4'>
            <div className={DISH_GRID_CLASS_NAME}>
              {dishes.map(dish => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  restaurantName={restaurantNames.get(dish.restaurantId)}
                  restaurantImageName={restaurantImages.get(dish.restaurantId)}
                  categoryName={categoryNames.get(dish.categoryId)}
                />
              ))}
            </div>
            <div ref={sentinelRef} className='h-px' aria-hidden='true' />
            {isFetchingNextPage && (
              <div className={DISH_GRID_CLASS_NAME}>
                {Array.from({ length: NEXT_SKELETON_COUNT }, (_, index) => (
                  <DishCardSkeleton key={`next-${index}`} />
                ))}
              </div>
            )}
            {!hasNextPage && <p className='py-2 text-center text-xs text-muted-foreground'>Все блюда загружены</p>}
          </div>
        )}
      </section>
    </div>
  );
};
