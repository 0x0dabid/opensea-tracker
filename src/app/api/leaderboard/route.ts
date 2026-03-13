import { NextResponse } from "next/server";
import type { LeaderboardEntry } from "@/types";

// In a real app this would be backed by a database.
// For now, return illustrative mock data.
const mockLeaderboard: LeaderboardEntry[] = [
  { address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", totalXP: 98200, totalVolumeETH: 412.5, rank: 1 },
  { address: "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B", totalXP: 74100, totalVolumeETH: 287.3, rank: 2 },
  { address: "0x1Db3439a222C519ab44bb1144fC28167b4Fa6EE6", totalXP: 61300, totalVolumeETH: 198.7, rank: 3 },
  { address: "0xBE0eB53F46cd790Cd13851d5EFf43D12404d33E8", totalXP: 53800, totalVolumeETH: 156.2, rank: 4 },
  { address: "0xCA8Fa8f0b631EcdB18Cda619C4Fc9d197c8aFfCa", totalXP: 42100, totalVolumeETH: 134.9, rank: 5 },
  { address: "0x0716a17FBAeE714f1E6aB0f9d59edbC5f09815C0", totalXP: 38700, totalVolumeETH: 112.4, rank: 6 },
  { address: "0x7Be8076f4EA4A4AD08075C2508e481d6C946D12b", totalXP: 31200, totalVolumeETH: 98.1, rank: 7 },
  { address: "0x267be1C1D684F78cb4F6a176C4911b741E4Ffdc0", totalXP: 27800, totalVolumeETH: 76.3, rank: 8 },
  { address: "0xF977814e90dA44bFA03b6295A0616a897441aceC", totalXP: 22400, totalVolumeETH: 54.8, rank: 9 },
  { address: "0x3cD751E6b0078Be393132286c442345e68FF0aF1", totalXP: 18900, totalVolumeETH: 41.2, rank: 10 },
];

export async function GET() {
  return NextResponse.json({ leaderboard: mockLeaderboard });
}
