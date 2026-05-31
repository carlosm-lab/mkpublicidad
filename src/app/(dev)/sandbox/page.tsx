import { notFound } from "next/navigation";
import { HeroSectionDesktop } from "@/components/desktop/HeroSectionDesktop";
import { ServicesSectionDesktop } from "@/components/desktop/ServicesSectionDesktop";
import { EventTypeBadgesDesktop } from "@/components/desktop/EventTypeBadgesDesktop";
import { ValuesSectionDesktop } from "@/components/desktop/ValuesSectionDesktop";
import { ContactSectionDesktop } from "@/components/desktop/ContactSectionDesktop";

import { TopAppBarMobile } from "@/components/mobile/TopAppBarMobile";
import { HeroSectionMobile } from "@/components/mobile/HeroSectionMobile";
import { EventTypeBadgesMobile } from "@/components/mobile/EventTypeBadgesMobile";
import { ServicesSectionMobile } from "@/components/mobile/ServicesSectionMobile";
import { CTASectionMobile } from "@/components/mobile/CTASectionMobile";
import { FooterMobile } from "@/components/mobile/FooterMobile";

export default function SandboxPage() {
  // Disable in production builds
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  /* =========================================================================================
     CRITICAL SYSTEM WARNING: DO NOT SWAP OR INVERT THE VIEWPORT-TO-DESIGN MAPPINGS!
     - Mobile Viewports (< 768px): Must render "code.html" components (named "Desktop" suffix).
     - Desktop Viewports (>= 768px): Must render "mobile.html" components (named "Mobile" suffix).
     This mapping is strictly locked by the client request. Swapping them is a critical failure.
     ========================================================================================= */
  return (
    <div className="bg-mk-background text-mk-on-surface flex min-h-screen flex-col">
      {/* Mobile Flow (Renders code.html design for viewports < 768px) */}
      <div className="mobile-only-flow">
        <main className="flex-grow pt-0">
          <HeroSectionDesktop />
          <ServicesSectionDesktop />
          <EventTypeBadgesDesktop />
          <ValuesSectionDesktop />
          <ContactSectionDesktop />
        </main>
      </div>

      {/* Desktop Flow (Renders mobile.html design for viewports >= 768px) */}
      <div className="desktop-only-flow">
        <div className="flex min-h-screen flex-col bg-[#000000]">
          <TopAppBarMobile />
          <main className="flex-grow pt-[80px]">
            <HeroSectionMobile />
            <EventTypeBadgesMobile />
            <ServicesSectionMobile />
            <CTASectionMobile />
          </main>
          <FooterMobile />
        </div>
      </div>
    </div>
  );
}
