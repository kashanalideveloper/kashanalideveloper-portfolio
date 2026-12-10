// src/app/disclaimer/page.jsx
import Link from "next/link";
import PageHeader from "../Components/PageHeader";
import { SITE } from "../lib/site";

export const metadata = {
  title: "Disclaimer | Malik Kashan",
  description: "Read the disclaimer and professional liability terms for Malik Kashan's developer portfolio and web development services.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        badge="Legal"
        title="Disclaimer"
        highlight="Terms"
        description="Please read this disclaimer carefully before using Malik Kashan's portfolio website or engaging engineering services."
      />

      <main className="relative bg-white pb-20 font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="space-y-8 text-brandMuted text-sm sm:text-base leading-relaxed font-light">
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-brandInk uppercase tracking-tight">
                1. Professional Services &amp; Information
              </h2>
              <p>
                All information provided on this website (<a href={SITE.url} className="text-brandPrimary underline">{SITE.url}</a>) is published in good faith and for general informational and portfolio display purposes only. Malik Kashan makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-brandInk uppercase tracking-tight">
                2. Limitation of Liability
              </h2>
              <p>
                In no event will Malik Kashan be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website or software engineering services provided.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-brandInk uppercase tracking-tight">
                3. External Links &amp; Third-Party Demos
              </h2>
              <p>
                Through this website, you are able to link to other websites or live demo applications which are not under the control of Malik Kashan. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-brandInk uppercase tracking-tight">
                4. Consent
              </h2>
              <p>
                By using our website, you hereby consent to our disclaimer and agree to its terms. If you require any more information or have any questions about our site&apos;s disclaimer, please feel free to contact us by email at <a href={`mailto:${SITE.email}`} className="text-brandPrimary underline">{SITE.email}</a>.
              </p>
            </section>

            <div className="pt-8 border-t border-brandLine flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brandPrimary hover:underline"
              >
                ← Back to Homepage
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-brandPrimary text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-brandSecondary transition-all"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
