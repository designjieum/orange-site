import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { contactPage } from "@/lib/content";
import { og } from "@/lib/og";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  alternates: { canonical: "/contact" },
  openGraph: og({ title: contactPage.meta.title, description: contactPage.meta.description, url: "/contact" }),
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="py-12 md:py-20 lg:py-24">
      <div className="container-x">
        <div className="max-w-[44rem]">
          <h1
            id="contact-title"
            className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
          >
            {contactPage.title}
          </h1>
          <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{contactPage.description}</p>
        </div>
        <div className="mt-10 md:mt-12">
          <QuoteForm variant="full" />
        </div>
      </div>
    </section>
  );
}
