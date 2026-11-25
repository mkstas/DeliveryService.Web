'use client';

import type { Category } from '@/shared/api';
import { Button, Skeleton } from '@/shared/ui';

type CategoryTabsProps = {
  categories?: Category[] | null;
  isLoading?: boolean;
  selectedId?: string;
  onSelect: (categoryId?: string) => void;
};

export const CategoryTabs = ({ categories, isLoading, selectedId, onSelect }: CategoryTabsProps) => {
  return (
    <div
      className='flex flex-wrap gap-2 rounded-xl bg-card p-2 ring-1 ring-foreground/10 lg:sticky lg:top-4 lg:z-10'
      role='group'
      aria-label='Категории блюд'
    >
      <Button
        type='button'
        size='sm'
        variant={selectedId ? 'outline' : 'default'}
        aria-pressed={!selectedId}
        onClick={() => onSelect(undefined)}
      >
        Все
      </Button>
      {isLoading ? (
        <>
          <Skeleton className='h-7 w-24' />
          <Skeleton className='h-7 w-28' />
          <Skeleton className='h-7 w-20' />
        </>
      ) : (
        categories?.map(category => (
          <Button
            key={category.id}
            type='button'
            size='sm'
            variant={selectedId === category.id ? 'default' : 'outline'}
            aria-pressed={selectedId === category.id}
            onClick={() => onSelect(selectedId === category.id ? undefined : category.id)}
          >
            {category.name}
          </Button>
        ))
      )}
    </div>
  );
};
