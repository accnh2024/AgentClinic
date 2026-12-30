import { choices, db } from "./data";
import Reservation from "./reservation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Book an appointment | AgentClinic" };

export default async function Booking() {
  const therapy = await db.therapy.findUniqueOrThrow({
    where: { id: "review" }, include: { ailment: true },
  });
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Book an appointment</h1>
      <section className="my-7 space-y-3 rounded-xl bg-white p-5 leading-relaxed text-slate-700 shadow-sm">
        <p>{therapy.ailment.observation}</p>
        <p><strong>Possible cause</strong> · {therapy.ailment.cause}</p>
        <h2 className="text-xl font-bold text-teal-900">{therapy.name}</h2>
        <p>{therapy.goal}</p>
        <p className="text-sm">Booking a review does not establish a diagnosis.</p>
      </section>
      <Reservation initial={await choices()} />
    </>
  );
}
