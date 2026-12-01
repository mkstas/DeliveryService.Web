'use client';

import type { Restaurant } from '@/shared/api';
import { CheckboxList, Skeleton } from '@/shared/ui';

type EstablishmentFilterProps = {
  restaurants?: Restaurant[] | null;
  isLoading?: boolean;
  selectedIds: Set<string>;
  onToggle: (restaurantId: string, checked: boolean) => void;
};

const SKELETON_WIDTHS = ['w-3/4', 'w-2/3', 'w-4/5'];

export const EstablishmentFilter = ({ restaurants, isLoading, selectedIds, onToggle }: EstablishmentFilterProps) => {
  return (
    <div className='flex flex-col gap-3'>
      <span className='text-sm font-medium'>Заведения</span>
      {isLoading ? (
        <div className='grid gap-2'>
          {SKELETON_WIDTHS.map(width => (
            <div key={width} className='flex items-start gap-2'>
              <Skeleton className='mt-0.5 size-4 shrink-0 rounded-[4px]' />
              <Skeleton className={`h-4 ${width}`} />
            </div>
          ))}
        </div>
      ) : restaurants && restaurants.length > 0 ? (
        <CheckboxList
          items={restaurants}
          idPrefix='store-restaurant-filter'
          getId={restaurant => restaurant.id}
          getLabel={restaurant => restaurant.name}
          selectedIds={selectedIds}
          onToggle={(restaurant, checked) => onToggle(restaurant.id, checked)}
          className='grid max-h-64 scrollbar-none gap-2 overflow-y-auto'
        />
      ) : (
        <p className='text-sm text-muted-foreground'>Заведения не найдены</p>
      )}
    </div>
  );
};
