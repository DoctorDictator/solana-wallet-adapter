import { ed25519 } from "@noble/curves/ed25519";
import { useWallet } from "@solana/wallet-adapter-react";
import bs58 from "bs58";
import React from "react";
import { toast } from "react-toastify";

export function SignMessage() {
  const wallet = useWallet();

  if (!wallet.connected) {
    return (
      <div className="max-w-sm mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <p className="text-center text-gray-700">
          Please connect your wallet to request an airdrop.
        </p>
      </div>
    );
  }

  async function onClick() {
    if (!wallet.publicKey) throw new Error("Wallet not connected!");
    if (!wallet.signMessage)
      throw new Error("Wallet does not support message signing!");

    const message = document.getElementById("message").value;
    if (!message) {
      toast.error("Please enter a message to sign", {
        position: "top-right",
      });
      return;
    }
    const encodedMessage = new TextEncoder().encode(message);
    const signature = await wallet.signMessage(encodedMessage);

    if (!ed25519.verify(signature, encodedMessage, wallet.publicKey.toBytes()))
      toast.error(`Failed signing the message`, {
        position: "top-right",
      });
    toast.success(`Message signature: ${bs58.encode(signature)}`, {
      position: "top-right",
    });
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl shadow-2xl ring-1 ring-black/10">
      <div className="space-y-4">
        <input
          id="message"
          type="text"
          placeholder="Message"
          className="w-full px-4 py-3 rounded-xl bg-white/90 placeholder-gray-400 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
        />
        <button
          onClick={onClick}
          className="w-full py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow-md hover:bg-white/90 active:scale-95 transition transform"
        >
          Sign Message
        </button>
      </div>
    </div>
  );
}
