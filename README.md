# Seedjye Malbrouck — Portfolio

[Découvrir le portfolio](https://cassydjye.github.io/)

Le site est entièrement statique. Next.js 15, React 19 et TypeScript produisent les fichiers publiés sur GitHub Pages. À la première visite, le téléphérique, l’horloge, le carnet et la lettre guident la découverte des rubriques. Une fois la rubrique Contact atteinte, le menu permet d’accéder directement à chacune d’elles.

## Lancer le site

Avec Node.js 22 et npm, exécuter ces commandes à la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000/).

## Modifier le contenu

- **Projets** — Dans [lib/projects/starter.ts](lib/projects/starter.ts), `selection` contient les fiches visibles par défaut. Le filtre « Tous » ajoute les fiches de `archive`. L’ordre des entrées définit l’ordre d’affichage.
- **Fiche** — Renseigner un `slug` unique en minuscules avec des tirets, le titre `title`, la `description` et la liste `technologies`. Le champ facultatif `demoUrl` accepte un lien HTTPS vers une démonstration publique.
- **Illustration** — Placer une image carrée au format WebP dans `public/images/<slug>.webp`. La fiche `dashboard` utilise ainsi [dashboard.webp](public/images/dashboard.webp). Les [crédits des visuels](VISUELS.md) détaillent leur création.
- **Textes** — Modifier l’accueil dans [components/Hero.tsx](components/Hero.tsx), le parcours, la présentation et les coordonnées dans [app/page.tsx](app/page.tsx), puis les métadonnées dans [app/layout.tsx](app/layout.tsx).
- **CV** — Remplacer [le PDF](public/CV_Seedjye_Malbrouck_2027.pdf) en gardant son nom ou adapter la constante `cv` dans `app/page.tsx`.

## Vérifier et publier

```sh
npm run check
npm run build
```

Chaque push sur `main` lance [GitHub Actions](.github/workflows/deploy.yml), qui vérifie le code, génère `out/` et le publie sur GitHub Pages. Aucune variable de configuration n’est nécessaire. Inclure les nouveaux visuels et documents dans le commit.

## Licence et crédits

Portfolio de Seedjye Malbrouck. Les applications liées à l'organisation Stage-mairie peuvent être des réalisations collaboratives et conservent leurs propres crédits et licences dans leurs dépôts respectifs.
