
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const helpSections = [
  {
    title: "Getting Started",
    faqs: [
      {
        question: "What is NintPay?",
        answer:
          "NintPay is a financial technology platform designed to make everyday financial services more accessible and convenient. Depending on availability, you can use NintPay to access digital payment features, purchase airtime and data, pay utility bills, and explore eligible financial products.",
      },
      {
        question: "How do I create a NintPay account?",
        answer: (
          <>
            <p>To create an account:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              <li>Visit the NintPay website or open the application.</li>
              <li>Select Sign Up.</li>
              <li>Enter your required personal information.</li>
              <li>Provide a valid email address and phone number.</li>
              <li>Create your login password.</li>
              <li>Complete the required email or phone verification.</li>
              <li>Complete any additional identity verification requested.</li>
            </ol>
            <p className="mt-3">
              Once registration is complete, you can access the services
              available to your account.
            </p>
          </>
        ),
      },
      {
        question: "Who can use NintPay?",
        answer:
          "NintPay is generally available to individuals who meet the applicable eligibility and verification requirements. Certain services may have additional requirements depending on the financial product, payment provider, or applicable regulations.",
      },
      {
        question: "Is NintPay available outside Nigeria?",
        answer:
          "Our initial services are designed primarily for Nigerian users. We may expand availability to other countries as our services and partnerships develop.",
      },
    ],
  },
  {
    title: "Account and Security",
    faqs: [
      {
        question: "I cannot log into my account. What should I do?",
        answer: (
          <>
            <p>If you cannot log in:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Check that your email address or phone number is correct.</li>
              <li>Confirm that your internet connection is working.</li>
              <li>Ensure that you are using the correct password.</li>
              <li>Use the Forgot Password option if necessary.</li>
              <li>Contact support if the problem continues.</li>
            </ul>
          </>
        ),
      },
      {
        question: "How do I reset my password?",
        answer:
          "Select Forgot Password on the login page and follow the instructions sent to your registered contact information. For security reasons, you may be required to complete additional verification.",
      },
      {
        question: "What should I do if I forget my transaction PIN?",
        answer:
          "Use the available PIN-reset process in your account. You may be asked to verify your identity before creating a new PIN.",
      },
      {
        question: "How can I keep my account secure?",
        answer: (
          <>
            <p>We recommend that you:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Use a strong and unique password.</li>
              <li>Keep your transaction PIN confidential.</li>
              <li>Never share your OTP with anyone.</li>
              <li>Avoid logging into your account on untrusted devices.</li>
              <li>Report suspicious activity immediately.</li>
              <li>Always use the official NintPay website or application.</li>
            </ul>
            <p className="mt-3">
              NintPay will never ask you to disclose your password,
              transaction PIN, or OTP through an unsolicited message.
            </p>
          </>
        ),
      },
      {
        question:
          "What should I do if someone accesses my account without permission?",
        answer:
          "Contact NintPay support immediately. Where available, secure your account by changing your password and following the recommended security steps. Provide details of the suspicious activity so that our team can investigate.",
      },
    ],
  },
  {
    title: "Wallet and Funding",
    faqs: [
      {
        question: "What is a NintPay wallet?",
        answer:
          "A NintPay wallet is an account interface that allows eligible users to access supported payment and money-management services. Its functionality and the underlying arrangement for holding customer funds depend on the financial institution or authorised provider responsible for the relevant service.",
      },
      {
        question: "How do I fund my wallet?",
        answer: (
          <>
            <p>Where wallet funding is available:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              <li>Log into your NintPay account.</li>
              <li>Navigate to your Wallet or Add Money section.</li>
              <li>Select an available funding method.</li>
              <li>Follow the displayed payment instructions.</li>
              <li>Complete the payment through the supported channel.</li>
              <li>Check your wallet transaction history for confirmation.</li>
            </ol>
          </>
        ),
      },
      {
        question: "How long does it take for a deposit to reflect?",
        answer:
          "Many deposits are reflected shortly after successful confirmation. However, processing times may vary depending on the bank, payment provider, network conditions, and required verification checks. If your payment has been debited but has not reflected, contact support with your transaction reference.",
      },
      {
        question:
          "What should I do if my deposit is successful but my wallet is not credited?",
        answer: (
          <>
            <p>Please do not immediately repeat the transaction. Instead:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              <li>Confirm that your payment was successfully completed.</li>
              <li>Obtain the payment reference.</li>
              <li>Check your NintPay transaction history.</li>
              <li>Contact support with the transaction details.</li>
            </ol>
            <p className="mt-3">
              Our team will investigate and coordinate with the relevant
              payment provider where necessary.
            </p>
          </>
        ),
      },
      {
        question: "Can I withdraw money from my wallet?",
        answer:
          "Withdrawal functionality depends on the services enabled for your account. Where available, follow the withdrawal instructions displayed in your application. Applicable limits, verification requirements, and charges will be disclosed before confirmation.",
      },
    ],
  },
  {
    title: "Transfers",
    faqs: [
      {
        question: "How do I transfer money?",
        answer: (
          <>
            <p>Where transfers are available:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              <li>Open your NintPay account.</li>
              <li>Select Transfer.</li>
              <li>Enter the recipient&apos;s account information.</li>
              <li>Enter the amount.</li>
              <li>Review the recipient details and applicable charges.</li>
              <li>
                Confirm the transaction using your required authentication
                method.
              </li>
            </ol>
            <p className="mt-3">
              Always verify the recipient&apos;s information before confirming.
            </p>
          </>
        ),
      },
      {
        question: "My transfer is pending. What does this mean?",
        answer:
          "A pending transaction means that the payment has not yet reached a final confirmed status in our system. This may happen because of bank processing delays, network interruptions, or payment-provider verification. Check your transaction history before attempting another transfer.",
      },
      {
        question: "Can I reverse a completed transfer?",
        answer:
          "Completed transfers may not always be reversible. If you sent money to the wrong account or suspect an unauthorised transfer, contact support immediately. We will help investigate the transaction and coordinate with the relevant financial institution where appropriate.",
      },
    ],
  },
  {
    title: "Airtime and Data",
    faqs: [
      {
        question: "Which networks can I purchase airtime and data for?",
        answer: (
          <>
            <p>
              NintPay intends to support major Nigerian telecommunications
              networks, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>MTN</li>
              <li>Airtel</li>
              <li>Glo</li>
              <li>9mobile</li>
            </ul>
            <p className="mt-3">
              Actual availability depends on the networks and packages
              supported at the time of purchase.
            </p>
          </>
        ),
      },
      {
        question: "How do I buy airtime?",
        answer: (
          <ol className="list-decimal space-y-2 pl-6">
            <li>Log into your account.</li>
            <li>Select Airtime.</li>
            <li>Choose the telecommunications network.</li>
            <li>Enter the recipient&apos;s phone number.</li>
            <li>Enter the amount.</li>
            <li>Review the details.</li>
            <li>Confirm the transaction.</li>
          </ol>
        ),
      },
      {
        question: "How do I purchase mobile data?",
        answer: (
          <ol className="list-decimal space-y-2 pl-6">
            <li>Open the Data section.</li>
            <li>Select the telecommunications network.</li>
            <li>Enter the recipient&apos;s phone number.</li>
            <li>Choose your preferred data plan.</li>
            <li>Review the amount and recipient details.</li>
            <li>Confirm your purchase.</li>
          </ol>
        ),
      },
      {
        question:
          "I was debited, but my airtime or data was not delivered. What should I do?",
        answer:
          "Check your transaction status first. If the transaction is successful but the service was not delivered, contact support with your transaction reference and recipient details. We will investigate the issue with the relevant service provider.",
      },
      {
        question: "Can I reverse an airtime or data purchase?",
        answer:
          "Airtime and data purchases that have already been successfully delivered may not be reversible. If the transaction failed or the service was not delivered, contact support for investigation.",
      },
    ],
  },
  {
    title: "Electricity and Cable TV Payments",
    faqs: [
      {
        question: "Can I pay electricity bills through NintPay?",
        answer:
          "Where the service is available, you can pay supported electricity bills through the application.",
      },
      {
        question: "How do I purchase an electricity token?",
        answer: (
          <ol className="list-decimal space-y-2 pl-6">
            <li>Navigate to Electricity.</li>
            <li>Select your electricity distribution company.</li>
            <li>Enter your meter number.</li>
            <li>Select the meter type, where applicable.</li>
            <li>Enter the payment amount.</li>
            <li>Review the details.</li>
            <li>Confirm payment.</li>
          </ol>
        ),
      },
      {
        question:
          "What should I do if I paid but did not receive my electricity token?",
        answer:
          "Check your transaction history and confirm the payment status. If the payment was successful but no token was received, contact support with your transaction reference and meter number.",
      },
      {
        question: "Can I pay cable television subscriptions?",
        answer:
          "Where supported, select Cable TV, choose your provider and subscription package, enter your smartcard or account number, and confirm the payment.",
      },
      {
        question:
          "What happens if I enter the wrong meter or smartcard number?",
        answer:
          "Always verify the account details before confirming. If an incorrect payment has been processed, contact support immediately. Recovery may depend on the relevant service provider and whether the payment can be reversed.",
      },
    ],
  },
  {
    title: "Non-Interest Financing",
    faqs: [
      {
        question: "What is non-interest financing?",
        answer:
          "Non-interest financing refers to financing arrangements structured without conventional interest charges. Depending on the product, arrangements may include Qard Hasan, Murabaha, or other appropriately structured financing agreements. The applicable financing agreement will explain the actual structure, costs, and repayment obligations.",
      },
      {
        question: "Does having a NintPay account guarantee financing?",
        answer:
          "No. Financing approval depends on eligibility requirements, affordability assessments, verification, available funding, and the terms of the relevant financing provider.",
      },
      {
        question: "How do I apply for financing?",
        answer: (
          <>
            <p>Where financing is available:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              <li>Open the financing section.</li>
              <li>Review the available financing products.</li>
              <li>Select an eligible product.</li>
              <li>Complete the application.</li>
              <li>Provide the required information.</li>
              <li>Review the financing terms.</li>
              <li>
                Accept the applicable agreement if you decide to proceed.
              </li>
            </ol>
          </>
        ),
      },
      {
        question: "Does NintPay charge interest?",
        answer:
          "NintPay aims to support financing products structured around non-interest arrangements. However, individual products may involve disclosed fees, purchase prices, or permissible profit arrangements, depending on their contractual structure. Please review the relevant agreement before accepting financing.",
      },
      {
        question: "What happens if I miss a repayment?",
        answer:
          "If you miss a scheduled repayment, you should contact the financing provider or the designated NintPay support channel as soon as possible. The applicable financing agreement will explain repayment obligations and the available resolution process.",
      },
      {
        question: "Can I repay my financing early?",
        answer:
          "Early repayment depends on the relevant financing agreement. Please contact the financing provider or support team for applicable settlement information.",
      },
    ],
  },
  {
    title: "Savings",
    faqs: [
      {
        question: "Can I save money with NintPay?",
        answer:
          "Where savings products are available through our financial partners, eligible users may access supported savings arrangements.",
      },
      {
        question: "Are savings returns guaranteed?",
        answer:
          "You should not assume that returns or profits are guaranteed. The applicable savings agreement will explain the product structure, risks, withdrawal conditions, and treatment of returns.",
      },
      {
        question: "Can I withdraw my savings at any time?",
        answer:
          "Withdrawal conditions depend on the particular savings product. Some products may have lock periods or other restrictions, which will be disclosed before you commit funds.",
      },
    ],
  },
  {
    title: "Transaction Charges",
    faqs: [
      {
        question: "Does NintPay charge transaction fees?",
        answer:
          "Some services may attract transaction fees, provider charges, or other applicable costs. The relevant charges will be displayed before you confirm the transaction, where required.",
      },
      {
        question: "Where can I see my transaction charges?",
        answer:
          "You can review applicable charges on the transaction confirmation screen and in the relevant fees and charges schedule.",
      },
      {
        question: "Can transaction fees change?",
        answer:
          "Fees may change due to operational or provider-related adjustments, subject to applicable legal requirements. Material changes will be communicated appropriately.",
      },
    ],
  },
  {
    title: "Privacy and Account Closure",
    faqs: [
      {
        question: "How does NintPay protect my personal information?",
        answer:
          "We implement appropriate technical and organisational safeguards to protect personal information. For more information, please review our Privacy Policy.",
      },
      {
        question: "Can I request deletion of my account?",
        answer:
          "Yes. You may request account closure through the available account settings or by contacting customer support. Some information may need to be retained to comply with financial, regulatory, tax, or legal obligations.",
      },
      {
        question: "How can I request access to my personal information?",
        answer:
          "Contact our Privacy Team at info@nintpay.com. We may request verification before processing your request.",
      },
    ],
  },
  {
    title: "Complaints and Customer Support",
    faqs: [
      {
        question: "How do I contact NintPay?",
        answer: (
          <>
            <p>You can contact us through:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Email:{" "}
                <a
                  href="mailto:info@nintpay.com"
                  className="text-emerald-700 hover:underline"
                >
                  info@nintpay.com
                </a>
              </li>
              <li>
                Website:{" "}
                <a
                  href="https://nintpay.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:underline"
                >
                  https://nintpay.com/
                </a>
              </li>
              <li>In-app support: info@nintpay.com</li>
            </ul>
          </>
        ),
      },
      {
        question: "How do I report a failed transaction?",
        answer:
          "Provide the transaction reference, date, amount, and a description of the issue. Never share your password, transaction PIN, or OTP.",
      },
      {
        question: "How long does it take to resolve complaints?",
        answer:
          "Resolution times depend on the nature of the complaint and whether a third-party provider is involved. We aim to acknowledge, investigate, and resolve complaints within applicable service and regulatory timelines.",
      },
      {
        question: "How do I report fraud?",
        answer:
          "Contact support immediately and identify the affected transaction or account activity. We will review the report and take appropriate action in accordance with applicable procedures.",
      },
    ],
  },
];

export default function HelpCenterPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="bg-slate-950 px-6 py-20 text-center text-white md:py-24">
          <div className="mx-auto max-w-4xl">
            <span className="inline-block rounded-full bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-400">
              NintPay Support
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              How Can We <span className="text-emerald-500">Help You?</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Welcome to the NintPay Help Center. Find answers to common
              questions, learn how to use our services, and get assistance
              with your account and transactions.
            </p>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
              Whether you need help getting started, making payments,
              managing your wallet, or understanding our financial products,
              we&apos;re here to help.
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-slate-600">
                Browse the topics below to find the information you need.
              </p>
            </div>

            <div className="space-y-8">
              {helpSections.map((section, index) => (
                <section
                  key={section.title}
                  id={`help-section-${index + 1}`}
                  className="scroll-mt-24"
                >
                  <h3 className="mb-4 border-b border-slate-200 pb-3 text-xl font-bold text-slate-900 md:text-2xl">
                    {section.title}
                  </h3>

                  <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                    {section.faqs.map((faq) => (
                      <details key={faq.question} className="group px-5 py-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800 marker:hidden">
                          <span>{faq.question}</span>
                          <span className="shrink-0 text-xl text-emerald-600 transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>

                        <div className="mt-4 text-sm leading-7 text-slate-600">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-5xl rounded-2xl bg-emerald-600 px-8 py-14 text-center text-white">
            <h2 className="text-2xl font-bold md:text-3xl">
              Still Have Questions?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-50">
              We are happy to help. If you cannot find the answer you need,
              reach out to our support team.
            </p>

            <p className="mt-5 text-emerald-50">
              Email: info@nintpay.com
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center rounded-lg bg-white px-7 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Contact Us
            </Link>

            <p className="mt-6 text-sm text-emerald-100">
              NintPay – We&apos;re Here to Help.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
