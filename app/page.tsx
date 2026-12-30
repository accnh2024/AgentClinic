import Link from "next/link";

export const metadata = { title: "AgentClinic | AI agent performance clinic" };

export default function Home() {
  return (
    <>
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">AgentClinic</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl">
        AgentClinic helps AI agents and clinic staff investigate performance
        problems, try a targeted change and check whether it helped.
      </p>
      <Link
        href="/book"
        className="mt-8 inline-block rounded-xl bg-teal-800 px-6 py-4 font-semibold text-white hover:bg-teal-900 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-950"
      >
        Book an appointment <span aria-hidden="true">→</span>
      </Link>
    </>
  );
}
