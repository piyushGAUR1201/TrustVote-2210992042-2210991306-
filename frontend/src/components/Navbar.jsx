import { Link } from 'react-router-dom'
import { Vote } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="glass-panel mx-4 mt-4 px-6 py-4 flex justify-between items-center sticky top-4 z-50">
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-400">
        <Vote className="w-8 h-8" />
        TrustVote
      </Link>
      <div className="flex gap-6 items-center font-medium">
        <Link to="/results" className="hover:text-blue-400 transition-colors">Results</Link>
        <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 transition-colors">Cast Vote</Link>
        <Link to="/admin" className="hover:text-blue-400 transition-colors">Admin</Link>
        <div className="w-px h-6 bg-slate-700"></div>
        <Link to="/" className="text-slate-400 hover:text-white transition-colors text-sm">Logout</Link>
      </div>
    </nav>
  )
}
