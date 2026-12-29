
import { z } from "zod";

const envSchema = z.object({
  API_URL: z.string().url("API_URL must be a valid URL"),
});

export const env = envSchema.parse({
  API_URL: process.env.API_URL,
});
