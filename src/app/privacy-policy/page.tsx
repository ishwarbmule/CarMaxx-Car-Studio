import type { Metadata } from "next";
import { Fragment } from "react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { LegalDoc, LegalSection, LegalList } from "@/components/carmaxx/legal-doc";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { SITE, waLink } from "@/lib/site";

const PATH = "/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How CarMaxx, a car detailing studio in Latur, collects, uses and protects your personal data — your rights under India's DPDP Act 2023, in plain English.",
  alternates: { canonical: `${SITE.url}${PATH}` },
  openGraph: {
    title: "Privacy Policy | CarMaxx Latur",
    description:
      "What data CarMaxx Latur collects when you book PPF, coating or dent repair — and the rights you have under India's DPDP Act 2023.",
    url: `${SITE.url}${PATH}`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <LegalDoc
        eyebrow="Legal"
        title="Privacy Policy"
        intro="This policy explains what personal data CarMaxx Car Detailing Studio collects when you book a PPF install, ceramic or graphene coating, dent repair or any other service — and what we do (and never do) with it. We are a small studio in Latur, so we have kept this as simple and honest as our quotes. It is written to comply with India's Digital Personal Data Protection Act, 2023 (DPDP Act)."
      >
        <LegalSection n={1} heading="What we collect">
          <p>When you book through our website form, we collect exactly what the form asks for:</p>
          <LegalList
            items={[
              "Your name and phone number",
              "Your car's make and model",
              "The service you're interested in — PPF, ceramic or graphene coating, dent repair, painting or accessories",
              "Your preferred date and slot",
              "Any message you type in",
            ]}
          />
          <p>
            We also keep booking-related notes from your WhatsApp chats and calls — the quote we
            discussed, the film variant you chose, the delivery time we agreed.
          </p>
          <p>
            That's it. No location tracking, no device fingerprinting, no browsing-behaviour
            profiles.
          </p>
        </LegalSection>

        <LegalSection n={2} heading="Why we need it">
          <LegalList
            items={[
              "To confirm your booking and hold your slot at the studio",
              "To quote accurately — your car's size, paint condition and the film variant you choose all affect the price",
              "To deliver the service and register your warranty — for example, your Garware PPF e-warranty (up to 10 years) is issued digitally in your name",
              "To send you updates about your job on WhatsApp — status, ready time, and anything you need to know",
            ]}
          />
          <p>
            We use your data for your booking only. Every purpose above is something you'd expect us
            to do with it — and nothing more.
          </p>
        </LegalSection>

        <LegalSection n={3} heading="How we store it">
          <LegalList
            items={[
              "Website bookings are saved in our own database, each with a booking reference (CMX-XXXXXX)",
              "Access is limited to the studio staff who handle bookings — the same people you talk to on WhatsApp",
              "Job cards and GST invoices are kept as studio records, physical and digital",
              "We don't feed your data into external marketing CRMs or lead-generation networks",
            ]}
          />
        </LegalSection>

        <LegalSection n={4} heading="WhatsApp and phone calls">
          <p>
            Most of our booking coordination happens on WhatsApp (operated by Meta) and on calls to
            our number, {SITE.phoneDisplay}. When you message us on WhatsApp, Meta handles that
            message under its own privacy policy — our policy covers what we do with the information
            once it reaches us.
          </p>
          <p>
            We save your number so we can confirm slots, share quotes and send job updates. If you'd
            rather we not message you on WhatsApp, tell us — we'll stick to calls or email for your
            booking updates instead.
          </p>
        </LegalSection>

        <LegalSection n={5} heading="What we never do">
          <LegalList
            items={[
              "Never sell, rent or trade your personal data — to anyone, for anything",
              "Never spam you with marketing blasts — our messages are about your booking, not bulk promotions",
              "Never run tracking pixels, ad networks or third-party analytics on carmaxx.in — the site currently runs none",
              "Never pass your number to loan, insurance or lead resellers — we hate those calls as much as you do",
            ]}
          />
        </LegalSection>

        <LegalSection n={6} heading="Photos of your car">
          <p>
            Real work is our best advertisement, so we often photograph finished cars for our
            Instagram (@carmaxxofficial) and studio portfolio — the photos and reels you see on this
            site are jobs we actually did.
          </p>
          <p>
            We always tell you before we post your car, and if you'd rather stay off our feed, just
            say so — no awkward questions. You can also change your mind later: message us with your
            booking reference anytime and we'll take the photo or reel down.
          </p>
        </LegalSection>

        <LegalSection n={7} heading="This site is for adults">
          <p>
            Our services and this website are intended for adults — people who own or drive the car
            being booked. carmaxx.in is not directed at anyone under 18, and we don't knowingly
            collect data from children.
          </p>
          <p>
            If you believe someone under 18 has shared their details with us, contact us and we'll
            delete that data right away.
          </p>
        </LegalSection>

        <LegalSection n={8} heading="Your rights under the DPDP Act, 2023">
          <p>
            India's Digital Personal Data Protection Act gives you real control over your data, and
            we honour it:
          </p>
          <LegalList
            items={[
              "Access — ask us what data we hold about you, and we'll tell you",
              "Correction — fix a wrong phone number, name or car model on your booking",
              "Erasure — ask us to delete your booking records (we'll keep GST invoices only as long as tax law requires)",
              "Grievance — raise any privacy complaint with our grievance officer (contact in the last section)",
            ]}
          />
          <p>
            To use any of these rights, WhatsApp or call{" "}
            <a
              href={waLink("Hi CarMaxx! I'd like to make a data-rights request about my booking.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#7FB0FF] underline underline-offset-4 hover:opacity-80"
            >
              {SITE.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-[#7FB0FF] underline underline-offset-4 hover:opacity-80"
            >
              {SITE.email}
            </a>{" "}
            with your booking reference. We'll verify it's really you via the number on the booking,
            then act on your request and confirm.
          </p>
        </LegalSection>

        <LegalSection n={9} heading="Cookies and local storage">
          <p>
            carmaxx.in sets no advertising or tracking cookies — there's nothing here following you
            around the internet.
          </p>
          <p>
            The only local storage we use is essential: small settings such as sound and
            notification preferences in our internal admin app. The public site works fully even if
            your browser blocks storage entirely.
          </p>
        </LegalSection>

        <LegalSection n={10} heading="How long we keep it, and how safe it is">
          <LegalList
            items={[
              "Booking records are kept only as long as needed to deliver your service and honour your warranty — a 10-year Garware PPF warranty means we keep your install record so a future claim is verifiable",
              "GST invoices are retained as required by Indian tax law",
              "Access to the booking database is restricted to studio staff — we're a single-studio business, so your data stays with the people you actually talk to, not a call centre",
            ]}
          />
          <p>
            Once a retention period has passed and there is no legal reason to keep your data, we
            delete it.
          </p>
        </LegalSection>

        <LegalSection n={11} heading="Changes to this policy">
          <p>
            As our studio grows — say we add a new payment method or a new service — we may update
            this policy. The "Last updated" date at the top of this page always shows the current
            version, and material changes will be flagged on the website or on WhatsApp where
            practical.
          </p>
        </LegalSection>

        <LegalSection n={12} heading="Contact & grievance officer">
          <p>
            For any privacy question, data request or grievance under the DPDP Act, reach our
            grievance officer:
          </p>
          <LegalList
            items={[
              <Fragment key="address">
                Write to us at{" "}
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
        title="Book with your data respected"
        subtitle="Send your car and service details — we confirm your slot on WhatsApp, quote honestly and never spam your number."
      />
    </PageShell>
  );
}
