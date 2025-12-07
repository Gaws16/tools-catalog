import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Locale } from "@/lib/types";
import { getTranslations } from "@/lib/i18n/utils";
import { ArrowRight, Wrench, Package, Phone, Sparkles, TrendingUp } from "lucide-react";

interface HomePageProps {
  params: Promise<{ locale: Locale }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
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
      gradient: "from-blue-500 to-cyan-500",
      hoverGradient: "from-blue-600 to-cyan-600",
    },
    {
      id: "accessories",
      name: locale === "bg" ? "Аксесоари" : "Accessories",
      description:
        locale === "bg"
          ? "Държачи, разширения и други аксесоари"
          : "Holders, extensions and other accessories",
      icon: Package,
      gradient: "from-orange-500 to-amber-500",
      hoverGradient: "from-orange-600 to-amber-600",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <Sparkles className="h-4 w-4 text-blue-600 animate-pulse" />
              <span className="text-sm font-medium text-slate-800">
                {locale === "bg" ? "Професионални инструменти" : "Professional Tools"}
              </span>
            </div>

            {/* Main Heading with Animation */}
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl mb-6 bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent animate-fade-in">
              {t("home.hero.title")}
            </h1>
            
            <p className="mt-6 text-xl leading-8 text-slate-700 md:text-2xl max-w-2xl mx-auto font-medium animate-fade-in-delay">
              {t("home.hero.subtitle")}
            </p>

            {/* CTA Buttons with Hover Effects */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-2">
              <Button 
                asChild 
                size="lg" 
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 px-8 py-6 text-lg"
              >
                <Link href={`/${locale}/catalog`}>
                  <span className="relative z-10 flex items-center">
                    {t("home.hero.browseCatalog")}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="group bg-white/90 backdrop-blur-sm border-2 border-slate-300 hover:border-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 px-8 py-6 text-lg text-slate-900 hover:text-blue-700"
              >
                <Link href={`/${locale}/contact`}>
                  <Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  {t("home.hero.contactUs")}
                </Link>
              </Button>
            </div>

            {/* Stats or Features */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { icon: TrendingUp, text: locale === "bg" ? "Високо качество" : "High Quality" },
                { icon: Sparkles, text: locale === "bg" ? "Широк асортимент" : "Wide Selection" },
                { icon: Package, text: locale === "bg" ? "Бърза доставка" : "Fast Delivery" },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx}
                    className="group flex flex-col items-center p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200 hover:bg-white hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <div className="p-3 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300 mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories with Enhanced Cards */}
      <section className="container mx-auto px-4 py-20 md:py-28 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            {t("home.featuredCategories")}
          </h2>
          <p className="text-lg text-slate-700 max-w-2xl mx-auto font-medium">
            {locale === "bg" 
              ? "Открийте нашите основни категории продукти" 
              : "Discover our main product categories"}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="group relative overflow-hidden border-2 border-slate-200 hover:border-blue-500 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 bg-white"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <CardHeader className="relative z-10">
                  <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${category.gradient} group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2 text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                    {category.name}
                  </CardTitle>
                  <CardDescription className="text-base text-slate-600">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full group/btn border-2 border-slate-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 text-slate-700"
                  >
                    <Link href={`/${locale}/catalog?category=${category.id}`}>
                      {t("common.viewAll")}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>

                {/* Decorative corner element */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`}></div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 text-white shadow-2xl">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <CardHeader className="relative z-10 text-center pb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Phone className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl md:text-4xl mb-4">
              {locale === "bg"
                ? "Търсите специфичен продукт?"
                : "Looking for a specific product?"}
            </CardTitle>
            <CardDescription className="text-lg text-white/90 max-w-2xl mx-auto">
              {locale === "bg"
                ? "Свържете се с нас за персонализирана оферта"
                : "Contact us for a personalized quote"}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="relative z-10 text-center">
            <Button 
              asChild 
              variant="secondary" 
              size="lg"
              className="group bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-10 py-6 text-lg font-semibold"
            >
              <Link href={`/${locale}/contact`}>
                {t("product.requestQuote")}
                <Phone className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
