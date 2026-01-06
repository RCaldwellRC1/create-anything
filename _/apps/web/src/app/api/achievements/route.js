import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    // Get all achievements
    const achievements = await sql`
      SELECT * FROM achievements
      ORDER BY earned_at DESC
    `;

    // Get total reps for progress tracking
    const totalRepsResult = await sql`
      SELECT COALESCE(SUM(reps), 0) as total_reps FROM workouts
    `;
    const totalReps = parseInt(totalRepsResult[0].total_reps);

    // Get total workout days
    const workoutDaysResult = await sql`
      SELECT COUNT(DISTINCT DATE(created_at)) as workout_days FROM workouts
    `;
    const totalWorkoutDays = parseInt(workoutDaysResult[0].workout_days);

    // Get current streak
    const currentStreakResult = await sql`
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
        COUNT(*) as streak_length
      FROM streaks
      WHERE streak_group = (SELECT MAX(streak_group) FROM streaks)
      GROUP BY streak_group
    `;

    const currentStreak =
      currentStreakResult.length > 0
        ? parseInt(currentStreakResult[0].streak_length)
        : 0;

    // Get workouts this week
    const weekWorkoutsResult = await sql`
      SELECT COUNT(DISTINCT DATE(created_at)) as workout_days
      FROM workouts
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
    `;
    const workoutsThisWeek = parseInt(weekWorkoutsResult[0].workout_days);

    return Response.json({
      achievements,
      stats: {
        totalReps,
        totalWorkoutDays,
        currentStreak,
        workoutsThisWeek,
      },
    });
  } catch (error) {
    console.error("Error fetching achievements:", error);
    return Response.json(
      { error: "Failed to fetch achievements" },
      { status: 500 },
    );
  }
}

export async function POST() {
  try {
    // Get total reps for progress tracking
    const totalRepsResult = await sql`
      SELECT COALESCE(SUM(reps), 0) as total_reps FROM workouts
    `;
    const totalReps = parseInt(totalRepsResult[0].total_reps);

    // Get total workout days
    const workoutDaysResult = await sql`
      SELECT COUNT(DISTINCT DATE(created_at)) as workout_days FROM workouts
    `;
    const totalWorkoutDays = parseInt(workoutDaysResult[0].workout_days);

    // Get current streak
    const currentStreakResult = await sql`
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
        COUNT(*) as streak_length
      FROM streaks
      WHERE streak_group = (SELECT MAX(streak_group) FROM streaks)
      GROUP BY streak_group
    `;

    const currentStreak =
      currentStreakResult.length > 0
        ? parseInt(currentStreakResult[0].streak_length)
        : 0;

    const newAchievements = [];

    // Check for achievements
    const achievementsToCheck = [
      { type: "first_workout", condition: totalWorkoutDays >= 1, metadata: {} },
      { type: "week_warrior", condition: totalWorkoutDays >= 7, metadata: {} },
      { type: "month_master", condition: totalWorkoutDays >= 30, metadata: {} },
      {
        type: "hundred_club",
        condition: totalReps >= 100,
        metadata: { reps: totalReps },
      },
      {
        type: "five_hundred_club",
        condition: totalReps >= 500,
        metadata: { reps: totalReps },
      },
      {
        type: "thousand_club",
        condition: totalReps >= 1000,
        metadata: { reps: totalReps },
      },
      {
        type: "streak_3",
        condition: currentStreak >= 3,
        metadata: { streak: currentStreak },
      },
      {
        type: "streak_7",
        condition: currentStreak >= 7,
        metadata: { streak: currentStreak },
      },
      {
        type: "streak_30",
        condition: currentStreak >= 30,
        metadata: { streak: currentStreak },
      },
    ];

    for (const achievement of achievementsToCheck) {
      if (achievement.condition) {
        // Check if achievement already exists
        const existing = await sql`
          SELECT id FROM achievements WHERE achievement_type = ${achievement.type}
        `;

        if (existing.length === 0) {
          // Award new achievement
          await sql`
            INSERT INTO achievements (achievement_type, metadata)
            VALUES (${achievement.type}, ${JSON.stringify(achievement.metadata)})
          `;
          newAchievements.push(achievement.type);
        }
      }
    }

    return Response.json({
      success: true,
      newAchievements,
      stats: {
        totalReps,
        totalWorkoutDays,
        currentStreak,
      },
    });
  } catch (error) {
    console.error("Error checking achievements:", error);
    return Response.json(
      { error: "Failed to check achievements" },
      { status: 500 },
    );
  }
}
