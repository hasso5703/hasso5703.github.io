---
layout: ../../../layouts/Guide.astro
slug: openai-compatible-api-dgx-spark
lang: fr
title: "Une API compatible OpenAI sur DGX Spark : Open WebUI, Cursor, SDK"
description: "Reliez Open WebUI, Cursor, Continue, Zed ou le SDK OpenAI à votre DGX Spark avec une adresse sur le port 30001 et une clé API."
h1: "Une API compatible OpenAI sur un DGX Spark"
published: "2026-10-26"
updated: "2026-12-29"
answer: "Configurez le client avec l’adresse <code>http://&lt;your-spark&gt;:30001/v1</code> et la clé API de la machine. Consultez <code>GET /v1/models</code> pour connaître le nom du modèle actif."
faq:
  - q: "Quelle URL de base donner à Open WebUI pour un DGX Spark ?"
    a: "OPENAI_API_BASE_URL=http://&lt;your-spark&gt;:30001/v1, avec la clé API de la machine. La découverte des modèles par GET /v1/models répond à travers le proxy."
  - q: "Quel nom de modèle mon client doit-il envoyer ?"
    a: "Utilisez le nom du modèle actif, par exemple qwen3.8-27b pour la 27B. Sur une machine seule, un autre nom ne charge pas un autre modèle."
  - q: "La machine parle-t-elle aussi l'API Anthropic ?"
    a: "Oui. Le même port sert la route Anthropic, /v1/messages, qu'utilise Claude Code."
  - q: "Ai-je besoin d'une clé API ?"
    a: "Oui. Le proxy vérifie la clé avant de lire le corps d'une requête, et une requête sans clé reçoit une réponse 401. Les routes de santé et de métriques restent ouvertes."
  - q: "Puis-je joindre le moteur directement sur le port 30000 ?"
    a: "Seulement depuis la machine elle-même : depuis la v1.17, le moteur écoute sur 127.0.0.1. Les clients se connectent au proxy sur 30001, qui ajoute des keepalives et refuse ce qui ferait tomber le moteur."
sources:
  - label: "Routage des noms de modèles"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/servers/keepalive-proxy.py#L6288-L6321"
  - label: "docs/clients.md, clients standard compatibles OpenAI"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/clients.md"
related:
  - label: "Mistral 5 Nano avec Codex CLI"
    href: "/fr/guides/mistral-5-nano-on-dgx-spark/"
  - label: "Claude Code avec un modèle local sur un DGX Spark"
    href: "/fr/guides/claude-code-local-model-dgx-spark/"
  - label: "opencode avec un modèle local sur un DGX Spark"
    href: "/fr/guides/opencode-local-model-dgx-spark/"
---

## Quelles sont l'URL de base et la clé ?

```bash
base_url = http://<your-spark>:30001/v1
api_key  = the API key the installer created on the box
```

Le proxy du port 30001 expose les routes OpenAI `/v1/chat/completions`, `/v1/completions` et `/v1/models`, ainsi que la route Anthropic `/v1/messages`. Codex CLI utilise la route OpenAI `/v1/responses` avec Nano.

Pour [Codex CLI sur Nano](/fr/guides/mistral-5-nano-on-dgx-spark/), envoyez l’historique texte complet avec `"store": false`. Le nom `mistral-5-nano` est recommandé. Sur une machine seule qui sert Nano, le proxy peut remplacer un autre nom par celui du modèle actif avant d’adapter la requête. Si deux machines sont appairées, le nom peut diriger la requête vers l’autre machine.

## Comment connecter Open WebUI ?

Réglez `OPENAI_API_BASE_URL=http://<your-spark>:30001/v1` et la clé comme ci-dessus. La découverte des modèles par `GET /v1/models` répond à travers le proxy : la lane qui sert apparaît donc comme un modèle.

## Comment connecter Cursor, Continue ou Zed ?

Utilisez leur fournisseur OpenAI avec la même URL de base et la même clé. Pour les requêtes avec des images, le proxy compte les jetons de chaque image à partir de l'en-tête de l'image elle-même et de la géométrie de l'encodeur de vision.

## Et le SDK OpenAI ?

```python
from openai import OpenAI

client = OpenAI(base_url="http://<your-spark>:30001/v1", api_key="<key>")
reply = client.chat.completions.create(
    model="qwen3.8-27b",
    messages=[{"role": "user", "content": "Hello from my Spark"}],
)
print(reply.choices[0].message.content)
```

Dans cet exemple, remplacez `qwen3.8-27b` par le nom renvoyé par `GET /v1/models`.

## Pourquoi le proxy et pas le moteur ?

Le proxy maintient la connexion pendant que le modèle lit une longue consigne. Il peut interrompre une génération quand le client se déconnecte et refuser une requête qui dépasse les limites configurées. L’accès direct au moteur est local au Spark et ignore ces contrôles.

## Que signifie `reasoning_loop` ?

Alzeo a interrompu une requête parce que Mistral 5 Nano répétait son raisonnement. Le modèle reste chargé. Vérifiez ce qui a déjà été fait, en particulier les écritures de fichiers et les appels d’outils. Envoyez ensuite un seul message dans la même session.

> Reprends au dernier résultat vérifié. Essaie une autre approche et évite de refaire les actions terminées.

Depuis la v1.74.0, ce [contrôle](https://github.com/hasso5703/alzeo/blob/v1.74.0/docs/clients.md#when-a-client-reports-a-reasoning-loop) est actif par défaut pour les flux Nano compatibles sur `/v1/chat/completions` et `/v1/messages`. Il nécessite un canal de raisonnement distinct. L’analyse cesse dès le début de la réponse visible ou d’un appel d’outil. Les répétitions courtes et les reformulations peuvent passer inaperçues. Le proxy ne relance jamais la requête. Les sessions Codex CLI sur `/v1/responses` restent hors du périmètre.

## Quels clients sont mesurés, et lesquels sont configurés ?

Claude Code et opencode sont mesurés sur la machine de référence. Open WebUI, Cursor, Continue et Zed sont configurés avec les champs OpenAI standard de leurs éditeurs, et ne sont pas mesurés ici. Si l'un d'eux contredit cette page, c'est un ticket box-report avec le corps exact de la requête du client qui la fera évoluer.
