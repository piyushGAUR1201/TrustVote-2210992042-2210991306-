import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Trophy, Users, Activity } from 'lucide-react';
import axios from 'axios';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899'];

export default function Results() {
  const [candidates, setCandidates] = useState([]);
  const [totalVotes, setTotalVotes] = useState(0);

  useEffect(() => {
    fetchResults();
    const interval = setInterval(fetchResults, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/voting/candidates');
      setCandidates(res.data);
      const total = res.data.reduce((acc, curr) => acc + curr.voteCount, 0);
      setTotalVotes(total);
    } catch (err) {
      console.error(err);
    }
  };

  const leadingCandidate = [...candidates].sort((a, b) => b.voteCount - a.voteCount)[0];

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in-up">
      <div className="glass-panel p-8 mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">Live Election Results</h2>
        <p className="text-slate-400 font-medium flex items-center gap-2">
          <Activity size={18} className="text-blue-400 animate-pulse" /> 
          Real-time blockchain ledger synchronized
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-panel p-6 flex items-center gap-6 border-blue-500/20 bg-blue-900/10 hover:bg-blue-900/20 transition-colors">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Users size={32} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Total Votes Cast</p>
            <h3 className="text-4xl font-bold text-white">{totalVotes}</h3>
          </div>
        </div>

        <div className="glass-panel p-6 flex items-center gap-6 border-emerald-500/20 bg-emerald-900/10 hover:bg-emerald-900/20 transition-colors">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <Trophy size={32} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Current Leader</p>
            <h3 className="text-3xl font-bold text-white max-w-[200px] truncate">{leadingCandidate?.voteCount > 0 ? leadingCandidate.name : 'No votes yet'}</h3>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 h-[400px]">
        <h3 className="text-xl font-bold text-white mb-6">Vote Distribution</h3>
        {candidates.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={candidates} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
              <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} allowDecimals={false} />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(51, 65, 85, 0.5)', borderRadius: '0.75rem', color: '#fff' }} 
              />
              <Bar dataKey="voteCount" radius={[6, 6, 0, 0]} barSize={60}>
                {candidates.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">Waiting for data...</div>
        )}
      </div>
    </div>
  );
}
