import { AdminLayout } from "@/components/layout/AdminLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { StorageChart } from "@/components/dashboard/StorageChart";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { ServerStatus } from "@/components/dashboard/ServerStatus";
import { Users, FolderOpen, HardDrive, Shield } from "lucide-react";

export default function Dashboard() {
  return (
    <AdminLayout title="Tableau de bord" subtitle="Vue d'ensemble du serveur Samba">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Utilisateurs"
          value="24"
          subtitle="4 actifs maintenant"
          icon={Users}
          variant="info"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Dossiers partagés"
          value="18"
          subtitle="2 créés cette semaine"
          icon={FolderOpen}
          variant="success"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Espace utilisé"
          value="475 GB"
          subtitle="sur 500 GB (95%)"
          icon={HardDrive}
          variant="warning"
          trend={{ value: 5, isPositive: false }}
        />
        <StatCard
          title="Sessions actives"
          value="7"
          subtitle="Connexions en cours"
          icon={Shield}
          variant="default"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <QuickActions />
          <ServerStatus />
        </div>

        {/* Center column - Activity */}
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <StorageChart />
          <AlertsPanel />
        </div>
      </div>
    </AdminLayout>
  );
}
