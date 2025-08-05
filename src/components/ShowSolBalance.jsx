import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export function ShowSolBalance() {
  const { connection } = useConnection();
  const wallet = useWallet();

  if (!wallet.connected) {
    return (
      <div className="max-w-md mx-auto mt-12 p-6 bg-gray-100 rounded-lg shadow-md">
        <p className="text-center text-gray-700">
          Please connect your wallet to view your SOL balance.
        </p>
      </div>
    );
  }
  async function getBalance() {
    if (wallet.publicKey) {
      const balance = await connection.getBalance(wallet.publicKey);
      document.getElementById("balance").innerHTML = balance / LAMPORTS_PER_SOL;
    }
  }

  getBalance();
  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl shadow-2xl ring-2 ring-indigo-900">
      <div className="flex items-center justify-between space-x-4">
        <div className="text-white text-lg font-semibold uppercase tracking-wide">
          SOL Balance:
        </div>
        <div
          id="balance"
          className="px-5 py-3 bg-white/20 backdrop-blur-sm rounded-xl text-white text-xl font-bold tracking-tight shadow-inner"
        ></div>
      </div>
    </div>
  );
}
