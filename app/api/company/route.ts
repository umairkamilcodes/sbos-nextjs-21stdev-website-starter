import { NextResponse } from "next/server";
import { getCompanyDetails } from "@/lib/company";

/**
 * Company details for client components: { success, company }. From SBOS
 * getUserCompanyDetails, else data/company-data.ts (see lib/company.ts).
 */
export async function GET() {
  return NextResponse.json({ success: true, company: await getCompanyDetails() });
}
