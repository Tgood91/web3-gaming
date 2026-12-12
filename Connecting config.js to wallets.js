import { getActiveConnection, switchChain } from "./wallets.js";
import { toAddEthereumChainParams, calculateMinAmountOut } from "./config.js";

export async function ensureChain(targetChainIdHex) {
  try {
    await switchChain(targetChainIdHex);
  } catch (err) {
    // 4902 = Unrecognized chain ID; prompt the wallet to add it via EIP-3085
    if (err?.code === 4902) {
      const conn = getActiveConnection();
      await conn.provider.request({
        method: "wallet_addEthereumChain",
        params: [toAddEthereumChainParams(targetChainIdHex)],
      });
      return;
    }
    throw err;
  }
}

// Example: 1,000 USDC (6 decimals) quoted at 0.50% (50 bps) slippage -> 995_000_000n
const minOut = calculateMinAmountOut(1_000_000_000n, 50);
