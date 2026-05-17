import {
  faBowlFood,
  faMugSaucer,
  faPepperHot,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

function SpiceLevel({ amount }: { amount?: number | string }) {
  if (!amount || typeof amount !== "number") return null;

  return (
    <span className="ml-2 inline-flex gap-1 text-red-600">
      {Array.from({ length: amount }).map((_, index) => (
        <FontAwesomeIcon key={index} icon={faPepperHot} className="text-xs" />
      ))}
    </span>
  );
}

export default function Menu() {
  const { t } = useTranslation();

  const steps = [
    {
      title: t("menu.build.step1.title"),
      subtitle: t("menu.build.step1.subtitle"),
      price: t("menu.build.step1.price"),
      items: [
        [t("menu.build.step1.items.1")],
        [t("menu.build.step1.items.2")],
        [t("menu.build.step1.items.3")],
        [t("menu.build.step1.items.4")],
        [t("menu.build.step1.items.5")],
        [t("menu.build.step1.items.6")],
      ],
      note: [t("menu.build.step1.note1"), t("menu.build.step1.note2")],
    },
    {
      title: t("menu.build.step2.title"),
      subtitle: t("menu.build.step2.subtitle"),
      items: [
        [t("menu.build.step2.items.1"), "€2,00"],
        [t("menu.build.step2.items.2"), "€2,00"],
        [t("menu.build.step2.items.3"), "€3,00"],
        [t("menu.build.step2.items.4"), "€3,00"],
      ],
    },
    {
      title: t("menu.build.step3.title"),
      subtitle: t("menu.build.step3.subtitle"),
      price: t("menu.build.step3.price"),
      items: [
        [t("menu.build.step3.items.1")],
        [t("menu.build.step3.items.2")],
        [t("menu.build.step3.items.3")],
        [t("menu.build.step3.items.4")],
        [t("menu.build.step3.items.5")],
        [t("menu.build.step3.items.6")],
        [t("menu.build.step3.items.7")],
        [t("menu.build.step3.items.8")],
        [t("menu.build.step3.items.9")],
        [t("menu.build.step3.items.10")],
        [t("menu.build.step3.items.11")],
        [t("menu.build.step3.items.12")],
        [t("menu.build.step3.items.13")],
      ],
    },
    {
      title: t("menu.build.step4.title"),
      subtitle: t("menu.build.step4.subtitle"),
      price: t("menu.build.step4.price"),
      items: [
        [t("menu.build.step4.items.1")],
        [t("menu.build.step4.items.2")],
        [t("menu.build.step4.items.3"), "", 3],
        [t("menu.build.step4.items.4"), "", 1],
        [t("menu.build.step4.items.5"), "", 2],
        [t("menu.build.step4.items.6")],
        [t("menu.build.step4.items.7")],
        [t("menu.build.step4.items.8")],
        [t("menu.build.step4.items.9")],
        [t("menu.build.step4.items.10")],
        [t("menu.build.step4.items.11"), "", 3],
      ],
    },
  ];

  const snacks = [
    {
      name: t("menu.snacks.items.springroll.title"),
      lines: [t("menu.snacks.items.springroll.price")],
    },
    {
      name: t("menu.snacks.items.miniSpringroll.title"),
      lines: [t("menu.snacks.items.miniSpringroll.price")],
    },
    {
      name: t("menu.snacks.items.dimsum.title"),
      lines: [t("menu.snacks.items.dimsum.price")],
    },
    {
      name: t("menu.snacks.items.nuggets.title"),
      lines: [
        t("menu.snacks.items.nuggets.price1"),
        t("menu.snacks.items.nuggets.price2"),
      ],
    },
    {
      name: t("menu.snacks.items.shrimp.title"),
      lines: [
        t("menu.snacks.items.shrimp.price1"),
        t("menu.snacks.items.shrimp.price2"),
      ],
    },
    {
      name: t("menu.snacks.items.satay.title"),
      lines: [
        t("menu.snacks.items.satay.price1"),
        t("menu.snacks.items.satay.price2"),
      ],
    },
    {
      name: t("menu.snacks.items.ketjap.title"),
      lines: [
        t("menu.snacks.items.ketjap.price1"),
        t("menu.snacks.items.ketjap.price2"),
      ],
    },
    {
      name: t("menu.snacks.items.deal.title"),
      subtitle: t("menu.snacks.items.deal.subtitle"),
      lines: [
        t("menu.snacks.items.deal.line1"),
        t("menu.snacks.items.deal.line2"),
        t("menu.snacks.items.deal.line3"),
        t("menu.snacks.items.deal.price"),
      ],
    },
    {
      name: t("menu.snacks.items.soup.title"),
      description: t("menu.snacks.items.soup.description"),
      lines: [t("menu.snacks.items.soup.price")],
    },
  ];

  const drinks = [
    "Cola",
    "Cola Light",
    "Cola Zero",
    "Fanta Orange",
    "Fanta Cassis",
    "Sprite",
    "Rivella",
    "AA Drink",
    "Mogu Mogu",
    "Ice tea Limoen",
    "Ice tea Perzik",
    "Spa Blauw",
    "Spa Rood",
    "Radler 0.0",
    "Redbull",
    "Chocomel",
    "Fristi",
    "Koffie",
    "Thee",
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-red-950 via-red-900 to-red-700 px-4 py-20 text-center text-white">
        <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
          {t("menu.hero.title")}
        </h1>

        <p className="mx-auto max-w-2xl text-lg leading-8 text-red-100">
          {t("menu.hero.subtitle")}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
            <FontAwesomeIcon icon={faUtensils} className="text-2xl" />
          </div>

          <h2 className="mb-3 text-3xl font-extrabold">
            {t("menu.build.title")}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-3xl border border-red-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-6 border-b border-red-100 pb-5">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-red-600">
                  {step.title}
                </p>

                <h3 className="text-xl font-extrabold">{step.subtitle}</h3>

                {step.price && (
                  <p className="mt-3 inline-flex rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-600">
                    {step.price}
                  </p>
                )}
              </div>

              <div className="space-y-4">
                {step.items.map((item, index) => (
                  <div key={`${step.title}-${item[0]}`}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-bold text-gray-800">
                        {index + 1}. {item[0]}
                        <SpiceLevel amount={item[2]} />
                      </p>

                      {item[1] && (
                        <p className="shrink-0 text-sm font-bold text-red-600">
                          {item[1]}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {step.note && (
                <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">
                  {step.note.map((item) => (
                    <p key={item}>* {item}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[2rem] border border-red-100 bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
                <FontAwesomeIcon icon={faBowlFood} />
              </span>

              <h2 className="text-2xl font-extrabold">
                {t("menu.snacks.title")}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {snacks.map((snack) => (
                <div
                  key={snack.name}
                  className="rounded-2xl bg-red-50/60 p-5 transition-all hover:bg-red-50"
                >
                  <h3 className="font-extrabold text-gray-900">{snack.name}</h3>

                  {snack.subtitle && (
                    <p className="text-sm font-semibold text-gray-500">
                      ({snack.subtitle})
                    </p>
                  )}

                  {snack.description && (
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {snack.description}
                    </p>
                  )}

                  <div className="mt-3 space-y-1 text-sm font-semibold italic text-red-600">
                    {snack.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-red-100 bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
                <FontAwesomeIcon icon={faMugSaucer} />
              </span>

              <h2 className="text-2xl font-extrabold">
                {t("menu.drinks.title")}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-semibold text-gray-700">
              {drinks.map((drink) => (
                <p key={drink}>{drink}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-red-50 p-5 text-sm">
              <p className="font-extrabold text-gray-900">
                {t("menu.drinks.all")}
              </p>

              <p className="font-extrabold text-gray-900">
                {t("menu.drinks.redbull")}
              </p>

              <p className="mt-2 text-gray-500">{t("menu.drinks.deposit")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
