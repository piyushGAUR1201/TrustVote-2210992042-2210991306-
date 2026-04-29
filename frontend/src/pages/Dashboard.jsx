import { useEffect, useState } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { Wallet, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function Dashboard() {
  const { account, contract, connectWallet, isConnecting } = useWeb3();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voteStatus, setVoteStatus] = useState(''); // 'success', 'error', 'pending'
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, []);

  useEffect(() => {
    if (contract && account) {
      checkVoteStatus();
    }
  }, [contract, account]);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/voting/candidates');
      setCandidates(res.data);
    } catch (err) {
      console.error('Failed to fetch candidates:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkVoteStatus = async () => {
    try {
      const voted = await contract.hasVoted(account);
      setHasVoted(voted);
    } catch (err) {
      console.error('Error checking vote status:', err);
    }
  };

  const handleVote = async (candidateId) => {
    if (!contract) return;
    try {
      setVoteStatus('pending');
      const tx = await contract.vote(candidateId);
      await tx.wait();
      setVoteStatus('success');
      setHasVoted(true);
      fetchCandidates();
    } catch (err) {
      console.error(err);
      setVoteStatus('error');
    }
  };

  if (!account) {
    return (
      <div className="glass-panel p-10 text-center max-w-lg mx-auto mt-20 animate-fade-in-up">
        <div className="w-20 h-20 bg-orange-500/20 text-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
          <Wallet size={40} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Connect Wallet</h2>
        <p className="text-slate-400 mb-8">Please connect your MetaMask wallet to participate in the voting process.</p>
        <button 
          onClick={connectWallet} 
          disabled={isConnecting}
          className="btn-primary w-full bg-orange-600 hover:bg-orange-500 shadow-orange-500/30 text-lg py-3"
        >
          {isConnecting ? <Loader2 className="animate-spin mr-2" /> : <Wallet className="mr-2" />}
          {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in-up">
      <div className="glass-panel p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between border-blue-500/30 bg-blue-900/10">
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl font-bold text-white">Voting Dashboard</h2>
          <p className="text-slate-400 mt-1">Connected account: <span className="text-blue-400 font-mono text-xs md:text-sm bg-blue-900/40 px-2 py-1 rounded ml-1 break-all">{account}</span></p>
        </div>
        {hasVoted && (
          <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/30 whitespace-nowrap">
            <CheckCircle size={20} />
            <span className="font-medium">Vote Casted</span>
          </div>
        )}
      </div>

      {voteStatus === 'pending' && (
        <div className="glass-panel p-6 mb-8 bg-orange-500/10 border-orange-500/30 flex items-center justify-center gap-3">
          <Loader2 className="animate-spin text-orange-400" size={24} />
          <span className="text-orange-200 font-medium md:text-lg">Transaction pending... Please confirm in MetaMask.</span>
        </div>
      )}
      
      {voteStatus === 'error' && (
        <div className="glass-panel p-4 mb-8 bg-red-500/10 border-red-500/30 text-red-400 flex items-center justify-center gap-2">
          <AlertCircle /> Transaction failed or rejected you.
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-blue-500" size={48} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div key={candidate.candidateId} className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-400 to-purple-500"></div>
              <h3 className="text-2xl font-bold text-white mb-2 ml-4">{candidate.name}</h3>
              <p className="text-slate-400 ml-4 mb-6 text-sm flex items-center justify-between">
                <span>Candidate #{candidate.candidateId}</span>
              </p>
              
              <button 
                onClick={() => handleVote(candidate.candidateId)}
                disabled={hasVoted || voteStatus === 'pending'}
                className="w-full btn-primary !rounded-lg disabled:!bg-slate-700 disabled:!shadow-none flex items-center justify-center gap-2"
              >
                {hasVoted ? 'Already Voted' : 'Vote for Candidate'}
                {!hasVoted && <CheckCircle size={18} />}
              </button>
            </div>
          ))}
          {candidates.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
              No candidates found across the network.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
