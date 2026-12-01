'use client';

import { useDishes } from '@/screens/dishes';
import type { OrderDish } from '@/shared/api';
import { Badge, Skeleton } from '@/shared/ui';

type OrderDetailsProps = {
  details: OrderDish[] | null;
};

export const OrderDetails = ({ details }: OrderDetailsProps) => {
  const { data: dishes, isLoading } = useDishes();

  if (isLoading) {
    return (
      <div className='flex flex-wrap gap-1'>
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton key={index} className='h-5 w-20 rounded-4xl' />
        ))}
      </div>
    );
  }

  if (!details?.length) {
    return <span className='text-muted-foreground'>—</span>;
  }

  return (
    <div className='flex flex-wrap gap-1'>
      {details.map(detail => {
        const dish = dishes?.find(dish => dish.id === detail.dishId);

        return (
          <Badge key={detail.dishId} variant='outline'>
            {dish?.name ?? detail.dishId.slice(0, 8)} ×{detail.quantity}
          </Badge>
        );
      })}
    </div>
  );
};
