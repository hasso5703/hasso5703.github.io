---
layout: ../../../layouts/Guide.astro
slug: multi-spark-dgx-spark
lang: fr
title: "Piloter plusieurs DGX Spark avec Alzeo"
description: "Essayez la bêta Multi-Spark avec deux à huit DGX Spark. Lancez Qwen sur l’un, Mistral sur l’autre et vérifiez quelle machine a répondu à chaque requête."
h1: "Comment piloter plusieurs DGX Spark depuis un seul cockpit"
published: "2026-12-29"
updated: "2026-12-30"
rank: 2
answer: "Pour faire tourner Qwen sur un Spark et Mistral 5 Nano sur un autre, installez Alzeo sur les deux machines. Associez-les, puis ouvrez Multi-Spark dans un seul cockpit. Cet onglet bêta démarre en lecture seule. Chaque modèle utilise une seule machine."
faq:
  - q: "Puis-je essayer la bêta avec un seul Spark ?"
    a: "Oui. Multi-Spark affiche votre machine. Choisissez Enable controls pour passer d’un modèle de texte déjà installé à un autre."
  - q: "Que deviennent les requêtes en cours ?"
    a: "Par défaut, le changement attend leur fin pendant 30 minutes au maximum. Pendant les vérifications et l’attente, vous pouvez choisir Cancel change sur le Spark qui demande le changement ou sur celui qui le reçoit. L’interruption des requêtes demande une confirmation pour chaque Spark concerné."
  - q: "Comment retirer l’autorisation ?"
    a: "Choisissez Release control sur le Spark qui pilote ou Revoke control sur la machine pilotée. Une opération déjà acceptée peut se terminer. Le bouton Turn off controls conserve le routage des requêtes. Supprimer l’association y met fin."
  - q: "Faut-il un switch pour huit Spark ?"
    a: "Alzeo a besoin d’une liaison dans les deux sens entre le pilote et chacun des sept autres Spark. Un réseau local de confiance ou un tailnet peut suffire. Pour configurer automatiquement huit Spark en QSFP, NVIDIA Sync exige un switch."
sources:
  - label: "Configurer Multi-Spark et préparer un compte rendu"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/multi-spark.md"
  - label: "Association et routage des modèles"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/pair.md"
related:
  - label: "Connecter un client compatible OpenAI"
    href: "/fr/guides/openai-compatible-api-dgx-spark/"
  - label: "Lancer Mistral 5 Nano"
    href: "/fr/guides/mistral-5-nano-on-dgx-spark/"
---

## Préparer les machines

L’onglet **Multi-Spark** fait partie d’Alzeo depuis la v1.75.0. [Installez la même version stable](https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/multi-spark.md#install-or-update-alzeo) partout. Avant la mise à jour, suspendez les envois des clients et des autres Spark. Attendez la fin des tâches en cours. La mise à jour peut redémarrer le proxy. Sur chaque Spark, ouvrez **Lanes** pour installer le modèle de texte voulu et terminer les mises à jour en attente.

Choisissez un Spark pilote. Pour huit Spark, associez le pilote à chacune des sept autres machines dans Alzeo. Chaque cockpit affiche ses propres associations.

### Huit Spark avec ou sans switch

Vous pouvez garder votre câblage si le Spark pilote et chacun des autres Spark peuvent se joindre dans les deux sens sur le port TCP 30002. Si vous associez seulement les voisins d’un anneau, les machines plus éloignées n’apparaîtront pas dans le cockpit pilote.

- **Avec switch.** [NVIDIA recommande un switch pour huit Spark](https://developer.nvidia.com/blog/running-frontier-class-ai-models-across-8-nvidia-dgx-spark-nodes). L’[assistant NVIDIA Sync](https://docs.nvidia.com/sync/latest/cluster-assistant.html) en exige un pour la configuration automatique en QSFP de cinq à huit Spark.
- **Sans switch.** [OpenZeka a testé un anneau de huit Spark](https://whitepapers.openzeka.com/papers/dgx-spark-8node-switchless-ring-tensor-parallel/) configuré manuellement pour l’inférence distribuée. Les câbles QSFP relient chaque Spark à deux voisins. Vous pouvez conserver cet anneau et associer les sept autres Spark en utilisant les adresses de votre réseau local de confiance ou de votre tailnet.

Pour les petits groupes, [NVIDIA Sync](https://docs.nvidia.com/sync/latest/cluster-assistant.html) propose une liaison directe entre deux Spark et un anneau pour trois ou quatre. Alzeo ne configure pas le réseau QSFP. Chaque modèle lancé depuis Multi-Spark tourne sur une seule machine.

## Associer les Spark puis autoriser le pilotage

1. Donnez un nom différent à chaque Spark. Vérifiez [les prérequis réseau](https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/pair.md#before-you-start) et assurez-vous que la connexion SSH du premier Spark à chacun des autres fonctionne sans saisie au clavier. Sur votre réseau de confiance, autorisez le port TCP 30002 dans les deux sens.
2. Sur le Spark pilote, choisissez **Multi-Spark → Pair a Spark**. Entrez l’adresse IPv4 du Spark à associer. Cliquez sur **Copy command** et exécutez la commande dans un terminal du premier Spark. Les deux machines peuvent maintenant se transmettre des requêtes.
3. Choisissez **Enable controls** dans les deux cockpits. Sur le Spark pilote, cliquez sur **Request control** dans la carte de l’autre machine.
4. Comparez les huit caractères affichés dans les deux cockpits. S’ils correspondent et que vous faites confiance à toutes les personnes ayant accès au cockpit pilote, cliquez sur **Allow control** sur la machine à piloter. Répétez les étapes 2 à 4 pour chaque machine à piloter.

Chaque demande de pilotage expire au bout de cinq minutes. Cliquez sur **Decline** pour une demande inattendue. Si la machine est indisponible, vérifiez sa version et ses réglages de pilotage avant de choisir **Retry request** ou **Withdraw request**.

Une fois l’autorisation accordée, toute personne connectée au cockpit pilote peut demander un changement sur le Spark associé, y compris l’interruption de requêtes. L’autorisation fonctionne dans un seul sens. Elle expire au bout de quatre heures, après 256 changements ou dès le redémarrage de l’un des deux cockpits, selon ce qui arrive en premier.

## Vérifier quelle machine a répondu

Commencez sur des machines au repos. Pour enregistrer les étapes, choisissez **Start new timeline** et laissez l’onglet visible. Sélectionnez Qwen sur la carte du Spark pilote et Mistral 5 Nano sur celle d’un autre Spark. Cliquez sur **Review changes**, vérifiez les modèles et les requêtes en cours, puis appliquez le changement. Quand chaque carte affiche **Ready**, vérifiez **Now** sur les deux machines.

Les clients peuvent afficher des erreurs pendant la transition. Si l’ancien modèle s’est arrêté et que le nouveau ne démarre pas, ouvrez **Lanes** sur le Spark concerné pour relancer un modèle.

Dans votre client, utilisez le proxy du Spark pilote et les deux identifiants distincts renvoyés par `GET /v1/models`. Envoyez une question courte à chaque modèle. Vérifiez ensuite **Traffic** sur les deux Spark. Une faute dans l’identifiant peut faire répondre le modèle local.

**Si seuls les autres Spark ont chargé un modèle**, le Spark pilote renvoie une erreur HTTP 503 pour `GET /v1/models`. Récupérez alors chaque identifiant sur le Spark qui exécute le modèle. Vous pouvez toujours envoyer vos questions via le Spark pilote en précisant cet identifiant.

## Participer à la bêta

Nous avons testé la bêta avec un seul GB10 physique et des pairs simulés. Si vous avez plusieurs Spark, [racontez votre essai](https://github.com/hasso5703/alzeo/discussions/45). Indiquez la version d’Alzeo, le nombre de machines, leur connexion, les étapes suivies et la différence entre le résultat attendu et le résultat obtenu. N’incluez aucune donnée privée dans les commentaires publics.

Pour joindre un rapport, choisissez **Preview trial report**, relisez-le, puis cliquez sur **Download JSON**. En cas de problème de connexion ou de liste de modèles, choisissez **Check setup** puis **Download TXT**. Alzeo n’envoie rien automatiquement.
