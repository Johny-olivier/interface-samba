import { UserPlus, FolderPlus, Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const actions = [
  { icon: UserPlus, label: "Nouvel utilisateur", variant: "default" as const },
  { icon: FolderPlus, label: "Nouveau dossier", variant: "secondary" as const },
  { icon: Download, label: "Sauvegarder config", variant: "secondary" as const },
  { icon: RefreshCw, label: "Actualiser", variant: "secondary" as const },
];

export function QuickActions() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
      <h3 className="font-semibold text-foreground mb-4">Actions rapides</h3>
      
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action, index) => (
          <Button
            key={action.label}
            variant={action.variant}
            size="sm"
            className="justify-start gap-2 h-10 animate-scale-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <action.icon className="w-4 h-4" />
            <span className="text-xs truncate">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
