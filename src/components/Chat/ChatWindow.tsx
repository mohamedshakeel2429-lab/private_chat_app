import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Message, Room } from '../../types';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';
import { Hash, Info } from 'lucide-react';

interface ChatWindowProps {
  room: Room | null;
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  onTyping: (isTyping: boolean) => void;
  currentUser: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ 
  room, 
  messages, 
  isTyping, 
  onSendMessage, 
  onTyping,
  currentUser 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!room) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
        <div className="relative mb-8">
          <Hash className="w-24 h-24 text-neon-blue/20" />
          <div className="absolute inset-0 blur-3xl bg-neon-blue/10" />
        </div>
        <h2 className="text-3xl font-black neon-text-blue mb-4 uppercase tracking-tighter">Select a Frequency</h2>
        <p className="text-gray-500 max-w-md leading-relaxed">
          Join an active room from the sidebar or create a new encrypted channel to start chatting anonymously.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background/50">
      {/* Header */}
      <header className="px-8 py-6 glass border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-neon-blue/10 border border-neon-blue/20">
            <Hash className="w-6 h-6 text-neon-blue" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight uppercase">{room.name}</h2>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-neon-blue rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-neon-blue uppercase tracking-widest">
                {room.activeUsers} Active Nodes
              </span>
            </div>
          </div>
        </div>
        <button className="p-2 text-gray-500 hover:text-white transition-colors">
          <Info className="w-5 h-5" />
        </button>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-2 scrollbar-thin scrollbar-thumb-neon-blue/20 scrollbar-track-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isOwn={msg.sender === currentUser} 
            />
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <TypingIndicator />
          </motion.div>
        )}
      </div>

      {/* Input */}
      <MessageInput onSendMessage={onSendMessage} onTyping={onTyping} />
    </div>
  );
};

export default ChatWindow;
