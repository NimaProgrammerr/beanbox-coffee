import { Check, ChevronDown, Languages } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import type { Language } from "../../i18n/translations";

interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
  flag: string;
}

const languages: LanguageOption[] = [
  {
    code: "en",
    label: "English",
    shortLabel: "EN",
    flag: "gb",
  },
  {
    code: "fa",
    label: "فارسی",
    shortLabel: "FA",
    flag: "ir",
  },
  {
    code: "tr",
    label: "Türkçe",
    shortLabel: "TR",
    flag: "tr",
  },
  {
    code: "de",
    label: "Deutsch",
    shortLabel: "DE",
    flag: "de",
  },
  {
    code: "ar",
    label: "العربية",
    shortLabel: "AR",
    flag: "sa",
  },
];

function LanguageSwitcher() {
  const { language, setLanguage, direction } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage =
    languages.find((item) => item.code === language) ??
    languages[0];

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Current Language */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/75 backdrop-blur-md transition-all duration-300 hover:border-[#20b2a6]/40 hover:bg-white/[0.06] hover:text-white"
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        {/* Flag */}
        <span
          className={`fi fi-${currentLanguage.flag} rounded-sm text-base`}
          aria-hidden="true"
        />

        <span className="font-medium">
          {currentLanguage.shortLabel}
        </span>

        <ChevronDown
          size={14}
          className={`text-white/50 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-[#20b2a6]" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`absolute top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-white/10 bg-[#101518]/95 p-1.5 shadow-2xl backdrop-blur-xl ${
            direction === "rtl" ? "left-0" : "right-0"
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
            <Languages size={13} />
            <span>Language</span>
          </div>

          {/* Language List */}
          <div className="space-y-1">
            {languages.map((item) => {
              const isActive = item.code === language;

              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 ${
                    isActive
                      ? "bg-[#20b2a6]/10 text-[#20b2a6]"
                      : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {/* Flag */}
                  <span
                    className={`fi fi-${item.flag} rounded-sm`}
                    aria-hidden="true"
                  />

                  {/* Language */}
                  <span className="flex-1 text-left text-sm font-medium">
                    {item.label}
                  </span>

                  {/* Code */}
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive
                        ? "text-[#20b2a6]/70"
                        : "text-white/25"
                    }`}
                  >
                    {item.shortLabel}
                  </span>

                  {/* Check */}
                  {isActive && (
                    <Check
                      size={15}
                      className="shrink-0 text-[#20b2a6]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
