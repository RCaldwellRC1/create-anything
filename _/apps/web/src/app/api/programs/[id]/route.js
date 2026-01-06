import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get program details with all weeks and exercises
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const session = await auth();
    const userId = session?.user?.id;

    // Get program details
    const programs = await sql`
      SELECT * FROM preset_programs
      WHERE id = ${id}
    `;

    if (programs.length === 0) {
      return Response.json({ error: "Program not found" }, { status: 404 });
    }

    const program = programs[0];

    // Get all weeks for this program
    const weeks = await sql`
      SELECT * FROM program_weeks
      WHERE program_id = ${id}
      ORDER BY week_number ASC
    `;

    // Get all exercises for these weeks
    const weekIds = weeks.map((w) => w.id);
    let exercises = [];
    let warmups = [];

    if (weekIds.length > 0) {
      exercises = await sql`
        SELECT * FROM program_exercises
        WHERE week_id = ANY(${weekIds})
        ORDER BY day_number ASC, exercise_order ASC
      `;

      warmups = await sql`
        SELECT * FROM program_day_warmups
        WHERE week_id = ANY(${weekIds})
        ORDER BY day_number ASC
      `;
    }

    // Organize exercises and warmups by week
    const weeksWithExercises = weeks.map((week) => ({
      ...week,
      exercises: exercises.filter((e) => e.week_id === week.id),
      warmups: warmups.filter((w) => w.week_id === week.id),
    }));

    // Get user progress if authenticated
    let userProgress = null;
    let completedExercises = [];
    let completedWarmups = [];

    if (userId) {
      const progressRows = await sql`
        SELECT * FROM user_program_progress
        WHERE user_id = ${userId} AND program_id = ${id}
        ORDER BY started_at DESC
        LIMIT 1
      `;

      if (progressRows.length > 0) {
        userProgress = progressRows[0];

        // Get completed exercises
        completedExercises = await sql`
          SELECT * FROM program_completions
          WHERE user_id = ${userId} AND program_id = ${id}
          ORDER BY completed_at DESC
        `;

        // Get completed warmups
        completedWarmups = await sql`
          SELECT * FROM program_warmup_completions
          WHERE user_id = ${userId} AND program_id = ${id}
          ORDER BY completed_at DESC
        `;
      }
    }

    return Response.json({
      program: {
        ...program,
        weeks: weeksWithExercises,
        userProgress,
        completedExercises,
        completedWarmups,
      },
    });
  } catch (error) {
    console.error("Error fetching program details:", error);
    return Response.json(
      { error: "Failed to fetch program details" },
      { status: 500 },
    );
  }
}
