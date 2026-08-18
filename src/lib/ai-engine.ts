import { AiModelConfig, ChartConfig, ChatMessage, Dataset } from '@/types';

export const AI_MODELS: AiModelConfig[] = [
  {
    id: 'auto',
    provider: 'auto',
    name: 'Smart Auto-Route (Mistral ➔ Groq ➔ Gemini ➔ DeepSeek)',
    modelString: 'auto-cascade',
    description: 'Intelligent latency & accuracy routing with automatic failover.',
    badge: 'Recommended',
    speed: 'Ultra Fast',
  },
  {
    id: 'mistral-small',
    provider: 'mistral',
    name: 'Mistral Small Enterprise',
    modelString: 'mistral-small-latest',
    description: 'State-of-the-art mathematical & statistical reasoning.',
    badge: 'High Accuracy',
    speed: 'Fast',
  },
  {
    id: 'groq-llama3',
    provider: 'groq',
    name: 'Groq Llama 3.1 8B Instant',
    modelString: 'llama-3.1-8b-instant',
    fallbackModel: 'llama-3.3-70b-versatile',
    description: 'Sub-second inference speed powered by LPU acceleration.',
    badge: 'Blazing Fast',
    speed: 'Ultra Fast',
  },
  {
    id: 'gemini-flash',
    provider: 'gemini',
    name: 'Google Gemini 1.5 Flash',
    modelString: 'gemini-1.5-flash',
    fallbackModel: 'gemini-2.0-flash',
    description: 'High context window with analytical reasoning.',
    badge: 'Multimodal',
    speed: 'Fast',
  },
  {
    id: 'openrouter-deepseek',
    provider: 'openrouter',
    name: 'DeepSeek / Nemotron (OpenRouter)',
    modelString: 'deepseek/deepseek-chat',
    fallbackModel: 'nvidia/nemotron-3-super-120b-a12b:free',
    description: 'Deep analytical synthesis and multi-step reasoning.',
    badge: 'High Reasoning',
    speed: 'High Reasoning',
  },
];

interface ProviderCredentials {
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  fallbackModel?: string;
}

function getProviderConfig(provider: 'groq' | 'gemini' | 'mistral' | 'openrouter'): ProviderCredentials {
  switch (provider) {
    case 'mistral':
      return {
        apiKey: process.env.MISTRAL_API_KEY,
        baseUrl: process.env.MISTRAL_BASE_URL || 'https://api.mistral.ai/v1',
        model: process.env.MISTRAL_CHAT_MODEL || 'mistral-small-latest',
      };
    case 'groq':
      return {
        apiKey: process.env.GROQ_API_KEY,
        baseUrl: process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1',
        model: process.env.GROQ_FALLBACK_MODEL || 'llama-3.1-8b-instant',
        fallbackModel: process.env.GROQ_CHAT_MODEL || 'llama-3.3-70b-versatile',
      };
    case 'gemini':
      return {
        apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY,
        baseUrl: process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai',
        model: process.env.GEMINI_CHAT_MODEL || 'gemini-1.5-flash',
        fallbackModel: process.env.GEMINI_FALLBACK_MODEL || 'gemini-2.0-flash',
      };
    case 'openrouter':
      return {
        apiKey: process.env.OPENROUTER_API_KEY,
        baseUrl: process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1',
        model: 'deepseek/deepseek-chat',
        fallbackModel: 'nvidia/nemotron-3-super-120b-a12b:free',
      };
  }
}

async function callChatCompletion(
  baseUrl: string,
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
  temperature: number = 0.3
): Promise<string> {
  const url = `${baseUrl.replace(/\/$/, '')}/chat/completions`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://omniviz-ai.vercel.app',
      'X-Title': 'OmniViz AI Data Agent',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: 2500,
    }),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`API error (${res.status}): ${errorBody}`);
  }

  const json = await res.json();
  return json.choices?.[0]?.message?.content || '';
}

export function buildSystemPrompt(dataset?: Dataset): string {
  if (!dataset || !dataset.columns || dataset.columns.length === 0) {
    return `You are OmniViz AI, a Principal Data Scientist and Business Intelligence visualization architect.
Your mission is to provide rigorous statistical analysis, deep domain insights, and production-grade visualizations.
Respond in structured GitHub-flavored Markdown.`;
  }

  const columnsSummary = dataset.columns
    .map(
      (c) =>
        `- **${c.name}** (${c.type}): unique=${c.uniqueCount}, nulls=${c.nullCount}${
          c.type === 'number'
            ? `, min=${c.min}, max=${c.max}, mean=${c.mean}, median=${c.median}, std=${c.std}`
            : `, sample values=[${c.sampleValues.slice(0, 4).map((v) => `"${v}"`).join(', ')}]`
        }`
    )
    .join('\n');

  const sampleRowsJson = JSON.stringify(dataset.data.slice(0, 5), null, 2);

  return `You are OmniViz AI, a Principal Data Scientist and Business Intelligence architect.
You are analyzing the dataset: "${dataset.name}" (${dataset.rowCount} rows, ${dataset.columnCount} columns).

### DATASET SCHEMA & STATISTICAL PROFILE:
${columnsSummary}

### SAMPLE DATA PREVIEW (First 5 records):
\`\`\`json
${sampleRowsJson}
\`\`\`

### YOUR GOAL:
When answering the user's inquiry:
1. Provide a direct, data-backed answer with executive clarity.
2. If relevant, propose an exact chart specification in a JSON block with \`\`\`chart_config ... \`\`\` format:
\`\`\`chart_config
{
  "title": "Clear Title of Chart",
  "description": "Brief description of what this reveals",
  "type": "bar" | "horizontal_bar" | "line" | "area" | "scatter" | "pie" | "donut" | "radar" | "composed",
  "xAxis": "<exact_column_name_from_dataset>",
  "yAxis": "<exact_numeric_column_name>",
  "secondaryYAxis": "<optional_second_numeric_column>",
  "aggregation": "sum" | "avg" | "count" | "min" | "max" | "none",
  "colorTheme": "indigo" | "emerald" | "cyan" | "rose" | "amber" | "violet" | "sunset"
}
\`\`\`
3. If Python code is helpful, provide clean Python Pandas code in a \`\`\`python ... \`\`\` block.
4. If SQL is helpful, provide standard SQL in a \`\`\`sql ... \`\`\` block.
5. Conclude with 2-3 high-impact strategic insights and 2 suggested follow-up queries.`;
}

export function parseAiResponse(rawText: string, modelName: string): Partial<ChatMessage> {
  let chartRecommendation: ChartConfig | undefined;
  let pythonCode: string | undefined;
  let sqlQuery: string | undefined;
  const insights: string[] = [];
  const suggestedFollowUps: string[] = [];

  const chartMatch = rawText.match(/```chart_config\s*([\s\S]*?)\s*```/);
  if (chartMatch) {
    try {
      const parsed = JSON.parse(chartMatch[1]);
      chartRecommendation = {
        id: `ai-chart-${Date.now()}`,
        title: parsed.title || 'AI Recommended Chart',
        description: parsed.description || '',
        type: parsed.type || 'bar',
        xAxis: parsed.xAxis,
        yAxis: parsed.yAxis,
        secondaryYAxis: parsed.secondaryYAxis,
        aggregation: parsed.aggregation || 'sum',
        colorTheme: parsed.colorTheme || 'indigo',
        showGrid: true,
        showLegend: true,
      };
    } catch (e) {
      console.warn('Failed to parse chart_config JSON:', e);
    }
  }

  const pythonMatch = rawText.match(/```python\s*([\s\S]*?)\s*```/);
  if (pythonMatch) {
    pythonCode = pythonMatch[1].trim();
  }

  const sqlMatch = rawText.match(/```sql\s*([\s\S]*?)\s*```/);
  if (sqlMatch) {
    sqlQuery = sqlMatch[1].trim();
  }

  const cleanContent = rawText.replace(/```chart_config[\s\S]*?```/g, '').trim();

  return {
    content: cleanContent || rawText,
    modelUsed: modelName,
    chartRecommendation,
    pythonCode,
    sqlQuery,
    insights,
    suggestedFollowUps,
  };
}

export async function executeAiQuery(
  userMessage: string,
  history: { role: string; content: string }[],
  dataset?: Dataset,
  modelSelection: string = 'auto'
): Promise<{ text: string; modelUsed: string; parsed: Partial<ChatMessage> }> {
  const systemPrompt = buildSystemPrompt(dataset);
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-6),
    { role: 'user', content: userMessage },
  ];

  let cascadePlan: { provider: 'groq' | 'gemini' | 'mistral' | 'openrouter'; model: string }[] = [];

  if (modelSelection === 'auto' || modelSelection === 'auto-cascade') {
    cascadePlan = [
      { provider: 'mistral', model: 'mistral-small-latest' },
      { provider: 'groq', model: 'llama-3.1-8b-instant' },
      { provider: 'gemini', model: 'gemini-1.5-flash' },
      { provider: 'openrouter', model: 'deepseek/deepseek-chat' },
    ];
  } else if (modelSelection.includes('mistral')) {
    cascadePlan = [
      { provider: 'mistral', model: 'mistral-small-latest' },
      { provider: 'groq', model: 'llama-3.1-8b-instant' },
    ];
  } else if (modelSelection.includes('groq')) {
    cascadePlan = [
      { provider: 'groq', model: 'llama-3.1-8b-instant' },
      { provider: 'mistral', model: 'mistral-small-latest' },
    ];
  } else if (modelSelection.includes('gemini')) {
    cascadePlan = [
      { provider: 'gemini', model: 'gemini-1.5-flash' },
      { provider: 'mistral', model: 'mistral-small-latest' },
    ];
  } else {
    cascadePlan = [
      { provider: 'openrouter', model: 'deepseek/deepseek-chat' },
      { provider: 'mistral', model: 'mistral-small-latest' },
    ];
  }

  let lastError: any = null;

  for (const step of cascadePlan) {
    try {
      const config = getProviderConfig(step.provider);
      if (!config.apiKey) continue;

      const rawText = await callChatCompletion(config.baseUrl!, config.apiKey, step.model, messages);
      const parsed = parseAiResponse(rawText, `${step.provider.toUpperCase()} (${step.model})`);

      return {
        text: rawText,
        modelUsed: `${step.provider.toUpperCase()} · ${step.model}`,
        parsed,
      };
    } catch (err: any) {
      console.warn(`Cascade provider ${step.provider} / ${step.model} failed:`, err?.message || err);
      lastError = err;
    }
  }

  throw new Error(`All AI providers failed. Last error: ${lastError?.message || 'Unknown network error'}`);
}
