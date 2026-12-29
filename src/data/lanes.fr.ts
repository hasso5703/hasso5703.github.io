import { lanes, type Lane } from './lanes';
import type { Lang } from '../i18n/ui';

// The French text of each lane, by slug. Only text lives here: the numbers of `value`, the units, names, slugs, hues,
// commands, ports and sources come from lanes.ts, so they cannot differ between the two languages. The numbers
// inside these sentences are the English ones in French form, and scripts/check-i18n.py compares them page by page.
type Text = {
  kind: string;
  about: string;
  what: string;
  facts: string[];
  build: string;
  fits64: string;
  cockpit?: string;
  titleFact?: string;
  beside?: string;
  method: string;
};

const NO_64 = 'Non : il lui faut un DGX Spark de 128 Go.';

const fr: Record<string, Text> = {
  'mistral-5-nano': {
    kind: "Les poids d'origine de Mistral, deux fois plus vite que son moteur de préversion, un million de jetons par requête",
    about:
      "La préversion Mistral 5 Nano de Mistral AI (NemoChonk-Nano-95B-A7B-Preview, sous la Mistral 5 Ecosystem Open-Weight License, publiée le " +
      "2026-12-17, préentraînée avec NVIDIA), un mélange d'experts de 95,2B paramètres dont 6,7B actifs par jeton, texte et images en entrée, " +
      "servie par Alzeo GB10 Engine\u00a0: le fork vLLM de Mistral avec les noyaux CUDA d'Alzeo pour le GB10 et pour ce modèle, les poids et les " +
      "formats d'origine de Mistral, le même cache KV en FP8 que le moteur de Mistral, et un brouillon qui propose trois jetons que le modèle " +
      "complet vérifie, jusqu'à 1\u00a0048\u00a0576\u00a0jetons par requête et 32 requêtes à la fois.",
    what: 'un flux à la température 1, médiane de trois moyennes sur six tâches, 2026-12-21, horloge GPU plafonnée à 2\u00a0000\u00a0MHz',
    facts: [
      "29,49\u00a0tok/s sur un flux pour le moteur de préversion de Mistral, son fork vLLM, dans les mêmes conditions, et 29,35 contre 58,95 sur un deuxième démarrage, 2026-12-21, horloge GPU plafonnée à 2\u00a0000\u00a0MHz",
      "325,49\u00a0tok/s en tout avec exactement 32 requêtes à la fois, contre 254,31 pour le moteur de préversion, le premier contenu en 5,12\u00a0s médianes contre 8,27\u00a0s, le même plafond",
      "Jusqu'à 32 requêtes partagent un cache KV de 4\u00a0779\u00a0587\u00a0jetons dans le profil 1M Maximum, chacune jusqu'à 1\u00a0048\u00a0576\u00a0jetons",
      "Face au moteur de Mistral, avec les mêmes prompts, graines et limites\u00a0: GSM8K 97,46\u00a0% contre 97,27\u00a0%, HumanEval 97,56\u00a0% des deux côtés, MMLU 78,60\u00a0% contre 78,95\u00a0%, Tool Eval Bench en mode difficile 94,04\u00a0% contre 91,74\u00a0%, vision 100\u00a0% des deux côtés, IFEval strict 89,37\u00a0% contre 90,67\u00a0%, 2026-12-22",
      "Probabilités du jeton suivant sur 400 extraits\u00a0: les dix contrôles de fidélité passent face au moteur de Mistral",
      "Les poids MXFP4 de Mistral inchangés\u00a0: inverser les dispositions des noyaux redonne les 50\u00a0918\u00a0326\u00a0272 valeurs et les 1\u00a0500\u00a0413\u00a0952 échelles",
      "Prête 136 à 144\u00a0s après son démarrage, sur trois démarrages, 2026-12-21",
    ],
    build: "Le checkpoint de Mistral (révision 8b1fcd46) sur Alzeo GB10 Engine, un paquet binaire seul, épinglé par son empreinte (ghcr.io/hasso5703/nano-gb10)",
    fits64: NO_64,
    cockpit: "environ 2 à 3\u00a0min une fois son environnement construit, après un premier Load qui le construit et récupère 63,3\u00a0Go de poids",
    method: "la lane telle que la v1.70.0 l'installe, sept démarrages le 2026-12-21 (trois d'Alzeo GB10 Engine, quatre du moteur de préversion de Mistral), horloge GPU plafonnée à 2\u00a0000\u00a0MHz, et les mesures de qualité du 2026-12-22",
  },
  'qwen4-35b-a3b': {
    kind: "Le niveau de Claude Opus 4.8 sur les benchmarks d'agents, une fenêtre d'un million de jetons",
    about:
      "Le Qwen4-35B-A3B de Qwen (Apache-2.0, publié le 2026-12-04), un mélange d'experts de 35B paramètres dont 3B actifs par " +
      "jeton, à côté d'une table d'embeddings n-grammes de 20B, texte, images et vidéo en entrée, servi par SGLang depuis " +
      "l'image que son cookbook donne à Qwen4, dans la version NVFP4 de RadixArk avec le brouillon DFlash2 de RadixArk, son " +
      "cache KV en FP8 tenant toute la fenêtre de 1\u00a0048\u00a0576\u00a0jetons.",
    what: 'un flux, médiane du code et du raisonnement (bench.sh, huit passages), la propre unité de la lane, 2026-12-04, horloge GPU libre',
    facts: [
      'Par sorte de texte, médianes de quatre passages\u00a0: 127,2\u00a0tok/s en raisonnement, 106,5 en code, 136,7 en maths à la température 0,6, 50,5 en prose libre, 2026-12-04, horloge GPU libre',
      '64,1, 132,1, 182,4 et 220,1\u00a0tok/s en tout à 1, 4, 8 et 16 requêtes (1\u00a0024\u00a0jetons en entrée, 512 en sortie), le même jour',
      "Prête 219\u00a0s après son démarrage une fois ses noyaux compilés, avec un cache KV de 1\u00a0309\u00a0760\u00a0jetons et 41 requêtes à la fois, le même jour",
      "Un prompt de 100\u00a0000\u00a0jetons prérempli en 24,3\u00a0s, et une aiguille trouvée à 900\u00a0000\u00a0jetons, 2026-12-04",
      "Sur les benchmarks d'agents d'Artificial Analysis\u00a0: 21,2\u00a0% sur Terminal-Bench 4.1 contre 21,7\u00a0% pour Claude Opus 4.8, 57,9\u00a0% sur AutomationBench-AA contre 45,6\u00a0%, un Elo de 1485 sur AA-Briefcase contre 1320, lus le 2026-12-04",
      'GSM8K 0,976 sur 250 questions, 2026-12-04',
    ],
    build: "Le checkpoint NVFP4 de RadixArk avec le brouillon DFlash2 de RadixArk, sur l'image qwen4 de SGLang, épinglée par son empreinte",
    fits64: "Non\u00a0: un DGX Spark de 64\u00a0Go la laisse de côté, sa mémoire n'a été mesurée que sur une machine de 128\u00a0Go.",
    cockpit: 'environ 9 à 10\u00a0min la première fois, 219\u00a0s une fois ses noyaux compilés, après un premier Load qui récupère 64\u00a0Go avec son image',
    method: "l'unité de la lane telle que la v1.62.0 l'installe, chargée comme le cockpit la charge, 2026-12-04, horloge GPU libre, et les pages des modèles d'Artificial Analysis, lues le même jour",
  },
  'qwen3-8-27b': {
    kind: 'Texte et code, une fenêtre de 1M de jetons',
    about:
      'Le 27B de Qwen en NVFP4 (la version de RadixArk), servi par SGLang 1.0.0 avec un modèle brouillon DFlash2, et ' +
      "une fenêtre d'un million de jetons.",
    what: 'médiane gloutonne sur deux passages, une requête, horloge GPU plafonnée à 2 000 MHz (2026-12-02)',
    facts: [
      '120,2 tok/s au total à 4 requêtes et 155,6 à 8 sur des prompts de 1 024 jetons, le même jour',
      "Une fenêtre d'un million de jetons",
      'GSM8K 99,2 % sur 250 problèmes, sur SGLang 1.0.0 (2026-12-02)',
    ],
    build: 'NVFP4 (RadixArk) avec un modèle brouillon DFlash2, sur SGLang 1.0.0',
    fits64:
      'Oui, sans la fenêtre de 1M : deux requêtes à la fois, 59 625 jetons de KV (un prompt de 54 855 jetons au ' +
      'plus), 67,2 tok/s en médiane gloutonne, mesurés avec un budget de 64 Go sur la machine de référence.',
    method: './bench/bench.sh, deux passages, et 4 et 8 requêtes de 1 024 jetons en entrée et 512 en sortie, sur la lane que sert la v1.61.0, 2026-12-02, horloge GPU plafonnée à 2 000 MHz',
  },
  'qwen3-8-flash-next-176b': {
    kind: "Un mélange d'experts de 176B sur une seule machine",
    about:
      "Le mélange d'experts de 176B de Qwen, en NVFP4 sur une seule machine, avec toute sa fenêtre de 262K : sa table " +
      'N-gram FP8 de 47,7 Gio vit dans un fichier creux sur le NVMe local, et la mémoire va aux poids et à un vrai cache KV.',
    what: 'sur du code, avec FLASH_TIER=context',
    facts: ['Une fenêtre de 262K jetons', 'GSM8K 97,41 % sur 1 314 problèmes', 'HumanEval 95,73 %, MMLU 90,8 %'],
    build: 'NVFP4 (RadixArk) avec la spéculation NEXTN, sur SGLang nightly 53295c6',
    fits64: NO_64,
    method: 'la campagne de la lane flash',
  },
  'flash-fp4-local': {
    kind: 'La version FP4 du modèle flash',
    about:
      'La version FP4 du Flash-Next par NVIDIA, sur vLLM : la qualité de la lane flash pour environ la moitié de son ' +
      "disque, avec deux fois son cache KV, et une fenêtre d'un million de jetons en option.",
    what: "médiane gloutonne, à l'effort xhigh",
    facts: [
      'À lean, son effort par défaut depuis la v1.46.4 : 47,4 tok/s seul, 106,6 au total sur 8 flux',
      'GSM8K 97,64 % sur 1 314 problèmes',
      'Environ la moitié du disque de la lane flash',
    ],
    build: 'FP4-Local (NVIDIA), sur vLLM b12x build 8244d1c',
    fits64: NO_64,
    cockpit: '17 à 19 minutes avant de répondre la première fois, environ 5 minutes et demie ensuite',
    // le titre sous 77 caractères (65 plus « | Alzeo ») : sans « , mesuré », que la page dit déjà
    titleFact: '55,4 tok/s',
    method: "./bench/bench.sh à l'effort xhigh",
  },
  'nemotron-3-5-bolt': {
    kind: 'Un 74B qui lit les images et la vidéo',
    about:
      'Le 74B de NVIDIA qui lit les images et la vidéo, dans un checkpoint de 24 Go, sur vLLM avec son modèle brouillon.',
    what: 'en réécriture de code, une requête, raisonnement désactivé',
    facts: ['201,2 tok/s au total sur 16 flux', 'Lit les images et la vidéo', "La lane qu'un Spark de 64 Go sert en premier"],
    build: 'avec son modèle brouillon, sur vLLM nightly 77154ca6 + b12x 1.5.1',
    fits64:
      "Oui, c'est la lane que sert une machine de 64 Go : 110,8 tok/s en médiane gloutonne et 667 874 jetons de " +
      'KV, mesurés avec un budget de 64 Go sur la machine de référence.',
    cockpit: 'environ 8 minutes avant de répondre',
    method: 'la campagne de la lane Bolt',
  },
  'nemotron-3-5-super-vl': {
    kind: 'Un 120B avec la vision et une fenêtre de 1M de jetons',
    about:
      "Le 120B de NVIDIA, avec la vision et une fenêtre d'un million de jetons, sur vLLM avec son modèle brouillon.",
    what: 'en réécriture de code, une requête, raisonnement désactivé',
    facts: ['81,7 tok/s au total sur 4 flux', "Une fenêtre d'un million de jetons", 'Lit les images et la vidéo'],
    build: 'avec son modèle brouillon, sur vLLM nightly 77154ca6 + b12x 1.5.1',
    fits64: NO_64,
    cockpit: 'environ 9 à 11 minutes avant de répondre',
    method: 'la campagne de la lane Super VL',
  },
  'flash-unsloth-gguf': {
    kind: 'La version GGUF du modèle flash, sur llama.cpp',
    about:
      "Le GGUF dynamique d'Unsloth du Flash-Next (UD-Q4_K_XL), servi par llama.cpp avec une recherche par n-grammes et " +
      "un brouillon DFlash2 : deux requêtes de 262 144 jetons à la fois, ou une d'un million.",
    what: 'médiane gloutonne, une requête',
    facts: [
      'GSM8K 98,8 % sur 250 problèmes, par le proxy',
      'Deux requêtes de 262 144 jetons à la fois, ou une de 1 048 576',
      "Le tour suivant d'un agent repris de son cache : 33 à 50 jetons recalculés",
    ],
    build: "Le GGUF UD-Q4_K_XL d'Unsloth avec le brouillon DFlash2 de ggml-org, sur llama.cpp b12316",
    fits64: NO_64,
    cockpit: '4 à 5 minutes la première fois depuis un disque USB, moins d\'une minute ensuite',
    // le titre sous 77 caractères (65 plus « | Alzeo ») : sans « , mesuré », que la page dit déjà
    titleFact: '64,1 tok/s',
    method: './bench/bench.sh',
  },
  'ornith-1-5-122b': {
    kind: "Un mélange d'experts de 122B avec la vision",
    about:
      "Le mélange d'experts de 122B d'Ornith AI, avec la vision et une fenêtre d'un million de jetons, en NVFP4 sur vLLM " +
      'avec sa tête MTP.',
    what: 'médiane gloutonne, une requête',
    facts: [
      '90,0 tok/s au total sur 8 flux, sur cinq vraies tâches',
      'GSM8K 98,8 % sur 250 problèmes, sur un second GX10',
      "Une fenêtre d'un million de jetons",
    ],
    build: 'NVFP4 avec sa tête MTP, sur vLLM b12x build 8244d1c',
    fits64: NO_64,
    cockpit: '5 minutes et demie la première fois, 2 à 4 ensuite',
    method: './bench/bench.sh',
  },
  'kolibri-1': {
    kind: 'Allemand et anglais',
    about:
      "Le modèle d'Aleph Alpha pour l'allemand et l'anglais, dans ses poids FP8 officiels sur vLLM. Il demande environ " +
      "102 Go de disque et s'installe à la demande. Aleph Alpha l'a renommé Bienenelfe-1 sur Hugging Face en décembre 2026 : " +
      "l'ancien nom redirige vers le nouveau, et la lane continue de récupérer sa révision épinglée sous l'ancien nom.",
    what: 'une requête',
    facts: ['121,9 tok/s sur 4 flux', '165,8 sur 8, 202,0 sur 16', "Les poids FP8 d'Aleph Alpha", "Nommé Bienenelfe-1 sur Hugging Face depuis décembre 2026, où l'ancien nom redirige"],
    build: "FP8, sur vLLM 0.29.0 avec le greffon 1.0.0 d'Aleph Alpha",
    fits64: NO_64,
    cockpit: 'environ 10 minutes avant de répondre',
    method: 'la campagne de la lane Kolibri',
  },
  'qwen-image-2-1': {
    kind: "Des images à partir d'un prompt",
    about:
      "Le modèle d'image de Qwen sur SGLang. Son Turbo, la distillation en huit étapes du même modèle par Qwen, est un " +
      'second checkpoint de la lane.',
    what: 'avec son Turbo, par image 1024×1024',
    facts: [
      '34,3 s à 40 étapes sans lui',
      'Le Turbo télécharge 32,5 Go à sa première bascule',
      'Sur la même machine que les lanes de texte',
    ],
    build: 'sur SGLang Diffusion 0.5.21',
    fits64: NO_64,
    titleFact: '7,5 s par image, mesuré',
    method: '1024×1024, chronométré sur la machine',
  },
  'minimax-h3-image': {
    kind: "Du texte vers l'image et de l'édition d'images, en six étapes",
    about:
      "Le MiniMaxAI/MiniMax-H3-Image de MiniMax, du texte vers l'image et de l'édition d'images avec jusqu'à dix références en six " +
      'étapes, de 2048×2048 à environ 16,9\u00a0mégapixels, servi par SGLang Diffusion depuis la branche main de SGLang dans un venv à lui ' +
      "sur 127.0.0.1:30026, avec l'encodeur de texte de MiniMax-H3, celui de la lane vidéo, sous la MiniMax H3 Community License avec " +
      "les mêmes territoires exclus. Sa licence, la MiniMax-H3-Image Community License, n'est pas accordée dans l'Union européenne, le " +
      'Royaume-Uni, la Corée du Sud ni les États-Unis.',
    what: 'pour une image 2048×2048, de bout en bout, 2026-11-11',
    facts: [
      '4736×3552 en 81,1\u00a0s et 6272×2688 en 82,3\u00a0s, même essai, 2026-11-11',
      'Une retouche en 2048×2048 avec une référence de 1024\u00a0pixels en 23,6\u00a0s (37,6\u00a0s avec une référence de 2048\u00a0pixels), 2026-11-11',
      "Par le cockpit, horloge GPU plafonnée à 2\u00a0000 MHz, 2026-11-19 (v1.50.0)\u00a0: prêt 493\u00a0s après son Load, une image 2048×2048 en 20\u00a0s",
      'Elle occupe 92,3\u00a0Go à son pic, 2026-11-11\u00a0: elle tourne donc seule sur la machine',
      "84\u00a0Go de disque à côté de la lane vidéo, 151\u00a0Go sans elle\u00a0: son encodeur de texte est celui de la lane vidéo, les mêmes fichiers",
      "Sa licence, la MiniMax-H3-Image Community License, n'est pas accordée dans l'UE, au Royaume-Uni, en Corée du Sud ni aux États-Unis (ses territoires exclus\u00a0: définition 5 et clause V.4 de sa LICENSE)",
      "Ailleurs, l'autorisation écrite de MiniMax est exigée au-delà de 1\u00a0million de dollars US de chiffre d'affaires annuel ou pour un service hébergé pour des tiers, et un produit commercial affiche le nom «\u00a0MiniMax-H3-Image\u00a0»",
    ],
    build: 'sur SGLang Diffusion, la main de SGLang au commit 49f1a44ee348 avec la roue sglang[diffusion] 0.5.23, dans un venv à lui',
    fits64: 'Non\u00a0: un DGX Spark de 64\u00a0Go est refusé.',
    cockpit: "prêt 493\u00a0s après son Load, 2026-11-19, horloge GPU plafonnée à 2\u00a0000 MHz",
    // le titre sous 77 caractères (65 plus « | Alzeo ») : sans « mesuré », que la page dit déjà
    titleFact: '2048×2048 en 15,6\u00a0s',
    method:
      "l'étude G8, 2026-11-11, de bout en bout, une image à la fois, au commit SGLang de la lane, dans le conteneur de la recette " +
      "DGX Spark, et la preuve de la v1.50.0 par le cockpit le 2026-11-19, horloge GPU plafonnée à 2\u00a0000 MHz",
  },
  'minimax-h3': {
    kind: 'De la vidéo avec le son',
    about:
      "Le modèle vidéo de MiniMax, qui fait le son avec l'image, servi avec la recette MiniMax-H3 du cookbook de SGLang, " +
      "telle que l'amont l'a écrite.",
    what: "avec l'adaptateur Turbo, pour 4 s de vidéo en 480P",
    facts: ['622,8 à 632,5 s à 50 étapes sans lui', "Le son fait avec l'image", "À partir d'une phrase"],
    build: 'sur SGLang Diffusion 0.5.21',
    fits64: NO_64,
    titleFact: '4 s de vidéo en 126,2 à 127,9 s',
    method: '4 s en 480P, chronométré sur la machine',
  },
  'nemotron-transcribe': {
    kind: 'De la parole en texte sur le GPU, sur un port à lui',
    about:
      "Le Nemotron-3.5-Transcribe-30B-A4B de NVIDIA, dans le GGUF Q8_0 de mradermacher (35\u00a0Go de poids) avec son " +
      "projecteur F16, servi par le propre serveur de llama.cpp sur un port à lui, le 30036, qui répond à " +
      "/v1/audio/transcriptions et au websocket /v1/realtime. Pas de route de chat, et le proxy du port 30001 ne le " +
      "relie pas\u00a0: les programmes sur la machine l'appellent sur son port avec la clé de la machine.",
    what: 'en français, 20 extraits, 2026-11-14, horloge GPU plafonnée à 2\u00a0000 MHz',
    facts: [
      "Facteur de temps réel 0,096 en français (291\u00a0s d'audio) et 0,099 en anglais (92\u00a0s), 2026-11-14, horloge GPU plafonnée à 2\u00a0000 MHz, soit environ dix fois plus vite que le temps réel",
      "Quatre requêtes en parallèle, même essai\u00a0: 8 extraits, 124\u00a0s d'audio en 6,0\u00a0s, 20,5 fois le temps réel, horloge GPU plafonnée à 2\u00a0000 MHz",
      "Prêt en 15\u00a0s une fois ses fichiers sur disque, 81\u00a0Gio disponibles (76 au plus bas), même essai",
      'WER anglais 0,40\u00a0% sur 10 extraits, WER français 2,76\u00a0% sur les 20 extraits, même essai',
      'La moitié du WER du meilleur reconnaisseur CPU de la lane de voix (5,6\u00a0% sur les mêmes extraits)',
    ],
    build: "GGUF Q8_0 (la version de mradermacher) avec son projecteur F16, sur llama.cpp b12316, l'image de la lane GGUF d'Unsloth, épinglée par son empreinte",
    fits64: 'Non\u00a0: un DGX Spark de 64\u00a0Go le refuse avant tout téléchargement, 37\u00a0Go de poids ne tiennent pas dessus.',
    cockpit: '15\u00a0s pour répondre une fois ses fichiers sur disque, après un premier Load qui les récupère (37\u00a0Go)',
    method: "l'essai du 2026-11-14, horloge GPU plafonnée à 2\u00a0000 MHz, la 27B arrêtée",
  },
  'lfm2-5-24b-a2b': {
    kind: "Un mélange d'experts hybride de 24B avec son brouillon",
    about:
      "Le LFM2.5 24B-A2B de Liquid AI, 24B paramètres dont environ 2B actifs par jeton, dans la version FP8 de Liquid AI " +
      "avec son propre brouillon DSpark, servi par SGLang dans l'image de la lane 27B comme modèle lfm2.5-24b-a2b, " +
      "derrière le proxy du port 30001, avec sa fenêtre de 131\u00a0072 jetons. Il réfléchit avant chaque réponse\u00a0: " +
      "son modèle de chat ouvre la réflexion lui-même et ne lit aucun interrupteur.",
    what: 'un flux, 2026-11-19, horloge GPU plafonnée à 2\u00a0000 MHz',
    facts: [
      "389,2\u00a0tok/s au total à 8 requêtes simultanées, 2026-11-19, via le proxy, horloge GPU plafonnée à 2\u00a0000 MHz",
      "GSM8K 0,912 sur 250 questions, 2026-11-14, sans les parsers de la lane, horloge GPU plafonnée à 2\u00a0000 MHz, où la lane 27B atteint 99,2\u00a0% sur les mêmes questions",
      "Une fenêtre de 131\u00a0072 jetons",
      "opencode n'a réussi qu'une fois sur cinq le 2026-11-19\u00a0: le modèle demande à lire un fichier à un chemin absolu inventé, hors du dossier de travail d'opencode, ce qu'opencode refuse",
      "Licence LFM Open License v1.0\u00a0: pas d'usage commercial pour une entité juridique dont le chiffre d'affaires annuel atteint 10\u00a0millions de dollars US ou plus",
    ],
    build: "Le checkpoint FP8 de Liquid AI avec son brouillon DSpark, sur SGLang 1.0.0 dans l'image de la lane 27B depuis la v1.61.0 (ses chiffres ici ont été mesurés sur la 0.5.22)",
    fits64:
      "Non\u00a0: une machine de 64\u00a0Go ne l'installe pas. Son essai a laissé 24\u00a0Gio disponibles au plus bas sur une " +
      "machine de 128\u00a0Go, et aucune mesure n'a été faite sur une machine de 64\u00a0Go.",
    cockpit: 'environ 5\u00a0minutes avant de répondre la première fois, 292\u00a0s le 2026-11-19',
    method: "la lane telle qu'elle sert, 2026-11-19, via le proxy (1\u00a0024 jetons en entrée, 512 au plus en sortie), horloge GPU plafonnée à 2\u00a0000 MHz",
  },
  'lfm3-1-7b': {
    kind: 'Un modèle hybride de 1,7B fait pour les agents locaux',
    about:
      "Le LFM3 1.7B de Liquid AI, un petit hybride de courtes convolutions et d'attention, post-entraîné pour les " +
      "harnais d'agents, dans la version NVFP4 de Liquid AI, servi par l'image nightly de vLLM (commit 60bd6dd, aucune " +
      "release ne le porte encore) comme modèle lfm3-1.7b, derrière le proxy du port 30001, avec toute sa fenêtre de " +
      "262\u00a0144 jetons. Liquid AI ne le recommande pas pour le code agentique ou le raisonnement complexe en plusieurs " +
      'étapes.',
    what: 'un flux, 2026-11-19, horloge GPU plafonnée à 2\u00a0000 MHz',
    facts: [
      "732,2\u00a0tok/s au total à 8 requêtes simultanées, 2026-11-19, via le proxy, horloge GPU plafonnée à 2\u00a0000 MHz",
      "3\u00a0911,8\u00a0tok/s au total à 128 requêtes simultanées, vllm bench serve, 2026-11-16, sans part de mémoire fixée (la lane sert à 0,75), horloge GPU plafonnée à 2\u00a0000 MHz",
      "GSM8K 0,896 sur 250 questions, 2026-11-16, sans part de mémoire fixée, horloge GPU plafonnée à 2\u00a0000 MHz",
      "Une fenêtre de 262\u00a0144 jetons, et 99 à 100\u00a0% du tour suivant d'un agent servis depuis le cache de préfixe, 2026-11-16, sans part de mémoire fixée",
      "Licence LFM Open License v1.0\u00a0: pas d'usage commercial pour une entité juridique dont le chiffre d'affaires annuel atteint 10\u00a0millions de dollars US ou plus",
    ],
    build: "Le checkpoint NVFP4 de Liquid AI, sur la nightly de vLLM du commit 60bd6dd, épinglée par son empreinte",
    fits64: "Non\u00a0: une machine de 64\u00a0Go ne l'installe pas, aucune part de mémoire n'y a été mesurée.",
    cockpit: "environ 2\u00a0minutes avant de répondre une fois son image récupérée, 133\u00a0s le 2026-11-19",
    method: "la campagne «\u00a0base\u00a0» du 2026-11-16 et la lane telle qu'elle sert le 2026-11-19, via le proxy, horloge GPU plafonnée à 2\u00a0000 MHz",
  },
  'inkling-2-mini': {
    kind: "Une fenêtre d'un million de jetons, tenue entière, avec les images",
    about:
      "L'Inkling 2 Mini de Thinking Machines, un mélange d'experts à boucles de 26,4B paramètres dont 3,4B actifs par jeton, " +
      "texte et images en entrée, servi par SGLang depuis l'image que son cookbook donne au modèle, avec la tête de brouillon " +
      "DSpark de son checkpoint, à sa fenêtre de 1\u00a0048\u00a0576\u00a0jetons.",
    what: 'médiane gloutonne de deux passages, la propre unité de la lane à sa part de 0,76, 2026-11-24, horloge GPU plafonnée à 2\u00a0000 MHz',
    facts: [
      "Prête 163 à 226\u00a0s après son démarrage, avec un cache KV de 1\u00a0197\u00a0056\u00a0jetons, plus que toute sa fenêtre, avec les réglages qu'elle a depuis la v1.60.0, 2026-12-01",
      '48 agents à la fois pendant 30\u00a0min\u00a0: 161,8\u00a0tok/s en tout et aucun tour raté, 2026-12-01, horloge GPU plafonnée à 2\u00a0000 MHz',
      "Une aiguille trouvée dans un prompt de 960\u00a0037\u00a0jetons, 2026-11-24, horloge GPU plafonnée à 2\u00a0000 MHz",
      'GSM8K 0,980 sur 250 questions et HumanEval 0,976 sur 164 problèmes, à la part de 0,45 de la recette, du 2026-11-22 au 24',
      '64,7\u00a0tok/s en médiane gloutonne à la part de 0,45 de la recette, contre 72,3 pour la lane 27B le même soir',
      '84,4\u00a0Gio de mémoire GPU une fois prête, 2026-11-24',
    ],
    build: "Le checkpoint de Thinking Machines avec sa tête de brouillon DSpark, sur la nightly 03fde9cc de SGLang, épinglée par son empreinte",
    fits64: "Non\u00a0: un DGX Spark de 64\u00a0Go la laisse de côté, sa mémoire n'a été mesurée que sur une machine de 128\u00a0Go.",
    cockpit: '163 à 226\u00a0s avant de répondre le 2026-12-01, après un premier Load qui récupère 75\u00a0Go avec son image',
    method: "la propre unité de la lane le 2026-11-24, ses réglages de la v1.60.0 en conteneur le 2026-12-01 et le conteneur de la recette du 2026-11-22 au 24",
  },
  'muse-glimmer-1-5-30b': {
    kind: "Raisonnement sur du texte, des images et des vidéos avec une fenêtre allant jusqu'à 1M de jetons",
    about: "Muse Glimmer 1.5 lit du texte, des images et des vidéos. Le modèle raisonne avant chaque réponse. Vous choisissez la mémoire que se partagent les requêtes. Les mesures portent sur le checkpoint de Meta Models.",
    what: 'une requête, médiane gloutonne de trois essais le 2026-12-25',
    facts: [
      '354 tok/s au total pour 16 requêtes simultanées de génération de code',
      '197 tok/s au total pour 16 requêtes simultanées de rédaction',
      'La fenêtre par défaut autorise 1 048 576 jetons par requête. Les requêtes simultanées se partagent le cache disponible',
    ],
    build: "Poids NVFP4 avec l'assistant DFlash-2 sur SGLang",
    fits64: NO_64,
    method: 'horloge GPU plafonnée à 2 000 MHz, avant les deux derniers correctifs de lancement, avec un cache de 1 064 960 jetons',
  },
  'qwen4-35b-a3b-fp8': {
    kind: 'Un modèle FP8 facultatif pour le texte et les images',
    about: "Cette lane en bêta utilise TensorFold et un modèle brouillon DFlash2. Elle accepte jusqu'à 16 requêtes avec une fenêtre configurée de 524 288 jetons par requête. La lane Qwen4 par défaut utilise le format NVFP4 sur SGLang.",
    what: 'une requête à la fois, code et raisonnement, médiane en décodage glouton sur trois essais',
    facts: [
      '49,6 tok/s sur un flux de rédaction',
      '266,2 tok/s au total sur un essai à 16 requêtes. Le débit variait beaucoup entre les essais',
      "Ces essais n'ont ni mesuré la qualité ni rempli toute la fenêtre de 524 288 jetons",
    ],
    build: "Checkpoint FP8 de Qwen avec le brouillon de RadixArk sur TensorFold, d'après la configuration de MiaAI-Lab",
    fits64: 'Non. Cette lane en bêta est disponible sur les machines de 128 Go.',
    cockpit: "61 Go pour le checkpoint et le brouillon, auxquels s'ajoute l'image du moteur",
    method: 'bench.sh sur le service TensorFold installé avec les révisions épinglées, avant la v1.65.0, horloge GPU plafonnée à 2 000 MHz',
  },
  'deepseek-v4-1-flash-1214': {
    kind: 'Une lane en bêta pour le texte, les images et les outils, qui mobilise toute la machine',
    about: 'DeepSeek V4.1 Flash 1214 utilise une fenêtre de 524 288 jetons. Le moteur lit les tables Engram sur disque à la demande. Le chargement arrête aussi les embeddings, l’OCR et la voix.',
    what: 'une requête, médiane de trois essais de décodage avec une horloge GPU plafonnée à 2 000 MHz',
    facts: [
      'Le premier jeton arrive en 0,47 à 0,50 s',
      '1 434 tok/s à la lecture d’un prompt de 518 269 jetons, avec les tables Engram sur un disque NVMe',
      'Prévoyez 322 Go sur disque pour la lane et jusqu’à 16 Gio supplémentaires en fonctionnement',
    ],
    build: 'Pack hVQ de Baekpica sur ds4-dfm-rs',
    fits64: 'Non. À lui seul, le modèle occupe 105,8 Gio.',
    method: 'fichiers et réglages du moteur épinglés, 2026-12-16 et 2026-12-17, tables Engram sur le disque NVMe interne',
  },
  'cyber-frost-35b-fp8': {
    kind: 'Une variante facultative de Qwen4 pour la recherche autorisée en sécurité informatique',
    about: 'Cette lane en bêta exécute une variante de Qwen4-35B-A3B sur TensorFold. Son éditeur indique avoir réduit les refus. Elle nécessite une sélection explicite.',
    what: 'une requête à la fois, code et raisonnement, médiane en décodage glouton sur trois essais',
    facts: [
      '52,3 tok/s sur un flux de rédaction',
      '523,6 tok/s au total sur un essai à 16 requêtes. Le débit variait beaucoup entre les essais',
      "Ces essais n'ont ni mesuré la qualité ni rempli toute la fenêtre de 524 288 jetons",
    ],
    build: "Poids FP8 avec le tokenizer de Qwen et un brouillon DFlash2 sur TensorFold, d'après la configuration de MiaAI-Lab",
    fits64: 'Non. Cette lane en bêta est disponible sur les machines de 128 Go.',
    cockpit: "62 Go pour le checkpoint, le brouillon et le tokenizer, auxquels s'ajoute l'image du moteur",
    method: 'bench.sh sur le service TensorFold installé avec les révisions épinglées, avant la v1.65.0, horloge GPU plafonnée à 2 000 MHz',
  },
  'pplx-embed-v1-0-6b': {
    kind: 'Vecteurs de textes, sur le CPU',
    about:
      "Le pplx-embed-v1-0.6b de Perplexity, 0,6B avec moyenne des jetons, servi sur le CPU par le serveur d'Alzeo, ses produits " +
      "en bf16 sur les dix cœurs A725, derrière le proxy du port 30001 avec la clé de la machine, sur /v1/embeddings. Il ne touche " +
      "jamais au GPU et peut rester actif avec Nano. Il ne peut pas démarrer si Qwen4 35B-A3B NVFP4 ou DeepSeek V4.1 Flash 1214 est actif ou sélectionné pour le démarrage.",
    what: "16 textes de 512 jetons en une requête, sur les dix cœurs A725, 2026-12-02 (TEI, qui la servait jusqu'à la v1.61.0, faisait 368)",
    facts: [
      "1024 dimensions, cosinus de 0,99969 au moins avec les vecteurs int8 de l'export ONNX du modèle sur 29 textes, chaque plus proche voisin le même",
      'Prête 7,1\u00a0s après son démarrage, et 1,1\u00a0Gio à elle au plus, à côté de ses 2,3\u00a0Gio de poids, 2026-12-02',
      'Les embeddings de texte peuvent rester actifs avec Mistral 5 Nano',
      'MIT',
    ],
    build: "le serveur d'Alzeo (pplx-server.py) sur le PyTorch de l'image SGLang de la lane 27B, épinglée par son empreinte, les poids à la révision épinglée",
    fits64: 'Non\u00a0: un DGX Spark de 64\u00a0Go la refuse, comme toute lane jamais lancée sur une telle machine.',
    cockpit: "son premier Load récupère environ 2,4\u00a0Go, et l'image de la lane 27B (environ 17\u00a0Go) sur une machine qui ne l'a pas",
    beside: " tourne sur le CPU. Charger Qwen4 35B-A3B NVFP4 ou DeepSeek V4.1 Flash 1214 l’arrête.",
    method: "l'image de la lane avec les options de son unité, les dix cœurs A725 à leur travail et rien d'autre en marche, 2026-12-02",
  },
  'mistral-multimodal-embed-1b': {
    kind: 'Vecteurs de textes et d\u2019images dans un même espace, sur le CPU',
    about:
      "Le Multimodal Embed 1B de Mistral (nom de code Clipstral), 1,24B paramètres, donne aux textes et aux images des vecteurs " +
      "d'un même espace de 1\u00a0024 dimensions\u00a0: une phrase trouve les photos qu'elle décrit. Servi par le serveur de ce projet sur " +
      "le CPU, derrière le proxy du port 30001 avec la clé de la machine, sous la forme de l'API d'embeddings de Mistral. Il ne peut pas tourner en même temps que Mistral 5 Nano ou DeepSeek V4.1 Flash 1214.",
    what: 'indexation de photos, 8 par requête, sur les dix cœurs A725, 2026-12-01',
    facts: [
      '1\u00a0024 jetons/s en indexant des textes, 0,91\u00a0s pour une photo, prête en 7 à 9\u00a0s, 2026-12-01',
      "Ses vecteurs sont ceux du code publié\u00a0: cosinus de 0,9999 ou plus sur 60 images, les mêmes classements, 2026-12-01",
      "Une requête de 12 mots répond en 0,34\u00a0s au milieu d'une indexation, 2026-12-01",
      '6,4\u00a0Gio de mémoire au plus haut, 2026-12-01',
      "Apache-2.0. Documents, contenu chargé d'OCR et code sont hors de son domaine, d'après sa fiche",
    ],
    build: "Le checkpoint de Mistral à sa révision épinglée, sur le serveur de ce projet et le torch de l'image de la lane 27B, épinglée par son empreinte",
    fits64: 'Non\u00a0: un DGX Spark de 64\u00a0Go la refuse, comme toute lane jamais lancée sur une telle machine.',
    cockpit: "son premier Load récupère environ 2,5\u00a0Go sur une machine qui a la lane 27B",
    beside: " tourne sur le CPU. Il ne peut pas tourner en même temps que Mistral 5 Nano ou DeepSeek V4.1 Flash 1214.",
    method: "l'image de la lane avec les options de son unité, rien d'autre en marche, 2026-12-01",
  },
  ovisocr3: {
    kind: 'Reconnaissance de documents sur le GPU',
    about:
      "L'OvisOCR3 d'ATH-MaaS, 0,8B paramètres construits sur Qwen3.5 (Apache-2.0), lit une page en Markdown\u00a0: son texte dans " +
      "l'ordre de lecture, ses tableaux, ses formules en LaTeX, chaque bloc placé sur la page, et les valeurs de champs nommés à " +
      "l'avance. Il lit les PDF, les scans et les photos, servi par SGLang 1.0.0 sur le GPU derrière le serveur frontal de ce projet, " +
      "sur un port à lui (30032), dans la vue OCR du cockpit et sur la route /v1/ocr de Mistral, que le proxy du port 30001 relaie " +
      "avec la clé de la machine. Il peut partager le GPU avec des modèles compatibles si la mémoire disponible suffit. " +
      'Il ne peut pas tourner en même temps que Mistral 5 Nano ou DeepSeek V4.1 Flash 1214.',
    what: 'seul, huit pages à la fois comme la lane les lit, sur un banc de 40 pages, horloge GPU plafonnée à 2\u00a0000 MHz, 2026-12-02',
    facts: [
      "0,22 page par seconde, huit à la fois, à côté de la 27B sous 24 agents de 4 tours, sans erreur, 2026-12-02\u00a0; la 27B est passée de 103,4 à 41,7\u00a0tok/s pendant qu'il lisait",
      'Sur le banc de 40 pages (30 propres, 10 scans dégradés)\u00a0: 0,01\u00a0% de caractères faux sur le texte propre et 0,02\u00a0% sur les scans, chaque facture et chaque cellule de tableau exactes, les formules à 0,9535, 2026-12-02',
      '10,7\u00a0Gio une fois prêt à côté de la 27B, 12,4\u00a0Gio à son pic en lisant huit pages à la fois, prêt en 77\u00a0s, 2026-12-02',
      "PDF et images (PNG, JPEG, WebP, TIFF), 1\u00a0000 pages et 64\u00a0Mio par document au plus\u00a0; les fichiers Office ne sont pas lus",
      'Apache-2.0',
    ],
    build: "Le checkpoint d'ATH-MaaS à sa révision épinglée, sur l'image de SGLang 1.0.0 (celle de la lane 27B), épinglée par son empreinte, derrière le serveur frontal de ce projet",
    fits64: 'Non\u00a0: un DGX Spark de 64\u00a0Go le refuse, comme toute lane jamais lancée sur une telle machine.',
    cockpit: "son premier Load récupère le modèle (1,7\u00a0Go), son lecteur de PDF et, sur une machine sans l'image de la lane 27B, l'image de SGLang (16,8\u00a0Go à télécharger)\u00a0; il démarre en 77\u00a0s",
    beside: " peut partager le GPU si la mémoire le permet. Il ne peut pas tourner en même temps que Mistral 5 Nano ou DeepSeek V4.1 Flash 1214.",
    method: "la lane à côté de la 27B telle que la sert la v1.61.0, sous 24 agents de 4 tours, 2026-12-02, et seule sur un banc de 40 pages, horloge GPU plafonnée à 2\u00a0000 MHz, le même jour",
  },
};

/** A measured value in French form: 65.2 to 68.5 becomes 65,2 à 68,5, and 1,314 becomes 1 314 (U+00A0). */
export const frValue = (value: string) =>
  value.replace(/(\d),(?=\d{3}\b)/g, '$1\u00a0').replace(/(\d)\.(\d)/g, '$1,$2').replace(/ to /g, ' à ');

function french(l: Lane): Lane {
  const t = fr[l.slug];
  // A lane added to lanes.ts without its French text stops the build here, before a page shows English in French.
  if (!t) throw new Error(`lanes.fr.ts: no French text for the lane ${l.slug}`);
  if (Boolean(l.load.cockpit) !== Boolean(t.cockpit) || Boolean(l.titleFact) !== Boolean(t.titleFact) || Boolean(l.beside) !== Boolean(t.beside)) {
    throw new Error(`lanes.fr.ts: the lane ${l.slug} has not the same optional texts as in lanes.ts`);
  }
  return {
    ...l,
    kind: t.kind,
    about: t.about,
    value: frValue(l.value),
    what: t.what,
    facts: t.facts,
    build: t.build,
    fits64: t.fits64,
    load: { ...l.load, ...(t.cockpit ? { cockpit: t.cockpit } : {}) },
    ...(t.titleFact ? { titleFact: t.titleFact } : {}),
    ...(t.beside ? { beside: t.beside } : {}),
    receipt: { ...l.receipt, method: t.method },
  };
}

const stale = Object.keys(fr).filter((slug) => !lanes.some((l) => l.slug === slug));
if (stale.length) throw new Error(`lanes.fr.ts: French text for lanes that lanes.ts does not have: ${stale.join(', ')}`);

const frLanes = lanes.map(french);

/** The lanes in a language: the English entries themselves, or the same entries with their French text. */
export const getLanes = (lang: Lang): Lane[] => (lang === 'fr' ? frLanes : lanes);

/** Whether a lane runs on a 64 GB box, read from its English entry so the answer cannot depend on the language. */
export const fitsOn64 = (slug: string) => lanes.find((l) => l.slug === slug)?.fits64.startsWith('Yes') ?? false;
