export type Language = "en" | "fa" | "tr" | "de" | "ar";

export interface Translation {
  navbar: {
    home: string;
    machine: string;
    technology: string;
    drinks: string;
    about: string;
    contact: string;
  };

  hero: {
    badge: string;
    title: string;
    description: string;
    explore: string;
    watch: string;
    autonomous: string;
    intelligent: string;
    beverages: string;
  };

  machine: {
    badge: string;
    title: string;
    description: string;
    subtitle: string;
    features: {
      automation: string;
      coffee: string;
      efficiency: string;
      reliable: string;
    };
  };

  technology: {
    badge: string;
    title: string;
    description: string;
    intelligent: string;
    precision: string;
    workflow: string;
    operation: string;
    modular: string;
    integration: string;
  };

  drinks: {
    badge: string;
    title: string;
    description: string;

    ristretto: string;
    espresso: string;
    lungo: string;
    americano: string;
    chocolate: string;
    latte: string;
    cappuccino: string;
    flatWhite: string;
    cortado: string;
    mocha: string;

    ristrettoDescription: string;
    espressoDescription: string;
    lungoDescription: string;
    americanoDescription: string;
    chocolateDescription: string;
    latteDescription: string;
    cappuccinoDescription: string;
    flatWhiteDescription: string;
    cortadoDescription: string;
    mochaDescription: string;

    premiumCoffee: string;

    strongFlavor: string;
    classicFlavor: string;
    richFlavor: string;
    smoothFlavor: string;
    chocolateFlavor: string;
    creamyFlavor: string;
    balancedFlavor: string;
    boldFlavor: string;

    quickShot: string;
    richShot: string;
    longShot: string;
    longCoffee: string;
    hotDrink: string;
    milkCoffee: string;
    specialCoffee: string;

    enjoyNow: string;
  };

  robot: {
    badge: string;
    title: string;
    description: string;
    choose: string;
    prepare: string;
    enjoy: string;
    message: string;
  };

  about: {
    badge: string;
    title: string;
    description: string;
    innovation: string;
    experience: string;
    accessibility: string;
    business: string;
  };

  contact: {
    badge: string;
    title: string;
    description: string;
    talk: string;
    name: string;
    email: string;
    company: string;
    message: string;
    send: string;
  };

  footer: {
    description: string;
    product: string;
    company: string;
    contact: string;
    machine: string;
    technology: string;
    drinks: string;
    robot: string;
    about: string;
    getInTouch: string;
    rights: string;
  };
}

export const translations: Record<Language, Translation> = {
  // =========================================================
  // ENGLISH
  // =========================================================

  en: {
    navbar: {
      home: "Home",
      machine: "Machine",
      technology: "Technology",
      drinks: "Drinks",
      about: "About",
      contact: "Contact",
    },

    hero: {
      badge: "Robotic Coffee Technology",
      title: "Coffee. Made by Robotics.",
      description:
        "A new generation of intelligent coffee machines designed to deliver precision, consistency, and an unforgettable coffee experience.",
      explore: "Explore Machine",
      watch: "Watch Robot",
      autonomous: "Autonomous",
      intelligent: "Intelligent",
      beverages: "Beverages",
    },

    machine: {
      badge: "The Machine",
      title: "More than a coffee machine.",
      description:
        "BeanBox combines advanced robotics, intelligent automation, and professional coffee technology in one powerful system.",
      subtitle:
        "Designed for modern spaces, businesses, and high-volume environments.",
      features: {
        automation: "Smart Automation",
        coffee: "Professional Coffee",
        efficiency: "High Efficiency",
        reliable: "Reliable Operation",
      },
    },

    technology: {
      badge: "Technology",
      title: "Where robotics meets coffee.",
      description:
        "Precision engineering and intelligent software work together to create a seamless automated beverage experience.",
      intelligent: "Intelligent System",
      precision: "Precision Robotics",
      workflow: "Automated Workflow",
      operation: "24/7 Operation",
      modular: "Modular Architecture",
      integration: "Smart Integration",
    },

    drinks: {
      badge: "Our Menu",
      title: "Your Coffee. Your Moment.",
      description:
        "Discover the BeanBox coffee selection.",

      ristretto: "Ristretto",
      espresso: "Espresso",
      lungo: "Lungo",
      americano: "Americano",
      chocolate: "Hot Chocolate",
      latte: "Latte",
      cappuccino: "Cappuccino",
      flatWhite: "Flat White",
      cortado: "Cortado",
      mocha: "Mocha",

      ristrettoDescription:
        "A short and intense espresso shot.",
      espressoDescription:
        "The classic coffee experience.",
      lungoDescription:
        "A longer extraction with rich flavor.",
      americanoDescription:
        "Pure coffee, longer.",
      chocolateDescription:
        "A rich and comforting chocolate drink.",
      latteDescription:
        "Smooth coffee with velvety milk.",
      cappuccinoDescription:
        "The perfect balance of espresso and milk.",
      flatWhiteDescription:
        "Silky coffee with a smooth taste.",
      cortadoDescription:
        "A bold coffee balanced with warm milk.",
      mochaDescription:
        "Coffee meets rich chocolate.",

      premiumCoffee: "Premium Coffee",

      strongFlavor: "Strong Flavor",
      classicFlavor: "Classic Flavor",
      richFlavor: "Rich Flavor",
      smoothFlavor: "Smooth Flavor",
      chocolateFlavor: "Chocolate Flavor",
      creamyFlavor: "Creamy Flavor",
      balancedFlavor: "Balanced Flavor",
      boldFlavor: "Bold Flavor",

      quickShot: "Quick Shot",
      richShot: "Rich Shot",
      longShot: "Long Shot",
      longCoffee: "Long Coffee",
      hotDrink: "Hot Drink",
      milkCoffee: "Milk Coffee",
      specialCoffee: "Special Coffee",

      enjoyNow: "Enjoy Now",
    },

    robot: {
      badge: "Robot Experience",
      title: "Watch the robot make your coffee.",
      description:
        "From your selection to the final cup, BeanBox handles every step with robotic precision.",
      choose: "Choose your drink",
      prepare: "Robot prepares it",
      enjoy: "Enjoy your coffee",
      message:
        "Every movement is designed for precision, consistency, and speed.",
    },

    about: {
      badge: "About BeanBox",
      title: "Redefining the way coffee is experienced.",
      description:
        "BeanBox brings together robotics, software, engineering, and coffee culture to create a completely new beverage experience.",
      innovation: "Innovation",
      experience: "Experience",
      accessibility: "Accessibility",
      business: "Business Ready",
    },

    contact: {
      badge: "Get in Touch",
      title: "Let's build the future of coffee.",
      description:
        "Interested in BeanBox for your business or project? Let's talk.",
      talk: "Talk to us",
      name: "Your Name",
      email: "Email Address",
      company: "Company",
      message: "Your Message",
      send: "Send Message",
    },

    footer: {
      description:
        "Smart robotic coffee technology designed to transform the way people experience coffee.",
      product: "Product",
      company: "Company",
      contact: "Contact",
      machine: "Machine",
      technology: "Technology",
      drinks: "Drinks",
      robot: "Robot",
      about: "About",
      getInTouch: "Get in Touch",
      rights: "All rights reserved.",
    },
  },

  // =========================================================
  // PERSIAN
  // =========================================================

  fa: {
    navbar: {
      home: "خانه",
      machine: "دستگاه",
      technology: "فناوری",
      drinks: "نوشیدنی‌ها",
      about: "درباره ما",
      contact: "تماس",
    },

    hero: {
      badge: "فناوری قهوه رباتیک",
      title: "قهوه؛ ساخته‌شده با رباتیک.",
      description:
        "نسل جدیدی از دستگاه‌های هوشمند قهوه که برای ارائه دقت، کیفیت ثابت و تجربه‌ای متفاوت از قهوه طراحی شده‌اند.",
      explore: "مشاهده دستگاه",
      watch: "مشاهده ربات",
      autonomous: "خودکار",
      intelligent: "هوشمند",
      beverages: "نوشیدنی",
    },

    machine: {
      badge: "دستگاه",
      title: "بیشتر از یک دستگاه قهوه.",
      description:
        "BeanBox رباتیک پیشرفته، اتوماسیون هوشمند و فناوری حرفه‌ای تهیه قهوه را در یک سیستم قدرتمند ترکیب می‌کند.",
      subtitle:
        "طراحی‌شده برای فضاهای مدرن، کسب‌وکارها و محیط‌های پرتردد.",
      features: {
        automation: "اتوماسیون هوشمند",
        coffee: "قهوه حرفه‌ای",
        efficiency: "بازدهی بالا",
        reliable: "عملکرد قابل اعتماد",
      },
    },

    technology: {
      badge: "فناوری",
      title: "جایی که رباتیک با قهوه ملاقات می‌کند.",
      description:
        "مهندسی دقیق و نرم‌افزار هوشمند در کنار یکدیگر، تجربه‌ای یکپارچه و کاملاً خودکار برای تهیه نوشیدنی ایجاد می‌کنند.",
      intelligent: "سیستم هوشمند",
      precision: "رباتیک دقیق",
      workflow: "فرآیند خودکار",
      operation: "عملکرد ۲۴/۷",
      modular: "معماری ماژولار",
      integration: "یکپارچه‌سازی هوشمند",
    },

    drinks: {
      badge: "منوی ما",
      title: "قهوه شما؛ لحظه شما.",
      description:
        "با مجموعه نوشیدنی‌های BeanBox آشنا شوید.",

      ristretto: "ریسترتو",
      espresso: "اسپرسو",
      lungo: "لانگو",
      americano: "آمریکانو",
      chocolate: "هات چاکلت",
      latte: "لاته",
      cappuccino: "کاپوچینو",
      flatWhite: "فلت وایت",
      cortado: "کورتادو",
      mocha: "موکا",

      ristrettoDescription:
        "یک شات کوتاه و غلیظ اسپرسو.",
      espressoDescription:
        "تجربه کلاسیک و اصیل قهوه.",
      lungoDescription:
        "استخراج طولانی‌تر با طعمی غنی.",
      americanoDescription:
        "قهوه خالص با حجم بیشتر.",
      chocolateDescription:
        "نوشیدنی شکلاتی غنی و دلنشین.",
      latteDescription:
        "قهوه‌ای نرم با شیر مخملی.",
      cappuccinoDescription:
        "تعادل کامل میان اسپرسو و شیر.",
      flatWhiteDescription:
        "قهوه‌ای لطیف با طعمی نرم و متعادل.",
      cortadoDescription:
        "قهوه‌ای قوی که با شیر گرم متعادل شده است.",
      mochaDescription:
        "ترکیبی جذاب از قهوه و شکلات.",

      premiumCoffee: "قهوه پریمیوم",

      strongFlavor: "طعم قوی",
      classicFlavor: "طعم کلاسیک",
      richFlavor: "طعم غنی",
      smoothFlavor: "طعم نرم",
      chocolateFlavor: "طعم شکلاتی",
      creamyFlavor: "طعم خامه‌ای",
      balancedFlavor: "طعم متعادل",
      boldFlavor: "طعم قدرتمند",

      quickShot: "شات سریع",
      richShot: "شات غنی",
      longShot: "شات بلند",
      longCoffee: "قهوه با حجم بیشتر",
      hotDrink: "نوشیدنی گرم",
      milkCoffee: "قهوه شیری",
      specialCoffee: "قهوه ویژه",

      enjoyNow: "همین حالا امتحان کنید",
    },

    robot: {
      badge: "تجربه ربات",
      title: "ببینید ربات چگونه قهوه شما را آماده می‌کند.",
      description:
        "از انتخاب نوشیدنی تا آماده شدن فنجان نهایی، BeanBox تمام مراحل را با دقت رباتیک انجام می‌دهد.",
      choose: "نوشیدنی خود را انتخاب کنید",
      prepare: "ربات آن را آماده می‌کند",
      enjoy: "از قهوه خود لذت ببرید",
      message:
        "هر حرکت برای دقت، کیفیت ثابت و سرعت طراحی شده است.",
    },

    about: {
      badge: "درباره BeanBox",
      title: "تعریف دوباره تجربه قهوه.",
      description:
        "BeanBox رباتیک، نرم‌افزار، مهندسی و فرهنگ قهوه را برای خلق تجربه‌ای کاملاً جدید از نوشیدنی در کنار یکدیگر قرار می‌دهد.",
      innovation: "نوآوری",
      experience: "تجربه",
      accessibility: "دسترسی",
      business: "آماده برای کسب‌وکار",
    },

    contact: {
      badge: "ارتباط با ما",
      title: "بیایید آینده قهوه را بسازیم.",
      description:
        "برای استفاده از BeanBox در کسب‌وکار یا پروژه خود علاقه‌مند هستید؟ با ما در ارتباط باشید.",
      talk: "با ما صحبت کنید",
      name: "نام شما",
      email: "آدرس ایمیل",
      company: "شرکت",
      message: "پیام شما",
      send: "ارسال پیام",
    },

    footer: {
      description:
        "فناوری هوشمند قهوه رباتیک برای تغییر تجربه مردم از قهوه.",
      product: "محصول",
      company: "شرکت",
      contact: "تماس",
      machine: "دستگاه",
      technology: "فناوری",
      drinks: "نوشیدنی‌ها",
      robot: "ربات",
      about: "درباره ما",
      getInTouch: "ارتباط با ما",
      rights: "تمامی حقوق محفوظ است.",
    },
  },

  // =========================================================
  // TURKISH
  // =========================================================

  tr: {
    navbar: {
      home: "Ana Sayfa",
      machine: "Makine",
      technology: "Teknoloji",
      drinks: "İçecekler",
      about: "Hakkımızda",
      contact: "İletişim",
    },

    hero: {
      badge: "Robotik Kahve Teknolojisi",
      title: "Kahve. Robotik ile hazırlanır.",
      description:
        "Hassasiyet, tutarlılık ve unutulmaz bir kahve deneyimi sunmak için tasarlanmış yeni nesil akıllı kahve makineleri.",
      explore: "Makineyi Keşfet",
      watch: "Robotu İzle",
      autonomous: "Otonom",
      intelligent: "Akıllı",
      beverages: "İçecekler",
    },

    machine: {
      badge: "Makine",
      title: "Bir kahve makinesinden çok daha fazlası.",
      description:
        "BeanBox; gelişmiş robotik, akıllı otomasyon ve profesyonel kahve teknolojisini tek güçlü sistemde birleştirir.",
      subtitle:
        "Modern alanlar, işletmeler ve yoğun kullanım ortamları için tasarlanmıştır.",
      features: {
        automation: "Akıllı Otomasyon",
        coffee: "Profesyonel Kahve",
        efficiency: "Yüksek Verimlilik",
        reliable: "Güvenilir Çalışma",
      },
    },

    technology: {
      badge: "Teknoloji",
      title: "Robotik kahveyle buluşuyor.",
      description:
        "Hassas mühendislik ve akıllı yazılım, kusursuz ve otomatik bir içecek deneyimi oluşturmak için birlikte çalışır.",
      intelligent: "Akıllı Sistem",
      precision: "Hassas Robotik",
      workflow: "Otomatik İş Akışı",
      operation: "7/24 Çalışma",
      modular: "Modüler Mimari",
      integration: "Akıllı Entegrasyon",
    },

    drinks: {
      badge: "Menümüz",
      title: "Kahveniz. Anınız.",
      description:
        "BeanBox kahve seçeneklerini keşfedin.",

      ristretto: "Ristretto",
      espresso: "Espresso",
      lungo: "Lungo",
      americano: "Americano",
      chocolate: "Sıcak Çikolata",
      latte: "Latte",
      cappuccino: "Cappuccino",
      flatWhite: "Flat White",
      cortado: "Cortado",
      mocha: "Mocha",

      ristrettoDescription:
        "Kısa ve yoğun bir espresso shot.",
      espressoDescription:
        "Klasik kahve deneyimi.",
      lungoDescription:
        "Zengin aromalı, daha uzun ekstraksiyon.",
      americanoDescription:
        "Daha uzun ve sade kahve.",
      chocolateDescription:
        "Zengin ve sıcak bir çikolata içeceği.",
      latteDescription:
        "Kadifemsi süt ile yumuşak kahve.",
      cappuccinoDescription:
        "Espresso ve sütün mükemmel dengesi.",
      flatWhiteDescription:
        "İpeksi ve yumuşak aromalı kahve.",
      cortadoDescription:
        "Sıcak süt ile dengelenmiş güçlü kahve.",
      mochaDescription:
        "Kahve ve zengin çikolatanın buluşması.",

      premiumCoffee: "Premium Kahve",

      strongFlavor: "Yoğun Aroma",
      classicFlavor: "Klasik Aroma",
      richFlavor: "Zengin Aroma",
      smoothFlavor: "Yumuşak Aroma",
      chocolateFlavor: "Çikolata Aroması",
      creamyFlavor: "Kremamsı Aroma",
      balancedFlavor: "Dengeli Aroma",
      boldFlavor: "Güçlü Aroma",

      quickShot: "Hızlı Shot",
      richShot: "Zengin Shot",
      longShot: "Uzun Shot",
      longCoffee: "Uzun Kahve",
      hotDrink: "Sıcak İçecek",
      milkCoffee: "Sütlü Kahve",
      specialCoffee: "Özel Kahve",

      enjoyNow: "Şimdi Tadını Çıkar",
    },

    robot: {
      badge: "Robot Deneyimi",
      title: "Robotun kahvenizi nasıl hazırladığını izleyin.",
      description:
        "Seçiminizden son fincana kadar BeanBox her adımı robotik hassasiyetle gerçekleştirir.",
      choose: "İçeceğinizi seçin",
      prepare: "Robot hazırlasın",
      enjoy: "Kahvenizin tadını çıkarın",
      message:
        "Her hareket hassasiyet, tutarlılık ve hız için tasarlanmıştır.",
    },

    about: {
      badge: "BeanBox Hakkında",
      title: "Kahve deneyimini yeniden tanımlıyoruz.",
      description:
        "BeanBox; robotik, yazılım, mühendislik ve kahve kültürünü bir araya getirerek tamamen yeni bir içecek deneyimi sunar.",
      innovation: "İnovasyon",
      experience: "Deneyim",
      accessibility: "Erişilebilirlik",
      business: "İşletmeye Hazır",
    },

    contact: {
      badge: "İletişime Geçin",
      title: "Kahvenin geleceğini birlikte inşa edelim.",
      description:
        "BeanBox'u işletmeniz veya projeniz için mi düşünüyorsunuz? Bizimle iletişime geçin.",
      talk: "Bizimle Konuşun",
      name: "Adınız",
      email: "E-posta Adresi",
      company: "Şirket",
      message: "Mesajınız",
      send: "Mesaj Gönder",
    },

    footer: {
      description:
        "İnsanların kahve deneyimini dönüştürmek için tasarlanmış akıllı robotik kahve teknolojisi.",
      product: "Ürün",
      company: "Şirket",
      contact: "İletişim",
      machine: "Makine",
      technology: "Teknoloji",
      drinks: "İçecekler",
      robot: "Robot",
      about: "Hakkımızda",
      getInTouch: "İletişime Geçin",
      rights: "Tüm hakları saklıdır.",
    },
  },

  // =========================================================
  // GERMAN
  // =========================================================

  de: {
    navbar: {
      home: "Startseite",
      machine: "Maschine",
      technology: "Technologie",
      drinks: "Getränke",
      about: "Über uns",
      contact: "Kontakt",
    },

    hero: {
      badge: "Robotische Kaffeetechnologie",
      title: "Kaffee. Mit Robotik zubereitet.",
      description:
        "Eine neue Generation intelligenter Kaffeemaschinen für Präzision, gleichbleibende Qualität und ein außergewöhnliches Kaffeeerlebnis.",
      explore: "Maschine entdecken",
      watch: "Roboter ansehen",
      autonomous: "Autonom",
      intelligent: "Intelligent",
      beverages: "Getränke",
    },

    machine: {
      badge: "Die Maschine",
      title: "Mehr als nur eine Kaffeemaschine.",
      description:
        "BeanBox verbindet fortschrittliche Robotik, intelligente Automatisierung und professionelle Kaffeetechnologie in einem leistungsstarken System.",
      subtitle:
        "Entwickelt für moderne Räume, Unternehmen und stark frequentierte Umgebungen.",
      features: {
        automation: "Intelligente Automatisierung",
        coffee: "Professioneller Kaffee",
        efficiency: "Hohe Effizienz",
        reliable: "Zuverlässiger Betrieb",
      },
    },

    technology: {
      badge: "Technologie",
      title: "Wo Robotik auf Kaffee trifft.",
      description:
        "Präzisionstechnik und intelligente Software arbeiten zusammen, um ein nahtloses automatisiertes Getränkeerlebnis zu schaffen.",
      intelligent: "Intelligentes System",
      precision: "Präzisionsrobotik",
      workflow: "Automatisierter Ablauf",
      operation: "24/7 Betrieb",
      modular: "Modulare Architektur",
      integration: "Intelligente Integration",
    },

    drinks: {
      badge: "Unsere Auswahl",
      title: "Ihr Kaffee. Ihr Moment.",
      description:
        "Entdecken Sie die Kaffeeauswahl von BeanBox.",

      ristretto: "Ristretto",
      espresso: "Espresso",
      lungo: "Lungo",
      americano: "Americano",
      chocolate: "Heiße Schokolade",
      latte: "Latte",
      cappuccino: "Cappuccino",
      flatWhite: "Flat White",
      cortado: "Cortado",
      mocha: "Mokka",

      ristrettoDescription:
        "Ein kurzer und intensiver Espresso.",
      espressoDescription:
        "Das klassische Kaffeeerlebnis.",
      lungoDescription:
        "Eine längere Extraktion mit kräftigem Aroma.",
      americanoDescription:
        "Klarer Kaffee mit mehr Volumen.",
      chocolateDescription:
        "Ein reichhaltiges und wohltuendes Schokoladengetränk.",
      latteDescription:
        "Sanfter Kaffee mit samtiger Milch.",
      cappuccinoDescription:
        "Die perfekte Balance aus Espresso und Milch.",
      flatWhiteDescription:
        "Seidiger Kaffee mit einem weichen Geschmack.",
      cortadoDescription:
        "Kräftiger Kaffee, ausgeglichen mit warmer Milch.",
      mochaDescription:
        "Kaffee trifft auf reichhaltige Schokolade.",

      premiumCoffee: "Premium Kaffee",

      strongFlavor: "Kräftiges Aroma",
      classicFlavor: "Klassisches Aroma",
      richFlavor: "Reiches Aroma",
      smoothFlavor: "Mildes Aroma",
      chocolateFlavor: "Schokoladenaroma",
      creamyFlavor: "Cremiges Aroma",
      balancedFlavor: "Ausgewogenes Aroma",
      boldFlavor: "Intensives Aroma",

      quickShot: "Schneller Shot",
      richShot: "Kräftiger Shot",
      longShot: "Langer Shot",
      longCoffee: "Langer Kaffee",
      hotDrink: "Heißgetränk",
      milkCoffee: "Milchkaffee",
      specialCoffee: "Spezialkaffee",

      enjoyNow: "Jetzt genießen",
    },

    robot: {
      badge: "Roboter-Erlebnis",
      title: "Sehen Sie zu, wie der Roboter Ihren Kaffee zubereitet.",
      description:
        "Von Ihrer Auswahl bis zur fertigen Tasse übernimmt BeanBox jeden Schritt mit robotischer Präzision.",
      choose: "Getränk auswählen",
      prepare: "Der Roboter bereitet es zu",
      enjoy: "Kaffee genießen",
      message:
        "Jede Bewegung ist auf Präzision, Qualität und Geschwindigkeit ausgelegt.",
    },

    about: {
      badge: "Über BeanBox",
      title: "Wir definieren das Kaffeeerlebnis neu.",
      description:
        "BeanBox verbindet Robotik, Software, Ingenieurwesen und Kaffeekultur zu einem völlig neuen Getränkeerlebnis.",
      innovation: "Innovation",
      experience: "Erlebnis",
      accessibility: "Zugänglichkeit",
      business: "Bereit für Unternehmen",
    },

    contact: {
      badge: "Kontakt",
      title: "Lassen Sie uns die Zukunft des Kaffees gestalten.",
      description:
        "Sie interessieren sich für BeanBox für Ihr Unternehmen oder Projekt? Sprechen wir darüber.",
      talk: "Mit uns sprechen",
      name: "Ihr Name",
      email: "E-Mail-Adresse",
      company: "Unternehmen",
      message: "Ihre Nachricht",
      send: "Nachricht senden",
    },

    footer: {
      description:
        "Intelligente robotische Kaffeetechnologie, entwickelt für eine neue Art, Kaffee zu erleben.",
      product: "Produkt",
      company: "Unternehmen",
      contact: "Kontakt",
      machine: "Maschine",
      technology: "Technologie",
      drinks: "Getränke",
      robot: "Roboter",
      about: "Über uns",
      getInTouch: "Kontakt aufnehmen",
      rights: "Alle Rechte vorbehalten.",
    },
  },

  // =========================================================
  // ARABIC
  // =========================================================

  ar: {
    navbar: {
      home: "الرئيسية",
      machine: "الآلة",
      technology: "التقنية",
      drinks: "المشروبات",
      about: "من نحن",
      contact: "اتصل بنا",
    },

    hero: {
      badge: "تقنية القهوة الروبوتية",
      title: "القهوة. تُحضّر بالروبوتات.",
      description:
        "جيل جديد من آلات القهوة الذكية المصممة لتقديم الدقة والجودة الثابتة وتجربة قهوة استثنائية.",
      explore: "اكتشف الآلة",
      watch: "شاهد الروبوت",
      autonomous: "ذاتي التشغيل",
      intelligent: "ذكي",
      beverages: "المشروبات",
    },

    machine: {
      badge: "الآلة",
      title: "أكثر من مجرد آلة قهوة.",
      description:
        "تجمع BeanBox بين الروبوتات المتقدمة والأتمتة الذكية وتقنيات القهوة الاحترافية في نظام واحد قوي.",
      subtitle:
        "مصممة للمساحات الحديثة والشركات والبيئات ذات الاستخدام المرتفع.",
      features: {
        automation: "أتمتة ذكية",
        coffee: "قهوة احترافية",
        efficiency: "كفاءة عالية",
        reliable: "تشغيل موثوق",
      },
    },

    technology: {
      badge: "التقنية",
      title: "حيث تلتقي الروبوتات بالقهوة.",
      description:
        "تعمل الهندسة الدقيقة والبرمجيات الذكية معًا لتقديم تجربة مشروبات آلية وسلسة.",
      intelligent: "نظام ذكي",
      precision: "روبوتات دقيقة",
      workflow: "سير عمل آلي",
      operation: "تشغيل على مدار الساعة",
      modular: "بنية معيارية",
      integration: "تكامل ذكي",
    },

    drinks: {
      badge: "قائمتنا",
      title: "قهوتك. لحظتك.",
      description:
        "اكتشف مجموعة مشروبات القهوة من BeanBox.",

      ristretto: "ريستريتو",
      espresso: "إسبريسو",
      lungo: "لونغو",
      americano: "أمريكانو",
      chocolate: "شوكولاتة ساخنة",
      latte: "لاتيه",
      cappuccino: "كابتشينو",
      flatWhite: "فلات وايت",
      cortado: "كورتادو",
      mocha: "موكا",

      ristrettoDescription:
        "جرعة إسبريسو قصيرة وقوية.",
      espressoDescription:
        "تجربة القهوة الكلاسيكية.",
      lungoDescription:
        "استخلاص أطول بنكهة غنية.",
      americanoDescription:
        "قهوة صافية بحجم أكبر.",
      chocolateDescription:
        "مشروب شوكولاتة غني ودافئ.",
      latteDescription:
        "قهوة ناعمة مع حليب مخملي.",
      cappuccinoDescription:
        "التوازن المثالي بين الإسبريسو والحليب.",
      flatWhiteDescription:
        "قهوة ناعمة بطعم حريري.",
      cortadoDescription:
        "قهوة قوية متوازنة مع الحليب الدافئ.",
      mochaDescription:
        "مزيج رائع من القهوة والشوكولاتة.",

      premiumCoffee: "قهوة فاخرة",

      strongFlavor: "نكهة قوية",
      classicFlavor: "نكهة كلاسيكية",
      richFlavor: "نكهة غنية",
      smoothFlavor: "نكهة ناعمة",
      chocolateFlavor: "نكهة الشوكولاتة",
      creamyFlavor: "نكهة كريمية",
      balancedFlavor: "نكهة متوازنة",
      boldFlavor: "نكهة قوية ومميزة",

      quickShot: "جرعة سريعة",
      richShot: "جرعة غنية",
      longShot: "جرعة طويلة",
      longCoffee: "قهوة طويلة",
      hotDrink: "مشروب ساخن",
      milkCoffee: "قهوة بالحليب",
      specialCoffee: "قهوة خاصة",

      enjoyNow: "استمتع الآن",
    },

    robot: {
      badge: "تجربة الروبوت",
      title: "شاهد الروبوت وهو يحضر قهوتك.",
      description:
        "من اختيارك للمشروب وحتى الكوب النهائي، يتولى BeanBox كل خطوة بدقة روبوتية.",
      choose: "اختر مشروبك",
      prepare: "الروبوت يحضره",
      enjoy: "استمتع بقهوتك",
      message:
        "تم تصميم كل حركة لتحقيق الدقة والثبات والسرعة.",
    },

    about: {
      badge: "عن BeanBox",
      title: "نعيد تعريف تجربة القهوة.",
      description:
        "تجمع BeanBox بين الروبوتات والبرمجيات والهندسة وثقافة القهوة لتقديم تجربة مشروبات جديدة بالكامل.",
      innovation: "الابتكار",
      experience: "التجربة",
      accessibility: "سهولة الوصول",
      business: "جاهز للأعمال",
    },

    contact: {
      badge: "تواصل معنا",
      title: "لنبنِ مستقبل القهوة معًا.",
      description:
        "هل تهتم باستخدام BeanBox في عملك أو مشروعك؟ لنتحدث.",
      talk: "تحدث معنا",
      name: "اسمك",
      email: "البريد الإلكتروني",
      company: "الشركة",
      message: "رسالتك",
      send: "إرسال الرسالة",
    },

    footer: {
      description:
        "تقنية قهوة روبوتية ذكية مصممة لتغيير الطريقة التي يستمتع بها الناس بالقهوة.",
      product: "المنتج",
      company: "الشركة",
      contact: "التواصل",
      machine: "الآلة",
      technology: "التقنية",
      drinks: "المشروبات",
      robot: "الروبوت",
      about: "من نحن",
      getInTouch: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};
