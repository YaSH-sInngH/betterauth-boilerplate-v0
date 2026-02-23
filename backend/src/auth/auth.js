import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db } from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();

const baseURL = process.env.BETTER_AUTH_URL || "http://localhost:5000";
const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL,
  trustedOrigins: [frontendURL, baseURL],

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});
