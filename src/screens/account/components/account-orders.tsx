'use client';

import {
  formatOrderDateTime,
  getOrderNumber,
  OrderDetailsDialog,
  OrderStatusBadge,
  useMyOrders,
} from '@/screens/orders';
import type { Order } from '@/shared/api';
import { ROUTES } from '@/shared/config';
import {
  Button,
  buttonVariants,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui';
import { type FC, useState } from 'react';
import { cn } from 'cn';
import { ArrowRightIcon, PackageIcon, ReceiptTextIcon } from 'lucide-react';
import Link from 'next/link';

export const AccountOrders: FC = () => {
  const { data: orders, isLoading } = useMyOrders();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  if (isLoading) {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Заказ</TableHead>
            <TableHead>Дата</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead className='text-right'>Сумма</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 3 }, (_, index) => (
            <TableRow key={index}>
              <TableCell>
                <Skeleton className='h-4 w-16' />
              </TableCell>
              <TableCell>
                <Skeleton className='h-4 w-40' />
              </TableCell>
              <TableCell>
                <Skeleton className='h-5 w-20 rounded-4xl' />
              </TableCell>
              <TableCell>
                <Skeleton className='ml-auto h-4 w-20' />
              </TableCell>
              <TableCell>
                <Skeleton className='ml-auto h-7 w-24' />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  if (!orders?.length) {
    return (
      <div className='flex flex-col items-center gap-3 rounded-xl border border-dashed p-8 text-center'>
        <div className='flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground'>
          <PackageIcon className='size-6' />
        </div>
        <div className='flex flex-col gap-1'>
          <p className='font-medium'>Заказов пока нет</p>
          <p className='text-sm text-muted-foreground'>Выберите блюда в меню, чтобы оформить первый заказ.</p>
        </div>
        <Link href={ROUTES.STORE} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'gap-1.5')}>
          <ReceiptTextIcon className='size-4' />
          Перейти в меню
        </Link>
      </div>
    );
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Заказ</TableHead>
            <TableHead>Дата</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead className='text-right'>Сумма</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(order => (
            <TableRow key={order.id}>
              <TableCell className='font-medium'>№ {getOrderNumber(order.id)}</TableCell>
              <TableCell className='text-muted-foreground'>{formatOrderDateTime(order.createdAt)}</TableCell>
              <TableCell>
                <OrderStatusBadge status={order.status} />
              </TableCell>
              <TableCell className='text-right font-medium tabular-nums'>
                {order.cost.toLocaleString('ru-RU')} руб.
              </TableCell>
              <TableCell className='text-right'>
                <Button variant='ghost' size='sm' className='gap-1' onClick={() => setSelectedOrder(order)}>
                  Подробнее
                  <ArrowRightIcon className='size-3.5' />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <OrderDetailsDialog order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </>
  );
};
