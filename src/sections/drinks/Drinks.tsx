import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Sparkles,
  Zap,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

interface Drink {
  id: string;
  image: string;
  name: string;
  description: string;
  volume: string;
  profile: string;
  type: string;
}

function Drinks() {
  const { t, language, direction } = useLanguage();

  const drinks: Drink[] = [
    {
      id: "ristretto",
      image: "/images/drinks/ristretto.png",
      name: t.drinks.ristretto,
      description: t.drinks.ristrettoDescription,
      volume: "30 ml",
      profile: t.drinks.strongFlavor,
      type: t.drinks.quickShot,
    },
    {
      id: "espresso",
      image: "/images/drinks/espresso.png",
      name: t.drinks.espresso,
      description: t.drinks.espressoDescription,
      volume: "30 ml",
      profile: t.drinks.classicFlavor,
      type: t.drinks.richShot,
    },
    {
      id: "lungo",
      image: "/images/drinks/lungo.png",
      name: t.drinks.lungo,
      description: t.drinks.lungoDescription,
      volume: "60 ml",
      profile: t.drinks.richFlavor,
      type: t.drinks.longShot,
    },
    {
      id: "americano",
      image: "/images/drinks/americano.png",
      name: t.drinks.americano,
      description: t.drinks.americanoDescription,
      volume: "180 ml",
      profile: t.drinks.smoothFlavor,
      type: t.drinks.longCoffee,
    },
    {
      id: "hot-chocolate",
      image: "/images/drinks/hot-chocolate.png",
      name: t.drinks.chocolate,
      description: t.drinks.chocolateDescription,
      volume: "220 ml",
      profile: t.drinks.chocolateFlavor,
      type: t.drinks.hotDrink,
    },
    {
      id: "latte",
      image: "/images/drinks/latte.png",
      name: t.drinks.latte,
      description: t.drinks.latteDescription,
      volume: "250 ml",
      profile: t.drinks.creamyFlavor,
      type: t.drinks.milkCoffee,
    },
    {
      id: "cappuccino",
      image: "/images/drinks/cappuccino.png",
      name: t.drinks.cappuccino,
      description: t.drinks.cappuccinoDescription,
      volume: "180 ml",
      profile: t.drinks.balancedFlavor,
      type: t.drinks.milkCoffee,
    },
    {
      id: "flat-white",
      image: "/images/drinks/flat-white.png",
      name: t.drinks.flatWhite,
      description: t.drinks.flatWhiteDescription,
      volume: "180 ml",
      profile: t.drinks.smoothFlavor,
      type: t.drinks.milkCoffee,
    },
    {
      id: "cortado",
      image: "/images/drinks/cortado.png",
      name: t.drinks.cortado,
      description: t.drinks.cortadoDescription,
      volume: "120 ml",
      profile: t.drinks.boldFlavor,
      type: t.drinks.milkCoffee,
    },
    {
      id: "mocha",
      image: "/images/drinks/mocha.png",
      name: t.drinks.mocha,
      description: t.drinks.mochaDescription,
      volume: "250 ml",
      profile: t.drinks.chocolateFlavor,
      type: t.drinks.specialCoffee,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const activeDrink = drinks[activeIndex];

  const changeDrink = (nextIndex: number) => {
    if (isChanging) return;

    setIsChanging(true);

    setTimeout(() => {
      setActiveIndex(nextIndex);
      setIsChanging(false);
    }, 180);
  };

  const nextDrink = () => {
    const nextIndex =
      direction === "rtl"
        ? (activeIndex - 1 + drinks.length) % drinks.length
        : (activeIndex + 1) % drinks.length;

    changeDrink(nextIndex);
  };

  const previousDrink = () => {
    const previousIndex =
      direction === "rtl"
        ? (activeIndex + 1) % drinks.length
        : (activeIndex - 1 + drinks.length) % drinks.length;

    changeDrink(previousIndex);
  };

  return (
    <section
      id="drinks"
      className="relative overflow-hidden bg-[#080b0d] py-24 sm:py-28 lg:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-[#20b2a6]/10 blur-[140px]" />

        <div className="absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-[#20b2a6]/5 blur-[120px]" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#20b2a6]/5 blur-[130px]" />
      </div>

      {/* Floating coffee beans */}
      <div className="pointer-events-none absolute left-[6%] top-24 hidden rotate-12 text-4xl opacity-30 lg:block">
        ☕
      </div>

      <div className="pointer-events-none absolute right-[8%] top-40 hidden -rotate-12 text-3xl opacity-20 lg:block">
        •
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#20b2a6]/50 bg-[#20b2a6]/5 px-4 py-2 text-sm text-[#20b2a6] shadow-[0_0_25px_rgba(32,178,166,0.08)]">
            <Coffee size={16} />
            <span>{t.drinks.badge}</span>
          </div>

          <h2 className="font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.drinks.title}
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-5">
            <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-white/30 sm:block" />

            <p className="max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              {t.drinks.description}
            </p>

            <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-white/30 sm:block" />
          </div>
        </div>

        {/* Main Carousel */}
        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          {/* Side previous button */}
          <button
            type="button"
            onClick={previousDrink}
            aria-label="Previous drink"
            className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#20b2a6]/60 bg-[#080b0d]/80 text-[#20b2a6] shadow-[0_0_25px_rgba(32,178,166,0.15)] backdrop-blur-xl transition duration-300 hover:scale-110 hover:bg-[#20b2a6]/10 sm:flex lg:left-[-20px]"
          >
            <ArrowLeft size={21} />
          </button>

          {/* Side next button */}
          <button
            type="button"
            onClick={nextDrink}
            aria-label="Next drink"
            className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#20b2a6]/60 bg-[#080b0d]/80 text-[#20b2a6] shadow-[0_0_25px_rgba(32,178,166,0.15)] backdrop-blur-xl transition duration-300 hover:scale-110 hover:bg-[#20b2a6]/10 sm:flex lg:right-[-20px]"
          >
            <ArrowRight size={21} />
          </button>

          {/* Card */}
          <div
            className={`relative overflow-hidden rounded-[28px] border border-[#20b2a6]/45 bg-[#0d1215]/80 shadow-[0_0_60px_rgba(32,178,166,0.08)] backdrop-blur-xl transition-all duration-300 ${
              isChanging
                ? "scale-[0.99] opacity-60"
                : "scale-100 opacity-100"
            }`}
          >
            {/* Cyan border glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-[#20b2a6]/20" />

            <div className="grid min-h-[520px] grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="relative min-h-[320px] overflow-hidden sm:min-h-[430px] lg:min-h-[520px]">
                <img
                  key={activeDrink.image}
                  src={activeDrink.image}
                  alt={activeDrink.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700"
                />

                {/* Image overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b0d] via-transparent to-transparent opacity-80" />

                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d1215]/30" />

                {/* Image badge */}
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#20b2a6]/60 bg-black/40 px-4 py-2 text-xs font-medium text-[#20b2a6] backdrop-blur-xl sm:left-7 sm:top-7">
                  <Sparkles size={14} />
                  <span>{t.drinks.premiumCoffee}</span>
                </div>
              </div>

              {/* Content */}
              <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14 xl:p-16">
                <div className="max-w-xl">
                  {/* Small label */}
                  <span className="inline-flex rounded-full border border-[#20b2a6]/60 px-4 py-2 text-xs font-medium text-[#20b2a6]">
                    {activeDrink.type}
                  </span>

                  {/* Name */}
                  <h3 className="mt-6 font-serif text-5xl leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {activeDrink.name}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-md text-base leading-7 text-white/55 sm:text-lg">
                    {activeDrink.description}
                  </p>

                  <div className="my-7 h-px w-full bg-gradient-to-r from-white/20 via-[#20b2a6]/30 to-transparent" />

                  {/* Details */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-white/70">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#20b2a6]/10 text-[#20b2a6]">
                        <Coffee size={17} />
                      </span>

                      <span>{activeDrink.volume}</span>
                    </div>

                    <div className="flex items-center gap-4 text-white/70">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#20b2a6]/10 text-[#20b2a6]">
                        <Sparkles size={17} />
                      </span>

                      <span>{activeDrink.profile}</span>
                    </div>

                    <div className="flex items-center gap-4 text-white/70">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#20b2a6]/10 text-[#20b2a6]">
                        <Zap size={17} />
                      </span>

                      <span>{activeDrink.type}</span>
                    </div>
                  </div>

                  {/* Mobile navigation */}
                  <div className="mt-8 flex items-center gap-3 sm:hidden">
                    <button
                      type="button"
                      onClick={previousDrink}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#20b2a6]/60 text-[#20b2a6]"
                      aria-label="Previous drink"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextDrink}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#20b2a6]/60 text-[#20b2a6]"
                      aria-label="Next drink"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full border border-[#20b2a6] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#20b2a6]/10 hover:shadow-[0_0_30px_rgba(32,178,166,0.15)]"
                  >
                    <span>{t.drinks.enjoyNow}</span>

                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {drinks.map((drink, index) => (
            <button
              key={drink.id}
              type="button"
              onClick={() => changeDrink(index)}
              aria-label={`Go to ${drink.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-7 bg-[#20b2a6] shadow-[0_0_12px_rgba(32,178,166,0.7)]"
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Bottom line */}
        <div className="mt-10 flex items-center gap-5">
          <img
            src="/images/logo/beanbox-logo.png"
            alt="BeanBox"
            className="h-8 w-auto opacity-90"
          />

          <div className="h-px flex-1 bg-white/10" />

          <span className="hidden text-xs text-white/35 sm:block">
            Smart Coffee. Better Tomorrow.
          </span>
        </div>
      </div>
    </section>
  );
}

export default Drinks;