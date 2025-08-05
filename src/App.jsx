import React, { useMemo } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";

import "@solana/wallet-adapter-react-ui/styles.css";
import Navbar from "./components/Navbar";
import { RequestAirdrop } from "./components/RequestAirdrop";
import { ShowSolBalance } from "./components/ShowSolBalance";
import { SignMessage } from "./components/SignMessage";
import { SendTokens } from "./components/SendTokens";

function App() {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const wallets = useMemo(() => [new PhantomWalletAdapter()], [network]);

  return (
    <>
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>
            <Navbar />
            <div className="container mx-auto p-4 flex flex-col lg:flex-row items-center lg:justify-center space-y-6 lg:space-y-0 lg:space-x-6">
              <RequestAirdrop />
              <SignMessage />
              <SendTokens />
            </div>
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
}

export default App;
