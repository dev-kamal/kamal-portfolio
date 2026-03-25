import { z } from "zod";

const envSchema = z.object({
  CONTACT_EMAIL: z.string().email().default("hello@example.com"),
  CONTACT_PHONE: z.string().min(10).default("+91 9429939614"),
  FEATURE_FLAG_CASE_STUDIES: z.enum(["true", "false"]).default("true"),
  GITHUB_URL: z.url().default("https://github.com/dev-kamal"),
  LINKEDIN_URL: z.url().default(
    "https://www.linkedin.com/in/kamal-ansari-982596184?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  ),
  NEXT_PUBLIC_SITE_NAME: z.string().min(2).default("Kamal"),
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  PORTFOLIO_OWNER: z.string().min(2).default("Kamal"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Invalid environment variables",
    parsedEnv.error.flatten().fieldErrors,
  );
  throw new Error("Invalid environment variables");
}

export const env = {
  ...parsedEnv.data,
  FEATURE_FLAG_CASE_STUDIES:
    parsedEnv.data.FEATURE_FLAG_CASE_STUDIES === "true",
};
