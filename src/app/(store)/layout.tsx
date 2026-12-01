import { CartSheet } from '@/screens/cart';
import { MobileNav, MobileNavButton } from '@/widgets/mobile-nav';
import { MobileSearchSheet, StoreHeader } from '@/widgets/store-header';
import type { ReactNode } from 'react';

export default function StoreLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      <StoreHeader cart={<CartSheet />} />
      <main className='w-full py-6 pb-24 md:pb-6'>{children}</main>
      {modal}
      <MobileNav
        search={<MobileSearchSheet trigger={<MobileNavButton icon='search' label='Поиск' />} />}
        cart={<CartSheet trigger={<MobileNavButton icon='cart' label='Корзина' />} />}
      />
    </>
  );
}
