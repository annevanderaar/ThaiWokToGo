import { NavLink } from "react-router-dom";
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Catering", path: "/catering" },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gradient-to-r from-red-900 via-red-700 to-red-500 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-sm">
          <p className="flex flex-wrap items-center">
            {t("navigation.call")}
            <a
              href="tel:+31519724678"
              className="mx-2 font-semibold transition-opacity hover:opacity-80"
            >
              0519 724 678
            </a>
            <span className="opacity-60">|</span>
            <a
              href="https://wa.me/31641140205"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 font-semibold transition-opacity hover:opacity-80"
            >
              WhatsApp
            </a>
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => changeLanguage("nl")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                i18n.language === "nl"
                  ? "bg-white text-red-700"
                  : "bg-white/15 hover:bg-white/25"
              }`}
            >
              NL
            </button>

            <button
              onClick={() => changeLanguage("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                i18n.language === "en"
                  ? "bg-white text-red-700"
                  : "bg-white/15 hover:bg-white/25"
              }`}
            >
              EN
            </button>

            <a
              href="https://www.facebook.com/profile.php?id=100054645240573"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-all hover:bg-white hover:text-red-700"
            >
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
          </div>
        </div>
      </div>

      <nav className="border-b border-red-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:gap-0">
          <NavLink to="/" className="group">
            <h1 className="text-3xl font-extrabold tracking-tight text-red-500 transition-colors group-hover:text-red-700">
              Thai Wok To Go
            </h1>

            <p className="text-sm tracking-wide text-gray-500">
              {t("navigation.title")}
            </p>
          </NavLink>

          <div className="flex items-center gap-10">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative text-sm font-semibold tracking-wide transition-colors after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-red-600 after:transition-all hover:text-red-600 hover:after:w-full ${
                    isActive ? "text-red-600 after:w-full" : "text-gray-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
