# BERKIOS Docs

Documentation officielle de BERKIOS (Studio, Code, Core) — https://docs.berkios.online

Site statique généré sans dépendance (Node 18+).

## Utiliser en local

```
node build.mjs        # génère le dossier dist/
node serve.mjs 4000   # http://localhost:4000
```

PowerShell : lancez les commandes l'une après l'autre (pas de `&&`).

## Mettre en ligne : GitHub puis Vercel

1. Poussez ce dossier sur GitHub (dépôt `berkios-docs`). `dist/` est ignoré : Vercel le construit.
2. Sur vercel.com : **Add New → Project**, importez le dépôt. Le fichier `vercel.json` règle tout
   (Framework : Other, Build : `node build.mjs`, Output : `dist`). Cliquez **Deploy**.
3. **Settings → Domains** : ajoutez `docs.berkios.online`. Chez votre registrar, créez l'enregistrement
   DNS demandé par Vercel (en général `CNAME  docs  →  cname.vercel-dns.com`).
4. Chaque `git push` sur `main` redéploie le site.

## Lisible par les moteurs de recherche, les IA et les robots

Généré automatiquement à chaque build :

| Fichier | Rôle |
|---|---|
| `/robots.txt` | autorise tous les robots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) |
| `/sitemap.xml` | toutes les pages, à soumettre à Google Search Console et Bing Webmaster |
| `/llms.txt` | index de la doc pour les LLM (format llmstxt.org) |
| `/llms-full.txt` | toute la doc, code compris, en un seul fichier Markdown |
| `/<page>.md` | chaque page en Markdown brut (ex. `/core/premiers-pas.md`) |
| JSON-LD | TechArticle + fil d'Ariane sur chaque page |

Le code est du texte brut dans `<pre><code>` : aucun JavaScript n'est nécessaire pour le lire.
La Galerie contient aussi des cartes statiques avec les liens de téléchargement.

Pour restreindre l'entraînement des IA, modifiez la ligne `Content-Signal` dans `build.mjs`.

## Après le déploiement

```
curl -I https://docs.berkios.online/robots.txt
curl https://docs.berkios.online/llms.txt
curl https://docs.berkios.online/core/premiers-pas.md
```

Dans Vercel, vérifiez que **Firewall → Bot Protection / Attack Challenge Mode** ne bloque pas les robots.

## Ajouter une page

Créez `content/<section>/<page>.md`, ajoutez-la dans `nav.json`, relancez `node build.mjs`.
Vérifier les extraits de code : `BERKIOS_BIN=<chemin>/berkios.mjs node scripts/check-snippets.mjs`.
