import React, { useState } from 'react';
import { useAccount, useSignTypedData } from 'wagmi';
import { parseUnits } from 'viem';
import { useSwapStore, TOKENS } from '../store';
import { ArrowDownIcon, AdjustmentsHorizontalIcon, BoltIcon } from '@heroicons/react/24/solid';

const TokenSelector: React.FC<{
  selected: any;
  onSelect: (t: any) => void;
  exclude?: any;
}> = ({ selected, onSelect, exclude }) => {
  return (
    <div className="flex gap-2">
      {TOKENS.filter((t) => t.symbol !== exclude?.symbol).map((token) => (
        <button
          key={token.symbol}
          onClick={() => onSelect(token)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            selected.symbol === token.symbol
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {token.symbol}
        </button>
      ))}
    </div>
  );
};

export const SwapInterface: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { signTypedDataAsync } = useSignTypedData();
  const [loading, setLoading] = useState(false);
  
  const {
    fromToken,
    toToken,
    fromAmount,
    toAmount,
    isGasless,
    setFromAmount,
    setFromToken,
    setToToken,
    toggleGasless
  } = useSwapStore();

  const handleSwap = async () => {
    if (!address || !fromAmount) return;
    setLoading(true);

    try {
      // Simulate Gasless Swap via EIP-712 Signature (Intent)
      // In production, this data structure comes from your relayer/solver API (e.g., 0x, CoW Swap)
      const domain = {
        name: 'GaslessDex',
        version: '1',
        chainId: 1, // Mainnet for demo
        verifyingContract: '0x1111111111111111111111111111111111111111' as `0x${string}`,
      } as const;

      const types = {
        Order: [
          { name: 'maker', type: 'address' },
          { name: 'fromToken', type: 'address' },
          { name: 'toToken', type: 'address' },
          { name: 'amountIn', type: 'uint256' },
          { name: 'amountOutMin', type: 'uint256' },
          { name: 'validUntil', type: 'uint256' },
        ],
      } as const;

      const message = {
        maker: address,
        fromToken: fromToken.address,
        toToken: toToken.address,
        amountIn: parseUnits(fromAmount, fromToken.decimals),
        amountOutMin: parseUnits(toAmount, toToken.decimals), // Simplistic slippage
        validUntil: BigInt(Math.floor(Date.now() / 1000) + 3600), // 1 hour
      } as const;

      console.log("Requesting Signature for Gasless Order...");
      
      const signature = await signTypedDataAsync({
        domain,
        types,
        primaryType: 'Order',
        message,
      });

      console.log("Signed Intent:", signature);
      alert(`Gasless Order Signed!\n\nSignature sent to relayer (Check Console).`);
      
    } catch (error) {
      console.error("Signing failed:", error);
      alert("Swap cancelled or failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[480px] mx-auto relative">
      {/* Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30 animate-pulse"></div>
      
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-semibold text-lg">Swap</h2>
          <button className="text-slate-400 hover:text-white transition-colors">
            <AdjustmentsHorizontalIcon className="w-6 h-6" />
          </button>
        </div>

        {/* From Input */}
        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/50 hover:border-slate-700 transition-colors">
          <div className="flex justify-between mb-2">
            <span className="text-slate-400 text-sm font-medium">You pay</span>
            <TokenSelector selected={fromToken} onSelect={setFromToken} exclude={toToken} />
          </div>
          <div className="flex justify-between items-center">
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              placeholder="0"
              className="bg-transparent text-3xl font-bold text-white outline-none w-full placeholder-slate-600"
            />
            <div className="flex items-center gap-2 bg-slate-800 rounded-full pl-2 pr-3 py-1 cursor-default">
              <img src={fromToken.logoURI} alt={fromToken.symbol} className="w-6 h-6 rounded-full" />
              <span className="font-semibold text-white">{fromToken.symbol}</span>
            </div>
          </div>
          <div className="mt-2 text-right text-sm text-slate-500">
            Balance: 0.00 (Mock)
          </div>
        </div>

        {/* Swap Arrow */}
        <div className="relative h-2">
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-slate-900 border-4 border-slate-900 rounded-full">
            <div className="bg-slate-800 p-2 rounded-full border border-slate-700 hover:bg-slate-700 cursor-pointer transition-colors"
                 onClick={() => {
                    const temp = fromToken;
                    setFromToken(toToken);
                    setToToken(temp);
                 }}>
              <ArrowDownIcon className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        </div>

        {/* To Input */}
        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/50 hover:border-slate-700 transition-colors mt-2">
          <div className="flex justify-between mb-2">
            <span className="text-slate-400 text-sm font-medium">You receive</span>
            <TokenSelector selected={toToken} onSelect={setToToken} exclude={fromToken} />
          </div>
          <div className="flex justify-between items-center">
            <input
              type="text"
              value={toAmount}
              readOnly
              placeholder="0"
              className="bg-transparent text-3xl font-bold text-slate-300 outline-none w-full placeholder-slate-600 cursor-default"
            />
            <div className="flex items-center gap-2 bg-slate-800 rounded-full pl-2 pr-3 py-1 cursor-default">
              <img src={toToken.logoURI} alt={toToken.symbol} className="w-6 h-6 rounded-full" />
              <span className="font-semibold text-white">{toToken.symbol}</span>
            </div>
          </div>
        </div>

        {/* Gasless Toggle */}
        <div 
          onClick={toggleGasless}
          className={`mt-4 flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
            isGasless 
              ? 'bg-purple-900/20 border-purple-500/50' 
              : 'bg-slate-800/50 border-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isGasless ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
              <BoltIcon className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-semibold ${isGasless ? 'text-purple-300' : 'text-slate-300'}`}>
                Gasless Mode
              </div>
              <div className="text-xs text-slate-500">
                {isGasless ? 'Relayer pays network fees' : 'You pay network fees'}
              </div>
            </div>
          </div>
          <div className={`w-10 h-6 rounded-full relative transition-colors ${isGasless ? 'bg-purple-500' : 'bg-slate-600'}`}>
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isGasless ? 'left-5' : 'left-1'}`} />
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSwap}
          disabled={!isConnected || !fromAmount || loading}
          className={`w-full mt-4 py-4 rounded-xl font-bold text-lg transition-all transform active:scale-95 ${
            !isConnected 
              ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
              : !fromAmount 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Signing...</span>
            </div>
          ) : !isConnected ? (
            'Connect Wallet'
          ) : !fromAmount ? (
            'Enter Amount'
          ) : (
            isGasless ? 'Sign Gasless Swap' : 'Swap'
          )}
        </button>

        {isGasless && fromAmount && (
          <p className="mt-3 text-center text-xs text-slate-500">
            No ETH required for gas. You only sign a message.
          </p>
        )}
      </div>
    </div>
  );
};