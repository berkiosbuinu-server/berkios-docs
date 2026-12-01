# Installation de BERKIOS Graphic Studio

Ce guide décrit l'installation de la distribution Windows **BERKIOS GRAPHIC STUDIO 2026** et les outils nécessaires pour compiler le projet depuis les sources.

## Utiliser l'installateur Windows

La distribution Desktop officielle décrite par le projet utilise Tauri 2. Elle s'exécute dans une fenêtre native avec WebView2 ; Electron et electron-builder ne font pas partie de la chaîne Desktop actuelle.

Téléchargez l'installateur depuis le canal de distribution officiel communiqué par BERKIOS. Vérifiez toujours que le fichier provient de ce canal et que sa version correspond à celle annoncée.

## Prérequis pour construire depuis les sources

L'archive 0.7.336 documente les prérequis Windows suivants :

| Outil | Prérequis documenté |
|---|---|
| Système | Windows 10 ou Windows 11, x64 |
| Node.js | 22.18 ou supérieur |
| Rust | Version stable, installée avec rustup |
| Visual Studio Build Tools | 2022 avec les outils C++ pour Desktop |
| WebView2 | Runtime installé ; présent sur la plupart des installations Windows 10/11 |

La compilation de l'installateur doit être réalisée sur une machine Windows équipée de cette chaîne.

## Installation des dépendances

Depuis la racine du dépôt extrait, ouvrez PowerShell et lancez :

```powershell
.\install-desktop-tauri.bat
```

Le script prépare les dépendances nécessaires à la coque Desktop.

## Démarrer le Studio

```powershell
.\start-desktop-tauri.bat
```

Utilisez le script de démarrage Tauri prévu par cette version. Les anciens scripts historiques de build, d'installation ou de démarrage délèguent désormais aux scripts Tauri.

## Construire l'installateur

```powershell
.\build-desktop-tauri.bat
```

Pour demander un bundle avec le runtime WebView2 hors ligne :

```powershell
.\build-desktop-tauri.bat offline
```

Le bundle NSIS est produit sous :

```text
desktop-tauri/src-tauri/target/release/bundle/nsis/
```

## Dépannage de l'installation

**Rust est introuvable.** Installez rustup, sélectionnez la chaîne stable puis ouvrez un nouveau terminal.

**WebView2 est absent.** Installez le runtime Evergreen ou construisez le bundle avec l'option `offline` documentée.

**Le Bridge ne démarre pas ou ne répond pas.** Consultez `bridge.log` dans le dossier de journaux Tauri. Vérifiez aussi que les composants de l'archive n'ont pas été supprimés par l'antivirus.

**La compilation échoue.** Vérifiez les versions de Node.js, Rust et Visual Studio Build Tools, puis relancez l'installation des dépendances.

> La compilation d'un installateur depuis les sources et l'installation d'un installateur déjà construit sont deux opérations différentes. Les outils de développement ci-dessus ne sont pas tous nécessaires à l'utilisateur final.

## Écrans du compte et du premier lancement

![Connexion au compte BERKIOS](/assets/studio/01-connexion-compte.webp)

*Écran de connexion du compte BERKIOS. Les données personnelles sont masquées.*

![Accueil après connexion](/assets/studio/03-accueil-studio.webp)

*Après connexion, l'accueil permet de choisir un mode de programmation ou de reprendre un projet.*
