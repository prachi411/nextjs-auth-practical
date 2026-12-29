
import { z } from "zod";


const envSchema = z.object({
  API_URL: z.url({
    error: (issue) =>
      issue.input === undefined
        ? "API_URL is missing. Copy .env.example to .env.local and set it."
        : "API_URL must be a valid URL.",
  }),
});
export const env = envSchema.parse({
  API_URL: process.env.API_URL,
});