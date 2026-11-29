"use client";

import { IntegrationsSlider } from "@/components/blocks/integrations-slider";
import { LogoIcon } from "@/components/ui/logo";
import {
  Gemini,
  Replit,
  MagicUI,
  VSCodium,
  MediaWiki,
  GooglePaLM,
} from "@/components/logos";

export default function IntegrationsSliderWrapper() {
  return (
    <div className="mx-auto max-w-3xl">
      <IntegrationsSlider
        logos={[
          <Gemini key="gemini" />,
          <Replit key="replit" />,
          <MagicUI key="magicui" />,
          <VSCodium key="vscodium" />,
          <MediaWiki key="mediawiki" />,
          <GooglePaLM key="googlepalm" />,
        ]}
        centerLogo={<LogoIcon />}
      />
    </div>
  );
}
