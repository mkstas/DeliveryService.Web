'use client';

import type { Category } from '@/shared/api';
import { Button, Skeleton } from '@/shared/ui';
import { cn } from 'cn';

type CategoryTabsProps = {
  categories?: Category[] | null;
  isLoading?: boolean;
  selectedId?: string;
  onSelect: (categoryId?: string) => void;
};

export const CategoryTabs = ({ categories, isLoading, selectedId, onSelect }: CategoryTabsProps) => {
  return (
    <div
      className='sticky top-16 z-10 flex flex-wrap gap-2 rounded-xl border bg-background p-2'
      role='group'
      aria-label='Категории блюд'
    >
      <Button
        type='button'
        size='sm'
        variant={selectedId ? 'outline' : 'default'}
        aria-pressed={!selectedId}
        className={cn('rounded-lg', !selectedId && 'bg-primary')}
        onClick={() => onSelect(undefined)}
      >
        Все
      </Button>
      {isLoading ? (
        <>
          <Skeleton className='h-7 w-24 rounded-lg' />
          <Skeleton className='h-7 w-24 rounded-lg' />
          <Skeleton className='h-7 w-24 rounded-lg' />
        </>
      ) : (
        categories?.map(category => {
          const isActive = selectedId === category.id;

          return (
            <Button
              key={category.id}
              type='button'
              size='sm'
              variant={isActive ? 'default' : 'outline'}
              aria-pressed={isActive}
              className={cn('rounded-lg', isActive && 'bg-primary')}
              onClick={() => onSelect(isActive ? undefined : category.id)}
            >
              {category.name}
            </Button>
          );
        })
      )}
    </div>
  );
};
