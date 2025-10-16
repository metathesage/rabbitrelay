'use client';

import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import { useMegaETHRealtime } from '@/hooks/useMegaETHRealtime';
import { useMegaETHBalance } from '@/hooks/useMegaETHBalance';
import { useEffect, useState } from 'react';
import { getBlockNumber } from '@/lib/megaeth-api';
import { Activity, Network, Wallet } from 'lucide-react';

export default function MegaETHRealtimeWidget() {
  const { address } = useAccount();
  const { miniBlock, logs, stateChanges } = useMegaETHRealtime(
    address ? [address] : []
  );
  const { data: balance } = useMegaETHBalance(address);
  const [latestBlockNumber, setLatestBlockNumber] = useState<string>('0x0');

  useEffect(() => {
    const fetchBlockNumber = async () => {
      try {
        const blockNumber = await getBlockNumber();
        setLatestBlockNumber(blockNumber);
      } catch (error) {
        console.error('Failed to fetch block number', error);
      }
    };

    fetchBlockNumber();
    const interval = setInterval(fetchBlockNumber, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="glass-card p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d9ff] to-[#b857ff] flex items-center justify-center text-white">
          <Network className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-[#ffb7c5]">
            MegaETH Realtime Feed
          </h2>
          <p className="text-sm text-[#f6f6f9]/60">
            Live data streaming via WebSocket + HTTP
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="glass p-4 rounded-xl">
          <div className="text-xs text-[#f6f6f9]/50 mb-1">Latest Mini Block</div>
          <div className="text-lg font-semibold text-[#00d9ff]">
            {miniBlock?.blockNumber ? parseInt(miniBlock.blockNumber, 16) : '—'}
          </div>
        </div>
        <div className="glass p-4 rounded-xl">
          <div className="text-xs text-[#f6f6f9]/50 mb-1">RPC Block Number</div>
          <div className="text-lg font-semibold text-[#b857ff]">
            {parseInt(latestBlockNumber, 16)}
          </div>
        </div>
        <div className="glass p-4 rounded-xl flex items-center gap-3">
          <Wallet className="w-5 h-5 text-[#ffcfe1]" />
          <div>
            <div className="text-xs text-[#f6f6f9]/50">Your Balance</div>
            <div className="text-lg font-semibold text-[#ffcfe1]">
              {balance ? (parseInt(balance, 16) / 1e18).toFixed(4) : '0.0000'} ETH
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#ffb7c5] mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Latest Logs
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {logs.length === 0 && (
              <p className="text-xs text-[#f6f6f9]/40">Subscribe to contract logs to see events.</p>
            )}
            {logs.map((log) => (
              <div
                key={`${log.transactionHash}-${log.blockNumber}`}
                className="glass p-3 rounded-lg border border-white/5"
              >
                <div className="text-xs text-[#f6f6f9]/50">{log.address}</div>
                <div className="text-xs text-[#f6f6f9]/70 truncate">
                  Tx: {log.transactionHash}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#ffb7c5] mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            State Changes
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {stateChanges.length === 0 && (
              <p className="text-xs text-[#f6f6f9]/40">
                Connect your wallet to monitor address state changes.
              </p>
            )}
            {stateChanges.map((state, index) => (
              <div key={`${state.address}-${index}`} className="glass p-3 rounded-lg border border-white/5">
                <div className="text-xs text-[#f6f6f9]/50">{state.address}</div>
                <div className="text-xs text-[#f6f6f9]/70">
                  Balance: {(parseInt(state.balance, 16) / 1e18).toFixed(4)} ETH
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
