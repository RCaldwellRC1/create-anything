import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const exercise = searchParams.get("exercise");
    const incline = searchParams.get("incline");
    const limit = searchParams.get("limit");

    // If exercise is specified (for fetching last workout), use simple query
    if (exercise) {
      let query = `
        SELECT 
          exercise,
          incline,
          set_number,
          reps,
          created_at
        FROM workouts
        WHERE exercise = $1
      `;
      const params = [exercise];

      if (incline) {
        query += ` AND incline = $${params.length + 1}`;
        params.push(parseInt(incline));
      }

      query += ` ORDER BY created_at DESC`;

      if (limit) {
        query += ` LIMIT $${params.length + 1}`;
        params.push(parseInt(limit));
      }

      const workouts = await sql(query, params);

      return Response.json({ workouts });
    }

    // Otherwise, use date range query for calendar view
    if (!startDate || !endDate) {
      return Response.json(
        { error: "Missing startDate or endDate" },
        { status: 400 },
      );
    }

    // Get all workouts in date range
    const workouts = await sql`
      SELECT 
        DATE(created_at) as workout_date,
        exercise,
        incline,
        set_number,
        reps,
        created_at
      FROM workouts
      WHERE DATE(created_at) >= ${startDate}
        AND DATE(created_at) <= ${endDate}
      ORDER BY created_at ASC
    `;

    // Group by date
    const groupedByDate = {};
    for (const workout of workouts) {
      const dateKey = workout.workout_date.toISOString().split("T")[0];
      if (!groupedByDate[dateKey]) {
        groupedByDate[dateKey] = {
          date: dateKey,
          exercises: {},
        };
      }

      const exerciseKey = `${workout.exercise}_${workout.incline}`;
      if (!groupedByDate[dateKey].exercises[exerciseKey]) {
        groupedByDate[dateKey].exercises[exerciseKey] = {
          exercise: workout.exercise,
          incline: workout.incline,
          sets: [],
        };
      }

      groupedByDate[dateKey].exercises[exerciseKey].sets.push({
        setNumber: workout.set_number,
        reps: workout.reps,
        time: workout.created_at,
      });
    }

    // Convert to array and calculate summaries
    const result = Object.values(groupedByDate).map((day) => {
      const exercises = Object.values(day.exercises);
      const totalSets = exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
      const totalReps = exercises.reduce(
        (sum, ex) => sum + ex.sets.reduce((s, set) => s + set.reps, 0),
        0,
      );

      return {
        date: day.date,
        exercises,
        totalSets,
        totalReps,
      };
    });

    return Response.json({ workouts: result });
  } catch (error) {
    console.error("Error fetching calendar workouts:", error);
    return Response.json(
      { error: "Failed to fetch workouts" },
      { status: 500 },
    );
  }
}
