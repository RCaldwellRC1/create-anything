import sql from "./sql";

export async function getUser(request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return null;
    }

    const token = authHeader.split(" ")[1];

    // Verify token and get user
    const [session] = await sql`
      SELECT user_id, expires_at 
      FROM auth_sessions 
      WHERE token = ${token}
    `;

    if (!session) {
      return null;
    }

    // Check if session is expired
    if (new Date(session.expires_at) < new Date()) {
      return null;
    }

    const [user] = await sql`
      SELECT id, email 
      FROM auth_users 
      WHERE id = ${session.user_id}
    `;

    return user || null;
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  }
}
