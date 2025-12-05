import { create } from 'zustand';
import { Token, SwapState } from './types';

// Mock Tokens
export const ETH: Token = {
  symbol: 'ETH',
  name: 'Ethereum',
  address: '0x0000000000000000000000000000000000000000',
  decimals: 18,
  logoURI: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=026'
};

export const USDC: Token = {
  symbol: 'USDC',
  name: 'USD Coin',
  address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  decimals: 6,
  logoURI: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png?v=026'
};

export const DAI: Token = {
  symbol: 'DAI',
  name: 'Dai Stablecoin',
  address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
  decimals: 18,
  logoURI: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png?v=026'
};

export const TOKENS = [ETH, USDC, DAI];

export const useSwapStore = create<SwapState>((set) => ({
  fromToken: ETH,
  toToken: USDC,
  fromAmount: '',
  toAmount: '',
  slippage: 0.5,
  isGasless: true, // Default to gasless mode
  setFromToken: (token) => set({ fromToken: token }),
  setToToken: (token) => set({ toToken: token }),
  setFromAmount: (amount) => {
    // Mock price calculation: 1 ETH = 3000 USDC for demo purposes
    // In a real app, you would fetch this from an API or contract
    let rate = 1;
    set((state) => {
      if (state.fromToken.symbol === 'ETH' && state.toToken.symbol === 'USDC') rate = 3000;
      if (state.fromToken.symbol === 'USDC' && state.toToken.symbol === 'ETH') rate = 1 / 3000;
      if (state.fromToken.symbol === 'ETH' && state.toToken.symbol === 'DAI') rate = 3000;
      if (state.fromToken.symbol === 'DAI' && state.toToken.symbol === 'ETH') rate = 1 / 3000;
      
      const numAmount = parseFloat(amount || '0');
      const calculatedTo = numAmount * rate;
      
      return { 
        fromAmount: amount, 
        toAmount: amount ? calculatedTo.toFixed(4) : '' 
      };
    });
  },
  toggleGasless: () => set((state) => ({ isGasless: !state.isGasless })),
  setSlippage: (slippage) => set({ slippage }),
}));
