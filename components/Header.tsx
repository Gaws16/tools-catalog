"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Locale } from "@/lib/types";
import { getTranslations } from "@/lib/i18n/utils";
import { Menu, X, Phone, Mail } from "lucide-react";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = getTranslations(locale);

  const navItems = [
    { key: "nav.home", href: `/${locale}` },
    { key: "nav.catalog", href: `/${locale}/catalog` },
    { key: "nav.categories", href: `/${locale}/catalog` },
    { key: "nav.about", href: `/${locale}/about` },
    { key: "nav.contact", href: `/${locale}/contact` },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href={`/${locale}`} className="flex items-center space-x-2" onClick={closeMobileMenu}>
              <div className="text-xl font-bold text-slate-900">DrillBits</div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-slate-900 font-semibold"
                      : "text-slate-700 hover:text-blue-600"
                  }`}
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>

            {/* Right side - Contact info and Language switcher */}
            <div className="flex items-center gap-4">
              {/* Contact info - hidden on mobile */}
              <div className="hidden lg:flex items-center gap-4 text-sm text-slate-600">
                <a
                  href="tel:+359123456789"
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+359 123 456 789</span>
                </a>
                <a
                  href="mailto:info@drillbits.bg"
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>info@drillbits.bg</span>
                </a>
              </div>

              <LanguageSwitcher currentLocale={locale} />

              {/* Mobile menu button */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={closeMobileMenu}
          />
          
          {/* Mobile Menu Panel */}
          <div className={`fixed top-16 left-0 right-0 bg-white border-b shadow-lg z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}>
            <div className="container mx-auto px-4 py-6">
              {/* Mobile Navigation */}
              <nav className="flex flex-col gap-4 mb-6">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={`text-base font-medium transition-colors py-2 px-3 rounded-md ${
                      pathname === item.href
                        ? "text-blue-600 bg-blue-50 font-semibold"
                        : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </nav>

              {/* Mobile Contact Info */}
              <div className="flex flex-col gap-4 pt-4 border-t">
                <a
                  href="tel:+359123456789"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors py-2"
                >
                  <Phone className="h-5 w-5" />
                  <span className="text-sm">+359 123 456 789</span>
                </a>
                <a
                  href="mailto:info@drillbits.bg"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors py-2"
                >
                  <Mail className="h-5 w-5" />
                  <span className="text-sm">info@drillbits.bg</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

