import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — SpeedyKart",
  description:
    "Learn how SpeedyKart collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            SpeedyKart Customer App
          </p>
          <p className="mt-1 text-muted-foreground">
            Effective Date: April 2025
          </p>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="bg-white py-16">
        <article className="mx-auto max-w-3xl px-6">
          {/* 1 */}
          <h2 className="text-2xl font-bold text-gray-900">1. Introduction</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This Privacy Policy explains how SpeedyKart collects, uses, and
            protects your information when you use our platform, including mobile
            applications and related services.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 2 */}
          <h2 className="text-2xl font-bold text-gray-900">
            2. Information We Collect
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may collect the following types of information:
          </p>

          <h3 className="mt-6 text-lg font-semibold text-gray-900">
            Personal Information
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
            <li>Name</li>
            <li>Phone number</li>
            <li>Delivery address</li>
          </ul>

          <h3 className="mt-6 text-lg font-semibold text-gray-900">
            Location Data
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
            <li>Real-time location (for order tracking and delivery)</li>
          </ul>

          <h3 className="mt-6 text-lg font-semibold text-gray-900">
            Payment Information
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
            <li>
              Payment method details (processed securely via third-party
              providers)
            </li>
          </ul>

          <h3 className="mt-6 text-lg font-semibold text-gray-900">
            Usage Data
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
            <li>App interactions, order history, and preferences</li>
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 3 */}
          <h2 className="text-2xl font-bold text-gray-900">
            3. How We Use Your Information
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We use your information to:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-gray-700">
            <li>Process and deliver orders</li>
            <li>Provide real-time tracking</li>
            <li>Communicate order updates</li>
            <li>Improve service quality</li>
            <li>Prevent fraud and ensure security</li>
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 4 */}
          <h2 className="text-2xl font-bold text-gray-900">
            4. Payment Security
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            All online payments are processed through secure third-party payment
            gateways. SpeedyKart does not store sensitive payment credentials
            such as card numbers.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 5 */}
          <h2 className="text-2xl font-bold text-gray-900">
            5. Sharing of Information
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may share limited data with:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-gray-700">
            <li>Delivery partners (for order fulfillment)</li>
            <li>Merchants (to process your order)</li>
            <li>Payment providers (for secure transactions)</li>
          </ul>
          <p className="mt-3 font-semibold text-gray-900">
            We do not sell your personal data.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 6 */}
          <h2 className="text-2xl font-bold text-gray-900">
            6. Data Protection
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We implement appropriate technical and organizational measures to
            protect your data against unauthorized access, misuse, or loss.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 7 */}
          <h2 className="text-2xl font-bold text-gray-900">7. User Rights</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            You have the right to:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-gray-700">
            <li>Access your data</li>
            <li>Request corrections</li>
            <li>Request deletion of your account</li>
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 8 */}
          <h2 className="text-2xl font-bold text-gray-900">
            8. Changes to Policy
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may update this Privacy Policy from time to time. Users will be
            notified of significant changes.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 9 */}
          <h2 className="text-2xl font-bold text-gray-900">9. Contact Us</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            For any privacy-related concerns, contact:
          </p>
          <div className="mt-4 space-y-1 text-gray-700">
            <p>
              <strong className="font-semibold text-gray-900">Email:</strong>{" "}
              <a
                href="mailto:info@thespeedykart.com"
                className="text-primary underline decoration-primary/30 underline-offset-2 transition-colors hover:text-primary-dark"
              >
                info@thespeedykart.com
              </a>
            </p>
            <p>
              <strong className="font-semibold text-gray-900">
                Company:
              </strong>{" "}
              Emminerr World Pvt Ltd
            </p>
            <p>
              <strong className="font-semibold text-gray-900">
                Address:
              </strong>{" "}
              Tral, Pulwama 192123, Jammu &amp; Kashmir, India
            </p>
          </div>

          <hr className="my-10 border-gray-100" />

          {/* Delivery partner link */}
          <div className="rounded-2xl border border-orange-200 bg-orange-50/50 px-6 py-5 text-center">
            <p className="text-sm text-muted-foreground">
              Looking for the delivery partner privacy policy?
            </p>
            <Link
              href="/privacy/delivery"
              className="mt-2 inline-block text-base font-semibold text-orange-600 underline decoration-orange-300 underline-offset-2 transition-colors hover:text-orange-700"
            >
              SpeedyKart Delivery App Privacy Policy →
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
