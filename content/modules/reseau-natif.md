# Composant natif État du réseau

Dans le Studio, ajoutez **État du réseau natif** depuis la bibliothèque de composants. Dans l’application Flutter générée, il affiche le type de connexion observé par le système et se met à jour lors des changements.

- Identifiant du composant : `system.network.status`
- Type BERKIOS : `networkstatus`
- Extension native : `network.status@1.0.0`
- Dépendance ajoutée uniquement si le composant est utilisé : `connectivity_plus ^6.1.4`
- Plateformes : selon le support de `connectivity_plus` et le plugin Flutter de la plateforme cible.

**Limite :** ce composant détecte une interface réseau, pas la disponibilité réelle d’un serveur ou d’Internet. Pour vérifier une API, utilisez une requête HTTP vers un endpoint adapté.
