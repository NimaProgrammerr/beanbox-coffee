import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

function Preloader({ onComplete }: PreloaderProps) {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setIsFading(true);
    }, 1800);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 2600);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-700 ${
        isFading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="text-center">
        <h1 className="preloader-title">
          BeanBox Coffee
        </h1>
      </div>
    </div>
  );
}

export default Preloader;