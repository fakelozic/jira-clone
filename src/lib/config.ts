import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const envConfig = createEnv({
  /*
   * Server Side Environment Variables
   * These are ONLY available on the server.
   * If you try to access these on the client, it will throw a helpful error.
   */
  server: {
    NEXT_NODE_ENV: z.enum(["development", "production"]),
    NEXT_APPWRITE_KEY: z.string().min(1),
  },

  /*
   * Client Side Environment Variables
   * These are available on the client and server.
   * You MUST allow them to be exposed by prefixing with NEXT_PUBLIC_.
   */
  client: {
    NEXT_PUBLIC_APP_URL: z.url(),
    NEXT_PUBLIC_APPWRITE_ENDPOINT: z.url(),
    NEXT_PUBLIC_APPWRITE_PROJECT: z.string().min(1),
    NEXT_PUBLIC_APPWRITE_DATABASE_ID: z.string().min(1),
  },

  /*
   * Due to how Next.js bundles environment variables on the client,
   * we need to manually destructure them to make sure all are included in bundle.
   * Just copy your client variables here.
   */
  runtimeEnv: {
    NEXT_NODE_ENV: process.env.NODE_ENV,
    NEXT_APPWRITE_KEY: process.env.NEXT_APPWRITE_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_APPWRITE_ENDPOINT: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
    NEXT_PUBLIC_APPWRITE_PROJECT: process.env.NEXT_PUBLIC_APPWRITE_PROJECT,
    NEXT_PUBLIC_APPWRITE_DATABASE_ID:
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
  },
});
