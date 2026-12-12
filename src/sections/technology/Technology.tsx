import {
  Cpu,
  Eye,
  GitBranch,
  Settings,
  Workflow,
  Zap,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { useReveal } from "../../hooks/useReveal";

function Technology() {
  const { t } = useLanguage();

  const titleRef = useReveal<HTMLDivElement>();

  const technologies = [
    {
      icon: Cpu,
      title: t.technology.intelligent,
      number: "01",
    },
    {
      icon: Eye,
      title: t.technology.precision,
      number: "02",
    },
    {
      icon: Workflow,
      title: t.technology.workflow,
      number: "03",
    },
    {
      icon: Zap,
      title: t.technology.operation,
      number: "04",
    },
    {
      icon: GitBranch,
      title: t.technology.modular,
      number: "05",
    },
    {
      icon: Settings,
      title: t.technology.integration,
      number: "06",
    },
  ];

  return (
    <section
      id="technology"
      className="relative overflow-hidden border-t border-white/10 bg-[#080b0d] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#20b2a6]/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div ref={titleRef} className="reveal mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">
            <Sparkles size={15} className="text-[#20b2a6]" />
            {t.technology.badge}
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.technology.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/45 sm:text-lg">
            {t.technology.description}
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((item, index) => {
            const Icon = item.icon;

            return (
              <TechnologyCard
                key={item.number}
                icon={Icon}
                number={item.number}
                title={item.title}
                delay={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface TechnologyCardProps {
  icon: typeof Cpu;
  number: string;
  title: string;
  delay: number;
}

function TechnologyCard({
  icon: Icon,
  number,
  title,
  delay,
}: TechnologyCardProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-scale premium-card group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 hover:border-[#20b2a6]/25 hover:bg-white/[0.04] ${
        delay === 1
          ? "stagger-1"
          : delay === 2
            ? "stagger-2"
            : delay === 3
              ? "stagger-3"
              : delay === 4
                ? "stagger-4"
                : delay === 5
                  ? "stagger-5"
                  : ""
      }`}
    >
      <div className="absolute right-6 top-5 text-xs font-medium tracking-[0.2em] text-white/10 transition duration-300 group-hover:text-[#20b2a6]/30">
        {number}
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#20b2a6]/10 bg-[#20b2a6]/10 text-[#20b2a6] transition duration-500 group-hover:scale-110 group-hover:border-[#20b2a6]/20 group-hover:bg-[#20b2a6]/15">
        <Icon size={21} />
      </div>

      <h3 className="mt-7 text-base font-semibold text-white">
        {title}
      </h3>

      <div className="mt-5 h-px w-8 bg-[#20b2a6]/40 transition-all duration-500 group-hover:w-16" />
    </div>
  );
}

export default Technology;