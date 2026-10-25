import { Header } from "@/components/carmaxx/header";
import { Hero } from "@/components/carmaxx/hero";
import { TrustBar } from "@/components/carmaxx/trust-bar";
import { Services } from "@/components/carmaxx/services";
import { WhyCarmaxx } from "@/components/carmaxx/why-carmaxx";
import { BeforeAfter } from "@/components/carmaxx/before-after";
import { Process } from "@/components/carmaxx/process";
import { Packages } from "@/components/carmaxx/packages";
import { Gallery } from "@/components/carmaxx/gallery";
import { Reviews } from "@/components/carmaxx/reviews";
import { Faq } from "@/components/carmaxx/faq";
import { Booking } from "@/components/carmaxx/booking";
import { Contact } from "@/components/carmaxx/contact";
import { Footer } from "@/components/carmaxx/footer";
import { MobileBar } from "@/components/carmaxx/mobile-bar";

export default function Home() {
  return (
    <>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyCarmaxx />
        <BeforeAfter />
        <Process />
        <Packages />
        <Gallery />
        <Reviews />
        <Faq />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      {/* Spacer so mobile sticky bar never covers footer content */}
      <div className="h-[68px] lg:hidden" aria-hidden="true" />
    </>
  );
}
