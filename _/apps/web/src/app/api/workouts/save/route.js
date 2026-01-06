import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { exercise, incline, reps, setNumber } = await request.json();

    if (!exercise || !incline || reps === undefined || !setNumber) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (incline < 1 || incline > 16) {
      return Response.json(
        { error: "Incline must be between 1 and 16" },
        { status: 400 },
      );
    }

    // Save the workout set
    const result = await sql`
      INSERT INTO workouts (exercise, incline, reps, set_number)
      VALUES (${exercise}, ${incline}, ${reps}, ${setNumber})
      RETURNING *
    `;

    const workout = result[0];

    // Check and award achievements
    await checkAchievements();

    return Response.json({ success: true, workout });
  } catch (error) {
    console.error("Error saving workout:", error);
    return Response.json({ error: "Failed to save workout" }, { status: 500 });
  }
}

async function checkAchievements() {
  try {
    // Get total reps
    const totalRepsResult = await sql`
      SELECT COALESCE(SUM(reps), 0) as total_reps FROM workouts
    `;
    const totalReps = parseInt(totalRepsResult[0].total_reps);

    // Check rep milestones
    const repMilestones = [100, 500, 1000, 2000, 5000];
    for (const milestone of repMilestones) {
      if (totalReps >= milestone) {
        const existing = await sql`
          SELECT * FROM achievements 
          WHERE achievement_type = ${`reps_${milestone}`}
        `;
        if (existing.length === 0) {
          await sql`
            INSERT INTO achievements (achievement_type, metadata)
            VALUES (${`reps_${milestone}`}, ${JSON.stringify({ reps: milestone })})
          `;
        }
      }
    }

    // Check first workout
    const workoutCount = await sql`
      SELECT COUNT(DISTINCT DATE(created_at)) as workout_days FROM workouts
    `;
    if (workoutCount[0].workout_days >= 1) {
      const existing = await sql`
        SELECT * FROM achievements WHERE achievement_type = 'first_workout'
      `;
      if (existing.length === 0) {
        await sql`
          INSERT INTO achievements (achievement_type)
          VALUES ('first_workout')
        `;
      }
    }

    // Check 7 day streak
    const streakResult = await sql`
      WITH workout_dates AS (
        SELECT DISTINCT DATE(created_at) as workout_date
        FROM workouts
        ORDER BY DATE(created_at) DESC
      ),
      date_series AS (
        SELECT 
          workout_date,
          workout_date - LAG(workout_date, 1) OVER (ORDER BY workout_date) as gap
        FROM workout_dates
      ),
      streaks AS (
        SELECT 
          workout_date,
          SUM(CASE WHEN gap IS NULL OR gap = 1 THEN 0 ELSE 1 END) 
            OVER (ORDER BY workout_date) as streak_group
        FROM date_series
      )
      SELECT 
        COUNT(*) as streak_length,
        MIN(workout_date) as streak_start
      FROM streaks
      GROUP BY streak_group
      HAVING COUNT(*) >= 7
      ORDER BY MIN(workout_date) DESC
      LIMIT 1
    `;

    if (streakResult.length > 0) {
      const streakStart = streakResult[0].streak_start;
      const existing = await sql`
        SELECT * FROM achievements 
        WHERE achievement_type = 'streak_7_days'
        AND DATE(earned_at) >= ${streakStart}
      `;
      if (existing.length === 0) {
        await sql`
          INSERT INTO achievements (achievement_type, metadata)
          VALUES ('streak_7_days', ${JSON.stringify({ streak_length: 7 })})
        `;
      }
    }

    // Check 3 workouts in a week
    const weekWorkouts = await sql`
      SELECT COUNT(DISTINCT DATE(created_at)) as workout_days
      FROM workouts
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
    `;
    if (weekWorkouts[0].workout_days >= 3) {
      const thisWeek = await sql`
        SELECT * FROM achievements
        WHERE achievement_type = 'three_workouts_week'
        AND earned_at >= CURRENT_DATE - INTERVAL '7 days'
      `;
      if (thisWeek.length === 0) {
        await sql`
          INSERT INTO achievements (achievement_type)
          VALUES ('three_workouts_week')
        `;
      }
    }

    // Check incline PR for each exercise
    const maxInclines = await sql`
      SELECT exercise, MAX(incline) as max_incline
      FROM workouts
      GROUP BY exercise
    `;

    for (const record of maxInclines) {
      const prExists = await sql`
        SELECT * FROM achievements
        WHERE achievement_type = 'incline_pr'
        AND metadata->>'exercise' = ${record.exercise}
        AND (metadata->>'incline')::int = ${record.max_incline}
      `;
      if (prExists.length === 0) {
        await sql`
          INSERT INTO achievements (achievement_type, metadata)
          VALUES ('incline_pr', ${JSON.stringify({
            exercise: record.exercise,
            incline: record.max_incline,
          })})
        `;
      }
    }
  } catch (error) {
    console.error("Error checking achievements:", error);
  }
}
