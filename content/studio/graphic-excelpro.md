# Mode ExcelPro

Le mode ExcelPro regroupe les outils BERKIOS destinés au travail avec les classeurs Excel. Il s'agit d'un environnement spécialisé, distinct de l'éditeur d'interfaces d'applications classique.

## Fonctions documentées

Les notes techniques de l'archive font état de plusieurs briques :

- moteur Rust lancé par le backend pour vérifier, recalculer, importer ou traiter des fichiers compatibles ;
- analyse de classeurs et inventaire de dépendances de formules ;
- import de macros VBA avec traduction vers BERKIOS Code dans les scénarios pris en charge ;
- fonctions Excel et commandes dédiées au travail avec les classeurs ;
- préparation de projets et de services liés à ExcelPro.

Les fonctions effectivement accessibles dépendent de l'édition du Studio et des services installés.

## Importer et examiner un classeur

Travaillez d'abord sur une copie du fichier source. Vérifiez le classeur, examinez les feuilles et formules détectées, puis contrôlez les résultats de recalcul avant d'utiliser le fichier dans un processus métier.

Un classeur peut contenir des formules, des références, des noms définis ou des macros qui ne se convertissent pas toujours automatiquement.

## Macros VBA

Les notes de version indiquent que le VBA importé peut être traduit en BERKIOS Code et attaché aux composants et interfaces concernés. Les instructions complexes qui n'ont pas d'équivalent direct doivent rester signalées pour validation. Une macro importée ne doit pas être considérée comme validée simplement parce que la traduction a réussi.

**Ne lancez pas automatiquement des macros inconnues.** Examinez le code, ses accès aux fichiers et ses opérations réseau avant toute exécution.

## Limites et disponibilité

L'édition annuelle décrite dans l'archive réserve le mode Excel aux offres Pro et Premium. Cette règle commerciale peut évoluer : vérifiez les conditions affichées dans le Studio et le système de compte au moment de l'utilisation.

ExcelPro dépend également de ses services locaux et de son runtime. Si le panneau ou une commande ne répond pas, vérifiez que les processus concernés sont démarrés et consultez les journaux du Bridge ou du backend.

## À consulter

- [Fonctions Excel](../reference/fonctions-excel.md)
- [Moteur Excel existant](excel-moteur.md)

## Ateliers de données et outils de génération

![Atelier BERKIOS SQL](/assets/studio/08-atelier-berkios-sql.webp)

*L'atelier BERKIOS SQL présente l'éditeur de script, les commandes de conception de base de données et le résultat de compilation locale.*
