import { betterAuth } from "better-auth";
import { pocketBaseAdapter } from "pocketbase-better-auth";
import PocketBase from "pocketbase";

const pb = new PocketBase("http://127.0.0.1:8090");
await pb.admins.authWithPassword("jackramsay770@gmail.com", "Passw0rd1!");

export const auth = betterAuth({
  database: pocketBaseAdapter({
    pb,
    usePlural: false, // IMPORTANT: Use false to match the singular schema names (user, session, account, verification)
    debugLogs: false, // set true for verbose logs
  }),
  emailAndPassword: { enabled: true },
});