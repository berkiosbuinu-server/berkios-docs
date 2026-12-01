# Utiliser BERKIOS Python

BERKIOS Python permet d'intégrer du code Python dans les projets BERKIOS, avec un raccordement qui dépend de la version et de la plateforme ciblée.

## Bibliothèques Python

L'archive 0.7.336 documente un catalogue initial de bibliothèques externes comprenant notamment NumPy, Pandas, Matplotlib, Pillow, ReportLab, SciPy, TensorFlow, PyTorch, scikit-learn, OpenCV, Requests, FastAPI, openpyxl, python-docx et SQLAlchemy.

Le Studio peut détecter une installation Python locale et gérer un environnement Python BERKIOS isolé. Les paquets installables sont contrôlés par le catalogue intégré ; il ne s'agit pas d'un installateur arbitraire de n'importe quel paquet.

## Bloc Python dans un composant

Un bloc indenté `python:` peut être associé au code d'un composant dans les scénarios pris en charge. Exemple simplifié :

```text
quand clic :
    python :
        print("Traitement terminé")
    message "Le script Python a été exécuté."
```

Le texte écrit avec `print()` est une sortie de message. La version 0.7.336 documente aussi le ciblage d'un composant avec `print("Texte", target="identifiant")`. Les alias `component=` et `to=` sont également mentionnés. Les variables `$python_sortie`, `$python_erreur` et `$python_ok` exposent la sortie, l'erreur et le statut.

## Exécution et sécurité

L'exécution Python lance du code. N'exécutez que du code de confiance. Le Bridge protège ses routes par authentification, mais cela ne transforme pas l'interpréteur en bac à sable de sécurité.

Ne publiez pas un service qui permet à un utilisateur distant d'envoyer librement du code Python à exécuter sans isolation dédiée, contrôle des ressources et politique de sécurité.

## Compatibilité par plateforme

La prise en charge dépend du moteur :

| Environnement | Intégration décrite dans l'archive |
|---|---|
| Aperçu du Studio | Exécution des blocs Python via le Bridge local |
| Windows Flutter | Runtime Python autonome préparé pour l'application Windows dans les scénarios documentés |
| Android Flutter | Raccordement Chaquopy automatisé dans la version 1.4 ; disponibilité des wheels et compilation Gradle à valider |
| Flutter Web | Raccordement Pyodide et configuration SQLite Web ; certaines opérations système restent incompatibles ou à adapter |

La présence d'un import dans l'analyse ne garantit pas que le paquet dispose d'une distribution compatible avec l'ABI et la version Python de la cible.

## Limites Web

Pyodide utilise WebAssembly. Les extensions natives CPython non compilées pour Emscripten, les processus système et les accès directs au système d'exploitation ne sont pas pris en charge. Des opérations telles que l'accès aux fichiers locaux doivent être adaptées aux API du navigateur.

## Conseils

- Analysez les imports avant de choisir une cible.
- Vérifiez les dépendances sur la plateforme de destination.
- Testez les scripts sur une vraie machine ou un appareil représentatif.
- Ne placez pas de secrets dans le code client.
- Ne considérez jamais `exec` comme un mécanisme d'isolation.
