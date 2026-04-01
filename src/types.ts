export interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
  isFlagged?: boolean;
  flagReason?: string;
  color: string;
}

export interface Room {
  id: string;
  name: string;
  activeUsers: number;
}

export interface User {
  username: string;
  avatarColor: string;
}
