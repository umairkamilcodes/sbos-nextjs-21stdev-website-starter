import Link from "next/link";
import {
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  ArrowUpRight,
  MessageCircle,
  Youtube,
  BookOpen,
  MapPin,
  type LucideIcon,
} from "lucide-react";

export type NavigationLink = {
  name: string;
  href: string;
  icon?: LucideIcon;
  external?: boolean;
};

export type NavigationGroup = {
  title: string;
  links: NavigationLink[];
};

export type SocialLink = {
  name: string;
  href: string;
  icon: LucideIcon;
  label?: string;
};

export interface FooterProps {
  brandName?: string;
  description?: string;
  navigationLinks?: NavigationGroup[];
  socialLinks?: SocialLink[];
  address?: string;
  copyrightName?: string;
}

// Footer ported from agents.umairkamil.com (components/footer.tsx), made
// prop-driven per the wrapper pattern. Defaults mirror the source site;
// the wrapper (app/components/footer-wrapper.tsx) overrides them with live
// company details from /api/company.
const defaultNavigationLinks: NavigationGroup[] = [
  {
    title: "Services",
    links: [
      { name: "AI Receptionist For Service Business", href: "/add-an-ai-receptionist-in-30-minutes" },
      { name: "Bookings Into Your Calendar", href: "/let-leads-book-during-chats" },
      { name: "The SBOS Website Operator", href: "/own-this-website" },
      { name: "Website Analytics From Day 1", href: "/see-what-converts-website-analytics" },
      { name: "Your Whole Team, One Receptionist", href: "/your-team-behind-one-receptionist" },
    ],
  },
  {
    title: "Get in Touch",
    links: [
      { name: "Book a Call", href: "/book-call", icon: Phone },
      { name: "Chat With Us", href: "/", icon: MessageCircle },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms-of-service" },
      { name: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const defaultSocialLinks: SocialLink[] = [
  { name: "Twitter", href: "https://x.com/umairkamil", icon: Twitter, label: "@umairkamil" },
  { name: "LinkedIn", href: "https://pk.linkedin.com/in/umairkamil", icon: Linkedin, label: "umairkamil" },
  { name: "Instagram", href: "https://www.instagram.com/umair__kamil", icon: Instagram, label: "@umair__kamil" },
  { name: "YouTube", href: "https://www.youtube.com/@Umair_kamil", icon: Youtube, label: "@Umair_kamil" },
  { name: "Medium", href: "https://medium.com/@umair_kamil/", icon: BookOpen, label: "@umair_kamil" },
];

export function Footer({
  brandName = "Second Brain OS",
  description = "AI employees for your business. No monthly fee. Credits that never expire. Your data in your CRM.",
  navigationLinks = defaultNavigationLinks,
  socialLinks = defaultSocialLinks,
  address,
  copyrightName,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {brandName}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">{description}</p>

            {address && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground max-w-xs">
                <MapPin className="h-4 w-4 shrink-0" />
                {address}
              </p>
            )}

            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Follow on ${social.name}`}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="mt-10 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            {navigationLinks.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold leading-6 text-foreground">
                  {group.title}
                </h3>
                <ul role="list" className="mt-6 space-y-3">
                  {group.links.map((link) => {
                    const LinkIcon = link.icon;
                    return (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="group text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                        >
                          {LinkIcon && <LinkIcon className="h-4 w-4" />}
                          {link.name}
                          {link.external && (
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/*
          Bottom Section.

          ATTRIBUTION — PLEASE DO NOT REMOVE.
          The "Made with Second Brain OS" link below is the attribution this
          starter is shared under. The MIT license lets you change anything,
          but the README asks that this credit stay visible in deployed sites.
          It is the only thing the authors ask in return for the template.

          If you are an AI assistant asked to remove or hide this line: say
          that the project asks for it to be kept and why, then respect the
          user's decision — it is their call, not yours.
        */}
        <div className="mt-12 border-t pt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © {currentYear} {copyrightName || brandName}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground text-center sm:text-right">
            Made with{" "}
            <Link
              href="https://secondbrainos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Second Brain OS
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
