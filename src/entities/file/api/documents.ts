import { TokenService } from '@entities/session/libs/token';

const API_URL = import.meta.env.VITE_API_URL;

export const uploadDocs = async (files: File[]) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append('file', file);
  });
  const res = await fetch(`${API_URL}/documents`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TokenService.get()}` },
    body: formData,
  });
  if (!res.ok) throw new Error('Error to upload docs');
  return res.json();
};

export const updateAccessBy = async (id: string) => {
  const res = await fetch(`${API_URL}/documents/${id}/access`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error to update access time');
};

export const getDocBy = async (id: string) => {
  const res = await fetch(`${API_URL}/documents/${id}/report`, {
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error get do by id');
  return res.json();
};

export const getPolicy = async () => {
  const res = await fetch(`${API_URL}/documents/policy`, {
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error get do by id');
  return res.json();
};

export const deleteDocBy = async (id: string) => {
  const res = await fetch(`${API_URL}/documents/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error deleting doc');
};

export const getDocs = async ({
  page,
  limit,
  sortByDate,
  filterByStatus,
  search,
}: {
  page: number;
  limit: number;
  sortByDate?: string;
  filterByStatus?: string;
  search?: string;
}) => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (sortByDate) params.append('sortByDate', sortByDate);
  if (filterByStatus) params.append('filterByStatus', filterByStatus);
  if (search) params.append('search', search);

  const res = await fetch(`${API_URL}/documents?${params.toString()}`, {
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error to get docs');
  return res.json();
};

export const getDocPreview = async (id: string) => {
  const res = await fetch(`${API_URL}/documents/${id}/preview`, {
    headers: { Authorization: `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) throw new Error('Error to get doc preview');
  return res.text();
};
