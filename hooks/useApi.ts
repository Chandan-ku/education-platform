import { useCallback, useState } from 'react';
import { ErrorResponse } from '@/types/api.types';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ErrorResponse | null;
}

export function useApi<T, A extends unknown[]>(apiFunction: (...args: A) => Promise<T>) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: A): Promise<T> => {
      setState({ data: null, loading: true, error: null });

      try {
        const result = await apiFunction(...args);
        setState({ data: result, loading: false, error: null });
        return result;
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'An error occurred';
        const errorResponse: ErrorResponse = {
          message,
          status: 500,
        };

        setState({ data: null, loading: false, error: errorResponse });
        throw error;
      }
    },
    [apiFunction],
  );

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    execute,
  };
}
