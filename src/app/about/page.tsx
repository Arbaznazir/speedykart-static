import type { Metadata } from "next";
import {
  Target,
  Eye,
  Lightbulb,
  Utensils,
  ShoppingBasket,
  Radio,
  CreditCard,
  Smartphone,
  Users,
  Bike,
  Store,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About — SpeedyKart",
  description:
    "Learn about SpeedyKart, a hyperlocal delivery platform simplifying access to food, groceries, and essentials across Kashmir.",
};

export default function AboutPage() {
  return (
    <>
      {/* ── Page Header ── */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            About <span className="text-primary">SpeedyKart</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            SpeedyKart is a hyperlocal delivery platform designed to simplify
            how people access food, groceries, and daily essentials across
            Kashmir. We connect customers with nearby restaurants and stores,
            ensuring fast, reliable, and transparent delivery.
          </p>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Our Mission
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To build a dependable delivery ecosystem that brings convenience,
              speed, and trust to every household.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Our Vision
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We aim to expand across all regions of Kashmir and beyond, becoming
              a leading platform for hyperlocal commerce while empowering local
              businesses and delivery partners.
            </p>
          </div>
        </div>
      </section>

      {/* ── Problem We Solve ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-7 w-7 text-accent" />
            <h2 className="text-2xl font-bold text-gray-900">
              Problem We Solve
            </h2>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Access to fast and reliable delivery services in many regions remains
            inconsistent. SpeedyKart addresses this by:
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Connecting users to verified local vendors",
              "Providing real-time delivery tracking",
              "Offering flexible payment options",
              "Ensuring consistent delivery experience",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── What We Offer ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            What We Offer
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Utensils, label: "Restaurant food delivery" },
              { icon: ShoppingBasket, label: "Grocery and essentials delivery" },
              { icon: Radio, label: "Real-time tracking system" },
              { icon: CreditCard, label: "Multiple payment options (COD & online)" },
              {
                icon: Smartphone,
                label:
                  "Dedicated apps for customers, delivery partners, and merchants",
              },
            ].map((o) => (
              <div
                key={o.label}
                className="flex items-start gap-4 rounded-xl border border-gray-100 p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <o.icon className="h-5 w-5" />
                </div>
                <span className="text-sm leading-relaxed text-gray-700">
                  {o.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platform Ecosystem ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            Platform Ecosystem
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            SpeedyKart operates through a complete ecosystem:
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Customer App",
                desc: "Browse, order, and track.",
                color: "bg-green-500",
              },
              {
                icon: Bike,
                title: "Delivery App",
                desc: "Optimized routing and delivery tracking.",
                color: "bg-orange-500",
              },
              {
                icon: Store,
                title: "Merchant App",
                desc: "Order management and product control.",
                color: "bg-blue-500",
              },
            ].map((e) => (
              <div
                key={e.title}
                className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm"
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${e.color} text-white shadow-md`}
                >
                  <e.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Growth & Expansion ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <TrendingUp className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Growth &amp; Expansion
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We are actively expanding our services to multiple locations across
            Kashmir, continuously onboarding new merchants and improving delivery
            efficiency.
          </p>
        </div>
      </section>

      {/* ── Closing Statement ── */}
      <section className="bg-gradient-to-r from-primary to-emerald-600 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xl font-semibold leading-relaxed sm:text-2xl">
            SpeedyKart is committed to delivering not just orders — but
            reliability, speed, and trust.
          </p>
        </div>
      </section>
    </>
  );
}
