'use client';

import { useCategories } from '@/screens/categories';
import { useDishes } from '@/screens/dishes';
import { getDishImageUrl, ROUTES } from '@/shared/config';
import { useDebouncedValue } from '@/shared/lib/hooks';
import { SearchInput, Skeleton } from '@/shared/ui';
import { useEffect, useRef, useState } from 'react';
import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const HeaderSearch = () => {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debouncedSearch = useDebouncedValue(search, 300);
  const normalizedSearch = debouncedSearch.trim();
  const { data: dishes, isFetching } = useDishes(normalizedSearch || undefined, normalizedSearch.length > 0);
  const { data: categories } = useCategories();
  const hasQuery = search.trim().length > 0;
  const isSearching = search.trim() !== normalizedSearch || isFetching;
  const results = dishes ?? [];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className='relative w-full max-w-xl'>
      <SearchInput
        className='sm:max-w-xl'
        value={search}
        onChange={event => {
          setSearch(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        placeholder='Поиск блюд...'
        aria-expanded={isOpen && hasQuery}
        aria-controls='header-dish-search-results'
      />

      {isOpen && hasQuery && (
        <div
          id='header-dish-search-results'
          role='listbox'
          className='absolute top-full right-0 left-0 z-50 mt-2 max-h-80 scrollbar-none overflow-hidden overflow-y-scroll rounded-lg border bg-popover p-1 text-sm text-popover-foreground shadow-popover'
        >
          {isSearching ? (
            <div className='flex flex-col gap-1'>
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className='flex items-center gap-3 rounded-md px-3 py-2'>
                  <Skeleton className='size-10 shrink-0 rounded-md' />
                  <div className='flex min-w-0 flex-1 flex-col gap-2'>
                    <Skeleton className='h-4 w-2/3' />
                    <Skeleton className='h-3 w-20' />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className='px-3 py-2 text-muted-foreground'>Блюда не найдены</p>
          ) : (
            results.map(dish => {
              const imageUrl = getDishImageUrl(dish.imageUrl);
              const categoryName = categories?.find(category => category.id === dish.categoryId)?.name;

              return (
                <Link
                  key={dish.id}
                  href={ROUTES.DISH(dish.id)}
                  role='option'
                  onClick={() => setIsOpen(false)}
                  className='flex items-center gap-3 rounded-md px-3 py-2 outline-none hover:bg-accent focus-visible:bg-accent'
                >
                  <div className='relative size-10 shrink-0 overflow-hidden rounded-md bg-muted'>
                    {imageUrl ? (
                      <Image src={imageUrl} alt='' fill sizes='40px' className='object-cover' unoptimized />
                    ) : (
                      <div className='flex size-full items-center justify-center'>
                        <ImageIcon className='size-4 text-muted-foreground' />
                      </div>
                    )}
                  </div>
                  <div className='min-w-0 flex-1'>
                    <span className='block truncate'>{dish.name}</span>
                    {categoryName && (
                      <span className='block truncate text-xs text-muted-foreground'>{categoryName}</span>
                    )}
                  </div>
                  <span className='shrink-0 font-medium'>{dish.price.toLocaleString('ru-RU')} руб.</span>
                </Link>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
