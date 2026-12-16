
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const supportCategories = [
  {
    title: "Account and Registration",
    description:
      "Need help with signing up, email verification, logging in, or your wallet? Our team can assist you with account-related questions.",
  },
  {
    title: "Payments and Transactions",
    description:
      "Get assistance with deposits, withdrawals, transfers, airtime, data, and electricity payments. Include your transaction reference and a brief explanation of the issue.",
  },
  {
    title: "Financing and Savings",
    description:
      "Contact us with questions about eligibility, repayment arrangements, or available savings products. We can direct your enquiry to the relevant team or partner.",
  },
  {
    title: "Security and Fraud Reports",
    description:
      "If you notice suspicious activity, believe your account has been compromised, or identify an unauthorised transaction, contact us immediately.",
  },
  {
    title: "Business and Partnership Enquiries",
    description:
      "Interested in working with NintPay? Contact our team to discuss business opportunities and potential partnerships.",
  },
];

const contactDetails = [
  {
    title: "Customer Support",
    description: "For account assistance, transactions, and general support.",
    email: "info@nintpay.com",
  },
  {
    title: "Business Partnerships",
    description: "For business opportunities and partnership enquiries.",
    email: "info@nintpay.com",
  },
  {
    title: "Privacy Enquiries",
    description: "For questions concerning privacy and personal information.",
    email: "info@nintpay.com",
  },
  {
    title: "General Enquiries",
    description: "For other questions about NintPay and its services.",
    email: "info@nintpay.com",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-slate-950 px-6 py-24 text-center text-white">
          <div className="mx-auto max-w-4xl">
            <span className="inline-block rounded-full bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-400">
              Get in Touch
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              We&apos;re Here to{" "}
              <span className="text-emerald-500">Help</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We believe financial services should be simple, transparent, and
              convenient. Whether you need assistance or want to explore a
              partnership, our team is here to help.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            {/* How Can We Help */}
            <div>
              <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                How Can We Help?
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-slate-600">
                Choose the area that best describes your enquiry so we can
                direct you to the appropriate support.
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {supportCategories.map((category) => (
                  <div
                    key={category.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7"
                  >
                    <h3 className="text-lg font-semibold text-emerald-600">
                      {category.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {category.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-16 grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                  Contact Information
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                  You can reach the NintPay team through the following
                  channels. We aim to provide timely and helpful responses to
                  your enquiries.
                </p>

                <div className="mt-8 space-y-5">
                  {contactDetails.map((detail) => (
                    <div
                      key={detail.title}
                      className="rounded-2xl border border-slate-200 bg-white p-6"
                    >
                      <h3 className="font-semibold text-emerald-600">
                        {detail.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {detail.description}
                      </p>

                      <a
                        href={`mailto:${detail.email}`}
                        className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline"
                      >
                        {detail.email}
                      </a>
                    </div>
                  ))}
                </div>

                {/* Additional Information */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-semibold text-emerald-600">
                    Business Address
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    Ilorin, Kwara State
                  </p>

                  <h3 className="mt-6 font-semibold text-emerald-600">
                    Support Hours
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    Monday – Saturday
                    <br />
                    9:00 AM – 5:00 PM
                  </p>

                  <h3 className="mt-6 font-semibold text-emerald-600">
                    Website
                  </h3>

                  <a
                    href="https://nintpay.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-emerald-600 hover:underline"
                  >
                    https://nintpay.com/
                  </a>
                </div>
              </div>

              {/* Contact Form Interface */}
              <div>
                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
                  <h2 className="text-2xl font-bold text-emerald-600">
                    Send Us a Message
                  </h2>

                  <p className="mt-3 leading-7 text-slate-600">
                    Use the fields below to prepare your enquiry. The online
                    form submission feature is not yet connected.
                  </p>

                  <div className="mt-8 space-y-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="text-sm font-medium text-slate-700"
                      >
                        Full Name
                      </label>

                      <input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-slate-700"
                      >
                        Email Address
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-slate-700"
                      >
                        Phone Number (Optional)
                      </label>

                      <input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="text-sm font-medium text-slate-700"
                      >
                        Enquiry Category
                      </label>

                      <select
                        id="category"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-500 disabled:cursor-not-allowed"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select an enquiry category
                        </option>
                        <option>Account and Registration</option>
                        <option>Payments and Transactions</option>
                        <option>Financing and Savings</option>
                        <option>Security and Fraud Reports</option>
                        <option>Business and Partnerships</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="reference"
                        className="text-sm font-medium text-slate-700"
                      >
                        Transaction Reference (If Applicable)
                      </label>

                      <input
                        id="reference"
                        type="text"
                        placeholder="Enter transaction reference"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-slate-700"
                      >
                        Subject
                      </label>

                      <input
                        id="subject"
                        type="text"
                        placeholder="Enter message subject"
                        disabled
                        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-slate-700"
                      >
                        Message
                      </label>

                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Write your message here..."
                        disabled
                        className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 disabled:cursor-not-allowed"
                      />
                    </div>

                    <p className="text-xs leading-5 text-slate-500">
                      Online message submission will be available once the
                      contact form is connected to the appropriate service.
                    </p>

                    <a
                      href="mailto:info@nintpay.com"
                      className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
                    >
                      Contact Us by Email
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Complaints and Disputes */}
            <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-emerald-600 md:text-3xl">
                Complaints and Transaction Disputes
              </h2>

              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                <p>
                  If you have a complaint or need to report a transaction
                  dispute, contact our support team with the relevant
                  information to help us investigate.
                </p>

                <p>
                  Where applicable, include your transaction reference, date,
                  amount, payment channel, and a clear explanation of the
                  issue.
                </p>

                <p>
                  We will review complaints within applicable service and
                  regulatory timelines. Some investigations may require
                  coordination with relevant payment or service providers.
                </p>
              </div>

              <a
                href="mailto:info@nintpay.com"
                className="mt-6 inline-flex font-semibold text-emerald-600 hover:underline"
              >
                Email Customer Support
              </a>
            </div>

            {/* Security Reminder */}
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h3 className="font-semibold text-emerald-700">
                Important Security Reminder
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-700">
                Never share your password, transaction PIN, one-time password
                (OTP), or complete payment card details when contacting
                support.
              </p>
            </div>

            {/* Closing CTA */}
            <div className="mt-12 rounded-3xl bg-emerald-600 px-8 py-12 text-center text-white">
              <h2 className="text-2xl font-bold md:text-3xl">
                We&apos;re Here for You
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-50">
                We are committed to treating every enquiry with
                professionalism, respect, and confidentiality. Thank you for
                choosing NintPay.
              </p>

              <a
                href="mailto:info@nintpay.com"
                className="mt-8 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Get in Touch
              </a>

              <p className="mt-8 text-sm font-medium text-emerald-100">
                NintPay – Making Everyday Finance Simpler.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
