import { fallbackCompanyData, type CompanyDetails } from "@/data/company-data";

/**
 * Company details from SBOS getUserCompanyDetails. The bundled
 * data/company-data.ts is used only when the service is not configured, fails or
 * returns nothing. Server-side only: the key never reaches the browser.
 */
export async function getCompanyDetails(): Promise<CompanyDetails> {
  const url = process.env.getcompanydetails_endpoint_url;
  const key = process.env.SECONDBRAINOS_API_KEY;
  if (!url || !key) return fallbackCompanyData;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: "{}",
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    if (!res.ok || data.success === false) return fallbackCompanyData;
    const c = data.company || data.data || data;
    const val = (k: string) => (typeof c?.[k] === "string" ? c[k].trim() : "");
    if (!val("company_name")) return fallbackCompanyData;
    return {
      company_name: val("company_name"),
      company_address: val("company_address"),
      company_phone: val("company_phone"),
      company_email: val("company_email"),
    };
  } catch {
    return fallbackCompanyData;
  }
}
