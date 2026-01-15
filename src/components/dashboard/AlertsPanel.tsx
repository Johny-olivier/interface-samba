import { AlertTriangle, AlertCircle, Info, CheckCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "error" | "warning" | "info" | "success";
  title: string;
  message: string;
  time: string;
}

const alerts: Alert[] = [
  { id: "1", type: "error", title: "Erreur de connexion", message: "Échec de connexion pour l'utilisateur 'test_user' (5 tentatives)", time: "Il y a 10 min" },
  { id: "2", type: "warning", title: "Quota atteint", message: "L'utilisateur 'marie.martin' a atteint 90% de son quota", time: "Il y a 30 min" },
  { id: "3", type: "info", title: "Sauvegarde planifiée", message: "Prochaine sauvegarde dans 2 heures", time: "Il y a 1h" },
];

const iconMap = {
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  success: CheckCircle,
};

const styleMap = {
  error: "bg-destructive/10 border-destructive/30 text-destructive",
  warning: "bg-warning/10 border-warning/30 text-warning",
  info: "bg-info/10 border-info/30 text-info",
  success: "bg-success/10 border-success/30 text-success",
};

export function AlertsPanel() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Alertes système</h3>
        <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full font-medium">
          {alerts.length} actives
        </span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const Icon = iconMap[alert.type];
          return (
            <div
              key={alert.id}
              className={cn(
                "p-3 rounded-lg border flex items-start gap-3 animate-fade-in",
                styleMap[alert.type]
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{alert.title}</p>
                <p className="text-xs opacity-80 mt-0.5">{alert.message}</p>
                <p className="text-[10px] opacity-60 mt-1">{alert.time}</p>
              </div>
              <button className="opacity-60 hover:opacity-100 transition-opacity">
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
