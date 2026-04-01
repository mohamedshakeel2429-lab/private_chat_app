import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import ChatRoom from './pages/ChatRoom';
import JoinRoom from './pages/JoinRoom';
import { SocketProvider } from './context/SocketContext';
import { ChatProvider } from './context/ChatContext';

const App: React.FC = () => {
  return (
    <Router>
      <SocketProvider>
        <ChatProvider>
          <div className="min-h-screen bg-background text-foreground selection:bg-neon-blue/30 overflow-x-hidden">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rooms" element={<JoinRoom />} />
              <Route path="/chat" element={<ChatRoom />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </ChatProvider>
      </SocketProvider>
    </Router>
  );
};

export default App;
