
"use client";

import { FormEvent, useState } from "react";
import axios from "axios";

interface ContactFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  category: string;
  transactionReference: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  phoneNumber: "",
  category: "",
  transactionReference: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    try {
      const response = await axios.post("/api/contact", formData);

      setStatus({
        type: "success",
        message:
          response.data?.message ||
          "Your enquiry has been submitted successfully.",
      });

      setFormData(initialFormData);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          axios.isAxiosError(error)
            ? error.response?.data?.message ||
              "Unable to submit your enquiry. Please try again."
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="fullName"
          className="text-sm font-medium text-slate-700"
        >
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
          maxLength={100}
          required
          className={inputClass}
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
          name="email"
          type="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleChange}
          maxLength={254}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="phoneNumber"
          className="text-sm font-medium text-slate-700"
        >
          Phone Number (Optional)
        </label>
        <input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          placeholder="Enter your phone number"
          value={formData.phoneNumber}
          onChange={handleChange}
          maxLength={30}
          className={inputClass}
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
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="" disabled>
            Select an enquiry category
          </option>
          <option value="Account and Registration">
            Account and Registration
          </option>
          <option value="Payments and Transactions">
            Payments and Transactions
          </option>
          <option value="Financing and Savings">
            Financing and Savings
          </option>
          <option value="Security and Fraud Reports">
            Security and Fraud Reports
          </option>
          <option value="Business and Partnerships">
            Business and Partnerships
          </option>
          <option value="General Enquiry">General Enquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="transactionReference"
          className="text-sm font-medium text-slate-700"
        >
          Transaction Reference (If Applicable)
        </label>
        <input
          id="transactionReference"
          name="transactionReference"
          type="text"
          placeholder="Enter transaction reference"
          value={formData.transactionReference}
          onChange={handleChange}
          maxLength={100}
          className={inputClass}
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
          name="subject"
          type="text"
          placeholder="Enter message subject"
          value={formData.subject}
          onChange={handleChange}
          maxLength={150}
          required
          className={inputClass}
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
          name="message"
          rows={5}
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          maxLength={5000}
          required
          className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 text-sm ${
            status.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.message}
        </div>
      )}

      <p className="text-xs leading-5 text-slate-500">
        Never include your password, transaction PIN, OTP, or complete payment
        card details in your message.
      </p>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
