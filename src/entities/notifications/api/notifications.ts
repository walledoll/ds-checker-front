import { TokenService } from '@entities/session/libs/token';
import { Notification } from '../model/types';

const API_URL = import.meta.env.VITE_API_URL;

export const getNotifications = async ({
  is_read,
  limit,
}: {
  is_read?: boolean;
  limit?: number;
}) => {
  const params = new URLSearchParams();

  if (is_read !== undefined && is_read !== null)
    params.append('is_read', is_read.toString());

  if (limit !== undefined && limit !== null)
    params.append('limit', limit.toString());

  const res = await fetch(`${API_URL}/notifications?${params.toString()}`, {
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error(`Error to get notifications: ${res.status}`);

  const data: { notifications: Notification[] } = await res.json();

  return data.notifications;
};
