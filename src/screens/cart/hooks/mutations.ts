import { apiEndpoints, http, queryKeys } from '@/shared/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addAnonymousCartItem, removeAnonymousCartItem, updateAnonymousCartItem } from '../lib/anonymous-cart-storage';
import { AddCartItemData, AnonymousCartItem, UpdateCartItemData } from '../types';

const useInvalidateCart = () => {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: queryKeys.cartItems });
};

const useSetAnonymousCart = () => {
  const queryClient = useQueryClient();

  return (items: AnonymousCartItem[]) => queryClient.setQueryData(queryKeys.anonymousCartItems, items);
};

export const useAddCartItem = () => {
  const invalidate = useInvalidateCart();

  return useMutation({
    mutationFn: (data: AddCartItemData) => http<void>(apiEndpoints.cartItems.all, { method: 'POST', body: data }),
    onSuccess: invalidate,
  });
};

export const useUpdateCartItem = () => {
  const invalidate = useInvalidateCart();

  return useMutation({
    mutationFn: ({ id, ...data }: UpdateCartItemData & { id: string }) =>
      http<void>(apiEndpoints.cartItems.byId(id), { method: 'PUT', body: data }),
    onSuccess: invalidate,
  });
};

export const useRemoveCartItem = () => {
  const invalidate = useInvalidateCart();

  return useMutation({
    mutationFn: (cartItemId: string) => http<void>(apiEndpoints.cartItems.byId(cartItemId), { method: 'DELETE' }),
    onSuccess: invalidate,
  });
};

export const useAddAnonymousCartItem = () => {
  const setItems = useSetAnonymousCart();

  return useMutation({
    mutationFn: async (item: AnonymousCartItem) => addAnonymousCartItem(item),
    onSuccess: setItems,
  });
};

export const useUpdateAnonymousCartItem = () => {
  const setItems = useSetAnonymousCart();

  return useMutation({
    mutationFn: async ({ dishId, quantity }: { dishId: string; quantity: number }) =>
      updateAnonymousCartItem(dishId, quantity),
    onSuccess: setItems,
  });
};

export const useRemoveAnonymousCartItem = () => {
  const setItems = useSetAnonymousCart();

  return useMutation({
    mutationFn: async (dishId: string) => removeAnonymousCartItem(dishId),
    onSuccess: setItems,
  });
};
