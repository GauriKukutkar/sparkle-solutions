
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

const courses = [
  "JEE Advanced",
  "JEE Mains",
  "MHT-CET",
  "NEET",
  "Crash Courses",
  "XI–XII Science",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });

  const [consent, setConsent] = useState(false);

  const updateField = (
    field: keyof typeof form,
    value: string,
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) {
      return;
    }

    const message = [
      "Hello Sparkle Solutions!",
      "",
      "I would like to enquire about admissions.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Course: ${form.course}`,
      `Message: ${form.message || "Please share course and admission details."}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/918806140001?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#FFF9EF] text-[#181818]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171717] px-6 py-20 text-white md:px-10 md:py-28 lg:px-16">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#E32620]/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#FFDA36]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
            We're here to help · Since 2007
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Let's talk about
            <span className="block text-[#FFDA36]">
              your preparation.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Have questions about our courses or admissions? Get in touch with
            Sparkle Solutions and take the next step towards your academic
            goals.
          </p>

          <a
            href="#enquiry-form"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#E32620] px-6 py-4 font-bold text-white transition hover:bg-[#C91D18]"
          >
            Send an Enquiry <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Contact information */}
      <section className="px-6 py-14 md:px-10 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <a
            href="tel:+918806140001"
            className="group rounded-2xl border border-[#E9E0D2] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE8E5] text-[#E32620]">
              <Phone size={22} />
            </div>
            <h2 className="mt-5 text-lg font-bold">Call Us</h2>
            <p className="mt-2 text-sm text-[#625D56]">
              Speak with our team
            </p>
            <p className="mt-4 font-bold transition group-hover:text-[#E32620]">
              8806140001
            </p>
          </a>

          <a
            href="https://wa.me/918806140001"
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-[#E9E0D2] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0D1] text-[#181818]">
              <MessageCircle size={22} />
            </div>
            <h2 className="mt-5 text-lg font-bold">WhatsApp</h2>
            <p className="mt-2 text-sm text-[#625D56]">
              Send us your enquiry
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-bold transition group-hover:text-[#E32620]">
              Chat With Us <ArrowRight size={16} />
            </p>
          </a>

          <div className="rounded-2xl border border-[#E9E0D2] bg-white p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE8E5] text-[#E32620]">
              <MapPin size={22} />
            </div>
            <h2 className="mt-5 text-lg font-bold">Visit Our Institute</h2>
            <p className="mt-3 text-sm leading-7 text-[#625D56]">
              9, Yashoda Nagar,
              <br />
              Near Renuka Mata Mandir,
              <br />
              Hingna Road, Nagpur
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section
        id="enquiry-form"
        className="bg-[#F4EBDD] px-6 py-16 md:px-10 md:py-24 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E32620]">
              Get in touch
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
              Tell us what
              <br />
              you're preparing for.
            </h2>

            <p className="mt-5 leading-8 text-[#625D56]">
              Share your details and the course you're interested in. Your
              enquiry will open in WhatsApp so you can review and send it
              directly to our team.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Phone size={19} className="text-[#E32620]" />
                </div>
                <div>
                  <p className="font-bold">Call the institute</p>
                  <a
                    href="tel:+918806140001"
                    className="mt-1 block text-sm text-[#625D56] hover:text-[#E32620]"
                  >
                    8806140001
                  </a>
                  <a
                    href="tel:+917875140003"
                    className="mt-1 block text-sm text-[#625D56] hover:text-[#E32620]"
                  >
                    7875140003
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                  <MapPin size={19} className="text-[#E32620]" />
                </div>
                <div>
                  <p className="font-bold">Institute location</p>
                  <p className="mt-1 text-sm leading-6 text-[#625D56]">
                    Yashoda Nagar, Hingna Road,
                    <br />
                    Nagpur, Maharashtra
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex gap-3 rounded-xl border border-[#E6D9C5] bg-white p-5">
              <CheckCircle2
                size={21}
                className="mt-0.5 shrink-0 text-[#E32620]"
              />
              <p className="text-sm leading-6 text-[#625D56]">
                Our programmes include JEE Advanced, JEE Mains, MHT-CET, NEET,
                and crash courses.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E0D2] bg-white p-6 shadow-sm md:p-9 lg:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold">Admission Enquiry</h3>
              <p className="mt-2 text-sm leading-6 text-[#625D56]">
                Fill in the details below to continue to WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="student-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Student Name <span className="text-[#E32620]">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-[#E6DED2] bg-[#FFFDF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A59B8F] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="student-phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone Number <span className="text-[#E32620]">*</span>
                </label>
                <input
                  id="student-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+\-\s()]{10,16}"
                  required
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full rounded-lg border border-[#E6DED2] bg-[#FFFDF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A59B8F] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="mb-2 block text-sm font-semibold"
                >
                  Course Interested In{" "}
                  <span className="text-[#E32620]">*</span>
                </label>
                <select
                  id="course"
                  required
                  value={form.course}
                  onChange={(event) => updateField("course", event.target.value)}
                  className="w-full rounded-lg border border-[#E6DED2] bg-[#FFFDF9] px-4 py-3.5 text-sm outline-none transition focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                >
                  <option value="" disabled>
                    Select a course
                  </option>
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Message <span className="text-xs font-normal text-[#81796F]">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  maxLength={1000}
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="Tell us what you'd like to know..."
                  className="w-full resize-y rounded-lg border border-[#E6DED2] bg-[#FFFDF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A59B8F] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                />
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-[#625D56]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[#E32620]"
                />
                <span>
                  I agree to share these details with Sparkle Solutions to
                  respond to my enquiry.
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#E32620] px-6 py-4 font-bold text-white transition hover:bg-[#C91D18]"
              >
                Continue to WhatsApp <Send size={17} />
              </button>

              <p className="text-center text-xs leading-5 text-[#81796F]">
                WhatsApp will open with your message prepared. You must send it
                there to submit your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16 text-center md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E32620]">
            Sparkle Solutions
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Your preparation journey starts with a conversation.
          </h2>
          <p className="mt-4 leading-7 text-[#625D56]">
            Explore our programmes and find the right next step for your
            academic goals.
          </p>
          <Link
            to="/courses"
            className="mt-7 inline-flex items-center gap-2 font-bold text-[#181818] transition hover:text-[#E32620]"
          >
            Explore Courses <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
