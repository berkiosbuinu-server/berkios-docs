# Leçon 3 — Écrire son premier script

## Objectif
Associer le comportement à un composant sans configurer des actions dans `events`.

1. Sélectionnez un bouton.
2. Ouvrez l'éditeur BERKIOS CODE du composant.
3. Écrivez le script ci-dessous :
```text
quand clic
  message "Bonjour depuis le script du composant"
```
4. Vérifiez et enregistrez.
5. Passez en aperçu et cliquez sur le bouton.

## Modifier un champ
```text
quand clic
  set "Nom du participant" "Amina"
  message "Valeur préparée"
```

## Incrémenter un nombre
```text
quand clic
  increment "Personnes présentes" 1
```

## Important
Les exemples de formation laissent `events` vide. Le script est la source de comportement recherchée. Ne copiez pas les anciennes actions d'événements JSON dans les nouveaux exemples.
