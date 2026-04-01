import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center space-x-1 px-4 py-2">
      <span className="text-[10px] font-bold text-neon-blue uppercase tracking-widest mr-1">
        Someone is typing
      </span>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -3, 0],
            opacity: [0.4, 1, 0.4]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.2
          }}
          className="w-1 h-1 bg-neon-blue rounded-full"
        />
      ))}
    </div>
  );
};

export default TypingIndicator;
