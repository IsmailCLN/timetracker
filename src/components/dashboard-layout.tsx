'use client';

import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';
import { Settings } from 'lucide-react';
import { SettingsDialog } from '@/components/settings-dialog';
import { useState, ReactNode } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { logout } = useAuth();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Time Tracker</h2>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="flex items-center gap-3 px-4 py-2 rounded-md text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
              >
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="flex items-center gap-3 px-4 py-2 rounded-md text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
              >
                <span>Projects</span>
              </Link>
            </li>
            <li>
              <Link
                href="/tasks"
                className="flex items-center gap-3 px-4 py-2 rounded-md text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
              >
                <span>Tasks</span>
              </Link>
            </li>
            <li>
              <Link
                href="/reports"
                className="flex items-center gap-3 px-4 py-2 rounded-md text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
              >
                <span>Reports</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-card border-b border-border p-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                Sign Out
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>

      <SettingsDialog isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}
