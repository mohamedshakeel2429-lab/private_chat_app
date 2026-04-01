import React from 'react';
import { Hash, Users, Plus } from 'lucide-react';
import { Room } from '../../types';
import { cn } from '../../lib/utils';

interface SidebarProps {
  rooms: Room[];
  currentRoom: Room | null;
  onJoinRoom: (id: string) => void;
  onCreateRoom: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ rooms, currentRoom, onJoinRoom, onCreateRoom }) => {
  return (
    <div className="w-72 h-full glass border-r border-white/5 flex flex-col">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Channels</h2>
          <button 
            onClick={onCreateRoom}
            className="p-1.5 rounded-lg bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue hover:text-black transition-all"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => onJoinRoom(room.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group",
                currentRoom?.id === room.id 
                  ? "bg-neon-blue/10 border border-neon-blue/20 text-neon-blue" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className="flex items-center space-x-3">
                <Hash className={cn(
                  "w-4 h-4",
                  currentRoom?.id === room.id ? "text-neon-blue" : "text-gray-600 group-hover:text-gray-400"
                )} />
                <span className="text-sm font-bold tracking-tight">{room.name}</span>
              </div>
              <div className="flex items-center space-x-1 opacity-60">
                <Users className="w-3 h-3" />
                <span className="text-[10px] font-mono">{room.activeUsers}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-6 border-t border-white/5 space-y-4">
        {/* User Profile Section */}
        <div className="flex items-center space-x-4 p-3 rounded-2xl bg-white/5 border border-white/10">
          <div className="relative">
            <img 
              src={`https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${Math.random()}&backgroundColor=b6e3f4,c0aede,d1d4f9`} 
              alt="Avatar" 
              className="w-10 h-10 rounded-xl bg-neon-blue/20 p-1"
            />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-white truncate uppercase tracking-tighter">Ghost User</p>
            <p className="text-[10px] text-neon-blue font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>

        <div className="glass p-4 rounded-2xl border-neon-purple/20 bg-neon-purple/5">
          <p className="text-[10px] font-bold text-neon-purple uppercase tracking-widest mb-2">System Status</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-xs text-gray-400 font-medium">Nodes Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
