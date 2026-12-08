import type { ReactNode } from "react";
import { getSettings } from "@/lib/content";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeaderV2 } from "@/components/v2/HeaderV2";
import { FooterV2 } from "@/components/v2/FooterV2";
import { PromoPopup } from "@/components/layout/PromoPopup";
import { ChatWidget } from "@/components/layout/ChatWidget";
import { Analytics } from "@/components/layout/Analytics";
import { AttributionCapture } from "@/components/layout/AttributionCapture";

/** Header, footer and site-wide behaviors (version 2 design). Used by the site layout and the 404 page. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <JsonLd data={businessSchema(settings)} />
      <a href="#content" className="sr-only z-[10000] bg-white px-5 py-3 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <HeaderV2 menu={settings.header.menu} button={settings.header.button} phone={{ label: settings.phoneDisplay, href: settings.phoneHref }} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <FooterV2 settings={settings} />
      <PromoPopup popup={settings.promoPopup} />
      <ChatWidget />
      <AttributionCapture />
      <Analytics />
    </>
  );
}
