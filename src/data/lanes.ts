import { gh } from './site';

// Each receipt names the source of the measurements for that lane. Keep the original conditions and
// values from the benchmark, lane documentation or release notes, including the version tested.
export type Lane = {
  id: string;
  slug: string;
  name: string;
  maker: string;
  logo: string;
  hue: string;
  kind: string;
  about: string;
  value: string;
  unit: string;
  what: string;
  facts: string[];
  build: string;
  fits64: string;
  // install: what a lane beside the others is loaded with, where switch-model.sh (target) drives none of its Loads
  load: { cockpit?: string; prepare?: string; target?: string; install?: string; variants?: string };
  titleFact?: string;
  local?: { port: number; view: string };
  // A lane reached through the proxy by an API of its own, not chat (the OCR lane): the cockpit's view for it and its route.
  api?: { view: string; route: string };
  // A lane that runs beside the one that holds the pool: what the pool's caption says of it, after its name.
  beside?: string;
  receipt: { method: string; source: string; href: string };
};

export const lanes: Lane[] = [
  {
    id: 'nano', slug: 'mistral-5-nano', name: 'Mistral 5 Nano', maker: 'Mistral AI', logo: '/img/logos/mistral.svg', hue: '#ff8205',
    kind: "Mistral's original weights at twice its preview engine's speed, a million tokens per request",
    about:
      "Mistral AI's Mistral 5 Nano preview (NemoChonk-Nano-95B-A7B-Preview, under the Mistral 5 Ecosystem Open-Weight License, released on " +
      '2026-12-17, pretrained jointly with NVIDIA), a mixture of experts of 95.2B parameters with 6.7B active per token, text and images in, ' +
      "served by the Alzeo GB10 Engine: Mistral's vLLM fork with Alzeo's CUDA kernels for GB10 and for this model, Mistral's original weights " +
      "and formats, the same FP8 KV cache as Mistral's engine, and a draft that proposes three tokens the full model verifies, up to " +
      '1,048,576 tokens per request and 32 requests at once.',
    value: '60.68', unit: 'tok/s', what: 'one stream at temperature 1, median of three six-task averages, 2026-12-21, GPU clock capped at 2,000 MHz',
    facts: [
      "29.49 tok/s on one stream for Mistral's preview engine, its vLLM fork, in the same conditions, and 29.35 against 58.95 on a second start, 2026-12-21, GPU clock capped at 2,000 MHz",
      '325.49 tok/s in all with exactly 32 requests at once, against 254.31 for the preview engine, the first content in a median 5.12 s against 8.27 s, the same cap',
      'Up to 32 requests share a KV cache of 4,779,587 tokens in the 1M Maximum profile, each up to 1,048,576 tokens',
      "Against Mistral's engine on the same prompts, seeds and limits: GSM8K 97.46% against 97.27%, HumanEval 97.56% on both, MMLU 78.60% against 78.95%, Tool Eval Bench hard mode 94.04% against 91.74%, vision 100% on both, IFEval strict 89.37% against 90.67%, 2026-12-22",
      "Next-token probabilities on 400 excerpts: the ten fidelity checks pass against Mistral's engine",
      "Mistral's MXFP4 weights unchanged: reversing the kernels' layouts gives back all 50,918,326,272 values and 1,500,413,952 scales",
      'Ready 136 to 144 s after its start, on three starts, 2026-12-21',
    ],
    build: "Mistral's checkpoint (revision 8b1fcd46) on the Alzeo GB10 Engine, a binary-only package pinned by digest (ghcr.io/hasso5703/nano-gb10)",
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: 'about 2 to 3 min once its runtime is built, after a first Load that builds it and fetches 63.3 GB of weights', prepare: 'mistral-5-nano', target: 'mistral-5-nano' },
    receipt: { method: "the lane as v1.70.0 installs it, seven starts on 2026-12-21 (three of the Alzeo GB10 Engine, four of Mistral's preview engine), GPU clock capped at 2,000 MHz, and the quality runs of 2026-12-22", source: 'docs/mistral-5-nano-evidence.md', href: gh('docs/mistral-5-nano-evidence.md') },
  },
  {
    id: 'qwen4-35b', slug: 'qwen4-35b-a3b', name: 'Qwen4 35B-A3B', maker: 'Qwen', logo: '/img/logos/qwen.svg', hue: '#6d5dfc',
    kind: "Claude Opus 4.8's level on agent benchmarks, a window of a million tokens",
    about:
      "Qwen's Qwen4-35B-A3B (Apache-2.0, released on 2026-12-04), a mixture of experts of 35B parameters with 3B active per " +
      'token beside a 20B n-gram embedding table, text, images and video in, served by SGLang from the image its cookbook ' +
      "gives Qwen4, in RadixArk's NVFP4 build with RadixArk's DFlash2 draft, its KV cache in FP8 holding the whole window of " +
      '1,048,576 tokens.',
    value: '118', unit: 'tok/s', what: "one stream, median of code and reasoning (bench.sh, eight runs), the lane's unit, 2026-12-04, GPU clock free",
    facts: [
      'By kind of text, medians of four runs: 127.2 tok/s on reasoning, 106.5 on code, 136.7 on math at temperature 0.6, 50.5 on free prose, 2026-12-04, GPU clock free',
      '64.1, 132.1, 182.4 and 220.1 tok/s in all at 1, 4, 8 and 16 requests (1,024 tokens in, 512 out), the same day',
      'Ready 219 s after its start once its kernels are built, with a KV cache of 1,309,760 tokens and 41 requests at a time, the same day',
      'A prompt of 100,000 tokens prefilled in 24.3 s, and a needle found at 900,000 tokens, 2026-12-04',
      "On Artificial Analysis's agent benchmarks: 21.2% on Terminal-Bench 4.1 against 21.7% for Claude Opus 4.8, 57.9% on AutomationBench-AA against 45.6%, an Elo of 1485 on AA-Briefcase against 1320, read on 2026-12-04",
      'GSM8K 0.976 on 250 questions, 2026-12-04',
    ],
    build: "RadixArk's NVFP4 checkpoint with RadixArk's DFlash2 draft, on SGLang's qwen4 image, pinned by digest",
    fits64: 'No: a 64 GB DGX Spark leaves it out, its memory was measured on a 128 GB box only.',
    load: { cockpit: 'about 9 to 10 min the first time, 219 s once its kernels are built, after a first Load that fetches 64 GB with its image', prepare: 'qwen4-35b', target: 'qwen4-35b' },
    receipt: { method: "the lane's unit as v1.62.0 installs it, loaded as the cockpit loads it, 2026-12-04, GPU clock free, and Artificial Analysis's model pages, read the same day", source: 'docs/qwen4-35b-lane.md', href: gh('docs/qwen4-35b-lane.md') },
  },
  {
    id: '27b', slug: 'qwen3-8-27b', name: 'Qwen3.8 27B', maker: 'Qwen', logo: '/img/logos/qwen.svg', hue: '#8c6cff',
    kind: 'Text and code, a 1M-token window',
    about: "Qwen's 27B in NVFP4 (RadixArk's build), served by SGLang 1.0.0 with a DFlash2 drafter, with a window of a million tokens.",
    value: '74.1 to 77.4', unit: 'tok/s', what: 'greedy median in two runs, one request, the GPU clock capped at 2,000 MHz (2026-12-02)',
    facts: ['120.2 tok/s in all at 4 requests and 155.6 at 8 on 1,024-token prompts, the same day', 'A window of a million tokens', 'GSM8K 99.2% on 250 problems, on SGLang 1.0.0 (2026-12-02)'],
    build: 'NVFP4 (RadixArk) with a DFlash2 drafter, on SGLang 1.0.0',
    fits64: 'Yes, without the 1M window: two requests at a time, 59,625 tokens of KV (one prompt of up to 54,855 tokens), 67.2 tok/s greedy median, measured at a 64 GB budget on the reference box.',
    load: { target: 'stock', variants: 'fp8, uncensored, uncensored-fp8' },
    receipt: { method: './bench/bench.sh, two runs, and 4 and 8 requests of 1,024 tokens in and 512 out, on the lane v1.61.0 serves, 2026-12-02, the GPU clock capped at 2,000 MHz', source: 'BENCHMARKS.md', href: gh('docs/BENCHMARKS.md') },
  },
  {
    id: 'flash', slug: 'qwen3-8-flash-next-176b', name: 'Qwen3.8 Flash-Next', maker: 'Qwen', logo: '/img/logos/qwen.svg', hue: '#38bdf8',
    kind: 'A 176B mixture of experts on one box',
    about: "Qwen's 176B mixture of experts in NVFP4 on one box, at its full 262K window: its 47.7 GiB FP8 N-gram table lives in a sparse file on the local NVMe, so the memory goes to the weights and a real KV cache.",
    value: '47.9', unit: 'tok/s', what: 'on code, with FLASH_TIER=context',
    facts: ['A 262K-token window', 'GSM8K 97.41% on 1,314 problems', 'HumanEval 95.73%, MMLU 90.8%'],
    build: 'NVFP4 (RadixArk) with NEXTN speculation, on SGLang nightly 53295c6',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { target: 'flash', variants: 'flash-nvda, flash-uncensored' },
    receipt: { method: 'the flash lane campaign', source: 'docs/flash-lane.md', href: gh('docs/flash-lane.md') },
  },
  {
    id: 'flash-local', slug: 'flash-fp4-local', name: 'Qwen3.8 Flash-Next FP4-Local', maker: 'NVIDIA', logo: '/img/logos/nvidia.svg', hue: '#22d3ee',
    kind: 'The FP4 build of the flash model',
    about: "NVIDIA's FP4 build of the Flash-Next, on vLLM: the flash lane's quality in about half its disk, with twice its KV cache, and a window of a million tokens as an option.",
    value: '55.4', unit: 'tok/s', what: 'greedy median, at the xhigh effort',
    facts: ['At lean, its default since v1.46.4: 47.4 tok/s alone, 106.6 in all at 8 streams', 'GSM8K 97.64% on 1,314 problems', 'About half the disk of the flash lane'],
    build: 'FP4-Local (NVIDIA), on vLLM b12x build 8244d1c',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: '17 to 19 minutes to answer the first time, about 5 and a half after', prepare: 'flash-local', target: 'flash-local' },
    titleFact: '55.4 tok/s',
    receipt: { method: './bench/bench.sh at the xhigh effort', source: 'docs/flash-local-lane.md', href: gh('docs/flash-local-lane.md') },
  },
  {
    id: 'flash-unsloth', slug: 'flash-unsloth-gguf', name: 'Qwen3.8 Flash-Next Unsloth GGUF', maker: 'Unsloth', logo: '/img/logos/unsloth.svg', hue: '#c084fc',
    kind: 'The GGUF build of the flash model, on llama.cpp',
    about: "Unsloth's dynamic GGUF of the Flash-Next (UD-Q4_K_XL), served by llama.cpp with an n-gram lookup and a DFlash2 draft: two requests of 262,144 tokens at once, or one of a million.",
    value: '64.1', unit: 'tok/s', what: 'greedy median, one request',
    facts: ['GSM8K 98.8% on 250 problems, through the proxy', 'Two requests of 262,144 tokens at once, or one of 1,048,576', "An agent's next turn from its cache: 33 to 50 tokens computed again"],
    build: "Unsloth's UD-Q4_K_XL GGUF with ggml-org's DFlash2 draft, on llama.cpp b12316",
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: '4 to 5 minutes the first time from a USB disk, under a minute after', prepare: 'flash-unsloth', target: 'flash-unsloth' },
    titleFact: '64.1 tok/s',
    receipt: { method: './bench/bench.sh', source: 'docs/flash-unsloth-lane.md', href: gh('docs/flash-unsloth-lane.md') },
  },
  {
    id: 'bolt', slug: 'nemotron-3-5-bolt', name: 'Nemotron 3.5 Bolt', maker: 'NVIDIA', logo: '/img/logos/nvidia.svg', hue: '#84cc16',
    kind: 'A 74B that reads images and video',
    about: "NVIDIA's 74B that reads images and video, in a 24 GB checkpoint, on vLLM with its drafter.",
    value: '140', unit: 'tok/s', what: 'rewriting code, one request, reasoning off',
    facts: ['201.2 tok/s in all at 16 streams', 'Reads images and video', 'The lane a 64 GB Spark serves first'],
    build: 'with its drafter, on vLLM nightly 77154ca6 + b12x 1.5.1',
    fits64: 'Yes, it is the lane a 64 GB box serves: 110.8 tok/s greedy median and 667,874 tokens of KV, measured at a 64 GB budget on the reference box.',
    load: { cockpit: 'about 8 minutes to answer', prepare: 'nemotron', target: 'nemotron' },
    receipt: { method: 'the Bolt lane campaign', source: 'docs/nemotron-lane.md', href: gh('docs/nemotron-lane.md') },
  },
  {
    id: 'super', slug: 'nemotron-3-5-super-vl', name: 'Nemotron 3.5 Super VL', maker: 'NVIDIA', logo: '/img/logos/nvidia.svg', hue: '#eab308',
    kind: 'A 120B with vision and a 1M-token window',
    about: "NVIDIA's 120B with vision and a window of a million tokens, on vLLM with its drafter.",
    value: '69.5', unit: 'tok/s', what: 'rewriting code, one request, reasoning off',
    facts: ['81.7 tok/s in all at 4 streams', 'A window of a million tokens', 'Reads images and video'],
    build: 'with its drafter, on vLLM nightly 77154ca6 + b12x 1.5.1',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: 'about 9 to 11 minutes to answer', prepare: 'nemotron-super', target: 'nemotron-super' },
    receipt: { method: 'the Super VL lane campaign', source: 'docs/nemotron-super-lane.md', href: gh('docs/nemotron-super-lane.md') },
  },
  {
    id: 'ornith', slug: 'ornith-1-5-122b', name: 'Ornith 1.5 122B', maker: 'Ornith AI', logo: '/img/logos/ornith.svg', hue: '#f87171',
    kind: 'A 122B mixture of experts with vision',
    about: "Ornith AI's 122B mixture of experts with vision and a window of a million tokens, in NVFP4 on vLLM with its MTP head.",
    value: '42.4', unit: 'tok/s', what: 'greedy median, one request',
    facts: ['90.0 tok/s in all at 8 streams on five real jobs', 'GSM8K 98.8% on 250 problems, on a second GX10', 'A window of a million tokens'],
    build: 'NVFP4 with its MTP head, on vLLM b12x build 8244d1c',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: '5 and a half minutes the first time, 2 to 4 after', prepare: 'ornith-122b', target: 'ornith-122b' },
    receipt: { method: './bench/bench.sh', source: 'docs/ornith-lane.md', href: gh('docs/ornith-lane.md') },
  },
  {
    id: 'kolibri', slug: 'kolibri-1', name: 'Kolibri-1', maker: 'Aleph Alpha', logo: '/img/logos/alephalpha.svg', hue: '#34d399',
    kind: 'German and English',
    about:
      "Aleph Alpha's model for German and English, in its official FP8 weights on vLLM. It needs about 102 GB of disk, installed on demand. " +
      'Aleph Alpha renamed it Bienenelfe-1 on Hugging Face in December 2026: the old name redirects to the new one, and the lane ' +
      'goes on fetching its pinned revision under the old name.',
    value: '48.0', unit: 'tok/s', what: 'one request',
    facts: ['121.9 tok/s at 4 streams', '165.8 at 8, 202.0 at 16', "Aleph Alpha's FP8 weights", 'Named Bienenelfe-1 on Hugging Face since December 2026, where the old name redirects'],
    build: "FP8, on vLLM 0.29.0 with Aleph Alpha's plugin 1.0.0",
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { cockpit: 'about 10 minutes to answer', prepare: 'kolibri', target: 'kolibri' },
    receipt: { method: 'the Kolibri lane campaign', source: 'docs/kolibri-lane.md', href: gh('docs/kolibri-lane.md') },
  },
  {
    id: 'image', slug: 'qwen-image-2-1', name: 'Qwen-Image 2.1', maker: 'Qwen', logo: '/img/logos/qwen.svg', hue: '#f472b6',
    kind: 'Images from a prompt',
    about: "Qwen's image model on SGLang. Its Turbo, Qwen's eight-step distillation of the same model, is a second checkpoint of the lane.",
    value: '7.5', unit: 's', what: 'with its Turbo, per 1024×1024 image',
    facts: ['34.3 s at 40 steps without it', 'The Turbo fetches 32.5 GB at its first switch', 'On the same box as the text lanes'],
    build: 'on SGLang Diffusion 0.5.21',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { prepare: 'image', target: 'image', variants: 'image-turbo' },
    titleFact: '7.5 s per image, measured',
    local: { port: 30020, view: 'Image' },
    receipt: { method: '1024×1024, timed on the box', source: 'docs/image-lane.md', href: gh('docs/image-lane.md') },
  },
  {
    id: 'image-h3', slug: 'minimax-h3-image', name: 'MiniMax-H3-Image', maker: 'MiniMax', logo: '/img/logos/minimax.svg', hue: '#fbbf24',
    kind: 'Text to image and image editing, in six steps',
    about:
      "MiniMax's MiniMaxAI/MiniMax-H3-Image, text to image and image editing with up to ten references in six steps, from 2048×2048 to about " +
      "16.9 megapixels, served by SGLang Diffusion from SGLang's main branch in a venv of its own on 127.0.0.1:30026, with MiniMax-H3's text " +
      "encoder, the video lane's, under the MiniMax H3 Community License with the same Excluded Territories. Its licence, the MiniMax-H3-Image " +
      'Community License, is not granted in the European Union, the United Kingdom, South Korea or the United States.',
    value: '15.6', unit: 's', what: 'for a 2048×2048 image, end to end, 2026-11-11',
    facts: [
      '4736×3552 in 81.1 s and 6272×2688 in 82.3 s, same trial, 2026-11-11',
      'An edit at 2048×2048 with one 1024-pixel reference in 23.6 s (37.6 s with a 2048-pixel one), 2026-11-11',
      'Through the cockpit, the GPU clock capped at 2,000 MHz, 2026-11-19 (v1.50.0): ready 493 s after its Load, a 2048×2048 image in 20 s',
      'Holds 92.3 GB at its peak, 2026-11-11: it runs alone on the box',
      "84 GB of disk beside the video lane, 151 GB without it: its text encoder is the video lane's, the same files",
      'Its licence, the MiniMax-H3-Image Community License, is not granted in the EU, the UK, South Korea or the US (its Excluded Territories: definition 5 and clause V.4 of its LICENSE)',
      'Elsewhere, MiniMax\'s written authorization is needed above USD 1 million of annual revenue or for a service hosted for third parties, and a commercial product displays the name "MiniMax-H3-Image"',
    ],
    build: "on SGLang Diffusion, SGLang's main at 49f1a44ee348 with the sglang[diffusion] 0.5.23 wheel, in a venv of its own",
    fits64: 'No: a 64 GB DGX Spark is refused.',
    load: { cockpit: 'ready 493 s after its Load, 2026-11-19, the GPU clock capped at 2,000 MHz', prepare: 'image-h3', target: 'image-h3' },
    titleFact: 'a 2048×2048 image in 15.6 s',
    local: { port: 30026, view: 'Image' },
    receipt: { method: "study G8, 2026-11-11, end to end, one image at a time, at the lane's SGLang commit, in the DGX Spark recipe's container, and the v1.50.0 proof through the cockpit on 2026-11-19 with the GPU clock capped at 2,000 MHz", source: 'docs/image-h3-lane.md', href: gh('docs/image-h3-lane.md') },
  },
  {
    id: 'video', slug: 'minimax-h3', name: 'MiniMax-H3', maker: 'MiniMax', logo: '/img/logos/minimax.svg', hue: '#fb923c',
    kind: 'Video with sound',
    about: "MiniMax's video model, which makes the sound with the picture, served with the SGLang cookbook's MiniMax-H3 recipe as upstream wrote it.",
    value: '126.2 to 127.9', unit: 's', what: 'with the Turbo adapter, for 4 s of 480P video',
    facts: ['622.8 to 632.5 s at 50 steps without it', 'Sound made with the picture', 'From a sentence'],
    build: 'on SGLang Diffusion 0.5.21',
    fits64: 'No: it needs a 128 GB DGX Spark.',
    load: { prepare: 'video', target: 'video' },
    titleFact: '4 s of video in 126.2 to 127.9 s',
    local: { port: 30022, view: 'Video' },
    receipt: { method: '4 s at 480P, timed on the box', source: 'docs/video-lane.md', href: gh('docs/video-lane.md') },
  },
  {
    id: 'transcribe', slug: 'nemotron-transcribe', name: 'Nemotron Transcribe', maker: 'NVIDIA', logo: '/img/logos/nvidia.svg', hue: '#2dd4bf',
    kind: 'Speech to text on the GPU, on a port of its own',
    about:
      "NVIDIA's Nemotron-3.5-Transcribe-30B-A4B, in mradermacher's GGUF Q8_0 (35 GB of weights) with its F16 projector, " +
      "served by llama.cpp's own server on a port of its own, 30036, answering /v1/audio/transcriptions and the " +
      '/v1/realtime websocket. No chat route, and the proxy on :30001 does not relay it: programs on the box ask it on ' +
      'its port with the box key.',
    value: '2.76', unit: '% WER', what: 'French, 20 excerpts, 2026-11-14, GPU clock capped at 2,000 MHz',
    facts: [
      'Real time factor 0.096 in French (291 s of audio) and 0.099 in English (92 s), 2026-11-14, the GPU clock capped at 2,000 MHz, about ten times faster than real time',
      'Four requests in parallel, same trial: 8 excerpts, 124 s of audio in 6.0 s, 20.5 times real time, the GPU clock capped at 2,000 MHz',
      'Ready in 15 s once its files are on disk, 81 GiB available (76 at the lowest), same trial',
      'English WER 0.40 % over 10 excerpts, French WER 2.76 % over the 20-excerpt set, same trial',
      "Half the WER of the speech lane's best CPU recognizer (5.6 % on the same excerpts)",
    ],
    build: "GGUF Q8_0 (mradermacher's build) with its F16 projector, on llama.cpp b12316, the Unsloth GGUF lane's image, pinned by digest",
    fits64: 'No: a 64 GB DGX Spark refuses it before anything is fetched, 37 GB of weights do not hold there.',
    load: { cockpit: '15 s to answer once its files are on disk, after a first Load that fetches 37 GB', prepare: 'transcribe', target: 'transcribe' },
    local: { port: 30036, view: 'Lanes' },
    receipt: { method: 'the trial of 2026-11-14, the GPU clock capped at 2,000 MHz, the 27B stopped', source: 'docs/transcribe-lane.md', href: gh('docs/transcribe-lane.md') },
  },
  {
    id: 'lfm25', slug: 'lfm2-5-24b-a2b', name: 'LFM2.5 24B-A2B', maker: 'Liquid AI', logo: '/img/logos/liquid.svg', hue: '#6366f1',
    kind: 'A 24B hybrid mixture of experts with its draft',
    about:
      "Liquid AI's LFM2.5 24B-A2B, 24B parameters with about 2B active per token, in Liquid AI's FP8 build with its own " +
      'DSpark draft, served by SGLang in the 27B lane image as model lfm2.5-24b-a2b, behind the proxy on :30001, at its ' +
      'window of 131,072 tokens. It reasons before every answer: its template opens a thought itself and reads no switch.',
    value: '102.2', unit: 'tok/s', what: 'one stream, 2026-11-19, GPU clock capped at 2,000 MHz',
    facts: [
      '389.2 tok/s in all at 8 requests at once, 2026-11-19, through the proxy, the GPU clock capped at 2,000 MHz',
      "GSM8K 0.912 on 250 questions, 2026-11-14, without the lane's parsers, the GPU clock capped at 2,000 MHz, where the 27B lane scores 99.2 % on the same questions",
      'A window of 131,072 tokens',
      "opencode succeeded once in five tries on 2026-11-19: the model asks to read a file at an invented absolute path outside opencode's working directory, and opencode refuses it",
      'LFM Open License v1.0: no commercial use for a legal entity with an annual revenue of 10 million US dollars or more',
    ],
    build: "Liquid AI's FP8 checkpoint with its DSpark draft, on SGLang 1.0.0 in the 27B lane's image since v1.61.0 (its numbers here were measured on 0.5.22)",
    fits64: 'No: a 64 GB box leaves the lane out. Its trial left 24 GiB available at its lowest on a 128 GB box, and no measurement was made on a 64 GB one.',
    load: { cockpit: 'about 5 minutes to answer the first time, 292 s on 2026-11-19', prepare: 'lfm25', target: 'lfm25' },
    receipt: { method: 'the lane as it ships, 2026-11-19, through the proxy (1,024 tokens in, at most 512 out), the GPU clock capped at 2,000 MHz', source: 'docs/lfm25-lane.md', href: gh('docs/lfm25-lane.md') },
  },
  {
    id: 'lfm3', slug: 'lfm3-1-7b', name: 'LFM3 1.7B', maker: 'Liquid AI', logo: '/img/logos/liquid.svg', hue: '#c084fc',
    kind: 'A 1.7B hybrid model made for local agents',
    about:
      "Liquid AI's LFM3 1.7B, a small hybrid of short convolutions and attention post-trained for agent harnesses, in " +
      "Liquid AI's NVFP4 build, served by vLLM's own nightly image (commit 60bd6dd, no release carries it yet) as model " +
      'lfm3-1.7b, behind the proxy on :30001, at its whole window of 262,144 tokens. Liquid AI does not recommend it for ' +
      'agentic coding or complex multi-step reasoning.',
    value: '90.7', unit: 'tok/s', what: 'one stream, 2026-11-19, GPU clock capped at 2,000 MHz',
    facts: [
      '732.2 tok/s in all at 8 requests at once, 2026-11-19, through the proxy, the GPU clock capped at 2,000 MHz',
      '3,911.8 tok/s in all at 128 requests at once, vllm bench serve, 2026-11-16, with no memory share set (the lane serves at 0.75), the GPU clock capped at 2,000 MHz',
      'GSM8K 0.896 on 250 questions, 2026-11-16, with no memory share set, the GPU clock capped at 2,000 MHz',
      "A window of 262,144 tokens, and 99 to 100 % of an agent's next turn served from the prefix cache, 2026-11-16, with no memory share set",
      'LFM Open License v1.0: no commercial use for a legal entity with an annual revenue of 10 million US dollars or more',
    ],
    build: "Liquid AI's NVFP4 checkpoint, on vLLM's nightly of commit 60bd6dd, pinned by digest",
    fits64: 'No: a 64 GB box leaves the lane out, no memory share was measured there.',
    load: { cockpit: 'about 2 minutes to answer once its image is pulled, 133 s on 2026-11-19', prepare: 'lfm3', target: 'lfm3' },
    receipt: { method: 'the base campaign of 2026-11-16 and the lane as it ships on 2026-11-19, through the proxy, the GPU clock capped at 2,000 MHz', source: 'docs/lfm3-lane.md', href: gh('docs/lfm3-lane.md') },
  },
  {
    id: 'inkling', slug: 'inkling-2-mini', name: 'Inkling 2 Mini', maker: 'Thinking Machines', logo: '/img/logos/thinkingmachines.svg', hue: '#94a3b8',
    kind: 'A window of a million tokens, held whole, with images',
    about:
      "Thinking Machines' Inkling 2 Mini, a looped mixture of experts of 26.4B parameters with 3.4B active per token, text " +
      'and images in, served by SGLang from the image its cookbook gives the model, with the DSpark draft head of its ' +
      'checkpoint, at its window of 1,048,576 tokens.',
    value: '62.6', unit: 'tok/s', what: "greedy median of two runs, the lane's own unit at its share of 0.76, 2026-11-24, GPU clock capped at 2,000 MHz",
    facts: [
      'Ready 163 to 226 s after its start, with a KV cache of 1,197,056 tokens, more than its whole window, under the flags it has since v1.60.0, 2026-12-01',
      '48 agents at once for 30 min: 161.8 tok/s in all and no failed turn, 2026-12-01, the GPU clock capped at 2,000 MHz',
      'A needle found in a prompt of 960,037 tokens, 2026-11-24, the GPU clock capped at 2,000 MHz',
      "GSM8K 0.980 on 250 questions and HumanEval 0.976 on 164 problems, at the recipe's share of 0.45, 2026-11-22 to 24",
      "64.7 tok/s greedy median at the recipe's share of 0.45, against 72.3 for the 27B lane the same evening",
      '84.4 GiB of GPU memory once ready, 2026-11-24',
    ],
    build: "Thinking Machines' checkpoint with its DSpark draft head, on SGLang's nightly 03fde9cc, pinned by digest",
    fits64: 'No: a 64 GB DGX Spark leaves it out, its memory was measured on a 128 GB box only.',
    load: { cockpit: '163 to 226 s to answer on 2026-12-01, after a first Load that fetches 75 GB with its image', prepare: 'inkling', target: 'inkling' },
    receipt: { method: "the lane's own unit on 2026-11-24, its flags of v1.60.0 in a container on 2026-12-01 and the recipe's container of 2026-11-22 to 24", source: 'docs/inkling-lane.md', href: gh('docs/inkling-lane.md') },
  },
  {
    id: 'muse-glimmer', slug: 'muse-glimmer-1-5-30b', name: 'Muse Glimmer 1.5 30B', maker: 'Meta Models', logo: '/img/logos/meta-models.svg', hue: '#38bdf8',
    kind: 'Reasoning on text, images and video with a window of up to 1M tokens',
    about: 'Muse Glimmer 1.5 reads text, images and video. It reasons before every answer and lets you choose the memory shared by requests. These measurements use the Meta Models checkpoint.',
    value: '57.7', unit: 'tok/s', what: 'one request, greedy median of three runs on 2026-12-25',
    facts: [
      '354 tok/s in total with 16 requests writing code at once',
      '197 tok/s in total with 16 requests writing prose',
      'The default window allows 1,048,576 tokens per request. Concurrent requests share the available cache',
    ],
    build: 'NVFP4 weights with the DFlash-2 assistant on SGLang',
    fits64: 'No. This lane needs a 128 GB DGX Spark.',
    load: { prepare: 'muse-glimmer', target: 'muse-glimmer' },
    receipt: { method: 'GPU capped at 2,000 MHz, before the final two launch fixes, with a cache of 1,064,960 tokens', source: 'docs/muse-glimmer-lane.md', href: gh('docs/muse-glimmer-lane.md') },
  },
  {
    id: 'qwen4-35b-fp8', slug: 'qwen4-35b-a3b-fp8', name: 'Qwen4 35B-A3B FP8', maker: 'Qwen', logo: '/img/logos/qwen.svg', hue: '#a78bfa',
    kind: 'An optional FP8 model for text and images',
    about: 'This beta lane uses TensorFold and a DFlash2 draft. It supports up to 16 requests with a configured window of 524,288 tokens each. The default Qwen4 lane uses NVFP4 on SGLang.',
    value: '112.1', unit: 'tok/s', what: 'one request at a time, code and reasoning, greedy median over three runs',
    facts: [
      '49.6 tok/s on one stream of prose',
      '266.2 tok/s in total on a run with 16 requests. Throughput varied widely between runs',
      'These tests did not assess quality or fill the entire 524,288-token window',
    ],
    build: "Qwen's FP8 checkpoint with RadixArk's draft on TensorFold, based on the MiaAI-Lab recipe",
    fits64: 'No. This beta lane is available on 128 GB machines.',
    load: { cockpit: '61 GB for the checkpoint and draft, plus the engine image', prepare: 'qwen4-35b-fp8', target: 'qwen4-35b-fp8' },
    receipt: { method: 'bench.sh on the installed TensorFold service with pinned revisions before v1.65.0, GPU capped at 2,000 MHz', source: 'CHANGELOG.md (v1.65.0)', href: 'https://github.com/hasso5703/alzeo/blob/v1.73.11/CHANGELOG.md?plain=1#L1187-L1197' },
  },
  {
    id: 'deepseek-v41', slug: 'deepseek-v4-1-flash-1214', name: 'DeepSeek V4.1 Flash 1214', maker: 'DeepSeek', logo: '/img/logos/deepseek.svg', hue: '#60a5fa',
    kind: 'A beta lane for text, images and tools that needs the whole box',
    about: 'DeepSeek V4.1 Flash 1214 uses a 524,288-token window. The engine reads the Engram tables from disk as needed. Loading it also stops embeddings, OCR and speech.',
    value: '32.2', unit: 'tok/s', what: 'one request, median of three decode runs with the GPU capped at 2,000 MHz',
    facts: [
      'The first token arrived in 0.47 to 0.50 s',
      '1,434 tok/s reading a prompt of 518,269 tokens from a setup with the Engram tables on NVMe',
      'Allow 322 GB of disk space for the lane and up to 16 GiB more while it runs',
    ],
    build: "Baekpica's hVQ pack on ds4-dfm-rs",
    fits64: 'No. The model alone occupies 105.8 GiB.',
    load: { prepare: 'deepseek-v41', target: 'deepseek-v41' },
    receipt: { method: 'pinned files and engine settings, 2026-12-16 and 2026-12-17, with the Engram tables on the internal NVMe drive', source: 'docs/deepseek-v41-lane.md', href: gh('docs/deepseek-v41-lane.md') },
  },
  {
    id: 'cyber-frost-35b', slug: 'cyber-frost-35b-fp8', name: 'Cyber-Frost 35B FP8', maker: 'Blackfrost AI', logo: '/img/logos/blackfrost.svg', hue: '#67e8f9',
    kind: 'An optional Qwen4 variant for authorized security research',
    about: 'This beta lane runs a Qwen4-35B-A3B variant on TensorFold. The publisher reports reducing its refusals. It runs only when explicitly selected.',
    value: '135.7', unit: 'tok/s', what: 'one request at a time, code and reasoning, greedy median over three runs',
    facts: [
      '52.3 tok/s on one stream of prose',
      '523.6 tok/s in total on a run with 16 requests. Throughput varied widely between runs',
      'These tests did not assess quality or fill the entire 524,288-token window',
    ],
    build: "FP8 weights with Qwen's tokenizer and a DFlash2 draft on TensorFold, based on the MiaAI-Lab recipe",
    fits64: 'No. This beta lane is available on 128 GB machines.',
    load: { cockpit: '62 GB for the checkpoint, draft and tokenizer, plus the engine image', prepare: 'cyber-frost-35b', target: 'cyber-frost-35b' },
    receipt: { method: 'bench.sh on the installed TensorFold service with pinned revisions before v1.65.0, GPU capped at 2,000 MHz', source: 'CHANGELOG.md (v1.65.0)', href: 'https://github.com/hasso5703/alzeo/blob/v1.73.11/CHANGELOG.md?plain=1#L1187-L1197' },
  },
  {
    id: 'embeddings', slug: 'pplx-embed-v1-0-6b', name: 'pplx-embed v1 0.6B', maker: 'Perplexity', logo: '/img/logos/perplexity.svg', hue: '#a3e635',
    kind: 'Embeddings of texts, on the CPU',
    about:
      "Perplexity's pplx-embed-v1-0.6b, 0.6B with mean pooling, served on the CPU by Alzeo's own server, its products in bf16 " +
      'on the ten A725 cores, behind the proxy on :30001 with the box key, answering /v1/embeddings. It never uses the GPU and ' +
      'can stay active with Nano. It cannot start while Qwen4 35B-A3B NVFP4 or DeepSeek V4.1 Flash 1214 is running or selected for boot.',
    value: '736 to 741', unit: 'tokens/s', what: '16 texts of 512 tokens in one request, on the ten A725 cores, 2026-12-02 (TEI, which served it until v1.61.0, made 368)',
    facts: [
      "1024 dimensions, cosine 0.99969 at the least with the int8 vectors of the model's ONNX export over 29 texts, every nearest neighbour the same",
      'Ready 7.1 s after its start, and 1.1 GiB of its own at the most beside its 2.3 GiB of weights, 2026-12-02',
      'Text embeddings can stay active with Mistral 5 Nano',
      'MIT',
    ],
    build: "Alzeo's own server (pplx-server.py) on the PyTorch of the 27B lane's SGLang image, pinned by digest, the weights at the pinned revision",
    fits64: 'No: a 64 GB DGX Spark refuses it, as every lane never run on one.',
    load: { cockpit: "its first Load fetches about 2.4 GB, and the 27B lane's image (about 17 GB) on a box that lacks it", install: './install.sh --with-embeddings' },
    beside: " runs on the CPU. Loading Qwen4 35B-A3B NVFP4 or DeepSeek V4.1 Flash 1214 stops it.",
    receipt: { method: "the lane's image with its unit's flags, the ten A725 cores at their work and nothing else running, 2026-12-02", source: 'docs/embed-lane.md', href: gh('docs/embed-lane.md') },
  },
  {
    id: 'clipstral', slug: 'mistral-multimodal-embed-1b', name: 'Mistral Multimodal Embed 1B', maker: 'Mistral AI', logo: '/img/logos/mistral.svg', hue: '#ff8a3d',
    kind: 'Embeddings of texts and images in one space, on the CPU',
    about:
      "Mistral's Multimodal Embed 1B (codename Clipstral), 1.24B parameters, gives texts and images vectors of one space of " +
      "1,024 dimensions: a sentence finds the photos it describes. Served by this project's own server on the CPU, behind " +
      'the proxy on :30001 with the box key, in the shape of Mistral\'s own embeddings API. It cannot run at the same time as Mistral 5 Nano or DeepSeek V4.1 Flash 1214.',
    value: '1.2', unit: 'photos/s', what: 'indexing photos, 8 a request, on the ten A725 cores, 2026-12-01',
    facts: [
      '1,024 tokens/s when indexing texts, 0.91 s for one photo, ready in 7 to 9 s, 2026-12-01',
      "Its vectors are the published code's: cosine 0.9999 or more on 60 pictures, the same rankings, 2026-12-01",
      'A query of 12 words answers in 0.34 s in the middle of an indexing, 2026-12-01',
      '6.4 GiB of memory at its highest, 2026-12-01',
      'Apache-2.0. Documents, OCR-heavy content and code are out of its scope, by its card',
    ],
    build: "Mistral's checkpoint at its pinned revision, on this project's own server and the torch of the 27B lane's image, pinned by digest",
    fits64: 'No: a 64 GB DGX Spark refuses it, as every lane never run on one.',
    load: { cockpit: 'its first Load fetches about 2.5 GB on a box that has the 27B lane', install: './install.sh --with-clipstral' },
    beside: " runs on the CPU. It cannot run at the same time as Mistral 5 Nano or DeepSeek V4.1 Flash 1214.",
    receipt: { method: "the lane's image with its unit's flags, nothing else running, 2026-12-01", source: 'docs/clipstral-lane.md', href: gh('docs/clipstral-lane.md') },
  },
  {
    id: 'ocr', slug: 'ovisocr3', name: 'OvisOCR3', maker: 'ATH-MaaS', logo: '/img/logos/ovis.svg', hue: '#e7b77a',
    kind: 'Document recognition on the GPU',
    about:
      "ATH-MaaS's OvisOCR3, 0.8B parameters built on Qwen3.5 (Apache-2.0), reads a page as Markdown: its text in reading order, " +
      'its tables, its formulas in LaTeX, each block placed on the page, and the values of fields named in advance. It reads ' +
      "PDFs, scans and photos, served by SGLang 1.0.0 on the GPU behind this project's own front on a port of its own (30032), " +
      "in the cockpit's OCR view and on Mistral's /v1/ocr, which the proxy on :30001 relays with the box key. It can share the GPU with " +
      'compatible models if enough memory is available. It cannot run at the same time as Mistral 5 Nano or DeepSeek V4.1 Flash 1214.',
    value: '0.67', unit: 'pages/s', what: 'alone, eight pages at a time as the lane reads them, on a bench of 40 pages, the GPU clock capped at 2,000 MHz, 2026-12-02',
    facts: [
      '0.22 pages a second, eight at a time, beside the 27B under 24 agents of 4 turns, with no error, 2026-12-02; the 27B went from 103.4 to 41.7 tok/s while it read',
      'On the bench of 40 pages (30 clean, 10 degraded scans): 0.01 % of characters wrong on clean text and 0.02 % on scans, every invoice and table cell exact, formulas at 0.9535, 2026-12-02',
      '10.7 GiB once ready beside the 27B, 12.4 GiB at its peak reading eight pages at once, ready in 77 s, 2026-12-02',
      'PDFs and pictures (PNG, JPEG, WebP, TIFF), 1,000 pages and 64 MiB a document at the most; Office files are not read',
      'Apache-2.0',
    ],
    build: "ATH-MaaS's checkpoint at its pinned revision, on SGLang 1.0.0's image (the 27B lane's), pinned by digest, behind this project's own front",
    fits64: 'No: a 64 GB DGX Spark refuses it, as every lane never run on one.',
    load: { cockpit: "its first Load fetches the model (1.7 GB), its PDF reader and, on a box without the 27B lane's image, SGLang's image (16.8 GB to download); it starts in 77 s", install: './install.sh --with-ocr' },
    api: { view: 'OCR', route: '/v1/ocr' },
    beside: " can share the GPU when memory permits. It cannot run at the same time as Mistral 5 Nano or DeepSeek V4.1 Flash 1214.",
    receipt: { method: "the lane beside the 27B as v1.61.0 serves it, under 24 agents of 4 turns, 2026-12-02, and alone on a bench of 40 pages, the GPU clock capped at 2,000 MHz, the same day", source: 'docs/ocr-lane.md', href: gh('docs/ocr-lane.md') },
  },
];
