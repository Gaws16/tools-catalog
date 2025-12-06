import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Locale } from "@/lib/types";
import { getTranslations } from "@/lib/i18n/utils";
import { ArrowRight, Wrench, Package, Phone } from "lucide-react";

interface HomePageProps {
  params: { locale: Locale };
}

export default function HomePage({ params }: HomePageProps) {
  const { locale } = params;
  const t = getTranslations(locale);

  const categories = [
    {
      id: "drill-bits",
      name: locale === "bg" ? "Свредла" : "Drill Bits",
      description:
        locale === "bg"
          ? "Широк асортимент от свредла за различни материали"
          : "Wide range of drill bits for various materials",
      icon: Wrench,
    },
    {
      id: "accessories",
      name: locale === "bg" ? "Аксесоари" : "Accessories",
      description:
        locale === "bg"
          ? "Държачи, разширения и други аксесоари"
          : "Holders, extensions and other accessories",
      icon: Package,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {t("home.hero.title")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
            {t("home.hero.subtitle")}
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href={`/${locale}/catalog`}>
                {t("home.hero.browseCatalog")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={`/${locale}/contact`}>
                <Phone className="mr-2 h-4 w-4" />
                {t("home.hero.contactUs")}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-8 text-3xl font-bold text-center">
          {t("home.featuredCategories")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/${locale}/catalog?category=${category.id}`}>
                      {t("common.viewAll")}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-primary text-primary-foreground">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {locale === "bg"
                ? "Търсите специфичен продукт?"
                : "Looking for a specific product?"}
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              {locale === "bg"
                ? "Свържете се с нас за персонализирана оферта"
                : "Contact us for a personalized quote"}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild variant="secondary" size="lg">
              <Link href={`/${locale}/contact`}>
                {t("product.requestQuote")}
                <Phone className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

