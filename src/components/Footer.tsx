import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/speedykart.jpeg"
                alt="SpeedyKart logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <h3 className="text-lg font-bold text-primary">SpeedyKart</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Fast delivery across Kashmir — food, groceries, and essentials at
              your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Platform
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Customer App</li>
              <li>Delivery Partner App</li>
              <li>Merchant App</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Contact
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:info@thespeedykart.com"
                  className="transition-colors hover:text-primary"
                >
                  info@thespeedykart.com
                </a>
              </li>
              <li>Emminerr World Pvt Ltd</li>
              <li>Tral, Pulwama 192123, J&amp;K, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SpeedyKart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
