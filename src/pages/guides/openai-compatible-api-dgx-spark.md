---
layout: ../../layouts/Guide.astro
slug: openai-compatible-api-dgx-spark
title: "An OpenAI-compatible API on a DGX Spark: Open WebUI, Cursor, SDKs"
description: "Connect Open WebUI, Cursor, Continue, Zed or the OpenAI SDK to your DGX Spark with one base URL on port 30001 and an API key."
h1: "An OpenAI-compatible API on a DGX Spark"
published: "2026-10-26"
updated: "2026-12-29"
answer: "Set your client’s base URL to <code>http://&lt;your-spark&gt;:30001/v1</code> and use the box’s API key. Check <code>GET /v1/models</code> for the name of the active model."
faq:
  - q: "What base URL do I give Open WebUI for a DGX Spark?"
    a: "OPENAI_API_BASE_URL=http://&lt;your-spark&gt;:30001/v1, with the box's API key. Model discovery through GET /v1/models answers through the proxy."
  - q: "Which model name should my client send?"
    a: "Use the active model’s name, for example qwen3.8-27b on the 27B. On a single box, sending a different name does not load a different model."
  - q: "Does the box speak the Anthropic API too?"
    a: "Yes. The same port serves the Anthropic route, /v1/messages, which Claude Code uses."
  - q: "Do I need an API key?"
    a: "Yes. The proxy checks the key before it reads a request's body, and a request without it gets a 401. The health and metrics routes stay open."
  - q: "Can I reach the engine directly on port 30000?"
    a: "Only on the box itself: since v1.17 the engine binds 127.0.0.1. Clients connect to the proxy on 30001, which adds keepalives and refuses what would take the engine down."
sources:
  - label: "Model name routing"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/servers/keepalive-proxy.py#L6288-L6321"
  - label: "docs/clients.md, Standard OpenAI-compatible clients"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/clients.md"
related:
  - label: "Mistral 5 Nano with Codex CLI"
    href: "/guides/mistral-5-nano-on-dgx-spark/"
  - label: "Claude Code with a local model on a DGX Spark"
    href: "/guides/claude-code-local-model-dgx-spark/"
  - label: "opencode with a local model on a DGX Spark"
    href: "/guides/opencode-local-model-dgx-spark/"
---

## What is the base URL and the key?

```bash
base_url = http://<your-spark>:30001/v1
api_key  = the API key the installer created on the box
```

The proxy on port 30001 serves the OpenAI routes `/v1/chat/completions`, `/v1/completions` and `/v1/models`, plus the Anthropic route `/v1/messages`. Codex CLI uses the OpenAI route `/v1/responses` with Nano.

For [Codex CLI on Nano](/guides/mistral-5-nano-on-dgx-spark/), send the full text history with `"store": false`. We recommend the name `mistral-5-nano`. On a single box serving Nano, the proxy can replace another name with the active model’s name before adapting the request. On paired boxes the name can route a request to the other box.

## How do I connect Open WebUI?

Set `OPENAI_API_BASE_URL=http://<your-spark>:30001/v1` and the key as above. Model discovery through `GET /v1/models` answers through the proxy, so the lane that serves shows up as a model.

## How do I connect Cursor, Continue or Zed?

Use their OpenAI provider with the same base URL and key. For requests with images, the proxy counts each image's tokens from the image's own header and the vision tower's geometry.

## And the OpenAI SDK?

```python
from openai import OpenAI

client = OpenAI(base_url="http://<your-spark>:30001/v1", api_key="<key>")
reply = client.chat.completions.create(
    model="qwen3.8-27b",
    messages=[{"role": "user", "content": "Hello from my Spark"}],
)
print(reply.choices[0].message.content)
```

In this example, replace `qwen3.8-27b` with the name returned by `GET /v1/models`.

## Why the proxy and not the engine?

The proxy keeps the connection alive while the model reads a long prompt. It can stop a generation when the client disconnects and reject requests that exceed the configured limits. Direct access to the engine is local to the Spark and skips those checks.

## What does `reasoning_loop` mean?

Alzeo stopped one request because Mistral 5 Nano kept repeating its reasoning. The model stays loaded. Check which actions finished, especially file writes or tool calls. Then send one message in the same session.

> Resume from the last verified result. Try a different approach and skip completed actions.

Since v1.74.0, this [check](https://github.com/hasso5703/alzeo/blob/v1.74.0/docs/clients.md#when-a-client-reports-a-reasoning-loop) is on by default for eligible Nano streams on `/v1/chat/completions` and `/v1/messages`. It needs a separate reasoning channel. It stops watching when the answer or a tool call begins. Short repeats and paraphrases can slip through. The proxy never retries for you. Codex CLI sessions on `/v1/responses` are outside its scope.

## Which clients are measured, and which are configured?

Claude Code and opencode are measured on the reference box. Open WebUI, Cursor, Continue and Zed are configured with their vendors' standard OpenAI fields and not measured here. If one of them disagrees with this page, a box-report issue with the client's exact request body is the contribution that moves it.
