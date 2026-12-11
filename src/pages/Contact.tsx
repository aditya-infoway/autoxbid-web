import { useState } from "react";
import { Send } from "lucide-react";
import ContactUs from "@/components/home/ContactUs";
import { PageCallout } from "@/components/common/InformationPage";
import { Post } from "../../ApiHelper";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <section className="bg-brand-950 text-white">
        <div className="container-page py-10 sm:py-16">
          <span
            aria-hidden="true"
            className="mb-4 block h-1 w-10 rounded-full bg-accent-500"
          />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-lg">
            Find the right place to ask about a vehicle, an auction, or a
            finance partnership.
          </p>
        </div>
      </section>
      <ContactUs title="Support details" />
      <section
        aria-labelledby="enquiry-title"
        className="container-page py-10 sm:py-14"
      >
        <div className="mx-auto max-w-2xl rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-8">
          <h2
            id="enquiry-title"
            className="text-2xl font-extrabold text-brand-950"
          >
            Send an enquiry
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            We usually reply within one working day.
          </p>
          <form
            className="mt-5 grid gap-4 sm:grid-cols-2"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              setSending(true);
              setError("");
              setSubmitted(false);
              try {
                await Post(
                  "website/contact/submit",
                  {
                    name: data.get("name"),
                    email: data.get("email"),
                    topic: data.get("topic"),
                    message: data.get("message"),
                  },
                  true,
                );
                setSubmitted(true);
                form.reset();
              } catch (err) {
                const message = (
                  err as { response?: { data?: { message?: string } } }
                ).response?.data?.message;
                setError(
                  message || "Couldn't send your enquiry. Please try again.",
                );
              } finally {
                setSending(false);
              }
            }}
          >
            <label className="info-field">
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label className="info-field">
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label className="info-field sm:col-span-2">
              Topic
              <select name="topic" required defaultValue="">
                <option value="" disabled>
                  Select a topic
                </option>
                <option>Vehicle listing</option>
                <option>Bidding or auction schedule</option>
                <option>Finance partnership</option>
                <option>Account access</option>
                <option>Other</option>
              </select>
            </label>
            <label className="info-field sm:col-span-2">
              Message
              <textarea name="message" required rows={5} />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send aria-hidden="true" className="size-4" />{" "}
                {sending ? "Sending…" : "Send enquiry"}
              </button>
            </div>
            {submitted && (
              <p
                role="status"
                className="rounded-lg bg-brand-50 p-3 text-sm text-brand-900 sm:col-span-2"
              >
                Thanks, your enquiry has been sent. We'll get back to you soon.
              </p>
            )}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2"
              >
                {error}
              </p>
            )}
          </form>
        </div>
      </section>
      <PageCallout
        title="Looking for a quick answer?"
        description="Find common questions about bidding, documents, and finance partner registration."
        to="/how-it-works#auction-faq"
        action="Read the FAQs"
      />
    </>
  );
}
