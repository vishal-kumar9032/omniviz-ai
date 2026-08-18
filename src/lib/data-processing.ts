import { ColumnSchema, DataType, Dataset, AggregationType, ChartConfig } from '@/types';

export function inferDataType(values: any[]): DataType {
  const nonNulls = values.filter((v) => v !== null && v !== undefined && v !== '');
  if (nonNulls.length === 0) return 'string';

  let numberCount = 0;
  let booleanCount = 0;
  let dateCount = 0;

  for (const v of nonNulls.slice(0, 100)) {
    if (typeof v === 'boolean' || v === 'true' || v === 'false' || v === 'True' || v === 'False') {
      booleanCount++;
    } else if (typeof v === 'number' || (!isNaN(Number(v)) && !isNaN(parseFloat(v)))) {
      numberCount++;
    } else if (!isNaN(Date.parse(v)) && isNaN(Number(v)) && String(v).length > 4) {
      dateCount++;
    }
  }

  const threshold = nonNulls.length * 0.7;
  if (numberCount >= threshold) return 'number';
  if (booleanCount >= threshold) return 'boolean';
  if (dateCount >= threshold) return 'date';

  const uniqueSet = new Set(nonNulls);
  if (uniqueSet.size <= Math.min(10, nonNulls.length * 0.2)) {
    return 'category';
  }

  return 'string';
}

export function computeColumnStats(name: string, rawValues: any[]): ColumnSchema {
  const type = inferDataType(rawValues);
  const nullCount = rawValues.filter((v) => v === null || v === undefined || v === '').length;
  const uniqueCount = new Set(rawValues).size;
  const sampleValues = Array.from(new Set(rawValues.filter((v) => v !== null && v !== undefined))).slice(0, 5);

  let min: number | string | undefined;
  let max: number | string | undefined;
  let mean: number | undefined;
  let median: number | undefined;
  let std: number | undefined;

  if (type === 'number') {
    const nums = rawValues
      .map((v) => (typeof v === 'number' ? v : parseFloat(v)))
      .filter((v) => !isNaN(v))
      .sort((a, b) => a - b);

    if (nums.length > 0) {
      min = nums[0];
      max = nums[nums.length - 1];
      const sum = nums.reduce((acc, curr) => acc + curr, 0);
      mean = Number((sum / nums.length).toFixed(2));
      const mid = Math.floor(nums.length / 2);
      median = nums.length % 2 !== 0 ? nums[mid] : Number(((nums[mid - 1] + nums[mid]) / 2).toFixed(2));

      const variance = nums.reduce((acc, curr) => acc + Math.pow(curr - (mean || 0), 2), 0) / nums.length;
      std = Number(Math.sqrt(variance).toFixed(2));
    }
  }

  return {
    name,
    type,
    sampleValues,
    uniqueCount,
    nullCount,
    min,
    max,
    mean,
    median,
    std,
  };
}

export function parseDatasetFromRaw(rows: Record<string, any>[], name: string, fileName?: string, fileSize?: string): Dataset {
  if (!rows || rows.length === 0) {
    return {
      id: `ds-${Date.now()}`,
      name,
      rowCount: 0,
      columnCount: 0,
      columns: [],
      data: [],
      fileName,
      fileSize,
      uploadDate: new Date().toISOString(),
    };
  }

  const columnNames = Object.keys(rows[0]);
  const columns: ColumnSchema[] = columnNames.map((col) => {
    const values = rows.map((r) => r[col]);
    return computeColumnStats(col, values);
  });

  return {
    id: `ds-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    name,
    rowCount: rows.length,
    columnCount: columnNames.length,
    columns,
    data: rows,
    fileName,
    fileSize,
    uploadDate: new Date().toISOString(),
  };
}

export function aggregateData(
  data: Record<string, any>[],
  xAxis: string,
  yAxis: string,
  aggregation: AggregationType,
  secondaryYAxis?: string,
  groupBy?: string,
  sortBy: 'x' | 'y' | 'none' = 'none',
  sortOrder: 'asc' | 'desc' = 'desc',
  limit: number = 30
): any[] {
  if (!data || data.length === 0 || !xAxis) return [];

  // Grouping map
  const groups: Record<string, { count: number; sumY: number; valuesY: number[]; sumSec?: number; valuesSec?: number[] }> = {};

  for (const row of data) {
    const xVal = String(row[xAxis] ?? 'Unknown');
    const yVal = typeof row[yAxis] === 'number' ? row[yAxis] : parseFloat(row[yAxis]) || 0;
    const secVal = secondaryYAxis ? (typeof row[secondaryYAxis] === 'number' ? row[secondaryYAxis] : parseFloat(row[secondaryYAxis]) || 0) : undefined;

    if (!groups[xVal]) {
      groups[xVal] = { count: 0, sumY: 0, valuesY: [], sumSec: 0, valuesSec: [] };
    }

    groups[xVal].count += 1;
    groups[xVal].sumY += yVal;
    groups[xVal].valuesY.push(yVal);

    if (secVal !== undefined) {
      groups[xVal].sumSec = (groups[xVal].sumSec || 0) + secVal;
      groups[xVal].valuesSec?.push(secVal);
    }
  }

  let result = Object.entries(groups).map(([x, stats]) => {
    let yComputed = 0;
    if (aggregation === 'sum') yComputed = stats.sumY;
    else if (aggregation === 'avg') yComputed = stats.sumY / stats.count;
    else if (aggregation === 'count') yComputed = stats.count;
    else if (aggregation === 'min') yComputed = Math.min(...stats.valuesY);
    else if (aggregation === 'max') yComputed = Math.max(...stats.valuesY);
    else yComputed = stats.valuesY[0] || 0;

    const item: Record<string, any> = {
      [xAxis]: x,
      [yAxis]: Number(yComputed.toFixed(2)),
    };

    if (secondaryYAxis && stats.valuesSec && stats.valuesSec.length > 0) {
      let secComputed = 0;
      if (aggregation === 'sum') secComputed = stats.sumSec || 0;
      else if (aggregation === 'avg') secComputed = (stats.sumSec || 0) / stats.count;
      else if (aggregation === 'count') secComputed = stats.count;
      else if (aggregation === 'min') secComputed = Math.min(...stats.valuesSec);
      else if (aggregation === 'max') secComputed = Math.max(...stats.valuesSec);
      item[secondaryYAxis] = Number(secComputed.toFixed(2));
    }

    return item;
  });

  if (sortBy === 'x') {
    result.sort((a, b) => (sortOrder === 'asc' ? String(a[xAxis]).localeCompare(String(b[xAxis])) : String(b[xAxis]).localeCompare(String(a[xAxis]))));
  } else if (sortBy === 'y') {
    result.sort((a, b) => (sortOrder === 'asc' ? a[yAxis] - b[yAxis] : b[yAxis] - a[yAxis]));
  }

  return result.slice(0, limit);
}

export function calculateCorrelation(data: Record<string, any>[], colA: string, colB: string): number {
  const pairs = data
    .map((r) => [parseFloat(r[colA]), parseFloat(r[colB])])
    .filter(([a, b]) => !isNaN(a) && !isNaN(b));

  if (pairs.length < 2) return 0;

  const n = pairs.length;
  const sumA = pairs.reduce((acc, [a]) => acc + a, 0);
  const sumB = pairs.reduce((acc, [, b]) => acc + b, 0);
  const meanA = sumA / n;
  const meanB = sumB / n;

  let num = 0;
  let denA = 0;
  let denB = 0;

  for (const [a, b] of pairs) {
    const diffA = a - meanA;
    const diffB = b - meanB;
    num += diffA * diffB;
    denA += diffA * diffA;
    denB += diffB * diffB;
  }

  if (denA === 0 || denB === 0) return 0;
  return Number((num / Math.sqrt(denA * denB)).toFixed(3));
}

export function detectAnomalies(data: Record<string, any>[], numericCol: string): { index: number; value: number; zScore: number; row: any }[] {
  const vals = data.map((r) => parseFloat(r[numericCol])).filter((v) => !isNaN(v));
  if (vals.length < 4) return [];

  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const std = Math.sqrt(vals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / vals.length);
  if (std === 0) return [];

  const anomalies: { index: number; value: number; zScore: number; row: any }[] = [];

  data.forEach((row, idx) => {
    const val = parseFloat(row[numericCol]);
    if (!isNaN(val)) {
      const zScore = (val - mean) / std;
      if (Math.abs(zScore) > 2.5) {
        anomalies.push({ index: idx, value: val, zScore: Number(zScore.toFixed(2)), row });
      }
    }
  });

  return anomalies;
}

export function formatMetricNumber(val: number | string | undefined): string {
  if (val === undefined || val === null) return '-';
  const num = typeof val === 'number' ? val : parseFloat(val);
  if (isNaN(num)) return String(val);

  if (Math.abs(num) >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B';
  if (Math.abs(num) >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (Math.abs(num) >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return Number.isInteger(num) ? num.toString() : num.toFixed(2);
}

export function exportToCsv(data: Record<string, any>[], filename: string = 'export.csv') {
  if (!data || data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(',')];

  for (const row of data) {
    const values = headers.map((header) => {
      const val = row[header] ?? '';
      const escaped = String(val).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
