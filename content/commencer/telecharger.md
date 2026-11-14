# Télécharger BERKIOS GRAPHIC Studio

Le Studio s'installe sous **Windows** avec un installateur, au format **`.exe`** ou **`.msi`**.

[Télécharger BERKIOS GRAPHIC](https://graphic.berkios.online/download.html)

La page de téléchargement récupère automatiquement les fichiers de la dernière version publiée. Téléchargez toujours le Studio depuis **graphic.berkios.online** et nulle part ailleurs.

## Quel fichier choisir ?

| Format | Pour qui |
|---|---|
| **`.exe`** | Le plus simple : double-clic, puis suivez les étapes. |
| **`.msi`** | Le format Windows Installer, adapté au déploiement sur plusieurs postes (entreprise, école). |

## Ce qu'il vous faut

- Windows 10 ou Windows 11, en 64 bits.
- Des droits d'installation : Windows peut demander l'autorisation d'un administrateur.
- Une connexion Internet pour le téléchargement.

## Installer en cinq étapes

1. Ouvrez [graphic.berkios.online/download.html](https://graphic.berkios.online/download.html) et téléchargez le `.exe` ou le `.msi`.
2. Lancez le fichier téléchargé.
3. Si Windows demande une confirmation, vérifiez que le fichier vient bien de la page officielle, puis acceptez.
4. Suivez les étapes de l'installateur.
5. Ouvrez **BERKIOS GRAPHIC Studio** depuis le menu Démarrer ou le raccourci créé.

> Si Windows SmartScreen affiche un avertissement, c'est que l'installateur n'est pas encore reconnu par Microsoft. Vérifiez l'origine du fichier avant de continuer.

## Ce que contient l'installateur

Un seul fichier installe le Studio, le Bridge (le service qui relie le Studio à votre ordinateur), le moteur Excel, les exemples et le complément Excel BERKIOS. **Vous n'avez pas besoin d'installer Node.js ni Flutter pour utiliser le Studio.**

## Pour générer et compiler des applications

Concevoir une interface et la tester dans l'aperçu ne demande rien de plus. En revanche, **compiler** une application pour une plateforme demande les outils de cette plateforme :

| Cible | Outil à installer |
|---|---|
| Applications Flutter | **Flutter SDK** (ajoutez son dossier `bin` au `PATH`) |
| Application Windows de bureau | **Visual Studio Build Tools**, charge « Développement Desktop en C++ » |
| Application Android | **Android Studio** (SDK, outils de plateforme, licences acceptées) |
| Outils JavaScript, BERKIOS CODE et Core | **Node.js** (version LTS) |
| Facultatif | **Git** |

Redémarrez le Studio après toute modification des variables d'environnement.

## Vérifier votre installation

Dans un terminal :

```bash
where.exe flutter
flutter --version
flutter doctor -v
where.exe node
node --version
```

## En cas de problème

- **« Commande non reconnue »** : vérifiez le `PATH`, puis rouvrez le terminal. Si PowerShell ne lance pas l'outil, essayez l'invite de commandes (CMD).
- **Échec de compilation** : lisez d'abord la première erreur réelle du journal ; les erreurs suivantes en découlent souvent.
- **Chemins** : utilisez le chemin réel de votre machine, pas un chemin d'exemple copié d'un guide.

Le [guide d'installation officiel](https://graphic.berkios.online/installation.html) détaille chaque outil. Besoin d'aide pour démarrer ? [Contactez nos experts](../../formation/experts/).

## Et ensuite ?

Lancez le Studio, ouvrez **Mes projets**, choisissez un modèle, puis suivez [Démarrer avec le Studio](../../studio/demarrer/).
