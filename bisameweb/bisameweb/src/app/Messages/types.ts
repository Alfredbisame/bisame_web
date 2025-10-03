export interface Message {
  id: string;
  avatar?: string;
  avatarIcon?: string;
  avatarColor: string;
  avatarImage?: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  isRead: boolean;
  status: 'active' | 'closed';
  adTitle?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
  type: 'text' | 'image' | 'file';
  status?: 'sent' | 'delivered' | 'read';
}

export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
}
