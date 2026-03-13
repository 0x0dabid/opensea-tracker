import { NextRequest, NextResponse } from "next/server";
import { isValidEthAddress } from "@/lib/ethereum";
import { fetchWalletData } from "@/lib/opensea";

export async function GET(
  request: NextRequest,
  { params }: { params: { address: string } }
) {
  const { address } = params;

  if (!isValidEthAddress(address)) {
    return NextResponse.json(
      { error: "Invalid Ethereum address" },
      { status: 400 }
    );
  }

  if (!process.env.OPENSEA_API_KEY || process.env.OPENSEA_API_KEY === "your_key_here") {
    // Return mock data when no API key is configured
    return NextResponse.json(getMockData(address));
  }

  try {
    const data = await fetchWalletData(address);
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    if (message.includes("429")) {
      return NextResponse.json(
        { error: "Rate limited by OpenSea API. Please try again later." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: `Failed to fetch wallet data: ${message}` },
      { status: 500 }
    );
  }
}

function getMockData(address: string) {
  return {
    stats: {
      address: address.toLowerCase(),
      totalTransactions: 142,
      totalVolumeETH: 23.847,
      totalVolumeUSD: 83464.5,
      nftsBought: 67,
      nftsSold: 45,
      listingsCreated: 89,
    },
    xp: {
      totalXP: 12450,
      waveProgress: 2450,
      waveTotal: 5000,
      currentWave: 3,
      listingXP: 4450,
      bidXP: 2100,
      tradeXP: 5400,
      streakBonus: 500,
    },
    treasure: {
      chestLevel: 4,
      chestLevelName: "Epic",
      totalChests: 12,
      rewardTier: "Platinum",
      claimedRewards: 7,
      unclaimedRewards: 5,
      progressToNext: 65,
    },
    activity: [
      { date: "2024-01-15", trades: 3, volumeETH: 1.2, listings: 5 },
      { date: "2024-02-01", trades: 5, volumeETH: 2.8, listings: 3 },
      { date: "2024-02-15", trades: 2, volumeETH: 0.9, listings: 7 },
      { date: "2024-03-01", trades: 8, volumeETH: 4.2, listings: 4 },
      { date: "2024-03-15", trades: 4, volumeETH: 1.5, listings: 6 },
      { date: "2024-04-01", trades: 6, volumeETH: 3.1, listings: 8 },
      { date: "2024-04-15", trades: 3, volumeETH: 1.8, listings: 2 },
      { date: "2024-05-01", trades: 7, volumeETH: 2.4, listings: 9 },
      { date: "2024-05-15", trades: 5, volumeETH: 3.5, listings: 5 },
      { date: "2024-06-01", trades: 9, volumeETH: 2.5, listings: 11 },
    ],
    recentEvents: [],
  };
}
