export interface WalletStats {
  address: string;
  totalTransactions: number;
  totalVolumeETH: number;
  totalVolumeUSD: number;
  nftsBought: number;
  nftsSold: number;
  listingsCreated: number;
}

export interface XPStats {
  totalXP: number;
  waveProgress: number;
  waveTotal: number;
  currentWave: number;
  listingXP: number;
  bidXP: number;
  tradeXP: number;
  streakBonus: number;
}

export interface TreasureData {
  chestLevel: number;
  chestLevelName: string;
  totalChests: number;
  rewardTier: string;
  claimedRewards: number;
  unclaimedRewards: number;
  progressToNext: number;
}

export interface ActivityDataPoint {
  date: string;
  trades: number;
  volumeETH: number;
  listings: number;
}

export interface OpenSeaEvent {
  event_type: string;
  event_timestamp: string | number;
  payment?: {
    quantity: string;
    symbol: string;
    decimals: number;
  };
  nft?: {
    identifier: string;
    collection: string;
    name: string;
    image_url: string;
  };
  transaction?: string;
}

export interface WalletData {
  stats: WalletStats;
  xp: XPStats;
  treasure: TreasureData;
  activity: ActivityDataPoint[];
  recentEvents: OpenSeaEvent[];
}

export interface LeaderboardEntry {
  address: string;
  totalXP: number;
  totalVolumeETH: number;
  rank: number;
}

export interface BookmarkedWallet {
  address: string;
  label?: string;
  addedAt: string;
}
