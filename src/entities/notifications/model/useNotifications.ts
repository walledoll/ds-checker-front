import { useQuery } from '@tanstack/react-query';
import { getNotifications } from '../api/notifications';
import { Notification } from './types';

export const useGetNotifications = (
  params: {
    is_read?: boolean;
    limit?: number;
  } = {},
) => {
  return useQuery<Notification[]>({
    queryKey: ['notifications', params],
    queryFn: () => getNotifications(params),
  });
};
