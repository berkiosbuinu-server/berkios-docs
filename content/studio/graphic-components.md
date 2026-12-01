# Bibliothèque de composants

La bibliothèque de composants est le catalogue visuel utilisé pour ajouter des éléments aux interfaces. Les composants sont regroupés par familles et présentés avec des pictogrammes afin de faciliter leur identification.

## Catégories et recherche

Parcourez les catégories de la bibliothèque, puis sélectionnez un composant pour l'ajouter ou le configurer. Les familles couvrent notamment les composants d'interface, les conteneurs, les tableaux, les médias, les éléments de navigation et les fonctions métier.

Le catalogue évolue avec les versions. Le nombre exact de composants doit être lu dans le catalogue de la version installée plutôt que repris d'une ancienne annonce.

## Icônes

La version 0.7.336 documente des pictogrammes SVG dédiés pour les composants du catalogue. Les icônes utilisent `currentColor` afin de suivre le thème clair ou sombre. Des mécanismes de repli sont prévus pour les extensions ou les composants inconnus.

Le dépôt comprend également une bibliothèque d'icônes distincte. Les familles d'icônes et les composants du catalogue ne sont pas la même chose.

## Propriétés d'un composant

Après avoir sélectionné un composant sur le canevas, le panneau Propriétés présente les paramètres pris en charge par son type. Selon le composant, ils peuvent concerner le texte, les dimensions, les couleurs, la disposition, les données, les événements ou les actions.

Les propriétés exposées par un composant composite peuvent être modifiées dans son éditeur dédié. Les changements sont synchronisés avec les instances liées selon les mécanismes de cette version.

## Composants composites

L'éditeur de composants composites permet de travailler sur les éléments internes d'un composant réutilisable. Les notes de développement décrivent notamment :

- déplacement par souris ou pointeur tactile ;
- modification des coordonnées et dimensions ;
- alignement et distribution ;
- sélection multiple avec Ctrl/Cmd + clic ;
- déplacement groupé, copier/coller dans le même éditeur ;
- regroupement et dégroupe­ment ;
- panneau Calques avec visibilité et verrouillage ;
- ordre premier plan / arrière-plan ;
- annulation et rétablissement locaux à la session.

Certaines opérations de copier/coller restent limitées à l'éditeur composite et ne fonctionnent pas entre projets.

## Registre et compatibilité

Un composant visible dans la bibliothèque n'est pas nécessairement pris en charge par tous les compilateurs ou toutes les cibles. L'intégration des bibliothèques repose sur des contrats et adaptateurs par cible ; les notes d'intégration signalent encore des limites de résolution automatique du catalogue par le compilateur déclaratif.

Avant d'utiliser une extension, vérifiez sa version, ses dépendances, les propriétés attendues et les plateformes supportées.

## Bonnes pratiques

- Préférez un composant natif lorsqu'il répond au besoin.
- Donnez des noms explicites aux éléments et composants composites.
- Vérifiez le rendu à plusieurs tailles d'écran.
- Testez le composant dans l'aperçu et dans chaque build cible.
- Évitez de supposer qu'un composant tiers est sûr ou compatible sans examiner sa provenance.

## Exemple du catalogue et des composants

![Bibliothèque de composants dans l'éditeur](/assets/studio/05-editeur-visuel.webp)

*La bibliothèque affiche les catégories et les composants disponibles. Le panneau de droite expose les propriétés de l'élément sélectionné.*

![Composants disponibles dans le ruban Insertion](/assets/studio/06-ruban-insertion.webp)

*Le ruban Insertion donne accès aux composants de base, aux contrôles et aux éléments graphiques.*
