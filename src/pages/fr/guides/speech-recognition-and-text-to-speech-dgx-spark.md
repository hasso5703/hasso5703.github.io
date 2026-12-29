---
layout: ../../../layouts/Guide.astro
slug: speech-recognition-and-text-to-speech-dgx-spark
lang: fr
title: "Reconnaissance et synthèse vocales sur DGX Spark, sur le CPU"
description: "Sur le CPU d’un DGX Spark, Qwen3-ASR reconnaît 30 langues et Kokoro en parle sept. Le service Speech expose des routes audio compatibles OpenAI."
h1: "Reconnaissance et synthèse vocales sur un DGX Spark"
published: "2026-10-26"
updated: "2026-12-29"
installNote: "Une seule commande installe la voix avec le reste, arrêtée. Démarrez-la avec la commande ci-dessous quand vous en avez besoin."
answer: "Installez la pile, puis lancez <code>sudo systemctl start qwen38-speech.service</code> : Qwen3-ASR reconnaît la parole dans 30 langues et Kokoro-82M parle avec 41 voix dans sept langues, derrière des routes audio compatibles OpenAI. Le service Speech tourne sur le CPU et peut rester actif avec Nano. Il ne peut pas démarrer si DeepSeek V4.1 Flash 1214 est actif ou sélectionné pour le démarrage."
faq:
  - q: "Un DGX Spark peut-il transcrire la parole en local ?"
    a: "Oui. Qwen3-ASR reconnaît la parole dans 30 langues sur le CPU de la machine, derrière une route audio compatible OpenAI, et répond au SDK officiel d'OpenAI sans modification."
  - q: "La voix ralentit-elle le modèle qui sert ?"
    a: "Lors de l’essai sur Flash, aucun ralentissement n’a été mesuré. Elle utilise cinq petits cœurs du CPU pour chaque moteur et aucune mémoire GPU. Avec les deux moteurs vocaux occupés, le décodage de la lane flash n'a pas bougé (47,5 tok/s)."
  - q: "Quels fichiers audio lit-elle ?"
    a: "Tout audio que lit ffmpeg, comme le m4a d'un téléphone ou le webm d'un navigateur. Les longs enregistrements sont coupés en morceaux de 30 s à leurs moments de silence."
  - q: "La voix fait-elle partie de l'installation en une seule commande ?"
    a: "Oui, depuis la v1.58.0 : elle est installée arrêtée, et --no-speech la laisse de côté. Démarrez-la avec sudo systemctl start qwen38-speech.service, ou avec la machine par SPEECH_BOOT=1 ./lanes/install-speech.sh."
sources:
  - label: "README.md, reconnaissance et synthèse vocales"
    href: "https://github.com/hasso5703/alzeo/blob/main/README.md#speech-qwen3-asr-and-kokoro-on-the-cpu-beside-any-lane"
  - label: "docs/speech-lane.md"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/speech-lane.md"
related:
  - label: "Une API compatible OpenAI sur un DGX Spark"
    href: "/fr/guides/openai-compatible-api-dgx-spark/"
---

## Comment installer la voix sur mon Spark ?

```bash
sudo systemctl start qwen38-speech.service    # it is installed stopped: 2.5 GB of host memory once running
SPEECH_BOOT=1 ./lanes/install-speech.sh             # or start it now, and with the box
```

Depuis la v1.58.0, la commande unique l'installe, arrêtée (`--no-speech` la laisse de côté). Ce sont deux moteurs derrière des routes audio compatibles OpenAI sur `127.0.0.1:30024`, sur la machine.

## Que reconnaît-elle, et que dit-elle ?

- **Qwen3-ASR** reconnaît la parole dans 30 langues.
- **Kokoro-82M** parle avec 41 voix dans sept langues.

Les deux répondent au SDK officiel d'OpenAI sans modification.

## Prend-elle de la mémoire aux modèles ?

Un peu. Elle tourne sur le CPU seul, cinq petits cœurs pour chaque moteur, et n'alloue aucune mémoire GPU. Mais sur un GB10, le CPU et le GPU partagent une seule mémoire : quand elle tourne, la lane occupe 2,5 Go au repos et 2,7 Go en travail avec le modèle de reconnaissance 0.6B (4,2 Go avec le 1.7B), une mémoire que veulent aussi les longs prompts d'une lane flash. C'est pourquoi elle n'est pas lancée au démarrage de la machine, sauf avec `SPEECH_BOOT=1`. Avec les deux moteurs vocaux occupés, le décodage de la lane flash n'a pas bougé (47,5 tok/s).

## Quels enregistrements puis-je envoyer ?

Tout audio que lit ffmpeg, dont le m4a d'un téléphone ou le webm d'un navigateur. Les longs enregistrements sont coupés en morceaux de 30 s à leurs moments de silence.

## Où sont les détails ?

Les langues, chaque chiffre et les limites sont dans [docs/speech-lane.md](https://github.com/hasso5703/alzeo/blob/main/docs/speech-lane.md).
