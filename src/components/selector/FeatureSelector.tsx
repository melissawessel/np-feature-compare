"use client";

import { useCallback } from "react";
import { FeatureId } from "@/lib/types/neuronpedia";
import { ManualSelector } from "./ManualSelector";

interface FeatureSelectorProps {
  value: FeatureId | null;
  onChange: (id: FeatureId | null) => void;
}

export function FeatureSelector({ value, onChange }: FeatureSelectorProps) {
  const handleChange = useCallback(
    (id: FeatureId) => onChange(id),
    [onChange],
  );

  return <ManualSelector value={value} onChange={handleChange} />;
}
