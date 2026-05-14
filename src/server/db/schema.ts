import { sql } from "drizzle-orm"
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core"

export const merchants = sqliteTable("merchants", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  status: text("status").notNull().default("draft"),
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text("updated_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const cloverConnections = sqliteTable("clover_connections", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchants.id, { onDelete: "cascade" }),
  cloverMerchantId: text("clover_merchant_id").notNull().unique(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  scopes: text("scopes"),
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const employees = sqliteTable("employees", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchants.id, { onDelete: "cascade" }),
  cloverEmployeeId: text("clover_employee_id").unique(),
  name: text("name").notNull(),
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const wallets = sqliteTable("wallets", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  ownerId: text("owner_id").notNull(), // Polymorphic: merchant_id or employee_id
  ownerType: text("owner_type").notNull(), // 'merchant' or 'employee'
  accountAddress: text("account_address").notNull().unique(),
  networkId: integer("network_id").notNull().default(43_113),
  purpose: text("purpose").notNull().default("treasury"), // 'treasury', 'tip_vault', 'platform_admin'
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const cloverEvents = sqliteTable("clover_events", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchants.id, { onDelete: "cascade" }),
  topic: text("topic").notNull(),
  eventId: text("event_id").notNull().unique(), // clover's id for idempotency
  payload: text("payload").notNull(), // JSON string
  status: text("status").notNull().default("received"), // 'received', 'processed', 'failed', 'ignored'
  errorReason: text("error_reason"),
  receivedAt: text("received_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  processedAt: text("processed_at"),
})

export const orders = sqliteTable("orders", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchants.id, { onDelete: "cascade" }),
  cloverOrderId: text("clover_order_id").notNull().unique(),
  totalAmount: integer("total_amount").notNull(), // in cents
  status: text("status").notNull().default("open"), // 'open', 'paid', 'partially_paid'
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text("updated_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const payments = sqliteTable("payments", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchants.id, { onDelete: "cascade" }),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  cloverPaymentId: text("clover_payment_id").notNull().unique(),
  amount: integer("amount").notNull(), // in cents
  tipAmount: integer("tip_amount").notNull().default(0), // in cents
  taxAmount: integer("tax_amount").notNull().default(0), // in cents
  status: text("status").notNull().default("pending_settlement"), // 'pending_settlement', 'settled', 'refunded'
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const yieldPositions = sqliteTable("yield_positions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  walletId: text("wallet_id")
    .notNull()
    .references(() => wallets.id, { onDelete: "cascade" }),
  protocol: text("protocol").notNull(), // 'AaveV3', 'YieldYak'
  assetAddress: text("asset_address").notNull(), // USDC address on Fuji
  principalAmount: integer("principal_amount").notNull(), // in base units
  currentValue: integer("current_value").notNull(), // in base units (updated periodically)
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text("updated_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const tipAllocations = sqliteTable("tip_allocations", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  paymentId: text("payment_id")
    .notNull()
    .references(() => payments.id, { onDelete: "cascade" }),
  employeeId: text("employee_id")
    .notNull()
    .references(() => employees.id, { onDelete: "cascade" }),
  amount: integer("amount").notNull(), // in cents
  status: text("status").notNull().default("pending_distribution"), // 'pending_distribution', 'deposited'
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const protocolTransactions = sqliteTable("protocol_transactions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  triggerEventId: text("trigger_event_id")
    .notNull()
    .references(() => cloverEvents.id), // Links the blockchain tx to the business event
  walletId: text("wallet_id")
    .notNull()
    .references(() => wallets.id),
  actionType: text("action_type").notNull(), // 'deposit', 'withdraw', 'transfer'
  protocol: text("protocol").notNull(),
  txHash: text("tx_hash"),
  status: text("status").notNull().default("pending"), // 'pending', 'confirmed', 'failed'
  amount: integer("amount").notNull(), // in base units
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  confirmedAt: text("confirmed_at"),
})

export const reconciliationRecords = sqliteTable("reconciliation_records", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  paymentId: text("payment_id").references(() => payments.id), // Can be null if reconciling aggregate
  expectedAmount: integer("expected_amount").notNull(), // from Clover
  actualAmountSettled: integer("actual_amount_settled"), // from Bank/Chain
  status: text("status").notNull().default("pending"), // 'pending', 'matched', 'discrepancy'
  notes: text("notes"),
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
  reconciledAt: text("reconciled_at"),
})

export const adminActions = sqliteTable("admin_actions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  actorId: text("actor_id").notNull(), // System or Admin User ID
  actionType: text("action_type").notNull(), // e.g., 'force_retry_event', 'manual_reconciliation'
  targetId: text("target_id").notNull(), // The ID of the record affected
  targetTable: text("target_table").notNull(),
  metadata: text("metadata"), // JSON string
  createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export type Merchant = typeof merchants.$inferSelect
export type NewMerchant = typeof merchants.$inferInsert
export type CloverConnection = typeof cloverConnections.$inferSelect
export type Employee = typeof employees.$inferSelect
export type Wallet = typeof wallets.$inferSelect
export type CloverEvent = typeof cloverEvents.$inferSelect
export type Order = typeof orders.$inferSelect
export type Payment = typeof payments.$inferSelect
export type YieldPosition = typeof yieldPositions.$inferSelect
export type TipAllocation = typeof tipAllocations.$inferSelect
export type ProtocolTransaction = typeof protocolTransactions.$inferSelect
export type ReconciliationRecord = typeof reconciliationRecords.$inferSelect
export type AdminAction = typeof adminActions.$inferSelect