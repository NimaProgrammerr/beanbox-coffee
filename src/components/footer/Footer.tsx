import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="
        border-t
        border-white/10
        bg-[#050708]
        px-6
        py-14
        sm:px-10
        lg:px-16
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* =========================
            FOOTER CONTENT
        ========================= */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* =========================
              BRAND
          ========================= */}
          <div>
            <a href="#home">
              <img
                src="/images/logo/beanbox-logo.png"
                alt="BeanBox"
                className="h-9 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/40">
              {t.footer.description}
            </p>

            {/* Email button */}
            <a
              href="mailto:hello@beanbox.com"
              aria-label="Email BeanBox"
              className="
                mt-6
                inline-flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-white/10
                text-white/50
                transition
                hover:border-[#20b2a6]/40
                hover:text-[#20b2a6]
              "
            >
              <Mail size={17} />
            </a>
          </div>

          {/* =========================
              PRODUCT
          ========================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {t.footer.product}
            </h3>

            <ul className="mt-5 space-y-3">

              <li>
                <a
                  href="#machine"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.machine}
                </a>
              </li>

              <li>
                <a
                  href="#technology"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.technology}
                </a>
              </li>

              <li>
                <a
                  href="#drinks"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.drinks}
                </a>
              </li>

              <li>
                <a
                  href="#robot-experience"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.robot}
                </a>
              </li>

            </ul>
          </div>

          {/* =========================
              COMPANY
          ========================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {t.footer.company}
            </h3>

            <ul className="mt-5 space-y-3">

              <li>
                <a
                  href="#about"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.about}
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.contact}
                </a>
              </li>

              <li>
                <a
                  href="#home"
                  className="
                    inline-flex
                    items-center
                    gap-1
                    text-sm
                    text-white/40
                    transition-colors
                    hover:text-white
                  "
                >
                  {t.footer.getInTouch}

                  <ArrowUpRight size={14} />
                </a>
              </li>

            </ul>
          </div>

          {/* =========================
              CONTACT
          ========================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {t.footer.contact}
            </h3>

            <div className="mt-5 space-y-3 text-sm text-white/40">
              <p>hello@beanbox.com</p>
              <p>+98 000 000 0000</p>
              <p>Tabriz, Iran</p>
            </div>
          </div>

        </div>

        {/* =========================
            COPYRIGHT
        ========================= */}
        <div
          className="
            mt-14
            flex
            flex-col
            gap-4
            border-t
            border-white/10
            pt-7
            text-xs
            text-white/30
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p>
            © {new Date().getFullYear()} BeanBox. {t.footer.rights}
          </p>

          <p>
            Robotic Coffee Technology
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;