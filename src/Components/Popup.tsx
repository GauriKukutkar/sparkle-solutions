
import { useState } from "react";
import { X, MessageCircle, Send, Phone } from "lucide-react";

const courses = [
  "JEE Advanced",
  "JEE Mains",
  "MHT-CET",
  "NEET",
  "Crash Courses",
  "XI–XII Science",
];

export default function Popup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Hello Sparkle Solutions!

Name: ${form.name}
Phone: ${form.phone}
Interested Course: ${form.course || "Not selected"}
Message: ${form.message || "I would like to know more about admissions."}`;

    const whatsappUrl = `https://wa.me/918806140001?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const closePopup = () => {
    setIsOpen(false);
    setSubmitted(false);
  };

  return (
    <>
      {/* Floating enquiry button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open enquiry form"
        className="fixed bottom-6 right-6 z-[90] flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#E32620] text-white shadow-[0_0_0_3px_#E32620,0_8px_25px_rgba(0,0,0,0.25)] transition hover:scale-105 hover:bg-[#C91D18]"
      >
        <MessageCircle size={27} />
      </button>

      {/* Popup overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm"
          onClick={closePopup}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="relative my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-[#FFF9EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-[#181818] px-6 py-7 text-white sm:px-8">
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full border-[22px] border-white/5" />

              <button
                type="button"
                onClick={closePopup}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <X size={19} />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFDA36] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#181818]">
                <MessageCircle size={13} />
                Admissions Enquiry
              </span>

              <h2
                id="enquiry-title"
                className="mt-4 text-3xl font-bold leading-tight"
              >
                Let's plan your
                <span className="block text-[#FFDA36]">
                  next step.
                </span>
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">
                Share your details and our team can help you explore courses
                and admission options.
              </p>
            </div>

            {/* Form */}
            {submitted ? (
              <div className="px-6 py-10 text-center sm:px-8">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
                  ✓
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#181818]">
                  WhatsApp opened
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#666666]">
                  Please send the pre-filled message in WhatsApp to complete
                  your enquiry.
                </p>

                <button
                  type="button"
                  onClick={closePopup}
                  className="mt-6 rounded-lg bg-[#E32620] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#C91D18]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 px-6 py-6 sm:px-8 sm:py-7"
              >
                <div>
                  <label
                    htmlFor="popup-name"
                    className="mb-2 block text-xs font-bold text-[#242424]"
                  >
                    Full name *
                  </label>
                  <input
                    id="popup-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[#E5DCCF] bg-white px-4 py-3 text-sm text-[#181818] outline-none transition placeholder:text-[#999999] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="popup-phone"
                    className="mb-2 block text-xs font-bold text-[#242424]"
                  >
                    Phone number *
                  </label>
                  <input
                    id="popup-phone"
                    name="phone"
                    autoComplete="tel"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9+\s()-]{10,18}"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-[#E5DCCF] bg-white px-4 py-3 text-sm text-[#181818] outline-none transition placeholder:text-[#999999] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="popup-course"
                    className="mb-2 block text-xs font-bold text-[#242424]"
                  >
                    Interested course *
                  </label>
                  <select
                    id="popup-course"
                    name="course"
                    required
                    value={form.course}
                    onChange={(e) =>
                      setForm({ ...form, course: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#E5DCCF] bg-white px-4 py-3 text-sm text-[#181818] outline-none transition focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="popup-message"
                    className="mb-2 block text-xs font-bold text-[#242424]"
                  >
                    Your message
                  </label>
                  <textarea
                    id="popup-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us what you would like to know..."
                    className="w-full resize-y rounded-lg border border-[#E5DCCF] bg-white px-4 py-3 text-sm text-[#181818] outline-none transition placeholder:text-[#999999] focus:border-[#E32620] focus:ring-2 focus:ring-[#E32620]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E32620] px-5 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#C91D18]"
                >
                  Continue on WhatsApp
                  <Send size={16} />
                </button>

                <a
                  href="tel:+918806140001"
                  className="flex items-center justify-center gap-2 py-1 text-xs font-semibold text-[#555555] transition hover:text-[#E32620]"
                >
                  <Phone size={14} />
                  Prefer to call? 8806140001
                </a>

                <p className="text-center text-[10px] leading-5 text-[#888888]">
                  Your enquiry opens in WhatsApp. No details are stored by
                  this form.
                </p>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}
