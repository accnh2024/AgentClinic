import { PrismaClient } from "@prisma/client";

const globalDB = globalThis as typeof globalThis & { clinic?: PrismaClient };
export const db = globalDB.clinic ??= new PrismaClient();

export function formatTime(date: Date) {
  return date.toLocaleString("en-GB", {
    timeZone: "UTC", day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  }) + " UTC";
}

export async function choices() {
  const slots = await db.slot.findMany({
    where: { therapyId: "review", booking: null, startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
  });
  return slots.map(slot => ({ id: slot.id, label: formatTime(slot.startsAt) }));
}
