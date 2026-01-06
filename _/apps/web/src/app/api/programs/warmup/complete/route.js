import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { programId, weekNumber, dayNumber } = await request.json();

    if (!programId || !weekNumber || !dayNumber) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check if already completed
    const existing = await sql`
      SELECT * FROM program_warmup_completions
      WHERE user_id = ${session.user.id}
        AND program_id = ${programId}
        AND week_number = ${weekNumber}
        AND day_number = ${dayNumber}
    `;

    if (existing.length > 0) {
      return Response.json({ message: "Already completed" });
    }

    // Insert completion
    await sql`
      INSERT INTO program_warmup_completions (user_id, program_id, week_number, day_number)
      VALUES (${session.user.id}, ${programId}, ${weekNumber}, ${dayNumber})
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error completing warm-up:", error);
    return Response.json(
      { error: "Failed to complete warm-up" },
      { status: 500 },
    );
  }
}
