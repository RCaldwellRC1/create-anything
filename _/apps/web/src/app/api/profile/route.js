import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get current user's profile
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [profile] = await sql`
      SELECT * FROM profiles WHERE user_id = ${session.user.id}
    `;

    if (!profile) {
      return Response.json({ profile: null });
    }

    return Response.json({ profile });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return Response.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

// Create or update profile
export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, screenName, dateOfBirth, dobVisible, gender, avatarUrl } =
      body;

    // Validate required fields
    if (!name || !screenName || !dateOfBirth || !gender) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check if screen name is already taken by another user
    const [existing] = await sql`
      SELECT user_id FROM profiles 
      WHERE screen_name = ${screenName} AND user_id != ${session.user.id}
    `;

    if (existing) {
      return Response.json(
        { error: "Screen name already taken" },
        { status: 400 },
      );
    }

    // Check if profile exists
    const [currentProfile] = await sql`
      SELECT * FROM profiles WHERE user_id = ${session.user.id}
    `;

    let profile;
    if (currentProfile) {
      // Update existing profile
      [profile] = await sql`
        UPDATE profiles 
        SET 
          name = ${name},
          screen_name = ${screenName},
          date_of_birth = ${dateOfBirth},
          dob_visible = ${dobVisible !== undefined ? dobVisible : false},
          gender = ${gender},
          avatar_url = ${avatarUrl || null}
        WHERE user_id = ${session.user.id}
        RETURNING *
      `;
    } else {
      // Create new profile
      [profile] = await sql`
        INSERT INTO profiles (
          user_id, name, screen_name, date_of_birth, 
          dob_visible, gender, avatar_url
        )
        VALUES (
          ${session.user.id}, ${name}, ${screenName}, ${dateOfBirth},
          ${dobVisible !== undefined ? dobVisible : false}, ${gender}, ${avatarUrl || null}
        )
        RETURNING *
      `;
    }

    return Response.json({ profile });
  } catch (error) {
    console.error("Error saving profile:", error);
    return Response.json({ error: "Failed to save profile" }, { status: 500 });
  }
}
