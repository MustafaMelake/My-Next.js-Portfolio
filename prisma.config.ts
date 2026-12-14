import { defineConfig } from "prisma/config";

// The CLI (migrate, studio) uses the direct Neon URL; the app itself uses the
// pooled DATABASE_URL through the pg adapter in lib/prisma.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DIRECT_URL ?? process.env.DATABASE_URL },
});
