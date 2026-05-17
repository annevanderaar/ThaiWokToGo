import {
  faBowlFood,
  faCheck,
  faPhone,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

import catering1 from "../assets/catering/catering-1.jpg";
import catering2 from "../assets/catering/catering-2.jpg";
import catering3 from "../assets/catering/catering-3.jpg";

export default function Catering() {
  const { t } = useTranslation();

  const includedItems = [
    t("catering.included.items.wok"),
    t("catering.included.items.satay"),
    t("catering.included.items.ketjap"),
    t("catering.included.items.springrolls"),
    t("catering.included.items.prawnCrackers"),
  ];

  const images = [
    {
      src: catering1,
      alt: t("catering.gallery.alt1"),
    },
    {
      src: catering2,
      alt: t("catering.gallery.alt2"),
    },
    {
      src: catering3,
      alt: t("catering.gallery.alt3"),
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-red-950 via-red-900 to-red-700 px-4 py-20 text-center text-white">
        <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
          {t("catering.hero.title")}
        </h1>

        <p className="mx-auto max-w-3xl text-lg leading-8 text-red-100">
          {t("catering.hero.subtitle")}
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-600">
            {t("catering.intro.label")}
          </p>

          <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
            {t("catering.intro.title")}
          </h2>

          <p className="mb-6 leading-8 text-gray-600">
            {t("catering.intro.text")}
          </p>

          <div className="mb-8 inline-flex rounded-2xl bg-red-50 px-5 py-4 text-red-700">
            <p className="text-lg font-extrabold">
              {t("catering.intro.price")}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+31519724678"
              className="inline-flex items-center gap-3 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg"
            >
              <FontAwesomeIcon icon={faPhone} />
              {t("catering.intro.button")}
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] bg-red-50 p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
              <FontAwesomeIcon icon={faBowlFood} />
            </span>

            <h3 className="text-2xl font-extrabold">
              {t("catering.included.title")}
            </h3>
          </div>

          <div className="space-y-4">
            {includedItems.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-[10px] text-white">
                  <FontAwesomeIcon icon={faCheck} />
                </span>

                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-red-100">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faUsers}
                className="text-2xl text-red-600"
              />

              <div>
                <p className="font-extrabold text-gray-900">
                  {t("catering.people.title")}
                </p>
                <p className="text-sm text-gray-600">
                  {t("catering.people.text")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-600">
            {t("catering.gallery.label")}
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            {t("catering.gallery.title")}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {images.map((image) => (
            <div
              key={image.src}
              className="group overflow-hidden rounded-3xl bg-red-50 shadow-sm"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
