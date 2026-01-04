import { Hono } from "hono";
import { handle } from "hono/vercel";
import { auth } from "@/features/auth/server/routes";

const app = new Hono().basePath("/api");

export const apiRoutes = app.route("/auth", auth);

const handler = handle(app);
export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as DELETE,
  handler as PATCH,
};

export type ApiType = typeof apiRoutes;
