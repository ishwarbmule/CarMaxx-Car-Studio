import type { Metadata } from "next";
import { Fragment } from "react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { LegalDoc, LegalSection, LegalList } from "@/components/carmaxx/legal-doc";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { SITE, waLink } from "@/lib/site";

const PATH = "/disclaimer";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "What the CarMaxx Latur website does and doesn't promise — \"starting from\" pricing, Garware warranties, real photos and third-party links explained.",
  alternates: { canonical: `${SITE.url}${PATH}` },
  openGraph: {
    title: "Disclaimer | CarMaxx Latur",
    description:
      "How to read the CarMaxx Latur website — informational pricing, manufacturer warranties, real work photos and third-party links, stated honestly.",
    url: `${SITE.url}${PATH}`,
  },
};

export default function DisclaimerPage() {
  return (
    <PageShell>
      <LegalDoc
        eyebrow="Legal"
        title="Disclaimer"
        intro="Everything on carmaxx.in exists to help you understand our services and choose well — but a website can't see your car's paint. This disclaimer sets out what our site content does and doesn't promise, so there are no surprises between what you read here and what we quote at the studio."
      >
        <LegalSection n={1} heading="Informational content, honestly maintained">
          <p>
            The services, prices and timelines on this site are informational — a fair picture of
            what we do at CarMaxx, kept as current as a working studio can keep it. Small errors can
            still slip in, and details can change.
          </p>
          <p>
            The number that actually counts is the confirmed quote we give you after inspecting your
            car — that's what we work to, and it's always agreed before work starts.
          </p>
        </LegalSection>

        <LegalSection n={2} heading="Why pricing varies car to car">
          <p>
            Published prices are "starting from" — PPF from ₹19,999, ceramic coating from ₹9,999 —
            because your final price genuinely depends on:
          </p>
          <LegalList
            items={[
              "Your car's size — a hatchback takes less film and product than a full-size SUV",
              "Your paint's condition — swirls, scratches and old repaints change the preparation work needed",
              "The variant you choose — Garware Plus, Premium or Titanium films, each with a different warranty period",
            ]}
          />
          <p>That's why we quote after seeing your car, never before.</p>
        </LegalSection>

        <LegalSection n={3} heading="Warranty disclaimer">
          <p>
            The PPF warranty is issued by the manufacturer: Garware Hi-Tech Films Ltd. provides the
            digital e-warranty (up to 10 years, depending on the film variant), registered in your
            name at install. Claims are governed by Garware's warranty terms — we facilitate the
            claim, but their terms decide it.
          </p>
          <p>
            Ceramic and graphene coating warranties (up to 5 years) apply when the delivered care
            guide is followed. The full terms live in our Terms & Conditions.
          </p>
        </LegalSection>

        <LegalSection n={4} heading="Photos, videos and your results">
          <p>
            The photos and reels on this site are real work from our Latur studio and our Instagram
            (@carmaxxofficial) — we don't pass off other people's cars as our own.
          </p>
          <p>
            At the same time, individual results vary with paint condition, car age and how the car
            is maintained after service. No two cars — and no two panels — leave with identical
            gloss, and any studio claiming otherwise is selling you a brochure, not a finish.
          </p>
        </LegalSection>

        <LegalSection n={5} heading="Third-party links">
          <p>
            We link out to Instagram, Google Maps, WhatsApp and Garware's website. Their content
            belongs to them, can change without our knowledge, and follows their own terms and
            privacy policies. A link is a convenience, not an endorsement of everything on the other
            side.
          </p>
        </LegalSection>

        <LegalSection n={6} heading="Trademarks and our authorization — stated plainly">
          <p>
            CarMaxx is a Garware-authorised PPF application studio. That is the full extent of the
            relationship we claim: "Garware" and its film names are trademarks of Garware Hi-Tech
            Films Ltd., car brand names seen in our work belong to their respective owners, and this
            site claims no affiliation with any of them beyond honest reference.
          </p>
        </LegalSection>

        <LegalSection n={7} heading="Limitation of liability for site use">
          <p>
            This site is provided in good faith and "as is". We're not liable for decisions made
            purely on website content without a confirmed inspection and quote — cars and paint
            vary too much for that.
          </p>
          <p>
            When in doubt, ask: one WhatsApp message gets you a straight answer for your exact car.
            Nothing on this page limits your rights under the Consumer Protection Act, 2019.
          </p>
        </LegalSection>

        <LegalSection n={8} heading="Changes to this disclaimer">
          <p>
            We may update this disclaimer as our services and this website evolve. The "Last
            updated" date at the top always reflects the current version, and material changes will
            be flagged on the website or on WhatsApp where practical.
          </p>
        </LegalSection>

        <LegalSection n={9} heading="Contact & grievance officer">
          <p>For any question or grievance about this website and its content, reach us:</p>
          <LegalList
            items={[
              <Fragment key="visit">
                Visit the studio at{" "}
                <span className="font-medium text-foreground">{SITE.address.full}</span>
              </Fragment>,
              <Fragment key="phone">
                Call or WhatsApp{" "}
                <a
                  href={waLink("Hi CarMaxx! I have a question about something on your website.")}
                  target="_blank"
                  rel="noopener noreferrer"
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
        title="Ask us — before you book anywhere"
        subtitle="One WhatsApp message with your car model gets you an honest price range, film recommendation and timeline — free, no obligation."
      />
    </PageShell>
  );
}
