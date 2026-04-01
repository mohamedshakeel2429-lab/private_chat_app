import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Hash, ArrowRight } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const JoinRoom: React.FC = () => {
  const [code, setCode] = useState('');
  const { joinRoom } = useChat();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      joinRoom(code.trim());
      navigate('/chat');
    }
  };

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center px-6 cyber-grid relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="https://picsum.photos/seed/matrix/1920/1080?grayscale&blur=10" 
          alt="Background" 
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Scanning Line Effect */}
      <motion.div 
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[2px] bg-neon-blue/20 blur-sm z-0 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg glass p-10 rounded-[2.5rem] border-neon-blue/20 relative z-10"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 p-6 rounded-3xl glass border-neon-blue/30 neon-glow-blue">
          <Hash className="w-12 h-12 text-neon-blue" />
        </div>

        <div className="text-center mt-8 mb-10">
          <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">Join Frequency</h2>
          <p className="text-gray-500">Enter a room code to establish an encrypted connection.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Frequency Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ENTER CODE..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-xl font-mono text-neon-blue placeholder-gray-700 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/20 transition-all text-center tracking-[0.2em]"
            />
          </div>

          <button
            type="submit"
            disabled={!code.trim()}
            className="w-full group flex items-center justify-center space-x-3 py-5 rounded-2xl bg-neon-blue text-black font-black text-xl uppercase tracking-tighter neon-glow-blue disabled:opacity-50 transition-all"
          >
            <span>Connect to Node</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Encryption: AES-256</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Safety: AI-V4</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JoinRoom;
