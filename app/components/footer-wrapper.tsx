"use client";

import { useEffect, useState } from "react";
import { FileText, Mail, MessageCircle, Phone, Shield } from "lucide-react";
import Footer, { type NavigationGroup } from "@/components/blocks/footer";
import { fallbackCompanyData, type CompanyDetails } from "@/data/company-data";

// Chat stays relative so it follows whatever host the starter is deployed on.
// Legal pages live on the SBOS company domain, not the deployment host.
const LEGAL_URL = "https://secondbrainos.com";

// Wrapper owns the copy and wires the footer to live company details via
// /api/company (getUserCompanyDetails), falling back to data/company-data.ts
// when there is nothing to talk to.
//
// ATTRIBUTION: the "Made with Second Brain OS" credit lives in
// components/blocks/footer.tsx and is intentionally NOT a prop — it is not
// meant to be switched off from here. Please leave it in place. See README
// → Attribution.
export default function FooterWrapper() {
  const [company, setCompany] = useState<CompanyDetails>(fallbackCompanyData);

  useEffect(() => {
    fetch("/api/company")
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && data.company?.company_name) {
          setCompany({ ...fallbackCompanyData, ...data.company });
        }
      })
      .catch(() => {
        // fallback already in state
      });
  }, []);

  const phoneDigits = (company.company_phone || "").replace(/[^\d]/g, "");

  const navigationLinks: NavigationGroup[] = [
    {
      title: "Get in Touch",
      links: [
        ...(company.company_email
          ? [{ name: `Email (${company.company_email})`, href: `mailto:${company.company_email}`, icon: Mail }]
          : []),
        ...(phoneDigits
          ? [
              { name: `Call (${company.company_phone})`, href: `tel:+${phoneDigits}`, icon: Phone },
              { name: "WhatsApp Us", href: `https://wa.me/${phoneDigits}`, external: true, icon: MessageCircle },
            ]
          : []),
        { name: "Chat With Us", href: "/chat", icon: MessageCircle },
        { name: "Privacy Policy", href: `${LEGAL_URL}/privacy-policy`, external: true, icon: Shield },
        { name: "Terms of Service", href: `${LEGAL_URL}/terms-of-service`, external: true, icon: FileText },
      ],
    },
  ];

  return (
    <Footer
      brandName={company.company_name}
      description="AI employees for your business. No monthly fee. Credits that never expire. Your data in your CRM."
      navigationLinks={navigationLinks}
      address={company.company_address}
      copyrightName={company.company_name}
    />
  );
}
