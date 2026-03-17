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

// Hardcoded catalog of popular models and their SAE source sets.
// URL-pasted features work regardless of whether the model is in this list.
export const MODEL_CONFIGS: ModelConfig[] = [
  {
    id: "gpt2-small",
    label: "GPT-2 Small",
    layerCount: 12,
    sourceSets: [
      { value: "res-jb", label: "Residual (JB)" },
    ],
  },
  {
    id: "gemma-2-2b",
    label: "Gemma 2 2B",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k" },
      { value: "gemmascope-res-65k", label: "Residual Stream - 65k" },
      { value: "gemmascope-att-16k", label: "Attention Out - 16k" },
      { value: "gemmascope-att-65k", label: "Attention Out - 65k" },
      { value: "gemmascope-mlp-16k", label: "MLP Out - 16k" },
      { value: "gemmascope-mlp-65k", label: "MLP Out - 65k" },
    ],
  },
  {
    id: "gemma-2-2b-it",
    label: "Gemma 2 2B IT",
    layerCount: 26,
    sourceSets: [
      { value: "gemmascope-res-16k", label: "Residual Stream - 16k" },
      { value: "gemmascope-att-16k", label: "Attention Out - 16k" },
      { value: "gemmascope-mlp-16k", label: "MLP Out - 16k" },
    ],
  },
  {
    id: "pythia-70m-deduped",
    label: "Pythia 70M Deduped",
    layerCount: 6,
    sourceSets: [
      { value: "res-jb", label: "Residual (JB)" },
    ],
  },
];
