import { NextResponse } from "next/server";
import { stripSensitiveFields } from "@/lib/employee-utils";

export async function GET() {
  const endpointUrl = process.env.listemployees_endpoint_url;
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
      body: JSON.stringify({
        status: "active",
        limit: 20,
        offset: 0,
      }),
      // See README → Data freshness.
      next: { revalidate: 60 },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || "Failed to fetch employees" },
        { status: response.status }
      );
    }

    // Strip sensitive fields before returning to client
    const sanitizedEmployees = Array.isArray(data.data)
      ? data.data.map(stripSensitiveFields)
      : [];

    return NextResponse.json({ success: true, data: sanitizedEmployees });
  } catch (error) {
    console.error("Employees fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
