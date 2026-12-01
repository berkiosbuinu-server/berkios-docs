# BERKIOS Graphic Studio 2026

**BERKIOS Graphic Studio** est un environnement de développement visuel destiné à concevoir des interfaces et des applications, à organiser leurs composants, à écrire leur logique avec les technologies BERKIOS, puis à préparer leur exécution ou leur génération selon la plateforme cible.

Cette documentation décrit la version source **0.7.336** fournie pour cette mise à jour. Certaines fonctions dépendent du système, des outils installés, de la cible choisie et des droits associés à l'offre du compte.

## À quoi sert le Studio ?

Le Studio réunit dans un même espace les activités de conception et de développement :

- construire des interfaces à partir d'une bibliothèque de composants ;
- organiser les écrans, les propriétés, les calques et les dispositions ;
- associer des actions et du code aux composants ;
- utiliser BERKIOS Code et BERKIOS Core ;
- intégrer des blocs Python dans les scénarios pris en charge ;
- tester un projet dans l'aperçu ou sur un téléphone avec le QR Code ;
- préparer des sorties adaptées aux moteurs disponibles, dont Flutter, Web et l'application Windows native ;
- travailler avec les outils ExcelPro.

Le Studio ne doit pas être confondu avec un simple éditeur d'images : il sert à construire des projets d'applications structurés, avec leurs interfaces, leurs données, leurs actions et leurs sorties.

## Les grandes parties de l'environnement

| Partie | Rôle |
|---|---|
| Accueil | Ouvrir ou créer un projet et accéder aux paramètres |
| Ruban | Accéder aux commandes regroupées par onglet |
| Éditeur visuel | Concevoir et modifier les interfaces |
| Bibliothèque | Parcourir les composants et les outils disponibles |
| Propriétés | Modifier les paramètres de l'élément sélectionné |
| Calques | Organiser, masquer, verrouiller et réordonner les éléments |
| Aperçu / Émulateur | Contrôler le rendu et tester sur différents formats |
| Code | Écrire ou modifier la logique des composants |
| Déploiements | Choisir les cibles et les paramètres de génération |

L'organisation exacte de certains panneaux varie selon la largeur de la fenêtre et la version de l'interface.

## Technologies associées

**BERKIOS Code** fournit le langage déclaratif et les outils de compilation des projets compatibles. **BERKIOS Core** est le langage complémentaire utilisé notamment pour des programmes et outils en ligne de commande. **BERKIOS Python** permet d'intégrer des scripts Python dans les contextes documentés. Le Bridge relie le Studio aux services locaux de génération et d'exécution.

Pour le fonctionnement de chaque partie, consultez les chapitres de cette section.

## Plateformes et précautions

La distribution Desktop officielle documentée dans l'archive utilise **Tauri 2, Rust et WebView2** sous Windows. Les moteurs Flutter, Web, ExcelPro, PDFLab et les services du Bridge sont des éléments distincts de cette coque Desktop.

La présence d'une cible dans l'interface ne signifie pas que tous les composants et toutes les bibliothèques sont compatibles avec cette cible. Vérifiez les limitations propres à chaque moteur avant de publier une application.

## Pour commencer

1. Vérifiez les prérequis et installez la distribution Windows ou préparez l'environnement de développement.
2. Ouvrez un projet ou créez-en un.
3. Ajoutez des composants depuis la bibliothèque.
4. Configurez leurs propriétés et leurs actions.
5. Testez le résultat dans l'aperçu.
6. Choisissez une cible de génération compatible avec le projet.

**Documentation technique :** [dépôt BERKIOS Graphic Studio](https://github.com/berkiosbuinu-server) · [Documentation BERKIOS](https://docs.berkios.online)

## Découvrir le Studio en images

![Accueil de BERKIOS Graphic Studio 2026](/assets/studio/03-accueil-studio.webp)

*L'accueil présente les modes de programmation, les projets récents et les actions pour créer ou importer un projet.*

![Connexion au compte BERKIOS](/assets/studio/01-connexion-compte.webp)

*La connexion au compte BERKIOS permet d'accéder au compte et à l'abonnement. Les informations personnelles sont masquées.*

![Profil et abonnement](/assets/studio/02-profil-abonnement-licence.webp)

*La page de compte affiche l'offre active et l'espace d'activation d'une licence.*
