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
import { FolderPlus, Search, MoreHorizontal, Edit, Trash2, Eye, EyeOff, Shield, Filter, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface Folder {
  id: string;
  name: string;
  path: string;
  owner: string;
  size: string;
  files: number;
  status: "active" | "disabled";
  permissions: string;
  created: string;
  modified: string;
}

const folders: Folder[] = [
  { id: "1", name: "Documents RH", path: "/shares/rh", owner: "admin", size: "45.2 GB", files: 1250, status: "active", permissions: "RW", created: "2024-06-15", modified: "2025-01-15" },
  { id: "2", name: "Projets 2025", path: "/shares/projets2025", owner: "admin", size: "120.5 GB", files: 3420, status: "active", permissions: "RW", created: "2025-01-01", modified: "2025-01-14" },
  { id: "3", name: "Archives 2024", path: "/shares/archives2024", owner: "admin", size: "85.0 GB", files: 5680, status: "active", permissions: "R", created: "2024-01-10", modified: "2024-12-31" },
  { id: "4", name: "Médias", path: "/shares/medias", owner: "jean.dupont", size: "200.3 GB", files: 890, status: "active", permissions: "RW", created: "2024-03-20", modified: "2025-01-10" },
  { id: "5", name: "Backup temporaire", path: "/shares/temp_backup", owner: "admin", size: "15.8 GB", files: 120, status: "disabled", permissions: "R", created: "2024-11-05", modified: "2024-11-20" },
];

export default function FoldersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "disabled">("all");

  const filteredFolders = folders.filter((folder) => {
    const matchesSearch = folder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      folder.path.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || folder.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout title="Dossiers partagés" subtitle="Gérer les partages Samba et leurs propriétés">
      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un dossier..."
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
              <DropdownMenuItem onClick={() => setFilterStatus("all")}>Tous</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus("active")}>Actifs</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus("disabled")}>Désactivés</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button className="gap-2">
          <FolderPlus className="w-4 h-4" />
          Nouveau dossier
        </Button>
      </div>

      {/* Folders table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground">Dossier</TableHead>
              <TableHead className="text-muted-foreground">Chemin</TableHead>
              <TableHead className="text-muted-foreground">Propriétaire</TableHead>
              <TableHead className="text-muted-foreground">Taille</TableHead>
              <TableHead className="text-muted-foreground">Fichiers</TableHead>
              <TableHead className="text-muted-foreground">Permissions</TableHead>
              <TableHead className="text-muted-foreground">Statut</TableHead>
              <TableHead className="text-muted-foreground w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFolders.map((folder) => (
              <TableRow key={folder.id} className="table-row-hover border-border">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-9 h-9 rounded-lg flex items-center justify-center",
                      folder.status === "active" ? "bg-primary/20" : "bg-muted"
                    )}>
                      <FolderOpen className={cn(
                        "w-5 h-5",
                        folder.status === "active" ? "text-primary" : "text-muted-foreground"
                      )} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{folder.name}</p>
                      <p className="text-xs text-muted-foreground">Modifié: {folder.modified}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">{folder.path}</TableCell>
                <TableCell className="text-muted-foreground">{folder.owner}</TableCell>
                <TableCell className="text-foreground font-medium">{folder.size}</TableCell>
                <TableCell className="text-muted-foreground">{folder.files.toLocaleString()}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-medium",
                      folder.permissions.includes("R") ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"
                    )}>
                      R
                    </span>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-medium",
                      folder.permissions.includes("W") ? "bg-warning/20 text-warning" : "bg-muted text-muted-foreground"
                    )}>
                      W
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium",
                    folder.status === "active" ? "badge-online" : "badge-offline"
                  )}>
                    {folder.status === "active" ? "Actif" : "Désactivé"}
                  </span>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2">
                        <Edit className="w-4 h-4" /> Modifier
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2">
                        <Shield className="w-4 h-4" /> Permissions
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2">
                        {folder.status === "active" ? (
                          <><EyeOff className="w-4 h-4" /> Désactiver</>
                        ) : (
                          <><Eye className="w-4 h-4" /> Activer</>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive">
                        <Trash2 className="w-4 h-4" /> Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
