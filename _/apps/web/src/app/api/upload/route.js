import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const contentType = request.headers.get("content-type");
    let buffer;
    let filename = "upload.jpg";

    // Handle JSON (base64 from mobile)
    if (contentType?.includes("application/json")) {
      const body = await request.json();

      if (!body.file) {
        return Response.json({ error: "No file provided" }, { status: 400 });
      }

      // Convert base64 to buffer
      buffer = Buffer.from(body.file, "base64");
      filename = body.filename || "upload.jpg";
    }
    // Handle FormData (from web)
    else {
      const formData = await request.formData();
      const file = formData.get("file");

      if (!file) {
        return Response.json({ error: "No file provided" }, { status: 400 });
      }

      // Convert the file to a buffer
      const bytes = await file.arrayBuffer();
      buffer = Buffer.from(bytes);
      filename = file.name || "upload.jpg";
    }

    // Upload to Uploadcare
    const uploadResponse = await fetch("https://upload.uploadcare.com/base/", {
      method: "POST",
      headers: {
        "UPLOADCARE-PUB-KEY": process.env.EXPO_PUBLIC_UPLOADCARE_PUBLIC_KEY,
      },
      body: (() => {
        const form = new FormData();
        form.append("file", new Blob([buffer]), filename);
        form.append(
          "UPLOADCARE_PUB_KEY",
          process.env.EXPO_PUBLIC_UPLOADCARE_PUBLIC_KEY,
        );
        return form;
      })(),
    });

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      console.error("Uploadcare error:", errorText);
      throw new Error("Failed to upload to Uploadcare");
    }

    const uploadData = await uploadResponse.json();
    const cdnUrl = `https://ucarecdn.com/${uploadData.file}/`;

    return Response.json({ url: cdnUrl });
  } catch (error) {
    console.error("Error uploading file:", error);
    return Response.json(
      { error: error.message || "Failed to upload file" },
      { status: 500 },
    );
  }
}
