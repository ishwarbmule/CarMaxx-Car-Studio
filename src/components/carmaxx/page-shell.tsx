import { Header } from "./header";
import { Footer } from "./footer";
import { MobileBar } from "./mobile-bar";

/**
 * Shared frame for sub-pages: fixed header, sticky-footer layout,
 * mobile action bar. The home page keeps its own full-bleed structure.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#05060A]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 pt-[72px]">
        {children}
      </main>
      <div className="mt-auto">
        <Footer />
      </div>
      <MobileBar />
      {/* Spacer so mobile sticky bar never covers footer content */}
      <div className="h-[68px] lg:hidden" aria-hidden="true" />
    </div>
  );
}
