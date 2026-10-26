import type { Metadata } from "next";
import { Fragment } from "react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { LegalDoc, LegalSection, LegalList } from "@/components/carmaxx/legal-doc";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { SITE, waLink } from "@/lib/site";

const PATH = "/refund-and-cancellation";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Cancellation, rescheduling and refund policy for CarMaxx detailing studio in Latur — free reschedules, full advance refunds before work, 7-day support.",
  alternates: { canonical: `${SITE.url}${PATH}` },
  openGraph: {
    title: "Refund & Cancellation Policy | CarMaxx Latur",
    description:
      "How cancellations, rescheduling and refunds work at CarMaxx Latur — free inspection, transparent deductions and the 7-day workmanship promise.",
    url: `${SITE.url}${PATH}`,
  },
};

export default function RefundPage() {
  return (
    <PageShell>
      <LegalDoc
        eyebrow="Legal"
        title="Refund & Cancellation Policy"
        intro="Plans change — a sale falls through, work moves you out of Latur, or you simply change your mind. This policy explains cancellations, rescheduling and refunds at CarMaxx in plain terms. The short version: inspection is always free, your advance is fully refundable before work starts, rescheduling is unlimited, and if our work isn't right, we make it right."
      >
        <LegalSection n={1} heading="Free inspection and quote — always">
          <p>
            Walking into the studio for an inspection, or sending photos on WhatsApp, costs nothing
            and commits you to nothing.
          </p>
          <p>
            You only pay when you approve a quoted price and we start the job. Until then, every
            quote is free advice.
          </p>
        </LegalSection>

        <LegalSection n={2} heading="Cancelling before work begins — full refund, no questions asked">
          <p>
            Changed your mind before we've started on your car? Tell us on WhatsApp or a call — any
            advance you paid is refunded in full. No questions asked, no cancellation fee, no
            deductions.
          </p>
          <p>
            "Before work begins" means we haven't cut film for your car or applied any coating or
            product to it. For PPF, once a Garware roll is cut to your car's pattern, that material
            is already yours — see the next section.
          </p>
        </LegalSection>

        <LegalSection n={3} heading="Cancelling after work has begun — transparent partial deduction">
          <p>
            Once film is cut for your car or a coating job has started, part of the materials and
            labour is already spent — and can't be un-spent.
          </p>
          <p>
            In that case, cancelling means a partial deduction for exactly what's been used —
            materials cut, hours worked — and we'll show you that breakdown transparently before
            finalising anything. No mystery deductions, ever.
          </p>
        </LegalSection>

        <LegalSection n={4} heading="After completion — we rectify rather than refund">
          <p>
            Once a service is delivered, issues are handled under our workmanship promise rather
            than as refunds: if something isn't right, we re-inspect and rectify it free.
          </p>
          <p>
            If we genuinely can't rectify an issue, we refund the affected portion of the job — the
            details are in section 7 below, and the warranty terms live in our Terms & Conditions.
          </p>
        </LegalSection>

        <LegalSection n={5} heading="Rescheduling — free and unlimited">
          <p>
            Need a different date? Before work starts, reschedule as many times as you need,
            completely free — WhatsApp us your booking reference (CMX-XXXXXX) and the new date, and
            we'll move your slot.
          </p>
          <p>
            Rescheduling after work has begun is worked out case by case — always fairly, always
            explained.
          </p>
        </LegalSection>

        <LegalSection n={6} heading="If we have to cancel">
          <p>
            Rare, but it happens — a key technician falls ill, a power cut stops the booth, or the
            exact film variant goes out of stock at Garware. If we can't do your job on the promised
            day:
          </p>
          <LegalList
            items={[
              "You get a full refund of any advance, or",
              "Priority rebooking at the earliest available slot, plus a small goodwill gesture from our side",
            ]}
          />
          <p>Your choice — we never keep an advance when we couldn't deliver.</p>
        </LegalSection>

        <LegalSection n={7} heading="Workmanship concerns — the 7-day promise">
          <p>
            Something not right after delivery — a lifting film edge, a coating high spot, a paint
            texture issue? Tell us within 7 days of delivery:
          </p>
          <LegalList
            items={[
              "We re-inspect the car, free of charge",
              "If it's a workmanship issue, we rectify it free",
              "If we can't rectify it, we refund the affected portion of the job",
            ]}
          />
          <p>
            After 7 days, the warranty route still applies for genuine film or coating defects —
            this window is specifically for catching delivery-day issues early.
          </p>
        </LegalSection>

        <LegalSection n={8} heading="Refund method and timing">
          <LegalList
            items={[
              "Refunds are made by the same method you paid — UPI back to your UPI, cash refunds by cash or your UPI, card refunds to the card",
              "Processed within 7 working days of the refund being confirmed",
              "We share the payment reference with you, so you can track it with your bank if needed",
            ]}
          />
        </LegalSection>

        <LegalSection n={9} heading="What we can't refund">
          <LegalList
            items={[
              "Damage caused by a third party after delivery — another shop's work, a parking scrape, a rough automated wash",
              "Accident repairs done elsewhere after our job was delivered",
              "Failures caused by negligence against the care guide we gave you — harsh chemical washes, brush washes in the first week, and similar",
            ]}
          />
          <p>
            In short: while the car is in our hands, we own the outcome. After it leaves, the warranty
            covers film and coating defects — not what happens to the car afterward.
          </p>
        </LegalSection>

        <LegalSection n={10} heading="How to request a cancellation or refund">
          <LegalList
            items={[
              <Fragment key="contact">
                WhatsApp or call{" "}
                <a
                  href={waLink("Hi CarMaxx! I'd like to cancel or reschedule my booking. My reference is CMX-")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#7FB0FF] underline underline-offset-4 hover:opacity-80"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                with your booking reference (CMX-XXXXXX) and registered name
              </Fragment>,
              "Tell us what you'd like — cancel, reschedule, or discuss a concern",
              "We confirm the same day during studio hours, and the refund is processed from there",
            ]}
          />
        </LegalSection>

        <LegalSection n={11} heading="Changes to this policy">
          <p>
            We may update this policy as our services evolve. The "Last updated" date at the top
            always reflects the current version, and material changes will be flagged on the website
            or on WhatsApp where practical.
          </p>
        </LegalSection>

        <LegalSection n={12} heading="Contact & grievance officer">
          <p>For any cancellation, refund or grievance question, reach us:</p>
          <LegalList
            items={[
              <Fragment key="visit">
                Visit the studio at{" "}
                <span className="font-medium text-foreground">{SITE.address.full}</span>
              </Fragment>,
              <Fragment key="phone">
                Call or WhatsApp{" "}
                <a
                  href={`tel:${SITE.phone}`}
                  className="font-medium text-[#7FB0FF] underline underline-offset-4 hover:opacity-80"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                — studio hours {SITE.hours.display}, all 7 days
              </Fragment>,
              <Fragment key="email">
                Email{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-medium text-[#7FB0FF] underline underline-offset-4 hover:opacity-80"
                >
                  {SITE.email}
                </a>{" "}
                — we respond during studio hours
              </Fragment>,
            ]}
          />
        </LegalSection>
      </LegalDoc>
      <CtaBand
        title="Book risk-free"
        subtitle="Inspection and quotes cost nothing, rescheduling is free before work starts, and your advance comes back in full if you cancel before we begin."
      />
    </PageShell>
  );
}
