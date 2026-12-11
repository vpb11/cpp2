import { betterAuth } from "better-auth";
import process from "node:process";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.SUPABASE_DIRECT!, //Direct connection string postgress
  }),
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: ["http://*.*", "https://*.*"], //Allowing all origins
});
