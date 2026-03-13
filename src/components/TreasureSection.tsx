import type { TreasureData } from "@/types";

interface TreasureSectionProps {
  treasure: TreasureData;
}

const levelColors: Record<string, string> = {
  Common: "from-gray-400 to-gray-500",
  Uncommon: "from-green-400 to-emerald-500",
  Rare: "from-blue-400 to-cyan-500",
  Epic: "from-purple-400 to-violet-500",
  Legendary: "from-yellow-400 to-orange-500",
};

const tierEmoji: Record<string, string> = {
  Bronze: "🥉",
  Silver: "🥈",
  Gold: "🥇",
  Platinum: "💎",
  Diamond: "👑",
};

export default function TreasureSection({ treasure }: TreasureSectionProps) {
  const gradient = levelColors[treasure.chestLevelName] || levelColors.Common;

  return (
    <div className="glass-card">
      <h2 className="mb-6 text-lg font-bold">
        Treasure <span className="gradient-text">Chests</span>
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Chest Visual */}
        <div className="flex flex-col items-center justify-center rounded-xl bg-white/[0.02] p-6">
          <div
            className={`mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}
          >
            <svg
              className="h-12 w-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
          <p className={`text-xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
            {treasure.chestLevelName}
          </p>
          <p className="mt-1 text-sm text-gray-400">Level {treasure.chestLevel}</p>
        </div>

        {/* Chest Stats */}
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-gray-400">Total Chests</span>
            <span className="font-bold">{treasure.totalChests}</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-gray-400">Reward Tier</span>
            <span className="font-bold">
              {tierEmoji[treasure.rewardTier]} {treasure.rewardTier}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-gray-400">Claimed</span>
            <span className="font-bold text-green-400">
              {treasure.claimedRewards}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-gray-400">Unclaimed</span>
            <span className="font-bold text-yellow-400">
              {treasure.unclaimedRewards}
            </span>
          </div>

          {/* Progress to Next */}
          <div>
            <div className="mb-1 flex justify-between text-xs text-gray-400">
              <span>Progress to next level</span>
              <span>{treasure.progressToNext}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-1000`}
                style={{ width: `${treasure.progressToNext}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
