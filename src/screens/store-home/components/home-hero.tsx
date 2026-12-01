import { Badge, DotGrid, GradientText } from '@/shared/ui';
import { type FC } from 'react';
import { SparklesIcon } from 'lucide-react';

export const HomeHero: FC = () => {
  return (
    <section className='relative overflow-hidden rounded-xl border bg-background p-6 max-lg:hidden sm:p-8'>
      <DotGrid className='opacity-40' />
      <div className='relative flex flex-col items-start gap-6 lg:flex-row lg:justify-between'>
        <div className='flex max-w-2xl flex-col gap-3'>
          <Badge variant='secondary' className='w-fit gap-2 pl-2'>
            <SparklesIcon className='size-4 text-primary' />
            Свежая доставка каждый день
          </Badge>
          <h1 className='text-3xl font-extrabold tracking-tight text-balance sm:text-4xl'>
            Вкусная еда <GradientText>с доставкой</GradientText> до двери
          </h1>
          <p className='max-w-lg text-sm text-muted-foreground sm:text-base'>
            Выбирайте блюда из лучших заведений города, собирайте корзину и оформляйте заказ в пару кликов.
          </p>
        </div>
      </div>
    </section>
  );
};
