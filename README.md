# 🐰 RabbitRelay - LoFi Tokyo Portal for MegaETH

Welcome to **RabbitRelay**, your surreal gateway to the MegaETH ecosystem! Featuring AI-powered insights, gamified achievements, real-time blockchain data, and a beautiful LoFi Tokyo aesthetic.

## ✨ Features

### 🎨 Design & Aesthetics
- **LoFi Tokyo Theme**: Cherry blossoms, Mount Fuji silhouettes, neon accents, and surreal rabbits
- **Glass Morphism**: 3D glass elements throughout the UI with blur effects
- **Dark Mode**: Midnight ink background with sakura pink accents
- **Animated Background**: Floating cherry blossoms and parallax effects
- **Responsive Design**: Mobile-first approach with beautiful layouts on all devices

### 🔗 Web3 Integration
- **Wallet Connect**: MetaMask, Coinbase Wallet, Rabby support via RainbowKit
- **MegaETH Network**: Built specifically for MegaETH Testnet
- **Real-time Data**: WebSocket integration for instant blockchain updates

### 🤖 AI Features
- **AI Picks**: Daily curated token and NFT recommendations
- **Sentiment Analysis**: Real-time market sentiment for all tokens
- **RabbitRelay AI Score**: 0-100 score blending volume, sentiment, and volatility

### 🏆 Gamification
- **Badge System**: 20+ unique pixel-art badges to unlock
- **XP System**: Earn experience points for all platform activities
- **Streaks**: Daily login and faucet claim streaks
- **Leaderboards**: Compete with other explorers

### 📱 Core Pages
- **Home**: Hero section with quick links and platform overview
- **Tokens**: Browse and analyze top MegaETH tokens
- **NFTs**: Explore NFT collections with real-time data
- **Faucet**: Claim testnet ETH and build streaks
- **Ecosystem**: Discover all MegaETH dApps and projects
- **Resources**: Tools, docs, and community links
- **News**: Latest updates and announcements
- **Profile**: View badges, stats, and achievements

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- A WalletConnect Project ID (get from [cloud.walletconnect.com](https://cloud.walletconnect.com))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd rabbitrelay
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your WalletConnect Project ID:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 with custom theme
- **Web3**: wagmi, viem, RainbowKit
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: TanStack Query
- **Blockchain**: MegaETH Testnet

## 📂 Project Structure

```
rabbitrelay/
├── app/              # Next.js app directory
│   ├── ecosystem/    # Ecosystem page
│   ├── faucet/       # Faucet page
│   ├── nfts/         # NFTs page
│   ├── news/         # News page
│   ├── profile/      # User profile pages
│   ├── resources/    # Resources page
│   └── tokens/       # Tokens page
├── components/       # React components
│   ├── Background.tsx
│   ├── FloatingGlassElements.tsx
│   ├── Navigation.tsx
│   ├── Providers.tsx
│   └── SocialLogin.tsx
├── data/             # Static data
│   ├── badges.ts
│   ├── news.ts
│   ├── nfts.ts
│   ├── resources.ts
│   └── tokens.ts
├── hooks/            # Custom React hooks
│   └── useMegaETHBalance.ts
├── lib/              # Utilities and configs
│   ├── megaeth-api.ts
│   └── wagmi-config.ts
└── public/           # Static assets
    └── images/
```

## 🎯 MegaETH Integration

RabbitRelay is built specifically for MegaETH Testnet:

- **Chain ID**: 6342
- **RPC URL**: https://carrot.megaeth.com/rpc
- **WebSocket**: wss://carrot.megaeth.com/wss
- **Explorer**: https://www.megaexplorer.xyz/
- **Block Time**: 1ms (ultra-fast!)

### Real-time API Features

The app uses MegaETH's WebSocket API for:
- Mini block streaming
- Event log monitoring
- State change subscriptions
- Real-time balance updates

## 🎨 Brand & Design System

### Colors
- **Sakura Pink**: `#ffb7c5`
- **Blush**: `#ffcfe1`
- **Midnight Ink**: `#1a1a2b`
- **Cloud**: `#f6f6f9`
- **Neon Blue**: `#00d9ff`
- **Neon Purple**: `#b857ff`

### Typography
- **Headings**: Poppins (geometric sans)
- **Body**: Inter/Geist (humanist sans)

### Glass Morphism Classes
- `.glass` - Basic glass effect
- `.glass-card` - Glass card with hover effects
- `.glass-nav` - Navigation bar glass effect

## 🏅 Badge System

Badges are organized by category:

1. **Onboarding / Identity**: Relay OG, First Hop, Verified Relay
2. **Faucet & Streaks**: Hydrated Hopper, Endless Stream
3. **Trading & Tokens**: Mega Trader, Cherry Blossom Trader
4. **NFT Exploration**: NFT Explorer, Collector's Warren
5. **AI Picks & Sentiment**: AI Believer, AI Whisperer
6. **Social & Sharing**: Signal Booster, Community Rabbit
7. **Seasonal / Thematic**: Cherry Blossom Season, Year of the Rabbit

## 🔧 Development

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## 🤝 Contributing

We welcome contributions! Please open an issue or submit a PR.

## 📄 License

MIT License - feel free to use this project as inspiration for your own Web3 portal!

## 🐰 About

Built with ❤️ for the MegaETH community. RabbitRelay is your surreal gateway to the fastest blockchain in the world.

**Join the Hop!** 🌸
