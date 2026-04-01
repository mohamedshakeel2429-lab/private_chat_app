import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Shield, MessageSquare, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-24 overflow-hidden cyber-grid">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-neon-blue/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-neon-purple/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border-neon-blue/20 mb-8"
          >
            <Zap className="w-4 h-4 text-neon-blue" />
            <span className="text-xs font-bold text-neon-blue uppercase tracking-widest">v2.0 Protocol Active</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-full max-w-4xl mx-auto mb-20 group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 blur-3xl rounded-full group-hover:scale-110 transition-transform duration-700" />
            <div className="relative glass rounded-[3rem] overflow-hidden border-neon-blue/20 p-2">
              <img 
                src="https://picsum.photos/seed/cyberpunk-city/1200/600?blur=2" 
                alt="Cyberpunk Cityscape" 
                className="w-full h-auto rounded-[2.5rem] opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              {/* Floating UI elements for design */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 right-10 glass p-4 rounded-2xl border-neon-cyan/30 hidden md:block"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
                  <span className="text-[10px] font-black text-neon-cyan uppercase tracking-widest">Signal: Encrypted</span>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-20 left-10 glass p-4 rounded-2xl border-neon-purple/30 hidden md:block"
              >
                <div className="flex items-center space-x-3">
                  <Shield className="w-4 h-4 text-neon-purple" />
                  <span className="text-[10px] font-black text-neon-purple uppercase tracking-widest">AI Safety: Active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none"
          >
            ANONYMOUS <br />
            <span className="neon-text-blue">ENCRYPTED</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
              CONVERSATIONS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The next generation of anonymous communication. Powered by AI safety filters and end-to-end encryption. No logs, no tracking, just pure interaction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/rooms"
              className="px-8 py-4 rounded-2xl bg-neon-blue text-black font-black text-lg neon-glow-blue hover:scale-105 transition-all duration-300"
            >
              START CHATTING NOW
            </Link>
            <button className="px-8 py-4 rounded-2xl glass border-white/10 text-white font-bold text-lg hover:bg-white/5 transition-all">
              VIEW PROTOCOL
            </button>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "AI Moderation",
              desc: "Real-time safety filters detect and flag harmful content instantly.",
              color: "text-neon-blue"
            },
            {
              icon: MessageSquare,
              title: "Total Anonymity",
              desc: "No accounts, no emails. Just generate a ghost profile and start talking.",
              color: "text-neon-purple"
            },
            {
              icon: Globe,
              title: "Global Nodes",
              desc: "Distributed server architecture ensures zero downtime and high speed.",
              color: "text-neon-cyan"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 + i * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-neon-blue/20 transition-all group"
            >
              <div className={cn("p-4 rounded-2xl bg-white/5 w-fit mb-6 group-hover:scale-110 transition-transform", feature.color)}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-tight">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
