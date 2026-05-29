# Echri — Démo Procurement IA

**Réalisé par Alimi Eya — Procurement / IT**

Echri est une démonstration interactive d'un pipeline d'approvisionnement (procurement) entièrement piloté par l'IA. La démo rejoue, étape par étape, le cycle complet : de la demande d'achat reçue par email jusqu'à la livraison notée et au suivi budgétaire — le tout réalisé automatiquement, sans saisie manuelle.

## Aperçu de la démo

La présentation se déroule en **9 étapes** + un écran final :

| Étape | Écran | Description |
|-------|-------|-------------|
| 1 | Request Received | Demande d'achat reçue par email + extraction automatique des informations |
| 2 | Specification Questions | L'IA pose les questions manquantes au demandeur |
| 3 | Supplier Search & RFQ | Recherche, filtrage (blacklist) et envoi des demandes de devis aux fournisseurs |
| 4 | Evaluation Report | Notation QCDP (Qualité, Coût, Délais, Performance) + rapport PDF téléchargeable |
| 5 | Purchase Order | Sélection du fournisseur et création du bon de commande |
| 6 | Order Tracking | Suivi des livraisons et notation des commandes |
| 7 | Supplier Ratings | Tableau de bord des évaluations fournisseurs |
| 8 | Management Dashboard | Tableau de bord direction : KPIs, activité IA en temps réel, recommandations |
| 9 | Budget | Dépenses, économies et répartition par département / catégorie |
| — | Demo Complete | Récapitulatif du cycle complet |

## Prérequis

- **Node.js 18 ou supérieur** ([télécharger ici](https://nodejs.org))
- **npm** (installé automatiquement avec Node.js)

Pour vérifier que Node est installé, ouvrez un terminal et tapez :

```bash
node --version
npm --version
```

## Lancer la démo

### 1. Ouvrir le projet dans un terminal

Placez-vous dans le dossier du projet :

```bash
cd procure-pilot-demo
```

### 2. Installer les dépendances (une seule fois)

```bash
npm install
```

### 3. Démarrer le serveur de développement

```bash
npm run dev
```

### 4. Ouvrir la démo dans le navigateur

Le terminal affichera une adresse locale, généralement :

```
http://localhost:3000
```

Ouvrez cette adresse dans votre navigateur (Chrome, Edge ou Firefox). Cliquez sur le bouton **« Next Step »** en bas de chaque écran pour avancer dans la présentation.

> Astuce : le bouton **« Restart Demo »** sur le dernier écran permet de recommencer la démonstration depuis le début.

## Autres commandes utiles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance la démo en mode développement |
| `npm run build` | Génère la version de production |
| `npm run preview` | Prévisualise la version de production |
| `npm run lint` | Vérifie la qualité du code |

## Stack technique

- **React 19** + **TypeScript**
- **TanStack Start / Router** (framework full-stack React)
- **Vite** (build et serveur de développement)
- **Tailwind CSS v4** (styles)
- **lucide-react** (icônes)

---

*Projet réalisé par **Alimi Eya** — département Procurement / IT.*
