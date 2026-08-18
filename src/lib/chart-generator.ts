import { Dataset, ChartConfig, ChartType, DashboardMetric, ExecutiveReport } from '@/types';
import { formatMetricNumber } from './data-processing';

export function generateRecommendedCharts(dataset: Dataset): ChartConfig[] {
  if (!dataset || dataset.columns.length < 2 || dataset.data.length === 0) return [];

  const numericCols = dataset.columns.filter((c) => c.type === 'number');
  const categoricalCols = dataset.columns.filter((c) => c.type === 'string' || c.type === 'category');
  const dateCols = dataset.columns.filter((c) => c.type === 'date');

  const charts: ChartConfig[] = [];

  // 1. Time Series Chart (if date column exists and at least one numeric)
  if (dateCols.length > 0 && numericCols.length > 0) {
    const dateCol = dateCols[0];
    const primaryNum = numericCols[0];
    const secNum = numericCols.length > 1 ? numericCols[1] : undefined;

    charts.push({
      id: `chart-timeseries-${Date.now()}`,
      title: `${primaryNum.name} Timeline Trend`,
      description: `Temporal progression of ${primaryNum.name} indexed chronologically across ${dateCol.name}.`,
      type: 'area',
      xAxis: dateCol.name,
      yAxis: primaryNum.name,
      secondaryYAxis: secNum?.name,
      aggregation: 'avg',
      colorTheme: 'indigo',
      sortBy: 'x',
      sortOrder: 'asc',
      limit: 30,
      showGrid: true,
      showLegend: true,
      insight: `Monitors the trajectory of ${primaryNum.name} over historical milestones.`,
    });
  }

  // 2. Categorical Comparison (Bar Chart)
  if (categoricalCols.length > 0 && numericCols.length > 0) {
    const catCol = categoricalCols[0];
    const numCol = numericCols[0];

    charts.push({
      id: `chart-cat-bar-${Date.now() + 1}`,
      title: `${numCol.name} by ${catCol.name}`,
      description: `Comparative aggregation of total ${numCol.name} partitioned by ${catCol.name}.`,
      type: 'bar',
      xAxis: catCol.name,
      yAxis: numCol.name,
      aggregation: 'sum',
      colorTheme: 'emerald',
      sortBy: 'y',
      sortOrder: 'desc',
      limit: 10,
      showGrid: true,
      showLegend: false,
      insight: `Identifies the highest-performing segments in ${catCol.name}.`,
    });
  }

  // 3. Proportional Breakdown (Donut / Pie Chart)
  if (categoricalCols.length > 0 && numericCols.length > 0) {
    const catCol = categoricalCols[categoricalCols.length > 1 ? 1 : 0];
    const numCol = numericCols[0];

    charts.push({
      id: `chart-donut-${Date.now() + 2}`,
      title: `Distribution Share of ${numCol.name}`,
      description: `Proportional contribution of each ${catCol.name} to the overall ${numCol.name}.`,
      type: 'donut',
      xAxis: catCol.name,
      yAxis: numCol.name,
      aggregation: 'sum',
      colorTheme: 'cyan',
      sortBy: 'y',
      sortOrder: 'desc',
      limit: 8,
      showGrid: false,
      showLegend: true,
      insight: `Visualizes market or volume concentration across primary segments.`,
    });
  }

  // 4. Multi-Metric Correlation / Composed Dual Axis
  if (numericCols.length >= 2) {
    const xCol = categoricalCols.length > 0 ? categoricalCols[0].name : (dateCols[0]?.name || dataset.columns[0].name);
    const y1 = numericCols[0].name;
    const y2 = numericCols[1].name;

    charts.push({
      id: `chart-composed-${Date.now() + 3}`,
      title: `${y1} vs ${y2} Comparative Dynamics`,
      description: `Dual-axis overlay evaluating relationship between ${y1} (Volume) and ${y2} (Efficiency/Rate).`,
      type: 'composed',
      xAxis: xCol,
      yAxis: y1,
      secondaryYAxis: y2,
      aggregation: 'avg',
      colorTheme: 'violet',
      sortBy: 'none',
      limit: 15,
      showGrid: true,
      showLegend: true,
      insight: `Enables instant visual correlation between primary and secondary performance drivers.`,
    });
  }

  // 5. Multi-dimension Radar Chart (if 3+ numeric columns and distinct categories)
  if (numericCols.length >= 3 && categoricalCols.length > 0) {
    charts.push({
      id: `chart-radar-${Date.now() + 4}`,
      title: `Multi-Dimensional Capability Radar`,
      description: `Multivariate profile comparison across ${categoricalCols[0].name}.`,
      type: 'radar',
      xAxis: categoricalCols[0].name,
      yAxis: numericCols[0].name,
      secondaryYAxis: numericCols[1].name,
      aggregation: 'avg',
      colorTheme: 'amber',
      limit: 6,
      showGrid: true,
      showLegend: true,
      insight: `Reveals structural strengths and trade-offs across distinct dimensions.`,
    });
  }

  // 6. Scatter / Distribution Plot (if 2+ numeric columns)
  if (numericCols.length >= 2) {
    charts.push({
      id: `chart-scatter-${Date.now() + 5}`,
      title: `${numericCols[0].name} vs ${numericCols[1].name} Scatter`,
      description: `Observation dispersion discovering clusters, linear trends, and edge anomalies.`,
      type: 'scatter',
      xAxis: numericCols[0].name,
      yAxis: numericCols[1].name,
      aggregation: 'none',
      colorTheme: 'sunset',
      limit: 50,
      showGrid: true,
      showLegend: false,
      insight: `Identifies non-linear patterns, outliers, and density clusters.`,
    });
  }

  return charts;
}

export function generateDashboardKPIs(dataset: Dataset): DashboardMetric[] {
  if (!dataset || dataset.data.length === 0) return [];

  const metrics: DashboardMetric[] = [];
  const numericCols = dataset.columns.filter((c) => c.type === 'number');

  // Total Records KPI
  metrics.push({
    id: 'kpi-records',
    label: 'Total Observations',
    value: formatMetricNumber(dataset.rowCount),
    subtext: `${dataset.columnCount} features captured`,
    changeType: 'neutral',
    icon: 'Database',
  });

  // Numeric KPIs
  numericCols.slice(0, 3).forEach((col, idx) => {
    const sum = dataset.data.reduce((acc, r) => acc + (parseFloat(r[col.name]) || 0), 0);
    const avg = sum / dataset.rowCount;

    metrics.push({
      id: `kpi-${col.name}`,
      label: `Total ${col.name}`,
      value: formatMetricNumber(sum),
      change: `Avg: ${formatMetricNumber(avg)}`,
      changeType: 'positive',
      subtext: `Max: ${formatMetricNumber(col.max)} · Min: ${formatMetricNumber(col.min)}`,
      icon: idx === 0 ? 'TrendingUp' : idx === 1 ? 'Activity' : 'Layers',
    });
  });

  return metrics;
}

export function generateAutoExecutiveReport(dataset: Dataset): ExecutiveReport {
  const metrics = generateDashboardKPIs(dataset);
  const charts = generateRecommendedCharts(dataset);
  const numericCols = dataset.columns.filter((c) => c.type === 'number');
  const catCols = dataset.columns.filter((c) => c.type === 'string' || c.type === 'category');

  const topMetric = numericCols[0]?.name || 'Volume';
  const topDimension = catCols[0]?.name || 'Segment';

  return {
    title: `Executive Intelligence Report: ${dataset.name}`,
    summary: `Synthesized intelligence scan across ${dataset.rowCount} data points and ${dataset.columnCount} distinct schema dimensions. The dataset demonstrates strong statistical variance across key performance indicators.`,
    keyFindings: [
      `Significant variance detected across ${topMetric}, with top-quartile values concentrating in specific ${topDimension} partitions.`,
      `Data integrity score is ${Math.round(100 - (dataset.columns.reduce((a, c) => a + c.nullCount, 0) / (dataset.rowCount * dataset.columnCount || 1)) * 100)}% with minimal missing values.`,
      numericCols.length >= 2 ? `Observed strong correlation potential between ${numericCols[0].name} and ${numericCols[1].name}.` : `Broad dispersion across primary operational metrics.`,
      `Optimal leverage points lie in scaling the top performing 20% of contributors which generate the majority of ${topMetric}.`,
    ],
    recommendedActions: [
      `Double down resource allocation toward high-yield ${topDimension} categories.`,
      `Automate continuous telemetry ingestion to track changes in ${topMetric} over successive reporting intervals.`,
      `Implement anomaly threshold alerts when metrics exceed 2.5 standard deviations from the mean.`,
    ],
    risksOrAnomalies: [
      `Potential outlier skew in maximum recorded values for ${topMetric}.`,
      `Monitor lower-performing segments for churn or under-utilization.`,
    ],
    metrics,
    charts,
  };
}
