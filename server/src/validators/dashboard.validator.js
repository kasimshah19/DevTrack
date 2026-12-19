import { z } from 'zod';

export const dashboardQuerySchema = z
  .object({
    scope: z.enum(['all', 'mine']).default('all'),
  })
  .strict();
