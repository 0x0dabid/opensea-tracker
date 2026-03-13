import type { XPStats } from "@/types";

interface XPSectionProps {
  xp: XPStats;
}

export default function XPSection({ xp }: XPSectionProps) {
  const progressPercent = (xp.waveProgress / xp.waveTotal) * 100;

  return (
    <div className="glass-card">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold">
          OpenSea <span className="gradient-text">XP Stats</span>
        </h2>
        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
          Wave {xp.currentWave}
        </span>
      </div>

      {/* Total XP */}
      <div className="mb-6 text-center">
        <p className="text-sm text-gray-400">Total XP Earned</p>
        <p className="mt-1 text-4xl font-bold gradient-text">
          {xp.totalXP.toLocaleString()}
        </p>
      </div>

      {/* Wave Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-gray-400">Wave Progress</span>
          <span className="text-gray-300">
            {xp.waveProgress.toLocaleString()} / {xp.waveTotal.toLocaleString()} XP
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/[0.05]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
            style={{ width: `${Math.min(progressPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* XP Breakdown */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <XPBreakdownItem
          label="Listing XP"
          value={xp.listingXP}
          color="text-green-400"
          bgColor="bg-green-400/10"
        />
        <XPBreakdownItem
          label="Bid XP"
          value={xp.bidXP}
          color="text-yellow-400"
          bgColor="bg-yellow-400/10"
        />
        <XPBreakdownItem
          label="Trade XP"
          value={xp.tradeXP}
          color="text-blue-400"
          bgColor="bg-blue-400/10"
        />
        <XPBreakdownItem
          label="Streak Bonus"
          value={xp.streakBonus}
          color="text-purple-400"
          bgColor="bg-purple-400/10"
        />
      </div>
    </div>
  );
}

function XPBreakdownItem({
  label,
  value,
  color,
  bgColor,
}: {
  label: string;
  value: number;
  color: string;
  bgColor: string;
}) {
  return (
    <div className={`rounded-xl ${bgColor} p-3 text-center`}>
      <p className="text-xs text-gray-400">{label}</p>
      <p className={`mt-1 text-lg font-bold ${color}`}>
        {value.toLocaleString()}
      </p>
    </div>
  );
}
