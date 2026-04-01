import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Chat/Sidebar';
import ChatWindow from '../components/Chat/ChatWindow';
import Modal from '../components/UI/Modal';
import { useChat } from '../context/ChatContext';
import { Hash, Plus } from 'lucide-react';

const ChatRoom: React.FC = () => {
  const { 
    currentUser, 
    currentRoom, 
    messages, 
    rooms, 
    isTyping, 
    sendMessage, 
    joinRoom, 
    setTyping 
  } = useChat();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoomCode, setNewRoomCode] = useState('');

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRoomCode.trim()) {
      joinRoom(newRoomCode.trim());
      setIsModalOpen(false);
      setNewRoomCode('');
    }
  };

  return (
    <div className="h-screen pt-20 flex overflow-hidden">
      <Sidebar 
        rooms={rooms} 
        currentRoom={currentRoom} 
        onJoinRoom={joinRoom} 
        onCreateRoom={() => setIsModalOpen(true)}
      />
      
      <main className="flex-1 relative">
        <ChatWindow 
          room={currentRoom}
          messages={messages}
          isTyping={isTyping}
          onSendMessage={sendMessage}
          onTyping={setTyping}
          currentUser={currentUser.username}
        />
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create/Join Frequency"
      >
        <form onSubmit={handleCreateRoom} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Room Code</label>
            <div className="relative">
              <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neon-blue" />
              <input
                type="text"
                value={newRoomCode}
                onChange={(e) => setNewRoomCode(e.target.value)}
                placeholder="e.g. CYBER-PUNK-99"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={!newRoomCode.trim()}
            className="w-full py-4 rounded-xl bg-neon-blue text-black font-black uppercase tracking-tighter neon-glow-blue disabled:opacity-50 transition-all"
          >
            Initialize Connection
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ChatRoom;
