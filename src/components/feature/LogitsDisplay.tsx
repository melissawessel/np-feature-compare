"use client";

interface LogitsDisplayProps {
  posStr: string[];
  posValues: number[];
  negStr: string[];
  negValues: number[];
  maxItems?: number;
}

function LogitRow({
  token,
  value,
  maxAbsValue,
  positive,
}: {
  token: string;
  value: number;
  maxAbsValue: number;
  positive: boolean;
}) {
  const opacity = maxAbsValue > 0 ? Math.abs(value) / maxAbsValue : 0;
  const bgColor = positive
    ? `rgba(34, 197, 94, ${opacity * 0.25})`
    : `rgba(239, 68, 68, ${opacity * 0.25})`;

  return (
    <div className="flex items-center justify-between px-3 py-1 text-sm">
      <code
        className="truncate rounded px-1 text-gray-800"
        style={{ backgroundColor: bgColor }}
      >
        {token}
      </code>
      <span className="ml-3 shrink-0 tabular-nums text-gray-500">
        {value.toFixed(2)}
      </span>
    </div>
  );
}

export function LogitsDisplay({
  posStr,
  posValues,
  negStr,
  negValues,
  maxItems = 10,
}: LogitsDisplayProps) {
  const posMax =
    posValues.length > 0 ? Math.max(...posValues.slice(0, maxItems)) : 1;
  const negMax =
    negValues.length > 0
      ? Math.max(...negValues.slice(0, maxItems).map(Math.abs))
      : 1;

  return (
    <div className="mb-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Negative logits on left */}
        <div>
          <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            Negative Logits
          </h4>
          <div className="overflow-hidden rounded-md border border-gray-100">
            {negStr.slice(0, maxItems).map((token, i) => (
              <LogitRow
                key={i}
                token={token}
                value={negValues[i]}
                maxAbsValue={negMax}
                positive={false}
              />
            ))}
          </div>
        </div>

        {/* Positive logits on right */}
        <div>
          <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            Positive Logits
          </h4>
          <div className="overflow-hidden rounded-md border border-gray-100">
            {posStr.slice(0, maxItems).map((token, i) => (
              <LogitRow
                key={i}
                token={token}
                value={posValues[i]}
                maxAbsValue={posMax}
                positive
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
