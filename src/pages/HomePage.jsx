import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { availableFirst, discountPercent } from "../data/products";
import showerTemp from"@/assets/z-ww-b84DcnbG-XA-unsplash.jpg";
import {
  Shield,
  Thermometer,
  Smartphone,
  Users,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const currency = i18n.language === "ar" ? "ج.م" : "EGP";
  const features = [
    {
      icon: <Thermometer className="h-8 w-8 text-primary" />,
      title: t("home.features.feature1.title"),
      description: t("home.features.feature1.description"),
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: t("home.features.feature2.title"),
      description: t("home.features.feature2.description"),
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: t("home.features.feature3.title"),
      description: t("home.features.feature3.description"),
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: t("home.features.feature4.title"),
      description: t("home.features.feature4.description"),
    },
  ];

  const benefits = [
    t("home.features.autoRegulation"),
    t("home.features.preventBurns"),
    t("home.features.easyInstallation"),
    t("home.features.aiPowered"),
    t("home.features.realTimeMonitoring"),
    t("home.features.familyFriendly"),
  ];

  return (
    <div className="min-h-screen">
      {/* First screen: what it is, what it costs, how to order */}
      <section className="bg-white pt-6 pb-10 lg:pt-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-5xl font-bold text-mazboota-navy mb-3 leading-snug">
            {t("home.hero.title")}
          </h1>
          <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            {t("home.hero.subtitle")}
          </p>

          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {availableFirst.map((product) => (
              <Card key={product.id} className="w-full sm:w-80 py-0 overflow-hidden text-start">
                <CardContent className="p-3 sm:p-4 flex sm:flex-col gap-3 h-full">
                  <Link to={`/product/${product.id}`} className="flex-shrink-0">
                    <img
                      loading="lazy" decoding="async" src={product.image}
                      alt={t(`product.shortNames.${product.key}`)}
                      className={`w-28 h-28 sm:w-full sm:h-48 rounded-lg ${product.contain ? "object-contain bg-[#141519]" : "object-cover"}`}
                    />
                  </Link>
                  <div className="flex-1 flex flex-col gap-1">
                    <Badge className={`${product.outOfStock ? "bg-gray-500" : "bg-green-600"} text-white border-0`}>
                      {t(product.outOfStock ? "product.outOfStock" : "product.inStock")}
                    </Badge>
                    <h2 className="font-bold text-mazboota-navy">
                      {t(`product.shortNames.${product.key}`)}
                    </h2>
                    <p className="text-sm font-semibold text-primary">
                      {t(`productCatalog.${product.key}.type`)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {product.ownTexts
                        ? t(`productCatalog.${product.key}.cardLine`)
                        : t(product.battery ? "product.battery" : "product.noBattery")}
                    </p>
                    {product.price == null ? (
                      <p className="font-semibold text-mazboota-navy">{t("product.priceSoon")}</p>
                    ) : (
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-bold text-mazboota-navy">
                        {product.price} {currency}
                      </span>
                      {product.originalPrice && (
                        <>
                        <span className="text-sm text-gray-500 line-through">
                          {product.originalPrice} {currency}
                        </span>
                        <span className="text-sm font-medium text-red-600">
                          {t("product.save")} <bdi>{discountPercent(product)}%</bdi>
                        </span>
                        </>
                      )}
                    </div>
                    )}
                    <Button
                      asChild
                      variant={product.outOfStock ? "outline" : "default"}
                      className={`mt-auto h-11 ${product.outOfStock ? "border-primary text-primary" : "bg-primary hover:bg-primary/90 text-white"}`}
                    >
                      <Link to={`/product/${product.id}`}>
                        {t(product.outOfStock ? "home.hero.details" : "home.hero.order")}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>


      {/* Features Section */}
    <section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl font-bold text-mazboota-navy mb-4">
        {t("home.features.title")}
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        {t("home.features.subtitle")}
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-mazboota-navy">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-mazboota-navy mb-6">
                {t("home.benefits.title")}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t("home.benefits.subtitle")}
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div
  className="
    relative rounded-2xl p-8
    bg-cover bg-center bg-no-repeat
    overflow-hidden
  "
  style={{
    backgroundImage: `url(${showerTemp})`,
  }}
>
  {/* Overlay for readability */}
  <div className="absolute inset-0 bg-white/35 backdrop-blur-[1px]"></div>

  {/* Content */}
  <div className="relative text-center">
    <div className="text-8xl font-bold text-primary mb-4">
      °C
    </div>

    <h3 className="text-2xl font-bold text-mazboota-navy mb-4">
      {t("home.benefits.aiTitle")}
    </h3>

    <p className="text-gray-700">
      {t("home.benefits.aiDescription")}
    </p>
  </div>
</div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {t("home.cta.title")}
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t("home.cta.subtitle")}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-gray-100"
            >
              <Link to="/products">
                {t("home.cta.shopNow")} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
