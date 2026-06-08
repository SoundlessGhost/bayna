import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Return Policy",
  description: `Return, exchange, and refund policy for ${siteConfig.name}.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="Refund & Return Policy"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Refund Policy" },
          ]}
        />
        <div className="mt-8">
          <Prose>
            <p>
              We want you to be happy with your eyewear. If something isn&apos;t
              right, here&apos;s how returns and refunds work.
            </p>

            <h2>Check on delivery</h2>
            <p>
              Because orders are cash on delivery, please inspect your item at the
              time of delivery. If it&apos;s damaged or incorrect, you may decline it
              on the spot.
            </p>

            <h2>Returns & exchanges</h2>
            <ul>
              <li>
                Report any defect or wrong item within <strong>3 days</strong> of
                delivery.
              </li>
              <li>
                The item must be unused and in its original condition and packaging.
              </li>
              <li>
                We&apos;ll arrange a replacement or exchange once the item is
                verified.
              </li>
            </ul>

            <h2>Refunds</h2>
            <p>
              Where a replacement isn&apos;t possible, we&apos;ll issue a refund for
              the product price after the returned item is received and checked.
            </p>

            <h2>How to request</h2>
            <p>
              Contact us with your order ID via the{" "}
              <a href="/contact">contact page</a> to start a return or exchange.
            </p>
          </Prose>
        </div>
      </Section>
    </main>
  );
}
