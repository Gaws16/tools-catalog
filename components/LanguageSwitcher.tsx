"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Locale } from "@/lib/types";
import { locales, localeNames, isValidLocale } from "@/lib/i18n/config";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: Locale) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "") || "/";
    // Add new locale
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-slate-600" />
      <div className="flex gap-1">
        {locales.map((locale) => (
          <Button
            key={locale}
            variant={currentLocale === locale ? "default" : "ghost"}
            size="sm"
            onClick={() => switchLanguage(locale)}
            className={`h-8 px-2 text-xs ${
              currentLocale === locale
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            {localeNames[locale]}
          </Button>
        ))}
      </div>
    </div>
  );
}

