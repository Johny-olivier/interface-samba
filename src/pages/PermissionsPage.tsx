import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Save, FolderOpen, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface Permission {
  userId: string;
  username: string;
  fullName: string;
  read: boolean;
  write: boolean;
  delete: boolean;
  admin: boolean;
}

interface FolderPermission {
  folderId: string;
  folderName: string;
  path: string;
  permissions: Permission[];
}

const folderPermissions: FolderPermission[] = [
  {
    folderId: "1",
    folderName: "Documents RH",
    path: "/shares/rh",
    permissions: [
      { userId: "1", username: "admin", fullName: "Administrateur", read: true, write: true, delete: true, admin: true },
      { userId: "2", username: "jean.dupont", fullName: "Jean Dupont", read: true, write: true, delete: false, admin: false },
      { userId: "3", username: "marie.martin", fullName: "Marie Martin", read: true, write: false, delete: false, admin: false },
    ],
  },
  {
    folderId: "2",
    folderName: "Projets 2025",
    path: "/shares/projets2025",
    permissions: [
      { userId: "1", username: "admin", fullName: "Administrateur", read: true, write: true, delete: true, admin: true },
      { userId: "2", username: "jean.dupont", fullName: "Jean Dupont", read: true, write: true, delete: true, admin: false },
      { userId: "4", username: "pierre.durand", fullName: "Pierre Durand", read: true, write: true, delete: false, admin: false },
    ],
  },
];

export default function PermissionsPage() {
  const [selectedFolder, setSelectedFolder] = useState<string>("1");
  const [searchTerm, setSearchTerm] = useState("");

  const currentFolder = folderPermissions.find((f) => f.folderId === selectedFolder);

  const filteredPermissions = currentFolder?.permissions.filter((p) =>
    p.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout title="Gestion des permissions" subtitle="Définir les droits d'accès aux dossiers partagés">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Folder list */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-4 animate-fade-in">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-primary" />
              Dossiers
            </h3>
            <div className="space-y-2">
              {folderPermissions.map((folder) => (
                <button
                  key={folder.folderId}
                  onClick={() => setSelectedFolder(folder.folderId)}
                  className={cn(
                    "w-full text-left px-3 py-2.5 rounded-lg transition-colors",
                    selectedFolder === folder.folderId
                      ? "bg-primary/10 text-primary border-l-2 border-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <p className="font-medium text-sm">{folder.folderName}</p>
                  <p className="text-xs opacity-70 font-mono">{folder.path}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Permissions matrix */}
        <div className="lg:col-span-3">
          <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Permissions: {currentFolder?.folderName}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{currentFolder?.path}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-48 bg-secondary border-border"
                  />
                </div>
                <Button className="gap-2">
                  <Save className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>

            {/* Permissions table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Utilisateur</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Lecture</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Écriture</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Suppression</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPermissions?.map((perm, index) => (
                    <tr
                      key={perm.userId}
                      className="border-b border-border/50 table-row-hover animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {perm.fullName.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground text-sm">{perm.fullName}</p>
                            <p className="text-xs text-muted-foreground">@{perm.username}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-3 px-4">
                        <Checkbox checked={perm.read} className="data-[state=checked]:bg-success data-[state=checked]:border-success" />
                      </td>
                      <td className="text-center py-3 px-4">
                        <Checkbox checked={perm.write} className="data-[state=checked]:bg-warning data-[state=checked]:border-warning" />
                      </td>
                      <td className="text-center py-3 px-4">
                        <Checkbox checked={perm.delete} className="data-[state=checked]:bg-destructive data-[state=checked]:border-destructive" />
                      </td>
                      <td className="text-center py-3 px-4">
                        <Checkbox checked={perm.admin} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-success" />
                <span className="text-xs text-muted-foreground">Lecture (R)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-warning" />
                <span className="text-xs text-muted-foreground">Écriture (W)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-destructive" />
                <span className="text-xs text-muted-foreground">Suppression (D)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary" />
                <span className="text-xs text-muted-foreground">Admin (A)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
