export type DataType = 'number' | 'string' | 'date' | 'boolean' | 'category';

export interface ColumnSchema {
  name: string;
  type: DataType;
  sampleValues: any[];
  uniqueCount: number;
  nullCount: number;
  min?: number | string;
  max?: number | string;
  mean?: number;
  median?: number;
  std?: number;
}

export interface Dataset {
  id: string;
  name: string;
  rowCount: number;
  columnCount: number;
  columns: ColumnSchema[];
  data: Record<string, any>[];
  fileName?: string;
  fileSize?: string;
  uploadDate: string;
}

export type ChartType = 
  | 'bar' 
  | 'horizontal_bar' 
  | 'line' 
  | 'area' 
  | 'scatter' 
  | 'pie' 
  | 'donut' 
  | 'radar' 
  | 'composed' 
  | 'kpi_card'
  | 'heatmap';

export type AggregationType = 'sum' | 'avg' | 'count' | 'min' | 'max' | 'none';

export type ColorTheme = 'indigo' | 'emerald' | 'cyan' | 'rose' | 'amber' | 'violet' | 'monochrome' | 'sunset';

export interface ChartConfig {
  id: string;
  title: string;
  description?: string;
  type: ChartType;
  xAxis: string;
  yAxis: string;
  secondaryYAxis?: string;
  groupBy?: string;
  aggregation: AggregationType;
  colorTheme: ColorTheme;
  sortBy?: 'x' | 'y' | 'none';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  customData?: any[];
  insight?: string;
}

export interface AiModelConfig {
  id: string;
  provider: 'groq' | 'gemini' | 'mistral' | 'openrouter' | 'auto';
  name: string;
  modelString: string;
  fallbackModel?: string;
  description: string;
  badge?: string;
  speed: 'Ultra Fast' | 'Fast' | 'Balanced' | 'High Reasoning';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  modelUsed?: string;
  chartRecommendation?: ChartConfig;
  pythonCode?: string;
  sqlQuery?: string;
  insights?: string[];
  suggestedFollowUps?: string[];
  executionResult?: any;
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  subtext?: string;
  icon?: string;
}

export interface ExecutiveReport {
  title: string;
  summary: string;
  keyFindings: string[];
  recommendedActions: string[];
  risksOrAnomalies?: string[];
  metrics: DashboardMetric[];
  charts: ChartConfig[];
}

export interface UserSession {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  isGuest?: boolean;
}
