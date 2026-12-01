# Tutoriel : créer et publier un site Web

Ce parcours reprend le projet réel `siteweb-vitrine.berkios.json` fourni dans l'archive BERKIOS Graphic Studio 0.7.336.

## Objectif

Créer un site vitrine de quatre pages :

- Accueil : `/`
- Fonctionnalités : `/fonctionnalites/`
- Création de site Web : `/creation-de-site-web/`
- Contact : `/contact/`

Le projet d'exemple contient un bouton WhatsApp sur chaque page et active la PWA.

## Étape 1 — Importer l'exemple

1. Lancez BERKIOS Graphic Studio.
2. Ouvrez le menu **Fichier**.
3. Choisissez **Importer**.
4. Sélectionnez le fichier `siteweb-vitrine.berkios.json` dans le dossier d'exemples de la distribution.
5. Ouvrez le projet importé et vérifiez que les quatre pages sont présentes.

Le nom du fichier est celui documenté dans le projet d'exemple. Si votre archive utilise un chemin différent, recherchez ce nom dans le dossier `examples/application/siteweb/`.

## Étape 2 — Modifier les pages

Ouvrez chaque page dans l'éditeur visuel. Sélectionnez les titres, textes, images et boutons pour modifier leurs propriétés. Vérifiez la navigation entre les quatre pages et conservez des libellés cohérents.

## Étape 3 — Configurer le bouton WhatsApp

Le projet d'exemple utilise une action **Ouvrir un lien** vers une adresse `https://wa.me/`. Pour personnaliser le contact :

1. Sélectionnez le bouton WhatsApp.
2. Ouvrez ses propriétés.
3. Modifiez le lien et le texte du message.
4. Vérifiez le numéro international et encodez correctement les espaces et caractères spéciaux dans le paramètre du message.

Ne publiez pas un numéro de téléphone sans l'autorisation de son propriétaire.

## Étape 4 — Activer la PWA

Dans les propriétés du projet, ouvrez la section **PWA** et vérifiez qu'elle est activée. Le projet d'exemple indique qu'une icône PNG carrée de 512 × 512 px et l'adresse publique du site doivent être renseignées pour rendre l'installation PWA possible.

## Étape 5 — Générer le site

Le chemin de génération documenté est :

1. Ouvrez **Déploiements**.
2. Choisissez **Web**.
3. Sélectionnez le moteur **Site web (HTML)**.
4. Choisissez le dossier de sortie.
5. Cliquez sur **Générer**.
6. Utilisez **Ouvrir dans le navigateur** pour contrôler le résultat.

Après validation, déployez le contenu du dossier `site` sur votre hébergement Web.

## Vérifications avant publication

- Les quatre routes s'ouvrent directement.
- Les liens de navigation fonctionnent.
- Le bouton WhatsApp ouvre le bon numéro et le bon message.
- L'icône PWA est présente et carrée.
- Le site est lisible sur téléphone et ordinateur.
- Les images et ressources sont bien chargées après déploiement.

**Source du tutoriel :** `examples/application/siteweb/README.md` de BERKIOS Graphic Studio 0.7.336.
