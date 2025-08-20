import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  deleteDocBy,
  getDocBy,
  getDocPreview,
  getDocs,
  getPolicy,
  updateAccessBy,
  uploadDocs,
} from '../api/documents';
import { useState } from 'react';

export const useUploadDocs = () => {
  const [uploadedDocIds, setUploadedDocIds] = useState<string[]>([]);
  const mutation = useMutation({
    mutationFn: uploadDocs,
    mutationKey: ['docs'],
    onSuccess: (data: { documents: { id: string }[] }) => {
      const ids = data.documents.map((doc) => doc.id);
      setUploadedDocIds(ids);
    },
  });
  return {
    ...mutation,
    uploadedDocIds,
  };
};

export const useUpdateAccess = () => {
  return useMutation({
    mutationFn: updateAccessBy,
    mutationKey: ['docs'],
  });
};

export const useGetDoc = (
  id: string | null,
  jobStatus: 'completed' | 'failed' | undefined,
) => {
  return useQuery({
    queryKey: ['docs', id],
    queryFn: () => getDocBy(id as string),
    enabled: !!id && (jobStatus === 'completed' || jobStatus === 'failed'),
  });
};

export const useGetPolicy = () => {
  return useQuery({
    queryKey: ['policy'],
    queryFn: getPolicy,
  });
};

export const useDeleteDoc = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDocBy,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['docs'],
        exact: false,
      });
    },
  });
};

export const useGetDocs = (params: {
  page: number;
  limit: number;
  sortByDate?: string;
  filterByStatus?: string;
  search?: string;
}) => {
  return useQuery({
    queryKey: ['docs', params],
    queryFn: () => getDocs(params),
  });
};

export const useGetDocPreview = (id: string | null) => {
  return useQuery({
    queryKey: ['docs', id, 'preview'],
    queryFn: () => getDocPreview(id as string),
    enabled: !!id,
  });
};
