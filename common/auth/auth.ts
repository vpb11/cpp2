import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins";
import process from "node:process";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.SUPABASE_DIRECT!,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [bearer()],
  trustedOrigins: [
    "tauri://localhost",
    "http://tauri.localhost",
    "http://localhost:1420",
  ],
});