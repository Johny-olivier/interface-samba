import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Download, Upload, Server, Shield, Clock, HardDrive, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <AdminLayout title="Paramètres" subtitle="Configuration du serveur Samba et de l'application">
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="general" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Server className="w-4 h-4" />
            Général
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Shield className="w-4 h-4" />
            Sécurité
          </TabsTrigger>
          <TabsTrigger value="quotas" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <HardDrive className="w-4 h-4" />
            Quotas
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        {/* General settings */}
        <TabsContent value="general" className="animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-5 space-y-5">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Server className="w-4 h-4 text-primary" />
                Configuration Samba
              </h3>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workgroup">Groupe de travail</Label>
                  <Input id="workgroup" defaultValue="WORKGROUP" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="server-name">Nom du serveur</Label>
                  <Input id="server-name" defaultValue="SAMBA-SERVER" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" defaultValue="Serveur de fichiers Samba" className="bg-secondary border-border" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Browseable par défaut</Label>
                    <p className="text-xs text-muted-foreground">Rendre les partages visibles dans le réseau</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 space-y-5">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Corbeille
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Activer la corbeille</Label>
                    <p className="text-xs text-muted-foreground">Les fichiers supprimés sont déplacés vers la corbeille</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="retention">Durée de rétention (jours)</Label>
                  <Input id="retention" type="number" defaultValue="7" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-size">Taille max corbeille (GB)</Label>
                  <Input id="max-size" type="number" defaultValue="50" className="bg-secondary border-border" />
                </div>
              </div>
            </div>
          </div>

          {/* Backup section */}
          <div className="bg-card border border-border rounded-xl p-5 mt-6">
            <h3 className="font-semibold text-foreground mb-4">Sauvegarde de la configuration</h3>
            <div className="flex flex-wrap gap-3">
              <Button className="gap-2">
                <Download className="w-4 h-4" />
                Exporter smb.conf
              </Button>
              <Button variant="secondary" className="gap-2">
                <Upload className="w-4 h-4" />
                Importer configuration
              </Button>
              <Button variant="secondary" className="gap-2">
                <Save className="w-4 h-4" />
                Sauvegarder maintenant
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Security settings */}
        <TabsContent value="security" className="animate-fade-in">
          <div className="bg-card border border-border rounded-xl p-5 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Paramètres de sécurité
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Authentification requise</Label>
                  <p className="text-xs text-muted-foreground">Exiger une authentification pour accéder aux partages</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Accès invité</Label>
                  <p className="text-xs text-muted-foreground">Autoriser l'accès sans authentification (non recommandé)</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Chiffrement SMB</Label>
                  <p className="text-xs text-muted-foreground">Forcer le chiffrement des communications</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="space-y-2 pt-2">
                <Label htmlFor="max-attempts">Tentatives de connexion max</Label>
                <Input id="max-attempts" type="number" defaultValue="5" className="bg-secondary border-border max-w-32" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lockout-time">Durée de blocage (minutes)</Label>
                <Input id="lockout-time" type="number" defaultValue="15" className="bg-secondary border-border max-w-32" />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Quotas settings */}
        <TabsContent value="quotas" className="animate-fade-in">
          <div className="bg-card border border-border rounded-xl p-5 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-primary" />
              Gestion des quotas
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Activer les quotas</Label>
                  <p className="text-xs text-muted-foreground">Limiter l'espace disque par utilisateur</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="space-y-2">
                <Label htmlFor="default-quota">Quota par défaut (GB)</Label>
                <Input id="default-quota" type="number" defaultValue="50" className="bg-secondary border-border max-w-32" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="warning-threshold">Seuil d'alerte (%)</Label>
                <Input id="warning-threshold" type="number" defaultValue="80" className="bg-secondary border-border max-w-32" />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <Label>Bloquer à 100%</Label>
                  <p className="text-xs text-muted-foreground">Empêcher l'écriture lorsque le quota est atteint</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notifications settings */}
        <TabsContent value="notifications" className="animate-fade-in">
          <div className="bg-card border border-border rounded-xl p-5 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" />
              Paramètres de notification
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Alertes par email</Label>
                  <p className="text-xs text-muted-foreground">Recevoir des alertes par email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email administrateur</Label>
                <Input id="admin-email" type="email" defaultValue="admin@company.com" className="bg-secondary border-border" />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Alerte quota</Label>
                  <p className="text-xs text-muted-foreground">Notifier lorsqu'un utilisateur atteint son quota</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <Label>Alerte connexion échouée</Label>
                  <p className="text-xs text-muted-foreground">Notifier en cas de tentatives de connexion multiples échouées</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <Label>Rapport quotidien</Label>
                  <p className="text-xs text-muted-foreground">Envoyer un résumé quotidien des activités</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Save button */}
      <div className="mt-6 flex justify-end">
        <Button className="gap-2">
          <Save className="w-4 h-4" />
          Enregistrer les modifications
        </Button>
      </div>
    </AdminLayout>
  );
}
