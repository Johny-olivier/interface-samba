import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, FolderPlus, UserPlus, Shield, Trash2, Settings, Edit, LogIn, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryEntry {
  id: string;
  type: "folder_create" | "folder_delete" | "user_create" | "user_delete" | "permission_change" | "settings" | "login" | "logout";
  action: string;
  target: string;
  user: string;
  ip: string;
  timestamp: string;
  details?: string;
}

const historyData: HistoryEntry[] = [
  { id: "1", type: "folder_create", action: "Création de dossier", target: "Projets 2025", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-15 10:30:45" },
  { id: "2", type: "user_create", action: "Création d'utilisateur", target: "jean.dupont", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-15 09:15:22" },
  { id: "3", type: "permission_change", action: "Modification permissions", target: "Documents RH", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-15 08:45:10", details: "Lecture → Lecture/Écriture pour jean.dupont" },
  { id: "4", type: "login", action: "Connexion", target: "admin", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-15 08:00:00" },
  { id: "5", type: "folder_delete", action: "Suppression de dossier", target: "Temp_backup_old", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-14 17:30:15" },
  { id: "6", type: "settings", action: "Configuration sauvegardée", target: "smb.conf", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-14 16:00:00" },
  { id: "7", type: "logout", action: "Déconnexion", target: "marie.martin", user: "marie.martin", ip: "192.168.1.105", timestamp: "2025-01-14 15:45:30" },
  { id: "8", type: "user_delete", action: "Désactivation utilisateur", target: "test_user", user: "admin", ip: "192.168.1.100", timestamp: "2025-01-14 14:20:00" },
];

const iconMap = {
  folder_create: FolderPlus,
  folder_delete: Trash2,
  user_create: UserPlus,
  user_delete: Trash2,
  permission_change: Shield,
  settings: Settings,
  login: LogIn,
  logout: LogOut,
};

const colorMap = {
  folder_create: "bg-success/20 text-success",
  folder_delete: "bg-destructive/20 text-destructive",
  user_create: "bg-success/20 text-success",
  user_delete: "bg-destructive/20 text-destructive",
  permission_change: "bg-warning/20 text-warning",
  settings: "bg-info/20 text-info",
  login: "bg-primary/20 text-primary",
  logout: "bg-muted text-muted-foreground",
};

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredHistory = historyData.filter((entry) => {
    const matchesSearch = 
      entry.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || entry.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <AdminLayout title="Historique des actions" subtitle="Journal complet des opérations sur le serveur">
      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher dans l'historique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary border-border"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilterType("all")}>Tous</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("folder_create")}>Création dossier</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("folder_delete")}>Suppression dossier</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("user_create")}>Création utilisateur</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("permission_change")}>Permissions</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("login")}>Connexions</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button variant="secondary" className="gap-2">
          <Download className="w-4 h-4" />
          Exporter
        </Button>
      </div>

      {/* History table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground">Action</TableHead>
              <TableHead className="text-muted-foreground">Cible</TableHead>
              <TableHead className="text-muted-foreground">Utilisateur</TableHead>
              <TableHead className="text-muted-foreground">Adresse IP</TableHead>
              <TableHead className="text-muted-foreground">Date/Heure</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredHistory.map((entry, index) => {
              const Icon = iconMap[entry.type];
              return (
                <TableRow
                  key={entry.id}
                  className="table-row-hover border-border animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", colorMap[entry.type])}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{entry.action}</p>
                        {entry.details && (
                          <p className="text-xs text-muted-foreground">{entry.details}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">{entry.target}</TableCell>
                  <TableCell className="text-muted-foreground">{entry.user}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{entry.ip}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{entry.timestamp}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Pagination info */}
      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>Affichage de {filteredHistory.length} entrées</span>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" disabled>Précédent</Button>
          <Button variant="secondary" size="sm">Suivant</Button>
        </div>
      </div>
    </AdminLayout>
  );
}
