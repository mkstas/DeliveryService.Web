'use client';

import { ROUTES } from '@/shared/config';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { type FC, type ReactNode } from 'react';
import { cn } from 'cn';
import { HomeIcon, LogInIcon, SearchIcon, ShoppingCartIcon, UserIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItemClassName = (isActive: boolean) =>
  cn(
    'flex h-full flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 text-[0.7rem] font-medium transition-colors',
    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
  );

/**
 * Icon keys are plain strings so the buttons can be created in server components
 * and passed across the server/client boundary.
 */
export type MobileNavIcon = 'search' | 'cart';

const MOBILE_NAV_ICONS = {
  search: SearchIcon,
  cart: ShoppingCartIcon,
} as const;

type MobileNavButtonProps = React.ComponentProps<'button'> & {
  icon: MobileNavIcon;
  label: string;
};

export const MobileNavButton: FC<MobileNavButtonProps> = ({ icon, label, className, ...props }) => {
  const Icon = MOBILE_NAV_ICONS[icon];

  return (
    <button type='button' className={cn(navItemClassName(false), className)} {...props}>
      <Icon className='size-5' />
      <span className='truncate'>{label}</span>
    </button>
  );
};

type MobileNavProps = {
  search?: ReactNode;
  cart?: ReactNode;
};

/**
 * Нижнее меню витрины для мобильных устройств.
 */
export const MobileNav: FC<MobileNavProps> = ({ search, cart }) => {
  const pathname = usePathname();
  const { data: user } = useUserMe();

  const profileHref = user ? ROUTES.ACCOUNT : ROUTES.LOGIN;
  const isProfileActive = pathname.startsWith(profileHref);

  return (
    <nav className='fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden'>
      <div className='mx-auto flex h-14 max-w-md items-stretch gap-1 px-2'>
        <Link href={ROUTES.STORE} className={navItemClassName(pathname === ROUTES.STORE)}>
          <HomeIcon className='size-5' />
          <span>Меню</span>
        </Link>
        {search && <div className='flex flex-1 items-stretch'>{search}</div>}
        {cart && <div className='flex flex-1 items-stretch'>{cart}</div>}
        <Link href={profileHref} className={navItemClassName(isProfileActive)}>
          {user ? <UserIcon className='size-5' /> : <LogInIcon className='size-5' />}
          <span className='truncate'>{user ? 'Профиль' : 'Войти'}</span>
        </Link>
      </div>
    </nav>
  );
};
