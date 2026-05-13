import React from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Target, Users, Lightbulb, Award, Globe } from "lucide-react";
import { motion } from "framer-motion";
import globalImpPic from '../assets/ruthson-zimmerman-U9AlLoIhaS0-unsplash.jpg'
const AboutPage = () => {
  const { t } = useTranslation();
  const values = [
    {
      key: "safety",
      icon: <Shield className="h-8 w-8 text-primary" />,
    },
    {
      key: "innovation",
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
    },
    {
      key: "accessibility",
      icon: <Users className="h-8 w-8 text-primary" />,
    },
    {
      key: "quality",
      icon: <Award className="h-8 w-8 text-primary" />,
    },
  ];

  const statsArray = [
    {
      label: t("about.stats.Families.label"),
      number: t("about.stats.Families.number"),
    },
    {
      label: t("about.stats.Safety.label"),
      number: t("about.stats.Safety.number"),
    },
    {
      label: t("about.stats.Safety.Monitoring.label"),
      number: t("about.stats.Safety.Monitoring.number"),
    },
    {
      label: t("about.stats.Safety.Technology.label"),
      number: t("about.stats.Safety.Technology.number"),
    },
  ];
  const features = [
    {
      title: t("about.technology.features.0.title"),
      description: t("about.technology.features.0.description"),
    },
    {
      title: t("about.technology.features.1.title"),
      description: t("about.technology.features.1.description"),
    },
    {
      title: t("about.technology.features.2.title"),
      description: t("about.technology.features.2.description"),
    },
  ];
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-mazboota-navy to-primary py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-6">{t("about.hero.title")}</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              {t("about.hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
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
                {t("about.mission.title")}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {t("about.mission.content")}

                {/* MAZBOOTA is a specialized brand that offers smart devices
                leveraging AI to enhance the bathing experience through
                automatic monitoring and control of water temperature, ensuring
                an enjoyable and safe bathing experience for all family members,
                especially children and the elderly. */}
              </p>
              <p className="text-lg text-gray-600">
                {t("about.mission.subcontent")}

                {/* We believe that technology should serve humanity by making
                everyday activities safer, more comfortable, and more enjoyable.
                Our smart thermometer represents this philosophy by protecting
                families from temperature-related accidents while providing the
                perfect shower experience. */}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {statsArray.map((stat, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="p-0">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              {" "}
              {t(`about.values.title`)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t(`about.values.subtitle`)}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.key}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">{value.icon}</div>
                    <h3 className="text-xl font-semibold mb-3 text-mazboota-navy">
                      {t(`about.values.${value.key}.title`)}
                    </h3>
                    <p className="text-gray-600">
                      {t(`about.values.${value.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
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
    backgroundImage: `url(${globalImpPic})`,
  }}
>
  {/* Overlay للحفاظ على وضوح النص */}
  <div className="absolute inset-0 bg-white/55 backdrop-blur-[1px]"></div>

  {/* المحتوى */}
  <div className="relative text-center">
    <Globe className="h-16 w-16 text-primary mx-auto mb-4" />

    <h3 className="text-2xl font-bold text-mazboota-navy mb-4">
      {t("about.globalImpact.globalImpactTitle")}
    </h3>

    <p className="text-gray-700">
      {t("about.globalImpact.globalImpactDescription")}
    </p>
  </div>
</div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-mazboota-navy mb-6">
                {t("about.technology.title")}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {t("about.technology.content")}
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-mazboota-navy">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {t("about.teamSection.title")}
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {t("about.teamSection.description")}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
