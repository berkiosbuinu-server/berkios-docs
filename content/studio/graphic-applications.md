# Créer une application avec le Studio

BERKIOS Graphic Studio permet de construire une application en organisant les interfaces, les composants, les propriétés, les actions et les données du projet.

## Préparer le projet

Commencez par créer un projet ou ouvrir un projet existant. Définissez un nom clair et choisissez le type de projet adapté au résultat attendu. Conservez le projet dans un dossier de travail dont vous maîtrisez l'emplacement.

Avant de concevoir l'interface, identifiez les écrans nécessaires, les principales actions de l'utilisateur et les données à manipuler.

## Ajouter des composants

Ouvrez la Bibliothèque et parcourez les catégories. Ajoutez les composants nécessaires au canevas, puis sélectionnez-les pour modifier leurs propriétés.

Les composants courants couvrent notamment les textes, boutons, champs, conteneurs, tableaux, éléments de navigation, médias et composants de données. Le catalogue évolue avec les versions.

## Positionner et dimensionner

Le canevas prend en charge la sélection et le déplacement des éléments. Les outils de conception comprennent également des fonctions d'alignement, de distribution, de zoom et de grille.

Pour les composants composites, l'éditeur dédié permet de modifier les éléments internes, leurs coordonnées et dimensions. Les versions documentées ajoutent le déplacement par pointeur, le redimensionnement, l'historique Annuler/Rétablir, la multi-sélection, le regroupement et la gestion des calques.

## Organiser les interfaces

Un projet peut comporter plusieurs interfaces. Utilisez les outils de gestion des écrans pour créer les vues nécessaires et organiser leur navigation. Consultez aussi la documentation existante sur les [écrans modulaires](ecrans-modulaires.md) et le [code d'interface et la navigation](code-interface-et-navigation.md).

## Configurer les actions

Les composants peuvent être associés à des événements et à des actions. La logique peut être définie dans les scripts ou fonctions associés aux composants, selon le modèle de projet. Les chapitres BERKIOS Code et BERKIOS Python décrivent les possibilités et leurs limites.

## Données et persistance

Selon les fonctionnalités utilisées, les projets peuvent s'appuyer sur des modèles de données, des tableaux liés et des actions SQLite. Les accès aux fichiers externes et aux API nécessitent de respecter les autorisations et les règles de sécurité prévues par le runtime.

Voir les guides existants [Actions SQLite](sqlite-actions.md), [Tableaux, médias et SQL](tableaux-medias-sql.md) et [Accès aux fichiers externes](acces-fichiers-externes.md).

## Tester avant de générer

Lancez l'aperçu et vérifiez chaque interface, action et scénario. Testez également les tailles d'écran nécessaires. Un projet qui fonctionne dans l'aperçu n'est pas automatiquement validé sur toutes les plateformes : la génération réelle et les tests sur appareil restent indispensables.

## Bonnes pratiques

- Utilisez des identifiants de composants explicites et stables.
- Séparez les interfaces complexes en écrans cohérents.
- Gardez les scripts courts et nommez clairement les fonctions.
- Évitez de supposer qu'une API ou une bibliothèque est disponible sur toutes les cibles.
- Enregistrez fréquemment et testez après chaque changement important.

## Créer un projet : écran de configuration

![Paramètres du nouveau projet](/assets/studio/04-creation-projet.webp)

*La fenêtre de création permet de définir le nom, la version, la description, l'auteur, la langue et les plateformes cibles du projet.*
