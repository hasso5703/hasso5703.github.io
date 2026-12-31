---
layout: ../../layouts/Guide.astro
slug: alzeo-live-dgx-spark
title: "Talk to OpenCode on a DGX Spark with Alzeo Live"
description: "Talk to OpenCode, interrupt a reply or change a task while it runs. Alzeo Live (beta) runs speech and Mistral 5 Nano on your Spark."
h1: "Alzeo Live on a DGX Spark"
published: "2026-12-31"
checkedVersion: "v1.78.0"
checked: "2026-12-31"
installNote: "Install Alzeo on the Spark, then open Alzeo Live to review the components before installing them."
answer: "Open Alzeo Live below Agent, check the microphone and select Start. Live is a beta feature of Alzeo v1.78.0."
faq:
  - q: "Where does Alzeo Live process my voice?"
    a: "On the Spark. Live does not save microphone recordings. Anyone with access to the cockpit can read the text history."
  - q: "Which languages can I speak?"
    a: "English and French. Spanish, Italian, Brazilian Portuguese and Hindi are experimental."
sources:
  - label: "docs/alzeo-live.md, Alzeo Live (beta)"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/docs/alzeo-live.md"
  - label: "Connecting from another computer"
    href: "https://github.com/hasso5703/alzeo/blob/v1.78.0/docs/alzeo-live.md#connecting-from-another-computer"
related:
  - label: "OpenCode with a local model on a DGX Spark"
    href: "/guides/opencode-local-model-dgx-spark/"
  - label: "Mistral 5 Nano on a DGX Spark"
    href: "/guides/mistral-5-nano-on-dgx-spark/"
---

## Try a conversation with a real task

1. Open **Alzeo Live** below **Agent** in the cockpit. If Live shows a connection guide, follow the instructions in the next section first. In **Audio settings**, select **Test microphone**. Choose a language and listen to a sample voice.
2. Leave **Project on this Spark** blank to work in `~/Alzeo Live`. For a project, choose a trusted folder you own under your home directory on the Spark. OpenCode can use tools there, including a terminal.
3. Select **Start**. Review any downloads and model changes. If prompted, choose **Install and start** for missing components or **Switch and start** for a model change. After a long startup, select **Resume** if prompted. Allow microphone access and wait for **Mic on**.

Try saying “Write the word violet in a new file called colour.txt.” Ask “What word did I ask for?” and compare the reply with the file. Check the transcript, especially names, numbers and paths.

## What if my Spark has no microphone?

Use the microphone on the computer running your browser. HTTPS and localhost let the browser request microphone access. On a plain HTTP network address, Live shows a connection guide. Check the suggested SSH account, address and ports. Copy the command into a terminal on that computer. Keep it open and follow the localhost link shown in Live. Sign in again if asked. Press **Ctrl+C** in that terminal when you finish.

## What runs on the Spark?

Live uses Mistral 5 Nano with Alzeo's GB10 Engine, MTP3 and the 256K Compact profile. It checks memory and disk space before setup. If you approve a model change, Live waits for current requests to finish. If Live changed your setup, review the changes and select **Restore** once the session and its tasks finish. If restoration is unavailable, check **Lanes**.

If you installed Alzeo with `--no-opencode`, Live asks before setting up its own copy of OpenCode 2. The regular **Agent** tab stays disabled.

## Can I speak while OpenCode works?

Yes. Speak to interrupt a spoken answer. Ask about progress, change the instructions or ask for silent work. A correction cannot undo an action that already ran.

When OpenCode requests permission, select **Allow once** or **Deny** on screen. Saying “yes” does not grant permission. An approved tool can change files or contact other services.

Select **End** to close the microphone. If work is active, choose whether to stop it too. Review conversations in **Local history**. To delete one, wait for the conversation and any tasks to finish.
