'use client';

import type { Order } from '@/shared/api';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui';
import { type FC } from 'react';
import { useUpdateOrderStatus } from '../hooks/mutations';
import { orderStatusOptions } from '../statuses';

type OrderStatusSelectProps = {
  order: Order;
};

export const OrderStatusSelect: FC<OrderStatusSelectProps> = ({ order }) => {
  const updateOrderStatus = useUpdateOrderStatus();

  return (
    <Select
      value={order.status}
      disabled={updateOrderStatus.isPending}
      onValueChange={status => {
        if (status && status !== order.status) {
          updateOrderStatus.mutate({ id: order.id, status });
        }
      }}
    >
      <SelectTrigger size='sm' className='w-36' aria-label={`Статус заказа № ${order.id.slice(-6).toUpperCase()}`}>
        <SelectValue>{value => orderStatusOptions.find(option => option.value === value)?.label ?? value}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {orderStatusOptions.map(option => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
