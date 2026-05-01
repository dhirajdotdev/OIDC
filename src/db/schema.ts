import { pgTable, text, timestamp, uuid, index } from "drizzle-orm/pg-core";

// USERS
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// CLIENTS
export const clients = pgTable("clients", {
  clientId: text("client_id").primaryKey(),
  redirectUri: text("redirect_uri").notNull(),
});

// AUTHORIZATION CODES (short-lived)

export const authCodes = pgTable(
  "auth_codes",
  {
    code: text("code").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    clientId: text("client_id")
      .notNull()
      .references(() => clients.clientId, { onDelete: "cascade" }),
    codeChallenge: text("code_challenge").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
  },
  (table) => ({
    codeIdx: index("auth_code_idx").on(table.code),
  }),
);

// TOKENS

export const tokens = pgTable(
  "tokens",
  {
    accessToken: text("access_token").primaryKey(),
    refreshToken: text("refresh_token").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
  },
  (table) => ({
    accessIdx: index("access_token_idx").on(table.accessToken),
  }),
);
