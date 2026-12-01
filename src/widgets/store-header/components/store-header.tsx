import { ROUTES } from '@/shared/config';
import { FC, type ReactNode } from 'react';
import { SnailIcon } from 'lucide-react';
import Link from 'next/link';
import { HaderAuthActions } from './header-auth-actions';
import { HeaderSearch } from './header-search';

type StoreHeaderProps = {
  cart?: ReactNode;
};

export const StoreHeader: FC<StoreHeaderProps> = ({ cart }) => {
  return (
    <header className='sticky top-0 z-30 border-b bg-background py-3'>
      <div className='container mx-auto flex items-center justify-between gap-4 px-2'>
        <Link href={ROUTES.STORE} className='flex shrink-0 items-center gap-3'>
          <div className='flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-white'>
            <SnailIcon className='size-5' />
          </div>
          <span className='font-bold uppercase'>Доставички</span>
        </Link>
        <div className='hidden flex-1 justify-center px-4 md:flex'>
          <HeaderSearch />
        </div>
        <div className='hidden shrink-0 items-center gap-2 md:flex'>
          {cart}
          <HaderAuthActions />
        </div>
      </div>
    </header>
  );
};
