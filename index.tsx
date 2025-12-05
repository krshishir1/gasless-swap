import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@rainbow-me/rainbowkit/styles.css';

import {
  RainbowKitProvider,
  darkTheme,
} from '@rainbow-me/rainbowkit';
import { WagmiConfig } from 'wagmi';
import { config } from './wagmi';
import { mainnet, polygon, arbitrum, optimism } from 'wagmi/chains';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Extract chains from config if available, or use defaults for RainbowKitProvider
// Note: In Wagmi v1 with RainbowKit, chains are usually passed to RainbowKitProvider
// We'll assume the chains used in config are [mainnet, polygon, arbitrum, optimism]
const chains = [mainnet, polygon, arbitrum, optimism];

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <WagmiConfig config={config}>
      <RainbowKitProvider chains={chains} theme={darkTheme({
        accentColor: '#7b3fe4',
        accentColorForeground: 'white',
        borderRadius: 'medium',
      })}>
        <App />
      </RainbowKitProvider>
    </WagmiConfig>
  </React.StrictMode>
);