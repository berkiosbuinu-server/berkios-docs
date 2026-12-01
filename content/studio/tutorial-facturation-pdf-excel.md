# Tutoriel : générer une facture PDF et un classeur Excel avec Python

Ce tutoriel reprend l'exemple réel `atelier-facturation-pdf-excel.berkios.json` fourni dans BERKIOS Graphic Studio 0.7.336.

## Objectif

Créer une interface de facturation dans laquelle BERKIOS Code gère les lignes, les totaux et les validations, tandis que Python produit les documents :

- Pillow dessine un logo PNG ;
- ReportLab génère une facture PDF, avec logo et prise en charge de plusieurs pages ;
- openpyxl crée un classeur Excel avec de véritables formules.

## Étape 1 — Préparer les dépendances

Dans **Sources de données → Bibliothèques externes**, vérifiez la disponibilité de :

- Pillow ;
- ReportLab ;
- openpyxl.

L'exemple documente un environnement Python 3.10+ et une exécution via le Bridge BERKIOS. Les versions réellement utilisables dépendent de l'environnement local.

## Étape 2 — Importer le projet

1. Ouvrez BERKIOS Graphic Studio.
2. Choisissez **Fichier → Importer**.
3. Sélectionnez `atelier-facturation-pdf-excel.berkios.json`.
4. Examinez les composants de saisie des lignes, les totaux HT, TVA et TTC, ainsi que le tableau de suivi des factures.

Le fichier est situé dans `examples/application/python/` dans l'archive de référence.

## Étape 3 — Définir le dossier du projet

Dans les paramètres du Studio, définissez le **dossier du projet**. L'exemple écrit les documents dans son sous-dossier `factures/`. Si aucun dossier de projet n'est défini, les fichiers peuvent être écrits dans le dossier courant du Bridge.

Le chemin complet des fichiers est affiché sous les tableaux dans l'exemple. Vérifiez ce chemin avant de rechercher les documents générés.

## Étape 4 — Saisir une facture

Utilisez le formulaire pour saisir les lignes et les prix. BERKIOS Code prend en charge les calculs HT, TVA et TTC, la numérotation et le suivi des factures dans un second tableau.

Vérifiez les quantités, les prix, le taux de TVA et les arrondis avant de lancer la génération.

## Étape 5 — Générer les documents

Lancez le scénario de génération depuis l'interface du projet.

- Le traitement Pillow prépare le logo au format PNG.
- ReportLab produit le PDF et place le logo dans le document.
- openpyxl écrit le classeur Excel et ses formules.

Ouvrez ensuite les fichiers générés et contrôlez leur contenu. Ne considérez pas la présence d'un fichier comme une validation de ses montants.

## Étape 6 — Vérifier les résultats

Pour le PDF :

- contrôlez l'identité et les coordonnées ;
- vérifiez les lignes, totaux et pages ;
- vérifiez la présence du logo ;
- imprimez une copie de test.

Pour Excel :

- vérifiez les feuilles et les en-têtes ;
- ouvrez le classeur dans Excel ;
- vérifiez les formules et les résultats recalculés ;
- conservez une copie du fichier source.

## Sécurité et limites

Le code Python s'exécute sans bac à sable. N'exécutez que des projets et scripts de confiance. Ne placez pas de données personnelles ou financières réelles dans les exemples de démonstration.

Les exemples ont été testés avec un environnement Python et des bibliothèques précises ; d'autres versions peuvent modifier les résultats ou les compatibilités.

**Source du tutoriel :** `examples/application/python/README.md` et `atelier-facturation-pdf-excel.berkios.json` de BERKIOS Graphic Studio 0.7.336.
