'use client';

import { RangeSlider, Skeleton } from '@/shared/ui';

type PriceFilterProps = {
  bounds: [number, number] | null;
  value: [number, number] | null;
  onChange: (value: [number, number]) => void;
};

export const PriceFilter = ({ bounds, value, onChange }: PriceFilterProps) => {
  const current = value ?? bounds;

  return (
    <div className='flex flex-col gap-3'>
      <div className='flex items-center justify-between gap-2'>
        <span className='text-sm font-medium'>Цена</span>
        {current ? (
          <span className='text-xs text-muted-foreground'>
            {current[0].toLocaleString('ru-RU')} — {current[1].toLocaleString('ru-RU')} руб.
          </span>
        ) : (
          <Skeleton className='h-3 w-24' />
        )}
      </div>
      {current ? (
        <RangeSlider
          min={bounds?.[0] ?? current[0]}
          max={bounds?.[1] ?? current[1]}
          step={10}
          value={current}
          onValueChange={onChange}
          fromLabel='Минимальная цена'
          toLabel='Максимальная цена'
        />
      ) : (
        <Skeleton className='h-5 w-full rounded-full' />
      )}
    </div>
  );
};
