"use client";

import { IntegrationDetailCard } from "@/components/ui/integration-detail-card";
import { Database, Cloud, Zap, Globe, Lock, BarChart3, Heart, Star } from "lucide-react";

const integrations = [
  { icon: <Database className="text-blue-500" />, title: "PostgreSQL", description: "Connect to your PostgreSQL database for seamless data synchronization and real-time queries.", link: "/integrations/postgresql" },
  { icon: <Cloud className="text-orange-500" />, title: "AWS S3", description: "Store and retrieve files with Amazon S3 integration for scalable cloud storage.", link: "/integrations/aws-s3" },
  { icon: <Zap className="text-yellow-500" />, title: "Stripe", description: "Process payments securely with our Stripe integration for subscriptions and one-time purchases.", link: "/integrations/stripe", linkText: "Connect" },
  { icon: <Globe className="text-green-500" />, title: "Vercel", description: "Deploy your applications instantly with Vercel for the best developer experience.", link: "/integrations/vercel", linkText: "Deploy" },
  { icon: <Lock className="text-purple-500" />, title: "Auth0", description: "Secure authentication and authorization for your applications with Auth0 identity platform.", link: "/integrations/auth0" },
  { icon: <BarChart3 className="text-cyan-500" />, title: "Mixpanel", description: "Track user behavior and gain insights with powerful analytics and event tracking.", link: "/integrations/mixpanel" },
  { icon: <Heart className="text-red-500" />, title: "Slack", description: "Get notifications and updates directly in your Slack workspace for better team collaboration.", link: "/integrations/slack" },
  { icon: <Star className="text-amber-500" />, title: "GitHub", description: "Connect your repositories for automated deployments and issue tracking integration.", link: "/integrations/github" },
];

export default function IntegrationCardsWrapper() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {integrations.map((item) => (
        <IntegrationDetailCard key={item.title} {...item} />
      ))}
    </div>
  );
}
