import { NextRequest, NextResponse } from 'next/server';
import { executeAiQuery } from '@/lib/ai-engine';
import { generateAutoExecutiveReport } from '@/lib/chart-generator';
import { Dataset } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { dataset, model = 'auto' } = body;

    if (!dataset || !dataset.columns || dataset.columns.length === 0) {
      return NextResponse.json({ error: 'Valid dataset is required' }, { status: 400 });
    }

    // Generate local rule-based baseline
    const baseReport = generateAutoExecutiveReport(dataset as Dataset);

    // Query AI for enhanced executive summary and strategic insights
    const prompt = `Perform a high-level executive data audit for dataset "${dataset.name}".
Identify top anomalies, growth opportunities, and critical strategic takeaways.
Provide 3 key bullet points for Key Findings and 3 strategic Recommendations.`;

    let aiFindings = baseReport.keyFindings;
    let aiRecommendations = baseReport.recommendedActions;
    let aiSummary = baseReport.summary;
    let modelUsed = 'Heuristic Engine';

    try {
      const aiResult = await executeAiQuery(prompt, [], dataset as Dataset, model);
      modelUsed = aiResult.modelUsed;
      if (aiResult.parsed.content) {
        aiSummary = aiResult.parsed.content;
      }
    } catch (aiErr) {
      console.warn('AI executive analysis fallback to heuristic:', aiErr);
    }

    return NextResponse.json({
      success: true,
      report: {
        ...baseReport,
        summary: aiSummary,
        keyFindings: aiFindings,
        recommendedActions: aiRecommendations,
      },
      modelUsed,
    });
  } catch (error: any) {
    console.error('Analyze API Route Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An error occurred during dataset analysis.',
      },
      { status: 500 }
    );
  }
}
