import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroBg from "@/assets/Fontana-Lano-Digital-Smart-Chrome-Wall-Mounted-Contemporary-Shower-System-With-Water-Powered-LED-Lights.jpg";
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
  const { t } = useTranslation();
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
      {/* Hero Section */}
    <section
  className=" relative min-h-screen flex items-center
  bg-cover bg-no-repeat
  lg:bg-[position:right_30%]
  contrast-105 saturate-105
"
  style={{
    backgroundImage: `url(${heroBg})`,
  }}
>
  {/* Brand overlay */}
  <div className="absolute inset-0 bg-mazboota-navy/75"></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-white"
      >
        <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          {t("home.hero.title")}
        </h1>

        <p className="text-xl mb-8 text-gray-200 leading-relaxed">
          {t("home.hero.subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Link to="/products">
              {t("home.hero.exploreProducts")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-sky-300 hover:bg-white hover:text-mazboota-navy"
          >
            <Link to="/about">
              {t("home.hero.learnMore")}
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* RIGHT CARD */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary mb-2">
              150+
            </div>

            <div className="text-white text-lg">
              {t("home.stats.familiesJoined")}
            </div>

            <div className="mt-6 p-4 bg-primary/20 rounded-lg">
              {/* <div className="text-sm text-white">
                {t("home.stats.comingSoon")}
              </div> */}
              <div className="text-2xl font-bold text-white mt-2">
                {t("home.stats.getEarlyOff")}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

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
      AI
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
