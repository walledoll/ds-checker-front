import { useMutation, useQuery } from '@tanstack/react-query';
import { getJobBy, startCheck } from '../api/jobs';
import { useState } from 'react';

export const useStartJob = () => {
  const [jobIds, setJobIds] = useState<string[]>([]);

  const mutation = useMutation({
    mutationFn: startCheck,
    mutationKey: ['start-job'],
    onSuccess: (data) => {
      const ids = data.job_ids; 
      setJobIds(ids);
    },
    onError: (error) => {
      console.error('Ошибка запуска задач:', error);
    },
  });

  return {
    ...mutation,
    jobIds,
  };
};
export const useGetJob = (id: string | null | undefined) => {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: () => getJobBy(id as string),
    enabled: !!id,
  });
};
