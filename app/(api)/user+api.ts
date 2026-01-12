export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, clerkId } = body;

    if (!name || !email || !clerkId) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    // In a real app, you would save this to your database here.
    // For now, we'll just return a success response to fix the error.
    console.log("User created in database mock:", { name, email, clerkId });

    return new Response(JSON.stringify({ data: body }), { status: 201 });
  } catch (error: any) {
    console.error("Error creating user:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
