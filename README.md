# productowner.tech

Blog Astro 7 + Decap CMS 3. Contenu en Markdown dans le dépôt.

## En local

Node 22.23.4 ou plus récent.

```bash
npm install
npm run dev      # site : http://localhost:4321
npm run cms      # dans un second terminal, pour l'administration
```

Administration : http://localhost:4321/admin/index.html
En local, aucune connexion n'est demandée : Decap écrit directement dans les fichiers.

## Mise en ligne (Netlify)

1. Créer le dépôt GitHub `oldl/productowner` et pousser le code sur `main`.
2. Netlify : *Add new project → Import from Git*. Les réglages sont lus dans `netlify.toml`.
3. GitHub : *Settings → Developer settings → OAuth Apps → New OAuth App*.
   - Homepage URL : `https://productowner.tech`
   - Authorization callback URL : `https://api.netlify.com/auth/done`
4. Netlify : *Project configuration → Access & security → OAuth → Install provider → GitHub*, puis coller l'identifiant et le secret.
5. Netlify : ajouter le domaine `productowner.tech`, puis créer chez le registraire les enregistrements DNS que Netlify indique.
6. Se connecter sur `https://productowner.tech/admin/` avec GitHub.

Les libellés de menus peuvent varier selon les versions de l'interface.

Si le dépôt porte un autre nom, changer `backend.repo` dans `public/admin/config.yml`.

Git Gateway n'est pas utilisé : Netlify l'a déprécié.

## Structure

| Chemin | Rôle |
| --- | --- |
| `src/content/articles/` | Les articles |
| `src/content/pages/a-propos.md` | Page À propos |
| `src/data/site.json` | Textes de l'accueil |
| `src/data/themes.json` | Les 7 thèmes (à garder alignés avec `public/admin/config.yml`) |
| `src/styles/global.css` | Design |
| `PLAN-EDITORIAL.md` | Sujets à écrire |

## Brouillons

Un article en brouillon est visible avec `npm run dev`, absent du site publié.
