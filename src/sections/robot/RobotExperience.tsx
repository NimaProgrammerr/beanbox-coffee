import {
  ArrowRight,
  Check,
  Coffee,
  MousePointerClick,
  Play,
  Sparkles,
  Timer,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function RobotExperience() {
  const { t } = useLanguage();

  const steps = [
    {
      number: "01",
      icon: MousePointerClick,
      title: t.robot.choose,
    },
    {
      number: "02",
      icon: Timer,
      title: t.robot.prepare,
    },
    {
      number: "03",
      icon: Coffee,
      title: t.robot.enjoy,
    },
  ];

  return (
    <section
      id="robot-experience"
      className="border-t border-white/10 bg-[#080b0d] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">
            <Sparkles
              size={15}
              className="text-[#20b2a6]"
            />
            {t.robot.badge}
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.robot.title}
          </h2>

          <p className="mt-6 text-base leading-8 text-white/45 sm:text-lg">
            {t.robot.description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Video */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black">
            <div className="aspect-video">
              <video
                src="/videos/robot-operation.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            </div>

            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-2 text-xs text-white/70 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#20b2a6]" />
              BeanBox Robot
            </div>

            <div className="pointer-events-none absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white backdrop-blur-md">
              <Play size={16} fill="currentColor" />
            </div>
          </div>

          {/* Steps */}
          <div className="flex flex-col justify-center">
            <div className="space-y-3">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#20b2a6]/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                      <Icon size={19} />
                    </div>

                    <div className="flex-1">
                      <span className="text-[10px] uppercase tracking-widest text-white/25">
                        {step.number}
                      </span>

                      <p className="mt-1 text-sm font-medium text-white/75">
                        {step.title}
                      </p>
                    </div>

                    <Check
                      size={17}
                      className="text-white/15 transition group-hover:text-[#20b2a6]"
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#20b2a6]/15 bg-[#20b2a6]/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                  <ArrowRight size={18} />
                </div>

                <p className="text-sm leading-6 text-white/60">
                  {t.robot.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RobotExperience;