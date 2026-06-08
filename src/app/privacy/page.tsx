import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects and uses your information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="Privacy Policy"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <div className="mt-8">
          <Prose>
            <p>
              This policy explains what information {siteConfig.name} collects when
              you place an order and how we use it. Please review it before ordering.
            </p>

            <h2>Information we collect</h2>
            <p>
              To process a cash-on-delivery order we collect your name, phone number,
              delivery address, and (optionally) email. We only collect what we need
              to fulfil and deliver your order.
            </p>

            <h2>How we use it</h2>
            <ul>
              <li>To confirm, prepare, and deliver your order.</li>
              <li>To contact you about your order or delivery.</li>
              <li>To respond to your questions and support requests.</li>
            </ul>

            <h2>Sharing</h2>
            <p>
              We share your delivery details only with the courier handling your
              order. We do not sell your personal information.
            </p>

            <h2>Data retention</h2>
            <p>
              We keep order information only as long as needed for delivery,
              support, and record-keeping.
            </p>

            <h2>Contact</h2>
            <p>
              For any privacy question, reach us via the{" "}
              <a href="/contact">contact page</a>.
            </p>
          </Prose>
        </div>
      </Section>
    </main>
  );
}
