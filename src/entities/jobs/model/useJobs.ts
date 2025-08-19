import { useMutation, useQuery } from '@tanstack/react-query';
import { getJobBy, startCheck } from '../api/jobs';

export const useStartJob = () => {
  return useMutation({
    mutationFn: startCheck,
    mutationKey: ['jobs'],
  });
};

export const useGetJob = (id: string | null | undefined) => {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: () => getJobBy(id as string),
    enabled: !!id,
  });
};
