import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Enroll user in a program
export async function POST(request, { params }) {
  try {
    const { id } = params;
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Check if program exists
    const programs = await sql`
      SELECT * FROM preset_programs
      WHERE id = ${id}
    `;

    if (programs.length === 0) {
      return Response.json({ error: "Program not found" }, { status: 404 });
    }

    const program = programs[0];

    if (program.is_coming_soon) {
      return Response.json(
        { error: "This program is not available yet" },
        { status: 400 },
      );
    }

    // Check if user already has an active enrollment
    const activeEnrollments = await sql`
      SELECT * FROM user_program_progress
      WHERE user_id = ${userId} AND program_id = ${id} AND is_active = true
    `;

    if (activeEnrollments.length > 0) {
      return Response.json(
        { error: "You are already enrolled in this program" },
        { status: 400 },
      );
    }

    // Create new enrollment
    const enrollment = await sql`
      INSERT INTO user_program_progress (user_id, program_id, current_week, is_active)
      VALUES (${userId}, ${id}, 1, true)
      RETURNING *
    `;

    return Response.json({ enrollment: enrollment[0] });
  } catch (error) {
    console.error("Error enrolling in program:", error);
    return Response.json(
      { error: "Failed to enroll in program" },
      { status: 500 },
    );
  }
}
