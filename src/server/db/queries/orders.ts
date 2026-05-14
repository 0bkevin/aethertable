import { eq } from "drizzle-orm"
import { getDb } from "../client"
import { orders, payments, type Order, type Payment } from "../schema"

export async function createOrder(data: typeof orders.$inferInsert): Promise<Order> {
  const db = getDb()
  const [order] = await db.insert(orders).values(data).returning()
  return order!
}

export async function getOrderByCloverId(cloverOrderId: string): Promise<Order | undefined> {
  const db = getDb()
  const [order] = await db.select().from(orders).where(eq(orders.cloverOrderId, cloverOrderId))
  return order
}

export async function updateOrderStatus(id: string, status: string): Promise<void> {
  const db = getDb()
  await db
    .update(orders)
    .set({ status, updatedAt: new Date().toISOString() })
    .where(eq(orders.id, id))
}

export async function createPayment(data: typeof payments.$inferInsert): Promise<Payment> {
  const db = getDb()
  const [payment] = await db.insert(payments).values(data).returning()
  return payment!
}

export async function getPaymentByCloverId(cloverPaymentId: string): Promise<Payment | undefined> {
  const db = getDb()
  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.cloverPaymentId, cloverPaymentId))
  return payment
}

export async function getPaymentsByOrderId(orderId: string): Promise<Payment[]> {
  const db = getDb()
  return db.select().from(payments).where(eq(payments.orderId, orderId))
}