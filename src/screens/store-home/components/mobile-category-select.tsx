'use client';

import type { Category } from '@/shared/api';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Skeleton } from '@/shared/ui';
import { type FC } from 'react';

const ALL_CATEGORIES = '__all__';

type MobileCategorySelectProps = {
  categories?: Category[] | null;
  isLoading?: boolean;
  selectedId?: string;
  onSelect: (categoryId?: string) => void;
};

export const MobileCategorySelect: FC<MobileCategorySelectProps> = ({
  categories,
  isLoading,
  selectedId,
  onSelect,
}) => {
  if (isLoading) {
    return <Skeleton className='h-8 w-full rounded-lg' />;
  }

  const getLabel = (value: string | null) => {
    if (value === null || value === ALL_CATEGORIES) {
      return 'Все категории';
    }

    return categories?.find(category => category.id === value)?.name ?? 'Все категории';
  };

  return (
    <Select
      value={selectedId ?? ALL_CATEGORIES}
      onValueChange={value => onSelect(value === null || value === ALL_CATEGORIES ? undefined : value)}
    >
      <SelectTrigger className='w-full' aria-label='Категория блюд'>
        <SelectValue>{getLabel}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_CATEGORIES}>Все категории</SelectItem>
        {categories?.map(category => (
          <SelectItem key={category.id} value={category.id}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
