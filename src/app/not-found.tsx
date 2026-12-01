import { ROUTES } from '@/shared/config';
import { Button } from '@/shared/ui';
import { SparklesIcon } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='absolute inset-0 flex items-center justify-center'>
      <div className='flex flex-col gap-6'>
        <h2 className='text-lg font-medium'>Страница не найдена</h2>
        <Button variant='outline' render={<Link href={ROUTES.STORE} />} nativeButton={false} className='gap-2'>
          <SparklesIcon className='size-4' />
          Перейти в меню
        </Button>
      </div>
    </div>
  );
}
