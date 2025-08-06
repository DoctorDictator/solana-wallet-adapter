import { useEffect, useState } from "react";
import {
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [balance, setBalance] = useState(0);
  const wallet = useWallet();
  const { connection } = useConnection();

  useEffect(() => {
    if (!wallet.connected || !wallet.publicKey) {
      setBalance(0);
      return;
    }

    let mounted = true;

    async function fetchBalance() {
      try {
        const lamports = await connection.getBalance(wallet.publicKey);
        if (mounted) {
          setBalance(lamports / LAMPORTS_PER_SOL);
        }
      } catch (err) {
        console.error("Failed to fetch balance:", err);
      }
    }

    fetchBalance();

    return () => {
      mounted = false;
    };
  }, [wallet.connected, wallet.publicKey, connection]);

  useEffect(() => {
    function handleClickOutside() {
      setMenuOpen(false);
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="bg-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="text-white text-xl font-bold tracking-tight">
            Solana Wallet Adapter
          </a>

          <div className="hidden lg:flex items-center space-x-4">
            {!wallet.connected && <WalletMultiButton />}

            {wallet.connected && <WalletDisconnectButton />}
            {wallet.connected && (
              <div className="flex items-center space-x-4">
                <span className="text-white text-lg font-semibold uppercase">
                  SOL Balance:
                </span>
                <span className="px-5 py-3 bg-white/20 backdrop-blur-sm rounded-xl text-white text-xl font-bold shadow-inner">
                  {balance !== null ? balance.toFixed(4) : "—"}
                </span>
              </div>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((o) => !o);
            }}
            className="lg:hidden text-gray-300 hover:text-white focus:outline-none p-2"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-y-0 left-0 w-64 bg-gray-800 transform transition-transform duration-300 ease-in-out z-10 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 space-y-4 mt-6">
          {!wallet.connected && <WalletMultiButton />}
          {wallet.connected && <WalletDisconnectButton />}
          {wallet.connected && (
            <div className="flex items-center space-x-2">
              <span className="text-white font-semibold">Balance:</span>
              <span className="px-3 py-1 bg-white/20 rounded-lg text-white">
                {balance !== null ? balance.toFixed(4) : "—"}
              </span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
