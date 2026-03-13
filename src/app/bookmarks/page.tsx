"use client";

import { useEffect, useState } from "react";
import type { BookmarkedWallet } from "@/types";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkedWallet[]>([]);

  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("bookmarkedWallets") || "[]"
    );
    setBookmarks(stored);
  }, []);

  const removeBookmark = (address: string) => {
    const updated = bookmarks.filter((b) => b.address !== address);
    setBookmarks(updated);
    localStorage.setItem("bookmarkedWallets", JSON.stringify(updated));
  };

  const shortenAddr = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">
          Saved <span className="gradient-text">Wallets</span>
        </h1>
        <p className="mt-2 text-gray-400">
          Your bookmarked wallets for quick access
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="glass-card text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/[0.03]">
            <svg
              className="h-8 w-8 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
              />
            </svg>
          </div>
          <p className="text-gray-500">No bookmarked wallets yet</p>
          <p className="mt-1 text-sm text-gray-600">
            Search for a wallet and click Bookmark to save it here
          </p>
          <a
            href="/"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Search Wallets
          </a>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map((bm) => (
            <div
              key={bm.address}
              className="glass-card-hover flex items-center justify-between"
            >
              <div>
                <a
                  href={`/wallet/${bm.address}`}
                  className="font-mono text-sm text-blue-400 hover:text-blue-300"
                >
                  {shortenAddr(bm.address)}
                </a>
                <p className="mt-1 text-xs text-gray-500">
                  Added {new Date(bm.addedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`/wallet/${bm.address}`}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300 hover:text-white"
                >
                  View
                </a>
                <button
                  onClick={() => removeBookmark(bm.address)}
                  className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
