---
layout: ../../layouts/Guide.astro
slug: multi-spark-dgx-spark
title: "Run Qwen and Mistral on separate DGX Sparks with Alzeo"
description: "Try the Multi-Spark beta with two to eight DGX Sparks. Run Qwen on one, Mistral on another and check which machine answered each request."
h1: "How to manage several DGX Sparks from one cockpit"
published: "2026-12-29"
updated: "2026-12-29"
rank: 2
answer: "Run Qwen on one Spark and Mistral 5 Nano on another. Install Alzeo on each machine, pair them and open Multi-Spark in one cockpit. The beta starts in read-only mode. Each model uses a single Spark."
faq:
  - q: "Can I try the beta with one Spark?"
    a: "Yes. Multi-Spark shows your local machine. Enable controls to switch between text models already installed on that Spark."
  - q: "What happens to active requests?"
    a: "By default, a switch waits up to 30 minutes for the current requests to finish. During checks or while waiting, choose Cancel change on the initiating or receiving Spark. Interrupting requests requires a separate choice for each affected Spark."
  - q: "How do I stop remote control?"
    a: "Choose Release control on the controller or Revoke control on the receiving Spark. A change already accepted can still finish. Choosing Turn off controls leaves shared routing in place. Removing the pair also ends shared routing."
sources:
  - label: "Multi-Spark setup and trial reports"
    href: "https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/multi-spark.md"
  - label: "Pairing and model routing"
    href: "https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/pair.md"
related:
  - label: "Connect an OpenAI client"
    href: "/guides/openai-compatible-api-dgx-spark/"
  - label: "Run Mistral 5 Nano"
    href: "/guides/mistral-5-nano-on-dgx-spark/"
---

## Set up the machines

The **Multi-Spark** tab is part of Alzeo v1.75.0. [Install the same stable release](https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/multi-spark.md#install-or-update-alzeo) on every machine. Before updating, pause traffic from clients and other Sparks. Wait for running jobs to finish. The update can restart the proxy. Start in **Lanes** on each Spark. Install the text model you want it to serve and finish any pending update.

Choose one Spark as the controller. For two Sparks, pair it with one other machine. For four, pair it with three. For eight, pair it with seven. Only direct pairs appear in that cockpit.

Pairing in Alzeo requires network access between the machines. You can use an existing network. If you connect the QSFP ports with [NVIDIA Sync 0.162.0-9](https://docs.nvidia.com/sync/latest/release-notes.html), its [Cluster Assistant](https://docs.nvidia.com/sync/latest/cluster-assistant.html) supports a single cable between two Sparks, a ring of three or four, or a switch for two to eight. Older versions of Sync support fewer layouts. Check that the controller can reach each Spark individually, including those on the other side of a ring.

## Pair first, then approve control

1. Give each Spark a different name. Check [the connection requirements](https://github.com/hasso5703/alzeo/blob/v1.75.0/docs/pair.md#before-you-start) and make sure you can sign in to each peer over SSH from the controller without a prompt. Allow TCP port 30002 in both directions on your trusted network.
2. On the controller, choose **Multi-Spark → Pair a Spark**. Enter the other Spark’s IPv4 address. Choose **Copy command** and run it in a terminal on the controller. Pairing lets the machines route requests to each other.
3. Choose **Enable controls** in both cockpits. On the controller, choose **Request control** on the other machine’s card.
4. Compare the eight characters in both cockpits. If they match and you trust everyone with access to the controller, choose **Allow control** on the other Spark. Repeat steps 2 to 4 for each additional machine.

Each request expires after five minutes. Choose **Decline** for an unexpected request. If the machine is unavailable, check its version and controls before choosing **Retry request** or **Withdraw request**.

Approval works in one direction. It ends after four hours, 256 changes or a restart of either cockpit, whichever comes first.

## Check which Spark served a request

Select Qwen on the first card and Mistral 5 Nano on the second. Choose **Review changes**, check the models and request counts, then apply. Once each card says **Ready**, check **Now** on both machines.

From your client, use the controller’s proxy and the two distinct model IDs returned by `GET /v1/models`. Send a short prompt to each and check **Traffic** on the intended machines. A mistyped model ID can fall back to the local model.

**If only the other Sparks have models loaded**, the controller returns HTTP 503 for `GET /v1/models`. Get the model ID from each Spark that has a model running. You can still send a prompt with that ID through the controller.

## Help test the beta

We tested with simulated peers and a single physical GB10. If you have multiple machines, [tell us what happened](https://github.com/hasso5703/alzeo/discussions/45). Include the Alzeo version, machine count and type of connection. Tell us what you tried, what you expected and what you saw. For an optional report, choose **Preview trial report** and review it before choosing **Download JSON**. Alzeo sends nothing automatically.
