import { FeatureId } from "../types/neuronpedia";

/**
 * Parse a neuronpedia URL or path into its component parts.
 *
 * Accepts:
 *   - https://neuronpedia.org/gpt2-small/0-res-jb/123
 *   - https://www.neuronpedia.org/gpt2-small/0-res-jb/123
 *   - neuronpedia.org/gpt2-small/0-res-jb/123
 *   - gpt2-small/0-res-jb/123
 */
export function parseNeuronpediaUrl(input: string): FeatureId | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Strip protocol and domain if present
  const urlPattern =
    /(?:https?:\/\/)?(?:www\.)?neuronpedia\.org\/(.+)/;
  const match = trimmed.match(urlPattern);
  const path = match ? match[1] : trimmed;

  // Split: last segment is index, second-to-last is layer, rest is modelId
  const segments = path.split("/").filter(Boolean);
  if (segments.length < 3) return null;

  const index = segments[segments.length - 1];
  const layer = segments[segments.length - 2];
  const modelId = segments.slice(0, -2).join("/");

  // Validate index is numeric
  if (!/^\d+$/.test(index)) return null;
  if (!modelId || !layer) return null;

  return { modelId, layer, index };
}

export function featureIdToPath(id: FeatureId): string {
  return `${id.modelId}/${id.layer}/${id.index}`;
}
