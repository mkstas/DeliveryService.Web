import { buttonVariants, Card, DecorBlobs, DotGrid, Separator } from '@/shared/ui';
import { FC, PropsWithChildren } from 'react';
import { cn } from 'cn';
import { CheckIcon, SnailIcon, SparklesIcon } from 'lucide-react';
import Link from 'next/link';

type AuthShellProps = PropsWithChildren<{
  title: string;
  description: string;
  action: {
    href: string;
    label: string;
  };
}>;

const benefits = ['Свежие блюда из лучших заведений'];

export const AuthShell: FC<AuthShellProps> = ({ title, description, action, children }) => {
  return (
    <div className='container mx-auto px-2 lg:py-16'>
      <Card className='mx-auto w-full max-w-4xl gap-0 overflow-hidden p-0'>
        <div className='grid lg:grid-cols-2'>
          <aside className='relative hidden overflow-hidden bg-linear-to-r from-primary via-primary to-fuchsia-500 p-8 text-primary-foreground lg:flex lg:flex-col lg:justify-between'>
            <DecorBlobs className='opacity-40' />
            <DotGrid className='text-white/25 opacity-40' />

            <div className='relative flex flex-col gap-8'>
              <div className='flex items-center gap-3'>
                <div className='flex size-10 items-center justify-center rounded-xl border bg-white/15 ring-white/25'>
                  <SnailIcon className='size-5' />
                </div>
                <span className='font-bold tracking-wide uppercase'>Доставички</span>
              </div>

              <div className='flex flex-col gap-2'>
                <h2 className='text-2xl font-extrabold text-balance'>Еда, которую хочется</h2>
                <p className='text-sm text-primary-foreground/80'>
                  Заказывайте из любимых заведений города и следите за доставкой в пару кликов.
                </p>
              </div>

              <ul className='flex flex-col gap-2.5 text-sm'>
                {benefits.map(benefit => (
                  <li key={benefit} className='flex items-center gap-2'>
                    <span className='flex size-5 shrink-0 items-center justify-center rounded-full border bg-white/15 ring-white/20'>
                      <CheckIcon className='size-3' />
                    </span>
                    <span className='text-primary-foreground/90'>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className='relative text-xs text-primary-foreground/60'>© Доставички, {new Date().getFullYear()}</p>
          </aside>

          <div className='flex flex-col gap-5 p-6 sm:p-8'>
            <div className='flex items-center justify-between gap-3'>
              <div className='flex items-center gap-2 text-xs font-medium text-muted-foreground'>
                <SparklesIcon className='size-3.5 text-primary' />
                Добро пожаловать
              </div>
              <Link href={action.href} className={cn(buttonVariants({ variant: 'link', size: 'sm' }), 'h-auto px-0')}>
                {action.label}
              </Link>
            </div>

            <div className='flex flex-col gap-1'>
              <h1 className='text-xl font-bold'>{title}</h1>
              <p className='text-sm text-muted-foreground'>{description}</p>
            </div>

            <Separator />

            {children}
          </div>
        </div>
      </Card>
    </div>
  );
};
