import { Card, CardContent, Skeleton } from '@/shared/ui';

export const DishCardSkeleton = () => {
  return (
    <Card size='sm' className='h-full gap-0 p-0'>
      <Skeleton className='aspect-[4/3] w-full rounded-none' />
      <CardContent className='flex flex-col gap-2'>
        <div className='flex items-start justify-between gap-2'>
          <Skeleton className='h-4 w-2/3' />
          <Skeleton className='h-4 w-12' />
        </div>
        <Skeleton className='h-3 w-full' />
        <Skeleton className='h-3 w-4/5' />
        <div className='flex gap-1.5 pt-1'>
          <Skeleton className='h-5 w-20 rounded-4xl' />
          <Skeleton className='h-5 w-16 rounded-4xl' />
        </div>
      </CardContent>
    </Card>
  );
};
