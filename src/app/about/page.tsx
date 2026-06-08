import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — handcrafted wooden sunglasses and eyeglasses made for everyday wear.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="About us"
          subtitle="Natural wood eyewear, crafted to be light, durable, and one-of-a-kind."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />
        <div className="mt-8">
          <Prose>
            <p>
              {siteConfig.name} makes handcrafted eyewear from real wood. Every
              frame is shaped and finished by hand, so no two pieces share the exact
              same grain — each one is genuinely unique.
            </p>

            <h2>Our craft</h2>
            <p>
              We choose lightweight, sustainably sourced wood and finish each frame
              for comfort and durability. The result is eyewear that feels barely
              there yet stands up to daily life.
            </p>

            <h2>Built for your eyes</h2>
            <ul>
              <li>
                <strong>Sunglasses</strong> — UV400 lenses that block 100% of harmful
                UVA and UVB rays.
              </li>
              <li>
                <strong>Eyeglasses</strong> — anti-glare, blue-light filtering lenses
                for comfortable screen time.
              </li>
            </ul>

            <h2>Simple, local shopping</h2>
            <p>
              We deliver across Bangladesh with <strong>cash on delivery</strong> — order
              online, pay when it arrives. Questions before you buy? Reach us any time
              on the <a href="/contact">contact page</a>.
            </p>
          </Prose>
        </div>
      </Section>
    </main>
  );
}
