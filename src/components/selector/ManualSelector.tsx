"use client";

import { useState, useEffect } from "react";
import { FeatureId } from "@/lib/types/neuronpedia";
import {
  MODEL_CONFIGS,
  buildLayerField,
  parseLayerField,
} from "@/lib/api/neuronpedia";

interface ManualSelectorProps {
  value: FeatureId | null;
  onChange: (id: FeatureId) => void;
}

export function ManualSelector({ value, onChange }: ManualSelectorProps) {
  // Parse initial value if provided
  const parsed = value ? parseLayerField(value.layer) : null;

  const [modelId, setModelId] = useState(value?.modelId ?? "");
  const [sourceSet, setSourceSet] = useState(parsed?.sourceSet ?? "");
  const [layerNum, setLayerNum] = useState(
    parsed ? String(parsed.layerNum) : "",
  );
  const [index, setIndex] = useState(value?.index ?? "");

  const modelConfig = MODEL_CONFIGS.find((m) => m.id === modelId);
  const sourceSets = modelConfig?.sourceSets ?? [];
  const selectedSourceSet = sourceSets.find((s) => s.value === sourceSet);
  const availableLayers = selectedSourceSet?.layers
    ?? Array.from({ length: modelConfig?.layerCount ?? 0 }, (_, i) => i);

  // Reset source set when model changes (if current source isn't available)
  useEffect(() => {
    if (
      modelId &&
      sourceSets.length > 0 &&
      sourceSet &&
      !sourceSets.find((s) => s.value === sourceSet)
    ) {
      setSourceSet("");
    }
  }, [modelId, sourceSets, sourceSet]);

  // Reset layer when source set changes and current layer isn't available
  useEffect(() => {
    if (layerNum !== "" && !availableLayers.includes(parseInt(layerNum, 10))) {
      setLayerNum("");
    }
  }, [sourceSet, availableLayers, layerNum]);

  // Emit change when all fields are set
  useEffect(() => {
    if (modelId && sourceSet && layerNum !== "" && index) {
      const layer = buildLayerField(parseInt(layerNum, 10), sourceSet);
      onChange({ modelId, layer, index });
    }
  }, [modelId, sourceSet, layerNum, index, onChange]);

  return (
    <div className="flex gap-2">
      <select
        value={modelId}
        onChange={(e) => setModelId(e.target.value)}
        className="min-w-0 flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
      >
        <option value="">Model...</option>
        {MODEL_CONFIGS.map((m) => (
          <option key={m.id} value={m.id}>
            {m.label}
          </option>
        ))}
      </select>

      <select
        value={sourceSet}
        onChange={(e) => setSourceSet(e.target.value)}
        className="min-w-0 flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
        disabled={!modelId}
      >
        <option value="">Source / SAE...</option>
        {sourceSets.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>

      <select
        value={layerNum}
        onChange={(e) => setLayerNum(e.target.value)}
        className="min-w-0 flex-[0.5] rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
        disabled={!sourceSet}
      >
        <option value="">Layer...</option>
        {availableLayers.map((l) => (
          <option key={l} value={String(l)}>
            {l}
          </option>
        ))}
      </select>

      <input
        type="number"
        min={0}
        value={index}
        onChange={(e) => setIndex(e.target.value)}
        placeholder="Index"
        className="min-w-0 flex-[0.5] rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}
