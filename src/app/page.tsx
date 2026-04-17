import {
  Rocket,
  MapPin,
  CreditCard,
  ShoppingCart,
  Search,
  ClipboardList,
  Truck,
  Users,
  Bike,
  Store,
  Star,
  ArrowRight,
  Radio,
  Banknote,
  MapPinned,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center lg:py-32">
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Fast Delivery Across Kashmir&nbsp;—{" "}
            <span className="text-primary">Food&nbsp;&amp;&nbsp;Groceries</span>{" "}
            in Minutes
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Order from your favorite restaurants and stores. Real-time tracking,
            flexible payments, and reliable delivery — powered by SpeedyKart.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://play.google.com/store/apps/details?id=com.speedy.speedycustomer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-200 transition-all hover:bg-primary-dark hover:shadow-xl"
            >
              Order Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="https://apps.apple.com/in/app/the-speedykart/id6523429465"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-8 py-3.5 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Download App
            </Link>
          </div>

          {/* Trust signals */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-gray-600">
            <span className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-primary" /> Live Tracking
            </span>
            <span className="flex items-center gap-2">
              <Banknote className="h-4 w-4 text-primary" /> COD &amp; Online
              Payments
            </span>
            <span className="flex items-center gap-2">
              <MapPinned className="h-4 w-4 text-primary" /> Expanding Across
              Kashmir
            </span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose SpeedyKart
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Everything you need for a seamless ordering experience.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Rocket,
                title: "Fast Delivery",
                desc: "Get your orders delivered quickly from nearby restaurants and stores.",
              },
              {
                icon: MapPin,
                title: "Live Tracking",
                desc: "Track your delivery partner in real-time from pickup to doorstep.",
              },
              {
                icon: CreditCard,
                title: "Flexible Payments",
                desc: "Pay using Cash on Delivery or secure online payment options.",
              },
              {
                icon: ShoppingCart,
                title: "Multiple Categories",
                desc: "Order food, groceries, and essentials — all in one place.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Three simple steps from craving to doorstep.
          </p>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: Search,
                title: "Browse",
                desc: "Explore restaurants and stores available in your area.",
              },
              {
                step: "02",
                icon: ClipboardList,
                title: "Order",
                desc: "Choose your items, add to cart, and place your order easily.",
              },
              {
                step: "03",
                icon: Truck,
                title: "Track & Receive",
                desc: "Track your order live and receive it at your doorstep.",
              },
            ].map((s) => (
              <div key={s.step} className="relative text-center">
                <span className="text-6xl font-black text-primary/10">
                  {s.step}
                </span>
                <div className="mx-auto -mt-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-gray-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coverage ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Serving Across Kashmir
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            SpeedyKart is actively delivering across multiple regions in Kashmir
            and continuously expanding to new locations. Our goal is to make fast
            and reliable delivery accessible everywhere.
          </p>
          <div className="mx-auto mt-10 flex h-48 max-w-md items-center justify-center rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100">
            <MapPinned className="h-20 w-20 text-primary/40" />
          </div>
        </div>
      </section>

      {/* ── App Ecosystem ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Built for Everyone
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Customers",
                desc: "Easy ordering, tracking, and payments.",
                color: "bg-green-500",
              },
              {
                icon: Bike,
                title: "Delivery Partners",
                desc: "Efficient delivery management with live updates.",
                color: "bg-orange-500",
              },
              {
                icon: Store,
                title: "Merchants",
                desc: "Manage orders, inventory, and pricing seamlessly.",
                color: "bg-blue-500",
              },
            ].map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm"
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${a.color} text-white shadow-md`}
                >
                  <a.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our Users Say
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                quote:
                  "Fast delivery and smooth tracking. Very reliable service.",
                name: "Adil M.",
              },
              {
                quote:
                  "Finally a platform that delivers both food and groceries properly.",
                name: "Sana R.",
              },
              {
                quote:
                  "Payment options and delivery speed are excellent.",
                name: "Irfan K.",
              },
            ].map((t) => (
              <blockquote
                key={t.name}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-8"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-semibold text-gray-900">
                  — {t.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        id="download"
        className="bg-gradient-to-r from-primary to-emerald-600 py-20 text-center text-white"
      >
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Start Ordering with SpeedyKart Today
          </h2>
          <p className="mt-4 text-lg text-green-100">
            Download the app or place your first order now.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="https://play.google.com/store/apps/details?id=com.speedy.speedycustomer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-primary shadow-lg transition-all hover:bg-gray-100"
            >
              Google Play <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="https://apps.apple.com/in/app/the-speedykart/id6523429465"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-primary"
            >
              App Store
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
