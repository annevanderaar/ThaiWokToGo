import { NavLink } from "react-router-dom";
import {
  faBowlFood,
  faLeaf,
  faClock,
  faTruckFast,
  faArrowRight,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import hero from "../assets/home/hero.jpg";
import food1 from "../assets/home/food-1.png";
import food2 from "../assets/home/food-2.png";

const dailyOpeningHours: Record<number, string | null> = {
  0: "11:00 - 21:00",
  1: null,
  2: null,
  3: "11:00 - 20:00",
  4: "11:00 - 20:00",
  5: "11:00 - 21:00",
  6: "11:00 - 21:00",
};

export default function Home() {
  const { t } = useTranslation();

  const announcement = {
    active: false,
    closed: false,
    text: t("home.announcement.vacation"),
  };

  const todayHours = dailyOpeningHours[new Date().getDay()];

  const contactOpeningHours = [
    t("home.contact.days.monTue"),
    t("home.contact.days.wedThu"),
    t("home.contact.days.friSun"),
  ];

  return (
    <>
      {announcement.active && (
        <section className="border-b border-red-200 bg-red-50">
          <div className="mx-auto max-w-7xl px-4 py-4 text-center">
            <p className="text-sm font-semibold text-red-700 md:text-base">
              {announcement.text}
            </p>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-red-700 text-white">
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2 lg:py-20">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-200">
              Thai Wok To Go
            </p>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
              {t("home.hero.title")}
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-red-100">
              {t("home.hero.subtitle")}
            </p>

            <div className="flex flex-wrap gap-4">
              <NavLink
                to="/menu"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-red-700 transition-all hover:bg-red-50 hover:shadow-lg"
              >
                {t("home.hero.menu")}
                <FontAwesomeIcon icon={faArrowRight} />
              </NavLink>

              <a
                href="tel:+31519724678"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white hover:text-red-700"
              >
                <FontAwesomeIcon icon={faPhone} />
                {t("home.hero.call")}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-white/10 shadow-2xl ring-1 ring-white/20">
              <img
                src={hero}
                alt="Thai Wok To Go"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-5 text-red-700 shadow-xl">
              {announcement.active && announcement.closed ? (
                <>
                  <p className="text-sm font-semibold text-black">
                    {t("home.hero.temporarilyClosed")}
                  </p>

                  <p className="max-w-[220px] text-sm font-bold leading-6">
                    {t("home.hero.vacationClosed")}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-gray-500">
                    {todayHours
                      ? t("home.hero.todayOpen")
                      : t("home.hero.todayClosed")}
                  </p>

                  {todayHours && (
                    <p className="text-xl font-extrabold">{todayHours}</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-3">
        <div className="rounded-3xl border border-red-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
          <FontAwesomeIcon
            icon={faBowlFood}
            className="mb-5 text-3xl text-red-600"
          />

          <h2 className="mb-3 text-xl font-extrabold">
            {t("home.features.fresh.title")}
          </h2>

          <p className="leading-7 text-gray-600">
            {t("home.features.fresh.text")}
          </p>
        </div>

        <div className="rounded-3xl border border-red-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
          <FontAwesomeIcon
            icon={faLeaf}
            className="mb-5 text-3xl text-red-600"
          />

          <h2 className="mb-3 text-xl font-extrabold">
            {t("home.features.choice.title")}
          </h2>

          <p className="leading-7 text-gray-600">
            {t("home.features.choice.text")}
          </p>
        </div>

        <div className="rounded-3xl border border-red-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
          <FontAwesomeIcon
            icon={faTruckFast}
            className="mb-5 text-3xl text-red-600"
          />

          <h2 className="mb-3 text-xl font-extrabold">
            {t("home.features.delivery.title")}
          </h2>

          <p className="leading-7 text-gray-600">
            {t("home.features.delivery.text")}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img
            src={food1}
            alt="Thai food"
            className="h-72 w-full rounded-3xl object-cover"
          />

          <img
            src={food2}
            alt="Thai food"
            className="mt-10 h-72 w-full rounded-3xl object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-600">
            {t("home.about.label")}
          </p>

          <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">
            {t("home.about.title")}
          </h2>

          <p className="mb-6 leading-8 text-gray-600">{t("home.about.text")}</p>

          <NavLink
            to="/catering"
            className="inline-flex items-center gap-3 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-red-700"
          >
            {t("home.about.button")}
            <FontAwesomeIcon icon={faArrowRight} />
          </NavLink>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-[2rem] bg-red-50 p-8 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">
                  <FontAwesomeIcon icon={faClock} />
                </span>

                <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-600">
                  {t("home.contact.openingHours")}
                </p>
              </div>

              <div className="space-y-3 text-lg text-gray-700">
                {contactOpeningHours.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-red-100 md:p-10">
              <h2 className="mb-5 text-2xl font-extrabold">
                {t("home.contact.title")}
              </h2>

              <div className="mb-8 space-y-2 text-gray-600">
                <p>Hoogstraat 36, 9101LJ Dokkum</p>
                <p>{t("home.contact.delivery")}</p>
              </div>

              <a
                href="https://wa.me/31641140205"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-red-600 px-7 py-3 text-sm font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg"
              >
                {t("home.contact.whatsapp")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
