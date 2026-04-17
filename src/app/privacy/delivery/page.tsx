import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery App Privacy Policy — SpeedyKart",
  description:
    "Privacy Policy for SpeedyKart Delivery app — for delivery partners.",
};

export default function DeliveryPrivacyPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            SpeedyKart Delivery Privacy Policy
          </h1>
          <p className="mt-4 text-muted-foreground">
            App: SpeedyKart Delivery (for delivery partners)
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Effective Date: April 2025
          </p>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="bg-white py-16">
        <article className="mx-auto max-w-3xl px-6">
          <p className="leading-relaxed text-muted-foreground">
            SpeedyKart Delivery (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
            &ldquo;us&rdquo;) respects your privacy. This policy explains what
            data we collect, how we use it, and your choices.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 1 */}
          <h2 className="text-2xl font-bold text-gray-900">
            1) Data We Collect
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              {
                title: "Account Data",
                desc: "name, phone number, email, username, user ID",
              },
              {
                title: "Device Data",
                desc: "device identifiers, app version, push notification token",
              },
              {
                title: "Location Data",
                desc: "precise GPS location while using the app, and in background only during active delivery tasks",
              },
              {
                title: "Operational Data",
                desc: "order status updates, delivery activity logs, timestamps, app diagnostics",
              },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span className="text-gray-700">
                  <strong className="font-semibold text-gray-900">
                    {item.title}:
                  </strong>{" "}
                  {item.desc}
                </span>
              </li>
            ))}
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 2 */}
          <h2 className="text-2xl font-bold text-gray-900">
            2) How We Use Data
          </h2>
          <ul className="mt-4 list-disc space-y-1 pl-6 text-gray-700">
            <li>To assign and manage deliveries</li>
            <li>To provide real-time order tracking to customers</li>
            <li>To calculate ETAs and improve routing/operations</li>
            <li>
              To send transactional notifications (new order, status updates)
            </li>
            <li>To prevent fraud, abuse, and unauthorized account use</li>
            <li>To comply with legal obligations</li>
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 3 */}
          <h2 className="text-2xl font-bold text-gray-900">
            3) Background Location Use
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
            <li>
              For delivery operations, the app may collect location in the
              background <strong>only</strong> when a rider has an active
              delivery.
            </li>
            <li>
              Background tracking stops when delivery ends or when tracking is
              disabled.
            </li>
            <li>
              If the app is force-closed by the user, continuous tracking stops
              until the app is opened again.
            </li>
          </ul>

          <hr className="my-10 border-gray-100" />

          {/* 4 */}
          <h2 className="text-2xl font-bold text-gray-900">
            4) Data Sharing
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may share limited data with:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-gray-700">
            <li>Customers (live order tracking context)</li>
            <li>Logistics/operations systems</li>
            <li>Cloud providers and technical service providers</li>
            <li>Legal/regulatory authorities when required by law</li>
          </ul>
          <p className="mt-3 font-semibold text-gray-900">
            We do not sell personal data.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 5 */}
          <h2 className="text-2xl font-bold text-gray-900">
            5) Data Retention
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We retain data only as long as needed for delivery operations, legal
            compliance, dispute handling, and service improvement.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 6 */}
          <h2 className="text-2xl font-bold text-gray-900">6) Security</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We use reasonable technical and organizational safeguards to protect
            your data. No system is 100% secure, but we continuously improve
            protections.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 7 */}
          <h2 className="text-2xl font-bold text-gray-900">
            7) Your Choices and Rights
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Depending on your region, you may request access, correction,
            deletion, or restriction of your personal data. You may also control
            app permissions (including location) in device settings.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 8 */}
          <h2 className="text-2xl font-bold text-gray-900">8) Children</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This app is intended for registered delivery partners and is not for
            children.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 9 */}
          <h2 className="text-2xl font-bold text-gray-900">
            9) Changes to This Policy
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may update this policy periodically. Updated versions will be
            posted with a revised effective date.
          </p>

          <hr className="my-10 border-gray-100" />

          {/* 10 */}
          <h2 className="text-2xl font-bold text-gray-900">10) Contact</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            For privacy questions or requests:
          </p>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li>
              <strong className="font-semibold text-gray-900">Email:</strong>{" "}
              <a
                href="mailto:info@thespeedykart.com"
                className="text-primary underline decoration-primary/30 underline-offset-2 transition-colors hover:text-primary-dark"
              >
                info@thespeedykart.com
              </a>
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Company:</strong>{" "}
              Emminerr World Pvt Ltd
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Address:</strong>{" "}
              Tral, Pulwama 192123, Jammu &amp; Kashmir, India
            </li>
          </ul>
        </article>
      </section>
    </>
  );
}
