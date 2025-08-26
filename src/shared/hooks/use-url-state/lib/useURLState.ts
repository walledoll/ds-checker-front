import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

export const useURLState = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = (key: string) => searchParams.get(key);

  const setParam = useCallback(
    (key: string, value: string | null, resetPage = false) => {
      const newParams = new URLSearchParams(searchParams);

      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }

      if (resetPage) {
        newParams.set('page', '1');
      }

      setSearchParams(newParams);
    },
    [searchParams, setSearchParams],
  );

  return { getParam, setParam };
};
