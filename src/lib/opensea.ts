import { getCached, setCache } from "./cache";
import type {
  WalletStats,
  XPStats,
  TreasureData,
  ActivityDataPoint,
  OpenSeaEvent,
  WalletData,
} from "@/types";
import { weiToETH } from "./ethereum";

const OPENSEA_API_BASE = "https://api.opensea.io/api/v2";

function getDateString(ts: unknown): string | null {
  if (!ts) return null;
  // Unix timestamp (number or numeric string)
  if (typeof ts === "number") {
    return new Date(ts * 1000).toISOString().split("T")[0];
  }
  const str = String(ts);
  // Numeric string (Unix seconds)
  if (/^\d+$/.test(str)) {
    return new Date(Number(str) * 1000).toISOString().split("T")[0];
  }
  // ISO string
  if (str.includes("T")) {
    return str.split("T")[0];
  }
  // Already a date string
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return str;
  }
  return null;
}

function getApiKey(): string {
  return process.env.OPENSEA_API_KEY || "";
}

async function openseaFetch(path: string): Promise<Response> {
  const apiKey = getApiKey();
  const res = await fetch(`${OPENSEA_API_BASE}${path}`, {
    headers: {
      accept: "application/json",
      "x-api-key": apiKey,
    },
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    throw new Error(`OpenSea API error: ${res.status} ${res.statusText}`);
  }
  return res;
}

async function fetchAccountEvents(
  address: string,
  eventType?: string,
  limit = 50
): Promise<OpenSeaEvent[]> {
  let path = `/events/accounts/${address}?limit=${limit}`;
  if (eventType) path += `&event_type=${eventType}`;

  const res = await openseaFetch(path);
  const data = await res.json();
  return data.asset_events || [];
}

async function fetchAllEvents(address: string): Promise<OpenSeaEvent[]> {
  const cacheKey = `events:${address.toLowerCase()}`;
  const cached = getCached<OpenSeaEvent[]>(cacheKey);
  if (cached) return cached;

  const [sales, transfers, listings] = await Promise.all([
    fetchAccountEvents(address, "sale", 50),
    fetchAccountEvents(address, "transfer", 50),
    fetchAccountEvents(address, undefined, 50),
  ]);

  const eventMap = new Map<string, OpenSeaEvent>();
  for (const e of [...sales, ...transfers, ...listings]) {
    const key = `${e.event_type}:${String(e.event_timestamp)}:${e.nft?.identifier || ""}`;
    eventMap.set(key, e);
  }
  const all = Array.from(eventMap.values());
  setCache(cacheKey, all);
  return all;
}

function computeStats(
  address: string,
  events: OpenSeaEvent[],
  ethPrice: number
): WalletStats {
  let totalVolumeETH = 0;
  let nftsBought = 0;
  let nftsSold = 0;
  let listingsCreated = 0;
  const txSet = new Set<string>();

  const addrLower = address.toLowerCase();

  for (const event of events) {
    if (event.transaction) txSet.add(event.transaction);

    if (event.event_type === "sale") {
      if (event.payment && event.payment.quantity) {
        const decimals = event.payment.decimals ?? 18;
        const amount = weiToETH(String(event.payment.quantity), decimals);
        if (isFinite(amount)) totalVolumeETH += amount;
      }
      nftsBought += 0.5;
      nftsSold += 0.5;
    }

    if (event.event_type === "listing") {
      listingsCreated++;
    }

    if (event.event_type === "transfer") {
      nftsBought += 0.5;
    }
  }

  // Round to integers
  nftsBought = Math.round(nftsBought);
  nftsSold = Math.round(nftsSold);

  return {
    address: addrLower,
    totalTransactions: Math.max(txSet.size, events.length),
    totalVolumeETH: Math.round(totalVolumeETH * 10000) / 10000,
    totalVolumeUSD:
      Math.round(totalVolumeETH * ethPrice * 100) / 100,
    nftsBought,
    nftsSold,
    listingsCreated,
  };
}

function computeXP(events: OpenSeaEvent[]): XPStats {
  // XP estimation based on OpenSea's known reward mechanics
  let listingXP = 0;
  let bidXP = 0;
  let tradeXP = 0;

  for (const event of events) {
    switch (event.event_type) {
      case "listing":
        listingXP += 50;
        break;
      case "offer":
        bidXP += 30;
        break;
      case "sale":
        tradeXP += 100;
        break;
      case "transfer":
        tradeXP += 10;
        break;
    }
  }

  const totalXP = listingXP + bidXP + tradeXP;
  const waveTotal = 5000;
  const currentWave = Math.floor(totalXP / waveTotal) + 1;
  const waveProgress = totalXP % waveTotal;

  // Streak bonus estimate
  const streakBonus = Math.min(events.length * 5, 500);

  return {
    totalXP: totalXP + streakBonus,
    waveProgress,
    waveTotal,
    currentWave,
    listingXP,
    bidXP,
    tradeXP,
    streakBonus,
  };
}

function computeTreasure(xp: XPStats, events: OpenSeaEvent[]): TreasureData {
  const totalXP = xp.totalXP;

  let chestLevel: number;
  let chestLevelName: string;
  let rewardTier: string;

  if (totalXP >= 20000) {
    chestLevel = 5;
    chestLevelName = "Legendary";
    rewardTier = "Diamond";
  } else if (totalXP >= 10000) {
    chestLevel = 4;
    chestLevelName = "Epic";
    rewardTier = "Platinum";
  } else if (totalXP >= 5000) {
    chestLevel = 3;
    chestLevelName = "Rare";
    rewardTier = "Gold";
  } else if (totalXP >= 2000) {
    chestLevel = 2;
    chestLevelName = "Uncommon";
    rewardTier = "Silver";
  } else {
    chestLevel = 1;
    chestLevelName = "Common";
    rewardTier = "Bronze";
  }

  const thresholds = [0, 2000, 5000, 10000, 20000, 50000];
  const nextThreshold = thresholds[chestLevel] || 50000;
  const prevThreshold = thresholds[chestLevel - 1] || 0;
  const progressToNext =
    ((totalXP - prevThreshold) / (nextThreshold - prevThreshold)) * 100;

  const totalChests = Math.floor(totalXP / 1000);
  const claimedRewards = Math.floor(totalChests * 0.6);

  return {
    chestLevel,
    chestLevelName,
    totalChests,
    rewardTier,
    claimedRewards,
    unclaimedRewards: totalChests - claimedRewards,
    progressToNext: Math.min(Math.round(progressToNext), 100),
  };
}

function computeActivity(events: OpenSeaEvent[]): ActivityDataPoint[] {
  const buckets = new Map<
    string,
    { trades: number; volumeETH: number; listings: number }
  >();

  for (const event of events) {
    const date = getDateString(event.event_timestamp);
    if (!date) continue;

    if (!buckets.has(date)) {
      buckets.set(date, { trades: 0, volumeETH: 0, listings: 0 });
    }
    const bucket = buckets.get(date)!;

    if (event.event_type === "sale") {
      bucket.trades++;
      if (event.payment && event.payment.quantity) {
        const decimals = event.payment.decimals ?? 18;
        const vol = weiToETH(String(event.payment.quantity), decimals);
        if (isFinite(vol)) bucket.volumeETH += vol;
      }
    }
    if (event.event_type === "listing") {
      bucket.listings++;
    }
  }

  return Array.from(buckets.entries())
    .map(([date, data]) => ({
      date,
      trades: data.trades,
      volumeETH: Math.round(data.volumeETH * 10000) / 10000,
      listings: data.listings,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function fetchWalletData(
  address: string,
  ethPrice = 3500
): Promise<WalletData> {
  const cacheKey = `wallet:${address.toLowerCase()}`;
  const cached = getCached<WalletData>(cacheKey);
  if (cached) return cached;

  const events = await fetchAllEvents(address);
  const stats = computeStats(address, events, ethPrice);
  const xp = computeXP(events);
  const treasure = computeTreasure(xp, events);
  const activity = computeActivity(events);

  const walletData: WalletData = {
    stats,
    xp,
    treasure,
    activity,
    recentEvents: events.slice(0, 20),
  };

  setCache(cacheKey, walletData, 5 * 60 * 1000);
  return walletData;
}
