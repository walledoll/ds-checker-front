<<<<<<< HEAD
import { useMutation, useQuery } from '@tanstack/react-query';
import { getJobBy, startCheck } from '../api/jobs';

export const useStartJob = () => {
  return useMutation({
    mutationFn: startCheck,
    mutationKey: ['jobs'],
  });
};

export const useGetJob = (id: string) => {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: () => getJobBy(id),
  });
};
=======
import { useMutation, useQuery } from "@tanstack/react-query"
import { getJobBy, startCheck } from "../api/jobs"

export const useStartJob = () => {
    return useMutation({
        mutationFn: startCheck,
        mutationKey: ['jobs']
    })
}

export const useGetJob = (id: string) => {
    return useQuery({
        queryKey: ['jobs', id],
        queryFn: () => getJobBy(id)
    });
}
>>>>>>> bf67ffb (feat: add job api integration)
