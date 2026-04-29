import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import axios from 'axios';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/api/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify({ role: res.data.role, name: res.data.name }));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="glass-panel p-8 w-full max-w-md animate-fade-in-up relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
          <UserPlus size={32} />
        </div>
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-400">Create Account</h2>
        <p className="text-slate-400 mt-2">Join the blockchain voting network</p>
      </div>

      {error && <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl mb-6 relative z-10">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Full Name" 
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
          />
        </div>
        <div className="relative">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="input-field"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
          />
        </div>
        <div className="relative">
          <input 
            type="password" 
            placeholder="Password" 
            className="input-field"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required 
          />
        </div>
        
        <button type="submit" className="btn-primary w-full group !bg-emerald-600 hover:!bg-emerald-500 shadow-emerald-500/30">
          Register
          <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>
      </form>

      <p className="mt-6 text-center text-slate-400 relative z-10">
        Already have an account? <Link to="/" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">Sign in</Link>
      </p>
    </div>
  );
}
