"use client";

import { useState } from "react";
import WalletSearch from "@/components/WalletSearch";
import StatsCard from "@/components/StatsCard";
import XPSection from "@/components/XPSection";
import TreasureSection from "@/components/TreasureSection";
import ActivityChart from "@/components/ActivityChart";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import type { WalletData } from "@/types";

export default function Home() {
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (address: string) => {
    setIsLoading(true);
    setError("");
    setWalletData(null);

    try {
      const res = await fetch(`/api/wallet/${address}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch wallet data");
      }

      setWalletData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookmark = () => {
    if (!walletData) return;
    const bookmarks = JSON.parse(localStorage.getItem("bookmarkedWallets") || "[]");
    const exists = bookmarks.some(
      (b: { address: string }) => b.address === walletData.stats.address
    );
    if (!exists) {
      bookmarks.push({
        address: walletData.stats.address,
        addedAt: new Date().toISOString(),
      });
      localStorage.setItem("bookmarkedWallets", JSON.stringify(bookmarks));
      alert("Wallet bookmarked!");
    } else {
      alert("Wallet already bookmarked");
    }
  };

  const handleExport = () => {
    if (!walletData) return;
    const blob = new Blob([JSON.stringify(walletData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opensea-stats-${walletData.stats.address}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Hero */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          OpenSea <span className="gradient-text">XP Wallet Tracker</span>
        </h1>
        <p className="mt-4 text-lg text-gray-400">
          Track wallet activity, XP points, and treasure chest rewards
        </p>
      </div>

      {/* Search */}
      <div className="mb-12">
        <WalletSearch onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* Error */}
      {error && (
        <div className="mb-8 mx-auto max-w-2xl rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-center text-red-400">
          {error}
        </div>
      )}

      {/* Loading */}
      {isLoading && <LoadingSkeleton />}

      {/* Dashboard */}
      {walletData && !isLoading && (
        <div className="space-y-6">
          {/* Wallet Address Bar */}
          <div className="glass-card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-400">Wallet Address</p>
              <p className="mt-1 font-mono text-sm break-all">
                {walletData.stats.address}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleBookmark}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:border-blue-500/30 hover:text-white"
              >
                Bookmark
              </button>
              <button
                onClick={handleExport}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:border-blue-500/30 hover:text-white"
              >
                Export JSON
              </button>
              <a
                href={`/wallet/${walletData.stats.address}`}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:border-blue-500/30 hover:text-white"
              >
                Share
              </a>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatsCard
              title="Total Transactions"
              value={walletData.stats.totalTransactions.toLocaleString()}
              icon={
                <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              }
              trend="up"
            />
            <StatsCard
              title="Trading Volume"
              value={`${walletData.stats.totalVolumeETH} ETH`}
              subtitle={`$${walletData.stats.totalVolumeUSD.toLocaleString()}`}
              icon={
                <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              trend="up"
            />
            <StatsCard
              title="NFTs Bought"
              value={walletData.stats.nftsBought}
              icon={
                <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              }
            />
            <StatsCard
              title="NFTs Sold"
              value={walletData.stats.nftsSold}
              icon={
                <svg className="h-5 w-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                </svg>
              }
            />
            <StatsCard
              title="Listings Created"
              value={walletData.stats.listingsCreated}
              icon={
                <svg className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              }
            />
            <StatsCard
              title="Total XP"
              value={walletData.xp.totalXP.toLocaleString()}
              subtitle={`Wave ${walletData.xp.currentWave}`}
              icon={
                <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              }
              trend="up"
            />
          </div>

          {/* XP Section */}
          <XPSection xp={walletData.xp} />

          {/* Treasure Section */}
          <TreasureSection treasure={walletData.treasure} />

          {/* Activity Charts */}
          <ActivityChart data={walletData.activity} />
        </div>
      )}

      {/* Empty State */}
      {!walletData && !isLoading && !error && (
        <div className="mt-16 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/[0.03]">
            <svg
              className="h-10 w-10 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
              />
            </svg>
          </div>
          <p className="text-gray-500">
            Enter an Ethereum wallet address to view OpenSea stats
          </p>
          <p className="mt-2 text-sm text-gray-600">
            Try: 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
          </p>
        </div>
      )}
    </div>
  );
}
