# Carnet — Pratique Maths (MPSI)

PWA mobile-first de pratique mathématique sans friction. À chaque créneau, tu
choisis seulement ton **mode** selon ton énergie ; le menu sert l'action, tu ne
choisis jamais le contenu.

- **Mode I — Réactivation** (téléphone, 10 min) : flashcards Leitner, rotation sur
  tout le programme. Valide le streak à elle seule.
- **Mode II — Consolidation** (15–30 min, écrit) : exercice servi, timer qui
  verrouille le corrigé, capture d'erreur en fin → carte « à revoir ».
- **Mode III — Approfondissement** (week-end) : problème complet (DS / DM /
  concours blanc), même boucle timer + erreur.

Le streak se valide par **n'importe quelle** séance terminée.

## Stack

Vite + React + TypeScript, PWA via `vite-plugin-pwa` (installable, offline-first),
persistance `localStorage`. Le contenu vient des PDF de cours via un pipeline
Python séparé (voir `../pipeline`) qui produit `src/data/content.json`.

## Développer

```bash
npm install
npm run dev        # serveur de dev
npm run build      # type-check + build de production (genere le service worker)
npm run preview    # sert le build (test offline / installabilite)
npm run icons      # regenere les icones PWA depuis le logo SVG
```

## Données

`src/data/content.json` est **généré** par le pipeline (`../pipeline/run.py`) à
partir des PDF (colles, activités rapides, DS, DM…). Pour enrichir le contenu :
relance le pipeline, puis `npm run build` et redéploie.

Architecture du code :
- `src/content.ts` — chargement du contenu + pools de rotation (Mode 1/2/3).
- `src/lib/` — logique pure : `date`, `leitner` (spaced repetition), `storage`
  (localStorage), `session` (deck Mode 1).
- `src/hooks/useStore.ts` — état utilisateur persisté + actions métier.
- `src/components/` — écrans (Home, Mode1, ModeWork, Settings) et UI partagée.

## Déploiement

Build statique standard (`dist/`). Déployable sur Vercel / Netlify. Voir les
instructions de mise en ligne fournies séparément.
