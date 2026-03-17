"use client";

import { Explanation } from "@/lib/types/neuronpedia";

interface AutoInterpLabelProps {
  explanations: Explanation[];
  modelId: string;
  layer: string;
  index: string;
}

function ExplanationRow({ explanation }: { explanation: Explanation }) {
  const score = explanation.scores?.[0];

  return (
    <div className="flex items-baseline gap-2">
      <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-500">
        {explanation.explanationModelName}
      </span>
      <span className="text-sm text-gray-800">
        &ldquo;{explanation.description.trim()}&rdquo;
      </span>
      {score && (
        <span className="shrink-0 text-xs tabular-nums text-gray-400">
          {score.explanationScoreTypeName}: {score.value.toFixed(2)}
        </span>
      )}
    </div>
  );
}

export function AutoInterpLabel({
  explanations,
  modelId,
  layer,
  index,
}: AutoInterpLabelProps) {
  return (
    <div className="mb-4">
      <a
        href={`https://neuronpedia.org/${modelId}/${layer}/${index}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-2 inline-block text-xs text-gray-400 hover:text-blue-500 hover:underline"
      >
        {modelId} / {layer} / #{index} ↗
      </a>

      {explanations.length > 0 ? (
        <div className="space-y-1.5">
          {explanations.map((exp) => (
            <ExplanationRow key={exp.id} explanation={exp} />
          ))}
        </div>
      ) : (
        <p className="text-sm italic text-gray-400">No explanations available</p>
      )}
    </div>
  );
}
