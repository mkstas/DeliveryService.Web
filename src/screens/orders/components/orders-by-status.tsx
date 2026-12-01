'use client';

import { type EntityColumn, EntityTable } from '@/features/crud';
import type { Order } from '@/shared/api';
import { Skeleton, TableSkeleton } from '@/shared/ui';
import { type FC } from 'react';
import { orderStatusOptions } from '../statuses';
import { OrderStatusBadge } from './order-details-dialog';

type OrdersByStatusProps = {
  orders?: Order[] | null;
  isLoading?: boolean;
  columns: EntityColumn<Order>[];
  emptyMessage?: string;
};

type OrderGroup = {
  value: string;
  label: string;
  items: Order[];
};

const buildGroups = (orders: Order[]): OrderGroup[] => {
  const knownStatuses = new Set(orderStatusOptions.map(option => option.value));

  const groups: OrderGroup[] = orderStatusOptions.map(option => ({
    value: option.value,
    label: option.label,
    items: orders.filter(order => order.status === option.value),
  }));

  const unknownStatuses = [
    ...new Set(orders.filter(order => !knownStatuses.has(order.status)).map(order => order.status)),
  ];

  for (const status of unknownStatuses) {
    groups.push({ value: status, label: status, items: orders.filter(order => order.status === status) });
  }

  return groups.filter(group => group.items.length > 0);
};

/**
 * Выводит заказы отдельными таблицами по статусам.
 */
export const OrdersByStatus: FC<OrdersByStatusProps> = ({
  orders,
  isLoading,
  columns,
  emptyMessage = 'Заказы не найдены',
}) => {
  if (isLoading) {
    return (
      <div className='flex flex-col gap-6'>
        <div className='flex items-center gap-2'>
          <Skeleton className='h-5 w-20 rounded-4xl' />
          <Skeleton className='h-3 w-4' />
        </div>
        <TableSkeleton columns={columns.length} />
      </div>
    );
  }

  const groups = buildGroups(orders ?? []);

  if (groups.length === 0) {
    return (
      <div className='flex min-h-24 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground'>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-6'>
      {groups.map(group => (
        <section key={group.value} className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <OrderStatusBadge status={group.value} />
            <span className='text-xs text-muted-foreground'>{group.items.length}</span>
          </div>
          <EntityTable items={group.items} columns={columns} getRowKey={order => order.id} />
        </section>
      ))}
    </div>
  );
};
