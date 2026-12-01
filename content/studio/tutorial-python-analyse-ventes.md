# Tutoriel : analyser des ventes avec BERKIOS Code et Python

Ce tutoriel reprend l'exemple réel `analyse-ventes-numpy-pandas.berkios.json` fourni avec BERKIOS Graphic Studio 0.7.336.

## Objectif

Construire un tableau de bord de ventes dans lequel :

- BERKIOS Code gère l'interface, les validations, les décisions et les tableaux ;
- NumPy génère un jeu de 300 ventes reproductibles ;
- pandas calcule les indicateurs et regroupe les résultats par région ;
- NumPy `polyfit` estime une tendance hebdomadaire.

L'exemple est déclaré en mode `standalone`, avec une interface principale `main` et des cibles bureau Windows, macOS et Linux.

## Étape 1 — Préparer l'environnement

1. Vérifiez que Python 3.10 ou supérieur est installé.
2. Démarrez le Bridge BERKIOS.
3. Ouvrez **Sources de données → Bibliothèques externes**.
4. Vérifiez la disponibilité de NumPy et pandas dans le catalogue.
5. Préparez le dossier du projet si vous souhaitez conserver des fichiers produits par les scripts.

L'installation d'un paquet dépend de la configuration Python et de la plateforme. Cet exemple cible le bureau ; ne supposez pas que NumPy et pandas seront automatiquement disponibles sur Android ou Web.

## Étape 2 — Importer le projet

Dans le Studio, choisissez **Fichier → Importer**, puis sélectionnez :

```text
analyse-ventes-numpy-pandas.berkios.json
```

Le fichier se trouve dans le dossier :

```text
examples/application/python/
```

Ouvrez le projet et examinez les composants du tableau de bord : cartes de synthèse, tableau des ventes, filtres et formulaire.

## Étape 3 — Comprendre le partage des responsabilités

BERKIOS Code prépare les données, gère les composants et décide quoi afficher. Python effectue les calculs statistiques.

Le modèle documenté par les exemples suit ce principe :

```text
fonction analyser
  dt-exporter "ventes" "$donnees" json total
  python :
    import json
    import pandas as pd
    df = pd.DataFrame(json.loads({{berkios.$donnees}}))
    print(round(df["montant"].sum()), target="$total", end="")
  set "k_total" "{$total} €"
```

Dans ce modèle :

- `dt-exporter` prépare les données structurées côté BERKIOS ;
- `{{berkios.$donnees}}` transmet la valeur à Python sous forme de texte ;
- pandas calcule le total ;
- `print(..., target="$total", end="")` renvoie la valeur dans une variable BERKIOS ;
- BERKIOS met ensuite à jour le composant d'interface.

Les valeurs transmises à Python arrivent comme texte : convertissez-les explicitement avec `int()` ou `float()` lorsque nécessaire.

## Étape 4 — Exécuter et contrôler

1. Lancez l'aperçu.
2. Exécutez la fonction d'analyse.
3. Vérifiez le chiffre d'affaires, le panier moyen, la médiane et les regroupements régionaux.
4. Contrôlez le calcul de tendance.
5. Modifiez un filtre ou une donnée et relancez l'analyse.

Le jeu de données généré utilise une graine afin de rendre les résultats reproductibles.

## Étape 5 — Comprendre les limites des blocs Python

Les notes de l'exemple signalent plusieurs points importants :

- chaque bloc Python démarre un nouveau processus : les variables et imports ne persistent pas d'un bloc à l'autre ;
- chaque bloc doit réimporter ses bibliothèques ;
- la taille maximale d'un bloc est de 100 000 caractères, données interpolées comprises ;
- les données volumineuses doivent être filtrées ou agrégées avant leur transfert ;
- le code Python s'exécute sans bac à sable : n'exécutez que du code de confiance.

Pour afficher un message à l'écran, utilisez `print()` sans cible. Pour écrire dans un composant, utilisez le paramètre `target="identifiant"` prévu par l'exemple.

## Pour aller plus loin

L'exemple contient également une console pandas qui évalue une expression sur le tableau. Cette fonction est adaptée à une démonstration locale contrôlée ; ne l'exposez pas telle quelle à des utilisateurs distants.

**Source du tutoriel :** `examples/application/python/README.md` et `analyse-ventes-numpy-pandas.berkios.json` de BERKIOS Graphic Studio 0.7.336.
