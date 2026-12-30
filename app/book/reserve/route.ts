import { choices, db } from "../data";

export async function POST(request: Request) {
  const slot = await request.json().catch(() => null);
  try {
    if (typeof slot !== "string" || !/^[a-f0-9-]{36}$/.test(slot)) {
      return Response.json({ error: "Choose a valid time.", slots: await choices() }, { status: 400 });
    }

    const id = crypto.randomUUID();
    // SQLite checks the clock and arbitrates the unique slot in the same write.
    const saved = await db.$executeRaw`
      INSERT INTO Booking (id, agentId, slotId)
      SELECT ${id}, 'sample-agent', id FROM Slot
      WHERE id = ${slot} AND therapyId = 'review'
        AND startsAt > round(unixepoch('now', 'subsec') * 1000)
      ON CONFLICT(slotId) DO NOTHING`;
    if (saved) return Response.json({ id }, { status: 201 });

    const taken = await db.booking.findUnique({ where: { slotId: slot } });
    return Response.json({
      error: taken ? "That time was taken. Choose another time." : "That time is unavailable. Choose a future time.",
      slots: await choices(),
    }, { status: taken ? 409 : 400 });
  } catch {
    return Response.json({ error: "Could not save your appointment. Please try again." }, { status: 500 });
  }
}
