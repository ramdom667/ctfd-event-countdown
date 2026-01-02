# CTFd Event Countdown

## 🎓 Cadre de Réalisation
* **Contexte académique** : Ce projet a été réalisé dans le cadre de mon cursus en **BUT Informatique** (IUT).
* **Méthodologie** : Le développement a suivi une approche **Agile Scrum**, impliquant des itérations régulières et des échanges constants avec un client pour répondre à des besoins précis.
* **Objectif** : Fournir une interface inclusive et informative pour les participants d'une compétition de cybersécurité en mettant l'accent sur l'accessibilité.

## 📝 Description
`ctfd-event-countdown` est un plugin frontend pour CTFd qui affiche un compte à rebours dynamique jusqu'au début de l'événement, puis jusqu'à sa fin. Il permet de maintenir les joueurs informés en temps réel de la progression temporelle de la compétition.

## ✨ Fonctionnalités
* **Support Multilingue (i18n)** : Intègre des traductions pour plus de **20 langues** (Français, Anglais, Japonais, Arabe, etc.), détectées automatiquement via les cookies du navigateur.
* **Synchronisation avec l'API CTFd** : Utilise les métadonnées `start_in` et `ends_in` fournies par CTFd pour garantir que le temps affiché est parfaitement synchronisé avec le serveur.
* **Affichage Intelligent** : Calcule dynamiquement le format le plus pertinent (jours, heures, minutes ou secondes) et gère l'état "terminé" de l'événement.

## 🛠️ Installation et Utilisation

1.  **Installation** : Clonez ce dépôt dans le répertoire `CTFd/plugins/` de votre installation CTFd.
2.  **Configuration des métadonnées** : Ajoutez les lignes suivantes dans votre template de base (généralement `themes/core/templates/base.html`) pour transmettre les dates au script :
    ```html
    <meta name="start_in" content="{{ ctf_starts_in() }}">
    <meta name="ends_in" content="{{ ctf_ends_in() }}">
    ```
3.  **Affichage** : Insérez la balise suivante à l'endroit exact où vous souhaitez que le compte à rebours apparaisse dans votre thème :
    ```html
    <p class="ctfd-event-countdown">&nbsp;</p>
    ```
4.  **Configuration CTFd** : Définissez les heures de début et de fin de votre événement dans le panneau **Admin -> Config** de CTFd.