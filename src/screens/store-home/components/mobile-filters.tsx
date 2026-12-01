'use client';

import type { Restaurant } from '@/shared/api';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Separator,
} from '@/shared/ui';
import { type FC, useState } from 'react';
import { FunnelIcon } from 'lucide-react';
import { EstablishmentFilter } from './establishment-filter';
import { PriceFilter } from './price-filter';

type MobileFiltersProps = {
  bounds: [number, number] | null;
  priceRange: [number, number] | null;
  onPriceChange: (value: [number, number]) => void;
  restaurants?: Restaurant[] | null;
  isLoadingRestaurants?: boolean;
  selectedRestaurantIds: Set<string>;
  onToggleRestaurant: (restaurantId: string, checked: boolean) => void;
  hasActiveFilters: boolean;
  onReset: () => void;
};

export const MobileFilters: FC<MobileFiltersProps> = ({
  bounds,
  priceRange,
  onPriceChange,
  restaurants,
  isLoadingRestaurants,
  selectedRestaurantIds,
  onToggleRestaurant,
  onReset,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type='button' variant='outline' className='shrink-0 gap-2' />}>
        <FunnelIcon className='size-4' />
      </DialogTrigger>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Фильтры</DialogTitle>
          <DialogDescription>Подберите блюда по цене и заведению</DialogDescription>
        </DialogHeader>

        <div className='flex flex-col gap-5'>
          <PriceFilter bounds={bounds} value={priceRange} onChange={onPriceChange} />
          <Separator />
          <EstablishmentFilter
            restaurants={restaurants}
            isLoading={isLoadingRestaurants}
            selectedIds={selectedRestaurantIds}
            onToggle={onToggleRestaurant}
          />
        </div>

        <DialogFooter>
          <Button type='button' variant='secondary' onClick={onReset}>
            Сбросить
          </Button>
          <Button type='button' onClick={() => setOpen(false)}>
            Показать
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
