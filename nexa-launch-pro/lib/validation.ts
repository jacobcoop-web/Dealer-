import { z } from 'zod';

export const demoRequestSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  dealershipName: z.string().min(2),
  rooftopCount: z.string().min(1),
  crm: z.string().min(1),
  phoneSystem: z.string().min(1),
  monthlyLeadVolume: z.string().min(1),
  notes: z.string().optional().default('')
});

export const transcriptSchema = z.object({
  transcript: z.string().min(30),
  vehicleInterest: z.string().optional().default('Unknown'),
  callerName: z.string().optional().default('Unknown Caller')
});
