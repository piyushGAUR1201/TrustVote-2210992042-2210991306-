import { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { Shield, PlusCircle, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Admin() {
  const { account, contract } = useWeb3();
  const [isAdmin, setIsAdmin] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [status, setStatus] = useState(''); // 'pending', 'success', 'error'

  useEffect(() => {
    checkAdmin();
  }, [account, contract]);

  const checkAdmin = async () => {
    if (contract && account) {
      try {
        const adminAddress = await contract.admin();
        setIsAdmin(adminAddress.toLowerCase() === account.toLowerCase());
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    if (!contract || !candidateName.trim()) return;

    try {
      setStatus('pending');
      const tx = await contract.addCandidate(candidateName);
      await tx.wait();
      setStatus('success');
      setCandidateName('');
      setTimeout(() => setStatus(''), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (!isAdmin) {
    return (
      <div className="glass-panel p-10 text-center max-w-lg mx-auto mt-20">
        <Shield size={48} className="text-red-500 mx-auto mb-4 opacity-50" />
        <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
        <p className="text-slate-400">You do not have administrative privileges on the connected wallet.</p>
        <p className="text-slate-500 text-sm mt-4">Make sure you are connected with the deployer account.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
      <div className="glass-panel p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl flex-shrink-0">
            <Shield size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Admin Panel</h2>
            <p className="text-slate-400 mt-1">Manage Election Parameters securely on-chain.</p>
          </div>
        </div>

        <form onSubmit={handleAddCandidate} className="space-y-6">
          <div className="glass-panel p-6 bg-slate-800/40 border-slate-700/50">
            <h3 className="text-lg font-medium text-white mb-4">Add New Candidate</h3>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="Candidate Full Name"
                className="input-field flex-grow"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={status === 'pending' || !candidateName.trim()}
                className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap min-w-[140px] disabled:bg-slate-700 disabled:text-slate-400"
              >
                {status === 'pending' ? <Loader2 className="animate-spin w-5 h-5" /> : <PlusCircle className="w-5 h-5" />}
                Add Candidate
              </button>
            </div>

            {status === 'success' && (
              <p className="mt-4 text-emerald-400 flex items-center gap-2 text-sm bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                <CheckCircle size={18} className="flex-shrink-0" />
                Candidate added to the blockchain successfully.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-red-400 flex items-center gap-2 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                <AlertCircle size={18} className="flex-shrink-0" />
                Transaction failed. Ensure network connection and permissions.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
