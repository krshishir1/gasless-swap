export interface Token {
  symbol: string;
  name: string;
  address: `0x${string}`;
  decimals: number;
  logoURI: string;
}

export interface SwapState {
  fromToken: Token;
  toToken: Token;
  fromAmount: string;
  toAmount: string; // Typically calculated based on price
  slippage: number;
  isGasless: boolean;
  setFromToken: (token: Token) => void;
  setToToken: (token: Token) => void;
  setFromAmount: (amount: string) => void;
  toggleGasless: () => void;
  setSlippage: (slippage: number) => void;
}
