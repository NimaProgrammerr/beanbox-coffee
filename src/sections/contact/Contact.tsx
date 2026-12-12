import {
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#080b0d] px-6 py-28 sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#20b2a6]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* =========================
            HEADER
        ========================= */}
        <div className="mb-16 max-w-3xl">

          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">
            <Sparkles
              size={15}
              className="text-[#20b2a6]"
            />

            {t.contact.badge}
          </div>

          {/* Title */}
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.contact.title}
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/50 sm:text-lg">
            {t.contact.description}
          </p>
        </div>

        {/* =========================
            CONTENT
        ========================= */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* =========================
              CONTACT INFORMATION
          ========================= */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">

            <h3 className="text-xl font-semibold text-white">
              {t.contact.talk}
            </h3>

            <div className="mt-10 space-y-6">

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20b2a6]/10 text-[#20b2a6]">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/30">
                    {t.contact.email}
                  </p>

                  <p className="mt-1 text-sm text-white/70">
                    nimafarzizad@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20b2a6]/10 text-[#20b2a6]">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/30">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-white/70">
                    +98 930 325 2864
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20b2a6]/10 text-[#20b2a6]">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/30">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-white/70">
                    Tabriz, Iran
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* =========================
              FORM
          ========================= */}
          <div className="rounded-3xl border border-white/10 bg-[#0d1215] p-7 sm:p-9">

            <form className="space-y-6">

              {/* Name + Email */}
              <div className="grid gap-6 sm:grid-cols-2">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm text-white/60"
                  >
                    {t.contact.name}
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder={t.contact.name}
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.03]
                      px-4
                      py-3.5
                      text-sm
                      text-white
                      outline-none
                      placeholder:text-white/20
                      focus:border-[#20b2a6]/50
                    "
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-white/60"
                  >
                    {t.contact.email}
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder={t.contact.email}
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.03]
                      px-4
                      py-3.5
                      text-sm
                      text-white
                      outline-none
                      placeholder:text-white/20
                      focus:border-[#20b2a6]/50
                    "
                  />
                </div>

              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm text-white/60"
                >
                  {t.contact.company}
                </label>

                <input
                  id="company"
                  type="text"
                  placeholder={t.contact.company}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-4
                    py-3.5
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-white/20
                    focus:border-[#20b2a6]/50
                  "
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm text-white/60"
                >
                  {t.contact.message}
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder={t.contact.message}
                  className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-4
                    py-3.5
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-white/20
                    focus:border-[#20b2a6]/50
                  "
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="
                  group
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-[#20b2a6]
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-[#061011]
                  transition
                  hover:bg-[#28c5b8]
                "
              >
                {t.contact.send}

                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;