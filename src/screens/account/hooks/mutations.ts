import { apiEndpoints, http, queryKeys } from '@/shared/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ConfirmEmailChangeData,
  ConfirmPasswordChangeData,
  ConfirmUserEmailData,
  RequestEmailChangeData,
  RequestPasswordChangeData,
  ResendUserEmailData,
  UpdateUserBioData,
  UploadUserImageData,
} from '../types';

export const useUpdateUserBio = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateUserBioData) => http<void>(apiEndpoints.users.me, { method: 'PATCH', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me });
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};

export const useConfirmUserEmail = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ConfirmUserEmailData) =>
      http<void>(apiEndpoints.auth.confirmEmail, { method: 'POST', body: data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.user.me }),
  });
};

export const useResendUserEmail = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ResendUserEmailData) =>
      http<void>(apiEndpoints.auth.resendConfirmation, { method: 'POST', body: data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.user.me }),
  });
};

export const useRequestEmailChange = () => {
  return useMutation({
    mutationFn: (data: RequestEmailChangeData) =>
      http<void>(apiEndpoints.users.meEmailRequest, { method: 'POST', body: data }),
  });
};

export const useConfirmEmailChange = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ConfirmEmailChangeData) =>
      http<void>(apiEndpoints.users.meEmailConfirm, { method: 'POST', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me });
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};

export const useRequestPasswordChange = () => {
  return useMutation({
    mutationFn: (data: RequestPasswordChangeData) =>
      http<void>(apiEndpoints.users.mePasswordRequest, { method: 'POST', body: data }),
  });
};

export const useConfirmPasswordChange = () => {
  return useMutation({
    mutationFn: (data: ConfirmPasswordChangeData) =>
      http<void>(apiEndpoints.users.mePasswordConfirm, { method: 'POST', body: data }),
  });
};

export const useUploadUserImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file }: UploadUserImageData) => {
      const body = new FormData();
      body.append('file', file);

      return http<void>(apiEndpoints.static.users, { method: 'POST', body });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me });
      queryClient.invalidateQueries({ queryKey: queryKeys.user.all });
    },
  });
};
