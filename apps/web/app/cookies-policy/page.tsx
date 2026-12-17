
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CookiesPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-slate-950 px-6 py-24 text-center text-white">
          <div className="mx-auto max-w-4xl">
            <span className="inline-block rounded-full bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-400">
              Privacy & Transparency
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              Cookies <span className="text-emerald-500">Policy</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Learn how NintPay uses cookies and similar technologies to
              support your experience across our website, application, and
              digital services.
            </p>
          </div>
        </section>

        {/* Policy Content */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl space-y-8">
            {/* Introduction */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
              <div className="mb-6 flex flex-wrap gap-6 text-sm text-slate-500">
                <p>
                  <span className="font-semibold text-slate-700">
                    Effective Date:
                  </span>{" "}
                  16 December 2026
                </p>

                <p>
                  <span className="font-semibold text-slate-700">
                    Last Updated:
                  </span>{" "}
                  16 December 2026
                </p>
              </div>

              <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                Introduction
              </h2>

              <div className="mt-6 space-y-5 leading-8 text-slate-600">
                <p>
                  This Cookies Policy explains how NintPay uses cookies and
                  similar technologies when you access our website,
                  application, and other digital services.
                </p>

                <p>
                  These technologies help support essential functionality,
                  security, service usage, and browsing experiences. This
                  policy should be read together with our Privacy Policy and
                  Terms and Conditions.
                </p>
              </div>
            </div>

            {/* What Are Cookies */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                What Are Cookies?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Cookies are small text files stored on your device when you
                visit a website. They help websites remember information about
                your visit and support certain features and functions.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                We may also use similar technologies, including local storage,
                session storage, pixels, web beacons, and software development
                kit (SDK) identifiers. For simplicity, this policy refers to
                these technologies collectively as cookies.
              </p>
            </div>

            {/* Why We Use Cookies */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Why We Use Cookies
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Cookies and similar technologies may be used for the following
                purposes:
              </p>

              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    1. Strictly Necessary Cookies
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    These cookies support essential website and platform
                    functions, including secure sessions, authentication,
                    security, network stability, accessibility, and abuse
                    prevention. Where permitted by applicable law, these
                    cookies may operate without optional consent because they
                    are necessary to provide the requested services.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    2. Functional Cookies
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    These cookies help remember your preferences, such as
                    language choices and interface settings, to provide a more
                    convenient experience. We obtain consent where required by
                    applicable law.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    3. Analytics Cookies
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    These cookies help us understand how visitors interact
                    with our platform. They may collect information about
                    pages visited, features used, time spent, navigation,
                    performance, and errors. We use them only where the
                    required consent or other lawful basis has been obtained.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    4. Marketing Cookies
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    These cookies may be used to support advertising,
                    campaign measurement, and marketing activities, including
                    through third-party service providers. Where consent is
                    required, these cookies will not be activated without
                    your permission.
                  </p>
                </div>
              </div>
            </div>

            {/* First and Third Party Cookies */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                First-Party and Third-Party Cookies
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  First-party cookies are set directly by NintPay when you use
                  our website or digital services.
                </p>

                <p>
                  Third-party cookies may be set by external service providers
                  whose tools or services are integrated into our platform.
                  These providers may process information according to their
                  own privacy policies.
                </p>

                <p>
                  Where required, information about relevant third-party
                  providers and their cookies will be made available through
                  our cookie settings or other appropriate disclosures.
                </p>
              </div>
            </div>

            {/* Cookie Duration */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                How Long Do Cookies Last?
              </h2>

              <div className="mt-5 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    Session Cookies
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    These cookies are temporary and are generally removed
                    when you close your browser.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-600">
                    Persistent Cookies
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    These cookies remain on your device for a specified
                    period or until you delete them. They may help remember
                    preferences or recognise returning visitors.
                  </p>
                </div>
              </div>
            </div>

            {/* Managing Preferences */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Managing Your Cookie Preferences
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  Where a cookie preference tool is provided, you may be able
                  to accept, reject, or customise non-essential cookies
                  through the available Cookie Settings options.
                </p>

                <p>
                  You may also withdraw your consent at any time through the
                  available preference controls. Where technically applicable,
                  withdrawing consent will stop future use of optional cookies
                  covered by that consent. It does not automatically erase
                  information already collected.
                </p>

                <p>
                  You can also manage or delete cookies through your browser
                  settings. Most browsers allow you to block cookies, remove
                  existing cookies, or receive notifications before cookies
                  are stored.
                </p>

                <p>
                  Please note that disabling certain cookies may affect how
                  some features of our website or services function. Browser
                  controls do not necessarily replace the preference controls
                  provided by NintPay.
                </p>
              </div>
            </div>

            {/* Personal Information */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Cookies and Personal Information
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  Information collected through cookies and similar
                  technologies is handled in accordance with applicable
                  data-protection laws and our Privacy Policy.
                </p>

                <p>
                  We do not use cookies to unlawfully access your private
                  financial information, passwords, or transaction
                  credentials.
                </p>

                <p>
                  Optional tracking technologies will be used in a manner
                  consistent with your choices and applicable legal
                  requirements.
                </p>
              </div>
            </div>

            {/* Policy Updates */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Changes to This Cookies Policy
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We may update this Cookies Policy from time to time to reflect
                changes in our practices, technologies, services, or legal
                requirements. Any updates will be published on this page,
                together with the revised Last Updated date.
              </p>
            </div>

            {/* Contact Information */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600">
                Contact Us
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                If you have questions or concerns about this Cookies Policy
                or how NintPay uses cookies and similar technologies, you can
                contact our Privacy Team through the following channels:
              </p>

              <div className="mt-8 space-y-4 text-slate-600">
                <p>
                  <span className="font-semibold text-slate-800">
                    Privacy Team:
                  </span>{" "}
                  <a
                    href="mailto:info@nintpay.com"
                    className="text-emerald-600 hover:underline"
                  >
                    info@nintpay.com
                  </a>
                </p>

                <p>
                  <span className="font-semibold text-slate-800">
                    Website:
                  </span>{" "}
                  <a
                    href="https://nintpay.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:underline"
                  >
                    https://nintpay.com/
                  </a>
                </p>

                <p>
                  <span className="font-semibold text-slate-800">
                    Business Address:
                  </span>{" "}
                  Ilorin, Kwara State
                </p>
              </div>
            </div>

            {/* Closing CTA */}
            <div className="rounded-3xl bg-emerald-600 px-8 py-12 text-center text-white">
              <h2 className="text-2xl font-bold md:text-3xl">
                Your Privacy Matters
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-50">
                We are committed to transparency and responsible handling of
                information as we continue improving your experience with
                NintPay.
              </p>

              <a
                href="mailto:info@nintpay.com"
                className="mt-8 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Contact Our Privacy Team
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
