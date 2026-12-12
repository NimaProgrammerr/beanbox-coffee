import {
  Bot,
  Coffee,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { useReveal } from "../../hooks/useReveal";

function Machine() {
  const { t, direction } = useLanguage();

  const imageRef = useReveal<HTMLDivElement>();
  const contentRef = useReveal<HTMLDivElement>();

  const features = [
    {
      icon: Bot,
      title: t.machine.features.automation,
      description:
        "Advanced robotic movement designed for precise and consistent operation.",
    },
    {
      icon: Coffee,
      title: t.machine.features.coffee,
      description:
        "Professional coffee preparation with consistent quality in every cup.",
    },
    {
      icon: Gauge,
      title: t.machine.features.efficiency,
      description:
        "Designed for fast service and efficient operation throughout the day.",
    },
    {
      icon: ShieldCheck,
      title: t.machine.features.reliable,
      description:
        "A robust system built for continuous and dependable operation.",
    },
  ];

  return (
    <section
      id="machine"
      className="border-t border-white/10 bg-[#0a0e10] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* =========================
              IMAGE
          ========================= */}
          <div ref={imageRef} className="reveal-left relative">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#20b2a6]/10 blur-[100px]" />

            <div
              className="
                premium-card
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.025]
                p-5
                transition
                duration-500
                hover:-translate-y-1
                hover:border-[#20b2a6]/20
                sm:p-8
              "
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#20b2a6]/50 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

              <img
                src="/images/machine/machine-main.png"
                alt="BeanBox robotic coffee machine"
                className="relative z-10 w-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition duration-700 group-hover:scale-[1.025]"
              />
            </div>
          </div>

          {/* =========================
              CONTENT
          ========================= */}
          <div ref={contentRef} className="reveal-right">

            {/* Badge */}
            <div
              className="
                mb-5
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-white/10
                bg-white/[0.03]
                px-4
                py-2
                text-sm
                text-white/60
              "
            >
              <Sparkles
                size={15}
                className="text-[#20b2a6]"
              />

              {t.machine.badge}
            </div>

            {/* Title */}
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {t.machine.title}
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-white/45 sm:text-lg">
              {t.machine.description}
            </p>

            {/* Features title */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-white">
                {t.machine.subtitle}
              </h3>

              {/* Feature cards */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className={`
                        premium-card
                        group
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/[0.025]
                        p-5
                        transition
                        duration-500
                        hover:-translate-y-1
                        hover:border-[#20b2a6]/30
                        hover:bg-white/[0.04]

                        ${
                          index === 1
                            ? "stagger-1"
                            : index === 2
                              ? "stagger-2"
                              : index === 3
                                ? "stagger-3"
                                : ""
                        }
                      `}
                    >
                      {/* Icon */}
                      <div
                        className={`
                          mb-4
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-xl
                          bg-[#20b2a6]/10
                          text-[#20b2a6]
                          transition
                          duration-300
                          group-hover:scale-110
                          group-hover:bg-[#20b2a6]/15

                          ${
                            direction === "rtl"
                              ? "group-hover:-rotate-3"
                              : "group-hover:rotate-3"
                          }
                        `}
                      >
                        <Icon size={19} />
                      </div>

                      {/* Feature title */}
                      <h4 className="text-sm font-semibold text-white">
                        {feature.title}
                      </h4>

                      {/* Feature description */}
                      <p className="mt-2 text-xs leading-6 text-white/35">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Machine;