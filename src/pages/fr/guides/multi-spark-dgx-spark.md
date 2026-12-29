---
layout: ../../../layouts/Guide.astro
slug: multi-spark-dgx-spark
lang: fr
title: "Piloter plusieurs DGX Spark avec Alzeo"
description: "Essayez la bêta Multi-Spark avec deux à huit DGX Spark. Lancez Qwen sur l’un, Mistral sur l’autre et vérifiez quelle machine a répondu à chaque requête."
h1: "Comment piloter plusieurs DGX Spark depuis un seul cockpit"
published: "2026-12-29"
updated: "2026-12-29"
rank: 2
answer: "Pour faire tourner Qwen sur un Spark et Mistral 5 Nano sur un autre, installez Alzeo sur les deux machines. Associez-les, puis ouvrez Multi-Spark dans un seul cockpit. Cet onglet bêta démarre en lecture seule. Chaque modèle utilise une seule machine."
faq:
  - q: "Puis-je essayer la bêta avec un seul Spark ?"
    a: "Oui. Multi-Spark affiche votre machine. Choisissez Enable controls pour passer d’un modèle de texte déjà installé à un autre."
  - q: "Que deviennent les requêtes en cours ?"
    a: "Par défaut, le changement attend leur fin pendant 30 minutes au maximum. Pendant les vérifications et l’attente, vous pouvez choisir Cancel change sur le Spark qui demande le changement ou sur celui qui le reçoit. L’interruption des requêtes demande une confirmation pour chaque Spark concerné."
  - q: "Comment retirer l’autorisation ?"
    a: "Choisissez Release control sur le Spark qui pilote ou Revoke control sur la machine pilotée. Une opération déjà acceptée peut se terminer. Le bouton Turn off controls conserve le routage des requêtes. Supprimer l’association y met fin."
sources:
  - label: "Configurer Multi-Spark et préparer un compte rendu"
    href: "https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/multi-spark.md"
  - label: "Association et routage des modèles"
    href: "https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/pair.md"
related:
  - label: "Connecter un client compatible OpenAI"
    href: "/fr/guides/openai-compatible-api-dgx-spark/"
  - label: "Lancer Mistral 5 Nano"
    href: "/fr/guides/mistral-5-nano-on-dgx-spark/"
---

## Préparer les machines

L’onglet **Multi-Spark** fait partie d’Alzeo depuis la v1.75.0. [Installez la même version stable](https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/multi-spark.md#install-or-update-alzeo) partout. Avant la mise à jour, suspendez les envois des clients et des autres Spark. Attendez la fin des tâches en cours. La mise à jour peut redémarrer le proxy. Sur chaque Spark, ouvrez **Lanes** pour installer le modèle de texte voulu et terminer les mises à jour en attente.

Choisissez le Spark qui pilotera les autres. Pour deux machines, associez-lui le second Spark. Pour quatre, associez-lui les trois autres. Pour huit, associez-lui les sept autres. Le cockpit affiche uniquement les machines qui lui sont directement associées.

Vous pouvez associer les Spark sur votre réseau existant si les machines communiquent déjà entre elles. Pour relier les ports QSFP avec [NVIDIA Sync 0.162.0-9](https://docs.nvidia.com/sync/latest/release-notes.html), son [assistant](https://docs.nvidia.com/sync/latest/cluster-assistant.html) accepte un câble entre deux Spark, un anneau de trois ou quatre ou un commutateur pour deux à huit machines. Les anciennes versions de Sync proposent moins de configurations. Vérifiez que le Spark pilote peut joindre chaque machine, y compris à l’autre bout d’un anneau.

## Associer les Spark puis autoriser le pilotage

1. Donnez un nom différent à chaque Spark. Vérifiez [les prérequis réseau](https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/pair.md#before-you-start) et assurez-vous que la connexion SSH du premier Spark à chacun des autres fonctionne sans saisie au clavier. Sur votre réseau de confiance, autorisez le port TCP 30002 dans les deux sens.
2. Sur le premier Spark, choisissez **Multi-Spark → Pair a Spark**. Entrez l’adresse IPv4 du Spark à associer. Cliquez sur **Copy command** et exécutez la commande dans un terminal du premier Spark. Les deux machines peuvent maintenant se transmettre des requêtes.
3. Choisissez **Enable controls** dans les deux cockpits. Sur le premier, cliquez sur **Request control** dans la carte de l’autre machine.
4. Comparez les huit caractères affichés dans les deux cockpits. S’ils correspondent et que vous faites confiance à toutes les personnes ayant accès au premier cockpit, cliquez sur **Allow control** sur la machine à piloter. Répétez les étapes 2 à 4 pour chaque machine à piloter.

Chaque demande expire au bout de cinq minutes. Cliquez sur **Decline** pour une demande inattendue. Si la machine est indisponible, vérifiez sa version et ses réglages de pilotage avant de choisir **Retry request** ou **Withdraw request**.

L’autorisation fonctionne dans un seul sens. Elle expire au bout de quatre heures, après 256 changements ou dès le redémarrage de l’un des deux cockpits, selon ce qui arrive en premier.

## Vérifier quelle machine a répondu

Sélectionnez Qwen sur la première carte et Mistral 5 Nano sur la seconde. Cliquez sur **Review changes**, vérifiez les noms des modèles et le nombre de requêtes en cours, puis confirmez. Quand chaque carte affiche **Ready**, vérifiez **Now** sur les deux machines.

Dans votre client, utilisez le proxy du premier Spark et les deux identifiants distincts renvoyés par `GET /v1/models`. Envoyez une question courte à chaque modèle. Vérifiez ensuite **Traffic** sur les deux Spark. Une faute dans l’identifiant peut faire répondre le modèle local.

**Si seuls les autres Spark ont chargé un modèle**, le premier renvoie une erreur HTTP 503 pour `GET /v1/models`. Récupérez alors chaque identifiant sur le Spark qui exécute le modèle. Vous pouvez toujours envoyer vos questions via le premier Spark en précisant cet identifiant.

## Participer à la bêta

Nous avons testé avec des machines simulées et un seul GB10 physique. Si vous avez plusieurs Spark, [racontez-nous votre essai](https://github.com/hasso5703/alzeo/discussions/45). Indiquez la version d’Alzeo, le nombre de machines et le type de liaison. Précisez ce que vous avez essayé, le résultat attendu et ce que vous avez observé. Pour joindre un compte rendu, cliquez sur **Preview trial report** et relisez-le avant de choisir **Download JSON**. Alzeo ne transmet rien automatiquement.
