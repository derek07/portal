import { z } from 'zod';

export const ServiceSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().optional(),
  status: z.enum(['UP', 'DOWN', 'MAINTENANCE']),
  observability: z.object({
    uptime: z.number().min(0).max(100),
    errorRate: z.number().min(0).max(100),
    responseTime: z.number().min(0),
  }),
});

export const ServicesSchema = z.array(ServiceSchema);