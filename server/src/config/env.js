import dotenv from "dotenv";
import "dotenv/config";
dotenv.config();

export const env = {
  port: process.env.PORT || 5001,
  mongoUri: process.env.MONGODB_URI || "",
  openAiApiKey: process.env.OPENAI_API_KEY || "",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  openAiModel: process.env.OPENAI_MODEL || "gpt-4.1-mini",
  jwtSecret: process.env.JWT_SECRET || "supersecretkey",
  googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
  sessionSecret: process.env.SESSION_SECRET || "sessionsecret"
};

