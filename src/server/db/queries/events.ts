import { eq } from "drizzle-orm"
import { getDb } from "../client"
import { cloverEvents, protocolTransactions, type CloverEvent, type ProtocolTransaction } from "../schema"

export async function createCloverEvent(
  data: typeof cloverEvents.$inferInsert,
): Promise<CloverEvent> {
  const db = getDb()
  const [event] = await db.insert(cloverEvents).values(data).returning()
  return event!
}

export async function getCloverEventByEventId(eventId: string): Promise<CloverEvent | undefined> {
  const db = getDb()
  const [event] = await db.select().from(cloverEvents).where(eq(cloverEvents.eventId, eventId))
  return event
}

export async function updateCloverEventStatus(
  id: string,
  status: string,
  errorReason?: string,
): Promise<void> {
  const db = getDb()
  await db
    .update(cloverEvents)
    .set({ status, errorReason, processedAt: new Date().toISOString() })
    .where(eq(cloverEvents.id, id))
}

export async function createProtocolTransaction(
  data: typeof protocolTransactions.$inferInsert,
): Promise<ProtocolTransaction> {
  const db = getDb()
  const [tx] = await db.insert(protocolTransactions).values(data).returning()
  return tx!
}

export async function getProtocolTransactionsByTriggerEventId(
  eventId: string,
): Promise<ProtocolTransaction[]> {
  const db = getDb()
  return db
    .select()
    .from(protocolTransactions)
    .where(eq(protocolTransactions.triggerEventId, eventId))
}