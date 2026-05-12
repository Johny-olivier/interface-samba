# Interface Samba

Interface de gestion pour un serveur Samba. Cette application permet de visualiser l'état du serveur, de gérer les dossiers partagés, les utilisateurs, les permissions, et de consulter l'historique des activités.

## Technologies utilisées

- **React** avec **TypeScript**
- **Vite** pour le build et le développement
- **Tailwind CSS** pour le stylage
- **shadcn-ui** pour les composants d'interface
- **Lucide React** pour les icônes
- **Recharts** pour les graphiques de stockage

## Installation

Assurez-vous d'avoir Node.js installé sur votre machine.

```bash
# Cloner le dépôt (si ce n'est pas déjà fait)
# cd interface-samba

# Installer les dépendances
npm install
```

## Utilisation

Pour lancer le serveur de développement :

```bash
npm run dev
```

L'application sera accessible par défaut à l'adresse [http://localhost:8080](http://localhost:8080).

## Fonctionnalités

- **Tableau de bord** : Aperçu de l'état du serveur et statistiques de stockage.
- **Gestion des dossiers** : Liste et configuration des partages Samba.
- **Gestion des utilisateurs** : Administration des comptes utilisateurs Samba.
- **Permissions** : Contrôle des accès aux différents partages.
- **Historique** : Journal des activités et des alertes.
