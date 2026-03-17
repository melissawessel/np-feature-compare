"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { FeatureId } from "@/lib/types/neuronpedia";
import { parseNeuronpediaUrl, featureIdToPath } from "@/lib/utils/url-parser";
import { FeaturePanel } from "../feature/FeaturePanel";

interface ComparisonLayoutProps {
  initialLeft: string | null;
  initialRight: string | null;
}

function parseInitial(value: string | null): FeatureId | null {
  if (!value) return null;
  return parseNeuronpediaUrl(value);
}

export function ComparisonLayout({
  initialLeft,
  initialRight,
}: ComparisonLayoutProps) {
  const isFirstRender = useRef(true);

  const [left, setLeft] = useState<FeatureId | null>(() =>
    parseInitial(initialLeft),
  );
  const [right, setRight] = useState<FeatureId | null>(() =>
    parseInitial(initialRight),
  );

  // Sync state to URL query params using history API directly (avoids React re-render loops)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (left) {
      params.set("left", featureIdToPath(left));
    }
    if (right) {
      params.set("right", featureIdToPath(right));
    }
    const newUrl = params.toString() ? `?${params.toString()}` : "/";
    window.history.replaceState(null, "", newUrl);
  }, [left, right]);

  const handleLeftChange = useCallback(
    (id: FeatureId | null) => setLeft(id),
    [],
  );
  const handleRightChange = useCallback(
    (id: FeatureId | null) => setRight(id),
    [],
  );

  return (
    <div className="grid h-[calc(100vh-65px)] grid-cols-1 gap-4 p-4 lg:grid-cols-2">
      <FeaturePanel featureId={left} onFeatureIdChange={handleLeftChange} />
      <FeaturePanel featureId={right} onFeatureIdChange={handleRightChange} />
    </div>
  );
}
