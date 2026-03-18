import { transcriptSchema } from '@/lib/validation';
import { sampleCallAnalysis } from '@/lib/mock-data';

export async function analyzeCall(input: unknown) {
  const parsed = transcriptSchema.parse(input);
  const intentBoost = Math.min(99, Math.max(62, Math.floor(parsed.transcript.length / 12)));
  return {
    ...sampleCallAnalysis,
    summary: `${parsed.callerName} is interested in ${parsed.vehicleInterest}. ${sampleCallAnalysis.summary}`,
    intentScore: intentBoost,
    followUpDraft: `Hi ${parsed.callerName} — thanks for calling today about the ${parsed.vehicleInterest}. I pulled the best current options and can send pricing, payment ranges, and next steps right away. Are you free later today for a quick follow-up?`
  };
}
