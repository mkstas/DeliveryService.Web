import { StoreHeader } from '@/widgets/store-header';
import type { ReactNode } from 'react';

export default function StoreLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      <StoreHeader />
      <div className='container mx-auto py-8'>
        <main>{children}</main>
        {modal}
      </div>
    </>
  );
}
