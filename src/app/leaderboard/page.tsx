"use client";

import { useEffect, useState } from "react";
import type { LeaderboardEntry } from "@/types";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((res) => res.json())
      .then((data) => setEntries(data.leaderboard || []))
      .catch(() => setEntries([]))
      .finally(() => setIsLoading(false));
  }, []);

  const shortenAddr = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const rankColors = ["text-yellow-400", "text-gray-300", "text-orange-400"];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">
          XP <span className="gradient-text">Leaderboard</span>
        </h1>
        <p className="mt-2 text-gray-400">
          Top wallets ranked by OpenSea XP
        </p>
      </div>

      <div className="glass-card overflow-hidden p-0">
        {isLoading ? (
          <div className="space-y-4 p-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-white/[0.03] animate-pulse" />
            ))}
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="px-6 py-4 font-medium text-gray-400">Rank</th>
                <th className="px-6 py-4 font-medium text-gray-400">Wallet</th>
                <th className="px-6 py-4 text-right font-medium text-gray-400">Total XP</th>
                <th className="px-6 py-4 text-right font-medium text-gray-400">Volume (ETH)</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.address}
                  className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4">
                    <span
                      className={`text-lg font-bold ${
                        entry.rank <= 3
                          ? rankColors[entry.rank - 1]
                          : "text-gray-500"
                      }`}
                    >
                      #{entry.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={`/wallet/${entry.address}`}
                      className="font-mono text-blue-400 hover:text-blue-300"
                    >
                      {shortenAddr(entry.address)}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-right font-bold">
                    {entry.totalXP.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-300">
                    {entry.totalVolumeETH.toLocaleString()} ETH
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
