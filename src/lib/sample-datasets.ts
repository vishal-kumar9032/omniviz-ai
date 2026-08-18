export interface SampleDatasetDefinition {
  id: string;
  name: string;
  category: string;
  description: string;
  rows: number;
  columns: number;
  data: Record<string, any>[];
}

export const SAMPLE_DATASETS: SampleDatasetDefinition[] = [
  {
    id: 'saas-metrics',
    name: 'SaaS Revenue & Customer Cohorts',
    category: 'Finance & Growth',
    description: 'Monthly Recurring Revenue (MRR), Churn Rate, Customer Acquisition Cost (CAC), Net Dollar Retention (NDR) across tiers.',
    rows: 24,
    columns: 9,
    data: [
      { Month: '2023-01', MRR: 42500, ARR: 510000, NewUsers: 340, ChurnRate: 2.1, CAC: 210, LTV: 3800, Plan: 'Pro', Region: 'North America' },
      { Month: '2023-02', MRR: 46800, ARR: 561600, NewUsers: 390, ChurnRate: 1.9, CAC: 205, LTV: 4100, Plan: 'Pro', Region: 'North America' },
      { Month: '2023-03', MRR: 52100, ARR: 625200, NewUsers: 450, ChurnRate: 1.8, CAC: 195, LTV: 4350, Plan: 'Enterprise', Region: 'Europe' },
      { Month: '2023-04', MRR: 57400, ARR: 688800, NewUsers: 480, ChurnRate: 1.6, CAC: 190, LTV: 4600, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2023-05', MRR: 63900, ARR: 766800, NewUsers: 540, ChurnRate: 1.5, CAC: 185, LTV: 4900, Plan: 'Pro', Region: 'Asia Pacific' },
      { Month: '2023-06', MRR: 71200, ARR: 854400, NewUsers: 610, ChurnRate: 1.4, CAC: 175, LTV: 5200, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2023-07', MRR: 78500, ARR: 942000, NewUsers: 680, ChurnRate: 1.3, CAC: 170, LTV: 5500, Plan: 'Pro', Region: 'Europe' },
      { Month: '2023-08', MRR: 86400, ARR: 1036800, NewUsers: 740, ChurnRate: 1.2, CAC: 165, LTV: 5800, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2023-09', MRR: 94800, ARR: 1137600, NewUsers: 810, ChurnRate: 1.1, CAC: 160, LTV: 6150, Plan: 'Pro', Region: 'Asia Pacific' },
      { Month: '2023-10', MRR: 104200, ARR: 1250400, NewUsers: 890, ChurnRate: 1.1, CAC: 155, LTV: 6500, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2023-11', MRR: 115000, ARR: 1380000, NewUsers: 980, ChurnRate: 1.0, CAC: 150, LTV: 6900, Plan: 'Enterprise', Region: 'Europe' },
      { Month: '2023-12', MRR: 128500, ARR: 1542000, NewUsers: 1120, ChurnRate: 0.9, CAC: 145, LTV: 7400, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2024-01', MRR: 141000, ARR: 1692000, NewUsers: 1210, ChurnRate: 0.9, CAC: 142, LTV: 7800, Plan: 'Pro', Region: 'North America' },
      { Month: '2024-02', MRR: 154500, ARR: 1854000, NewUsers: 1320, ChurnRate: 0.8, CAC: 138, LTV: 8200, Plan: 'Enterprise', Region: 'Europe' },
      { Month: '2024-03', MRR: 169800, ARR: 2037600, NewUsers: 1460, ChurnRate: 0.8, CAC: 135, LTV: 8700, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2024-04', MRR: 185200, ARR: 2222400, NewUsers: 1590, ChurnRate: 0.7, CAC: 130, LTV: 9150, Plan: 'Pro', Region: 'Asia Pacific' },
      { Month: '2024-05', MRR: 202400, ARR: 2428800, NewUsers: 1730, ChurnRate: 0.7, CAC: 128, LTV: 9600, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2024-06', MRR: 221000, ARR: 2652000, NewUsers: 1890, ChurnRate: 0.6, CAC: 124, LTV: 10200, Plan: 'Enterprise', Region: 'Europe' },
      { Month: '2024-07', MRR: 241500, ARR: 2898000, NewUsers: 2060, ChurnRate: 0.6, CAC: 120, LTV: 10800, Plan: 'Pro', Region: 'North America' },
      { Month: '2024-08', MRR: 263800, ARR: 3165600, NewUsers: 2250, ChurnRate: 0.5, CAC: 118, LTV: 11450, Plan: 'Enterprise', Region: 'Asia Pacific' },
      { Month: '2024-09', MRR: 288000, ARR: 3456000, NewUsers: 2450, ChurnRate: 0.5, CAC: 115, LTV: 12100, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2024-10', MRR: 314500, ARR: 3774000, NewUsers: 2680, ChurnRate: 0.4, CAC: 112, LTV: 12800, Plan: 'Pro', Region: 'Europe' },
      { Month: '2024-11', MRR: 343200, ARR: 4118400, NewUsers: 2920, ChurnRate: 0.4, CAC: 110, LTV: 13500, Plan: 'Enterprise', Region: 'North America' },
      { Month: '2024-12', MRR: 375000, ARR: 4500000, NewUsers: 3200, ChurnRate: 0.3, CAC: 105, LTV: 14400, Plan: 'Enterprise', Region: 'North America' }
    ]
  },
  {
    id: 'global-ecommerce',
    name: 'Global E-Commerce Sales & Profitability',
    category: 'Retail & Commerce',
    description: 'Multi-category retail breakdown by Product Category, Region, Discount, Shipping Cost, Profit Margin, and Units Sold.',
    rows: 16,
    columns: 8,
    data: [
      { Category: 'Electronics', Subcategory: 'Smartphones', Sales: 485000, Profit: 128000, UnitsSold: 1200, Discount: 0.08, Region: 'North America', Rating: 4.7 },
      { Category: 'Electronics', Subcategory: 'Laptops', Sales: 620000, Profit: 155000, UnitsSold: 850, Discount: 0.05, Region: 'Europe', Rating: 4.8 },
      { Category: 'Electronics', Subcategory: 'Audio & Wearables', Sales: 230000, Profit: 74000, UnitsSold: 2100, Discount: 0.12, Region: 'Asia Pacific', Rating: 4.5 },
      { Category: 'Home & Living', Subcategory: 'Smart Appliances', Sales: 310000, Profit: 89000, UnitsSold: 920, Discount: 0.10, Region: 'North America', Rating: 4.3 },
      { Category: 'Home & Living', Subcategory: 'Furniture', Sales: 410000, Profit: 98000, UnitsSold: 640, Discount: 0.15, Region: 'Europe', Rating: 4.2 },
      { Category: 'Fashion & Apparel', Subcategory: 'Footwear', Sales: 290000, Profit: 104000, UnitsSold: 3400, Discount: 0.18, Region: 'North America', Rating: 4.6 },
      { Category: 'Fashion & Apparel', Subcategory: 'Designer Wear', Sales: 380000, Profit: 162000, UnitsSold: 1100, Discount: 0.05, Region: 'Europe', Rating: 4.9 },
      { Category: 'Fashion & Apparel', Subcategory: 'Activewear', Sales: 215000, Profit: 78000, UnitsSold: 2800, Discount: 0.14, Region: 'Latin America', Rating: 4.4 },
      { Category: 'Beauty & Wellness', Subcategory: 'Skincare', Sales: 340000, Profit: 152000, UnitsSold: 4200, Discount: 0.09, Region: 'Asia Pacific', Rating: 4.8 },
      { Category: 'Beauty & Wellness', Subcategory: 'Supplements', Sales: 195000, Profit: 83000, UnitsSold: 2900, Discount: 0.11, Region: 'North America', Rating: 4.5 },
      { Category: 'Sports & Outdoors', Subcategory: 'Cycling', Sales: 280000, Profit: 69000, UnitsSold: 780, Discount: 0.07, Region: 'Europe', Rating: 4.6 },
      { Category: 'Sports & Outdoors', Subcategory: 'Fitness Gear', Sales: 225000, Profit: 71000, UnitsSold: 1950, Discount: 0.13, Region: 'North America', Rating: 4.3 },
      { Category: 'Books & Media', Subcategory: 'Digital Audiobooks', Sales: 145000, Profit: 112000, UnitsSold: 8900, Discount: 0.02, Region: 'Global', Rating: 4.9 },
      { Category: 'Automotive', Subcategory: 'EV Accessories', Sales: 260000, Profit: 81000, UnitsSold: 1400, Discount: 0.06, Region: 'Europe', Rating: 4.5 },
      { Category: 'Gaming', Subcategory: 'Consoles & VR', Sales: 510000, Profit: 119000, UnitsSold: 1350, Discount: 0.04, Region: 'North America', Rating: 4.7 },
      { Category: 'Gaming', Subcategory: 'Accessories', Sales: 185000, Profit: 68000, UnitsSold: 2600, Discount: 0.15, Region: 'Asia Pacific', Rating: 4.4 }
    ]
  },
  {
    id: 'ai-chip-performance',
    name: 'AI Accelerators Benchmark & Energy Efficiency',
    category: 'Hardware & AI',
    description: 'FP16 TFLOPS, Memory Bandwidth (GB/s), TDP Power (Watts), Cost ($), and TOPS per Watt efficiency comparisons.',
    rows: 10,
    columns: 8,
    data: [
      { Accelerator: 'Nvidia H100 SXM', Vendor: 'Nvidia', FP16_TFLOPS: 1979, Memory_GB: 80, Bandwidth_GBs: 3350, TDP_Watts: 700, Price_USD: 30000, Efficiency_TFLOPS_Per_Watt: 2.82 },
      { Accelerator: 'Nvidia B200 SXM', Vendor: 'Nvidia', FP16_TFLOPS: 4500, Memory_GB: 192, Bandwidth_GBs: 8000, TDP_Watts: 1000, Price_USD: 40000, Efficiency_TFLOPS_Per_Watt: 4.50 },
      { Accelerator: 'AMD Instinct MI300X', Vendor: 'AMD', FP16_TFLOPS: 2614, Memory_GB: 192, Bandwidth_GBs: 5300, TDP_Watts: 750, Price_USD: 20000, Efficiency_TFLOPS_Per_Watt: 3.48 },
      { Accelerator: 'Google TPU v5p', Vendor: 'Google', FP16_TFLOPS: 918, Memory_GB: 95, Bandwidth_GBs: 2765, TDP_Watts: 450, Price_USD: 18000, Efficiency_TFLOPS_Per_Watt: 2.04 },
      { Accelerator: 'Google TPU v5e', Vendor: 'Google', FP16_TFLOPS: 393, Memory_GB: 16, Bandwidth_GBs: 820, TDP_Watts: 200, Price_USD: 7500, Efficiency_TFLOPS_Per_Watt: 1.96 },
      { Accelerator: 'AWS Trainium 2', Vendor: 'Amazon', FP16_TFLOPS: 1300, Memory_GB: 96, Bandwidth_GBs: 3200, TDP_Watts: 500, Price_USD: 16000, Efficiency_TFLOPS_Per_Watt: 2.60 },
      { Accelerator: 'Intel Gaudi 3', Vendor: 'Intel', FP16_TFLOPS: 1835, Memory_GB: 128, Bandwidth_GBs: 3700, TDP_Watts: 600, Price_USD: 15650, Efficiency_TFLOPS_Per_Watt: 3.05 },
      { Accelerator: 'Groq LPU Node', Vendor: 'Groq', FP16_TFLOPS: 750, Memory_GB: 230, Bandwidth_GBs: 80000, TDP_Watts: 480, Price_USD: 22000, Efficiency_TFLOPS_Per_Watt: 1.56 },
      { Accelerator: 'Apple M4 Max', Vendor: 'Apple', FP16_TFLOPS: 64, Memory_GB: 128, Bandwidth_GBs: 546, TDP_Watts: 75, Price_USD: 3999, Efficiency_TFLOPS_Per_Watt: 0.85 },
      { Accelerator: 'Cerebras CS-3', Vendor: 'Cerebras', FP16_TFLOPS: 125000, Memory_GB: 1200, Bandwidth_GBs: 21000000, TDP_Watts: 23000, Price_USD: 2500000, Efficiency_TFLOPS_Per_Watt: 5.43 }
    ]
  }
];
