import {
  faClock,
  faLocationDot,
  faPhone,
  faEnvelope,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-red-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className="mb-5 text-xl font-extrabold text-red-600">
            Thai Wok To Go
          </h2>

          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start gap-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="mt-1 text-red-500"
              />

              <p>Hoogstraat 36, 9101LJ Dokkum</p>
            </div>

            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-red-500" />

              <a
                href="tel:+31519724678"
                className="transition-colors hover:text-red-600"
              >
                0519 724 678
              </a>
            </div>

            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faWhatsapp} className="text-red-500" />

              <a
                href="https://wa.me/31641140205"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-red-600"
              >
                0641140205
              </a>
            </div>

            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="text-red-500" />

              <a
                href="mailto:info@thaiwoktogo.nl"
                className="transition-colors hover:text-red-600"
              >
                info@thaiwoktogo.nl
              </a>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-extrabold text-red-600">
            {t("footer.openingHours")}
          </h2>

          <div className="flex items-start gap-3 text-sm text-gray-600">
            <FontAwesomeIcon icon={faClock} className="mt-1 text-red-500" />

            <div className="space-y-1">
              <p>{t("footer.days.monTue")}</p>
              <p>{t("footer.days.wedThu")}</p>
              <p>{t("footer.days.friSun")}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-extrabold text-red-600">
            {t("footer.delivery")}
          </h2>

          <div className="space-y-4 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faTruckFast} className="text-red-500" />

              <p>{t("footer.deliveryPrice")}</p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/profile.php?id=100054645240573"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600 transition-all hover:bg-red-600 hover:text-white"
              >
                <FontAwesomeIcon icon={faFacebookF} />
              </a>

              <a
                href="https://wa.me/31641140205"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition-all hover:border-red-600 hover:bg-red-600 hover:text-white"
              >
                {t("footer.whatsapp")}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-900 via-red-700 to-red-500 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} Thai Wok To Go. {t("footer.copyright")}
          </p>

          <p>
            {t("footer.madeBy")}
            <a
              href="https://everlastingwild.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative ml-1 inline-block font-semibold text-white"
            >
              Everlasting Wild
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
