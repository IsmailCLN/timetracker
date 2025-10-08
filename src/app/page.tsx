'use client';

import { DashboardLayout } from '@/components/dashboard-layout';

export default function Home() {
  return (
    <DashboardLayout title="Dashboard">
      <p className="text-foreground">Welcome to Time Tracker application.</p>
    </DashboardLayout>
  );
}
