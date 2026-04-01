import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="relative">
            <Zap className="w-8 h-8 text-neon-blue group-hover:text-neon-cyan transition-colors" />
            <div className="absolute inset-0 blur-lg bg-neon-blue/50 group-hover:bg-neon-cyan/50 transition-colors" />
          </div>
          <span className="text-2xl font-black tracking-tighter neon-text-blue group-hover:neon-text-cyan transition-all">
            NEON<span className="text-white">CHAT</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/rooms" className="text-sm font-medium text-gray-400 hover:text-neon-blue transition-colors">
            Rooms
          </Link>
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20">
            <Shield className="w-4 h-4 text-neon-purple" />
            <span className="text-xs font-bold text-neon-purple uppercase tracking-wider">AI Protected</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 rounded-lg text-sm font-bold bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue hover:text-black transition-all duration-300 neon-glow-blue">
            Connect Wallet
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
