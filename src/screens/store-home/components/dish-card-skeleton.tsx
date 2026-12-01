import { Card, CardContent, Skeleton } from '@/shared/ui';

export const DishCardSkeleton = () => {
  return (
    <Card size='sm' className='h-full gap-0 overflow-hidden pt-0'>
      <div className='relative aspect-[4/3] w-full'>
        <Skeleton className='size-full rounded-none' />
        <Skeleton className='absolute right-2 bottom-2 h-6 w-16 rounded-full' />
      </div>
      <CardContent className='flex flex-col gap-2 pt-4'>
        <div className='flex items-start justify-between gap-2'>
          <Skeleton className='h-4 w-2/3' />
        </div>
        <Skeleton className='h-3 w-full' />
        <Skeleton className='h-3 w-4/5' />
        <div className='mt-auto flex gap-1.5 pt-1'>
          <Skeleton className='size-5 shrink-0 rounded-md' />
          <Skeleton className='h-5 w-20 rounded-4xl' />
          <Skeleton className='h-5 w-16 rounded-4xl' />
        </div>
      </CardContent>
    </Card>
  );
};
