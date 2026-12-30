import { db, formatTime } from "../../data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Appointment details | AgentClinic" };

export default async function Confirmation({ params }: { params: Promise<{ id: string }> }) {
  const booking = await db.booking.findUnique({
    where: { id: (await params).id },
    include: { slot: { include: { therapy: true } } },
  });
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">
        {booking ? "Appointment confirmed" : "Appointment not found"}
      </h1>
      {booking && (
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">{booking.slot.therapy.name}</h2>
          <p className="mt-2">{formatTime(booking.slot.startsAt)}</p>
        </div>
      )}
      <a className="mt-6 inline-block font-semibold underline" href="/book">Back to booking</a>
    </>
  );
}
