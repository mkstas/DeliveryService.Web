import { apiEndpoints, http } from '@/shared/api';
import type { AnonymousCartItem } from '../types';

const ANONYMOUS_CART_STORAGE_KEY = 'store-cart:items';

const isAnonymousCartItem = (value: unknown): value is AnonymousCartItem => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.dishId === 'string' &&
    typeof item.quantity === 'number' &&
    Number.isFinite(item.quantity) &&
    item.quantity > 0 &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    (item.imageUrl === null || typeof item.imageUrl === 'string') &&
    typeof item.restaurantName === 'string'
  );
};

export const readAnonymousCart = (): AnonymousCartItem[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(ANONYMOUS_CART_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed.filter(isAnonymousCartItem) : [];
  } catch {
    return [];
  }
};

const writeAnonymousCart = (items: AnonymousCartItem[]) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(ANONYMOUS_CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore unavailable storage (private mode, quota exceeded, etc.).
  }
};

export const addAnonymousCartItem = (item: AnonymousCartItem): AnonymousCartItem[] => {
  const items = readAnonymousCart();
  const existing = items.find(current => current.dishId === item.dishId);

  const next = existing
    ? items.map(current =>
        current.dishId === item.dishId ? { ...current, quantity: current.quantity + item.quantity } : current,
      )
    : [...items, item];

  writeAnonymousCart(next);

  return next;
};

export const updateAnonymousCartItem = (dishId: string, quantity: number): AnonymousCartItem[] => {
  const items = readAnonymousCart();

  const next =
    quantity < 1
      ? items.filter(item => item.dishId !== dishId)
      : items.map(item => (item.dishId === dishId ? { ...item, quantity } : item));

  writeAnonymousCart(next);

  return next;
};

export const removeAnonymousCartItem = (dishId: string): AnonymousCartItem[] => {
  const items = readAnonymousCart().filter(item => item.dishId !== dishId);

  writeAnonymousCart(items);

  return items;
};

export const clearAnonymousCart = () => {
  writeAnonymousCart([]);
};

/**
 * Best-effort transfer of the anonymous (localStorage) cart into the server-side cart.
 * Individual failures are ignored so that login is never blocked.
 */
export const mergeAnonymousCartIntoServer = async (): Promise<void> => {
  const items = readAnonymousCart();

  if (items.length === 0) {
    return;
  }

  await Promise.allSettled(
    items.map(item =>
      http<void>(apiEndpoints.cartItems.all, {
        method: 'POST',
        body: { dishId: item.dishId, quantity: item.quantity },
      }),
    ),
  );

  clearAnonymousCart();
};
