"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Locale } from "@/lib/types";
import { getTranslations } from "@/lib/i18n/utils";
import { Menu, Phone, Mail } from "lucide-react";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const t = getTranslations(locale);

  const navItems = [
    { key: "nav.home", href: `/${locale}` },
    { key: "nav.catalog", href: `/${locale}/catalog` },
    { key: "nav.categories", href: `/${locale}/catalog` },
    { key: "nav.about", href: `/${locale}/about` },
    { key: "nav.contact", href: `/${locale}/contact` },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <div className="text-xl font-bold">DrillBits</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === item.href
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          {/* Right side - Contact info and Language switcher */}
          <div className="flex items-center gap-4">
            {/* Contact info - hidden on mobile */}
            <div className="hidden lg:flex items-center gap-4 text-sm text-muted-foreground">
              <a
                href="tel:+359123456789"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
                <span>+359 123 456 789</span>
              </a>
              <a
                href="mailto:info@drillbits.bg"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                <span>info@drillbits.bg</span>
              </a>
            </div>

            <LanguageSwitcher currentLocale={locale} />

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

