'use client';

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/shared/ui';
import { type FC, type ReactElement, useState } from 'react';
import { HeaderSearch } from './header-search';

type MobileSearchSheetProps = {
  trigger: ReactElement;
};

export const MobileSearchSheet: FC<MobileSearchSheetProps> = ({ trigger }) => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={trigger} />
      <SheetContent side='bottom' className='h-[70vh] gap-3 data-[side=bottom]:h-[70vh]'>
        <SheetHeader className='border-b'>
          <SheetTitle>Поиск блюд</SheetTitle>
          <SheetDescription className='sr-only'>Поиск блюд по названию</SheetDescription>
        </SheetHeader>
        <div className='flex min-h-0 flex-1 flex-col px-4'>
          <HeaderSearch />
        </div>
      </SheetContent>
    </Sheet>
  );
};
