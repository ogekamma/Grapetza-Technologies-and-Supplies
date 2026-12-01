import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { contact } from "../data/content";

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  need: "Infrastructure & Servers",
  message: "",
};

const inputCls =
  "w-full rounded-xl border border-grape-100 bg-white px-4 py-3 text-grape-950 placeholder-slate-400 outline-none transition-all focus:border-grape-500/70 focus:bg-white focus:shadow-[0_0_0_4px_rgba(106,36,179,0.12)]";

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [mail, setMail] = useState(null); // holds the prepared mailto / Gmail links after submit

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (mail) setMail(null);
  };

  // Builds the email from the form and opens the visitor's mail app (mailto:).
  // Note: mailto can only open a draft; the visitor must press Send in their mail app.
  const onSubmit = (e) => {
    e.preventDefault();

    const subject = `Quote request: ${form.need}${form.company ? ` (${form.company})` : ""}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || "-"}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "-"}`,
      `Interested in: ${form.need}`,
      "",
      "Message:",
      form.message,
    ].join("\r\n");

    const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailto = `mailto:${contact.email}?${q}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMail({ mailto, gmail });
    window.location.href = mailto;
  };

  const info = [
    // {
    //   icon: "pin",
    //   label: "Visit us",
    //   value: "Your office address, Lagos, Nigeria",
    // },
    { icon: "phone", label: "Call us", value: contact.phone },
    { icon: "mail", label: "Email us", value: contact.email },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-grape-100 bg-gradient-to-br from-grape-50 via-white to-grape-100 p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-grape-500/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-grape-500/10 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeading
                center={false}
                eyebrow="Get in touch"
                title="Let's build your next technology project"
                text="Tell us what you need and our team will respond with a tailored quote within one business day."
              />
              <div className="mt-10 space-y-5">
                {info.map((i, idx) => (
                  <Reveal key={i.label} delay={idx * 0.08} y={14}>
                    <div className="group flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-grape-50 text-grape-500 transition-all duration-300 group-hover:bg-grape-600 group-hover:text-white">
                        <Icon name={i.icon} size={22} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-slate-500">
                          {i.label}
                        </p>
                        <p className="font-medium text-grape-950">{i.value}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="lg:col-span-3">
              <form
                onSubmit={onSubmit}
                className="glass space-y-4 rounded-3xl p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Full name"
                    className={inputCls}
                  />
                  <input
                    name="company"
                    value={form.company}
                    onChange={onChange}
                    placeholder="Company"
                    className={inputCls}
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="Work email"
                    className={inputCls}
                  />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="Phone number"
                    className={inputCls}
                  />
                </div>
                <select
                  name="need"
                  value={form.need}
                  onChange={onChange}
                  className={inputCls}
                >
                  {[
                    "Infrastructure & Servers",
                    "Networking & Wireless",
                    "Cybersecurity",
                    "Cloud & Software",
                    "End-User Computing",
                    "Power & Facilities",
                    "Managed Support",
                  ].map((o) => (
                    <option key={o} value={o} className="bg-white">
                      {o}
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell us about your project..."
                  className={`${inputCls} resize-none`}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-grape-600 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(106,36,179,0.3)]"
                >
                  Send Request
                  <Icon
                    name="arrow"
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </motion.button>

                <AnimatePresence>
                  {mail && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-grape-500/10 px-4 py-3 text-center text-sm text-grape-700"
                    >
                      <p>
                        Your email app should open with your request ready.
                        Press Send there to deliver it.
                      </p>
                      <p className="mt-1 text-slate-600">
                        Nothing opened?{" "}
                        <a
                          href={mail.gmail}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-grape-600 underline"
                        >
                          Open in Gmail
                        </a>{" "}
                        or{" "}
                        <a
                          href={mail.mailto}
                          className="font-semibold text-grape-600 underline"
                        >
                          try your email app again
                        </a>
                        .
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
