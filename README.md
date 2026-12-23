# Site Web 221

Site vitrine statique de l'agence Site Web 221 (Dakar). Pas de framework, pas d'étape de build.

## Fichiers
- `index.html`, `style.css`, `script.js` : le site
- `assets/` : logo, icônes, image de partage
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.ico` : référencement et icônes

## Publier
Chaque `git push` sur `main` déploie le site sur Vercel (projet `site-web-221`).

Adresse publique : https://site-web-221.vercel.app

Si un domaine personnalisé est ajouté, remplacer l'adresse dans `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` et `sitemap.xml`.

## Infos de l'agence
- Tel / WhatsApp : +221 77 682 72 94
- Email : bam616173@gmail.com
- Couleurs : bleu #0066F4, vert #077B2E, jaune #FECC06, rouge #E3121E, marine #071A33
- Police : Poppins

## Ajouter les réalisations
La section `#realisations` de `index.html` est prête mais masquée (attribut `hidden`). Les emplacements à remplir sont marqués `TODO`. Le mode d'emploi est dans le commentaire au-dessus de la section. Les captures vont dans `assets/realisations/` en WebP, 640 x 400 px.
