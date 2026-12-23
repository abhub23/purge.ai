import { z } from 'zod';

export const reviewRequestSchema = z.object({
  url: z.string().min(1),
});
