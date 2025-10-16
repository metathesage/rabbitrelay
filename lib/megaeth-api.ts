// MegaETH Realtime API Integration for RabbitRelay
// Real-time WebSocket + HTTP setup for badges, sentiment, and leaderboard sync

import axios from 'axios';

const MEGAETH_WS = 'wss://carrot.megaeth.com/wss';
const MEGAETH_HTTP = 'https://carrot.megaeth.com/rpc';

export interface MiniBlockData {
  blockNumber: string;
  timestamp: string;
  transactions: string[];
}

export interface LogData {
  address: string;
  topics: string[];
  data: string;
  blockNumber: string;
  transactionHash: string;
}

export interface StateChangeData {
  address: string;
  balance: string;
  nonce: string;
  code: string;
}

export class MegaETHClient {
  private ws: WebSocket | null = null;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private subscriptions: Map<number, (data: any) => void> = new Map();
  private subscriptionId = 0;

  constructor(
    private onMiniBlock?: (data: MiniBlockData) => void,
    private onLog?: (data: LogData) => void,
    private onStateChange?: (data: StateChangeData) => void
  ) {}

  connect() {
    if (typeof window === 'undefined') return; // Only run on client side

    try {
      this.ws = new WebSocket(MEGAETH_WS);

      this.ws.onopen = () => {
        console.log('🐰 MegaETH WebSocket connected');
        this.subscribeMiniBlocks();
      };

      this.ws.onmessage = (event) => {
        const parsed = JSON.parse(event.data);
        
        if (parsed.method === 'eth_subscription') {
          const { subscription, result } = parsed.params;
          const callback = this.subscriptions.get(subscription);
          if (callback) {
            callback(result);
          }
        }
      };

      this.ws.onerror = (error) => {
        console.error('🐰 MegaETH WebSocket error:', error);
      };

      this.ws.onclose = () => {
        console.log('🐰 MegaETH WebSocket disconnected. Reconnecting...');
        this.reconnectTimeout = setTimeout(() => this.connect(), 5000);
      };
    } catch (error) {
      console.error('🐰 Failed to connect to MegaETH WebSocket:', error);
    }
  }

  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  private subscribeMiniBlocks() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

    const id = ++this.subscriptionId;
    this.ws.send(JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_subscribe',
      params: ['miniBlocks'],
      id
    }));

    if (this.onMiniBlock) {
      this.subscriptions.set(id, this.onMiniBlock);
    }
  }

  subscribeLogs(address: string, topics: string[]) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

    const id = ++this.subscriptionId;
    this.ws.send(JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_subscribe',
      params: [
        'logs',
        {
          address,
          topics
        }
      ],
      id
    }));

    if (this.onLog) {
      this.subscriptions.set(id, this.onLog);
    }
  }

  subscribeStateChange(addresses: string[]) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

    const id = ++this.subscriptionId;
    this.ws.send(JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_subscribe',
      params: ['stateChange', addresses],
      id
    }));

    if (this.onStateChange) {
      this.subscriptions.set(id, this.onStateChange);
    }
  }
}

// HTTP API Methods
export async function queryBalance(address: string): Promise<string> {
  const res = await axios.post(MEGAETH_HTTP, {
    jsonrpc: '2.0',
    method: 'eth_getBalance',
    params: [address, 'latest'],
    id: Date.now()
  });
  return res.data.result;
}

export async function sendRealtimeTx(signedTx: string): Promise<string> {
  const res = await axios.post(MEGAETH_HTTP, {
    jsonrpc: '2.0',
    method: 'realtime_sendRawTransaction',
    params: [signedTx],
    id: Date.now()
  });
  return res.data.result;
}

export async function getLogsWithCursor(
  address: string,
  fromBlock: string,
  toBlock: string,
  topics: string[],
  cursor?: string
): Promise<any> {
  const res = await axios.post(MEGAETH_HTTP, {
    jsonrpc: '2.0',
    method: 'eth_getLogsWithCursor',
    params: [{
      fromBlock,
      toBlock,
      address,
      topics,
      ...(cursor && { cursor })
    }],
    id: Date.now()
  });
  return res.data.result;
}

export async function getBlockNumber(): Promise<string> {
  const res = await axios.post(MEGAETH_HTTP, {
    jsonrpc: '2.0',
    method: 'eth_blockNumber',
    params: [],
    id: Date.now()
  });
  return res.data.result;
}

export async function getTransactionReceipt(txHash: string): Promise<any> {
  const res = await axios.post(MEGAETH_HTTP, {
    jsonrpc: '2.0',
    method: 'eth_getTransactionReceipt',
    params: [txHash],
    id: Date.now()
  });
  return res.data.result;
}
