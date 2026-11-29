export interface CompanyDetails {
  company_name: string;
  company_address: string;
  company_phone: string;
  company_email: string;
}

// Shown when /api/company has nothing to talk to (no SBOS account / missing
// endpoint). Same shape as the getUserCompanyDetails service response.
export const fallbackCompanyData: CompanyDetails = {
  company_name: "Second Brain OS",
  company_address: "Dubai, United Arab Emirates",
  company_phone: "+971500000000",
  company_email: "hello@secondbrainos.com",
};
