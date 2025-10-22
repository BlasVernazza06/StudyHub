import { PrismaClient } from "@prisma/client"

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["error", "warn"], // Podés agregar "query" si querés ver todas las consultas en consola
  })

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
