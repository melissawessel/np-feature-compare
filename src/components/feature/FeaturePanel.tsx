"use client";

import { FeatureId } from "@/lib/types/neuronpedia";
import { useFeature } from "@/lib/hooks/useFeature";
import { AutoInterpLabel } from "./AutoInterpLabel";
import { LogitsDisplay } from "./LogitsDisplay";
import { ActivationExamples } from "./ActivationExamples";
import { FeatureSelector } from "../selector/FeatureSelector";

interface FeaturePanelProps {
  featureId: FeatureId | null;
  onFeatureIdChange: (id: FeatureId | null) => void;
}

export function FeaturePanel({
  featureId,
  onFeatureIdChange,
}: FeaturePanelProps) {
  const { data, isLoading, error } = useFeature(featureId);

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 p-4">
        <FeatureSelector value={featureId} onChange={onFeatureIdChange} />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500" />
          </div>
        )}

        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!featureId && !isLoading && !error && (
          <div className="py-12 text-center text-sm text-gray-400">
            Select a feature to view
          </div>
        )}

        {data && (
          <>
            <AutoInterpLabel
              explanations={data.explanations}
              modelId={data.modelId}
              layer={data.layer}
              index={data.index}
            />
            <LogitsDisplay
              posStr={data.pos_str}
              posValues={data.pos_values}
              negStr={data.neg_str}
              negValues={data.neg_values}
            />
            <ActivationExamples activations={data.activations} />
          </>
        )}
      </div>
    </div>
  );
}
