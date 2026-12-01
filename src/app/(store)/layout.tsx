import { CartSheet } from '@/screens/cart';
import { StoreHeader } from '@/widgets/store-header';
import type { ReactNode } from 'react';

export default function StoreLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      <StoreHeader cart={<CartSheet />} />
      <main className='w-full py-6'>{children}</main>
      {modal}
    </>
  );
}
