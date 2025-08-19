import { useMutation, useQuery } from '@tanstack/react-query';
import {
  deleteDocBy,
  getDocBy,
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
  return useMutation({
    mutationFn: deleteDocBy,
  });
};
