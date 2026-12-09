# ![Logo Fisheye](https://github.com/hNnicolas/P9_FishEye/blob/main/frontend/public/logo.png)

P9_FishEye - Plateforme de photographes

Fisheye est une plateforme web permettant de découvrir des photographes et leurs œuvres, avec une expérience utilisateur riche incluant tri, likes et modales interactives.

---

## Fonctionnalités

### Page d’accueil

- Liste des photographes avec leurs informations principales (nom, ville, pays, tagline, prix).
- Possibilité de naviguer vers la page détaillée d’un photographe.
- Tri et filtrage des photographes selon différents critères.

![Homepage](public/screenshot/homepage.png)

---

### Page photographe

- Affichage de tous les médias (photos et vidéos) du photographe.
- Tri des médias par **Popularité**, **Date** ou **Titre** grâce au composant `Dropdown`.
- Incrémentation dynamique des **likes** pour chaque média, avec mise à jour du total visible dans l’encart en bas de page.
- Modal carousel pour visualiser les médias en grand format avec navigation flèches et gestion des likes.

![Photographer Page](public/screenshot/photographer_page.png)

---

### Modal contact

- Ouverture d’une modal pour contacter le photographe.
- Gestion de l’accessibilité et fermeture via bouton ou clic en dehors.
- Changement visuel du bouton au hover et focus.

![Contact Modal](public/screenshot/contact-modal.png)

---

### Modal galerie

- Visualisation en plein écran des médias du photographe.
- Navigation entre les médias avec flèches gauche/droite.
- Gestion des likes directement depuis la modal.
- Fermeture avec la croix ou la touche `Escape`.

![Gallery Modal](public/screenshot/galery-modal.png)

---

## Technologies utilisées

- **Frontend :** Next.js 15 (App Router), React 19, TypeScript
- **Styling :** Tailwind CSS
- **Backend :** Server Actions + Prisma + PostgreSQL

---

## Installation

```bash
git clone https://github.com/hNnicolas/P9_FishEye.git
cd P9_FishEye/frontend
npm install
```

Créer `frontend/.env.local` :

```bash
DATABASE_URL="postgresql://user:password@host:5432/fisheye"
DATABASE_URL_UNPOOLED="postgresql://user:password@host:5432/fisheye"
```

Puis initialiser la base et lancer le projet :

```bash
npm run db:migrate   # applique prisma/migrations
npm run db:seed      # importe prisma/data/*.json (idempotent)
npm run dev
```

---

## Déploiement (Vercel)

- **Root Directory** : `frontend`
- **Variables d'environnement** : `DATABASE_URL` (connexion poolée) et `DATABASE_URL_UNPOOLED` (connexion directe, utilisée par les migrations)
- Après le premier provisionnement de la base : `npm run db:migrate && npm run db:seed` avec les variables de production
