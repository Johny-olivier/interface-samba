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
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Trash2, RotateCcw, AlertTriangle, FolderOpen, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrashItem {
  id: string;
  name: string;
  type: "folder" | "file";
  originalPath: string;
  size: string;
  deletedBy: string;
  deletedAt: string;
  expiresAt: string;
}

const trashItems: TrashItem[] = [
  { id: "1", name: "Backup_2024_old", type: "folder", originalPath: "/shares/archives/", size: "15.2 GB", deletedBy: "admin", deletedAt: "2025-01-14 17:30", expiresAt: "2025-01-21" },
  { id: "2", name: "rapport_Q3_v1.docx", type: "file", originalPath: "/shares/rh/rapports/", size: "2.5 MB", deletedBy: "jean.dupont", deletedAt: "2025-01-13 14:20", expiresAt: "2025-01-20" },
  { id: "3", name: "Projet_abandonné", type: "folder", originalPath: "/shares/projets/", size: "45.8 GB", deletedBy: "admin", deletedAt: "2025-01-12 10:00", expiresAt: "2025-01-19" },
  { id: "4", name: "notes_reunion.txt", type: "file", originalPath: "/shares/documents/", size: "12 KB", deletedBy: "marie.martin", deletedAt: "2025-01-11 16:45", expiresAt: "2025-01-18" },
  { id: "5", name: "Images_temp", type: "folder", originalPath: "/shares/medias/", size: "8.3 GB", deletedBy: "admin", deletedAt: "2025-01-10 09:30", expiresAt: "2025-01-17" },
];

export default function TrashPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const filteredItems = trashItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.originalPath.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelectAll = () => {
    if (selectedItems.length === filteredItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredItems.map((item) => item.id));
    }
  };

  const toggleSelectItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalSize = trashItems.reduce((acc, item) => {
    const size = parseFloat(item.size);
    const unit = item.size.includes("GB") ? 1024 : item.size.includes("MB") ? 1 : 0.001;
    return acc + size * unit;
  }, 0);

  return (
    <AdminLayout title="Corbeille" subtitle="Éléments supprimés - restauration possible avant expiration">
      {/* Stats and actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{trashItems.length}</p>
              <p className="text-xs text-muted-foreground">Éléments dans la corbeille</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 animate-fade-in" style={{ animationDelay: "50ms" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalSize.toFixed(1)} GB</p>
              <p className="text-xs text-muted-foreground">Espace récupérable</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 animate-fade-in flex items-center justify-between" style={{ animationDelay: "100ms" }}>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="gap-2" disabled={selectedItems.length === 0}>
              <RotateCcw className="w-4 h-4" />
              Restaurer ({selectedItems.length})
            </Button>
            <Button variant="destructive" size="sm" className="gap-2" disabled={selectedItems.length === 0}>
              <Trash2 className="w-4 h-4" />
              Supprimer
            </Button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher dans la corbeille..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
        </div>
        <Button variant="destructive" className="gap-2">
          <Trash2 className="w-4 h-4" />
          Vider la corbeille
        </Button>
      </div>

      {/* Trash table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="w-10">
                <Checkbox
                  checked={selectedItems.length === filteredItems.length && filteredItems.length > 0}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead className="text-muted-foreground">Nom</TableHead>
              <TableHead className="text-muted-foreground">Emplacement d'origine</TableHead>
              <TableHead className="text-muted-foreground">Taille</TableHead>
              <TableHead className="text-muted-foreground">Supprimé par</TableHead>
              <TableHead className="text-muted-foreground">Date suppression</TableHead>
              <TableHead className="text-muted-foreground">Expiration</TableHead>
              <TableHead className="text-muted-foreground w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item, index) => (
              <TableRow
                key={item.id}
                className={cn(
                  "table-row-hover border-border animate-fade-in",
                  selectedItems.includes(item.id) && "bg-primary/5"
                )}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <TableCell>
                  <Checkbox
                    checked={selectedItems.includes(item.id)}
                    onCheckedChange={() => toggleSelectItem(item.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      item.type === "folder" ? "bg-primary/20" : "bg-muted"
                    )}>
                      {item.type === "folder" ? (
                        <FolderOpen className="w-4 h-4 text-primary" />
                      ) : (
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <span className="font-medium text-foreground">{item.name}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{item.originalPath}</TableCell>
                <TableCell className="text-foreground">{item.size}</TableCell>
                <TableCell className="text-muted-foreground">{item.deletedBy}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{item.deletedAt}</TableCell>
                <TableCell>
                  <span className="text-xs px-2 py-0.5 rounded bg-warning/20 text-warning font-medium">
                    {item.expiresAt}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-success hover:text-success hover:bg-success/10">
                      <RotateCcw className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
