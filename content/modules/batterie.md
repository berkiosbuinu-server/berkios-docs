# Bibliothèque native Batterie

La bibliothèque `batterie` expose les commandes suivantes :

- `niveau-batterie "$niveau"` : niveau en pourcentage.
- `etat-batterie "$etat"` : `charge`, `décharge`, `pleine`, `branchée` ou `inconnu`.
- `lire-batterie "$niveau" "$etat"` : les deux valeurs.

Exemple :

```text
quand ouverture
  lire-batterie "$niveau" "$etat"
  message "Batterie : $niveau % — $etat"
```

La lecture est exécutée par le runtime Flutter avec `battery_plus`. Le niveau peut être indisponible sur un ordinateur sans batterie ou sur une plateforme qui ne fournit pas cette information. Le Studio ne peut pas émuler un capteur matériel.
