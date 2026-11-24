# One Such — E-shop Next.js + Espace Admin + Mollie

Boutique e-commerce moderne de **One Such** (Concept Store Belge — Passage Lemonnier 36, Liège), avec animations fluides, catalogue de 40 produits réels, tunnel d'achat belge (Bpost / Retrait gratuit à Liège, Bancontact / Belfius / KBC / Cartes via Mollie) et espace d'administration des commandes (`/admin`).

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Espace Admin (`/admin`)

* URL : `/admin` (lien disponible aussi en bas de page : *Espace Admin (Commandes)*)
* Mot de passe par défaut en local : `onesuch2026`
* Les commandes passées sur `/commande` sont enregistrées automatiquement dans `data/orders.json`.

## Variables d'environnement (`.env.local`)

```env
ADMIN_PASSWORD=votre_mot_de_passe_admin
MOLLIE_API_KEY=live_xxxxxxxxxxxxxxxxxxxxxxxx
```

Sans `MOLLIE_API_KEY`, le paiement fonctionne en mode simulation local tout en enregistrant les commandes dans `/admin`.

## Hébergement & Domaine `onesuch.be`

1. Déployer ce dépôt sur **Vercel** ou **Netlify** (support natif Next.js).
2. Ajouter `ADMIN_PASSWORD` et `MOLLIE_API_KEY` dans les variables d'environnement de l'hébergeur.
3. Dans **WordPress.com → Domaines → onesuch.be**, faire pointer les enregistrements DNS (`A` / `CNAME`) vers Vercel/Netlify (ou transférer le domaine avec le code EPP).
