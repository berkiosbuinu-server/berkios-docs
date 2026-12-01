# FAQ et dépannage

## Le Studio ne démarre pas

Vérifiez que l'installation est complète et que WebView2 Runtime est disponible. Si vous utilisez une distribution construite depuis les sources, vérifiez également la chaîne Tauri/Rust et les dépendances Node.js attendues.

## Le panneau ou une commande ne répond pas

Redémarrez le Studio, puis consultez les journaux. Pour les problèmes du Bridge, recherchez `bridge.log` dans le dossier de journaux Tauri. Reproduisez le problème avec un projet minimal afin de distinguer une erreur générale d'un problème lié au projet.

## Le QR Code ne permet pas d'ouvrir l'aperçu mobile

Vérifiez que le téléphone peut joindre l'adresse fournie, que la session est encore active et que le réseau ou le tunnel est accessible. Sur un réseau local, les règles du pare-feu peuvent bloquer le port du Studio. Pour les API qui exigent un contexte sécurisé, utilisez un certificat HTTPS reconnu et valide pour l'adresse utilisée.

Les sessions documentées expirent après 12 heures et sont perdues au redémarrage du processus Studio.

## Le build mobile ou Web échoue

Vérifiez la configuration du moteur et les outils de compilation de la cible. Pour Android, contrôlez Flutter, Dart, JDK et Android SDK. Pour les dépendances Python, vérifiez qu'une distribution compatible existe pour la version Python et l'architecture visées.

Un projet aperçu correctement peut encore échouer au build si une dépendance ou une fonction n'est pas supportée par la cible.

## Un script Python ne produit pas le résultat attendu

Vérifiez les sorties standard et erreur, puis consultez les variables `$python_sortie`, `$python_erreur` et `$python_ok`. La commande `print()` produit un message ; pour écrire vers un composant, ciblez-le avec `target="identifiant"` et utilisez un identifiant existant.

## Un composant n'est pas reconnu lors de la compilation

Le catalogue visuel et les composants connus du compilateur ne sont pas nécessairement identiques. Vérifiez si la bibliothèque est installée, si sa version est compatible et si le compilateur reconnaît son contrat de composant.

## Le fichier Excel ou une macro donne un résultat inattendu

Travaillez sur une copie. Vérifiez les formules, références et instructions VBA signalées. La traduction d'une macro n'est pas une garantie d'équivalence fonctionnelle. Examinez le code avant toute exécution.

## Où trouver les journaux ?

Les journaux Tauri et Bridge sont placés dans le dossier de logs de l'application. Pour un échec de génération, conservez aussi la sortie de la commande de build et les informations de version du Studio, du Bridge et du moteur.

## Comment signaler un problème utilement ?

Joignez le numéro de version, la plateforme, le moteur sélectionné, les étapes exactes de reproduction et le message d'erreur complet. Retirez les mots de passe, jetons, données privées et fichiers contenant des informations sensibles avant de partager les journaux.
