---
layout: ../../layouts/Guide.astro
slug: mistral-5-nano-on-dgx-spark
title: "Mistral 5 Nano on DGX Spark with Codex CLI | Alzeo"
description: "Load Nano on a 128 GB Spark, choose a context window and check which Codex CLI text and tool requests the local proxy handles."
h1: "Mistral 5 Nano on DGX Spark with Codex CLI"
published: "2026-12-29"
checked: "2026-12-29"
checkedVersion: "v1.73.11"
answer: "On a 128 GB DGX Spark, open <strong>Lanes</strong> in the Alzeo cockpit and load <strong>Mistral 5 Nano</strong>. For Codex CLI text sessions, use the local proxy’s <code>/v1/responses</code> endpoint with <code>mistral-5-nano</code>. Send the complete history with each request and set <code>store</code> to <code>false</code>."
faq:
  - q: "Can I run Nano on a 64 GB DGX Spark?"
    a: "No. This lane requires 128 GB of unified memory."
  - q: "Does the Codex CLI fix change the model?"
    a: "No. Alzeo v1.73.11 adapts connector names in the proxy. The engine and the model weights stay the same."
  - q: "Does Nano accept images?"
    a: "Yes. Nano accepts text and images and generates text. The Codex CLI compatibility fix covers self-contained text requests. Mixed media and incomplete tool histories can still fail."
sources:
  - label: "Nano installation and limits"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-lane.md"
  - label: "Connector names in v1.73.11"
    href: "https://github.com/hasso5703/alzeo/releases/tag/v1.73.11"
  - label: "Speed measurements"
    href: "https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-evidence.md"
related:
  - label: "Nano measurements"
    href: "/models/mistral-5-nano/"
  - label: "OpenAI-compatible clients"
    href: "/guides/openai-compatible-api-dgx-spark/"
  - label: "All guides"
    href: "/guides/"
---

## Prepare the first load

Allow **99 GB of free space** for the first build, including **32 GiB on Docker’s disk**. The runtime image and checkpoint occupy about 79 GB before caches. If they use different disks, check both.

In **Lanes**, choose **Mistral 5 Nano** and review the services that will stop. Neither OvisOCR3 nor Clipstral can run at the same time as Nano. Let any active requests finish. Leave **Make Nano the model that starts at boot** unchecked to keep your current boot model.

The **1M** window allows up to 1,048,576 tokens per request, including the instructions, history, images, tool results and answer. Up to 32 requests share the available cache. The default **Maximum** profile sets the highest memory target for Nano. Cache capacity depends on the memory free at startup. **Compact** leaves more room for other applications.

At **1M** and **Maximum**, Nano retained 99.83% of its solo cache capacity in [one test with speech and text embeddings running on the CPU](https://github.com/hasso5703/alzeo/blob/v1.73.11/docs/mistral-5-nano-evidence.md#using-cpu-services-while-nano-reads-a-long-prompt). That test did not measure the effect on latency. Your boot model can also restrict which services start. Qwen4 35B-A3B NVFP4 blocks text embeddings and DeepSeek V4.1 Flash 1214 blocks both services.

## Send a text session through the proxy

Use the [local API address and key](/guides/openai-compatible-api-dgx-spark/). On the Spark, the route is `POST http://127.0.0.1:30001/v1/responses`. Include `"model": "mistral-5-nano"` and `"store": false` in the request.

Include every tool call and its result in the history. Match both the call ID and the type of tool. A missing result or a reference to a previous response can still lead to HTTP 400. The proxy can join text parts, but it leaves mixed media and citations untouched.

## What happens to long connector names?

Nano sees a connector tool as `namespace__name`. The two underscores count towards the 64-character limit. A namespace of 30 characters leaves 32 for the tool name.

For self-contained text requests, Alzeo v1.73.11 shortens names that exceed the combined limit on the way to Nano and restores the original names in replies. The mapping lasts for one request. Background requests, retrieval of saved responses, invalid names and standalone names over 64 characters fall outside this fix.

When the proxy adapts a stream, text arrives normally until the first tool call. The proxy waits for Nano to confirm the calls in the completed response before releasing them. A failed or incomplete response carries no calls. If the connection drops during delivery, check what the tools already did before retrying.

## How fast was the measured run?

On 2026-12-21, the [v1.70.0 test](/models/mistral-5-nano/) measured **60.68 tok/s** on one stream with the Alzeo GB10 Engine and **29.49 tok/s** with Mistral’s preview engine. Each figure is the median of three six-task averages at temperature 1, with the GPU clock capped at 2,000 MHz. The test measured generation speed. A Codex session also spends time reading prompts and running tools.
