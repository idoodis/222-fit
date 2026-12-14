import { SectionHeader } from "@/components/SectionHeader";
import { PricingCard } from "@/components/pricing/PricingCard";
import { EveryClassCallout } from "@/components/pricing/EveryClassCallout";
import { Reveal } from "@/components/pricing/Reveal";
import styles from "@/components/pricing/pricing.module.css";
import { PRICING_PACKAGES } from "@/lib/pricing";
import { generateMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { Lock } from "lucide-react";

export const metadata = generateMetadata({
  title: "Pricing & Packages | Personal Training in Carol Stream, IL",
  description: `Affordable fitness training packages in Carol Stream, IL. Flexible pricing options for personal training, group classes, mat Pilates, boxing lessons, and online coaching. Serving Carol Stream, Wheaton, Glen Ellyn, and surrounding areas.`,
  path: "/pricing",
});

export default function PricingPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Pricing", url: "/pricing" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <SectionHeader
          title="Choose Your Group Training Plan"
          subtitle="Pricing & Packages"
        />

        <div
          className={`${styles.grid} mx-auto mt-14 grid max-w-[1400px] gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4`}
        >
          {PRICING_PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 80} className="h-full">
              <div
                className={styles.enter}
                style={{ "--enter-delay": `${i * 90}ms` } as React.CSSProperties}
              >
                <PricingCard pkg={pkg} />
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          <Lock
            className="mr-1.5 inline h-4 w-4 -translate-y-px align-middle text-primary"
            aria-hidden="true"
          />
          Purchases are completed securely on Mindbody.
        </p>

        <div className="mx-auto max-w-7xl">
          <EveryClassCallout />
        </div>
      </div>
    </>
  );
}
