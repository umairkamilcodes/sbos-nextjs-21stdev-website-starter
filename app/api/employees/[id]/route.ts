import { NextResponse } from "next/server";
import { stripSensitiveFields } from "@/lib/employee-utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: documentId } = await params;

  if (!documentId) {
    return NextResponse.json(
      { error: "Employee ID is required" },
      { status: 400 }
    );
  }

  const endpointUrl = process.env.getemployee_endpoint_url;
  const apiKey = process.env.SECONDBRAINOS_API_KEY;

  if (!endpointUrl || !apiKey) {
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ document_id: documentId }),
      // See README → Data freshness.
      next: { revalidate: 60 },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || "Failed to fetch employee" },
        { status: response.status }
      );
    }

    // Strip sensitive fields before returning to client
    const sanitizedEmployee = data.data
      ? stripSensitiveFields(data.data)
      : null;

    return NextResponse.json({ success: true, data: sanitizedEmployee });
  } catch (error) {
    console.error("Employee fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch employee" },
      { status: 500 }
    );
  }
}
