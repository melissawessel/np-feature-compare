"use client";

import { Activation } from "@/lib/types/neuronpedia";

interface ActivationExamplesProps {
  activations: Activation[];
  maxExamples?: number;
}

/**
 * Render a token faithfully:
 * - "▁" (U+2581) is sentencepiece's space marker → render as visible space
 * - "\n" → render as actual line break
 * - "<bos>", "<eos>", "<pad>" etc → render as styled tags
 * - Everything else → render as-is
 */
function renderTokenText(token: string): React.ReactNode {
  // Special tokens like <bos>, <eos>, <pad>
  if (/^<\w+>$/.test(token)) {
    return (
      <span className="rounded bg-gray-200 px-0.5 font-mono text-xs text-gray-600">
        {token}
      </span>
    );
  }

  // Replace sentencepiece space marker with actual space
  const display = token.replace(/\u2581/g, " ");

  // If it contains newlines, split and render with <br>
  if (display.includes("\n")) {
    const parts = display.split("\n");
    return (
      <>
        {parts.map((part, i) => (
          <span key={i}>
            {i > 0 && (
              <span className="select-none text-gray-300">↵{"\n"}</span>
            )}
            {part}
          </span>
        ))}
      </>
    );
  }

  return display;
}

function TokenSpan({
  token,
  value,
  maxValue,
  isMaxToken,
}: {
  token: string;
  value: number;
  maxValue: number;
  isMaxToken: boolean;
}) {
  const opacity = maxValue > 0 && value > 0 ? value / maxValue : 0;
  const bgColor =
    opacity > 0
      ? `rgba(34, 197, 94, ${Math.min(opacity * 0.6, 0.6)})`
      : "transparent";

  return (
    <span
      className={`cursor-default whitespace-pre-wrap font-mono text-sm ${
        isMaxToken ? "underline decoration-green-500 decoration-2" : ""
      }`}
      style={{ backgroundColor: bgColor }}
      title={
        value > 0
          ? `token: ${JSON.stringify(token)}\nactivation: ${value.toFixed(3)}`
          : `token: ${JSON.stringify(token)}`
      }
    >
      {renderTokenText(token)}
    </span>
  );
}

function ActivationRow({ activation }: { activation: Activation }) {
  return (
    <div className="rounded border border-gray-100 bg-gray-50 px-3 py-2">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-green-800">
          {activation.maxValue.toFixed(2)}
        </span>
        <span className="text-xs text-gray-400">
          token {activation.maxValueTokenIndex}
        </span>
      </div>
      <div className="leading-relaxed">
        {activation.tokens.map((token, i) => (
          <TokenSpan
            key={i}
            token={token}
            value={activation.values[i] ?? 0}
            maxValue={activation.maxValue}
            isMaxToken={i === activation.maxValueTokenIndex}
          />
        ))}
      </div>
    </div>
  );
}

export function ActivationExamples({
  activations,
  maxExamples = 10,
}: ActivationExamplesProps) {
  // Deduplicate by token sequence, then sort by max activation value descending
  const seen = new Set<string>();
  const unique = activations.filter((a) => {
    const key = a.tokens.join("\0");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const sorted = unique
    .sort((a, b) => b.maxValue - a.maxValue)
    .slice(0, maxExamples);

  return (
    <div>
      <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
        Top Activations ({unique.length} unique)
      </h4>
      {sorted.length === 0 ? (
        <p className="text-sm italic text-gray-400">No activation examples</p>
      ) : (
        <div className="space-y-2">
          {sorted.map((act) => (
            <ActivationRow key={act.id} activation={act} />
          ))}
        </div>
      )}
    </div>
  );
}
