'use client';

import { useEffect, useState } from 'react';
import { MegaETHClient, MiniBlockData, LogData, StateChangeData } from '@/lib/megaeth-api';

export function useMegaETHRealtime(addresses: string[] = []) {
  const [miniBlock, setMiniBlock] = useState<MiniBlockData | null>(null);
  const [logs, setLogs] = useState<LogData[]>([]);
  const [stateChanges, setStateChanges] = useState<StateChangeData[]>([]);

  useEffect(() => {
    const client = new MegaETHClient(
      (data) => setMiniBlock(data),
      (data) => setLogs((prev) => [data, ...prev].slice(0, 10)),
      (data) => setStateChanges((prev) => [data, ...prev].slice(0, 10))
    );

    client.connect();

    if (addresses.length > 0) {
      client.subscribeStateChange(addresses);
    }

    return () => client.disconnect();
  }, [addresses.join(',')]);

  return { miniBlock, logs, stateChanges };
}
