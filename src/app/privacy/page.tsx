import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy · Ganak",
  description: "How Ganak handles waitlist details.",
};

export default function Privacy() {
  return (
    <main className="container-x max-w-2xl py-12 md:py-20">
      <Link href="/" aria-label="Back to Ganak home"><Logo /></Link>
      <h1 className="mt-10 text-4xl font-bold tracking-tight">Privacy</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
        <p>
          When you join the Ganak waitlist we collect your name, email, mobile number and the model you&apos;re interested in. For footer sign-ups we collect only your email.
        </p>
        <p>
          We use these details only to tell you about Ganak&apos;s launch and to understand which model
          people want. We don&apos;t sell or share them with anyone for marketing.
        </p>
        <p>
          The details are stored in a private Google Sheet that only the Ganak team can access.
          We take no payment information.
        </p>
        <p>
          Want your details removed? {site.contactEmail ? (
            <>Email <a className="font-semibold text-violet underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> and we&apos;ll delete them.</>
          ) : (
            <>Contact the Ganak team and we&apos;ll delete them.</>
          )}
        </p>
      </div>
      <Link href="/" className="mt-10 inline-block font-semibold text-violet underline underline-offset-4">← Back to Ganak</Link>
    </main>
  );
}
