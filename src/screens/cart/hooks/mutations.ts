import { apiEndpoints, http, queryKeys } from '@/shared/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AddCartItemData, UpdateCartItemData } from '../types';

const useInvalidateCart = () => {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: queryKeys.cartItems });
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
