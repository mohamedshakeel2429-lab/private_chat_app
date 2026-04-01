import React from 'react';
import { motion } from 'framer-motion';

const Loader: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear"
        }}
        className="w-12 h-12 border-4 border-neon-blue/30 border-t-neon-blue rounded-full neon-glow-blue"
      />
    </div>
  );
};

export default Loader;
