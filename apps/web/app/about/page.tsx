
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const services = [
  {
    title: "Digital Payments",
    description:
      "We provide payment and money-management features through supported financial partners.",
  },
  {
    title: "Airtime and Data",
    description:
      "Users can purchase airtime and mobile data for supported networks.",
  },
  {
    title: "Utility Bill Payments",
    description:
      "We support payments for electricity, cable TV, and other available utility services.",
  },
  {
    title: "Non-Interest Financing",
    description:
      "We provide access to eligible financing opportunities structured around disclosed non-interest arrangements, subject to availability, eligibility, and relevant agreements.",
  },
  {
    title: "Savings Solutions",
    description:
      "We explore eligible savings products made available through supported partners.",
  },
  {
    title: "Financial Innovation",
    description:
      "We continue exploring technology-driven solutions that make everyday financial activities easier.",
  },
];

const values = [
  {
    title: "Transparency",
    description:
      "We believe users should understand the services they use, including applicable terms, charges, and obligations.",
  },
  {
    title: "Accessibility",
    description:
      "We aim to make useful financial services easier to access and use.",
  },
  {
    title: "Trust",
    description:
      "We work to build confidence through responsible practices, clear communication, and reliable service.",
  },
  {
    title: "Innovation",
    description:
      "We use technology to improve everyday financial experiences and explore better solutions.",
  },
  {
    title: "Responsibility",
    description:
      "We promote responsible financial practices and encourage informed decisions.",
  },
  {
    title: "Inclusiveness",
    description:
      "We believe financial solutions should consider the needs of different individuals and businesses.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-slate-950 px-6 py-24 text-center text-white">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-block rounded-full bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-400">
              About NintPay
            </span>

            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Making Everyday{" "}
              <span className="text-emerald-500">Finance Simpler</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We believe financial services should be accessible, convenient,
              transparent, and designed around everyday needs.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            {/* Introduction and Story */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
              <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                About Our Company
              </h2>

              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>
                  NintPay brings essential financial services together on one
                  platform, helping users access digital payments, utility
                  bill payments, airtime, data, and eligible non-interest
                  financial products.
                </p>

                <h3 className="pt-4 text-xl font-bold text-emerald-600">
                  Our Story
                </h3>

                <p>
                  Everyday financial activities can sometimes be complicated
                  and fragmented. We saw an opportunity to use technology to
                  make these activities simpler and more convenient.
                </p>

                <p>
                  NintPay is building a platform that brings useful services
                  closer to individuals and businesses, with a focus on
                  transparency, responsible financial practices, and a better
                  user experience.
                </p>
              </div>
            </div>

            {/* Mission and Vision */}
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-emerald-600">
                  Our Mission
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  To make everyday financial services more accessible and
                  convenient through technology, while promoting transparency,
                  responsible financial practices, and inclusive financial
                  solutions.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-emerald-600">
                  Our Vision
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  To become a trusted financial technology platform connecting
                  individuals and businesses to accessible, transparent, and
                  innovative financial solutions across Africa and beyond.
                </p>
              </div>
            </div>

            {/* What We Do */}
            <div className="mt-12">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                  What We Do
                </h2>

                <p className="mt-3 leading-7 text-slate-600">
                  NintPay brings together useful financial services to make
                  everyday transactions more convenient.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7"
                  >
                    <h3 className="text-lg font-bold text-emerald-600">
                      {service.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-500">
                The availability of individual services depends on operational
                capabilities, partner arrangements, and applicable regulatory
                requirements.
              </p>
            </div>

            {/* Core Values */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                Our Core Values
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Our values guide how we build our platform, serve users, and
                approach financial innovation.
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7"
                  >
                    <h3 className="text-lg font-bold text-emerald-600">
                      {value.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Non-Interest Finance */}
            <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Our Approach to Non-Interest Finance
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  We aim to support access to financial arrangements that do
                  not rely on conventional interest-based lending, where such
                  options are available through eligible providers.
                </p>

                <p>
                  We believe users should understand the financial products
                  they choose. This includes clear terms, pricing, repayment
                  obligations, and responsible financing practices.
                </p>

                <p>
                  Any product represented as Shariah-compliant should be
                  subject to appropriate Shariah review and approval.
                </p>
              </div>
            </div>

            {/* Security and Privacy */}
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Security and Privacy
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  Protecting user information is important to us. We apply
                  appropriate security measures to help safeguard personal
                  information and work with relevant service providers to
                  support the delivery of our services.
                </p>

                <p>
                  We remain committed to improving our systems, processes, and
                  security practices as our platform develops.
                </p>
              </div>
            </div>

            {/* Looking Ahead */}
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Looking Ahead
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We are working towards a future where accessing essential
                financial services is less complicated and more convenient.
                We remain committed to developing useful solutions, listening
                to our users, and continuously improving their experience on
                our platform.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-12 rounded-3xl bg-emerald-600 px-8 py-12 text-center text-white">
              <h2 className="text-2xl font-bold md:text-3xl">
                Want to Know More?
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-50">
                Thank you for being part of our journey. Get in touch with us
                to learn more about NintPay.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Contact Us
              </Link>

              <p className="mt-8 text-sm font-medium text-emerald-100">
                NintPay – Simplifying Finance, Building Trust.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
