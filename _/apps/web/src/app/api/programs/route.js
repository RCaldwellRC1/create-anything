import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get all programs with user's progress
export async function GET(request) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    // Get all programs
    const programs = await sql`
      SELECT * FROM preset_programs
      ORDER BY id ASC
    `;

    // If user is authenticated, get their progress
    if (userId) {
      const userProgress = await sql`
        SELECT 
          program_id,
          current_week,
          started_at,
          completed_at,
          is_active
        FROM user_program_progress
        WHERE user_id = ${userId}
        ORDER BY started_at DESC
      `;

      // Map progress to programs
      const programsWithProgress = programs.map((program) => {
        const progress = userProgress.find((p) => p.program_id === program.id);
        return {
          ...program,
          userProgress: progress || null,
        };
      });

      return Response.json({ programs: programsWithProgress });
    }

    return Response.json({ programs });
  } catch (error) {
    console.error("Error fetching programs:", error);
    return Response.json(
      { error: "Failed to fetch programs" },
      { status: 500 },
    );
  }
}
