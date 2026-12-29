---
layout: ../../layouts/Guide.astro
slug: speech-recognition-and-text-to-speech-dgx-spark
title: "Speech recognition and text to speech on a DGX Spark, on the CPU"
description: "Qwen3-ASR recognizes 30 languages and Kokoro speaks seven on a DGX Spark’s CPU. The Speech service offers OpenAI-compatible audio routes."
h1: "Speech recognition and text to speech on a DGX Spark"
published: "2026-10-26"
updated: "2026-12-29"
installNote: "One command installs speech with the rest, stopped. Start it with the command below when you want it."
answer: "Install the stack, then run <code>sudo systemctl start qwen38-speech.service</code>: Qwen3-ASR recognizes speech in 30 languages and Kokoro-82M speaks with 41 voices in seven languages, behind OpenAI-compatible audio routes. The Speech service uses the CPU and can stay active with Nano. It cannot start while DeepSeek V4.1 Flash 1214 is running or selected for boot."
faq:
  - q: "Can a DGX Spark do speech to text locally?"
    a: "Yes. Qwen3-ASR recognizes speech in 30 languages on the box's CPU, behind an OpenAI-compatible audio route, and answers the official OpenAI SDK as it is."
  - q: "Does speech slow down the model that serves?"
    a: "We measured no slowdown in the Flash test. It uses five small CPU cores for each engine and no GPU memory. With both speech engines busy, the flash lane's decode did not move (47.5 tok/s)."
  - q: "Which audio files does it read?"
    a: "Any audio ffmpeg reads, such as a phone's m4a or a browser's webm. Long recordings are cut into pieces of 30 s at their quiet moments."
  - q: "Is speech part of the one command?"
    a: "Yes, since v1.58.0: it is installed stopped, and --no-speech leaves it out of a run. Start it with sudo systemctl start qwen38-speech.service, or with the box by SPEECH_BOOT=1 ./lanes/install-speech.sh."
sources:
  - label: "README.md, Speech"
    href: "https://github.com/hasso5703/alzeo/blob/main/README.md#speech-qwen3-asr-and-kokoro-on-the-cpu-beside-any-lane"
  - label: "docs/speech-lane.md"
    href: "https://github.com/hasso5703/alzeo/blob/main/docs/speech-lane.md"
related:
  - label: "An OpenAI-compatible API on a DGX Spark"
    href: "/guides/openai-compatible-api-dgx-spark/"
---

## How do I install speech on my Spark?

```bash
sudo systemctl start qwen38-speech.service    # it is installed stopped: 2.5 GB of host memory once running
SPEECH_BOOT=1 ./lanes/install-speech.sh             # or start it now, and with the box
```

Since v1.58.0 the one command installs it, stopped (`--no-speech` leaves it out). It is two engines behind OpenAI-compatible audio routes on `127.0.0.1:30024`, on the box.

## What does it recognize, and what does it say?

- **Qwen3-ASR** recognizes speech in 30 languages.
- **Kokoro-82M** speaks with 41 voices in seven languages.

Both answer the official OpenAI SDK as it is.

## Does it take memory from the models?

A little. It runs on the CPU alone, five small cores for each engine, and allocates no GPU memory. But on a GB10 the CPU and the GPU share one memory: running, the lane holds 2.5 GB at rest and 2.7 GB at work with the 0.6B recognizer (4.2 GB with the 1.7B), memory that a flash lane's long prompts also want. That is why it does not start at boot unless `SPEECH_BOOT=1`. With both speech engines busy, the flash lane's decode did not move (47.5 tok/s).

## Which recordings can I send?

Any audio ffmpeg reads, a phone's m4a or a browser's webm among them. Long recordings are cut into pieces of 30 s at their quiet moments.

## Where are the details?

The languages, every number and the limits are in [docs/speech-lane.md](https://github.com/hasso5703/alzeo/blob/main/docs/speech-lane.md).
