import { Server, Wifi, Database, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusItem {
  name: string;
  status: "online" | "warning" | "offline";
  value: string;
  icon: typeof Server;
}

const statusItems: StatusItem[] = [
  { name: "Serveur Samba", status: "online", value: "Actif", icon: Server },
  { name: "Réseau", status: "online", value: "1 Gbps", icon: Wifi },
  { name: "Base de données", status: "online", value: "PostgreSQL", icon: Database },
  { name: "CPU", status: "warning", value: "78%", icon: Cpu },
];

const statusStyles = {
  online: "bg-success",
  warning: "bg-warning",
  offline: "bg-destructive",
};

export function ServerStatus() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">État du serveur</h3>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-success font-medium">En ligne</span>
        </div>
      </div>

      <div className="space-y-3">
        {statusItems.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/50 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{item.value}</span>
              <span className={cn("w-2 h-2 rounded-full", statusStyles[item.status])} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
