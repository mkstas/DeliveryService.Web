'use client';

import { useDishes } from '@/screens/dishes';
import type { Order } from '@/shared/api';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from '@/shared/ui';
import { type FC } from 'react';
import { orderStatusLabels } from '../statuses';

const STATUS_BADGE_VARIANT: Record<string, 'default' | 'secondary' | 'outline' | 'destructive'> = {
  Created: 'secondary',
  Cooking: 'outline',
  Delivering: 'default',
  Completed: 'secondary',
  Cancelled: 'destructive',
};

export const formatOrderDateTime = (value: string) =>
  new Date(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export const getOrderNumber = (orderId: string) => orderId.slice(-6).toUpperCase();

export const OrderStatusBadge: FC<{ status: string }> = ({ status }) => (
  <Badge variant={STATUS_BADGE_VARIANT[status] ?? 'outline'}>{orderStatusLabels[status] ?? status}</Badge>
);

export const OrderDishList: FC<{ details: Order['details'] }> = ({ details }) => {
  const { data: dishes, isLoading } = useDishes();

  if (isLoading) {
    return (
      <div className='flex flex-col gap-2'>
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className='flex items-start justify-between gap-3'>
            <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
              <Skeleton className='h-4 w-1/2' />
              <Skeleton className='h-3 w-24' />
            </div>
            <Skeleton className='h-4 w-8' />
          </div>
        ))}
      </div>
    );
  }

  if (!details?.length) {
    return <p className='text-sm text-muted-foreground'>Состав заказа недоступен</p>;
  }

  return (
    <ul className='flex flex-col gap-2'>
      {details.map(detail => {
        const dish = dishes?.find(item => item.id === detail.dishId);

        return (
          <li key={detail.dishId} className='flex items-start justify-between gap-3 text-sm'>
            <span className='min-w-0'>
              <span className='block truncate'>{dish?.name ?? `Блюдо ${detail.dishId.slice(0, 8)}`}</span>
              {dish && (
                <span className='block text-xs text-muted-foreground'>
                  {dish.price.toLocaleString('ru-RU')} руб. за шт.
                </span>
              )}
            </span>
            <span className='shrink-0 font-medium tabular-nums'>×{detail.quantity}</span>
          </li>
        );
      })}
    </ul>
  );
};

type OrderDetailsDialogProps = {
  order: Order | null;
  onClose: () => void;
};

export const OrderDetailsDialog: FC<OrderDetailsDialogProps> = ({ order, onClose }) => {
  return (
    <Dialog open={order !== null} onOpenChange={open => !open && onClose()}>
      <DialogContent className='sm:max-w-lg'>
        {order && (
          <>
            <DialogHeader>
              <DialogTitle>Заказ № {getOrderNumber(order.id)}</DialogTitle>
              <DialogDescription className='flex flex-wrap items-center gap-2'>
                <span>{formatOrderDateTime(order.createdAt)}</span>
                <OrderStatusBadge status={order.status} />
              </DialogDescription>
            </DialogHeader>

            <div className='flex flex-col gap-4 text-sm'>
              <div className='flex flex-col gap-1'>
                <span className='text-xs font-medium text-muted-foreground'>Адрес доставки</span>
                <span>{order.address}</span>
              </div>

              {order.comment && (
                <div className='flex flex-col gap-1'>
                  <span className='text-xs font-medium text-muted-foreground'>Комментарий</span>
                  <span className='text-muted-foreground'>{order.comment}</span>
                </div>
              )}

              <div className='flex flex-col gap-1'>
                <span className='text-xs font-medium text-muted-foreground'>Оплата</span>
                <span>{order.cardNumber ?? 'Не указана'}</span>
              </div>

              <div className='flex flex-col gap-2 border-t pt-3'>
                <span className='text-xs font-medium text-muted-foreground'>Состав заказа</span>
                <OrderDishList details={order.details} />
              </div>

              <div className='flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5'>
                <span className='text-muted-foreground'>Итого</span>
                <span className='text-lg font-bold tabular-nums'>{order.cost.toLocaleString('ru-RU')} руб.</span>
              </div>
            </div>

            <DialogFooter>
              <Button variant='secondary' onClick={onClose}>
                Закрыть
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
