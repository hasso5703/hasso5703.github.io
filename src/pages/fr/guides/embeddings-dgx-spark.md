---
layout: ../../../layouts/Guide.astro
slug: embeddings-dgx-spark
lang: fr
title: "Vecteurs de textes et d'images sur DGX Spark, à côté de votre LLM"
description: "pplx-embed v1 0.6B et Mistral Multimodal Embed 1B sur le CPU d'un DGX Spark, à côté du LLM qui sert : 1 024 jetons/s, 0,91 s par photo, une seule route."
h1: "Comment servir des embeddings sur un DGX Spark ?"
published: "2026-12-01"
updated: "2026-12-07"
checked: "2026-12-01"
checkedVersion: "v1.60.0"
installNote: "Une seule commande installe les deux lanes d'embeddings, arrêtées. Chacune télécharge son modèle à son premier Load dans le cockpit."
answer: "Installez la pile, puis chargez une lane d'embeddings dans le cockpit : <strong>pplx-embed v1 0.6B</strong> pour les textes seuls, <strong>Mistral Multimodal Embed 1B</strong> pour des textes et des images dans un même espace. Les deux tournent sur le CPU, donc le modèle du GPU continue de servir, et les deux répondent sur <code>/v1/embeddings</code>, au même port et avec la même clé que le chat."
faq:
  - q: "Un DGX Spark peut-il servir des embeddings et un LLM en même temps ?"
    a: "Oui. Les deux lanes d'embeddings tournent sur les dix cœurs A725 et ne touchent jamais au GPU : elles cohabitent avec le modèle qui sert, quel qu'il soit. En charger une n'arrête rien."
  - q: "Quelle vitesse pour les embeddings sur le CPU d'un DGX Spark ?"
    a: "Mistral Multimodal Embed 1B indexe 1 024 jetons/s et 1,2 photo/s, et une photo prend 0,91 s. pplx-embed v1 0.6B fait 736 à 741 jetons/s sur 16 textes de 512 jetons. Les deux ont été mesurés sur un ASUS Ascent GX10."
  - q: "Lequel choisir pour des documents et du code ?"
    a: "pplx-embed. La fiche du modèle de Mistral met les documents, les contenus à OCR et le code hors de son domaine : il est fait pour les photos, et pour les phrases qui les retrouvent."
  - q: "Pourquoi pas sur le GPU ?"
    a: "Le GPU est occupé par le LLM, et un nouveau contexte CUDA à côté d'un moteur qui sert peut échouer au démarrage quand la mémoire est fragmentée. Les deux ont été mesurés sur notre machine."
sources:
  - label: "docs/embed-lane.md"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/embed-lane.md"
  - label: "docs/clipstral-lane.md"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/clipstral-lane.md"
related:
  - label: "Une API compatible OpenAI sur un DGX Spark"
    href: "/fr/guides/openai-compatible-api-dgx-spark/"
  - label: "Reconnaissance et synthèse vocales sur un DGX Spark"
    href: "/fr/guides/speech-recognition-and-text-to-speech-dgx-spark/"
---

## Quel modèle d'embeddings charger ?

| Caractéristique | pplx-embed v1 0.6B | Mistral Multimodal Embed 1B |
|---|---|---|
| lit | des textes | des textes et des images, dans un même espace |
| dimensions | 1 024 | 1 024 |
| fait pour | documents, code, un index à interroger par des mots | les photos, et les phrases qui les retrouvent |
| licence | MIT | Apache-2.0 |
| mémoire au plus haut | 2,3 Gio de poids et 1,1 Gio de plus | 6,4 Gio |
| mesuré | 736 à 741 jetons/s | 1 024 jetons/s, 0,91 s par photo |
| port sur la machine | 30028 | 30030 |

## Comment demander un vecteur ?

```bash
curl http://127.0.0.1:30001/v1/embeddings -H 'Content-Type: application/json' \
  -H @<(printf 'Authorization: Bearer %s\n' "$(cat ~/.config/qwen38/api-key)") \
  -d '{"model": "pplx-embed-v1-0.6b", "input": ["a first text", "a second one"]}'
```

La réponse a la forme d'OpenAI : le SDK officiel d'OpenAI et LiteLLM marchent sans modification. Pour le modèle de Mistral, donnez son nom, `mistral-multimodal-embed-1b`, et une image comme URL `data:` en base64.

## Une indexation ralentit-elle mes requêtes ?

Sur la lane de Mistral, un texte court passe entre deux couches de ce qui est en cours de calcul : une requête prend 0,34 s au milieu d'une indexation, là où elle attendait 3,5 s la fin d'un lot.

## Prennent-elles de la mémoire au modèle qui sert ?

Rien à un modèle déjà chargé, et une part à celui qu'on charge après elles : un GB10 n'a qu'une mémoire, et une lane SGLang taille son cache KV sur ce qui est libre à son démarrage. Qwen3.8 27B a obtenu 895 242 jetons chargé seul, et 771 373 chargé pendant que les deux lanes d'embeddings tournaient. Chargez d'abord la lane texte quand son contexte compte. Elles tiennent environ 2,9 et 5,0 Gio. Chacune démarre avec 11 ou 12 Gio de mémoire disponible au moins, et refuse sinon. Celle de Mistral ne démarre pas à côté des lanes qui en laissent le moins : Flash-Next sur SGLang, Nemotron 3.5 Super VL et Kolibri-1 FP8 (Bienenelfe-1 sur Hugging Face depuis décembre 2026).

## Les vecteurs sont-ils ceux qui sont publiés ?

Oui. pplx-embed tourne sur le serveur d'Alzeo depuis la v1.61.0 : face aux vecteurs int8 de l'export ONNX du modèle sur 29 textes, ses vecteurs ont un cosinus de 0,99969 au moins, et chaque texte a le même plus proche voisin. Le modèle de Mistral est servi par le serveur d'Alzeo, parce qu'aucun moteur ne le sert : comparé au code publié, les textes sont égaux au dernier bit en float32, et les images ont un cosinus de 1,000000.

## Où sont les détails ?

Chaque chiffre, chaque limite et la façon dont tout a été mesuré : [docs/embed-lane.md](https://github.com/hasso5703/alzeo/blob/main/docs/embed-lane.md) et [docs/clipstral-lane.md](https://github.com/hasso5703/alzeo/blob/main/docs/clipstral-lane.md).
