---
layout: ../../../layouts/Guide.astro
slug: alzeo-live-dgx-spark
lang: fr
title: "Parler à OpenCode sur un DGX Spark avec Alzeo Live"
description: "Parlez à OpenCode, interrompez une réponse ou modifiez une consigne en cours de tâche. Alzeo Live (bêta) traite la voix et fait tourner Mistral 5 Nano sur votre Spark."
h1: "Alzeo Live sur un DGX Spark"
published: "2026-12-31"
checkedVersion: "v1.78.0"
checked: "2026-12-31"
installNote: "Installez Alzeo sur le Spark, puis ouvrez Alzeo Live pour vérifier les composants nécessaires avant leur installation."
answer: "Ouvrez Alzeo Live sous Agent, vérifiez le micro et appuyez sur Démarrer. Live est une fonction bêta d’Alzeo v1.78.0."
faq:
  - q: "Où Alzeo Live traite-t-il ma voix ?"
    a: "Sur le Spark. Live ne conserve pas les enregistrements du micro. Toute personne ayant accès au cockpit peut lire l’historique écrit."
  - q: "Dans quelles langues puis-je parler ?"
    a: "En anglais et en français. L’espagnol, l’italien, le portugais du Brésil et l’hindi sont expérimentaux."
sources:
  - label: "docs/alzeo-live.md, Alzeo Live (bêta)"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/docs/alzeo-live.md"
  - label: "Se connecter depuis un autre ordinateur"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/docs/alzeo-live.md#connecting-from-another-computer"
related:
  - label: "OpenCode avec un modèle local sur un DGX Spark"
    href: "/fr/guides/opencode-local-model-dgx-spark/"
  - label: "Mistral 5 Nano sur un DGX Spark"
    href: "/fr/guides/mistral-5-nano-on-dgx-spark/"
---

## Essayez de confier une tâche à la voix

1. Dans le cockpit, ouvrez **Alzeo Live** juste après **Agent**. Si un guide de connexion apparaît, suivez d’abord les instructions de la section suivante. Dans **Réglages audio**, sélectionnez **Tester le micro**. Choisissez une langue et écoutez un extrait de la voix.
2. Laissez **Projet sur ce Spark** vide pour travailler dans `~/Alzeo Live`. Pour un projet, choisissez un dossier de confiance qui vous appartient dans votre répertoire personnel sur le Spark. OpenCode peut y utiliser des outils, dont un terminal.
3. Sélectionnez **Démarrer**. Vérifiez les téléchargements et les changements de modèle proposés. Si Live vous le propose, choisissez **Installer et démarrer** pour ajouter des composants ou **Basculer et démarrer** pour changer de modèle. Après un démarrage long, sélectionnez **Reprendre** si Live vous le demande. Autorisez le micro et attendez que **Micro ouvert** s’affiche.

Essayez de dire « Écris le mot violet dans un nouveau fichier appelé colour.txt. » Demandez « Quel mot t’ai-je demandé ? » et comparez la réponse au contenu du fichier. Vérifiez la transcription, surtout les noms, les nombres et les chemins.

## Que faire si mon Spark n’a pas de micro ?

Utilisez le micro de l’ordinateur sur lequel vous ouvrez le navigateur. En HTTPS ou sur localhost, le navigateur peut demander accès au micro. Sur une adresse réseau en HTTP, Live affiche un guide de connexion. Vérifiez le compte SSH, l’adresse et les ports proposés. Copiez la commande dans un terminal sur cet ordinateur. Laissez-le ouvert et suivez le lien localhost affiché dans Live. Reconnectez-vous si nécessaire. Appuyez sur **Ctrl+C** dans le terminal quand vous avez terminé.

## Qu’est-ce qui tourne sur le Spark ?

Live utilise Mistral 5 Nano avec le moteur GB10 d’Alzeo, MTP3 et le profil 256K Compact. Il vérifie la mémoire et l’espace disque avant l’installation. Si vous acceptez un changement de modèle, Live attend la fin des requêtes en cours. Si Live a changé votre configuration, vérifiez les modifications et sélectionnez **Restaurer** une fois la session et les tâches terminées. Si la restauration est indisponible, consultez **Lanes**.

Si vous avez installé Alzeo avec `--no-opencode`, Live vous demande votre accord avant d’installer sa propre copie d’OpenCode 2. L’onglet **Agent** reste désactivé.

## Puis-je parler pendant qu’OpenCode travaille ?

Oui. Prenez la parole pour interrompre la réponse parlée. Demandez où en est le travail, modifiez la consigne ou demandez à l’agent de travailler en silence. Une correction ne peut pas annuler une action déjà exécutée.

Quand OpenCode demande une autorisation, sélectionnez **Autoriser une fois** ou **Refuser** à l’écran. Dire « oui » ne donne aucune autorisation. Un outil autorisé peut modifier des fichiers ou contacter des services externes.

Sélectionnez **Terminer** pour fermer le micro. Si une tâche est en cours, vous pouvez aussi l’arrêter. Vous pouvez relire vos échanges dans **Historique local**. Pour en supprimer un, attendez que la conversation et les tâches en cours soient terminées.
