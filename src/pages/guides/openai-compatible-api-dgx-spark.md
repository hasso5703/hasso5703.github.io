---
layout: ../../layouts/Guide.astro
slug: openai-compatible-api-dgx-spark
title: "An OpenAI-compatible API on a DGX Spark: Open WebUI, Cursor, SDKs"
description: "Connect Open WebUI, Cursor, Continue, Zed or the OpenAI SDK to your DGX Spark with one base URL on port 30001 and an API key."
h1: "An OpenAI-compatible API on a DGX Spark"
published: "2026-10-26"
updated: "2026-12-31"
answer: "Set your client’s base URL to <code>http://&lt;your-spark&gt;:30001/v1</code> and use the box’s API key. Check <code>GET /v1/models</code> for the name of the active model."
faq:
  - q: "What base URL do I give Open WebUI for a DGX Spark?"
    a: "Use http://&lt;your-spark&gt;:30001/v1 and the Spark’s API key. The proxy lists models at GET /v1/models."
  - q: "Which model name should my client send?"
    a: "Use the exact model ID, for example qwen3.8-27b. On paired Sparks, that ID can route a request to another machine. An unknown name can fall back to the local model."
  - q: "Does Alzeo also support the Anthropic API?"
    a: "Yes. The same port serves the Anthropic route, /v1/messages, which Claude Code uses."
  - q: "Do I need an API key?"
    a: "Yes. The proxy checks the key before it reads a request's body, and a request without it gets a 401. The health and metrics routes stay open."
  - q: "Can I reach the engine directly on port 30000?"
    a: "Only on the Spark itself. The engine listens on 127.0.0.1. To reach the model from another device, use the proxy on port 30001."
sources:
  - label: "Model name routing"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/servers/keepalive-proxy.py#L6299-L6331"
  - label: "docs/clients.md, Standard OpenAI-compatible clients"
    href: "https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/clients.md"
  - label: "Test a model in the Alzeo cockpit"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/README.md#first-local-answer"
related:
  - label: "Manage multiple DGX Sparks"
    href: "/guides/multi-spark-dgx-spark/"
  - label: "Mistral 5 Nano with Codex CLI"
    href: "/guides/mistral-5-nano-on-dgx-spark/"
  - label: "Claude Code with a local model on a DGX Spark"
    href: "/guides/claude-code-local-model-dgx-spark/"
  - label: "opencode with a local model on a DGX Spark"
    href: "/guides/opencode-local-model-dgx-spark/"
---

## Does the model answer on the Spark?

1. Open the cockpit address printed at the end of the installation and sign in. In **Now**, let any start or stop finish.
   - If your text model is running, go to step 2.
   - If you see **Nothing is serving**, choose **Load a lane** and select a text model.
   - If another model is running, check that nobody is using it before choosing **Change lane**. Switching stops the current model.
2. When the model is ready, check the **Model** row in **Connect a client**. Select **Test this model**, then **Send test**. The Spark sends one local request.
3. **Test passed** confirms the expected model returned the requested text. If you see **Expected** and **Received**, the model answered with different wording.

To connect your app, use the copy buttons beside **OpenAI API** and **Model**. The **Key** row tells you where to find the key. Send a message from the app to check its connection to the Spark.

The button is available from Alzeo v1.78.0. Reload the cockpit after updating. If you use per-client keys, the local test needs a key labelled `cockpit`. Use the app's own key in the app.

## What is the base URL and the key?

```text
base_url = http://<your-spark>:30001/v1
api_key  = the API key the installer created on the box
```

The proxy on port 30001 serves the OpenAI routes `/v1/chat/completions`, `/v1/completions` and `/v1/models`, plus the Anthropic route `/v1/messages`. Codex CLI uses the OpenAI route `/v1/responses` with Nano.

For [Codex CLI on Nano](/guides/mistral-5-nano-on-dgx-spark/), send the full text history with `"store": false`. We recommend the name `mistral-5-nano`. On a single box serving Nano, the proxy can replace another name with the active model’s name before adapting the request. On paired boxes the name can route a request to the other box.

## How do I connect Open WebUI?

Set `OPENAI_API_BASE_URL=http://<your-spark>:30001/v1` and enter the Spark’s API key. Open WebUI can then request the model list from the proxy with `GET /v1/models`.

## How do I connect Cursor, Continue or Zed?

Choose the OpenAI-compatible provider and use the same base URL and key. Start with a short text request using the exact model ID.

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

Alzeo stopped one request after detecting a long repetition in the model’s reasoning. The model stays loaded. Check which actions finished, especially file writes or tool calls. Then send one message in the same session.

> Resume from the last verified result. Try a different approach and skip completed actions.

In v1.76.0 the [guard](https://github.com/hasso5703/alzeo/blob/v1.76.0/docs/clients.md#which-streams-can-stop) is on by default for eligible streams on `/v1/chat/completions` across all 17 text lanes and on `/v1/messages` for the 11 lanes that do not use SGLang. The model must send reasoning separately. The check stops when the answer or a tool call begins. Short repeats and paraphrases can slip through. Deliberate repetitions can also trigger it.

The proxy never retries for you. The guard skips non-streaming replies and the `/v1/responses` route used by Codex CLI. Clients have their own retry settings. At startup, the Claude local launcher disables non-streaming fallback for the session if a model eligible for Messages stops is listed or explicitly selected. This includes models on paired Sparks. If the loop returns, check the task and context before continuing.

To turn off stops, set `ALZEO_REASONING_GUARD=off` in the proxy service. Remove that setting to restore the default. After each change, restart the proxy when idle on the Spark serving the model.

## Which clients have we tested?

We tested Claude Code, OpenCode and Mistral Vibe CLI with Nano on one GB10. The setup examples for Open WebUI, Cursor, Continue and Zed use their standard OpenAI fields. To report a mismatch, include the client version, endpoint and a minimal example with made-up data. Leave out keys, private prompts and logs.
