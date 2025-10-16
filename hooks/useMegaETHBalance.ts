'use client';

import { useQuery } from '@tanstack/react-query';
import { queryBalance } from '@/lib/megaeth-api';

export function useMegaETHBalance(address?: string) {
  return useQuery({
    queryKey: ['megaeth-balance', address],
    queryFn: async () => {
      if (!address) return '0x0';
      return queryBalance(address);
    },
    enabled: Boolean(address),
    refetchInterval: 15000,
  });
}
