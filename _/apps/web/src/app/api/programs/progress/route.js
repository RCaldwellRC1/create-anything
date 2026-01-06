import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get user's active program progress
export async function GET(request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get active program
    const activePrograms = await sql`
      SELECT 
        upp.*,
        pp.name,
        pp.description,
        pp.difficulty,
        pp.duration_weeks
      FROM user_program_progress upp
      JOIN preset_programs pp ON upp.program_id = pp.id
      WHERE upp.user_id = ${userId} AND upp.is_active = true
      ORDER BY upp.started_at DESC
      LIMIT 1
    `;

    if (activePrograms.length === 0) {
      return Response.json({ activeProgram: null });
    }

    const activeProgram = activePrograms[0];

    // Get today's exercises (current week)
    const weeks = await sql`
      SELECT * FROM program_weeks
      WHERE program_id = ${activeProgram.program_id}
        AND week_number = ${activeProgram.current_week}
    `;

    if (weeks.length === 0) {
      return Response.json({ activeProgram, todayExercises: [] });
    }

    const week = weeks[0];

    // Get exercises for current week
    const exercises = await sql`
      SELECT * FROM program_exercises
      WHERE week_id = ${week.id}
      ORDER BY day_number ASC, id ASC
    `;

    // Get completed exercises for this week
    const completedExercises = await sql`
      SELECT * FROM program_completions
      WHERE user_id = ${userId}
        AND program_id = ${activeProgram.program_id}
        AND week_number = ${activeProgram.current_week}
    `;

    return Response.json({
      activeProgram,
      currentWeek: week,
      exercises,
      completedExercises,
    });
  } catch (error) {
    console.error("Error fetching program progress:", error);
    return Response.json(
      { error: "Failed to fetch program progress" },
      { status: 500 },
    );
  }
}

// Mark exercise as completed
export async function POST(request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const {
      programId,
      weekNumber,
      dayNumber,
      exercise,
      incline,
      completedReps,
      completedSets,
    } = body;

    // Record completion
    await sql`
      INSERT INTO program_completions 
        (user_id, program_id, week_number, day_number, exercise, incline, completed_reps, completed_sets)
      VALUES 
        (${userId}, ${programId}, ${weekNumber}, ${dayNumber}, ${exercise}, ${incline}, ${completedReps}, ${completedSets})
    `;

    // Check if all exercises for this week are completed
    const weekExercises = await sql`
      SELECT pe.* 
      FROM program_exercises pe
      JOIN program_weeks pw ON pe.week_id = pw.id
      WHERE pw.program_id = ${programId} AND pw.week_number = ${weekNumber}
    `;

    const completedCount = await sql`
      SELECT COUNT(DISTINCT (day_number, exercise)) as count
      FROM program_completions
      WHERE user_id = ${userId}
        AND program_id = ${programId}
        AND week_number = ${weekNumber}
    `;

    const totalExercises = weekExercises.length;
    const completed = parseInt(completedCount[0].count);

    // If week is complete, advance to next week or complete program
    if (completed >= totalExercises) {
      if (weekNumber >= 6) {
        // Program complete!
        await sql`
          UPDATE user_program_progress
          SET completed_at = CURRENT_TIMESTAMP, is_active = false
          WHERE user_id = ${userId} AND program_id = ${programId} AND is_active = true
        `;

        // Create achievement
        const programName = await sql`
          SELECT name FROM preset_programs WHERE id = ${programId}
        `;

        await sql`
          INSERT INTO achievements (achievement_type, metadata)
          VALUES ('program_complete', ${JSON.stringify({
            programId,
            programName: programName[0]?.name,
            userId,
          })})
        `;

        return Response.json({
          success: true,
          programComplete: true,
          weekComplete: true,
        });
      } else {
        // Advance to next week
        await sql`
          UPDATE user_program_progress
          SET current_week = ${weekNumber + 1}
          WHERE user_id = ${userId} AND program_id = ${programId} AND is_active = true
        `;

        return Response.json({
          success: true,
          weekComplete: true,
          nextWeek: weekNumber + 1,
        });
      }
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error updating program progress:", error);
    return Response.json(
      { error: "Failed to update program progress" },
      { status: 500 },
    );
  }
}
