import { apiEndpoints, type CartItem, httpOptional, queryKeys } from '@/shared/api';
import { useUserMe } from '@/shared/lib/auth/hooks';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { readAnonymousCart } from '../lib/anonymous-cart-storage';
import type { AnonymousCartItem } from '../types';

/**
 * Набор cart item'ов текущего пользователя (с данными блюда и ресторана).
 */
export const useCartItems = (enabled = true) => {
  return useQuery<CartItem[] | null>({
    queryKey: queryKeys.cartItems,
    queryFn: () => httpOptional<CartItem[]>(apiEndpoints.cartItems.all),
    retry: false,
    enabled,
  });
};

/**
 * Позиции корзины неавторизованного пользователя из localStorage.
 */
export const useAnonymousCartItems = () => {
  return useQuery<AnonymousCartItem[]>({
    queryKey: queryKeys.anonymousCartItems,
    queryFn: readAnonymousCart,
    staleTime: Infinity,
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
  isAnonymous: boolean;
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

const summarize = (lines: CartLine[]): CartSummary => ({
  lines,
  totalQuantity: lines.reduce((total, line) => total + line.quantity, 0),
  totalCost: lines.reduce((total, line) => total + line.lineTotal, 0),
});

const mapServerLines = (cartItems: CartItem[]): CartLine[] =>
  cartItems.map(cartItem => {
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
      isAnonymous: false,
    };
  });

const mapAnonymousLines = (anonymousCartItems: AnonymousCartItem[]): CartLine[] =>
  anonymousCartItems.map(cartItem => {
    const price = toNumber(cartItem.price);
    const quantity = toNumber(cartItem.quantity);

    return {
      id: cartItem.dishId,
      dishId: cartItem.dishId,
      quantity,
      name: cartItem.name,
      price,
      imageUrl: cartItem.imageUrl,
      restaurantName: cartItem.restaurantName,
      lineTotal: price * quantity,
      isAnonymous: true,
    };
  });

/**
 * Позиции корзины с посчитанными итогами.
 * Для авторизованного пользователя используется серверная корзина,
 * для анонимного — локальная из localStorage.
 */
export const useCartSummary = (): { summary: CartSummary; isLoading: boolean } => {
  const { data: user, isLoading: isLoadingUser } = useUserMe();
  const isAuthenticated = Boolean(user);

  const { data: cartItems, isLoading: isLoadingCartItems } = useCartItems(isAuthenticated);
  const { data: anonymousCartItems, isLoading: isLoadingAnonymousCart } = useAnonymousCartItems();

  const summary = useMemo<CartSummary>(() => {
    if (isAuthenticated) {
      return Array.isArray(cartItems) ? summarize(mapServerLines(cartItems)) : EMPTY_SUMMARY;
    }

    return Array.isArray(anonymousCartItems) ? summarize(mapAnonymousLines(anonymousCartItems)) : EMPTY_SUMMARY;
  }, [isAuthenticated, cartItems, anonymousCartItems]);

  const isLoading = isLoadingUser || (isAuthenticated ? isLoadingCartItems : isLoadingAnonymousCart);

  return { summary, isLoading };
};
