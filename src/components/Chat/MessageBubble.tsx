import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../../types';
import { formatTime } from '../../utils/helpers';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex flex-col mb-6 max-w-[80%]",
        isOwn ? "ml-auto items-end" : "mr-auto items-start"
      )}
    >
      <div className="flex items-center space-x-2 mb-1 px-1">
        {!isOwn && (
          <div 
            className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-black"
            style={{ backgroundColor: message.color }}
          >
            {message.sender.charAt(5)}
          </div>
        )}
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">
          {message.sender}
        </span>
        <span className="text-[10px] text-gray-600">
          {formatTime(new Date(message.timestamp))}
        </span>
      </div>

      <div
        className={cn(
          "relative p-4 rounded-2xl text-sm leading-relaxed transition-all duration-300",
          isOwn 
            ? "bg-neon-blue/10 border border-neon-blue/20 text-neon-blue rounded-tr-none" 
            : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-none",
          message.isFlagged && "border-red-500/50 bg-red-500/5"
        )}
      >
        {message.isFlagged ? (
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2 text-red-500 font-bold text-xs uppercase tracking-tighter">
              <AlertTriangle className="w-4 h-4" />
              <span>Warning: Flagged Content</span>
            </div>
            <p className="blur-[4px] select-none hover:blur-none transition-all duration-500 cursor-help">
              {message.text}
            </p>
            <div className="flex items-center space-x-1 text-[10px] text-gray-500 italic">
              <Info className="w-3 h-3" />
              <span>{message.flagReason}</span>
            </div>
          </div>
        ) : (
          <p>{message.text}</p>
        )}
        
        {/* Glow effect for own messages */}
        {isOwn && !message.isFlagged && (
          <div className="absolute inset-0 -z-10 blur-xl bg-neon-blue/5 opacity-50" />
        )}
      </div>
    </motion.div>
  );
};

export default MessageBubble;
