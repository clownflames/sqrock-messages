import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

// Users Table
export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),

  firstName: varchar("first_name", { length: 100 })
    .notNull(),

  lastName: varchar("last_name", { length: 100 }),

  username: varchar("username", { length: 50 })
    .unique(),

  email: varchar("email", { length: 255 })
    .notNull()
    .unique(),

  phone: varchar("phone", { length: 20 })
    .unique(),

  password: varchar("password", { length: 255 })
    .notNull(),

  imageUrl: text("image_url"),

  bio: text("bio"),

  isVerified: boolean("is_verified")
    .default(false),

  isOnline: boolean("is_online")
    .default(false),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

// Messages Table
export const messagesTable = pgTable("messages", {
  id: serial("id").primaryKey(),

  senderId: integer("sender_id")
    .notNull()
    .references(() => usersTable.id),

  receiverId: integer("receiver_id")
    .notNull()
    .references(() => usersTable.id),

  message: text("message")
    .notNull(),

  isSeen: boolean("is_seen")
    .default(false),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});



export const whatsappMessagesTable = pgTable("whatsapp_messages", {
  id: serial("id").primaryKey(),

  waMessageId: varchar("wa_message_id", {
    length: 255,
  }).unique(),

  from: varchar("from", {
    length: 20,
  }).notNull(),

  to: varchar("to", {
    length: 20,
  }),

  message: text("message"),

  type: varchar("type", {
    length: 50,
  }).default("text"),

  raw: text("raw"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});