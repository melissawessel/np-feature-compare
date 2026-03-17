# Feature Comparison Viewer

A side-by-side viewer for comparing [Neuronpedia](https://neuronpedia.org) SAE features. Displays auto-interp labels, positive/negative logits, and max-activating examples with token-level highlighting.

## Features

- **Side-by-side comparison** of any two SAE features
- **Auto-interp labels** from multiple explanation models with scores
- **Logits display** with color-coded positive and negative tokens
- **Activation examples** with per-token highlighting, full sequences, and special token rendering
- **URL state** — shareable links via `?left=model/layer/index&right=model/layer/index`
- **Model support** — GPT-2 Small, Gemma 2 2B / 2B IT, Pythia 70M (extensible via `MODEL_CONFIGS`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

Select a model, source/SAE set, layer, and feature index in each panel. The feature data is fetched live from the Neuronpedia API via a built-in CORS proxy.

You can also link directly to a comparison:

```
http://localhost:3000?left=gemma-2-2b/20-gemmascope-res-16k/341&right=gemma-2-2b/13-gemmascope-res-65k/37628
```

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript 5

## Project Structure

```
src/
├── app/
│   ├── page.tsx                        # Main comparison page
│   └── api/feature/[...path]/route.ts  # CORS proxy to Neuronpedia API
├── components/
│   ├── comparison/ComparisonLayout.tsx  # Two-panel grid + URL state
│   ├── feature/
│   │   ├── FeaturePanel.tsx            # Per-panel orchestrator
│   │   ├── AutoInterpLabel.tsx         # Explanation display
│   │   ├── LogitsDisplay.tsx           # Positive/negative logits
│   │   └── ActivationExamples.tsx      # Token sequences with highlighting
│   └── selector/
│       ├── FeatureSelector.tsx         # Selector wrapper
│       └── ManualSelector.tsx          # Model/source/layer/index dropdowns
└── lib/
    ├── types/neuronpedia.ts            # TypeScript interfaces
    ├── api/neuronpedia.ts              # API client + model catalog
    ├── hooks/useFeature.ts             # Data fetching hook
    └── utils/url-parser.ts             # Neuronpedia URL/path parser
```
