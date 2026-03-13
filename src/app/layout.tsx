import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenSea XP Wallet Tracker",
  description: "Track OpenSea wallet activity, XP, and treasure chest rewards",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-[#0a0e1a]">
          <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0e1a]/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
              <a href="/" className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                  <svg
                    className="h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="text-lg font-bold tracking-tight">
                  OpenSea <span className="gradient-text">XP Tracker</span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <a
                  href="/leaderboard"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Leaderboard
                </a>
                <a
                  href="/bookmarks"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Bookmarks
                </a>
              </div>
            </div>
          </nav>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
