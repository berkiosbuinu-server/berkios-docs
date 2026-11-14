# Leçon 5 — Débogage et bonnes pratiques

## Méthode de diagnostic
1. Vérifiez que le script commence par un en-tête reconnu, par exemple `quand clic`.
2. Vérifiez l'orthographe de la commande.
3. Vérifiez le nom ou l'identifiant du composant cible.
4. Pour `calculate`, confirmez que les deux entrées et le champ résultat existent.
5. Testez une commande à la fois, puis ajoutez les commandes progressivement.
6. Consultez le message d'erreur affiché par le Studio.

## Bonnes pratiques
- Une commande par ligne.
- Utilisez des guillemets autour des noms ou textes comportant des espaces.
- Commencez les commentaires par `#` ou `//`.
- Préférez plusieurs petits scripts lisibles à un script difficile à diagnostiquer.
- Testez les valeurs vides, zéro et les valeurs inhabituelles.
- Enregistrez avant de fermer le projet.

## Sécurité
L'interpréteur de composants est limité à des commandes explicitement autorisées. N'y placez pas de secrets, de mots de passe ni de clés d'API.
