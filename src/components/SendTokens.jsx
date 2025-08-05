import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { toast } from "react-toastify";

export function SendTokens() {
  const wallet = useWallet();
  const { connection } = useConnection();

  if (!wallet.connected) {
    return (
      <div className="max-w-sm mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <p className="text-center text-gray-700">
          Please connect your wallet to request an airdrop.
        </p>
      </div>
    );
  }

  async function sendTokens() {
    let to = document.getElementById("to").value;
    let amount = document.getElementById("amount").value;

    const transaction = new Transaction();
    transaction.add(
      SystemProgram.transfer({
        fromPubkey: wallet.publicKey,
        toPubkey: new PublicKey(to),
        lamports: amount * LAMPORTS_PER_SOL,
      })
    );

    try {
      await wallet.sendTransaction(transaction, connection);
      toast.success(`"Sent ${amount} SOL to ${to}`, {
        position: "top-right",
      });
    } catch (error) {
      console.error(error);
      toast.error(`❌ Airdrop failed: ${error.message}`, {
        position: "top-right",
      });
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl shadow-2xl ring-1 ring-black/10">
      <div className="space-y-4">
        <input
          id="to"
          type="text"
          placeholder="Recipient Address"
          className="w-full px-4 py-3 rounded-xl bg-white/90 placeholder-gray-400 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
        />
        <input
          id="amount"
          type="number"
          placeholder="Amount"
          className="w-full px-4 py-3 rounded-xl bg-white/90 placeholder-gray-400 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
        />
        <button
          onClick={sendTokens}
          className="w-full py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow-md hover:bg-white/90 active:scale-95 transition transform"
        >
          Send Tokens
        </button>
      </div>
    </div>
  );
}
