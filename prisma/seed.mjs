import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
try {
  const agent = { id: "sample-agent" };
  const ailment = {
    observation: "The agent repeatedly asks for clarification on the same task.",
    cause: "Two instructions may conflict. Compare their priority rules before drawing a conclusion.",
  };
  const therapy = {
    name: "Instruction review",
    goal: "Agree on which instruction takes priority. Rerun the task to check whether it finishes correctly with fewer clarification requests.",
    ailmentId: "clarification",
  };
  await db.$transaction(async tx => {
    await tx.agent.upsert({ where: agent, create: agent, update: {} });
    await tx.ailment.upsert({
      where: { id: therapy.ailmentId }, update: ailment,
      create: { id: therapy.ailmentId, ...ailment },
    });
    await tx.therapy.upsert({
      where: { id: "review" }, update: therapy, create: { id: "review", ...therapy },
    });
    for (const hour of [9, 11, 14, 16]) {
      const startsAt = new Date();
      startsAt.setUTCDate(startsAt.getUTCDate() + 1);
      startsAt.setUTCHours(hour, 0, 0, 0);
      const slot = { therapyId: "review", startsAt };
      await tx.slot.upsert({ where: { therapyId_startsAt: slot }, create: slot, update: {} });
    }
  });
} finally {
  await db.$disconnect();
}
