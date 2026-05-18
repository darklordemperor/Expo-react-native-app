import { useCallback, useEffect, useState } from 'react';

import { useStore } from '../store/useStore';
import type { Order } from '../types';

interface UseOrdersResult {
  orders: Order[];
  loading: boolean;
  refreshing: boolean;
  refresh: () => Promise<void>;
}

export const useOrders = (): UseOrdersResult => {
  const orders = useStore((state) => state.orders);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  const refresh = useCallback(async (): Promise<void> => {
    try {
      setRefreshing(true);
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 1500);
      });
    } catch (error) {
      console.warn('Unable to refresh orders', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  return { orders, loading, refreshing, refresh };
};
