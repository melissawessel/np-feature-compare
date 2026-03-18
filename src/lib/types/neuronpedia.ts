export interface FeatureId {
  modelId: string;
  layer: string;
  index: string;
}

export interface ExplanationScore {
  id: string;
  value: number;
  explanationScoreTypeName: string;
  explanationScoreModelName: string;
  jsonDetails: string;
}

export interface Explanation {
  id: string;
  description: string;
  explanationModelName: string;
  typeName: string;
  scores: ExplanationScore[];
}

export interface Activation {
  id: string;
  tokens: string[];
  values: number[];
  lossValues: number[];
  maxValue: number;
  minValue: number;
  maxValueTokenIndex: number;
  dataIndex: number | null;
  dataSource: string | null;
  dfaValues: number[];
  dfaTargetIndex: number | null;
  dfaMaxValue: number | null;
  logitContributions: string;
  createdAt: string;
}

export interface FeatureResponse {
  modelId: string;
  layer: string;
  index: string;
  sourceSetName: string;
  maxActApprox: number;
  frac_nonzero: number;

  // Logits
  pos_str: string[];
  pos_values: number[];
  neg_str: string[];
  neg_values: number[];

  // Histogram data
  freq_hist_data_bar_heights: number[];
  freq_hist_data_bar_values: number[];
  logits_hist_data_bar_heights: number[];
  logits_hist_data_bar_values: number[];

  // Related data
  activations: Activation[];
  explanations: Explanation[];
}

export interface SourceSetOption {
  value: string;
  label: string;
  /** Available layer numbers. When omitted, all layers 0..layerCount-1 are shown. */
  layers?: number[];
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface ModelConfig {
  id: string;
  label: string;
  layerCount: number;
  sourceSets: SourceSetOption[];
}
