import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma Postgres (and other pooled providers) can close idle connections.
// A query that picks up such a connection fails with "Connection terminated
// unexpectedly". Keep idle connections short-lived and retry only that class
// of transport error so a dropped connection never surfaces as a page error.
const RETRYABLE_MESSAGES = [
  "Connection terminated unexpectedly",
  "ECONNRESET",
  "EPIPE",
  "ETIMEDOUT",
  "P1017",
  "57P01",
  "57P02",
  "57P03",
];

// Only reads are retried: replaying a create/update after a dropped
// connection could otherwise duplicate a write.
const READ_OPERATIONS = new Set([
  "findMany",
  "findFirst",
  "findFirstOrThrow",
  "findUnique",
  "findUniqueOrThrow",
  "count",
  "aggregate",
  "groupBy",
  "$queryRaw",
  "$queryRawUnsafe",
]);

function isRetryableConnectionError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const code = (error as { code?: unknown }).code;
  const text = `${error.name} ${error.message} ${typeof code === "string" ? code : ""}`;
  return RETRYABLE_MESSAGES.some((needle) => text.includes(needle));
}

async function withConnectionRetry<T>(operation: () => Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!isRetryableConnectionError(error) || attempt === 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, 100 * (attempt + 1)));
    }
  }
  throw new Error("unreachable");
}

function createPrismaClient() {
  const adapter = new PrismaPg(
    {
      connectionString: process.env.DATABASE_URL ?? "",
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 0,
    },
    {
      onPoolError: (error) => console.warn("[db] idle connection error:", error.message),
      onConnectionError: (error) => console.warn("[db] connection error:", error.message),
    },
  );

  return new PrismaClient({ adapter }).$extends({
    query: {
      async $allOperations({ operation, args, query }) {
        if (!READ_OPERATIONS.has(operation)) return query(args);
        return withConnectionRetry(() => query(args));
      },
    },
  });
}

type ExtendedPrismaClient = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as { prisma?: ExtendedPrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
