import { apiEndpoints, type CartItem, httpOptional, queryKeys } from '@/shared/api';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';

/**
 * Набор cart item'ов текущего пользователя (с данными блюда и ресторана).
 */
export const useCartItems = () => {
  return useQuery<CartItem[] | null>({
    queryKey: queryKeys.cartItems,
    queryFn: () => httpOptional<CartItem[]>(apiEndpoints.cartItems.all),
    retry: false,
  });
};

export type CartLine = {
  id: string;
  dishId: string;
  quantity: number;
  name: string;
  price: number;
  imageUrl: string | null;
  restaurantName: string;
  lineTotal: number;
};

export type CartSummary = {
  lines: CartLine[];
  totalQuantity: number;
  totalCost: number;
};

const toNumber = (value: unknown): number => {
  const parsed = typeof value === 'number' ? value : Number(value);

  return Number.isFinite(parsed) ? parsed : 0;
};

const EMPTY_SUMMARY: CartSummary = { lines: [], totalQuantity: 0, totalCost: 0 };

/**
 * Позиции корзины с посчитанными итогами.
 * Значения по умолчанию защищают от неполного ответа API.
 */
export const useCartSummary = (): { summary: CartSummary; isLoading: boolean } => {
  const { data: cartItems, isLoading } = useCartItems();

  const summary = useMemo<CartSummary>(() => {
    if (!Array.isArray(cartItems)) {
      return EMPTY_SUMMARY;
    }

    const lines: CartLine[] = cartItems.map(cartItem => {
      const price = toNumber(cartItem.dishPrice);
      const quantity = toNumber(cartItem.quantity);

      return {
        id: cartItem.id,
        dishId: cartItem.dishId,
        quantity,
        name: cartItem.dishName ?? 'Блюдо',
        price,
        imageUrl: cartItem.dishImageUrl ?? null,
        restaurantName: cartItem.restaurantName ?? '',
        lineTotal: price * quantity,
      };
    });

    return {
      lines,
      totalQuantity: lines.reduce((total, line) => total + line.quantity, 0),
      totalCost: lines.reduce((total, line) => total + line.lineTotal, 0),
    };
  }, [cartItems]);

  return { summary, isLoading };
};
