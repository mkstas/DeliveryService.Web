'use client';

import type { EntityColumn } from '@/features/crud';
import { OrderDetails } from '@/screens/orders/components/order-details';
import { getOrderNumber, OrderDetailsDialog } from '@/screens/orders/components/order-details-dialog';
import { OrderStatusSelect } from '@/screens/orders/components/order-status-select';
import { OrdersByStatus } from '@/screens/orders/components/orders-by-status';
import type { Order } from '@/shared/api';
import { Button } from '@/shared/ui';
import { type FC, useState } from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { useMyRestaurantOrders } from '../hooks/queries';

const costFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const OrdersTable: FC = () => {
  const { data, isLoading } = useMyRestaurantOrders();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const columns: EntityColumn<Order>[] = [
    {
      header: 'Заказ',
      cell: order => <span className='font-mono text-xs'>{getOrderNumber(order.id)}</span>,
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
      header: 'Состав',
      cell: order => <OrderDetails details={order.details} />,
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
      <OrdersByStatus
        orders={data}
        isLoading={isLoading}
        columns={columns}
        emptyMessage='Заказы вашего заведения не найдены'
      />
      <OrderDetailsDialog order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </>
  );
};
