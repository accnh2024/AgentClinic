"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Choice = { id: string; label: string };

export default function Reservation({ initial }: { initial: Choice[] }) {
  const router = useRouter();
  const [slots, setSlots] = useState(initial);
  const [selected, select] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function reserve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/book/reserve", {
        method: "POST", body: JSON.stringify(selected),
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (response.ok && result.id) {
        router.replace("/book/confirmed/" + result.id);
        return;
      }
      if (result.slots) {
        select("");
        setSlots(result.slots);
      }
      setError(result.error);
    } catch {
      setError("Could not verify your appointment. Please try again.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={reserve}>
      <p role="alert" className="font-semibold text-red-800 empty:hidden">{error}</p>
      {slots.length ? (
        <fieldset disabled={pending}>
          <legend className="text-xl font-bold">Choose a time</legend>
          <p className="mt-1 text-sm">Your time is reserved only after confirmation.</p>
          <div className="my-4 grid gap-3 sm:grid-cols-2">
            {slots.map(slot => (
              <label key={slot.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-teal-700 bg-white p-3 has-checked:bg-teal-100 focus-within:outline-4">
                <input type="radio" name="slot" required checked={selected === slot.id}
                  value={slot.id} onChange={() => select(slot.id)} className="accent-teal-800" />
                {slot.label}
              </label>
            ))}
          </div>
          <button className="rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900 disabled:opacity-70">
            {pending ? "Saving…" : "Confirm appointment"}
          </button>
        </fieldset>
      ) : (
        <p>No times are available. <a className="underline" href="/book">Refresh times</a></p>
      )}
      <span className="sr-only" role="status">{pending && "Saving appointment"}</span>
    </form>
  );
}
