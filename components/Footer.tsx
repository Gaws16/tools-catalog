import Link from "next/link";
import { Locale } from "@/lib/types";
import { getTranslations } from "@/lib/i18n/utils";
import { Phone, Mail, MapPin } from "lucide-react";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = getTranslations(locale);

  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">DrillBits</h3>
            <p className="text-sm text-slate-600">
              {locale === "bg"
                ? "Вашият надежден партньор за свредла и аксесоари"
                : "Your trusted partner for drill bits and accessories"}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">{t("nav.categories")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={`/${locale}/catalog`}
                  className="text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {t("nav.catalog")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">{t("nav.contact")}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-slate-600">
                <Phone className="h-4 w-4" />
                <a href="tel:+359123456789" className="hover:text-blue-600 transition-colors">
                  +359 123 456 789
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:info@drillbits.bg"
                  className="hover:text-blue-600 transition-colors"
                >
                  info@drillbits.bg
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  {locale === "bg"
                    ? "София, България"
                    : "Sofia, Bulgaria"}
                </span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">{t("contact.businessHours")}</h4>
            <div className="text-sm text-slate-600 space-y-1">
              <p>
                {locale === "bg"
                  ? "Понеделник - Петък: 9:00 - 18:00"
                  : "Monday - Friday: 9:00 - 18:00"}
              </p>
              <p>
                {locale === "bg"
                  ? "Събота: 10:00 - 14:00"
                  : "Saturday: 10:00 - 14:00"}
              </p>
              <p>
                {locale === "bg" ? "Неделя: Почивен ден" : "Sunday: Closed"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-slate-600">
          <p>
            © {new Date().getFullYear()} DrillBits.{" "}
            {locale === "bg"
              ? "Всички права запазени."
              : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}

