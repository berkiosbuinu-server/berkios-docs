# Programmer avec BERKIOS Code

BERKIOS Code est intégré au flux de création de projets du Studio. Il sert à décrire des interfaces et des comportements, à écrire la logique des composants et à valider ou compiler les fichiers compatibles.

## Rôle de BERKIOS Code

Dans l'architecture décrite par le projet :

- **BERKIOS Code / Core** prend en charge la syntaxe, l'analyse, les types, les diagnostics, la compilation et l'exécution des programmes ;
- les **bibliothèques** livrent séparément des composants et fonctions ;
- le **Studio** fournit l'édition visuelle et la gestion du projet ;
- le **Bridge** prépare la génération et l'exécution adaptées à la cible.

Les fichiers BERKIOS Code utilisent l'extension `.bk`. BERKIOS Core utilise l'extension `.bks` dans les scénarios documentés.

## Code associé aux composants

Les composants peuvent recevoir des scripts et des fonctions déclenchés par des événements, par exemple un clic sur un bouton. Le Studio conserve le code du composant et le transmet au moteur approprié.

Exemple conceptuel de scénario :

```text
quand clic :
    message "Bonjour !"
```

La syntaxe disponible dépend du type de script et de la version du compilateur. Pour les commandes précises, consultez le catalogue de commandes et les guides BERKIOS Code déjà présents dans cette documentation.

## Vérifier et exécuter

Le bouton de vérification du code projet communique avec le compilateur BERKIOS Code via le Bridge. Les diagnostics peuvent inclure la ligne et la colonne concernées.

Pour les projets en ligne de commande, **BERKIOS Editor** permet d'ouvrir les projets `.bk` de type commande et les projets Core `.bks`. Il propose notamment l'exécution, l'émulation, le débogage, la gestion des bibliothèques, un explorateur et un terminal avec arguments.

## Bibliothèques

Les bibliothèques BERKIOS Code peuvent être distribuées sous forme de paquets `.bkl`. Leur installation et leur résolution sont distinctes du cœur du compilateur.

Important : la note d'intégration du projet précise que le compilateur déclaratif v0.8.0 ne découvre pas automatiquement toutes les entrées du catalogue du Studio. Ne supposez donc pas que tout composant visible dans la bibliothèque est automatiquement disponible dans chaque fichier déclaratif.

## Poursuivre l'apprentissage

- [Votre premier fichier .bk](../code/premier-fichier.md)
- [Interfaces et modèles de données](../code/interfaces-et-modeles.md)
- [Outils en ligne de commande](../code/ligne-de-commande.md)
- [Commandes et calculs dans le Studio](04-commandes-et-calculs.md)

