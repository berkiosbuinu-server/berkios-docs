# Exemples et tutoriels

Cette page propose une méthode progressive pour apprendre BERKIOS Graphic Studio. Les exemples ci-dessous sont des parcours de conception ; adaptez les composants et commandes exacts à la version installée.

## Parcours 1 — Une fiche de contact

Objectif : construire une interface courte avec un titre, des champs et un bouton.

1. Créez un projet.
2. Ajoutez un titre et les champs nécessaires.
3. Ajoutez un bouton de validation.
4. Configurez les propriétés et les identifiants.
5. Associez une action au bouton.
6. Testez l'affichage et le comportement dans l'aperçu.

## Parcours 2 — Une application à plusieurs écrans

Objectif : séparer l'accueil, la liste et le détail.

1. Créez les interfaces requises.
2. Ajoutez des composants de navigation.
3. Configurez les actions pour passer d'un écran à l'autre.
4. Vérifiez le comportement avec la taille mobile et la taille bureau.
5. Testez les retours et les états vides.

Le guide [Navigation latérale](../galerie/navigation-laterale.md) présente un exemple existant de cette documentation.

## Parcours 3 — Une liste de données

Objectif : afficher et manipuler des enregistrements.

1. Définissez les données nécessaires.
2. Choisissez le composant de tableau adapté.
3. Configurez les colonnes et la présentation.
4. Ajoutez les actions nécessaires.
5. Vérifiez le chargement, la recherche et le tri lorsque ces fonctions sont prises en charge.

Voir aussi [Gestion de stock](../galerie/gestion-de-stock.md) et [Tableaux, médias et SQL](tableaux-medias-sql.md).

## Parcours 4 — Ajouter un traitement Python

Objectif : exécuter un calcul ou un traitement spécialisé.

1. Vérifiez que Python est détecté dans l'environnement.
2. Vérifiez que les bibliothèques requises figurent dans le catalogue disponible.
3. Ajoutez le bloc Python au scénario approprié.
4. Récupérez les sorties avec les variables Python documentées ou ciblez un composant avec `print(..., target="identifiant")`.
5. Testez sur la plateforme cible réelle.

Commencez par un script simple et n'exécutez que du code de confiance.

## Parcours 5 — Tester sur un téléphone

1. Ouvrez le panneau Émulateur.
2. Démarrez une session.
3. Scannez le QR Code ou ouvrez le lien sur le téléphone.
4. Vérifiez que l'appareil est connecté à la session.
5. Modifiez et sauvegardez le projet, puis vérifiez le rechargement.

Le mode réseau et les exigences HTTPS dépendent de la configuration retenue.

## Galerie existante

La section [Galerie](../galerie/) contient des guides et exemples BERKIOS déjà publiés : première application, gestion de stock, navigation latérale, messages et dialogues, ainsi que des outils en ligne de commande.

## Aperçu des espaces de travail

![Éditeur principal](/assets/studio/05-editeur-visuel.webp)

*Exemple de l'éditeur visuel utilisé pour concevoir une interface.*

![Atelier BERKIOS SQL](/assets/studio/08-atelier-berkios-sql.webp)

*Exemple d'un atelier spécialisé intégré à l'écosystème BERKIOS.*
