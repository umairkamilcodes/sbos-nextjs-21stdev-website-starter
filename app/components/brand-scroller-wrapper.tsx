"use client";

import { BrandScroller } from "@/components/visual_elements/visual-element-19-brands-scroller";
import {
  SiElevenlabs,
  SiInstagram,
  SiMessenger,
  SiWordpress,
  SiWix,
  SiSquare,
  SiAnthropic,
  SiWhatsapp,
  SiGodaddy,
  SiHostinger,
} from "react-icons/si";

const brands = [
  { icon: SiElevenlabs, name: "Eleven Labs" },
  { icon: SiWhatsapp, name: "WhatsApp" },
  { icon: SiAnthropic, name: "Anthropic" },
  { icon: SiInstagram, name: "Instagram" },
  { icon: SiMessenger, name: "Messenger" },
  { icon: SiWordpress, name: "WordPress" },
  { icon: SiSquare, name: "Square" },
  { icon: SiWix, name: "Wix" },
  { icon: SiGodaddy, name: "GoDaddy" },
  { icon: SiHostinger, name: "Hostinger" },
];

export default function BrandScrollerWrapper() {
  return (
    <div className="py-10">
      <BrandScroller brands={brands} />
    </div>
  );
}
