import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { megaethTestnet } from 'viem/chains';

const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? 'rabbitrelay-demo';

export const config = getDefaultConfig({
  appName: 'RabbitRelay',
  projectId,
  chains: [megaethTestnet],
  ssr: true,
});
