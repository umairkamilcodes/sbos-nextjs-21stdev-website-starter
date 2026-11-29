"use client";

// LogoCloud ships with its own hardcoded logo set (svgl.app wordmarks).
// Swap logos inside the component; this wrapper owns placement only.
import { LogoCloud } from "@/components/ui/logo-cloud-2";

export default function LogoCloudWrapper() {
  return <LogoCloud className="py-10" />;
}
