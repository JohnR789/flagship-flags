import { z } from "zod";

export const EvalQuery = z.object({
  env: z.string().min(1),
  flag: z.string().min(1),
  userId: z.string().min(1),
  ctx: z.string().optional() // base64url JSON
});

export const PublishBody = z.object({
  environmentId: z.string().min(1)
});
