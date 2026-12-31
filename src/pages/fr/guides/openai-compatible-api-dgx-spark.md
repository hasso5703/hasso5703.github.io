---
layout: ../../../layouts/Guide.astro
slug: openai-compatible-api-dgx-spark
lang: fr
title: "Une API compatible OpenAI sur DGX Spark : Open WebUI, Cursor, SDK"
description: "Reliez Open WebUI, Cursor, Continue, Zed ou le SDK OpenAI à votre DGX Spark avec une adresse sur le port 30001 et une clé API."
h1: "Une API compatible OpenAI sur un DGX Spark"
published: "2026-10-26"
updated: "2026-12-31"
answer: "Configurez le client avec l’adresse <code>http://&lt;your-spark&gt;:30001/v1</code> et la clé API de la machine. Consultez <code>GET /v1/models</code> pour connaître le nom du modèle actif."
faq:
  - q: "Quelle URL de base donner à Open WebUI pour un DGX Spark ?"
    a: "Utilisez http://&lt;your-spark&gt;:30001/v1 et la clé API du Spark. Le proxy renvoie la liste des modèles via GET /v1/models."
  - q: "Quel nom de modèle mon client doit-il envoyer ?"
    a: "Utilisez l’identifiant exact, par exemple qwen3.8-27b. Sur des Spark associés, cet identifiant peut diriger la requête vers une autre machine. Un nom inconnu peut aboutir au modèle local."
  - q: "Alzeo prend-il aussi en charge l’API Anthropic ?"
    a: "Oui. Le même port sert la route Anthropic, /v1/messages, qu'utilise Claude Code."
  - q: "Ai-je besoin d'une clé API ?"
    a: "Oui. Le proxy vérifie la clé avant de lire le corps d'une requête, et une requête sans clé reçoit une réponse 401. Les routes de santé et de métriques restent ouvertes."
  - q: "Puis-je joindre le moteur directement sur le port 30000 ?"
    a: "Uniquement depuis le Spark lui-même. Le moteur écoute sur 127.0.0.1. Pour accéder à votre modèle depuis un autre appareil, utilisez le proxy sur le port 30001."
sources:
  - label: "Routage des noms de modèles"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/servers/keepalive-proxy.py#L6299-L6331"
  - label: "docs/clients.md, clients standard compatibles OpenAI"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/clients.md"
  - label: "Tester le modèle dans le cockpit Alzeo"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/README.md#first-local-answer"
related:
  - label: "Piloter plusieurs DGX Spark"
    href: "/fr/guides/multi-spark-dgx-spark/"
  - label: "Mistral 5 Nano avec Codex CLI"
    href: "/fr/guides/mistral-5-nano-on-dgx-spark/"
  - label: "Claude Code avec un modèle local sur un DGX Spark"
    href: "/fr/guides/claude-code-local-model-dgx-spark/"
  - label: "opencode avec un modèle local sur un DGX Spark"
    href: "/fr/guides/opencode-local-model-dgx-spark/"
---

## Comment vérifier que mon modèle répond ?

1. Ouvrez l’adresse du cockpit affichée à la fin de l’installation et connectez-vous. Dans **Now**, attendez la fin de tout démarrage ou arrêt en cours.
   - Si votre modèle de texte est actif, passez à l’étape 2.
   - Si vous voyez **Nothing is serving**, choisissez **Load a lane** et sélectionnez un modèle de texte.
   - Si un autre modèle est actif, vérifiez que personne ne l’utilise avant de choisir **Change lane**. Le changement arrête le modèle en cours.
2. Une fois le modèle prêt, vérifiez la ligne **Model** dans **Connect a client**. Cliquez sur **Test this model**, puis sur **Send test**. Le Spark envoie une requête locale.
3. **Test passed** confirme que le modèle attendu a renvoyé le texte demandé. Si vous voyez **Expected** et **Received**, le modèle a répondu avec un texte différent.

Pour connecter une application, utilisez les boutons de copie des lignes **OpenAI API** et **Model**. La ligne **Key** indique où trouver la clé. Envoyez ensuite un message depuis l’application pour vérifier sa connexion au Spark.

Le bouton existe depuis Alzeo v1.78.0. Après une mise à jour, rechargez la page du cockpit. Si vous utilisez des clés par client, le test local nécessite une clé nommée `cockpit`. Votre application utilise sa propre clé.

## Quelles sont l'URL de base et la clé ?

```text
base_url = http://<your-spark>:30001/v1
api_key  = the API key the installer created on the box
```

Le proxy du port 30001 expose les routes OpenAI `/v1/chat/completions`, `/v1/completions` et `/v1/models`, ainsi que la route Anthropic `/v1/messages`. Codex CLI utilise la route OpenAI `/v1/responses` avec Nano.

Pour [Codex CLI sur Nano](/fr/guides/mistral-5-nano-on-dgx-spark/), envoyez l’historique texte complet avec `"store": false`. Le nom `mistral-5-nano` est recommandé. Sur une machine seule qui sert Nano, le proxy peut remplacer un autre nom par celui du modèle actif avant d’adapter la requête. Si deux machines sont associées, le nom peut diriger la requête vers l’autre machine.

## Comment connecter Open WebUI ?

Réglez `OPENAI_API_BASE_URL=http://<your-spark>:30001/v1` et saisissez la clé du Spark. Open WebUI peut alors demander au proxy la liste des modèles via `GET /v1/models`.

## Comment connecter Cursor, Continue ou Zed ?

Choisissez le fournisseur compatible OpenAI et indiquez la même URL de base et la même clé. Pour commencer, essayez une courte demande de texte avec l’identifiant exact du modèle.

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

Alzeo a interrompu une requête après avoir détecté une longue répétition dans le raisonnement du modèle. Le modèle reste chargé. Vérifiez ce qui a déjà été fait, en particulier les écritures de fichiers et les appels d’outils. Envoyez ensuite un seul message dans la même session.

> Reprends au dernier résultat vérifié. Essaie une autre approche et évite de refaire les actions terminées.

Dans la v1.76.0, le [garde anti-boucle](https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/clients.md#which-streams-can-stop) est actif par défaut pour les réponses en streaming de `/v1/chat/completions` sur les 17 lanes de texte. Sur `/v1/messages`, il couvre les 11 lanes qui utilisent un autre moteur que SGLang. Le modèle doit envoyer son raisonnement séparément. L’analyse cesse dès le début de la réponse visible ou d’un appel d’outil. Les répétitions courtes et les reformulations peuvent passer inaperçues. Une répétition volontaire peut aussi déclencher le garde.

Le proxy ne relance jamais la requête. Les réponses sans flux et la route `/v1/responses`, utilisée notamment par Codex CLI, restent hors du périmètre. Chaque client gère ses propres tentatives. Au démarrage, le lanceur Claude local désactive la relance sans streaming si la liste des modèles ou la sélection explicite contient un modèle compatible avec le garde sur Messages. Cette règle s’applique à toute la session, y compris si le modèle est sur un Spark associé. Si la boucle revient, vérifiez la tâche et son contexte avant de continuer.

Pour désactiver les interruptions, définissez `ALZEO_REASONING_GUARD=off` dans le service du proxy. Pour rétablir le comportement par défaut, retirez ce réglage. Après chaque modification, redémarrez le proxy au repos sur le Spark qui sert le modèle.

## Quels clients avons-nous testés ?

Nous avons testé Claude Code, OpenCode et Mistral Vibe CLI avec Nano sur un GB10. Les exemples pour Open WebUI, Cursor, Continue et Zed utilisent leurs champs OpenAI standard. Pour signaler un écart, indiquez la version du client, le point d’accès et un exemple minimal avec des données fictives. Omettez les clés, les requêtes privées et les journaux.
