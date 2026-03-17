"use client";

import { useState, useEffect, useCallback } from "react";
import { FeatureId, FeatureResponse } from "../types/neuronpedia";
import { fetchFeature, NeuronpediaApiError } from "../api/neuronpedia";

interface UseFeatureResult {
  data: FeatureResponse | null;
  isLoading: boolean;
  error: string | null;
}

export function useFeature(featureId: FeatureId | null): UseFeatureResult {
  const [data, setData] = useState<FeatureResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const modelId = featureId?.modelId ?? "";
  const layer = featureId?.layer ?? "";
  const index = featureId?.index ?? "";

  const doFetch = useCallback(async () => {
    if (!modelId || !layer || !index) {
      setData(null);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchFeature({ modelId, layer, index });
      setData(result);
    } catch (err) {
      if (err instanceof NeuronpediaApiError) {
        setError(
          err.status === 404
            ? `Feature not found: ${modelId}/${layer}/${index}`
            : `API error (${err.status}): ${err.message}`,
        );
      } else {
        setError("Unexpected error fetching feature");
      }
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [modelId, layer, index]);

  useEffect(() => {
    doFetch();
  }, [doFetch]);

  return { data, isLoading, error };
}
