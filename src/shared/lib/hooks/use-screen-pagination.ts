import { PAGE_SIZE } from '@/shared/config';
import { useEffect, useState } from 'react';

export const useScreenPagination = (search?: string) => {
  const [state, setState] = useState({ search, page: 1 });

  if (state.search !== search) {
    setState({ search, page: 1 });
  }

  const setPage = (page: number) => {
    setState(current => ({ ...current, page }));
  };

  return { page: state.page, setPage, pageSize: PAGE_SIZE };
};

export const useClampPage = (page: number, setPage: (page: number) => void, totalPages: number) => {
  useEffect(() => {
    if (totalPages > 0 && page > totalPages) {
      setPage(totalPages);
    }
  }, [page, setPage, totalPages]);
};
