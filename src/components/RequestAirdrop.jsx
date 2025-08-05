import React, { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function RequestAirdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [amount, setAmount] = useState("");

  if (!wallet.connected) {
    return (
      <div className="max-w-sm mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <p className="text-center text-gray-700">
          Please connect your wallet to request an airdrop.
        </p>
      </div>
    );
  }

  async function requestAirdrop() {
    const solAmount = parseFloat(amount);
    if (isNaN(solAmount) || solAmount < 1) {
      toast.error("❌ Please enter a valid amount!", {
        position: "top-right",
      });
      return;
    }

    try {
      await connection.requestAirdrop(
        wallet.publicKey,
        amount * LAMPORTS_PER_SOL
      );

      toast.success(
        `✅ Airdropped ${solAmount} SOL to ${wallet.publicKey.toBase58()}`,
        {
          position: "top-right",
        }
      );
    } catch (error) {
      console.error(error);
      toast.error(`❌ Airdrop failed: ${error.message}`, {
        position: "top-right",
      });
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl shadow-xl">
      <div className="space-y-5">
        <input
          id="amount"
          type="number"
          placeholder="Amount (SOL)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white/90 placeholder-gray-500 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-green-300 transition"
        />
        <button
          onClick={requestAirdrop}
          className="w-full py-3 bg-white text-green-600 font-semibold rounded-lg shadow-md hover:bg-white/90 active:scale-95 transition transform"
        >
          Request Airdrop
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}
