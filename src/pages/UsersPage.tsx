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
import { UserPlus, Search, MoreHorizontal, Edit, Trash2, UserX, UserCheck, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: "admin" | "user";
  status: "active" | "inactive";
  quota: number;
  usedQuota: number;
  lastLogin: string;
}

const users: User[] = [
  { id: "1", username: "admin", fullName: "Administrateur", email: "admin@company.com", role: "admin", status: "active", quota: 100, usedQuota: 45, lastLogin: "2025-01-15 10:30" },
  { id: "2", username: "jean.dupont", fullName: "Jean Dupont", email: "j.dupont@company.com", role: "user", status: "active", quota: 50, usedQuota: 32, lastLogin: "2025-01-15 09:15" },
  { id: "3", username: "marie.martin", fullName: "Marie Martin", email: "m.martin@company.com", role: "user", status: "inactive", quota: 50, usedQuota: 48, lastLogin: "2025-01-10 14:20" },
  { id: "4", username: "pierre.durand", fullName: "Pierre Durand", email: "p.durand@company.com", role: "user", status: "active", quota: 75, usedQuota: 20, lastLogin: "2025-01-14 16:45" },
  { id: "5", username: "sophie.bernard", fullName: "Sophie Bernard", email: "s.bernard@company.com", role: "user", status: "active", quota: 50, usedQuota: 15, lastLogin: "2025-01-15 08:00" },
];

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout title="Gestion des utilisateurs" subtitle="Créer, modifier et gérer les utilisateurs Samba">
      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un utilisateur..."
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
              <DropdownMenuItem onClick={() => setFilterStatus("inactive")}>Inactifs</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Nouvel utilisateur
        </Button>
      </div>

      {/* Users table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground">Utilisateur</TableHead>
              <TableHead className="text-muted-foreground">Email</TableHead>
              <TableHead className="text-muted-foreground">Rôle</TableHead>
              <TableHead className="text-muted-foreground">Statut</TableHead>
              <TableHead className="text-muted-foreground">Quota</TableHead>
              <TableHead className="text-muted-foreground">Dernière connexion</TableHead>
              <TableHead className="text-muted-foreground w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id} className="table-row-hover border-border">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">
                        {user.fullName.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user.fullName}</p>
                      <p className="text-xs text-muted-foreground">@{user.username}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{user.email}</TableCell>
                <TableCell>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium",
                    user.role === "admin" ? "bg-primary/20 text-primary" : "bg-secondary text-secondary-foreground"
                  )}>
                    {user.role === "admin" ? "Admin" : "Utilisateur"}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium",
                    user.status === "active" ? "badge-online" : "badge-offline"
                  )}>
                    {user.status === "active" ? "Actif" : "Inactif"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{user.usedQuota}/{user.quota} GB</span>
                      <span className={cn(
                        "font-medium",
                        user.usedQuota / user.quota > 0.9 ? "text-destructive" :
                        user.usedQuota / user.quota > 0.7 ? "text-warning" : "text-success"
                      )}>
                        {Math.round((user.usedQuota / user.quota) * 100)}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          user.usedQuota / user.quota > 0.9 ? "bg-destructive" :
                          user.usedQuota / user.quota > 0.7 ? "bg-warning" : "bg-success"
                        )}
                        style={{ width: `${(user.usedQuota / user.quota) * 100}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{user.lastLogin}</TableCell>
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
                        {user.status === "active" ? (
                          <><UserX className="w-4 h-4" /> Désactiver</>
                        ) : (
                          <><UserCheck className="w-4 h-4" /> Activer</>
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
