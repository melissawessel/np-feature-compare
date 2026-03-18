import { FeatureResponse, FeatureId, ModelConfig } from "../types/neuronpedia";

export class NeuronpediaApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "NeuronpediaApiError";
  }
}

export async function fetchFeature(
  featureId: FeatureId,
): Promise<FeatureResponse> {
  const { modelId, layer, index } = featureId;
  const url = `/api/feature/${encodeURIComponent(modelId)}/${encodeURIComponent(layer)}/${encodeURIComponent(index)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new NeuronpediaApiError(
      response.status,
      `Failed to fetch feature ${modelId}/${layer}/${index}: ${response.statusText}`,
    );
  }

  return response.json();
}

/**
 * Build the API's composite "layer" field from separate source set + layer number.
 * e.g. sourceSet="gemmascope-res-16k", layerNum=20 => "20-gemmascope-res-16k"
 */
export function buildLayerField(
  layerNum: number,
  sourceSet: string,
): string {
  return `${layerNum}-${sourceSet}`;
}

/**
 * Parse the composite "layer" field back into source set + layer number.
 * e.g. "20-gemmascope-res-16k" => { layerNum: 20, sourceSet: "gemmascope-res-16k" }
 */
export function parseLayerField(layer: string): {
  layerNum: number;
  sourceSet: string;
} | null {
  const match = layer.match(/^(\d+)-(.+)$/);
  if (!match) return null;
  return { layerNum: parseInt(match[1], 10), sourceSet: match[2] };
}

// Catalog of models and their SAE source sets from Neuronpedia.
// URL-pasted features work regardless of whether the model is in this list.
// When a source set's `layers` is omitted, all layers 0..layerCount-1 are available.
export const MODEL_CONFIGS: ModelConfig[] = [
  // --- GPT-2 ---
  {
    id: "gpt2-small",
    label: "GPT-2 Small",
    layerCount: 12,
    sourceSets: [
      { value: "res-jb", label: "Residual (JB)" },
      { value: "res_post_32k-oai", label: "Residual Post - 32k (OAI)" },
      { value: "res_post_128k-oai", label: "Residual Post - 128k (OAI)" },
      { value: "res_mid_32k-oai", label: "Residual Mid - 32k (OAI)" },
      { value: "res_mid_128k-oai", label: "Residual Mid - 128k (OAI)" },
      { value: "att-kk", label: "Attention Out" },
      { value: "att_32k-oai", label: "Attention Out - 32k (OAI)" },
      { value: "att_128k-oai", label: "Attention Out - 128k (OAI)" },
      { value: "mlp-oai", label: "MLP Post (OAI)" },
      { value: "mlp_32k-oai", label: "MLP - 32k (OAI)" },
      { value: "mlp_128k-oai", label: "MLP - 128k (OAI)" },
      { value: "tres-dc", label: "Transcoders Residuals" },
      { value: "neurons", label: "Neurons" },
    ],
  },
  // --- GPT-OSS ---
  {
    id: "gpt-oss-20b",
    label: "GPT-OSS 20B",
    layerCount: 24,
    sourceSets: [
      { value: "resid-post-aa", label: "Resid Post - 131k", layers: [3, 7, 11, 15, 19, 23] },
    ],
  },
  // --- Gemma 1 ---
  {
    id: "gemma-2b",
    label: "Gemma 2B",
    layerCount: 18,
    sourceSets: [
      { value: "res-jb", label: "Residual Stream", layers: [0, 6, 10, 12] },
    ],
  },
  {
    id: "gemma-2b-it",
    label: "Gemma 2B IT",
    layerCount: 18,
    sourceSets: [
      { value: "res-jb", label: "Residual Stream", layers: [12] },
    ],
  },
  // --- Gemma 2 ---
  {
    id: "gemma-2-2b",
    label: "Gemma 2 2B",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k" },
      { value: "gemmascope-res-32k", label: "Residual Stream - 32k", layers: [12] },
      { value: "gemmascope-res-65k", label: "Residual Stream - 65k" },
      { value: "gemmascope-res-262k", label: "Residual Stream - 262k", layers: [12] },
      { value: "gemmascope-res-524k", label: "Residual Stream - 524k", layers: [12] },
      { value: "gemmascope-res-1m", label: "Residual Post - 1M", layers: [12] },
      { value: "gemmascope-att-16k", label: "Attention Out - 16k" },
      { value: "gemmascope-att-65k", label: "Attention Out - 65k" },
      { value: "gemmascope-mlp-16k", label: "MLP Out - 16k" },
      { value: "gemmascope-mlp-65k", label: "MLP Out - 65k" },
      { value: "gemmascope-transcoder-16k", label: "Transcoder - 16k" },
      { value: "res-matryoshka-dc", label: "Residual Matryoshka - 32k", layers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] },
      { value: "temporal-res", label: "Temporal Residual - 9k", layers: [12] },
    ],
  },
  {
    id: "gemma-2-2b-it",
    label: "Gemma 2 2B IT",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k" },
      { value: "gemmascope-res-65k", label: "Residual Stream - 65k" },
      { value: "gemmascope-att-16k", label: "Attention - 16k" },
    ],
  },
  {
    id: "gemma-2-9b",
    label: "Gemma 2 9B",
    layerCount: 42,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k" },
      { value: "gemmascope-res-131k", label: "Residual Stream - 131k" },
      { value: "gemmascope-res-16k-l0_32plus", label: "Residual Stream - 16k (L0 32+)" },
      { value: "gemmascope-res-131k-l0_32plus", label: "Residual Stream - 131k (L0 32+)" },
      { value: "gemmascope-att-16k", label: "Attention Out - 16k" },
      { value: "gemmascope-mlp-16k", label: "MLP Out - 16k" },
      { value: "gemmascope-mlp-131k", label: "MLP Out - 131k" },
      { value: "gemmascope-mlp-16k-l0_32plus", label: "MLP Out - 16k (L0 32+)" },
    ],
  },
  {
    id: "gemma-2-9b-it",
    label: "Gemma 2 9B IT",
    layerCount: 42,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k", layers: [9, 20, 31] },
      { value: "gemmascope-res-131k", label: "Residual Stream - 131k", layers: [9, 20, 31] },
    ],
  },
  {
    id: "gemma-2-27b",
    label: "Gemma 2 27B",
    layerCount: 46,
    sourceSets: [
      { value: "gemmascope-res-131k", label: "Residual Stream - 131k", layers: [10, 22, 34] },
    ],
  },
  // --- Gemma 3 ---
  {
    id: "gemma-3-270m",
    label: "Gemma 3 270M",
    layerCount: 12,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [5, 9, 12, 15] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [5, 9, 12, 15] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [5, 9, 12, 15] },
    ],
  },
  {
    id: "gemma-3-270m-it",
    label: "Gemma 3 270M IT",
    layerCount: 12,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [5, 9, 12, 15] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [5, 9, 12, 15] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [5, 9, 12, 15] },
    ],
  },
  {
    id: "gemma-3-1b",
    label: "Gemma 3 1B",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [7, 13, 17, 22] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [7, 13, 17, 22] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [7, 13, 17, 22] },
    ],
  },
  {
    id: "gemma-3-1b-it",
    label: "Gemma 3 1B IT",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [7, 13, 17, 22] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [7, 13, 17, 22] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [7, 13, 17, 22] },
    ],
  },
  {
    id: "gemma-3-4b",
    label: "Gemma 3 4B",
    layerCount: 34,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [9, 17, 22, 29] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [9, 17, 22, 29] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [9, 17, 22, 29] },
    ],
  },
  {
    id: "gemma-3-4b-it",
    label: "Gemma 3 4B IT",
    layerCount: 34,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [9, 17, 22, 29] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [9, 17, 22, 29] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [9, 17, 22, 29] },
      { value: "gemmascope-2-transcoder-16k", label: "Transcoder - 16k", layers: [0, 1, 2, 3, 4, 6, 7, 9, 10, 12] },
      { value: "gemmascope-2-transcoder-262k", label: "Transcoder - 262k" },
    ],
  },
  {
    id: "gemma-3-12b",
    label: "Gemma 3 12B",
    layerCount: 48,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [12, 24, 31, 41] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [12, 24, 31, 41] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [12, 24, 31, 41] },
    ],
  },
  {
    id: "gemma-3-12b-it",
    label: "Gemma 3 12B IT",
    layerCount: 48,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [12, 24, 31, 41] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [12, 24, 31, 41] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [12, 24, 31, 41] },
    ],
  },
  {
    id: "gemma-3-27b",
    label: "Gemma 3 27B",
    layerCount: 62,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [16, 31, 40, 53] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [16, 31, 40, 53] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [16, 31, 40, 53] },
    ],
  },
  {
    id: "gemma-3-27b-it",
    label: "Gemma 3 27B IT",
    layerCount: 62,
    sourceSets: [
      { value: "gemmascope-2-res-16k", label: "Residual Stream - 16k", layers: [16, 31, 40, 53] },
      { value: "gemmascope-2-res-65k", label: "Residual Stream - 65k", layers: [16, 31, 40, 53] },
      { value: "gemmascope-2-res-262k", label: "Residual Stream - 262k", layers: [16, 31, 40, 53] },
      { value: "gemmascope-2-transcoder-262k", label: "Transcoder - 262k" },
    ],
  },
  // --- Llama ---
  {
    id: "llama3-8b-it",
    label: "Llama 3 8B IT",
    layerCount: 32,
    sourceSets: [
      { value: "res-jh", label: "Residual Stream", layers: [25] },
    ],
  },
  {
    id: "llama3.1-8b",
    label: "Llama 3.1 8B",
    layerCount: 32,
    sourceSets: [
      { value: "llamascope-res-32k", label: "Residual Stream - 32k" },
      { value: "llamascope-res-131k", label: "Residual Stream - 131k" },
      { value: "llamascope-mlp-32k", label: "MLP - 32k" },
      { value: "llamascope-mlp-131k", label: "MLP Out - 131k" },
      { value: "eleuther_gp-res-262k", label: "Residual Stream - 262k (Eleuther)", layers: [23, 29] },
      { value: "eleuther_gp-mlp-262k", label: "MLP - 262k (Eleuther)", layers: [23, 29] },
      { value: "temporal-res", label: "Temporal Residual - 16k", layers: [15, 26] },
    ],
  },
  {
    id: "llama3.1-8b-it",
    label: "Llama 3.1 8B IT",
    layerCount: 28,
    sourceSets: [
      { value: "resid-post-aa", label: "Resid Post - 131k", layers: [3, 7, 11, 15, 19, 23, 27] },
    ],
  },
  {
    id: "llama3.3-70b-it",
    label: "Llama 3.3 70B IT",
    layerCount: 80,
    sourceSets: [
      { value: "resid-post-gf", label: "Resid Post", layers: [50] },
    ],
  },
  // --- DeepSeek ---
  {
    id: "deepseek-r1-distill-llama-8b",
    label: "DeepSeek R1 Distill Llama 8B",
    layerCount: 32,
    sourceSets: [
      { value: "llamascope-slimpj-res-32k", label: "Residual Stream - 32k (SlimPJ)", layers: [15] },
      { value: "llamascope-openr1-res-32k", label: "Residual Stream - 32k (OpenR1)", layers: [15] },
      { value: "llamascope-slimpj-openr1-res-32k", label: "Residual Stream - 32k (SlimPJ+OpenR1)" },
    ],
  },
  // --- Qwen ---
  {
    id: "qwen2.5-7b-it",
    label: "Qwen 2.5 7B IT",
    layerCount: 28,
    sourceSets: [
      { value: "matryoshka-65k", label: "Residual Stream - 65k (Matryoshka)", layers: [20] },
      { value: "matryoshka-chat-65k", label: "Residual Stream - 65k (Matryoshka Chat)", layers: [20] },
    ],
  },
  {
    id: "qwen3-4b",
    label: "Qwen 3 4B",
    layerCount: 36,
    sourceSets: [
      { value: "transcoder-hp", label: "MLP Transcoder - 164k" },
    ],
  },
  // --- Pythia ---
  {
    id: "pythia-70m-deduped",
    label: "Pythia 70M Deduped",
    layerCount: 6,
    sourceSets: [
      { value: "res-sm", label: "Residual" },
      { value: "mlp-sm", label: "MLP Post" },
      { value: "att-sm", label: "Attention Out" },
    ],
  },
];
