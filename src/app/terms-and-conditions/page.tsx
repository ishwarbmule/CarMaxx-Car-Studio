import type { Metadata } from "next";
import { Fragment } from "react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { LegalDoc, LegalSection, LegalList } from "@/components/carmaxx/legal-doc";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { SITE } from "@/lib/site";

const PATH = "/terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Plain-English terms of service for CarMaxx Car Detailing Studio in Latur — bookings, quotes, payments, warranties and your care duties.",
  alternates: { canonical: `${SITE.url}${PATH}` },
  openGraph: {
    title: "Terms & Conditions | CarMaxx Latur",
    description:
      "The terms that govern CarMaxx detailing services in Latur — booking requests, honest pricing, warranties and more, in plain English.",
    url: `${SITE.url}${PATH}`,
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <LegalDoc
        eyebrow="Legal"
        title="Terms & Conditions"
        intro="These terms govern your use of carmaxx.in and the detailing services of CarMaxx Car Detailing Studio, Latur — from a ₹1,499 dent repair to a full-body Garware PPF install. Booking with us means you accept them. We've kept them short, fair and in plain English, and nothing here takes away your rights as a consumer under the Consumer Protection Act, 2019."
      >
        <LegalSection n={1} heading="Your booking is a request, not a confirmation">
          <p>
            Sending our website form or a WhatsApp message creates a booking request — we save it
            in our database with a reference number (CMX-XXXXXX) and use that reference in all our
            further conversation.
          </p>
          <p>
            A slot becomes yours only when we confirm it back to you by call or WhatsApp. Slots are
            subject to availability — popular weekend slots go fast, so book early. We confirm
            within studio hours, {SITE.hours.display}, all 7 days.
          </p>
        </LegalSection>

        <LegalSection n={2} heading="Quotes and pricing — agreed before work starts">
          <LegalList
            items={[
              "Prices published on our site are \"starting from\" — for example, PPF starts at ₹19,999 and ceramic coating at ₹9,999",
              "The final quote depends on your car's size, paint condition and the film or coating variant you choose (Garware Plus, Premium or Titanium)",
              "We quote after a free inspection of your car — at the studio on Ausa–Latur Rd, or via photos on WhatsApp",
              "The final price is always confirmed before work begins — if we discover something mid-job (say, an undisclosed old repaint on a panel), we stop, tell you and re-agree. Never surprise billing",
            ]}
          />
        </LegalSection>

        <LegalSection n={3} heading="Payment">
          <LegalList
            items={[
              "We accept cash, UPI, cards and EMI",
              "Full payment — or the advance we agreed at booking — is due before delivery of the vehicle",
              "GST is charged as applicable and shown on your invoice",
              "Warranty paperwork, including your Garware e-warranty registration, is completed on final payment",
            ]}
          />
        </LegalSection>

        <LegalSection n={4} heading="Your responsibilities as the vehicle owner">
          <LegalList
            items={[
              "Tell us about prior repairs, repaints or accident history before we start — they genuinely affect what PPF or coating can achieve, and honest disclosure lets us quote and advise honestly",
              "Remove valuables and personal items before handing over the car",
              "Collect the car promptly once we inform you it's ready — we take the utmost care of every car with us, but a detailing studio isn't long-term parking",
            ]}
          />
        </LegalSection>

        <LegalSection n={5} heading="Warranty — what's covered">
          <p>Two warranties apply to our work, and we keep them clearly separate:</p>
          <LegalList
            items={[
              "PPF: the warranty is the Garware manufacturer e-warranty (up to 10 years, depending on film variant), registered digitally in your name. It is issued by Garware Hi-Tech Films Ltd., and their warranty terms govern claims — honourable at any Garware-authorised studio in India",
              "Ceramic and graphene coatings: up to 5 years, covering defects such as yellowing, peeling and cracking under normal use and maintenance",
              "Not covered: accidents, vandalism, washing with harsh chemicals, or third-party work done on the car after ours",
            ]}
          />
          <p>
            To raise a warranty concern, WhatsApp us photos with your booking reference — we inspect
            and process it under the applicable warranty.
          </p>
        </LegalSection>

        <LegalSection n={6} heading="Your part of the warranty: basic care">
          <p>
            A warranty is a two-way street. At delivery we hand you a care guide — the do's and
            don'ts that keep your film or coating healthy. The basics:
          </p>
          <LegalList
            items={[
              "No automated brush washes in the first week after a coating or PPF install",
              "Wash with a pH-neutral shampoo, not household detergents",
              "Follow the rest of the care guide we give you with the job",
            ]}
          />
          <p>
            The warranty stays valid as long as this basic care is followed. If you're ever unsure,
            WhatsApp us before you wash — advice is free.
          </p>
        </LegalSection>

        <LegalSection n={7} heading="Timelines are estimates, and we tell you when they move">
          <p>
            Durations on our site — dent repair in 2–6 hours, coatings in 1–2 days, painting in 1–3
            days, full-body PPF in 1–3 days — are good-faith estimates, not promises on a clock.
          </p>
          <p>
            Delays can happen: part availability, paint curing time, or the queue ahead of you. When
            they do, you'll hear from us on WhatsApp with an honest revised time. We never rush a
            job at the cost of the finish — that's the whole point of a studio.
          </p>
        </LegalSection>

        <LegalSection n={8} heading="If something goes wrong — our liability">
          <p>
            If an issue comes up in our work, our responsibility is to re-perform or rectify the
            service — and we will, at no cost to you.
          </p>
          <p>
            We are not liable for consequential losses that flow from a delay or issue — say, a
            missed trip while we rectify a panel. Nothing in these terms limits rights you have under
            the Consumer Protection Act, 2019 or any other Indian law; those always stand.
          </p>
        </LegalSection>

        <LegalSection n={9} heading="Our content and brand names">
          <LegalList
            items={[
              "The content, photos and videos on this site are CarMaxx property — enjoy them, but don't reuse them commercially without our permission",
              "\"Garware\" and its film names are trademarks of Garware Hi-Tech Films Ltd.; CarMaxx is a Garware-authorised application studio",
              "Car brand names you see in our gallery belong to their respective owners — we're showing our work, not claiming affiliation",
            ]}
          />
        </LegalSection>

        <LegalSection n={10} heading="Governing law">
          <p>
            These terms and our services are governed by the laws of India. Any dispute comes before
            the courts of Latur, Maharashtra.
          </p>
          <p>
            And to be clear: your consumer rights — including under the Consumer Protection Act, 2019
            — are fully preserved.
          </p>
        </LegalSection>

        <LegalSection n={11} heading="Changes to these terms">
          <p>
            We may update these terms as our services evolve. The "Last updated" date at the top
            always reflects the current version, and material changes will be flagged on the website
            or on WhatsApp where practical. Booking with us after a change means the updated terms
            apply.
          </p>
        </LegalSection>

        <LegalSection n={12} heading="Contact us">
          <p>Questions about these terms? Talk to us like a neighbour, not a lawyer:</p>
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
        title="Clear terms, honest work"
        subtitle="Every price is confirmed before work starts, and everything is explained in words you understand. Book your slot — we confirm on WhatsApp within minutes during studio hours."
      />
    </PageShell>
  );
}
