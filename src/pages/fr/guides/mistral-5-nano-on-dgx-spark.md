---
layout: ../../../layouts/Guide.astro
lang: fr
slug: mistral-5-nano-on-dgx-spark
title: "Mistral 5 Nano sur DGX Spark avec Codex CLI | Alzeo"
description: "Chargez Nano sur un Spark de 128 Go, choisissez la fenêtre de contexte et vérifiez les limites du proxy local pour le texte et les outils de Codex CLI."
h1: "Mistral 5 Nano sur DGX Spark avec Codex CLI"
published: "2026-12-29"
checked: "2026-12-29"
checkedVersion: "v1.73.11"
answer: "Sur un DGX Spark de 128 Go, ouvrez <strong>Lanes</strong> dans le cockpit d’Alzeo et chargez <strong>Mistral 5 Nano</strong>. Pour les sessions texte de Codex CLI, utilisez la route <code>/v1/responses</code> du proxy local avec <code>mistral-5-nano</code>. Envoyez l’historique complet à chaque requête et réglez <code>store</code> sur <code>false</code>."
faq:
  - q: "Nano fonctionne-t-il sur un DGX Spark de 64 Go ?"
    a: "Non. Cette lane, un modèle prêt à servir, demande 128 Go de mémoire unifiée."
  - q: "Le correctif pour Codex CLI modifie-t-il le modèle ?"
    a: "Non. Alzeo v1.73.11 adapte les noms des connecteurs dans le proxy. Le moteur et les poids du modèle restent inchangés."
  - q: "Nano accepte-t-il les images ?"
    a: "Oui. Nano accepte du texte et des images et génère du texte. Le correctif pour Codex CLI couvre les requêtes texte autonomes. Les contenus multimédias mixtes et les historiques d’outils incomplets peuvent toujours échouer."
sources:
  - label: "Installation et limites de Nano"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-lane.md"
  - label: "Noms des connecteurs dans la v1.73.11"
    href: "https://github.com/hasso5703/alzeo/releases/tag/v1.73.11"
  - label: "Mesures de vitesse"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-evidence.md"
related:
  - label: "Mesures de Nano"
    href: "/fr/models/mistral-5-nano/"
  - label: "Clients compatibles avec OpenAI"
    href: "/fr/guides/openai-compatible-api-dgx-spark/"
  - label: "Tous les guides"
    href: "/fr/guides/"
---

## Préparer le premier chargement

Prévoyez **99 Go d’espace libre** pour la première compilation, dont **32 Gio sur le disque de Docker**. L’image du moteur et le checkpoint occupent environ 79 Go avant les caches. Si les deux disques sont distincts, vérifiez l’espace sur chacun.

Dans **Lanes**, choisissez **Mistral 5 Nano** et vérifiez quels services vont s’arrêter. Ni OvisOCR3 ni Clipstral ne peuvent tourner en même temps que Nano. Attendez la fin des requêtes en cours. Laissez **Make Nano the model that starts at boot** décoché pour conserver votre modèle actuel au démarrage.

La fenêtre **1M** autorise jusqu’à 1 048 576 jetons par requête, instructions, historique, images, résultats des outils et réponse compris. Jusqu’à 32 requêtes se partagent le cache disponible. Le profil par défaut **Maximum** fixe la cible de mémoire la plus élevée pour Nano. La capacité du cache dépend de la mémoire libre au démarrage. **Compact** laisse plus de place aux autres applications.

Avec **1M** et **Maximum**, Nano a conservé 99,83 % de sa capacité de cache lors d’un [essai avec la voix et les embeddings de texte sur le CPU](https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-evidence.md#using-cpu-services-while-nano-reads-a-long-prompt). Cet essai ne mesure pas l’effet sur la latence. Les services qui peuvent démarrer dépendent aussi du modèle choisi au démarrage. Qwen4 35B-A3B NVFP4 bloque les embeddings de texte et DeepSeek V4.1 Flash 1214 bloque les deux services.

## Envoyer une session texte par le proxy

Utilisez [l’adresse et la clé de l’API locale](/fr/guides/openai-compatible-api-dgx-spark/). Sur le Spark, la route est `POST http://127.0.0.1:30001/v1/responses`. Incluez `"model": "mistral-5-nano"` et `"store": false` dans la requête.

Incluez chaque appel d’outil et son résultat dans l’historique. Faites correspondre l’identifiant d’appel et le type d’outil. Un résultat manquant ou une référence à une réponse précédente peut encore entraîner une erreur HTTP 400. Le proxy peut réunir les fragments de texte, mais il laisse les contenus multimédias mixtes et les citations en l’état.

## Que deviennent les noms de connecteurs longs ?

Nano reçoit le nom d’un outil de connecteur sous la forme `namespace__name`. Les deux tirets bas comptent dans la limite de 64 caractères. Un espace de noms de 30 caractères en laisse 32 pour le nom de l’outil.

Pour les requêtes texte autonomes, Alzeo v1.73.11 raccourcit les noms qui dépassent la limite combinée avant l’envoi à Nano et restitue les noms d’origine dans les réponses. La correspondance vaut pour une seule requête. Le correctif ne couvre ni les requêtes en arrière-plan, ni la récupération des réponses enregistrées, ni les noms invalides ou les noms isolés de plus de 64 caractères.

Quand le proxy adapte un flux, le texte arrive normalement jusqu’au premier appel d’outil. Le proxy attend que Nano confirme les appels dans la réponse terminée avant de les transmettre. Une réponse incomplète ou en échec ne contient alors aucun appel. Si la connexion se coupe pendant la transmission, vérifiez ce que les outils ont déjà fait avant de réessayer.

## Quelle vitesse a été mesurée ?

Le 2026-12-21, [l’essai de la v1.70.0](/fr/models/mistral-5-nano/) a donné **60,68 tok/s** sur un flux avec Alzeo GB10 Engine et **29,49 tok/s** avec le moteur de préversion de Mistral. Chaque chiffre est la médiane de trois moyennes sur six tâches à température 1, avec une horloge GPU plafonnée à 2 000 MHz. L’essai mesure la vitesse de génération. Une session Codex prend aussi du temps pour lire les prompts et exécuter les outils.
