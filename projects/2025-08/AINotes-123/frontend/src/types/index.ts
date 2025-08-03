export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'meeting' | 'creative' | 'headline' | 'research';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  isOnChain: boolean;
  tokenId?: string;
  transactionHash?: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string | null;
}

export type CategoryInfo = {
  id: 'meeting' | 'creative' | 'headline' | 'research';
  name: string;
  icon: string;
  description: string;
  color: string;
};