import type { ApiType } from "@/app/api/[[...route]]/route";
import { hc } from "hono/client";
import { envConfig } from "./config";

export const client = hc<ApiType>(envConfig.NEXT_PUBLIC_APP_URL);
