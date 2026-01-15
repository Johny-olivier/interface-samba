import { FolderPlus, UserPlus, Shield, Trash2, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "folder" | "user" | "permission" | "delete" | "settings";
  message: string;
  user: string;
  time: string;
}

const activities: Activity[] = [
  { id: "1", type: "folder", message: "Dossier 'Projets 2025' créé", user: "Admin", time: "Il y a 5 min" },
  { id: "2", type: "user", message: "Utilisateur 'jean.dupont' ajouté", user: "Admin", time: "Il y a 15 min" },
  { id: "3", type: "permission", message: "Permissions modifiées sur 'Documents RH'", user: "Admin", time: "Il y a 1h" },
  { id: "4", type: "delete", message: "Dossier 'Archive 2023' supprimé", user: "Admin", time: "Il y a 2h" },
  { id: "5", type: "settings", message: "Configuration Samba sauvegardée", user: "Admin", time: "Il y a 3h" },
  { id: "6", type: "user", message: "Utilisateur 'marie.martin' désactivé", user: "Admin", time: "Il y a 4h" },
];

const iconMap = {
  folder: FolderPlus,
  user: UserPlus,
  permission: Shield,
  delete: Trash2,
  settings: Settings,
};

const colorMap = {
  folder: "bg-primary/20 text-primary",
  user: "bg-success/20 text-success",
  permission: "bg-warning/20 text-warning",
  delete: "bg-destructive/20 text-destructive",
  settings: "bg-info/20 text-info",
};

export function ActivityFeed() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Activité récente</h3>
        <button className="text-xs text-primary hover:underline">Voir tout</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = iconMap[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 animate-slide-in-left"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", colorMap[activity.type])}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground truncate">{activity.message}</p>
                <p className="text-xs text-muted-foreground">
                  {activity.user} • {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
