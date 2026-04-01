import React, { createContext, useContext, useState, useEffect } from 'react';
import { Message, Room, User } from '../types';
import { generateAnonymousUser } from '../utils/helpers';
import { useSocket } from './SocketContext';

interface ChatContextType {
  currentUser: User;
  currentRoom: Room | null;
  messages: Message[];
  rooms: Room[];
  isTyping: boolean;
  setCurrentRoom: (room: Room | null) => void;
  sendMessage: (text: string) => void;
  joinRoom: (roomCode: string) => void;
  setTyping: (isTyping: boolean) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { socket } = useSocket();
  const [currentUser] = useState<User>(generateAnonymousUser());
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [rooms] = useState<Room[]>([
    { id: 'general', name: 'General Lobby', activeUsers: 12 },
    { id: 'tech', name: 'Tech Talk', activeUsers: 5 },
    { id: 'crypto', name: 'Crypto Hub', activeUsers: 8 },
  ]);

  useEffect(() => {
    if (!socket) return;

    socket.on('receive_message', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('typing_status', (status: boolean) => {
      setIsTyping(status);
    });

    return () => {
      socket.off('receive_message');
      socket.off('typing_status');
    };
  }, [socket]);

  const sendMessage = (text: string) => {
    if (!socket || !currentRoom) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: currentUser.username,
      timestamp: new Date().toISOString(),
      color: currentUser.avatarColor,
      // Simple client-side safety filter simulation
      isFlagged: text.toLowerCase().includes('toxic') || text.toLowerCase().includes('hate'),
      flagReason: 'Potential harmful content detected by AI safety filter',
    };

    socket.emit('send_message', { room: currentRoom.id, message: newMessage });
    setMessages((prev) => [...prev, newMessage]);
  };

  const joinRoom = (roomCode: string) => {
    if (!socket) return;
    
    const room = rooms.find(r => r.id === roomCode) || { id: roomCode, name: `Room: ${roomCode}`, activeUsers: 1 };
    
    socket.emit('join_room', roomCode);
    setCurrentRoom(room);
    setMessages([]); // Clear messages when switching rooms
  };

  const setTyping = (typing: boolean) => {
    if (!socket || !currentRoom) return;
    socket.emit('typing', { room: currentRoom.id, isTyping: typing });
  };

  return (
    <ChatContext.Provider value={{
      currentUser,
      currentRoom,
      messages,
      rooms,
      isTyping,
      setCurrentRoom,
      sendMessage,
      joinRoom,
      setTyping
    }}>
      {children}
    </ChatContext.Provider>
  );
};
