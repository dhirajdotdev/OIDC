import dotenv from "dotenv"

dotenv.config()

export const env = {
  PORT: process.env.PORT || 4000,
  DATABASE_URL: process.env.DATABASE_URL!,
  ISSUER: process.env.issuer || "http://localhost:4000"
};