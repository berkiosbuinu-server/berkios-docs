# Tester et générer pour Mobile et Web

BERKIOS Graphic Studio propose des outils d'aperçu et des moteurs de génération. Le résultat dépend du moteur choisi, des outils installés et des composants utilisés.

## Aperçu multi-appareils

Le moteur responsive documenté prend en charge des dispositions absolues, flexibles et en grille, avec des ancrages et des points de rupture configurables. L'aperçu peut représenter plusieurs formats, par exemple mobile, tablette et bureau.

Les seuils et dimensions proposés par une version sont des profils d'aperçu : ils ne remplacent pas les tests sur les appareils réels.

## Émulateur mobile et QR Code

Le panneau Émulateur peut créer une session et afficher un QR Code ou un lien à ouvrir sur un téléphone. Le projet est servi par le Studio ; après une sauvegarde, les appareils liés à la session peuvent recharger la version mise à jour.

La version documentée inclut les modes **Même Wi-Fi** et **N'importe quel réseau** selon la configuration disponible. Le mode distant peut nécessiter un tunnel HTTPS et un service externe installé ou accessible.

Les sessions de l'implémentation décrite sont conservées en mémoire du processus Studio, expirent après 12 heures et disparaissent au redémarrage. Ne traitez pas ce mécanisme comme un hébergement de production.

## Génération mobile

Les projets Flutter peuvent être préparés pour les cibles mobiles lorsque le moteur, le Bridge et les droits du compte les autorisent. Le poste de build doit être configuré avec les outils de développement correspondants : Flutter, Dart, JDK et Android SDK pour Android.

Le choix APK/AAB, le mode Debug/Profile/Release et les paramètres de build se règlent dans les commandes de déploiement proposées par la version.

## Génération Web

Le Bridge peut préparer des projets Web selon le moteur choisi. Pour les projets contenant du Python, le raccordement Pyodide est documenté, avec des limites : certains accès au système de fichiers, fonctions desktop et modules natifs doivent être remplacés ou ne sont pas pris en charge dans le navigateur.

## Choisir les plateformes

La liste des plateformes disponibles dépend de l'offre, de la configuration et du type de projet. Les droits de build sont contrôlés dans le Bridge en production. Une cible affichée ne garantit pas que toutes les dépendances du projet soient compatibles.

Avant la publication :

1. vérifiez les imports et bibliothèques ;
2. exécutez les scénarios principaux dans l'aperçu ;
3. construisez réellement chaque cible ;
4. testez sur appareil ou navigateur ;
5. vérifiez les autorisations, les fichiers et les API utilisées ;
6. conservez les journaux de build en cas d'échec.

## Aperçu mobile avec QR Code

![Émulateur mobile et QR Code](/assets/studio/10-emulateur-mobile-qr-code.webp)

*Le panneau Émulateur affiche une session, un QR Code et les instructions de connexion d'un appareil. Le QR Code et l'adresse temporaire sont masqués dans cette copie publique : ne scannez pas cette image.*

![Cibles de génération et déploiement](/assets/studio/07-deploiements-et-builds.webp)

*L'onglet Déploiements présente les cibles de génération et les options d'hébergement disponibles dans cette version.*
