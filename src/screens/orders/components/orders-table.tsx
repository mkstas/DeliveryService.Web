'use client';

import type { EntityColumn } from '@/features/crud';
import { useUsers } from '@/screens/users';
import type { Order } from '@/shared/api';
import { Button } from '@/shared/ui';
import { useState } from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { useOrders } from '../hooks/queries';
import { getOrderNumber, OrderDetailsDialog } from './order-details-dialog';
import { OrderStatusSelect } from './order-status-select';
import { OrdersByStatus } from './orders-by-status';

const costFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const OrdersTable = () => {
  const { data, isLoading } = useOrders();
  const { data: users } = useUsers();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getUserLabel = (userId: string) => {
    const user = users?.find(user => user.id === userId);
    return user ? user.name : '—';
  };

  const columns: EntityColumn<Order>[] = [
    {
      header: 'Заказ',
      cell: order => <span className='font-mono text-xs'>{getOrderNumber(order.id)}</span>,
    },
    {
      header: 'Пользователь',
      className: 'w-48',
      cell: order => getUserLabel(order.userId),
    },
    {
      header: 'Статус',
      cell: order => <OrderStatusSelect order={order} />,
    },
    {
      header: 'Адрес',
      cell: order => order.address,
    },
    {
      header: 'Стоимость',
      cell: order => costFormatter.format(order.cost),
    },
    {
      header: 'Действия',
      className: 'text-right',
      cellClassName: 'flex justify-end gap-2',
      cell: order => (
        <Button variant='ghost' size='sm' className='gap-1' onClick={() => setSelectedOrder(order)}>
          Подробнее
          <ArrowRightIcon className='size-3.5' />
        </Button>
      ),
    },
  ];

  return (
    <>
      <OrdersByStatus orders={data} isLoading={isLoading} columns={columns} />
      <OrderDetailsDialog order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </>
  );
};
