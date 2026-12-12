import {
  Building2,
  Globe2,
  Heart,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Sparkles,
      title: t.about.innovation,
    },
    {
      icon: Heart,
      title: t.about.experience,
    },
    {
      icon: Globe2,
      title: t.about.accessibility,
    },
    {
      icon: Building2,
      title: t.about.business,
    },
  ];

  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0a0e10] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">
              {t.about.badge}
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {t.about.title}
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-9 text-white/45">
              {t.about.description}
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#20b2a6]/30"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                      <Icon size={18} />
                    </div>

                    <span className="text-sm font-medium text-white/75">
                      {value.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;