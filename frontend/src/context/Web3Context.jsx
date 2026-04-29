import { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import VotingArtifact from '../contracts/Voting.json';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }
    try {
      setIsConnecting(true);
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      // Force MetaMask to switch to the Localhost network automatically
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: '0x539' }], // 1337 in hex
        });
      } catch (switchError) {
        // If the network is missing, add it automatically
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0x539',
              chainName: 'TrustVote Local',
              rpcUrls: ['http://127.0.0.1:8545'],
              nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
            }],
          });
        }
      }

      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const signer = await browserProvider.getSigner();
      
      const votingContract = new ethers.Contract(CONTRACT_ADDRESS, VotingArtifact.abi, signer);
      
      setAccount(accounts[0]);
      setProvider(browserProvider);
      setContract(votingContract);
    } catch (error) {
      console.error("Connection error:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          setAccount(null);
          setContract(null);
        }
      });
    }
  }, []);

  return (
    <Web3Context.Provider value={{ account, provider, contract, connectWallet, isConnecting }}>
      {children}
    </Web3Context.Provider>
  );
}

export const useWeb3 = () => useContext(Web3Context);
