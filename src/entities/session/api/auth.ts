import { User } from '@entities/user/model/types';
import { TokenService } from '../libs/token';

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (
  user: Pick<User, 'email' | 'password'>,
): Promise<{ token: string }> => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  });
  if (!res.ok) {
    throw new Error(`Error to login ${user.email}`);
  }
  const data = await res.json();
  TokenService.set(data.token);
  return data;
};

export const register = async (user: User): Promise<{ token: string }> => {
  const res = await fetch(`${API_URL}/auth/registration`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error(`Error to register ${user.fullName}`);
  const data = await res.json();
  TokenService.set(data.token);
  return data;
};

/*export const logout = async (): Promise<void> => {
    const res = await fetch(`${API_URL}/logout`,
        {
            method: "POST",
        }
    );
    if(!res.ok){
        throw new Error("Error to logout");
    }
}
*/

export const logout = async (): Promise<void> => {
  const res = await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) {
    throw new Error('Error to logout');
  }

  TokenService.remove();
  return res.json();
};

export const authMe = async () => {
  const res = await fetch(
    `${API_URL}/users/me`,
    {
      headers: {
        'Authorization': `Bearer ${TokenService.get()}`,
        'Content-Type': 'application/json',
      },
    },
  );
  if (!res.ok) throw new Error('Error to refresh token');
  return res.json();
};
