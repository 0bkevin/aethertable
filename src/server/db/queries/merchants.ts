import { eq } from "drizzle-orm"
import { getDb } from "../client"
import {
  merchants,
  cloverConnections,
  employees,
  wallets,
  type NewMerchant,
  type Merchant,
  type CloverConnection,
  type Employee,
  type Wallet,
} from "../schema"

export async function createMerchant(data: NewMerchant): Promise<Merchant> {
  const db = getDb()
  const [merchant] = await db.insert(merchants).values(data).returning()
  return merchant!
}

export async function getMerchantById(id: string): Promise<Merchant | undefined> {
  const db = getDb()
  const [merchant] = await db.select().from(merchants).where(eq(merchants.id, id))
  return merchant
}

export async function getCloverConnectionByMerchantId(
  merchantId: string,
): Promise<CloverConnection | undefined> {
  const db = getDb()
  const [connection] = await db
    .select()
    .from(cloverConnections)
    .where(eq(cloverConnections.merchantId, merchantId))
  return connection
}

export async function getEmployeesByMerchantId(merchantId: string): Promise<Employee[]> {
  const db = getDb()
  return db.select().from(employees).where(eq(employees.merchantId, merchantId))
}

export async function getWalletsByOwnerId(ownerId: string): Promise<Wallet[]> {
  const db = getDb()
  return db.select().from(wallets).where(eq(wallets.ownerId, ownerId))
}