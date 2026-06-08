import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ordering from ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="Terms & Conditions"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
        />
        <div className="mt-8">
          <Prose>
            <p>
              By placing an order with {siteConfig.name} you agree to the terms below.
            </p>

            <h2>Orders</h2>
            <p>
              Submitting the order form places a cash-on-delivery order. We may call
              or message you to confirm details before dispatch. We reserve the right
              to cancel an order if it cannot be verified or fulfilled.
            </p>

            <h2>Pricing & payment</h2>
            <p>
              All prices are in Bangladeshi Taka ({siteConfig.currencySymbol}).
              Payment is collected in cash at the time of delivery (COD).
            </p>

            <h2>Delivery</h2>
            <p>
              Delivery times are estimates and may vary by location and courier
              availability. Please provide a complete, reachable address and phone
              number.
            </p>

            <h2>Products</h2>
            <p>
              As frames are made from natural wood, grain and finish vary slightly
              between pieces. This is a feature of handcrafted eyewear, not a defect.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms? Visit the{" "}
              <a href="/contact">contact page</a>.
            </p>
          </Prose>
        </div>
      </Section>
    </main>
  );
}
